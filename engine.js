// Shared stage: renderer, sky, light, materials, planting and building helpers.
// Units are feet. +X is east (the road), +Z is south. The plot is centred on 0,0.
const Stage=(()=>{
const T=THREE, small=matchMedia('(max-width:800px),(pointer:coarse)').matches;
const col=h=>new T.Color(h).convertSRGBToLinear(), lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
let cur=null,city=null,lid=null,seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* ---------- textures: drawn in code, scaled in feet ---------- */
const tex=(size,feet,fn,srgb=true)=>{const c=document.createElement('canvas');c.width=c.height=size;fn(c.getContext('2d'),size);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/feet,1/feet);if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
const speck=(g,s,n,cs,r0,r1,a)=>{for(let i=0;i<n;i++){g.globalAlpha=a*rnd();g.fillStyle=cs[i%cs.length];const x=rnd()*s,y=rnd()*s,r=lerp(r0,r1,rnd());for(const dx of [0,s,-s])for(const dy of [0,s,-s]){g.beginPath();g.arc(x+dx,y+dy,r,0,7);g.fill()}}g.globalAlpha=1};
const fill=(g,s,c)=>{g.fillStyle=c;g.fillRect(0,0,s,s)};
const plaster=tex(256,14,(g,s)=>{fill(g,s,'#f4f1ec');speck(g,s,260,['#fff','#ddd3c4'],8,34,.16)});
const bump=tex(256,5,(g,s)=>{fill(g,s,'#888');speck(g,s,1500,['#fff','#000'],.6,3,.35)},false);
const scales=tex(256,5,(g,s)=>{fill(g,s,'#024a52');const n=4,w=s/n,cs=['#0c8f95','#08747d','#12a59f','#0a5f7a'];for(let y=n*2+1;y>=-1;y--)for(let x=-1;x<=n;x++){const cx=(x+(y&1?.5:0)+.5)*w,cy=y*w/2;g.fillStyle=cs[((x+n)%n*3+((y+n*2)%(n*2))*5)%4];g.beginPath();g.arc(cx,cy,w*.5,0,7);g.fill();g.lineWidth=3;g.strokeStyle='#d6b56a';g.stroke();g.fillStyle='#e9c46a';g.beginPath();g.arc(cx,cy+w*.24,w*.09,0,7);g.fill()}});
const stone=tex(512,24,(g,s)=>{fill(g,s,'#d8c8b2');for(let i=0;i<90;i++){g.globalAlpha=.14*rnd();g.fillStyle=i%2?'#a98f70':'#f3e8d6';const y=rnd()*s;g.fillRect(0,y,s,1+rnd()*9)}g.globalAlpha=.5;g.strokeStyle='#8f7a60';g.lineWidth=1.5;for(let r=0;r<8;r++){g.beginPath();g.moveTo(0,r*s/8);g.lineTo(s,r*s/8);g.stroke();for(let c=0;c<2;c++){const x=(c+(r&1?.5:0))*s/2;g.beginPath();g.moveTo(x,r*s/8);g.lineTo(x,(r+1)*s/8);g.stroke()}}g.globalAlpha=1});
const strata=tex(512,15,(g,s)=>{fill(g,s,'#bfab92');let y=0;while(y<s){const h=5+rnd()*26;g.globalAlpha=.3;g.fillStyle=['#b09a80','#cfbda6','#b8a288','#d3c4af','#a28c73'][rnd()*5|0];g.fillRect(0,y,s,h);g.globalAlpha=.28;g.fillStyle='#85705a';g.fillRect(0,y,s,1.5);y+=h}speck(g,s,900,['#e4cdb0','#96714e'],.6,3,.45);speck(g,s,60,['#ab957b','#d3c3ae'],20,60,.16)});
const ashlar=tex(512,12,(g,s)=>{fill(g,s,'#c9c1b3');speck(g,s,500,['#b6ad9e','#dad3c7','#a89f90'],2,18,.2);speck(g,s,1200,['#8f877a','#e6e0d6'],.5,1.6,.35);g.globalAlpha=.5;g.strokeStyle='#8f877a';g.lineWidth=1.6;for(let r=0;r<4;r++){g.strokeRect(-2,r*s/4,s+4,s/4);const x=(r&1?.25:.75)*s;g.beginPath();g.moveTo(x,r*s/4);g.lineTo(x,(r+1)*s/4);g.stroke()}g.globalAlpha=1});
const granite=tex(256,16,(g,s)=>{fill(g,s,'#b39a88');speck(g,s,130,['#8d7667','#cfb9a5','#7c6d66'],10,40,.25);speck(g,s,1600,['#5b4f4a','#e8d8c8'],.5,1.6,.6)});
const pavers=tex(256,8,(g,s)=>{fill(g,s,'#d9b9a4');speck(g,s,300,['#c49d87','#ecd3c2'],3,16,.25);g.strokeStyle='#a98572';g.lineWidth=3;g.strokeRect(0,0,s,s);g.strokeRect(s/4,s/4,s/2,s/2);g.beginPath();for(const [a,b,c,d] of [[0,0,.25,.25],[1,0,.75,.25],[0,1,.25,.75],[1,1,.75,.75]]){g.moveTo(a*s,b*s);g.lineTo(c*s,d*s)}g.stroke()});
const marble=tex(512,10,(g,s)=>{fill(g,s,'#efe9e0');g.strokeStyle='#b9a994';for(let i=0;i<14;i++){g.globalAlpha=.1+.2*rnd();g.lineWidth=.5+rnd()*2;g.beginPath();let x=rnd()*s,y=0;g.moveTo(x,y);while(y<s){x+=(rnd()-.4)*50;y+=30;g.lineTo(x,y)}g.stroke()}g.globalAlpha=.5;g.lineWidth=2;g.strokeRect(0,0,s,s);g.strokeRect(0,0,s/2,s/2);g.strokeRect(s/2,s/2,s/2,s/2);g.globalAlpha=1});
const wood=tex(256,6,(g,s)=>{fill(g,s,'#9a6238');for(let i=0;i<140;i++){g.globalAlpha=.25*rnd();g.fillStyle=i%2?'#5b3318':'#c48a57';g.fillRect(rnd()*s,0,1+rnd()*4,s)}g.globalAlpha=.7;g.fillStyle='#3d2211';for(let i=0;i<4;i++)g.fillRect(i*s/4,0,2,s);g.globalAlpha=1});
const turf=tex(256,20,(g,s)=>{fill(g,s,'#4f8038');speck(g,s,1800,['#6fa048','#37652b','#84b254'],1,4,.5)});
const earth=tex(256,90,(g,s)=>{fill(g,s,'#8c9a5c');speck(g,s,260,['#a68c5e','#6d8448','#b5a271','#5d7a40'],6,34,.4)});
const windows=tex(256,64,(g,s)=>{fill(g,s,'#000');for(let y=0;y<10;y++)for(let x=0;x<10;x++)if(rnd()>.45){g.fillStyle=['#ffc873','#ffe2ad','#ff9f55','#bcd8ff'][rnd()*4|0];g.globalAlpha=.4+.6*rnd();g.fillRect(x*25.6+6,y*25.6+6,12,14)}g.globalAlpha=1});
const jaliMap=tex(128,4,(g,s)=>{fill(g,s,'#000');g.strokeStyle='#fff';g.lineWidth=11;g.strokeRect(0,0,s,s);g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.moveTo(64+26*Math.cos(a),64+26*Math.sin(a));g.lineTo(64+92*Math.cos(a),64+92*Math.sin(a))}g.stroke();g.beginPath();g.arc(64,64,28,0,7);g.stroke()},false);
const ripple=(()=>{const s=256,c=document.createElement('canvas');c.width=c.height=s;const g=c.getContext('2d'),im=g.createImageData(s,s),w=[...Array(26)].map(()=>[(rnd()*14|0)-7,(rnd()*14|0)-7,rnd()*6.28]);
  for(let y=0;y<s;y++)for(let x=0;x<s;x++){let dx=0,dy=0;for(const [a,b,p] of w){const q=Math.cos((a*x+b*y)/s*6.2832+p);dx+=a*q;dy+=b*q}const i=(y*s+x)*4;im.data[i]=128+dx*2.6;im.data[i+1]=128+dy*2.6;im.data[i+2]=235;im.data[i+3]=255}g.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t})();

/* ---------- materials ---------- */
const rise=new T.Plane(new T.Vector3(0,-1,0),200), glowing=[], built=[], all=[];
const mat=(c,o={})=>{const {glow,land,...p}=o,m=new T.MeshStandardMaterial({color:col(c),roughness:.8,envMapIntensity:.42,...p});if(!land){m.clippingPlanes=[rise];m.clipShadows=true;built.push(m)}if(glow){m.emissive=col(glow[0]);glowing.push([m,glow[1],glow[2]||0])}all.push(m);return m};
const M={
  pearl:mat('#fbf3e6',{map:plaster,bumpMap:bump,bumpScale:.05}), inner:mat('#fff8ec',{map:plaster,glow:['#ff9a4a',.3]}),
  peacock:mat('#ffffff',{map:scales,roughness:.22,metalness:.12,envMapIntensity:1}), teal:mat('#056069',{roughness:.35}),
  pink:mat('#c91f61',{map:plaster,bumpMap:bump,bumpScale:.05,roughness:.6}), brass:mat('#c9933a',{metalness:.85,roughness:.28,envMapIntensity:1.3}),
  marble:mat('#ffffff',{map:marble,roughness:.18,envMapIntensity:.8}), wood:mat('#ffffff',{map:wood,roughness:.55}), white:mat('#fffdf8',{roughness:.6}),
  travertine:mat('#fff6ea',{map:stone,bumpMap:bump,bumpScale:.04,roughness:.7}), chalk:mat('#f7f5f1',{map:plaster,roughness:.65}), charcoal:mat('#24272a',{roughness:.45}), bronze:mat('#6d4a2c',{metalness:.8,roughness:.35,envMapIntensity:1.2}),
  clay:mat('#c4683f',{map:plaster,bumpMap:bump,bumpScale:.09,roughness:.95}), claylight:mat('#e0a273',{map:plaster,bumpMap:bump,bumpScale:.08,roughness:.95}), indigo:mat('#28407c',{roughness:.5}),
  cloth:mat('#d8356f'), gold:mat('#e0a02c'), cream:mat('#efe2cc'),
  rammed:mat('#efe6dc',{map:strata,bumpMap:strata,bumpScale:.05,roughness:.95}), lime:mat('#ffffff',{map:ashlar,bumpMap:bump,bumpScale:.03,roughness:.6}), dark:mat('#2b241e',{metalness:.6,roughness:.42}), linen:mat('#d9cfbf',{map:plaster,roughness:.95}), soil:mat('#3a3024',{roughness:1}), deck:mat('#ffffff',{map:ashlar,roughness:.6}), stem:mat('#6d503b'),
  room:mat('#efe4d3',{map:plaster,glow:['#ff9a4a',.2]}), clear:mat('#7d9794',{transparent:true,opacity:.2,roughness:.03,metalness:.3,envMapIntensity:1.5,glow:['#ff9a4a',.12]}),
  glass:mat('#5f8f94',{transparent:true,opacity:.42,roughness:.04,metalness:.4,envMapIntensity:1.6,glow:['#ff8a38',.3]}),
  lamp:mat('#ffe3b0',{glow:['#ff8b34',2.1,.1]}), star:mat('#5a2c18',{glow:['#ff7420',2.3]}),
  jali:mat('#c9933a',{alphaMap:jaliMap,alphaTest:.5,side:T.DoubleSide,metalness:.7,roughness:.35}),
  still:mat('#0c5f6a',{roughness:.03,metalness:.35,envMapIntensity:1.5,normalMap:ripple,normalScale:new T.Vector2(.14,.14),glow:['#0a9fae',.42]}),
  leather:mat('#8d5f40',{map:plaster,roughness:.5}), sage:mat('#7b8267',{map:plaster,roughness:.95}), ink:mat('#1d211f',{roughness:.35}), slate2:mat('#40575a',{roughness:.5}),
  carwhite:mat('#e9e7e1',{roughness:.22,metalness:.1,envMapIntensity:1.1}), cargrey:mat('#4a4e4f',{roughness:.25,metalness:.55,envMapIntensity:1.2}), cargreen:mat('#2f4438',{roughness:.22,metalness:.45,envMapIntensity:1.2}), carsand:mat('#a89a83',{roughness:.25,metalness:.45,envMapIntensity:1.2}), carglass:mat('#141b1d',{roughness:.06,metalness:.4,envMapIntensity:1.6}),
  maple:mat('#d8bd97',{map:plaster,roughness:.42}), net:mat('#20261d',{transparent:true,opacity:.26,roughness:1}), baize:mat('#4d6a4a',{map:plaster,roughness:1}), screen:mat('#8fa0a8',{roughness:.5,glow:['#7f98a8',.8,.8]}),
  pond:mat('#16241f',{roughness:.05,metalness:.2,envMapIntensity:.7,normalMap:ripple,normalScale:new T.Vector2(.05,.05)}),
  pave:mat('#ffffff',{map:pavers,land:1}), slate:mat('#6b6660',{map:plaster,land:1}), turf:mat('#ffffff',{map:turf,land:1,roughness:1}), earth:mat('#ffffff',{map:earth,land:1,roughness:1}), road:mat('#3b3a3f',{land:1}),
  rock:mat('#ffffff',{map:granite,bumpMap:bump,bumpScale:.12,land:1,roughness:.95}), trunk:mat('#6d503b',{land:1}), city:mat('#6b6f86',{land:1,emissiveMap:windows,glow:['#ffffff',1.5]})};
M.still.normalMap.repeat.set(1/18,1/18);

/* ---------- renderer and finishing ---------- */
let rd,scene,cam,comp,bloom,grade,sun,hemi,sky,pm,envRT,water,lights=[],sprites={},ready=false,ratio=1,box;
const U={top:{value:new T.Color()},mid:{value:new T.Color()},low:{value:new T.Color()},sunC:{value:new T.Color()},sunD:{value:new T.Vector3()},stars:{value:0},time:{value:0},haze:{value:1}};
function init(el){
  box=el;rd=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:!!window.KEEP});rd.localClippingEnabled=true;rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;el.append(rd.domElement);
  scene=new T.Scene();scene.fog=new T.FogExp2(0,.00055);cam=new T.PerspectiveCamera(42,1,.6,4000);
  sky=new T.Mesh(new T.SphereGeometry(2600,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:U,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
    varying vec3 d;uniform vec3 top,mid,low,sunC,sunD;uniform float stars,time,haze;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+7.;a*=.5;}return v;}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(low,mid,smoothstep(0.,.22,y));c=mix(c,top,smoothstep(.12,.75,y));
      float s=max(dot(v,sunD),0.);c+=sunC*(pow(s,900.)*14.+pow(s,24.)*.3+pow(s,4.)*.05)*haze;
      vec2 q=v.xz/(y+.18)*1.5;float k=smoothstep(.5,.85,fb(q+time*.004))*smoothstep(.02,.2,y);
      c=mix(c,mix(low,sunC,.35)*1.05+.03,k*.55*(1.-stars*.75));
      if(stars>.01){vec3 g=v*170.;vec2 e=vec2(atan(v.z,v.x)*90.,v.y*150.);vec2 id=floor(e);float r=h(id);vec2 o=fract(e)-.5;float st=step(.985,r)*smoothstep(.28,.0,length(o))*(.6+.4*sin(time*2.+r*900.));c+=stars*st*1.6*smoothstep(.02,.25,y);
        vec3 m=normalize(vec3(-.62,.42,-.5));float a=dot(v,m);c+=stars*(vec3(1.,.95,.82)*smoothstep(.99935,.9995,a)*2.4+vec3(.5,.55,.8)*pow(max(a,0.),180.)*.35);}
      gl_FragColor=vec4(c,1.);
#include <encodings_fragment>
}`}));scene.add(sky);
  hemi=new T.HemisphereLight();sun=new T.DirectionalLight();sun.castShadow=true;sun.shadow.mapSize.setScalar(small?2048:4096);sun.shadow.bias=-.0004;sun.shadow.normalBias=.35;Object.assign(sun.shadow.camera,{left:-125,right:125,top:115,bottom:-115,near:20,far:700});scene.add(hemi,sun);
  for(let i=0;i<4;i++){const l=new T.PointLight(col('#ff9c48'),0,70,2);scene.add(l);lights.push(l)}
  pm=new T.PMREMGenerator(rd);
  const Tgt=rd.capabilities.isWebGL2&&!small?T.WebGLMultisampleRenderTarget:T.WebGLRenderTarget,t=new Tgt(4,4,{type:T.HalfFloatType,format:T.RGBAFormat});
  comp=new T.EffectComposer(rd,t);comp.addPass(new T.RenderPass(scene,cam));bloom=new T.UnrealBloomPass(new T.Vector2(256,256),.42,.5,1.02);comp.addPass(bloom);
  grade=new T.ShaderPass({uniforms:{tDiffuse:{value:null},exp:{value:1},time:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
    varying vec2 u;uniform sampler2D tDiffuse;uniform float exp,time;
    void main(){vec3 c=texture2D(tDiffuse,u).rgb*exp;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
      float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.14);vec2 v=u-.5;c*=1.-dot(v,v)*.5;c+=(fract(sin(dot(gl_FragCoord.xy+time,vec2(12.9,78.2)))*43758.5)-.5)*.018;gl_FragColor=vec4(c,1.);}`});
  grade.renderToScreen=true;comp.addPass(grade);
  world();particles();size();new ResizeObserver(size).observe(el);ready=true;
}
function size(){const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;ratio=Math.min(ratio===.8?.8:small?1.5:2,devicePixelRatio);rd.setPixelRatio(ratio);rd.setSize(w,h);comp.setPixelRatio(ratio);comp.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?64:44;cam.updateProjectionMatrix()}

/* ---------- time of day: 0 sunrise, .35 day, .62 golden hour, .8 dusk, 1 night ---------- */
const DAY=[
 [0,'#3f6cb5','#e58f9a','#ffb88a','#ffae78',1.55,11,.42,'#b9c6ee','#8a6a58',.5,1.0,0],
 [.35,'#2f7fc4','#8cc4e2','#dbeaf0','#fff1d6',1.9,46,.55,'#cfe6ff','#a08c6a',0,.8,0],
 [.62,'#3566b4','#e9a889','#ffbf7e','#ffa95c',1.95,17,.42,'#c9cdf2','#a0714a',.35,.92,0],
 [.8,'#1d2459','#a8436f','#ff8a4a','#ff7038',.95,5,.36,'#7f78c4','#6b3c48',.95,1.12,.3],
 [1,'#050a24','#111c4a','#2c2b5e','#93a9ff',.42,38,.24,'#5a6fc0','#251f3a',1.15,1.3,1]];
// a softer, more natural sky for quiet houses
const CALM=[
 [0,'#5c7ea8','#c9c3c4','#f3d9bf','#ffd2a6',1.6,16,.6,'#dfe2e8','#8a7c68',.4,1,0],
 [.35,'#5b8fc0','#a9c9dc','#e6ebea','#fff0da',1.85,40,.66,'#e6e9ea','#a0937c',.05,.84,0],
 [.62,'#5a80b0','#c3c3c6','#f6d3a8','#ffc88e',1.8,20,.56,'#e2e0e2','#9a8468',.35,.95,0],
 [.8,'#2f4468','#7f86a0','#eebd92','#ffb07a',.75,8,.5,'#a3adc6','#6b5c50',.9,1.15,.05],
 [1,'#0b1428','#1e2c48','#47506a','#a9b9e0',.4,38,.28,'#6d7ea6','#2b2a2c',1.1,1.3,.8]];
let envAt=-9,now={};
function setTime(t){t=clamp(t);const D=cur&&cur.quiet?CALM:DAY;let i=0;while(i<D.length-2&&t>D[i+1][0])i++;const a=D[i],b=D[i+1],k=clamp((t-a[0])/(b[0]-a[0])),c=j=>col(a[j]).lerp(col(b[j]),k),n=j=>lerp(a[j],b[j],k);
  U.top.value.copy(c(1));U.mid.value.copy(c(2));U.low.value.copy(c(3));U.sunC.value.copy(c(4));U.stars.value=n(12);U.haze.value=1-n(12);
  const el=n(6)*Math.PI/180,az=t<.9?lerp(-.5,-2.45,clamp(t/.8)):-2.45;U.sunD.value.set(Math.cos(el)*Math.cos(az),Math.sin(el),Math.cos(el)*Math.sin(az));
  sun.position.copy(U.sunD.value).multiplyScalar(330);sun.color.copy(c(4));sun.intensity=n(5);hemi.intensity=n(7);hemi.color.copy(c(8));hemi.groundColor.copy(c(9));
  scene.fog.color.copy(c(3)).lerp(c(2),.35);const g=n(10);for(const [m,s,base] of glowing)m.emissiveIntensity=Math.max(base,m===M.city?g*g*g:g)*s;for(const l of lights)l.intensity=g*(l.userData.k||0);
  grade.uniforms.exp.value=n(11);bloom.strength=.22+g*.4;now={t,g,night:n(12)};
  if(water){water.material.uniforms.sunDirection.value.copy(U.sunD.value);water.material.uniforms.sunColor.value.copy(sun.color).multiplyScalar(.6)}
  if(Math.abs(t-envAt)>.035){envAt=t;const s=new T.Scene(),o=sky.clone();s.add(o);const r=pm.fromScene(s,0,1,3000);scene.environment=r.texture;if(envRT)envRT.dispose();envRT=r}
}

/* ---------- building helpers ---------- */
class Kit{
  constructor(){this.root=new T.Group();this.live=new T.Group();this.leaves=[];this.wild=[];this.free=false;this.g=this.root} // free: leaves that stay when the house is cut open
  group(x=0,z=0){const g=new T.Group();g.position.set(x,0,z);this.root.add(g);return g}
  add(geo,m,x=0,y=0,z=0){const o=new T.Mesh(geo,m);o.position.set(x,y,z);this.g.add(o);return o}
  box(x,z,w,d,y,h,m){return this.add(new T.BoxGeometry(w,h,d),m,x+w/2,y+h/2,z+d/2)}
  cyl(x,z,r1,r2,y,h,m,n=24){return this.add(new T.CylinderGeometry(r1,r2,h,n),m,x,y+h/2,z)}
  // a wall with openings: axis 'x' runs west-east, 'z' runs north-south
  panel(ax,at,from,y,L,h,holes,m,t=.8){const s=new T.Shape();rect(s,0,L,0,h);for(const f of holes){const p=new T.Path();f(p);s.holes.push(p)}const e=new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:20});e.translate(0,0,-t/2);const o=this.add(e,m);if(ax==='x')o.position.set(from,y,at);else{o.rotation.y=-Math.PI/2;o.position.set(at,y,from)}return o}
  poly(pts,holes,y,h,m){const v=q=>q.map(p=>new T.Vector2(p[0],-p[1])),s=new T.Shape(v(pts));for(const q of holes)s.holes.push(new T.Path(v(q)));const e=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});e.rotateX(-Math.PI/2);return this.add(e,m,0,y,0)}
  lathe(pts,m,x,y,z,n=56){return this.add(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n),m,x,y,z)}
  boulder(x,y,z,sx,sy,sz,rot=rnd()*6){const e=new T.SphereGeometry(1,28,20),p=e.attributes.position,a=rnd()*9,b=rnd()*9;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),k=1+.13*Math.sin(X*2.4+a)*Math.cos(Z*2.1+b)+.07*Math.sin(Y*5+X*3+b)+.03*Math.sin(X*9+Z*8+a);p.setXYZ(i,X*k,Y*k,Z*k)}e.scale(sx,sy,sz);e.computeVertexNormals();const o=this.add(e,M.rock,x,y,z);o.rotation.y=rot;return o}
  puff(x,y,z,r,n,c,flat=.8,size=1){(this.free?this.wild:this.leaves).push([x,y,z,r,n,c,flat,size])}
  limb(a,b,r0,r1,m=M.trunk){const v=new T.Vector3(...b).sub(new T.Vector3(...a)),o=this.add(new T.CylinderGeometry(r1,r0,v.length()+r1,9),m,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o}
  tree(x,z,s,cs){const h=11*s,was=this.free;this.free=true;this.cyl(x,z,.35*s,.75*s,0,h,M.trunk,9);for(let i=0;i<7;i++){const a=i*2.4,r=i?5.2*s:0,bx=x+Math.cos(a)*r,bz=z+Math.sin(a)*r,by=h+2*s+(i%3)*1.9*s;const b=this.add(new T.CylinderGeometry(.12*s,.3*s,6*s,6),M.trunk,(x+bx)/2,h+.2*s,(z+bz)/2);b.lookAt(bx,by,bz);b.rotateX(Math.PI/2);this.puff(bx,by,bz,4.4*s,small?170:330,cs[i%cs.length],.72,.62+.28*s)}this.free=was}
  cypress(x,z,h){this.puff(x,h/2+.6,z,2.1,small?170:360,'#2f5f31',h/4.6,.75)}
  shrub(x,z,r,c){this.puff(x,r*.7,z,r,small?70:130,c,.8,.55)}
  palm(x,z,h){for(let i=0;i<7;i++)this.cyl(x+Math.sin(i/6)*h*.09,z,.5-.02*i,.58-.02*i,i*h/7,h/7+.2,M.trunk,8);for(let i=0;i<15;i++)this.wild.push([x+h*.076,h,z,i*2.4,14,'#4f8a3c','frond',1+(i%3)*.12])}
  lampPost(x,z,h=3){this.box(x-.35,z-.35,.7,.7,0,h,M.brass);this.box(x-.5,z-.5,1,1,h,1.3,M.lamp)}
  mirror(x,z,w,d,y,c='#03343b',shape){
    const g=shape||new T.PlaneGeometry(w,d);if(small){this.box(x-w/2,z-d/2,w,d,y-.1,.1,this.dull||M.still);return}
    const o=new T.Water(g,{textureWidth:1024,textureHeight:1024,waterNormals:ripple,sunDirection:new T.Vector3(),sunColor:0xffffff,waterColor:col(c),distortionScale:.32,fog:false});o.material.uniforms.size.value=2.6;o.rotation.x=-Math.PI/2;o.position.set(x,y,z);o.userData.water=1;this.live.add(o);this.water=o}
  finish(){ // merge everything that shares a material, and give it real-world texture coordinates
    this.root.updateMatrixWorld(true);const by=new Map();this.root.traverse(o=>{if(o.isMesh){if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push(o.geometry.index?o.geometry.toNonIndexed().applyMatrix4(o.matrixWorld):o.geometry.clone().applyMatrix4(o.matrixWorld))}});
    const out=new T.Group();out.add(this.live);
    for(const [m,gs] of by){const n=gs.reduce((t,g)=>t+g.attributes.position.count,0),P=new Float32Array(n*3),N=new Float32Array(n*3),W=new Float32Array(n*2);let i=0;for(const g of gs){P.set(g.attributes.position.array,i*3);N.set(g.attributes.normal.array,i*3);i+=g.attributes.position.count;g.dispose()}
      for(let v=0;v<n;v++){const a=Math.abs(N[v*3]),b=Math.abs(N[v*3+1]),c=Math.abs(N[v*3+2]),x=P[v*3],y=P[v*3+1],z=P[v*3+2];if(b>=a&&b>=c){W[v*2]=x;W[v*2+1]=z}else if(a>c){W[v*2]=z;W[v*2+1]=y}else{W[v*2]=x;W[v*2+1]=y}}
      const e=new T.BufferGeometry();e.setAttribute('position',new T.BufferAttribute(P,3));e.setAttribute('normal',new T.BufferAttribute(N,3));e.setAttribute('uv',new T.BufferAttribute(W,2));const o=new T.Mesh(e,m);if(m===M.city)city=o;o.castShadow=m!==M.net&&m!==M.glass&&m!==M.clear&&m!==M.still;o.receiveShadow=true;if(m===M.glass||m===M.clear)o.renderOrder=3;out.add(o)}
    if(this.leaves.length)out.add(leafMesh(this.leaves,leafCut));if(this.wild.length)out.add(leafMesh(this.wild));return out}
}
const rect=(p,a,b,s,t)=>{p.moveTo(a,s);p.lineTo(b,s);p.lineTo(b,t);p.lineTo(a,t);p.lineTo(a,s)};
const arch=(p,a,b,s,sp,ap)=>{const m=(a+b)/2,k=sp+(ap-sp)*.72;p.moveTo(a,s);p.lineTo(b,s);p.lineTo(b,sp);p.quadraticCurveTo(b,k,m,ap);p.quadraticCurveTo(a,k,a,sp);p.lineTo(a,s)};
const leafMat=new T.MeshStandardMaterial({color:0xffffff,side:T.DoubleSide,roughness:.75,envMapIntensity:.35}),leafCut=leafMat.clone();leafCut.clippingPlanes=[rise];leafCut.clipShadows=true;
function leafMesh(list,m=leafMat){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([0,-1,0,.55,0,.12,0,1,0,0,-1,0,0,1,0,-.55,0,.12]),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array([0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1]),3));
  const n=list.reduce((t,l)=>t+l[4],0),o=new T.InstancedMesh(g,m,n),d=new T.Object3D(),c=new T.Color(),v=new T.Vector3();let i=0;
  for(const [x,y,z,r,k,hex,flat,s] of list){const base=col(hex);for(let j=0;j<k;j++){
    if(flat==='frond'){const q=j/k,L=9*s;d.position.set(x+Math.cos(r)*L*q,y+2.6*q-6.5*q*q,z+Math.sin(r)*L*q);d.rotation.set(-1.2+(j&1?.5:-.5),-r+Math.PI/2,(j&1?.9:-.9));d.scale.setScalar(1.5*(1-q*.5)*s);d.scale.y*=1.5}
    else{const u=rnd()*2-1,a=rnd()*6.283,w=Math.sqrt(1-u*u),rr=r*(.72+.33*rnd());v.set(w*Math.cos(a),u,w*Math.sin(a));d.position.set(x+v.x*rr,y+v.y*rr*flat,z+v.z*rr);d.lookAt(d.position.x+v.x+(rnd()-.5)*.9,d.position.y+v.y+.45+(rnd()-.5)*.6,d.position.z+v.z+(rnd()-.5)*.9);d.rotateZ(rnd()*6);d.scale.setScalar(s*(.7+rnd()*.7))}
    d.updateMatrix();o.setMatrixAt(i,d.matrix);c.copy(base).multiplyScalar(.6+rnd()*.75);o.setColorAt(i++,c)}}
  o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;return o}
function lawn(test,n=small?9000:34000){ // grass blades wherever test(x,z) is true
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([-.09,0,0,.09,0,0,0,1,.12]),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array([0,1,0,0,1,0,0,1,0]),3));
  const o=new T.InstancedMesh(g,leafMat,n),d=new T.Object3D(),c=new T.Color(),gs=['#5f9440','#7eae4e','#487a34'].map(col);let i=0,tries=0;while(i<n&&tries++<n*6){const x=rnd()*178-89,z=rnd()*119-59.5;if(!test(x,z))continue;d.position.set(x,0,z);d.rotation.set(0,rnd()*6,0);d.scale.set(1.3,.5+rnd()*.7,1.3);d.updateMatrix();o.setMatrixAt(i,d.matrix);o.setColorAt(i++,c.copy(gs[i%3]))}o.count=i;o.receiveShadow=true;o.frustumCulled=false;return o}

/* ---------- the surrounding land, shared by every model ---------- */
function world(){
  const k=new Kit();k.free=true;k.poly([...Array(64)].map((_,i)=>[Math.cos(i/32*Math.PI)*2500,Math.sin(i/32*Math.PI)*2500]),[[[-75,60.6],[11,60.6],[11,102.5],[-75,102.5]]],-1.7,1,M.earth);{const q=new Kit();q.box(-76,60,88,43.5,-1.7,.998,M.earth);lid=q.finish();scene.add(lid)}k.box(-90,-60.5,180,121,-.8,.8,M.turf);k.box(96,-700,30,1400,-.9,.35,M.road);k.box(90,-700,6,1400,-.7,.6,M.slate);
  for(let i=0;i<130;i++){const a=rnd()*6.283,r=560+rnd()*620,h=40+Math.pow(rnd(),2.4)*210,w=26+rnd()*34;k.box(Math.cos(a)*r,Math.sin(a)*r,w,w,-2,h,M.city)}
  for(let i=0;i<20;i++){const a=i*.33+1.6,r=230+rnd()*240,x=Math.cos(a)*r,z=Math.sin(a)*r;if(x>80&&x<140)continue;const s=10+rnd()*20;k.boulder(x,s*.4,z,s*1.4,s,s*1.1);k.boulder(x+s*.6,s*1.35,z+s*.2,s*.7,s*.55,s*.6);k.boulder(x-s*1.2,s*.2,z+s,s*.7,s*.6,s*.7)}
  for(let i=0;i<(small?40:95);i++){const a=rnd()*6.283,r=140+rnd()*330,x=Math.cos(a)*r,z=Math.sin(a)*r;if(x>78&&x<142)continue;const s=5+rnd()*6;k.cyl(x,z,.5,1,-1,s*1.4,M.trunk,6);k.puff(x,s*1.7,z,s,small?90:190,['#4a7a38','#5f8c3f','#3d6b35'][i%3],.72,1.5)}
  scene.add(k.finish());
}
/* ---------- petals, sky lanterns and fireworks ---------- */
function particles(){
  const n=small?60:150,lg=new T.CylinderGeometry(1,.72,2.2,8,1),lm=new T.MeshBasicMaterial({color:col('#ff9a3c').multiplyScalar(2.6),fog:false}),L=new T.InstancedMesh(lg,lm,n);L.userData.s=[...Array(n)].map(()=>{const a=rnd()*6.283,r=60+rnd()*260;return[Math.cos(a)*r,rnd()*190,Math.sin(a)*r,.6+rnd()*.9]});L.frustumCulled=false;scene.add(L);sprites.L=L;
  const pn=small?120:320,P=new T.InstancedMesh(new T.CircleGeometry(.12,6),new T.MeshStandardMaterial({color:col('#f0709c'),side:T.DoubleSide,roughness:.8}),pn);P.userData.s=[...Array(pn)].map(()=>[rnd()*160-80,rnd()*46,rnd()*120-60,rnd()*6]);P.frustumCulled=false;scene.add(P);sprites.P=P;
  const B=7,E=150,pos=new Float32Array(B*E*3),id=new Float32Array(B*E*2);for(let b=0;b<B;b++)for(let e=0;e<E;e++){const u=rnd()*2-1,a=rnd()*6.283,w=Math.sqrt(1-u*u),r=.82+rnd()*.25,i=b*E+e;pos.set([w*Math.cos(a)*r,u*r,w*Math.sin(a)*r],i*3);id.set([b,rnd()],i*2)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('b',new T.BufferAttribute(id,2));
  const F=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{time:U.time,on:{value:0},px:{value:1}},vertexShader:`attribute vec2 b;uniform float time,on,px;varying vec4 c;float h(float n){return fract(sin(n*91.7)*4375.5);}
    void main(){float t=time*.3+b.x*.37,k=floor(t),f=fract(t),s=h(b.x+k*7.);vec3 o=vec3(-150.-120.*h(s+1.),120.+75.*h(s+2.),(h(s+3.)-.5)*330.);float r=62.*(1.-pow(1.-f,3.));vec3 p=o+position*r*(.7+.5*s);p.y-=f*f*26.;
    vec3 col=mix(vec3(1.,.25,.5),mix(vec3(1.,.72,.25),vec3(.2,.95,.9),step(.66,s)),step(.33,s));c=vec4(col*1.9,on*pow(1.-f,1.4)*(.6+.4*sin(time*30.+b.y*90.)));vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=px*(4.+4.*b.y)*420./max(60.,-m.z);}`,fragmentShader:'varying vec4 c;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c.rgb,c.a*smoothstep(.5,.05,d));}'}));F.frustumCulled=false;scene.add(F);sprites.F=F}
const D=new T.Object3D();
function animate(t,flat){U.time.value=t;grade.uniforms.time.value=t%10;if(water)water.material.uniforms.time.value=t*.35;ripple.needsUpdate=false;M.still.normalMap.offset.set(t*.012,t*.008);
  const {L,P,F}=sprites,quiet=cur&&cur.quiet,on=quiet?0:clamp((now.night-.12)*1.6);L.visible=on>.01;if(L.visible){L.userData.s.forEach(([x,y,z,s],i)=>{D.position.set(x+Math.sin(t*.2+i)*5,8+(y+t*2.1*s)%190,z+Math.cos(t*.17+i)*5);D.rotation.set(0,i,Math.sin(t+i)*.08);D.scale.setScalar(on*(.8+.35*s));D.updateMatrix();L.setMatrixAt(i,D.matrix)});L.instanceMatrix.needsUpdate=true}
  P.visible=!quiet&&now.night<.6;if(P.visible){P.userData.s.forEach(([x,y,z,r],i)=>{const h=(y-t*1.5+460000)%46;D.position.set(x+Math.sin(t*.5+r)*3,h,z+Math.cos(t*.4+r)*3);D.rotation.set(t+r,t*.7+r,r);D.scale.setScalar(1);D.updateMatrix();P.setMatrixAt(i,D.matrix)});P.instanceMatrix.needsUpdate=true}
  F.material.uniforms.on.value=clamp((now.t-.93)*16);F.material.uniforms.px.value=ratio*box.clientHeight/900;F.visible=!quiet&&now.t>.93}
const cache={};
function show(model){if(cur)cur.g.visible=false;let c=cache[model.id];if(!c){seed=model.seed||23;const k=new Kit(),extra=model.build(k,M,{arch,rect,T,rnd,col})||{};const g=k.finish();if(extra.lawn)g.add(lawn(extra.lawn));scene.add(g);c=cache[model.id]={g,water:k.water,lights:extra.lights||[],quiet:model.quiet,pit:model.pit}}
  c.g.visible=true;cur=c;if(city)city.visible=!c.quiet;lid.visible=!c.pit;water=c.water;lights.forEach((l,i)=>{const p=c.lights[i];l.userData.k=p?p[3]||2:0;if(p)l.position.set(p[0],p[1],p[2])});envAt=-9}
/* ---------- opening the house up: a horizontal cut, solid wall tops, and the lifted part above it ---------- */
const lo=new T.Plane(new T.Vector3(0,1,0),0),hi=new T.Plane(new T.Vector3(0,-1,0),0),capMat=new T.MeshBasicMaterial({color:col('#4a4438'),side:T.BackSide,fog:false,clippingPlanes:[rise],polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
function dissect(){const c=cur;if(c.caps)return;c.caps=new T.Group();c.top=new T.Group();c.tops=[];const by=new Map(),twin=m=>{if(!by.has(m)){const q=m.clone();q.clippingPlanes=[lo,hi];q.transparent=true;by.set(m,q);c.tops.push([m,q])}return by.get(m)};
  for(const o of [...c.g.children]){if(!o.isMesh||!(o.material===leafCut||built.includes(o.material)))continue;let t;if(o.isInstancedMesh){t=new T.InstancedMesh(o.geometry,twin(o.material),o.count);t.instanceMatrix=o.instanceMatrix;t.instanceColor=o.instanceColor}else{t=new T.Mesh(o.geometry,twin(o.material));if(!o.material.transparent)c.caps.add(new T.Mesh(o.geometry,capMat))}t.frustumCulled=false;t.renderOrder=o.renderOrder+4;c.top.add(t)}
  c.caps.visible=c.top.visible=false;c.g.add(c.caps,c.top)}
// cut(y) hides everything above y. lift(from,to,up,see) draws the slice between two heights raised by `up` feet
function cut(y){rise.constant=y;if(cur.caps)cur.caps.visible=y<100}
function lift(from,to,up,see){if(!cur.top)return;cur.top.visible=see>.01;if(!cur.top.visible)return;cur.top.position.y=up;lo.constant=-(from+up);hi.constant=to+up;for(const [m,q] of cur.tops){q.opacity=m.opacity*see;q.emissiveIntensity=m.emissiveIntensity}}
let slow=0;
function render(t,dt){animate(t);sky.position.copy(cam.position);comp.render();
  if(dt>.05)slow++;else slow=Math.max(0,slow-1);if(slow>45&&!window.KEEP){slow=-1e9;ratio=.8;sun.shadow.mapSize.setScalar(1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}bloom.enabled=false;size()}}
return{init,setTime,show,render,size,dissect,cut,lift,get cam(){return cam},rise,small,get ready(){return ready}}
})();
