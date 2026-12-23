// 3D model. Units are feet. East (the road) is +X, south is +Z.
function buildModel(box,onReady){
  const T=THREE, C=h=>new T.Color(h).convertSRGBToLinear();
  const rd=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  rd.outputEncoding=T.sRGBEncoding; rd.toneMapping=T.ACESFilmicToneMapping;
  rd.shadowMap.enabled=true; rd.shadowMap.type=T.PCFSoftShadowMap; box.append(rd.domElement);
  const sc=new T.Scene(), cam=new T.PerspectiveCamera(38,1,2,1500);
  const M=(c,o={})=>new T.MeshStandardMaterial({color:C(c),roughness:.8,...o});
  const mt={wall:M('#f6eee2'),inner:M('#fbf6ee'),slab:M('#efe4d4'),teal:M('#0b7f86',{roughness:.35}),deep:M('#03565f',{roughness:.4}),pink:M('#d42a6b',{roughness:.6}),gold:M('#eda62b'),
    brass:M('#c8953a',{metalness:.55,roughness:.35}),wood:M('#8a5532'),white:M('#ffffff'),lawn:M('#6fa04a'),far:M('#93ab6c'),rock:M('#b79a85',{flatShading:true}),road:M('#5c5a5e'),pave:M('#dcb7a4'),trunk:M('#7a5a43'),leaf:M('#3f7d3a',{flatShading:true}),leaf2:M('#5c9a3e',{flatShading:true}),flame:M('#e8492a',{flatShading:true}),bloom:M('#e0358a',{flatShading:true}),
    glass:M('#7fb9bd',{transparent:true,opacity:.62,roughness:.08,metalness:.3,emissive:C('#ffb65c'),emissiveIntensity:0}),
    water:M('#12a5b0',{roughness:.06,metalness:.15,emissive:C('#0bb3c0'),emissiveIntensity:.12}),floor:M('#e9d9c5'),bed:M('#d9b48c'),court:M('#cfe3dc'),dark:M('#26343a')};
  const floorMat={wet:M('#bcd9d8'),bed:mt.bed,live:mt.floor,hall:M('#f3ede4'),court:M('#e6c9b8'),util:M('#d8d5cb'),holy:M('#fff6da')};
  const cv=document.createElement('canvas');cv.width=cv.height=128;{const g=cv.getContext('2d');g.strokeStyle='#fff';g.lineWidth=11;g.strokeRect(0,0,128,128);g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.moveTo(64+26*Math.cos(a),64+26*Math.sin(a));g.lineTo(64+92*Math.cos(a),64+92*Math.sin(a))}g.stroke();g.beginPath();g.arc(64,64,28,0,7);g.stroke()}
  const jt=new T.CanvasTexture(cv);jt.wrapS=jt.wrapT=T.RepeatWrapping;jt.repeat.set(8,3);
  const jali=new T.MeshStandardMaterial({color:C('#c8953a'),alphaMap:jt,alphaTest:.45,side:T.DoubleSide,metalness:.4,roughness:.4});
  const world=new T.Group();world.position.set(-90,0,-60.5);sc.add(world);
  const site=new T.Group(),G={ground:new T.Group(),first:new T.Group(),roof:new T.Group(),show:new T.Group()};world.add(site);
  for(const k in G){G[k].position.set(HX,0,HY);world.add(G[k])}
  const add=(g,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=m!==mt.glass;o.receiveShadow=true;g.add(o);return o};
  const bx=(g,x,z,w,d,y,h,m)=>add(g,new T.BoxGeometry(w,h,d),m,x+w/2,y+h/2,z+d/2);
  const arch=(p,a,b,s,sp,ap)=>{const m=(a+b)/2,k=sp+(ap-sp)*.72;p.moveTo(a,s);p.lineTo(b,s);p.lineTo(b,sp);p.quadraticCurveTo(b,k,m,ap);p.quadraticCurveTo(a,k,a,sp);p.lineTo(a,s)};
  const rect=(p,a,b,s,t)=>{p.moveTo(a,s);p.lineTo(b,s);p.lineTo(b,t);p.lineTo(a,t);p.lineTo(a,s)};
  function panel(g,ax,at,a,y,L,h,holes,m,t=.8){
    const s=new T.Shape();rect(s,0,L,0,h);for(const f of holes){const p=new T.Path();f(p);s.holes.push(p)}
    const e=new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:10});e.translate(0,0,-t/2);
    const o=add(g,e,m);if(ax==='x')o.position.set(a,y,at);else{o.rotation.y=-Math.PI/2;o.position.set(at,y,a)}return o}
  const strip=(g,w,y,h,t,m)=>w.ax==='x'?bx(g,w.a,w.at-t/2,w.b-w.a,t,y,h,m):bx(g,w.at-t/2,w.a,t,w.b-w.a,y,h,m);
  const poly=(g,pts,holes,y,h,m)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(p[0],-p[1])));for(const q of holes)s.holes.push(new T.Path(q.map(p=>new T.Vector2(p[0],-p[1]))));
    const e=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});e.rotateX(-Math.PI/2);return add(g,e,m,0,y,0)};
  const rc=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];

  const base={ground:3,first:16,roof:28.6};
  for(const k of ['ground','first','roof']){const f=FLOORS[k],g=G[k],y=base[k],h=k==='roof'?10:f.h-.6;
    for(const r of f.rooms)if(r.c!=='void'){ if(r.id==='court'){for(const q of [[r.x,r.y,24,4],[r.x,r.y+16,24,4],[r.x,r.y+4,4,12],[r.x+20,r.y+4,4,12]])bx(g,...q,y,.12,floorMat.court)} else bx(g,r.x,r.y,r.w,r.h,y,.12,floorMat[r.c])}
    for(const [x,z,w,d,hh,c] of FURN[k])bx(g,x,z,w,d,y+.1,hh,mt[c]);
    for(const w of walls(f)){const L=w.b-w.a,n=Math.max(1,Math.round(L/10)),b=L/n,P=(ho,m,t)=>panel(g,w.ax,w.at,w.a,y,L,h,ho,m,t);
      if(w.kind==='rail'){strip(g,w,y+3,.25,.35,mt.brass);strip(g,w,y,3,.12,mt.glass);continue}
      if(w.kind==='wall'){P([],mt.inner,.6);continue}
      if(w.kind==='door'){P([p=>rect(p,L/2-Math.min(2,L/2-.8),L/2+Math.min(2,L/2-.8),.1,8)],mt.inner,.6);continue}
      if(w.kind==='open'){P([...Array(n)].map((_,i)=>p=>arch(p,i*b+.7,(i+1)*b-.7,.1,h*.55,h-1)),mt.inner,.9);continue}
      const win=w.room.win;
      if(win==='main'&&w.side==='e'){P([p=>arch(p,5,15,.1,7,11.2)],mt.deep,1);bx(g,w.at-.3,w.a+5.2,.4,4.7,y,7.4,mt.brass);bx(g,w.at-.3,w.a+10.1,.4,4.7,y,7.4,mt.brass);strip(g,w,y+7.5,3.5,.1,mt.glass);continue}
      const ho=[...Array(n)].map((_,i)=>p=>{const a=i*b+b*.17,c=(i+1)*b-b*.17;
        if(win==='bath')rect(p,a,c,6.5,9.5);else if(win==='tall'&&k==='ground')rect(p,a,c,.1,h-.05);else if(win==='tall')arch(p,a,c,.05,h*.45,h-1.2);else arch(p,a,c,1.4,h*.52,h-1.6)});
      P(ho,mt.wall,1);strip(g,w,y+.2,h-1.5,.14,mt.glass);
      if(win==='jali'){const o=add(g,new T.PlaneGeometry(L-1,h-1),jali,0,y+h/2,0);if(w.ax==='x')o.position.set(w.a+L/2,o.position.y,w.at+1.3);else{o.rotation.y=Math.PI/2;o.position.set(w.at+1.6,o.position.y,w.a+L/2)}}
    }
    // stair flights and lift
    if(k!=='roof'){for(let i=0;i<10;i++){bx(g,31,27+i*1.3,3.4,1.3,y,(i+1)*f.h/20,mt.slab);bx(g,34.6,38.7-i*1.3,3,1.3,y+f.h/2+i*f.h/20,f.h/20,mt.slab)}bx(g,31,40,6.6,3.6,y+f.h/2-.6,.6,mt.slab);bx(g,23,37,6,6.5,y,h-1,mt.glass)}
  }
  // plinth, floor slabs, brass edges
  poly(G.ground,rc(-1,-1,98,72),[rc(42,29,16,12)],0,3,mt.slab);
  bx(G.ground,42,29,16,12,2,.5,mt.water);bx(G.ground,47.5,32.5,5,5,2,1.3,mt.teal);
  poly(G.first,rc(-2.5,-2.5,101,75),[rc(42,29,16,12),rc(22.5,.5,39,24)],15.4,.6,mt.slab);
  poly(G.first,rc(-2.7,-2.7,101.4,75.4),[rc(-2.4,-2.4,100.8,74.8)],15.5,.4,mt.brass);
  for(const q of [[42,29,16,.2],[42,41,16,.2],[42,29,.2,12],[58,29,.2,12]]){bx(G.first,...q,16,3,mt.glass);bx(G.first,...q,19,.25,mt.brass)}
  const L=[[-3,-3],[62.6,-3],[62.6,24.4],[99,24.4],[99,73],[-3,73]];
  poly(G.roof,L,[rc(42,29,16,12)],28,.7,mt.slab);
  poly(G.roof,[[-3.2,-3.2],[62.8,-3.2],[62.8,24.2],[99.2,24.2],[99.2,73.2],[-3.2,73.2]],[L],28.15,.4,mt.brass);
  const par=[[-1,-1],[61,-1],[61,26],[97,26],[97,71],[-1,71]];
  poly(G.roof,par,[par.map(([x,y])=>[x<30?x+.8:x-.8,y===26?y+.8:y<30?y+.8:y-.8])],28.7,3,mt.wall);
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){const s=bx(G.roof,6+i*9.5,51+j*8,8.6,5.5,31,.25,mt.dark);s.rotation.x=.18}
  { // peacock vault over the pavilion
    const s=new T.Shape();const A=(p,r,t)=>{p.moveTo(-r,0);p.quadraticCurveTo(-r,t*.72,0,t);p.quadraticCurveTo(r,t*.72,r,0)};A(s,12,10);s.lineTo(10.6,0);s.quadraticCurveTo(10.6,6.4,0,8.8);s.quadraticCurveTo(-10.6,6.4,-10.6,0);s.lineTo(-12,0);
    const v=add(G.roof,new T.ExtrudeGeometry(s,{depth:42,bevelEnabled:false,curveSegments:16}),mt.teal,-2,38.6,35);v.rotation.y=Math.PI/2;
    for(const x of [-2.4,39.6]){const r=add(G.roof,new T.ExtrudeGeometry(s,{depth:.8,bevelEnabled:false,curveSegments:16}),mt.brass,x,38.7,35);r.rotation.y=Math.PI/2;r.scale.set(1.04,1.05,1)}
    const s2=new T.Shape();A(s2,10.6,8.8);const p=add(G.roof,new T.ExtrudeGeometry(s2,{depth:.15,bevelEnabled:false}),mt.glass,38.6,38.6,35);p.rotation.y=Math.PI/2}
  // great entrance: three nested arches
  for(const [x,w,h,o,m] of [[106,30,36,18,mt.wall],[103,26,32,15,mt.teal],[100,22,29,12.5,mt.pink]])panel(G.show,'y',x,35-w/2,0,w,h,[p=>arch(p,(w-o)/2,(w+o)/2,.1,h*.48,h-6)],m,3);
  panel(G.show,'y',107.7,35-10,0,20,31.6,[p=>arch(p,1.1,18.9,.1,17.2,30.3)],mt.brass,.25).scale.set(1,1,1);
  bx(G.show,104.4,19.6,3.4,30.8,36,.8,mt.brass);
  for(let i=0;i<4;i++)bx(G.show,97+i*0,27-i,12+i*1.4,16+i*2,0,3-i*.75,mt.white);
  // side arcade below the terrace and beside the kitchen
  for(const [a,n] of [[-1,2],[51.5,2]])panel(G.show,'y',101,a,0,19.5,15.4,[...Array(n)].map((_,i)=>p=>arch(p,i*9.7+1.2,i*9.7+8.9,.1,8,13.6)),mt.wall,1.2);

  // site
  add(site,new T.CylinderGeometry(900,900,1,60),mt.far,90,-1.2,60);
  bx(site,0,0,180,121,-.6,.6,mt.lawn);bx(site,186,-300,30,720,-.65,.3,mt.road);bx(site,180,-300,6,720,-.6,.4,mt.slab);
  bx(site,134,53,46,26,0,.15,mt.pave);bx(site,142,63.5,32,5,0,.35,mt.water);
  bx(site,134,94,46,23,0,.14,mt.pave);
  bx(site,52,3,70,27,0,.3,mt.pave);bx(site,60,7,50,14,.05,.45,mt.water);bx(site,59,6,52,1,0,.7,mt.teal);bx(site,59,21,52,1,0,.7,mt.teal);bx(site,59,6,1,16,0,.7,mt.teal);bx(site,110,6,1,16,0,.7,mt.teal);
  for(let i=0;i<4;i++){bx(site,64+i*11,23.5,3,5.5,.3,1.2,mt.white);bx(site,64+i*11,23.5,3,1.5,1.5,1,mt.pink)}
  bx(site,5,36,17,26,0,10,mt.wall);bx(site,4,35,19,28,10,.7,mt.teal);
  for(const x of [138,154,170])for(const z of [97,115])bx(site,x,z,.9,.9,0,9.5,mt.brass);bx(site,136,95,37,22.5,9.5,.7,mt.teal);
  for(const [z,c] of [[98,'pink'],[107,'white']]){bx(site,146,z,15,6,1.2,2.2,mt[c]);bx(site,149,z+.5,8,5,3.4,1.8,mt.dark);for(const x of [148,156.5])for(const q of [z-.1,z+5.3]){const w=add(site,new T.CylinderGeometry(1.3,1.3,.8,14),mt.dark,x+1,1.3,q+.4);w.rotation.x=Math.PI/2}}
  const bw=(x,z,w,d)=>{bx(site,x,z,w,d,0,5,mt.wall);bx(site,x-.2,z-.2,w+.4,d+.4,5,.35,mt.deep)};
  bw(0,0,180,1);bw(0,120,180,1);bw(0,0,1,121);bw(179,0,1,53);bw(179,79,1,17);bw(179,114,1,7);
  for(const z of [52,79,95,114])bx(site,177.8,z-1,3,3,0,9,mt.teal);
  let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const ico=new T.IcosahedronGeometry(1,1);
  const tree=(x,z,s,m,m2)=>{add(site,new T.CylinderGeometry(.35*s,.6*s,8*s,7),mt.trunk,x,4*s,z);for(let i=0;i<9;i++){const o=add(site,ico,i%3?m:m2||m,x+(rnd()-.5)*8*s,(8+rnd()*4)*s,z+(rnd()-.5)*8*s),k=(2+rnd()*1.7)*s;o.scale.set(k*1.2,k*.85,k*1.2)}};
  const col=(x,z,h)=>{const o=add(site,ico,mt.leaf,x,h/2,z);o.scale.set(2.2,h/2,2.2)};
  for(let x=8;x<130;x+=9)col(x,117,18+rnd()*5);for(let z=70;z<114;z+=9)col(5,z,18+rnd()*4);for(let x=8;x<48;x+=9)col(x,5,17+rnd()*4);
  tree(162,28,1.35,mt.flame,mt.leaf2);tree(140,14,1,mt.leaf2);tree(165,88,.8,mt.leaf2,mt.flame);tree(16,88,1,mt.leaf2);
  for(let z=5;z<50;z+=5)add(site,ico,z%2?mt.bloom:mt.leaf2,175,2,z).scale.set(2.6,2.2,2.6);
  for(const z of [50,82])for(let x=141;x<176;x+=5)add(site,ico,mt.bloom,x,1.4,z).scale.set(2.2,1.6,1.8);
  // neighbourhood trees and the Deccan's granite boulders
  for(let i=0;i<150;i++){const a=rnd()*6.283,r=175+rnd()*430,x=90+r*Math.cos(a),z=60+r*Math.sin(a);if(x>172&&x<232)continue;const s=5+rnd()*8,o=add(site,ico,i%4===0?mt.rock:i%2?mt.leaf:mt.leaf2,x,s*.6,z);o.scale.set(s*1.3,s*(i%4?1:.7),s*1.2);o.castShadow=false}
  {const g=G.ground;add(g,new T.CylinderGeometry(.35,.5,11,7),mt.trunk,50,8,35);for(let i=0;i<8;i++)add(g,ico,i%2?mt.leaf2:mt.bloom,50+(rnd()-.5)*6,14+rnd()*4,35+(rnd()-.5)*5).scale.setScalar(1.7+rnd())}

  const hemi=new T.HemisphereLight(0xffffff,0xffffff,1),sun=new T.DirectionalLight(0xffffff,1);sc.add(hemi,sun);
  sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.25;Object.assign(sun.shadow.camera,{left:-130,right:130,top:110,bottom:-110,near:20,far:520});
  const glow=[[118,16,66],[70,12,20],[80,10,66]].map(p=>{const l=new T.PointLight(C('#ffb060'),0,42,2);l.position.set(p[0]-90,p[1],p[2]-60.5);sc.add(l);return l});
  const sky=(a,b,c)=>{const k=document.createElement('canvas');k.width=2;k.height=256;const g=k.getContext('2d'),l=g.createLinearGradient(0,0,0,256);l.addColorStop(0,a);l.addColorStop(.5,b);l.addColorStop(1,c);g.fillStyle=l;g.fillRect(0,0,2,256);const t=new T.CanvasTexture(k);t.encoding=T.sRGBEncoding;return t};
  const skies={day:sky('#6cc3d6','#c9e8e6','#ffe9cf'),dusk:sky('#1b2a5e','#a2457f','#ffa45e')};
  const cur={r:215,th:-.42,ph:1.3,x:12,y:15,z:4};let to=null,raf=0;
  const VIEWS={front:{r:158,th:-.36,ph:1.36,x:18,y:15,z:4},pool:{r:180,th:-1.32,ph:1.24,x:4,y:13,z:-6},above:{r:270,th:-.7,ph:.72,x:2,y:5,z:0},cut:{r:190,th:.95,ph:.52,x:-10,y:8,z:4}};
  function draw(){raf=0;
    if(to){let far=0;for(const k in cur){const d=to[k]-cur[k];cur[k]+=d*.13;far=Math.max(far,Math.abs(d)/(k==='th'||k==='ph'?.004:.4))}if(far<1){Object.assign(cur,to);to=null}else ask()}
    const r=cur.r*Math.max(1,1.25/cam.aspect);
    cam.position.set(cur.x+r*Math.sin(cur.ph)*Math.cos(cur.th),Math.max(4,cur.y+r*Math.cos(cur.ph)),cur.z+r*Math.sin(cur.ph)*Math.sin(cur.th));cam.lookAt(cur.x,cur.y,cur.z);rd.render(sc,cam)}
  function ask(){if(!raf)raf=requestAnimationFrame(draw)}
  const go=v=>{const n={...v};n.th+=Math.round((cur.th-n.th)/6.2832)*6.2832;if(matchMedia('(prefers-reduced-motion:reduce)').matches){Object.assign(cur,n);to=null}else to=n;ask()};
  const api={view:n=>go(VIEWS[n]),
    level(n){G.roof.visible=G.show.visible=n==='all';G.first.visible=n!=='ground';api.view(n==='all'?'front':'cut')},
    light(n){const d=n==='day';sc.background=skies[n];sc.fog=new T.Fog(C(d?'#dcebe2':'#8d4a72'),330,900);
      hemi.color=C(d?'#dff3ff':'#8a78c8');hemi.groundColor=C(d?'#e8cfae':'#7a4050');hemi.intensity=d?.72:.5;sun.color=C(d?'#fff0d2':'#ff9660');sun.intensity=d?2.1:.95;sun.position.set(...(d?[150,170,-95]:[190,60,-130]));
      mt.glass.emissiveIntensity=d?0:1.15;mt.glass.opacity=d?.62:.85;mt.water.emissiveIntensity=d?.12:.75;glow.forEach(l=>l.intensity=d?0:2.4);rd.toneMappingExposure=d?.7:1.05;ask()},
    zoom(k){to=null;cur.r=Math.min(340,Math.max(80,cur.r*k));ask()},
    turn(a,b=0){to=null;cur.th+=a;cur.ph=Math.min(1.45,Math.max(.2,cur.ph+b));ask()}};
  const size=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;rd.setPixelRatio(Math.min(2,devicePixelRatio));rd.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();draw()};
  Object.assign(cur,VIEWS.front);api.light('day');const watchSize=new ResizeObserver(size);watchSize.observe(box);
  let p=null;const el=rd.domElement;
  el.addEventListener('pointerdown',e=>{p=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{if(!p)return;api.turn((e.clientX-p[0])*.006,e.pointerType==='mouse'?-(e.clientY-p[1])*.004:0);p=[e.clientX,e.clientY]});
  for(const n of ['pointerup','pointercancel'])el.addEventListener(n,()=>p=null);
  size();onReady&&onReady();return api;
}
