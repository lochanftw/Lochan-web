import {arena} from './arena.js'
import {expedition} from './expedition.js'
import {initArt, paintFX, clearFX, setSound} from './pixels.js'

const cartridges = {
  dojo: ['Ember Duel','shadow-fighter','#ffac67',['Slash','Guard','Burst'],'Jump or sidestep a strike. Hold Guard to block, then counter with Slash. Land hits to fill Burst. Defeat three rivals.'],
  earth: ['Skybreak','dragon-ball-z','#64f1ff',['Blast','Charge','Beam'],'Fly in four directions. Hold Charge to build energy. Line up with your rival, then fire Blast or spend a full meter on Beam. Win three duels.'],
  digital: ['Bytebound','virtual-pets/digimon','#78f2ee',['Jump','Pulse','Dash'],'Double jump between islands. Press Down to drop faster. Shoot sentries and collect six shards to unlock the gate.'],
  kanto: ['Wildwood','monster-catching/pokemon','#adf689',['Catch','Lure','Scan'],'Track six wild critters in the valley. Get close and press Catch. Lure draws them in. Scan points to the nearest one.'],
  city: ['Night Patrol','marvel','#ffdb5e',['Fire','Shield','Nova'],'Pilot the rescue ship. Fly over the yellow escape pods to save six crews. Hold Fire to shoot drones. Use Shield for cover and Nova to clear the sky.']
}
const $ = s=>document.querySelector(s)
const query = new URLSearchParams(location.search).get('stage')
const id = Object.hasOwn(cartridges,query) ? query : 'dojo'
const [name,path,color,actions,tip] = cartridges[id]
const canvas=$('canvas'), run=$('#run'), overlay=$('.overlay'), sound=$('#audio')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const held=new Set(), pressed=new Set(), sources=new Map()
const keys=['up','left','right','down','j','k','l']
const arrows=['Up','Left','Right','Down']
const bindings={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',a:'left',s:'down',d:'right',j:'j',k:'k',l:'l',' ':'j'}
let game, state='loading', last=0, tick=0, frame=0, best=0, audio=false
const storeKey='niche.arcade.'+id
try{ best=Number(localStorage.getItem(storeKey))||0 }catch{}
document.title=name+' · Niche Arcade'
$('h1').textContent=name
$('#back').href='/Lochan-web/nicheone/shrines/'+path+'/'
document.documentElement.style.setProperty('--accent',color)
$('#tips').textContent=tip+' Move with the pad or WASD. J, K and L match the action buttons. Press P to pause.'
canvas.setAttribute('aria-label',name+' game screen')
for (const [key,[title]] of Object.entries(cartridges)) $('select').add(new Option(title,key,false,id===key))
$('select').onchange=e=>location.assign('?stage='+e.target.value)

function clear(){
  held.clear(); pressed.clear(); sources.clear()
  for(const button of document.querySelectorAll('.held'))button.classList.remove('held')
}
function release(source){
  const key=sources.get(source)
  sources.delete(source)
  if(key && ![...sources.values()].includes(key)){
    held.delete(key)
    buttons[key].classList.remove('held')
  }
}
function press(key,source){
  if(state==='ready') play()
  if(state!=='playing'||sources.get(source)===key)return
  release(source)
  sources.set(source,key)
  held.add(key);pressed.add(key);buttons[key].classList.add('held')
}
const buttons={}
keys.forEach((key,i)=>{
  const b=document.createElement('button')
  buttons[key]=b
  b.dataset.key=key
  if(i<4){
    b.textContent=['↑','←','→','↓'][i]
    b.setAttribute('aria-label',i===0 && (id==='dojo'||id==='digital') ? 'Jump':arrows[i])
    $('.pad').append(b)
  }else{
    b.innerHTML='<b>'+key.toUpperCase()+'</b> '+actions[i-4]
    $('.actions').append(b)
  }
  b.onpointerdown=e=>{
    if(e.button!==0)return
    e.preventDefault()
    b.setPointerCapture(e.pointerId)
    press(key,e.pointerId)
  }
  b.onpointermove=e=>{
    if(i>=4||!b.hasPointerCapture(e.pointerId))return
    const next=document.elementFromPoint(e.clientX,e.clientY)?.closest('.pad button')
    if(next)press(next.dataset.key,e.pointerId)
  }
  b.onlostpointercapture=b.onpointercancel=b.onpointerup=e=>release(e.pointerId)
  b.onclick=e=>{if(e.detail===0){press(key,'assist');release('assist')}}
})
$('.controls').oncontextmenu=e=>e.preventDefault()
const mapping=e=>bindings[e.key.length===1?e.key.toLowerCase():e.key]
window.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||e.target.matches('select'))return
  if(['Escape','p','P'].includes(e.key)){
    if(!e.repeat)toggle()
    return
  }
  const key=mapping(e)
  if(!key||(e.key===' '&&e.target.matches('button,a')))return
  e.preventDefault()
  if(!e.repeat)press(key,e.code)
})
window.addEventListener('keyup',e=>release(e.code))
window.addEventListener('blur',()=>{if(state==='playing')pause()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='playing')pause()})
sound.onclick=()=>{
  audio=setSound(!audio)
  sound.setAttribute('aria-pressed',audio)
  sound.textContent=audio?'SFX on':'SFX off'
}

const output=$('output')
function message(text){
  if(output.textContent!==text)output.textContent=text
}
function render(){
  game.draw()
  paintFX(reduced.matches)
}
function update(now){
  if(state!=='playing')return
  tick+=Math.min((now-last)/1000,.1)
  last=now
  const changed=tick>=1/60
  while(tick>=1/60){
    game.step()
    pressed.clear()
    tick-=1/60
    if(game.end)break
  }
  if(changed)render()
  if(game.end){
    best=Math.max(best,game.score)
    try{localStorage.setItem(storeKey,best)}catch{}
    message('Score '+game.score+'   ·   Best '+best)
    stop(game.end,'finished')
  }else frame=requestAnimationFrame(update)
}
function reset(){
  clearFX();clear()
  game=(id==='dojo'||id==='earth'?arena:expedition)({id,held,pressed,message,reduced})
  state='ready'
  run.disabled=false
  run.textContent='Start'
  run.removeAttribute('data-live')
  overlay.hidden=true
  message(best?'Best '+best+' · Press Start':'Press Start or use the controls')
  render()
}
function play(){
  if(state==='playing')return
  state='playing'
  overlay.hidden=true
  run.textContent='Pause'
  run.dataset.live=''
  tick=0;last=performance.now()
  frame=requestAnimationFrame(update)
}
function stop(title,mode){
  state=mode
  cancelAnimationFrame(frame)
  clear()
  $('h2').textContent=title
  overlay.hidden=false
  $('#resume').hidden=mode==='finished'
  run.textContent=mode==='finished'?'Retry':'Resume'
  run.removeAttribute('data-live')
}
function pause(){stop('Paused','paused')}
function toggle(){
  if(state==='loading')return
  if(state==='playing')pause()
  else {if(state==='finished')reset();play()}
}
run.onclick=toggle
$('#resume').onclick=play
$('#reset').onclick=()=>{reset();play()}
Promise.all([initArt(),document.fonts.load('14px Pixel')]).then(reset).catch(()=>{
  run.textContent='Reload';run.disabled=false;run.onclick=()=>location.reload()
  message('Stage failed to load')
})
