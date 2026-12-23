{
const $=i=>document.getElementById(i),P=TERRACES,press=(g,v)=>g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===String(v))),nf=n=>Math.round(n).toLocaleString('en-IN');
const FILL={wet:'#cfdcda',bed:'#e9d9c3',live:'#f3ead6',hall:'#faf8f2',court:'#a9c08c',util:'#dcdcd2',holy:'#fff',void:'#c4d3b2'},I='#23281d';
let tab='ground',sel='court';
function plan(){
 const st=tab==='site',f=P.FLOORS[tab],rs=st?P.SITE:f.rooms,z=st?3.1:1.75;$('svg').setAttribute('viewBox',st?'-3 -3 197 127':'-4 -8 122 68');press($('tabs'),tab);
 let h=st?'<rect width="180" height="121" fill="#cbd8b4" stroke="#23281d" stroke-width=".8"/><rect x="184" y="-3" width="10" height="127" fill="#8b8d86"/><text transform="translate(190.4 60) rotate(-90)" font-size="4" style="fill:#fff">Road (east)</text>':'';
 // terraces of the level below, with their planters
 const tr=(w,y0,l)=>{const e=w+4.6,n=y0-4.6;return`<path d="M-1.5 ${n}H${e}V55.5H-1.5Z" fill="#e7e5dc"/><path d="M-1.5 ${n}H${e}V55.5H${e-4.6}V${n+4.6}H-1.5Z" fill="#8fa86c"/><text x="${l[0]}" y="${l[1]}" font-size="1.7">${l[2]}</text>`};
 if(tab==='first')h+=tr(104,0,[42,7.2,'North terrace, 12 ft deep'])+'<text transform="translate(94.6 34) rotate(90)" font-size="1.7">East terrace, 20 ft deep</text>';
 if(tab==='second')h+=tr(84,12,[31,20.2,'Top terrace, 14 ft deep'])+'<text transform="translate(73.6 40) rotate(90)" font-size="1.7">East terrace, 22 ft deep</text>';
 h+=rs.map(r=>{const cx=r.x+r.w/2,cy=r.y+r.h/2,small=r.s||r.w<11,fs=r.s?1.35:z,max=r.w/(fs*.56),ln=[];for(const w of r.name.split(' ')){const l=ln.length-1;if(l>=0&&(ln[l]+' '+w).length<=max)ln[l]+=' '+w;else ln.push(w)}
  const dim=`${r.w} × ${r.h}`,rows=st||small?ln:[...ln,dim];
  const fu=st?'':P.FURN[tab].filter(q=>q[0]>=r.x&&q[0]<r.x+r.w&&q[1]>=r.y&&q[1]<r.y+r.h).map(q=>`<rect x="${q[0]}" y="${q[1]}" width="${q[2]}" height="${q[3]}" rx=".4" style="fill:#23281d;fill-opacity:.08;stroke:#23281d;stroke-opacity:.35;stroke-width:.12"/>`).join('');
  const ex=st?'':r.id==='court'&&tab==='ground'?'<rect x="42.4" y="26.4" width="19.2" height="11.2" style="fill:#6f8f8a"/><rect x="43.5" y="28.5" width="8" height="7" style="fill:#a9c08c"/><circle cx="47.5" cy="32" r="4.4" fill="#5d7a40" fill-opacity=".7"/>':r.id==='stair'?[...Array(13)].map((_,i)=>`<path d="M${23+i*.95} 27v4.4" stroke="${I}" stroke-width=".12"/>`).join('')+`<path d="M36.6 27h4.6v4.8h-4.6zl4.6 4.8m0-4.8l-4.6 4.8" fill="none" stroke="${I}" stroke-width=".15"/>`:'';
  const ty=r.id==='stair'&&!st?cy+3.1:cy;
  return`<g class="rm${r.id===sel?' on':''}" data-id="${r.id}" tabindex="0" role="button" aria-label="${r.name}, ${r.w} by ${r.h} feet"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${FILL[r.c]}"/>${fu}${ex}${rows.map((q,i)=>`<text x="${cx}" y="${ty+(i-(rows.length-1)/2)*fs*1.2+fs*.35}" font-size="${q===dim?fs*.85:fs}" font-weight="${q===dim?400:600}" stroke="#fff" stroke-opacity=".8" stroke-width=".5" paint-order="stroke">${q}</text>`).join('')}</g>`}).join('');
 if(!st){const seg=(w,a,b,c,t,d='')=>`<path d="${w.ax==='x'?`M${a} ${w.at}H${b}`:`M${w.at} ${a}V${b}`}" stroke="${c}" stroke-width="${t}" ${d}/>`,G='#7fa3a6';
  h+='<g fill="none" pointer-events="none">'+P.walls(f).map(w=>{const m=(w.a+w.b)/2,o=Math.min(1.6,(w.b-w.a)/2-.4);
   if(w.kind==='open')return seg(w,w.a,w.b,I,.14,'stroke-dasharray=".8 .8"');if(w.kind==='rail')return seg(w,w.a,w.b,I,.25);if(w.kind==='wall')return seg(w,w.a,w.b,I,.5);
   if(w.kind==='door')return seg(w,w.a,m-o,I,.5)+seg(w,m+o,w.b,I,.5)+`<path d="${w.ax==='x'?`M${m-o} ${w.at}v${2*o}a${2*o} ${2*o} 0 0 0 ${2*o} ${-2*o}`:`M${w.at} ${m-o}h${-2*o}a${2*o} ${2*o} 0 0 0 ${2*o} ${2*o}`}" stroke="${I}" stroke-width=".14"/>`;
   const L=w.b-w.a;if(w.win==='glass')return seg(w,w.a,w.b,I,.7)+seg(w,w.a+.4,w.b-.4,G,.4);if(w.win==='part')return seg(w,w.a,w.a+8,I,1.3)+seg(w,w.a+8,w.b,I,.7)+seg(w,w.a+8.3,w.b-.4,G,.4);if(w.win==='door')return seg(w,w.a,w.b,I,1.3)+seg(w,w.a+5,w.a+11,'#c98f45',1.3);
   let q=seg(w,w.a,w.b,I,1.3);const k=Math.min(3,L*.18);if(w.win==='band')q+=seg(w,w.a+k,w.b-k,G,.6);if(w.win==='slit'){const n=Math.max(1,Math.round(L/6));for(let i=0;i<n;i++){const c=w.a+L*(i+.5)/n;q+=seg(w,c-.6,c+.6,G,.7)}}return q}).join('')+'</g>';
  if(tab==='ground')h+='<text transform="translate(106.8 30) rotate(90)" font-size="1.8" font-weight="600">Main door, east</text><text x="63" y="-2.4" font-size="1.7">Steps to the pool and garden</text>'}
 h+=st?'<path d="M172 22l3-9 3 9-3-2z" fill="#23281d"/><text x="175" y="11" font-size="4.5">N</text>':'<path d="M114 1l1.6-5 1.6 5-1.6-1.2z" fill="#23281d"/><text x="115.6" y="3.6" font-size="2.4">N</text>';
 $('svg').innerHTML=h;const r=rs.find(q=>q.id===sel);$('info').innerHTML=`<h3>${r.name}</h3><b>${r.w} × ${r.h} ft</b><p>${r.note}</p>`}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){tab=b.dataset.v;sel={ground:'court',first:'lib',second:'sky',site:'s1'}[tab];plan()}};
const pick=e=>{const g=e.target.closest('.rm');if(!g||e.type==='keydown'&&!['Enter',' '].includes(e.key))return;e.preventDefault();sel=g.dataset.id;plan();$('svg').querySelector('.on').focus({preventScroll:true})};
$('svg').addEventListener('click',pick);$('svg').addEventListener('keydown',pick);plan();
const area=Math.round(Object.values(P.FLOORS).reduce((t,f)=>t+P.area(f),0)/100)*100;$('ba').textContent=nf(area)+' sq ft';
// rates in rupees per sq ft, lump sums in crore. The same planning rates as the earlier houses.
const FIN=[['Local stone floors, good fittings, timber used sparingly.',4600,1600],['Honed limestone, walnut joinery, bronze details, limewashed walls.',5800,2200],['Rare stone throughout, imported fittings, custom furniture and art.',7600,3600]];
const OPT=[['Pool, 56 ft, with plant',.5],['Sliding glass wall to the garden',.35],['Home lift, three stops',.25],['Home cinema',.4],['Smart lighting, security, climate',.35],['20 kW rooftop solar',.14]];
let fin=1,on=OPT.map(()=>true);$('opts').insertAdjacentHTML('beforeend',OPT.map((o,i)=>`<label><input type="checkbox" data-i="${i}" checked>${o[0]}, ₹${Math.round(o[1]*100)} lakh</label>`).join(''));
const calc=()=>{const x=[['Building and finishes',area*FIN[fin][1]/1e7],['Interiors and furniture',area*FIN[fin][2]/1e7],['Planted terraces: waterproofing, soil, irrigation',5000*1400/1e7],['Chosen extras',OPT.reduce((t,o,i)=>t+(on[i]?o[1]:0),0)],['Garden and paving',15200*350/1e7],['Carport and staff rooms',.33],['Boundary, gates, borewell',602*4500/1e7]],b=x.reduce((t,r)=>t+r[1],0);x.push(['Design fees and approvals, 6%',b*.06],['Contingency, 8%',b*.08]);return{x,t:b*1.14}};
$('tc').textContent='₹'+calc().t.toFixed(1)+' cr';
function cost(){const{x,t}=calc(),m=Math.max(...x.map(r=>r[1]));press($('fin'),fin);$('fn').textContent=FIN[fin][0];$('tot').textContent='₹'+t.toFixed(1)+' crore';$('mk').style.left=Math.min(100,t*5)+'%';$('msg').textContent=t>15?`₹${(t-15).toFixed(1)} crore over your limit.`:t<10?`₹${(10-t).toFixed(1)} crore below your range.`:`Inside your ₹10–15 crore range, with ₹${(15-t).toFixed(1)} crore to spare.`;$('rows').innerHTML=x.map(r=>`<div class="row"><span>${r[0]}</span><i style="width:${r[1]/m*100}%"></i><b>₹${r[1].toFixed(2)} cr</b></div>`).join('')}
$('fin').onclick=e=>{const b=e.target.closest('button');if(b){fin=+b.dataset.v;cost()}};$('opts').onchange=e=>{on[e.target.dataset.i]=e.target.checked;cost()};cost();
}
