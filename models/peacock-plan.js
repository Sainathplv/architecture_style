// One set of room data (feet, north up, x runs west to east) drives the 3D model and the plans.
const HX=30, HY=31; // house corner inside the 180 x 121 ft plot
const R=(id,name,x,y,w,h,note,o={})=>({id,name,x,y,w,h,note,...o});
const FLOORS={
ground:{label:'Ground floor',h:13,rooms:[
 R('gb','Guest bath',0,0,22,8,'Dressing area and bath for the guest suite, with high windows for privacy.',{win:'bath',c:'wet'}),
 R('g','Guest suite',0,8,22,17,'North-west corner, the usual Vastu choice for guests. Step-free, so parents can use it too.',{c:'bed'}),
 R('liv','Grand living',22,0,40,25,'The showpiece: 25 ft high, with four arches opening to the pool on the north. North light stays soft all day.',{win:'tall',c:'live'}),
 R('morn','Morning lounge',62,0,16,25,'A smaller sitting room for coffee and daily visitors, open to the living room.',{c:'live'}),
 R('pooja','Pooja',78,0,18,16,'North-east corner. White marble, brass bells and an east window for sunrise.',{c:'holy'}),
 R('ante','Pooja lobby',78,16,18,9,'A quiet threshold with a place for shoes and a hand-wash, so the pooja never opens straight onto the foyer.',{c:'holy'}),
 R('fam','Family lounge',0,25,22,20,'The everyday TV room, away from formal guests and next to both bedrooms.',{c:'live'}),
 R('stair','Stair and lift',22,25,16,20,'A sculptural stair with a brass rail, plus a home lift to all three levels.',{c:'hall'}),
 R('court','Courtyard',38,25,24,20,'The open centre of the house (Brahmasthan): a peacock-tiled pool, a frangipani tree and a covered walk all round.',{c:'court'}),
 R('gal','Gallery',62,25,16,20,'The first thing you cross after the foyer, lined with art and looking straight into the courtyard.',{c:'hall'}),
 R('foyer','Foyer',78,25,18,20,'The main door sits at the centre of the east wall, the fifth of nine Vastu divisions.',{win:'main',c:'hall'}),
 R('mb','Master suite',0,45,24,25,'South-west corner, the Vastu position for the owners. Looks onto a private garden.',{c:'bed'}),
 R('mbath','Dressing and bath',24,45,18,25,'Walk-in wardrobe on the bedroom side, bath with a skylit shower beyond.',{win:'bath',c:'wet'}),
 R('pow','Powder',42,45,6,10,'Guest washroom off the courtyard walk.',{c:'wet',s:1}),
 R('store','Store',42,55,6,15,'Crockery and pantry store, entered from the dining room.',{win:'bath',c:'util',s:1}),
 R('din','Dining for 12',48,45,24,25,'Between the courtyard and the south garden, one step from the kitchen.',{c:'live'}),
 R('kit','Show kitchen',72,45,24,13,'South-east, with the hob placed so the cook faces east.',{c:'util'}),
 R('wet','Wet kitchen and utility',72,58,24,12,'For daily cooking, frying and laundry, kept out of sight of guests.',{c:'util'})],
 open:'liv-morn liv-court morn-gal court-gal gal-foyer stair-court court-din gal-din fam-stair'.split(' '),
 door:'pooja-ante ante-foyer g-fam gb-g fam-mb mb-mbath court-pow store-din din-kit kit-wet'.split(' '),rail:[]},
first:{label:'First floor',h:12,rooms:[
 R('b3b','Bath',0,0,22,8,'Dressing area and bath for the north-west bedroom.',{win:'bath',c:'wet'}),
 R('b3','Bedroom 3',0,8,22,17,'A corner bedroom with garden light from two sides.',{c:'bed'}),
 R('void','Living room below',22,0,40,25,'Open to the grand living room, so the arches run the full two storeys.',{win:'tall',c:'void'}),
 R('terr','Sky terrace',62,0,34,25,'Left open so the north-east stays the lightest corner. Morning yoga, evening parties, pool views.',{c:'court',open:1}),
 R('lib','Library lounge',0,25,22,20,'A shared upstairs den for homework, books and board games.',{c:'live'}),
 R('stair','Stair and lift',22,25,16,20,'Continues up to the rooftop pavilion.',{c:'hall'}),
 R('court','Courtyard balcony',38,25,24,20,'A walkway on all four sides, looking down on the tree and water.',{c:'court'}),
 R('bridge','Art bridge',62,25,16,20,'Joins the bedroom side to the terrace and cinema.',{c:'hall'}),
 R('study','Study',78,25,18,20,'Behind the great entrance arch, facing the sunrise. A good home office.',{c:'live'}),
 R('m2','Upper master',0,45,24,25,'A second full master suite, for later years or a grown-up child.',{c:'bed'}),
 R('m2b','Dressing and bath',24,45,18,25,'Stacked above the ground-floor bath to keep plumbing simple and cheaper.',{win:'bath',c:'wet'}),
 R('b4b','Bath',42,45,10,25,'Bath and wardrobe for bedroom 4.',{win:'bath',c:'wet'}),
 R('b4','Bedroom 4',52,45,20,25,'Looks south over the garden, entered from the courtyard balcony.',{c:'bed'}),
 R('cin','Home cinema',72,45,24,25,'Ten seats behind a brass jali screen that glows at night.',{c:'util',win:'jali'})],
 open:['stair-court','court-bridge','lib-stair'],
 door:'b3b-b3 b3-lib lib-m2 m2-m2b b4b-b4 court-b4 bridge-study bridge-cin terr-bridge'.split(' '),rail:['void-court']},
roof:{label:'Roof',h:10,rooms:[
 R('pav','Rooftop pavilion',0,25,22,20,'Gym by day, party room by night, under a peacock-tiled vault.',{c:'live',win:'tall'}),
 R('stair','Stair and lift',22,25,16,20,'The top landing opens to the roof deck.',{c:'hall'})],
 open:['pav-stair'],door:[],rail:[]}};
// furniture: x,y,w,d,height,colour key
const FURN={ground:[
 [8,12,7,8,2,'pink'],[2,12,3,8,6,'wood'],[1.5,1.5,5,3,2,'white'],
 [27,6,14,3.5,2.6,'teal'],[27,15,14,3.5,2.6,'teal'],[24,8,3,8,2.6,'pink'],[31,10.5,7,3.5,1.3,'brass'],[49,8,3.5,9,2.6,'gold'],[55,8,3.5,9,2.6,'gold'],
 [65,4,3,8,2.6,'pink'],[72,5,4,4,1.6,'brass'],[84,1.5,7,3,6,'white'],
 [2,28,3.5,13,2.6,'teal'],[8,32,5,5,1.3,'wood'],[19,31,1.5,8,2,'wood'],
 [3,53,8,8,2.2,'pink'],[1,50,2,14,5,'wood'],[17,58,3,8,2.4,'teal'],[27,46.5,13,2.5,7,'wood'],[27,51.5,13,2.5,7,'wood'],[33,62,6,3.5,2,'white'],
 [54,52,12,5.5,2.5,'wood'],[54.5,49.4,11,1.6,2.8,'pink'],[54.5,58.5,11,1.6,2.8,'pink'],
 [78,50.5,11,3.5,3,'white'],[93,46,2.5,11,3,'teal'],[74,67.2,20,2.3,3,'white'],[84,30,4,2,3,'brass']],
first:[
 [8,12,7,8,2,'gold'],[2,12,3,8,6,'wood'],[1.5,1.5,5,3,2,'white'],[1,27,1.6,16,8,'wood'],[7,31,3.5,9,2.6,'pink'],[13,33,4,5,1.3,'brass'],
 [3,53,8,8,2.2,'teal'],[1,50,2,14,5,'wood'],[17,58,3,8,2.4,'pink'],[27,46.5,13,2.5,7,'wood'],[33,62,6,3.5,2,'white'],
 [58,57,8,8,2.2,'pink'],[44,62,6,3.5,2,'white'],[86,31,3,8,2.5,'wood'],
 [77,50,2.5,16,2.6,'pink'],[83,50,2.5,16,2.6,'pink'],[93.5,50,.6,16,8,'white'],
 [68,5,9,3,2,'teal'],[68,12,9,3,2,'teal'],[82,6,5,5,2.4,'wood']],
roof:[[4,29,3,7,3.5,'pink'],[4,38,7,3,3,'teal'],[13,29,6,3,3.5,'gold']]};

// Work out every wall once: shared walls between rooms, and the outside walls that are left.
function walls(f){
  const out=[],rs=f.rooms,has=(l,a,b)=>l.includes(a.id+'-'+b.id)||l.includes(b.id+'-'+a.id);
  const cover=new Map(rs.map(r=>[r,{n:[],s:[],e:[],w:[]}]));
  for(const a of rs)for(const b of rs){ if(a===b)continue;
    const kind=has(f.open,a,b)?'open':has(f.door,a,b)?'door':has(f.rail,a,b)?'rail':'wall';
    if(a.x+a.w===b.x){const p=Math.max(a.y,b.y),q=Math.min(a.y+a.h,b.y+b.h);if(q>p){out.push({ax:'y',at:b.x,a:p,b:q,kind});cover.get(a).e.push([p,q]);cover.get(b).w.push([p,q])}}
    if(a.y+a.h===b.y){const p=Math.max(a.x,b.x),q=Math.min(a.x+a.w,b.x+b.w);if(q>p){out.push({ax:'x',at:b.y,a:p,b:q,kind});cover.get(a).s.push([p,q]);cover.get(b).n.push([p,q])}}
  }
  for(const r of rs)for(const s of 'nsew'){
    const v=s==='e'||s==='w';let p=v?r.y:r.x;const end=p+(v?r.h:r.w),at=s==='n'?r.y:s==='s'?r.y+r.h:s==='w'?r.x:r.x+r.w;
    for(const [a,b] of [...cover.get(r)[s].sort((i,j)=>i[0]-j[0]),[end,end]]){ if(a>p)out.push({ax:v?'y':'x',at,a:p,b:a,kind:r.open?'rail':'ext',room:r,side:s}); p=Math.max(p,b)}
  }
  return out;
}
