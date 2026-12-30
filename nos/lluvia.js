/* Top Coche: lluvia en tiempo real sobre la foto.
   Cinco capas de lluvia iluminadas por la propia escena, neblina, ondas en el asfalto, salpicaduras en los techos
   y gotas en la lente que deforman lo que hay detrás, crecen, se juntan y resbalan. */
(()=>{
const FS=`#version 300 es
precision highp float;
uniform sampler2D F,B,G,S,E,N;uniform vec2 R,Y;uniform float T,X,K;in vec2 q;out vec4 o;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// azar con enteros: con decimales, algunas gráficas redondean distinto y la imagen se parte en líneas
float hi(vec2 p){uvec2 k=uvec2(ivec2(p))*uvec2(1597334673u,3812015801u);uint m=(k.x^k.y)*1597334673u;m^=m>>15;m*=2246822519u;m^=m>>13;return float(m>>8)/16777216.;}
float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hi(i),hi(i+vec2(1,0)),f.x),mix(hi(i+vec2(0,1)),hi(i+1.),f.x),f.y);}
float fb(vec2 p){return ru(p)*.53+ru(p*2.03+7.)*.27+ru(p*4.1+3.)*.14+ru(p*8.2)*.06;}
// una capa: columnas con gotas alargadas por la velocidad (obturador de cine)
float capa(vec2 p,float n,float cols,float vel,float lar,float gro,float hay,float inc){
 p.x+=p.y*inc;p.x*=cols;float c=floor(p.x),a=h1(c+n*31.7),b=h1(c*1.7+n*11.3);
 float v=vel*(.82+.36*a),y=p.y/(lar*7.)-T*v/(lar*7.)+b*37.;float k=floor(y),f=fract(y);
 float r=h2(vec2(c+n*17.,k));if(r>hay)return 0.;
 float l=.1+.055*h2(vec2(k,c+n)),s=fract(p.x)-.2-.6*h2(vec2(k+9.,c-n));
 float w=gro*cols*(.7+.6*h1(r*91.)),m=max(w*1.5,1.7*cols/R.y),d=exp(-s*s/(m*m)*1.7)*min(1.,w/m*1.75);
 float t=(f-.4)/l;return d*smoothstep(0.,.45,t)*smoothstep(1.,.6,t)*(.55+.45*h1(r*53.));}
// siempre con nivel de detalle explícito: con el automático algunas gráficas dibujan una línea en el borde del vaho
vec3 F2(vec2 p,float l){p.y+=(Y.x+Y.y*(p.x-.5))*textureLod(N,p,0.).r;return textureLod(F,p,max(l,K)).rgb;}
void main(){
 vec2 u=q;float as=R.x/R.y;
 // --- lente: el lienzo de gotas trae la inclinación (rojo y verde), el grosor (azul) y la forma (alfa)
 vec4 g=texture(G,u);float dro=smoothstep(.02,.85,g.a);vec2 nn=(g.rg/max(g.a,.02)-.5)*2.*smoothstep(.01,.08,g.a);
 vec2 e=(u-.5)*vec2(1.12,1.);float bor=smoothstep(.2,.68,length(e)+.07*(fb(u*3.+T*.012)-.5));
 float vaho=bor*(.72+.28*fb(u*vec2(6.,4.)+3.))*(1.-texture(E,u).a*.92)*X;
 float lod=vaho*3.6;vec2 v=u;
 // --- asfalto mojado: ondas en perspectiva
 float su=clamp((v.y-.805)/.195,0.,1.);vec2 on=vec2(0);float br=0.;
 if(v.y>.805){float z=1./(su+.16);for(int i=0;i<3;i++){float fi=float(i);vec2 P=vec2((v.x-.5)*z*(9.+fi*4.)+fi*3.7,z*(7.+fi*3.)+fi*1.3),I=floor(P);
   float ra=1.5+h2(I+fi)*.9,ti=T*ra+h2(I*1.3+fi*5.)*9.,vi=floor(ti),ta=fract(ti);vec2 c=.3+.4*vec2(h2(I+vi*.37),h2(I.yx+vi*.71));
   vec2 d=(P-I-c)*vec2(1.,1.);float L=length(d),an=ta*.3,w=.018+.03*ta,x=(L-an)/w,ri=exp(-x*x)*(1.-ta)*(1.-ta);
   on+=d/max(L,.01)*ri*(x);br+=ri*step(h2(I+vi),.8);}
  on+=(vec2(ru(v*vec2(70.,260.)+vec2(0,T*2.6)),ru(v*vec2(60.,240.)-vec2(3,T*2.2)))-.5)*.55;on*=smoothstep(0.,.12,su);}
 vec2 w=v+on*vec2(.0024,.0052);
 // --- la foto, desenfocada donde hay vaho
 vec2 r0=exp2(lod)*.62/vec2(textureSize(F,0));vec3 c=F2(w,0.);if(lod>.01){vec2 r=r0;vec3 z=vec3(0);
  z=(F2(w+r*vec2(.9,.4),lod)+F2(w+r*vec2(-.4,.9),lod)+F2(w+r*vec2(-.9,-.4),lod)+F2(w+r*vec2(.4,-.9),lod))*.25;c=mix(c,z,smoothstep(0.,.9,lod));}
 vec3 li=texture(B,v).rgb,am=texture(B,mix(v,vec2(.52,.4),.35)).rgb;
 // --- neblina que se mueve y cortinas de agua
 float ne=fb(vec2(v.x*3.2+T*.045,v.y*3.4-T*.02)),ne2=fb(vec2(v.x*5.-T*.07,v.y*6.+T*.03)+9.);
 c+=li*(ne*ne2*1.5-.2)*.36*smoothstep(1.02,.5,v.y);
 float rafa=.55+.9*fb(vec2(v.x*2.1+T*.32+v.y*.5,v.y*.8-T*.9));
 vec2 p=vec2(v.x*as,-v.y);p.y=v.y;float inc=.085+.022*sin(T*.23)+.012*sin(T*.71);
 float a1=capa(p,1.,210.,1.5,.042,.00034,.5,inc*.9)+capa(p,2.,170.,1.75,.055,.0004,.46,inc*.95);
 float a2=capa(p,3.,104.,2.3,.085,.00056,.4,inc)+capa(p,6.,86.,2.5,.1,.00062,.34,inc*1.02);
 float a3=capa(p,4.,40.,3.2,.17,.00105,.26,inc*1.05);
  // debajo del coche con patas llueve menos: hace de techo
 float te=smoothstep(.31,.37,v.x)*smoothstep(.71,.65,v.x)*smoothstep(.40,.47,v.y)*smoothstep(.86,.80,v.y);
 float lu=dot(li,vec3(.3,.55,.15));vec3 ll=li*(.35+1.5*smoothstep(.06,.42,lu))+vec3(.004,.006,.007); // la lluvia solo se ve a contraluz
 c+=ll*((a1*.42*(1.-te*.45)+a2*.26*(1.-te*.8))*rafa+a3*.05*rafa*(1.-te*.25));
 c+=ll*br*.12*smoothstep(0.,.1,su);
 // --- salpicaduras de techos y suelo
 float sp=texture(S,v).a;c+=(li*1.6+vec3(.03,.04,.042))*sp*.5;
 // --- luz de las gotas de la lente
 // la gota, fuera de foco como en una óptica mojada: se funde con la escena, la dobla y recoge la luz abajo
 if(dro>.004){float L=length(nn);vec2 z=clamp(u-nn*vec2(.06,.1),.004,.996),r=vec2(.0042,.0075);
  vec3 k=(F2(z+r*vec2(.9,.4),4.)+F2(z+r*vec2(-.4,.9),4.)+F2(z+r*vec2(-.9,-.4),4.)+F2(z+r*vec2(.4,-.9),4.))*.25;
  k*=1.-.3*smoothstep(.2,-.9,nn.y);k+=li*(.2+.55*smoothstep(.05,.8,nn.y));k+=(li*.5+.045)*smoothstep(.55,.0,length(nn-vec2(-.25,-.35)))*.35;
  c=mix(c,k,dro*.86);}
 c+=li*vaho*.13;
 o=vec4(c,1.);}`;
const VS=`#version 300 es
in vec2 a;out vec2 q;void main(){q=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0,1);}`;
// gotas y vaho en la lente: apagados, para que mande la imagen
const LENTE=false;
const az=(a,b)=>a+Math.random()*(b-a),lz=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
// contorno de los dos techos, medido en la foto
const TE=[[.28,0.331],[.342,0.283],[.42,0.266],[.455,0.238],[.5,0.216],[.555,0.210],[.62,0.226],[.66,0.258],[.722,0.283]],TA=[[.345,0.690],[.41,0.662],[.465,0.612],[.5,0.592],[.58,0.595],[.64,0.611],[.68,0.655]];
const alt=(L,x)=>{for(let i=1;i<L.length;i++)if(x<=L[i][0]){const a=L[i-1],b=L[i],t=(x-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*t}return L[L.length-1][1]};

window.LLUVIA=(caja,src)=>new Promise((si,no)=>{
 const c=lz(16,9);c.className='agua';c.setAttribute('aria-hidden','true');
 const gl=c.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return no('sin webgl2');
 const im=new Image();im.onerror=no;im.onload=()=>{try{si(monta())}catch(e){no(e)}};im.src=src;
 function monta(){
  const pr=gl.createProgram();[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]].forEach(([t,s])=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);gl.attachShader(pr,h)});
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw gl.getProgramInfoLog(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);const la=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,2,gl.FLOAT,false,0,0);
  const un=n=>gl.getUniformLocation(pr,n),uT=un('T'),uR=un('R'),uX=un('X');gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  const tx=(i,n,s,mip)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.uniform1i(un(n),i);return()=>{gl.activeTexture(gl.TEXTURE0+i);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s)}};
  // luz ambiente: la foto reducida poco a poco, muy borrosa
  let b=im,w=im.naturalWidth,h=im.naturalHeight;while(w>60){w=Math.max(40,w>>1);h=Math.max(23,h>>1);const k=lz(w,h),x=k.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(b,0,0,w,h);b=k}
  const amb=lz(320,180),ax=amb.getContext('2d');ax.imageSmoothingQuality='high';ax.drawImage(b,0,0,320,180);ax.globalAlpha=.25;for(const [x,y] of [[-8,0],[8,0],[0,-8],[0,8]])ax.drawImage(b,x,y,320,180);
  tx(0,'F',im,1);tx(1,'B',amb);
  // qué parte de la foto se mueve: el coche entero, y las patas cada vez menos hasta la rueda
  const mc=lz(960,540),mx=mc.getContext('2d'),tr=(L,w)=>{mx.lineWidth=w;mx.lineJoin=mx.lineCap='round';mx.beginPath();L.forEach(([x,y],i)=>i?mx.lineTo(x,y):mx.moveTo(x,y));mx.stroke()};
  mx.fillRect(0,0,960,540);const gr=mx.createLinearGradient(0,232,0,400);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#000');mx.strokeStyle=mx.fillStyle=gr;
  mx.beginPath();[[258,212],[262,180],[318,150],[420,146],[455,116],[530,107],[602,118],[655,145],[702,152],[716,180],[712,218],[664,240],[600,246],[400,248],[266,240]].forEach(([x,y],i)=>i?mx.lineTo(x,y):mx.moveTo(x,y));mx.fill();
  tr([[352,212],[306,298],[302,410]],62);tr([[640,215],[718,298],[706,410]],62);tr([[600,236],[670,305],[672,392]],46);
  const mb=lz(480,270),bx=mb.getContext('2d');// Safari no tiene filter en los lienzos: el desenfoque se hace reduciendo y ampliando
  if('filter' in bx){bx.filter='blur(4px)';bx.drawImage(mc,0,0,480,270)}else{const k=lz(48,27),z=k.getContext('2d');z.imageSmoothingQuality=bx.imageSmoothingQuality='high';z.drawImage(mc,0,0,48,27);bx.drawImage(k,0,0,480,270)}tx(5,'N',mb);const uY=un('Y'),uK=un('K');
  // --- gotas de la lente
  const GW=1152,GH=648,gc=lz(GW,GH),gx=gc.getContext('2d'),sc=lz(1280,720),sx=sc.getContext('2d'),ec=lz(384,216),ex=ec.getContext('2d');
  const sello=Array.from({length:7},(_,n)=>{const N=96,k=lz(N,N),x=k.getContext('2d'),d=x.createImageData(N,N),f=[az(0,6),az(0,6),az(0,6)],m=az(.08,.2);
   for(let j=0;j<N;j++)for(let i=0;i<N;i++){const X=(i+.5)/N*2-1,Y=(j+.5)/N*2-1,an=Math.atan2(Y,X),r=Math.hypot(X,Y)/(.93+m*(Math.sin(an*2+f[0])+.6*Math.sin(an*3+f[1])+.35*Math.sin(an*5+f[2]))*.8),p=(j*N+i)*4,A=Math.pow(Math.max(0,1-Math.pow(Math.min(1,r),2.1)),1.1),q=Math.pow(Math.min(1,r),1.25)/Math.max(.001,Math.hypot(X,Y));
    d.data[p]=127.5+X*q*127;d.data[p+1]=127.5+Y*q*127;d.data[p+2]=255*Math.min(1,r);d.data[p+3]=255*Math.min(1,A*1.2)}
   x.putImageData(d,0,0);return k});
  let D=[];const borde=r=>{let x,y,n=0;do{x=Math.random();y=Math.random()}while(n++<30&&Math.hypot((x-.5)*1.15,(y-.52)*.95)<az(r>7?.36:.2,.62));return[x*GW,y*GH]};
  const nace=(r,ini)=>{const[x,y]=borde(r);D.push({x,y,r:ini?r:r*.3,R:r,e:az(1,1.28),s:Math.random()*7|0,v:0,va:0,p:az(0,2),d:0,z:az(0,9)})};
  if(LENTE){for(let i=0;i<30;i++)nace(az(4,7),1);for(let i=0;i<44;i++)nace(az(8,16),1);for(let i=0;i<15;i++)nace(az(17,27),1)}
  // --- salpicaduras
  let P=[];const sal=(x,y,k,n)=>{for(let i=0;i<n;i++)P.push({x,y,u:az(-.034,.034)*k,w:-az(.035,.115)*k,t:0,m:az(.1,.26)*Math.sqrt(k),g:.55*k,r:az(.6,1.25)*k})};
  const pong=()=>{const W=Math.min(2240,Math.round(caja.clientWidth*Math.min(devicePixelRatio||1,2)*esc));if(Math.abs(c.width-W)>2){c.width=W;c.height=Math.round(W*9/16);gl.viewport(0,0,c.width,c.height)}};
  let edad=0,esc=matchMedia('(pointer:coarse)').matches?.75:1,T0=az(20,60),ult=0,len=0,cnt=0,arr=0;const uG=tx(2,'G',gc),uS=tx(3,'S',sc),uE=tx(4,'E',ec);
  const paso=d=>{
   // la lente: caen gotas nuevas, crecen, se tragan a las vecinas y las grandes resbalan a tirones
   if(LENTE){if(Math.random()<d*1.5)nace(az(4,7));if(Math.random()<d*1.9)nace(az(8,16));if(Math.random()<d*.42)nace(az(17,26));
   ex.globalCompositeOperation='destination-out';ex.fillStyle=`rgba(0,0,0,${Math.min(1,d*.16)})`;if((arr+=d)>.1){ex.fillStyle='rgba(0,0,0,.02)';ex.fillRect(0,0,384,216);arr=0}ex.globalCompositeOperation='source-over';
   const nu=[];for(const g of D){g.r+=(g.R-g.r)*Math.min(1,d*9);
    if(g.R>19){g.p-=d;if(g.p<0){g.va=g.va>8?az(0,5):az(40,170)*(g.R/26);g.p=g.va>8?az(.25,1.1):az(.3,2.4)}
     g.v+=(g.va-g.v)*Math.min(1,d*5);const dy=g.v*d;g.y+=dy;g.x+=Math.sin(g.y*.035+g.z)*dy*.16;g.d+=dy;
     if(dy>0){const k=384/GW;ex.fillStyle='#000';ex.beginPath();ex.ellipse(g.x*k,g.y*k,g.r*.62*k,g.r*.9*k+dy*k,0,0,7);ex.fill()}
     if(g.d>g.r*az(1.1,2.6)){g.d=0;const r=az(2.6,g.r*.27);nu.push({x:g.x+az(-2,2),y:g.y-g.r*1.15,r,R:r,e:az(1,1.5),s:Math.random()*7|0,v:0,va:0,p:9,d:0,z:0});g.R-=.12}}
    else g.R-=d*(g.R<7?.14:.05)}
   D.push(...nu);
   for(const g of D)if(g.v>3||g.r<g.R*.9)for(const k of D)if(k!==g&&k.R>0&&k.R<=g.R&&Math.abs(k.x-g.x)<g.r+k.r){const X=k.x-g.x,Y=(k.y-g.y)/1.15;if(X*X+Y*Y<(g.r+k.r*.5)**2*.8){g.R=Math.min(28,Math.cbrt(g.R**3+k.R**3*.6));k.R=0}}
   D=D.filter(g=>g.R>2.2&&g.y<GH+50);if(D.length>170)D.splice(0,D.length-170);
   gx.clearRect(0,0,GW,GH);for(const g of D){const a=g.r*(1-Math.min(.2,g.v/900)),b=g.r*g.e*(1+Math.min(.45,g.v/420));gx.drawImage(sello[g.s],g.x-a,g.y-b,a*2,b*2)}}
   // techos, asfalto y goteo de los bajos
   let n=d*120;while(n>0){if(n<1&&Math.random()>n)break;n--;const x=az(.28,.722);sal(x,alt(TE,x)+az(0,.012),.62,1+Math.random()*2.4|0)}
   n=d*34;while(n>0){if(n<1&&Math.random()>n)break;n--;const x=az(.345,.68);if(x<.53||x>.585)sal(x,alt(TA,x)+az(0,.01),.55,1+Math.random()*1.6|0)}
   n=d*30;while(n>0){if(n<1&&Math.random()>n)break;n--;const s=Math.random()**.8;sal(az(0,1),.82+s*.18,.5+s*1.15,2+Math.random()*4|0)}
   if(Math.random()<d*9){const x=[.314,.352,.4,.455,.52,.585,.64,.735][Math.random()*8|0]+az(-.004,.004);P.push({x,y:az(.425,.445),u:0,w:0,t:0,m:.62,g:1.15,r:.9,l:1})}
   sx.clearRect(0,0,1280,720);sx.lineCap='round';P=P.filter(p=>(p.t+=d)<p.m);for(const p of P){const x=p.x,y=p.y;p.w+=p.g*d;p.x+=p.u*d*1.6;p.y+=p.w*d;const k=p.l?.42:(1-p.t/p.m);sx.strokeStyle=`rgba(255,255,255,${Math.min(.95,k*.9)})`;sx.lineWidth=p.r*1.5;sx.beginPath();sx.moveTo(x*1280,y*720);sx.lineTo(p.x*1280+.3,p.y*720+(p.l?p.w*16:.3));sx.stroke()}
  };
  const pinta=t=>{const real=(t-(ult||t))/1000,d=Math.min(.05,real);ult=t;edad+=Math.min(1,real);pong();paso(d||.001);T0+=d;uG();uS();uE();gl.uniform1f(uT,T0);gl.uniform1f(uX,LENTE?1:0);gl.uniform2f(uY,yo.sube,yo.ladea);gl.uniform1f(uK,Math.max(0,Math.log2(im.naturalWidth/c.width)));gl.uniform2f(uR,c.width,c.height);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
   // si el equipo no llega, baja la resolución antes que los fotogramas
   if(real>0&&real<1){len+=real;if(++cnt>=45||(cnt>3&&len>1.1)){const m=len/cnt;if(!window.LLUVIA.fija){if(m>.026&&esc>.5)esc=Math.max(.5,esc*(m>.045?.6:.8));else if(m>.047)yo.lenta=true}len=cnt=0}}};
  for(let i=0;i<50;i++)paso(.033);caja.append(c);
  const yo={c,sube:0,ladea:0,pinta,paso,para(){ult=0;len=cnt=0;edad=0}};return yo}
});
})();
