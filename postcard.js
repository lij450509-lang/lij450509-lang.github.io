// The viewfinder, downloadable print and wallpaper share one 256 × 160 scene.
// Drawing with a fixed seed keeps every reflection in place between sizes.
function seaRandom(seed){
 return ()=>((seed=seed*16807%2147483647)/2147483647)
}
function coast(canvas,index){
 const c=canvas.getContext('2d')
 const rect=(x,y,w,h,color)=>{
  c.fillStyle=color
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))
 }
 if(!index){rect(0,0,256,160,'#007b7d');return}
 const rand=seaRandom(98)
 const day=index===1,dusk=index===2,night=index===3
 const colors=(a,b,d)=>[a,b,d][index-1].split(' ').map(hex=>'#'+hex)
 const [sky,mid,air,gold,sun,shine,puff,shade,haze]=colors(
  '1460d6 52bafa bbf7ff ffffd9 fffbd0 fffffa d6f0ff 93c4fc 719edf',
  '49399d cc77b8 ff9b73 ffd883 fff9bc ffe0a4 fba38d bc6ea8 925ba0',
  '090e3c 242b79 5d60b7 f4a7b3 fffce0 978fde 5454a9 363780 3d367e')
 const [far,water,surf,foam,beach,wet,silhouette,cliff,rim,red]=colors(
  '1559b8 109ede 62ede0 fffef3 ffdd9d eca671 233861 466a86 68be8b ed4542',
  '473d92 965baf f89099 ffe8bb f8b47f d87772 292557 593872 b85361 e94e54',
  '101755 214192 577ace b1dafa 62598f 454584 0a1235 25235c 565aa1 d54b64')
 function gradient(y,h,...colors){
  const paint=c.createLinearGradient(0,y,0,y+h)
  colors.forEach((color,i)=>paint.addColorStop(i/(colors.length-1),color))
  rect(0,y,256,h,paint)
 }
 function circle(x,y,r,color){
  for(let dy=-r;dy<=r;dy++){
   const w=Math.round(Math.sqrt(r*r-dy*dy))
   rect(x-w,y+dy,w*2+1,1,color)
  }
 }
 function sparkle(x,y,color){
  rect(x-1,y,3,1,color);rect(x,y-2,1,5,color)
 }
 const sx=dusk?100:121,sy=dusk?76:35
 gradient(0,91,sky,mid,air,gold)
 if(night){
  for(let i=0;i<130;i++){
   const x=rand()*255,y=rand()*68
   if(i%18===0)sparkle(x,y,sun)
   else rect(x,y,1,1,i%2?shine:sun)
  }
 }
 const halo=c.createRadialGradient(sx,sy,8,sx,sy,dusk?58:37)
 halo.addColorStop(0,sun+'8a');halo.addColorStop(1,sun+'00')
 rect(0,0,256,91,halo)
 circle(sx,sy,dusk?18:12,sun)
 if(night)circle(sx+5,sy-4,11,'#353c8d')

 // Tiered cumulus clouds. Outline the tops with the light of the horizon.
 function cloud(x,y,radii){
  let u=x
  const bulbs=radii.map(r=>{
   const cell=[u,y-r*.55,r]
   u+=Math.ceil(r*1.06)
   return cell
  })
  c.save()
  c.beginPath();c.rect(0,0,256,y);c.clip()
  for(const [a,b,r] of bulbs)circle(a,b,r,shine)
  for(const [a,b,r] of bulbs)circle(a+(a<sx?-2:2),b+2,r,puff)
  for(const [a,b,r] of bulbs)circle(a+(a<sx?-3:3),b+Math.ceil(r*.6),Math.ceil(r*.84),shade)
  for(let i=0;i<radii.length*3;i++){
   const [a,b,r]=bulbs[i%bulbs.length]
   const v=a+(rand()-.5)*2*r
   circle(v,y-rand()*r*.6,Math.ceil(r*.32),i%3?shade:puff)
  }
  c.restore()
  rect(x-5,y,u-x+3,1,shade)
  for(let i=0;i<6;i++)rect(x+rand()*(u-x)-8,y+rand()*5,Math.ceil(rand()*12)+3,1,i%2?shade:puff)
 }
 cloud(-6,48,[12,22,17,10,7,5])
 cloud(180,42,[4,7,12,18,11,16,23])
 cloud(-3,75,[16,10,7,5,4,6,4,3])
 cloud(131,71,[3,5,9,5,4,4])
 for(let i=0;i<21;i++){
  const x=rand()*256,y=52+rand()*33,w=2+rand()*17
  if(Math.abs(x-sx)>22)rect(x,y,w,1,puff)
 }
 if(dusk){
  rect(68,82,39,1,air);rect(97,86,39,1,air)
  rect(110,78,14,1,gold);rect(90,89,28,1,gold)
 }
 for(let x=0;x<256;x++){
  const h=Math.round(3+3*Math.sin(x*.075)+1.5*Math.sin(x*.25)+rand()+Math.max(0,22-x)*.35)
  if(x<77||x>138)rect(x,91-h,1,h,haze)
 }
 // Long thin ripples give way to broader surf near the viewer.
 gradient(91,61,far,water,surf)
 for(let i=0;i<620;i++){
  const z=rand(),x=rand()*256
  rect(x,91+z*55,1+rand()*(4+z*11),1,[surf,far,water,foam][i%4]+(i%4===3?'70':'ac'))
 }
 for(let i=0;i<145;i++){
  const h=rand()*43,x=sx+(rand()+rand()-1)*(12+h*.92)
  rect(x-3,91+h,1+rand()*(6+h*.14),1,i%3?sun:shine)
 }
 for(const [x,y] of [[28,111],[81,125],[108,103],[122,116],[190,119],[152,109],[244,136]])sparkle(x,y,sun)

 // Breakwater, lantern, railings and a red-roofed keeper's cottage.
 for(let x=163;x<256;x++){
  const t=(x-163)/93,h=Math.max(1,Math.round(t*26+1.7*Math.sin(x*.28)+rand()*3))
  rect(x,104-h,1,h,silhouette)
  rect(x,104-h,1,Math.ceil(rand()*h*.6),cliff)
  rect(x,103-h,1,1+Math.round(t*3),rim)
  if(x%3===0)rect(x,104+rand()*4,rand()*7,1,cliff)
 }
 for(let i=0;i<5;i++)circle(240+i*4,78-rand()*5,4,silhouette)
 rect(219,76,16,8,shine);rect(230,76,5,8,shade)
 rect(222,78,3,6,silhouette);rect(227,78,2,3,cliff)
 for(let i=0;i<5;i++)rect(221-i,72+i,11+2*i,1,night?cliff:red)
 rect(229,69,2,4,silhouette)
 for(let y=0;y<31;y++){
  const d=Math.floor(y/9)
  rect(207-d,57+y,10+2*d,1,silhouette)
  rect(208-d,57+y,8+d*2,1,y%14<7?red:shine)
  rect(213+d,57+y,3,1,y%14<7?'#57224e95':'#65448b66')
 }
 rect(204,55,16,3,silhouette);rect(207,47,10,8,silhouette)
 rect(208,48,7,6,sun);rect(211,48,1,6,red)
 rect(205,52,14,1,silhouette);rect(205,52,1,4,silhouette);rect(218,52,1,4,silhouette)
 rect(211,36,1,6,silhouette)
 for(let y=0;y<7;y++)rect(211-y,40+y,2+2*y,1,silhouette)
 rect(206,88,14,2,cliff);rect(200,90,21,1,silhouette)
 if(night){
  for(let i=0;i<66;i++){
   const r=1+i*.14
   rect(209-i,50-r,1,r*2,'#fff29a35')
  }
  rect(208,49,3,4,sun)
 }
 // A little sail and the gulls.
 rect(55,87,1,21,silhouette)
 for(let y=0;y<17;y++){
  const w=Math.floor(y*.59)
  rect(54-w,89+y,w+1,1,night?shade:shine)
  rect(57,91+y*.86,Math.ceil(y*.38),1,day?red:foam)
 }
 rect(55,87,5,2,red);rect(43,107,24,1,silhouette)
 rect(45,108,20,2,silhouette);rect(47,110,16,1,silhouette)
 rect(37,111,22,1,foam);rect(53,113,19,1,shine)
 for(const [x,y,s] of [[69,39,1],[84,34,2],[96,42,1],[153,56,1]]){
  rect(x,y,3*s,1,silhouette);rect(x+3*s,y+1,2*s,1,silhouette)
  rect(x+4*s,y+2,s,1,silhouette);rect(x+5*s,y,3*s,1,silhouette)
 }
 for(let x=0;x<256;x++){
  const y=133+Math.round(6*Math.sin(x/34)+3*Math.sin(x/17)+x*.032)
  rect(x,y-3,1,4+rand()*2,foam)
  rect(x,y+1+rand()*2,1,38,wet)
  rect(x,y+7+rand()*1.5,1,31,beach)
  if(rand()>.6)rect(x,y-rand()*5-3,2,1,foam)
  if(rand()>.75)rect(x,y+10+rand()*13,1+rand()*2,1,wet)
 }
}

// Print at twice the logical size so the handwriting stays sharp on a Retina display.
// This canvas only takes the generated seascape. It never reads the portrait.
function makeSeaPrint(canvas,landscape){
 const c=canvas.getContext('2d'),rand=seaRandom(712)
 const navy='#143453',coral='#dc503e'
 const fill=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 function line(path,color,width){
  c.strokeStyle=color;c.lineWidth=width;c.lineCap='round'
  c.stroke(new Path2D(path))
 }
 c.save()
 c.scale(2,2)
 fill('#fff8e5',0,0,816,640)
 c.imageSmoothingEnabled=false
 c.drawImage(landscape,0,6,256,148,24,24,768,444)
 // Slanted airmail stripes on the lower trim.
 for(let x=19,i=0;x<792;x+=38,i++){
  c.fillStyle=i%2?'#316aa0':coral
  c.beginPath();c.moveTo(x,628);c.lineTo(x+7,617);c.lineTo(x+28,617);c.lineTo(x+21,628);c.fill()
 }
 c.save()
 c.translate(45,530);c.rotate(-.017)
 c.fillStyle=navy;c.font='600 33px "Kaiti SC",STKaiti,KaiTi,"Songti SC",serif'
 c.fillText('今天也辛苦啦。',0,0)
 c.font='500 30px "Kaiti SC",STKaiti,KaiTi,"Songti SC",serif'
 c.fillText('送你一片海，允许自己发一会儿呆。',0,54)
 line('M 0 66 Q 61 58 145 64 M 33 70 Q 94 64 126 67',coral,2.8)
 line('M 231 -5 C 194 -33 220 -39 228 -23 C 243 -46 258 -31 231 -5',coral,3.3)
 c.restore()

 // Perforated postage stamp with an eight-bit heart over waves.
 c.save()
 c.translate(736,540);c.rotate(.087)
 fill('#32638a',-43,-51,86,102)
 c.fillStyle='#fff8e5'
 function punch(x,y){c.beginPath();c.arc(x,y,2.38,0,Math.PI*2);c.fill()}
 for(let x=-40;x<=40;x+=8){punch(x,51);punch(x,-51)}
 for(let y=-48;y<=48;y+=8){punch(-43,y);punch(43,y)}
 fill('#fff8e5',-38,-46,76,92)
 fill('#89d5e5',-35,-43,70,86)
 fill('#e1f8e6',-35,-18,16,3);fill('#e1f8e6',16,-8,19,3)
 const heart=['01100110','11111111','11111111','01111110','00111100','00011000']
 heart.forEach((row,y)=>[...row].forEach((v,x)=>{
  if(v==='1')fill(y===1&&x===1?'#ffebae':'#e74842',x*5-20,y*5-31,5,5)
 }))
 for(let x=-35;x<35;x++){
  const y=2*Math.round(Math.sin(x*.26))
  fill('#fff8e5',x,9+y,1,11);fill('#338fb9',x,12+y,1,15)
  fill('#1e5180',x,21+y,1,22-y)
 }
 c.fillStyle='#fff8e5';c.font='bold 12px monospace';c.textAlign='center'
 c.fillText('JZ · 98',0,37)
 c.restore()

 // Postmark with the visitor's local date.
 c.save()
 c.translate(652,548);c.rotate(-.17);c.globalAlpha=.84
 const ink='#a53732'
 for(const r of [49,44]){
  c.strokeStyle=ink;c.lineWidth=r===49?2.5:1.4
  c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()
 }
 c.textAlign='center';c.fillStyle=ink
 c.font='bold 13px monospace';c.fillText('SEA MAIL',0,-19)
 c.font='bold 13px monospace';c.fillText(new Date().toLocaleDateString('sv-SE').replaceAll('-','.'),0,5)
 line('M-42 -11H42 M-42 12H42',ink,1.6)
 for(let n=0;n<3;n++){
  const y=n*8-8
  line('M-114 '+y+'q9 -7 18 0t18 0t18 0t14 1',ink,2.3)
 }
 line('M-21 24q5 -6 11 0t11 0t11 0t11 0 M-14 32q4 -5 9 0t9 0t9 0',ink,1.9)
 c.restore()
 // A little tooth in the stock, kept out of the ocean pixels.
 for(let n=0;n<13700;n++){
  const x=rand()*816,y=rand()*640
  if(x<24||x>792||y<24||y>468)fill('#6d41151a',x,y,rand()*1.5+.45,rand()+.4)
 }
 c.restore()
}

function setupSeaside({camera,sound,bringForward,nudge,leftRight,swipe}){
 const lcd=$('cameraLCD'),display=lcd.querySelector('canvas'),portrait=lcd.querySelector('img')
 const mail=$('seaMail'),paper=$('seaPrint'),card=$('seaCard'),keep=$('seaKeep'),picker=$('seaMenu')
 const scenes=[null]
 const shutter=$('shutter')
 const saveTip=$('seaSaveTip')
 let tipTimer
 let scene=2,developing=false,fx
 portrait.src=photo.src
 // A short mechanical double-click, only in response to a shutter press.
 function clickShutter(){
  if(sound.muted||!sound.volume||!window.AudioContext)return
  try{
   fx??=new AudioContext()
   if(fx.state==='suspended')fx.resume().catch(()=>{})
   const now=fx.currentTime
   for(const [delay,hz,decay,volume] of [[0,1850,.042,.53],[.021,670,.04,.38],[.09,1120,.072,.6],[.11,3100,.045,.25]]){
    const buffer=fx.createBuffer(1,Math.ceil(fx.sampleRate*decay),fx.sampleRate)
    const samples=buffer.getChannelData(0)
    for(let i=0;i<samples.length;i++)samples[i]=(Math.random()*2-1)*Math.exp(-6*i/samples.length)
    const source=fx.createBufferSource(),filter=fx.createBiquadFilter(),level=fx.createGain()
    source.buffer=buffer;filter.type='bandpass';filter.frequency.value=hz
    level.gain.value=volume*sound.volume
    source.connect(filter).connect(level).connect(fx.destination)
    source.start(now+delay)
   }
  }catch{} // A blocked audio device should not stop the print.
 }
 function showViewfinder(showCoast){
  display.hidden=!showCoast
  if(showCoast){
   display.width=256;display.height=160
   display.getContext('2d').drawImage(scenes[scene],0,0)
  }
  $('cameraCount').textContent='00'+scene+'/003'
  lcd.title='冲印明信片 · '+themes[scene]
  lcd.setAttribute('aria-label','按下快门，送你一片海 · '+themes[scene])
 }
 // Keep the same PNG behind the native image and the download action.
 // Cache at most three local blobs and discard them when the stamp date changes.
 const prints=new Map()
 let printDate=''
 function printFor(index){
  const today=new Date().toDateString()
  if(today!==printDate){
   prints.forEach(p=>p.then(url=>URL.revokeObjectURL(url)))
   prints.clear()
   printDate=today
  }
  if(!prints.has(index)){
   const sheet=document.createElement('canvas')
   sheet.width=Number(card.getAttribute('width'))
   sheet.height=Number(card.getAttribute('height'))
   makeSeaPrint(sheet,scenes[index])
   prints.set(index,new Promise(resolve=>{
    sheet.toBlob(blob=>resolve(blob?URL.createObjectURL(blob):sheet.toDataURL()),'image/png')
   }))
  }
  return prints.get(index)
 }
 async function renderCard(){
  saveTip.hidden=true
  const index=scene,url=await printFor(index)
  if(index!==scene)return
  card.src=keep.href=url
  keep.download='送你一片海-'+themes[index]+'.png'
  $('seaName').textContent=themes[index]
 }
 function step(delta){
  if(developing)return
  scene=1+(scene-1+delta+3)%3
  showViewfinder(true)
  if(mail.open){
   renderCard()
   nudge(paper,[{translate:delta*18+'px 0',opacity:.7},{translate:'0 0',opacity:1}],200)
  }else nudge(display,[{opacity:.45},{opacity:1}])
 }
 async function deliver(){
  await renderCard()
  developing=false
  camera.classList.remove('printing')
  if(desk.inert||document.querySelector('dialog[open]')||document.hidden){showViewfinder(false);return}
  showViewfinder(true)
  mail.showModal()
  if(reduce.matches)return
  // Pull the print up out of the top of the actual (possibly dragged) camera.
  const a=camera.getBoundingClientRect(),p=paper.getBoundingClientRect()
  const x=a.left+a.width*.439-(p.left+p.width/2),slot=a.top+a.height*.075-(p.top+p.height/2)
  const scale=Math.min(.48,a.width*.64/paper.offsetWidth)
  const feed=(portion)=>'translate('+x+'px,'+(slot+paper.offsetHeight*scale*(.5-portion))+'px) scale('+scale+')'
  paper.animate([
   {transform:feed(0),clipPath:'inset(0 0 100% 0)',easing:'ease-out'},
   {transform:feed(.9),clipPath:'inset(0 0 10% 0)',offset:.42,easing:'cubic-bezier(.24,.62,.24,1)'},
   {transform:'translate(0,-5px) scale(1.015) rotate(-2.2deg)',clipPath:'inset(0)',offset:.88},
   {transform:'rotate(-1.3deg)',clipPath:'inset(0)'}
  ],{duration:910})
  for(const el of [mail.querySelector('footer'),$('seaClose')]){
   el.animate([{opacity:0,translate:'0 7px'},{opacity:1,translate:'0 0'}],
    {duration:180,delay:675,fill:'backwards',easing:'ease-out'})
  }
 }
 function shoot(){
  if(developing||mail.open||desk.inert)return
  bringForward(camera)
  clickShutter()
  developing=true
  if(reduce.matches){deliver();return}
  printFor(scene)
  camera.classList.add('printing')
  nudge(camera,[{translate:'0 0'},{translate:'0 2px'},{translate:'0 -1px'},{translate:'0 0'}],160)
  nudge(lcd,[{filter:'brightness(1)'},{filter:'brightness(2.7)',offset:.13},{filter:'brightness(1)'}],260)
  // Lower the LCD's sampling resolution, dissolve the blocks into the
  // chosen coast and resolve the pixels again. No photo data is exported.
  const started=performance.now(),fromPhoto=display.hidden&&portrait.naturalWidth>0
  const frame=display.getContext('2d')
  let lastStep=-1
  function develop(now){
   if(desk.inert||document.querySelector('dialog[open]')||document.hidden){
    developing=false;camera.classList.remove('printing');showViewfinder(false)
    return
   }
   const t=Math.max(0,(now-started)/850)
   if(t>=1){deliver();return}
   const tick=Math.floor(t*24)
   if(lastStep!==tick){
    lastStep=tick
    const block=1+Math.round(10*Math.pow(Math.sin(Math.PI*t),2))
    const w=display.width=Math.round(256/block),h=display.height=Math.round(160/block)
    if(fromPhoto){
     const sh=portrait.naturalWidth*h/w
     frame.drawImage(portrait,0,(portrait.naturalHeight-sh)*.41,portrait.naturalWidth,sh,0,0,w,h)
     frame.globalAlpha=smooth((t-.23)/.51)
    }
    frame.drawImage(scenes[scene],0,0,w,h)
    frame.globalAlpha=1
    display.hidden=false
   }
   requestAnimationFrame(develop)
  }
  requestAnimationFrame(develop)
 }
 for(let i=1;i<themes.length;i++){
  const choice=document.createElement('button')
  const tile=document.createElement('canvas')
  tile.width=256;tile.height=160
  coast(tile,i);scenes.push(tile)
  choice.append(tile,themes[i])
  choice.onclick=()=>{scene=i;picker.close();showViewfinder(false);shoot()}
  picker.querySelector('div').append(choice)
 }
 coast($('memoPhoto').querySelector('canvas'),2)
 $('memoPhoto').onclick=()=>{if(!developing){scene=2;showViewfinder(false);shoot()}}
 $('camMenu').onclick=()=>{
  if(developing)return
  Array.from(picker.querySelector('div').children).forEach((el,i)=>el.setAttribute('aria-pressed',scene===i+1))
  picker.showModal()
 }
 picker.querySelector('header button').onclick=()=>picker.close()
 for(const el of [mail,picker]){
  el.addEventListener('click',e=>{if(e.target===el)el.close()})
  el.addEventListener('close',()=>el.getAnimations({subtree:true}).forEach(a=>a.cancel()))
 }
 mail.addEventListener('close',()=>showViewfinder(false))
 keep.onclick=()=>{
  saveTip.hidden=false
  clearTimeout(tipTimer)
  tipTimer=setTimeout(()=>saveTip.hidden=true,4600)
 }
 $('seaClose').onclick=()=>mail.close()
 $('seaApply').onclick=()=>{
  mail.close()
  setDesktopWall(scene)
 }
 lcd.onclick=shutter.onclick=$('camOK').onclick=shoot
 for(const btn of camera.querySelectorAll('.camPrev,.camLeft,.camUp'))btn.onclick=()=>step(-1)
 for(const btn of camera.querySelectorAll('.camNext,.camRight,.camDown'))btn.onclick=()=>step(1)
 $('seaPrev').onclick=()=>step(-1)
 $('seaNext').onclick=()=>step(1)
 leftRight(camera,step)
 leftRight(mail,step)
 swipe(lcd,step)
 swipe(paper,step)
 showViewfinder(false)
}
