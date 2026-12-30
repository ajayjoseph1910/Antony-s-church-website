const {DatabaseSync}=require('node:sqlite')
const sharp=require('sharp')
sharp.cache(false)
sharp.concurrency(1)
const {randomUUID}=require('node:crypto')
const {initial,labels}=require('./content.cjs')
const {fields}=require('./admin.cjs')

function check(ok,message='Invalid request.',status=400){
  if(!ok) throw Object.assign(new Error(message),{status})
}
function open(file){
  const db=new DatabaseSync(file)
  db.exec(`CREATE TABLE IF NOT EXISTS priest (
    id INTEGER PRIMARY KEY CHECK(id=1),email TEXT NOT NULL,salt TEXT NOT NULL,hash BLOB NOT NULL);
    CREATE TABLE IF NOT EXISTS content (
    id INTEGER PRIMARY KEY CHECK(id=1),revision INTEGER NOT NULL,data TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS images (
    src TEXT PRIMARY KEY,mime TEXT NOT NULL,bytes BLOB NOT NULL);`)
  // Replace just the two PDF directories once. Keep subsequent parish office edits.
  db.exec('BEGIN IMMEDIATE')
  try {
    const fresh=db.prepare('INSERT OR IGNORE INTO content VALUES(1,0,?)').run(JSON.stringify(initial))
    if(db.prepare('PRAGMA user_version').get().user_version===0){
      if(!fresh.changes){
        const data=JSON.parse(db.prepare('SELECT data FROM content WHERE id=1').get().data)
        data.council=initial.council
        data.groups=initial.groups
        db.prepare('UPDATE content SET data=?,revision=revision+1 WHERE id=1').run(JSON.stringify(data))
      }
      db.exec('PRAGMA user_version=1')
    }
    db.exec('COMMIT')
  } catch(error){
    db.exec('ROLLBACK')
    db.close()
    throw error
  }
  return db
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
  db.exec('BEGIN IMMEDIATE')
  try{
    const state=db.prepare('SELECT * FROM content').get()
    check(String(state.revision)===form.get('revision'),'Another change was published. Reload the editor before saving.',409)
    const data=JSON.parse(state.data)
    const rows=data[key]
    const add=i===-1
    check(form.has('index')&&Number.isInteger(i)&&(add||rows[i]))
    check(!add||key!=='zones')
    const row=add?{}:rows[i]
    if(action==='delete'){
      check(!add && key!=='zones' && (key!=='photos'||row.src.startsWith('/media/')))
      check(key!=='mass'||rows.length>1,'Keep at least one Mass schedule.')
      if(key==='photos')db.prepare('DELETE FROM images WHERE src=?').run(row.src)
      rows.splice(i,1)
    }else if(action==='restore'){
      const original=initial.photos.find(p=>p.src===row.src)
      check(key==='photos' && original)
      db.prepare('DELETE FROM images WHERE src=?').run(row.src)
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
        if(add)row.src='/media/'+randomUUID()
        row.gallery=form.has('gallery')
        row.home=form.has('home')
        if(bytes)db.prepare('INSERT OR REPLACE INTO images VALUES(?,?,?)').run(row.src,mime,bytes)
      }
      if(add){
        if(['announcements','photos'].includes(key))rows.unshift(row)
        else rows.push(row)
      }
    }
    db.prepare('UPDATE content SET revision=revision+1,data=?').run(JSON.stringify(data))
    db.exec('COMMIT')
  }catch(error){
    db.exec('ROLLBACK')
    throw error
  }
}
module.exports={check,open,update}
