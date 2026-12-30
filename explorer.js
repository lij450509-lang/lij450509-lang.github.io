// My Computer is independent from the portfolio reader. All drives are fictional.
window.explorerApp=(()=>{
 const win=$('explorer'),body=$('driveBody'),path=$('drivePath'),back=$('driveBack')
 const toast=$('badgeToast')
 const drafts=[
  ['掌机','draft-handheld.png','最早想把作品做成游戏卡带。后来发现，访客来找简历，得先猜按哪颗键。'],
  ['千禧年摄像机','draft-camera.png','试过从取景框里翻看项目。拍照很有感觉，可长长的设计稿塞进小屏幕，读起来就费劲了。'],
  ['扭蛋机','draft-capsules.png','不知道下一颗会掉出什么，很适合拆礼物。至于看哪个项目，还是让你自己选。'],
  ['黑底老电脑','draft-crt.png','这台电脑上的污渍，我特意留了下来。它看起来像真的陪谁熬过好几个改稿的夜晚。'],
  ['像素蓝天','', '把黑底换成蓝天，云就有地方飘了。再往下滚动，就能钻进这台电脑。']
 ]
 const files=[
  ['最终版','存下这个名字的时候，我是真心的。'],
  ['最终版2','「就改一个小地方。」于是有了第二个文件夹。'],
  ['最终版_真的不改了','最后一次移动按钮。往左 1px。'],
  ['最终版_领导确认','收到回复了！「可以把之前那几版放一起看看吗？」'],
  ['还是用第一版吧','按钮往右 1px。欢迎回到起点。'],
  ['新建文本文档.txt','给明天的自己：第一版千万别删。']
 ]
 const badges=[
  ['boot','初次开机','第一次进入桌面'],
  ['pixel','次元穿越者','在「关于我」里点一下海边的照片'],
  ['gift','幸运访客','拆开桌面上的小礼物'],
  ['trash','烦恼清零','打开回收站，把不开心交给它'],
  ['brain','进程管理员','在「脑内进程」里试着结束一个进程'],
  ['wall','桌面美化大师','换一张壁纸并应用到桌面'],
  ['snake','贪吃蛇玩家','玩一局贪吃蛇，吃到第一颗苹果'],
  ['works','深度探索者','浏览作品集里的 '+(pages.length-3)+' 个设计章节'],
  ['contact','保持联系','在「建立连接」里复制微信或邮箱']
 ]
 const drives={C:'设计师的硬盘',D:'灵感回收计划',E:'访客存档',F:'神秘磁盘'}
 const names=['我的电脑',...Object.entries(drives).map(([key,title])=>title+' ('+key+':)')]
 names.forEach((name,i)=>path.add(new Option(name,['','C','D','E','F'][i])))

 // Small, hand-drawn 24 px icons. Keep the same silhouettes for greyed badges.
 const chassis=`<path fill="#18172b" d="M5 5h14v2h1v2h1v2h1v2h1v8H1v-8h1v-2h1V9h1V7h1z"/>
 <path fill="#b7bfd1" d="M6 6h12v2h1v2h1v2h1v2H3v-2h1v-2h1V8h1zM2 15h20v5H2z"/>
 <path fill="white" d="M6 6h12v1H7v1H6v2H5v2H4v2H3v-2h1v-2h1V8h1zM2 15h20v1H3v4H2z"/>
 <path fill="#60677d" d="M17 7h1v1h1v2h1v2h1v2h-3v-3h-1zM3 19h18v-3h1v4H3z"/>
 <path d="M4 17h11v1H4zm13 0h3v2h-3z"/><path fill="#6dff3c" d="M17 17h3v1h-3z"/>`
 const icons={
 C:chassis+`<path fill="#373557" d="M8 8h8v4H8z"/><path fill="#faf7de" d="M8 8h7v3H8z"/><path fill="#374ae6" d="M9 9h4v1H9z"/>`,
 D:chassis+`<path fill="#191833" d="M12 1h7v1h2v2h2v2h1v7h-1v2h-2v2h-2v1h-7v-1h-2v-2H8v-2H7V6h1V4h2V2h2z"/><path fill="#bfcfff" d="M12 2h7v1h2v2h1v2h1v5h-1v2h-1v2h-3v1h-5v-1h-3v-2H9v-2H8V7h1V5h1V3h2z"/><path fill="#ff79ab" d="M9 6h4v2h3v2H8V7h1zm7 4h5v2h1v2h-3v-2h-3z"/><path fill="#fff89c" d="M8 10h7v1h-3v2H9v-1H8zm8 0h7v2h-7z"/><path fill="#6ed7e0" d="M14 2h4v4h-1v3h-2V6h-1zm0 10h3v5h-4v-3h1z"/><path d="M14 7h3v1h1v3h-1v1h-3v-1h-1V8h1z"/><path fill="white" d="M14 8h3v3h-3zm4-4h2v2h-2z"/>`,
 E:`<path d="M2 2h17v1h1v1h1v1h1v17H2z"/><path fill="#333ec3" d="M3 3h16v2h2v16H3z"/><path fill="#787fff" d="M3 3h2v17H3z"/><path fill="#191475" d="M19 6h2v15H4v-2h15z"/><path d="M6 3h11v7H6zm-1 9h14v9H5z"/><path fill="#b3bdcb" d="M7 3h9v6H7z"/><path d="M12 3h3v5h-3z"/><path fill="#fffde7" d="M6 13h12v8H6zM7 3h1v6H7z"/><path fill="#eb4855" d="M6 13h12v2H6z"/><path fill="#8a95b1" d="M8 16h8v1H8zm0 2h8v1H8z"/>`,
 F:`<path d="M7 10V5h1V3h2V2h5v1h2v2h1v5h3v12H4V10z"/><path fill="#969db0" d="M8 10V5h1V4h2V3h4v1h1v1h1v5h-2V6h-1V5h-3v1h-1v4z"/><path fill="white" d="M9 5h1V4h4v1h-4v1H9zM8 6h1v3H8z"/><path fill="#c77614" d="M5 11h15v10H5z"/><path fill="#ffca24" d="M5 11h13v8H5z"/><path fill="#fff4a3" d="M5 11h14v1H6v7H5z"/><path d="M11 13h3v1h1v2h-1v3h-3v-3h-1v-2h1z"/>`,
 boot:`<path d="M3 2h18v15h-6v2h4v3H5v-3h4v-2H3z"/><path fill="#b2b3ad" d="M4 3h16v13H4zm6 14h4v3h4v1H6v-1h4z"/><path fill="#ffffeb" d="M4 3h16v1H5v12H4z"/><path d="M6 5h12v9H6z"/><path fill="#2354df" d="M7 6h10v7H7z"/><path fill="#7ad6ff" d="M8 7h4v1h-2v2H8z"/><path fill="#67ff11" d="M16 15h2v1h-2z"/>`,
 pixel:`<path d="M10 1h4v2h1v3h1v2h3v1h4v4h-3v1h-3v2h-1v2h-1v3h-5v-2H9v-3H7v-2H5v-1H1V9h4V8h3V6h1V3h1z"/><path fill="#a064ff" d="M11 3h2v3h1v2h2v2h5v2h-5v1h-2v3h-1v3h-2v-3h-1v-3H8v-1H3v-2h5V9h2V6h1z"/><path fill="#ffdbfc" d="M11 7h1v3h2v1h-3v2h-1v-2H8v-1h3z"/><path fill="#4423b4" d="M19 2h2v2h2v1h-2v2h-2V5h-2V4h2zM4 16h2v2h2v1H6v2H4v-2H2v-1h2z"/>`,
 gift:$('gift').querySelector('svg').innerHTML,
 trash:`<path d="M7 2h10v2h3v3h2v10h-2v3h-3v2H7v-2H4v-3H2V7h2V4h3z"/><path fill="#ffcc24" d="M7 3h10v2h3v3h1v8h-2v3h-3v2H8v-2H5v-3H3V8h2V5h2z"/><path fill="#fff793" d="M7 4h8v1H7v2H5V5h2z"/><path d="M7 8h2v4H7zm8 0h2v4h-2zm-9 6h2v2h8v-2h2v2h-2v2H8v-2H6z"/>`,
 brain:`<path d="M4 4h16v16H4zM6 1h2v22H6zm5 0h2v22h-2zm5 0h2v22h-2zM1 6h22v2H1zm0 5h22v2H1zm0 5h22v2H1z"/><path fill="#0c7048" d="M5 5h14v14H5z"/><path fill="#64df8e" d="M5 5h13v1H6v12H5z"/><path d="M8 8h8v8H8z"/><path fill="#95fc54" d="M9 9h6v6H9z"/>`,
 wall:`<path d="M1 3h22v18H1z"/><path fill="#ffe0a1" d="M2 4h20v16H2z"/><path fill="#4296fa" d="M3 5h18v14H3z"/><path fill="#ffeb47" d="M15 7h4v4h-4z"/><path fill="#186146" d="M4 16h2v-2h2v-2h2v-2h3v2h2v2h2v2h4v3H3v-3z"/><path fill="#7bea4c" d="M3 16h3v-2h2v-2h2v-2h2v3h-2v2H8v2H3z"/>`,
 snake:`<path d="M9 5h5V2h6v3h-3v2h4v2h1v7h-2v3h-2v2H6v-2H4v-3H2V9h1V7h3V6h3z"/><path fill="#30bc44" d="M15 3h4v1h-3v2h-1z"/><path fill="#ff3352" d="M4 8h3V7h3v1h4V7h4v1h2v2h1v6h-2v2h-2v2H7v-2H5v-2H3v-6h1z"/><path fill="#ffb6ae" d="M5 10h2V9h2v2H7v3H5z"/>`,
 works:document.querySelector('[data-action=projects] svg').innerHTML,
 contact:`<path d="M1 5h22v15H1z"/><path fill="#f9f6dd" d="M2 6h20v13H2z"/><path fill="#236ec7" d="M2 6h3v2h3v2h8V8h3V6h3v2h-2v2h-3v2H7v-2H4V8H2z"/><path fill="#f94f70" d="M8 11h3v1h2v-1h3v4h-2v2h-1v1h-2v-1h-1v-2H8z"/>`,
 note:`<path d="M4 1h12v2h2v2h2v18H4z"/><path fill="#fff" d="M5 2h10v5h4v15H5z"/><path fill="#bac9e3" d="M16 4h1v1h1v1h-2zM7 9h10v1H7zm0 3h10v1H7zm0 3h10v1H7zm0 3h7v1H7z"/>`
 }
 function icon(key){
  return `<svg aria-hidden="true" viewBox="0 0 ${key==='works'?'32 32':'24 24'}" shape-rendering="crispEdges">${icons[key]}</svg>`
 }

 const storageKey='jz98.visitor.v1'
 let stored={},local=true
 try{stored=JSON.parse(localStorage.getItem(storageKey))||{}}catch{local=false}
 const earned=new Set(badges.filter(([key])=>Array.isArray(stored.earned)&&stored.earned.includes(key)).map(([key])=>key))
 const projects=pages.map((_,i)=>i).slice(3)
 // Earlier saves used the visual works' original page numbers.
 const visits=Array.isArray(stored.viewed)?stored.viewed:[]
 const viewed=new Set(visits.map(i=>!stored.schema&&i>=chatPage?i+1:i).filter(i=>projects.includes(i)))
 const ticket=/^\d{6}$/.test(String(stored.ticket))?String(stored.ticket):String(Math.floor(Math.random()*900000)+100000)
 const today=()=>new Date().toLocaleDateString('sv-SE')
 let completed=/^\d{4}-\d\d-\d\d$/.test(stored.completed)?stored.completed:today()
 const unlocked=()=>earned.size===badges.length
 const score=()=>earned.size+' / '+badges.length
 let toastTimer
 function save(){
  try{
   localStorage.setItem(storageKey,JSON.stringify({schema:2,earned:[...earned],viewed:[...viewed],ticket,completed}))
  }catch{local=false}
 }
 function earn(key){
  if(earned.has(key))return
  earned.add(key)
  if(unlocked())completed=today()
  save()
  const name=badges.find(b=>b[0]===key)[1]
  toast.innerHTML=icon(key)+`<div><b>解锁成就 · ${name}</b><small>${unlocked()?'已集齐！去「我的电脑」打开 F 盘':'我的电脑 › 访客存档　'+score()}</small></div>`
  toast.hidden=false
  if(toast.showPopover&&!toast.matches(':popover-open'))toast.showPopover()
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>{
   if(toast.hidePopover&&toast.matches(':popover-open'))toast.hidePopover()
   toast.hidden=true
  },unlocked()?4000:2400)
 }
 function visit(i){
  if(!projects.includes(i)||viewed.has(i))return
  viewed.add(i)
  if(viewed.size===projects.length)earn('works')
  else save()
 }

 let drive='',cleaned=false,cleanTimer,draft=0,selectedFile=0,chosen='boot'
 function meter(value){
  return `<div class="meter" aria-hidden="true"><i style="width:${value}%"></i></div>`
 }
 function status(count,info){
  $('driveCount').textContent=count
  $('driveInfo').textContent=info
 }
 function side(key,title,info){
  return `<aside>${icon(key)}<h2>${title}</h2><div class="jzRule"></div>${info}</aside>`
 }
 function goTo(key){
  clearTimeout(cleanTimer)
  drive=key
  path.value=key
  $('driveTitle').textContent=key?path.selectedOptions[0].textContent:'我的电脑'
  back.lastChild.textContent=key?'返回':'桌面'
  body.dataset.drive=key
  win.classList.remove('largeDraft')
  const show={'':home,C:disk,D:gallery,E:collection,F:reward}
  show[key]()
  body.scrollTop=0
  if(win.open)body.focus({preventScroll:true})
 }
 function home(){
  const summary={
   C:cleaned?'已腾出一个周末':'已用 98% · 空间不足',
   D:drafts.length+' 张首页设计原稿',
   E:'已收集 '+score()+' 枚徽章',
   F:unlocked()?'已解锁 · 领取纪念卡':'未解锁 · 需要 9 枚徽章'
  }
  body.innerHTML=side('boot','我的电脑',
    '<p>欢迎来到我的电脑！</p><p>'+(cleaned?'这周末终于可以去看海了。':'C 盘又快满了，能帮我清理一下吗？')+'</p>')+
    `<div class="drives">${Object.entries(drives).map(([k,title])=>
    `<button data-drive="${k}">${icon(k==='F'&&unlocked()?'gift':k)}
    <span><b>${title} (${k}:)</b><small>${summary[k]}</small></span></button>`).join('')}</div>`
  body.querySelectorAll('[data-drive]').forEach(btn=>btn.onclick=()=>goTo(btn.dataset.drive))
  status('4 个对象','单击打开磁盘')
 }
 function disk(){
  body.innerHTML=side('C','设计师的硬盘',
   `<p>${cleaned?'已用 36%':'已用 98% · 空间不足'}</p>${meter(cleaned?36:98)}
    <p>${cleaned?'周末已恢复。':'大部分空间都被「最终版」占用了。'}</p><button class="gray" id="cleanDisk">${cleaned?'恢复改稿':'清理磁盘'}</button>`)+
   `<section class="fileArea"><div class="fileGrid">${files.map(([label],i)=>
    `<button data-file="${i}" ${cleaned&&i>0&&i<5?'hidden':''}>${icon(i===5?'note':'works')}<span>${label}</span></button>`).join('')}</div>
    <div class="filePreview" role="status"></div></section>`
  const buttons=[...body.querySelectorAll('[data-file]')]
  const preview=body.querySelector('.filePreview')
  function select(i){
   selectedFile=i
   buttons.forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
   preview.innerHTML=`<b>${files[i][0]}</b><p>${files[i][1]}</p>`
  }
  buttons.forEach((b,i)=>b.onclick=()=>select(i))
  status(cleaned?'2 个对象':'6 个对象','单击文件查看改稿记录')
  select(selectedFile)
  if(cleaned)preview.innerHTML='<b>磁盘清理完成</b><p>已删除 128 个废弃方案，释放了一个愉快的周末。</p>'
  $('cleanDisk').onclick=()=>{
   selectedFile=0
   if(cleaned){cleaned=false;disk();return}
   $('cleanDisk').disabled=true
   buttons.forEach(b=>b.disabled=true)
   preview.innerHTML='<b>正在清理废弃方案…</b>'+meter(100)
   status('模拟清理','保留第一版和备忘录')
   cleanTimer=setTimeout(()=>{cleaned=true;disk();$('cleanDisk').focus({preventScroll:true})},reduce.matches?0:850)
  }
 }
 function gallery(){
  body.innerHTML=`<section class="gallery">
   <button id="expandDraft" aria-label="放大原稿"><img id="draftImage" alt=""></button>
   <div class="draftNotes"><b id="draftName"></b><p id="draftText"></p></div>
   <div class="draftSteps"><button class="gray" id="draftPrev" aria-label="上一张">◀</button>
   ${drafts.map(([name],i)=>`<button data-frame="${i}">${name}</button>`).join('')}
   <button class="gray" id="draftNext" aria-label="下一张">▶</button></div></section>`
  $('draftPrev').onclick=()=>showDraft(draft-1)
  $('draftNext').onclick=()=>showDraft(draft+1)
  body.querySelectorAll('[data-frame]').forEach(b=>b.onclick=()=>showDraft(+b.dataset.frame))
  $('expandDraft').onclick=()=>{
   win.classList.toggle('largeDraft')
   showDraft(draft)
  }
  showDraft(draft)
 }
 function showDraft(index){
  draft=(index+drafts.length)%drafts.length
  const [name,src,note]=drafts[draft]
  $('draftImage').src=src||pc.src
  $('draftImage').alt=name+' · 首页概念稿'
  $('draftName').textContent='0'+(draft+1)+' / '+name
  $('draftText').textContent=note
  const large=win.classList.contains('largeDraft')
  $('expandDraft').setAttribute('aria-label',large?'缩小原稿':'放大原稿')
  body.querySelectorAll('[data-frame]').forEach((b,i)=>b.setAttribute('aria-pressed',i===draft))
  status((draft+1)+' / '+drafts.length,large?'单击图片缩小 · 方向键切换':'单击图片放大 · 方向键切换')
 }
 function collection(){
  body.innerHTML=side('E','访客存档',`<p>已收集 <b>${score()}</b> 枚</p>${meter(100*earned.size/badges.length)}
   <p>${unlocked()?'集齐啦！有一份礼物等你签收。':'点灰色徽章查看线索。集齐后就能打开 F 盘。'}</p>
   ${unlocked()?'<button class="gray" id="claimCard">打开 F 盘</button>':''}`)+
   `<section class="fileArea"><div class="fileGrid badgeGrid">${badges.map(([key,name])=>`<button data-badge="${key}" class="${earned.has(key)?'earned':'locked'}" aria-label="${name}，${earned.has(key)?'已解锁':'未解锁'}">${icon(key)}<span>${name}</span></button>`).join('')}</div>
   <div class="filePreview badgeHint" aria-live="polite"></div></section>`
  status('存档 #'+ticket,local?'进度保存在当前浏览器':'进度仅在本次访问有效')
  const buttons=body.querySelectorAll('[data-badge]')
  function selectBadge(key){
   chosen=key
   buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.badge===key))
   const [,name,hint]=badges.find(b=>b[0]===key)
   const progress=key==='works'?'（'+viewed.size+'/'+projects.length+'）':''
   body.querySelector('.badgeHint').innerHTML=`<div><b>${name} · ${earned.has(key)?'已解锁':'未解锁'}</b><p>${hint}${progress}</p></div>
    ${earned.has(key)?'':'<button id="tryBadge" class="gray">去看看</button>'}`
   if($('tryBadge'))$('tryBadge').onclick=()=>launch(key)
  }
  buttons.forEach(b=>b.onclick=()=>selectBadge(b.dataset.badge))
  if($('claimCard'))$('claimCard').onclick=()=>goTo('F')
  selectBadge(chosen)
 }
 // Shortcuts only navigate. The visitor still performs the actual action.
 function launch(key){
  win.close()
  if(key==='snake')startGame()
  else if(key==='works'){
   openReader()
   readPage(projects.find(i=>!viewed.has(i)))
  }else if(['pixel','contact','brain'].includes(key)){
   openProperties()
   pickTab({pixel:0,contact:3,brain:2}[key])
  }else action(key)
 }
 function reward(){
  if(!unlocked()){
   body.innerHTML=`<section class="mystery">${icon('F')}<h2>磁盘尚未解锁</h2>
    <p>请插入集齐 9 枚徽章的访客存档。</p><p>还差 ${badges.length-earned.size} 枚，就能带走一张像素纪念卡。</p>
    <button class="gray" id="checkSave">查看访客存档</button></section>`
   $('checkSave').onclick=()=>goTo('E')
   status('访问受限','已收集 '+score()+' 枚徽章')
   return
  }
  body.innerHTML=`<section class="mystery"><canvas width="1024" height="640" id="postcard" aria-label="JZ98 海边像素纪念卡"></canvas>
   <p>谢谢你逛完我的世界。送你一片随时能去的海。</p>
   <a class="raised" id="saveCard" download="JZ98-${ticket}.png">保存纪念卡 ↓</a></section>`
  status('1 个对象','访客纪念卡.png　1024 × 640')
  const original=document.createElement('canvas')
  original.width=256;original.height=160
  coast(original,2)
  const canvas=$('postcard'),c=canvas.getContext('2d')
  c.imageSmoothingEnabled=false
  c.drawImage(original,0,0,canvas.width,canvas.height)
  c.fillStyle='#171542'
  c.fillRect(0,532,1024,108)
  c.fillStyle='#fffad5'
  c.font='bold 32px monospace'
  c.fillText('PLAYER #'+ticket+'   /   09 OF 09',38,598)
  c.textAlign='right'
  c.fillText(completed,986,598)
  const glyphs={...letters,'9':[30,51,51,31,3,6,28],'8':[30,51,51,30,51,51,30]}
  for(const edge of [6,0]){
   c.fillStyle=edge?'#241950':'#fffad5'
   ;[...'JZ98'].forEach((ch,i)=>glyphs[ch].forEach((row,y)=>{
    for(let x=0;x<6;x++)if(row&(32>>x))c.fillRect(361+i*78+x*11+edge,60+y*11+edge,11,11)
   }))
  }
  $('saveCard').href=canvas.toDataURL('image/png')
 }
 function up(){
  if(win.classList.contains('largeDraft'))$('expandDraft').click()
  else if(drive)goTo('')
  else win.close()
 }
 path.onchange=()=>goTo(path.value)
 $('driveClose').onclick=()=>win.close()
 back.onclick=up
 win.onclose=()=>clearTimeout(cleanTimer)
 win.oncancel=e=>{
  if(win.classList.contains('largeDraft')){e.preventDefault();up()}
 }
 win.onkeydown=e=>{
  if(e.target===path||e.altKey||e.ctrlKey||e.metaKey)return
  if(e.key==='Backspace'){e.preventDefault();up()}
  if(drive==='D'&&['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault()
   showDraft(draft+(e.key==='ArrowRight'?1:-1))
  }
 }
 function open(){
  detail.hidden=true
  goTo('')
  win.showModal()
  body.focus({preventScroll:true})
 }
 if(!desk.inert)earn('boot')
 return {open,earn,visit,progress:()=>({count:viewed.size,total:projects.length})}
})()
