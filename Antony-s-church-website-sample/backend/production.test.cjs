const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {once}=require('node:events')
const {randomBytes}=require('node:crypto')
const {start}=require('./server.cjs')

test('production startup, private signup and persistence',async t=>{
  const origin='https://stantonysshrinetuty.com'
  assert.equal(process.env.DB_NAME,'shrine_test')
  assert.ok(!process.env.DATABASE_URL)
  Object.assign(process.env,{NODE_ENV:'production',SITE_ORIGIN:origin,PORT:'0'})
  delete process.env.PARISH_SETUP_CODE
  delete process.env.DB_NAME
  const holding=await start()
  await once(holding,'listening')
  assert.match(await (await fetch('http://127.0.0.1:'+holding.address().port+'/')).text(),/setup in progress/)
  holding.close()
  process.env.DATABASE_URL='mysql://root:'+process.env.DB_PASSWORD+'@127.0.0.1:'+process.env.DB_PORT+'/shrine_restart'
  const code=randomBytes(24).toString('hex')
  process.env.PARISH_SETUP_CODE=code
  let server
  const run=async()=>{
    server=await start()
    await once(server,'listening')
    return 'http://127.0.0.1:'+server.address().port
  }
  const stop=async()=>{
    const closed=once(server,'close')
    server.close()
    await closed
  }
  t.after(async()=>{
    if(server?.listening)await stop()

  })
  let base=await run()
  const submit=(route,form)=>fetch(base+'/admin/'+route,{method:'POST',redirect:'manual',headers:{origin},body:new URLSearchParams(form)})
  const user={email:'office@example.org',password:randomBytes(24).toString('hex')}
  assert.equal((await submit('signup',{...user,code})).status,303)
  const cookie=(await submit('login',user)).headers.get('set-cookie').split(';')[0]
  const save=await fetch(base+'/admin/save/announcements',{
    method:'POST',redirect:'manual',headers:{origin,cookie},
    body:new URLSearchParams({revision:0,index:-1,action:'save',en:'Restart notice',ta:'',body:'Persistent message',bodyTa:''})
  })
  assert.equal(save.status,303)
  const photo=new FormData()
  for(const [k,v] of Object.entries({index:-1,action:'save',revision:1,en:'Restart image',gallery:'on'}))photo.set(k,v)
  photo.set('photo',new Blob([fs.readFileSync('ministries/fr-babiston.png')]),'father.png')
  assert.equal((await fetch(base+'/admin/save/photos',{method:'POST',redirect:'manual',headers:{origin,cookie},body:photo})).status,303)
  await stop()
  delete process.env.PARISH_SETUP_CODE
  base=await run()
  assert.match(await (await fetch(base+'/home/index.html')).text(),/Persistent message/)
  const html=await (await fetch(base+'/gallery/gallery.html')).text()
  const src=html.match(/src="(\/media\/[^"]+)"/)[1]
  assert.equal((await fetch(base+src)).headers.get('content-type'),'image/webp')
  const login=await submit('login',user)
  assert.equal(login.status,303)
  assert.match(login.headers.get('set-cookie'),/^__Host-parish=.*HttpOnly.*SameSite=Strict.*Secure/)
  assert.equal((await submit('signup',{...user,code})).status,409)
  const map=await (await fetch(base+'/sitemap.xml')).text()
  const links=Array.from(map.matchAll(/<loc>(.*?)<\/loc>/g))
  assert.equal(links.length,8)
  for(const [,url] of links){
    const page=await fetch(base+new URL(url).pathname)
    assert.equal(page.status,200)
    assert.match(page.headers.get('content-security-policy'),/object-src 'none'/)
    assert.ok(page.headers.has('strict-transport-security'))
    assert.ok(!(await page.text()).includes(code))
  }
})
