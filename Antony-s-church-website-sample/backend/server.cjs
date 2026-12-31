const http=require('node:http')
const fs=require('node:fs')
const path=require('node:path')

const {randomBytes,scrypt,timingSafeEqual}=require('node:crypto')
const derive=require('node:util').promisify(scrypt)
const {open,check,update}=require('./store.cjs')
const {labels,render,escape,resolveContent}=require('./content.cjs')
const {page,account,dashboard}=require('./admin.cjs')

const root=path.resolve(__dirname,'..')
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.pdf':'application/pdf','.txt':'text/plain','.xml':'application/xml'}
const assets=new Map()
for(const folder of ['home','about','about/history','ministries','contact us','shared','events','gallery','mass-timings']){
  for(const f of fs.readdirSync(path.join(root,folder))){
    if(Object.hasOwn(types,path.extname(f)))assets.set('/'+folder+'/'+f,path.join(root,folder,f))
  }
}
for(const f of ['robots.txt','sitemap.xml'])assets.set('/'+f,path.join(root,f))
for(const f of ['style.css','controls.js'])assets.set('/admin/'+f,path.join(__dirname,f))

const token=()=>randomBytes(24).toString('hex')
const hash=(secret,salt)=>derive(secret,salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024})
async function readForm(req,limit=64*1024){
  check(!(Number(req.headers['content-length'])>limit),'Request too large.',413)
  const chunks=[]
  let size=0
  for await(const chunk of req){
    size+=chunk.length
    check(size<=limit,'Request too large.',413)
    chunks.push(chunk)
  }
  try{
    return await new Response(Buffer.concat(chunks),{headers:{'Content-Type':req.headers['content-type']||''}}).formData()
  }catch{check(false)}
}
const recovery=require('./recovery.cjs')
function createServer(db,origin,setupCode){
  let resetAttempts=[]
  const secure=origin.startsWith('https:')
  const sessions=new Map()
  // One account behind a proxy. Never use untrusted forwarding headers as client IDs.
  let attempts=[]
  const cookie=secure?'__Host-parish':'parish'
  const lifetime=8*3600
  const cookieValue=id=>`${cookie}=${id}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${id?lifetime:0}${secure?'; Secure':''}`
  let active=0
  return http.createServer({headersTimeout:15000,requestTimeout:60000},async(req,res)=>{
    const send=(body,status=200,type=types['.html'])=>{
      res.writeHead(status,{'Content-Type':type})
      res.end(req.method==='HEAD'?undefined:body)
    }
    const redirect=(url,status=303)=>{
      res.writeHead(status,{Location:url})
      res.end()
    }
    res.setHeader('X-Content-Type-Options','nosniff')
    res.setHeader('X-Frame-Options','DENY')
    res.setHeader('Referrer-Policy','strict-origin-when-cross-origin')
    res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()')
    res.setHeader('Content-Security-Policy',"default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-src https://www.google.com https://maps.google.com")
    if(secure)res.setHeader('Strict-Transport-Security','max-age=31536000')
    res.setHeader('Cache-Control','no-store')
    try{
      const url=new URL(req.url,origin)
      let file
      try{file=decodeURIComponent(url.pathname)}catch{check(false)}
      const get=['GET','HEAD'].includes(req.method)
      if(get){
        if(['/', '/index.html','/home/'].includes(file))return redirect('/home/index.html',302)
        if(file==='/admin')return redirect('/admin/')
        const asset=assets.get(file)
        if(file.startsWith('/media/')||/\.(jpg|png)$/.test(file)){
          const picture=await db.image(file)
          if(picture)return send(picture.bytes,200,picture.mime)
        }
        if(asset){
          const ext=path.extname(asset)
          if(ext==='.html')return send(render(file,fs.readFileSync(asset,'utf8'),JSON.parse((await db.state()).data)))
          res.setHeader('Cache-Control','no-cache')
          res.setHeader('Content-Type',types[ext])
          res.setHeader('Content-Length',fs.statSync(asset).size)
          if(req.method==='HEAD')return res.end()
          const stream=fs.createReadStream(asset)
          res.on('close',()=>stream.destroy())
          return stream.on('error',()=>res.destroy()).pipe(res)
        }
      }
      check(file.startsWith('/admin/'),'Page not found.',404)
      res.setHeader('X-Robots-Tag','noindex, nofollow')
      res.setHeader('Content-Security-Policy',"default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
      const now=Date.now()
      for(const [id,session] of sessions)if(session.end<=now)sessions.delete(id)
      const sid=(req.headers.cookie||'').split(/;\s*/).find(s=>s.startsWith(cookie+'='))?.split('=')[1]
      const user=await db.priest()
      if(sessions.get(sid)?.salt!==user?.salt)sessions.delete(sid)
      if(!user&&!setupCode)return send(page('Parish office','<h1>Registration is disabled</h1><p>Contact the website administrator for first setup.</p>'),503)
      if(get && file==='/admin/'){
        if(!sessions.has(sid))return send(account(!user,user&&url.searchParams.has('created'),user&&url.searchParams.has('changed')))
        const key=url.searchParams.get('section')||'announcements'
        check(Object.hasOwn(labels,key))
        const {data,revision}=await db.state()
        return send(dashboard(key,resolveContent(JSON.parse(data)),revision,url.searchParams.has('saved')))
      }
      const recoveryRoute=user&&(file==='/admin/forgot'||file==='/admin/reset')
      if(get&&recoveryRoute)return send(recovery.form())
      check(req.method==='POST','Page not found.',404)
      check(req.headers.origin===origin,'Open the editor using its configured address.',403)
      if(recoveryRoute){
        resetAttempts=resetAttempts.filter(t=>now-t<60000)
        check(resetAttempts.length<5,'Please wait a minute before trying again.',429)
        resetAttempts.push(now)
        const form=await readForm(req,8192)
        const password=form.get('password')
        if(typeof password!=='string'||password.length<12||password.length>128||password!==form.get('confirm'))
          return send(recovery.form('Enter the same 12 to 128 character password twice.'),400)
        if(!recovery.matches(form.get('code'),user.recovery_hash))
          return send(recovery.form('Invalid or already used recovery code.'),400)
        const salt=token()
        check(active<2,'Please try again shortly.',429)
        active++
        try{
          check(await db.resetPassword(user,salt,await hash(password,salt)),'Code already used or replaced.',409)
        }finally{active--}
        resetAttempts=[]
        sessions.clear()
        attempts=[]
        res.setHeader('Set-Cookie',cookieValue(''))
        return redirect('/admin/?changed')
      }
      if(file==='/admin/signup'||file==='/admin/login'){
        const signup=file==='/admin/signup'
        check(!signup||!user,'Registration is closed.',409)
        attempts=attempts.filter(t=>now-t<60000)
        check(attempts.length<8,'Please wait a minute before trying again.',429)
        attempts.push(now)
        const form=await readForm(req,8192)
        const email=String(form.get('email')||'').trim().toLowerCase()
        const password=form.get('password')
        check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)&&email.length<=254,'Enter a valid email.')
        check(typeof password==='string'&&password.length>=12&&password.length<=128,'Use 12 to 128 characters.')
        check(!signup||(setupCode&&form.get('code')===setupCode),'Incorrect setup code.',403)
        check(signup||user,'Complete signup first.')
        const salt=signup?token():user.salt
        check(active<2,'Please try again shortly.',429)
        let digest
        active++
        try{digest=await hash(password,salt)}finally{active--}
        if(signup){
          check(await db.signup(email,salt,digest),'Registration is closed.',409)
          setupCode=null
          return redirect('/admin/?created')
        }
        check(timingSafeEqual(user.hash,digest)&&user.email===email,'Incorrect email or password.',401)
        let issued
        if(!user.recovery_hash||form.get('replaceCode')==='yes'){
          issued=recovery.issue()
          check(await db.setRecovery(user,issued.hash),'Account changed. Sign in again.',409)
        }
        attempts=[]
        sessions.delete(sid)
        if(sessions.size>=8)sessions.delete(sessions.keys().next().value)
        const id=token()
        sessions.set(id,{end:Date.now()+lifetime*1000,salt:user.salt})
        res.setHeader('Set-Cookie',cookieValue(id))
        if(issued)return send(recovery.show(issued.code))
        return redirect('/admin/')
      }
      check(sessions.has(sid),'Log in to continue.',401)
      if(file==='/admin/logout'){
        sessions.delete(sid)
        res.setHeader('Set-Cookie',cookieValue(''))
        return redirect('/admin/')
      }
      const key=file.match(/^\/admin\/save\/([a-z]+)$/)?.[1]
      check(key && Object.hasOwn(labels,key))
      const form=await readForm(req,key==='photos'?6*1024*1024:64*1024)
      check(sessions.get(sid)?.end>Date.now(),'Log in again.',401)
      await update(db,key,form)
      if(key==='photos'&&form.has('bulk')){
        return send(JSON.stringify({revision:Number(form.get('revision'))+1}),200,'application/json')
      }
      return redirect('/admin/?section='+key+'&saved')
    }catch(err){
      if(!err.status)console.error('Request failed',err.code||err.name)
      send(page('Parish office',`<h1>${err.status?escape(err.message):'Request failed.'}</h1><a href="/admin/">Return to parish office</a>`),err.status||500)
    }
  })
}
async function start(){
  const port=Number(process.env.PORT||3000)
  const production=process.env.NODE_ENV==='production'
  const origin=process.env.SITE_ORIGIN||(production?'https://stantonysshrinetuty.com':'http://localhost:'+port)
  if(production&&(!origin.startsWith('https://')||new URL(origin).origin!==origin))throw Error('Invalid HTTPS origin')
  const secret=process.env.PARISH_SETUP_CODE
  if(secret&&!/^[a-f0-9]{48}$/i.test(secret))throw Error('Invalid setup code format')
  const host=production?'0.0.0.0':'127.0.0.1'
  // hPanel can create its database connection after the initial deployment.
  if(production&&!process.env.DATABASE_URL&&!process.env.DB_NAME){
    console.warn('Connect Hostinger MySQL and restart the app.')
    return http.createServer((req,res)=>{
      res.writeHead(200,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex'})
      res.end("St. Antony's Shrine - Website setup in progress.")
    }).listen(port,host)
  }
  const db=await open()
  const user=await db.priest()
  const code=user?null:production?secret:randomBytes(10).toString('hex')
  const server=createServer(db,origin,code).listen(port,host,()=>{
    console.log('Parish office '+origin+'/admin/')
    if(code&&!production)console.log('Private one-time signup code:',code)
  })
  const shutdown=()=>server.close()
  const cleanup=()=>{
    process.off('SIGTERM',shutdown)
    process.off('SIGINT',shutdown)
    db.close().catch(()=>console.error('Database shutdown failed'))
  }
  server.once('close',cleanup)
  process.once('SIGTERM',shutdown)
  process.once('SIGINT',shutdown)
  return server
}
function launch(){
  start().catch(err=>{
    console.error('Startup failed. Check MySQL and site settings.',err.code||err.name)
    process.exitCode=1
  })
}
if(require.main===module)launch()
module.exports={createServer,start,launch}
