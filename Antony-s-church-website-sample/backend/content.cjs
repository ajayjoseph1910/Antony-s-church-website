const directory = require('./directory.json')
const albums = [
  {id:'church', en:'Church', ta:'திருத்தலம்'},
  {id:'festivals', en:'Festivals', ta:'திருவிழாக்கள்'},
  {id:'celebrations', en:'Celebrations', ta:'கொண்டாட்டங்கள்'},
  {id:'ministries', en:'Ministries', ta:'பணிக்குழுக்கள்'},
  {id:'outreach', en:'Outreach Programs', ta:'சமூக சேவை நிகழ்ச்சிகள்'},
  {id:'devotees', en:'Devotees', ta:'பக்தர்கள்'}
]
const labels = {
  address:'Shrine address',
  hours:'Office hours',
  announcements: 'Announcements', mass: 'Mass timings', photos: 'Images',
  council: 'Parish Council', groups: 'Groups of Devotees', areas: 'Anbiyangal', zones: 'Zone contacts'
}
const legacy = {
  ...directory,
  announcements: [],
  mass: [
    {en:'Sunday Mass', ta:'ஞாயிறு திருப்பலி', body:'5:00 AM\n6:30 AM\n9:00 AM\n6:00 PM', bodyTa:'காலை 5.00\nகாலை 6.30\nகாலை 9.00\nமாலை 6.00'},
    {en:'Weekday Mass', ta:'வார நாள் திருப்பலி', body:'Monday – Saturday · 6:00 AM\nFriday · 6:00 PM also\nFirst Thursday · 6:30 PM Adoration', bodyTa:'திங்கள் முதல் சனி வரை காலை 6.00\nவெள்ளி மாலை 6.00 மணிக்கும் திருப்பலி\nமுதல் வியாழன் மாலை 6.30 நற்கருணை ஆராதனை'},
    {en:'Tuesday Mass', ta:'செவ்வாய் திருப்பலி', body:'6:00 AM\n12:00 PM\n6:00 PM', bodyTa:'காலை 6.00\nநண்பகல் 12.00\nமாலை 6.00'}
  ],
  photos: [
    ...['church.jpg','church1.jpg','church2.jpg','church3.jpg','church4.jpg','hero.jpg'].map((name,i)=>({
      src:'/home/'+name, en:i?'Shrine photograph '+(i+1):"St. Antony's Shrine", gallery:true, album:name==='church2.jpg'?'ministries':'church', home:i>0 && i<5
    })),
    {src:'/home/hero1.webp',en:'Main banner'},
    {src:'/ministries/fr-babiston.png',en:'Fr. Babiston'},
    {src:'/ministries/fr-anthony-chandra-vivek.jpg',en:'Fr. Anthony Chandra Vivek J.'}
  ]
}
const escape = (s='') => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const albumFor = r => albums.some(a=>a.id===r.album) ? r.album : r.src==='/home/church2.jpg' ? 'ministries' : 'church'
const both = (en,ta) => `<span class="published" lang="en">${escape(en)}</span><span class="published" lang="ta">${escape(ta||en)}</span>`
const heading = r=>both(r.en,r.ta)
const body = r=>both(r.body,r.bodyTa)
const list = (rows,fn)=>rows.map(fn).join('\n')
function contacts(r,zone=false) {
  if (!r.members) return ''
  const ta=r.membersTa.split('\n')
  const title=zone ? both('Zone contacts','மண்டல தொடர்பாளர்கள்') : both('Anbiyam contacts','அன்பியத் தொடர்பாளர்கள்')
  return `<p class="names"><span class="contact-label">${title}</span>
    ${list(r.members.split('\n'),(name,i)=>`<span class="person ${i%2?'red':'blue'}">${both(name,ta[i])}</span>`)}</p>`
}
function councilSections(rows) {
  const groups=new Map()
  for(const member of rows){
    const role=member.role?.trim()||''
    const key=(role||member.roleTa||'').toLowerCase()
    if(!groups.has(key))groups.set(key,{role,ta:member.roleTa,names:[]})
    const group=groups.get(key)
    group.ta ||= member.roleTa
    group.names.push(member)
  }
  return list([...groups.values()],({role,ta,names})=>{
    const title=role||'Members'
    const tamil=ta==='செயற்குழு உறுப்பினர்'?'செயற்குழு உறுப்பினர்கள்':
      ta==='நிதிக் குழு உறுப்பினர்'?'நிதிக் குழு உறுப்பினர்கள்':ta||(!role?'உறுப்பினர்கள்':role)
    return `<section class="council-group">
      <h4>${both(title,tamil)}</h4>
      <ul class="council-members">
        ${list(names,r=>`<li>${heading(r)}</li>`)}
      </ul>
    </section>`
  })
}
function render(file,html,data) {
  data=resolveContent(data)
  if(data.published.address){
    const {en,ta}=data.address[0]
    html=html.replace('<html ',()=>`<html data-address-en="${escape(en)}" data-address-ta="${escape(ta||en)}" `)
      .replace(/("address": )\{\s*"@type": "PostalAddress",[^}]+\}/,(_,prefix)=>prefix+JSON.stringify(en).replaceAll('<','\\u003c'))
      .replace('on VE Road, Anthoniyar Kovil, Shanmugapuram, Thoothukudi 628001',()=> 'at '+escape(en))
      .replace('on VE Road, Anthoniyar Kovil or celebrate',()=> 'at '+escape(en)+' or celebrate')
  }
  const home=file==='/home/index.html'
  const image=r=>`<img src="${escape(r.src)}" alt="${escape(r.en)}" loading="lazy">`
  const gallery=data.photos.filter(r=>r.gallery)
  const albumPhotos=a=>gallery.filter(r=>albumFor(r)===a.id)
  const albumTitle=a=>both(a.en,a.ta)
  const parts={
    hours:()=>list(data.hours,r=>`<p class="info-value">${heading(r)}</p>`),
    address:()=>data.published.address?escape(data.address[0].en):null,
    addressTa:()=>data.published.address?escape(data.address[0].ta||data.address[0].en):null,
    office:()=>`<a href="/admin/" rel="nofollow">${both('Parish Office','பங்கு அலுவலகம்')}</a>`,
    announcements:()=>data.announcements.length ? list(data.announcements,(r,i)=>
      `<article class="announcement-item"><span class="announcement-number">${i+1}</span><div class="announcement-content"><h3>${heading(r)}</h3><p>${body(r)}</p></div></article>`) : null,
    mass:()=>home ? list(data.mass,r=>`<div class="timing-card"><h3>${heading(r)}</h3><p>${body(r)}</p></div>`) :
      `<div class="timings-grid">${list(data.mass,r=>`<article class="timing-card"><div class="card-icon" aria-hidden="true">✝</div><h3>${heading(r)}</h3><p class="timing-value">${body(r)}</p></article>`)}</div>`,
    guide:()=>`<dl>${list(data.mass,r=>`<dt>${escape(r.ta||r.en)}</dt><dd>${escape(r.bodyTa||r.body).replaceAll('\n','<br>')}</dd>`)}</dl><p>திருவிழா மற்றும் சிறப்பு நாட்களில் திருப்பலி நேரங்கள் மாறலாம்.</p>`,
    photos:()=>isDeepStrictEqual(gallery,initial.photos.filter(r=>r.gallery)) &&
      isDeepStrictEqual(data.photos.filter(r=>r.home),initial.photos.filter(r=>r.home)) ? null :
      home ? list(data.photos.filter(r=>r.home),image) :
      `<div class="album-cards">${list(albums,a=>{
        const rows=albumPhotos(a)
        return `<a class="album-card" href="#album-${a.id}">${rows.length?image(rows[0]):'<span class="album-empty-art" aria-hidden="true">✝</span>'}<span class="album-card-label">${albumTitle(a)}<small>${rows.length}</small></span></a>`
      })}</div></section>
      <div class="album-sections">${list(albums,a=>{
        const rows=albumPhotos(a)
        return `<section class="album-panel" id="album-${a.id}"><div class="album-heading"><h3>${albumTitle(a)}</h3><span>${rows.length}</span></div>${rows.length?
          `<div class="gallery-container">${list(rows,r=>{
            const i=gallery.indexOf(r)+1
            return `<a href="#photo${i}" class="gallery-item">${image(r)}<div class="image-overlay"><span data-translate="view">VIEW</span></div></a>`
          })}</div>`:`<p class="album-empty">${both('Photos coming soon','புகைப்படங்கள் விரைவில் சேர்க்கப்படும்')}</p>`}</section>`
      })}</div>${list(gallery,(r,i)=>`<div id="photo${i+1}" class="lightbox"><a href="#album-${albumFor(r)}" class="close" aria-label="Close image">&times;</a>${image(r)}</div>`)}`,
    council:()=>councilSections(data.council),
    groups:()=>list(data.groups,r=>`<li><span class="society-number">${escape(r.number)}</span><h5>${heading(r)}${r.members?`<br><small>${both(r.members,r.membersTa)}</small>`:''}</h5></li>`),
    areas:()=>list(data.zones,(z,i)=>`<section class="zone"><header><h4>${heading(z)}</h4>${contacts(z,true)}</header><ul>
      ${list(data.areas.filter(r=>Number(r.zone)===i+1),r=>`<li><h5>${heading(r)}</h5>${contacts(r)}<p class="areas">${both(r.area,r.areaTa)}</p></li>`)}</ul></section>`)
  }
  // Keep the fixed homepage and priest portraits in sync with the image editor.
  const folder=file.slice(0,file.lastIndexOf('/')+1)
  return html.replace(/<img src="(church\.jpg|fr-babiston\.png|fr-anthony-chandra-vivek\.jpg)" alt="[^"]*"/g,(tag,src)=>{
    const photo=data.photos.find(r=>r.src===folder+src)
    return photo && photo.en!==initial.photos.find(r=>r.src===photo.src)?.en ? `<img src="${src}" alt="${escape(photo.en)}"` : tag
  }).replace(/<!-- (\w+) -->([\s\S]*?)<!-- \/\1 -->/g,(_,key,fallback)=>useFile(key,data.published) ? fallback : parts[key]?.()??fallback)
    .replace('</head>','<style>html[lang="ta"] .published[lang="en"],html:not([lang="ta"]) .published[lang="ta"]{display:none!important}.published{white-space:pre-line;overflow-wrap:anywhere}</style></head>')
}
// Keep the original seed above for detecting pre-upgrade databases.
// The editor must start with the same names and times visitors see.
const {isDeepStrictEqual}=require('node:util')
const readPage=name=>require('node:fs').readFileSync(require('node:path').join(__dirname,'..',name),'utf8')
const initial=structuredClone(legacy)
initial.published={address:false,hours:false,mass:false,council:false,groups:false,areas:false,zones:false}
initial.address=[{en:'VE Road, Anthoniyar Kovil, Shanmugapuram, Thoothukudi, Tamil Nadu 628001',
  ta:'வி.இ. சாலை, அந்தோணியார் கோவில், சண்முகபுரம், தூத்துக்குடி, தமிழ்நாடு 628001'}]
const ministries=readPage('ministries/ministries.html')
const section=key=>ministries.split('<!-- '+key+' -->')[1].split('<!-- /'+key+' -->')[0]
const spans=(html,lang)=>Array.from(html.matchAll(new RegExp('lang="'+lang+'">([^<]*)</span>','g')),m=>m[1].trim().replaceAll('&amp;','&'))
const hours=readPage('contact us/contact.html').split('<!-- hours -->')[1].split('<!-- /hours -->')[0]
const tamilHours=spans(hours,'ta')
initial.hours=spans(hours,'en').map((en,i)=>({en,ta:tamilHours[i]||''}))
for(const key of ['council','groups','areas','zones']){
  const html=section(key==='zones'?'areas':key)
  const rows=[...html.matchAll(key==='zones'?/<header>([\s\S]*?)<\/header>/g:/<li>([\s\S]*?)<\/li>/g)]
  for(const [i,row] of initial[key].entries()){
    if(!rows[i])continue
    const block=rows[i][1]
    for(const lang of ['en','ta']){
      const values=spans(block,lang)
      if(values[0])row[lang]=values[0]
      if(key==='areas'||key==='zones'){
        const names=[...block.matchAll(/<span class="person [^"]+">([\s\S]*?)<\/span>\s*<\/span>/g)]
        row[lang==='en'?'members':'membersTa']=names.map(m=>spans(m[0],lang)[0]).join('\n')
        if(key==='areas')row[lang==='en'?'area':'areaTa']=values.at(-1)
      }
    }
  }
}
const schedule=readPage('mass-timings/mass-timings.html').split('<!-- mass -->')[1].split('<!-- /mass -->')[0]
for(const [i,card] of [...schedule.matchAll(/<article[^>]*>([\s\S]*?)<\/article>/g)].entries()){
  const lines=[...card[1].matchAll(/<(?:h3|p class="timing-value")>([^<]+)</g)].map(m=>m[1].trim())
  if(initial.mass[i]&&lines.length>1){
    initial.mass[i].en=lines.shift()
    initial.mass[i].body=lines.join('\n')
  }
}
function resolveContent(data){
  const published={...initial.published}
  const result={...data,published}
  for(const key of Object.keys(published)){
    published[key]=Array.isArray(data[key]) && (data.published?.[key] ??
      (!isDeepStrictEqual(data[key],legacy[key]) && !isDeepStrictEqual(data[key],initial[key])))
    if(!published[key])result[key]=structuredClone(initial[key])
    else if(!data.published && Object.hasOwn(directory,key)){
      // Bring untouched records forward without replacing admin edits or deletions.
      result[key]=data[key].map(row=>{
        const i=legacy[key].findIndex(old=>isDeepStrictEqual(row,old))
        return i<0?row:structuredClone(initial[key][i])
      })
    }
  }
  return result
}
function useFile(key,published){
  if(key==='guide')return !published.mass
  if(key==='areas')return !published.areas&&!published.zones
  return published[key]===false
}
module.exports={resolveContent,initial,labels,albums,albumFor,escape,render}
