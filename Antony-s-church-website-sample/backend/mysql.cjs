const mysql=require('mysql2/promise')
const {initial}=require('./content.cjs')

function config(env){
  let {DB_HOST:host='127.0.0.1',DB_USER:user,DB_PASSWORD:password,DB_NAME:database,DB_PORT:port=3306}=env
  if(env.DATABASE_URL){
    const url=new URL(env.DATABASE_URL)
    if(url.protocol!=='mysql:')throw Error('Expected mysql URL')
    host=url.hostname
    port=url.port||3306
    user=decodeURIComponent(url.username)
    password=decodeURIComponent(url.password)
    database=decodeURIComponent(url.pathname.slice(1))
  }
  if(!user||!database||!password||!['localhost','127.0.0.1'].includes(host))throw Error('Check the local Hostinger MySQL connection settings')
  // Only the local MySQL service is supported. Never enable key retrieval for a remote host.
  return {host:'127.0.0.1',port:Number(port),user,password,database,
    allowPublicKeyRetrieval:true,charset:'utf8mb4',connectionLimit:4,queueLimit:32,connectTimeout:8000}
}

async function open(env=process.env){
  const pool=mysql.createPool(config(env))
  try{
    await pool.query('CREATE TABLE IF NOT EXISTS shrine_priest (id TINYINT PRIMARY KEY,email VARCHAR(254) NOT NULL,salt VARCHAR(96) NOT NULL,hash BINARY(64) NOT NULL,recovery_hash BINARY(32) NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4')
    const [columns]=await pool.query("SHOW COLUMNS FROM shrine_priest LIKE 'recovery_hash'")
    if(!columns.length){
      try{await pool.query('ALTER TABLE shrine_priest ADD COLUMN recovery_hash BINARY(32) NULL')}
      catch(error){if(error.code!=='ER_DUP_FIELDNAME')throw error}
    }
    await pool.query('CREATE TABLE IF NOT EXISTS shrine_content (id TINYINT PRIMARY KEY,revision INT UNSIGNED NOT NULL,data LONGTEXT NOT NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4')
    await pool.query('CREATE TABLE IF NOT EXISTS shrine_images (src VARCHAR(191) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,mime VARCHAR(64) NOT NULL,bytes MEDIUMBLOB NOT NULL) ENGINE=InnoDB')
    await pool.execute('INSERT INTO shrine_content(id,revision,data) VALUES(1,0,?) ON DUPLICATE KEY UPDATE id=1',[JSON.stringify(initial)])
    return {
      async priest(){return (await pool.query('SELECT * FROM shrine_priest WHERE id=1'))[0][0]},
      async setRecovery(user,hash){
        const [result]=await pool.execute('UPDATE shrine_priest SET recovery_hash=? WHERE id=1 AND salt=? AND recovery_hash <=> ?',[hash,user.salt,user.recovery_hash])
        return result.affectedRows===1
      },
      async resetPassword(user,salt,digest){
        const [result]=await pool.execute('UPDATE shrine_priest SET salt=?,hash=?,recovery_hash=NULL WHERE id=1 AND salt=? AND recovery_hash=?',[salt,digest,user.salt,user.recovery_hash])
        return result.affectedRows===1
      },
      async signup(email,salt,digest){
        try{
          await pool.execute('INSERT INTO shrine_priest (id,email,salt,hash) VALUES(1,?,?,?)',[email,salt,digest])
          return true
        }catch(err){if(err.code==='ER_DUP_ENTRY')return false;throw err}
      },
      async state(){return (await pool.query('SELECT revision,data FROM shrine_content WHERE id=1'))[0][0]},
      async image(src){return (await pool.execute('SELECT mime,bytes FROM shrine_images WHERE src=?',[src]))[0][0]},
      async edit(fn){
        const connection=await pool.getConnection()
        try{
          await connection.beginTransaction()
          const [[state]]=await connection.query('SELECT revision,data FROM shrine_content WHERE id=1 FOR UPDATE')
          const data=await fn(state,{
            remove:src=>connection.execute('DELETE FROM shrine_images WHERE src=?',[src]),
            replace:(src,mime,bytes)=>connection.execute('REPLACE INTO shrine_images(src,mime,bytes) VALUES(?,?,?)',[src,mime,bytes])
          })
          await connection.execute('UPDATE shrine_content SET revision=revision+1,data=? WHERE id=1',[JSON.stringify(data)])
          await connection.commit()
        }catch(error){await connection.rollback();throw error}
        finally{connection.release()}
      },
      close:()=>pool.end()
    }
  }catch(error){await pool.end();throw error}
}
module.exports={open}
