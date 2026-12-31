const password = document.querySelector('#password')
document.querySelector('#peek')?.addEventListener('click', event => {
  const show = password.type === 'password'
  password.type = show ? 'text' : 'password'
  event.currentTarget.textContent = show ? 'Hide password' : 'Show password'
  event.currentTarget.setAttribute('aria-pressed', String(show))
})
document.addEventListener('submit', event => {
  const action = event.submitter?.value
  if (['delete','restore'].includes(action) && !confirm('Publish this change immediately?')) event.preventDefault()
})

const bulk = document.querySelector('#bulk-form')
if (bulk) {
  const mode = bulk.querySelector('#bulk-mode')
  const album = bulk.querySelector('#bulk-album')
  const folder = bulk.querySelector('#bulk-folder')
  const files = bulk.querySelector('#bulk-files')
  const submit = bulk.querySelector('button')
  const status = bulk.querySelector('[role=status]')
  const progress = bulk.querySelector('progress')
  const issues = bulk.querySelector('ul')
  const refresh = bulk.querySelector('a')
  const albums = Array.from(album.options)
  let queue = []
  let busy = false
  if (!('webkitdirectory' in folder)) mode.options[1].disabled = true

  function report(file, message) {
    const item = document.createElement('li')
    item.textContent = file.name + ' - ' + message
    issues.append(item)
    issues.hidden = false
  }

  function prepare() {
    const folders = mode.value === 'folder'
    bulk.querySelector('#bulk-single').hidden = folders
    bulk.querySelector('#bulk-directory').hidden = !folders
    queue = []
    issues.replaceChildren()
    issues.hidden = status.hidden = progress.hidden = true
    const counts = new Map()
    for (const file of (folders ? folder : files).files) {
      const parent = file.webkitRelativePath.split('/').at(-2)?.trim().toLowerCase()
      const target = folders
        ? albums.find(option => option.text.toLowerCase() === parent || option.value === parent)
        : album.selectedOptions[0]
      if (!target) {
        report(file, 'Unrecognized album folder')
        continue
      }
      if (!/\.(jpe?g|png|webp)$/i.test(file.name) || !file.size || file.size > 5 * 1024 * 1024) {
        report(file, 'Choose a JPEG, PNG or WebP up to 5 MB')
        continue
      }
      const number = (counts.get(target.text) || 0) + 1
      counts.set(target.text, number)
      queue.push({file, album: target.value, description: target.text + ' - photo ' + number})
    }
    bulk.querySelector('#bulk-count').textContent = Array.from(counts, ([name, n]) => name + ' (' + n + ')').join(', ')
    submit.disabled = !queue.length
    submit.textContent = queue.length ? 'Publish ' + queue.length + ' to gallery' : 'Publish photos'
  }

  bulk.addEventListener('change', prepare)
  bulk.addEventListener('submit', async event => {
    event.preventDefault()
    if (busy || !queue.length) return
    busy = true
    const fields = bulk.querySelector('fieldset')
    // Existing edit forms refer to row positions from before the new photos.
    const editors = document.querySelectorAll('form[action="/admin/save/photos"] button')
    editors.forEach(button => { button.disabled = true })
    fields.disabled = true
    progress.hidden = status.hidden = false
    progress.max = queue.length
    progress.value = 0
    let published = 0
    let stopped = false
    // Each request commits independently and supplies the revision for the next photo.
    for (const entry of queue) {
      status.textContent = 'Uploading ' + (progress.value + 1) + ' of ' + queue.length
      const form = new FormData()
      form.set('bulk', '1')
      form.set('action', 'save')
      form.set('index', '-1')
      form.set('revision', bulk.dataset.revision)
      form.set('album', entry.album)
      form.set('gallery', 'on')
      form.set('en', entry.description)
      form.set('photo', entry.file, entry.file.name)
      try {
        const response = await fetch('/admin/save/photos', {method:'POST', body:form, redirect:'error'})
        if (response.status === 400 || response.status === 422) {
          report(entry.file, response.status === 422 ? 'Already in this album' : 'Invalid image or over 25 megapixels')
        } else {
          if (!response.ok) throw new Error()
          const result = await response.json()
          if (!Number.isInteger(result.revision)) throw new Error()
          bulk.dataset.revision = result.revision
          published++
        }
        progress.value++
      } catch {
        stopped = true
        report(entry.file, 'Upload unconfirmed. Refresh the list and select the batch again. Previously uploaded copies will be skipped.')
        break
      }
    }
    status.textContent = (stopped ? 'Stopped. ' : 'Finished. ') + published + ' published, ' +
      (progress.value - published) + ' skipped, ' + (queue.length - progress.value) + ' unconfirmed or pending.'
    refresh.hidden = false
    if (published || stopped) {
      status.textContent += ' Refresh the image list before editing individual photos.'
    } else if (!bulk.dataset.changed) {
      editors.forEach(button => { button.disabled = false })
    }
    if (published) bulk.dataset.changed = 'yes'
    if (!stopped) {
      fields.disabled = false
      submit.disabled = true
      files.value = folder.value = ''
      queue = []
    }
    busy = false
  })
}
