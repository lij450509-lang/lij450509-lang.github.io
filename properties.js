const props=$('properties')
const propsTabs=[...props.querySelectorAll('[role=tab]')]
const propsPanels=[...props.querySelectorAll('section')]
function openProperties(){
 cancelAnimationFrame(faceFrame)
 pixelMode=false
 face.hidden=true
 setIdentity(false)
 props.showModal()
 pickTab(0)
}
function pickTab(i){
 propsTabs.forEach((b,n)=>{
  b.setAttribute('aria-selected',n===i)
  b.tabIndex=n===i?0:-1
  propsPanels[n].hidden=n!==i
 })
 propsTabs[i].focus({preventScroll:true})
 props.scrollTop=0
 if(i===1)selectSkill(activeSkill)
 syncBrain(i===2)
 if(i===3)$('copyResult').textContent=''
}
propsTabs.forEach((b,i)=>{
 b.id='propTab'+i
 propsPanels[i].id='propPanel'+i
 b.setAttribute('aria-controls',propsPanels[i].id)
 propsPanels[i].setAttribute('aria-labelledby',b.id)
 b.onclick=()=>pickTab(i)
 b.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault()
   pickTab((i+(e.key==='ArrowLeft'?propsTabs.length-1:1))%propsTabs.length)
  }
 }
})
$('propClose').onclick=()=>props.close()
const face=$('portrait'),photo=$('seaside'),faceButton=$('changeFace')
let pixelMode=false,faceFrame
function drawSeaside(target=face){
 target.width=56;target.height=64
 const c=target.getContext('2d')
 const dark='#151529',hair='#292338',coat='#303145',light='#535269',sand='#f0cd91',cream='#fff3cf'
 function r(x,y,w,h,color=dark){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function star(x,y){r(x-1,y,3,1,cream);r(x,y-2,1,5,cream)}
 r(0,0,56,64,'#589bdf');r(0,8,56,15,'#81c5ef');r(0,15,56,6,'#b1e4f8')
 r(0,21,56,10,'#3674aa');r(0,25,56,5,'#459ccc');r(0,29,56,2,'#99e6ee')
 r(0,31,56,33,sand);r(0,51,56,13,'#af8b71')
 for(let i=0;i<42;i++)r(i*17%56,22+i*3%8,1+i%4,1,i%3?'#83cfee':cream)
 for(let i=0;i<30;i++)r(i*13%56,33+i*7%18,2,1,'#d8a466')
 r(0,13,14,2,cream);r(2,11,8,2,cream);r(4,10,4,1,cream)
 r(43,7,13,2,cream);r(47,5,7,2,cream)
 star(12,5);star(48,17)
 // Puffer jacket and jeans
 r(13,36,31,24);r(19,32,20,7);r(10,40,37,13);r(7,43,9,8);r(45,43,5,13)
 r(14,38,29,19,coat);r(39,39,7,12,light);r(43,43,5,11,coat)
 r(40,47,9,2);r(41,53,8,2);r(16,51,12,3);r(16,44,9,2)
 r(12,59,30,5);r(7,61,28,3);r(11,62,26,2,'#536c91');r(17,60,13,2,'#7396b8')
 // Windswept hair, sunglasses and face
 r(20,16,18,17);r(22,13,14,5);r(25,12,7,2);r(36,20,4,14)
 r(22,17,14,10,hair);r(24,15,8,1,light);r(32,17,3,3,light)
 r(21,21,11,10,'#d48562');r(22,20,8,10,'#ffbc86');r(24,18,4,3,'#ffbc86')
 r(19,22,14,2);r(20,23,4,4);r(25,23,6,4);r(21,23,2,1,'#8494b6');r(26,23,3,1,'#8494b6')
 r(28,28,2,1,'#f68275');r(31,20,3,2,hair)
 // Checked scarf
 function plaid(x,y,w,h){
  r(x-1,y-1,w+2,h+2)
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const a=(i+j+2)%10<4,b=(i-j+40)%10<4
   r(x+i,y+j,1,1,a&&b?cream:a||b?'#aaa69e':dark)
  }
 }
 plaid(30,31,11,10);plaid(28,39,9,22);plaid(24,32,12,7)
 // Raised sleeve, fingers and takeaway cup
 r(9,38,12,11);r(12,35,10,6);r(8,43,10,7,coat);r(11,40,8,6,light)
 r(12,39,7,4,coat);r(14,35,6,3,'#ee986f')
 for(let j=0;j<10;j++){
  const x=19-Math.floor(j/3)
  r(x-1,28+j,9,1);r(x,28+j,7,1,cream);r(x+5,28+j,2,1,'#dfc698')
 }
 r(18,27,10,2);r(19,27,8,1,'#fff');r(16,31,5,2,'#ffbf90');r(15,33,5,2,'#ef926c')
 star(8,24);star(45,35)
}
drawSeaside($('tocPortrait'))
drawSeaside($('profilePortrait'))
const identitySpecs=[
 [
  ['双核处理器','一核想「好看吗」，一核问「好用吗」'],
  ['默认快捷键','Ctrl + Z，给犹豫的人留条退路'],
  ['后台常驻','替第一次来的用户走一遍流程'],
  ['充电方式','一杯咖啡，外加一片海']
 ],
 [
  ['初始装备','墨镜 × 1，自动过滤视觉噪声'],
  ['被动技能','发现 1px 偏差，围巾就会震动'],
  ['补给道具','热咖啡 × 1，灵感值 +30'],
  ['隐藏任务','去回收站，清空今天的不开心']
 ]
]
function setIdentity(pixel){
 faceButton.setAttribute('aria-pressed',pixel)
 $('faceTip').textContent=pixel?'返回现实世界':'进入像素世界'
 $('configTitle').textContent=pixel?'角色配置 · PLAYER 01':'系统配置 · JZ / 98'
 $('identityConfig').replaceChildren(...identitySpecs[Number(pixel)].flatMap(([key,value])=>{
  const term=document.createElement('dt'),desc=document.createElement('dd')
  term.textContent=key
  desc.textContent=value
  return [term,desc]
 }))
 $('identityTag').textContent=pixel?'JZ / 98':'JZ DESIGN'
 $('identityName').textContent=pixel?'JZ.EXE':'关于我'
 $('identityRole').textContent=pixel?'PLAYER 01':'UX Designer'
 $('level').textContent=pixel?'LV.7':'7 年设计经验'
 $('mood').textContent=pixel?'系统已连接，欢迎访问！':'你好，很高兴认识你！'
}
faceButton.onclick=()=>{
 cancelAnimationFrame(faceFrame)
 pixelMode=!pixelMode
 if(pixelMode)window.explorerApp.earn('pixel')
 setIdentity(pixelMode)
 const start=performance.now()
 function transition(now){
  const t=reduce.matches||!photo.naturalWidth?1:Math.min(1,(now-start)/330)
  face.hidden=false
  if(t===1){
   if(pixelMode)drawSeaside()
   else face.hidden=true
   return
  }
  const step=Math.round(2+24*(pixelMode?1-t:t)**2)
  face.width=step*7;face.height=step*8
  const h=photo.naturalWidth*8/7
  face.getContext('2d').drawImage(photo,0,(photo.naturalHeight-h)*.58,photo.naturalWidth,h,0,0,face.width,face.height)
  faceFrame=requestAnimationFrame(transition)
 }
 faceFrame=requestAnimationFrame(transition)
}
const skills=[
 ['UX 设计','交互流程 · 信息架构','小红书 · 引擎架构平台','我梳理了平台功能的搭建流程，重新组织页面信息和操作顺序，让用户能沿用熟悉的操作习惯。'],
 ['Figma','自动布局 · 组件变体','设计系统 · 50 多个基础组件','我用 Auto Layout 和 Variants 管理组件的布局与状态，把反复出现的交互整理进组件库，减少设计和开发的重复工作。'],
 ['AI 应用','Agent 体验 · AI 辅助开发','Agent Workspace · 多角色协作','我设计了共享工作区，让产品、设计和前端一起搭建 Agent。设计过程中，我也用 AI 编程工具把交互想法做成可操作的原型。'],
 ['Coding','前端原型 · Git · 部署','从设计稿到可运行的网页','我用 Cursor 编写前端代码，在本地运行和验证交互，再用 Git 管理版本。评审时，团队可以直接操作原型，检查页面状态和流程。']
]
let activeSkill=0
const viewedSkills=new Set()
skills.forEach(([name,summary],i)=>{
 const button=document.createElement('button')
 button.innerHTML='<b>'+name+'</b><span>'+summary+'</span><span aria-hidden="true">›</span>'
 button.onclick=()=>selectSkill(i)
 $('skills').append(button)
})
function selectSkill(i){
 activeSkill=i
 viewedSkills.add(i)
 Array.from($('skills').children).forEach((button,n)=>button.setAttribute('aria-pressed',n===i))
 $('practice').querySelector('strong').textContent=skills[i][2]
 $('practice').querySelector('p').textContent=skills[i][3]
 $('skillCount').textContent='已查看 '+viewedSkills.size+' / '+skills.length
 $('readMeter').style.width=(100*viewedSkills.size/skills.length)+'%'
}
const themes=['经典青绿','晴日海岸','橘子落日','月光航线']
let selectedWall=2,appliedWall=0
function previewWall(index){
 selectedWall=index
 coast($('wallPreview'),index)
 Array.from($('wallChoices').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
 $('wallStatus').textContent='当前桌面：'+themes[appliedWall]
}
themes.forEach((name,i)=>{
 const b=document.createElement('button')
 b.textContent=name
 b.onclick=()=>previewWall(i)
 $('wallChoices').append(b)
})
function setDesktopWall(index){
 if(appliedWall!==index)window.explorerApp.earn('wall')
 appliedWall=index
 const canvas=$('wallpaper')
 canvas.hidden=!appliedWall
 if(appliedWall)coast(canvas,appliedWall)
}
function applyWall(){
 setDesktopWall(selectedWall)
 $('wallDialog').close()
}
$('propOK').onclick=()=>props.close()
$('wallApply').onclick=applyWall
$('wallClose').onclick=$('wallCancel').onclick=()=>$('wallDialog').close()
function openWall(){
 previewWall(appliedWall)
 $('wallDialog').showModal()
}
const desktopMenu=$('desktopMenu')
function dismissDesktopMenu(){
 if(desktopMenu.matches(':popover-open'))desktopMenu.hidePopover()
}
desk.addEventListener('contextmenu',e=>{
 if(desk.inert||!(e.target===desk||e.target===$('shortcuts')))return
 e.preventDefault()
 menu.hidden=true
 dismissDesktopMenu()
 desktopMenu.showPopover()
 desktopMenu.style.left=Math.max(0,Math.min(e.clientX,innerWidth-desktopMenu.offsetWidth-4))+'px'
 desktopMenu.style.top=Math.max(0,Math.min(e.clientY,innerHeight-desktopMenu.offsetHeight-4))+'px'
 desktopMenu.firstElementChild.focus({preventScroll:true})
})
desktopMenu.addEventListener('click',dismissDesktopMenu)
window.addEventListener('scroll',dismissDesktopMenu)
window.addEventListener('resize',dismissDesktopMenu)
props.addEventListener('copy',e=>{
 const field=e.target
 if(field.matches('label input')&&field.selectionEnd-field.selectionStart===field.value.length)window.explorerApp.earn('contact')
})
props.querySelectorAll('label button').forEach(b=>b.onclick=async()=>{
 const input=b.previousElementSibling
 try{
  await navigator.clipboard.writeText(input.value)
  window.explorerApp.earn('contact')
  $('copyResult').textContent=b.textContent.slice(2)+'已复制。'
 }catch{
  input.focus();input.select()
  $('copyResult').textContent='已选中，请按 ⌘C 或 Ctrl+C 复制。'
 }
})

// A fictional task manager. Values only describe the five thoughts below.
const thoughts=[
 ['思考用户体验',32,'运行中','这个按钮，第一次来的人找得到吗？','无法结束','有人点了「结束进程」。我得先想想，万一点错了怎么撤销？','保留撤销'],
 ['探索 AI 新玩法',25,'实验中','这个想法能不能先做个 Demo？','已创建新任务','刚准备关掉 AI，就想到了一个新问题：能不能让 AI 帮我关掉 AI？','下次再研究'],
 ['审美系统',20,'常驻','正在检查颜色、间距和字重。','拒绝访问','无法结束「审美系统.exe」。这是核心服务，关闭后所有标题都会变成七彩艺术字。','保留审美'],
 ['纠结 1px',13,'对齐中','左移一像素，还是右移一像素？','进程已重启','刚刚关掉了。然后发现这个弹窗偏了 1px，又自动启动了。','就这样吧'],
 ['想去海边',10,'摸鱼中','海风、墨镜，还有一杯咖啡。','已转入后台','海浪声已调至静音。下次闻到咖啡香时，将自动恢复。','继续吹风']
]
const brainRows=thoughts.map(([name,cpu,state],i)=>{
 const btn=document.createElement('button')
 btn.className='brainRow'
 btn.innerHTML='<span>'+name+'.exe</span><span>'+cpu+'%</span><span>'+state+'</span>'
 btn.onclick=()=>pickThought(i)
 $('brainList').append(btn)
 return btn
})
let thoughtIndex=2,brainTimer
function pickThought(i){
 thoughtIndex=i
 brainRows.forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
 $('thought').textContent=thoughts[i][3]
}
const activity=Array.from({length:40},(_,n)=>Math.round(20+8*Math.sin(n)+5*Math.cos(n*2.3)))
function updateBrain(){
 const loads=thoughts.map(t=>t[1])
 for(let i=0;i<4;i+=2){
  const d=Math.floor(Math.random()*7)-3
  loads[i]+=d;loads[i+1]-=d
 }
 brainRows.forEach((b,i)=>b.children[1].textContent=loads[i]+'%')
 activity.shift()
 activity.push(19+3*(loads[0]-32)+2*(loads[2]-20))
 const g=$('cpuGraph').getContext('2d')
 g.fillStyle='#001609';g.fillRect(0,0,160,40)
 g.fillStyle='#07512d'
 for(let x=0;x<160;x+=8)g.fillRect(x,0,1,40)
 for(let y=0;y<40;y+=8)g.fillRect(0,y,160,1)
 g.fillStyle='#57ff71'
 activity.forEach((v,i)=>{
  const last=activity[i-1]??v
  g.fillRect(i*4,Math.min(v,last),1,Math.abs(v-last)+1)
  g.fillRect(i*4,v,4,1)
 })
}
function syncBrain(on){
 clearInterval(brainTimer)
 if(!on)return
 pickThought(thoughtIndex)
 updateBrain()
 if(!reduce.matches)brainTimer=setInterval(updateBrain,1450)
}
props.addEventListener('close',()=>syncBrain(false))
$('endTask').onclick=()=>{
 const [, , , ,title,message,ok]=thoughts[thoughtIndex]
 $('brainTitle').textContent=title
 $('brainMessage').textContent=message
 $('brainOK').textContent=ok
 $('brainAlert').showModal()
 window.explorerApp.earn('brain')
 $('brainOK').focus({preventScroll:true})
}
$('brainOK').onclick=$('brainClose').onclick=()=>$('brainAlert').close()
