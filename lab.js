(()=>{
 const menu=$('#menu'),header=$('header')
 function open(state){menu.setAttribute('aria-expanded',state);header.classList.toggle('open',state)}
 menu.onclick=()=>open(!header.classList.contains('open'))
 document.addEventListener('click',e=>{if(!menu.contains(e.target))open(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)})
 const photo=$('.portrait')
 let touch=null,tap=true
 function reveal(e){
 const r=photo.getBoundingClientRect()
 photo.style.setProperty('--mx',100*(e.clientX-r.left)/r.width+'%')
 photo.style.setProperty('--my',100*(e.clientY-r.top)/r.height+'%')
 photo.classList.add('active')
 }
 photo.onpointerdown=e=>{touch=[e.clientX,e.clientY];tap=true;photo.setPointerCapture(e.pointerId);reveal(e)}
 photo.onpointermove=e=>{if(touch&&Math.hypot(e.clientX-touch[0],e.clientY-touch[1])>6)tap=false;reveal(e)}
 photo.onpointerleave=photo.onpointercancel=()=>{photo.classList.remove('active');touch=null}
 photo.onpointerup=e=>{touch=null;if(e.pointerType!=='mouse')photo.classList.remove('active')}
 function applyTheme(comic){
  photo.ariaPressed=String(comic)
  document.documentElement.classList.toggle('comic',comic)
  photo.classList.remove('active')
  photo.querySelector('.touch').innerHTML=comic?'<b>◎</b> Показать фото':'<b>◎</b> Вернуть костюм'
  photo.ariaLabel=comic?'Показать фото и переключить тему':'Вернуть тему Человека-паука'
  document.querySelector('meta[name=theme-color]').content=comic?'#09080b':'#0b0a0a'
 }
 photo.onclick=e=>{if(tap||!e.detail)applyTheme(photo.ariaPressed!=='true')}
 applyTheme(true)
 const {sin,PI,min,random}=Math
 const sky=$('#sky'),c=sky.getContext('2d')
 let skyOn=true,w,h,stars=[]
 function setup(){
 let d=min(devicePixelRatio,2)
 w=sky.clientWidth;h=sky.clientHeight;sky.width=w*d;sky.height=h*d;c.setTransform(d,0,0,d,0,0)

 stars=Array.from({length:Math.round(w*h/6900)+32},()=>[random()*w,random()*h,random()**3,random()*6])
 drawSky(0)
 }
 function drawSky(t){
 c.clearRect(0,0,w,h);c.fillStyle='#fff2e6'
 for(let [x,y,r,p] of stars){
 let Y=(y+t*(r*3+1))%h;c.globalAlpha=(.55+.35*sin(t+p))*(.4+r*.6)
 c.beginPath();c.arc(x,Y,.55+r*1.05,0,7);c.fill()
 if(r>.93){c.fillRect(x-4,Y-.4,8,.8);c.fillRect(x-.4,Y-4,.8,8)}
 }
 for(let i=0;i<4;i++){let f=(i*.27+t*.075)%1,x=((i*.31+.02)%1)*w+f*330-134,y=f*h;let grad=c.createLinearGradient(x-57,y-95,x,y);grad.addColorStop(0,'transparent');grad.addColorStop(1,'#ff8392');c.globalAlpha=.48*sin(f*PI);c.strokeStyle=grad;c.beginPath();c.moveTo(x-57,y-95);c.lineTo(x,y);c.stroke()}
 }
 let last=0
 function tick(t){
 if(!skyOn||document.hidden||reduce)return
 if(t-last>32){drawSky(t/1000);last=t}
 frame=requestAnimationFrame(tick)
 }
 let frame
 function resume(){cancelAnimationFrame(frame);tick(performance.now())}
 new IntersectionObserver(es=>{skyOn=es[0].isIntersecting;resume()}).observe(sky)
 document.addEventListener('visibilitychange',resume)
 new ResizeObserver(setup).observe(sky);setup()
})()
