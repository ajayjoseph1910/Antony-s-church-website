const test=require('node:test')
const assert=require('node:assert/strict')
const {once}=require('node:events')
const {open}=require('./store.cjs')
const {createServer}=require('./server.cjs')

test('one-time account and publishing through the HTTP server',async t=>{
  const db=open(':memory:')
  const origin='http://localhost:3000'
  const server=createServer(db,origin,'setup')
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  t.after(()=>{server.close();db.close()})
  const base='http://127.0.0.1:'+server.address().port
  let cookie=''
  const get=async path=>(await fetch(base+path,{headers:{cookie}})).text()
  const post=async(path,body,status=303,from=origin)=>{
    const res=await fetch(base+'/admin/'+path,{method:'POST',headers:{cookie,origin:from},redirect:'manual',
      body:body instanceof FormData?body:new URLSearchParams(body)})
    assert.equal(res.status,status,await res.text())
    return res
  }
  const credentials={email:'office@example.org',password:'example-password',code:'setup'}
  assert.match(await get('/admin/'),/Show password/)
  await post('signup',{...credentials,code:'invalid'},403)
  await post('save/mass',{},401)
  assert.equal((await post('signup',credentials)).headers.get('location'),'/admin/?created')
  await post('signup',credentials,409)
  assert.doesNotMatch(await get('/admin/'),/Setup code/)
  await post('login',{...credentials,password:'wrong-password'},401)
  cookie=(await post('login',credentials)).headers.get('set-cookie').split(';')[0]
  await post('save/mass',{},403,'https://example.org')
  const home='/home/index.html'
  const ministries='/ministries/ministries.html'
  assert.equal((await get(ministries)).match(/class="person /g).length,47)
  let revision=0
  async function publish(key,values){
    const editor=await get('/admin/?section='+key)
    assert.match(editor,/Publish/)
    const form=new FormData()
    for(const [k,v] of Object.entries({action:'save',index:-1,revision,...values}))form.set(k,v)
    await post('save/'+key,form)
    revision++
  }
  await publish('announcements',{en:'Sunday <test>',ta:'',body:'Welcome',bodyTa:''})
  assert.match(await get(home),/Sunday &lt;test&gt;/)
  await post('save/announcements',{revision:0,index:0,action:'delete'},409)
  await publish('mass',{index:0,en:'Sunday',ta:'ஞாயிறு',body:'8:45 AM',bodyTa:'காலை 8.45'})
  for(const path of [home,'/mass-timings/mass-timings.html','/home/tamil.html'])assert.match(await get(path),/காலை 8.45/)
  for(const key of ['council','groups','areas','zones']){
    await publish(key,{index:0,en:'Updated '+key,ta:'',members:'Name',membersTa:'',area:'Lane',areaTa:'',number:'1அ',zone:'1'})
    assert.ok((await get(ministries)).includes('Updated '+key))
  }
  const photo=await (await fetch(base+'/ministries/fr-anthony-chandra-vivek.jpg')).blob()
  await publish('photos',{en:'New photo',photo,gallery:'on',home:'on'})
  const src=(await get('/gallery/gallery.html')).match(/src="(\/media\/[^"]+)"/)[1]
  assert.ok((await get(home)).includes(src))
  const uploaded=await (await fetch(base+src)).blob()
  assert.equal(uploaded.type,'image/webp')
  assert.equal((await require('sharp')(Buffer.from(await uploaded.arrayBuffer())).metadata()).width,138)
  const bad=new FormData()
  bad.set('photo',new Blob([new Uint8Array([255,216,255,0])]),'bad.jpg')
  bad.set('action','save')
  bad.set('revision',String(revision))
  bad.set('index','0')
  bad.set('en','Malformed')
  await post('save/photos',bad,400)
  await publish('photos',{index:0,action:'delete'})
  assert.equal((await fetch(base+src)).status,404)
  for(const [index,path,page] of [[0,'/home/church.jpg',home],[6,'/home/hero1.png',null],[7,'/ministries/fr-babiston.png',ministries]]){
    const original=await (await fetch(base+path)).arrayBuffer()
    await publish('photos',{index,photo,en:'Replacement description'})
    assert.equal((await fetch(base+path)).headers.get('content-type'),'image/webp')
    if(page)assert.match(await get(page),/alt="Replacement description"/)
    await publish('photos',{index,action:'restore'})
    assert.deepEqual(await (await fetch(base+path)).arrayBuffer(),original)
  }
  const css=await get('/mass-timings/mass-timings.css')
  assert.doesNotMatch(css,/url\(["']?hero1\.png/)
  await publish('announcements',{index:0,en:'Edited notice',ta:'',body:'Updated announcement',bodyTa:''})
  assert.match(await get(home),/Updated announcement/)
  await publish('announcements',{index:0,action:'delete'})
  assert.doesNotMatch(await get(home),/Updated announcement/)
  for(const key of ['council','groups','areas']){
    await publish(key,{index:0,action:'delete'})
    assert.ok(!(await get(ministries)).includes('Updated '+key))
  }
  await publish('mass',{index:0,action:'delete'})
  for(const path of [home,'/mass-timings/mass-timings.html','/home/tamil.html'])assert.doesNotMatch(await get(path),/காலை 8.45/)
  await post('logout',{})
  await post('save/council',{},401)
  assert.equal((await fetch(base+'/backend/server.cjs')).status,404)
})
