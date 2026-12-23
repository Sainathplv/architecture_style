{
const $=i=>document.getElementById(i),press=(g,v)=>g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===String(v)));
const group=(id,fn)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(b){press($(id),b.dataset.v);fn(b.dataset.v)}});
const nf=n=>Math.round(n).toLocaleString('en-IN');

// plans
const FILL={wet:'#b9dcdb',bed:'#f6c9d6',live:'#ffe6ae',hall:'#fbf6ee',court:'#9bd3c4',util:'#dcdccf',holy:'#fff',void:'#e4e4e4'};
const SITE=[R('s1','The villa',30,31,96,70,'Sits towards the south-west, leaving the widest gardens on the north and east.',{c:'live'}),R('s2','Pool, 50 × 14 ft',60,7,50,14,'Along the north, in front of the living room and away from the road.',{c:'wet'}),R('s3','Staff block',5,36,17,26,'Two staff rooms and a bath with their own path. Its position needs checking against setback rules.',{c:'util'}),R('s4','Carport for four',136,95,37,22,'Its own gate keeps cars off the entrance walk. Position subject to setback rules.',{c:'util'}),R('s5','Water walk',137,56,41,20,'The ceremonial path from the pedestrian gate to the great arches.',{c:'hall'}),R('s6','Flame-tree lawn',134,6,40,42,'Room for a shamiana and about 100 guests.',{c:'court'}),R('s7','Private garden',30,103,96,15,'Tall screening trees shade the south side.',{c:'court'})];
let tab='ground',sel='court';
function plan(){
  const st=tab==='site',f=FLOORS[tab],rs=st?SITE:f.rooms,s=$('svg'),z=st?3.1:1.75;
  s.setAttribute('viewBox',st?'-3 -3 197 127':'-3 -3 108 76');
  let h=st?'<rect width="180" height="121" fill="#c5dfa6" stroke="#10292d" stroke-width=".8"/><rect x="184" y="-3" width="10" height="127" fill="#7b8688"/><text transform="translate(190 60) rotate(-90)" font-size="4" style="fill:#fff">Road (east)</text>':tab==='roof'?'<path d="M0 0H62V25H96V70H0Z" fill="#f0e6d8" stroke="#10292d" stroke-width=".5"/><rect x="42" y="29" width="16" height="12" fill="#9bd3c4"/><text x="50" y="36" font-size="1.7">Courtyard</text><text x="24" y="59" font-size="1.75">Solar panels</text><text x="80" y="50" font-size="1.75">Roof deck</text><text x="79" y="12" font-size="1.75" style="fill:var(--ink)">Sky terrace below</text>':'';
  h+=rs.map(r=>{const small=r.s||r.w<11,cx=r.x+r.w/2,cy=r.y+r.h/2;
    const words=r.name.split(' '),max=r.w/(z*.56),ln=[];for(const w of words){const l=ln.length-1;if(l>=0&&(ln[l]+' '+w).length<=max)ln[l]+=' '+w;else ln.push(w)}
    const dim=`${r.w} × ${r.h}`,rows=st||small?ln:[...ln,dim],fs=r.s?1.45:z;
    const t=r.s&&r.h>10?`<text transform="translate(${cx+.5} ${cy}) rotate(-90)" font-size="${fs}">${r.name}</text>`:rows.map((q,i)=>`<text x="${cx}" y="${cy+(i-(rows.length-1)/2)*fs*1.2+fs*.35}" font-size="${q===dim?fs*.85:fs}" font-weight="${q===dim?400:600}" stroke="#fff" stroke-opacity=".75" stroke-width=".5" paint-order="stroke">${q}</text>`).join('');
    const fu=st?'':(FURN[tab]||[]).filter(q=>q[0]>=r.x&&q[0]<r.x+r.w&&q[1]>=r.y&&q[1]<r.y+r.h).map(q=>`<rect x="${q[0]}" y="${q[1]}" width="${q[2]}" height="${q[3]}" rx=".4" style="fill:#10292d;fill-opacity:.09;stroke:#10292d;stroke-opacity:.35;stroke-width:.12"/>`).join('');
    const ex=!st&&r.id==='court'?`<rect x="42" y="29" width="16" height="12" style="fill:#4fb3b5"/>`:!st&&r.id==='stair'?[...Array(11)].map((_,i)=>`<path d="M31 ${27+i*1.3}h6.6" stroke="#10292d" stroke-width=".12"/>`).join('')+'<path d="M23 37h6v6.5h-6zl6 6.5m0-6.5l-6 6.5" fill="none" stroke="#10292d" stroke-width=".15"/>':'';
    return `<g class="rm${r.id===sel?' on':''}" data-id="${r.id}" tabindex="0" role="button" aria-label="${r.name}, ${r.w} by ${r.h} feet"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${FILL[r.c]}"/>${fu}${ex}${t}</g>`}).join('');
  if(!st){const seg=(w,a,b,c,t,d='')=>`<path d="${w.ax==='x'?`M${a} ${w.at}H${b}`:`M${w.at} ${a}V${b}`}" stroke="${c}" stroke-width="${t}" ${d}/>`,I='#10292d';
    h+='<g fill="none" pointer-events="none">'+walls(f).map(w=>{const m=(w.a+w.b)/2,o=Math.min(1.8,(w.b-w.a)/2-.6);
      if(w.kind==='open'||w.kind==='rail')return seg(w,w.a,w.b,I,.18,'stroke-dasharray=".8 .6"');
      if(w.kind==='door')return seg(w,w.a,m-o,I,.55)+seg(w,m+o,w.b,I,.55)+`<path d="${w.ax==='x'?`M${m-o} ${w.at}v${2*o}a${2*o} ${2*o} 0 0 0 ${2*o} ${-2*o}`:`M${w.at} ${m-o}h${-2*o}a${2*o} ${2*o} 0 0 0 ${2*o} ${2*o}`}" stroke="${I}" stroke-width=".15"/>`;
      if(w.kind==='wall')return seg(w,w.a,w.b,I,.55);
      const main=w.room.win==='main';let q=seg(w,w.a,w.b,I,1);if(main)return q+seg(w,30,40,'#ffc246',1.1);
      const n=Math.max(1,Math.round((w.b-w.a)/10)),b=(w.b-w.a)/n;for(let i=0;i<n;i++)q+=seg(w,w.a+b*(i+.17),w.a+b*(i+.83),'#8fd3d6',.55);return q}).join('')+'</g>';
    if(tab==='ground')h+='<text transform="translate(100.5 35) rotate(-90)" font-size="1.8" font-weight="600" style="fill:var(--ink)">Main door, east</text>'}
  h+=st?'<path d="M10 25l3-9 3 9-3-2z" fill="#10292d"/><text x="13" y="14" font-size="4.5">N</text>':'<g style="color:var(--ink)"><path d="M99 10l1.6-5 1.6 5-1.6-1.2z" fill="currentColor"/><text x="100.6" y="3.6" font-size="2.4" style="fill:var(--ink)">N</text></g>';
  s.innerHTML=h;
  const r=rs.find(q=>q.id===sel);$('info').innerHTML=`<h3>${r.name}</h3><b>${r.w} × ${r.h} ft</b><p>${r.note}</p>`;
}
group('tabs',v=>{tab=v;sel={ground:'court',first:'terr',roof:'pav',site:'s1'}[v];plan()});
const pick=e=>{const g=e.target.closest('.rm');if(!g||e.type==='keydown'&&!['Enter',' '].includes(e.key))return;e.preventDefault();sel=g.dataset.id;plan();$('svg').querySelector('.on').focus({preventScroll:true})};
$('svg').addEventListener('click',pick);$('svg').addEventListener('keydown',pick);plan();
const sum=f=>f.rooms.reduce((t,r)=>t+(r.c==='void'||r.open?0:r.w*r.h-(r.id==='court'?192:0)),0);
const built=sum(FLOORS.ground)+sum(FLOORS.first)+sum(FLOORS.roof);$('ba').textContent=nf(Math.round(built/100)*100)+' sq ft';

// budget: rates in rupees, lump sums in crore
const FIN=[['Good vitrified and granite floors, local fittings, tile used sparingly.',4600,1600],['Italian marble in the main rooms, teak joinery, brass details, handmade tile.',5800,2200],['Rare marble throughout, imported fittings, custom furniture and art.',7600,3600]];
const OPT=[['pool','50 ft pool with heating and plant',.45],['lift','Home lift, three stops',.25],['cin','Home cinema for ten',.4],['auto','Smart lighting, security, climate',.35],['sun','20 kW rooftop solar',.14]];
const DEF={plot:50,fin:1,area:12000,on:['pool','lift','cin','auto','sun']};let S={...DEF};
$('opts').insertAdjacentHTML('beforeend',OPT.map(o=>`<label><input type="checkbox" id="o-${o[0]}">${o[1]}, ₹${Math.round(o[2]*100)} lakh</label>`).join(''));
function calc(s){const sq=s.plot*435.6,open=Math.max(0,sq-s.area*.56),peri=5*Math.sqrt(sq)*.816,x=[['Building and finishes',s.area*FIN[s.fin][1]/1e7],['Interiors and furniture',s.area*FIN[s.fin][2]/1e7],['Chosen extras',OPT.reduce((t,o)=>t+(s.on.includes(o[0])?o[2]:0),0)],['Garden and paving',open*350/1e7],['Boundary, gates, borewell',peri*4500/1e7]],b=x.reduce((t,r)=>t+r[1],0);x.push(['Design fees and approvals, 6%',b*.06],['Contingency, 8%',b*.08]);return{x,t:b*1.14}}
$('tc').textContent='₹'+calc(DEF).t.toFixed(1)+' cr';
function cost(){const {x,t}=calc(S),m=Math.max(...x.map(r=>r[1]));press($('plot'),S.plot);press($('fin'),S.fin);$('fn').textContent=FIN[S.fin][0];$('area').value=S.area;$('av').textContent=nf(S.area)+' sq ft';OPT.forEach(o=>$('o-'+o[0]).checked=S.on.includes(o[0]));
  $('tot').textContent='₹'+t.toFixed(1)+' crore';$('mk').style.left=Math.min(100,t*5)+'%';
  $('msg').textContent=t>15?`₹${(t-15).toFixed(1)} crore over your limit. Reduce the area or finish.`:t<10?`₹${(10-t).toFixed(1)} crore below your range.`:`Inside your range, with ₹${(15-t).toFixed(1)} crore to spare.`;
  $('rows').innerHTML=x.map(r=>`<div class="row"><span>${r[0]}</span><i style="width:${r[1]/m*100}%"></i><b>₹${r[1].toFixed(2)} cr</b></div>`).join('');
  try{localStorage.setItem('villa',JSON.stringify(S))}catch{}window.claude?.hot?.snapshot(()=>S)}
group('plot',v=>{S.plot=+v;cost()});group('fin',v=>{S.fin=+v;cost()});$('area').addEventListener('input',e=>{S.area=+e.target.value;cost()});
$('opts').addEventListener('change',()=>{S.on=OPT.filter(o=>$('o-'+o[0]).checked).map(o=>o[0]);cost()});
const start=d=>{let q={};try{q=JSON.parse(localStorage.getItem('villa'))||{}}catch{}S={...DEF,...q,...d};cost()};
start({});window.claude?.hot?.ready?.(d=>d&&start(d));

// 3D
try{const m=buildModel($('box'),()=>$('stage').style.backgroundImage='none');window.villa=m;
  group('views',v=>{press($('levels'),'all');m.level('all');m.view(v)});group('levels',v=>{press($('views'),'');m.level(v)});group('lights',m.light);
  $('zin').onclick=()=>m.zoom(.85);$('zout').onclick=()=>m.zoom(1.18);
  $('box').addEventListener('keydown',e=>{const k={ArrowLeft:.12,ArrowRight:-.12}[e.key];if(k){e.preventDefault();m.turn(k)}});
}catch(e){console.error(e);document.querySelector('.bar').hidden=true;$('zoom').hidden=true;document.querySelector('header p').textContent='Five bedrooms around an open courtyard, entered through three giant Deccani arches.'}
}
