import { levels } from './peaks.js'

const $ = (selector) => document.querySelector(selector)
const sample = $('#listen')
const tracks = [$('#raw'), $('#edited')]
const switcher = Array.from($('#versions').children)
const words = Array.from(document.querySelectorAll('.word'))
const play = $('#play')
const tape = $('#tape')
const phrases = [...document.querySelectorAll('#spoken span')]
const slider = $('.wave input')
const wave = $('.wave canvas')
const ctx = wave.getContext('2d')
const status = $('#sample-info')
const rawHint = status.textContent
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

// Original-time cut boundaries from the public sample's export.
const cuts = [[3.355, 4.113], [6.039, 6.795]]
const durations = [15, 13.486]
// Original recording times for the four phrases on either side of the two cuts.
const speech = [[.24, cuts[0][0]], [cuts[0][1], cuts[1][0]], [cuts[1][1], 9.86], [9.86, 15]]
let version = 0
let track = tracks[0]
let raf = 0

function otherTime(t, from) {
  let removed = 0
  for (const [start, end] of cuts) {
    if (!from && t < start) break
    if (from && t < start - removed) break
    if (!from && t < end) return start - removed
    removed += end - start
  }
  return from ? t + removed : t - removed
}

function clock(t) {
  return '00:' + String(Math.floor(t)).padStart(2, '0')
}

function draw(t) {
  const width = wave.clientWidth
  const height = wave.clientHeight
  if (!width || !height) return
  const ratio = window.devicePixelRatio || 1
  const pixels = Math.round(width * ratio)
  if (wave.width !== pixels || wave.height !== Math.round(height * ratio)) {
    wave.width = pixels
    wave.height = Math.round(height * ratio)
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  ctx.clearRect(0, 0, width, height)
  const peaks = levels[version]
  const columns = Math.min(peaks.length, Math.round(width / (width > 400 ? 4.4 : 3.5)))
  const step = width / columns
  const duration = durations[version]
  if (!version) {
    ctx.fillStyle = '#fff0e3'
    for (const [start, end] of cuts) {
      ctx.fillRect(width * start / duration, 0, width * (end - start) / duration, height)
    }
  }
  ctx.lineWidth = step * .59
  ctx.lineCap = 'round'
  for (let i = 0; i < columns; i++) {
    const start = Math.floor(i * peaks.length / columns)
    const end = Math.floor((i + 1) * peaks.length / columns)
    let level = 0
    for (let j = start; j < end; j++) level = Math.max(level, peaks[j])
    const x = (i + .5) * step
    const second = duration * x / width
    const removed = !version && cuts.some(([a, b]) => a <= second && second < b)
    const extent = Math.max(.5, (height - 5) * .005 * level)
    ctx.strokeStyle = removed ? (second < t ? '#ba431e' : '#f57840') : (second < t ? '#00696c' : '#43aba5')
    ctx.beginPath()
    ctx.moveTo(x, height/2 - extent)
    ctx.lineTo(x, height/2 + extent)
    ctx.stroke()
  }
  if (t > 0 && t < duration) {
    ctx.fillStyle = '#102f40'
    ctx.fillRect(width * t / duration - 1, 0, 2, height)
  }
}

function render() {
  const t = track.ended ? durations[version] : Math.min(durations[version], track.currentTime)
  if ($('#time').textContent !== clock(t)) $('#time').textContent = clock(t)
  slider.value = String(t)
  slider.setAttribute('aria-valuetext', t.toFixed(1) + ' 秒，共 ' + durations[version].toFixed(1) + ' 秒')
  words.forEach((w, i) => {
    const [a,b] = cuts[i]
    w.classList.toggle('hearing', !version && t >= a && t < b)
  })
  const original = version ? otherTime(t, 1) : t
  phrases.forEach((phrase, i) => {
    const [start, end] = speech[i]
    phrase.classList.toggle('speaking', !track.paused && original >= start && original < end)
  })
  draw(t)
}
function tick() {
  render()
  if (!track.paused && !track.ended) raf = requestAnimationFrame(tick)
}
function transport() {
  cancelAnimationFrame(raf)
  const playing = !track.paused && !track.ended
  tape.classList.toggle('playing', playing)
  tape.title = (playing ? '暂停' : '播放') + '《海边的录音机》'
  tape.setAttribute('aria-label', tape.title)
  play.setAttribute('aria-label', playing ? '暂停示例' : track.ended ? '重播示例' : '播放示例')
  play.querySelector('use').setAttribute('href', playing ? '#pause-ic' : '#play-ic')
  tick()
}

async function start() {
  const active = track
  if (track.ended || track.currentTime >= durations[version] - .01) track.currentTime = 0
  try {
    await active.play()
  } catch (error) {
    if (track !== active || error.name === 'AbortError') return
    status.textContent = error.name === 'NotAllowedError'
      ? '浏览器暂停了播放，请再点一下播放按钮。'
      : '试听加载失败，可以下载示例文件收听。'
    transport()
  }
}
function choose(next, at, resume = !track.paused) {
  if (version !== next || at !== undefined) {
    const t = at ?? (track.ended ? 0 : otherTime(track.currentTime, version))
    track.pause()
    version = next
    track = tracks[version]
    track.currentTime = Math.max(0, Math.min(t, durations[version]))
  }
  sample.classList.toggle('after', !!version)
  switcher.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === version)))
  status.textContent = version
    ? '剪去「嗯」和一次「我想」，共缩短 1.51 秒。'
    : rawHint
  slider.max = durations[version]
  $('#duration').textContent = clock(durations[version])
  transport()
  if (resume) start()
}
function revealPlayer() {
  sample.scrollIntoView({ block: 'center', behavior: reduced.matches ? 'instant' : 'smooth' })
  play.focus({preventScroll:true})
}
for (const audio of tracks) {
  for (const event of ['play', 'playing', 'pause', 'ended', 'seeked', 'loadedmetadata']) {
    audio.addEventListener(event, () => { if (track === audio) transport() })
  }
}
function togglePlayback() {
  if (track.paused) start()
  else track.pause()
}
play.addEventListener('click', togglePlayback)
tape.setAttribute('role', 'button')
tape.addEventListener('keydown', (event) => {
  if (event.key !== ' ') return
  event.preventDefault()
  if (!event.repeat) togglePlayback()
})
tape.addEventListener('click', (event) => {
  event.preventDefault()
  togglePlayback()
})
switcher.forEach((btn, i) => btn.addEventListener('click', () => choose(i)))
slider.addEventListener('input', () => {
  track.currentTime = slider.valueAsNumber
  render()
})
for (const word of words) {
  word.disabled = false
  word.addEventListener('click', () => choose(0, Number(word.dataset.back), true))
}
$('#hero-play').addEventListener('click', (event) => {
  event.preventDefault()
  choose(0, 0, true)
  revealPlayer()
})
for (const chapter of document.querySelectorAll('[data-seek]')) {
  chapter.addEventListener('click', (event) => {
    event.preventDefault()
    choose(1, Number(chapter.dataset.seek), true)
    revealPlayer()
  })
}
new ResizeObserver(render).observe(wave)
render()
tracks.forEach(a => a.controls = false)

// A single gallery supports the desktop scroll tour and small-screen tabs.
const tour = $('#workspace')
const rail = $('.rail')
const tools = [...tour.querySelectorAll('.tools a')]
const figures = [...tour.querySelectorAll('figure')]
const desktop = matchMedia('(min-width: 1024px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)')
let current = 0
let tourMotion

function highlight(index) {
  current = index
  tools.forEach((tool, i) => {
    if (i === index) tool.setAttribute('aria-current', 'true')
    else tool.removeAttribute('aria-current')
    figures[i].classList.toggle('current', i === index)
  })
}

function goToView(index, behavior = 'auto') {
  if (tourMotion) figures[index].scrollIntoView({ block: 'center', behavior })
  else highlight(index)
}

tools.forEach((tool, i) => {
  tool.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    goToView(i)
  })
  tool.addEventListener('keydown', (event) => {
    const next = {
      ArrowRight: (i + 1) % tools.length,
      ArrowLeft: (i + tools.length - 1) % tools.length,
      Home: 0,
      End: tools.length - 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    tools[next].focus({ preventScroll: true })
    goToView(next)
  })
})

function setupTour() {
  tourMotion?.revert()
  tourMotion = undefined
  const { gsap, ScrollTrigger } = window
  const scrollTour = desktop.matches && gsap && ScrollTrigger
  tour.classList.toggle('compact', !scrollTour)
  highlight(scrollTour ? 0 : current)
  if (!scrollTour) return
  gsap.registerPlugin(ScrollTrigger)
  const gallery = $('.gallery')
  const halfGap = () => parseFloat(getComputedStyle(gallery).rowGap) / 2
  tourMotion = gsap.context(() => {
    ScrollTrigger.create({
      trigger: rail,
      start: 'center center',
      endTrigger: gallery,
      end: () => 'bottom center+=' + rail.offsetHeight / 2,
      pin: true,
      pinSpacing: false,
      invalidateOnRefresh: true,
      onRefresh() {
        const middle = innerHeight / 2 + halfGap()
        const visible = figures.findLastIndex(view => view.getBoundingClientRect().top <= middle)
        highlight(Math.max(0, visible))
      },
    })
    for (const [index, view] of figures.entries()) {
      // Change the label halfway across the gap between screenshots.
      if (index) {
        ScrollTrigger.create({
          trigger: view,
          start: () => 'top center+=' + halfGap(),
          onEnter: () => highlight(index),
          onLeaveBack: () => highlight(index - 1),
        })
      }
      gsap.timeline({
        scrollTrigger: { trigger: view, start: 'top bottom', end: 'bottom top', scrub: true },
      })
        .fromTo(view.querySelector('.screen'),
          { scale: .8, opacity: .2 },
          { scale: 1, opacity: 1, duration: .24, ease: 'power1.out' })
        .to(view.querySelector('.screen'), { opacity: .2, filter: 'brightness(.80)', duration: .23, ease: 'none' }, .77)
    }
  }, tour)
}

const viewer = $('#viewer')
for (const link of document.querySelectorAll('.screen')) {
  link.addEventListener('click', (event) => {
    if (!viewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const photo = viewer.querySelector('img')
    photo.src = link.href
    photo.alt = link.querySelector('img').alt
    viewer.showModal()
    $('.viewport').scrollTo(0, 0)
  })
}
viewer.addEventListener('click', (event) => { if (event.target === viewer) viewer.close() })

// All previews use the same exported recording and player.
const examples = [...document.querySelectorAll('.example')]
const dots = [...document.querySelectorAll('.pages button')]
let preview = 0
function slide(step) {
  preview = (preview + step + examples.length) % examples.length
  examples.forEach((example, i) => {
    example.toggleAttribute('inert', i !== preview)
    dots[i].setAttribute('aria-pressed', String(i === preview))
  })
  if (!reduced.matches) {
    examples[preview].animate(
      [{ transform: 'translateX(' + Math.sign(step) * 12 + 'px)' }, { transform: 'none' }],
      { duration: 240, easing: 'ease-out' },
    )
  }
}
dots.forEach((dot, i) => {
  dot.title = dot.getAttribute('aria-label')
  dot.addEventListener('click', () => { if (preview !== i) slide(i - preview) })
})
$('.pager button:first-child').addEventListener('click', () => slide(-1))
$('.pager button:last-child').addEventListener('click', () => slide(1))

const strip = $('.repeats')
strip.append(strip.firstElementChild.cloneNode(true))
const motionButton = $('.ribbon button')
motionButton.addEventListener('click', () => {
  const still = $('.ribbon').classList.toggle('still')
  motionButton.setAttribute('aria-label', still ? '继续滚动文字' : '暂停滚动文字')
  motionButton.querySelector('use').setAttribute('href', still ? '#play-ic' : '#pause-ic')
})

function followHash(behavior = 'auto') {
  if (location.hash === '#install') {
    $('#install').open = true
    $('#install').scrollIntoView({ block: 'start', behavior })
  }
  const view = tools.findIndex(tool => tool.hash === location.hash)
  if (view !== -1) {
    goToView(view, behavior)
    if (!tourMotion) tour.scrollIntoView({ block: 'start', behavior })
  }
}
for (const link of document.querySelectorAll('a[href="#install"]')) {
  link.addEventListener('click', () => { $('#install').open = true })
}
document.documentElement.classList.add('ready')
desktop.addEventListener('change', setupTour)
window.addEventListener('hashchange', () => followHash())
setupTour()
// Let the browser and ScrollTrigger finish initial positioning before animating navigation.
window.addEventListener('load', () => requestAnimationFrame(() => {
  followHash('instant')
  document.documentElement.classList.add('nav-ready')
}))
