{
const X=60,Z=29.5; // plan corner offset: the plan's own feet to plot-centred feet
VILLAS.push({id:'peacock',seed:23,name:'Peacock Courtyard',font:"'Rozha One',Georgia,serif",accent:'#ffc246',ground:'#00454d',
 line:'Three giant Deccani arches, a tiled vault and a courtyard open to the sky.',
 facts:[['12,000 sq ft','built-up area'],['5','bedroom suites'],['₹13.7 cr','estimated, land not included']],plan:'plans/peacock/index.html',
 path:[[[150,46,-88],[4,14,0],.02],[[118,10,5.5],[46,18,5.5],.12],[[66,8.5,5.5],[30,14,5.5],.2],[[33,9,5.5],[-10,9.4,5.5],.27],[[8,9,5.5],[-12,10,5.5],.33],[[-3.8,15,9.8],[-12,26,4],.4],[[2,48,14],[-50,40,5],.55],[[26,24,-84],[-14,14,-14],.66],[[-37,5,-47.5],[24,15,-31],.8],[[70,18,-62],[10,20,0],.9],[[165,46,-70],[-4,30,0],1]],
 chapters:[{at:0,title:'Peacock Courtyard',text:'Sunrise over a fifty-cent estate in Hyderabad. The house faces east to meet it.'},{at:1.6,title:'The great entrance',text:'Pearl, peacock tile and rani pink, one arch inside another. A strip of water leads you in.'},{at:4,title:'The courtyard',text:'Straight ahead from the front door: a flowering tree, a teal pool and the open sky.'},{at:6,title:'The peacock vault',text:'The roof pavilion is a gym by day and a party room by night.'},{at:7.9,title:'The pool wall',text:'Two storeys of arches light up along fifty feet of water.'},{at:10,title:'Then the night begins',text:'Lamps in every arch, lanterns over the garden.'}],
 build(k,M,{arch,rect,rnd}){
  const plan=FLOORS,rc=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
  const fur={pink:M.cloth,teal:M.teal,gold:M.gold,wood:M.wood,brass:M.brass,white:M.white};
  const H=k.group(-X,-Z);k.g=H;const base={ground:3,first:16,roof:28.6};
  const strip=(w,y,h,t,m)=>w.ax==='x'?k.box(w.a,w.at-t/2,w.b-w.a,t,y,h,m):k.box(w.at-t/2,w.a,t,w.b-w.a,y,h,m);
  for(const f of ['ground','first','roof']){const F=plan[f],y=base[f],h=f==='roof'?10:F.h-.6;
   for(const r of F.rooms)if(r.c!=='void'){if(r.id==='court')for(const q of [[r.x,r.y,24,4],[r.x,r.y+16,24,4],[r.x,r.y+4,4,12],[r.x+20,r.y+4,4,12]])k.box(...q,y,.12,M.marble);else k.box(r.x,r.y,r.w,r.h,y,.12,r.c==='bed'?M.wood:M.marble)}
   for(const [x,z,w,d,hh,c] of FURN[f]){k.box(x,z,w,d,y+.4,hh-.3,fur[c]);if(hh===2.6)k.box(x,z,w>d?w:.9,w>d?.9:d,y+2,1.6,fur[c])}
   for(const w of walls(F)){const L=w.b-w.a,n=Math.max(1,Math.round(L/10)),b=L/n,P=(ho,m,t)=>k.panel(w.ax==='x'?'x':'z',w.at,w.a,y,L,h,ho,m,t);
    if(w.kind==='rail'){strip(w,y+3,.25,.35,M.brass);strip(w,y,3,.12,M.glass);continue}
    if(w.kind==='wall'){P([],M.inner,.6);continue}
    if(w.kind==='door'){const o=Math.min(2,L/2-.8);P([p=>rect(p,L/2-o,L/2+o,.1,8)],M.inner,.6);continue}
    if(w.kind==='open'){const c=w.ax==='y'&&L===20?1:n,bb=L/c;P([...Array(c)].map((_,i)=>p=>arch(p,i*bb+(c===1?3:.7),(i+1)*bb-(c===1?3:.7),.1,h*.55,h-1)),M.pearl,.9);if(c===1)P([p=>arch(p,2.6,17.4,.05,h*.55,h-.6),],M.brass,.3).scale.set(1,1,1);continue}
    const win=w.room.win;
    if(win==='main'&&w.side==='e'){P([p=>arch(p,5,15,.1,7,11.2)],M.peacock,1);for(const z of [w.a+4.4,w.a+15.2])k.box(w.at+.3,z,4.6,.4,y,9,M.brass);continue}
    const ho=[...Array(n)].map((_,i)=>p=>{const a=i*b+b*.17,c=(i+1)*b-b*.17;win==='bath'?rect(p,a,c,6.5,9.5):win==='tall'&&f==='ground'?rect(p,a,c,.1,h-.05):win==='tall'?arch(p,a,c,.05,h*.45,h-1.2):arch(p,a,c,1.4,h*.52,h-1.6)});
    P(ho,M.pearl,1.1);strip(w,y+.2,h-1.5,.14,M.glass);
    if(win!=='bath')for(let i=0;i<n;i++){const m=w.a+(i+.5)*b;w.ax==='x'?k.box(m-.12,w.at-.12,.24,.24,y,h-2,M.brass):k.box(w.at-.12,m-.12,.24,.24,y,h-2,M.brass)}
    if(win==='jali'){const o=k.panel(w.ax==='x'?'x':'z',w.at+(w.ax==='x'?1.5:1.7),w.a+.5,y+.5,L-1,h-1,[],M.jali,.12)}}
   if(f!=='roof'){for(let i=0;i<10;i++){k.box(31,27+i*1.3,3.4,1.3,y,(i+1)*F.h/20,M.marble);k.box(34.6,38.7-i*1.3,3,1.3,y+F.h/2+i*F.h/20,F.h/20,M.marble)}k.box(31,40,6.6,3.6,y+F.h/2-.6,.6,M.marble);k.box(23,37,6,6.5,y,h-1,M.glass)}}
  k.poly(rc(-1,-1,98,72),[rc(42,29,16,12)],0,3,M.marble);k.box(42,29,16,12,2,.6,M.still);k.box(46,32,8,6,1.5,1.7,M.peacock);for(const q of [[41.4,28.4,17.2,.8],[41.4,40.8,17.2,.8],[41.4,28.4,.8,13.2],[57.8,28.4,.8,13.2]])k.box(...q,2.2,1.1,M.brass);
  k.cyl(50,35,.4,.7,3,9,M.trunk,8);for(let i=0;i<6;i++)k.leaves.push([50+(rnd()-.5)*7-X,14+rnd()*5,35+(rnd()-.5)*5-Z,2.6,220,i%3?'#d8447e':'#6a9a4a',.8,.5]);
  k.poly(rc(-2.5,-2.5,101,75),[rc(42,29,16,12),rc(22.5,.5,39,24)],15.4,.6,M.pearl);k.poly(rc(-2.7,-2.7,101.4,75.4),[rc(-2.4,-2.4,100.8,74.8)],15.5,.4,M.brass);
  for(const q of [[42,29,16,.2],[42,41,16,.2],[42,29,.2,12],[58,29,.2,12]]){k.box(...q,16,3,M.jali);k.box(...q,19,.3,M.brass)}
  const L=[[-3,-3],[62.6,-3],[62.6,24.4],[99,24.4],[99,73],[-3,73]];k.poly(L,[rc(42,29,16,12)],28,.7,M.pearl);k.poly([[-3.2,-3.2],[62.8,-3.2],[62.8,24.2],[99.2,24.2],[99.2,73.2],[-3.2,73.2]],[L],28.15,.4,M.brass);
  const par=[[-1,-1],[61,-1],[61,26],[97,26],[97,71],[-1,71]];k.poly(par,[par.map(([x,y])=>[x<30?x+.8:x-.8,y===26||y<30?y+.8:y-.8])],28.7,3,M.pearl);
  for(let x=2;x<60;x+=6)k.box(x,-1.4,1.2,1.2,31.7,1.8,M.brass);for(let z=28;z<70;z+=6)k.box(96.2,z,1.2,1.2,31.7,1.8,M.brass);
  { const s=new THREE.Shape(),A=(p,r,t)=>{p.moveTo(-r,0);p.quadraticCurveTo(-r,t*.72,0,t);p.quadraticCurveTo(r,t*.72,r,0)};A(s,12,10);s.lineTo(10.6,0);s.quadraticCurveTo(10.6,6.4,0,8.8);s.quadraticCurveTo(-10.6,6.4,-10.6,0);s.lineTo(-12,0);
    const v=k.add(new THREE.ExtrudeGeometry(s,{depth:42,bevelEnabled:false,curveSegments:30}),M.peacock,-2,38.6,35);v.rotation.y=Math.PI/2;
    for(const x of [-2.4,8,18.4,28.8,39.6]){const r=k.add(new THREE.ExtrudeGeometry(s,{depth:.7,bevelEnabled:false,curveSegments:30}),M.brass,x,38.7,35);r.rotation.y=Math.PI/2;r.scale.set(1.04,1.05,1)}
    const q=new THREE.Shape();A(q,10.6,8.8);const p=k.add(new THREE.ExtrudeGeometry(q,{depth:.15,bevelEnabled:false}),M.glass,38.6,38.6,35);p.rotation.y=Math.PI/2;
    for(const x of [-2,19,40])k.lathe([[.05,4],[.25,2.6],[.8,2],[.3,1.4],[1,.7],[.2,0]],M.brass,x,48.6,35,14)}
  for(const [x,w,h,o,m] of [[106,30,36,18,M.pearl],[103,26,32,15,M.peacock],[100,22,29,12.5,M.pink]]){k.panel('z',x,35-w/2,0,w,h,[p=>arch(p,(w-o)/2,(w+o)/2,.1,h*.48,h-6)],m,3);k.panel('z',x+1.55,35-o/2-.5,0,o+1,h-5.3,[p=>arch(p,.5,o+.5,.1,h*.48,h-6.05)],M.brass,.25)}
  k.panel('z',107.7,25,0,20,31.6,[p=>arch(p,1.05,18.95,.1,17.28,30.05)],M.peacock,.3);
  k.box(104.4,19.6,3.4,30.8,36,.8,M.brass);for(const z of [20.5,48])for(let y=3;y<33;y+=6)k.box(107.4,z,.3,1.6,y,3.6,M.peacock);
  for(let i=0;i<4;i++)k.box(97,27-i,12+i*1.4,16+i*2,0,3-i*.75,M.marble);
  for(const [a,n] of [[-1,2],[51.5,2]])k.panel('z',101,a,0,19.5,15.4,[...Array(n)].map((_,i)=>p=>arch(p,i*9.7+1.2,i*9.7+8.9,.1,8,13.6)),M.pearl,1.2);
  k.cyl(103,35,.05,.05,19,6,M.brass,6);k.lathe([[.1,0],[1.5,.9],[1.7,2.2],[1,3.4],[.2,3.8]],M.lamp,103,15.4,35,12);
  // garden, in the same coordinates as the plot plan
  k.g=k.group(-90,-60.5);const g=k.g;
  k.box(134,53,46,26,0,.15,M.pave);k.box(142,63,32,6,.1,.4,M.brass);k.box(142.4,63.4,31.2,5.2,.12,.42,M.still);k.box(134,94,46,23,0,.14,M.pave);
  k.poly(rc(52,3,70,27),[rc(60,7,50,14)],0,.45,M.pave);k.poly(rc(59,6,52,16),[rc(60,7,50,14)],0,.7,M.peacock);
  for(let i=0;i<4;i++){k.box(64+i*11,24,3,5.5,.9,.4,M.wood);k.box(64+i*11,24,3,5.5,1.3,.5,M.white);k.box(64+i*11,24,3,1.6,1.8,.7,M.cloth)}
  k.box(5,36,17,26,0,10,M.pearl);k.box(4,35,19,28,10,.7,M.pearl);
  for(const x of [138,154,170])for(const z of [97,115])k.box(x,z,.9,.9,0,9.5,M.brass);k.box(136,95,37,22.5,9.5,.6,M.pearl);
  for(const [z,c] of [[98,M.charcoal],[107,M.white]]){k.box(146,z,15,6,1.2,1.9,c);k.box(149,z+.5,8,5,3.1,1.6,M.glass);for(const x of [149,157.5])for(const q of [z+.2,z+5.8]){const w=k.add(new THREE.CylinderGeometry(1.25,1.25,.8,20),M.charcoal,x,1.25,q);w.rotation.x=Math.PI/2}}
  const bw=(x,z,w,d)=>{k.box(x,z,w,d,0,5,M.pearl);k.box(x-.2,z-.2,w+.4,d+.4,5,.35,M.brass)};bw(0,0,180,1);bw(0,120,180,1);bw(0,0,1,121);bw(179,0,1,53);bw(179,79,1,17);bw(179,114,1,7);
  for(const z of [52,79,95,114]){k.box(177.8,z-1,3,3,0,9,M.peacock);k.box(177.5,z-1.3,3.6,3.6,9,.5,M.brass);k.box(178.3,z-.5,2,2,9.5,2,M.lamp)}
  for(const z of [56,76])for(let x=140;x<178;x+=9)k.lampPost(x,z,2.6);for(let x=58;x<118;x+=14)k.lampPost(x,5,2);
  k.g=k.root;const P=(x,z)=>[x-90,z-60.5];
  for(let x=8;x<130;x+=8)k.cypress(...P(x,116.5),19+rnd()*6);for(let z=70;z<112;z+=8)k.cypress(...P(5,z),19+rnd()*4);for(let x=6;x<42;x+=8)k.cypress(...P(x,5),18+rnd()*4);
  k.tree(...P(160,26),1.35,['#e2512b','#d13a1f','#6d9440']);k.tree(...P(140,13),1,['#5f8f3e','#7aa64c']);k.tree(...P(164,87),.75,['#e2512b','#6d9440']);k.tree(...P(17,88),1.1,['#5f8f3e','#46772f']);
  for(let z=5;z<50;z+=4)k.shrub(...P(175.5,z),2.2,z%3?'#d53f83':'#5f8f3e');for(const z of [51,81])for(let x=140;x<177;x+=4)k.shrub(...P(x,z),1.6,x%3?'#d53f83':'#f08fb4');for(let x=32;x<126;x+=5)k.shrub(...P(x,103),1.7,x%2?'#6d9440':'#eeeadf');
  k.mirror(...P(85,14),50,14,.55,'#024650');
  const inR=(x,z,a,b,w,d)=>x>a&&x<a+w&&z>b&&z<b+d;
  return{lights:[[46,14,5.5,2.4],[-10,11,5.5,1.6],[-18,14,-16,2],[20,9,-10,1.4]],lawn:(x,z)=>{const a=x+90,b=z+60.5;return !(inR(a,b,27,28,112,78)||inR(a,b,134,53,46,26)||inR(a,b,134,94,46,23)||inR(a,b,52,3,70,27)||inR(a,b,4,35,19,28))}}
 }});
}
