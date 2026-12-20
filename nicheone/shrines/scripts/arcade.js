// A single foreground game owns the clock. Discrete puzzles use no animation loop.
const directions = ['←','↑','↓','→']
const arrowKeys = ['ArrowLeft','ArrowUp','ArrowDown','ArrowRight']
const random = n => Math.floor(Math.random()*n)
const quizzes = [
  ['Who runs the lab in Pallet Town?', 'Professor Oak', 'Professor Elm', 'Professor Birch'],
  ['Which Electric type hides in Viridian Forest?', 'Pikachu', 'Voltorb', 'Magnemite'],
  ['Which badge does Brock award?', 'Boulder', 'Cascade', 'Thunder'],
  ['Who leads the Cerulean Gym?', 'Misty', 'Brock', 'Lt. Surge'],
  ['Which ship docks in Vermilion City?', 'S.S. Anne', 'S.S. Aqua', 'S.S. Tidal']
]

export function makeArcade (panel, id, world, read, save) {
  const dialog = document.createElement('dialog')
  dialog.className = 'at-game'
  dialog.style.setProperty('--game-art', 'url("' + panel.querySelector('.at-art').src + '")')
  dialog.setAttribute('aria-labelledby','at-game-title')
  dialog.innerHTML = `
    <div class="at-game-head"><b>${world.title}</b><button aria-label="Close game">✕</button></div>
    <h2 id="at-game-title">${world.game}</h2>
    <p>${world.goal}</p>
    <div class="at-status"><span></span><span></span></div>
    <div class="at-screen"><div class="at-scene"></div><div class="at-message" role="status"></div></div>
    <div class="at-keys"></div>
    <div class="at-footer"><button class="at-pause">Pause</button><button class="at-retry">Restart</button></div>`
  panel.append(dialog)
  const find = sel=>dialog.querySelector(sel)
  const scene = find('.at-scene')
  const message = find('.at-message')
  const status = find('.at-status').firstChild
  const record = find('.at-status').lastChild
  const keys = find('.at-keys')
  const pause = find('.at-pause')
  const retry = find('.at-retry')
  const bestKey = id + '.best'
  let best = read(bestKey)
  let frame, lastTime, elapsed, step, paused, finished, score, misses

  function controls (labels, handler) {
    keys.replaceChildren()
    labels.forEach((label,i)=>{
      const button = document.createElement('button')
      button.textContent = label
      if (labels.length === 1) button.className = 'primary'
      const arrow = directions.indexOf(label)
      if (arrow !== -1) button.setAttribute('aria-label',arrowKeys[arrow].slice(5))
      button.onclick = () => { if (!paused) handler(i) }
      keys.append(button)
    })
  }
  function scoreboard () {
    status.textContent = 'Score ' + score + '   /   Lives ' + (3-misses)
    record.textContent = 'Best ' + best
  }
  function stop () {
    cancelAnimationFrame(frame)
    step = null
  }
  function run (callback) {
    stop()
    step = callback
    lastTime = 0
    frame = requestAnimationFrame(tick)
  }
  function finish (won, detail = '') {
    stop()
    finished = true
    if (id === 'city' ? (!best || score < best) : score > best) {
      best = score
      save(bestKey,best)
    }
    record.textContent = 'Best ' + best + (id === 'city' ? ' moves' : '')
    scene.innerHTML = `<div class="at-score">${won ? 'CLEAR!' : 'TRY AGAIN'}<small>${detail || 'Score ' + score}</small></div>`
    message.textContent = won ? 'Stage complete' : 'Round over'
    pause.hidden = retry.hidden = true
    controls(['Play again'],start)
    keys.firstChild.focus({preventScroll:true})
  }
  function tick (now) {
    elapsed += lastTime ? Math.min(80,now-lastTime) : 0
    lastTime = now
    step(elapsed)
    if (step && !paused) frame=requestAnimationFrame(tick)
  }
  function toggle () {
    if (finished) return
    paused = !paused
    pause.textContent = paused ? 'Resume' : 'Pause'
    dialog.classList.toggle('is-paused',paused)
    keys.inert = scene.inert = paused
    if (paused) cancelAnimationFrame(frame)
    else if (step) { lastTime=0; frame=requestAnimationFrame(tick) }
  }
  function result (hit, goal) {
    if (hit) score++
    else misses++
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      message.animate([{transform:'translateY(5px)',opacity:0.68}, {transform:'none',opacity:1}], {duration:200})
    }
    scoreboard()
    if (misses===3 || score===goal) {
      finish(score===goal)
      return true
    }
    return false
  }
  function fishing () {
    scene.innerHTML = '<div class="at-water"><i></i></div>'
    const float = scene.firstChild
    let bite = 0
    function settle (caught, label) {
      stop()
      bite = 0
      float.className = 'at-water'
      if (result(caught,3)) return
      message.textContent = label
      keys.firstChild.textContent = 'Cast line'
    }
    message.textContent = 'Ready at the pier'
    controls(['Cast line'],()=>{
      if (bite) return elapsed>=bite ? settle(true,'Caught one!') : settle(false,'Too soon!')
      bite = elapsed+1400+random(2700)
      message.textContent = 'Watch the float…'
      float.classList.add('cast')
      keys.firstChild.textContent = 'Reel in'
      run(checkBite)
    })
    function checkBite (time) {
      if (time> bite+1100) settle(false,'It got away!')
      else if (time>=bite && !float.classList.contains('bite')) {
        float.classList.add('bite')
        message.textContent = 'Bite! Reel now!'
      }
    }
  }
  function echo () {
    const code = [random(4)]
    let input, revealUntil
    function advance () {
      input = 0
      code.push(random(4))
      revealUntil = elapsed + 1200 + code.length*380
      scene.textContent = code.map(i=>directions[i]).join(' ')
      message.textContent = 'Remember this signal'
      status.textContent = 'Length ' + code.length + ' / 6'
      for (const b of keys.children) b.disabled=true
      run(hideSignal)
    }
    controls(directions,i=>{
      if (code[input] !== i) return finish(false,'Signal was ' + code.map(n=>directions[n]).join(' '))
      score = Math.max(score,++input)
      scene.textContent = code.slice(0,input).map(n=>directions[n]).join(' ')
      if (input===6) finish(true,'Six steps matched')
      else if (input===code.length) advance()
    })
    advance()
    function hideSignal (time) {
      if (revealUntil && time>=revealUntil) {
        stop()
        revealUntil=0
        scene.textContent='· '.repeat(code.length)
        message.textContent = 'Your turn'
        for (const b of keys.children) b.disabled=false
      }
    }
  }
  function quiz () {
    let index = 0
    function question () {
      status.textContent = 'Stop ' + (index+1) + ' / 5'
      const [prompt, answer, ...options] = quizzes[index]
      options.splice(random(3),0,answer)
      scene.textContent = prompt
      controls(options,i=>{
        const right = options[i]===answer
        if (right) score++
        message.textContent = right ? 'Correct!' : 'Answer · ' + answer
        controls([++index===5?'View result':'Next question'],()=>index===5 ? finish(score===5,score+' / 5 correct') : question())
        keys.firstChild.focus({preventScroll:true})
      })
      message.textContent = 'Choose one answer'
    }
    question()
  }
  function racing () {
    scene.innerHTML = '<div class="at-road"><i></i><b></b></div>'
    const [racer,block] = scene.firstChild.children
    let lane=1, barrier=1, startTime=0
    message.textContent = 'Change lanes!'
    controls(['←','→'],i=>{
      lane=Math.max(0,Math.min(2,lane+(i?1:-1)))
      racer.style.transform='translateX('+((lane-1)*100/3)+'%)'
    })
    run(time=>{
      const t = (time-startTime)/(1550-score*55)
      block.style.transform='translateY('+Math.min(1,t)*540+'%)'
      if (t<1) return
      const safe = lane!==barrier
      if (result(safe,12)) return
      message.textContent = safe ? 'Clear!' : 'Hit! Switch lanes'
      startTime = time
      barrier = random(2) ? lane : random(3)
      block.style.left=(barrier+.5)*100/3+'%'
      block.style.transform='translateY(0)'
    })
  }
  function guard () {
    scene.innerHTML = '<strong></strong><div class="at-time"></div>'
    const [cue,bar] = scene.children
    let target = random(4), since=0
    cue.textContent=directions[target]
    message.textContent='Match the arrow'
    function respond (i) {
      if (result(i===target,10)) return
      message.textContent = i===target ? 'Blocked!' : 'Guard broken'
      target = (target+1+random(3))%4
      cue.textContent = directions[target]
      since=elapsed
    }
    controls(directions,respond)
    run(time=>{
      const left=1-(time-since)/(2100-score*100)
      bar.style.transform='scaleX('+Math.max(0,left)+')'
      if (left<=0) respond(-1)
    })
  }
  function power () {
    scene.innerHTML = '<div class="at-gauge"><i></i><b></b></div>'
    const [zone,spark] = scene.firstChild.children
    let target=50, width=28, pos=0
    message.textContent='Aim for gold'
    controls(['Stop spark'],()=>{
      const hit=Math.abs(pos-target)<=width/2
      if (result(hit,5)) return
      message.textContent=hit?'Charged!':'Missed the zone'
      width=28-score*3
      target=target<50 ? 65+random(18) : 18+random(18)
      zone.style.width=width+'%'
      zone.style.left=target+'%'
    })
    run(time=>{
      pos=100-Math.abs(100-time/12%200)
      // A track-wide layer keeps movement independent of layout and device rotation.
      spark.style.transform='translateX('+pos+'%)'
    })
  }
  function grid () {
    const board = Array(9).fill(true)
    const flip = i=>board.forEach((v,j)=>{
      if (Math.abs(i%3-j%3)+Math.abs(Math.floor(i/3)-Math.floor(j/3))<=1) board[j]=!v
    })
    // Scramble by legal moves only, so every board has a solution.
    const order = board.map((_,i)=>i)
    for (let n=0;n<5;n++) flip(order.splice(random(order.length),1)[0])
    let moves=0
    scene.innerHTML='<div class="at-grid"></div>'
    function render () {
      status.textContent='Moves '+moves
      record.textContent='Best '+(best||'—')
      message.textContent=board.filter(Boolean).length+' / 9 online'
      Array.from(scene.firstChild.children).forEach((b,i)=>{
        b.setAttribute('aria-pressed',String(board[i]))
        b.textContent = board[i]?'✦':'·'
      })
    }
    board.forEach((_,i)=>{
      const b = document.createElement('button')
      b.setAttribute('aria-label','Panel '+(i+1))
      b.onclick=()=>{
        flip(i)
        moves++
        render()
        if (board.every(Boolean)) {
          score=moves
          finish(true,moves+' moves')
        }
      }
      scene.firstChild.append(b)
    })
    render()
  }
  function start () {
    stop()
    dialog.classList.add('in-round')
    paused = finished = false
    keys.inert = scene.inert = false
    pause.hidden = retry.hidden = false
    pause.textContent='Pause'
    dialog.classList.remove('is-paused')
    elapsed=lastTime=score=misses=0
    keys.replaceChildren()
    scoreboard()
    const games = {island:fishing,digital:echo,kanto:quiz,circuit:racing,dojo:guard,earth:power,city:grid}
    games[id]()
    const firstControl = scene.querySelector('button') || keys.querySelector('button:enabled') || pause
    firstControl.focus({preventScroll:true})
  }
  dialog.addEventListener('keydown',e=>{
    if (e.key==='Escape' || e.altKey || e.ctrlKey || e.metaKey) return
    if (e.key.toLowerCase()==='p' && !e.repeat) {toggle();return}
    if (paused || finished) return
    const index=arrowKeys.indexOf(e.key)
    if (index!==-1) {
      e.preventDefault()
      if (e.repeat) return
      if (id==='circuit' && (index===0 || index===3)) keys.children[index/3].click()
      if (id==='dojo' || id==='digital') keys.children[index].click()
    }
    if (e.repeat && [' ','Enter'].includes(e.key)) e.preventDefault()
  })
  const close=()=>{ stop(); dialog.close() }
  find('.at-game-head button').onclick=close
  dialog.addEventListener('cancel',stop)
  dialog.addEventListener('close',stop)
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden && dialog.open && !paused && !finished) toggle()
  })
  pause.onclick=toggle
  retry.onclick=start
  return {
    get active () {return dialog.open},
    close,
    open () {
      if (dialog.open) return
      paused=false
      finished=true
      pause.hidden=retry.hidden=true
      dialog.classList.remove('is-paused','in-round')
      keys.inert=scene.inert=false
      scene.innerHTML='<div class="at-score">READY<small>1 PLAYER</small></div>'
      status.textContent='Arcade'
      record.textContent='Best '+(id==='city' ? (best ? best+' moves' : '—') : best)
      message.textContent='Touch or keyboard'
      controls(['Start game'],start)
      dialog.showModal()
      keys.firstChild.focus({preventScroll:true})
    }
  }
}
