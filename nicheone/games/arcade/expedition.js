import {context as c,drawSprite,townTile,rect,line,disk,bar,text,clamp,background,sparks,advanceFX,tone,ink,gold,mint,white,red,surface} from './pixels.js'

const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const near=(a,b,w,h)=>Math.abs(a.x-b.x)<w&&Math.abs(a.y-b.y)<h
function actor(x,y,kind,face,t,{moving=false,jumping=false,scale=1}={}){
  const beat=Math.floor(t/8)
  const frames={
    traveler:[48,16+(moving?beat%4:0)*16,16,16],
    foxy:[(jumping?0:moving?beat%6:beat%4)*33,jumping?192:moving?160:128,33,32],
    frog:[moving?(beat%2)*35:0,moving?192:160,35,32],
    opossum:[208+(beat%6)*24,128,24,28]
  }
  const [sx,sy,w,h]=frames[kind]
  c.save()
  c.translate(Math.round(x),Math.round(y))
  c.scale(face*scale,scale)
  drawSprite(sx,sy,w,h,-w/2,-h,w,h)
  c.restore()
}
function ship(x,y,index,right){
  c.save();c.translate(Math.round(x),Math.round(y))
  c.rotate(right?Math.PI/2:-Math.PI/2)
  drawSprite(128+index*32,224,32,32,-16,-16)
  c.restore()
}
function crystal(x,y,color){
  for(const i of [-1,1]){
    line(x,y-8,x+i*5,y,4,ink);line(x+i*5,y,x,y+8,4,ink)
    line(x,y-8,x+i*5,y,2,color);line(x+i*5,y,x,y+8,2,color)
  }
  line(x,y-6,x,y+6,4,white)
}
function village(){
  const layer=surface(760,440)
  let seed=123
  const rand=n=>{seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)}
  function box(x,y,w,h,color){layer.fillStyle=color;layer.fillRect(x,y,w,h)}
  function tree(x,y,size){
    townTile(layer,4,x,y,size)
    townTile(layer,16,x,y+size,size)
  }
  box(0,0,760,440,'#83c876')
  for(let i=0;i<4200;i++){
    const x=rand(760),y=rand(440)
    box(x,y,3,2,i%3?'#79bd70':'#a6d878')
    if(i%24===0){box(x,y,4,4,i%48===0?'#fff3d4':'#ff997b');box(x+1,y+1,2,2,'#ffee75')}
  }
  for(let x=0;x<760;x++){
    const y=Math.floor(197+Math.sin(x/80)*35)
    box(x,y,1,50,'#deb471');box(x,y+3,1,44,'#f9d590')
    box(x,y+rand(39)+5,3,1,'#edc381')
  }
  for(const x of [165,440,635])box(x,104,35,252,'#f9d590')
  for(const x of [147,420,615]){
    for(let row=0;row<3;row++)for(let col=0;col<3;col++){
      const id=[52,53,54,64,65,66,84,85,84][row*3+col]
      townTile(layer,id,x+col*23,44+row*23,23)
    }
  }
  for(const [x,y] of [[84,184],[265,310],[512,155],[660,300]]){
    for(let i=0;i<17;i++){box(x+i*6,y,4,15,'#74553d');box(x+i*6,y,4,11,'#fce2a0')}
    box(x,y+5,100,3,'#d79f60')
  }
  // A shallow stream winds down the valley. Every path has a timber crossing.
  for(let y=0;y<440;y++){
    const x=Math.round(508+13*Math.sin(y/36))
    box(x-3,y,52,1,'#558657');box(x,y,46,1,'#e2c085')
    box(x+3,y,40,1,'#3eb5cc');box(x+8,y,28,1,'#368bc5')
    if(y%9===0)box(x+rand(25)+5,y,9,1,'#a0e6df')
  }
  for(const y of [63,201,334]){
    box(483,y,103,39,'#653c40')
    for(let x=485;x<585;x+=8){
      box(x,y+2,7,34,'#d18a51');box(x,y+3,2,32,'#ffbf6c')
    }
    for(const h of [y-4,y+29]){
      box(482,h,104,6,'#8a4a39');box(482,h,104,2,'#ffcf79')
      for(let x=481;x<589;x+=25){box(x,h-4,7,11,'#773936');box(x,h-4,7,4,'#f7b465')}
    }
  }
  for(const [x,y] of [[211,117],[354,147],[270,270],[60,300],[630,243],[385,346],[97,130],[236,73],[330,70],[390,155]]){
    tree(x-17,y-56,31)
    tree(x+6,y-39,22)
  }
  for(const x of [205,475,594]){
    box(x,178,5,18,'#724039');box(x-7,173,20,12,'#7a4a3e')
    box(x-6,174,18,8,'#ffc06d');box(x-3,177,12,2,'#965034')
  }
  for(let i=0;i<16;i++)for(let j=0;j<10;j++){
    const x=i*50+rand(10),y=j*48
    if(i&&i<15&&j&&j<9)continue
    tree(x-20,y-36,j%2?26:34)
  }
  return layer.canvas
}
export function expedition({id,held,pressed,message,reduced}){
  const forest=id==='kanto',city=id==='city'
  const bg=forest?village():background(city?2:3)
  const p={x:forest?344:52,y:forest?196:197,dx:0,vy:0,face:1}
  let t=0,hp=5,count=0,cool=0,guard=0,shield=0,special=0,jumps=2,scan=0,lure=0,dash=0
  const game={score:0,draw,step}
  const mobs=[],shots=[],items=[]
  const ledges=[[0,197,140],[166,158,116],[313,120,120],[468,179,134],[644,131,130],[815,175,124],[976,122,126],[1134,184,160]]
  if(forest){
    for(const [x,y] of [[258,152],[410,236],[70,84],[300,356],[590,349],[690,161]])items.push({x,y,n:items.length,homeX:x,homeY:y})
  }else if(city){
    items.push({x:254,y:151});mobs.push({x:342,y:106,age:0})
  }else{
    for(let i=1;i<=6;i++){
      const [x,y]=ledges[i]
      items.push({x:x+42,y:y-31})
      if(i%2===0)mobs.push({x:x+82,y:y-5,base:x+82})
    }
  }
  const camera=()=>({x:city?0:clamp(p.x-180,0,forest?360:894),y:forest?clamp(p.y-119,0,200):0})
  function hurt(){
    if(guard||shield||dash)return
    sparks(p.x-camera().x,p.y-camera().y-12,red)
    guard=87;hp--
    tone(170,45,.17)
    if(hp<=0)game.end='Try again'
  }
  function collect(item){
    const cam=camera()
    sparks(item.x-cam.x,item.y-cam.y,gold,16)
    items.splice(items.indexOf(item),1)
    count++;game.score+=100;tone(460,1140,.22)
    if(count===6&&(forest||city))game.end=forest?'Field guide full!':'City saved!'
  }
  function track(){
    if(pressed.has('k')&&!cool){lure=180;cool=300;tone(660,350)}
    if(pressed.has('l')){scan=240;tone(350,870)}
    for(const a of items){
      if(lure && dist(a,p)<148){
        if(dist(p,a)>29){a.x+=(p.x-a.x)*.035;a.y+=(p.y-a.y)*.035}
        a.homeX=a.x;a.homeY=a.y
      }else{
        a.x=a.homeX+Math.sin(t*.025+a.n)*13;a.y=a.homeY+Math.cos(t*.018+a.n)*8
      }
    }
    items.sort((a,b)=>dist(p,a)-dist(p,b))
    const close=dist(p,items[0])<40
    message(close?'In reach! Press Catch':lure?'Lure active':scan?'Follow the arrow':cool?'Lure recharging':'Find a critter')
    if(pressed.has('j')){
      if(close){collect(items[0]);game.score+=Math.max(0,100-Math.floor(t/60))}
      else {scan=90;tone(180,100)}
    }
  }

  function traverse(){
    if((pressed.has('j')||pressed.has('up'))&&jumps){
      p.vy=-6.3;jumps--;tone(180,550)
    }
    if(pressed.has('l')&&!special){dash=10;special=60;tone(600,190)}
    if((held.has('k')||pressed.has('k'))&&!cool){
      shots.push({x:p.x,y:p.y-12,v:p.face*5});cool=16;tone(590,220)
    }
    if(dash)p.x=clamp(p.x+p.face*4,15,1280)
    p.vy+=held.has('down') ? .75 : .31
    const before=p.y
    p.y+=p.vy
    for(const [x,y,w] of ledges)if(p.x>x-5&&p.x<x+w+5&&before<=y&&p.y>=y){
      p.y=y;p.vy=0;jumps=2
    }
    if(p.y>260){
      guard=0;dash=0;hurt()
      const [x,y]=ledges.filter(([x])=>x<p.x-15).at(-1)||ledges[0]
      p.x=x+16;p.y=y;p.vy=0;jumps=2
    }
    for(const a of mobs){
      a.x=a.base+Math.sin(t*.047)*30
      if(near(p,a,19,25))hurt()
    }
    for(const item of [...items])if(near(p,item,18,37))collect(item)
    if(p.x>1200&&count===6)game.end='Portal open!'
    message(count===6?'Enter the gate on the right':p.x>1190?'Return for missing shards':special?'Dash recharging':'Double jump to climb')
  }
  function patrol(){
    if(pressed.has('k')&&!special){shield=100;special=240;tone(250,780)}
    if(pressed.has('l')&&!scan){
      for(const a of mobs)sparks(a.x,a.y,gold)
      game.score+=mobs.length*20
      mobs.length=shots.length=0;scan=360;tone(950,70,.4)
    }
    if((held.has('j')||pressed.has('j'))&&!cool){
      shots.push({x:p.x+9,y:p.y-12,v:5});cool=10;tone(670,180)
    }
    if(t%100===0)mobs.push({x:412,y:58+Math.random()*105,age:0})
    if(!items.length&&t%90===0)items.push({x:404,y:55+Math.random()*113})
    for(const item of [...items]){
      item.x-=1.15
      if(near(p,item,22,27))collect(item)
      else if(item.x< -12){items.pop();hurt()}
    }
    for(const a of [...mobs]){
      a.x-=1.62;a.y+=Math.sin(++a.age*.06)*1.1
      if(a.age===80)shots.push({x:a.x,y:a.y,v:-2.4})
      if(near(a,p,20,24))hurt()
      if(a.x< -15||near(a,p,20,24))mobs.splice(mobs.indexOf(a),1)
    }
    message(shield?'Shield active':!scan?'Nova ready!':!special?'Shield ready':'Save the yellow pods')
  }
  function step(){
    t++;advanceFX()
    if(cool)cool--
    if(guard)guard--
    if(shield)shield--
    if(special)special--
    if(scan)scan--
    if(lure)lure--
    if(dash)dash--
    const dx=held.has('right')-held.has('left'),dy=held.has('down')-held.has('up')
    if(dx&&!city)p.face=dx
    p.dx=dx*(city?3:2.2)
    p.x=clamp(p.x+p.dx,forest?36:15,forest?724:city?382:1280)
    if(city||forest)p.y=clamp(p.y+dy*(city?3:2),city?56:59,city?224:394)
    if(forest)track()
    else if(city)patrol()
    else traverse()
    for(let i=shots.length-1;i>=0;i--){
      const s=shots[i]
      s.x+=s.v
      const foe=city&&s.v<0
      const target=foe?p:mobs.find(a=>near(a,s,14,20))
      if(target&&near(target,s,14,20)){
        if(foe)hurt()
        else{
          mobs.splice(mobs.indexOf(target),1);game.score+=20
          sparks(s.x-camera().x,s.y,red);tone(90,30)
        }
        shots.splice(i,1)
      }else if(s.x<0||s.x>(city?420:1300))shots.splice(i,1)
    }
  }
  function draw(){
    const cam=camera(),x=Math.round(cam.x),y=Math.round(cam.y)
    if(forest)c.drawImage(bg,-x,-y)
    else c.drawImage(bg,city?-10:-Math.round(x*.022),-6)
    c.save();c.translate(-x,-y)
    if(forest){
      for(let i=0;i<12&&!reduced.matches;i++){
        const v=33+i*31
        rect(529+Math.sin(v/36)*13+Math.sin(t*.04+i)*8,v,6,1,'#bffffe')
      }
      for(const [u,v] of [[285,215],[450,76],[166,274],[637,253]]){
        const z=reduced.matches?0:Math.sin(t*.045+u)
        actor(u+z*17,v,'traveler',z<0?-1:1,t,{moving:!reduced.matches,scale:1.7})
      }
      c.fillStyle='#1b523960';c.beginPath();c.ellipse(p.x,p.y,14,5,0,0,7);c.fill()
    }
    if(!city&&!forest){
      for(const [left,top,w] of ledges){
        if(left>x+400||left+w<x)continue
        drawSprite(96,192,100,24,left,top,w,24)
      }
      rect(1200,133,34,51,ink);rect(1204,137,26,47,count===6?mint:'#684a99')
      text(count===6?'GO':'6',1217,165,13,white,'center')
      actor(p.x-p.face*28,p.y-19+Math.sin(t*.08)*4,'frog',p.face,t,{scale:.68})
    }
    if(city){
      for(let i=0;i<12;i++){
        const u=(i*59+420-(t*1.4)%420)%420-20,h=12+(i%4)*7
        rect(u,240-h,35,h,ink);rect(u+4,243-h,12,3,'#744cbe')
      }
      for(const a of mobs){
        ship(a.x,a.y,1+(a.age%2),false)
      }
    }else for(const a of mobs)actor(a.x,a.y,'opossum',Math.cos(t*.047)>0?-1:1,t)
    for(const a of items){
      if(forest){
        actor(a.x,a.y,['frog','opossum','foxy'][a.n%3],a.n%3===1?-1:1,t,{moving:true,scale:1})
        if(dist(p,a)<40)text('!',a.x,a.y-27,14,gold,'center')
      }else if(city){
        disk(a.x,a.y,13,ink);disk(a.x,a.y,11,gold)
        rect(a.x-2,a.y-7,4,14,ink);rect(a.x-7,a.y-2,14,4,ink)
      }else crystal(a.x,a.y+Math.sin(t*.085)*3,gold)
    }
    for(const s of shots)rect(s.x,s.y,9,4,city&&s.v<0?red:mint)
    if(shield||lure){
      c.beginPath();c.arc(p.x,p.y-12,shield?22:42+Math.sin(t*.1)*7,0,7)
      c.strokeStyle=shield?mint:white;c.lineWidth=2;c.stroke()
    }
    if(forest&&scan&&items.length){
      const a=items[0],angle=Math.atan2(a.y-p.y,a.x-p.x)
      c.save();c.translate(p.x,p.y-10);c.rotate(angle)
      line(26,-7,35,0,5,ink);line(26,7,35,0,5,ink)
      line(26,-7,35,0,3,gold);line(26,7,35,0,3,gold)
      c.restore()
    }
    if(!guard||reduced.matches||t%8>2){
      if(city){
        ship(p.x,p.y-11,0,true)
      }else{
        actor(p.x,p.y,forest?'traveler':'foxy',p.face,t,{
          scale:forest?2:1.35,
          moving:Boolean(p.dx||(forest&&(held.has('up')||held.has('down')))),
          jumping:!forest&&p.vy!==0
        })
      }
    }
    c.restore()
    rect(0,0,400,29,'#070824e0')
    text((forest?'CRITTERS':city?'RESCUED':'SHARDS')+' '+count+'/6',8,20,13,gold)
    if(!forest)bar(159,12,80,7,hp/5,red)
    if(city)bar(159,22,80,2,1-scan/360,mint)
    text('PTS '+game.score,391,20,13,white,'right')
  }
  return game
}
