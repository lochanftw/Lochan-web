import { worlds } from './worlds.js?v=racing-1'
import { makeArcade } from './arcade.js?v=touch-2'

const id = document.body.dataset.atlas
const hub = id === 'galaxy'
const keys = Object.keys(worlds)
const world = worlds[id]
const cartridges = {dojo:'Ember Duel',earth:'Skybreak',city:'Night Patrol',digital:'Bytebound',kanto:'Wildwood'}
const arcade = cartridges[id]
const names = Object.values(worlds)
const points = hub ? names.map(w => [...w.hub, w.title]) : world.stops
const assets = '/Lochan-web/nicheone/assets/shrines/'
const root = '/Lochan-web/nicheone/shrines/'
const number = n => String(n).padStart(2, '0')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const read = key => {
  try { return Number(localStorage.getItem('atlas.' + key)) || 0 } catch { return 0 }
}
const save = (key, value) => {
  try { localStorage.setItem('atlas.' + key, String(value)) } catch {}
}
const links = (world?.links || []).map(([label, href, icon]) => {
  const src = icon.startsWith('/') ? icon : assets + world.art + '/' + icon
  return `<a href="${href}"><img src="${src}" width="64" height="64" alt=""><span>${label}</span></a>`
}).join('')
const panel = document.createElement('main')
panel.className = 'atlas'
panel.hidden = true
panel.style.setProperty('--signal', world?.color || '#d6ff56')
panel.innerHTML = `
  <header class="at-heading">
    <div><div class="at-type">${hub ? 'Niche / Game collection' : 'Shrine ' + number(keys.indexOf(id)+1) + ' / ' + world.region}</div>
    <h1>${world?.title || 'Shrines'}</h1></div>
    <a class="at-back" href="${root}">← All shrines</a>
  </header>
  ${hub ? '' : `<nav class="at-library" aria-label="${world.title} activities">${links}</nav>`}
  <div class="at-case">
    <div class="at-left">
      <div class="at-strip"><span>World map</span><span class="at-meter"></span></div>
      <div class="at-map" role="group" aria-label="${hub ? 'Select a shrine' : 'Explore the five landmarks'}">
        <img class="at-art" src="${assets}atlas/${id}.png" fetchpriority="high" width="480" height="320" alt="${world?.region || 'Seven floating islands'} · illustrated travel map">
        ${hub ? '' : `<svg aria-hidden="true" viewBox="0 0 300 200"><polyline points="${points.map(([x,y]) => x*3 + ',' + y*2).join(' ')}"/></svg>`}
        ${points.map(([x,y,name],i) => `<button type="button" class="at-pin" style="left:${x}%;top:${y}%" aria-label="${i+1}. ${name}" title="${name}"><span>${i+1}</span></button>`).join('')}
        <div class="at-cursor" aria-hidden="true"></div>
      </div>
      <div class="at-deck">
        <button type="button" aria-label="Previous stop">◀</button>
        <div class="at-position"></div>
        <button type="button" aria-label="Next stop">▶</button>
      </div>
    </div>
    <div class="at-right">
      <div class="at-strip"><span>${hub ? 'World select' : 'Field guide'}</span>
        <button type="button" class="at-search" aria-haspopup="dialog">${hub ? 'Field guide' : 'All entries'} ↗</button>
      </div>
      ${hub ? `<div class="at-list">${names.map((w,i)=>`<a href="${root}${w.path}/"><small>${number(i+1)}</small>${w.title}<span aria-hidden="true">↗</span></a>`).join('')}</div>` :
      `<article class="at-entry" aria-live="polite" aria-atomic="true"></article>
      ${arcade ? `<a class="at-play" aria-keyshortcuts="a" href="/Lochan-web/nicheone/games/arcade/?stage=${id}"><strong aria-hidden="true">A</strong> Play · ${arcade} <span aria-hidden="true">▶</span></a>
        <button class="at-challenge" type="button" aria-haspopup="dialog">Quick game · ${world.game} ↗</button>` :
        `<button type="button" class="at-play" aria-haspopup="dialog" aria-keyshortcuts="a"><strong aria-hidden="true">A</strong> Play · ${world.game} <span aria-hidden="true">▶</span></button>`}`}
    </div>
  </div>
  <dialog class="at-book" aria-labelledby="at-book-title">
    <div class="at-game-head"><h2 id="at-book-title">Field guide</h2><button aria-label="Close guide">✕</button></div>
    <div class="at-query"><input type="search" placeholder="Search all worlds" aria-label="Search guide entries" autofocus><output></output></div>
    <div class="at-results"></div>
  </dialog>
`
document.body.append(panel)
const find = selector => panel.querySelector(selector)
const pins = [...panel.querySelectorAll('.at-pin')]
const list = [...panel.querySelectorAll('.at-list a')]
const meter = find('.at-meter')
const marker = find('.at-cursor')
const entry = find('.at-entry')
const position = find('.at-position')
const key = id + '.visits'
let visited = read(key)
let current = 0
let opener

const book = find('.at-book')
const input = find('.at-query input')
const results = find('.at-results')
const ordered = hub ? names : [world,...names.filter(w=>w!==world)]
const catalog = ordered.flatMap(w => w.stops.map(([, , title, subject, , text],i) => {
  const item = document.createElement('a')
  item.href = root + (w.mapPath || w.path) + '/?stop=' + (i+1)
  item.innerHTML = `<small>${w.title} / ${subject}</small><b>${title} ↗</b><p>${text}</p>`
  if (w === world) item.addEventListener('click',e=>{
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return
    e.preventDefault()
    book.close()
    select(i,true)
    find('.at-map').scrollIntoView({block:'nearest'})
  })
  results.append(item)
  return {item,terms:item.textContent.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')}
}))
function search () {
  const query = input.value.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
  let hits = 0
  for (const {item,terms} of catalog) {
    item.hidden = !terms.includes(query)
    if (!item.hidden) hits++
  }
  find('.at-query output').textContent = hits + ' / ' + catalog.length
  results.scrollTop = 0
}
input.addEventListener('input',search)
find('.at-search').onclick = () => {
  input.value = ''
  search()
  book.showModal()
}
find('.at-book button').onclick = ()=>book.close()

function select (index, focus = false) {
  current = (index + points.length) % points.length
  const [x,y,name,subject,art,copy] = points[current]
  if (hub) {
    panel.style.setProperty('--signal', names[current].color)
    list.forEach((item,i) => item.classList.toggle('is-here', i === current))
    position.innerHTML = `<a href="${list[current].href}">${name} ↗</a>`
    meter.textContent = number(current+1) + ' / 07'
  } else {
    if (!panel.hidden) {
      const url = new URL(location.href)
      url.searchParams.set('stop',current+1)
      history.replaceState(null,'',url)
    }
    visited |= 1 << current
    save(key,visited)
    const count = points.filter((_,i) => visited & (1 << i)).length
    meter.textContent = count === points.length ? '✓ 5 / 5 explored' : count + ' / 5 explored'
    position.textContent = name
    entry.innerHTML = `<div class="at-subject"><img src="${assets}${world.art}/${art}" width="84" height="84" alt=""><div>${subject}</div></div>
      <h2>${name}</h2><p>${copy}</p>`
    if (!reduced.matches && !panel.hidden) entry.animate([{transform:'translateY(6px)',opacity:0.65}, {transform:'none',opacity:1}], {duration:180,easing:'ease-out'})
  }
  marker.style.left = x + '%'
  marker.style.top = y + '%'
  if (!reduced.matches && !panel.hidden) {
    pins[current].firstChild.animate([{scale:'0.8'},{scale:'1.15'},{scale:'1'}],{duration:280})
  }
  pins.forEach((button,i) => {
    button.setAttribute('aria-pressed',String(i === current))
    button.classList.toggle('visited', !hub && Boolean(visited & (1 << i)))
  })
  if (focus) pins[current].focus({preventScroll:true})
}

pins.forEach((pin,i) => {
  pin.addEventListener('click',()=>hub ? list[i].click() : select(i))
  if (hub) {
    pin.addEventListener('pointerenter',e=>{if (e.pointerType==='mouse') select(i)})
    pin.addEventListener('focus',()=>{if (current!==i) select(i)})
  }
})
list.forEach((link,i) => {
  link.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') select(i) })
  link.addEventListener('focus',()=>select(i))
})
panel.querySelectorAll('.at-deck button').forEach((button,i) => button.addEventListener('click',()=>select(current+(i ? 1 : -1))))
panel.querySelectorAll('.at-library a').forEach(a=>a.addEventListener('click',()=>{ opener = a }))

const game = !hub && makeArcade(panel, id, world, read, save)
if (game) find(arcade ? '.at-challenge' : '.at-play').addEventListener('click',game.open)
document.addEventListener('keydown',e=>{
  if (panel.hidden || book.open || game?.active || isNavOpen || e.altKey || e.ctrlKey || e.metaKey) return
  if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) {
    e.preventDefault()
    select(current+(['ArrowLeft','ArrowUp'].includes(e.key) ? -1 : 1),true)
  } else if (e.key.toLowerCase() === 'a' && game && !e.repeat) find('.at-play').click()
})
const back = document.createElement('a')
back.className = 'at-return'
back.textContent = '← World map'
back.href = '#map'
document.querySelector('#header')?.before(back)

function syncView () {
  const collection = id === 'kanto' && location.hash === '#collection'
  const show = !collection && !document.body.classList.contains('shrine-section-open')
  if (collection && !document.querySelector('.theme-btn')) initHome()
  document.body.classList.toggle('atlas-open',show)
  panel.hidden = !show
  back.hidden = !collection
  if (!show) {
    if (game?.active) game.close()
    if (collection) back.focus()
  } else if (opener) {
    window.scrollTo({top:0,behavior:'instant'})
    pins[current].focus({preventScroll:true})
  }
}

const initial = hub ? read('last') : Number(new URLSearchParams(location.search).get('stop')) - 1
select(Number.isInteger(initial) && points[initial] ? initial : 0)
if (!hub) save('last',keys.indexOf(id))
syncView()
document.documentElement.classList.remove('atlas-boot')
window.addEventListener('hashchange',syncView)
document.querySelector('#hub-return-btn')?.addEventListener('click',syncView)
if (!panel.hidden && !reduced.matches && window.gsap) {
  gsap.fromTo(pins.map(pin=>pin.firstChild), {scale:0.72,y:-9}, {scale:1,y:0,stagger:0.07,duration:0.4,ease:'back.out(2)',clearProps:'transform'})
  const route = find('polyline')
  if (route && !matchMedia('(pointer: coarse)').matches) {
    gsap.from(route, {strokeDashoffset:60,duration:1.4,ease:'power2.out'})
  }
}
