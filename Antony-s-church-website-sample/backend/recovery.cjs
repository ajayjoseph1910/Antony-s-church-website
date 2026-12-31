const {randomInt,randomBytes,createHmac,timingSafeEqual}=require('node:crypto')
const {page}=require('./admin.cjs')

function mailer(env=process.env,request=fetch){
  const key=env.RESEND_API_KEY?.trim()
  const sender=env.RESEND_FROM?.trim()||'recovery@stantonysshrinetuty.com'
  if(!key||!/^[-a-z0-9._+]+@[-a-z0-9.]+$/i.test(sender))return null
  return {
    async sendMail({to,subject,text}){
      const response=await request('https://api.resend.com/emails',{
        method:'POST',redirect:'error',signal:AbortSignal.timeout(15000),
        headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
        body:JSON.stringify({from:"St. Antony's Shrine <"+sender+">",to:[to.address],subject,text})
      })
      if(!response.ok)throw Object.assign(new Error('Email rejected'),{code:'RESEND_'+response.status})
    }
  }
}

function form(reset=false,error=''){
  const title=reset?'Reset password':'Forgot password?'
  return page(title,`<form class="account" method="post" action="/admin/${reset?'reset':'forgot'}">
    <h1>${title}</h1>
    ${error?'<p role="alert">'+error+'</p>':''}
    ${reset?`<p>If the email matches the parish account, check its inbox and spam folder. The code expires in 10 minutes.</p>
      <label>Email code<input name="code" inputmode="numeric" pattern="[0-9]{8}" maxlength="8" autocomplete="one-time-code" required></label>
      <label>New password (12–128 characters)<input id="password" type="password" name="password" minlength="12" maxlength="128" autocomplete="new-password" required></label>
      <button type="button" id="peek" aria-controls="password" aria-pressed="false">Show password</button>
      <label>Confirm new password<input type="password" name="confirm" minlength="12" maxlength="128" autocomplete="new-password" required></label>
      <button class="primary">Change password</button>
      <p><a href="/admin/forgot">Request another code</a> · Wait at least one minute between requests.</p>`:
      `<label>Registered email address<input name="email" type="email" autocomplete="email" maxlength="254" required></label>
      <button class="primary">Email me a code</button><p><a href="/admin/reset">I already have a code</a></p>`}
    <p><a href="/admin/">Back to login</a></p></form>`)
}

// One account per server. Restarting the process invalidates pending codes.
function recovery(transport,clock=Date.now){
  const key=randomBytes(32)
  const digest=code=>createHmac('sha256',key).update(code).digest()
  let pending,requests=[]
  return {
    enabled:Boolean(transport),
    request(email,user){
      const now=clock()
      requests=requests.filter(t=>now-t<3600000)
      if(!transport||email!==user.email||requests.length>=5||now-requests.at(-1)<60000)return
      requests.push(now)
      const code=String(randomInt(100000000)).padStart(8,'0')
      const entry={digest:digest(code),salt:user.salt,expires:now+600000,left:5}
      pending=entry
      transport.sendMail({
        to:{address:user.email},subject:"St. Antony's Shrine password reset",
        text:`Your parish office password reset code is ${code}. It expires in 10 minutes. Never share this code. If you did not request this, ignore this email.`
      }).catch(err=>{
        if(pending===entry)pending=null
        console.error('Reset email failed',err.code||err.name)
      })
    },
    consume(code,user){
      if(!pending||pending.salt!==user.salt||clock()>=pending.expires)return false
      const ok=timingSafeEqual(pending.digest,digest(code))
      if(--pending.left===0||ok)pending=null
      return ok
    }
  }
}
module.exports={mailer,recovery,form}
