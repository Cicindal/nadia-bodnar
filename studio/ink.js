function water(canvas,lab=false){

 const low=innerWidth<350||(navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||6)<=2||matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData

 const g=low?null:canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:true})

 const ctx=!g&&canvas.getContext('2d')

 canvas.width=innerWidth<740?320:760;canvas.height=innerWidth<740?460:480

 let prog,frame,born,points=[],until=0,stain,dirty=false

 const history=document.createElement('canvas')

 history.width=320;history.height=256

 const pen=history.getContext('2d')

 function mark(a){

 const x=a[0]*320,y=a[1]*256

 const grad=pen.createRadialGradient(x,y,0,x,y,53)

 grad.addColorStop(0,'black');grad.addColorStop(.79,'black');grad.addColorStop(1,'transparent')

 pen.fillStyle=grad;pen.fillRect(x-55,y-55,110,110);dirty=true

 }

 if(g){

 prog=g.createProgram()

 function attach(type,source){

 const shader=g.createShader(type);g.shaderSource(shader,source);g.compileShader(shader)

 if(!g.getShaderParameter(shader,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(shader))

 g.attachShader(prog,shader)

 }

 attach(g.VERTEX_SHADER,'attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;uv.y=1.-uv.y;gl_Position=vec4(p,0.,1.);}')

 attach(g.FRAGMENT_SHADER,`precision highp float;

 varying vec2 uv;uniform float t,phase;uniform vec3 paper;uniform vec4 drops[24];uniform sampler2D memory;

 float rand(vec2 p){return fract(sin(dot(mod(p,113.),vec2(12.9898,78.233)))*4375.5453);}

 float n(vec2 p){vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rand(a),rand(a+vec2(1,0)),f.x),mix(rand(a+vec2(0,1)),rand(a+1.),f.x),f.y);}

 float flow(vec2 p){return n(p)*.5+n(p*2.15)*.27+n(p*4.6)*.14+n(p*10.4)*.06+n(p*27.)*.03;}

 void main(){

 vec2 u=uv;float f=flow(u*6.+t*.035);vec2 q=u+.095*vec2(f-.5,flow(u*7.+f)-.5);

 float wet=flow(q*10.+f*3.-t*.07);
 float radius=length(q-vec2(.55,.53));
 q+=.011*sin(80.*radius-t*11.)*exp(-t*1.7)*normalize(q-vec2(.55,.53)+.0001);

 float d=distance(q,vec2(.55,.53))+.28*(wet-.48)-phase;

 vec3 dye=vec3(.09,.26,.45);float ink=0.;

 for(int i=0;i<24;i++){

 vec4 a=drops[i];if(a.w<.001)continue;

 float age=max(0.,t-a.z);float r=(.04+.135*(1.-exp(-age*3.)))*a.w;

 float dist=length(q-a.xy)+.045*(wet-.45);

 float m=(1.-smoothstep(.0,r,dist))*max(0.,1.-age*.7);

 dye=mix(dye,mix(vec3(.58,.16,.21),vec3(.02,.4,.52),fract(a.x*7.)),m);

 ink=max(ink,m);

 d=min(d,dist-r);

 }

 float edge=1.-smoothstep(.001,.065,abs(d));

 vec3 base=paper+(rand(gl_FragCoord.xy)-.5)*.045;

 gl_FragColor=vec4(mix(base,dye,edge*.32+ink*.47),max(ink*.32,smoothstep(-.095,.055,d))*(1.-texture2D(memory,q).a));

 }`.replace('d=min(d,dist-r);',lab?'d=min(d,dist-r);':''))

 g.linkProgram(prog);g.useProgram(prog)

 const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW)

 const p=g.getAttribLocation(prog,'p');g.enableVertexAttribArray(p);g.vertexAttribPointer(p,2,g.FLOAT,false,0,0)

 g.viewport(0,0,canvas.width,canvas.height)

 stain=g.createTexture();g.bindTexture(g.TEXTURE_2D,stain);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE)

 }

 function draw(now){

 if(!canvas.isConnected)return
 if(now-born>230&&now-born<1250&&g&&!lab){
 if(prev&&now-prev>85&&canvas.width>240){
 canvas.width=Math.floor(canvas.width*.72);canvas.height=Math.floor(canvas.height*.72);g.viewport(0,0,canvas.width,canvas.height)
 }
 prev=now
 }

 const t=Math.max(0,(now-born)/1000)

 if(g){

 if(dirty){g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,history);dirty=false}

 const data=new Float32Array(96);points.slice(-24).forEach((a,i)=>data.set(a,i*4))

 const loc=k=>g.getUniformLocation(prog,k)

 g.uniform4fv(loc('drops[0]'),data);g.uniform1f(loc('t'),t)

 g.uniform1f(loc('phase'),lab?.14:Math.min(1.3,1.35*t/duration))

 g.uniform3fv(loc('paper'),document.body.classList.contains('dark')?[.075,.13,.165]:[.973,.961,.93])

 g.drawArrays(g.TRIANGLES,0,3)

 }

 if(now<until)frame=requestAnimationFrame(draw)

 }

 let prev=0,duration

 function reset(seconds=1.65){

 pen.clearRect(0,0,320,256);dirty=true

 prev=0;duration=seconds;born=performance.now();points=[];until=born+1000*duration

 cancelAnimationFrame(frame)

 if(ctx){

 ctx.globalCompositeOperation='source-over';ctx.fillStyle=getComputedStyle(document.body).getPropertyValue('--p');ctx.fillRect(0,0,canvas.width,canvas.height)

 if(lab)brush(.5,.5);else {ctx.clearRect(0,0,canvas.width,canvas.height);if(motion)canvas.parentElement.querySelector("img")?.animate([{opacity:0},{opacity:1}],{duration:900})}

 }else draw(born)

 }

 function brush(x,y){

 if(ctx){

 ctx.globalCompositeOperation='destination-out'

 const a=x*canvas.width,b=y*canvas.height,fill=ctx.createRadialGradient(a,b,0,a,b,85)

 fill.addColorStop(0,'black');fill.addColorStop(1,'transparent');ctx.fillStyle=fill;ctx.fillRect(a-85,b-85,170,170);return

 }

 const now=performance.now(),last=points.at(-1)

 if(last&&Math.hypot(last[0]-x,last[1]-y)<.036)return

 points.push([x,y,(now-born)/1000,lab?1:.74])

 if(points.length>24){const oldest=points.shift();if(lab)mark(oldest)}

 if(now>until){cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)}until=Math.max(until,now+1550)

 }

 const target=canvas.parentElement

 target.onpointerdown=target.onpointermove=e=>{const b=target.getBoundingClientRect();brush((e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height)}

 reset()

 return {reset,kill:()=>{cancelAnimationFrame(frame);g?.getExtension('WEBGL_lose_context')?.loseContext()}}

}



