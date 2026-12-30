// Keep the actual windows in place so dismissing the sunset restores every
// selection and minimized window without replaying startup.
function setupEvening(){
 const trigger=$('offWork'),question=$('leavePrompt'),scene=$('evening')
 const waves=$('waves'),music=$('songs'),toggle=$('wavesToggle'),back=$('leaveReturn')
 $('sunIcon').append(trigger.querySelector('svg').cloneNode(true))
 let playing=false,restoreFocus,sea,quiet=false,wavesMuted=false,closing=false,fadeTimer
 function ask(){
  if(question.open||scene.open)return
  restoreFocus=works.classList.contains('full')?$('bar').querySelector('[data-action=menu]'):trigger
  menu.hidden=true
  question.showModal()
 }
 trigger.onclick=ask
 document.querySelector('#menu [data-action=sunset]').onclick=ask
 $('leaveNo').onclick=$('leaveClose').onclick=()=>question.close()
 question.addEventListener('close',()=>{if(!scene.open)restoreFocus?.focus({preventScroll:true})})
 function markSound(on){
  toggle.setAttribute('aria-pressed',String(on))
  toggle.title=on?'关闭海浪声':'开启海浪声'
 }
 function listen(){
  const on=!quiet && scene.open && !closing && !document.hidden
  if(!on){waves.pause();markSound(false);return}
  waves.volume=Math.min(.8,music.volume || .28)
  markSound(true)
  waves.play().catch(err=>{
   if(err.name!=='AbortError'&&scene.open){
    markSound(false)
    toggle.title='海浪声未能播放，点击重试'
   }
  })
 }
 toggle.onclick=()=>{
  wavesMuted=!waves.paused
  quiet=wavesMuted
  listen()
 }
 $('leaveYes').onclick=()=>{
  question.close()
  playing=!music.paused&&!music.ended
  if(playing)music.pause()
  quiet=music.muted||!music.volume||wavesMuted
  scene.showModal()
  if(!reduce.matches){
   const shelf=$('bar').offsetTop
   for(const win of desk.querySelectorAll('.desktopObject:not([hidden]),#detail:not([hidden])')){
    win.style.setProperty('--toShelf',Math.max(0,shelf-win.offsetTop-win.offsetHeight)+'px')
   }
  }
  desk.classList.add('atSea')
  listen()
  sea=createDusk($('dusk'))
 }
 function finish(){
  clearTimeout(fadeTimer)
  scene.classList.remove('returning')
  scene.close()
  closing=false
  restoreFocus?.focus({preventScroll:true})
 }
 function leave(){
  if(!scene.open||closing)return
  closing=true
  waves.pause()
  sea?.stop()
  sea=null
  desk.classList.remove('atSea')
  scene.classList.add('returning')
  if(playing)music.play().catch(()=>{})
  if(reduce.matches)finish()
  else fadeTimer=setTimeout(finish,490)
 }
 back.onclick=leave
 scene.addEventListener('cancel',e=>{e.preventDefault();leave()})
 document.addEventListener('visibilitychange',()=>{
  if(!scene.open||closing)return
  listen()
  sea?.refresh()
 })
}

// One low-resolution canvas with square pixels. Paint the sky, distant headlands,
// and foreground cliffs once per size. Only moving objects need a new frame.
function createDusk(canvas){
 const ctx=canvas.getContext('2d',{alpha:false})
 const {sin,cos,round,PI}=Math
 const layers=['sky','cliffs'].map(()=>document.createElement('canvas'))
 let W,H,unit,waterline,cx,sunRadius,portrait,random,pen,foam,lights,stars,birds
 const ink='#302250',rock='#4e3369',lit='#ffdea0'
 function box(x,y,w,h,color){
  pen.fillStyle=color
  pen.fillRect(round(x),round(y),round(w),round(h))
 }
 function disc(x,y,r,color){
  for(let j=-r;j<=r;j++){
   const n=round(Math.sqrt(r*r-j*j))
   box(x-n,y+j,2*n+1,1,color)
  }
 }
 function gradient(y,b,colors){
  const g=pen.createLinearGradient(0,y,0,b)
  colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c))
  box(0,y,W,b-y,g)
 }
 function glow(x,y,r,inner){
  const g=pen.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,inner)
  g.addColorStop(1,'#ffb66700')
  box(x-r,y-r,2*r,2*r,g)
 }
 function star(x,y,c){
  box(x-1,y,3,1,c);box(x,y-2,1,5,c)
 }
 // Layer the scalloped silhouettes of clouds, with sunlight on their lower lips.
 function cloud(x,y,size,flip,colors){
  const puffs=[[0,.7],[.78,1.12],[1.6,.84],[2.12,.49],[2.52,.6],[3.08,.32],[3.44,.18]]
  const count=round(3.72*size)
  for(let i=0;i<count;i++){
   const u=i/size,xp=x+flip*i
   let rise=0
   for(const [pos,r] of puffs)rise=Math.max(rise,Math.sqrt(Math.max(0,r*r-(u-pos)**2)))
   const edge=round(size*rise+sin(i*.44)*1.1+random()*1.2)
   const base=round(y+size*.1*sin(u*5)+random()*.75)
   const top=Math.min(round(y-.94*edge),base)
   box(xp,top,1,base-top+1,colors[0])
   const rim=round((base-top)*(.11+.08*cos(u*8))+random()*1.5)
   box(xp,base-rim,1,rim+1,colors[1])
   if(edge>5)box(xp,top+1,1,round((base-top)*.4),colors[2])
   if(random()<.23)box(xp,base+2+random()*size*.14,flip*(1+random()*size*.45),1,colors[1])
  }
  for(let i=0;i<25;i++){
   const a=random()*3.85
   box(x+flip*a*size,y-(random()-.5)*size*.28,flip*(random()*.66*size),1,colors[i%3])
  }
 }
 function sky(){
  pen=layers[0].getContext('2d')
  gradient(0,waterline,['#3b3c89','#7056ac','#b36ab0','#ec809f','#ff9b78','#ffce83'])
  const sunY=waterline-round(sunRadius*.64)
  glow(cx,sunY,sunRadius*4.6,'#ffb760ce')
  for(let i=0;i<36;i++){
   const y=waterline*(.62+random()*.36)
   box(random()*W,y,random()*W*.14,1,i%2?'#ffb78072':'#fff0ba61')
  }
  const top=['#b86ea6','#f897aa','#8f64a8']
  const middle=['#f78d93','#ffca8e','#dc789a']
  const low=['#ffac7b','#ffdc98','#f88c86']
  cloud(-unit*.11,unit*.32,unit*.094,1,top)
  cloud(W+unit*.096,unit*.26,unit*.108,-1,top)
  cloud(0,waterline-unit*.145,unit*.073,1,middle)
  cloud(W,waterline-unit*.202,unit*.093,-1,middle)
  cloud(unit*.13,waterline-unit*.076,unit*.062,1,low)
  cloud(W-unit*.13,waterline-unit*.11,unit*.077,-1,low)
  disc(cx,sunY,sunRadius,'#fffbc1')
  for(let j=0;j<7;j++){
   const y=waterline-sunRadius*(1.1-j*.155)
   const x=cx+sunRadius*(j%2===0?-1.64:.22)
   box(x,y,sunRadius*(.91+random()*.6),j>4?2:1,'#ffba79')
  }
  // Hazy islands on both sides of the sun.
  for(let i=0;i<2;i++)for(let x=0;x<W;x++){
   const side=Math.max(0,Math.abs(x-cx)/W-(.17+i*.056))
   const y=round(side*unit*(.22+.07*sin(x*.065)+.03*sin(x*.17)+random()*.02)*(i?.6:1))
   box(x,waterline-y,1,y,i?'#a15c85':'#d87787')
  }
  gradient(waterline,H,['#ad6399','#e98498','#9b69a5','#524b8c','#242651'])
  glow(cx,waterline,sunRadius*2,'#ffaf6266')
 }
 function lighthouse(){
  pen=layers[1].getContext('2d')
  const base=waterline+round(unit*.045)
  const tower=round(W-(portrait?.12:.19)*unit)
  // Breakwater and shoreline. Leave the horizon open in the middle.
  for(let i=0;i<unit*.46;i++){
   const x=W-1-i,k=1-i/(unit*.46)
   const h=round((k*k*.11+k*.085)*unit+sin(i*.28)*1.4+random()*2)
   box(x,base-h,1,h,ink)
   box(x,base-h,1,h*(.3+.15*cos(i*.3)),rock)
   if(i%3===0)box(x,base+random()*4,3+random()*8,1,rock)
   if(random()>.65)box(x,base-h,1,2,'#ab5475')
  }
  const ground=base-round(unit*(portrait?.124:.087))
  const s=Math.max(1,round(unit/260))
  const r=(x,y,w,h,c)=>box(tower+x*s,ground+y*s,w*s,h*s,c)
  for(let j=0;j<36;j++){
   const w=4+Math.floor(j/11)
   r(-w,-34+j,w*2+1,1,ink)
   r(1-w,-34+j,w*2-1,1,Math.floor(j/9)%2?'#ce505f':'#ffd1a1')
   r(0,-34+j,w,1,'#4825517a')
   r(1-w,-34+j,1,1,Math.floor(j/9)%2?'#ff8963':'#fff6bc')
  }
  r(-8,-36,17,3,ink);r(-8,-39,1,4,ink);r(8,-39,1,4,ink);r(-8,-39,17,1,ink)
  r(-5,-45,11,10,ink);r(-4,-44,9,7,'#ffa761');r(-3,-44,4,7,'#fff9c1')
  for(let i=0;i<6;i++)r(-7+i,-45-i,15-i*2,1,ink)
  r(0,-54,1,5,ink);r(-1,-54,3,1,ink)
  r(-2,-5,4,7,ink);r(-1,-25,2,3,ink);r(-1,-13,2,3,ink)
  r(-16,0,33,5,rock);r(-12,-1,24,2,ink)
  if(!portrait){
   r(9,-10,20,10,'#d28777')
   for(let i=0;i<7;i++)r(7+i,-10-i,24-i*2,1,'#742e51')
   r(21,-17,3,6,ink);r(12,-8,4,4,lit);r(19,-8,4,8,ink)
  }
  glow(tower,ground-41*s,13*s,'#ffdb83c7')
  // Rocks, grass blades and a few bright edges frame the lower left.
  for(let x=0;x<unit*.67;x++){
   const k=1-x/(unit*.67)
   const h=k*unit*(.12+.027*cos(x*.123)+.012*sin(x*.28)+.1*k)+random()*3
   box(x,H-h,1,h+1,'#262041')
   box(x,H-h,1,h*.18,'#41305b')
   if(random()<.37&&k>.32){
    const length=round((1+random()**3*unit*.135)*k)
    const d=(random()-.32)*.65
    for(let j=0;j<length;j++)box(x+d*j*j/length,H-h+3-j,2,1,'#262041')
    if(length>unit*.065)box(x+d*length,H-h-length,2,5,'#7a4263')
   }
  }
 }
 function resize(){
  const size=Math.max(1.4,innerHeight/320,innerWidth/600)
  W=canvas.width=round(innerWidth/size);H=canvas.height=round(innerHeight/size)
  for(const layer of layers){layer.width=W;layer.height=H}
  unit=Math.min(W,H)
  portrait=W<=H;cx=round(W*.5);waterline=round(H*.585);sunRadius=round(unit*(portrait?.14:.114))
  random=seaRandom(8091)
  sky()
  lighthouse()
  const points=(n,f)=>Array.from({length:n},f)
  stars=points(34,()=>[random()*W,random()*H*.22,random()*20])
  foam=points(round(W*3.6),()=>[random()*W,random(),random(),random()*18])
  lights=points(round(unit*1.18),()=>[(random()+random()-1),random(),random(),random()*13])
  birds=[[0,0,1],[16,-7,.79],[28,-4,.6],[45,-12,.72],[60,-7,.55]]
 }
 function sea(t){
  const depth=H-waterline
  for(const [x,d,len,p] of foam){
   const y=waterline+depth*d*d
   const a=sin(y*.16+t+p)
   const color=a>.85?'#ffcdc281':a>0?'#f7a3af61':a<-.7?'#563a7977':'#55386c45'
   box(x+sin(p+t*(.6+d*.4))*3,y+sin(1.3*t+p)*d,1+len*(3+13*d),d>.79?2:1,color)
  }
  for(const [off,d,len,p] of lights){
   const x=cx+off*sunRadius*(1.08+d*1.09)+sin(t+p)*(1+d*4)
   const y=waterline+depth*d*d*.88
   const shimmer=cos(t*(1.4+len)+p)
   if(shimmer<d*1.3-.93)continue
   const w=1+round((len+.3)*(3+d*13)*(shimmer*.26+.86))
   box(x-w/2,y+d*sin(p+t),w,1,shimmer>.68?'#fffac2':d>.63?'#ff968d':'#ffcc83')
   if(shimmer>.98&&len>.75&&d>.25)star(x,y,'#fff9c6')
  }
  // Foreground swells travel in perspective. Each crest catches a broken line of light.
  for(let n=0;n<6;n++){
   const d=((n+t*.18)%6)/6
   const y=waterline+depth*(.31+.69*d*d)
   for(let x=0;x<W;x+=3){
    const f=sin(x*.039+t+n*6)+cos(x*.082-.65*t+n*7)
    if(f<-.67)continue
    const top=y+sin(x*.04+t+n)*2+sin(x*.08-t*.8+n)
    box(x,top,3,d>.5?2:1,f>1.1?'#efa6b5aa':'#67458388')
   }
  }
 }
 function sail(t){
  const s=Math.max(.7,unit/320)
  const x=round(W*(.24+.115*sin(t*.056-.35))),y=round(waterline+H*.097+sin(t*1.48)*1.1)
  const r=(a,b,w,h,c)=>box(x+a*s,y+b*s,Math.max(1,w*s),Math.max(1,h*s),c)
  for(let j=0;j<8;j++)r(-9+sin(t+j*.55)*4,4+j*2,17-j*1.55,1,j%2?'#ffb7a3aa':'#713e7680')
  r(0,-35,1,35,ink)
  for(let j=0;j<28;j++){
   const w=round(j*.53)
   r(-w-1,-31+j,w,1,'#ffeed0')
   if(j>6)r(-w-1,-31+j,round(w*.25),1,'#f49a7a')
   if(j>5)r(2,-31+j,round((j-5)*.49),1,j>23?'#d4445f':'#fff1ac')
  }
  r(-6,-35,6,2,'#ff5855');r(-4,-33,4,1,'#ce3e54')
  r(-18,-2,33,1,lit)
  for(let j=0;j<5;j++)r(-18+j*2,-1+j,34-4*j,1,ink)
  r(-25,3,17,1,lit);r(-32,5,11,1,'#ffc0aa')
 }
 function gulls(t){
  const x0=(t*4.3+W*.67)%(W+100)-75
  for(const [u,v,k] of birds){
   const x=x0+u,y=H*.427+v+sin(.68*t+u)*2
   const beat=sin(t*2.86+v)*1.3
   const span=round(k*unit*.022)
   for(let i=0;i<=span;i++){
    const z=i/span
    const lift=round(sin(z*PI*.76)*span*.52+beat*z)
    box(x-i,y-lift,1,1,ink);box(x+i,y-lift,1,1,ink)
   }
   box(x-1,y,3,1,ink)
  }
 }
 function draw(time){
  const t=reduce.matches?0:time*.001
  pen=ctx
  ctx.drawImage(layers[0],0,0)
  for(const [x,y,p] of stars){
   if(sin(t+p)>.94)star(x,y,lit)
   else box(x,y,1,1,'#ffdbb99c')
  }
  sea(t);sail(t);gulls(t)
  ctx.drawImage(layers[1],0,0)
 }
 let frame,last=-100
 const start=performance.now()
 function tick(now){
  if(now-last>=50){draw(now-start);last=now}
  frame=requestAnimationFrame(tick)
 }
 function refresh(){
  cancelAnimationFrame(frame)
  if(document.hidden)return
  resize()
  draw(performance.now()-start)
  if(!reduce.matches)frame=requestAnimationFrame(tick)
 }
 addEventListener('resize',refresh)
 reduce.addEventListener('change',refresh)
 refresh()
 return {refresh,stop(){
  cancelAnimationFrame(frame)
  removeEventListener('resize',refresh)
  reduce.removeEventListener('change',refresh)
 }}
}
