(()=>{
const card=$('#pass'), stage=$('.stage'), cloth=$('#ribbon'),g=cloth.getContext('2d')
const {sin,cos,hypot,atan2,PI,min,max,abs}=Math
const limit=(n,a,b)=>max(a,min(n,b))
const pattern=document.createElement('canvas'),p=pattern.getContext('2d')
pattern.width=96;pattern.height=560
const band=p.createLinearGradient(0,0,96,0)
;['#747170','#1c1919','#101010','#2e2827','#111010','#655e5a'].forEach((v,i)=>band.addColorStop([0,.09,.19,.53,.9,1][i],v))
p.fillStyle=band;p.fillRect(0,0,96,560)
for(let i=-96;i<560;i+=5){p.beginPath();p.strokeStyle='#ffffff18';p.moveTo(0,i);p.lineTo(96,i+32);p.stroke()}
p.translate(48,280);p.rotate(PI/2);p.textAlign='center';p.textBaseline='middle'
p.fillStyle='#ff374e';p.font='bold 62px Arial';p.fillText('✳',-224,1)
p.fillStyle='#f1f3ea';p.font='bold 57px Arial';p.fillText('I S L A M . D E V',31,0)
let W,H,D,em,bh,bw,len,arm,bob,end,chain,base,rest,active=null,last=0,acc=0,view=true,tilt=0,turn=0,spin=0,bend=0,clock=0,mouse=0
const rotor=card.querySelector('.rotor')
let targetFace=0, angle=0, speed=0
function flip(direction){
 targetFace+=direction*180
 const back=!!(targetFace%360)
 card.setAttribute('aria-pressed',String(back))
 card.setAttribute('aria-label',back?'Вернуть фото Ислама':'Перевернуть бейдж и показать QR-код Telegram')
 card.querySelector('.front').setAttribute('aria-hidden',String(back))
 card.querySelector('.back').setAttribute('aria-hidden',String(!back))
 $('.hint b').textContent=back?'Обратно ↔':'Листай ↔'
 if(reduce){angle=targetFace;speed=0}
}
const N=9,step=1/120
const point=(x,y,m)=>({x,y,px:x,py:y,m})
function init(){
 W=stage.clientWidth;H=stage.clientHeight;em=card.offsetWidth/18;bh=card.offsetHeight;bw=card.offsetWidth
 base=stage.offsetTop;let R=stage.getBoundingClientRect()
 rest=parseFloat(getComputedStyle(card).top)
 D=min(2,devicePixelRatio||1)
 cloth.width=Math.ceil(2*W*D);cloth.height=Math.ceil((H+base+30)*D)
 cloth.style.width=2*W+'px';cloth.style.height=H+base+30+'px'
 arm=bh*.5+em*1.48
 len=max(35,rest-arm+base+24)
 let a=reduce?0:innerWidth<=800?-.089:.24
 chain=Array.from({length:N+1},(_,i)=>point(len*i/N*sin(a),-base-24+len*i/N*cos(a),i===0?0:i===N?.95:5))
 end=chain[N];bob=point(end.x+arm*sin(a),end.y+arm*cos(a),.38)
 active=null;acc=0;turn=spin=bend=0
 draw()
}
function constraint(a,b,d,k=1){
 const x=b.x-a.x,y=b.y-a.y,L=hypot(x,y)||.001
 const f=(1-d/L)*k/(a.m+b.m)
 a.x+=x*f*a.m;a.y+=y*f*a.m;b.x-=x*f*b.m;b.y-=y*f*b.m
}
function simulate(dt){
 clock+=dt
 const flipping=active?.mode==='flip'
 const goal=targetFace+(flipping?limit(active.dx/bw*210,-165,165):0)
 speed=(speed+(goal-angle)*(flipping?.095:.028))*(flipping?.53:.76)
 angle+=speed
 if(abs(angle-goal)+abs(speed)<.015){angle=goal;speed=0}
 const gravity=(len+arm)*21
 const wind=reduce||targetFace%360?0:sin(clock*1.68)*.039+sin(clock*2.9)*.008
 for(let q of [...chain.slice(1),bob]){
 let vx=(q.x-q.px)*(q===bob?.995:.989),vy=(q.y-q.py)*.986
 q.px=q.x;q.py=q.y;q.x+=vx+wind*gravity*dt*dt;q.y+=vy+gravity*dt*dt
 }
 const a=atan2(bob.x-end.x,bob.y-end.y)
 let fx=0,fy=0
 if(active&&!flipping){
 const gripX=bob.x+active.gx*cos(a)+active.gy*sin(a),gripY=bob.y-active.gx*sin(a)+active.gy*cos(a)
 fx=limit(active.x-gripX,-bw*.5,bw*.5)
 fy=limit(active.y-gripY,-bh*.5,bh*.5)
 bob.px+=.18*(bob.x-bob.px);bob.py+=.18*(bob.y-bob.py)
 end.px+=.14*(end.x-end.px);end.py+=.14*(end.y-end.py)
 }
 for(let j=0;j<14;j++){
 if(active&&!flipping){
 let share=limit(-active.gy/arm,0,.92)
 bob.x+=fx*.006*(1-share);bob.y+=fy*.006*(1-share)
 end.x+=fx*.006*share;end.y+=fy*.006*share
 }
 for(let i=1;i<=N;i++)constraint(chain[i-1],chain[i],len/N,active&&!flipping?.28:.94)
 constraint(end,bob,arm)
 let bound=active?W*.65:W*.56
 if(abs(bob.x)>bound)bob.x=limit(bob.x,-bound,bound)
 }
 let target=targetFace%360&&!active?0:limit((bob.x-bob.px)*35/em+fx*.16+mouse,-37,37)
 spin+=(target-turn)*.035;spin*=.89;turn+=spin
 bend+=((active?limit(-fy*.19,-18,18):0)-bend)*.12
 tilt=-atan2(bob.x-end.x,bob.y-end.y)
}
function draw(){
 const a=-atan2(bob.x-end.x,bob.y-end.y)
 const x=end.x-em*1.48*sin(a),y=end.y+em*1.48*cos(a)-rest
 card.style.transform='translate3d('+x+'px,'+y+'px,0) perspective(1000px) rotateZ('+a+'rad) rotateY('+turn+'deg) rotateX('+bend+'deg)'
 rotor.style.transform='rotateY('+angle+'deg)'
 card.style.setProperty('--gloss',limit(52+turn*1.8+a*80+sin(angle*PI/180)*48,0,100)+'%')
 g.setTransform(D,0,0,D,W*D,(base+30)*D);g.clearRect(-W,-base-30,2*W,H+base+30)
 let offset=0
 for(let i=0;i<N;i++){
 const c=chain[i],b=chain[i+1],u=b.x-c.x,v=b.y-c.y,d=hypot(u,v),r=-atan2(u,v)
 g.save();g.translate(c.x,c.y);g.rotate(r)
 let width=2.44*em*(1-.09*abs(sin(i*.26+turn*.026)))*(1-.69*abs(sin(angle*PI/180))*(i/N)**2)
 let lines=Math.ceil(d/2)
 for(let j=0;j<lines;j++){
 const yy=j*d/lines,src=((offset+yy)*96/(2.44*em))%560
 g.drawImage(pattern,0,src,96,min(560-src,d/lines*96/(2.44*em)+.5),-width/2,yy-.4,width,d/lines+1)
 }
 g.restore();offset+=d
 }
}
function pos(e){
 let r=stage.getBoundingClientRect()
 return [e.clientX-r.left-W/2,e.clientY-r.top]
}
card.addEventListener('pointerdown',e=>{
 if(active||e.button!==0)return
 let [x,y]=pos(e),dx=x-bob.x,dy=y-bob.y
 active={id:e.pointerId,x,y,t:e.timeStamp,startTime:e.timeStamp,speed:0,dx:0,dy:0,mode:null,gx:dx*cos(tilt)+dy*sin(tilt),gy:-dx*sin(tilt)+dy*cos(tilt),x0:x,y0:y}
 card.setPointerCapture(e.pointerId);$('.hint').style.opacity=0
})
card.onpointermove=e=>{
 if(active?.id!==e.pointerId)return
 let [x,y]=pos(e)
 active.dx=x-active.x0;active.dy=y-active.y0
 if(!active.mode&&hypot(active.dx,active.dy)>9)
  active.mode=abs(active.dx)>abs(active.dy)*1.6&&e.timeStamp-active.startTime<290?'flip':'drag'
 active.speed=limit((x-active.x)/max(5,e.timeStamp-active.t),-1.6,1.6);active.t=e.timeStamp;active.x=limit(x,-W*.62,W*.62);active.y=limit(y,bh*.25,H+bh*.22)
}
function release(e){
 if(active?.id!==e.pointerId)return
 const {dx,dy,mode,speed:v,t}=active
 if(e.type==='pointerup'){
  if(mode==='flip'){
   if(abs(dx)>bw*.22||(abs(dx)>17&&abs(v)>.42&&e.timeStamp-t<90))flip(Math.sign(dx))
  }else if(!mode&&hypot(dx,dy)<10)flip(1)
  else if(e.timeStamp-t<60)bob.px-=v*bw*.022
 }
 active=null;$('.hint').style.opacity=1
}
for(let event of ['pointerup','pointercancel','lostpointercapture'])card.addEventListener(event,release)
card.onkeydown=e=>{if([' ','Enter','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();if(!e.repeat)flip(e.key==='ArrowLeft'?-1:1)}}
card.onclick=e=>{if(!e.detail&&!e.pointerType)flip(1)}
addEventListener('pointermove',e=>{if(!reduce&&e.pointerType==='mouse')mouse=(e.clientX/innerWidth-.5)*16})
function animate(t){
 requestAnimationFrame(animate)
 if(!view||document.hidden){last=t;return}
 acc+=min((t-last)/1000,.05);last=t
 while(acc>=step){simulate(step);acc-=step}
 draw()
}
new IntersectionObserver(es=>{view=es[0].isIntersecting}).observe(stage)
init();new ResizeObserver(init).observe(stage);document.fonts.ready.then(init);requestAnimationFrame(animate)
})()

