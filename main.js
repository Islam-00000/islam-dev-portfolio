const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const apps=[
['Сменщик','График смен и зарплата','1.webp','#3076bd','Выбери цикл смен и дату начала. Календарь покажет рабочие дни, а прогноз — часы, аванс и остаток зарплаты. Цифры на экране приведены для примера.','2.1.6'],
['Полка','Поиск по скриншотам','0.webp','#734cd0','Приложение распознаёт русский и английский текст прямо на устройстве. Введи пару слов со скриншота, чтобы найти его, добавить в избранное или разложить снимки по папкам.','1.2.0'],
['Открыткино','Открытки и поздравления','2.webp','#ba709d','Подборки открыток по поводам и времени суток. Можно выбрать готовую картинку, сохранить её в избранное или отправить близким. Кнопка «Сюрприз» поможет с выбором.','2.2']]
const modal=$('dialog')
modal.setAttribute('aria-labelledby','projectTitle')
apps.forEach(([name,label,img,tone,desc,v],i)=>{
 const slot=document.createElement('div')
 slot.className='slot'
 slot.style.setProperty('--tone',tone)
 slot.style.setProperty('--idx',i)
 const b=document.createElement('button')
 b.className='project'
 b.ariaLabel='Открыть проект «'+name+'»'
 b.innerHTML=`<span class="caseText"><span class="chapter"><b>0${i+1}</b> ANDROID / ${v}</span><span class="caseName">${name}</span><span class="subtitle">${label}</span><span class="viewCase">Подробнее <span>↗</span></span></span>
 <span class="poster"><span class="inkNumber" aria-hidden="true">0${i+1}</span><img src="${img}" decoding="async" alt=""></span>`
 b.onclick=()=>{
  $('article').innerHTML=`<code>Android · ${v}</code><h3 id="projectTitle">${name}</h3><p>${desc}</p><img src="${img}" alt="Интерфейс приложения «${name}»">`
  modal.showModal();modal.scrollTop=0
 }
 slot.append(b)
 $('#grid').append(slot)
})
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
function mark(){
$('header').classList.toggle('fixed',scrollY>45)
let i=all('main>section').reduce((n,s,j)=>s.getBoundingClientRect().top<innerHeight*.42?j:n,0)
if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)i=3
all('nav a').forEach((a,j)=>a.classList.toggle('active',j===i)?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))}
addEventListener('scroll',mark);mark()
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let analyser,audio,timer,n=0
$('#sound').onclick=async function(){
if(timer){clearInterval(timer);timer=null;audio.close();this.ariaPressed='false';return}
audio=new AudioContext();analyser=audio.createAnalyser();analyser.fftSize=1024;analyser.connect(audio.destination);this.ariaPressed='true'
function note(){let s=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;s.frequency.value=[146.83,220,293.66,369.99,130.81,196,293.66,329.63][n++%8];g.gain.value=0;g.gain.linearRampToValueAtTime(.047,t+.23);g.gain.exponentialRampToValueAtTime(.0001,t+3);s.connect(g).connect(analyser);s.start();s.stop(t+3)}
note();timer=setInterval(note,630)}




