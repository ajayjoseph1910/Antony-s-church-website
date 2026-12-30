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
