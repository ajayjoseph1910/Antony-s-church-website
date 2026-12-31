const {randomBytes,createHash,timingSafeEqual}=require('node:crypto')
const {page}=require('./admin.cjs')

function digest(code){
  return createHash('sha256').update(code).digest()
}

function issue(){
  const raw=randomBytes(16).toString('hex')
  return {code:raw.match(/.{4}/g).join('-'),hash:digest(raw)}
}

function matches(input,stored){
  const code=String(input||'').replace(/[\s-]/g,'').toLowerCase()
  return Boolean(stored && /^[a-f0-9]{32}$/.test(code) && timingSafeEqual(digest(code),stored))
}

function show(code){
  return page('Save your recovery code',`<section class="account">
    <h1>Save your recovery code</h1>
    <p>Write down this code and keep it in a secure place. Anyone with it can reset your password.</p>
    <p><code class="recovery-code">${code}</code></p>
    <p>This code is shown once. It replaces any previous code. If you lose it, log out and select Replace my recovery code when signing in again.</p>
    <a href="/admin/">I saved the code. Open dashboard</a></section>`)
}

function form(error=''){
  return page('Reset password',`<form class="account" method="post" action="/admin/reset">
    <h1>Reset password</h1>
    ${error?'<p role="alert">'+error+'</p>':''}
    <p>Enter the private recovery code you saved after signing in. Each code works once.</p>
    <label>Recovery code<input name="code" type="password" autocomplete="off" maxlength="80" required></label>
    <label>New password (12 to 128 characters)<input id="password" type="password" name="password" minlength="12" maxlength="128" autocomplete="new-password" required></label>
    <button type="button" id="peek" aria-controls="password" aria-pressed="false">Show password</button>
    <label>Confirm new password<input type="password" name="confirm" minlength="12" maxlength="128" autocomplete="new-password" required></label>
    <button class="primary">Change password</button>
    <a href="/admin/">Back to login</a></form>`)
}
module.exports={issue,matches,show,form}
