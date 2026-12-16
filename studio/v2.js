const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],main=$('main'),body=document.body
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
const saved=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('nb2-'+key))??fallback}catch{return fallback}}
function keep(k,v){try{localStorage.setItem('nb2-'+k,JSON.stringify(v))}catch{}}
let lang=saved('lang',0),favs=saved('favorites',[]),cleanup=[],route='',timer,audio,master,notes
const T=(s)=>s.split('|')[lang]||s.split('|')[0]
const labels=['Floral|Flowers|Квіти','Portraits|Portraits|Портрети','Paysages|Landscapes|Пейзажі','Vie citadine|City life|Місто','Illustrations|Illustrations|Ілюстрації','Derniers ajouts|New works|Новинки']
const groups=[0,28,79,99,131,147],covers=[17,40,81,104,131,132],group=id=>groups.findLastIndex(i=>id>=i)
const cat='Collections|Collections|Колекції',visit='Visite 3D|3D tour|3D тур',artist='L’artiste|The artist|Художниця',expo='Expositions|Exhibitions|Виставки',contact='Contact|Contact|Контакт',favorites='Favoris|Favourites|Обране',share='Partager|Share|Поділитися',home='Accueil|Home|Головна',room='Voir chez soi|In a room|В інтер’єрі'
const link=(href,label,cl='')=>'<a class="'+cl+'" href="#'+href+'">'+T(label)+'</a>'
const action=(href,label)=>link(href,T(label)+' <b>↗</b>','action')
const pic=(i,cls='')=>'<img class="'+cls+'" loading="lazy" src="'+works[i].thumb+'" width="'+works[i].w+'" height="'+works[i].h+'" alt="'+works[i].title.replaceAll('"','&quot;')+'">'
const nums=g=>g===5?recent:works.slice(groups[g],groups[g+1]).map(w=>w.id)
const savedButton=id=>'<button class="save" aria-label="'+T(favorites)+'" data-save="'+id+'">♡</button>'
function cards(ids){return '<div class="grid">'+ids.map(i=>'<article class="card"><a href="#art/'+i+'">'+pic(i)+'<h3>'+works[i].title+'</h3></a>'+savedButton(i)+'</article>').join('')+'</div>'}
function toast(msg){$('#tip').textContent=msg;gsap.fromTo('#tip',{opacity:1},{opacity:0,delay:1.9,duration:.3,overwrite:true})}
function sync(){
 $('.heart sup').textContent=favs.length||''
 all('[data-save]').forEach(b=>{let yes=favs.includes(+b.dataset.save);b.classList.toggle('on',yes);b.setAttribute('aria-pressed',yes);b.textContent=yes?'♥':'♡'})
}
function chrome(){
 document.documentElement.lang=['fr','en','uk'][lang]
 $('nav').innerHTML=link('catalog',cat)+link('tour/0',visit)+link('about',artist)+link('expos',expo)
 $('#dock').innerHTML=link('home','⌂')+link('catalog',cat)+link('tour/0',visit)+link('favoris',favorites)
 $('#night').textContent=body.classList.contains('dark')?'☀':'☾'
 sync()
}
body.classList.toggle('dark',saved('dark',false))
$('#night').onclick=()=>{body.classList.toggle('dark');keep('dark',body.classList.contains('dark'));chrome();if($('.frame'))render()}
let tilting=false
function incline(e){
 const image=$('.heroart img')
 if(image&&e.gamma!==null)gsap.to(image,{xPercent:Math.max(-2,Math.min(2,e.gamma/12)),yPercent:Math.max(-2,Math.min(2,(e.beta-45)/15)),duration:.6,overwrite:true})
}
function closeMenu(){
 $('.menuPanel')?.remove();body.classList.remove('open');$('#menu').setAttribute('aria-expanded',false)
}
$('#menu').onclick=()=>{
 if($('.menuPanel'))return closeMenu()
 body.classList.add('open');$('#menu').setAttribute('aria-expanded',true)
 const routes=[['home',home,14],['catalog',cat,17],['tour/0',visit,79],['collection/5',labels[5],131],['about',artist,40],['expos',expo,98],['favoris',favorites,81],['contact',contact,11]]
 body.insertAdjacentHTML('beforeend','<div class="menuPanel"><div>'+routes.map(([path,label])=>link(path,label)).join('')+'<div class="row" style="margin-top:24px">'+['FR','EN','UA'].map((l,i)=>'<button data-lang="'+i+'" class="action '+(i===lang?'selected':'')+'">'+l+'</button>').join('')+'</div></div><img src="'+works[14].thumb+'" alt=""></div>')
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
$('#sound').onclick=async()=>{
 if(!audio){
 audio=new AudioContext();master=audio.createGain();master.connect(audio.destination)
 const noise=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate),samples=noise.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=(Math.random()-.5)*.11
 const source=audio.createBufferSource(),filter=audio.createBiquadFilter();filter.frequency.value=670;source.buffer=noise;source.loop=true;source.connect(filter);filter.connect(master);source.start()
 }
 const on=!notes;$('#sound').setAttribute('aria-pressed',on)
 if(!on){clearInterval(notes);notes=null;return audio.suspend()}
 await audio.resume();let j=0;const music=()=>note([293.66,440,587.33,659.26,493.88,392,329.63,440][j++%8])
 music();notes=setInterval(music,2350)
}
let last=0
addEventListener('scroll',()=>{
 body.classList.toggle('scrolled',scrollY>55)
 body.classList.toggle('down',scrollY>last&&scrollY>90)
 last=scrollY
},{passive:true})
if(motion&&matchMedia('(pointer:fine)').matches){
 document.addEventListener('pointerover',e=>{
 const b=e.target.closest('.round,.brand,#menu')
 if(!b||b.onpointermove)return
 b.onpointermove=ev=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(ev.clientX-r.left-r.width/2)*.24,y:(ev.clientY-r.top-r.height/2)*.24,duration:.27})}
 b.onpointerleave=()=>gsap.to(b,{x:0,y:0,duration:.5,ease:'back.out'})
 })
 const x=gsap.quickTo('#ring','x',{duration:.25}),y=gsap.quickTo('#ring','y',{duration:.25})
 document.onpointermove=e=>{x(e.clientX);y(e.clientY);$('#ring').style.opacity=1;$('#ring').style.scale=e.target.closest('button,a')?1.6:1}
}
const landing=()=>`<div class="cover">
<div class="heroart"><img fetchpriority="high" src="${works[14].src}" alt=""><canvas></canvas></div>
<div class="intro"><small>${T('Artiste aquarelliste|Watercolour artist|Художниця-акварелістка')}</small><h1>Nadia<br><em>Bodnar</em></h1>
<a class="primary action" href="#chapters">${T('Explorer les collections|Explore collections|До колекцій')} <b>↓</b></a></div>
<div class="foot"><div class="steps"><button class="round" aria-label="Précédent">←</button><button class="round" aria-label="Suivant">→</button><div class="num"><output>01</output><i></i> / 04</div></div>
<a class="caption"></a></div></div>
<div class="deep"><img src="${works[81].src}" alt=""><h2>${T('L’eau et la lumière|Water and light|Вода і світло')}</h2></div>
<section id="chapters"><small>01 &nbsp; / &nbsp; ${T(cat)}</small><h2>${T('Cinq regards|Five perspectives|П’ять поглядів')}</h2>${rail()}<div class="row" style="margin-top:32px">${action('catalog',cat)}${action('collection/5',labels[5])}</div></section>
<section class="banner"><img src="${works[79].src}" alt=""><div><small>02 &nbsp; / &nbsp; ${T(visit)}</small><h2>${T('Dans la galerie|Inside the gallery|У галереї')}</h2>${action('tour/0',visit)}</div></section>
<section class="lab"><small>03 &nbsp; / &nbsp; ${T('Effleurez le papier|Touch the paper|Торкніться паперу')}</small><h2>${T('À fleur d’eau|On the water|На поверхні води')}</h2><div class="paper" style="background-image:url('${works[17].src}')"><canvas></canvas></div><div class="row"><button class="action" id="reveal">${T('Tout révéler|Reveal all|Відкрити')}</button><button class="action" id="reset">↺</button>${action('art/17',T(labels[0]))}</div></section>
<section class="bio"><img loading="lazy" src="nadia-bodnar-peintre-aquarelle-atelier.jpg" alt="Nadia Bodnar"><div><small>04 &nbsp; / &nbsp; ${T(artist)}</small><h2>${T('De Kossiv à Rivesaltes|From Kossiv to Rivesaltes|Від Косова до Рівзальта')}</h2>${action('about',artist)}</div></section>
<section><small>05 &nbsp; / &nbsp; ${T(expo)}</small><h2>${T('Les rencontres|Encounters|Зустрічі')}</h2><div class="rail events">${['nadia-bodnar-exposition-beziers-2025-galerie.jpg','nadia-bodnar-exposition-mediatheque-rivesaltes-2022.jpg','nadia-bodnar-printemps-des-arts-baho-2026.jpg'].map((f,i)=>'<a href="#expos"><img loading="lazy" src="assets/img/'+f+'" alt=""><h3>'+['Béziers · 2025','Rivesaltes · 2022','Baho · 2026'][i]+'</h3></a>').join('')}</div></section>
<footer><h2>${T('Une œuvre vous intéresse ?|Interested in a painting?|Вас зацікавила робота?')}</h2>${action('contact',contact)}<div class="sig">Nadia Bodnar</div></footer>`
function rail(){return '<div class="rail series">'+covers.slice(0,5).map((id,i)=>'<a href="#collection/'+i+'">'+pic(id)+'<h3>'+T(labels[i])+' ↗</h3></a>').join('')+'</div>'}
function swipe(el,cb){
 let start
 el.addEventListener('pointerdown',e=>start=[e.clientX,e.clientY])
 el.addEventListener('pointerup',e=>{if(!start)return;let dx=e.clientX-start[0];if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(e.clientY-start[1]))cb(dx<0?1:-1);start=null})
}
function mountHome(){
 let current=0
 const hero=$('.heroart'),image=$('.heroart img'),ink=water($('.heroart canvas')),pad=water($('.paper canvas'),true)
 cleanup.push(ink.kill,pad.kill)
 function slide(dir){
 current=(current+dir+4)%4
 const i=[14,81,17,79][current],w=works[i]
 image.src=w.src;image.alt=w.title
 $('.caption').href='#art/'+i;$('.caption').innerHTML='<div><span class="small">'+T(labels[group(i)])+'</span><strong>'+w.title+'</strong></div><div class="round">↗</div>'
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
 const h=$('.intro h1')
 h.innerHTML=h.innerHTML.replace(/Nadia|Bodnar/g,w=>[...w].map(c=>'<span>'+c+'</span>').join(''))
 gsap.from('.intro h1 span',{opacity:0,yPercent:36,duration:.9,stagger:.05,ease:'power3.out'})
 if(innerWidth>900)hero.addEventListener('pointermove',e=>gsap.to(image,{xPercent:2-4*e.clientX/innerWidth,yPercent:2-4*e.clientY/innerHeight,duration:1,overwrite:true}))
 gsap.fromTo('.deep img',{scale:1.8},{scale:1,scrollTrigger:{trigger:'.deep',start:'top bottom',end:'bottom top',scrub:true}})
 gsap.from('.sig',{clipPath:'inset(0 100% 0 0)',duration:1.6,scrollTrigger:'.sig'})
 if(innerWidth>900){
 const strip=$('.series')
 strip.style.scrollSnapType='none'
 gsap.to(strip,{scrollLeft:()=>strip.scrollWidth-strip.clientWidth,ease:'none',scrollTrigger:{trigger:strip,start:'center center',pin:true,end:()=>'+='+strip.clientWidth,scrub:.4,invalidateOnRefresh:true}})
 }
 all('.bio img,.events img').forEach(el=>gsap.from(el,{y:65,scale:.94,scrollTrigger:{trigger:el,start:'top bottom',end:'center center',scrub:true}}))
}
function detail(i){
 const w=works[i],g=group(i),desc=typeof w.description==='string'?w.description:w.description?.[document.documentElement.lang]
 const related=nums(g).filter(j=>j!==i).sort((a,b)=>distance(i,a)-distance(i,b)).slice(0,3)
 return `<div class="page"><div class="detail"><figure style="position:relative"><img src="${w.src}" alt="Nadia Bodnar" id="large">${savedButton(i)}</figure><div>
 ${link('collection/'+g,'← '+T(labels[g]),'label')}<h1>${w.title}</h1>
 <p>${[g===4?'':T('Aquarelle|Watercolour|Акварель'),w.dimensions,w.sold?T('Vendu|Sold|Продано'):w.price||T('Disponibilité sur demande|Availability on request|Наявність за запитом')].filter(Boolean).join(' · ')}</p>
 <p>${desc||''}</p><div class="palette">${palettes[i].map(c=>'<button title="'+c+'" style="background:'+c+'"></button>').join('')}</div>
 <div class="row"><button id="zoom" class="action">＋ Zoom</button>${action('room/'+i,room)}</div>
 <div class="row">${action('contact/'+i,contact)}<button id="share" class="action">${T(share)}</button>${action('tour/'+i,visit)}</div>
 </div></div><section><h3>${T('Dans la même palette|Similar colours|Схожі кольори')}</h3>${cards(related)}</section></div>`
}
function distance(i,j){
 const rgb=h=>h.slice(1).match(/../g).map(c=>parseInt(c,16))
 return palettes[i].reduce((s,c,k)=>s+rgb(c).reduce((v,x,l)=>v+Math.abs(x-rgb(palettes[j][k])[l]),0),0)
}
async function send(text){
 try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);toast(T('Copié|Copied|Скопійовано'))}}catch(e){if(e.name!=='AbortError')prompt(T(share),text)}
}
function zoom(id){
 const list=nums(group(id)),dlg=document.createElement('dialog')
 dlg.innerHTML='<img alt=""><button class="action close">✕</button><div class="row"><button class="action">←</button><button class="action">＋</button><button class="action">▶</button><button class="action">⛶</button><button class="action">→</button></div>'
 body.append(dlg);dlg.showModal()
 const img=dlg.querySelector('img'),[close,prev,plus,play,hide,next]=dlg.querySelectorAll('button')
 let z=1,x=0,y=0,auto,pts=new Map(),d=0,moved=false
 function apply(){
 x=Math.min(innerWidth*(z-1)/2,Math.max(-innerWidth*(z-1)/2,x));y=Math.min(innerHeight*(z-1)/2,Math.max(-innerHeight*(z-1)/2,y))
 img.style.transform='translate('+x+'px,'+y+'px) scale('+z+')';plus.textContent=z>1?'−':'＋'
 }
 function change(n){id=list[(list.indexOf(id)+n+list.length)%list.length];img.src=works[id].src;img.alt=works[id].title;z=1;apply();if(motion)gsap.fromTo(img,{opacity:.2},{opacity:1,duration:.45})}
 change(0);prev.onclick=()=>change(-1);next.onclick=()=>change(1)
 plus.onclick=()=>{z=z===1?2.5:1;apply()}
 play.onclick=()=>{if(auto){clearInterval(auto);auto=null;play.textContent='▶'}else{auto=setInterval(next.onclick,4200);play.textContent='Ⅱ'}}
 hide.onclick=()=>{
 const clean=dlg.classList.toggle('clean')
 if(!clean&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 }
 close.onclick=()=>dlg.close()
 dlg.onclose=()=>{clearInterval(auto);dlg.remove()}
 dlg.onkeydown=e=>{if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()}
 img.onwheel=e=>{e.preventDefault();z=Math.max(1,Math.min(6,z-e.deltaY*.002));apply()}
 img.ondragstart=()=>false
 img.onpointerdown=e=>{img.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1)moved=false;d=0}
 img.onpointermove=e=>{
 const p=pts.get(e.pointerId);if(!p)return
 let dx=e.clientX-p[0],dy=e.clientY-p[1]
 if(Math.hypot(dx,dy)>2||pts.size>1)moved=true
 pts.set(e.pointerId,[e.clientX,e.clientY])
 if(pts.size===2){let [a,b]=[...pts.values()],dist=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d)z=Math.max(1,Math.min(6,z*dist/d));d=dist}
 else if(z>1){x+=dx;y+=dy}
 apply()
 }
 img.onpointerup=img.onpointercancel=e=>pts.delete(e.pointerId)
 img.onclick=()=>{if(!moved)dlg.classList.contains('clean')?hide.click():plus.click()}
 swipe(img,n=>{if(z===1&&!pts.size)change(n)})
}
function pageFor(path,id){
 const title=s=>'<div class="page"><small>Nadia Bodnar</small><h1>'+T(s)+'</h1>'
 if(path==='home')return landing()
 if(path==='catalog'||path==='collection'){
 const g=path==='catalog'?0:id
 return title(path==='catalog'?cat:labels[g])+'<div class="row">'+labels.map((l,i)=>link('collection/'+i,l,'action '+(i===g?'selected':''))).join('')+'</div>'+action('tour/'+groups[g===5?0:g],visit)+cards(nums(g))+'</div>'
 }
 if(path==='art')return detail(id)
 if(path==='favoris')return title(favorites)+(favs.length?'<div class="row">'+action('compare',T('Comparer|Compare|Порівняти'))+action('contact/all',contact)+'</div>'+cards(favs):action('catalog',cat))+'</div>'
 if(path==='compare')return title('Comparer|Compare|Порівняти')+'<div class="compare">'+favs.map(i=>'<figure><a href="#art/'+i+'">'+pic(i)+'<p>'+works[i].title+'</p></a></figure>').join('')+'</div>'+action('favoris',favorites)+'</div>'
 if(path==='tour'||path==='room')return '<div class="tour"><div class="plaque"></div><button class="close action">✕</button><div class="bar"></div></div>'
 if(path==='contact'){
 const ids=route.endsWith('/all')?favs:works[id]?[id]:[]
 const names=ids.map(i=>works[i].title).join(', ')
 return title(contact)+'<h3>'+names+'</h3><div class="row"><a class="action primary" href="mailto:nadinebodnar67@gmail.com?subject='+encodeURIComponent(T('Demande de renseignements|Enquiry|Запит'))+'&body='+encodeURIComponent(names)+'">E-mail ↗</a><a class="action" href="https://www.instagram.com/nadiabodnarfrance/">Instagram ↗</a><a class="action" href="https://www.artsper.com/fr/artistes-contemporains/france/128556/nadia-bodnar">Artsper ↗</a><a class="action" href="https://www.artmajeur.com/nadia-bodnar">Artmajeur ↗</a></div>'+cards(ids)+'</div>'
 }
 if(path==='about'||path==='expos')return '<iframe class="frame" title="'+T(path==='about'?artist:expo)+'" src="'+(path==='about'?'contenu-about':'contenu-expositions')+'.html?embedded='+lang+(body.classList.contains('dark')?'&night':'')+(['#baho-2026','#narbonne-2026'].includes(location.hash)?location.hash:'')+'"></iframe>'
 return title('404')+'<h3>'+T('Page introuvable · Effleurez le papier|Not found · Touch the paper|Сторінку не знайдено')+'</h3>'+action('home',home)+'<div class="paper" style="background-image:url('+works[81].src+')"><canvas></canvas></div></div>'
}
function render(){
 
 cleanup.forEach(f=>f());cleanup=[];ScrollTrigger.getAll().forEach(x=>x.kill())
 $('dialog')?.close();closeMenu()
 route=location.hash.slice(1)||body.dataset.start||'home'
 if(['baho-2026','narbonne-2026'].includes(route))route='expos'
 let [path,key]=route.split('/'),id=Number(key)
 if(['tour','room','art'].includes(path)&&!works[id]||path==='collection'&&!labels[id])path='404'
 body.classList.toggle('touring',['tour','room'].includes(path))
 body.classList.remove('scrolled','down')
 chrome();main.innerHTML=pageFor(path,id);scrollTo(0,0);sync()
 if(location.hash)document.title=(path==='art'?works[id].title+' · ':'')+'Nadia Bodnar · Aquarelles'
 if(path==='home')mountHome();else if($('.paper canvas'))cleanup.push(water($('.paper canvas'),true).kill)
 if(path==='art'){
 $('#zoom').onclick=$('#large').onclick=()=>zoom(id)
 $('#share').onclick=()=>send(works[id].title+' — Nadia Bodnar · https://nadia-bodnar.fr/'+encodeURI(works[id].src))
 all('.palette button').forEach(b=>b.onclick=()=>toast(b.title))
 }
 if(path==='tour'||path==='room'){
 const start=()=>{if($('.tour'))cleanup.push(window.gallery(id,path==='room'))}
 if(window.gallery)start();else{const script=document.createElement('script');script.src='studio/museum.js';script.onload=start;document.head.append(script)}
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

function transition(){

 if(!motion)return render()
 const v=$('#veil')
 const selected=Number(location.hash.split('/')[1])
 const paint=location.hash.startsWith('#collection')?covers[selected]:selected
 v.style.backgroundImage='url("'+works[paint||14]?.small+'")'
 gsap.killTweensOf(v)
 const origin=['20% 20%','50% 50%','20% 90%','90% 50%','0% 50%'][Number(location.hash.split('/')[1])%5]||'85% 85%'
 v.style.backgroundColor=palettes[Number(location.hash.split('/')[1])||14]?.[1]||'#315362'
 v.style.clipPath='circle(0% at '+origin+')'
 gsap.to(v,{clipPath:'circle(150% at '+origin+')',duration:.38,ease:'power2.in',onComplete:()=>{
 render();gsap.to(v,{clipPath:'circle(0% at 0% 0%)',duration:.6,ease:'power2.out'})
 }})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-save]'),a=e.target.closest('a'),l=e.target.closest('[data-lang]')
 if(b){let i=+b.dataset.save;favs=favs.includes(i)?favs.filter(x=>x!==i):[...favs,i];keep('favorites',favs);sync();if(motion)gsap.from(b,{scale:1.55,duration:.36});if(route==='favoris')render()}
 if(l){lang=+l.dataset.lang;keep('lang',lang);transition()}
 if(a){
 if(a.closest('.card')&&motion&&a.hash.startsWith('#art/')){
 const image=a.querySelector('img')
 if(image){
 const rect=image.getBoundingClientRect(),floating=image.cloneNode()
 floating.removeAttribute('loading')
 Object.assign(floating.style,{position:'fixed',left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px',objectFit:'cover',zIndex:31,pointerEvents:'none'})
 body.append(floating)
 gsap.to(floating,{duration:.56,x:innerWidth/2-rect.x-rect.width/2,y:innerHeight/2-rect.y-rect.height/2,scale:Math.max(innerWidth/rect.width,innerHeight/rect.height)*1.1,ease:'power2.inOut',onComplete:()=>gsap.to(floating,{opacity:0,duration:.36,onComplete:()=>floating.remove()})})
 }
 }
 if(a.hash==='#chapters'){e.preventDefault();$('#chapters').scrollIntoView({behavior:motion?'smooth':'instant'});return}
 if(a.hash==='#'+route){e.preventDefault();closeMenu();scrollTo(0,0)}
 if(notes)note(660,.025)
 }
})
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
addEventListener('hashchange',transition)
history.scrollRestoration='manual'
render()
