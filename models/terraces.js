VILLAS.push({id:'terraces',seed:41,quiet:true,name:'Garden Terraces',font:"Marcellus,'Iowan Old Style',Georgia,serif",accent:'#d5dcb4',ground:'#2a3122',plan:'plans/terraces/index.html',
 line:'Three long levels of earth and stone, stepping down through gardens to still water.',
 facts:[['₹13.7 cr','estimated, land not included'],['10,200 sq ft','built-up on three levels'],['6','suites, each with its own bath'],['5,000 sq ft','of garden terraces']],
 path:[[[64,9,-55],[-20,14,10],.24],[[46,8,-52],[-20,13,6],.26],[[24,5.6,-49],[-26,12,4],.28],[[2,8,-24],[-8,8.5,8],.3],[[5.5,7.7,-2.6],[-26,6.6,13],.33],[[4.5,7.8,26.5],[-30,9.5,25],.36],[[-6,46,-34],[-26,24,12],.44],[[34,58,-44],[-26,16,16],.5],[[6.5,21.6,1],[-44,19.5,-7],.6],[[40,12,-54],[-20,13,8],.72],[[70,17,-56],[-18,14,8],.84]],
 chapters:[
  {at:0,photo:'photos/terraces-0.jpg',title:'Garden Terraces',text:'A house you see as a garden first. Each level steps back, and planting softens every edge.'},
  {at:2,photo:'photos/terraces-2.jpg',title:'Down to the water',text:'Broad stone steps run the length of the house and end at a dark, still pool.'},
  {at:4,photo:'photos/terraces-4.jpg',title:'One long, calm room',text:'The living room slides open for 38 feet. Pale stone, warm earth walls and nothing loud.'},
  {at:5,photo:'photos/terraces-5.jpg',title:'The tree court',text:'A frangipani stands in the open centre of the house. Every floor looks down on it.'},
  {at:7,photo:'photos/terraces-7.jpg',title:'Three gardens in the air',text:'Low and open to the north-east, tall and solid to the south-west, as Vastu asks.'},
  {at:8,photo:'photos/terraces-8.jpg',title:'A garden outside every bedroom',text:'Deep planters replace railings, so upstairs you look through leaves, not over a wall.'},
  {at:10,photo:'photos/terraces-10.jpg',title:'Evening',text:'When the lamps come on, the walls hold the last warmth of the day.'}],
 build(k,M,{rect,rnd,rect:RC}){
  k.dull=M.pond;const P=TERRACES,ox=P.HX-90,oz=P.HY-60.5,G=['#566f3c','#66803f','#46602f','#728a55','#3f5a30'],hole=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
  const court=hole(ox+42,oz+26,ox+62,oz+38);
  /* walls, from the plan */
  const ext=(w,y,h)=>{const L=w.b-w.a,X=w.ax==='x',A=(X?ox:oz)+w.a,at=(X?oz:ox)+w.at,inn={n:1,s:-1,w:1,e:-1}[w.side],pan=(from,len,holes)=>{const a=X?'x':'z';k.panel(a,at+inn*.7,from,y,len,h,holes,M[w.room.id==='pooja'?'lime':'rammed'],1.4);k.panel(a,at+inn*1.6,from,y,len,h,holes,M.room,.3)};
   const bx=(a,len,off,t,yy,hh,m)=>X?k.box(a,at+inn*off-t/2,len,t,yy,hh,m):k.box(at+inn*off-t/2,a,t,len,yy,hh,m);
   const gl=(a,len,y0,hh,seg=8)=>{const o=1.5,n=Math.max(1,Math.round(len/seg));bx(a,len,o,.12,y0,hh,M.clear);bx(a,len,o,.4,y0,.3,M.dark);bx(a,len,o,.4,y0+hh-.35,.35,M.dark);for(let i=0;i<=n;i++)bx(a+(len-.3)*i/n,.3,o,.45,y0,hh,M.dark)};
   const W=w.win;
   if(W==='glass'){gl(A,L,y,h);for(const s of [0,1])for(let i=0;i<7;i++)bx(A+(s?L-.7-i*.42:.4+i*.42),.3,2.5+(i%2)*.22,.3,y+.1,h-.4,M.linen)}
   else if(W==='part'){pan(A,8,[]);gl(A+8,L-8,y,h);for(let i=0;i<7;i++)bx(A+8.5+i*.42,.3,2.5+(i%2)*.22,.3,y+.1,h-.4,M.linen)}
   else if(W==='band'){const m=Math.min(3,L*.18);pan(A,L,[p=>RC(p,m,L-m,3,h-1.4)]);gl(A+m,L-2*m,y+3,h-4.4)}
   else if(W==='slit'){const n=Math.max(1,Math.round(L/6)),hs=[];for(let i=0;i<n;i++){const c=L*(i+.5)/n;hs.push(p=>RC(p,c-.6,c+.6,1.2,h-1.2));bx(A+c-.6,1.2,.8,.1,y+1.2,h-2.4,M.glass)}pan(A,L,hs)}
   else if(W==='door'){pan(A,L,[p=>RC(p,2,L-2,.05,h-.8)]);bx(A+5,6,.9,.35,y,h-.8,M.wood);for(let i=0;i<9;i++)bx(A+5.2+i*.66,.12,.65,.1,y,h-.8,M.dark);bx(A+10.2,.18,.45,.3,y+2.4,4.4,M.brass);gl(A+2,2.8,y,h-.8,9);gl(A+11.2,2.8,y,h-.8,9)}
   else pan(A,L,[])};
  for(const id of ['ground','first','second']){const f=P.FLOORS[id],{y,h}=f;
   for(const w of P.walls(f)){const L=w.b-w.a,X=w.ax==='x',at=(X?oz:ox)+w.at,A=(X?ox:oz)+w.a;
    if(w.kind==='ext')ext(w,y,h);else if(w.kind==='rail'){X?k.box(A,at-.06,L,.12,y,3.2,M.clear):k.box(at-.06,A,.12,L,y,3.2,M.clear);X?k.box(A,at-.12,L,.24,y+3.2,.14,M.dark):k.box(at-.12,A,.24,L,y+3.2,.14,M.dark)}
    else if(w.kind!=='open'){const m=L/2,d=w.kind==='door'?[p=>rect(p,m-Math.min(1.7,m-.4),m+Math.min(1.7,m-.4),.05,8.4)]:[];k.panel(X?'x':'z',at,A,y,L,h,d,M.room,.6)}}
   for(const [x,z,w,d,hh,c] of P.FURN[id]){const X=ox+x,Z=oz+z;if(c==='linen'){k.box(X,Z,w,d,y+.35,hh*.5,M.linen);if(w>5||d>5){const n=Math.round(Math.max(w,d)/3.4);if(w>=d){k.box(X,Z,w,.9,y+.35,hh,M.linen);for(let i=0;i<n;i++)k.box(X+.25+i*w/n,Z+1,w/n-.4,.6,y+hh*.5+.3,1.2,i%3?M.cream:M.rammed)}else{k.box(X,Z,.9,d,y+.35,hh,M.linen);for(let i=0;i<n;i++)k.box(X+1,Z+.25+i*d/n,.6,d/n-.4,y+hh*.5+.3,1.2,i%3?M.cream:M.rammed)}}}
     else if(hh<2){k.box(X,Z,w,d,y+hh-.25,.3,M[c]);k.box(X+w*.2,Z+d*.2,w*.6,d*.6,y,hh-.2,M.dark)}else k.box(X,Z,w,d,y,hh,M[c])}
   for(const r of f.rooms)if(['live','hall','bed'].includes(r.c)&&!r.s){const X=ox+r.x,Z=oz+r.y;k.box(X+2,Z+2,r.w-4,.25,y+h-.32,.12,M.lamp);k.box(X+2,Z+r.h-2.2,r.w-4,.25,y+h-.32,.12,M.lamp)}
   const lamp=(x,z)=>{k.cyl(ox+x,oz+z,.12,.4,y+.1,3.6,M.dark,10);k.cyl(ox+x,oz+z,.7,1,y+3.7,1.3,M.lamp,18)};if(id==='ground'){lamp(50,7);lamp(68,18);lamp(30,8)}if(id==='first'){lamp(35.5,20);lamp(64,18)}if(id==='second')lamp(44,50)}
  const rim=(y,h,m)=>{k.box(ox+41.6,oz+25.6,20.8,.5,y,h,m);k.box(ox+41.6,oz+37.9,20.8,.5,y,h,m);k.box(ox+41.6,oz+25.6,.5,12.8,y,h,m);k.box(ox+61.9,oz+25.6,.5,12.8,y,h,m)};
  /* the three long planted trays */
  const tray=(x1,z0,y,N,E,inner)=>{ // slab over a level, with a deep planter round its north and east edges
   const a=ox-1.5,b=ox+x1+E,c=oz+z0-N,d=oz+55.5,H=3.7;k.poly(hole(a,c,b,d),[court],y,1.5,M.room);k.poly(hole(a-.05,c-.05,b+.05,d+.05),[court],y+.02,1.6,M.deck);
   k.box(a-.3,c-.3,b-a+.6,1.2,y-.35,H,M.rammed);k.box(b-.9,c-.3,1.2,d-c+.6,y-.35,H,M.rammed);k.box(a-.3,d-.9,b-a+.6,1.2,y-.35,H-.6,M.rammed);k.box(a-.3,c,1.2,d-c,y-.35,H,M.rammed);
   k.box(a+1,c+5,b-a-6,.7,y+1.6,1.5,M.lime);k.box(b-5.6,c+5,.7,d-c-6,y+1.6,1.5,M.lime);k.box(a+.8,c+.8,b-a-1.6,4.3,y+1.6,1.2,M.soil);k.box(b-5,c+.8,4.2,d-c-1.6,y+1.6,1.2,M.soil);
   rim(y-.02,1.66,M.lime);const T=y+3.1,put=(x,z,ex,ez)=>{const q=rnd(),r=1.5+rnd()*1.3;k.puff(x,T+r*.5,z,r,150,G[q*5|0],.75,.5);if(q>.86)k.puff(x+rnd(),T+r+.6,z,.8,50,'#f3efe2',.5,.3);else if(q<.07)k.puff(x,T+r+.3,z,1,60,'#b5654a',.6,.34);
     if(rnd()<.72){const n=1.4+rnd()*rnd()*4.6;k.puff(x+ex*(2.9+rnd()*.3),T-n*.45,z+ez*(2.9+rnd()*.3),.62,95,G[(q*7|0)%5],n*.8+.4,.34)}k.puff(x+ex*2.4,T+.25,z+ez*2.4,1,75,G[(q*11|0)%5],.45,.4)};
   for(let x=a+2;x<b-2;x+=1.6)put(x+rnd(),c+2.6+rnd()*.5,0,-1);for(let z=c+5;z<d-1;z+=1.6)put(b-2.6-rnd()*.5,z+rnd(),1,0);
   for(let x=a+4;x<b-6;x+=7+rnd()*9)k.puff(x,T+2.2,c+4,1.9+rnd(),190,G[rnd()*5|0],.95,.5);
   for(let z=c+8;z<d;z+=3.2)k.puff(a+.9,T+.1,z,.9,55,G[rnd()*5|0],.6,.4)};
  tray(104,0,14,4.6,4.6);tray(84,12,26.6,4.6,4.6);tray(62,26,38.2,4.2,4.2);
  k.tree(ox+91,oz+44,.62,['#6d8f45','#7fa052','#587a3a']);
  for(const [x,z,s,y] of [[12,8,.42,15.6],[95,14,.44,15.6],[70,20,.4,28.2],[8,18,.4,28.2]]){const h=11*s;k.cyl(ox+x,oz+z,.12,.22,y,h,M.trunk,7);for(let i=0;i<5;i++)k.puff(ox+x+Math.cos(i*2.4)*1.6*(i?1:0),y+h+.6+i*.35,oz+z+Math.sin(i*2.4)*1.6*(i?1:0),1.5,110,G[i%5],.75,.42)}
  // terrace seats and screens
  for(const [x,z,y] of [[40,5.5,15.6],[92,30,15.6],[34,19.5,28.2]]){k.box(ox+x,oz+z,8,2.8,y,1.3,M.linen);k.box(ox+x,oz+z+2.4,8,.8,y,2.6,M.linen);k.box(ox+x+2,oz+z-3.6,4,2,y+.9,.25,M.lime);k.box(ox+x+2.6,oz+z-3.2,2.8,1.2,y,.9,M.dark)}
  /* plinth, floors, the tree court */
  k.poly(hole(ox-1,oz-1,ox+105,oz+55),[court],0,2.4,M.lime);k.box(ox+41.5,oz+25.5,21,13,0,1.9,M.pond);rim(0,2.42,M.lime);
  k.box(ox+43.5,oz+28.5,8,7,0,3,M.lime);k.box(ox+44,oz+29,7,6,3,.12,M.soil);
  {const x=ox+47.5,z=oz+32;k.limb([x,2.6,z],[x+.4,7,z+.1],.62,.5);const J=[x+.4,7,z+.1];for(const [a,l] of [[.2,5],[1.5,6.4],[2.8,5.4],[4,7],[5.2,6]]){const m=[J[0]+Math.cos(a)*1.9,7+l*.5,J[2]+Math.sin(a)*1.6];k.limb(J,m,.42,.3);for(const e of [-.5,.5]){const q=[m[0]+Math.cos(a+e)*2,m[1]+l*.55,m[2]+Math.sin(a+e)*1.6];k.limb(m,q,.28,.14);k.puff(q[0],q[1]+.6,q[2],1.8,170,'#4d6b38',.6,.62);k.puff(q[0],q[1]+1.3,q[2],1.5,44,'#faf6ea',.5,.3)}}}
  for(let i=0;i<13;i++)k.box(ox+23+i*.95,oz+27,.95,4.4,2.4+i*.95,.35,M.lime);k.box(ox+23,oz+31.6,13,.1,3,11,M.clear);
  /* steps to the garden and the pool */
  k.box(ox+20,oz-13,66,12.2,0,2.4,M.deck);for(let i=0;i<4;i++)k.box(ox+20-i*1.2,oz-14.4-i*1.5,66+i*2.4,1.7+i*1.5,0,2-i*.5,M.deck);
  k.box(-24,-43.5,62,24,0,.45,M.deck);k.box(-23,-42.6,58,.9,.4,.7,M.lime);k.box(-23,-23.4,58,.9,.4,.7,M.lime);k.box(-23,-42.6,.9,20,.4,.7,M.lime);k.box(34.1,-42.6,.9,20,.4,.7,M.lime);k.mirror(6,-32.6,56.4,18.3,.86,'#0b2320');
  for(const [x,z,w,d] of [[ox+22,oz-9,11,4.5],[ox+81,oz-9,11,4.5]]){k.box(x,z,w,d,2.4,2.1,M.lime);k.box(x+.4,z+.4,w-.8,d-.8,4.4,.12,M.soil);for(let i=0;i<9;i++)k.puff(x+1+rnd()*(w-2),5.1,z+1+rnd()*(d-2),1.5+rnd()*.7,120,G[rnd()*5|0],.8,.62)}
  for(const x of [-4,8]){k.box(x,-21.8,3,7,.45,1,M.linen);k.box(x,-16,3,1,1.4,1.6,M.linen)}
  /* arrival: court, canopy, gate */
  k.box(ox+105,oz+20.5,55,19,0,.35,M.deck);k.box(ox+104,oz+23,7,14,0,2.4,M.lime);k.box(ox+111,oz+23,1.6,14,0,1.6,M.lime);k.box(ox+112.6,oz+23,1.6,14,0,.8,M.lime);
  for(let i=0;i<15;i++)for(const z of [oz+18.6,oz+41.2]){k.puff(ox+110+i*3.3,1.1,z,1.25,95,G[(i*3)%5],1,.6);if(i%4===1)k.lampPost(ox+110+i*3.3,z+(z<0?0:0),1.6)}
  /* carport and staff rooms under one planted roof */
  k.box(40,36.5,46,20,9.4,1.2,M.rammed);k.box(39,35.5,48,1,9,2.6,M.rammed);k.box(39,56.5,48,1,9,2.6,M.rammed);k.box(39,35.5,1,22,9,2.6,M.rammed);k.box(86,35.5,1,22,9,2.6,M.rammed);k.box(40.5,37.5,15,18,0,9.4,M.rammed);for(const x of [66,76,84.6])k.box(x,37,.8,.8,0,9.4,M.dark);k.box(55,36.5,31,20,0,.3,M.deck);for(let i=0;i<34;i++)k.puff(41+rnd()*44,11.9,37+rnd()*18,1.5,80,G[rnd()*5|0],.6,.5);
  /* walls, trees, borders */
  for(const [x,z,w,d] of [[-89.5,-60,179,1.2],[-89.5,58.8,179,1.2],[-89.5,-60,1.2,120],[88.3,-60,1.2,74],[88.3,33,1.2,27]])k.box(x,z,w,d,0,7,M.rammed);k.box(88.6,14,.5,19,0,6.4,M.dark);
  for(let x=-86;x<86;x+=2.6){k.puff(x,2.6,-57.2+rnd(),2.2,90,G[rnd()*5|0],1.1,.7);if(x<30)k.puff(x,2.6,57,2,60,G[rnd()*5|0],1.1,.7)}for(let z=-54;z<12;z+=2.8)k.puff(85.8,2.4,z,2,85,G[rnd()*5|0],1.1,.7);
  const rain=['#4d6a38','#5c7a40','#40602f','#688449'];k.tree(-70,-38,1.7,rain);k.tree(74,-26,1.55,rain);k.tree(66,2,1.1,rain);k.tree(50,-10,.95,['#6f934a','#8aa765']);k.tree(-82,30,1.3,rain);k.tree(-40,55.5,1,rain);k.tree(20,55,1,rain);
  const bed=(x,z,n,s)=>{for(let i=0;i<n;i++){const a=rnd()*6.283,r=rnd()*s;k.puff(x+Math.cos(a)*r*1.5,1.1,z+Math.sin(a)*r,1.1+rnd()*.9,90,G[i%5],.9,i%2?.5:.7);if(i%4===0)k.puff(x+Math.cos(a)*r*1.5,2.1,z+Math.sin(a)*r,.9,34,'#f1eee2',.5,.24)}};
  bed(-52,-12.5,18,4);bed(44,-30,22,6);bed(38,-8,20,5);bed(-68,-12,12,4);bed(52,-50,16,5);bed(37,4,10,3);k.boulder(-44,.7,-19,2.4,1.5,2);k.boulder(47,.8,-22,2.8,1.8,2.2);k.boulder(41,.5,-36,1.6,1,1.4);
  return{lights:[[-11,11,6,1.6],[-41,11,6,1.2],[-32,24,10,1.3],[-28,36,40,1.2]],lawn:(x,z)=>x>-86&&x<86&&z>-56&&!(x>-25&&x<39&&z<-19)&&!(x>ox-3&&x<ox+107&&z>oz-2)&&!(x>ox+14&&x<ox+92&&z>-27&&z<oz)&&!(x>29&&z>12)}
 }});
