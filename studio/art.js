(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
const fine=matchMedia('(pointer:fine)').matches
const words=[
['Artiste aquarelliste','Découvrir les collections','L’aquarelle au bout des doigts','Effleurez le papier pour révéler l’œuvre','Tout révéler','Recommencer','Zoom','Diaporama','Contact','Masquer','Afficher','Pause','Cette œuvre m’intéresse'],
['Watercolour artist','Explore collections','Watercolour at your fingertips','Brush the paper to reveal the work','Reveal all','Restart','Zoom','Slideshow','Contact','Hide','Show','Pause','I am interested in this work'],
['Художниця-акварелістка','Переглянути колекції','Акварель на дотик','Торкніться паперу, щоб побачити картину','Показати все','Знову','Зум','Слайди','Контакт','Сховати','Показати','Пауза','Мене цікавить ця робота']]
const t=i=>words[({en:1,uk:2})[document.documentElement.lang]||0][i]
const translate=()=>all('[data-i]').forEach(x=>x.textContent=t(x.dataset.i))
new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
const menu=$('.menu-toggle'),nav=$('.site-nav')
if(nav){
nav.dataset.lenisPrevent=''
if(!nav.querySelector('[href="contact.html"]'))nav.insertAdjacentHTML('beforeend','<a href="contact.html" data-i="8"></a>')
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open'))menu.click()})
}
gsap.registerPlugin(ScrollTrigger)
let lenis
if(motion&&fine&&innerWidth>800){
 lenis=new Lenis({autoRaf:true,anchors:false,lerp:.16})
 new MutationObserver(()=>document.querySelector('dialog[open],.site-nav.is-open')?lenis.stop():lenis.start()).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open','aria-expanded']})
}
document.body.insertAdjacentHTML('beforeend','<div class="progress"></div>')
const scroll=()=>{
 document.body.classList.toggle('past',scrollY>45)
 $('.progress').style.scale=(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+' 1'
}
scroll();addEventListener('scroll',scroll,{passive:true})
// A translucent paper layer dissolves in overlapping blooms.
function paper(canvas){
 canvas.width=740;canvas.height=520
 const c=canvas.getContext('2d')
 function reset(){
 c.globalCompositeOperation='source-over';c.fillStyle='#eee6d9';c.fillRect(0,0,740,520)
 c.globalCompositeOperation='destination-out'
 }
 function bloom(x,y,size){
 const g=c.createRadialGradient(x,y,0,x,y,size)
 g.addColorStop(0,'#000');g.addColorStop(.63,'#000c');g.addColorStop(1,'#0000')
 c.fillStyle=g;c.fillRect(x-size,y-size,size*2,size*2)
 for(let i=0;i<24;i++){
 let a=Math.random()*6.28,r=Math.random()*size*.84
 c.fillStyle='#0002';c.beginPath();c.arc(x+Math.sin(a)*r,y+Math.cos(a)*r,size*Math.random()*.2,0,7);c.fill()
 }
 }
 reset()
 return {reset,bloom,clear:()=>c.clearRect(0,0,740,520)}
}
const cover=$('.cover')
if(cover){
const art=$('.land img'),veil=paper($('.land canvas'))
const slides=[art.src,'1_Floral/aquarelle-florale-18-branches-fleurs-roses.jpeg','1_Floral/aquarelle-florale-01-vase-bleu-fleurs-jaunes.jpg']
let pos=0,paint
function show(delta){
 pos=(pos+delta+3)%3
 art.src=slides[pos]
 $('.controls output').textContent='0'+(pos+1)
 $('.controls i').style.setProperty('--pct',(pos+1)*100/3+'%')
 paint?.kill()
 if(!motion)return veil.clear()
 veil.reset()
 const step={r:5}
 paint=gsap.to(step,{r:510,duration:1.55,ease:'power1.inOut',onUpdate(){
 veil.bloom(480,270,step.r)
 veil.bloom(195,120,step.r*.75)
 veil.bloom(660,65,step.r*.8)
 },onComplete:veil.clear})
}
show(0)
all('.controls button').forEach((b,i)=>b.onclick=()=>show(i?1:-1))
let start
cover.onpointerdown=e=>start=e.clientX
cover.onpointerup=e=>{if(Math.abs(e.clientX-start)>60)show(e.clientX<start?1:-1)}
if(motion){
const h=$('.cover h1')
h.innerHTML=h.innerHTML.replace(/Nadia|Bodnar/g,w=>[...w].map(c=>'<span>'+c+'</span>').join(''))
gsap.from('.cover h1 span',{opacity:0,yPercent:35,duration:.85,stagger:.055,ease:'power3.out'})
gsap.to('.land',{scale:1.21,yPercent:10,scrollTrigger:{trigger:cover,start:'top top',end:'bottom top',scrub:true}})
if(fine)cover.onpointermove=e=>gsap.to(art,{scale:1.045,xPercent:2-4*e.clientX/innerWidth,yPercent:2-4*e.clientY/innerHeight,duration:1.2,overwrite:true})
}
const rail=$('.theme-grid')
if(fine&&motion&&innerWidth>900){
 rail.style.scrollSnapType='none'
 gsap.to(rail,{scrollLeft:()=>rail.scrollWidth-rail.clientWidth,ease:'none',scrollTrigger:{trigger:rail,start:'center center',pin:true,end:()=>'+='+rail.clientWidth,scrub:.45,invalidateOnRefresh:true}})
}
all('.theme-grid a').forEach((a,i)=>{
 a.onpointerenter=()=>document.body.style.backgroundColor=['#f3dfe0','#ecdbcc','#f3ecd9','#dae5e9','#eee1d0'][i]
 a.onpointerleave=()=>document.body.style.backgroundColor=''
})
$('#home-latest').insertAdjacentHTML('afterend','<div class="lab"><small data-i="3"></small><h2 data-i="2"></h2><div class="pool"><canvas></canvas></div><button data-i="4"></button><button data-i="5"></button></div>')
$('.pool').style.backgroundImage='url("1_Floral/aquarelle-florale-10-paysage-orageux-phare-fleurs.jpg")'
const pad=$('.pool canvas'),p=paper(pad)
function seed(){p.reset();p.bloom(410,270,142);p.bloom(315,210,90)}
seed()
function brush(e){
 const b=pad.getBoundingClientRect(),x=(e.clientX-b.left)*740/b.width,y=(e.clientY-b.top)*520/b.height
 p.bloom(x,y,68)
 if(motion&&e.type==='pointerdown'){
 const dot={r:50};gsap.to(dot,{r:128,duration:.65,onUpdate:()=>p.bloom(x,y,dot.r)})
 }
}
pad.onpointerdown=pad.onpointermove=brush
$('.lab button').onclick=p.clear;$('.lab button:last-child').onclick=seed
}
if($('.bio-grid'))$('.bio-grid').insertAdjacentHTML('afterend','<svg class="route" viewBox="0 0 720 205"><path d="M92 150Q190 -50 350 95T622 50" fill="none" stroke="#984b36" stroke-dasharray="4 5" stroke-width="2"/><g fill="#984b36"><circle cx="92" cy="150" r="6"/><circle cx="622" cy="50" r="6"/></g><g font-family="Art" font-size="29"><text x="40" y="188">Rivesaltes</text><text x="546" y="34">Kossiv</text></g></svg>')
if(motion){
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 observer.unobserve(target)
 gsap.from(target,{y:32,opacity:0,duration:.85,ease:'power3.out',clearProps:'transform,opacity'})
}),{rootMargin:'0px 0px 40px'})
all('h2,.quote-block,.wall-item,.timeline-card,.event-card,.about-page .list>*,.route,.gallery-item').forEach(x=>observer.observe(x))
if(fine&&innerWidth>800){
const ring=document.createElement('div')
ring.style.cssText='position:fixed;pointer-events:none;z-index:99;border:1px solid #fff;width:32px;height:32px;border-radius:50%;mix-blend-mode:difference;top:-16px;left:-16px;opacity:0'
document.body.append(ring)
document.onpointermove=e=>gsap.to(ring,{x:e.clientX,y:e.clientY,scale:e.target.closest('button,a')?1.6:1,opacity:1,overwrite:true,duration:.22})
}
}


if(cover){
 $('.enter').onclick=e=>{
 e.preventDefault()
 const target=$('#collections').offsetTop-70
 if(!motion)return scrollTo(0,target)
 const slide={y:scrollY}
 const jump=gsap.to(slide,{y:target,duration:.85,ease:'power2.inOut',onUpdate:()=>window.scrollTo(0,slide.y),onComplete:cleanup})
 function cancel(){jump.kill();cleanup()}
 function cleanup(){for(const event of ['wheel','touchstart'])removeEventListener(event,cancel)}
 for(const event of ['wheel','touchstart'])addEventListener(event,cancel,{passive:true})
 }
 const backdrop=document.createElement('div')
 backdrop.className='wash'
 $('#collections').prepend(backdrop)
 if(fine)all('.theme-grid a').forEach(a=>{
 a.addEventListener('pointerenter',()=>{
 backdrop.style.backgroundImage='url("'+a.querySelector('img').currentSrc+'")'
 backdrop.style.opacity='.22'
 })
 a.addEventListener('pointerleave',()=>backdrop.style.opacity=0)
 })
}
const theme=$('[data-gallery-wall]')?.dataset.galleryWall
const effects={
 portraits:{filter:'blur(14px)',scale:1.1},
 illustrations:{clipPath:'inset(0 100% 0 0)'},
 paysages:{scale:1.28,yPercent:6},
 city:{xPercent:50,opacity:0},
 floral:{clipPath:'circle(0% at 45% 45%)'}
}
if(motion&&effects[theme]){
 const photos=all('.page-hero .gallery-item img')
 photos.forEach(photo=>photo.style.animation='none')
 if(photos.length)gsap.fromTo(photos,effects[theme],{duration:1.55,stagger:.13,ease:'power2.out',clearProps:'transform,filter,clipPath',clipPath:theme==='floral'?'circle(85% at 45% 45%)':'inset(0% 0% 0% 0%)',filter:'blur(0px)',xPercent:0,yPercent:0,scale:1,opacity:1})
}
const dialog=$('.lightbox-overlay')
if(dialog){
 dialog.dataset.lenisPrevent=''
 dialog.insertAdjacentHTML('beforeend','<div class="tools">'+[6,7,8,9].map(n=>'<button data-i="'+n+'"></button>').join('')+'</div>')
 const img=$('.lightbox-img'),[zoom,play,contact,hide]=all('.tools button')
 let timer,origin
 function stop(){
 clearInterval(timer);timer=null
 play.dataset.i=7;play.textContent=t(7)
 }
 function center(){img.style.transformOrigin='center'}
 function toggle(){stop();center();dialog.classList.toggle('magnify')}
 zoom.onclick=img.onclick=toggle
 img.onpointermove=e=>{
 if(!dialog.classList.contains('magnify'))return
 const b=img.parentNode.getBoundingClientRect()
 img.style.transformOrigin=(e.clientX-b.left)*100/b.width+'% '+(e.clientY-b.top)*100/b.height+'%'
 }
 play.onclick=()=>{
 if(timer)return stop()
 dialog.classList.remove('magnify')
 timer=setInterval(()=>$('.lightbox-next').click(),4500)
 play.dataset.i=11;play.textContent=t(11)
 }
 hide.onclick=()=>{
 const hidden=dialog.classList.toggle('quiet')
 hide.dataset.i=hidden?10:9;hide.textContent=t(hide.dataset.i)
 }
 contact.onclick=()=>{
 const title=img.alt+' · '+decodeURIComponent(img.src.split('/').pop())
 location.href='contact.html?art='+encodeURIComponent(title)
 }
 document.addEventListener('click',e=>{
 const item=e.target.closest('.artwork-trigger,.gallery-item,.event-card img,.panel-image img')
 origin=item?.getBoundingClientRect()
 },true)
 new MutationObserver(()=>{
 dialog.classList.remove('magnify')
 if(!dialog.open)return
 if(motion&&origin){
 const r=origin
 img.animate([{transform:'translate('+(r.x+r.width/2-innerWidth/2)+'px,'+(r.y+r.height/2-innerHeight/2)+'px) scale(.3)',opacity:.3},{transform:'none',opacity:1}],{duration:480,easing:'cubic-bezier(.2,.7,.2,1)'})
 origin=null
 }
 }).observe(img,{attributes:true,attributeFilter:['src']})
 dialog.addEventListener('close',()=>{stop();if(dialog.classList.contains('quiet'))hide.click();dialog.classList.remove('magnify')})
}
const subject=new URLSearchParams(location.search).get('art')
if(subject)all('[data-contact-trigger]').forEach(a=>{
 const info=document.createElement('p');info.textContent=subject.slice(0,200);a.before(info)
 a.dataset.subject='?subject='+encodeURIComponent(t(12)+' — '+subject.slice(0,200))
})
translate()
})();





