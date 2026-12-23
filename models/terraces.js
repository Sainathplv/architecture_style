VILLAS.push({id:'terraces',seed:41,quiet:true,pit:true,name:'Garden Terraces',font:"Marcellus,'Iowan Old Style',Georgia,serif",accent:'#d5dcb4',ground:'#2a3122',plan:'plans/terraces/index.html',
 line:'Three long levels of earth and stone, stepping down through gardens to still water.',
 facts:[['₹14.9 cr','estimated in the Elegant finish, land not included'],['10,200 sq ft','built-up on three levels'],['5','bedrooms, each with its own bath'],['5,000 sq ft','of garden terraces'],['5,200 sq ft','play pavilion, included in the estimate']],
 path:[[[64,9,-55],[-20,14,10],.24],[[46,8,-52],[-20,13,6],.26],[[24,5.6,-49],[-26,12,4],.28],[[2,8,-24],[-8,8.5,8],.3],[[5.5,7.7,-2.6],[-26,6.6,13],.33],[[4.5,7.8,26.5],[-30,9.5,25],.36],[[-30.8,7.8,23.4],[-43.6,6.2,31.6],.4,1],[[-30.6,8,42.4],[-11,3.6,31.5],.42,1],[[-53.6,7.9,29.2],[-71,4,40.5],.72,1],[[-53.2,22.4,18.4],[-70,18.2,8.6],.7,1],[[34,58,-44],[-26,16,16],.5,1],[[6.5,21.6,1],[-44,19.5,-7],.6],[[82,9.5,-4],[56,4.5,39],.44,1],[[92,36,20],[0,10,56],.5],[[110,17,73],[0,6,74],.42],[[8.2,8,85.5],[-60,-2.5,82.5],.34,1],[[20.5,8.9,67.6],[46,2.6,76.6],.4,1],[[27.6,9.6,96],[56,2.4,89.4],.4,1],[[70,17,-56],[-18,14,8],.84,1]],
 chapters:[
  {at:0,photo:'photos/terraces-0.jpg',title:'Garden Terraces',text:'A house you see as a garden first. Each level steps back, and planting softens every edge.'},
  {at:2,photo:'photos/terraces-2.jpg',title:'Down to the water',text:'Broad stone steps run the length of the house and end at a dark, still pool.'},
  {at:4,photo:'photos/terraces-4.jpg',title:'One long, calm room',text:'The living room slides open for 38 feet. Pale stone, warm earth walls and nothing loud.'},
  {at:5,photo:'photos/terraces-5.jpg',title:'The tree court',text:'A frangipani stands in the open centre of the house. Every floor looks down on it.'},
  {at:6,photo:'photos/terraces-lift.jpg',title:'Every floor, no stairs',text:'A quiet lift stands beside the stone stair and stops at all three levels.'},
  {at:7,photo:'photos/terraces-dining.jpg',title:'Dinner for twelve',text:'A long timber table under one slim line of light, with the tree court on one side and the garden on the other.'},
  {at:8,photo:'photos/terraces-suite.jpg',title:'The owners’ suite',text:'One of five bedrooms. Linen, walnut and low lamps, with a recliner for reading.'},
  {at:9,photo:'photos/terraces-den.jpg',title:'Feet up',text:'An upstairs lounge with three powered recliners, a big screen and the terrace outside.'},
  {at:10,photo:'photos/terraces-7.jpg',title:'Three gardens in the air',text:'Low and open to the north-east, tall and solid to the south-west, as Vastu asks.'},
  {at:11,photo:'photos/terraces-8.jpg',title:'A garden outside every bedroom',text:'Deep planters replace railings, so upstairs you look through leaves, not over a wall.'},
  {at:12,photo:'photos/terraces-cars.jpg',title:'Room for four cars',text:'Four covered bays under a roof garden, with a charger for the electric one.'},
  {at:14,photo:'photos/terraces-club.jpg',title:'The play pavilion',text:'A second building along the south side, for noise, sport and late nights. The house stays quiet.'},
  {at:15,photo:'photos/terraces-hall.jpg',title:'Badminton and cricket, together',text:'A full doubles court and a full-length net, side by side under one tall roof.'},
  {at:16,photo:'photos/terraces-game.jpg',title:'One table, two games',text:'The pool table takes a table tennis top. Behind it, two recliners face the PlayStation wall.'},
  {at:17,photo:'photos/terraces-theatre.jpg',title:'Eight recliners, no neighbours',text:'Four lie fully back in front, and four sit upright on a raised row behind.'},
  {at:18,photo:'photos/terraces-10.jpg',title:'Evening',text:'When the lamps come on, the walls hold the last warmth of the day.'}],
 // Explore in 3D: cut heights, the area to frame [x,z,width,depth], and the rooms you can step into (ids from terraces-plan.js)
 explore:{plan:TERRACES,at:[-74,-6.5],levels:[
  {id:'all',label:'Whole house',cut:500,frame:[-6,14,150,96],el:.52,spots:[{id:'pool',name:'Pool deck',at:[2,.5,-20],look:[-44,2,-22],note:'Fifty-six feet of still water in front of the living room.',photo:'2'},{id:'gate',name:'Arrival court',at:[60,.4,20],look:[62,4,44],note:'Four covered bays and the front door, straight in from the gate.',photo:'cars'},{id:'nt',name:'North terrace',at:[-26,15.7,1.4],look:[-60,16,-14],note:'A 12 ft deep terrace outside the first-floor rooms, edged with planting.',photo:'room-all-nt'},{id:'tt',name:'Top terrace',at:[-20,28.3,14.6],look:[-62,28,22],note:'Looks over every garden, for parties and quiet nights.',photo:'8'}]},
  {id:'second',label:'Top level',cut:35.4,rooms:['gym','sky','bar','cin']},
  {id:'first',label:'First floor',cut:23.4,rooms:['den','lib','b3','m2','study','hall','b4']},
  {id:'ground',label:'Ground floor',cut:8.95,rooms:['g','fam','liv','pooja','foyer','gal','m','stair','din','kit']},
  {id:'club',label:'Play pavilion',cut:8.95,at:[-74,61.5],rooms:['hall','club','game','thr']}],
  low:{hall:-6},view:{liv:[79.5,14.5,50,12],foyer:[101,28,60,31],gal:[80.5,30,50,33],pooja:[88,11,96,2],fam:[32.5,23.5,41,8],den:[20,19.5,2,18.5],'club-club':[94,23.5,84,7],game:[103,3,121,17],thr:[110.9,30,128,30],study:[36.3,40.3,46,51],bar:[32.4,45.6,26,53],sky:[36.5,52,56,41]}, // where to stand and look, [x,z,x,z] on the plan; other rooms are worked out
  photos:{'ground-liv':'4','ground-din':'dining','ground-m':'suite','ground-stair':'lift','first-den':'den','club-game':'game','club-thr':'theatre','club-hall':'hall'} /* every other room uses photos/terraces-room-LEVEL-ID.jpg */},
 build(k,M,{rect,rnd,T,rect:RC}){
  k.dull=M.pond;let ox=TERRACES.HX-90,oz=TERRACES.HY-60.5;const P=TERRACES,PI=0,G=['#566f3c','#66803f','#46602f','#728a55','#3f5a30'],hole=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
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
  /* furniture, built facing south and then turned; soft() is a box with rounded edges */
  const soft=(x,z,w,d,y,h,m,r=.18)=>{r=Math.min(r,w*.45,d*.45,h*.45);const a=x+r,b=z+r,s=new T.Shape([[a,-b],[x+w-r,-b],[x+w-r,-(z+d-r)],[a,-(z+d-r)]].map(q=>new T.Vector2(...q))),e=new T.ExtrudeGeometry(s,{depth:h-2*r,bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:3});e.rotateX(-Math.PI/2);return k.add(e,m,0,y+r,0)};
  const tilt=(o,a,y,z)=>{const g=new T.Group();g.position.set(0,y,z);g.rotation.x=a;k.g.add(g);o.position.y-=y;o.position.z-=z;g.add(o)};
  const piece=(t,x,z,w,d,h,c,y,back='n')=>{
   const lift=t==='recl1'?1:0,g=k.group(ox+x+w/2,oz+z+d/2),side=back==='e'||back==='w',W=side?d:w,D=side?w:d,m=M[c],L=-W/2,B=-D/2;g.rotation.y={n:0,s:Math.PI,w:Math.PI/2,e:-Math.PI/2}[back];g.position.y=y+lift;k.g=g;
   if(t==='sofa'){const n=Math.max(1,Math.round((W-1.2)/3)),q=(W-1.4)/n;k.box(L+.3,B+.3,W-.6,D-.6,0,.4,M.dark);soft(L,B,W,D,.35,.75,m);soft(L,B,W,.95,.5,h-.5,m,.28);for(const X of [L,L+W-.7])soft(X,B,.7,D,.4,1.65,m,.22);for(let i=0;i<n;i++){soft(L+.72+i*q,B+.85,q-.05,D-.9,1.05,.62,m,.2);soft(L+.78+i*q,B+.75,q-.16,.62,1.6,1.25,m,.26)}if(n>1)for(const [X,o] of [[L+.95,M.leather],[L+W-2.45,M.sage]])soft(X,B+1.3,1.5,.5,1.7,1.25,o,.22)}
   else if(t==='recl'||t==='recl1'){const flat=t==='recl';k.box(L+.5,B+1,W-1,D-2.6,0,.4,M.dark);for(const X of [L,L+W-.62]){soft(X,B+.7,.62,D-(flat?1.7:1.1),.3,1.8,m,.2);k.cyl(X+.31,B+D-(flat?1.6:1),.17,.17,2.1,.05,M.dark,14)}soft(L+.6,B+1.2,W-1.2,D-(flat?2.4:1.7),.7,.95,m,.24);
     tilt(soft(L+.5,B+.7,W-1,.75,1.2,h-.8,m,.3),flat?-.5:-.2,1.2,B+1.2);tilt(soft(L+.75,B+1.15,W-1.5,.5,h-.35,.75,m,.22),flat?-.5:-.2,1.2,B+1.2);if(flat)tilt(soft(L+.7,B+D-1.35,W-1.4,1.7,1,.42,m,.18),.12,1.2,B+D-1.4)}
   else if(t==='bed'){const mw=Math.min(6.5,W-3),mx=-mw/2;soft(L-.2,B-.1,W+.4,.45,.2,4.1,M.wood,.08);soft(mx-.1,B+.35,mw+.2,.4,.6,3,M.sage,.16);k.box(mx+.2,B+.5,mw-.4,D-.9,0,.6,M.dark);soft(mx-.1,B+.5,mw+.2,D-.5,.45,.6,M.linen,.12);soft(mx,B+.6,mw,D-.7,1,.95,M.white,.25);soft(mx-.12,B+2.6,mw+.24,D-2.6,1.1,1.02,M.cream,.28);soft(mx-.16,B+D-2.2,mw+.32,1.5,1.2,1.02,M.leather,.2);
     for(const X of [mx+.25,.1]){soft(X,B+.75,mw/2-.35,1.3,1.85,.7,M.white,.28);soft(X+.4,B+1.7,mw/2-1.1,.7,1.9,.95,M.sage,.24)}const s=(W-mw)/2-.25;for(const X of [L+.05,L+W-s-.05]){soft(X,B+.4,s,1.5,.7,.9,M.wood,.08);k.cyl(X+s/2,B+1.1,.1,.22,1.6,.8,M.brass,14);k.cyl(X+s/2,B+1.1,.42,.55,2.35,.85,M.lamp,20)}}
   else if(t==='chair'){soft(L,B,W,D,1.25,.4,m,.14);soft(L+.05,B,W-.1,.3,1.4,1.55,m,.13);for(const X of [L+.15,L+W-.27])for(const Z of [B+.15,B+D-.27])k.box(X,Z,.12,.12,0,1.3,M.dark)}
   else if(t==='table'){soft(L,B,W,D,h-.24,.24,M.wood,.08);for(const X of [L+2.2,L+W-3.6])soft(X,B+.9,1.4,D-1.8,0,h-.2,M.lime,.15);k.box(L+1.6,-.12,W-3.2,.24,6.9,.16,M.lamp);k.box(L+1.5,-.16,W-3,.32,7.05,.14,M.brass);for(const X of [L+2.4,L+W-2.5])k.box(X,-.03,.06,.06,7.1,4.4,M.dark);for(const X of [-1.6,-.1,1.3])k.cyl(X,0,.32,.2,h,.55,X>1?M.brass:M.lime,18)}
   else if(t==='round'){k.cyl(0,0,W/2,W/2,h-.2,.2,m,40);k.cyl(0,0,W*.18,W*.26,0,h-.2,M.dark,24);k.cyl(W*.12,.2,.3,.22,h,.3,M.cream,18)}
   else if(t==='pool'){soft(L,B,W,D,h-.75,.75,M.wood,.1);k.box(L+.42,B+.42,W-.84,D-.84,h-.02,.05,M.baize);for(const X of [L+.45,0,L+W-.45])for(const Z of [B+.45,B+D-.45])k.cyl(X,Z,.2,.2,h-.01,.05,M.ink,16);for(const X of [L+.7,L+W-1.3])for(const Z of [B+.6,B+D-1.2])k.box(X,Z,.6,.6,0,h-.7,M.dark);
     for(let i=0;i<5;i++)for(let j=0;j<=i;j++)k.add(new T.SphereGeometry(.1,14,10),[M.gold,M.leather,M.slate2,M.white,M.brass][(i+j*2)%5],1.8+i*.18,h+.12,(j-i/2)*.21);k.add(new T.SphereGeometry(.1,14,10),M.white,-2,h+.12,.3);const cue=k.cyl(-1.2,1,.03,.05,h-2.2,4.7,M.maple,8);cue.rotation.z=1.5;cue.position.y=h+.16;
     k.box(L+1,-.2,W-2,.4,8,.28,M.brass);k.box(L+1.1,-.16,W-2.2,.32,7.92,.1,M.lamp);for(const X of [L+1.6,L+W-1.7])k.box(X,-.03,.06,.06,8.2,3,M.dark)}
   else if(t==='tops'){for(const X of [L,.1]){k.box(X,B+.1,W/2-.1,.16,1.2,h,m);for(const [a,b,e,f] of [[0,0,W/2-.1,.08],[0,h-.08,W/2-.1,.08],[0,0,.08,h],[W/2-.18,0,.08,h]])k.box(X+a,B+.25,e,.03,1.2+b,f,M.white);k.box(X+.2,B,W/2-.5,.45,1,.2,M.dark)}}
   else if(t==='tv'){k.box(L,B,W,.35,0,h+1.6,M.wood);const w2=Math.min(8.2,W-2);k.box(-w2/2,B+.36,w2,.14,3.3,w2*.5625,M.ink);k.box(-w2/2+.1,B+.5,w2-.2,.02,3.4,w2*.5625-.2,M.screen);soft(L+.6,B+.35,W-1.2,1.35,.7,.95,M.lime,.08);k.box(L+.8,B+.4,W-1.6,.1,.62,.08,M.lamp);soft(w2/2-.8,B+.7,.32,.8,1.65,1.25,M.white,.08);k.box(w2/2-.74,B+.68,.2,.84,1.7,1.1,M.ink);for(const X of [-.7,.2])soft(X,B+.9,.55,.35,1.65,.14,M.white,.06)}
   k.g=k.root};
  const rug=(x,z,w,d,y,m=M.cream)=>k.box(ox+x,oz+z,w,d,y,.05,m);
  const floor=id=>{const f=P.FLOORS[id],{y,h}=f;
   for(const w of P.walls(f)){if((w.room&&w.room.id==='hall')||(w.pair&&w.pair.some(r=>r.id==='hall')))continue;const L=w.b-w.a,X=w.ax==='x',at=(X?oz:ox)+w.at,A=(X?ox:oz)+w.a;
    if(w.kind==='ext')ext(w,y,h);else if(w.kind==='rail'){X?k.box(A,at-.06,L,.12,y,3.2,M.clear):k.box(at-.06,A,.12,L,y,3.2,M.clear);X?k.box(A,at-.12,L,.24,y+3.2,.14,M.dark):k.box(at-.12,A,.24,L,y+3.2,.14,M.dark)}
    else if(w.kind!=='open'){const m=L/2,d=w.kind==='door'?[p=>rect(p,m-Math.min(1.7,m-.4),m+Math.min(1.7,m-.4),.05,8.4)]:[];k.panel(X?'x':'z',at,A,y,L,h,d,M.room,.6)}}
   for(const [x,z,w,d,hh,c,t,back] of P.FURN[id]){const X=ox+x,Z=oz+z;if(t)piece(t,x,z,w,d,hh,c,y,back);else if(c==='linen'){k.box(X,Z,w,d,y+.35,hh*.5,M.linen);if(w>5||d>5){const n=Math.round(Math.max(w,d)/3.4);if(w>=d){k.box(X,Z,w,.9,y+.35,hh,M.linen);for(let i=0;i<n;i++)k.box(X+.25+i*w/n,Z+1,w/n-.4,.6,y+hh*.5+.3,1.2,i%3?M.cream:M.rammed)}else{k.box(X,Z,.9,d,y+.35,hh,M.linen);for(let i=0;i<n;i++)k.box(X+1,Z+.25+i*d/n,.6,d/n-.4,y+hh*.5+.3,1.2,i%3?M.cream:M.rammed)}}}
     else if(hh<2){k.box(X,Z,w,d,y+hh-.25,.3,M[c]);k.box(X+w*.2,Z+d*.2,w*.6,d*.6,y,hh-.2,M.dark)}else k.box(X,Z,w,d,y,hh,M[c])}
   for(const r of f.rooms)if(['live','hall','bed'].includes(r.c)&&!r.s){const X=ox+r.x,Z=oz+r.y;k.box(X+2,Z+2,r.w-4,.25,y+h-.32,.12,M.lamp);k.box(X+2,Z+r.h-2.2,r.w-4,.25,y+h-.32,.12,M.lamp)}
   const lamp=(x,z)=>{k.cyl(ox+x,oz+z,.12,.4,y+.1,3.6,M.dark,10);k.cyl(ox+x,oz+z,.7,1,y+3.7,1.3,M.lamp,18)};if(id==='ground'){lamp(50,7);lamp(68,18);lamp(34,2);rug(49.5,3,24,18,y);rug(26,4,16,17,y);rug(45.6,41.6,17.8,9.4,y);rug(1.6,38,12,13,y);rug(1.6,2.6,12,12.6,y);for(const [a,b,q] of [[56,9.4,1.5],[60.5,13.6,1.1],[63,8.6,.8]]){k.cyl(ox+a,oz+b,q,q,y+7.6+q*.4,.34,M.lamp,40);k.cyl(ox+a,oz+b,q+.05,q+.05,y+7.92+q*.4,.1,M.brass,40);k.cyl(ox+a,oz+b,.03,.03,y+8+q*.4,3.6-q*.4,M.dark,6)}}if(id==='first'){lamp(35.5,20);lamp(82.4,14);rug(8,13,9,12.6,y);rug(1.6,38,12,13,y);rug(73,16,10.4,9.4,y);rug(71.4,43,12,9.2,y);lamp(20,13.4)}if(id==='second')lamp(36.4,50);if(id==='club'){rug(115.6,10,12,8,y);k.box(ox+102.4,oz+22,9.4,16,y,1,M.wood);k.box(ox+111.8,oz+22,.12,16,y+.7,.12,M.lamp);k.box(ox+111.8,oz+22,1.2,16,y,.5,M.wood);for(let i=0;i<70;i++)k.box(ox+103+(i*7.13)%24,oz+22+(i*4.37)%16,.07,.07,y+h-.1,.06,M.lamp);lamp(88,22)}};
  floor('ground');floor('first');floor('second');
  const rim=(y,h,m)=>{k.box(ox+41.6,oz+25.6,20.8,.5,y,h,m);k.box(ox+41.6,oz+37.9,20.8,.5,y,h,m);k.box(ox+41.6,oz+25.6,.5,12.8,y,h,m);k.box(ox+61.9,oz+25.6,.5,12.8,y,h,m)};
  /* the three long planted trays */
  const well=hole(ox+22.3,oz+26.3,ox+35.2,oz+33.5),tray=(x1,z0,y,N,E,inner)=>{ // slab over a level, with a deep planter round its north and east edges
   const a=ox-1.5,b=ox+x1+E,c=oz+z0-N,d=oz+55.5,H=3.7;const cut=y<30?[court,well]:[court];k.poly(hole(a,c,b,d),cut,y,1.5,M.room);k.poly(hole(a-.05,c-.05,b+.05,d+.05),cut,y+.02,1.6,M.deck);
   k.box(a-.3,c-.3,b-a+.6,1.2,y-.35,H,M.rammed);k.box(b-.9,c-.3,1.2,d-c+.6,y-.35,H,M.rammed);k.box(a-.3,d-.9,b-a+.6,1.2,y-.35,H-.6,M.rammed);k.box(a-.3,c,1.2,d-c,y-.35,H,M.rammed);
   k.box(a+1,c+5,b-a-6,.7,y+1.6,1.5,M.lime);k.box(b-5.6,c+5,.7,d-c-6,y+1.6,1.5,M.lime);k.box(a+.8,c+.8,b-a-1.6,4.3,y+1.6,1.2,M.soil);k.box(b-5,c+.8,4.2,d-c-1.6,y+1.6,1.2,M.soil);
   rim(y-.02,1.66,M.lime);const T=y+3.1,put=(x,z,ex,ez)=>{const q=rnd(),r=1.5+rnd()*1.3;k.puff(x,T+r*.5,z,r,150,G[q*5|0],.75,.5);if(q>.86)k.puff(x+rnd(),T+r+.6,z,.8,50,'#f3efe2',.5,.3);else if(q<.07)k.puff(x,T+r+.3,z,1,60,'#b5654a',.6,.34);
     if(rnd()<.72){const n=1.4+rnd()*rnd()*4.6;k.puff(x+ex*(2.9+rnd()*.3),T-n*.45,z+ez*(2.9+rnd()*.3),.62,95,G[(q*7|0)%5],n*.8+.4,.34)}k.puff(x+ex*2.4,T+.25,z+ez*2.4,1,75,G[(q*11|0)%5],.45,.4)};
   for(let x=a+2;x<b-2;x+=1.6)put(x+rnd(),c+2.6+rnd()*.5,0,-1);for(let z=c+5;z<d-1;z+=1.6)put(b-2.6-rnd()*.5,z+rnd(),1,0);
   for(let x=a+4;x<b-6;x+=7+rnd()*9)k.puff(x,T+2.2,c+4,1.9+rnd(),190,G[rnd()*5|0],.95,.5);
   for(let z=c+8;z<d;z+=3.2)k.puff(a+.9,T+.1,z,.9,55,G[rnd()*5|0],.6,.4)};
  tray(104,0,14,4.6,4.6);tray(84,12,26.6,4.6,4.6);tray(62,26,38.2,4.2,4.2);
  for(const [x,z,s,y] of [[12,8,.42,15.6],[95,14,.44,15.6],[70,20,.4,28.2],[8,18,.4,28.2]]){const h=11*s;k.cyl(ox+x,oz+z,.12,.22,y,h,M.stem,7);for(let i=0;i<5;i++)k.puff(ox+x+Math.cos(i*2.4)*1.6*(i?1:0),y+h+.6+i*.35,oz+z+Math.sin(i*2.4)*1.6*(i?1:0),1.5,110,G[i%5],.75,.42)}
  // terrace seats and screens
  for(const [x,z,y] of [[40,5.5,15.6],[92,30,15.6],[34,19.5,28.2]]){k.box(ox+x,oz+z,8,2.8,y,1.3,M.linen);k.box(ox+x,oz+z+2.4,8,.8,y,2.6,M.linen);k.box(ox+x+2,oz+z-3.6,4,2,y+.9,.25,M.lime);k.box(ox+x+2.6,oz+z-3.2,2.8,1.2,y,.9,M.dark)}
  /* plinth, floors, the tree court, and the first-floor walk beside it */
  k.box(ox+42,oz+26,20,4,14.9,1.1,M.wood);k.box(ox+42,oz+26,20,4,16,.04,M.lime);
  k.poly(hole(ox-1,oz-1,ox+105,oz+55),[court],0,2.4,M.lime);k.box(ox+41.5,oz+25.5,21,13,0,1.9,M.pond);rim(0,2.42,M.lime);
  k.box(ox+43.5,oz+28.5,8,7,0,3,M.lime);k.box(ox+44,oz+29,7,6,3,.12,M.soil);
  k.free=true;{const x=ox+47.5,z=oz+32;k.limb([x,2.6,z],[x+.4,7,z+.1],.62,.5);const J=[x+.4,7,z+.1];for(const [a,l] of [[.2,5],[1.5,6.4],[2.8,5.4],[4,7],[5.2,6]]){const m=[J[0]+Math.cos(a)*1.9,7+l*.5,J[2]+Math.sin(a)*1.6];k.limb(J,m,.42,.3);for(const e of [-.5,.5]){const q=[m[0]+Math.cos(a+e)*2,m[1]+l*.55,m[2]+Math.sin(a+e)*1.6];k.limb(m,q,.28,.14);k.puff(q[0],q[1]+.6,q[2],1.8,170,'#4d6b38',.6,.62);k.puff(q[0],q[1]+1.3,q[2],1.5,44,'#faf6ea',.5,.3)}}}k.free=false;
  /* stair in two flights round a half landing, and the lift beside it */
  for(const [y,H] of [[2.4,13.6],[16,12.2]]){const r=H/24;for(let i=0;i<11;i++){k.box(ox+34.3-i*.87,oz+29.95,.95,3.45,y+(i+1)*r-.3,.3,M.lime);k.box(ox+25.6+i*.87,oz+26.35,.95,3.45,y+(i+13)*r-.3,.3,M.lime)}
   k.box(ox+22.3,oz+26.35,3.35,7.05,y+12*r-.45,.45,M.lime);
   const rail=(z,a,b,q)=>{const A=[ox+a,y+q+3,oz+z],B=[ox+b,y+q+H/2+3,oz+z];k.limb(A,B,.07,.07,M.brass);const s=new T.Shape([[a,q],[a,q+2.9],[b,q+H/2+2.9],[b,q+H/2]].map(v=>new T.Vector2(...v)));k.add(new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false}),M.clear,ox,y,oz+z)};rail(33.42,35.1,25.6,.2);rail(29.86,25.6,35.1,H/2+.2)}
  for(const y of [16,28.2]){k.box(ox+22.3,oz+33.5,12.9,.08,y,3.1,M.clear);k.box(ox+22.3,oz+33.46,12.9,.16,y+3.1,.12,M.brass)}k.box(ox+35.2,oz+29.9,.08,3.6,28.2,3.1,M.clear);k.box(ox+35.16,oz+29.9,.16,3.6,31.3,.12,M.brass);
  for(const y of [2.4,16,28.2]){const X=ox+31,Z=oz+38,open=y<3;for(const q of [-1.95,1.7])k.box(X+q,Z-.42,.25,.9,y,8.65,M.brass);k.box(X-1.95,Z-.42,3.9,.9,y+8.4,.25,M.brass);
   if(open){k.box(X-2.3,Z+4.9,4.6,.15,y,8.4,M.wood);for(const q of [-2.3,2.15])k.box(X+q,Z+.6,.15,4.4,y,8.4,M.wood);k.box(X-2.3,Z+.4,4.6,4.6,y+8.2,.2,M.room);k.box(X-1.5,Z+1.2,3,3,y+8.1,.12,M.lamp);k.box(X-2.3,Z+.3,4.6,4.7,y,.08,M.lime);k.box(X-1.4,Z+4.8,2.8,.06,y+2.8,4.2,M.carglass);k.box(X-2.1,Z+4.7,4.2,.12,y+2.7,.12,M.brass)}
   else for(const q of [-1.7,.02])k.box(X+q,Z+.05,1.68,.16,y,8.4,M.bronze);k.box(X+2.3,Z-.36,.35,.08,y+3.6,.9,M.brass);k.box(X+2.4,Z-.4,.15,.06,y+4,.15,M.lamp)}
  /* steps to the garden and the pool */
  k.box(ox+20,oz-13,66,12.2,0,2.4,M.deck);for(let i=0;i<4;i++)k.box(ox+20-i*1.2,oz-14.4-i*1.5,66+i*2.4,1.7+i*1.5,0,2-i*.5,M.deck);
  k.box(-24,-43.5,62,24,0,.45,M.deck);k.box(-23,-42.6,58,.9,.4,.7,M.lime);k.box(-23,-23.4,58,.9,.4,.7,M.lime);k.box(-23,-42.6,.9,20,.4,.7,M.lime);k.box(34.1,-42.6,.9,20,.4,.7,M.lime);k.mirror(6,-32.6,56.4,18.3,.86,'#0b2320');
  for(const [x,z,w,d] of [[ox+22,oz-9,11,4.5],[ox+81,oz-9,11,4.5]]){k.box(x,z,w,d,2.4,2.1,M.lime);k.box(x+.4,z+.4,w-.8,d-.8,4.4,.12,M.soil);for(let i=0;i<9;i++)k.puff(x+1+rnd()*(w-2),5.1,z+1+rnd()*(d-2),1.5+rnd()*.7,120,G[rnd()*5|0],.8,.62)}
  for(const x of [-4,8]){k.box(x,-21.8,3,7,.45,1,M.linen);k.box(x,-16,3,1,1.4,1.6,M.linen)}
  /* arrival: court, canopy, gate */
  k.box(ox+105,oz+19,57.5,24,0,.35,M.deck);k.box(ox+104,oz+23,7,14,0,2.4,M.lime);k.box(ox+111,oz+23,1.6,14,0,1.6,M.lime);k.box(ox+112.6,oz+23,1.6,14,0,.8,M.lime);
  for(let i=0;i<15;i++)for(const z of [oz+17.2]){k.puff(ox+110+i*3.3,1.1,z,1.25,95,G[(i*3)%5],1,.6);if(i%4===1)k.lampPost(ox+110+i*3.3,z,1.6)}
  /* carport and staff rooms under one planted roof */
  {const w=36,e=86;k.box(w,36.5,50,20,9.4,1.2,M.rammed);for(const z of [35.5,56.5])k.box(w-1,z,52,1,9,2.6,M.rammed);for(const x of [w-1,e])k.box(x,35.5,1,22,9,2.6,M.rammed);k.box(w+.5,37.5,13.5,18,0,9.4,M.rammed);k.box(w+.4,37.4,13.7,.2,0,1,M.lime);
   for(const x of [40,45.6]){k.box(x,37.3,2.9,.3,.3,7,M.wood);k.box(x+2.4,37.2,.12,.15,3.2,.8,M.brass)}for(const x of [67.6,85.2])for(const z of [37,55.4])k.box(x,z,.8,.8,0,9.4,M.dark);k.box(50,36.5,36,20,0,.35,M.deck);
   for(const x of [59,68,77])k.box(x-.1,37.5,.2,18,.35,.02,M.white);for(const x of [54.5,63.5,72.5,81.5])k.box(x-3,46,6,.25,9.28,.12,M.lamp);k.box(50,55.9,36,.4,.35,2.2,M.rammed);
   k.box(50.05,53.4,.3,1,3.2,1.7,M.white);k.box(50.35,53.75,.04,.3,4.3,.12,M.lamp);k.limb([50.4,3.4,53.9],[51.2,1.4,53.6],.06,.06,M.ink);
   for(let i=0;i<38;i++)k.puff(w+1+rnd()*48,11.9,37+rnd()*18,1.5,80,G[rnd()*5|0],.6,.5);for(let i=0;i<20;i++){const x=w+1+rnd()*48;k.puff(x,11.1,35.2,.7,70,G[rnd()*5|0],1.5,.34)}
   /* cars, nose to the court: side profiles, widened, with glass set into a narrower cabin */
   const car=(cx,z,m,suv)=>{const L=suv?16:16.3,W=6.3,g=k.group(cx,z);k.g=g;g.position.y=.35;
    const ex=(pts,w,m,bev)=>{const o=k.add((()=>{const s=new T.Shape(pts.map(p=>new T.Vector2(...p))),e=new T.ExtrudeGeometry(s,{depth:w-2*bev,bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:4,curveSegments:10});e.translate(0,0,-(w-2*bev)/2);e.rotateY(-Math.PI/2);return e})(),m);return o};
    const u=suv?{b:1,h:3.15,n:2.9,r:5.65,f:5,a:7.2,c:13.6,d:15.2}:{b:.75,h:2.75,n:2.3,r:4.6,f:5.2,a:7.8,c:11.6,d:14.2};
    ex([[.25,u.b],[.15,u.n-.5],[.7,u.n],[u.f-.4,u.h],[u.d+.2,u.h+.1],[L-.25,u.h-.1],[L-.15,u.b+.3],[L-.6,u.b]],W,m,.22);
    ex([[u.f,u.h-.1],[u.a,u.r-.12],[u.c,u.r-.12],[u.d,u.h-.1]],W-.9,M.carglass,.18);ex([[u.a+.1,u.r-.2],[u.a+.5,u.r],[u.c-.3,u.r],[u.c+.1,u.r-.2]],W-1.1,m,.1);
    for(const q of [u.a+2.6,u.c-.2])for(const X of [-W/2+.42,W/2-.5])k.box(X,q-.12,.1,.24,u.h,u.r-u.h-.15,M.ink);
    for(const Z of [3,L-3.1])for(const X of [-1,1]){const t=k.cyl(X*(W/2-.32),Z,1.2,1.2,.65,.85,M.ink,28),h=k.cyl(X*(W/2-.02),Z,.78,.78,.98,.3,M.cargrey,12),d=k.cyl(X*(W/2-.44),Z,1.4,1.4,.7,.74,M.ink,28);for(const o of [t,h,d])o.rotation.z=Math.PI/2;for(const [o,y] of [[t,1.2],[h,1.2],[d,1.25]])o.position.y=y}
    for(const X of [-W/2+.35,W/2-1.55]){k.box(X,.0,1.2,.4,u.n-.75,.26,M.lamp);k.box(X,L-.3,1.2,.32,u.h-.75,.2,M.leather)}k.box(-1.7,-.02,3.4,.3,u.b+.35,.7,M.ink);k.box(-W/2-.35,u.f+1.1,.45,.55,u.h+.1,.42,m);k.box(W/2-.1,u.f+1.1,.45,.55,u.h+.1,.42,m);k.g=k.root};
   car(54.5,38,M.carwhite,0);car(63.5,38.3,M.cargreen,1);car(72.5,38,M.cargrey,1);car(81.5,38.2,M.carsand,0)}
  /* walls, trees, borders */
  for(const [x,z,w,d] of [[-89.5,-60,179,1.2],[-89.5,109,179,1.2],[-89.5,-60,1.2,170],[88.3,-60,1.2,74],[88.3,33,1.2,77]])k.box(x,z,w,d,0,7,M.rammed);k.box(88.6,14,.5,19,0,6.4,M.dark);
  for(let x=-86;x<86;x+=2.6){k.puff(x,2.6,-57.2+rnd(),2.2,90,G[rnd()*5|0],1.1,.7);k.puff(x,2.4,106.6,1.9,60,G[rnd()*5|0],1.1,.7)}for(let z=-54;z<12;z+=2.8)k.puff(85.8,2.4,z,2,85,G[rnd()*5|0],1.1,.7);
  const rain=['#4d6a38','#5c7a40','#40602f','#688449'];k.tree(-70,-38,1.7,rain);k.tree(74,-26,1.55,rain);k.tree(63,-9,1.1,rain);k.tree(50,-10,.95,['#6f934a','#8aa765']);k.tree(-82,30,1.3,rain);k.tree(76,103,1,rain);k.tree(-83,62,1.1,rain);
  const bed=(x,z,n,s)=>{for(let i=0;i<n;i++){const a=rnd()*6.283,r=rnd()*s;k.puff(x+Math.cos(a)*r*1.5,1.1,z+Math.sin(a)*r,1.1+rnd()*.9,90,G[i%5],.9,i%2?.5:.7);if(i%4===0)k.puff(x+Math.cos(a)*r*1.5,2.1,z+Math.sin(a)*r,.9,34,'#f1eee2',.5,.24)}};
  bed(-52,-12.5,18,4);bed(44,-30,22,6);bed(38,-8,20,5);bed(-68,-12,12,4);bed(52,-50,16,5);bed(37,4,10,3);k.boulder(-44,.7,-19,2.4,1.5,2);k.boulder(47,.8,-22,2.8,1.8,2.2);k.boulder(41,.5,-36,1.6,1,1.4);
  /* the play pavilion: a sunk sports hall, with a lower wing for games, theatre and lounge */
  {const hx=ox,hz=oz;ox=P.CX-90;oz=P.CY-60.5;const a=ox,z0=oz,e=ox+84,f=ox+130,z1=oz+40,F=-6;
   for(const q of [[-90,60.5,a+90,50],[f,60.5,90-f,50],[a,z1,130,110.5-z1],[a,60.5,130,1],[e,z0,46,40]])k.box(q[0],q[1],q[2],q[3],-.8,.8,M.turf);
   k.box(a,z0,84,40,F-.6,.6,M.maple);k.box(a,z0,84,.5,F,7,M.room);k.box(a,z1-.5,84,.5,F,7,M.room);k.box(a,z0,.5,40,F,7,M.room);k.box(e-.5,z0,.5,40,F,7,M.wood);
   k.panel('x',z0+.7,a,0,84,20,[p=>RC(p,3,81,12.4,18.6)],M.rammed,1.4);k.panel('x',z0+1.6,a,0,84,20,[p=>RC(p,3,81,12.4,18.6)],M.room,.3);k.box(a+3,z0+.6,78,.1,12.4,6.2,M.glass);for(let i=0;i<=13;i++)k.box(a+3+i*5.97,z0+.4,.3,.5,12.4,6.2,M.dark);
   k.box(a,z1-1.4,84,1.4,0,20,M.rammed);k.box(a,z1-1.7,84,.3,0,20,M.room);k.box(a,z0,1.4,40,0,20,M.rammed);k.box(a+1.4,z0+1.5,.3,37,0,20,M.room);
   k.box(e-.6,z0,.9,40,12,8,M.rammed);k.box(e-.8,z0+1.5,.2,37,12,8,M.wood);k.box(e-.4,z0,.8,1.4,0,12,M.rammed);k.box(e-.3,z0+26,.6,14,1,11,M.room);k.box(e-.2,z0+1.4,.14,24.6,1,11,M.clear);for(let i=0;i<=4;i++)k.box(e-.3,z0+1.4+i*6.07,.35,.3,1,11,M.dark);
   k.box(e,z0,46,40,0,1,M.lime);for(let i=0;i<7;i++)k.box(e-1.4-i*1.1,z0+22,1.1,3.6,F,6.4-i*.95,M.lime);
   for(let i=1;i<7;i++){k.box(a+i*12-.5,z0+1.6,1,36.8,17.6,2.4,M.wood);if(i<7)k.box(a+i*12-6.2,z0+3,.3,34,19.6,.2,M.lamp)}k.box(a+77.8,z0+3,.3,34,19.6,.2,M.lamp);
   // badminton: 44 x 20 ft
   {const cx=a+42,cz=z0+14,l=(x,z,w,d)=>k.box(cx+x,cz+z,w,d,F,.03,M.white),t=.16;k.box(cx-27,cz-12.6,54,25.2,F,.015,M.baize);for(const z of [-10,-8.5,8.5-t,10-t])l(-22,z,44,t);for(const x of [-22,-19.5,-6.5,6.5-t,19.5-t,22-t])l(x,-10,t,20);l(-22,-t/2,15.5,t);l(6.5,-t/2,15.5,t);
    for(const z of [-10.1,10])k.cyl(cx,cz+z,.09,.12,F,5.1,M.dark,10);k.box(cx-.04,cz-10,.08,20,F+2.5,2.5,M.net);k.box(cx-.07,cz-10,.14,20,F+4.9,.16,M.white)}
   // cricket: one 12 ft lane with a 66 ft pitch
   {const c0=z0+27.6,cz=z0+33.4;k.box(a+3,cz-4.6,78,9.2,F,.05,M.baize);k.box(a+2,c0,80,.06,F,15,M.net);k.box(a+2,c0-.05,80,.16,F+15,.16,M.dark);for(let i=0;i<=8;i++)k.box(a+2+i*10,c0-.03,.1,.1,F,15,M.dark);
    for(const x of [a+9,a+75]){for(const s of [-.36,0,.36])k.cyl(x,cz+s,.06,.06,F,2.35,M.wood,8);const u=x<a+40?4:-4;k.box(x+u,cz-4.3,.16,8.6,F+.05,.02,M.white);k.box(x,cz-4.3,.16,8.6,F+.05,.02,M.white)}}
   for(let i=0;i<9;i++)k.box(a+1.8,z0+27+i*.12,.5,.5,F+.2,14.6,M.linen);
   floor('club');k.box(ox+127.7,oz+23.5,.12,13,3.2,6.8,M.screen);k.box(ox+127.85,oz+22,.1,16.4,1,11,M.dark);k.box(ox+100.4,oz+38,27.5,.3,1,11,M.wood);k.box(ox+103,oz+20.4,25,.3,1,11,M.wood);
   // planted roofs
   const roof=(x0,x1,y,E)=>{const c=z0-3.4,d=z1+.8,b=x1+E,H=3.4;k.box(x0,c,b-x0,d-c,y,1.4,M.room);k.box(x0+1,c+1,b-x0-2,d-c-2,y+1.4,.1,M.deck);k.box(x0-.3,c-.3,b-x0+.6,1.2,y-.3,H,M.rammed);k.box(x0-.3,d-.9,b-x0+.6,1.2,y-.3,H,M.rammed);k.box(b-.9,c-.3,1.2,d-c+.6,y-.3,H,M.rammed);k.box(x0-.3,c,1.2,d-c,y-.3,H,M.rammed);k.box(x0+.8,c+.8,b-x0-1.6,4.2,y+1.4,1.2,M.soil);k.box(b-5,c+.8,4.2,d-c-1.6,y+1.4,1.2,M.soil);
    const T=y+2.9,put=(x,z,ex,ez)=>{k.puff(x,T+.8,z,1.5+rnd()*1.1,130,G[rnd()*5|0],.75,.5);if(rnd()<.6){const n=1.3+rnd()*2.8;k.puff(x+ex*2.9,T-n*.45,z+ez*2.9,.62,80,G[rnd()*5|0],n*.8+.4,.34)}};for(let x=x0+2;x<b-2;x+=1.9)put(x+rnd(),c+2.6,0,-1);for(let z=c+5;z<d-1;z+=1.9)put(b-2.6,z+rnd(),1,0);
    for(let i=0;i<8;i++)for(let j=0;j<2;j++)if(x0<e-1&&i<7)k.box(x0+8+i*10,c+14+j*13,8,6,y+2.1,.2,M.dark)};
   roof(a-.8,e-1.2,20,1.4);roof(e+.6,f,12,4.4);
   // covered walk, paths and planting between the two buildings
   k.box(hx+58,hz+54.6,5.6,z0-hz-54.6,.0,.5,M.deck);k.box(hx+58,z0-3.4,ox+92-hx-58,3.4,0,.5,M.deck);k.box(hx+57.4,hz+55.8,6.8,z0-hz-58,10.4,.5,M.wood);for(const z of [hz+57,z0-4.4])for(const x of [hx+57.8,hx+63.4])k.box(x,z,.35,.35,.4,10,M.dark);
   k.box(f+1,z0-4,30,8,0,.35,M.deck);k.box(f,z0,5,20,0,1,M.lime);
   for(let i=0;i<46;i++){const x=hx+rnd()*104;if(Math.abs(x-hx-61)>5)k.puff(x,1.2,hz+57+rnd()*5,1.2+rnd(),85,G[rnd()*5|0],.9,.6)}for(let i=0;i<30;i++)k.puff(a+rnd()*130,1.1,z1+3+rnd()*2,1.3,70,G[rnd()*5|0],.9,.6);
   for(const [x,z] of [[hx+20,hz+60],[hx+86,hz+60],[64,99]])k.tree(x,z,.6,['#566f3c','#66803f','#46602f']);for(let i=0;i<14;i++)k.puff(63+rnd()*18,1.2,72+rnd()*30,1.4,80,G[rnd()*5|0],.9,.6);
   ox=hx;oz=hz}
  return{lights:[[-11,11,6,1.6],[-41,11,6,1.2],[-32,24,10,1.3],[-28,36,40,1.2]],lawn:(x,z)=>x>-86&&x<86&&z>-56&&!(x>-25&&x<39&&z<-19)&&!(x>ox-3&&x<ox+107&&z>oz-2)&&!(x>ox+14&&x<ox+92&&z>-27&&z<oz)&&!(x>29&&z>12)}
 }});
