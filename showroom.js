(()=>{
 const phone=$('.device'),screen=$('.screen'),info=$('.deviceInfo'),dots=$('.dots')
 let idx=0,down=null
 apps.forEach(([name,_,img],i)=>{
  let shot=document.createElement('img')
  shot.loading='lazy';shot.src=img;shot.alt=name;shot.draggable=false
  screen.append(shot)
  let dot=document.createElement('button')
  dot.ariaLabel=name;dot.onclick=()=>show(i)
  dots.append(dot)
 })
 function show(i){
  let old=idx;idx=(i+apps.length)%apps.length
  const [name,desc,,,,v]=apps[idx]
  Array.from(screen.children).forEach((el,k)=>{el.classList.toggle('selected',k===idx);el.setAttribute('aria-hidden',k!==idx)})
  Array.from(dots.children).forEach((el,k)=>el.ariaPressed=String(k===idx))
  info.innerHTML='<b>'+name+'</b> <span>v'+v+'</span><div>'+desc+'</div>'
  if(!reduce&&old!==idx){
   let direction=(idx-old+apps.length)%apps.length===1?1:-1
   phone.animate([{transform:'rotateY(-14deg) rotateZ(-5deg)'},{transform:'rotateY('+(-14-42*direction)+'deg) rotateZ(-3deg) scale(.93)',offset:.38},{transform:'rotateY(-14deg) rotateZ(-5deg)'}],{duration:540,easing:'ease-in-out'})
  }
 }
 show(0)
 $('.prev').onclick=()=>show(idx-1);$('.next').onclick=()=>show(idx+1)
 phone.onpointerdown=e=>{if(down||e.button!==0)return;down={id:e.pointerId,x:e.clientX,y:e.clientY};phone.setPointerCapture(e.pointerId)}
 phone.onpointermove=e=>{if(!down||down.id!==e.pointerId||reduce)return;const d=Math.max(-36,Math.min(36,(e.clientX-down.x)*.42));phone.style.transform='rotateY('+(-14+d)+'deg) rotateZ(-5deg)'}
 phone.onpointerup=e=>{
  if(!down||down.id!==e.pointerId)return
  let dx=e.clientX-down.x
  if(Math.abs(dx)>25||Math.hypot(dx,e.clientY-down.y)<8)show(idx+(dx>25?-1:1))
  down=null;phone.style.transform=''
 }
 phone.onlostpointercapture=()=>{down=null;phone.style.transform=''}
 phone.onkeydown=e=>{if(['Enter',' ','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(idx+(e.key==='ArrowLeft'?-1:1))}}
 phone.onclick=e=>{if(!e.detail&&!e.pointerType)show(idx+1)}
})()
