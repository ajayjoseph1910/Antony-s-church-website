const {open}=require('./mysql.cjs')
const sharp=require('sharp')
sharp.cache(false)
sharp.concurrency(1)
const {randomUUID,createHash}=require('node:crypto')
const {initial,labels,albums,resolveContent}=require('./content.cjs')
const {fields}=require('./admin.cjs')

function check(ok,message='Invalid request.',status=400){
  if(!ok) throw Object.assign(new Error(message),{status})
}
async function update(db,key,form) {
  check(Object.hasOwn(labels,key))
  const action=form.get('action')
  const i=Number(form.get('index'))
  const file=form.get('photo')
  let bytes=file?.size ? Buffer.from(await file.arrayBuffer()) : null
  let mime
  if(bytes){
    check(key==='photos' && bytes.length<=5*1024*1024,'Images must be 5 MB or smaller.')
    if(bytes.subarray(0,3).toString('hex')==='ffd8ff') mime='image/jpeg'
    if(bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a') mime='image/png'
    if(bytes.toString('ascii',0,4)==='RIFF' && bytes.toString('ascii',8,12)==='WEBP') mime='image/webp'
    check(mime,'Choose a JPEG, PNG or WebP image.')
    try{
      const image=sharp(bytes,{limitInputPixels:25000000,failOn:'warning'})
      const meta=await image.metadata()
      check('image/'+meta.format===mime && (meta.pages||1)===1)
      bytes=await image.autoOrient().resize(3200,3200,{fit:'inside',withoutEnlargement:true})
        .webp({quality:86}).toBuffer()
      mime='image/webp'
    }catch{
      check(false,'Choose a valid, non-animated JPEG, PNG or WebP up to 25 megapixels.')
    }
  }
  await db.edit(async (state,images)=>{
    check(String(state.revision)===form.get('revision'),'Another change was published. Reload the editor before saving.',409)
    const data=resolveContent(JSON.parse(state.data))
    if(action==='defaults'){
      check(Object.hasOwn(data.published,key) && data.published[key] && form.get('confirm')==='yes')
      data.published[key]=false
      data[key]=structuredClone(initial[key])
      return data
    }
    if(Object.hasOwn(data.published,key))data.published[key]=true
    const rows=data[key]
    const add=i===-1
    if(key==='address')check(i===0 && action==='save')
    check(form.has('index')&&Number.isInteger(i)&&(add||rows[i]))
    check(!add||key!=='zones')
    const row=add?{}:rows[i]
    if(action==='delete'){
      check(!add && key!=='zones' && (key!=='photos'||row.src.startsWith('/media/')))
      check(key!=='mass'||rows.length>1,'Keep at least one Mass schedule.')
      check(key!=='hours'||rows.length>1,'Keep at least one office hours entry.')
      if(key==='photos')await images.remove(row.src)
      rows.splice(i,1)
    }else if(action==='restore'){
      const original=initial.photos.find(p=>p.src===row.src)
      check(key==='photos' && original)
      await images.remove(row.src)
      rows[i]=original
    }else{
      check(action==='save')
      for(const field of fields[key]){
        const value=form.get(field)??(field==='role'||field==='roleTa'?'':null)
        check(typeof value==='string')
        row[field]=value.trim().replaceAll('\r','')
        check(row[field].length<=(/^(body|members)/.test(field)?4000:250),'Text is too long.')
        if(['en','body','number'].includes(field))check(row[field],'Please complete all required fields.')
      }
      if(key==='areas')check(data.zones.some((_,j)=>row.zone===String(j+1)))
      if(row.membersTa)check(row.members && row.members.split('\n').length===row.membersTa.split('\n').length,'Use one matching Tamil name per line.')
      if(key==='photos'){
        check(!add||bytes,'Choose an image.')
        const album=form.get('album')??'church'
        check(albums.some(a=>a.id===album),'Choose a valid gallery album.')
        row.album=album
        if(add)row.src='/media/'+randomUUID()
        row.gallery=form.has('gallery')
        row.home=form.has('home')
        if(bytes){
          const fingerprint=createHash('sha256').update(bytes).digest('hex')
          if(add&&form.has('bulk')){
            check(!rows.some(photo=>photo.album===album&&photo.fingerprint===fingerprint),'Already in this album.',422)
          }
          row.fingerprint=fingerprint
          await images.replace(row.src,mime,bytes)
        }
      }
      if(add){
        if(['announcements','photos'].includes(key))rows.unshift(row)
        else rows.push(row)
      }
    }
    return data
  })
}
module.exports={check,open,update}
