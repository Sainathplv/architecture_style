VILLAS.push({id:'boulder',seed:77,name:'Boulder House',font:"'Yatra One',Georgia,serif",accent:'#ffb27a',ground:'#5a2413',
 line:'Seven clay domes gathered among Hyderabad’s ancient granite.',
 facts:[['9,000 sq ft','target area'],['4','bedroom suites'],['₹11.6 cr','estimated, land not included']],
 path:[[[136,46,76],[0,13,0],.0],[[108,9,34],[24,14,2],.12],[[70,10,14],[20,14,0],.24],[[50,17,-30],[0,18,-2],.36],[[4,44,-58],[-6,14,0],.5],[[-15,12.5,-47],[22,4,-42],.62],[[-68,26,-46],[-4,16,2],.72],[[-44,30,66],[-2,16,0],.82],[[58,12,50],[0,18,0],.92],[[140,38,62],[0,24,0],1]],
 chapters:[{at:0,title:'Boulder House',text:'The rocks were here first. The house settles between them and takes their curves.'},{at:2,title:'The great dome',text:'One round room for the whole family, under a ceiling pierced with stars.'},{at:4,title:'Seven rooms, seven domes',text:'Every bedroom is its own small house. Thick clay walls keep out the afternoon heat.'},{at:5,title:'The rock pool',text:'Water falls between two boulders into a pool with no straight edge.'},{at:9,title:'Stars, inside and out',text:'After dark, each dome glows through hundreds of tiny openings.'}],
 build(k,M,{arch,T,rnd}){
  const drum=(x,z,r,h,m,open=[],y=0)=>{ // many-sided wall, arches where wanted, dome on top
   const n=r>15?20:14,w=2*r*Math.tan(Math.PI/n)+.12;const s0=k.g;const g=k.group(x,z);k.g=g;
   for(let i=0;i<n;i++){const a=i/n*Math.PI*2,o=open.includes(i),e=!o&&i%2===0,holes=o?[p=>arch(p,.9,w-.9,.1,h*.5,h-2.2)]:e?[p=>arch(p,w*.32,w*.68,h*.34,h*.55,h*.78)]:[];
     const q=k.panel('z',0,0,y,w,h,holes,m,1.6);q.geometry.translate(-w/2,0,0);q.rotation.y=-Math.PI/2-a;q.position.set(Math.cos(a)*r,y,Math.sin(a)*r);
     if(holes.length){const v=k.box(-.1,-w*.36,.2,w*.72,y+.4,h-2.6,M.glass);v.geometry.translate(0,0,0);v.position.set(Math.cos(a)*(r-.2),y+(h-2)/2,Math.sin(a)*(r-.2));v.rotation.y=-a}}
   k.cyl(0,0,r-.5,r-.5,y,.8,M.marble,40);
   k.lathe([[r+1.5,h-.5],[r+1.7,h+.2],[r+1.2,h+.8],[r*.99,h+.8]],m,0,y,0);
   const H=r*.86,pr=[];for(let i=0;i<=26;i++){const t=i/26;pr.push([Math.max(.04,(r+.2)*Math.pow(Math.cos(t*Math.PI/2),.86)),H*Math.sin(t*Math.PI/2)*(1+.1*t*t)])}
   k.lathe(pr,m,0,y+h+.6,0,64);const top=y+h+.6+H*1.1;k.lathe([[.05,3.4],[.2,2.2],[.7,1.6],[.25,1],[.9,.4],[1.2,-.4]],M.brass,0,top,0,16);
   for(let q=2;q<21;q+=2){const [pr0,py]=pr[q],[p1,y1]=pr[q+1],c=Math.max(5,Math.round(pr0*2.1)),tilt=Math.atan2(pr0-p1,y1-py);for(let i=0;i<c;i++){const a=(i+(q%4?.5:0))/c*Math.PI*2,s=k.add(new T.CylinderGeometry(q%4?.24:.34,.24,.3,8),M.star,Math.cos(a)*pr0,y+h+.6+py,Math.sin(a)*pr0);s.rotation.set(0,-a,0);s.rotateZ(-(Math.PI/2-tilt))}}
   k.g=s0};
  // plinth terraces
  k.cyl(2,0,46,48,0,1.2,M.pave,72);k.cyl(0,0,25,26.5,1.2,1,M.pave,60);
  drum(0,0,21,19,M.clay,[0,1,19,5,10,15],1.8);
  const small=[[31,-19,11,11.5,[0,13,4]],[34,16,10,11,[0,1,12]],[4,33,11.5,12,[3,0]],[-28,25,12,12.5,[5,3]],[-37,-5,12.5,13,[7,5]],[-21,-31,11.5,12,[10,11,3]]];
  small.forEach(([x,z,r,h,o],i)=>drum(x,z,r,h,i%2?M.clay:M.claylight,o,1));
  // porch on the great dome
  for(const [x,w,h,m] of [[25,15,20,M.claylight],[23.6,12,17.4,M.indigo]])k.panel('z',x,-w/2,1,w,h,[p=>arch(p,1.8,w-1.8,.1,h*.5,h-2.6)],m,2.2);
  // curved garden walls linking the domes
  const cw=(r,a,b,h,m)=>{const n=26;for(let i=0;i<n;i++){const t=a+(b-a)*i/n,q=k.box(-.6,-r*(b-a)/n/2-.1,1.2,r*(b-a)/n+.2,0,h+1.3*Math.sin(i/n*9),m);q.position.x=Math.cos(t)*r;q.position.z=Math.sin(t)*r;q.rotation.y=-t}};
  cw(45,.75,1.35,6,M.clay);cw(47,2.6,3.05,6,M.claylight);cw(46,3.45,3.95,7,M.clay);
  // boulders, balanced as they are across the Deccan
  for(const b of [[52,5,-34,12,8,9],[58,14.5,-33,8,5.5,7],[42,4,-44,8,6,7],[16,4,-50,9,6,6],[20,12,-51,5.5,4.5,5],[-50,6,-34,12,9,10],[-55,18,-34,8,6.5,7],[-52,5,18,10,7,9],[-60,4,34,9,6,10],[-55,13,22,6,5,6],[52,4,38,9,6,8],[60,3,30,5,4,5],[55,11,38,5.5,4.5,5],[22,3,46,7,5,5],[72,3,-22,5,3.6,5],[76,2,24,4,3,4],[-14,3,47,6,4,5]])k.boulder(...b);
  // rock pool with falls
  const s=new T.Shape();for(let i=0;i<=60;i++){const a=i/60*Math.PI*2,r=1+.13*Math.sin(3*a+1)+.08*Math.cos(5*a),x=Math.cos(a)*22*r,y=Math.sin(a)*8.5*r;i?s.lineTo(x,y):s.moveTo(x,y)}
  const pts=[...s.getPoints()].map(p=>[p.x+10,-p.y-42]);k.poly(pts.map(([x,z])=>[10+(x-10)*1.08,-42+(z+42)*1.18]),[pts],0,1.9,M.pave);k.mirror(10,-42,44,17,1.6,'#04525a',new T.ShapeGeometry(s,40));
  for(let i=0;i<6;i++)k.box(16.6+i*.6,-43.9-(i%2)*.3,.45,.3,1.6,8.5+(i%3),M.white);for(let i=6;i<14;i++){const a=i/14*6.283;if(i<8)continue;k.boulder(10+Math.cos(a)*25,.9,-42+Math.sin(a)*11.4,2+rnd(),1.2,1.8)}
  // winding path, wall, planting
  for(let i=0;i<17;i++){const t=i/16,x=88-t*58,z=26*Math.sin(t*3.14)*(1-t*.3)+4*(1-t);k.cyl(x,z,3.6,3.6,0,.45,M.pave,18);if(i%2)k.lampPost(x,z+5.2,2)}
  for(let i=0;i<44;i++){const x=-88+i*4.1;for(const z of [-59,58.5])k.boulder(x,1,z,2.6,1.9+rnd(),1.7)}for(let i=0;i<29;i++){k.boulder(-88.5,1,-58+i*4.1,1.7,2+rnd(),2.6);const z=-58+i*4.1;if(Math.abs(z-4)>8)k.boulder(88.5,1,z,1.7,2+rnd(),2.6)}
  k.tree(68,-44,1.3,['#e2512b','#d13a1f','#6d9440']);k.tree(66,46,1.15,['#e7b32c','#d99a1c','#7a9a40']);k.tree(-72,-46,1.3,['#5f8f3e','#46772f']);k.tree(-74,8,1.2,['#5f8f3e','#7aa64c']);k.tree(-30,50,1,['#e7b32c','#6d9440']);
  for(const [x,z,h] of [[40,-52,24],[-20,-54,27],[-68,46,25],[78,-50,22]])k.palm(x,z,h);
  for(let i=0;i<70;i++){const a=rnd()*6.283,r=49+rnd()*9;k.shrub(Math.cos(a)*r*1.15,Math.sin(a)*r*.98>-34?Math.sin(a)*r*.98:52,1.2+rnd()*1.2,['#d9772f','#e6b93a','#7a9a4a','#a9b36a'][i%4])}
  return{lights:[[28,9,0,2.4],[0,12,0,2.4],[4,6,-36,1.6],[36,7,-4,1.4]],lawn:(x,z)=>Math.hypot(x-2,z)>48&&!(Math.hypot((x-10)/27,(z+42)/12)<1)}
 }});
