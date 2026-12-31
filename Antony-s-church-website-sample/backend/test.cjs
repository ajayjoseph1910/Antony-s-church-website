const test=require('node:test')
const assert=require('node:assert/strict')
const {once}=require('node:events')
const {open}=require('./store.cjs')
const {createServer}=require('./server.cjs')
const {albumFor}=require('./content.cjs')

test('legacy directory defaults follow files while edited records survive',()=>{
  const {resolveContent,initial}=require('./content.cjs')
  const old={...structuredClone(initial),...structuredClone(require('./directory.json'))}
  delete old.published
  delete old.address
  delete old.hours
  old.council[0].en='Saved president'
  const data=resolveContent(old)
  assert.equal(data.council[0].en,'Saved president')
  assert.equal(data.council[9].en,'Mrs.Ponselvi')
  assert.equal(data.published.zones,false)
  assert.match(data.zones[0].members,/Mrs\.Leena/)
  assert.match(data.address[0].en,/VE Road/)
  assert.equal(data.published.hours,false)
  assert.equal(data.hours[0].en,'9:30 AM–12:30 PM')
})

test('existing ministry photo appears in its album',()=>{
  assert.equal(albumFor({src:'/home/church2.jpg'}),'ministries')
  assert.equal(albumFor({src:'/home/church2.jpg',album:'church'}),'church')
})

test('one-time account and publishing through the HTTP server',async t=>{
  assert.equal(process.env.DB_NAME,'shrine_test')
  assert.ok(!process.env.DATABASE_URL)
  const db=await open()
  const origin='http://localhost:3000'
  const server=createServer(db,origin,'setup')
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  t.after(async()=>{server.close();await db.close()})
  const base='http://127.0.0.1:'+server.address().port
  let cookie=''
  const get=async path=>(await fetch(base+path,{headers:{cookie}})).text()
  const post=async(path,body,status=303,from=origin)=>{
    const res=await fetch(base+'/admin/'+path,{method:'POST',headers:{cookie,origin:from},redirect:'manual',
      body:body instanceof FormData?body:new URLSearchParams(body)})
    if(res.status!==status)assert.fail("Unexpected HTTP status "+res.status+" for "+path)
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
  const first=await post('login',credentials,200)
  cookie=first.headers.get('set-cookie').split(';')[0]
  const code=(await first.text()).match(/<code class="recovery-code">([a-f0-9-]+)<\/code>/)[1]
  await post('save/mass',{},403,'https://example.org')
  const home='/home/index.html'
  const ministries='/ministries/ministries.html'
  assert.match((await fetch(base+'/contact%20us/contact.html')).headers.get('content-security-policy'),/frame-src https:\/\/www\.google\.com https:\/\/maps\.google\.com/)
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
  assert.match(await get(home),/data-key="firstthursday"/)
  assert.match(await get(ministries),/Mrs\.Ponselvi/)
  assert.match(await get('/contact%20us/contact.html'),/VE Road/)
  const contact='/contact%20us/contact.html'
  assert.match(await get(contact),/9:30 AM–12:30 PM/)
  assert.match(await get(contact),/3:30 PM–6:00 PM/)
  await publish('hours',{index:0,en:'10:00 AM–noon',ta:''})
  assert.match(await get(contact),/10:00 AM–noon/)
  assert.match(await get(contact),/3:30 PM–6:00 PM/)
  assert.match(await get(home),/data-key="firstthursday"/)
  await publish('hours',{action:'defaults',confirm:'yes'})
  assert.match(await get(contact),/9:30 AM–12:30 PM/)
  await post('save/announcements',{revision:0,index:0,action:'delete'},409)
  await publish('mass',{index:0,en:'Sunday',ta:'ஞாயிறு',body:'8:45 AM',bodyTa:'காலை 8.45'})
  for(const path of [home,'/mass-timings/mass-timings.html','/home/tamil.html'])assert.match(await get(path),/காலை 8.45/)
  for(const key of ['council','groups','areas','zones']){
    await publish(key,{index:0,en:'Updated '+key,ta:'',members:'Name',membersTa:'',area:'Lane',areaTa:'',number:'1அ',zone:'1'})
    assert.ok((await get(ministries)).includes('Updated '+key))
  }
  const photo=await (await fetch(base+'/ministries/fr-anthony-chandra-vivek.jpg')).blob()
  assert.match(await get('/admin/?section=photos'),/Gallery album/)
  await publish('photos',{en:'New photo',photo,gallery:'on',home:'on',album:'festivals'})
  const galleryPage=await get('/gallery/gallery.html')
  assert.match(galleryPage,/id="album-festivals"/)
  assert.match(galleryPage,/id="album-devotees"/)
  const festival=galleryPage.match(/<section class="album-panel" id="album-festivals">([\s\S]*?)<\/section>/)[1]
  const church=galleryPage.match(/<section class="album-panel" id="album-church">([\s\S]*?)<\/section>/)[1]
  const src=galleryPage.match(/src="(\/media\/[^"]+)"/)[1]
  assert.ok(festival.includes(src))
  assert.ok(!church.includes(src))
  await post('save/photos',{revision,index:0,action:'save',en:'New photo',album:'other',gallery:'on'},400)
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
  for(const [index,path,page] of [[0,'/home/church.jpg',home],[6,'/home/hero1.webp',null],[7,'/ministries/fr-babiston.png',ministries]]){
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
  await publish('address',{index:0,en:'Test Street & Lane',ta:'சோதனை சாலை'})
  for(const path of [home,'/about/about.html','/contact%20us/contact.html']){
    const page=await get(path)
    assert.match(page,/Test Street &amp; Lane/)
    assert.doesNotMatch(page,/VE Road/)
  }
  assert.match(await get('/home/tamil.html'),/<p>சோதனை சாலை\.<\/p>/)
  await post('save/address',{revision,action:'defaults'},400)
  await publish('address',{action:'defaults',confirm:'yes'})
  assert.match(await get('/contact%20us/contact.html'),/VE Road/)
  assert.match(await get(ministries),/Updated zones/)
  for(const path of [home,'/mass-timings/mass-timings.html','/home/tamil.html'])assert.doesNotMatch(await get(path),/காலை 8.45/)
  assert.match(await get('/admin/forgot'),/Recovery code/)
  await post('reset',{},403,'https://example.org')
  const password='new example password'
  const change={code,password,confirm:password}
  await post('reset',{...change,confirm:'mismatch'},400)
  await post('reset',{...change,code:'wrong'},400)
  await post('reset',change)
  await post('reset',change,400)
  await post('save/council',{},401)
  await post('login',credentials,401)
  cookie=(await post('login',{email:credentials.email,password},200)).headers.get('set-cookie').split(';')[0]
  assert.match(await get('/admin/'),/Log out/)
  await post('logout',{})
  await post('save/council',{},401)
  assert.equal((await fetch(base+'/backend/server.cjs')).status,404)
})

test('replacing a recovery code invalidates its previous value',()=>{
  const recovery=require('./recovery.cjs')
  const first=recovery.issue()
  const next=recovery.issue()
  assert.equal(recovery.matches(first.code,next.hash),false)
  assert.equal(recovery.matches(next.code,next.hash),true)
})
