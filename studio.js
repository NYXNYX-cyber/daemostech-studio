const $ = (selector) => document.querySelector(selector)
const $$ = (selector) => [...document.querySelectorAll(selector)]
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (n) => Math.max(0, Math.min(1, n))
const header = $('header')
const hero = $('.hero')
const preview = $('.teaser')
const film = $('.film')
const watch = $('.watch')
const closeFilm = $('.end-film')
const reel = $('#showreel')
const screenBox = $('.screen')
const anchor = $('.anchor')

for (const label of $$('.roll')) {
  const labelText = document.createElement('span')
  labelText.textContent = label.textContent
  labelText.dataset.copy = label.textContent
  label.replaceChildren(labelText)
}

function enter() {
  const loader = $('.load')
  if (
    motion.matches ||
    location.hash ||
    scrollY ||
    performance.getEntriesByType?.('navigation')?.[0]?.type === 'back_forward'
  )
    return
  loader.hidden = false
  const start = performance.now()
  const duration = matchMedia('(pointer: coarse)').matches ? 420 : 780
  function step(now) {
    const progress = clamp((now - start) / duration)
    $('output').textContent = String(Math.round(100 * (1 - (1 - progress) ** 1.6))).padStart(3, '0')
    if (progress > 0.54) $('.load-box div').textContent = 'Almost ready'
    if (progress < 1 && !scrollY) {
      requestAnimationFrame(step)
    } else {
      loader.hidden = true
      hero.parentElement.classList.add('enter')
      setTimeout(() => hero.parentElement.classList.remove('enter'), 1200)
    }
  }
  requestAnimationFrame(step)
}

// Decorative brush strokes follow the pointer and fade to the background.
const canvas = $('#trail')
let ctx
let strokes = []
let trailFrame = 0
function drawTrail(now) {
  trailFrame = 0
  const w = canvas.clientWidth,
    h = canvas.clientHeight
  if (!ctx) return
  ctx.clearRect(0, 0, w, h)
  strokes = strokes.filter((p) => now - p.time < 560)
  for (let i = 1; i < strokes.length; i++) {
    const p = strokes[i - 1],
      q = strokes[i]
    if (q.time - p.time > 100) continue
    const life = clamp(1 - (now - p.time) / 560)
    ctx.lineWidth = life * Math.min(78, w * 0.06)
    ctx.strokeStyle = '#3b0b73'
    ctx.beginPath()
    ctx.moveTo(p.x, p.y)
    ctx.lineTo(q.x, q.y)
    ctx.stroke()
  }
  if (strokes.length) trailFrame = requestAnimationFrame(drawTrail)
}
function resizeTrail() {
  if (!ctx) return
  const ratio = Math.min(devicePixelRatio, 1.5)
  canvas.width = Math.round(canvas.clientWidth * ratio)
  canvas.height = Math.round(canvas.clientHeight * ratio)
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  ctx.lineCap = 'round'
  if (!trailFrame) drawTrail(performance.now())
}
hero.addEventListener('pointermove', (event) => {
  if (motion.matches || event.pointerType !== 'mouse') return
  if (!ctx) {
    ctx = canvas.getContext('2d')
    if (!ctx) return
    resizeTrail()
  }
  const { left, top } = hero.getBoundingClientRect()
  strokes.push({ x: event.clientX - left, y: event.clientY - top, time: performance.now() })
  if (!trailFrame) trailFrame = requestAnimationFrame(drawTrail)
})

const menu = $('.mobile-menu')
function toggleMenu(open) {
  header.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
  menu.firstChild.textContent = open ? 'Close ' : 'Menu '
}
menu.addEventListener('click', () => toggleMenu(!header.classList.contains('open')))
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) toggleMenu(false)
})
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  if (header.classList.contains('open')) {
    toggleMenu(false)
    menu.focus()
  } else if (!film.hidden && !document.fullscreenElement) finishFilm(true)
})

// Position one continuous teaser between the tilted title slot and the player.
let layout
let queued = false
function measure() {
  const start = anchor.getBoundingClientRect()
  const end = reel.getBoundingClientRect()
  layout = {
    dx: start.left - end.left,
    dy: start.top - end.top,
    w: start.width,
    h: start.height,
    width: end.width,
    height: end.height,
    distance: end.top + scrollY - Math.max(0, (innerHeight - end.height) / 2),
    dark: $('#contact').getBoundingClientRect().top + scrollY,
  }
  updateReel()
}
function updateReel() {
  queued = false
  const { dx, dy, w, h, width, height, distance, dark } = layout
  const amount = clamp(scrollY / Math.max(1, distance))
  const t = film.hidden ? amount * amount * (3 - 2 * amount) : 1
  header.classList.toggle('contrast', scrollY > distance * 0.65 && scrollY < dark - 54)
  if (film.hidden && layout.progress === t) return
  layout.progress = t
  const shrink = 1 - t
  const corner = Math.min(40, w * 0.09) * shrink
  Object.assign(screenBox.style, {
    transform: `translate3d(${dx * shrink}px,${dy * shrink}px,0) rotate(${14 * shrink}deg)`,
    width: `${width * t + w * shrink}px`,
    height: `${height * t + h * shrink}px`,
    borderRadius: `${corner}px 0 ${corner}px ${corner}px`,
  })
  screenBox.classList.toggle('expanding', t > 0.042)
  screenBox.classList.toggle('expanded', t > 0.89)
  if (!film.hidden && !document.fullscreenElement && !film.seeking && performance.now() - filmStarted > 1000) {
    const box = reel.getBoundingClientRect()
    if (box.bottom < 60 || box.top > innerHeight - 60) finishFilm(false)
  }
}
window.addEventListener(
  'scroll',
  () => {
    if (!queued) {
      queued = true
      requestAnimationFrame(updateReel)
    }
  },
  { passive: true },
)
const sizes = new ResizeObserver((entries) => {
  if (entries.some(entry => entry.target === hero)) resizeTrail()
  measure()
})
for (const el of [hero, anchor, reel, $('.services'), $('.work')]) sizes.observe(el)
window.addEventListener('resize', measure)

const ticker = $('.ticker')
new IntersectionObserver(([entry]) => {
  ticker.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused'
}).observe($('footer'))

let filmStarted = 0
const dialog = $('#gallery')
const sparkDialog = $('#spark-player')
const sparkFilm = $('#spark-player video')
const sparkPreview = $('.spark-teaser')
const gameplayPreview = $('.concept[data-video] video')
const dialogVideo = dialog.querySelector('.concept-video')
const connection = navigator.connection
const visiblePreviews = new Set()
function togglePreview() {
  const paused = motion.matches || connection?.saveData || document.hidden || !film.hidden || sparkDialog.open || dialog.open
  for (const clip of [preview, sparkPreview, gameplayPreview].filter(Boolean)) {
    if (paused || !visiblePreviews.has(clip)) {
      clip.pause()
      continue
    }
    clip.muted = true
    if (!clip.hasAttribute('src')) clip.src = clip.dataset.src
    clip.play().catch(() => {})
  }
}
const previewObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) visiblePreviews.add(entry.target)
    else visiblePreviews.delete(entry.target)
  }
  togglePreview()
})
previewObserver.observe(preview)
previewObserver.observe(sparkPreview)
if (gameplayPreview) previewObserver.observe(gameplayPreview)

function playFromStart(video) {
  if (!video.hasAttribute('src')) video.src = video.dataset.src
  video.currentTime = 0
  video.play().catch(() => {
    /* Native controls remain available. */
  })
}

$('.spark-card').addEventListener('click', () => {
  if (!film.hidden) finishFilm(false)
  sparkDialog.showModal()
  togglePreview()
  playFromStart(sparkFilm)
})
$('.close-spark').addEventListener('click', () => sparkDialog.close())
sparkDialog.addEventListener('click', (event) => {
  if (event.target === sparkDialog) sparkDialog.close()
})
sparkFilm.addEventListener('ended', () => sparkDialog.close())
sparkDialog.addEventListener('close', () => {
  sparkFilm.pause()
  togglePreview()
})
connection?.addEventListener?.('change', togglePreview)
motion.addEventListener('change', togglePreview)
document.addEventListener('visibilitychange', togglePreview)
watch.addEventListener('click', () => {
  filmStarted = performance.now()
  watch.hidden = true
  film.hidden = false
  togglePreview()
  closeFilm.hidden = false
  measure()
  reel.scrollIntoView({ block: 'center', behavior: 'instant' })
  film.focus({ preventScroll: true })
  playFromStart(film)
})
function finishFilm(restoreFocus) {
  film.pause()
  film.hidden = true
  watch.hidden = false
  closeFilm.hidden = true
  measure()
  togglePreview()
  if (restoreFocus) {
    reel.scrollIntoView({ block: 'center', behavior: 'instant' })
    watch.focus({ preventScroll: true })
  }
}
closeFilm.addEventListener('click', () => finishFilm(true))
film.addEventListener('ended', () => finishFilm(true))
$('.scroll').addEventListener('click', (event) => {
  event.preventDefault()
  reel.scrollIntoView({ block: 'center', behavior: motion.matches ? 'instant' : 'smooth' })
})
for (const info of $$('details')) {
  info.addEventListener('toggle', () => {
    const label = info.querySelector('.roll span')
    label.textContent = label.dataset.copy = info.open ? 'Show less' : 'Find out more'
  })
}

const cards = $$('.concept')
let activeCard
for (const button of $$('.filters button')) {
  button.addEventListener('click', () => {
    const year = button.dataset.filter
    for (const option of $$('.filters button')) option.setAttribute('aria-pressed', String(option === button))
    for (const card of cards) card.hidden = year !== 'all' && card.dataset.year !== year
    $('.concepts').classList.toggle('single', year !== 'all')
    $('#results').textContent = year === 'all' ? `Showing all ${cards.length} entries` : `Showing the entry from ${year}`
  })
}
function showCard(card) {
  activeCard = card
  const image = card.querySelector('img')
  const isVideo = Boolean(card.dataset.video)
  dialog.querySelector('img').hidden = isVideo
  dialogVideo.hidden = !isVideo
  if (isVideo) {
    if (dialogVideo.getAttribute('src') !== card.dataset.video) dialogVideo.src = card.dataset.video
    dialogVideo.currentTime = 0
    dialogVideo.play().catch(() => {})
  } else {
    dialogVideo.pause()
    dialog.querySelector('img').src = image.src
    dialog.querySelector('img').alt = image.alt
  }
  dialog.querySelector('h2').textContent = card.querySelector('.tag').textContent
  dialog.querySelector('small').textContent = 'Sebelum Hujan Usai / ' + card.dataset.year
  dialog.querySelector('p').textContent = card.querySelector('span[hidden]').textContent
  $('.next').hidden = $('.concepts').classList.contains('single')
  if (!dialog.open) {
    dialog.showModal()
    togglePreview()
  }
  dialog.scrollTop = 0
}
cards.forEach((card) => card.addEventListener('click', () => showCard(card)))
dialog.addEventListener('close', () => {
  dialogVideo.pause()
  togglePreview()
})
$('.dismiss').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) {
    const { left, top, right, bottom } = dialog.getBoundingClientRect()
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom)
      dialog.close()
  }
})
function step(direction) {
  showCard(cards[(cards.indexOf(activeCard) + direction + cards.length) % cards.length])
}
$('.next').addEventListener('click', () => step(1))
dialog.addEventListener('keydown', (event) => {
  if ($('.next').hidden) return
  if (event.key === 'ArrowRight') step(1)
  else if (event.key === 'ArrowLeft') step(-1)
})

// Set the recipient once the studio's official inbox is confirmed.
const studioEmail = ''
const form = $('#compose')
const feedback = $('.feedback')
if (studioEmail) feedback.textContent = studioEmail
function draft() {
  const { name, email, company, message } = Object.fromEntries(new FormData(form))
  return message.trim() + '\n\n' + name.trim() + (company.trim() ? ' / ' + company.trim() : '') + '\n' + email
}
form.addEventListener('submit', (event) => {
  event.preventDefault()
  const subject = encodeURIComponent('Daemostech Studio — ' + form.elements.name.value)
  location.href = 'mailto:' + studioEmail + '?subject=' + subject + '&body=' + encodeURIComponent(draft())
  feedback.textContent = studioEmail
    ? 'If your email app did not open, copy the message and email ' + studioEmail + '.'
    : 'Draft ready. Add the studio’s email address in your mail app. You can also copy the message.'
})
$('.copy').addEventListener('click', async () => {
  if (!form.reportValidity()) return
  try {
    await navigator.clipboard.writeText(draft())
    feedback.textContent = 'Copied your message and contact details.'
  } catch {
    const text = document.createElement('textarea')
    text.readOnly = true
    text.value = draft()
    feedback.replaceChildren('Select and copy your draft below.', text)
    text.select()
  }
})
measure()
enter()
