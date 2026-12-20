// Use the same raster backend for the small art buffers and the visible canvas.
// Mixing them can force a GPU readback whenever a backdrop is drawn.
const touchScreen=navigator.maxTouchPoints>0 && matchMedia('(any-pointer: coarse)').matches
const contextOptions={willReadFrequently:touchScreen}
export function surface(w,h){
  const el=document.createElement('canvas')
  el.width=w;el.height=h
  const c=el.getContext('2d',contextOptions)
  c.imageSmoothingEnabled=false
  return c
}
// The fixed 400 × 240 buffer is small enough for software rasterization on touch
// devices. This avoids the GPU synchronization stalls measured in Android Chrome.
export const context=document.querySelector('.display canvas').getContext('2d',{
  alpha:false,
  ...contextOptions
})
context.imageSmoothingEnabled=false
const c=context, atlas=new Image(), sprites=new Image(), particles=[]
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
export const ink='#100f26', white='#fff7de', gold='#ffcc44', mint='#69fff2', red='#ff5954'
export async function initArt(){
  atlas.src='arcade-stages.png'
  sprites.src='arcade-sprites.png'
  await Promise.all([atlas.decode(),sprites.decode()])
}
export function background(n){
  const layer=surface(420,250)
  layer.drawImage(atlas,n%2*420,Math.floor(n/2)*250,420,250,0,0,420,250)
  return layer.canvas
}
export function drawSprite(sx,sy,sw,sh,x,y,w=sw,h=sh,layer=c){
  layer.drawImage(sprites,sx,sy,sw,sh,Math.round(x),Math.round(y),w,h)
}

export function townTile(layer,index,x,y,size=16){
  drawSprite(192+(index%12)*16,16+Math.floor(index/12)*16,16,16,x,y,size,size,layer)
}
export function rect(x,y,w,h,color){
  c.fillStyle=color
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))
}
export function disk(x,y,r,color){
  c.fillStyle=color
  c.beginPath()
  c.arc(Math.round(x),Math.round(y),r,0,Math.PI*2)
  c.fill()
}
export function line(x,y,X,Y,width,color){
  c.beginPath()
  c.moveTo(Math.round(x),Math.round(y))
  c.lineTo(Math.round(X),Math.round(Y))
  c.lineWidth=width
  c.strokeStyle=color
  c.stroke()
}
export function poly(color,...points){
  c.fillStyle=color
  c.beginPath()
  for(let i=0;i<points.length;i+=2)c.lineTo(Math.round(points[i]),Math.round(points[i+1]))
  c.closePath()
  c.fill()
}
export function text(label,x,y,size=12,color=white,align='left'){
  c.font=size+'px Pixel,monospace'
  c.textAlign=align
  c.fillStyle=ink;c.fillText(label,x+1,y+1)
  c.fillStyle=color;c.fillText(label,x,y)
}
export function bar(x,y,w,h,f,color,rev=false){
  rect(x-2,y-2,w+4,h+4,ink)
  rect(x,y,w,h,'#39344e')
  const fill=Math.round(clamp(f,0,1)*w)
  rect(x+(rev?w-fill:0),y,fill,h,color)
  rect(x+(rev?w-fill:0),y,fill,2,'#ffffff6b')
}
export function sparks(x,y,color,n=12){
  for(let i=0;i<n && particles.length<80;i++){
    const a=Math.random()*Math.PI*2,v=1+Math.random()*3
    particles.push({x,y,dx:v*Math.cos(a),dy:v*Math.sin(a),life:10+Math.random()*10,color:i%3?color:white})
  }
}
export function clearFX(){particles.length=0}
export function advanceFX(){
  for(let i=particles.length-1;i>=0;i--){
    const p=particles[i]
    p.x+=p.dx;p.y+=p.dy;p.dy+=.14
    if(--p.life<=0)particles.splice(i,1)
  }
}
export function paintFX(reduced){
  for(const p of particles){
    if(!reduced)line(p.x,p.y,p.x+p.dx*2,p.y+p.dy*2,p.life>8?2:1,p.color)
  }
}
let audio,on=false
export function setSound(value){
  if(!window.AudioContext)return false
  audio??=new AudioContext()
  if(value)audio.resume()
  on=value
  tone(520,840)
  return on
}
export function tone(start,end,duration=.09){
  if(!on)return
  const osc=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime
  osc.type='triangle'
  osc.frequency.setValueAtTime(start,now)
  osc.frequency.exponentialRampToValueAtTime(end,now+duration)
  gain.gain.setValueAtTime(.14,now)
  gain.gain.exponentialRampToValueAtTime(.001,now+duration)
  osc.connect(gain).connect(audio.destination)
  osc.start();osc.stop(now+duration)
}
