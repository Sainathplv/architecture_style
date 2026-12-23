// Garden Terraces: one set of room data (feet, north up, x runs west to east) drives the 3D model and the plans.
// win: wall treatment per side. glass, part (first 8 ft solid, then glass), band, slit, solid, door.
const TERRACES=(()=>{
const R=(id,name,x,y,w,h,note,c,win={},o={})=>({id,name,x,y,w,h,note,c,win,...o});
const FLOORS={
ground:{label:'Ground floor',w:104,d:54,x0:0,y0:0,y:2.4,h:11.6,rooms:[
 R('g','Guest suite',0,0,22,18,'North-west corner, the usual Vastu place for guests. On the ground floor, so parents never need the stair.','bed',{n:'part',w:'slit'}),
 R('gb','Guest bath',0,18,22,8,'Bath and dressing for the guest suite, with narrow windows for privacy.','wet',{w:'slit'}),
 R('fam','Family lounge',22,0,22,26,'The everyday room: a long sofa, two powered recliners and a TV wall, open to the garden.','live',{n:'glass'}),
 R('liv','Living room',44,0,38,26,'Thirty-eight feet of sliding glass facing the pool. North light keeps it bright without direct sun.','live',{n:'glass'}),
 R('pooja','Pooja',82,0,22,13,'North-east corner, in pale stone, with one tall window for the sunrise.','holy',{n:'slit',e:'slit'}),
 R('ante','Pooja lobby',82,13,22,9,'A quiet threshold with space for shoes and a hand-wash.','holy',{e:'solid'}),
 R('foyer','Foyer',82,22,22,16,'The main door is in the fifth of nine divisions along the east wall.','hall',{e:'door'}),
 R('mbath','Owners’ bath',0,26,22,8,'Stacked under the bath above, which keeps the plumbing simple.','wet',{w:'slit'}),
 R('stair','Stair',22,26,20,12,'A stone stair in two easy flights, with the lift beside it. The way through from the family lounge stays clear.','hall'),
 R('court','Tree court',42,26,20,12,'The open centre of the house. A frangipani grows beside still water, under the sky.','court'),
 R('gal','Gallery',62,26,20,12,'The first view from the foyer: art on both sides and the tree court straight ahead.','hall'),
 R('m','Owners’ suite',0,34,22,20,'South-west corner, the Vastu place for the owners.','bed',{w:'slit',s:'band'}),
 R('ward','Dressing',22,44,12,10,'Walk-in wardrobe for the owners’ suite.','wet',{s:'solid'}),
 R('linen','Linen',22,38,6,6,'Linen and luggage.','util',{},{s:1}),
 R('lift','Lift',28,38,6,6,'A home lift serving all three levels, in its own solid shaft. Ask for a cabin that takes a wheelchair.','hall',{},{s:1}),
 R('pow','Powder',34,38,8,8,'Guest washroom.','wet',{},{s:1}),
 R('store','Store',34,46,8,8,'Crockery and pantry, reached from the dining room.','util',{s:'solid'},{s:1}),
 R('din','Dining for 12',42,38,24,16,'Twelve upholstered chairs, a long timber table and a linear pendant, between the tree court and the south garden.','live',{s:'glass'}),
 R('kit','Show kitchen',66,38,22,16,'Open to the dining room, for breakfast and for company.','util',{s:'band'}),
 R('wet','Wet kitchen and utility',88,38,16,16,'South-east corner, with the hob set so the cook faces east.','util',{s:'band',e:'band'})],
 open:'fam-liv liv-gal gal-foyer court-gal court-din court-liv stair-court fam-stair din-kit gal-din'.split(' '),
 door:'g-fam g-gb stair-m m-mbath m-ward pooja-ante ante-foyer stair-pow stair-lift stair-linen store-din kit-wet gal-kit'.split(' ')},
first:{label:'First floor',w:84,d:42,x0:0,y0:12,y:16,h:10.6,rooms:[
 R('den','Recliner lounge',0,12,22,14,'Three powered recliners in front of a big screen, opening to the terrace. It can become a sixth bedroom later, because the bath next door stays.','live',{n:'part',w:'slit'}),
 R('b2b','Shower room',22,12,10,10,'For the recliner lounge and library.','wet',{n:'band'}),
 R('lob','Lobby',22,22,10,4,'Keeps the lounge door out of sight of the stair.','hall',{},{s:1}),
 R('lib','Library lounge',32,12,20,14,'A shared upstairs room for books, homework and films, open to the terrace.','live',{n:'glass'}),
 R('b3b','Bath',52,12,10,14,'Bath and wardrobe for bedroom 2.','wet',{n:'band'}),
 R('b3','Bedroom 2',62,12,22,14,'A corner bedroom with morning sun and terrace on two sides.','bed',{n:'glass',e:'glass'}),
 R('m2b','Bath',0,26,22,8,'Bath for the upper suite.','wet',{w:'slit'}),
 R('stair','Stair',22,26,20,12,'Continues to the top level, with the lift beside it.','hall'),
 R('walk','Bridge walk',42,26,20,4,'Crosses beside the open court, linking the stair to bedrooms 2 and 3.','hall',{},{s:1}),
 R('court','Open to the tree court',42,30,20,8,'Glass balustrades look down on the tree and the water.','void'),
 R('hall','Bridge gallery',62,26,22,12,'Leads out to the 20 ft deep east terrace.','hall',{e:'glass'}),
 R('m2','Upper suite',0,34,22,20,'A second main suite, for later years or a grown-up child.','bed',{w:'slit',s:'band'}),
 R('m2w','Dressing',22,44,12,10,'Walk-in wardrobe for the upper suite.','wet',{s:'solid'}),
 R('linen','Linen',22,38,6,6,'Linen and luggage.','util',{},{s:1}),
 R('lift','Lift',28,38,6,6,'The same shaft on every level.','hall',{},{s:1}),
 R('study','Study',34,38,18,16,'A quiet office facing the south garden.','live',{s:'band'}),
 R('b4b','Bath',52,38,10,16,'Bath and wardrobe for bedroom 3.','wet',{s:'band'}),
 R('b4','Bedroom 3',62,38,22,16,'South-east corner, opening to the east terrace.','bed',{s:'band',e:'glass'})],
 open:'lib-stair stair-walk walk-hall lib-walk stair-court court-hall walk-court'.split(' '),
 door:'den-b2b den-lob lob-lib b3-b3b b3-hall stair-m2 m2-m2b m2-m2w stair-study stair-lift stair-linen b4-b4b hall-b4'.split(' ')},
second:{label:'Top level',w:62,d:28,x0:0,y0:26,y:28.2,h:10,rooms:[
 R('gym','Gym and yoga',0,26,22,12,'Opens to the top terrace and the evening breeze.','live',{n:'glass',w:'slit'}),
 R('stair','Stair',22,26,20,12,'Steps straight out to the top terrace.','hall',{n:'glass'}),
 R('court','Open to the tree court',42,26,20,12,'The court runs the full height of the house and lets hot air out at the top.','void',{n:'glass',e:'glass'}),
 R('cin','Music and hobby room',0,38,22,16,'Solid walls keep the sound in. Without the play pavilion, this becomes the home theatre.','util',{w:'solid',s:'solid'}),
 R('pan','Pantry',22,38,6,6,'Fridge and sink for the sky lounge.','util',{},{s:1}),
 R('lift','Lift',28,38,6,6,'The top stop.','hall',{},{s:1}),
 R('bar','Bar',22,44,12,10,'A counter and seats, open to the sky lounge.','live',{s:'band'}),
 R('sky','Sky lounge',34,38,28,16,'For parties and quiet nights, with a view across every terrace.','live',{s:'band',e:'glass'})],
 open:'gym-stair stair-court court-sky stair-sky bar-sky'.split(' '),door:['cin-bar','stair-lift','stair-pan','pan-bar']},
club:{label:'Play pavilion',w:130,d:40,x0:0,y0:0,y:1,h:11,rooms:[
 R('hall','Sports hall',0,0,84,40,'Sunk 6 ft, for about 23 ft clear under the beams and 26 ft to the roof. A full badminton doubles court and a full-length cricket net fit side by side, so both can be used at once. A second net draws across the court. Clear the floor for table tennis, yoga, dance or a party of 150.','court',{n:'band',w:'solid',s:'solid'}),
 R('club','Viewing lounge',84,0,16,26,'Sofas and a juice bar behind glass, looking down into the hall.','live',{n:'glass'}),
 R('chg','Changing and showers',84,26,16,14,'Two showers, lockers and kit storage.','wet',{s:'slit'}),
 R('game','Game room',100,0,30,20,'A pool table that converts to table tennis with a two-piece top stored on the wall, a PlayStation wall with two recliners, and a card table.','live',{n:'glass',e:'glass'}),
 R('thr','Home theatre',100,20,30,20,'Eight powered recliners in two rows: four in leather that lie back fully, and four upright ones on a raised platform behind. No windows, and far enough from the bedrooms for real volume.','util',{e:'solid',s:'solid'})],
 open:['club-game'],door:['hall-club','club-chg','club-thr','hall-chg']}};
// furniture: x,y,w,d,height,colour key, then an optional piece and the side its back is on
const chairs=(x,y,w,d,n)=>[...Array(n)].flatMap((_,i)=>{const q=x+(i+.5)*w/n-.85;return[[q,y-1.7,1.7,1.8,2.9,'linen','chair','n'],[q,y+d-.1,1.7,1.8,2.9,'linen','chair','s']]}).concat([[x-1.7,y+d/2-.85,1.8,1.7,2.9,'linen','chair','w'],[x+w-.1,y+d/2-.85,1.8,1.7,2.9,'linen','chair','e']]);
const FURN={ground:[[14.5,15.7,7,2,8,'wood'],[2.1,4,7.6,10,3,'linen','bed','w'],[14.5,2,3.2,3.2,2.6,'sage','sofa','n'],[2,20,6,3,2.6,'lime'],
 [24.4,3,3.8,11,2.7,'linen','sofa','w'],[24.4,15,4.8,3.3,3.4,'leather','recl','w'],[24.4,18.9,4.8,3.3,3.4,'leather','recl','w'],[31.4,7.4,3.6,3.6,1.2,'lime','round'],[43,5,.9,15,8,'wood','tv','e'],
 [52,4.2,14,3.8,2.7,'linen','sofa','n'],[52,16.4,14,3.8,2.7,'linen','sofa','s'],[55.2,10.2,4,4,1.25,'lime','round'],[59.8,11.2,2.8,2.8,1.6,'wood','round'],[70.6,6.4,3.4,3.4,2.6,'sage','sofa','e'],[70.6,13.4,3.4,3.4,2.6,'sage','sofa','e'],
 [91,1.5,8,2.4,4,'lime'],[88,33.5,8,2,3,'wood'],[2.1,39.5,7.6,10,3,'linen','bed','w'],[15.6,47.6,4.6,3.3,3.4,'leather','recl','e'],[23,44.8,2,8.4,7,'wood'],[31,44.8,2,8.4,7,'wood'],[22.7,38.7,1.8,4.6,7,'wood'],[2,27.5,6,3,2.6,'lime'],
 [48,44,13,4.6,2.5,'wood','table'],...chairs(48,44,13,4.6,5),[70,44,12,3.6,3,'lime'],[69,51,17,2.4,3,'wood'],[90,51,12,2.4,3,'wood'],[101,40,2.4,9,3,'wood']],
first:[[1.85,13.4,.9,11.2,8,'wood','tv','w'],...[14,17.7,21.4].map(y=>[11,y,4.8,3.3,3.4,'leather','recl','e']),[37,20.6,10,3.4,2.6,'linen','sofa','s'],[40.4,15.6,3.2,3.2,1.2,'wood','round'],[33,13,1.4,12,7,'wood'],
 [74.9,18.2,8,7.4,3,'linen','bed','s'],[63.4,13,3.2,3.2,2.6,'sage','sofa','w'],[2.1,39.5,7.6,10,3,'linen','bed','w'],[16.4,48,3.4,3.4,2.6,'sage','sofa','e'],[23,44.8,2,8.4,7,'wood'],[31,44.8,2,8.4,7,'wood'],[22.7,38.7,1.8,4.6,7,'wood'],[39,46,8,3.2,2.5,'wood'],[42.2,49,1.7,1.8,2.9,'linen','chair','s'],[72.4,44.7,10,7.4,3,'linen','bed','s'],[63.6,48.8,3.2,3.2,2.6,'sage','sofa','s']],
club:[[96,3,2.6,10,3.4,'wood'],[86.5,5,3.8,14,2.7,'linen','sofa','e'],[106,5.4,9,5,2.6,'wood','pool'],[121.5,3,4,4,2.4,'wood','round'],[122.65,1.3,1.7,1.8,2.9,'linen','chair','n'],[122.65,6.9,1.7,1.8,2.9,'linen','chair','s'],[119.8,4.15,1.8,1.7,2.9,'linen','chair','w'],[125.4,4.15,1.8,1.7,2.9,'linen','chair','e'],
 [114.5,18.5,14,.9,8,'wood','tv','s'],[117.6,11,3.4,4.8,3.4,'leather','recl','n'],[122,11,3.4,4.8,3.4,'leather','recl','n'],[102.4,18.8,9.6,.7,5,'slate2','tops'],
 ...[23.2,26.7,30.2,33.7].flatMap(y=>[[104.2,y,4.8,3.3,3.4,'linen','recl1','w'],[113.4,y,5.2,3.3,3.4,'leather','recl','w']]),[86,37,12,2.4,6,'wood']],
second:[[3,29,3,6,3.5,'wood'],[10,29,6,3,1,'linen'],[2,41,3.6,10,2.6,'sage','sofa','w'],[9,44,3.4,3.4,1.2,'wood','round'],[38,40.4,12,3.8,2.7,'linen','sofa','n'],[42.2,46.6,3.6,3.6,1.2,'lime','round'],[55,41,4.8,3.3,3.4,'leather','recl','e'],[55,45.4,4.8,3.3,3.4,'leather','recl','e'],[23.5,51.2,9,2,3.4,'wood'],[26,46.4,3.2,3.2,2.4,'wood','round'],[22.7,38.7,1.8,4.6,3,'wood']]};
const SITE=[R('s1','The house',16,54,104,54,'Set back from the road, so the biggest gardens and the water lie to the north and east.','live'),
 R('s2','Pool, 56 × 18 ft',68,18,56,18,'North-east of the house, in front of the living room.','wet'),
 R('s3','Great lawn',8,8,54,36,'Room for a shamiana and about 100 guests.','court'),
 R('s4','Arrival court',122,73,54,24,'Paved and level, from the gate to the front door. It is 24 ft deep, so a car can turn into any bay in one go.','hall'),
 R('s5','Carport and staff rooms',126,97,50,20,'Four covered bays, each 9 × 20 ft, with an electric car charger, beside two staff rooms and under one planted roof. An architect must check this position against the setback rules.','util'),
 R('s7','Play pavilion',16,122,130,40,'Sports hall, game room, theatre and lounge. It has its own way in from the carport, so players never cross the house.','bed'),
 R('s8','Shaded garden court',16,109,104,12,'A strip of ferns and palms between the house and the pavilion, with a covered walk across it.','court'),
 R('s6','Fruit garden',132,8,40,60,'Mango, frangipani and curry leaf between the pool and the road.','court')];
function walls(f){
  const out=[],rs=f.rooms,has=(l,a,b)=>l.includes(a.id+'-'+b.id)||l.includes(b.id+'-'+a.id),cover=new Map(rs.map(r=>[r,{n:[],s:[],e:[],w:[]}]));
  for(const a of rs)for(const b of rs){if(a===b)continue;const kind=has(f.open,a,b)?(a.c==='void'||b.c==='void'?'rail':'open'):has(f.door,a,b)?'door':'wall';
    if(a.x+a.w===b.x){const p=Math.max(a.y,b.y),q=Math.min(a.y+a.h,b.y+b.h);if(q>p){out.push({ax:'y',at:b.x,a:p,b:q,kind,pair:[a,b]});cover.get(a).e.push([p,q]);cover.get(b).w.push([p,q])}}
    if(a.y+a.h===b.y){const p=Math.max(a.x,b.x),q=Math.min(a.x+a.w,b.x+b.w);if(q>p){out.push({ax:'x',at:b.y,a:p,b:q,kind,pair:[a,b]});cover.get(a).s.push([p,q]);cover.get(b).n.push([p,q])}}}
  for(const r of rs)for(const s of 'nsew'){const v=s==='e'||s==='w';let p=v?r.y:r.x;const end=p+(v?r.h:r.w),at=s==='n'?r.y:s==='s'?r.y+r.h:s==='w'?r.x:r.x+r.w;
    for(const [a,b] of [...cover.get(r)[s].sort((i,j)=>i[0]-j[0]),[end,end]]){if(a>p)out.push({ax:v?'y':'x',at,a:p,b:a,kind:'ext',room:r,side:s,win:r.win[s]||'solid'});p=Math.max(p,b)}}
  return out}
const area=f=>f.rooms.reduce((t,r)=>t+(r.id==='court'?0:r.w*r.h),0);
return{FLOORS,FURN,SITE,walls,area,HX:16,HY:54,CX:16,CY:122,PW:180,PD:171}})();
if(typeof module!=='undefined')module.exports=TERRACES;
