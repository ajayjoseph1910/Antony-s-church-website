// Disposable local MySQL instance for preview and integration tests.
const fs=require('node:fs')
const os=require('node:os')
const path=require('node:path')
const net=require('node:net')
const {once}=require('node:events')
const {randomBytes}=require('node:crypto')
const {spawn,execFileSync}=require('node:child_process')
const mysql=require('mysql2/promise')

async function run(){
  const preview=process.argv[2]==='preview'
  const exe=process.env.MYSQLD_PATH || (process.platform==='win32'
    ? 'C:/Program Files/MySQL/MySQL Server 8.0/bin/mysqld.exe' : 'mysqld')
  const probe=net.createServer().listen(0,'127.0.0.1')
  await once(probe,'listening')
  const port=probe.address().port
  await new Promise(resolve=>probe.close(resolve))
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'shrine-sandbox-'))
  const data=path.join(dir,'data')
  const init=path.join(dir,'init.sql')
  const password=randomBytes(32).toString('hex')
  const args=['--no-defaults','--datadir='+data,'--console']
  let child,conn,closed
  try{
    execFileSync(exe,[...args,'--initialize-insecure'],{windowsHide:true})
    fs.writeFileSync(init,"ALTER USER 'root'@'localhost' IDENTIFIED BY '"+password+"';\nCREATE DATABASE shrine_test CHARACTER SET utf8mb4;\nCREATE DATABASE shrine_restart CHARACTER SET utf8mb4;\n",{mode:0o600})
    child=spawn(exe,[...args,'--bind-address=127.0.0.1','--port='+port,'--mysqlx=OFF',
      '--init-file='+init,'--innodb-buffer-pool-size=64M'],{windowsHide:true,stdio:'ignore'})
    closed=once(child,'exit')
    for(let i=0;i<100 && child.exitCode===null;i++){
      try{
        conn=await mysql.createConnection({host:'127.0.0.1',port,user:'root',password,allowPublicKeyRetrieval:true,database:'shrine_test'})
        break
      }catch(error){
        if(error.code!=='ECONNREFUSED')throw error
        await new Promise(resolve=>setTimeout(resolve,200))
      }
    }
    if(!conn)throw Error('Temporary MySQL did not start')
    fs.unlinkSync(init)
    const env={...process.env,DB_NAME:'shrine_test',DB_PORT:String(port),DB_USER:'root',
      DB_HOST:'127.0.0.1',DB_PASSWORD:password,NODE_ENV:'development',PORT:'3000'}
    for(const key of ['DATABASE_URL','SITE_ORIGIN','PARISH_SETUP_CODE'])delete env[key]
    if(preview)console.log('Temporary preview at http://localhost:3000 — edits disappear on exit.')
    const command=preview?['backend/server.cjs']:['--test','backend/test.cjs','backend/production.test.cjs']
    const app=spawn(process.execPath,command,{env,stdio:'inherit',windowsHide:true})
    process.once('SIGINT',()=>app.kill())
    const [code]=await once(app,'exit')
    process.exitCode=code??1
  }finally{
    if(conn)await conn.query('SHUTDOWN').catch(()=>{})
    if(child && child.exitCode===null){
      if(!conn)child.kill()
      await closed
    }
    fs.rmSync(dir,{recursive:true,force:true,maxRetries:4})
  }
}
run().catch(error=>{console.error(error.message);process.exitCode=1})
