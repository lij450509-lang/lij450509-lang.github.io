// Original RPDC stills and animations are paired by article number.
// Only open the large GIF for the current article, never for the whole grid.
function setupPrincipleArt(){
 const picture=$('notePicture'),still=$('noteStill'),motion=$('noteMotion')
 let animated=!reduce.matches,current
 function showMotion(on){
  motion.hidden=!on
  still.hidden=on
  picture.title=picture.ariaLabel=on?'显示静图':'播放动图'
  picture.querySelector('span').textContent=on?'Ⅱ':'▶'
 }
 function render(){
  showMotion(false)
  picture.disabled=false
  motion.removeAttribute('src')
  if(animated&&current)motion.src=current.gif
 }
 motion.onload=()=>{if(current&&animated)showMotion(true)}
 motion.onerror=()=>{
  showMotion(false)
  picture.disabled=true
  picture.title=picture.ariaLabel='动图不可用，显示静图'
 }
 picture.onclick=()=>{animated=motion.hidden;render()}
 reduce.addEventListener('change',()=>{
  animated=!reduce.matches
  if(current)render()
 })
 return {
  show(note){
   current=note
   still.src=note.png
   render()
  },
  clear(){
   current=null
   motion.removeAttribute('src')
   showMotion(false)
  }
 }
}
