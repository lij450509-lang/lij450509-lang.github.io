function setupPrinciples(album,{draggable,bringForward,homeObject}){
 const feed=$('noteFeed'),card=$('noteReader'),query=$('noteQuery')
 const picture=setupPrincipleArt()
 const mini=matchMedia('(max-aspect-ratio:1/1), (max-height:500px)')
 const key='jz98.principles.v1'
 let stored
 try{stored=JSON.parse(localStorage.getItem(key))}catch{}
 const recover=a=>new Set(Array.isArray(a)?a.filter(id=>designNotes[id-1]):[])
 const read=recover(stored?.read),saved=recover(stored?.saved)
 let favorites=false,results=designNotes,sequence=[],current,origin
 const pressed=(id,on)=>$(id).setAttribute('aria-pressed',String(on))
 function counts(){
  $('readTotal').textContent=read.size
  $('starTotal').textContent=saved.size
 }
 function remember(){
  counts()
  try{localStorage.setItem(key,JSON.stringify({read:[...read],saved:[...saved]}))}catch{}
 }
 const num=n=>String(n).padStart(2,'0')
 const queueTile=imageQueue(feed,'100px 0px')
 const tiles=designNotes.map(({id,cn,en,png})=>{
  const button=document.createElement('button')
  button.className='noteTile'
  button.title=cn+' · '+en
  button.setAttribute('aria-label',cn)
  button.innerHTML='<span class="noteArt"><img alt="" draggable="false" decoding="async"></span><span class="tileText"><b>'+cn+'</b><span lang="en">'+en+'</span></span><i aria-hidden="true">♥</i>'
  const tileImage=button.querySelector('img')
  if(id<=6)tileImage.src=png
  else {tileImage.dataset.src=png;queueTile(tileImage)}
  button.onclick=()=>show(id,results,button)
  if(saved.has(id))button.classList.add('saved')
  if(read.has(id))button.classList.add('seen')
  return button
 })
 for(const tile of tiles.slice(0,6))$('albumPeek').insertBefore(tile.firstChild.cloneNode(true),$('albumPeek').lastElementChild)
 function filter(reset=true){
  const q=query.value.trim().toLowerCase()
  const top=feed.scrollTop
  results=designNotes.filter(n=>(!favorites||saved.has(n.id))&&
   (!q||[n.cn,n.en,n.theory,num(n.id)].some(x=>x.toLowerCase().includes(q))))
  if(results.length)feed.replaceChildren(...results.map(n=>tiles[n.id-1]))
  else{
   const empty=document.createElement('div')
   empty.className='noteEmpty'
   empty.textContent=q?'没有匹配的原则，换个关键词试试。':'打开一条原则，点击爱心即可收藏。'
   feed.replaceChildren(empty)
  }
  feed.scrollTop=reset?0:top
 }
 function listMode(on){
  const first=Array.from(feed.children).find(t=>t.getBoundingClientRect().bottom>feed.getBoundingClientRect().top+1)
  feed.classList.toggle('textMode',on)
  pressed('noteList',on);pressed('noteGrid',!on)
  if(first)feed.scrollTop=first.offsetTop
 }
 $('noteList').onclick=()=>listMode(true)
 $('noteGrid').onclick=()=>listMode(false)
 $('noteStars').onclick=()=>{
  favorites=!favorites
  pressed('noteStars',favorites)
  $('noteStars').title=favorites?'显示全部':'只看收藏'
  filter()
 }
 function find(on){
  $('albumFind').hidden=!on
  pressed('noteSearch',on)
  if(on)query.focus({preventScroll:true})
  else{
   query.value=''
   filter()
   $('noteSearch').focus({preventScroll:true})
  }
 }
 $('noteSearch').onclick=()=>find($('albumFind').hidden)
 $('clearQuery').onclick=()=>find(false)
 query.oninput=()=>filter()
 query.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&results.length)show(results[0].id,results,query)}
 $('mixNote').onclick=()=>{
  const remaining=designNotes.filter(n=>!read.has(n.id))
  const pool=remaining.length?remaining:designNotes.filter(n=>n!==current)
  show(pool[Math.floor(Math.random()*pool.length)].id,designNotes,$('mixNote'))
 }
 function mark(){
  const on=saved.has(current.id)
  pressed('saveNote',on)
  $('saveNote').title=on?'取消收藏':'收藏'
  tiles[current.id-1].classList.toggle('saved',on)
 }
 function show(id,notes,from){
  if(!card.open){
   origin=from
   sequence=notes.map(n=>n.id)
  }
  current=designNotes[id-1]
  read.add(id)
  tiles[id-1].classList.add('seen')
  remember()
  $('noteIndex').textContent=num(id)
  for(const [button,delta,label] of [[$('prevNoteCard'),-1,'上一条'],[$('nextNoteCard'),1,'下一条']]){
   const neighbor=designNotes[adjacent(delta)-1]
   button.hidden=sequence.length<=1
   button.textContent=num(neighbor.id)
   button.title=label+' · '+neighbor.cn
  }
  picture.show(current)
  $('noteName').textContent=current.cn
  $('noteEnglish').textContent=current.en
  $('noteIdea').textContent=current.theory
  mark()
  if(!card.open)card.showModal()
  card.querySelector('article').scrollTop=0
 }
 function adjacent(delta){return sequence[(sequence.indexOf(current.id)+delta+sequence.length)%sequence.length]}
 function page(delta){if(sequence.length>1)show(adjacent(delta))}
 $('prevNoteCard').onclick=()=>page(-1)
 $('nextNoteCard').onclick=()=>page(1)
 $('backToNotes').onclick=$('exitNote').onclick=()=>card.close()
 $('saveNote').onclick=()=>{
  if(saved.has(current.id))saved.delete(current.id)
  else saved.add(current.id)
  remember()
  mark()
 }
 card.onkeydown=e=>{
  if(e.metaKey||e.ctrlKey||e.altKey)return
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault()
   page(e.key==='ArrowRight'?1:-1)
  }
 }
 card.onclose=()=>{
  if(card.open)return
  picture.clear()
  if(favorites)filter(false)
  const target=origin?.isConnected?origin:$('noteStars')
  target.focus({preventScroll:true})
 }
 // Keep the reader and window state independent of the three personal quotes.
 const heading=album.querySelector('header')
 draggable(album,heading)
 function minimize(on){
  album.classList.toggle('folded',on)
  $('albumMin').textContent=on?'▴':'−'
  $('albumMin').ariaLabel=on?'展开设计原则':'最小化设计原则'
 }
 function expand(on){
  minimize(false)
  album.classList.toggle('full',on)
  $('albumMax').textContent=on?'❐':'□'
  $('albumMax').ariaLabel=on?'还原设计原则':'放大设计原则'
  if(on)bringForward(album)
 }
 function restore(){
  album.hidden=false
  expand(false)
  homeObject(album)
 }
 function open(){
  restore()
  works.classList.remove('full')
  expand(mini.matches)
  bringForward(album)
 }
 $('albumMin').onclick=()=>{
  const folded=album.classList.contains('folded')
  expand(false)
  minimize(!folded&&!mini.matches)
 }
 $('albumClose').onclick=()=>{expand(false);album.hidden=true}
 $('albumPeek').onclick=()=>expand(true)
 $('albumMax').onclick=()=>expand(!album.classList.contains('full'))
 heading.ondblclick=e=>{if(!e.target.closest('button'))$('albumMax').click()}
 desk.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||document.querySelector('dialog[open],:popover-open')||!menu.hidden||!detail.hidden)return
  if(!$('albumFind').hidden&&album.contains(e.target))find(false)
  else if(album.classList.contains('full'))expand(false)
  else return
  e.preventDefault();e.stopPropagation()
 })
 desk.addEventListener('click',e=>{
  if(e.target.closest('#bar [data-action=show],#menu [data-action=show]'))expand(false)
 })
 counts()
 filter()
 return {restore,open,shrink:()=>expand(false)}
}
