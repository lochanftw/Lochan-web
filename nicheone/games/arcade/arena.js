import {context as c,drawSprite,rect,line,disk,poly,bar,text,clamp,background,sparks,advanceFX,tone,ink,gold,mint,white,red} from './pixels.js'

const floor=204
function fighter(player,sky,round){
  return {player,x:player?92:308,y:sky?(player?154:122):floor,vy:0,dir:player?1:-1,
    color:player?mint:[red,gold,'#ff85fc'][round-1],hp:100,energy:0,
    round,turn:0,cooldown:0,attack:0,stun:0,guard:false,flash:0,moving:false,wind:0,charging:false}
}

function doll(f,sky,t){
  const bob=Math.round(Math.sin(t*.12)*2)
  const x=Math.round(f.x),y=Math.round(f.y+(sky?bob*2:0))
  const variant=f.player?(sky?1:0):[2,0,1][f.round-1]
  const row=f.stun?6:f.attack?5:f.guard?4:f.moving?Math.floor(t/5)%4:Math.floor(t/16)%2
  const moving=f.attack?8:0
  c.save()
  c.translate(x,y)
  c.scale(f.dir,1)
  if(f.charging||f.guard||f.wind&&f.round===3){
    c.strokeStyle=f.color;c.lineWidth=2
    c.beginPath();c.ellipse(0,-32,34,40,0,0,Math.PI*2);c.stroke()
    for(let i=0;i<7;i++)rect((i%2?1:-1)*(23+i),-((t*2+i*17)%66),2,6,f.color)
  }
  if(f.flash>3)c.globalAlpha=.65
  drawSprite(variant*64+48,row*16,16,16,-32+moving,-66,64,64)
  c.globalAlpha=1
  if(!sky){
    c.save();c.translate(f.attack?23:15,f.guard?-43:-36)
    c.rotate(f.attack?1.4:f.guard?-.23:f.wind?-.7:.55)
    drawSprite(192,0,3,12,-3,-29,8,38)
    c.restore()
    if(f.attack)poly(f.color,14,-66,39,-60,60,-43,66,-29,53,-40,37,-50)
  }else if(f.attack||f.wind){
    disk(25,-43,10,f.color);disk(25,-43,6,white)
  }
  if(f.wind)text('!',0,Math.max(-73,51-y),16,gold,'center')
  c.restore()
}

export function arena({id,held,pressed,message,reduced}){
  const sky=id==='earth',bg=background(sky?1:0)
  let round=1,p=fighter(true,sky,1),enemy=fighter(false,sky,1)
  let t=0,rest=0,freeze=0,combo=0,chain=0
  const shots=[]
  const game={score:0,draw,step}
  function damage(target,source,power){
    if(target.hp<=0)return
    if(target.guard){power=2;target.energy=Math.min(100,target.energy+12)}
    else{
      // A committed counter survives light attacks, so holding Slash cannot stun-lock a rival.
      const counter=target===enemy&&target.wind>0&&power<30
      target.stun=counter?0:12
      if(!counter)target.wind=target.attack=0
      if(!counter)target.x=clamp(target.x+source.dir*12,25,375)
      if(source===p){
        combo=chain?combo+1:1;chain=65
        game.score+=power*combo
        if(!sky)source.energy=Math.min(100,source.energy+22)
      }else chain=0
    }
    target.hp=Math.max(0,target.hp-power)
    target.flash=7
    sparks(target.x,target.y-45,source.color,17)
    tone(target.guard?610:150,55)
    freeze=3
    if(!target.hp){
      shots.length=0
      if(target===p)game.end='Knocked out'
      else{
        game.score+=100+p.hp
        if(round===3)game.end='Champion!'
        else rest=75
      }
    }
  }
  function strike(a,b,special=false){
    if(a.stun||a.cooldown||a.guard||!a.hp)return
    a.attack=11
    a.cooldown=a===p?(sky?19:24):Math.round(66-round*9)
    if(special)a.energy=0
    tone(special?890:400,special?55:100,special ? .24 : .08)
    if(a===enemy)a.turn++
    if(sky){
      const volley=a===enemy&&round>=2&&a.turn%2===0
      for(const offset of volley?[-25,25]:[0]){
        shots.push({x:a.x+a.dir*16,y:a.y-46+offset,v:a.dir*(a===p?6:3+round*.5),a,b,special})
      }
    }else{
      if(special){
        a.x=clamp(b.x-a.dir*50,24,376)
        sparks(a.x,a.y-28,a.color,24)
      }
      if(Math.abs(a.x-b.x)<84 && Math.abs(a.y-b.y)<48)damage(b,a,special?38:a===p?11:9+round*2)
    }
  }

  function step(){
    t++;advanceFX()
    if(rest){
      if(--rest===0){
        enemy=fighter(false,sky,++round)
        p=fighter(true,sky,round)
        combo=chain=0
      }
      return
    }
    if(freeze){freeze--;return}
    if(chain)chain--
    for(const f of [p,enemy]){
      for(const key of ['stun','cooldown','attack','flash'])if(f[key])f[key]--
    }
    const dx=held.has('right')-held.has('left'),dy=held.has('down')-held.has('up')
    p.dir=enemy.x>=p.x?1:-1
    enemy.dir=-p.dir
    p.guard=!sky&&!p.stun&&!p.attack&&(held.has('k')||held.has('down'))
    p.charging=sky&&held.has('k')&&!p.stun
    p.moving=!!dx&&!p.guard
    if(!p.stun){
      p.x+=dx*(p.guard ? .75 : sky?3.2:2.65)
      if(sky){
        p.y=clamp(p.y+dy*3,98,226)
        if(p.charging)p.energy=Math.min(100,p.energy+1.6)
      }else if(pressed.has('up')&&p.y===floor){p.vy=-7.4;tone(200,380)}
      if((pressed.has('l')||held.has('l'))&&p.energy>=100)strike(p,enemy,true)
      else if(held.has('j')||pressed.has('j'))strike(p,enemy)
    }
    if(!sky){p.vy+=.36;p.y=Math.min(floor,p.y+p.vy);if(p.y===floor)p.vy=0}
    if(rest||game.end)return
    const distance=Math.abs(enemy.x-p.x)
    enemy.moving=false
    if(!enemy.stun){
      if(enemy.wind){
        if(!--enemy.wind){
          if(!sky&&round===3&&enemy.turn%2)enemy.x=clamp(p.x-enemy.dir*50,26,374)
          strike(enemy,p)
        }
      }else{
        const goal=sky?170:62
        if(distance>goal+5||distance<goal-15){
          enemy.x+=enemy.dir*(distance>goal?1:-1)*(1+round*.3)
          enemy.moving=true
        }
        if(sky)enemy.y+=clamp(p.y+Math.sin(t*.043)*30-enemy.y,-1.65,1.65)
        if(!enemy.cooldown&&(sky||distance<76||round===3&&enemy.turn%2))enemy.wind=36-round*4
      }
    }
    if(Math.abs(p.x-enemy.x)<38&&(sky?Math.abs(p.y-enemy.y)<55:p.y>floor-45)){
      const mid=clamp((p.x+enemy.x)/2,45,355)
      p.x=mid-19*p.dir;enemy.x=mid+19*p.dir
    }
    for(const f of [p,enemy]){f.x=clamp(f.x,26,374);f.y=clamp(f.y,93,226)}
    for(let i=shots.length-1;i>=0;i--){
      const s=shots[i]
      s.x+=s.v
      if(Math.abs(s.x-s.b.x)<22 && Math.abs(s.y-s.b.y+41)<(s.special?53:37)){
        shots.splice(i,1)
        damage(s.b,s.a,s.special?42:s.a===p?11:10+round*2)
        if(rest||game.end)return
      }else if(s.x>425||s.x< -25)shots.splice(i,1)
    }
    message(enemy.wind?(sky?'Dodge the blast!':'Guard now!'):p.energy===100?(sky?'Beam ready!':'Burst ready!'):chain&&combo>1?combo+' hit combo!':sky?'Hold Charge for a beam':'Close in and slash')
  }

  function draw(){
    c.drawImage(bg,reduced.matches?-10:Math.round(-(p.x+enemy.x)*.025),-6)
    if(!reduced.matches)for(let i=0;i<22;i++){
      const x=(i*137+t*(sky?1:.45))%415,y=sky?40+i*8:(i*71+t*.47)%238
      rect(x,y,sky?13:4,sky?1:2,sky?'#ffffff85':'#ff8545')
    }
    for(const f of [enemy,p]){
      if(!sky){c.fillStyle='#08031da6';c.beginPath();c.ellipse(f.x,floor,30,5,0,0,7);c.fill()}
      doll(f,sky,reduced.matches?0:t)
    }
    for(const s of shots){
      const r=s.special?17:7,x=s.x-Math.sign(s.v)*(s.special?120:25)
      line(x,s.y,s.x,s.y,r*1.6,s.a.color)
      line(x,s.y,s.x,s.y,r*.65,white)
      disk(s.x,s.y,r+1,s.a.color);disk(s.x,s.y,r*.72,white)
    }
    rect(0,0,400,37,'#0b0925ce')
    for(const f of [p,enemy]){
      const x=f.player?10:233
      text(f.player?'01  /  YOU':['02  /  CINDER','03  /  SOL','04  /  IRIS'][round-1],f.player?10:390,14,12,f.color,f.player?'left':'right')
      bar(x,19,157,9,f.hp/100,f.color,!f.player)
    }
    bar(10,31,157,3,p.energy/100,gold)
    text('R'+round,200,24,19,white,'center')
    if(rest)text('ROUND CLEAR',200,105,25,gold,'center')
    else if(chain&&combo>1)text(combo+' HIT',12,56,15,gold)
  }
  return game
}
