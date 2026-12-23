// Explore in 3D: lift off the floors, step into a room and look around, by day or in the evening.
const Explore=(()=>{
if(!window.THREE)return{on:false,open(){},close(){}};
const T=THREE,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t),UP=new T.Vector3(0,1,0),EYE=5.3;
const el=document.createElement('div');el.id='ex';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Explore the house in 3D');
el.innerHTML=`<div id="grab" tabindex="0" role="application" aria-label="3D house. Drag or use the arrow keys to turn, plus and minus to zoom."></div><img id="shot" alt="" hidden><div id="tags"></div>
<header><div><h2 id="ext" tabindex="-1"></h2><p id="exn" aria-live="polite"></p></div><svg id="north" viewBox="-20 -20 40 40" width="44" height="44" role="img" aria-label="Compass"><g><path d="M0-15L5 2 0-1-5 2z" fill="#fff"/><text y="15" text-anchor="middle" font-size="12" fill="#fff">N</text></g></svg><button id="exc" class="btn">Close</button></header>
<footer><div id="rooms" role="group" aria-label="Rooms on this level"></div><div class="bar"><div id="levels" class="seg" role="group" aria-label="Level"></div><div id="inside" class="seg" hidden><button id="back">Back to the floor</button><button id="photo" aria-pressed="false">See the photo</button></div><div id="light" class="seg" role="group" aria-label="Light"><button data-t=".42">Day</button><button data-t=".76">Evening</button></div></div></footer>`;
document.body.append(el);
const $=i=>document.getElementById(i);
let on=false,X,level,room=null,done,from,time=.42,timeTo=.42,anim=null,fly=null,orb,goal,see,seeTo,fovTo=0,clock=0,cutNow=500,spots=[];

/* ---------- where to stand: the clearest patch of floor, facing the furniture ---------- */
function stand(l,id){
  const f=X.plan.FLOORS[l.id],r=f.rooms.find(q=>q.id===id),[ox,oz]=l.at||X.at,low=l.id==='club'&&X.low[id],y=low||f.y,F=X.plan.FURN[l.id].filter(q=>q[0]<r.x+r.w&&q[0]+q[2]>r.x&&q[1]<r.y+r.h&&q[1]+q[3]>r.y);
  let best=-1,p=[r.x+r.w/2,r.y+r.h/2];const mx=r.x+r.w/2,my=r.y+r.h/2,well=id==='stair'?[[22,26,13.4,7.6]]:[];
  for(let x=r.x+1.8;x<=r.x+r.w-1.8;x+=.4)for(let z=r.y+1.8;z<=r.y+r.h-1.8;z+=.4){let d=Math.min(4.5,x-r.x,r.x+r.w-x,z-r.y,r.y+r.h-z);for(const [a,b,w,h] of [...F,...well])d=Math.min(d,Math.hypot(Math.max(a-x,0,x-a-w),Math.max(b-z,0,z-b-h)));d-=Math.hypot(x-mx,z-my)*.02;if(d>best){best=d;p=[x,z]}}
  let sx=0,sz=0,s=0;for(const q of [...F,...well]){const a=q[2]*q[3];sx+=(q[0]+q[2]/2)*a;sz+=(q[1]+q[3]/2)*a;s+=a}
  let dx=s?sx/s-p[0]:0,dz=s?sz/s-p[1]:0;if(Math.hypot(dx,dz)<1.2){dx=r.w>=r.h?(p[0]>mx?-1:1):0;dz=dx?0:(p[1]>my?-1:1)}
  const w=X.view[l.id+'-'+id]||(id!=='club'&&X.view[id]);if(w){p=[w[0],w[1]];dx=w[2]-w[0];dz=w[3]-w[1]}
  if(low!==undefined&&low){p=[r.x+r.w-6,r.y+25.6];dx=-1;dz=-.12}
  return{id,name:r.name,note:r.note,size:`${r.w} × ${r.h} ft`,area:r.w*r.h,eye:new T.Vector3(ox+p[0],y+EYE,oz+p[1]),yaw:Math.atan2(dx,dz),pitch:-.08,tag:new T.Vector3(ox+mx,y+3,oz+my),rect:[ox+r.x,oz+r.y,r.w,r.h],y,photo:X.photos[l.id+'-'+id]||(l.id==='club'&&id==='hall'?'':(l.id==='ground'||id==='den'||l.id==='club')?X.photos[id]:'')}}
const outside=s=>{const e=new T.Vector3(...s.at);e.y+=EYE;const d=new T.Vector3(...s.look).sub(e);return{...s,size:'',area:1e4,eye:e,yaw:Math.atan2(d.x,d.z),pitch:Math.atan2(d.y,Math.hypot(d.x,d.z)),tag:new T.Vector3(s.at[0],s.at[1]+3,s.at[2])}};

/* ---------- the view from above ---------- */
function home(l){const c=Stage.cam,tall=c.aspect<.9;let x,z,w,d,y=0;if(l.frame)[x,z,w,d]=l.frame;else{const f=X.plan.FLOORS[l.id],[ox,oz]=l.at||X.at;w=f.w+(l.id==='club'?0:10);d=f.d+(l.id==='club'?0:8);x=ox+f.x0+f.w/2+1;z=oz+f.y0+f.d/2;y=f.y}
  const e=l.el||(tall?1.12:1),v=(tall?64:44)*Math.PI/360,h=Math.atan(Math.tan(v)*c.aspect);let az=l.frame?Math.PI*.76:Math.PI*.93;if(tall){az=l.frame?Math.PI*.7:Math.PI*.5;if(!l.frame)[w,d]=[d,w]}
  if(l.frame&&!tall)return{az,el:e,d:172,t:new T.Vector3(x,y,z)};
  return{az,el:e,d:Math.max(w/2/Math.tan(h),(d/2*Math.sin(e)+8)/Math.tan(v)+d*.2)*(tall?1.16:1.12),t:new T.Vector3(x,y,z)}}
const near=(a,b)=>b+Math.round((a-b)/6.28319)*6.28319;
const place=o=>new T.Vector3(Math.cos(o.el)*Math.sin(o.az),Math.sin(o.el),Math.cos(o.el)*Math.cos(o.az)).multiplyScalar(o.d).add(o.t);
const facing=(p,q)=>new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(p,q,UP));
const gaze=s=>facing(new T.Vector3(),new T.Vector3(Math.sin(s.yaw)*Math.cos(s.pitch),Math.sin(s.pitch),Math.cos(s.yaw)*Math.cos(s.pitch)));
const wide=()=>Stage.cam.aspect<.9?64:44,inFov=()=>Stage.cam.aspect<.9?74:60;
const setCut=y=>{cutNow=y;Stage.cut(y)};

function setLevel(id,quick){
  const l=X.levels.find(q=>q.id===id),a=cutNow,b=l.cut;level=l;leave();spots=(l.spots||[]).map(outside).concat((l.rooms||[]).map(r=>stand(l,r)));
  goal=home(l);goal.az=orb?near(orb.az,goal.az):goal.az;if(!orb||quick)orb={...goal,t:goal.t.clone()};
  if(a!==b){if(quick||calm){setCut(b);Stage.lift(0,0,0,0)}else{anim={lo:Math.min(a,b),hi:Math.max(a,b),down:b<a,b,t:0};if(b<a)setCut(b)}}
  title(l.label,l.id==='all'?'Drag to turn. Choose a level to lift off the floors above it.':'Tap a room to step inside.');draw()}
function leave(){if(room&&!fly)setCut(level.cut);room=null;$('shot').hidden=true;$('photo').setAttribute('aria-pressed',false)}
function enter(s,quick){
  const c=Stage.cam,go=()=>{see={yaw:s.yaw,pitch:s.pitch};seeTo={...see};fovTo=inFov();fly=null;setCut(500);Stage.lift(0,0,0,0);c.position.copy(s.eye);c.quaternion.copy(gaze(see));c.fov=fovTo;c.updateProjectionMatrix()};
  const was=room;finish();room=s;$('shot').hidden=true;$('photo').setAttribute('aria-pressed',false);title(s.name+(s.size?', '+s.size:''),s.note);draw();
  if(quick||calm)return go();if(was){$('veil').classList.add('on');setTimeout(()=>{if(room===s)go();$('veil').classList.remove('on')},420);return}
  see={yaw:s.yaw,pitch:s.pitch};seeTo={...see};fly={p:c.position.clone(),q:c.quaternion.clone(),f:c.fov,p2:s.eye,q2:gaze(see),f2:inFov(),t:0,go}}
function out(){if(!room)return;const c=Stage.cam,p=c.position.clone(),q=c.quaternion.clone(),f=c.fov;fly=null;setCut(level.cut);room=null;$('shot').hidden=true;$('photo').setAttribute('aria-pressed',false);title(level.label,level.id==='all'?'Drag to turn. Choose a level to lift off the floors above it.':'Tap a room to step inside.');draw();
  if(!calm){const e=place(orb);fly={p,q,f,p2:e,q2:facing(e,orb.t),f2:wide(),t:0,go(){fly=null}}}}
function finish(){if(anim){setCut(anim.b);Stage.lift(0,0,0,0);anim=null}}

/* ---------- panels ---------- */
function title(a,b){$('ext').textContent=a;$('exn').textContent=b}
function draw(){
  $('levels').innerHTML=X.levels.map(l=>`<button data-l="${l.id}" aria-pressed="${l===level}">${l.label}</button>`).join('');$('levels').hidden=!!room;if(!room)$('levels').querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'center'});$('inside').hidden=!room;$('back').textContent=level.id==='all'?'Back to the house':'Back to the floor';$('photo').hidden=!(room&&room.photo);
  $('rooms').hidden=!room;$('rooms').innerHTML=room?spots.map((s,i)=>`<button data-s="${i}" aria-pressed="${s===room}">${s.name}</button>`).join(''):'';if(room)$('rooms').querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'});
  $('tags').innerHTML=room?'':spots.map((s,i)=>`<button data-s="${i}" aria-label="Step into ${s.name}"><i></i><span>${s.name}</span></button>`).join('');lit()}
const lit=()=>$('light').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.t===timeTo));
// labels follow their rooms; where two would overlap, the smaller room keeps only its dot
function tags(){const W=innerWidth,H=innerHeight,v=new T.Vector3(),taken=[],hide=!!(room||fly||anim&&anim.t<.75);$('tags').style.opacity=hide?0:1;$('tags').style.pointerEvents=hide?'none':'';if(hide)return;const b=[...$('tags').children];
  for(const i of spots.map((_,i)=>i).sort((p,q)=>spots[q].area-spots[p].area)){v.copy(spots[i].tag).project(Stage.cam);const x=(v.x+1)/2*W,y=(1-v.y)/2*H,e=b[i],w=spots[i].name.length*7.6+34,r=[x-w/2,y-17,x+w/2,y+17],ok=v.z<1&&x>w/2&&x<W-w/2&&!taken.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]);if(ok)taken.push(r);else taken.push([x-10,y-10,x+10,y+10]);e.className=ok?'':'dot';e.style.visibility=v.z<1?'':'hidden';e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`}}

/* ---------- each frame ---------- */
function pose(dt){
  const c=Stage.cam,k=calm?1:1-Math.exp(-dt*5);
  if(time!==timeTo){const d=timeTo-time;time=calm||Math.abs(d)<.004?timeTo:time+Math.sign(d)*Math.min(Math.abs(d),dt*.42)}Stage.setTime(time);
  if(anim){anim.t=Math.min(1,anim.t+dt/1.5);const q=ease(anim.t),u=anim.down?q:1-q;Stage.lift(anim.lo,anim.hi,u*u*46,1-ease(clamp((u-.25)/.7,0,1)));if(anim.t===1)finish()}
  for(const a of ['az','el','d'])orb[a]+=(goal[a]-orb[a])*k;orb.t.lerp(goal.t,k);
  if(fly){fly.t=Math.min(1,fly.t+dt/1.7);const q=ease(fly.t);c.position.lerpVectors(fly.p,fly.p2,q);T.Quaternion.slerp(fly.q,fly.q2,c.quaternion,ease(clamp(fly.t*1.15,0,1)));c.fov=fly.f+(fly.f2-fly.f)*q;c.updateProjectionMatrix();if(fly.t===1)fly.go()}
  else if(room){see.yaw+=(seeTo.yaw-see.yaw)*Math.min(1,k*2.4);see.pitch+=(seeTo.pitch-see.pitch)*Math.min(1,k*2.4);if($('veil').classList.contains('on'))return;c.position.copy(room.eye);c.quaternion.copy(gaze(see));c.fov+=(fovTo-c.fov)*k;c.updateProjectionMatrix()}
  else{const p=place(orb);c.position.copy(p);c.quaternion.copy(facing(p,orb.t));c.fov=wide();c.updateProjectionMatrix()}
  const d=new T.Vector3();c.getWorldDirection(d);$('north').firstChild.style.transform=`rotate(${-Math.atan2(d.x,-d.z)*57.2958}deg)`}
function frame(dt,t){clock+=dt;pose(dt);tags();if($('shot').hidden)Stage.render(calm?20:t,dt)}

/* ---------- drag, pinch, wheel, keys ---------- */
const turn=(dx,dy)=>{if(room){const s=Stage.cam.fov/innerHeight*Math.PI/180*1.25;seeTo.yaw+=dx*s;seeTo.pitch=clamp(seeTo.pitch+dy*s,-1.2,1.2)}else{goal.az-=dx*.0055;goal.el=clamp(goal.el+dy*.0045,.2,1.5)}};
const zoom=q=>{if(room)fovTo=clamp(fovTo*q,32,82);else goal.d=clamp(goal.d*q,28,330)};
const pan=(dx,dy)=>{if(room)return;const s=orb.d/innerHeight*.9,a=orb.az;goal.t.x=clamp(goal.t.x-(Math.cos(a)*dx+Math.sin(a)*dy)*s,-85,85);goal.t.z=clamp(goal.t.z+(Math.sin(a)*dx-Math.cos(a)*dy)*s,-60,105)};
const P=new Map();let moved=0,gap=0;const g=$('grab');
g.addEventListener('contextmenu',e=>e.preventDefault());
g.addEventListener('pointerdown',e=>{try{g.setPointerCapture(e.pointerId)}catch{}P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===1)moved=0;else moved=99;gap=0});
g.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p||fly)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];moved+=Math.abs(dx)+Math.abs(dy);P.set(e.pointerId,[e.clientX,e.clientY]);
  if(P.size===2){const [a,b]=[...P.values()],n=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoom(gap/n);gap=n;pan(dx/2,dy/2)}else if(e.buttons===2||e.shiftKey)pan(dx,dy);else if(moved>5)turn(dx,dy)});
const up=e=>{if(!P.delete(e.pointerId))return;gap=0;if(e.type==='pointerup'&&moved<=5&&!room&&!fly&&!anim&&e.button!==2)tap(e.clientX,e.clientY)};g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up);
g.addEventListener('wheel',e=>{e.preventDefault();if(!fly)zoom(Math.exp(clamp(e.deltaY,-120,120)*.0016))},{passive:false});
function tap(x,y){const r=new T.Raycaster();r.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},Stage.cam);const v=new T.Vector3();for(const s of spots){if(!s.rect||!r.ray.intersectPlane(new T.Plane(UP,-s.y),v))continue;const [a,b,w,h]=s.rect;if(v.x>a&&v.x<a+w&&v.z>b&&v.z<b+h)return enter(s)}}
document.addEventListener('keydown',e=>{if(!on)return;const k=e.key;if(k==='Escape'){e.preventDefault();room?back():close();return}
  if(k==='Tab'){const f=[...el.querySelectorAll('button,[tabindex="0"]')].filter(b=>b.offsetParent&&getComputedStyle(b).visibility!=='hidden'),a=f[0],z=f[f.length-1];if(!el.contains(document.activeElement)){e.preventDefault();a.focus();return}if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}return}
  if(e.target!==g||fly)return;const m={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,40],ArrowDown:[0,-40]}[k];if(m){e.preventDefault();turn(...m)}else if(k==='+'||k==='=')zoom(.86);else if(k==='-')zoom(1.16)});
const back=()=>{out();$('ext').focus()};
el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.l){setLevel(d.l);$('levels').querySelector('[aria-pressed=true]').focus()}else if(d.s){if(!anim||anim.t>.7){enter(spots[+d.s]);$('ext').focus()}}else if(d.t){timeTo=+d.t;lit();$('shot').hidden=true;$('photo').setAttribute('aria-pressed',false)}else if(b.id==='back')back();else if(b.id==='exc')close();
  else if(b.id==='photo'){const s=$('shot'),show=s.hidden;if(show){s.src=`photos/terraces-${room.photo}.jpg`;s.alt='Computer-generated photograph: '+room.name}s.hidden=!show;b.setAttribute('aria-pressed',show)}});
addEventListener('resize',()=>{if(on&&!room&&!fly){const h=home(level);goal.d=h.d;goal.t.copy(h.t)}if(on&&room)fovTo=inFov()});

function open(v,cb){if(on||!v.explore)return;X=v.explore;done=cb;from=document.activeElement;on=true;room=fly=anim=orb=null;time=timeTo=.42;Stage.dissect();setCut(500);el.hidden=false;document.body.classList.add('exploring');for(const q of document.querySelectorAll('body>main,body>nav,#after'))q.inert=true;setLevel('all',true);if(!calm){orb.az+=.5;orb.d*=1.25}$('ext').focus()}
function close(){if(!on)return;finish();on=false;room=fly=null;Stage.cut(500);Stage.cam.up.set(0,1,0);Stage.size();el.hidden=true;$('veil').classList.remove('on');document.body.classList.remove('exploring');for(const q of document.querySelectorAll('[inert]'))q.inert=false;done&&done();from&&from.focus&&from.focus({preventScroll:true})}
// for making stills: Explore.still('ground','liv',.42)
function still(l,r,t=.42,q){time=timeTo=t;setLevel(l,true);if(q!==undefined){setCut(level.cut);Stage.lift(level.cut,500,q*q*46,1-ease(clamp((q-.25)/.7,0,1)))}if(r)enter(spots.find(s=>s.id===r),true);pose(0);tags();Stage.render(20,0)}
return{open,close,frame,still,get on(){return on},get spots(){return spots}}
})();
