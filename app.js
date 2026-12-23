{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,T=window.THREE;
let v=VILLAS[0],pc,tc,k=0,goal=0,playing=0,last=0,riseAt=-1e9,clock=0;
const smooth=t=>t*t*(3-2*t);
const cards=()=>$('cards').innerHTML=VILLAS.filter(m=>m!==v).map(m=>`<button data-m="${m.id}" style="background-image:url(stills/${m.id}.jpg)"><span><b style="font-family:${m.font.replace(/"/g,"'")}">${m.name}</b>${m.line}</span></button>`).join('');
let live=false;try{if(!T)throw 0;Stage.init($('view'));live=true}catch(e){document.body.classList.add('flat');console.warn('3D unavailable',e)}

function choose(id,top=true){
  if(live)Explore.close();
  v=VILLAS.find(m=>m.id===id)||VILLAS[0];stop();const r=document.documentElement.style;r.setProperty('--accent',v.accent);r.setProperty('--ground',v.ground);r.setProperty('--font',v.font);
  $('models').innerHTML=(v===VILLAS[0]?[v]:[VILLAS[0],v]).map(m=>`<button data-m="${m.id}" aria-pressed="${m===v}">${m.name}</button>`).join('');cards();
  $('photos').innerHTML=v.chapters.map((c,i)=>c.photo?`<img alt="" data-i="${i}" ${i?'loading="lazy"':''} src="${c.photo}">`:'').join('');
  $('tour').innerHTML=v.chapters.map((c,i)=>`<article><div><h${i?2:1}>${c.title}</h${i?2:1}><p>${c.text}</p></div></article>`).join('');
  $('sum').innerHTML=`<h2>${v.line}</h2><dl>${v.facts.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>${v.plan?`<div class="go">${live&&v.explore?'<button class="btn" data-ex>Explore in 3D</button>':''}<a class="btn" href="${v.plan}">See the floor plans and budget</a></div>`:''}`;$('open').hidden=!(live&&v.explore);
  $('stage').style.backgroundImage=live?'':`url(stills/${v.id}.jpg)`;
  if(top)scrollTo(0,0);if(!live)return;
  Stage.show(v);const V=a=>new T.Vector3(...a);pc=new T.CatmullRomCurve3(v.path.map(p=>V(p[0])),false,'centripetal');tc=new T.CatmullRomCurve3(v.path.map(p=>V(p[1])),false,'centripetal');
  k=goal=where();riseAt=calm?-1e9:clock;place()
}
const swap=id=>{if(location.hash!=='#'+id)history.replaceState(null,'','#'+id);$('veil').classList.add('on');setTimeout(()=>{choose(id);requestAnimationFrame(()=>$('veil').classList.remove('on'))},calm?0:460)};
const explore=()=>{stop();for(const el of $('photos').children)el.style.visibility='hidden';$('film').hidden=true;shown=null;Explore.open(v,()=>{riseAt=-1e9;Stage.rise.constant=500;prev=last})};
document.addEventListener('click',e=>{if(e.target.closest('[data-ex]'))return explore();const b=e.target.closest('[data-m]');if(b)swap(b.dataset.m)});
addEventListener('hashchange',()=>swap(location.hash.slice(1)));

// scroll position -> place along the camera path. Each chapter lingers, then moves on.
function where(){const a=[...document.querySelectorAll('article')],y=scrollY;let i=0;while(i<a.length-1&&y>=a[i+1].offsetTop)i++;const c=v.chapters,f=Math.min(1,Math.max(0,(y-a[i].offsetTop)/a[i].offsetHeight));here=i;return i>=c.length-1?c[i].at:c[i].at+(c[i+1].at-c[i].at)*smooth(f)}
let here=0,shown=null;
function place(){const n=v.path.length-1,i=Math.min(n-1,Math.floor(k)),cut=v.path[i+1][3],f=cut?Math.round(k-i):k-i,u=Math.min(1,Math.max(0,(i+f)/n));Stage.cam.position.copy(pc.getPoint(u));Stage.cam.lookAt(tc.getPoint(u));Stage.setTime(v.path[i][2]+(v.path[i+1][2]-v.path[i][2])*f)}
// a chapter with a film (see README) plays it in place of the 3D view
function films(){const f=v.chapters[here].film||null;if(f===shown)return;shown=f;const el=$('film');el.hidden=!f;if(f){el.src=f;el.play().catch(()=>{});el.onerror=()=>el.hidden=true}else{el.pause();el.removeAttribute('src')}}
// a chapter with a photo dissolves from the 3D view into it while the camera rests there; returns true once it covers the view
function photos(){let full=false;for(const el of $('photos').children){const d=live?Math.abs(k-v.chapters[el.dataset.i].at):+el.dataset.i===here?0:9,rest=!live||calm||clock-riseAt>3.6;
  let q=(.34-d)/.2;if(live){const A=v.chapters[el.dataset.i].at,P=v.path;if(P[A][3]&&k<A&&k>A-1)q=(k-A+.65)/.3;if(P[A+1]&&P[A+1][3]&&k>=A&&k<A+1)q=1} // a "cut" goes from photo to photo
  const o=rest&&el.complete&&el.naturalWidth?Math.min(1,Math.max(0,q)):0;el.style.opacity=o;el.style.visibility=o?'visible':'hidden';if(o===1)full=true}return full}
function frame(ms){requestAnimationFrame(frame);const t=ms/1000,dt=Math.min(.5,t-last);last=t;if(document.hidden||window.HOLD)return;if(live&&Explore.on)return Explore.frame(dt,t);
  const end=$('after').offsetTop;if(playing){playing+=dt;pos=Math.min(end-innerHeight,pos+(end-innerHeight)/(v.chapters.length*8)*dt);scrollTo(0,pos);if(pos>=end-innerHeight-1)stop()}
  films();if(!live){here=0;where();photos();return}if(scrollY>end||!$('film').hidden)return;clock+=dt;
  goal=where();k=calm?v.chapters[here].at:k+(goal-k)*(1-Math.exp(-dt*4));const r=(clock-riseAt)/3.2;Stage.rise.constant=r<1?-1+62*smooth(Math.max(0,r)):500;if(!photos()){place();Stage.render(calm?20:clock,t-prev)}prev=t}
let prev=0,pos=0;
function stop(){if(!playing)return;playing=0;document.body.classList.remove('playing');$('play').querySelector('span').textContent='Play the film'}
$('play').onclick=()=>{if(playing)return stop();if(scrollY>$('after').offsetTop-innerHeight*1.2)scrollTo(0,0);pos=scrollY;playing=1;document.body.classList.add('playing');$('play').querySelector('span').textContent='Stop'};
for(const e of ['wheel','touchstart','keydown'])addEventListener(e,x=>{if(playing&&(e==='wheel'||!x.target.closest?.('nav')))stop()},{passive:true});
if(calm)$('play').hidden=true;
const deep=location.hash==='#explore';choose(location.hash.slice(1));if(deep&&live)explore();
window.TOUR={explore,still(id,at){if(v.id!==id)choose(id);k=at;Stage.rise.constant=500;place();Stage.render(20,0)}};
requestAnimationFrame(frame);
}
