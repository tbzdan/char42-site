const menu = document.querySelector('.menu')
const nav = document.querySelector('#navigation')
const compact = window.matchMedia('(max-width: 680px)')

function setMenu(open) {
  menu.hidden = !compact.matches
  menu.setAttribute('aria-expanded', String(open))
  nav.hidden = compact.matches && !open
}

setMenu(false)
compact.addEventListener('change', () => setMenu(false))
menu.addEventListener('click', () => setMenu(nav.hidden))

function closeOutside(event) {
  if (!menu.hidden && !nav.hidden && !menu.contains(event.target) &&
      (event.type === 'click' || !nav.contains(event.target))) {
    setMenu(false)
  }
}

document.addEventListener('click', closeOutside)
document.addEventListener('focusin', closeOutside)
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden && !nav.hidden) {
    setMenu(false)
    menu.focus()
  }
})

const privacy = document.querySelector('footer details')
privacy.addEventListener('toggle', () => {
  if (privacy.open) privacy.scrollIntoView({ block: 'nearest' })
})
