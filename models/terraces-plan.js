// Garden Terraces: one set of room data (feet, north up, x runs west to east) drives the 3D model and the plans.
// win: wall treatment per side. glass, part (first 8 ft solid, then glass), band, slit, solid, door.
const TERRACES=(()=>{
const R=(id,name,x,y,w,h,note,c,win={},o={})=>({id,name,x,y,w,h,note,c,win,...o});
const FLOORS={
ground:{label:'Ground floor',w:104,d:54,x0:0,y0:0,y:2.4,h:11.6,rooms:[
 R('g','Guest suite',0,0,22,18,'North-west corner, the usual Vastu place for guests. On the ground floor, so parents never need the stair.','bed',{n:'part',w:'slit'}),
 R('gb','Guest bath',0,18,22,8,'Bath and dressing for the guest suite, with narrow windows for privacy.','wet',{w:'slit'}),
 R('fam','Family lounge',22,0,22,26,'The everyday room. It opens to the garden and sits next to the stair.','live',{n:'glass'}),
 R('liv','Living room',44,0,38,26,'Thirty-eight feet of sliding glass facing the pool. North light keeps it bright without direct sun.','live',{n:'glass'}),
 R('pooja','Pooja',82,0,22,13,'North-east corner, in pale stone, with one tall window for the sunrise.','holy',{n:'slit',e:'slit'}),
 R('ante','Pooja lobby',82,13,22,9,'A quiet threshold with space for shoes and a hand-wash.','holy',{e:'solid'}),
 R('foyer','Foyer',82,22,22,16,'The main door is in the fifth of nine divisions along the east wall.','hall',{e:'door'}),
 R('mbath','Owners’ bath',0,26,22,8,'Stacked under the bath above, which keeps the plumbing simple.','wet',{w:'slit'}),
 R('stair','Stair and lift',22,26,20,12,'A stone stair and a home lift to all three levels.','hall'),
 R('court','Tree court',42,26,20,12,'The open centre of the house. A frangipani grows beside still water, under the sky.','court'),
 R('gal','Gallery',62,26,20,12,'The first view from the foyer: art on both sides and the tree court straight ahead.','hall'),
 R('m','Owners’ suite',0,34,22,20,'South-west corner, the Vastu place for the owners.','bed',{w:'slit',s:'band'}),
 R('ward','Dressing',22,38,12,16,'Walk-in wardrobe for the owners’ suite.','wet',{s:'solid'}),
 R('pow','Powder',34,38,8,8,'Guest washroom.','wet',{},{s:1}),
 R('store','Store',34,46,8,8,'Crockery and pantry, reached from the dining room.','util',{s:'solid'},{s:1}),
 R('din','Dining for 12',42,38,24,16,'Between the tree court and the south garden.','live',{s:'glass'}),
 R('kit','Show kitchen',66,38,22,16,'Open to the dining room, for breakfast and for company.','util',{s:'band'}),
 R('wet','Wet kitchen and utility',88,38,16,16,'South-east corner, with the hob set so the cook faces east.','util',{s:'band',e:'band'})],
 open:'fam-liv liv-gal gal-foyer court-gal court-din court-liv stair-court fam-stair din-kit gal-din'.split(' '),
 door:'g-fam g-gb stair-m m-mbath m-ward pooja-ante ante-foyer stair-pow store-din kit-wet gal-kit'.split(' ')},
first:{label:'First floor',w:84,d:42,x0:0,y0:12,y:16,h:10.6,rooms:[
 R('b2','Bedroom 2',0,12,22,14,'Opens to its own stretch of planted terrace.','bed',{n:'part',w:'slit'}),
 R('b2b','Bath',22,12,10,10,'Bath and wardrobe for bedroom 2.','wet',{n:'band'}),
 R('lob','Lobby',22,22,10,4,'Keeps the bedroom door out of sight of the stair.','hall',{},{s:1}),
 R('lib','Library lounge',32,12,20,14,'A shared upstairs room for books, homework and films, open to the terrace.','live',{n:'glass'}),
 R('b3b','Bath',52,12,10,14,'Bath and wardrobe for bedroom 3.','wet',{n:'band'}),
 R('b3','Bedroom 3',62,12,22,14,'A corner bedroom with morning sun and terrace on two sides.','bed',{n:'glass',e:'glass'}),
 R('m2b','Bath',0,26,22,8,'Bath for the upper suite.','wet',{w:'slit'}),
 R('stair','Stair and lift',22,26,20,12,'Continues to the top level.','hall'),
 R('walk','Bridge walk',42,26,20,4,'Crosses beside the open court, linking the stair to bedrooms 3 and 4.','hall',{},{s:1}),
 R('court','Open to the tree court',42,30,20,8,'Glass balustrades look down on the tree and the water.','void'),
 R('hall','Bridge gallery',62,26,22,12,'Leads out to the 20 ft deep east terrace.','hall',{e:'glass'}),
 R('m2','Upper suite',0,34,22,20,'A second main suite, for later years or a grown-up child.','bed',{w:'slit',s:'band'}),
 R('m2w','Dressing',22,38,12,16,'Walk-in wardrobe for the upper suite.','wet',{s:'solid'}),
 R('study','Study',34,38,18,16,'A quiet office facing the south garden.','live',{s:'band'}),
 R('b4b','Bath',52,38,10,16,'Bath and wardrobe for bedroom 4.','wet',{s:'band'}),
 R('b4','Bedroom 4',62,38,22,16,'South-east corner, opening to the east terrace.','bed',{s:'band',e:'glass'})],
 open:'lib-stair stair-walk walk-hall lib-walk stair-court court-hall walk-court'.split(' '),
 door:'b2-b2b b2-lob lob-stair b3-b3b b3-hall stair-m2 m2-m2b m2-m2w stair-study b4-b4b hall-b4'.split(' ')},
second:{label:'Top level',w:62,d:28,x0:0,y0:26,y:28.2,h:10,rooms:[
 R('gym','Gym and yoga',0,26,22,12,'Opens to the top terrace and the evening breeze.','live',{n:'glass',w:'slit'}),
 R('stair','Stair and lift',22,26,20,12,'Steps straight out to the top terrace.','hall',{n:'glass'}),
 R('court','Open to the tree court',42,26,20,12,'The court runs the full height of the house and lets hot air out at the top.','void',{n:'glass',e:'glass'}),
 R('cin','Music and hobby room',0,38,22,16,'Solid walls keep the sound in. Without the play pavilion, this becomes the home theatre.','util',{w:'solid',s:'solid'}),
 R('sky','Sky lounge',22,38,40,16,'For parties and quiet nights, with a pantry and a view across every terrace.','live',{s:'band',e:'glass'})],
 open:'gym-stair stair-court court-sky stair-sky'.split(' '),door:['cin-sky']},
club:{label:'Play pavilion',w:130,d:40,x0:0,y0:0,y:1,h:11,rooms:[
 R('hall','Sports hall',0,0,84,40,'Sunk 6 ft, for about 23 ft clear under the beams and 26 ft to the roof. A full badminton doubles court and a full-length cricket net fit side by side, so both can be used at once. A second net draws across the court. Clear the floor for table tennis, yoga, dance or a party of 150.','court',{n:'band',w:'solid',s:'solid'}),
 R('club','Viewing lounge',84,0,16,26,'Sofas and a juice bar behind glass, looking down into the hall.','live',{n:'glass'}),
 R('chg','Changing and showers',84,26,16,14,'Two showers, lockers and kit storage.','wet',{s:'slit'}),
 R('game','Game room',100,0,30,20,'Pool table, card table and consoles, opening to the garden on two sides.','live',{n:'glass',e:'glass'}),
 R('thr','Home theatre',100,20,30,20,'Two rows, eight deep seats and no windows. It is far enough from the bedrooms for real volume.','util',{e:'solid',s:'solid'})],
 open:['club-game'],door:['hall-club','club-chg','club-thr','hall-chg']}};
// furniture: x,y,w,d,height,colour key
const FURN={ground:[[6,6,8,7,2,'linen'],[2,2,3,12,6,'wood'],[2,20,6,3,2.6,'lime'],[25,6,3.5,14,2.5,'linen'],[31,11,5,5,1.3,'wood'],[43,8,.7,10,6,'wood'],
 [52,5,14,3.6,2.5,'linen'],[52,16,14,3.6,2.5,'linen'],[55,10.5,8,3.6,1.2,'lime'],[70.5,8.5,3.4,8,1.4,'linen'],[91,1.5,8,2.4,4,'lime'],[88,33.5,8,2,3,'wood'],
 [2,40,8,8,2,'linen'],[17,42,3,8,2.4,'wood'],[23,39,2,14,7,'wood'],[31,39,2,14,7,'wood'],[2,27.5,6,3,2.6,'lime'],[48,44,13,4.6,2.5,'wood'],[48.5,42,12,1.2,2.8,'linen'],[48.5,49.6,12,1.2,2.8,'linen'],[70,44,12,3.6,3,'lime'],[69,51,17,2.4,3,'wood'],[90,51,12,2.4,3,'wood'],[101,40,2.4,9,3,'wood']],
first:[[2,15,8,8,2,'linen'],[37,18,10,3.4,2.5,'linen'],[33,13,1.4,12,7,'wood'],[72,17,8,7,2,'linen'],[2,40,8,8,2,'linen'],[23,39,2,14,7,'wood'],[31,39,2,14,7,'wood'],[39,45,8,3.4,2.5,'wood'],[70,42,8,8,2,'linen']],
club:[[96,3,3,10,3,'wood'],[86.5,5,3.4,14,2.5,'linen'],[105,7.5,9,4.6,2.7,'wood'],[121,5,5,5,2.4,'wood'],[118,15.5,9,3.4,2.5,'linen'],[108,23,3.6,14,2.5,'linen'],[116,23,3.6,14,2.5,'linen'],[129,23,.6,14,8,'wood'],[86,37,12,2.4,6,'wood']],
second:[[3,29,3,6,3.5,'wood'],[10,29,6,3,1,'linen'],[3,41,2.8,11,2.6,'linen'],[9,41,2.8,11,2.6,'linen'],[28,42,14,3.4,2.5,'linen'],[47,44,3.4,8,2.5,'linen'],[30,48,9,3,1.3,'wood']]};
const SITE=[R('s1','The house',16,54,104,54,'Set back from the road, so the biggest gardens and the water lie to the north and east.','live'),
 R('s2','Pool, 56 × 18 ft',68,18,56,18,'North-east of the house, in front of the living room.','wet'),
 R('s3','Great lawn',8,8,54,36,'Room for a shamiana and about 100 guests.','court'),
 R('s4','Arrival court',122,75,54,18,'Paved, level and lined with grasses, from the gate to the front door.','hall'),
 R('s5','Carport and staff rooms',130,97,46,20,'Four cars and two staff rooms under one planted roof. An architect must check this position against the setback rules.','util'),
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
