(()=>{'use strict';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const html=document.documentElement,body=document.body,D=$('#dosier'),SOLO=window.ARCHIVOS;
const A=p=>(SOLO&&SOLO[p])||p; // solo se usa en la versión de un archivo
const Q=new URLSearchParams(location.search);
let RM=matchMedia('(prefers-reduced-motion: reduce)').matches,quieto=RM,cur=-1,tms=[],raf=0,hecho=false,bloq=false,pres=false;
const movil=()=>innerWidth/innerHeight<=.8;
const U=()=>movil()?Math.min(innerWidth*.0205,innerHeight*.012):Math.min(innerWidth/100,innerHeight*1.7778/100);
const pgs=$$('.pg'),alto=()=>D.clientHeight;
const espera=(ms,f)=>{const t=setTimeout(f,ms);tms.push(t);return t};
const bucle=f=>{cancelAnimationFrame(raf);const g=t=>{raf=requestAnimationFrame(g);if(!quieto&&!document.hidden)f(t)};raf=requestAnimationFrame(g)};
const crea=(t,a={},...h)=>{const e=document.createElement(t);for(const k in a)k==='src'?e.src=A(a[k]):k==='css'?e.style.cssText=a[k]:k in e&&k!=='style'?e[k]=a[k]:e.setAttribute(k,a[k]);e.append(...h);return e};

/* ---------- material: primero el provisional (m/); si hay uno con su nombre en TU MATERIAL/, manda ese ---------- */
const R={};
for(const k in HUECOS){const f=HUECOS[k][0],v=/\.mp4$/.test(f);if(k.startsWith('pz-')){R[k]=SOLO?{v:window.PIEZAS?.[k]?'#':'',l:'',p:''}:{v:f,l:f.replace('.mp4','-movil.mp4'),p:''};continue}R[k]={v:v?A('m/'+f):'',p:f?A('m/'+f.replace(/\.\w+$/,'.jpg')):''}}
R.cine.f=A('m/cine-fin.jpg');
const prueba=(url,v)=>new Promise(ok=>{const e=v?document.createElement('video'):new Image(),fin=b=>{clearTimeout(t);e.onerror=e.onload=e.onloadedmetadata=null;if(v){const d=e.duration;e.removeAttribute('src');e.load();ok(b?{d}:null)}else ok(b?{}:null)},t=setTimeout(()=>fin(false),9000);e.onerror=()=>fin(false);if(v){e.preload='metadata';e.muted=true;e.onloadedmetadata=()=>fin(e.videoWidth>0)}else e.onload=()=>fin(true);e.src=url});
async function buscaMaterial(){return; /* alojada: no se busca material suelto */ await Promise.all(Object.keys(HUECOS).map(async k=>{const [,n,,pos]=HUECOS[k];
  for(const x of ['mp4','mov','jpg','png']){const u='TU MATERIAL/'+n+'.'+x,v=x[0]==='m',r=await prueba(encodeURI(u),v);if(r){R[k]={...R[k],l:'',v:v?encodeURI(u):'',p:v?'':encodeURI(u),suyo:u,pos:pos||'50% 50%',d:r.d};coloca(k);return}}}));pintaNota()}
function coloca(k){const r=R[k];
 $$(`video[data-r="${k}"]`).forEach(v=>{v.classList.add('suyo');v.style.objectPosition=r.pos;v.closest('.cara')?.classList.add('suyo');if(v.dataset.ok){const m=!v.paused||(pgs[cur]===v.closest('.pg')&&activos(pgs[cur]).includes(v));delete v.dataset.ok;m?dale(v,0):prepara(v)}});
 $$(`[data-i="${k}"]`).forEach(i=>{if(r.p){i.src=r.p;i.style.objectPosition=r.pos}});
 $$(`[data-h="${k}"]`).forEach(c=>{c.textContent='';if(r.v){const v=crea('video',{css:`object-position:${r.pos}`});v.dataset.r=k;c.append(v);if(pgs[cur]===c.closest('.pg'))dale(v,0)}else c.append(crea('img',{src:r.p,alt:'',css:`object-position:${r.pos}`}))});
 const t=d=>`${String(d/60|0).padStart(2,'0')}:${String(Math.round(d%60)).padStart(2,'0')}`;

 if(k.startsWith('pz-')&&r.v)$$(`[data-pz="${k.slice(3)}"] span`).forEach(e=>e.textContent=t(r.d));
}

/* ---------- vídeos: se cargan solo los de la página y sus vecinas ---------- */
const vids=c=>$$('video[data-r]',c);
const prepara=v=>{if(v.dataset.ok)return;const r=R[v.dataset.r];v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.loop=v.loop||v.dataset.on!=='no';v.preload='auto';if(r.p)v.poster=r.p;else v.removeAttribute('poster');if(r.v)v.src=r.v;else v.removeAttribute('src');v.dataset.ok=1};
const suelta=v=>{if(!v.dataset.ok)return;v.pause();v.removeAttribute('src');v.load();delete v.dataset.ok};
// cargar o soltar un vídeo ocupa a la gráfica: se hace con la página quieta, de uno en uno
let cola=[],colaT=0;const turno=()=>{colaT=0;if(an||td||performance.now()<calma){colaT=setTimeout(turno,120);return}const f=cola.shift();if(f){f();if(cola.length)colaT=setTimeout(turno,90)}};
const luego=f=>{cola.push(f);colaT||=setTimeout(turno,120)};
const lejos=v=>Math.abs(pgs.indexOf(v.closest('.pg'))-cur)>1;
const sueltaLuego=p=>vids(p).forEach(v=>v.dataset.ok&&luego(()=>lejos(v)&&suelta(v))),preparaLuego=p=>vids(p).forEach(v=>v.dataset.ok||luego(()=>lejos(v)||prepara(v)));
const dale=(v,desde)=>{prepara(v);if(!R[v.dataset.r].v)return;if(desde==null&&v.ended&&!v.loop)return; // los que acaban parados se quedan en su último fotograma
 if(desde!=null&&(v.currentTime!==desde||v.ended))try{v.currentTime=desde}catch(e){}if(quieto)return;const p=v.play();if(p)p.catch(e=>{if(e.name==='NotAllowedError')bloq=true})};
const activos=p=>vids(p).filter(v=>!v.dataset.on||v.dataset.vivo);
// si el navegador no deja arrancar los vídeos solos, arrancan con el primer gesto
const despierta=()=>{if(!bloq||quieto)return;bloq=false;activos(pgs[cur]).forEach(v=>{if(v.paused&&v.dataset.ok)v.play().catch(()=>{})})};
['pointerdown','keydown','touchend','wheel'].forEach(t=>addEventListener(t,despierta,{capture:true,passive:true}));

/* ---------- páginas: se activan al cruzar media pantalla y se recogen al salir del todo ---------- */
const ACTOS={I:'Qué hacemos',II:'Qué hemos hecho',III:'Qué nos hace diferentes',IV:'Contacto'};
const sucias=new Set();let an=0,td=null,calma=0;
function limpia(p){sucias.delete(p);M[p.id]?.sale?.(p);vids(p).forEach(v=>{v.pause();delete v.dataset.vivo});p.classList.remove('vista','ojo','pun','fin','jack','gana','mira','off','tira-ya','abierto','posado')}
function activa(i,otra){
 if(i===cur&&!otra)return;const a=pgs[cur],b=pgs[i];
 tms.forEach(clearTimeout);tms=[];cancelAnimationFrame(raf);
 if(a&&a!==b){sucias.add(a);vids(a).forEach(v=>v.pause())}
 if(a===b||sucias.has(b))limpia(b);
 cur=i;hecho=false;
 pgs.forEach((p,k)=>{if(Math.abs(k-i)>1&&!sucias.has(p))sueltaLuego(p)});calma=performance.now()+650;
 vids(b).forEach(prepara);
 b.classList.add('vista');body.dataset.p=b.id;
 // al abrir el dosier solo se ve el logo; el índice y los mandos llegan cuando ya está escrito
 if(body.classList.contains('abre-telon')){const f=()=>body.classList.remove('abre-telon');if(b.id==='portada'&&!RM)espera(4900,f);else f()}
 const n=String(i+1).padStart(2,'0');$('.num').innerHTML=`<em>${b.dataset.acto}</em>${n}/${pgs.length}`;
 $('.num').setAttribute('aria-label',`${ACTOS[b.dataset.acto]}. Página ${i+1} de ${pgs.length}: ${b.dataset.t}`);
 document.title=(i?b.dataset.t+'. ':'')+'Flowtime Films';
 try{history.replaceState(null,'',location.pathname+location.search+'#'+b.id)}catch(e){}
 activos(b).forEach(v=>dale(v,0));
 const m=M[b.id]||{};m.entra?.(b);
 if(RM)remate();else espera(m.w??1200,remate);
 espera(700,()=>{[i+1,i-1].forEach(k=>pgs[k]&&preparaLuego(pgs[k]));$$('img',pgs[i+1]||b).forEach(x=>x.decode?.().catch(()=>{}))});
 pintaNota();
}
function remate(){if(hecho)return;hecho=true;const p=pgs[cur];p.classList.add('pun');M[p.id]?.pun?.(p)}
D.addEventListener('scroll',()=>{const h=alto(),y=D.scrollTop,i=Math.max(0,Math.min(pgs.length-1,Math.round(y/h)));if(i!==cur&&!congelado)activa(i);sucias.forEach(p=>{if(p!==pgs[cur]&&Math.abs(pgs.indexOf(p)*h-y)>=h-2){limpia(p);if(Math.abs(pgs.indexOf(p)-cur)>1)sueltaLuego(p)}})},{passive:true});

/* ---------- movimiento ---------- */
let dest=0,congelado=false;
// mover el grano mientras la página frena atasca a la gráfica un cuarto de segundo: espera quieto y sigue al parar
const gn=$('.grano');let gT=0;const aquieta=ms=>{gn.style.animationPlayState='paused';clearTimeout(gT);gT=setTimeout(()=>gn.style.animationPlayState='',ms)};
const para=()=>{if(!an)return;cancelAnimationFrame(an);an=0;D.classList.remove('libre')};
function va(i,seco){
 i=Math.max(0,Math.min(pgs.length-1,i));const h=alto(),y1=i*h,y0=D.scrollTop;para();dest=i;
 if(seco||pres||RM||Math.abs(y1-y0)>h*1.6){D.scrollTop=y1;if(i!==cur)activa(i);return}
 if(Math.abs(y1-y0)<1)return;
 D.classList.add('libre');const T=680;aquieta(T+500);let t0=0;
 const g=t=>{t0=t0||t;const q=Math.min(1,(t-t0)/T),e=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2;D.scrollTop=y0+(y1-y0)*e;if(q<1)an=requestAnimationFrame(g);else{an=0;D.scrollTop=y1;D.classList.remove('libre');if(cur!==i)activa(i)}};an=requestAnimationFrame(g);
}
const repite=()=>activa(cur,true),sig=()=>va((an?dest:cur)+1),ant=()=>va((an?dest:cur)-1);
const yt=id=>'https://www.youtube.com/watch?v='+id;

/* ---------- el logo que vibra: se queda quieto si se pausa ---------- */
const lgp=$('.logo-g img'),LLEGA=4061;let vez=0,llega=null;
// cada reproducción pide una copia nueva de la animación, para que empiece por el primer fotograma
const copias={},fresca=async f=>{const u=A(f);if(!u.startsWith('data:')&&location.protocol==='file:')return u+'?'+(++vez);
 try{copias[f]??=u.startsWith('data:')?new Blob([Uint8Array.from(atob(u.split(',')[1]),c=>c.charCodeAt(0))],{type:'image/webp'}):await(await fetch(u)).blob();return URL.createObjectURL(copias[f])}catch(e){return u}};
const corta=()=>{if(llega){llega.fin=1;llega.i?.remove();llega=null;lgp.style.visibility=''}};
const vibra=()=>{if(quieto){corta();lgp.style.visibility=''}else if(llega)return;const s=A(quieto?'m/logo-quieto.webp':'m/logo-bucle.webp');if(!(!quieto&&lgp.dataset.va)){if(lgp.getAttribute('src')!==s)lgp.src=s}if(quieto)delete lgp.dataset.va};
// sale la naranja, trae las letras y su último fotograma es el anterior al primero del bucle
async function presentaLogo(){corta();if(quieto)return vibra();const y=llega={},g=$('.logo-g');lgp.style.visibility='hidden';delete lgp.dataset.va;
 const [a,b]=await Promise.all(['m/logo-intro.webp','m/logo-bucle.webp'].map(fresca));if(y.fin)return;
 const i=y.i=crea('img',{className:'entrada-l',alt:''});i.onload=()=>{if(y.fin)return;g.append(i);espera(LLEGA,()=>{if(y.fin)return;const pon=()=>{if(y.fin)return;lgp.style.visibility='';requestAnimationFrame(()=>i.remove());llega=null};lgp.dataset.va=1;lgp.src=b;lgp.decode().then(pon,pon)})};i.onerror=()=>{corta();vibra()};i.src=a}

/* ---------- páginas ---------- */
const M={};

/* 01. Objetos con peso sobre el logo */
const OBJ=[['o-palomita',7.6,'jumpers','c'],['o-monstruo',9,'aprenderas','c'],['o-taco',8.2,'tacos','c'],['o-caldo',7,'trailettos','r']];
let motor=null;
M.portada={w:3700,
 entra(p){presentaLogo();
  const mesa=$('.mesa',p);mesa.textContent='';
  const {Engine,Bodies,Composite,Body,Constraint}=Matter,W=innerWidth,H=p.clientHeight,k=movil()?innerWidth/43:U();
  const eng=Engine.create({enableSleeping:true});eng.gravity.y=1.25;
  const pr=p.getBoundingClientRect(),l0=$('.logo-g',p).getBoundingClientRect(),lg={left:l0.left,top:l0.top-pr.top,width:l0.width},e=lg.width/912,fijo={isStatic:true,friction:.7,restitution:.25},lgf={...fijo,collisionFilter:{category:2}};
  Composite.add(eng.world,[
   Bodies.rectangle(W/2,H+100-(movil()?52:U()*3.6),W*3,200,fijo),Bodies.rectangle(-100+U()*2.6,H/2-H,200,H*5,fijo),Bodies.rectangle(W+100-U()*2.6,H/2-H,200,H*5,fijo),
   Bodies.rectangle(lg.left+352*e,lg.top+206*e,660*e,300*e,{...lgf,chamfer:{radius:34*e}}),
   Bodies.rectangle(lg.left+376*e,lg.top+360*e,258*e,50*e,lgf),
   Bodies.circle(lg.left+786*e,lg.top+178*e,106*e,lgf)]);
  const cs=OBJ.map(([n,s,pag,f],i)=>{
   const w=s*k*.7,im=crea('img',{src:`m/${n}.webp`,alt:'',draggable:false}),el=crea('div',{className:'c',css:`width:${w}px;visibility:hidden`},im,crea('span',{className:'mono',textContent:pgs.find(x=>x.id===pag).dataset.t}));
   mesa.append(el);
   const rel={'o-palomita':.87,'o-monstruo':.98,'o-taco':.98,'o-caldo':1.026,'o-taza':.93,'o-yogur':1.3}[n],h=w*rel;
   const o={restitution:.38,friction:.45,frictionAir:.008,density:.0012,collisionFilter:{mask:movil()&&i?5:7},angle:(i%2?1:-1)*.25};
   const x=i===0?lg.left+(movil()?.45:.36)*lg.width:W*[0,.24,.7,.84][i];
   const b=f==='c'?Bodies.circle(x,-w,w*.455,o):Bodies.rectangle(x,-w-i*20,w*(n==='o-yogur'?.84:.93),h*(n==='o-caldo'?.72:.93),{...o,chamfer:{radius:w*.12}});
   return {el,b,w,h,pag,dy:n==='o-caldo'?h*.11:0};
  });
  const suelta=c=>{if(!c.b.enMundo){c.b.enMundo=1;Composite.add(eng.world,c.b);c.el.style.visibility=''}};
  const pinta=()=>cs.forEach(c=>{const a=c.b.angle;c.el.style.transform=`translate(${c.b.position.x-c.w/2+Math.sin(a)*c.dy}px,${c.b.position.y-c.h/2-Math.cos(a)*c.dy}px) rotate(${a}rad)`;c.el.style.setProperty('--r',-a+'rad')});
  // arrastrar y lanzar; un clic sin arrastre lleva al proyecto
  cs.forEach(c=>{let j=null,x0,y0,mv;
   c.el.onpointerdown=ev=>{ev.stopPropagation();ev.preventDefault();c.el.setPointerCapture(ev.pointerId);x0=ev.clientX;y0=ev.clientY-p.getBoundingClientRect().top;mv=0;
    const dx=x0-c.b.position.x,dy=y0-c.b.position.y,s=Math.sin(-c.b.angle),q=Math.cos(-c.b.angle);
    j=Constraint.create({pointA:{x:x0,y:y0},bodyB:c.b,pointB:{x:dx,y:dy},stiffness:.12,damping:.08,length:0});j._l={x:dx*q-dy*s,y:dx*s+dy*q};Matter.Sleeping.set(c.b,false);Composite.add(eng.world,j)};
   c.el.onpointermove=ev=>{if(!j)return;const yy=ev.clientY-p.getBoundingClientRect().top;j.pointA={x:ev.clientX,y:yy};mv=Math.max(mv,Math.hypot(ev.clientX-x0,yy-y0));cs.forEach(o=>Matter.Sleeping.set(o.b,false))};
   c.el.onpointerup=c.el.onpointercancel=()=>{if(!j)return;Composite.remove(eng.world,j);j=null;if(mv<6)va(pgs.findIndex(x=>x.id===c.pag))};
   c.el.onclick=ev=>ev.stopPropagation();
  });
  motor={eng,cs,suelta,pinta};
  if(RM){cs.forEach(suelta);for(let i=0;i<600;i++)Engine.update(eng,16.67);pinta();return}
  let ult=0;bucle(t=>{const d=Math.min(33,t-(ult||t-16));ult=t;Engine.update(eng,d/2);Engine.update(eng,d/2);
   cs.forEach(c=>{const v=c.b.velocity,l=60;if(Math.hypot(v.x,v.y)>l)Body.setVelocity(c.b,{x:v.x*.7,y:v.y*.7});if(c.b.position.y>H+300||c.b.position.x<-300||c.b.position.x>W+300){Body.setPosition(c.b,{x:W/2,y:-150});Body.setVelocity(c.b,{x:0,y:0})}});pinta()});
 },
 pun(){if(RM)return;const {cs,suelta}=motor;suelta(cs[0]);cs.slice(1).forEach((c,i)=>espera(1500+i*420,()=>suelta(c)))},
 sale(p){corta();vibra();motor=null;$('.mesa',p).textContent=''}
};


/* 02. «visual» se derrite: la palabra se dibuja en un lienzo y un campo de ruido la deforma sin parar; el ratón la remueve */
const LIQ=`#version 300 es
precision highp float;uniform sampler2D A;uniform vec2 S;uniform float T;uniform vec3 P;in vec2 q;out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// azar con enteros: con decimales, algunas gráficas redondean distinto y la imagen se parte en líneas
float hi(vec2 p){uvec2 k=uvec2(ivec2(p))*uvec2(1597334673u,3812015801u);uint m=(k.x^k.y)*1597334673u;m^=m>>15;m*=2246822519u;m^=m>>13;return float(m>>8)/16777216.;}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hi(i),hi(i+vec2(1,0)),f.x),mix(hi(i+vec2(0,1)),hi(i+1.),f.x),f.y)-.5;}
void main(){vec2 p=q*S;float t=T;
 vec2 a=vec2(n(p*1.5+vec2(t*.34,-t*.21)),n(p*1.5+vec2(7.3-t*.27,t*.31)));
 vec2 b=vec2(n(p*3.1+a*2.6+vec2(-t*.5,3.)),n(p*3.1-a*2.6+vec2(5.,t*.55)));
 // una ola la cruza de lado a lado cada seis segundos
 float x=mod(t,6.)/6.*(S.x+3.)-1.5,g=exp(-pow((p.x-x)/.55,2.));
 float m=exp(-dot(p-P.xy,p-P.xy)/.16)*P.z;
 vec2 d=a*(.17+.20*g+.42*m)+b*(.045+.05*g+.12*m);d.y+=.07*g*sin(p.x*5.-t*4.);d.x*=.8;
 o=texture(A,(p+d)/S);}`;
M.reel={w:400,
 async entra(p){if(RM||this._x===null)return;try{await document.fonts.ready;this._g??=this.monta2($('.liq',p))}catch(e){this._x=null;return console.warn('visual',e)}
  if(pgs[cur]!==p)return;const g=this._g;$('.liq',p).classList.add('va');bucle(g.pinta)},
 monta2(s){const c=crea('canvas',{'aria-hidden':'true'}),gl=c.getContext('webgl2',{premultipliedAlpha:true});if(!gl)throw 'sin webgl2';
  const pr=gl.createProgram();[[gl.VERTEX_SHADER,`#version 300 es\nin vec2 a;out vec2 q;void main(){q=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0,1);}`],[gl.FRAGMENT_SHADER,LIQ]].forEach(([t,f])=>{const h=gl.createShader(t);gl.shaderSource(h,f);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);gl.attachShader(pr,h)});gl.linkProgram(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  const un=n=>gl.getUniformLocation(pr,n),uS=un('S'),uT=un('T'),uP=un('P'),tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(a=>gl.texParameteri(gl.TEXTURE_2D,...a));
  // margen alrededor de la palabra, en emes, para que la tinta tenga sitio
  const G=.5;let W=0,D=0,em=1;const mide=()=>{const e=getComputedStyle(s),w=s.offsetWidth,h=s.offsetHeight,d=Math.min(devicePixelRatio||1,2);if(w===W&&d===D||!w)return;W=w;D=d;em=parseFloat(e.fontSize);const g=em*G;
   c.style.cssText=`left:${-g}px;top:${-g}px;width:${w+g*2}px;height:${h+g*2}px`;c.width=Math.round((w+g*2)*d);c.height=Math.round((h+g*2)*d);gl.viewport(0,0,c.width,c.height);
   const k=crea('canvas');k.width=c.width;k.height=c.height;const x=k.getContext('2d');x.scale(d,d);x.font=`${e.fontWeight} ${em}px ${e.fontFamily}`;x.letterSpacing=e.letterSpacing;x.fillStyle=e.getPropertyValue('--tinta').trim()||'#f4f1ea';x.textBaseline='alphabetic';
   const m=x.measureText(s.textContent),b=g+(h-(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent))/2+m.fontBoundingBoxAscent;x.fillText(s.textContent,g,b);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,k);gl.uniform2f(uS,c.width/d/em,c.height/d/em)};
  let px=-9,py=-9,f=0,ul=0;addEventListener('pointermove',e=>{if(pgs[cur]?.id!=='reel')return;const r=c.getBoundingClientRect();px=(e.clientX-r.left)/em;py=(e.clientY-r.top)/em;f=Math.min(1,f+.12)},{passive:true});
  s.append(c);return{pinta(t){mide();const d=Math.min(.05,(t-(ul||t))/1000);ul=t;f*=Math.exp(-d*1.6);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(uT,t/1000%600);gl.uniform3f(uP,px,py,f);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}}}
};

/* 03. El recuadro del anuncio. Al pulsarlo (o solo, a los seis segundos) se come la palomita, la cámara entra por el ojo y se abre la pantalla.
   j-cine empieza con el ojo; desde el segundo OJO es la película, y es lo que se repite */
const OJO=2.09;
M.jumpers={w:6400,
 monta(p){$('.anuncio',p).onclick=e=>{e.stopPropagation();remate()}},
 pun(p){const v=$('.cineg video',p),o=!R['j-cine'].suyo&&!RM;p.classList.toggle('ojo',o);v.loop=!!R['j-cine'].suyo;v.dataset.vivo=1;v.onended=()=>{if(pgs[cur]===p)dale(v,OJO)};dale(v,o||R['j-cine'].suyo?0:OJO+.4)}
};

/* 04. Una subasta: tres lotes, una etiqueta que cuelga */
const LOTES=[['Árbol de Navidad','Tasado',movil()?24:20,8,0],['Robot de juguete','Tasado',movil()?79:80,7,55],['Seiscientos turquesa','Tasado',76,7,100],['Cocinero de adorno','Tasado',movil()?24:20,movil()?4:6,150],['Johnny Precios','No tiene precio',movil()?21:15,8,191]];
// el último número es el fotograma del corte (25 por segundo). El vídeo se pinta en un lienzo y la etiqueta cambia
// en la misma pasada, así que las dos cosas llegan juntas a la pantalla
const vaiven=[7,-5.2,3.6,-2.2,1.1,0].map((g,i)=>({transform:`rotate(${g}deg)`,offset:i/5}));
M.johnny={w:300,
 entra(p){const v=$('.lotes video',p),c=$('.lotes canvas',p),x=c.getContext('2d',{alpha:false}),et=$('.etiqueta',p),n=this._n=(this._n||0)+1;let k=-1,an=null;et.hidden=!!R['jp-tasados'].suyo;c.classList.remove('ve');v.loop=true;dale(v,0);
  const pon=i=>{if(i===k)return;const cae=k<0;k=i;const [n,t,x,y]=LOTES[k];$('b',et).textContent=n;$('span',et).textContent=t;et.style.setProperty('--x',x);et.style.setProperty('--y',y);et.classList.toggle('sin',k===LOTES.length-1);
   if(!RM){an?.cancel();an=et.animate(cae?[{transform:'translateY(-110%) rotate(-4deg)'},{transform:'none',offset:.12},{transform:'rotate(5deg)',offset:.26},{transform:'rotate(-3.4deg)',offset:.44},{transform:'rotate(2.2deg)',offset:.62},{transform:'rotate(-1.1deg)',offset:.8},{transform:'none'}]:vaiven,{duration:cae?1900:1500,easing:'ease-in-out'})}};
  const cual=s=>{const f=Math.round(s*25);return Math.max(0,LOTES.findLastIndex(l=>f>=l[4]))};pon(0);if(RM||R['jp-tasados'].suyo)return;
  if(v.requestVideoFrameCallback){const f=(_,m)=>{if(this._n!==n||pgs[cur]!==p)return;x.drawImage(v,0,0,c.width,c.height);c.classList.add('ve');pon(cual(m.mediaTime));v.requestVideoFrameCallback(f)};v.requestVideoFrameCallback(f)}
  else bucle(()=>pon(cual(v.seeking?0:v.currentTime)))},
 sale(){this._n++}
};

/* 05. Tres franjas: una imagen, tres distintas y otra vez una */
const SIM=[['c-perrito','54% 50%'],['c-padel','49% 50%'],['c-mopa','49% 50%'],['c-despues','52% 50%']];
let combo=[0,1,2];
const cara=(k,v)=>{const [r,pos]=SIM[(k%4+4)%4],o=R[r];if((v&&!RM)||!o.p){const e=crea('video',{css:`object-position:${pos}`});e.dataset.r=r;prepara(e);return e}return crea('img',{src:o.p,alt:'',css:`object-position:${pos}`})};
// un tercio de la imagen que se ve en ese momento en el vídeo de debajo
const tercio=(p,q,k)=>{const m=$('.maquina',p),w=m.clientWidth,h=m.clientHeight,v=$(q,p),o=R[v.dataset.r],e=crea('canvas'),f=v.readyState>1,vw=v.videoWidth||16,vh=v.videoHeight||9,s=Math.max(w/vw,h/vh);
 e.width=w;e.height=h;const pone=(i,a,b)=>{const z=Math.max(w/a,h/b)*1.1;e.getContext('2d').drawImage(i,(w-a*z)/2,(h-b*z)/2,a*z,b*z)};
 if(f)pone(v,vw,vh);else if(o.p){const i=new Image();i.onload=()=>pone(i,i.naturalWidth,i.naturalHeight);i.src=o.p}
 e.style.cssText=`position:absolute;left:${-$$('.rodillo',p)[k].offsetLeft}px;top:0;width:${w}px;height:${h}px;max-width:none`;return crea('div',{css:'position:relative;overflow:hidden'},e)};
const corre=(p,vieja,nueva,ms,mas)=>$$('.tira',p).forEach((t,k)=>{const q=vieja(k,t),v=nueva(k),N=8;$$('video',t).forEach(x=>x.pause());t.textContent='';t.append(v);for(let i=1;i<N;i++)t.append(cara(combo[k]+i));t.append(q);if(v.tagName==='VIDEO')dale(v,0);
 if(!RM)t.animate([{transform:`translateY(${-N*100}%)`},{transform:'none'}],{duration:ms+k*mas,easing:'cubic-bezier(.45,.02,.12,1)'})});
const queda=(k,t)=>{const e=t.firstElementChild;if(e.tagName!=='VIDEO')return e;const [r,pos]=SIM.find(x=>x[0]===e.dataset.r);return R[r].p?crea('img',{src:R[r].p,alt:'',css:`object-position:${pos}`}):cara(combo[k])};
function tira(p,otra){
 tms.forEach(clearTimeout);tms=[];const pr=$('.premio',p);
 if(RM){p.classList.add('jack');pr.poster=R['c-octavius'].p;return}
 const de=otra?k=>tercio(p,'.premio',k):k=>tercio(p,'.fondo',k),q=[0,1,2].map(de);
 if(otra)combo=combo.map(c=>(c+1)%4);
 corre(p,k=>q[k],k=>cara(combo[k],true),1100,420);p.classList.add('gira');p.classList.remove('jack');pr.pause();delete pr.dataset.vivo;try{pr.currentTime=0}catch(e){}
 espera(3900,()=>corre(p,queda,k=>tercio(p,'.premio',k),950,320));
 espera(5650,()=>{p.classList.add('jack');pr.loop=true;pr.dataset.vivo=1;dale(pr)});
 espera(11400,()=>tira(p,true));
}
M.casino={w:1500,entra(){combo=[0,1,2]},pun(p){tira(p)},sale(p){p.classList.remove('gira');$$('.tira',p).forEach(t=>{$$('video',t).forEach(suelta);t.textContent=''})}};

/* 06. Desde un taco, la cámara se abre, frena y se queda en la bota. Entonces entra la segada y, en el fotograma
   en que el balón llega al pie, salen por los aires las letras y el taco. El maniquí se cae y vuelta a empezar */
const GOLPE=.733;let anT=[];
M.tacos={w:2150,
 entra(p){anT.forEach(a=>a.cancel());anT=[];const v=$('.bota video',p);prepara(v);const f=$('.flota',p);p.classList.remove('flotando');if(R['t-bota'].suyo)return;v.loop=false;prepara(f);f.loop=true;f.pause();try{f.currentTime=0}catch(e){}
  // al terminar de abrirse, sigue el bucle: su primer fotograma es el mismo
  v.onended=()=>{if(pgs[cur]!==p||RM)return;f.dataset.vivo=1;dale(f,0);f.requestVideoFrameCallback?f.requestVideoFrameCallback(()=>p.classList.add('flotando')):espera(60,()=>p.classList.add('flotando'))};if(RM)v.poster=A('m/t-bota.jpg');dale(v,RM?3.7:0)},
 pun(p){
  const e=$('.entrada',p),v=$('video',e),s=!!R['t-golpe'].suyo;v.loop=s;v.dataset.vivo=1;dale(v,0);
  // la ventana entra a ras de suelo empujada por el propio vídeo: su reloj es el de la segada, así que frena en seco en el golpe
  if(RM){e.style.transform='none';return this._g(p)}
  const t0=performance.now();let ini=0,vt=0;const mira=t=>{if(pgs[cur]!==p)return;if(quieto){ini=0;return requestAnimationFrame(mira)}
   // entre dos fotogramas del vídeo, el reloj sigue corriendo para que no vaya a saltos
   if(v.currentTime!==vt||!ini){vt=v.currentTime;ini=t}const x=t-t0>1800?GOLPE:Math.min(GOLPE,vt+Math.min(.05,(t-ini)/1000)),k=Math.max(0,(x-.3)/(GOLPE-.3));
   e.style.transform=`translateX(${(-101*(1-Math.pow(k,1.25))).toFixed(3)}%)`;
   if(x>=GOLPE){e.style.transform='none';this._g(p)}else requestAnimationFrame(mira)};requestAnimationFrame(mira);
 },
 _g(p){
  const L=$$('h2 span',p),mv=movil(),W=innerWidth,H=p.clientHeight,T0=p.getBoundingClientRect().top,k=mv?.83:.69,q=$('.taco',p),b=$('.entrada',p).getBoundingClientRect();
  const ob=mv?[[.13,.53,-24],[.34,.539,172],[.54,.51,62],[.75,.532,20],[.9,.5,-98]]:[[.56,.655,-31],[.655,.73,172],[.751,.599,58],[.846,.713,18],[.94,.634,-104]];
  L.forEach((s,i)=>{const r=s.getBoundingClientRect(),dx=ob[i][0]*W-r.left-r.width/2,dy=ob[i][1]*H-(r.top-T0)-r.height/2,g=ob[i][2];
   const T=(a,c,d,z)=>`translate(${dx*a}px,${dy*c-(z||0)*H}px) rotate(${g*d}deg) scale(${1-(1-k)*a})`;
   anT.push(s.animate([{transform:'none',easing:'cubic-bezier(.12,.7,.4,1)'},{transform:T(.55,.38,.65,.16+i*.016),offset:.42,easing:'ease-in'},{transform:T(.95,1,1.04),offset:.78,easing:'ease-out'},{transform:T(.985,1,.99,.023),offset:.89,easing:'ease-in'},{transform:T(1,1,1)}],{duration:RM?0:980,delay:RM?0:i*26,fill:'both'}))});
  // el taco sale del balón  y cae en su sitio
  const r=q.getBoundingClientRect(),x=b.left+b.width*.58-r.left-r.width/2,y=b.top+b.height*.72-r.top;
  anT.push(q.animate([{opacity:1,transform:`translate(${x}px,${y}px) scale(.35) rotate(-250deg)`,easing:'cubic-bezier(.12,.7,.4,1)'},{opacity:1,transform:`translate(${x*.42}px,${-H*(mv?.12:.2)}px) scale(1.08) rotate(-70deg)`,offset:.5,easing:'ease-in'},{opacity:1,transform:`translate(0,${H*.012}px) scale(1) rotate(9deg)`,offset:.84,easing:'ease-out'},{opacity:1,transform:'none'}],{duration:RM?0:860,fill:'both'}));
  this._s(p);
  espera(RM?0:900,()=>p.classList.add('fin'));
 },
 // el golpe se nota en toda la página
 _s(p){if(!RM)[['.bota',1],['.mirada',.7],['.entrada video',-.6]].forEach(([s,m])=>anT.push($(s,p).animate([{translate:'0 0'},{translate:`${U()*1.1*m}px ${-U()*.5*m}px`,offset:.16},{translate:`${-U()*.6*m}px ${U()*.3*m}px`,offset:.42},{translate:`${U()*.22*m}px 0`,offset:.7},{translate:'0 0'}],{duration:380,easing:'ease-out'})))},
 sale(p){anT.forEach(a=>a.cancel());anT=[];$('.entrada',p).style.transform='';p.classList.remove('flotando')}
};

/* 09. Los ojos, siempre a la misma altura */
M.casting={w:700,
 monta(p){const c=$('.caras',p);CASTING.forEach(([r,n,d,ea,eb,ey,k,ar,g])=>{const v=crea('video');v.dataset.r=r;const e=crea('div',{className:'cara',css:`--ea:${ea};--eb:${eb};--ey:${ey};--k:${k};--ar:${ar};--g:${g}`},crea('div',{className:'v'},v),crea('p',{},n,crea('span',{textContent:d})));
  e._a=()=>$$('.cara',c).forEach(o=>o.classList.toggle('gr',o===e));e.onpointermove=x=>{if(x.pointerType==='mouse'&&(x.movementX||x.movementY)){this._m=performance.now();if(!e.classList.contains('gr'))e._a()}};e.onclick=x=>{x.stopPropagation();this._m=performance.now();e._a()};c.append(e)})},
 entra(p){this._m=-9e3;$$('.cara',p).forEach(e=>e.classList.remove('gr'))},
 pun(p){const l=$$('.cara',p);let k=0;const sig=()=>{if(!quieto&&performance.now()-this._m>4500)l[k++%l.length]._a();espera(2400,sig)};RM?l[0]._a():sig()}
};

/* 10. Un cartel elegido pasa al frente */
M.trailettos={w:650,
 entra(){espera(1500,()=>M.topcoche.lista($('#topcoche')))},
 monta(p){const w=$('.pared',p),s=$('.sel',p);
  const abre=(b,i)=>{const [f,n]=ESTRENOS[i],r=b.getBoundingClientRect();$('img',s).src=A(`m/p-${f}.jpg`);$('span',s).textContent=n;s.setAttribute('aria-label',`${n}. Cerrar`);s.hidden=false;p.classList.add('abierto');const q=$('img',s).getBoundingClientRect();
   if(!RM)$('img',s).animate([{transformOrigin:'0 0',transform:`translate(${r.left-q.left}px,${r.top-q.top}px) scale(${r.width/q.width})`},{transformOrigin:'0 0',transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'})};
  this._c=()=>{s.hidden=true;p.classList.remove('abierto')};
  s.onclick=e=>{e.stopPropagation();this._c()};p.addEventListener('click',e=>{if(!s.hidden&&!e.target.closest('.sel,a')){e.stopPropagation();e.preventDefault();this._c()}},true);
  [[0,7,10,5],[8,9,3,1],[2,6,4]].forEach(o=>{const d=crea('div');[...o,...o,...o].forEach((i,k)=>d.append(crea('button',{type:'button',tabIndex:k<o.length?0:-1,onclick(e){e.stopPropagation();abre(this,i)}},crea('img',{src:`m/p-${ESTRENOS[i][0]}.jpg`,alt:ESTRENOS[i][1]}))));w.append(d)})},
 sale(){this._c()}
};

/* 11. El coche cae, se queda en el plano general y a partir de ahí respira sobre las patas. «Top» va con él */
M.topcoche={w:700,
 // se prepara desde la página anterior, para que el vídeo no dé tirones al llegar
 async lista(p){if(this._a!==undefined||RM||R['top-plano'].suyo||R['top-cae'].suyo||!window.LLUVIA)return;this._a=null;try{
   let s=A('m/top-plano.jpg');if(!s.startsWith('data:')&&!s.startsWith('blob:')&&location.protocol==='file:'){if(!window.PLANO)await new Promise((si,no)=>document.head.append(crea('script',{onload:si,onerror:no,src:'m/top-plano.js'})));s=window.PLANO}
   const a=await LLUVIA($('.plano',p),s);a.c.addEventListener('webglcontextlost',()=>{a.c.remove();this._a=null});a.pinta(0);this._a=a}catch(e){console.warn('lluvia',e)}},
 entra(p){const v=$('.plano video',p),t=$('.top',p),suya=RM||!!R['top-plano'].suyo;t.style.translate='';p.classList.toggle('foto',suya);this._a?.c.classList.remove('ve');
  if(suya){p.classList.add('posado');return}
  v.loop=false;dale(v,0);this.lista(p);let z=0;
  bucle(n=>{if(v.currentTime>=1.95)p.classList.add('posado');if(!v.ended)return;const a=this._a;if(!z){z=n;if(a){a.para();a.c.classList.add('ve')}}
   const s=(n-z)/1000,f=1-Math.exp(-s/1.3),b=f*(.0036*Math.sin(s*1.5)+.0009*Math.sin(s*3.9+1)-.0009*Math.sin(1)),g=f*.0032*Math.sin(s*1.13);
   if(a){if(a.lenta){a.c.remove();this._a=null}else{if(!a.c.classList.contains('ve')){a.para();a.c.classList.add('ve')}a.sube=b;a.ladea=g;a.pinta(n)}}
   t.style.translate=`0 ${(-b*p.clientHeight).toFixed(2)}px`})}
};

/* 13. El arranque del videoclip: se abre el iris, llora, entra el rótulo, mira arriba, se ralentiza y ahí se queda */
M.aprenderas={w:500,
 // en negro hasta que corre el primer fotograma: si no, asoma el final antes de abrirse el iris
 entra(p,w){const c=$('.cartelon',p),v=$('video',c),ya=()=>c.classList.add('ya');c.classList.remove('ya');prepara(v);if(R['ap-rotulo'].suyo||RM||quieto)ya();if(R['ap-rotulo'].suyo)return;v.loop=false;dale(v,RM?7.3:0);
  const n=this._n=(this._n||0)+1,mira=()=>{if(n!==this._n||pgs[cur]!==p)return;if(!v.paused&&!v.seeking&&v.readyState>1&&v.currentTime>0&&v.currentTime<7)return ya();requestAnimationFrame(mira)};mira();
  setTimeout(()=>{if(n===this._n&&v.paused&&pgs[cur]===p)ya()},2500)},
 sale(p){this._n=(this._n||0)+1;$('.cartelon',p).classList.remove('ya')}
};

/* 14. Líneas dibujadas a mano entre las ventanas, que tiemblan como en un dibujo animado */
M.taller={w:500,
 monta(p){const c=$('.tablero',p),s=$('svg',c),P=$$('.pz-t',c),ns='http://www.w3.org/2000/svg',L=[0,1].map(()=>{const e=document.createElementNS(ns,'path');s.append(e);return e});let V=[],n=0;
  const onda=(l,a,f,j)=>t=>a*(Math.sin(t/l*6.283*1.7+f)*.62+Math.sin(t/l*6.283*3.9+f*2.3)*.3+Math.sin(t/l*6.283*9+f*5+j*2.1)*(j?.05:.05)+Math.sin(t/l*40+j*1.9)*.035);
  const linea=(x0,y0,l,h,a,f,j)=>{const o=onda(l,a,f,j),q=[];for(let i=0;i<=40;i++){const t=l*i/40;q.push(h?[x0+t,y0+o(t)]:[x0+o(t),y0+t])}return q};
  const d=q=>q.map((a,i)=>(i?'L':'M')+a[0].toFixed(1)+' '+a[1].toFixed(1)).join('');
  const pinta=()=>{const W=c.clientWidth,H=c.clientHeight;if(!W||!H)return;const u=U(),m=movil(),a=u*(m?1.1:1.55),e=a*1.3;s.setAttribute('viewBox',`0 0 ${W} ${H}`);
   const ys=m?[.40,.585,.77]:[.565],xs=m?[]:[1/3,2/3];
   const todo=j=>[...ys.map((y,i)=>linea(-4,H*y,W+8,1,a,.7+i*2.1,j)),...xs.map((x,i)=>{const h=linea(-4,H*ys[0],W+8,1,a,.7,j),y0=h[Math.round(x*40)][1];return linea(W*x,y0,H-y0+6,0,a*.8,i*2.6+.4,j)})];
   V=[0,1,2].map(j=>todo(j).map(d).join(''));const g=todo(0),r=q=>[...q].reverse();
   const F=m?[[[-4,-4],[W+4,-4],...r(g[0])],[...g[0],...r(g[1])],[...g[1],...r(g[2])],[...g[2],[W+4,H+4],[-4,H+4]]]
    :[[[-4,-4],[W+4,-4],...r(g[0])],[...g[0].filter(q=>q[0]<=g[1][0][0]),...g[1],[-4,H+6]],[...g[1].slice().reverse(),...g[0].filter(q=>q[0]>g[1][0][0]&&q[0]<g[2][0][0]),...g[2]],[...r(g[2]),...g[0].filter(q=>q[0]>g[2][0][0]),[W+4,H+6]]];
   P.forEach((b,i)=>{const X=F[i].map(q=>q[0]),Y=F[i].map(q=>q[1]),x=Math.max(0,Math.min(...X)),y=Math.max(0,Math.min(...Y)),x2=Math.min(W,Math.max(...X)),y2=Math.min(H,Math.max(...Y));
    b.style.cssText=`left:${x}px;top:${y}px;width:${x2-x}px;height:${y2-y}px;clip-path:path('${d(F[i].map(q=>[q[0]-x,q[1]-y]))}Z')`});
   L.forEach(l=>l.setAttribute('d',V[0]))};
  new ResizeObserver(pinta).observe(c);pinta();this._t=()=>{if(V.length&&!quieto&&!document.hidden){n=(n+1)%3;L.forEach(l=>l.setAttribute('d',V[n]))}}},
 // a los lados, el espacio y los muñecos cambian de foto por turnos: nunca los dos a la vez
 _ve(p,i,k,f){const L=$$('.pz-t',p)[i+1].querySelectorAll('[data-h],.otra');L.forEach((e,j)=>{e.style.zIndex=j===k?-1:e.dataset.y&&f?-2:-3;e.style.visibility=j===k||e.dataset.y&&f?'inherit':'hidden';delete e.dataset.y});
  L[k].dataset.y=1;if(f)L[k].animate([{opacity:0},{opacity:1}],{duration:1300,easing:'ease-in-out'})},
 entra(p){if(RM)return;this._i=setInterval(this._t,170);let k=0;this._ve(p,0,0);this._ve(p,2,0);
  this._f=setInterval(()=>{if(quieto||document.hidden||capa())return;const j=(k>>1)+1;k%2?this._ve(p,0,j%3,1):this._ve(p,2,j%5,1);k++},2600)},
 sale(){clearInterval(this._i);clearInterval(this._f)}
};

/* 15. El logo en la pantalla, y una oveja se gira */
M.contacto={w:900,
 // al llegar hay un hilo de luz, pintado antes de entrar; con la página puesta, el proyector sube hasta su sitio
 _t:9e3,
 async _luz(p){if(this._r===null||!window.RAYOS)return;try{this._r=await(this._r??=RAYOS(p,$('.lg',p)))}catch(e){this._r=null;return console.warn('rayos',e)}const P=RM||pgs[cur]===p&&this._on?1:.4;this._r.pinta(this._t,P);$('.tenue',p).style.opacity=P;return this._r},
 monta(p){setTimeout(()=>luego(()=>this._luz(p)),6500);let r=0;addEventListener('resize',()=>{clearTimeout(r);r=setTimeout(()=>this._r&&this._luz(p),200)})},
 sale(p){this._on=false;if(this._r)this._luz(p)},
 async entra(p){this._on=false;const R=await this._luz(p);if(!R||RM||pgs[cur]!==p)return;let u=0,z=0;const te=$('.tenue',p);
  bucle(t=>{const T=this._t+=Math.min(100,t-(u||t));z+=u?Math.min(100,t-u):0;u=t;const q=Math.min(1,Math.max(0,z-350)/2200),g=.4+.6*q*q*(3-2*q);this._on=q===1;R.pinta(T,g*(1+.03*Math.sin(T*.0131)*Math.sin(T*.0037)));te.style.opacity=g.toFixed(3)})},
 pun(p){const v=$('.sala>video',p);v.loop=false;if(RM){v.poster=R.cine.f;v.removeAttribute('src');v.load();return}
  v.dataset.vivo=1;v.onended=()=>delete v.dataset.vivo;dale(v,0)}
};


/* ---------- enlaces a piezas ---------- */
$$('a[data-yt]').forEach(a=>{a.href=yt(a.dataset.yt);a.target='_blank';a.rel='noopener'});
if(SOLO)$$('.pz').forEach(a=>{if(R['pz-'+a.dataset.pz].v)return;$('span',a).textContent='';$('b',a).textContent='Ver pieza'});

/* ---------- mandos ---------- */
const ind=$('#indice'),cine=$('#cine'),cv=$('#cine video');let volver=null;
const capa=()=>!ind.hidden||!cine.hidden;
function reposo(q){q?vids(pgs[cur]).forEach(v=>v.pause()):!quieto&&activos(pgs[cur]).forEach(v=>dale(v))}
function abre(e){volver=document.activeElement;e.hidden=false;reposo(true);$('.cierra',e).focus({preventScroll:true})}
function cierra(){ind.hidden=true;if(!cine.hidden)cierraCine();$('.abre').setAttribute('aria-expanded','false');reposo(false);volver?.focus?.({preventScroll:true})}
const nav=$('nav',ind),mu=$('.muestra img',ind),enseña=i=>{mu.src=A(`m/i-${String(i+1).padStart(2,'0')}.jpg`)};
Object.entries(ACTOS).forEach(([n,t])=>{nav.append(crea('h3',{},crea('i',{textContent:n}),t));pgs.forEach((p,i)=>{if(p.dataset.acto!==n)return;
 nav.append(crea('a',{href:'#'+p.id,onpointerenter:()=>enseña(i),onfocus:()=>enseña(i),onclick:e=>{e.preventDefault();cierra();i===cur?repite():va(i,true);D.focus({preventScroll:true})}},crea('small',{textContent:String(i+1).padStart(2,'0')}),p.dataset.i||p.dataset.t))})});
const abreInd=()=>{$$('a',ind).forEach((a,i)=>a.classList.toggle('act',i===cur));enseña(cur);$('.abre').setAttribute('aria-expanded','true');abre(ind)};
$('.abre').onclick=abreInd;
$$('.cierra').forEach(b=>b.onclick=cierra);
/* reproductor: el archivo no se pide hasta que se abre, y al cerrar se deja de descargar */
const reloj=s=>`${String(s/60|0).padStart(2,'0')}:${String(Math.floor(s%60)).padStart(2,'0')}`,btC=n=>$(`[data-c=${n}]`,cine),bar=$('.rep input',cine);
const con=navigator.connection||{},ligera=()=>location.protocol!=='file:'&&(Math.min(screen.width,screen.height)<=500||con.saveData||/2g|3g/.test(con.effectiveType||''));
let ocio=0,atasco=0,tirando=false;
const despeja=()=>{cine.classList.remove('limpio');clearTimeout(ocio);ocio=setTimeout(()=>{if(!cv.paused&&!cine.querySelector(':focus-visible'))cine.classList.add('limpio')},2200)};
// pantalla completa al abrir; al salir con Esc se cierra el vídeo y se vuelve a la página
let sola=false;const llena=()=>{if(document.fullscreenElement||!cine.requestFullscreen)return;sola=true;cine.requestFullscreen().catch(()=>{sola=false})};
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&sola){sola=false;if(!cine.hidden)cierra()}});
// en el archivo único la pieza va dentro y solo se prepara al pedirla
const hechas={},pieza=k=>{if(hechas[k])return hechas[k];const d=window.PIEZAS[k],b=atob(d.split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return hechas[k]=URL.createObjectURL(new Blob([u],{type:'video/mp4'}))};
function pase(k,n){const r=R[k];cine.classList.remove('ya');$('.cab p',cine).textContent=n||'';cv.poster='';cv.muted=false;btC('son').hidden=false;cv.src=r.v==='#'?pieza(k):r.l&&ligera()?r.l:r.v;bar.value=0;bar.style.setProperty('--x','0%');abre(cine);llena();cine.focus({preventScroll:true});const p=cv.play();if(p)p.catch(()=>{});despeja()}
const cierraCine=()=>{sola=false;clearTimeout(ocio);clearTimeout(atasco);if(document.fullscreenElement===cine)document.exitFullscreen?.();cv.pause();cv.removeAttribute('src');cv.load();cine.hidden=true};
// si la red no llega con la versión grande, sigue en el mismo segundo con la ligera
const baja=()=>{const r=Object.values(R).find(x=>x.l&&cv.src.endsWith(x.v)&&!cv.src.endsWith(x.l));if(!r||cine.hidden)return;const t=cv.currentTime;cv.src=r.l;cv.onloadedmetadata=()=>{cv.onloadedmetadata=null;cv.currentTime=t;cv.play().catch(()=>{})}};
cv.onwaiting=()=>{if(location.protocol==='file:')return;clearTimeout(atasco);atasco=setTimeout(baja,3500)};
cv.onplaying=()=>{clearTimeout(atasco);cine.classList.add('ya')};
cv.onplay=cv.onpause=()=>{btC('play').textContent=cv.paused?'Reproducir':'Pausar';despeja()};
cv.onvolumechange=()=>btC('son').textContent=cv.muted?'Con sonido':'Sin sonido';
cv.ontimeupdate=()=>{const d=cv.duration||0;if(!tirando&&d){bar.value=cv.currentTime/d*1000;bar.style.setProperty('--x',cv.currentTime/d*100+'%')}$('time',cine).textContent=d?`${reloj(cv.currentTime)} / ${reloj(Math.round(d))}`:'00:00'};
cv.onended=()=>cierra();
bar.oninput=()=>{tirando=true;bar.style.setProperty('--x',bar.value/10+'%');if(cv.duration)cv.currentTime=bar.value/1000*cv.duration;despeja()};bar.onchange=()=>{tirando=false;bar.blur()};
const alterna=()=>cv.paused?cv.play().catch(()=>{}):cv.pause(),grande=()=>{sola=false;if(document.fullscreenElement)document.exitFullscreen();else if(cine.requestFullscreen)cine.requestFullscreen().catch(()=>{});else cv.webkitEnterFullscreen?.()};
btC('play').onclick=alterna;btC('son').onclick=()=>cv.muted=!cv.muted;btC('full').onclick=grande;
cv.onclick=()=>{if(matchMedia('(hover:none)').matches&&cine.classList.contains('limpio'))return despeja();alterna()};
['pointermove','pointerdown','keydown'].forEach(t=>cine.addEventListener(t,despeja,{passive:true}));
$$('.pz').forEach(a=>a.addEventListener('click',e=>{const k='pz-'+a.dataset.pz;if(!R[k].v)return;e.preventDefault();e.stopPropagation();pase(k,a.dataset.n)}));
$('.marca').onclick=e=>{e.preventDefault();va(0)};
const bp=$('[data-a=pausa]'),rot=q=>{bp.textContent=q?'Reproducir':'Pausar';bp.setAttribute('aria-pressed',q)};
function pausa(q=!quieto){if(RM&&!q){RM=quieto=false;html.classList.remove('estatico');rot(false);vibra();vids(D).forEach(v=>{if(v.dataset.r==='cine')delete v.dataset.ok});return repite()}
 quieto=q;html.classList.toggle('quieto',q);rot(q);vibra();q?vids(pgs[cur]).forEach(v=>v.pause()):activos(pgs[cur]).forEach(v=>dale(v))}
/* presentación: pantalla completa y corte seco, página a página, con flechas o mando */
function presenta(q=!pres){pres=q;body.classList.toggle('presenta',q);$('[data-a=presentar]').textContent=q?'Salir de la presentación':'Modo presentación';
 if(q)html.requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen?.()}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&pres)presenta(false)});
const ACC={pausa:()=>pausa(),presentar:()=>presenta(),ant,sig};
$$('[data-a]').forEach(b=>b.onclick=e=>{e.stopPropagation();if(b.dataset.a==='presentar'&&!ind.hidden)cierra();ACC[b.dataset.a]();if(e.detail)b.blur()});

addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key;
 if(k==='Escape'){if(capa())cierra();else if($('#trailettos.abierto'))M.trailettos._c();else if(pres)presenta(false);return}
 if(!cine.hidden){const s=k===' '||/^[kK]$/.test(k)?alterna:k==='ArrowRight'?()=>cv.currentTime+=5:k==='ArrowLeft'?()=>cv.currentTime-=5:/^[mM]$/.test(k)?()=>cv.muted=!cv.muted:/^[fF]$/.test(k)?grande:0;if(s&&!(k===' '&&e.target.closest?.('button'))){e.preventDefault();s()}return}
 if(capa())return;
 const enBt=e.target.closest?.('button,a');
 if(['ArrowRight','ArrowDown','PageDown'].includes(k)||(k===' '&&!enBt)){e.preventDefault();if(!e.repeat)sig()}
 else if(['ArrowLeft','ArrowUp','PageUp'].includes(k)){e.preventDefault();if(!e.repeat)ant()}
 else if(k==='Home'){e.preventDefault();va(0)}else if(k==='End'){e.preventDefault();va(pgs.length-1)}
 else if(/^[iI]$/.test(k))abreInd();else if(/^[pP]$/.test(k))presenta();else if(/^[kK]$/.test(k))pausa();
 else if(/^[rR]$/.test(k))repite();else if(/^[mM]$/.test(k)){rev=!rev;$('#revision').hidden=!rev;pintaNota()}
});
/* rueda o dedo: un gesto, una página */
let acu=0,tr=0,bloqueo=0,fza=0,suelo=0,ultima=0;
addEventListener('wheel',e=>{if(capa()||e.target.closest('#revision')||e.ctrlKey)return;e.preventDefault();const t=performance.now();if(t-tr>220)acu=0;tr=t;const d=Math.max(Math.abs(e.deltaX),Math.abs(e.deltaY)),rueda=e.deltaMode===1||Math.abs(e.wheelDeltaY||0)>=120&&Math.abs(e.wheelDeltaY)%120===0;if(d<=fza)suelo=d;fza=d;if(t<bloqueo){acu=0;if(rueda)return;if(t<ultima+720||d<=suelo*2+8){bloqueo=Math.max(bloqueo,t+90);return}}acu+=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Math.abs(acu)>30){acu>0?sig():ant();acu=0;ultima=t;bloqueo=t+(pres?450:720)}},{passive:false});
let arr=0;
D.addEventListener('touchstart',e=>{if(e.touches.length>1||e.target.closest('.mesa .c')){td=null;return}const t=e.touches[0],h=alto();td={y:t.clientY,x:t.clientX,s:D.scrollTop,p:an?dest:Math.round(D.scrollTop/h),l:t.clientY,t:e.timeStamp,v:0,m:0};para()},{passive:true});
D.addEventListener('touchmove',e=>{if(!td)return;const y=e.touches[0].clientY,dy=td.y-y;if(!td.m&&Math.abs(dy)<8)return;if(e.cancelable)e.preventDefault();td.m=1;D.classList.add('libre');aquieta(1200);const dt=Math.max(1,e.timeStamp-td.t);td.v=.6*(td.l-y)/dt+.4*td.v;td.l=y;td.t=e.timeStamp;const h=alto();D.scrollTop=td.s+Math.max(-h,Math.min(h,dy))},{passive:false});
const deja=e=>{if(!td)return;const q=td;td=null;if(!q.m){if(Math.abs(D.scrollTop-q.p*alto())>1)va(q.p);return}arr=performance.now();const dy=q.y-q.l,h=alto(),v=e.timeStamp-q.t<90?q.v:0;D.classList.remove('libre');va(Math.abs(v)>.3||Math.abs(dy)>h*.14?q.p+Math.sign(Math.abs(v)>.3?v:dy):q.p)};
D.addEventListener('touchend',deja,{passive:true});D.addEventListener('touchcancel',deja,{passive:true});
addEventListener('click',e=>{if(performance.now()-arr<350){e.preventDefault();e.stopPropagation()}},true);
D.addEventListener('click',e=>{if(!e.target.closest('a,button')&&!hecho)remate()});
addEventListener('hashchange',()=>{const i=busca();if(i>=0&&i!==cur)va(i,true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)vids(pgs[cur]).forEach(v=>v.pause());else if(!capa()&&!quieto)activos(pgs[cur]).forEach(v=>dale(v))});
let rz;const ro=new ResizeObserver(()=>{if(cur<0)return;congelado=true;para();D.scrollTop=cur*alto();clearTimeout(rz);rz=setTimeout(()=>{D.scrollTop=cur*alto();congelado=false;if(cambio!==innerWidth+'x'+alto()){cambio=innerWidth+'x'+alto();if(!capa()&&['portada','casino','tacos','topcoche'].includes(pgs[cur].id))repite();}},180)});let cambio='';
const busca=()=>{const h=decodeURIComponent(location.hash.slice(1));if(/^\d+$/.test(h))return h-1;return pgs.findIndex(p=>p.id===h)};

/* ---------- tecla M (o ?revision=1): qué archivo va en cada hueco de esta página ---------- */
let rev=Q.get('revision')==='1';
function pintaNota(){if(!rev||cur<0)return;const d=$('#revision'),p=pgs[cur],n=(p.id==='detective'?'04b':String(cur+1-(cur>4)).padStart(2,'0'))+'-';d.hidden=false;d.textContent='';d.append(crea('b',{textContent:`${cur+1}. ${p.dataset.t}`}));
 const l=Object.entries(HUECOS).filter(([,h])=>h[1].startsWith(n));if(!l.length)d.append('Sin huecos.');l.forEach(([k,h])=>d.append(crea('b',{textContent:h[1]}),`${R[k].suyo?'TUYO. ':h[0]?'Provisional. ':'FALTA. '}${h[2]}`))}

if(RM){html.classList.add('estatico');rot(true)}
pgs.forEach(p=>M[p.id]?.monta?.(p));
$$('img').forEach(i=>i.draggable=false);
/* grano: se dibuja al tamaño de un píxel real de la pantalla, para que sea siempre fino */
const granea=()=>{const n=512,c=crea('canvas',{width:n,height:n}),x=c.getContext('2d'),d=x.createImageData(n,n),q=d.data,a=new Float32Array(n*n),b=new Float32Array(n*n);
 for(let i=0;i<a.length;i++)a[i]=Math.random()+Math.random()+Math.random()+Math.random()-2;
 // cada grano se funde un poco con sus vecinos, como la plata del negativo: así no parece ruido digital
 const m=n-1;for(let y=0;y<n;y++)for(let z=0;z<n;z++)b[y*n+z]=(a[y*n+z]*4+(a[y*n+((z+1)&m)]+a[y*n+((z-1)&m)]+a[((y+1)&m)*n+z]+a[((y-1)&m)*n+z])*1.5)/5;
 for(let i=0;i<b.length;i++){const g=b[i];q[i*4]=q[i*4+1]=q[i*4+2]=g>0?255:0;q[i*4+3]=Math.min(40,Math.abs(g)*(g>0?9:13))}x.putImageData(d,0,0);const e=$('.grano');e.style.backgroundImage=`url(${c.toDataURL()})`;e.style.backgroundSize=n/(devicePixelRatio||1)+'px'};
granea();vibra();
window.DOSIER={va,remate,pgs,R,get cur(){return cur},get hecho(){return hecho}};
const i0=busca(),arranca=()=>{cambio=innerWidth+'x'+alto();if(cur<0)va(i0>=0&&i0<pgs.length?i0:0,true);ro.observe(D)};
// si se abre por la portada, espera en negro a que el navegador respire: seis fotogramas seguidos sin tirones, o 1,2 s como mucho
if(i0>0||RM)arranca();else{let n=0,a=0;const t0=performance.now(),mira=t=>{n=a&&t-a<30?n+1:0;a=t;if(cur>=0||n>=6&&document.readyState==='complete'||t-t0>1200)arranca();else requestAnimationFrame(mira)};
 // las dos animaciones, ya descargadas antes de empezar
 Promise.all(['m/logo-intro.webp','m/logo-bucle.webp'].map(f=>new Promise(s=>{const i=new Image();i.onload=i.onerror=s;i.src=A(f)}))).then(()=>requestAnimationFrame(mira))}
buscaMaterial();
if(document.fonts)Promise.all([...document.fonts].map(f=>f.load().catch(()=>{}))).then(()=>{if(RM&&pgs[cur].id==='tacos')repite()});
})();
