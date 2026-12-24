const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],main=$('main'),body=document.body

const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
const touchPortrait=()=>innerWidth<=1400&&matchMedia('(orientation:portrait)').matches&&(navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent));
const syncTouchLayout=()=>body.classList.toggle('touch-portrait',touchPortrait());syncTouchLayout();addEventListener('resize',syncTouchLayout,{passive:true});

const saved=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('nb3-'+key))??fallback}catch{return fallback}}

function keep(k,v){try{localStorage.setItem('nb3-'+k,JSON.stringify(v))}catch{}}

let lang=body.dataset.locale?Number(body.dataset.locale):saved('lang',0),favs=saved('favorites',[]),cleanup=[],route='',timer,audio,master,notes,trackedInitial=false

if(![0,1,2].includes(lang))lang=0
 favs=Array.isArray(favs)?[...new Set(favs.filter(id=>Number.isInteger(id)&&works[id]))]:[]
const T=(s)=>s.split('|')[lang]||s.split('|')[0]
const artistName=()=>T('Nadia Bodnar|Nadia Bodnar|Надія Боднар')

const labels=['Floral|Flowers|Квіти','Portraits|Portraits|Портрети','Paysages|Landscapes|Пейзажі','Vie citadine|City life|Місто','Illustrations|Illustrations|Ілюстрації','Derniers ajouts|New works|Новинки']

const groups=[0,28,79,99,131,works.length],covers=[17,40,81,104,131,147],group=id=>groups.findLastIndex(i=>id>=i)

const cat='Collections|Collections|Колекції',visit='Galerie numérique|Digital gallery|Цифрова галерея',artist='L’artiste|The artist|Художниця',expo='Expositions|Exhibitions|Виставки',contact='Contact|Contact|Контакт',favorites='Favoris|Favourites|Обране',share='Partager|Share|Поділитися',home='Accueil|Home|Головна',room='Voir chez soi|In a room|В інтер’єрі'

const routeToFile={home:'index.html',catalog:'floral.html','collection/0':'floral.html','collection/1':'portraits.html','collection/2':'paysages.html','collection/3':'vie-citadine.html','collection/4':'illustrations.html','collection/5':'derniers-ajouts.html',about:'about.html',expos:'expositions.html',contact:'contact.html'}

const galleryUrl=id=>'galerie-numerique.html?lang='+['fr','en','uk'][lang]+(id>0?'&work='+id+'&visit=1':'')
const link=(href,label,cl='')=>href.startsWith('tour/')?'<a class="'+cl+'" href="'+galleryUrl(Number(href.slice(5)))+'">'+T(label)+'</a>':routeToFile[href]?'<a class="'+cl+'" href="'+routeToFile[href]+'" data-route="'+href+'">'+T(label)+'</a>':'<a class="'+cl+'" href="#'+href+'">'+T(label)+'</a>'

const action=(href,label)=>link(href,T(label)+' <b>↗</b>','action')
const arAction=i=>'<a class="action ar-art-link" href="voir-chez-soi.html?id='+Number(i)+'&amp;lang='+['fr','en','uk'][lang]+'">'+T('Voir sur mon mur en RA|See on my wall in AR|Переглянути на моїй стіні в AR')+' <b>↗</b></a>'

const pic=(i,cls='')=>'<img class="'+cls+'" loading="lazy" decoding="async" src="'+works[i].thumb+'" srcset="'+works[i].small+' 320w, '+works[i].thumb+' 640w" sizes="'+(touchPortrait()?'(max-width:1400px) 46vw, 30vw':'(max-width:900px) 46vw, 30vw')+'" width="'+works[i].w+'" height="'+works[i].h+'" alt="'+artworkAlt(works[i]).replaceAll('"','&quot;')+'">'

const nums=g=>g===5?recent:works.slice(groups[g],groups[g+1]).map(w=>w.id)

const savedButton=id=>'<button class="save" aria-label="'+T(favorites)+'" data-save="'+id+'">♡</button>'

const socials=(cls='')=>'<div class="socials '+cls+'" aria-label="'+T('Profils en ligne|Online profiles|Онлайн-профілі')+'"><a class="action social-pill" href="https://www.instagram.com/nadiabodnarfrance/" target="_blank" rel="noopener noreferrer" aria-label="Instagram '+artistName()+'"><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0-6 0Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="16.9" cy="7.1" r="1.1" fill="currentColor"/></svg> Instagram ↗</a><a class="action social-pill" href="https://www.artsper.com/fr/artistes-contemporains/france/128556/nadia-bodnar" target="_blank" rel="noopener noreferrer">Artsper ↗</a><a class="action social-pill" href="https://www.artmajeur.com/nadia-bodnar" target="_blank" rel="noopener noreferrer">Artmajeur ↗</a></div>'

const cardMeta=w=>{const bits=[w.dimensions,w.sold?'<span class="badge-sold">'+T('Vendu|Sold|Продано')+'</span>':w.price].filter(Boolean);return bits.length?'<div class="card-meta">'+bits.join(' · ')+'</div>':''}

function cards(ids){return '<div class="grid">'+ids.map(i=>'<article class="card"><a data-show="'+i+'" href="'+['','en-','uk-'][lang]+works[i].url+'">'+pic(i)+'<h3>'+artworkTitle(works[i])+'</h3>'+cardMeta(works[i])+'</a>'+savedButton(i)+'</article>').join('')+'</div>'}

function toast(msg){$('#tip').textContent=msg;gsap.fromTo('#tip',{opacity:1},{opacity:0,delay:1.9,duration:.3,overwrite:true})}

function sync(){

 $('.heart sup').textContent=favs.length||''

 all('[data-save]').forEach(b=>{let yes=favs.includes(+b.dataset.save);b.classList.toggle('on',yes);b.setAttribute('aria-pressed',yes);b.textContent=yes?'♥':'♡'})

}

function ensureCyrillic(){
 if(lang!==2||$('#cyr-fonts'))return
 const l=document.createElement('link');l.id='cyr-fonts';l.rel='stylesheet'
 l.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Manrope:wght@500&display=swap&subset=cyrillic'
 document.head.append(l)
}

function ensureUmami(){
 if(window.__NADIA_ANALYTICS_LOADED__)return
 const host=location.hostname.toLowerCase()
 if(location.protocol==='file:'||host==='localhost'||host==='127.0.0.1'||host==='::1')return
 window.__NADIA_ANALYTICS_LOADED__=true
 const s=document.createElement('script');s.defer=true;s.src='https://cloud.umami.is/script.js'
 s.setAttribute('data-website-id','11158ec6-7e48-4090-9d6f-b28b570a0a4f')
 s.setAttribute('data-domains','nadia-bodnar.fr,www.nadia-bodnar.fr')
 document.head.append(s)
}
ensureUmami()

function chrome(){

 document.documentElement.lang=['fr','en','uk'][lang]
 $('.brand')?.setAttribute('aria-label',artistName())

 ensureCyrillic()

 $('nav').innerHTML=link('catalog',cat)+link('colors',T('Couleurs|Colours|Кольори'))+link('tour/0',visit)+link('about',artist)+link('expos',expo)

 $('#dock').innerHTML=link('home','⌂')+link('catalog',cat)+link('tour/0',visit)+link('favoris',favorites)

 $('#sound').setAttribute('aria-label',T('Ambiance sonore|Ambient sound|Звукова атмосфера'))

 $('#night').setAttribute('aria-label',T('Galerie nocturne|Night gallery|Нічна галерея'))

 $('.heart').setAttribute('aria-label',T(favorites))

 $('#night').textContent=body.classList.contains('dark')?'☀':'☾'

 let hl=$('header .header-lang')
 if(!hl&&$('header aside')){
  hl=document.createElement('div');hl.className='header-lang';hl.setAttribute('role','group')
  hl.innerHTML=['FR','EN','UA'].map((c,i)=>'<button type="button" data-lang="'+i+'" aria-label="'+c+'">'+c+'</button>').join('')
  $('header aside').append(hl)
 }
 if(hl){
  hl.setAttribute('aria-label',T('Langue|Language|Мова'))
  hl.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===lang)))
 }

 sync()

}

body.classList.toggle('dark',saved('dark',false))

$('#night').onclick=()=>{body.classList.toggle('dark');keep('dark',body.classList.contains('dark'));chrome();if($('.frame'))render()}

let tilting=false

function incline(e){

 const image=$('.heroart img')

 if(image&&e.gamma!==null)gsap.to(image,{xPercent:Math.max(-2,Math.min(2,e.gamma/12)),yPercent:Math.max(-2,Math.min(2,(e.beta-45)/15)),duration:.6,overwrite:true})

}

function closeMenu(restoreFocus=false){

 const had=$('.menuPanel');had?.remove();body.classList.remove('open');$('#menu').setAttribute('aria-expanded',false)

 if(had&&restoreFocus)$('#menu').focus()

}

$('#menu').onclick=()=>{

 if($('.menuPanel'))return closeMenu(true)

 body.classList.add('open');$('#menu').setAttribute('aria-expanded',true)

 const routes=[...extraRoutes,['home',home,14],['catalog',cat,17],['tour/0',visit,79],['collection/5',labels[5],147],['about',artist,40],['expos',expo,98],['favoris',favorites,81],['contact',contact,11]]

 body.insertAdjacentHTML('beforeend','<div class="menuPanel" role="dialog" aria-modal="true" aria-label="Menu"><div>'+routes.map(([path,label])=>link(path,label)).join('')+'<div class="row" style="margin-top:24px">'+['FR','EN','UA'].map((l,i)=>'<button data-lang="'+i+'" class="action '+(i===lang?'selected':'')+'">'+l+'</button>').join('')+'</div>'+socials('socials--menu')+'</div><img src="'+works[14].thumb+'" alt=""></div>')

 $('.menuPanel a')?.focus()

 if(motion&&'DeviceOrientationEvent' in window&&matchMedia('(pointer:coarse)').matches){

 const tilt=document.createElement('button');tilt.className='action';tilt.style.marginTop='16px'

 tilt.textContent=T('Inclinaison|Tilt|Нахил')+(tilting?' ✓':'')

 tilt.onclick=async()=>{

 try{

 if(!tilting&&DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=='granted')return

 tilting=!tilting

 if(tilting)addEventListener('deviceorientation',incline);else removeEventListener('deviceorientation',incline)

 closeMenu()

 }catch{toast(T('Capteur indisponible|Sensor unavailable|Датчик недоступний'))}

 }

 $('.menuPanel div').append(tilt)

 }

 all('.menuPanel a').forEach((a,i)=>a.onpointerenter=()=>$('.menuPanel img').src=works[routes[i][2]].thumb)

 if(motion)gsap.from('.menuPanel a',{opacity:0,y:18,stagger:.04})

}

function note(freq,volume=.05){

 if(!audio||!master.gain.value)return

 const osc=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime

 osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(volume,now+.03);gain.gain.exponentialRampToValueAtTime(.0001,now+3)

 osc.connect(gain);gain.connect(master);osc.start();osc.stop(now+3)

}

let soundOn=saved('sound',true),speaking=false
function duck(on){
 speaking=on
 if(master)master.gain.setTargetAtTime(on?.19:1.35,audio.currentTime,.12)
}
async function startAmbient(){
 if(!soundOn||document.hidden||!window.AudioContext)return

 if(!audio){

 audio=new AudioContext();master=audio.createGain();master.connect(audio.destination)

 const noise=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate),samples=noise.getChannelData(0)

 for(let i=0;i<samples.length;i++)samples[i]=(Math.random()-.5)*.11

 const source=audio.createBufferSource(),filter=audio.createBiquadFilter();filter.frequency.value=670;source.buffer=noise;source.loop=true;source.connect(filter);filter.connect(master);source.start()

 }

 try{await audio.resume()}catch{return}
 if(notes||!soundOn||document.hidden||audio.state!=='running')return
 duck(speaking)
 let j=0;const music=()=>note([293.66,440,587.33,659.26,493.88,392,329.63,440][j++%8])

 music();notes=setInterval(music,2350)

}

function applySound(){
 $('#sound').setAttribute('aria-pressed',String(soundOn))
 if(soundOn&&!document.hidden)startAmbient()
 else{clearInterval(notes);notes=null;audio?.suspend()}
}
$('#sound').onclick=()=>{soundOn=!soundOn;keep('sound',soundOn);applySound()}
for(const event of ['pointerdown','touchend','keydown','click'])addEventListener(event,e=>{
 if(!e.target.closest?.('#sound')&&audio?.state!=='running')startAmbient()
},{passive:true})
document.addEventListener('visibilitychange',applySound)
applySound()
let last=0

addEventListener('scroll',()=>{

 body.classList.toggle('scrolled',scrollY>55)

 body.classList.toggle('down',scrollY>last&&scrollY>90)

 last=scrollY

},{passive:true})

// The ornamental ring is a precise, optional pointer for clickable controls only.
// Native cursors remain on text, input, zoom/drag and canvas; inactive JS cannot hide them.
const ring=$('#ring'),ringMedia=matchMedia('(min-width:901px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)')
let ringTarget=null
function clearPointerHalo(){
 ringTarget?.classList.remove('ring-target')
 ringTarget=null
 ring?.classList.remove('is-active')
}
if(ring&&CSS.supports('selector(:has(*))')){
 ring.setAttribute('aria-hidden','true')
 const follow=e=>{
  const el=e.target
  if(e.pointerType!=='mouse'||!ringMedia.matches||body.matches('.touch-portrait,.touring')||document.hidden||!(el instanceof Element)||$('dialog[open]'))return clearPointerHalo()
  if(el.closest('canvas,iframe,input,textarea,select,dialog,[contenteditable=true],[draggable=true],.leaflet-container,.paper,.tour,.frame'))return clearPointerHalo()
  const target=el.closest('a[href],button:not(:disabled)')
  if(!target||target.closest('[inert],[aria-disabled=true]'))return clearPointerHalo()
  if(target!==ringTarget){
   clearPointerHalo()
   if(getComputedStyle(el).cursor!=='pointer')return
   ringTarget=target
   target.classList.add('ring-target')
  }
  ring.style.left=e.clientX+'px'
  ring.style.top=e.clientY+'px'
  ring.classList.add('is-active')
 }
 document.addEventListener('pointermove',follow,{passive:true})
 document.addEventListener('pointerover',follow,{passive:true})
 document.addEventListener('pointerout',e=>{if(ringTarget&&!ringTarget.contains(e.relatedTarget))clearPointerHalo()},{passive:true})
 document.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')clearPointerHalo()},{passive:true})
 document.documentElement.addEventListener('pointerleave',clearPointerHalo)
 for(const event of ['pointercancel','dragstart','keydown','visibilitychange'])document.addEventListener(event,clearPointerHalo,{passive:true})
 for(const event of ['blur','scroll','resize','pagehide'])window.addEventListener(event,clearPointerHalo,{passive:true})
 ringMedia.addEventListener('change',clearPointerHalo)
}
const landing=()=>`<div class="cover">

<div class="heroart"><img fetchpriority="high" decoding="async" src="${works[14].src}" alt="${artworkTitle(works[14])}"><canvas></canvas></div>

<div class="intro"><small>${T('Artiste aquarelliste|Watercolour artist|Художниця-акварелістка')}</small><h1>${T('Nadia|Nadia|Надія')}<br><em>${T('Bodnar|Bodnar|Боднар')}</em></h1>

<a class="primary action" href="#chapters">${T('Explorer les collections|Explore collections|До колекцій')} <b>↓</b></a><a href="#colors" class="newway">${T('Par couleur|By colour|За кольором')} ↗</a>${socials('socials--hero')}</div>

<div class="foot"><div class="steps"><button class="round" aria-label="${T('Précédent|Previous|Попередня')}"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 12H4M11 5l-7 7 7 7"/></svg></button><button class="round" aria-label="${T('Suivant|Next|Наступна')}"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12H20M13 5l7 7-7 7"/></svg></button><div class="num"><output>01</output><i></i> / 04</div></div>

<a class="caption"></a></div></div>

<div class="deep"><img loading="lazy" decoding="async" src="${works[81].src}" alt=""><h2>${T('L’eau et la lumière|Water and light|Вода і світло')}</h2></div>

<section id="chapters"><small>01 &nbsp; / &nbsp; ${T(cat)}</small><h2>${T('Cinq regards|Five perspectives|П’ять поглядів')}</h2>${rail()}<div class="row" style="margin-top:32px">${action('catalog',cat)}${action('collection/5',labels[5])}</div></section>

${launchpad()}<section class="banner"><img loading="lazy" decoding="async" src="${works[79].src}" alt=""><div><small>02 &nbsp; / &nbsp; ${T(visit)}</small><h2>${T('Dans la galerie|Inside the gallery|У галереї')}</h2>${action('tour/0',visit)}</div></section>

${arChapter()}<section class="lab"><small>04 &nbsp; / &nbsp; ${T('Effleurez le papier|Touch the paper|Торкніться паперу')}</small><h2>${T('À fleur d’eau|On the water|На поверхні води')}</h2><div class="paper" style="background-image:url('${works[17].src}')"><canvas></canvas></div><div class="row"><button class="action" id="reveal">${T('Tout révéler|Reveal all|Відкрити')}</button><button class="action" id="reset" aria-label="${T('Recommencer|Restart|Знову')}">↺</button>${action('art/17',T(labels[0]))}</div></section>

<section class="bio"><img loading="lazy" decoding="async" src="nadia-bodnar-peintre-aquarelle-atelier.jpg" alt="${artistName()}"><div><small>05 &nbsp; / &nbsp; ${T(artist)}</small><h2>${T('De Kossiv à Rivesaltes|From Kossiv to Rivesaltes|Від Косова до Рівзальта')}</h2>${action('about',artist)}</div></section>

<section><small>06 &nbsp; / &nbsp; ${T(expo)}</small><h2>${T('Les rencontres|Encounters|Зустрічі')}</h2><div class="rail events">${['nadia-bodnar-exposition-beziers-2025-galerie.jpg','optimized/nadia-bodnar-vue-sur-cours-narbonne-2026-4b659fa15e-640.webp','nadia-bodnar-printemps-des-arts-baho-2026.jpg'].map((f,i)=>'<a href="#expos"><img loading="lazy" decoding="async" src="assets/img/'+f+'" alt=""><h3>'+['Béziers · 2025','Narbonne · 2026','Baho · 2026'][i]+'</h3></a>').join('')}</div></section>

<footer><h2>${T('Une œuvre vous intéresse ?|Interested in a painting?|Вас зацікавила робота?')}</h2>${action('contact',contact)}${socials('socials--footer')}<div class="sig">${artistName()}</div></footer>`

function rail(){return '<div class="rail series">'+covers.slice(0,5).map((id,i)=>'<a href="#collection/'+i+'">'+pic(id)+'<h3>'+T(labels[i])+' ↗</h3></a>').join('')+'</div>'}

function swipe(el,cb){

 let start

 el.addEventListener('pointerdown',e=>start=[e.clientX,e.clientY])

 el.addEventListener('pointerup',e=>{if(!start)return;let dx=e.clientX-start[0];if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(e.clientY-start[1]))cb(dx<0?1:-1);start=null})

}

function mountHome(){

 let current=saved('seen',false)?Math.floor(Math.random()*4):0

 const hero=$('.heroart'),image=$('.heroart img'),ink=water($('.heroart canvas'))
 let studioPad
 const pad={reset:()=>studioPad?.reset(),kill:()=>studioPad?.kill()}
 const observe=new IntersectionObserver(events=>{if(events.some(e=>e.isIntersecting)){studioPad=water($('.paper canvas'),true);observe.disconnect()}},{rootMargin:'500px'})
 observe.observe($('.paper'));cleanup.push(()=>observe.disconnect())

 cleanup.push(ink.kill,pad.kill)

 function slide(dir){

 current=(current+dir+4)%4

 const i=[14,81,17,79][current],w=works[i]

 image.src=w.src;image.alt=artworkTitle(w)

 $('.caption').href='#art/'+i;$('.caption').innerHTML='<div><span class="small">'+T(labels[group(i)])+'</span><strong>'+artworkTitle(w)+'</strong></div><div class="round">↗</div>'

 $('output').textContent='0'+(current+1)

 ink.reset((dir||saved('seen',false))?.97:2.15)

 if(dir)note(523)

 }

 if(!saved('seen',false)&&motion){

 const drop=document.createElement('div')

 drop.className='droplet';hero.append(drop)

 gsap.timeline({onComplete:()=>drop.remove()}).fromTo(drop,{y:'-38vh',scaleY:1.55},{y:0,duration:.53,ease:'power2.in'}).to(drop,{scale:10,opacity:0,duration:.58,ease:'power2.out'})

 }

 slide(0);keep('seen',true)

 all('.steps button').forEach((b,i)=>b.onclick=()=>slide(i?1:-1));swipe($('.cover'),slide)

 $('#reveal').onclick=()=>$('.paper canvas').style.opacity=0

 $('#reset').onclick=()=>{$('.paper canvas').style.opacity=1;pad.reset()}

 $('.paper').addEventListener('pointerdown',()=>note(740))

 if(!motion)return

 const first=$('.cover')
 first.insertAdjacentHTML('beforeend','<div class="initials">'+artistName()+'</div>')
 gsap.from('.initials',{clipPath:'inset(0 100% 0 0)',delay:.35,duration:1.55})
 gsap.fromTo('.heroart img',{scale:1.15},{scale:1.035,duration:2.6,ease:'power2.out'})
 const h=$('.intro h1')

 h.innerHTML=h.innerHTML.replace(/Nadia|Bodnar|Надія|Боднар/g,w=>[...w].map(c=>'<span>'+c+'</span>').join(''))

 gsap.from('.intro h1 span',{opacity:0,yPercent:36,duration:.9,stagger:.05,ease:'power3.out'})

 if(innerWidth>900&&!touchPortrait()&&matchMedia('(pointer:fine)').matches)hero.addEventListener('pointermove',e=>gsap.to(image,{xPercent:2-4*e.clientX/innerWidth,yPercent:2-4*e.clientY/innerHeight,duration:1,overwrite:true}))

 gsap.fromTo('.deep img',{scale:1.8},{scale:1,scrollTrigger:{trigger:'.deep',start:'top bottom',end:'bottom top',scrub:true}})

 gsap.from('.sig',{clipPath:'inset(0 100% 0 0)',duration:1.6,scrollTrigger:'.sig'})

 if(innerWidth>900&&!touchPortrait()&&matchMedia('(pointer:fine)').matches){

 const strip=$('.series')

 strip.style.scrollSnapType='none'

 gsap.to(strip,{scrollLeft:()=>strip.scrollWidth-strip.clientWidth,ease:'none',scrollTrigger:{trigger:strip,start:'center center',pin:true,end:()=>'+='+strip.clientWidth,scrub:.4,invalidateOnRefresh:true}})

 }

 all('.bio img,.events img,.launch-visual,.ar-feature-visual').forEach(el=>gsap.from(el,{y:65,scale:.94,scrollTrigger:{trigger:el,start:'top bottom',end:'center center',scrub:true}}))

}

function detail(i){

 const w=works[i],g=group(i),desc=typeof w.description==='string'?w.description:w.description?.[document.documentElement.lang]

 const note=(typeof commentary!=='undefined'&&commentary[i]?.[lang])||desc

 const related=nums(g).filter(j=>j!==i).sort((a,b)=>distance(i,a)-distance(i,b)).slice(0,3)

 const safeAlt=artworkAlt(w).replaceAll('"','&quot;')

 return `<div class="page"><div class="detail"><figure style="position:relative"><img src="${w.src}" srcset="${w.thumb} 640w, ${w.src} ${w.w}w" sizes="(max-width:900px) 92vw, 50vw" decoding="async" alt="${safeAlt}" id="large">${savedButton(i)}</figure><div>

 ${link('collection/'+g,'← '+T(labels[g]),'label')}<h1>${artworkTitle(w)}</h1>

 ${w.series?'<p class="small">'+w.series+'</p>':''}

 <p>${[g===4?'':T('Aquarelle|Watercolour|Акварель'),w.dimensions,w.sold?T('Vendu|Sold|Продано'):w.price||T('Disponibilité sur demande|Availability on request|Наявність за запитом')].filter(Boolean).join(' · ')}</p>

 ${note?'<div class="art-note"><small>'+T('Regard sur l’œuvre|About this work|Про роботу')+'</small><p>'+note+'</p></div>':''}<div class="palette">${(palettes[i]||[]).map(c=>'<button aria-label="'+T('Couleur|Colour|Колір')+' '+c+'" title="'+c+'" style="background:'+c+'"></button>').join('')}</div>

 <div class="row"><button id="zoom" class="action">${T('🔊 Écouter & zoomer|🔊 Listen & zoom|🔊 Слухати й збільшити')}</button>${arAction(i)}${action('wall/'+i,room)}${action('room/'+i,'Intérieurs 3D|3D interiors|3D інтер’єри')}</div>

 <div class="row">${action('contact/'+i,contact)}<button id="share" class="action">${T(share)}</button>${action('tour/'+i,visit)}</div>

 </div></div><section><h3>${T('Dans la même palette|Similar colours|Схожі кольори')}</h3>${cards(related)}</section></div>`

}

function distance(i,j){

 if(!palettes[i]||!palettes[j])return 9999

 const rgb=h=>h.slice(1).match(/../g).map(c=>parseInt(c,16))

 return palettes[i].reduce((s,c,k)=>s+rgb(c).reduce((v,x,l)=>v+Math.abs(x-rgb(palettes[j][k])[l]),0),0)

}

async function send(text){

 try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);toast(T('Copié|Copied|Скопійовано'))}}catch(e){if(e.name!=='AbortError')prompt(T(share),text)}

}

function pageFor(path,id){
 if(path==='wall')return styling(id)
 const more=extraPage(path,id);if(more)return more

 const title=s=>'<div class="page"><small>'+artistName()+'</small><h1>'+T(s)+'</h1>'

 if(path==='home')return landing()

 if(path==='catalog'||path==='collection'){

 const g=path==='catalog'?0:id

 return title(path==='catalog'?cat:labels[g])+'<div class="row">'+labels.map((l,i)=>link('collection/'+i,l,'action '+(i===g?'selected':''))).join('')+'</div><div class="row">'+action('tour/'+groups[g===5?0:g],visit)+socials('socials--inline')+'</div>'+cards(nums(g))+'</div>'

 }

 if(path==='art')return detail(id)

 if(path==='tour'||path==='room')return '<div class="tour"><div class="plaque"></div><button class="close action" aria-label="'+T('Fermer|Close|Закрити')+'">✕</button><div class="bar"></div></div>'

 if(path==='contact'){

 const ids=route.endsWith('/all')?favs:works[id]?[id]:[]

 const names=ids.map(i=>artworkTitle(works[i])).join(', ')

 return title(contact)+'<p class="contact-lead">'+T('Rivesaltes, France · Pour un achat, une commande, une demande d’information ou une proposition d’exposition.|Rivesaltes, France · For a purchase, commission, enquiry or exhibition proposal.|Рівезальт, Франція · Для придбання, замовлення, запиту або пропозиції виставки.')+'</p>'+(names?'<h3>'+names+'</h3>':'')+'<div class="row"><a class="action primary" href="mailto:nadinebodnar67@gmail.com?subject='+encodeURIComponent(T('Demande de renseignements|Enquiry|Запит'))+'&body='+encodeURIComponent(names)+'">E-mail ↗</a><a class="action" href="https://www.instagram.com/nadiabodnarfrance/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a class="action" href="https://www.artsper.com/fr/artistes-contemporains/france/128556/nadia-bodnar" target="_blank" rel="noopener noreferrer">Artsper ↗</a><a class="action" href="https://www.artmajeur.com/nadia-bodnar" target="_blank" rel="noopener noreferrer">Artmajeur ↗</a></div>'+cards(ids)+`<section class="faq"><small>${T('Questions fréquentes|FAQ|Часті запитання')}</small><h2>${T('Informations pratiques|Practical details|Корисна інформація')}</h2><details><summary>${T('Comment acquérir une aquarelle originale ?|How can I acquire an original watercolour?|Як придбати оригінальну акварель?')}</summary><p>${T('Écrivez directement à l’artiste par e-mail (nadinebodnar67@gmail.com) en indiquant le titre de l’œuvre, ou passez par ses profils officiels Artsper et Artmajeur.|Write directly to the artist by email (nadinebodnar67@gmail.com) with the artwork title, or browse her official Artsper and Artmajeur profiles.|Напишіть художниці на nadinebodnar67@gmail.com, вказавши назву роботи, або скористайтеся офіційними сторінками Artsper та Artmajeur.')}</p></details><details><summary>${T('Les œuvres sont-elles signées et authentifiées ?|Are the paintings signed and authenticated?|Чи підписані роботи?')}</summary><p>${T('Oui, chaque aquarelle originale est signée à la main par Nadia Bodnar et remise avec les informations nécessaires à sa conservation.|Yes, every original watercolour is hand-signed by Nadia Bodnar and accompanied by care and authenticity details.|Так, кожна оригінальна акварель підписана вручну Надією Боднар.')}</p></details><details><summary>${T('Peut-on commander une œuvre ou un portrait sur mesure ?|Can I commission a custom painting or portrait?|Чи можна замовити картину або портрет?')}</summary><p>${T('Oui. Envoyez votre idée, le format souhaité et vos photos de référence par e-mail pour convenir ensemble du devis et du délai.|Yes. Send your idea, preferred size and reference photos by email to agree on pricing and timing.|Так. Надішліть ідею, бажаний формат і фото на e-mail, щоб узгодити вартість і терміни.')}</p></details><details><summary>${T('Comment se passent l’encadrement et la livraison ?|How are framing and shipping handled?|Як відбуваються оформлення та доставка?')}</summary><p>${T('Les modalités d’expédition protégée (France et étranger) ou de remise en main propre à Rivesaltes (Pyrénées-Orientales) sont définies lors de notre échange par e-mail.|Protected shipping (France and abroad) or local pickup in Rivesaltes (Pyrénées-Orientales) is arranged directly by email.|Захищена доставка (Франція та за кордон) або самовивіз у Рівезальті узгоджуються електронною поштою.')}</p></details></section></div>`

 }

 if(path==='about'||path==='expos')return '<iframe class="frame" title="'+T(path==='about'?artist:expo)+'" src="'+(path==='about'?'contenu-about':'contenu-expositions')+'.html?embedded='+lang+(body.classList.contains('dark')?'&night':'')+(['#baho-2026','#narbonne-2026'].includes(location.hash)?location.hash:'')+'"></iframe>'

 return title('404')+'<h3>'+T('Page introuvable · Effleurez le papier|Not found · Touch the paper|Сторінку не знайдено')+'</h3>'+action('home',home)+'<div class="paper" style="background-image:url(\''+works[81].src+'\')"><canvas></canvas></div></div>'

}

function track3(name,data){window.umami?.track?.(name,data)}
let museumLoading
function render(){

 clearPointerHalo()

 cleanup.forEach(f=>f());cleanup=[];ScrollTrigger.getAll().forEach(x=>x.kill())

 $('dialog')?.close();closeMenu()

 const prevRoute=route

 route=location.hash.slice(1)||body.dataset.start||'home'

 const slugMap={floral:'collection/0',portraits:'collection/1',paysages:'collection/2','vie-citadine':'collection/3',illustrations:'collection/4','derniers-ajouts':'collection/5'}

 if(slugMap[route])route=slugMap[route]

 const showSaved=route==='favoris'
 if(showSaved){route='home';history.replaceState(null,'','#home')}
 if(['baho-2026','narbonne-2026'].includes(route))route='expos'

 let [path,key]=route.split('/'),id=Number(key)

 if(['tour','room','art','wall','collection'].includes(path)&&
    (key!==String(id)||route!==path+'/'+id||!(path==='collection'?labels:works)[id]))path='404'

 if(path==='tour'){location.replace(galleryUrl(id));return}
 if(['tour','room'].includes(path)&&prevRoute&&!prevRoute.startsWith('tour')&&!prevRoute.startsWith('room'))window.__nbPrevRoute=prevRoute

 body.classList.toggle('touring',['tour','room'].includes(path))
 body.classList.toggle('home-view',path==='home')

 body.classList.remove('scrolled','down')

 chrome();main.innerHTML=pageFor(path,id);mountExtra(path);if(path==='wall'){track3('wall',{work:id});wallStudio(id)};scrollTo(0,0);sync()

 document.title=(path==='art'?artworkTitle(works[id])+' · ':'')+artistName()+' · '+T('Aquarelles|Watercolours|Акварелі')

 if(trackedInitial&&typeof window.umami?.track==='function')window.umami.track(p=>({...p,url:'/'+(route==='home'?'':route),title:document.title}))
 trackedInitial=true

 if(showSaved)drawer()
 if(path==='collection')ambience(id);if(path==='home')mountHome();else if($('.paper canvas'))cleanup.push(water($('.paper canvas'),true).kill)

 if(path==='art'){
 track3('artwork',{work:id});

 $('#zoom').onclick=$('#large').onclick=()=>viewer(id)

 $('#share').onclick=()=>send(artworkTitle(works[id])+' — '+artistName()+' · https://nadia-bodnar.fr/'+(location.hostname.endsWith('nadia-bodnar.fr')?['','en-','uk-'][lang]+works[id].url:'#art/'+id))

 all('.palette button').forEach(b=>b.onclick=()=>toast(b.title))

 }

 if(path==='tour'||path==='room'){
 track3(path,{work:id})

 const target=$('.tour')
 const start=()=>{if(target.isConnected)cleanup.push(window.gallery(id,path==='room'))}
 if(window.gallery)start()
 else{
  museumLoading??=new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.src='studio/museum.js?v=20261223-noel1';script.onload=resolve;script.onerror=reject;document.head.append(script)
  })
  museumLoading.then(start).catch(()=>{
    museumLoading=null
    if(target.isConnected)target.innerHTML='<div class="page">'+action('art/'+id,'← '+artworkTitle(works[id]))+'</div>'
  })
 }
 }

 if(motion){

 if($('.page,.frame'))gsap.from('.page,.frame',{opacity:0,y:18,duration:.6})

 if(path==='collection'||path==='catalog'){

 const fx=[{clipPath:'circle(0% at 45% 45%)'},{filter:'blur(24px)'},{scale:1.15,y:40},{x:80,opacity:0},{clipPath:'inset(0 100% 0 0)'}]

 const g=id||0

 gsap.fromTo(all('.card img').slice(0,6),fx[g]||fx[0],{clipPath:g===4?'inset(0 0% 0 0)':'circle(90% at 45% 45%)',scale:1,filter:'blur(0px)',opacity:1,x:0,y:0,stagger:.07,duration:1.1,clearProps:'all'})

 }

 if(path==='art')gsap.from('#large',{scale:.87,duration:1.1,ease:'power3.out'})

 all('section h2').forEach(h=>gsap.from(h,{y:45,opacity:0,scrollTrigger:{trigger:h,start:'top 94%'},duration:1}))

 }

}



window.setSiteLang=n=>{if(![0,1,2].includes(n))return;lang=n;keep('lang',lang);chrome();document.title=artistName()+' · '+T('Aquarelles|Watercolours|Акварелі')}

function transition(){

 if(!motion)return render()

 const v=$('#veil')

 const raw=location.hash.split('/')[1]

 const selected=raw!==undefined&&raw!==''?Number(raw):NaN

 const paint=location.hash.startsWith('#collection')?covers[selected]:selected

 const idx=Number.isFinite(paint)&&works[paint]?paint:14

 v.style.backgroundImage='url("'+works[idx].small+'")'

 gsap.killTweensOf(v)

 const origin=['20% 20%','50% 50%','20% 90%','90% 50%','0% 50%'][idx%5]||'85% 85%'

 v.style.backgroundColor=palettes[idx]?.[1]||'#315362'

 v.style.opacity='1'

 v.style.clipPath='circle(0% at '+origin+')'

 gsap.to(v,{clipPath:'circle(150% at '+origin+')',duration:.34,ease:'power2.in',onComplete:()=>{

 render();gsap.to(v,{opacity:0,duration:.38,ease:'power2.out',onComplete:()=>{v.style.clipPath='circle(0% at 50% 50%)';v.style.opacity='1'}})

 }})

}

document.addEventListener('click',e=>{

 const b=e.target.closest('[data-save]'),a=e.target.closest('a'),l=e.target.closest('[data-lang]')

 if(b){let i=+b.dataset.save;favs=favs.includes(i)?favs.filter(x=>x!==i):[...favs,i];keep('favorites',favs);track3('favorite',{work:i,added:favs.includes(i)});sync();if(motion)gsap.from(b,{scale:1.55,duration:.36});b.closest('dialog')?.refreshFavorites?.()}

 if(l){lang=+l.dataset.lang;keep('lang',lang);transition()}

 if(a){

 if(a.hasAttribute('data-route')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
 e.preventDefault();location.hash=a.dataset.route
 }
 if(a.hasAttribute('data-show')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
 e.preventDefault();location.hash='art/'+a.dataset.show
 }
 if(a.closest('.card')&&motion&&a.hasAttribute('data-show')&&e.defaultPrevented){

 const image=a.querySelector('img')

 if(image?.offsetHeight){

 const rect=image.getBoundingClientRect(),floating=image.cloneNode()

 floating.removeAttribute('loading')

 Object.assign(floating.style,{position:'fixed',left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px',objectFit:'cover',zIndex:31,pointerEvents:'none'})

 body.append(floating)

 gsap.to(floating,{duration:.56,x:innerWidth/2-rect.x-rect.width/2,y:innerHeight/2-rect.y-rect.height/2,scale:Math.max(innerWidth/rect.width,innerHeight/rect.height)*1.1,ease:'power2.inOut',onComplete:()=>gsap.to(floating,{opacity:0,duration:.36,onComplete:()=>floating.remove()})})

 }

 }

 if(a.href.startsWith('mailto:'))track3('contact')
 if(a.href.includes('instagram.com'))track3('outbound-instagram')
 else if(a.href.includes('artsper.com'))track3('outbound-artsper')
 else if(a.href.includes('artmajeur.com'))track3('outbound-artmajeur')
 if(a.hash==='#chapters'){e.preventDefault();$('#chapters').scrollIntoView({behavior:motion?'smooth':'instant'});return}

 if(a.hash==='#'+route){e.preventDefault();closeMenu();scrollTo(0,0)}

 if(notes)note(660,.025)

 }

})

addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu(true)})

addEventListener('hashchange',transition)

history.scrollRestoration='manual'

render()

