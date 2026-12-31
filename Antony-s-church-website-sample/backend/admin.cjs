const {labels,albums,albumFor,escape:e}=require('./content.cjs')
const fields = {
  address:['en','ta'],
  hours:['en','ta'],
  announcements:['en','ta','body','bodyTa'],
  mass:['en','ta','body','bodyTa'],
  photos:['en'],
  council:['en','ta','role','roleTa'],
  groups:['number','en','ta','members','membersTa'],
  areas:['zone','en','ta','area','areaTa','members','membersTa'],
  zones:['en','ta','members','membersTa']
}
const titles={ta:'Tamil',bodyTa:'Tamil details',number:'Group number',members:'Names, one per line',membersTa:'Tamil names, in the same order',area:'Streets / area',areaTa:'Tamil streets / area'}

titles.role='Position or committee'
titles.roleTa='Tamil position or committee'
function page(title,content){
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="robots" content="noindex,nofollow"><title>${e(title)} | St. Antony’s Shrine</title>
    <link rel="stylesheet" href="/admin/style.css"><script defer src="/admin/controls.js"></script></head>
    <body><header><a href="/">✝ &nbsp; St. Antony’s Shrine</a><span>Parish office</span></header><main>${content}</main></body></html>`
}
function account(setup,created,changed=false){
  const title=setup?'Create the priest’s account':'Log in'
  return page(title,`<form class="account" method="post" action="/admin/${setup?'signup':'login'}">
    <h1>${title}</h1>
    ${created?'<p role="status">Account created. Please log in.</p>':''}
    ${changed?'<p role="status">Password changed. Log in with your new password.</p>':''}
    ${setup?'<p>Registration closes once this account is created.</p><label>Private setup code<input type="password" name="code" required autocomplete="off"></label>':''}
    <label>Email address<input type="email" name="email" autocomplete="username" maxlength="254" required></label>
    <label>Password<input id="password" name="password" type="password" autocomplete="${setup?'new':'current'}-password" minlength="12" maxlength="128" required></label>
    <button type="button" id="peek" aria-controls="password" aria-pressed="false">Show password</button>
    ${setup?'<p>Use at least 12 characters.</p>':'<label><input type="checkbox" name="replaceCode" value="yes"> Replace my recovery code on login (invalidates the old code)</label>'}
    <button class="primary">${setup?'Create account':'Log in'}</button>
    ${setup?'':'<p><a href="/admin/forgot">Forgot password?</a></p>'}</form>`)
}
function bulkUpload(revision){
  return `<details id="bulk">
    <summary>Upload multiple photos</summary>
    <form id="bulk-form" data-revision="${revision}">
      <fieldset>
        <legend>Publish to the gallery</legend>
        <label>Choose how to upload
          <select id="bulk-mode">
            <option value="files">Photos for one album</option>
            <option value="folder">Folder containing albums</option>
          </select>
        </label>
        <div id="bulk-single">
          <label>Gallery album<select id="bulk-album">${albums.map(a=>`<option value="${a.id}">${a.en}</option>`).join('')}</select></label>
          <label>Select photos<input id="bulk-files" type="file" multiple accept="image/jpeg,image/png,image/webp"></label>
        </div>
        <div id="bulk-directory" hidden>
          <p>Choose the parent folder. Each photo’s folder name determines its album.</p>
          <label>Select folder<input id="bulk-folder" type="file" webkitdirectory multiple></label>
        </div>
        <p>JPEG, PNG or WebP · Up to 5 MB and 25 megapixels per photo. You can edit descriptions after publishing.</p>
        <p id="bulk-count"></p>
        <button class="primary" disabled>Publish photos</button>
      </fieldset>
      <progress hidden></progress>
      <p role="status" hidden></p>
      <ul hidden></ul>
      <a hidden href="/admin/?section=photos">Refresh image list</a>
    </form>
  </details>`
}
function dashboard(key,data,revision,saved){
  const photos=key==='photos'
  function form(row,i){
    const add=i===-1
    const name=key==='hours'?'Office hours in English':photos?'Image description':['announcements','mass'].includes(key)?'Heading':'Name'
    const controls=fields[key].map(f=>{
      const value=e(row[f])
      if(f==='zone')return `<label>Zone<select name="zone">${data.zones.map((z,j)=>`<option value="${j+1}" ${Number(row.zone)===j+1?'selected':''}>${e(z.en)}</option>`).join('')}</select></label>`
      const label=key==='address'?(f==='en'?'Full address in English':'Full address in Tamil'):f==='en'?name:f==='body'?(key==='mass'?'Schedule, one line per time':'Message'):titles[f]
      const attr=`name="${f}" ${['en','number','body'].includes(f)?'required':''}`
      return `<label>${label}${/^(body|members)/.test(f)?`<textarea ${attr} maxlength="4000" rows="4">${value}</textarea>`:`<input ${attr} maxlength="250" value="${value}">`}</label>`
    }).join('')
    const fixed=key==='zones'||key==='address'||(photos&&row.src&&!row.src.startsWith('/media/'))
    return `<details><summary>${photos&&!add?`<img src="${e(row.src)}" alt="">`:''}${add?'+ Add new entry':e(row.en)}</summary>
      <form method="post" action="/admin/save/${key}" enctype="multipart/form-data">
      <input type="hidden" name="revision" value="${revision}"><input type="hidden" name="index" value="${i}">
      <div class="fields">${controls}</div>
      ${photos?`<label>${add?'Upload':'Replace'} image (JPEG, PNG or WebP, max 5 MB)<input name="photo" type="file" accept="image/jpeg,image/png,image/webp" ${add?'required':''}></label>
        <label><input type="checkbox" name="gallery" ${add||row.gallery?'checked':''}> Gallery</label>
        <label>Gallery album<select name="album">${albums.map(a=>`<option value="${a.id}" ${albumFor(row)===a.id?'selected':''}>${e(a.en)}</option>`).join('')}</select></label>
        <label><input type="checkbox" name="home" ${row.home?'checked':''}> Homepage gallery</label>`:''}
      <button class="primary" name="action" value="save">Publish</button>
      ${!add&&!fixed?'<button class="danger" name="action" value="delete" formnovalidate>Delete</button>':''}
      ${!add&&photos&&fixed?'<button name="action" value="restore" formnovalidate>Restore original</button>':''}
      </form></details>`
  }
  return page(labels[key],`<form method="post" action="/admin/logout"><button class="logout">Log out</button></form>
    <h1>${labels[key]}</h1>
    <nav>${Object.entries(labels).map(([id,label])=>`<a href="/admin/?section=${id}" ${id===key?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
    ${saved?'<p role="status">Published successfully.</p>':''}
    ${data.published[key]===false?'<p>This section uses the website files. Publishing an edit switches this section to the admin panel.</p>':''}
    ${data.published[key]?`<p>This section uses admin edits.</p>
      <details><summary>Use website files again</summary>
      <form method="post" action="/admin/save/${key}" enctype="multipart/form-data">
        <input type="hidden" name="revision" value="${revision}">
        <label><input type="checkbox" name="confirm" value="yes" required> Discard all admin edits in ${labels[key]} and show the website files.</label>
        <button class="danger" name="action" value="defaults">Use website files</button>
      </form></details>`:''}
    <p>${photos?'Replacing an image updates every page that uses it.':'Tamil fields are optional. Empty translations use the English text.'} Changes are public when you publish.</p>
    ${photos?bulkUpload(revision):''}
    ${key==='zones'||key==='address'?'':form({},-1)}${data[key].map(form).join('')}`)
}
module.exports={fields,account,page,dashboard}
