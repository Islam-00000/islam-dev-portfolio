const stack=$('.skills')
const tech=[['HTML','Структура страниц, формы и навигация.'],['CSS','Адаптивная вёрстка, свет, фактуры и переходы.'],['JavaScript','Поворот бейджа, раскачивание ленты и звук в этом портфолио.'],['React Native','Мобильные интерфейсы и работа с файлами на Android.']]
stack.innerHTML='<div class="tools"></div><p></p>'
tech.forEach(([title,desc],i)=>{let b=document.createElement('button');b.textContent=title;b.onclick=()=>{all('.tools button').forEach(el=>el.ariaPressed=String(el===b));$('.skills p').textContent=desc};$('.tools').append(b);if(i===2)b.click()})
stack.insertAdjacentHTML('afterend','<div class="player"><button aria-label="Включить фоновую музыку" id="play">▶</button><div><b>Orbit</b><br><code>Ambient / Loop</code></div><div class="spectrum" aria-hidden="true"></div></div>')
let bars=Array.from({length:34},(_,i)=>{let b=document.createElement('i');b.style.height=8+Math.abs(Math.sin(i*.62)*30)+'px';$('.spectrum').append(b);return b})
let spectrum=new Uint8Array(128)
function meter(){
if(!timer){bars.forEach(b=>b.style.transform='');return}
analyser.getByteFrequencyData(spectrum)
if(!reduce)bars.forEach((b,i)=>b.style.transform='scaleY('+(.13+spectrum[Math.floor(i*.41)]/182)+')')
requestAnimationFrame(meter)}
$('#play').onclick=()=>$('#sound').click()
$('#sound').addEventListener('click',()=>{let b=$('#play');b.textContent=timer?'Ⅱ':'▶';b.ariaLabel=timer?'Остановить музыку':'Включить музыку';$('.player').classList.toggle('playing',!!timer);if(timer)meter();else bars.forEach(b=>b.style.transform='')})
