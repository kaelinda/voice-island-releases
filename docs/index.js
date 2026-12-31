import { levels } from './peaks.js'

const $ = (selector) => document.querySelector(selector)
const sample = $('#listen')
const tracks = [$('#raw'), $('#edited')]
const switcher = Array.from($('#versions').children)
const words = Array.from(document.querySelectorAll('.word'))
const play = $('#play')
const slider = $('.wave input')
const wave = $('.wave canvas')
const ctx = wave.getContext('2d')
const status = $('#sample-info')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

// Original-time cut boundaries from the public sample's export.
const cuts = [[3.355, 4.113], [6.039, 6.795]]
const durations = [15, 13.486]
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
  $('#time').textContent = clock(t)
  slider.value = String(t)
  slider.setAttribute('aria-valuetext', t.toFixed(1) + ' 秒，共 ' + durations[version].toFixed(1) + ' 秒')
  words.forEach((w, i) => {
    const [a,b] = cuts[i]
    w.classList.toggle('hearing', !version && t >= a && t < b)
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
    : '点橙色的词回听原声，切到剪后听接缝。'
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
play.addEventListener('click', () => track.paused ? start() : track.pause())
switcher.forEach((btn, i) => btn.addEventListener('click', () => choose(i)))
slider.addEventListener('input', () => {
  track.currentTime = slider.valueAsNumber
  render()
})
words.forEach((word) => word.addEventListener('click', () => choose(0, Number(word.dataset.back), true)))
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

// Keep the full-size link usable even if dialog support is absent.
const walkthrough = [
  [$('#explain').textContent, $('#product').alt],
  ['左边对照原文和净稿，点一句就能回听。把人名、书名加进本期词表，再逐条确认纠错建议。', '逐字稿的改动视图，逐行对照原文和净稿，右边是词表与校对工具'],
  ['对照每句话的起止时间改字幕，导出 SRT 时可选用原声时间或剪后时间。', '字幕校对工作台显示逐句时间区间和 SRT 导出入口'],
  ['用净稿生成节目笔记，点击章节回听。AI 整理后，标题、简介和章节可以分开替换。', '节目笔记包含可编辑的标题、简介、章节时间轴和章节试听']
]
const tabs = Array.from(document.querySelectorAll('[role=tab]'))
const product = $('#product')
const screenLink = $('.screen')
const viewer = $('#viewer')
function showTab(index) {
  const active = tabs[index]
  const file = 'screenshots/' + active.id.slice(4) + '.webp'
  tabs.forEach((tab,i) => {
    tab.tabIndex = i === index ? 0 : -1
    tab.setAttribute('aria-selected', String(i === index))
  })
  $('#panel').setAttribute('aria-labelledby', active.id)
  $('#explain').textContent = walkthrough[index][0]
  screenLink.href = file
  screenLink.setAttribute('aria-label','放大' + active.textContent + '截图')
  product.alt = walkthrough[index][1]
  product.src = file
  if (!reduced.matches) product.animate([{ opacity:.64 },{ opacity:1 }], {duration:200})
}
tabs.forEach((tab,i) => {
  tab.addEventListener('click', () => showTab(i))
  tab.addEventListener('keydown', (event) => {
    const target = {ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[event.key]
    if (target === undefined) return
    event.preventDefault()
    tabs[target].focus()
    showTab(target)
  })
})
screenLink.addEventListener('click', (event) => {
  if (!viewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const photo = viewer.querySelector('img')
  photo.src = product.src
  photo.alt = product.alt
  viewer.showModal()
  $('.viewport').scrollTo(0,0)
})
viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close() })
const install = $('#install')
function openInstructions() {
  install.open = true
  install.scrollIntoView({ block: 'start' })
}
for (const link of document.querySelectorAll('a[href="#install"]')) link.addEventListener('click', () => { install.open = true })
if (location.hash === '#install') openInstructions()
window.addEventListener('hashchange', () => { if (location.hash === '#install') openInstructions() })
document.documentElement.classList.add('ready')
