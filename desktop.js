// The seaside workspace shares the existing desktop and its reader.
;(() => {
 const player=$('player'),camera=$('digicam'),memo=$('memo')
 const credo=$('credo'),album=$('album')
 const objects=[works,credo,memo,camera,player,album].filter(Boolean)
 const nudge=(node,frames,ms=215)=>{
  if(!reduce.matches)node.animate(frames,{duration:ms,easing:'ease-out'})
 }
 function bringForward(node){
  const sorted=objects.slice().sort((a,b)=>(Number(a.style.zIndex)||2)-(Number(b.style.zIndex)||2))
  sorted.filter(o=>o!==node).forEach((o,i)=>o.style.zIndex=String(i+2))
  node.style.zIndex='6'
 }
 function place(node,left,top){
  const pad=node===memo?Math.round(node.offsetWidth*.065):0
  const limitX=desk.clientWidth-node.offsetWidth-pad,limitY=desk.clientHeight-$('bar').offsetHeight-node.offsetHeight-pad
  node.style.left=Math.max(pad,Math.min(limitX,left))+'px'
  node.style.top=Math.max(pad,Math.min(limitY,top))+'px'
  node.style.bottom=node.style.right='auto'
 }
 function homeObject(node){
  for(const key of ['left','top','right','bottom','zIndex'])node.style[key]=''
 }
 function reset(){
  objects.forEach(homeObject)
  player.classList.remove('big')
  $('sizePlayer').title=$('sizePlayer').ariaLabel='放大随身听'
 }
 function draggable(node,handle){
  node.addEventListener('pointerdown',e=>{
   bringForward(node)
  })
  handle.addEventListener('pointerdown',e=>{
   if(e.button!==0||!e.isPrimary||node.classList.contains('full')||node.classList.contains('folded')||e.target.closest('button,input,label'))return
   const x=e.clientX-node.offsetLeft,y=e.clientY-node.offsetTop
   handle.setPointerCapture(e.pointerId)
   node.classList.add('grabbing')
   handle.onpointermove=event=>{
    if(event.pointerId===e.pointerId)place(node,event.clientX-x,event.clientY-y)
   }
   handle.onlostpointercapture=()=>{node.classList.remove('grabbing');handle.onpointermove=null}
  })
 }
 draggable(works,works.querySelector('.title'))
 draggable(player,player.querySelector('header'))
 const library=album && setupPrinciples(album,{draggable,bringForward,homeObject})
 if(credo){
  draggable(credo,credo.querySelector('.title'))
  const pages=[...$('principles').children]
  let index=0
  function turn(delta){
   index=(index+delta+pages.length)%pages.length
   pages.forEach((page,i)=>page.hidden=i!==index)
   $('principleIndex').textContent='('+(index+1)+'/'+pages.length+')'
   nudge($('principles'),[{opacity:.35},{opacity:1}],150)
  }
  $('nextPrinciple').onclick=()=>turn(1)
  $('confirmPrinciple').onclick=$('dismissPrinciple').onclick=()=>{credo.hidden=true}
  leftRight(credo,turn)
  swipe($('principles'),turn)
  desk.addEventListener('click',e=>{
   if(e.target.closest('[data-action=principle]')){
    works.classList.remove('full')
    library?.shrink()
    homeObject(credo)
    credo.hidden=false
    bringForward(credo)
    $('confirmPrinciple').focus({preventScroll:true})
   }
  })
  setupEvening()
 }
 const arrange=document.createElement('button')
 arrange.textContent='整理桌面'
 arrange.onclick=()=>{
  works.hidden=player.hidden=false
  if(credo)credo.hidden=false
  library?.restore()
  $('restorePlayer').hidden=true
  works.classList.remove('full')
  detail.hidden=true
  reset()
 }
 menu.insertBefore(arrange,menu.lastElementChild)
 const arrangeShortcut=arrange.cloneNode(true)
 arrangeShortcut.onclick=arrange.onclick
 $('desktopMenu').prepend(arrangeShortcut)
 works.querySelector('.title').ondblclick=e=>{if(!e.target.closest('button'))action('max')}
 desk.addEventListener('click',e=>{
  const cmd=e.target.closest('button')?.dataset.action
  if(cmd==='back'){library?.shrink();reset()}
  if(cmd==='album')library?.open()
  if(cmd==='show'){
   homeObject(works)
   bringForward(works)
  }
  if(e.target.closest('#shortcuts')){
   const target={show:works,principle:credo,album}[cmd]
   if(target)nudge(target,[{scale:.97},{scale:1}],160)
  }
  const selected=e.target.closest('.item')
  if(selected)for(const el of $('entries').children)el.classList.toggle('selected',el===selected)
 })
 addEventListener('resize',()=>{if(!document.querySelector('#evening[open],#leavePrompt[open]'))reset()})
 const maximize=works.querySelector('[data-action="max"]')
 new MutationObserver(()=>{
  const full=works.classList.contains('full')
  maximize.setAttribute('aria-label',full?'还原窗口':'最大化')
  maximize.textContent=full?'❐':'□'
 }).observe(works,{attributes:true,attributeFilter:['class']})
 // The earlier compact-layout preview has a separate postcard viewer.
 if(camera && memo){
  draggable(camera,camera)
  draggable(memo,memo)
  const sheets=Array.from($('notePages').children)
  let sheet=0
  function turnNote(delta){
   sheet=(sheet+delta+sheets.length)%sheets.length
   sheets.forEach((page,i)=>page.hidden=i!==sheet)
   $('noteCount').textContent=(sheet+1)+'/'+sheets.length
   nudge($('notePages'),[{translate:delta*5+'% -2%',opacity:.3},{translate:'0 0',opacity:1}])
  }
  $('prevNote').onclick=()=>turnNote(-1)
  $('nextNote').onclick=()=>turnNote(1)
  leftRight(memo,turnNote)
  const checks=Array.from(memo.querySelectorAll('input'))
  const memoKey='jz98.today.1'
  try{
   const saved=JSON.parse(localStorage.getItem(memoKey))
   if(Array.isArray(saved))checks.forEach((el,i)=>{if(typeof saved[i]==='boolean')el.checked=saved[i]})
  }catch{}
  memo.onchange=()=>{
   try{localStorage.setItem(memoKey,JSON.stringify(checks.map(el=>el.checked)))}catch{}
   nudge(memo.querySelector('.checklist svg'),[{rotate:'-12deg'},{rotate:'12deg'},{rotate:'0deg'}],350)
  }
 }
 // Touch navigation deliberately leaves vertical motion for the desktop zoom.
 function swipe(el,next){
  let touch,ignoreClickUntil=0
  el.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true})
  el.addEventListener('touchend',e=>{
   if(!touch)return
   const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
   if(Math.abs(dx)>28&&Math.abs(dx)>Math.abs(dy)*1.6){
    ignoreClickUntil=performance.now()+350
    next(dx>0?-1:1)
   }
   touch=null
  },{passive:true})
  el.addEventListener('click',e=>{
   if(performance.now()<ignoreClickUntil){e.preventDefault();e.stopPropagation()}
  },true)
 }
 function leftRight(el,next){
  el.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault()
   next(e.key==='ArrowRight'?1:-1)
  })
 }

 // Audio is started exclusively by a visitor. When the deck is minimized
 // the music keeps playing and the taskbar speaker still restores it.
 const sound=$('songs'),playButton=$('playTune'),slider=$('seekTune'),vol=$('volume')
 const tracks=[
  ['01. SEA BREEZE','sea-breeze.wav'],
  ['02. AMBER TIDE','amber-tide.wav']
 ]
 const meter=$('levels'),meterInk=meter.getContext('2d')
 let tuneIndex=0,audioCtx,analyzer,bins,channel
 const demoBars=[1,2,2,4,3,2,1,2,2,4,6,5,3,2,1,4,3,2,1,1,0,1,0,0]
 function spectrum(){
  meterInk.clearRect(0,0,meter.width,meter.height)
  if(!sound.paused&&analyzer)analyzer.getByteFrequencyData(bins)
  demoBars.forEach((value,i)=>{
   let level=value
   if(!sound.paused&&analyzer){
    // Logarithmic spacing gives quiet piano notes more room in the LCD.
    const lo=Math.floor(Math.pow(1.25,i)),hi=Math.ceil(Math.pow(1.25,i+1))
    const amp=Math.max(...bins.subarray(lo,hi))
    level=Math.max(0,Math.min(6,Math.round((amp-40)/29)))
   }
   for(let bar=0;bar<level;bar++){
    meterInk.fillStyle=bar>3?'#faed23':'#a7ec18'
    meterInk.fillRect(2+i*12,22-bar*4,8,3)
   }
  })
 }
 function refreshDeck(){
  player.classList.toggle('playing',!sound.paused)
  playButton.setAttribute('aria-label',sound.paused?'播放':'暂停')
  playButton.title=playButton.ariaLabel
  spectrum()
 }
 function showTimecode(){
  const t=Math.floor(sound.currentTime||0)
  const stamp=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')
  $('elapsed').textContent=stamp
  const fraction=sound.duration?sound.currentTime/sound.duration:0
  slider.value=Math.round(1000*fraction)
  slider.setAttribute('aria-valuetext',stamp)
  slider.parentElement.style.setProperty('--progress',fraction*100+'%')
 }
 function pickSong(i){
  tuneIndex=(i+tracks.length)%tracks.length
  $('tune').textContent=tracks[tuneIndex][0]
  sound.onloadedmetadata=null
  sound.src=tracks[tuneIndex][1]
  showTimecode()
 }
 function enableSpectrum(){
  if(!window.AudioContext)return
  try{
   if(!audioCtx){
    audioCtx=new AudioContext()
    analyzer=audioCtx.createAnalyser()
    analyzer.fftSize=1024
    analyzer.smoothingTimeConstant=.74
    bins=new Uint8Array(analyzer.frequencyBinCount)
    channel=audioCtx.createMediaElementSource(sound)
    channel.connect(analyzer)
    analyzer.connect(audioCtx.destination)
   }
   if(audioCtx.state==='suspended')audioCtx.resume()
  }catch{analyzer=null}
 }
 async function start(){
  enableSpectrum()
  setLevel()
  $('tune').textContent=tracks[tuneIndex][0]
  try{await sound.play()}
  catch(error){
   if(error.name!=='AbortError')$('tune').textContent='音轨未载入 · 点击重试'
   refreshDeck()
  }
 }
 function toggleMusic(){
  if(!sound.paused){sound.pause();return}
  if(sound.error)sound.load()
  start()
 }
 function stop(){sound.pause();sound.currentTime=0;showTimecode()}
 function skipSong(step){
  const running=!sound.paused||sound.ended
  pickSong(tuneIndex+step)
  if(running)start()
  else refreshDeck()
 }
 let prevVolume=vol.value
 function setLevel(){
  sound.volume=vol.valueAsNumber/100
  sound.muted=vol.valueAsNumber===0
  $('quiet').classList.toggle('muted',sound.muted)
  $('quiet').setAttribute('aria-label',sound.muted?'恢复声音':'静音')
 }
 $('quiet').onclick=()=>{
  if(vol.valueAsNumber){prevVolume=vol.value;vol.value='0'}
  else vol.value=prevVolume
  setLevel()
 }
 vol.oninput=setLevel
 slider.oninput=()=>{
  const fraction=slider.valueAsNumber/1000
  const seek=()=>{sound.currentTime=fraction*sound.duration;showTimecode()}
  if(sound.duration)seek()
  else {sound.onloadedmetadata=()=>{sound.onloadedmetadata=null;seek()};sound.preload='metadata'}
 }
 playButton.onclick=$('disc').onclick=toggleMusic
 $('stopTune').onclick=stop
 $('nextTune').onclick=()=>skipSong(1)
 $('prevTune').onclick=()=>skipSong(-1)
 sound.onended=()=>skipSong(1)
 sound.onpause=sound.onplay=refreshDeck
 sound.ontimeupdate=showTimecode
 sound.preload='none'
 pickSong(0)
 setLevel()
 if(camera)setupSeaside({camera,sound,bringForward,nudge,leftRight,swipe})
 refreshDeck()
 $('minPlayer').onclick=()=>{player.hidden=true;$('restorePlayer').hidden=false}
 $('closePlayer').onclick=()=>{stop();$('minPlayer').onclick()}
 function openPlayer(){
  works.classList.remove('full')
  library?.shrink()
  player.hidden=false
  $('restorePlayer').hidden=true
  homeObject(player)
  bringForward(player)
  nudge(player,[{scale:.93},{scale:1}])
  playButton.focus({preventScroll:true})
 }
 $('restorePlayer').onclick=$('speaker').onclick=openPlayer
 if($('openMusic'))$('openMusic').onclick=openPlayer
 $('sizePlayer').onclick=()=>{
  const big=player.classList.toggle('big')
  $('sizePlayer').title=$('sizePlayer').ariaLabel=big?'还原随身听':'放大随身听'
  homeObject(player)
  bringForward(player)
 }
 for(const b of player.querySelectorAll('button[aria-label]'))b.title=b.ariaLabel

 // Low-res ocean strip. Drift with a tiny vertical bob and sparse sparkles.
 const water=$('tide'),pen=water.getContext('2d')
 let seed=5198
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const foam=Array.from({length:310},()=>[random(),random(),random(),random()])
 const white='#fffee4'
 function paintWater(t){
  const w=water.width,h=water.height
  const rect=(x,y,a,b,color)=>{
   pen.fillStyle=color
   pen.fillRect(Math.round(x),Math.round(y),a,b)
  }
  pen.clearRect(0,0,w,h)
  const lineY=Math.floor(h*.72)
  for(const [x,y,phase,length] of foam){
   const shimmer=Math.sin(phase*120+t*(1.4+phase))
   const sy=lineY+Math.floor(y*(h-lineY))
   const sx=x*w+Math.sin(t*.76+y*36)*4
   if(credo&&w>water.height*6&&sx<w*.375)continue
   rect(sx,sy,1+Math.round(length*6),1,shimmer>.95?'#efffff':shimmer>.45?'#a6e5d9aa':shimmer>0?'#64d0be77':'#00303835')
   if(shimmer>.99&&length>.5)rect(sx+2,sy-1,1,3,white)
  }
  const portrait=innerWidth<=innerHeight&&!desk.classList.contains('unfolding')
  // Keep the drifting mast and birds in the open water between the player and gallery.
  const drift=album?.hidden===false ? .548+.058*Math.sin(t*.095) : .67+.105*Math.sin(t*.095)
  const x=Math.round(w*(portrait ? .912+.032*Math.sin(t*.17) : drift))
  const y=lineY+Math.round(Math.sin(t*1.8))
  rect(x,y-21,1,22,white)
  for(let i=0;i<17;i++){
   const w1=Math.max(1,Math.floor((i+1)*.49))
   rect(x-1-w1,y-19+i,w1,1,white)
   if(i>=4)rect(x+2,y-19+i,w1-1,1,i%3?'#e7f7ed':'#afd8cf')
  }
  ;[18,15,12].forEach((width,i)=>rect(x-9+2*i,y+i,width,1,white))
  rect(x-6,y+4,13,1,'#9ee6d0')
  for(let i=0;i<3;i++){
   const bx=x+(portrait?-1:1)*(22+i*12)+Math.sin(t*.24+i)*4
   const by=y+(portrait?5:-13)-i*4+Math.cos(t*.77+i)*2
   const wing=.65+.65*Math.cos(t*2.4+i)
   for(let k=0;k<4;k++){
    rect(bx-k-1,by-1-k*wing*.56,2,1,white)
    rect(bx+k,by-1-k*wing*.56,2,1,white)
   }
   rect(bx,by,2,1,white)
  }
 }
 function resizeWater(){
  const scale=Math.max(1.35,Math.min(innerWidth/532,innerHeight/348))
  water.width=Math.round(innerWidth/scale)
  water.height=Math.max(36,Math.round(innerHeight*.14/scale))
  paintWater(0)
 }
 resizeWater()
 addEventListener('resize',resizeWater)
 let lastWater=0,lastSound=0,entered=false
 function update(now){
  if(P>.995)entered=true
  if(entered&&P<.75){
   entered=false
   sound.pause()
   reset()
   if(location.hash==='#desktop'&&/^https?:$/.test(location.protocol)){
    history.replaceState(history.state,'',location.pathname+location.search)
    history.scrollRestoration='auto'
   }
  }
  if(!reduce.matches&&!document.hidden){
   if(now-lastWater>95&&!desk.classList.contains("atSea")&&$('wallpaper').hidden&&powered&&startup.hidden){
    paintWater(now*.001)
    lastWater=now
   }
   if(now-lastSound>58&&!player.hidden&&!sound.paused){spectrum();lastSound=now}
  }
  requestAnimationFrame(update)
 }
 requestAnimationFrame(update)
 // The normal URL retains the boot and zoom. A shared desktop preview
 // should land at the same final scroll position without another boot.
 function directPreview(){
  if(!['#desktop','#delight','#lab','#museum',...profileHashes].includes(location.hash))return
  history.scrollRestoration='manual'
  skipStartup()
  scrollTo(0,document.documentElement.scrollHeight)
  read()
  P=aim
  render()
  if(location.hash==='#delight'&&!reader.open)openReader(null,chatPage)
  if(location.hash==='#lab'&&!reader.open){
   openReader(null,chatPage)
   chatStudy.show('lab')
  }
  if(location.hash==='#museum'&&!reader.open)openReader(null,museumPage)
  if(profileHashes.includes(location.hash)&&!reader.open)openReader(profileHashes.indexOf(location.hash)+1)
 }
 addEventListener('hashchange',directPreview)
 addEventListener('pageshow',directPreview)
 directPreview()
})()

