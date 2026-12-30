// Delight Chat · local interaction study. All inputs and sample files stay in the reader.
const chatStudy=(()=>{
 const root=$('chatCase')
 const find=sel=>root.querySelector(sel)
 const bot='<img class="dc-bot" src="chat/bot.png" alt="">'
 const plates={
  welcome:['chat/welcome.png','独立式','三组提示并排展开，左侧可切换历史会话。'],
  sidebar:['chat/sidebar.png','助手式','420 px 侧栏里，提示集精简为两组，输入框固定在底部。'],
  process:['chat/process.png','任务进度','展开当前步骤，已经完成的步骤可折叠，方便回看。'],
  result:['chat/result.png','双区预览','把文档放在对话旁边，阅读报告时可以继续追问。'],
  sender:['chat/sender.png','输入框','两种尺寸、横向与纵向布局、带或不带操作栏，组合出 8 种输入框。'],
  upload:['chat/upload.png','附件','上传、解析、完成和失败各有两种状态。鼠标移入后，文件右上角可移除。'],
  ratings:['chat/ratings.png','反馈','未选原因时提交按钮置灰，选择「其他」后展开文本框。']
 }
 const steps=[
  ['唤醒','第一句，怎么问？','把常见任务写成能直接使用的问题。选中后先填入输入框，给用户留出修改的机会。','Welcome · Prompts','welcome'],
  ['表达','让材料跟着问题走','文件上传和内容解析分开显示。失败时只重试这份附件，输入框里的问题仍然保留。','Sender · Attachments · Bubble','upload'],
  ['确认','现在进行到哪一步？','用进度标记区分已完成和进行中的步骤。用户可以收起进度，也可以暂停生成。','Chat Loading · CoT','process'],
  ['反馈','拿到结果，还能做什么？','文档可以单独打开预览。若答案不合适，先让用户点选原因，选「其他」时再请他补充说明。','Outcome · Preview · Feedback','ratings']
 ]
 const samples=[
  ['制定品牌策略','为 Z 世代消费者制定一份精品咖啡品牌策略。'],
  ['梳理用户洞察','整理一份精品咖啡品牌策略，重点分析年轻人选购咖啡时最关心的问题。'],
  ['寻找营销机会','为精品咖啡品牌起草一份策略报告，重点给出线上和线下的营销建议。']
 ]
 // Heights include the optional header. The text-area limits are independent of frame height.
 const senders={44:'chat/v44.png',56:'chat/v56.png',80:'chat/v80.png',100:'chat/v100.png',
  118:'chat/v118.png',140:'chat/v140.png',154:'chat/v154.png',184:'chat/v184.png'}
 const icons={
  paperclip:'M8 12l6-6a3 3 0 0 1 4 4L9 19a5 5 0 0 1-7-7l9-9M6 14l8-8',
  arrow:'M5 12h14m-6-6 6 6-6 6',send:'M12 20V4m-7 7 7-7 7 7',
  zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zm-2 5 6 6M7 10h6m-3-3v6',
  reset:'M4 11a8 8 0 1 1 1.5 6M4 4v7h7',
  doc:'M5 2h10l4 4v16H5zM14 2v6h5M9 12h6M9 16h5',
  good:'M7 10H3v11h4zm0 0 5-8q3 0 2 4l-1 3h6q3 0 2 4l-2 7H7',
  check:'M4 12l5 5L20 6',target:'M12 2v4m0 12v4M2 12h4m12 0h4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 11v2',
  users:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 20a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8m1 2q5 1 5 6',
  gift:'M3 8h18v4H3zM5 12v9h14v-9M12 21V8C1 8 6-3 12 8c6-11 11 0 0 0'
 }
 const icon=k=>`<svg aria-hidden="true" class="dc-icon dc-${k}" viewBox="0 0 24 24"><path d="${icons[k==='bad'?'good':k]}"/></svg>`
 let stage=0,task=0,draft='',file='',step=0,stopped=false,timer,feedback='',reason='',comment='',viewer
 const lab=createChatLab(root,plates,icon,bot,senders)
 function setup(){
  root.innerHTML=`
  <div class="dc-hero" data-case="intro">
   <div class="dc-copy">
    <div class="dc-brand">${bot} AI 对话组件库 <i></i> Web</div>
    <h1>Delight Chat</h1>
    <p>从第一次提问到生成报告，<br>13 个组件如何组成一次完整的 AI 对话？</p>
    <div class="dc-by">团队项目<span>我的角色</span>参与部分组件与场景设计</div>
    <div class="dc-links"><button data-jump="lab">进入组件实验室 ${icon('arrow')}</button><button data-jump="scene">查看场景拆解 ↓</button></div>
   </div>
   <img class="dc-art" src="${previewFiles[chatPage]}" alt="层叠在蓝色底座上的两枚对话气泡">
  </div>
  ${lab.markup}
  <div class="dc-section dc-flow" data-case="flow">
   <div class="dc-kicker">INTERACTION &amp; STATES</div>
   <h2>交互与状态规范</h2>
   <p>以生成一份咖啡品牌策略为例，试试文件上传失败、暂停生成或补充反馈。</p>
   <div class="dc-stages" role="group" aria-label="切换对话阶段">${steps.map(([label],i)=>`<button data-stage="${i}"><small>0${i+1}</small>${label}</button>`).join('')}</div>
   <div class="dc-board">
    <div class="dc-explain"></div>
    <div class="dc-demo">
     <div class="dc-bar"><b>${bot} Delight Chat</b><button data-do="reset">${icon('reset')}重来</button></div>
     <div class="dc-ui"></div>
     <div class="dc-tip">交互演示使用本地示例数据，不会上传文件或发送消息。</div>
    </div>
   </div>
  </div>
  ${lab.sceneMarkup}
  <dialog class="dc-viewer" aria-labelledby="dc-view-title">
   <div class="dc-viewbar"><b id="dc-view-title"></b><button data-do="zoom"></button><button data-do="close" aria-label="关闭设计稿">×</button></div>
   <div class="dc-viewport"><button data-do="zoom" aria-label="切换设计稿缩放"><img alt=""></button></div>
   <p></p>
  </dialog>`
  viewer=find('dialog')
  const image=viewer.querySelector('img'), viewport=find('.dc-viewport')
  function syncZoom(){
   const canZoom=image.naturalWidth>viewport.clientWidth||image.naturalHeight>viewport.clientHeight
   find('.dc-viewbar [data-do=zoom]').hidden=!canZoom
   find('.dc-viewport button').disabled=!canZoom
  }
  image.addEventListener('load',syncZoom)
  new ResizeObserver(syncZoom).observe(viewport)
  viewer.addEventListener('close',()=>{if(!viewer.open)image.removeAttribute('src')})
 }
 function zoom(big,event){
  const viewport=find('.dc-viewport'),img=viewer.querySelector('img')
  const rect=viewport.getBoundingClientRect()
  const x=event?.target===img?event.clientX-rect.left:rect.width/2
  const y=event?.target===img?event.clientY-rect.top:0
  const scale=Math.min(1,rect.width/img.naturalWidth,rect.height/img.naturalHeight)
  viewer.classList.toggle('dc-big',big)
  viewer.querySelector('[data-do=zoom]').textContent=big?'适合窗口':'放大查看'
  if(big)viewport.scrollTo((x-rect.width/2)/scale+img.naturalWidth/2-x,(y-rect.height/2)/scale+img.naturalHeight/2-y)
  else viewport.scrollTo(0,0)
 }
 function view(key){
  const [src,title,desc]=plates[key]
  find('#dc-view-title').textContent=title
  const img=viewer.querySelector('img')
  img.src=src
  img.alt=title+'设计稿'
  viewer.querySelector('p').textContent=desc
  viewer.showModal()
  zoom(false)
 }
 function go(n){
  clearTimeout(timer)
  stage=n
  if(n===0){draft='';file='';task=0}
  else if(!draft.trim())draft=samples[task][1]
  if(file==='上传中'||file==='解析中')file='完成'
  if(n>1&&file==='失败')file=''
  step=0;stopped=false;feedback=reason=comment=''
  for(const b of root.querySelectorAll('[data-stage]'))b.setAttribute('aria-pressed',+b.dataset.stage===n)
  const [,title,desc,parts,plate]=steps[n]
  find('.dc-explain').innerHTML=`<small>${parts}</small><h3>${title}</h3><p>${desc}</p><button data-view="${plate}">${icon('zoom')} 查看${plates[plate][1]}设计稿</button>`
  draw()
  if(n===2)run()
 }
 function run(){
  if(step===3)return
  timer=setTimeout(()=>{
   step++
   const folded=!find('details').open
   draw()
   find('details').open=!folded
   run()
  },1350)
 }
 function prompts(){
  return `<div class="dc-prompts"><div class="dc-welcome">${bot}<div><strong>欢迎来到 Delight Chat</strong><br>选一个问题，开始咖啡品牌研究</div></div>${samples.map(([name],i)=>`<button data-prompt="${i}">${icon(['target','users','gift'][i])} ${name} ${icon('arrow')}</button>`).join('')}</div>`
 }
 function composer(){
  return `<div class="dc-compose">
    <label for="dc-question">编辑提问</label>
    <div class="dc-editor"><div class="dc-attachment" aria-live="polite"></div>
    <textarea id="dc-question" maxlength="260" rows="3" placeholder="请描述你想解决的问题…"></textarea>
    <div class="dc-row"><button data-do="attach">${icon('paperclip')} 添加示例附件</button><button data-do="send" aria-label="发送问题" title="发送问题">${icon('send')}</button></div></div>
    <button data-do="fail">模拟上传失败</button>
   </div>`
 }
 function syncFile(){
  const fail=file==='失败'
  find('.dc-attachment').innerHTML=file?`<div class="dc-file">${icon('doc')}<div>咖啡调研.doc<small>${file==='完成'?'424.05 KB':fail?'上传失败 <button data-do="retry">重试</button>':file+'…'}</small></div><button data-do="remove" aria-label="移除附件">×</button></div>`:''
  find('[data-do=fail]').hidden=fail
  find('[data-do=attach]').disabled=!!file
  find('[data-do=send]').disabled=!draft.trim()||!!file&&file!=='完成'
 }
 function upload(state){
  clearTimeout(timer)
  file=state
  syncFile()
  if(file==='上传中'||file==='解析中')timer=setTimeout(()=>upload(file==='上传中'?'解析中':'完成'),1100)
 }
 function progress(){
  return `<details open><summary>${step===3?'任务已完成':stopped?'已停止生成':'正在生成报告…'}</summary>
  ${['意图分析','智能检索','生成报告'].map((s,i)=>`<div class="dc-task">${i<step?icon('check'):`<i class="${i===step&&!stopped?'dc-busy':''}"></i>`}${s}</div>`).join('')}</details>
  <div class="dc-actions">${step<3?`<button data-do="pause">${stopped?'继续生成':'停止生成'}</button>`:''}<button class="dc-solid" data-do="finish">${step<3?'跳过等待':'查看结果'} ${icon('arrow')}</button></div>`
 }
 function answer(){
  if(feedback==='bad')return `<div class="dc-ratings"><b>你的反馈将帮助我们进步</b><div>${['与事实不符','不完全遵循指令','内容不准确','其他'].map(r=>`<button data-reason="${r}" aria-pressed="${reason===r}">${r}</button>`).join('')}</div>
  ${reason==='其他'?'<textarea rows="2" maxlength="240" aria-label="补充反馈" placeholder="留下更多反馈…"></textarea>':''}
  <div class="dc-actions"><button data-do="cancel">取消</button><button class="dc-solid" data-do="submit" ${reason?'':'disabled'}>提交</button></div></div>`
  return `<div class="dc-result">
   <b>报告已生成</b><button data-view="result">${icon('doc')}<span>Z 世代精品咖啡品牌策略<small>查看文档预览模板</small></span>${icon('arrow')}</button>
   <div class="dc-row">${feedback?'谢谢你的反馈！':`<span>这份回答有帮助吗？</span><button data-do="like">${icon('good')} 有帮助</button><button data-do="dislike">${icon('bad')} 没帮助</button>`}</div>
   <button data-do="reset">再试一次 ${icon('arrow')}</button></div>`
 }
 function draw(){
  const area=find('.dc-ui')
  if(stage===0)area.innerHTML=prompts()
  if(stage===1){
   area.innerHTML=composer()
   find('.dc-ui textarea').value=draft
   syncFile()
  }
  if(stage>1){
   area.innerHTML=`<div class="dc-question"></div><div class="dc-response">${bot}<div>${stage===2?progress():answer()}</div></div>`
   find('.dc-question').textContent=draft+(file?' · 咖啡调研.doc':'')
   if(find('.dc-ui textarea'))find('.dc-ui textarea').value=comment
  }
 }
 root.addEventListener('input',e=>{
  if(!e.target.closest('.dc-ui'))return
  if(stage===1){draft=e.target.value;syncFile()}
  else comment=e.target.value
 })
 root.addEventListener('keydown',e=>{
  if(e.target.id==='dc-question'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){
   e.preventDefault()
   if(!find('[data-do=send]').disabled)go(2)
  }
 })
 root.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if(d.stage)go(+d.stage)
  if(d.prompt){task=+d.prompt;draft=samples[task][1];go(1)}
  if(d.view)view(d.view)
  if(d.reason){reason=d.reason;draw();if(find('.dc-ui textarea'))find('.dc-ui textarea').focus({preventScroll:true})}
  switch(d.do){
   case 'close': viewer.close();return
   case 'zoom': zoom(!viewer.classList.contains('dc-big'),e);return
   case 'reset': go(0);break
   case 'attach':case 'retry':upload('上传中');break
   case 'fail':upload('失败');break
   case 'remove':upload('');break
   case 'send':go(2);break
   case 'pause':clearTimeout(timer);stopped=!stopped;draw();if(!stopped)run();break
   case 'finish':go(3);break
   case 'dislike':feedback='bad';draw();break
   case 'cancel':feedback=reason=comment='';draw();break
   case 'like':case 'submit':feedback='done';draw();break
  }
  if((d.stage||d.prompt||d.do)&&!viewer.open){
   const panel=find('.dc-demo'),bounds=panel.getBoundingClientRect()
   if(bounds.bottom>paper.getBoundingClientRect().bottom)panel.scrollIntoView({block:'nearest'})
  }
 })
 return {show:lab.show,display(active){
  clearTimeout(timer)
  if(!active){lab.display(false);if(viewer?.open)viewer.close();return}
  if(!viewer)setup()
  lab.display(true)
  go(0)
 }}
})()
