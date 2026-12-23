VILLAS.push({id:'moonstone',seed:41,name:'Moon Gate',font:"'Jost',system-ui,sans-serif",accent:'#f3d9b1',ground:'#1f2326',
 line:'A calm modern house behind one perfect circle, doubled by still water.',
 facts:[['10,500 sq ft','target area'],['4','bedroom suites'],['₹12.3 cr','estimated, land not included']],
 path:[[[152,30,60],[30,11,0],.58],[[128,7,16],[44,12,0],.66],[[92,6,0],[40,11.5,0],.72],[[50,8,0],[0,10,0],.78],[[27,8,9],[-16,12,-3],.83],[[24,44,8],[-50,26,-14],.84],[[-66,34,-34],[4,20,-26],.85],[[-43,6,-53.5],[12,18.5,-48],.87],[[52,15,-80],[0,15,-38],.93],[[138,15,0],[40,17,0],1]],
 chapters:[{at:0,title:'Moon Gate',text:'Golden hour on stone the colour of warm sand. From the road you see one wall and one circle.'},{at:2,title:'The circle',text:'Half is built and half is reflected. You walk through it on stones set in the water.'},{at:4,title:'The quiet court',text:'Glass rooms on three sides, one old olive tree, no corridors.'},{at:7,title:'The long bridge',text:'Bedrooms float across the house in a bronze-screened bar, reaching out over the lap pool.'},{at:9,title:'Moonrise',text:'At night the wall goes dark and the circle stays lit.'}],
 build(k,M,{rect,T}){
  // front wall with the moon gate
  const R=13,cy=9;k.panel('z',46,-46,0,92,27,[p=>{const a=Math.asin((cy-.2)/R);p.absarc(46,cy,R,-a,Math.PI+a,false)}],M.travertine,3);
  const ring=new T.TorusGeometry(R+.05,.32,12,96);const o=k.add(ring,M.bronze,47.55,cy,0);o.rotation.y=Math.PI/2;const o2=k.add(new T.TorusGeometry(R-.12,.13,8,96),M.lamp,46,cy,0);o2.rotation.y=Math.PI/2;
  k.poly([[-46,-46],[48,-46],[48,46],[-46,46]],[],-.4,1.4,M.travertine);
  // side wings: glass to the court, stone outside
  for(const s of [-1,1]){const z0=s<0?-45:17,out=s<0?-45:44;
   k.box(-40,out,84,1,1,12,M.travertine);k.box(-41,z0-1,86,30,13,1.2,M.chalk);k.box(-40,s<0?-17.2:17,84,.2,1,12,M.glass);
   for(let x=-40;x<=44;x+=7)k.box(x-.15,s<0?-17.5:17.2,.3,.3,1,12,M.bronze);k.box(-40,z0,.8,28,1,12,M.travertine);k.box(-40,z0,84,28,1,.12,M.wood);
   for(const x of [-20,8])k.box(x,z0,.5,28,1,12,M.chalk);k.box(-41,s<0?-17.3:16.3,86,1,12.7,.25,M.lamp);
   k.box(16,z0+8,11,3.6,1.4,2,M.cream);k.box(16,z0+8,11,1,3,1.4,M.cream);k.box(18,z0+14,7,3.5,1.3,1.1,M.wood);k.box(16,z0+19,11,3.6,1.4,2,M.cream);
   k.box(-12,z0+11,13,5,3.2,.4,M.wood);k.box(-11,z0+12,.6,3,1,2.4,M.bronze);k.box(-.6,z0+12,.6,3,1,2.4,M.bronze);k.box(-34,z0+9,8,9,1.4,2,M.white)}
  // great hall at the west end of the court
  k.box(-46,-17,1,34,1,24,M.travertine);k.box(-47,-18,30,36,25,1.3,M.chalk);k.box(-17.4,-17,.2,34,1,24,M.glass);for(let z=-17;z<=17;z+=5.66)k.box(-17.7,z-.15,.4,.4,1,24,M.bronze);k.box(-46,-17,29,34,1,.12,M.marble);
  for(const z of [-17,16.6])k.box(-46,z,29,.4,14,11,M.glass);for(let i=0;i<14;i++)k.box(-44+i*1.5,9,1.4,5,1.6+i*.86,.3,M.wood);
  for(let i=0;i<9;i++){const a=i*.7;k.cyl(-31+Math.cos(a)*5,-3+Math.sin(a)*5,.04,.04,14+i,11-i,M.bronze,5);k.add(new T.SphereGeometry(.8,16,12),M.lamp,-31+Math.cos(a)*5,14+i*.95,-3+Math.sin(a)*5)}
  k.box(-36,-8,12,4,1.4,2,M.cream);k.box(-36,2,12,4,1.4,2,M.cream);k.box(-33,-3,6,3.5,1.3,1.2,M.charcoal);
  // the long bridge
  k.box(-12,-57,24,103,14.3,1.2,M.chalk);k.box(-12,-57,24,103,26,1.2,M.chalk);k.box(-12.4,-57.4,24.8,103.8,27.2,.5,M.bronze);
  k.box(-11,-56,22,.2,15.5,10.5,M.glass);k.box(-11,-56,.2,101,15.5,10.5,M.glass);k.box(10.8,-56,.2,101,15.5,10.5,M.glass);k.box(-11,45,22,.8,15.5,10.5,M.travertine);
  for(let z=-56;z<45;z+=1.5)if(!(z>-7&&z<7))for(const x of [-12,11.7])k.box(x,z,.35,.35,15.5,10.5,M.bronze);
  for(const z of [-34,-10,10,30])k.box(-11,z,22,.5,15.5,10.5,M.chalk);k.box(-4,-50,8,8,15.8,2,M.white);k.box(-10,-57,20,.2,14.4,.25,M.lamp);
  for(let i=0;i<5;i++)for(let j=0;j<2;j++)k.box(-9+j*9.5,-30+i*13,8,11,28.1,.3,M.charcoal);
  // water, stepping stones, court
  k.poly([[49,-47],[91,-47],[91,47],[49,47]],[[[51,-44],[84,-44],[84,44],[51,44]]],0,.9,M.travertine);k.mirror(67.5,0,33,88,.55,'#050b0e');
  for(let i=0;i<8;i++)k.box(50.5+i*4.2,-3,3.5,6,.3,.75,M.travertine);k.box(84,-6,8,12,.1,.85,M.travertine);
  k.cyl(20,-5,7,7,1,.5,M.charcoal,48);k.leaves.push([20,3,-5,5.5,300,'#7d8c66',.18,.4]);{const s=1.05;k.cyl(20,-5,.7,1.1,1,9,M.trunk,9);for(let i=0;i<8;i++)k.puff(20+Math.cos(i*2.4)*4.6,12+(i%3)*2,-5+Math.sin(i*2.4)*4.6,3.5,260,i%2?'#8d9c72':'#75875c',.75,.5)}
  k.box(32,8,8,2.6,1.6,.5,M.wood);
  k.poly([[-50,-59],[34,-59],[34,-46],[-50,-46]],[[[-46,-57.5],[30,-57.5],[30,-48],[-46,-48]]],0,.8,M.travertine);k.box(-46,-57.5,76,9.5,.1,.45,M.still);
  // edges and planting
  for(const q of [[-90,-60.5,180,1],[-90,59.5,180,1],[-90,-60.5,1,121],[89,-60.5,1,18],[89,14,1,30],[89,56,1,4]])k.box(...q,0,q[0]===89?2.2:6,M.travertine);
  k.box(52,49,37,8,0,.15,M.slate);k.box(62,49.5,15,6,1.2,1.9,M.charcoal);k.box(65,50,8,5,3.1,1.5,M.glass);
  for(const [x,z,h] of [[82,-54,26],[70,-55,31],[-58,-50,30],[-66,-38,25],[-62,40,29],[-74,52,24],[30,54,27],[-20,54,30],[80,54,25]])k.palm(x,z,h);
  for(let x=-84;x<88;x+=3.4)k.shrub(x,57,1.7,'#4d6b3c');for(let z=-55;z<56;z+=4)k.shrub(-86,z,2,'#5b7a45');for(let z=-44;z<45;z+=5)if(Math.abs(z)>8)k.lampPost(87,z,1.4);
  k.tree(-68,5,1.25,['#5f8f3e','#46772f']);
  return{lights:[[30,10,0,.4],[-31,17,0,1.1],[0,9,-31,1],[0,21,-30,1]],lawn:(x,z)=>!(x>-49&&x<91&&Math.abs(z)<48)&&!(x>-51&&x<35&&z<-45)&&!(x>51&&z>48)}
 }});
