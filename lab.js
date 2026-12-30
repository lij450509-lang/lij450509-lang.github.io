// Delight Chat • core components in the order of the Figma overview.
// Source frames are rendered separately from the working UI examples.
function createChatLab(root,plates,icon,bot,senders){
 const $=s=>root.querySelector(s)
 const all=s=>root.querySelectorAll(s)
 const sections={intro:'项目概述',lab:'组件实验室',map:'组件架构',flow:'交互与状态规范',scene:'场景应用'}
 const groups=[
  ['唤醒','从哪里开始？','给第一次提问的人一个入口和几个可直接使用的问题。',['welcome','prompts','logo']],
  ['表达','怎样把问题说清楚？','让问题、文件和引用片段一起进入对话，区分提问与回答。',['sender','bubble','files','quote']],
  ['确认','还要等多久？','短等待保留内容的位置，长任务分步显示进展。',['cot','loading']],
  ['反馈','如何使用结果？','让回答可以被评价，生成的文档和代码可以单独查看。',['feedback','outcome','preview']],
  ['通用','怎样回到上一次对话？','管理和切换会话，按工作区宽度收起历史记录。',['history']]
 ]
 const diamond='<svg class="lb-diamond" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M10 0l4.4 4.4L10 8.8 5.6 4.4zM4.4 5.6 8.8 10l-4.4 4.4L0 10zm11.2 0L20 10l-4.4 4.4-4.4-4.4zM10 11.2l4.4 4.4L10 20l-4.4-4.4z"/></svg>'
 const parts={
  welcome:['Welcome','欢迎语','chat/welcomeSet.png','第一次打开对话时，用一句话说明助手能做什么。已有页面背景时可以去掉底色。',[['样式','填充','透明']]],
  prompts:['Prompts','提示集','chat/promptSet.png','空间充足时并排展示多组问题。放进狭窄侧栏时，改用纵排或减少分组。',[['排列方式','横排','纵排','分组']],[2]],
  logo:['AI 标识','助手入口','chat/botSet.png','空间有限时只保留标识。放在业务操作区时，加上名称，明确点击后会打开哪个助手。',[['形式','图标','按钮']],[1]],
  sender:['Sender','输入框',plates.sender[0],'单行适合简短提问。纵向布局把发送按钮放在文字下方，给长指令留出书写空间。',[['尺寸','默认','小号'],['布局','横向','纵向'],['操作栏','隐藏','显示']],[0,1,1]],
  bubble:['Bubble','对话气泡','chat/messageSet.png','用户的问题靠右，助手的回答靠左。长回答可以去掉底色，让段落、列表更容易阅读。',[['消息角色','用户','助手'],['样式','填充','描边','透明']]],
  files:['Attachments','输入附件',plates.upload[0],'上传结束后仍需解析。失败时保留文件名和重试入口，避免重新输入问题。',[['文件状态','上传中','解析中','完成','失败']],[2]],
  quote:['Quote','引用','chat/quoteSet.png','保留引用来源，让用户能核对追问的对象。长文本最多展示 3 行，移除引用后仍可编辑问题。',[['引用类型','文字','区块','附件']]],
  cot:['CoT','任务进度','chat/chainSet.png','展示任务的执行步骤。折叠后保留进度摘要，用户可以随时展开查看。',[['过程','展开','收起'],['任务状态','进行中','已完成'],['样式','填充','描边','透明']],[0,0,2]],
  loading:['Chat Loading','加载','chat/loadingSet.png','在原位置显示等待状态。文字使用动态圆点，图片和卡片预留内容轮廓。',[['内容类型','文本','图片','卡片']],[2]],
  feedback:['Feedback','反馈',plates.ratings[0],'先快速评价。有改进空间时再选择原因，点「其他」才展开补充输入框。',[['评价','未评价','有帮助','没帮助']],[2]],
  outcome:['Outcome','对话制品','chat/outcomeSet.png','把生成的结果留在对话里。短内容直接阅读，长文档通过卡片进入独立预览。',[['内容类型','卡片','代码','图表','字段','链接']],[2]],
  preview:['Preview','制品预览','chat/previewSet.png','文档和代码在独立区域打开，阅读时仍能看见对话，也能继续追问。',[['预览内容','空状态','文档','代码']],[1]],
  history:['Conversations','会话管理','chat/conversationSet.png','展开时提供历史分组，折叠后保留常用入口。需要更多横向空间时移到顶部。',[['显示方式','展开','空状态','侧边收起','顶部收起']]]
 }
 for(const [id,[name,title,src,rule]] of Object.entries(parts)){
  plates['fig-'+id]=[src,name+' · '+title,rule]
 }
 // All measurements below refer to the original frame, independent of preview scale.
 const variants={
  welcome:[['chat/introFill.png',560,114],['chat/introGhost.png',600,114]],
  prompts:[['chat/promRow.png',1132,162],['chat/promCol.png',374,418],['chat/promGroup.png',900,302]],
  logo:[['chat/botLogo.png',44,44],['chat/botButton.png',161,36]],
  files:[['chat/waiting.png',180,50],['chat/parse.png',180,50],['chat/ready.png',180,50],['chat/failed.png',180,50]],
  quote:[['chat/qText.png',246,38],['chat/qSection.png',265,38],['chat/qFile.png',386,50]],
  loading:[['chat/loadText.png',144,28],['chat/loadImage.png',151,85],['chat/loadCard.png',209,86]],
  outcome:[['chat/out6.png',322,80],['chat/out2.png',489,464],['chat/out3.png',489,468],['chat/out4.png',489,240],['chat/out5.png',489,308]],
  preview:[['chat/renderEmpty.png',900,900],['chat/renderDoc.png',900,900],['chat/renderCode.png',900,900]],
  history:[['chat/convFull.png',280,900],['chat/convNew.png',280,900],['chat/convFold.png',60,900],['chat/convTop.png',587,68]]
 }
 const nav=Object.entries(sections).map(([key,label])=>`<button data-jump="${key}">${label}</button>`).join('')
 const sub=document.createElement('div')
 sub.className='labTree'
 sub.innerHTML=nav
 sub.hidden=true
 pageButtons[chatPage].after(sub)
 const groupList=groups.map(([name,,,items])=>`<div class="lb-group"><strong>${name}</strong>${items.map(k=>`<button data-part="${k}" title="${parts[k][1]}">${diamond}${parts[k][0]}</button>`).join('')}</div>`).join('')
 const menu=groups.map(([name,,,items])=>`<optgroup label="${name}">${items.map(k=>`<option value="${k}">${parts[k][0]} · ${parts[k][1]}</option>`).join('')}</optgroup>`).join('')
 const map=groups.map(([name,question,desc,items],i)=>`<div class="lb-line">
  <strong><small>0${i+1}</small>${name}</strong><div><b>${question}</b><p>${desc}</p></div>
  <div>${items.map(k=>`<button data-open-part="${k}">${diamond}${parts[k][0]}</button>`).join('')}</div>
 </div>`).join('')
 const markup=`<div class="lb-nav" role="navigation" aria-label="案例章节">${nav}</div>
 <div class="lb-section lb-lab" data-case="lab">
  <div class="lb-head"><div><div class="dc-kicker">COMPONENT LAB</div><h2>组件实验室</h2></div>
   <p>选择组件，切换属性，观察画布上的变化。</p></div>
  <div class="lb-board">
   <div class="lb-library"><div class="lb-title">组件库 <span>13</span></div>${groupList}</div>
   <div class="lb-toolbar"><b class="lb-path"></b><select aria-label="选择组件">${menu}</select>
    <button data-lab="reset">${icon('reset')}重置</button><button class="lb-source">${icon('zoom')}查看原稿</button>
   </div>
   <div class="lb-canvas">
    <div class="lb-sample"></div>
    <div class="lb-caption"><button data-lab="measure" aria-pressed="true"><i></i>尺寸标注</button><span></span></div>
   </div>
   <div class="lb-inspector"><div class="lb-fields"></div><div class="lb-guide"></div></div>
  </div>
 </div>
 <div class="lb-section lb-map" data-case="map">
  <div class="dc-kicker">COMPONENT MAP</div><h2>组件架构</h2>
  <p>从发起提问到使用结果，对话有四个阶段。会话管理贯穿全程。点击组件名可直接试用。</p>
  <div class="lb-rows">${map}</div>
 </div>`
 let part,values,removed,submitted,selection,note,localText,sent,tick,measured=true
 const action=(key,text,cls='')=>`<button data-lab="${key}" class="${cls}">${text}</button>`
 function choose(key){
  clearTimeout(tick)
  part=key
  values=parts[key][4].map((v,i)=>parts[key][5]?.[i]||0)
  removed=submitted=false
  note=selection=localText=sent=''
  for(const b of all('[data-part]'))b.setAttribute('aria-pressed',b.dataset.part===part)
  $('.lb-toolbar select').value=key
  const [name,title,,,axes]=parts[key]
  $('.lb-path').innerHTML=diamond+name+'<span>'+title+'</span>'
  $('.lb-source').dataset.view='fig-'+part
  $('.lb-fields').innerHTML=`<b>组件属性</b>${axes.map(([label,...options],i)=>`<div class="lb-field"><span>${label}</span>
   <div role="group" aria-label="${label}" style="--cols:${options.length===4?2:Math.min(3,options.length)}">${options.map((v,n)=>`<button data-prop="${i}" data-option="${n}">${v}</button>`).join('')}</div></div>`).join('')}<div class="lb-actions"></div>`
  draw()
 }
 function specimen(content,width,caption,extra=''){
  return `<div class="lb-object ${extra}" style="--object:${width}px"><span class="lb-tag">${diamond}${parts[part][0]}</span>${content}<output>${caption}</output></div>`
 }
 function upload(state){
  clearTimeout(tick)
  removed=false
  values[0]=state
  draw()
  if(state<2)tick=setTimeout(()=>upload(state+1),1450)
 }
 function sender(){
  const [small,tall,tools]=values
  const height=(small?(tall?118:44):(tall?140:56))+(tools?(small?36:44):0)
  const top=tools?(small?36:44):0
  // Keep the original outlines and controls at their exact relative positions.
  const field=`<div class="lb-input" style="--top:${100*top/height}%;--lh:${small?2.92:3.33}cqi;--end:${tall?4:20}%">
    <img src="${senders[height]}" alt="${small?'小号':'默认'}${tall?'纵向':'横向'}输入框${tools?'，带操作栏':''}" width="480" height="${height}">
    ${tools?`<div class="lb-tools" style="width:${small?62:68}%" aria-label="操作栏示例">
     <button aria-label="示例提问" title="填入品牌策略示例" data-lab="tool0"></button>
     <button aria-label="替换示例" title="填入用户洞察示例" data-lab="tool1"></button>
     <select aria-label="选择输入框布局" title="选择输入框布局">
      <option value="row" ${tall?'':'selected'}>横向布局</option><option value="column" ${tall?'selected':''}>纵向布局</option>
     </select>
     <select aria-label="更多操作" title="更多操作"><option value="" disabled selected>更多操作</option>
      <option value="clear">清空输入</option><option value="flow">体验对话流程</option>
     </select></div>`:''}
    <div class="lb-entry ${tall?'is-tall':''}">
     <textarea maxlength="240" aria-label="试写问题" placeholder="请将您遇到的问题告诉我…" rows="1"></textarea>
     ${tall&&small?'':'<button class="lb-clip" data-open-part="files" title="试用附件" aria-label="试用附件"></button>'}
     <button class="lb-send" data-lab="send" title="发送示例" aria-label="发送示例"></button>
    </div></div>`
  return `<div class="lb-sent" ${sent?'':'hidden'}></div>`+specimen(field,480,`480 × ${height} px`)
 }
 function bubble(){
  const [assistant,style]=values
  const text=assistant?'我可以从品牌定位、消费场景和传播策略三个方向展开。':'帮我梳理一份精品咖啡品牌策略。'
  return specimen(`<div class="lb-message ${assistant?'':'mine'}">${assistant?bot:''}<div class="lb-bubble lb-style${style}">${text}</div></div>`,420,assistant?'Assistant · Left':'User · Right')
 }
 function progress(){
  const [closed,done,style]=values
  return specimen(`<div class="lb-steps">${bot}<div class="lb-bubble lb-style${style}">
   <button data-lab="fold" aria-expanded="${!closed}"><i>☷</i> ${done?'任务已完成':'正在生成报告'} <small>${done?'3':'2'} / 3</small><span>⌄</span></button>
   ${closed?'': ['意图分析','智能检索','生成报告'].map((s,i)=>`<div class="dc-task">${i<2||done?icon('check'):'<i class="dc-busy"></i>'}${s}</div>`).join('')+`<p>${done?'报告已生成，可在右侧预览。':'正在编写报告…'}</p>`}
   </div></div>`,450,closed?'Expand = False':'Expand = True')
 }
 function rating(){
  if(values[0]!==2||submitted)return specimen(`<div class="lb-vote">${submitted||values[0]?'谢谢你的反馈！':'这份回答有帮助吗？'}${action('good',icon('good')+' 有帮助')}${action('bad',icon('bad')+' 没帮助')}</div>`,440,submitted?'已提交':values[0]?'有帮助':'未评价')
  return specimen(`<div class="lb-form">
    <div>你的反馈将帮助我们进步<button data-lab="cancel" aria-label="关闭反馈">×</button></div>
    <div class="lb-tags">${['与事实不符','不完全遵循指令','内容不准确','其他'].map(v=>`<button data-tag="${v}" aria-pressed="${selection===v}">${v}</button>`).join('')}</div>
    ${selection==='其他'?'<textarea rows="3" maxlength="240" placeholder="留下更多反馈…" aria-label="反馈内容"></textarea>':''}
    <div class="lb-submit">${action('cancel','取消')}<button class="dc-solid" data-lab="submit" ${selection?'':'disabled'}>提交</button></div></div>`,480,selection==='其他'?'其他 · 补充反馈':selection?'已选择原因':'选择反馈原因')
 }

 function example(){
  if(removed)return action(part==='files'?'upload':'restore',part==='files'?icon('paperclip')+' 添加示例文件':'重新引用','lb-restore')
  const index=values[0]
  const [src,w,h]=variants[part][index]
  const title=parts[part][1]+' · '+parts[part][4][0][index+1]
  plates.example=[src,title,parts[part][3]]
  const img=`<img class="lb-picture" src="${src}" width="${w}" height="${h}" alt="${title}">`
  let content=`<button class="lb-detail" data-view="example" aria-label="放大${title}">${img}</button>`
  if(part==='files')content=`${img}<button data-lab="remove" aria-label="移除示例文件" class="lb-remove">×</button>${index===3?'<button class="lb-retry" data-lab="upload" aria-label="重试"></button>':index<2?'<i class="lb-spin"></i>':''}`
  if(part==='quote')content=img+`<button class="lb-unquote ${index===2?'file-ref':''}" data-lab="remove" aria-label="取消引用">${index===2?'×':''}</button>`
  if(part==='loading')content=img+'<div class="lb-sheen"></div>'
  // Preserve the aspect ratio of tall variants within the available height.
  return specimen(content,Math.min(w,390*w/h),`${w} × ${h} px`,h>w?'lb-portrait':'')
 }
 function draw(){
  const index=values[0]
  const sample=$('.lb-sample')
  const focus=document.activeElement
  const ref=sample.contains(focus)?focus.dataset.lab:null
  for(const b of all('[data-prop]'))b.setAttribute('aria-pressed',values[b.dataset.prop]===+b.dataset.option)
  sample.innerHTML=({sender,bubble,cot:progress,feedback:rating}[part]||example)()
  let actions='',hint=''
  if(part==='sender'){
   $('.lb-entry textarea').value=localText
   $('.lb-sent').textContent=sent
   actions=action('tool0','填入示例问题','lb-play')
   hint=sent?'消息仅在本地预览':'可直接试写 · 文本区最高 '+(index?88:144)+' px'
  }else if(part==='files'){
   actions=action('upload',index===3&&!removed?'重试上传':'模拟上传','lb-play')+action('fail','模拟失败')
   hint=removed?'附件已移除':index===3?'点击文件上的「重试」':'使用示例文件，不会上传数据'
  }else if(part==='quote'){
   actions=removed?'':action('remove','移除引用','lb-play')
   hint=removed?'已取消引用':'点击 × 取消引用'
  }else if(part==='feedback'){
   if($('.lb-form textarea'))$('.lb-form textarea').value=note
   hint=submitted?'已提交 · 仅本地演示':'可在画布内评价 · 仅本地演示'
  }else if(part==='cot')hint='点击过程标题展开或收起'
  else if(variants[part]&&part!=='loading')hint='点击画布中的组件放大'
  else hint=parts[part][4][0][index+1]
  $('.lb-actions').innerHTML=actions
  $('.lb-caption span').textContent=hint
  const match=findScene(part)
  $('.lb-guide').innerHTML=`<b>使用说明</b><p>${parts[part][3]}</p>${match?`<button data-lab="locate">查看场景 ${icon('arrow')}</button>`:`<button data-lab="flow">体验对话流程 ${icon('arrow')}</button>`}`
  if(ref)sample.querySelector(`[data-lab="${ref}"]`)?.focus({preventScroll:true})
 }
 // Coordinates are percentages of their original 1440 x 900 / 420 x 900 frames.
 const scenes={
  welcome:['独立对话',[
   ['welcome',28,14,38,9,'欢迎语交代助手的用途，紧接着给出能直接尝试的问题。'],
   ['prompts',28,27,63,25,'主区域宽 900 px，三个分组并排展示，选中后可以继续修改问题。'],
   ['sender',28,84,63,13,'横向输入框常驻底部，操作栏独立在上方，输入和发送在同一行。'],
   ['history',0,0,19.5,100,'左侧 280 px 独立管理会话，切换历史时不挤占输入区。']]],
  sidebar:['侧栏助手',[
   ['prompts',4,19,92,22,'侧栏宽 420 px，提示集从三组减为两组，保留清晰的点击目标。'],
   ['welcome',4,9,83,7,'字号和标识同步缩小，欢迎语在窄栏内保持紧凑。'],
   ['sender',4,79,92,18,'输入与操作分两行，给较长的问题保留完整行宽。']]],
  process:['任务执行',[
   ['cot',28,12,36,59,'已完成的步骤可以折叠，当前步骤保持展开，让用户知道任务进行到了哪里。'],
   ['history',0,0,19.5,100,'历史会话按时间组织，选中的会话与顶部标题保持对应。'],
   ['sender',28,75,64,23,'生成过程中，发送键变成停止键，用户可以随时中断。']]],
  result:['双区预览',[
   ['outcome',6,43,23,9,'生成结果保留为消息内的文档卡片。选择卡片后，右侧可以查看全文。'],
   ['preview',38,1,61,98,'把文档和对话并排呈现，用户阅读报告的同时还能追问。'],
   ['bubble',1,10,35.5,9,'用户提问采用浅蓝色气泡，助手的长回答直接排在白色背景上。'],
   ['cot',4,24,29,18,'三步任务都已结束，完成标记仍然可见，供用户回看。'],
   ['feedback',9,57,5,5,'评价入口跟随回答。点「没帮助」后再询问具体原因。'],
   ['sender',1,75,35.5,22,'预览区打开后，输入框留在对话一侧，用户无需关闭文档就能追问。']]]
 }
 function findScene(id){
  const preferred=id==='sender'?(values[1]?(currentScene==='result'||currentScene==='process'?currentScene:'sidebar'):'welcome'):currentScene
  for(const key of new Set([preferred,...Object.keys(scenes)])){
   if(!key)continue
   const list=scenes[key][1]
   const i=list.findIndex(([k])=>k===id)
   if(i>=0)return [key,i]
  }
 }
 const sceneMarkup=`<div class="lb-section lb-scenes" data-case="scene">
  <div class="dc-kicker">IN CONTEXT</div><h2>场景应用</h2>
  <p>从独立窗口到侧栏，同一套组件怎样适应不同空间？选择图中的编号，查看组件的用法。</p>
  <div class="lb-switch" role="group" aria-label="应用场景">${Object.keys(scenes).map(k=>`<button data-scene="${k}">${scenes[k][0]}</button>`).join('')}</div>
  <div class="lb-diagram"></div>
  <div class="dc-note">设计稿按 Figma 原文件图层还原，保留原稿中的占位文案。可操作示例使用本地数据。</div>
 </div>`
 let currentScene,activePin,selectedPin
 function scene(key,i=0){
  currentScene=key
  const [label,pins]=scenes[key]
  for(const b of all('[data-scene]'))b.setAttribute('aria-pressed',b.dataset.scene===key)
  $('.lb-diagram').innerHTML=`<div class="lb-stage"><div class="lb-frame ${key==='sidebar'?'narrow':''}">
   <img loading="lazy" decoding="async" src="${plates[key][0]}" alt="${label}原稿" width="${key==='sidebar'?420:1440}" height="900">
   ${pins.map(([id,x,y,w,h],j)=>`<button data-pin="${j}" class="lb-pin" aria-label="标记 ${j+1} ${parts[id][0]}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><span>${j+1}</span></button>`).join('')}</div></div>
   <div class="lb-key">
    <div class="lb-keylist">${pins.map(([id],j)=>`<button data-pin="${j}"><span>${j+1}</span>${parts[id][0]}</button>`).join('')}</div>
    <div class="lb-desc" aria-live="polite"></div>
    <button data-view="${key}">${icon('zoom')} 查看场景原稿</button>
   </div>`
  selectedPin=i
  pin(i)
 }
 function pin(i){
  activePin=i
  const [id,,,,,desc]=scenes[currentScene][1][i]
  for(const el of all('[data-pin]'))el.setAttribute('aria-pressed',+el.dataset.pin===i)
  $('.lb-desc').innerHTML=`<b>${diamond} ${parts[id][1]}</b><p>${desc}</p><button data-open-part="${id}" data-from="${currentScene}">在实验室打开 ${icon('arrow')}</button>`
 }
 function mark(id){
  for(const b of sub.children)b.setAttribute('aria-current',b.dataset.jump===id)
  for(const b of all('.lb-nav button'))b.setAttribute('aria-current',b.dataset.jump===id)
 }
 function show(id){
  const el=$(`[data-case="${id}"]`)
  const offset=id==='intro'?0:$('.lb-nav').offsetHeight
  // Keep the component controls in view even on shorter laptop screens.
  let top=el.offsetTop
  if(id==='lab'&&$('.lb-library').offsetWidth){
   const board=$('.lb-board')
   top=Math.max(top,Math.min(board.offsetTop-8,board.offsetTop+board.offsetHeight+offset+10-paper.clientHeight))
  }
  paper.scrollTo(0,Math.max(0,top-offset))
  mark(id)
 }
 function sync(){
  if(root.hidden||!reader.open)return
  const y=paper.scrollTop+$('.lb-nav').offsetHeight+Math.min(90,paper.clientHeight*.15)
  let active='intro'
  for(const el of all('[data-case]'))if(el.offsetTop<=y)active=el.dataset.case
  if(paper.scrollTop+paper.clientHeight>=paper.scrollHeight-1)active='scene'
  if(sub.querySelector('[aria-current=true]')?.dataset.jump!==active)mark(active)
 }
 sub.onclick=e=>{if(e.target.dataset.jump)show(e.target.dataset.jump)}
 paper.addEventListener('scroll',sync,{passive:true})
 function prop(i,n){
  clearTimeout(tick)
  values[i]=n
  removed=submitted=false
  selection=note=''
  draw()
 }
 function handle(key){
  const field=$('.lb-entry textarea')
  switch(key){
   case 'reset':choose(part);break
   case 'measure':
    measured=!measured
    $('.lb-canvas').classList.toggle('no-measure',!measured)
    $('[data-lab="measure"]').setAttribute('aria-pressed',measured)
    break
   case 'upload':upload(0);break
   case 'fail':upload(3);break
   case 'restore':case 'remove':clearTimeout(tick);removed=key==='remove';draw();break
   case 'fold':prop(0,1-values[0]);break
   case 'cancel':prop(0,0);break
   case 'good':prop(0,1);break
   case 'bad':prop(0,2);break
   case 'submit':if(selection){submitted=true;draw()}break
   case 'tool0':case 'tool1':
    field.value=localText=key==='tool0'?'帮我梳理一份精品咖啡品牌策略。':'年轻人选购咖啡时最关心什么？'
    field.focus({preventScroll:true})
    break
   case 'send':
    if(localText.trim()){sent=localText.trim();localText='';draw()}
    $('.lb-entry textarea').focus({preventScroll:true})
    break
   case 'locate':scene(...findScene(part));show('scene');break
   case 'flow':show('flow');break
  }
 }
 root.addEventListener('input',e=>{
  if(e.target.closest('.lb-form'))note=e.target.value
  if(e.target.closest('.lb-entry'))localText=e.target.value
 })
 root.addEventListener('keydown',e=>{
  if(e.target.closest('.lb-entry')&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){
   e.preventDefault()
   handle('send')
  }
 })
 root.addEventListener('change',e=>{
  if(e.target.matches('.lb-toolbar select'))choose(e.target.value)
  if(!e.target.matches('.lb-tools select'))return
  if(e.target.value==='flow'){e.target.selectedIndex=0;show('flow')}
  else if(e.target.value==='clear'){localText='';draw()}
  else prop(1,Number(e.target.value==='column'))
 })
 // Jumping from the inspector can put another hotspot under a stationary mouse.
 // Only deliberate movement should preview a different selection.
 root.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||(!e.movementX&&!e.movementY))return
  const b=e.target.closest('[data-pin]')
  if(b&&+b.dataset.pin!==activePin)pin(+b.dataset.pin)
 })
 root.addEventListener('pointerout',e=>{
  if(e.pointerType==='mouse'&&e.target.closest('[data-pin]')&&!e.relatedTarget?.closest?.('[data-pin]')&&selectedPin!==activePin)pin(selectedPin)
 })
 root.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if(d.jump)show(d.jump)
  if(d.part){
   choose(d.part)
   const board=$('.lb-board')
   const top=board.offsetTop-$('.lb-nav').offsetHeight
   if(paper.scrollTop>top||paper.scrollTop+paper.clientHeight<board.offsetTop+board.offsetHeight)show('lab')
  }
  if(d.openPart){
   choose(d.openPart)
   if(part==='sender'&&d.from)prop(1,d.from==='welcome'?0:1)
   if(part==='cot'&&d.from==='result')prop(1,1)
   if(part==='outcome'&&d.from==='result')prop(0,0)
   show('lab')
  }
  if(d.prop!==undefined)prop(+d.prop,+d.option)
  if(d.lab)handle(d.lab)
  if(d.tag){
   selection=selection===d.tag?'':d.tag
   draw()
   if(selection==='其他')$('.lb-form textarea').focus({preventScroll:true})
   else $('.lb-tags [data-tag="'+d.tag+'"]').focus({preventScroll:true})
  }
  if(d.scene){scene(d.scene);show('scene')}
  if(d.pin!==undefined){selectedPin=+d.pin;pin(selectedPin)}
 })
 return {markup,sceneMarkup,show,display(active){
  clearTimeout(tick)
  sub.hidden=!active
  if(active){
   scene('welcome')
   choose('sender')
   mark('intro')
   sub.scrollIntoView({block:'nearest'})
  }
 }}
}

