const pageFiles=['pages/01.jpg','pages/02.jpg','pages/03.jpg',null,null,null,'pages/06.jpg','pages/07.jpg','pages/08.jpg','pages/09.jpg','pages/10.jpg']
const reader=$('reader'),paper=$('paper'),pageImage=$('pageImage'),toc=$('toc'),jump=$('jump')
const pages=['作品集封面','个人简历','工作经验','Agent Workspace','边逛边聊-博物馆看展app','AI 对话组件库','云知道 · 产品推广落地页','品牌与活动海报','节日插画','云与科技','深圳主题插画']
const groups={0:'个人档案',3:'体验设计',5:'设计系统',6:'视觉设计'}
const chatPage=pages.indexOf('AI 对话组件库')
const museumPage=pages.indexOf('边逛边聊-博物馆看展app')
const museum=$('museumCase')
const agentBands=[["pages/agent-1.webp",3200,1855],["pages/agent-2.webp",3200,2785],["pages/agent-3.webp",3200,2610],["pages/agent-4.webp",3200,1905],["pages/agent-5.webp",3200,2915],["pages/agent-6.webp",3200,3070]]
// Observe the scrolling pane, not the whole (transformed) desktop.
function imageQueue(root, margin) {
  const load = img => {
    img.src = img.dataset.src
    delete img.dataset.src
  }
  if (!window.IntersectionObserver) return load
  const queue = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      queue.unobserve(entry.target)
      load(entry.target)
    }
  }, {root, rootMargin: margin})
  return img => queue.observe(img)
}

const agentCase = $('agentCase')
// Use the pane width as a guide: a fixed desktop margin would fetch nearly
// the entire Agent project at once on a portrait phone.
const queueArtwork = imageQueue(paper, '35% 0px')
function showAgent(active) {
  agentCase.hidden = !active
  if (!active || agentCase.childElementCount) return
  for (const [src, width, height] of agentBands) {
    const img = new Image(width, height)
    img.alt = ''
    img.decoding = 'async'
    img.dataset.src = src
    agentCase.append(img)
    queueArtwork(img)
  }
}

// Keep the original layout coordinates and let the browser typeset the text at
// display resolution. A shadow root isolates the artwork from the desktop CSS.
function layoutMuseum(){
 if(!reader.open||museum.hidden||!museum.clientWidth)return
 if(!museum.shadowRoot){
  const shadow=museum.attachShadow({mode:'open'})
  shadow.innerHTML=museumLayout.replace(/assets\/[\w.-]+/g,key=>museumImages[key])
  for(const img of shadow.querySelectorAll('img[data-src]'))queueArtwork(img)
  const art=shadow.querySelector('.original')
  art.style.cssText='width:2000px;transform-origin:0 0;-webkit-text-size-adjust:100%'
  const frames=Array.from(art.querySelectorAll('.screen,.reference-device'))
  const widths=frames.map(el=>el.offsetWidth)
  frames.forEach((el,i)=>{
   el.style.setProperty('--device-radius',widths[i]*78/530+'px')
   el.style.setProperty('--device-image-radius',widths[i]*72/530+'px')
   el.style.setProperty('--device-padding',widths[i]*3/420+'px')
  })
 }
 const art=museum.shadowRoot.querySelector('.original')
 const scale=museum.getBoundingClientRect().width/2000
 art.style.transform='scale('+scale+')'
 museum.style.height=Math.ceil(art.offsetHeight*scale)+'px'
}
new ResizeObserver(layoutMuseum).observe(paper)
let current=0,zoom=1,readingText=false
const fileIcon=(kind)=>document.querySelector('#entries [data-action="'+kind+'"] svg').cloneNode(true)
const profileTabs=[...$('profileNav').querySelectorAll('button')]
const profileHashes=['#resume','#experience']
const profileScroll=[0,0,0]
$('profileName').prepend(fileIcon('projects'))
$('career').querySelector('.profileSky div').before(fileIcon('experience'))
$('bio').querySelector('h2').prepend(fileIcon('projects'))
profileTabs.forEach((button,index)=>{
 button.prepend(fileIcon(button.dataset.file))
 button.onclick=()=>{
  if(current===index+1)return
  if(readingText)profileScroll[current]=paper.scrollTop
  if(profileHashes.includes(location.hash))history.replaceState(null,'',profileHashes[index])
  readPage(index+1)
  if(readingText)paper.scrollTop=profileScroll[current]
 }
})
// Bring newly revealed responsibilities into view even for the last job.
for(const job of $('career').querySelectorAll('details')){
 job.addEventListener('toggle',()=>{
  if(!job.open||!job.offsetHeight)return
  const offset=job.getBoundingClientRect().top-paper.getBoundingClientRect().top
  if(offset>paper.clientHeight*.2)paper.scrollBy({top:offset-6,behavior:reduce.matches?'instant':'smooth'})
 })
}
function imageFile(i){
 const f=document.createElementNS('http://www.w3.org/2000/svg','svg')
 f.setAttribute('viewBox','0 0 16 16')
 f.setAttribute('shape-rendering','crispEdges')
 f.setAttribute('aria-hidden','true')
 f.innerHTML='<path d="M2 0h8v1h1v1h1v1h1v1h1v12H2z"/><path fill="#fff" d="M3 1h6v4h4v10H3zM10 2h1v1h1v1h-2z"/>'+
  '<path fill="'+(i===0?'#131953':i<5?'#4571d4':'#a785ea')+'" d="M4 6h8v7H4z"/>'+
  '<path fill="#ffe252" d="M9 7h2v2H9z"/><path fill="'+(i<5?'#6cdba2':'#ff877b')+'" d="M4 11h1v-1h1V9h1v1h1v1h2v-1h1v1h1v2H4z"/>'
 if(i===chatPage)f.innerHTML='<path fill="#262771" d="M8 0l4 4-4 4-4-4zm-4 5 4 4-4 4-4-4zm8 0 4 4-4 4-4-4zm-4 4 4 4-4 3-4-3z"/><path fill="#5aa2ff" d="M8 1l3 3-3 3-3-3zM4 6l3 3-3 3-3-3zm8 0 3 3-3 3-3-3z"/><path fill="#8d69ff" d="M8 10l3 3-3 2-3-2z"/>'
 return f
}
const pageButtons=[],tree=$('tocTree')
pages.forEach((name,i)=>{
 if(groups[i]){
  const h=document.createElement('h3')
  const folder=document.createElement('button'),files=document.createElement('div')
  folder.append(fileIcon('projects'),groups[i])
  files.className='tocFiles'
  files.id='tocGroup'+i
  folder.setAttribute('aria-controls',files.id)
  folder.setAttribute('aria-expanded','true')
  folder.onclick=()=>{
   files.hidden=!files.hidden
   folder.setAttribute('aria-expanded',String(!files.hidden))
  }
  h.append(folder)
  tree.append(h,files)
  const group=document.createElement('optgroup')
  group.label=groups[i]
  jump.append(group)
 }
 const b=document.createElement('button')
 const number=String(i+1).padStart(2,'0')
 const num=document.createElement('small')
 num.textContent=number
 b.append(i===1?fileIcon('resume'):i===2?fileIcon('experience'):imageFile(i),num,name)
 b.onclick=()=>readPage(i)
 tree.lastElementChild.append(b)
 pageButtons.push(b)
 jump.lastElementChild.append(new Option(number+'　'+name,i))
})

const sheet=$('contactSheet'),track=$('filmTrack')
const previewFiles={3:'ljzdetail-04.jpg',4:'ljzdetail-05.jpg',5:'chat/hero.png',6:'ljzdetail-06.jpg'}
const previewNames={4:'边逛边聊',6:'云知道'}
function makePreviews(){
 // Avoid decoding the full case-study spreads or counting a thumbnail as a visit.
 for(let i=3;i<pages.length;i++){
  const b=document.createElement('button'),img=new Image()
  b.type='button'
  b.className='filmFrame'
  b.title=pages[i]
  b.setAttribute('aria-label','打开作品 · '+pages[i])
  img.alt=''
  img.decoding='async'
  img.loading='lazy'
  img.src=({"5":"thumbs/5.webp","7":"thumbs/7.webp","8":"thumbs/8.webp","9":"thumbs/9.webp","10":"thumbs/10.webp"})[i]||previewFiles[i]||pageFiles[i]
  const caption=document.createElement('span'),num=document.createElement('small')
  num.textContent=String(i+1).padStart(2,'0')
  caption.append(num,previewNames[i]||pages[i])
  b.append(img,caption)
  b.onclick=()=>readPage(i)
  track.append(b)
 }
}
function filmControls(){
 $('filmPrev').disabled=track.scrollLeft<=1
 $('filmNext').disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-1
}
function browseFilm(direction){
 const step=track.children[1].offsetLeft-track.children[0].offsetLeft
 const count=Math.max(1,Math.round(track.clientWidth/step))
 track.scrollBy({left:direction*count*step,behavior:reduce.matches?'instant':'smooth'})
}
$('filmPrev').onclick=()=>browseFilm(-1)
$('filmNext').onclick=()=>browseFilm(1)
track.addEventListener('scroll',filmControls,{passive:true})
const previewObserver=new ResizeObserver(()=>{
 filmControls()
 $('toFilm').hidden=current!==0||sheet.hidden||paper.scrollHeight<=paper.clientHeight+1
})
for(const el of [paper,pageImage,track])previewObserver.observe(el)
$('toCover').onclick=()=>readPage(0)
$('toFilm').onclick=()=>{
 paper.scrollTo({top:sheet.offsetTop,left:0,behavior:reduce.matches?'instant':'smooth'})
 track.querySelector('button').focus({preventScroll:true})
}
function fitPage(next){
 const x=(paper.scrollLeft+paper.clientWidth/2)/paper.scrollWidth
 const y=(paper.scrollTop+paper.clientHeight/2)/paper.scrollHeight
 zoom=Math.max(1,Math.min(4,next))
 pageImage.style.width=zoom*100+'%'
 agentCase.style.width=museum.style.width=zoom*100+'%'
 layoutMuseum()
 $('fit').textContent=Math.round(zoom*100)+'%'
 $('less').disabled=zoom===1
 $('more').disabled=zoom===4
 paper.scrollTo(x*paper.scrollWidth-paper.clientWidth/2,y*paper.scrollHeight-paper.clientHeight/2)
}
function displayMode(){
 const hasText=current===1||current===2
 reader.classList.toggle('profilePage',hasText)
 reader.classList.toggle('textPage',readingText)
 $('switchMode').hidden=!hasText
 $('switchMode').textContent=readingText?'看原稿':'读文字'
 const isChat=current===chatPage
 $('zoomTools').hidden=readingText||isChat
 museum.hidden=current!==museumPage
 showAgent(current===3)
 pageImage.hidden=current===3||readingText||isChat||!museum.hidden
 if(pageImage.hidden)pageImage.removeAttribute('src')
 else pageImage.src=pageFiles[current]
 $('chatCase').hidden=!isChat
 chatStudy.display(isChat)
 const single=reader.classList.contains('single')
 $('toCover').hidden=single||current===0
 $('toFilm').hidden=true
 sheet.hidden=single||readingText||current>2
 if(!sheet.hidden&&!track.childElementCount)makePreviews()
 $('bio').hidden=!readingText||current!==1
 $('career').hidden=!readingText||current!==2
 fitPage(1)
 paper.scrollTo(0,0)
}
function openReader(singlePage=null,initialPage=0){
 reader.classList.toggle('single',singlePage!==null)
 $('fullPDF').hidden=singlePage!==null
 profileScroll.fill(0)
 readPage(singlePage??initialPage)
}
function readPage(i){
 const single=reader.classList.contains('single')
 if(single&&i!==1&&i!==2)return
 if(i<0||i>=pages.length)return
 current=i
 $('resumePDF').hidden=!single||i!==1
 $('experiencePDF').hidden=!single||i!==2
 profileTabs.forEach((button,index)=>button.setAttribute('aria-pressed',String(i===index+1)))
 if(!reader.open)reader.showModal()
 $('readerName').textContent=pages[i]
 jump.value=i
 pageButtons.forEach((b,n)=>b.setAttribute('aria-current',String(n===i)))
 if(!reader.classList.contains('single')){
  const item=pageButtons[i],branch=item.parentElement
  if(branch.hidden)branch.previousElementSibling.firstElementChild.click()
  if(!i)toc.scrollTop=0
  else item.scrollIntoView({block:'nearest',inline:'nearest'})
 }
 $('prevPage').disabled=i===0
 $('nextPage').disabled=i===pages.length-1
 $('pageNumber').textContent=(i+1)+' / '+pages.length
 pageImage.alt=pages[i]

 if(i>=3)window.explorerApp.visit(i)
 if(!reader.classList.contains('single')){
  const {count,total}=window.explorerApp.progress()
  $('viewedMeter').max=total
  $('viewedMeter').value=count
  $('viewedCount').textContent=count+' / '+total
 }
 readingText=(i===1||i===2)&&innerWidth<1050
 displayMode()
 paper.focus({preventScroll:true})
}
$('switchMode').onclick=()=>{
 if(readingText)profileScroll[current]=paper.scrollTop
 readingText=!readingText
 displayMode()
 if(readingText)paper.scrollTop=profileScroll[current]
}
$('prevPage').onclick=()=>readPage(current-1)
$('nextPage').onclick=()=>readPage(current+1)
$('exitReader').onclick=()=>reader.close()
$('fit').onclick=()=>fitPage(1)
$('less').onclick=()=>fitPage(zoom-.5)
$('more').onclick=()=>fitPage(zoom+.5)
jump.onchange=()=>readPage(Number(jump.value))
reader.addEventListener('keydown',e=>{
 if(reader.classList.contains('single')||e.target===jump||$('chatCase').contains(e.target)||e.altKey||e.ctrlKey||e.metaKey||zoom>1)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault()
  const step=e.key==='ArrowRight'?1:-1
  if(track.contains(e.target)){
   const buttons=[...track.children]
   buttons[buttons.indexOf(e.target)+step]?.focus()
  }else readPage(current+step)
 }
})
reader.addEventListener('close',()=>{
 if(reader.open)return
 pageImage.removeAttribute('src')
 chatStudy.display(false)
 if(['#delight','#lab','#museum',...profileHashes].includes(location.hash))history.replaceState(null,'','#desktop')
})
