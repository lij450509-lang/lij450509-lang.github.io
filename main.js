const $=id=>document.getElementById(id),sky=$('sky'),headline=$('headline'),pc=$('pc'),desk=$('desk'),works=$('works'),detail=$('detail'),menu=$('menu'),intro=$('intro')
// Six-bit pixel alphabet shared by the masthead, boot sequence and postcard.
const letters={
 J:[15,6,6,6,6,54,28],Z:[63,3,6,12,24,48,63],U:[51,51,51,51,51,51,30],
 X:[51,51,30,12,30,51,51],D:[62,51,51,51,51,51,62],E:[63,48,48,62,48,48,63],
 S:[31,48,48,30,3,3,62],I:[63,12,12,12,12,12,63],G:[31,48,48,55,51,51,31],
 N:[51,59,59,63,55,55,51],R:[62,51,51,62,60,54,51],P:[62,51,51,62,48,48,48],
 T:[63,12,12,12,12,12,12],0:[30,51,55,63,59,51,30],1:[12,28,12,12,12,12,63],
 2:[30,51,3,6,12,24,63],9:[30,51,51,31,3,6,28],'·':[0,0,12,30,12,0,0],
 '—':[0,0,0,63,0,0,0],' ':[]
}
function drawBitmap(c,rows,bits,left,top){
 rows.forEach((row,y)=>{
  for(let x=0;x<bits;x++)if(row & (1<<(bits-1-x)))c.fillRect(left+x,top+y,1,1)
 })
}
function drawBrand(){
 const canvas=$('brand').querySelector('canvas'),text=canvas.textContent
 canvas.width=(text.length*7-1)*4
 canvas.height=7*4
 const c=canvas.getContext('2d')
 c.scale(4,4)
 c.fillStyle='#fff'
 ;[...text].forEach((ch,i)=>drawBitmap(c,letters[ch],6,i*7,0))
}
drawBrand()
// Reuse the original concept art as a sprite atlas, in its 1672 x 941 coordinate system.
const g=sky.getContext('2d',{alpha:false}),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let W,H,base,ratio,X,Y,P=0,aim=0,prev=-1,elapsed=0
let texture
const sprites=new Map()
// Screen-space transparency for the sky behind moving sprites. Cache once per region.
function sprite(x,y,w,h){
 const key=x+":"+y
 if(sprites.has(key))return sprites.get(key)
 const tile=document.createElement('canvas');tile.width=w;tile.height=h
 const c=tile.getContext('2d')
 c.drawImage(pc,x,y,w,h,0,0,w,h)
 try{
 const frame=c.getImageData(0,0,w,h),rgba=frame.data
 for(let i=0;i<rgba.length;i+=4){
  const row=Math.floor(i/4/w),col=i/4%w
  const mask=Math.min(1,Math.max(0,(rgba[i]-36)/54))
  rgba[i+3]=255*mask*(rgba[i+1]>120&&rgba[i+2]>165?1:0)
  if(y===726&&row<29&&col>220)rgba[i+3]=0
  if(y===104&&row<10&&col>128)rgba[i+3]=0
 }
 c.putImageData(frame,0,0)
 }catch{ /* Local file restrictions: use the artwork's original blue backing. */ }
 sprites.set(key,tile)
 return tile
}
function drawSky(t){
 if(!pc.complete||!pc.naturalWidth)return
 const w=sky.width,h=sky.height
 if(!texture){
   const tile=document.createElement('canvas');tile.width=312;tile.height=96
   tile.getContext('2d').drawImage(pc,208,109,312,96,0,0,312,96)
   texture=g.createPattern(tile,'repeat')
 }
 g.fillStyle=texture;g.fillRect(0,0,w,h)
 const unit=Math.min(w/1250,h/810,1.2*Math.max(1,w/2100))
 // Pixel steps are snapped to the display, not a low-resolution buffer.
 function drift(sx,sy,sw,sh,start,top,factor,speed){
   const width=Math.round(sw*factor*unit),height=Math.round(sh*factor*unit)
   const x=Math.round((start*w+width+t*speed*unit)%(w+width)-width)
   g.drawImage(sprite(sx,sy,sw,sh),x,Math.round(top*h),width,height)
 }
 // Leave the command readable even when the phone and tablet layouts stack.
 if(W<=H){
   const space=clamp((.68-W/H)*4)
   drift(5,123,187,68,.005,.073+.05*space,.34+.76*space,11)
   drift(568,104,183,75,.44,.07+.03*space,.34+.63*space,8)
 }else{
   drift(5,123,187,68,.005,.132,.92,11)
   drift(5,123,187,68,.23,.143,.53,13)
   drift(568,104,183,75,.34,.11,.88,8)
   g.save()
   g.beginPath()
   g.rect(.5*w,0,w/2,h)
   g.clip()
   drift(5,123,187,68,.92,.025,.82,10)
   g.restore()
 }
 
 drift(568,104,183,75,.27,.66,1.42,16)
 drift(5,123,187,68,.925,.68,1.04,19)
 // The bank fills the lower edge; mirror alternate repeats at their common seam.
 function bank(y,scale,rate,offset){
   const span=Math.ceil(590*scale),top=Math.floor(y),height=Math.ceil(121*scale)
   const phase=Math.floor((offset+t*rate*unit)%(span*2))
   for(let i=-2;i*span+phase<w;i++){
     g.save()
     g.translate(i*span+phase+(i%2?span:0),top)
     if(i%2)g.scale(-1,1)
     g.drawImage(sprite(0,726,590,121),0,0,span+1,height)
     if(top+height<h){
       // Continue the shaded base with clean blue shadow texture from under the caption.
       for(let j=0;j<3;j++){
         const strip=Math.ceil(span/3)
         g.drawImage(pc,146,882,206,10,strip*j,height-1,strip+1,Math.ceil(height*.20))
         g.drawImage(pc,160,893,230,46,strip*j,height+Math.floor(height*.19)-1,strip+1,height)
       }
     }
     g.restore()
   }
 }
 const scale=Math.min(w/1100,h/941)
 bank(h-211*scale,scale,10,0)
 bank(h-110*scale,scale*1.06,21,335*scale)
}
pc.addEventListener('load',()=>drawSky(elapsed))
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
const screenPts=[[812,141],[1414,69],[1406,533],[797,534]]
let restBounds
function resize(){
 // A taller viewport increases the scroll range. Keep an open desktop at its end.
 const keepDesktop=P>.998&&aim===1&&!auto&&H!==innerHeight
 W=innerWidth;H=innerHeight
 const mobile=W<=H
 // Keep the keyboard on the bottom edge and the CRT crown just below the sky.
 // On narrower windows crop the rear vents first, keeping the glass and type clear.
 if(mobile){
   ratio=Math.min(W/965,H*.56/997)
   X=(W-965*ratio)/2-712*ratio
 }else{
   ratio=Math.min(H*.98/953,W*.00069)
   X=Math.max(W*.44-718*ratio,W-1672*ratio)
 }
 const vertical=mobile?ratio:Math.min(H*.98/953,ratio*1.115)
 // The case scales with the scene. Keep its switch legible on small screens.
 power.style.setProperty('--tipScale',Math.max(.9,.78/ratio))
 power.classList.toggle('tipBelow',ratio<.66)
 Y=H-941*vertical
 base=screenPts.map(([a,b])=>[X+a*ratio,Y+b*vertical])
 // Use the stationary screen bounds so the moving case cannot retrigger parallax.
 const xs=base.map(p=>p[0]),ys=base.map(p=>p[1])
 restBounds={left:Math.min(...xs),right:Math.max(...xs),top:Math.min(...ys),bottom:Math.max(...ys)}
 const resolution=Math.min(devicePixelRatio,2,2200/W);sky.width=Math.round(W*resolution);sky.height=Math.round(H*resolution);g.imageSmoothingEnabled=true
 if(keepDesktop)window.scrollTo(0,document.documentElement.scrollHeight)
 prev=-1;drawSky(elapsed);read()
}
// Solve a four-point planar mapping in CSS coordinates.
function transform(src,dst){
 const m=[]
 src.forEach(([x,y],i)=>{const [u,v]=dst[i]
 m.push([x,y,1,0,0,0,-x*u,-y*u,u],[0,0,0,x,y,1,-x*v,-y*v,v])})
 for(let i=0;i<8;i++){
 let k=i;for(let j=i+1;j<8;j++)if(Math.abs(m[j][i])>Math.abs(m[k][i]))k=j
 ;[m[i],m[k]]=[m[k],m[i]];let d=m[i][i]
 for(let j=i;j<9;j++)m[i][j]/=d
 for(let j=0;j<8;j++)if(j!==i){let f=m[j][i];for(let l=i;l<9;l++)m[j][l]-=f*m[i][l]}}
 let [a,b,c,d,e,f,h,i]=m.map(row=>row[8])
 return 'matrix3d('+[a,d,0,h,b,e,0,i,0,0,1,0,c,f,0,1].join(',')+')'
}
function render(){
 const t=.32*P+.68*smooth(P),end=[[0,0],[W,0],[W,H],[0,H]]
 const dest=base.map(([x,y],i)=>{
   const side=i===0||i===3?-1:1,top=i<2?-1:1
   const depth=1+side*px*.065+top*py*.038
   const u=x+ratio*(px*18-py*top*5+side*300*(depth-1))
   const v=y+ratio*(py*14+side*px*5+top*205*(depth-1)+Math.max(0,-py)*15)
   return [u*(1-t)+end[i][0]*t,v*(1-t)+end[i][1]*t]
 })
 // Keep the top of the case attached to the pedestal. Extend the foreground
 // towards the bottom edge when the far side of the monitor tilts upward.
 const shell=transform(screenPts,dest)
 const mat=new DOMMatrix(shell),inv=mat.inverse()
 let extend=0
 for(const x of [395,1672]){
   const q=mat.transformPoint(new DOMPoint(x-px*19,941-py*4))
   if(q.y/q.w>=H+2)continue
   const hit=inv.transformPoint(new DOMPoint(q.x/q.w,H+2))
   extend=Math.max(extend,hit.y/hit.w-941+py*4)
 }
 pc.style.transformOrigin='0 744px'
 pc.style.transform='translate('+(-px*19)+'px,'+(-py*4)+'px) scaleY('+(1+extend/197)+')'
 headline.style.transform='scale('+(1-.067*Math.max(0,-px)-.015*Math.abs(py))+')' 
 power.style.pointerEvents=P<.1?'auto':'none'
 power.tabIndex=P<.1?0:-1
 desk.style.setProperty('--gx',36+px*29+'%')
 desk.style.setProperty('--gy',11+py*9+'%')
 desk.style.setProperty('--scan',reduce.matches?0:smooth((P-.34)/.34)*(1-smooth((P-.76)/.22)))
 desk.style.setProperty('--sweep',(P-.67)*290+'%')
 $('rig').style.transform=shell
 $('rig').style.visibility=P>.998?'hidden':'visible'
 intro.style.transform='translateX('+(-W*.65*t)+'px)'
 intro.style.opacity=1-smooth(P*2)
 sky.style.transform='translateX('+(-W*.18*t)+'px) scale('+(1+.63*t)+')'
 // Project a landscape desktop onto the glass even on a portrait phone.
 // Match the live plane to the glass as it expands to the full viewport.
 let plane=end
 const unfolding=W<=H&&P<.72
 desk.classList.toggle('unfolding',unfolding)
 if(unfolding){
  const u=smooth((P-.045)/.675)
  const aspect=(dest[1][0]-dest[0][0]+dest[2][0]-dest[3][0])/
   (dest[2][1]-dest[1][1]+dest[3][1]-dest[0][1])
  const width=W+(H*aspect-W)*(1-u)
  desk.style.width=width+'px'
  desk.style.setProperty('--crtView',1-u)
  plane=[[0,0],[width,0],[width,H],[0,H]]
 }else desk.style.width=''
 desk.style.transform=P>.998?'none':transform(plane,dest)
 desk.style.opacity=1;
 desk.style.setProperty('--zoom',1-t);desk.style.setProperty("--shine",1-t)
 desk.style.borderRadius=6*(1-t)+'%'
 desk.style.pointerEvents=P>.995?'auto':'none';desk.inert=P<=.995;intro.inert=P>.995
 if(P>.995&&prev<=.995)window.explorerApp?.earn('boot')
 prev=P
}
let settle,auto=false
function read(){aim=clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))
 if(aim>.998)aim=1
 if(aim<.002)aim=0
 clearTimeout(settle)
 if(!auto&&aim>.63&&aim<1&&aim>P)settle=setTimeout(()=>travel(1),145)
 if(!auto&&aim>0&&aim<.16&&aim<P)settle=setTimeout(()=>travel(0),145)
}
let last=0,drawn=-1,velocity=0
function tick(time){
 let dt=Math.min(60,time-last);last=time
 if(!reduce.matches&&P<.98){elapsed+=dt/1000*(1+P*5);if(elapsed-drawn>.038){drawSky(elapsed);drawn=elapsed}}
 // Critically damped camera. Preserve velocity between wheel events, including reversals.
 const omega=.014,error=P-aim,k=velocity+omega*error,fall=Math.exp(-omega*dt)
 P=clamp(aim+(error+k*dt)*fall)
 velocity=(velocity-omega*k*dt)*fall
 if(reduce.matches||(Math.abs(aim-P)<.00035&&Math.abs(velocity)<.000012)){P=aim;velocity=0}
 animateFX(dt,time)
 if(prev!==P)render()
 requestAnimationFrame(tick)
}
let motion=0
$('stage').addEventListener('click',e=>{
 if(P<.995 && !e.target.closest('button')){
 const r=desk.getBoundingClientRect()
 if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){
  if(!powered)togglePower(true)
  else travel(1)
 }
 }
})
function travel(end){
 skipStartup()
 auto=true;clearTimeout(settle);let start=performance.now(),from=scrollY,delta=end*(document.documentElement.scrollHeight-innerHeight)-from
 cancelAnimationFrame(motion)
 function step(now){let p=reduce.matches?1:clamp((now-start)/(510+920*Math.abs(delta)/(innerHeight*1.45)));window.scrollTo(0,from+delta*(.4*p+.6*smooth(p)));if(p<1)motion=requestAnimationFrame(step);else auto=false}
 motion=requestAnimationFrame(step)
}
for(let e of ['wheel','touchstart','keydown'])addEventListener(e,()=>{auto=false;clearTimeout(settle);cancelAnimationFrame(motion)},{passive:true})
$('go').onclick=$('hint').onclick=()=>travel(1)
addEventListener('scroll',read,{passive:true});addEventListener('resize',resize)

function unwrapGift(){
 openInfo('开心.exe','<svg aria-hidden="true" viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M4 0h8v2h2v2h2v8h-2v2h-2v2H4v-2H2v-2H0V4h2V2h2z"/><path fill="#ffdd22" d="M4 1h8v2h1v1h2v8h-2v1h-1v2H4v-2H3v-1H1V4h2V3h1z"/><path d="M5 4h2v4H5zm4 0h2v4H9zM3 9h2v2h6V9h2v2h-1v1h-2v1H6v-1H4v-1H3z"/></svg><strong>祝您每天都开心！</strong>')
 detail.classList.add('greeting')
 const ok=$('inside').querySelector('button')
 ok.textContent='开心收下'
 ok.focus({preventScroll:true})
 if(reduce.matches)return
 for(let i=0;i<36;i++){
  const bit=document.createElement('i')
  bit.className='confetti'
  bit.style.background=['#ffe342','#ff4164','#48f9ff','#80ff60','#ac77ff','#fff'][i%6]
  detail.append(bit)
  const x=(Math.random()-.5)*Math.min(560,innerWidth*.85)
  const animation=bit.animate([
   {transform:'translate(0,0)'},
   {transform:'translate('+x*.8+'px,-'+(55+Math.random()*110)+'px) rotate(190deg)',offset:.35},
   {transform:'translate('+x+'px,180px) rotate(540deg)',opacity:0}
  ],{duration:900+Math.random()*500,easing:'ease-out'})
  animation.onfinish=()=>bit.remove()
 }
}
function openInfo(name,desc,pic){
 detail.classList.remove('greeting')
 $('caption').textContent=name
 $('inside').innerHTML=(pic?'<img src="'+pic+'" alt="'+name+'">':'')+'<p>'+desc+'</p><button class="gray" data-action="close">返回</button>'
 detail.hidden=false;detail.style.left=detail.style.top=''
}
function action(a){
 if(a==='computer')window.explorerApp.open()
 if(a==='gift'||a==='trash')window.explorerApp.earn(a)
 if(a==='wall')openWall()
 if(a==='gift')unwrapGift()
 if(a==='resume')openReader(1)
 if(a==='about')openProperties()
 if(a==='experience')openReader(2)
 if(a==='projects')openReader()
 menu.hidden=a==='menu'?!menu.hidden:true
 if(a==='hide')works.hidden=true
 if(a==='show'){works.hidden=false;detail.hidden=true;works.style.left=works.style.top=''}
 if(a==='back'){detail.hidden=true;works.hidden=false;works.classList.remove('full');works.style.left=works.style.top='';travel(0)}
 if(a==='close'){detail.hidden=true;if(detail.classList.contains('greeting'))$('gift').focus({preventScroll:true})}
 if(a==='max')works.classList.toggle('full')
 if(a==='trash'){
  openInfo('回收站','<strong>今天的不开心，已回收 100%！</strong><br>此操作不可撤销。')
  $('inside').querySelector('button').textContent='开心一下'
 }
}
desk.addEventListener('click',e=>action(e.target.closest('button')?.dataset.action))
addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open],:popover-open')){if(!menu.hidden)menu.hidden=true;else if(!detail.hidden)detail.hidden=true;else if(works.classList.contains('full'))action('max');else travel(0)}})
document.querySelectorAll('#detail .title').forEach(el=>{
 let box=el.parentElement
 el.onpointerdown=e=>{
 if(e.target.closest('button')||box.classList.contains('full'))return
 el.setPointerCapture(e.pointerId)
 const x=e.clientX-box.offsetLeft,y=e.clientY-box.offsetTop
 el.onpointermove=ev=>{box.style.left=Math.max(0,Math.min(W-box.offsetWidth,ev.clientX-x))+'px';box.style.top=Math.max(0,Math.min(H-box.offsetHeight-48,ev.clientY-y))+'px'}
 el.onlostpointercapture=()=>el.onpointermove=null
 }
})
function clock(){$('time').textContent=new Date().toTimeString().slice(0,5)}
clock();setInterval(clock,10000)

// Frame the front glass using the same four corners as the shell.
let mx=0,my=0,px=0,py=0,mouseX=-100,mouseY=-100
let powered=true,bootTimer,showTime=0,retreat=0,lastHover=-1
const power=$('power'),crt=$('crt'),reel=$('reel'),pointer=$('pointer'),go=$('go')
function togglePower(on,replay=true){
 skipStartup()
 if(game)leaveGame()
 clearTimeout(bootTimer)
 powered=on;showTime=0
 power.classList.toggle('off',!on)
 $('powerLabel').textContent=on?'关闭显示器':'再次开机'
 crt.hidden=false;crt.classList.toggle('boot',on)
 if(on){
  if(replay&&!reduce.matches){
   for(const fx of $('manifesto').getAnimations({subtree:true}))fx.currentTime=0
   bootStart=undefined
   startup.style.opacity=1
   startup.hidden=false
   drawStartup(performance.now())
  }
  bootTimer=setTimeout(()=>crt.hidden=true,reduce.matches?0:430)
 }
}
power.onclick=()=>togglePower(!powered)
document.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch')return
 mouseX=e.clientX;mouseY=e.clientY
 mx=Math.tanh((mouseX/W-.5)*3.1);my=Math.tanh((mouseY/H-.5)*3.1)
})
document.documentElement.addEventListener('pointerleave',()=>{mx=my=0;mouseX=mouseY=-100})

// One DOS prompt. Each entry gives the advance and the rows of an 8-bit glyph.
const commandFont={
 C:[11,[126,255,195,192,192,192,192,192,195,255,126]],
 ':':[6,[0,0,224,224,224,0,0,224,224,224]],
 '\\':[9,[192,192,96,96,48,48,24,24,12,12,6,6]],
 '>':[8,[0,192,96,48,24,12,12,24,48,96,192]],
 ' ':[6,[]],
 h:[9,[192,192,192,222,255,227,195,195,195,195,195]],
 u:[9,[0,0,0,195,195,195,195,195,199,255,123]],
 m:[10,[0,0,0,246,255,219,219,219,219,219,219]],
 a:[9,[0,0,0,126,127,3,127,195,195,255,127]],
 n:[9,[0,0,0,222,255,227,195,195,195,195,195]],
 '.':[5,[0,0,0,0,0,0,0,0,224,224,224]],
 e:[9,[0,0,0,126,255,195,255,192,192,255,126]],
 x:[9,[0,0,0,195,231,126,60,60,126,231,195]]
}
const commandCanvas=headline.querySelector('canvas')
let commandWidth=0
const commandRun=Array.from(commandCanvas.textContent,ch=>{
 const [advance,rows]=commandFont[ch],left=commandWidth
 commandWidth+=advance
 return {left,rows,start:-10000}
})
// Allow two rows above the capitals for the wave and eight columns for the caret.
commandCanvas.width=(commandWidth+8)*4
commandCanvas.height=14*4
const commandInk=commandCanvas.getContext('2d')
commandInk.scale(4,4)
commandInk.fillStyle='#fffade'
let waveEnd=0
function wave(time){
 commandRun.forEach((glyph,i)=>glyph.start=time+i*55)
 waveEnd=commandRun.at(-1).start+500
}
headline.addEventListener('pointermove',e=>{
 if(reduce.matches||P>.12)return
 const rect=headline.getBoundingClientRect()
 const x=(e.clientX-rect.left)/rect.width*(commandWidth+8)
 const k=commandRun.findLastIndex(glyph=>glyph.left<=x)
 if(k===lastHover||k<0||x>=commandWidth)return
 lastHover=k
 const time=performance.now()
 commandRun[k].start=time
 waveEnd=Math.max(waveEnd,time+500)
})
headline.onpointerleave=()=>lastHover=-1
headline.onclick=()=>{if(!reduce.matches)wave(performance.now())}
function paintTitle(time){
 commandInk.clearRect(0,0,commandWidth+8,14)
 for(const {left,rows,start} of commandRun){
  const phase=clamp((time-start)/490)
  const rise=Math.round(3*Math.sin(phase*Math.PI)*(1-phase))
  drawBitmap(commandInk,rows,8,left,2-rise)
 }
}
function point(el,x,y){
 const r=el.getBoundingClientRect()
 return [r.left+r.width*x,r.top+r.height*y]
}
function mixPoint(a,b,n){return a.map((v,i)=>v+(b[i]-v)*n)}
// Snake uses a 24 x 14 grid.
const ink=reel.getContext('2d')
function rect(x,y,w,h,c){ink.fillStyle=c;ink.fillRect(Math.round(x),Math.round(y),w,h)}
const bitmap={S:'74717',N:'57555',A:'25755',K:'55655',E:'74747',0:'75557',1:'26227',2:'71747',3:'71717',4:'55711',5:'74717',6:'74757',7:'71111',8:'75757',9:'75717'}
function digits(text,x,y,c){
 for(const ch of text){
  Array.from(bitmap[ch]).forEach((bits,row)=>{
   for(let col=0;col<3;col++)if(bits&(4>>col))rect(x+col*3,y+row*3,3,3,c)
  })
  x+=12
 }
}
function apple(x,y){
 rect(x-5,y-4,11,9,'#ff4462');rect(x-4,y+5,8,2,'#d92f4a')
 rect(x+2,y-8,4,3,'#95fd43');rect(x,y-6,2,3,'#fff4ab')
 rect(x-3,y-3,3,3,'#ffe3c6')
}
const play=$('playSnake')
const arrows={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}
const cell=([x,y])=>[22+x*12,46+y*12]
const same=(a,b)=>a[0]===b[0]&&a[1]===b[1]
const snakeWindow=$('snakeWindow')
let game=null
function startGame(){
 game={body:[[2,8],[3,8],[4,8],[5,8],[6,8]],dir:[1,0],food:[12,8],score:0,age:3,phase:0,state:'ready',queue:[],ms:0}
 saver(game)
 if(!snakeWindow.open)snakeWindow.showModal()
 play.focus({preventScroll:true})
}
function leaveGame(){
 game=null
 snakeWindow.close()
}
$('launchSnake').onclick=startGame
$('exitSnake').onclick=leaveGame
snakeWindow.oncancel=leaveGame
function newFood(body){
 const free=[]
 for(let y=0;y<14;y++)for(let x=0;x<24;x++){
  if(!body.some(p=>same(p,[x,y])))free.push([x,y])
 }
 return free[Math.floor(Math.random()*free.length)]
}
function advance(s){
 const {body,food,queue}=s
 if(queue.length)s.dir=queue.shift()
 const [x,y]=body.at(-1),[dx,dy]=s.dir,next=[x+dx,y+dy]
 const eat=same(next,food)
 if(next[0]<0||next[0]>=24||next[1]<0||next[1]>=14||body.some((p,i)=>(eat||i>0)&&same(p,next))){
  s.state='over';return
 }
 if(!eat)body.shift()
 body.push(next)
 if(eat){
  window.explorerApp.earn('snake')
  s.score++;s.burst=next;s.age=0;s.food=newFood(body)
  if(!s.food)s.state='won'
 }
}
play.onclick=()=>{
 if(!game||['over','won'].includes(game.state)){
  startGame()
 }else if(game.state==='running')game.state='paused'
 else if(game.state==='paused'||game.state==='ready')game.state='running'
}
addEventListener('keydown',e=>{
 if(e.target===$('exitSnake')&&['Enter',' '].includes(e.key))return
 if(!game||e.altKey||e.metaKey||e.ctrlKey)return
 const direction=arrows[e.key]
 if(!direction&&!['Escape',' ','Enter'].includes(e.key))return
 e.preventDefault();e.stopImmediatePropagation()
 if(e.key==='Escape'){leaveGame();return}
 if(e.repeat)return
 if(['won','over'].includes(game.state)){startGame();if(!direction)return}
 if(direction){
  const last=game.queue.at(-1)||game.dir
  if(direction[0]===-last[0]&&direction[1]===-last[1])return
  if(!same(last,direction)&&game.queue.length<2)game.queue.push(direction)
  game.state='running'
 }else game.state=game.state==='running'?'paused':'running'
},true)
window.addEventListener('blur',()=>{if(game?.state==='running')game.state='paused'})

function label(text,y,color='#fffbdc',size=12){
 ink.textAlign='center';ink.fillStyle=color;ink.font='bold '+size+'px monospace';ink.fillText(text,160,y)
}
function saver(s){
 const {body,score,food,dir,phase,age,burst}=s
 rect(0,0,320,224,'#081d26')
 ink.save()
 ink.translate(0,-9)
 digits('SNAKE',20,13,'#c9ff52')
 if(game)label('空格暂停 · ESC 返回',25,'#f3ffe2',11)
 apple(252,20);digits(String(score).padStart(3,'0'),267,13,'#fffac2')
 rect(12,36,296,176,'#57b791');rect(14,38,292,172,'#103536')
 for(let x=22;x<304;x+=12)for(let y=46;y<208;y+=12)rect(x,y,1,1,'#326157')
 if(food)apple(...cell(food))
 if(burst&&age<2){
  const [cx,cy]=cell(burst)
  for(let n=0;n<8;n++){
   const a=n*Math.PI/4,r=6+age*6
   rect(cx+Math.cos(a)*r,cy+Math.sin(a)*r,2,2,'#fff687')
  }
 }
 body.forEach((piece,i)=>{
  const [x,y]=cell(piece),head=i===body.length-1
  if(!head){
   const [u,v]=cell(body[i+1])
   rect(Math.min(x,u)-3,Math.min(y,v)-3,Math.abs(x-u)+7,Math.abs(y-v)+7,'#82dd45')
  }
  rect(x-5,y-5,11,11,head?'#e5ff68':!i?'#47ba7b':'#9cec48')
  rect(x-4,y-4,8,2,'#d1ff82')
  if(head){
   const [dx,dy]=dir
   for(const side of [-3,3])rect(x+dx*2+side*dy-1,y+dy*2+side*dx-1,3,3,'#071831')
   if(phase<.55)rect(x+dx*7-1,y+dy*7-1,3,3,'#ff6488')
  }
 })
 ink.restore()
 if(s.state&&s.state!=='running'){
  const line={ready:'点击或按方向键开始',paused:'暂停  ·  空格继续',over:'游戏结束  ·  回车再来',won:'通关！  ·  回车再来'}[s.state]
  const y=body.at(-1)[1]>6?64:176
  rect(66,y-17,188,28,'#c9ff52');rect(68,y-15,184,24,'#081d26')
  label(line,y+2)
 }
}
function preview(dt,time){
 if(game&&(aim<.995||P<.995||!powered))leaveGame()
 if(game){
  pointer.style.display='none';go.classList.remove('invite')
  if(game.state==='running'&&!document.hidden){
   const interval=Math.max(98,170-3*game.score)
   game.ms+=dt;game.age+=dt/interval
   if(game.ms>=interval){game.ms-=interval;advance(game)}
   game.phase=game.ms/interval
  }
  saver(game);return
 }
 const active=startup.hidden&&P<.004&&aim<.004&&powered&&crt.hidden&&!reduce.matches&&!document.hidden
 if(!active){
  showTime=0;pointer.style.display='none';go.classList.remove('invite');return
 }
 showTime+=dt/1000
 const s=showTime%14
 if(showTime<.07||s<.07)wave(time+120)
 let pos=point(desk,.76,.74)
 const goal=point(go,.92,.7)
 const near=Math.hypot(mouseX-goal[0],mouseY-goal[1])<82
 retreat+=((near?1:0)-retreat)*(1-Math.exp(-dt/100))
 const leap=smooth((s-5.45)/.87)*(1-smooth((s-7.6)/.86))*(1-retreat)
 pos=mixPoint(pos,goal,leap)
 pos[1]-=Math.sin(leap*Math.PI)*Math.min(85,H*.09)+leap*5*Math.sin(time/110)
 const size=Math.max(.46,Math.min(.78,ratio*.77))+leap*.68
 go.classList.toggle('invite',leap>.96)
 pointer.style.display='block'
 pointer.style.transform='translate3d('+pos[0]+'px,'+pos[1]+'px,0) scale('+size+')'
}
function animateFX(dt,time){
 const {left,right,top,bottom}=restBounds
 const distance=Math.hypot(Math.max(left-mouseX,0,mouseX-right),Math.max(top-mouseY,0,mouseY-bottom))
 const proximity=smooth((distance-90*ratio)/Math.max(120,W*.14))
 const movement=reduce.matches||game||!powered?0:.25*proximity*(1-smooth(P*3))
 const ease=1-Math.exp(-dt/(proximity===0?60:145))
 const dx=mx*movement-px,dy=my*movement-py
 if(Math.abs(dx)+Math.abs(dy)>.0005){
  px+=dx*ease;py+=dy*ease;prev=-1
 }
 if(P>.01&&!powered)togglePower(true,false)
 if(P>.02&&P<.95&&(detail.hidden===false||!menu.hidden||works.hidden||works.classList.contains("full")||works.style.left)){
  detail.hidden=true;menu.hidden=true;works.hidden=false;works.classList.remove('full')
  works.style.left=works.style.top=''
 }
 if(!startup.hidden)drawStartup(time)
 preview(dt,time)
 if(waveEnd){
  paintTitle(time)
  if(time>waveEnd)waveEnd=0
 }
}
// Play on initial load or an explicit restart. Scrolling always bypasses it.
const startup=$('startup'),bootInk=startup.getContext('2d')
let bootStart
function skipStartup(){startup.hidden=true}
// Two hand-pixelled terminals share a 3px grid with the travelling documents.
function drawConnection(c,t){
 const dark='#0a1636',light='#fffff0',gray='#c7c8c8',mid='#777b88'
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 function terminal(x,user){
  c.save();c.translate(x-39,108);c.scale(3,3)
  box(3,0,20,17,dark);box(2,1,22,15,dark)
  box(4,1,18,15,light);box(3,2,20,13,light)
  box(4,2,18,13,gray);box(22,2,1,13,mid);box(4,15,18,1,mid)
  box(5,3,16,11,light);box(5,3,16,10,mid);box(6,4,14,9,dark)
  box(7,5,12,7,'#0046ac');box(7,5,12,1,'#036dd5')
  if(user){
   box(11,5,4,4,dark);box(10,6,6,3,dark);box(11,7,4,2,'#ffda97')
   box(10,9,6,3,'#64efff');box(9,10,8,2,'#64efff');box(12,9,2,2,light)
  }else{
   box(9,6,3,1,light);box(9,7,8,4,'#ffac08');box(10,7,6,2,light)
   box(10,8,8,2,'#ffed33');box(9,10,8,1,'#ffed33')
  }
  box(18,14,2,1,user&&t<1700?mid:'#31d905')
  box(6,17,14,2,dark);box(7,17,12,1,mid)
  box(1,19,24,5,dark);box(0,20,26,3,dark);box(1,20,24,2,light)
  box(2,22,22,1,mid);box(3,21,20,1,gray);box(3,24,20,1,dark)
  for(let i=0;i<6;i++)box(4+i*2,21,1,1,mid)
  box(18,21,4,1,dark)
  c.restore()
 }
 const connected=t>=2250
 for(let x=165;x<=315;x+=10)box(x,148,5,3,connected?'#006779':'#3e7195')
 for(let i=0;i<3;i++){
  const u=(t-230-i*460)/1080
  if(u<0||u>1)continue
  const x=Math.round(150+164*u),y=Math.round(138-28*Math.sin(u*Math.PI))
  box(x,y,16,20,dark);box(x+2,y+2,12,16,light);box(x+10,y+2,4,4,'#88b9eb')
  for(let k=0;k<3;k++)box(x+4,y+7+3*k,8,1,'#254b89')
 }
 if(connected){
  const heart=['01100110','11111111','11111111','01111110','00111100','00011000']
  heart.forEach((row,y)=>[...row].forEach((px,x)=>{
   if(px==='1')box(224+x*4,136+y*4,4,4,x===1&&y===1?'#fff1d0':'#ee2945')
  }))
 }
 terminal(119,false);terminal(361,true)
 c.textAlign='center';c.font='bold 19px monospace';c.fillStyle=dark
 c.fillText('产品',119,211);c.fillText('用户',361,211)
 c.font='bold 22px monospace'
 c.fillText(connected?'已建立有意义的连接！':'正在建立有意义的连接…',240,259)
 box(105,282,270,18,'#214879');box(107,284,266,14,'#e6ffff')
 for(let i=0;i<Math.ceil(24*clamp((t-150)/2100));i++)box(109+i*11,286,9,10,'#000088')
}
function drawStartup(time){
 if(aim>0||P>0||reduce.matches||!powered)return skipStartup()
 if(document.hidden||!pc.complete)return
 bootStart??=time
 const t=time-bootStart,c=bootInk
 if(t>=3000)return skipStartup()
 c.fillStyle='#041020';c.fillRect(0,0,480,360)
 if(t<150){
  c.fillStyle='#fff';c.fillRect(42,54,14,4);return
 }
 startup.style.opacity=1-smooth((t-2700)/300)
 const skyBlue=c.createLinearGradient(0,0,0,360)
 skyBlue.addColorStop(0,'#42aafa');skyBlue.addColorStop(.56,'#c4f6ff');skyBlue.addColorStop(1,'#52caff')
 c.fillStyle=skyBlue;c.fillRect(0,0,480,360)
 for(let i=0;i<44;i++){
  const a=i*2.4,r=145+55*Math.sin(i*17)
  const x=240+1.32*r*Math.cos(a)+t*.009,y=160+r*Math.sin(a)
  c.save();c.translate(x,y);c.rotate(a);c.scale(1,.32)
  const haze=c.createRadialGradient(0,0,0,0,0,96)
  haze.addColorStop(0,'#ffffff90');haze.addColorStop(1,'#ffffff00')
  c.fillStyle=haze;c.fillRect(-96,-96,192,192);c.restore()
 }
 // A two-tone J and Z with a waving trail of pixels.
 c.save();c.translate(142,60);c.scale(.46,.46);c.translate(-240,-120)
 const colors=['#ff5428','#80df3b','#0875ff','#ffcb13']
 for(const outline of [true,false]){
  for(let i=outline?-6:0;i<13;i++){
   const dy=Math.round(7*Math.sin(i*.36-t*.005))
   for(let j=0;j<7;j++){
    const x=182+i*13-j*4,y=62+j*16+dy
    const color=colors[(j>=4?2:0)+(i>=7?1:0)]
    if(i<0){
     if((j-i)%3===0)continue
     c.fillStyle=j%3===0?'#112146':color
     c.fillRect(x,y,11+i,13+i);continue
    }
    if(i===6||!(letters[i<6?'J':'Z'][j]&(32>>(i%7))))continue
    const edge=outline?5:1
    c.fillStyle=outline?'#101f43':color
    c.fillRect(x-edge,y-edge,13+2*edge,16+2*edge)
   }
  }
 }
 c.restore()
 c.fillStyle='#101f43';c.textAlign='right';c.font='900 38px Arial';c.fillText('Design',335,73)
 c.textAlign='left';c.font='38px Arial';c.fillText('98',337,73)
 drawConnection(c,t)
}
startup.hidden=reduce.matches||scrollY>0
window.addEventListener('pointerdown',skipStartup,{capture:true})
window.addEventListener('wheel',skipStartup,{passive:true})
paintTitle(0)
resize();P=aim;render();requestAnimationFrame(tick)
