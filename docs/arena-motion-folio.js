'use strict';
/** Physical staging for the 66 additional spirits. The four entries on each row were
 * chosen for this spirit's individual moves; the common curves control mechanical
 * gestures (lunge/lift/fold/open/turn), not battle outcomes or damage. */
(()=>{
const A=window.ArenaMotion, all=window.ArenaKits?.KITS;
if(!all)return;
const rows={
 'death-spider':['low-slide','ground-weave','tail-circuit','paired-arc',.91,/leg|fore|abdomen/i],
 'soul-spider':['neck-coil','petal-gather','flute-wave-release','side-rake',.93,/leg|jaw|fang|abdomen/i],
 'jade-emperor':['snake-head-sway','neck-coil','tail-circuit','quiet-neck-unwind',.97,/head|crest|body|neck/i],
 'bone-dragon':['plant-forefoot','arched-canopy','lower-shoulder-drive','ice-wing-plunge',1.08,/wing|neck|jaw|spine/i],
 fox:['low-slide','petal-bloom','land-behind','side-dash',1.08,/tail|fore|head/i],
 luo:['half-beat-set','plant-forefoot','flute-wave-release','low-slide',.77,/ear|paw|tail/i],
 'four-eye':['frost-glide','ice-wings-fold','ice-wing-plunge','flute-count-in',.90,/wing|face|tail|plume/i],
 bear:['plant-forefoot','brace-armour-facet','lower-shoulder-drive','petal-gather',1.07,/paw|fore|arm|joint/i],
 'fire-dragon':['snake-head-sway','arched-canopy','flute-wave-release','ice-wings-fold',1.02,/wing|neck|jaw|tail/i],
 swift:['ice-edge-skim','return-arc','ice-wings-fold','paired-arc',.94,/wing|tail|head|outer|inner/i],
 rhino:['plant-forefoot','brace-armour-facet','turn-armour-facet','lower-shoulder-drive',.91,/leg|head|plate|shoulder/i],
 'blue-dragon':['snake-head-sway','scabbard-set','paired-arc','ice-wing-plunge',1.14,/tail|wing|neck|spine/i],
 xuanwu:['petal-gather','brace-armour-facet','plant-forefoot','turn-armour-facet',.82,/head|shell|limb|bridge/i],
 windbell:['frost-glide','flute-count-in','half-beat-set','flute-syncopate',.87,/wing|feather|tail|tip/i],
 leopard:['low-slide','side-dash','land-behind','side-rake',1.17,/leg|paw|head|tail/i],
 'fire-wolf':['plant-forefoot','quiet-neck-unwind','lower-shoulder-drive','arched-bough',1.05,/head|mane|tail|paw/i],
 gorilla:['half-beat-set','plant-forefoot','brace-armour-facet','lower-shoulder-drive',1.20,/arm|shoulder|fist|back/i],
 'lone-wolf':['side-rake','low-slide','land-behind','quiet-neck-unwind',.91,/head|neck|limb|tail/i],
 'fire-unicorn':['straight-arc','plant-forefoot','lower-shoulder-drive','ice-wing-plunge',.97,/horn|head|fore|tail/i],
 dolphin:['frost-glide','tail-circuit','side-dash','flute-wave-release',1.08,/fin|tail|nose|head/i],
 'double-wolf':['side-rake','return-arc','paired-arc','ice-wings-fold',1.06,/root|left|right|head|tail/i],
 'thunder-spider':['low-slide','ground-weave','folded-roots','flute-syncopate',1.15,/leg|limb|body|abdomen/i],
 sausage:['straight-arc','petal-gather','arched-bough','turn-armour-facet',.72,/link|filling|slice|roll|tie/i],
 'nine-tower':['flute-count-in','arched-canopy','paired-arc','stamen-drift',.75,/tier|roof|glow|orbit/i],
 'six-angel':['frost-glide','ice-wings-fold','ice-wing-plunge','ice-edge-skim',1.12,/wing|feather|halo|pinion/i],
 'sea-god':['ground-weave','tail-circuit','lower-shoulder-drive','scabbard-set',1.03,/trident|wave|base|wisp|orb/i],
 chrysanthemum:['stamen-drift','petal-gather','petal-bloom','return-arc',.86,/petal|flower|head|leaf/i],
 ghost:['half-beat-set','quiet-neck-unwind','land-behind','flute-syncopate',.90,/hood|mask|cloth|arm|veil/i],
 spear:['straight-arc','scabbard-set','paired-arc','lower-shoulder-drive',1.11,/point|shaft|stem|wrap|blade/i],
 staff:['stamen-drift','petal-gather','petal-bloom','flute-wave-release',.86,/orb|tail|base|ribbon|ring/i],
 skeleton:['half-beat-set','petal-gather','plant-forefoot','paired-arc',.98,/arm|jaw|rib|hand|leg/i],
 'fire-shadow':['low-slide','side-dash','land-behind','paired-arc',1.05,/cloak|robe|arm|fire|mask/i],
 sunflower:['petal-bloom','arched-canopy','stamen-drift','arched-bough',.73,/head|stem|leaf|petal/i],
 thorn:['ground-weave','roots-close','side-rake','paired-arc',1.00,/branch|tip|root|thorn|stem/i],
 moonblade:['straight-arc','return-arc','paired-arc','scabbard-set',1.26,/blade|arc|lobe|ring/i],
 'sea-spear':['straight-arc','flute-count-in','flute-wave-release','paired-arc',1.04,/point|tip|shaft|ribbon/i],
 'illusion-serpent':['snake-head-sway','neck-coil','land-behind','quiet-neck-unwind',1.14,/root|tail|strand|neck|head/i],
 'fire-lord':['plant-forefoot','brace-armour-facet','ice-wing-plunge','flute-wave-release',1.03,/flame|fire|shell|armor|mask/i],
 'light-bow':['half-beat-set','ice-wings-fold','straight-arc','flute-syncopate',.93,/bow|limb|string|nock|arm/i],
 'dragon-staff':['plant-forefoot','turn-armour-facet','lower-shoulder-drive','paired-arc',1.00,/dragon|shaft|head|coil/i],
 'snake-spear':['straight-arc','neck-coil','side-rake','tail-circuit',.99,/spear|point|shaft|coil|tail/i],
 candy:['half-beat-set','petal-bloom','stamen-drift','paired-arc',.64,/sweet|bean|orbit|candy/i],
 'board-game':['plant-forefoot','half-beat-set','turn-armour-facet','paired-arc',.68,/piece|stone|peg|chip/i],
 'etched-rod':['straight-arc','turn-armour-facet','scabbard-set','paired-arc',1.09,/rod|inset|shaft|dragon|ring/i],
 'thunder-eagle':['ice-edge-skim','ice-wings-fold','ice-wing-plunge','return-arc',1.03,/wing|wrist|feather|tail/i],
 'sea-dragon':['frost-glide','tail-circuit','side-rake','ice-wing-plunge',1.09,/back|neck|jaw|tail|fin/i],
 'sea-horse':['flute-syncopate','neck-coil','tail-circuit','frost-glide',.84,/tail|fin|jaw|neck|frill/i],
 'sea-star':['petal-bloom','turn-armour-facet','petal-gather','paired-arc',.80,/arm|leg|ray|point/i],
 manta:['ice-edge-skim','ice-wings-fold','side-dash','tail-circuit',1.06,/fin|wing|cephal|tail/i],
 'gold-croc':['plant-forefoot','brace-armour-facet','lower-shoulder-drive','tail-circuit',.96,/back|plate|jaw|tail/i],
 'azure-bird':['frost-glide','arched-canopy','ice-wing-plunge','return-arc',.81,/wing|tail|wrist|crest/i],
 'flame-lion':['neck-coil','brace-armour-facet','lower-shoulder-drive','flute-wave-release',1.10,/paw|head|mane|flame|tail/i],
 'blood-puffer':['petal-bloom','brace-armour-facet','petal-gather','paired-arc',.78,/spine|gill|fin|tail/i],
 'blood-bear':['plant-forefoot','brace-armour-facet','lower-shoulder-drive','side-rake',1.09,/arm|shoulder|claw|mane/i],
 'black-leopard':['low-slide','side-dash','land-behind','paired-arc',.90,/paw|limb|tail|head/i],
 'fire-kite':['ice-edge-skim','ice-wings-fold','ice-wing-plunge','frost-glide',1.03,/wing|tail|fire|feather/i],
 'white-drake':['plant-forefoot','turn-armour-facet','lower-shoulder-drive','paired-arc',1.00,/plate|leg|neck|tail/i],
 'dark-turtle':['petal-gather','brace-armour-facet','tail-circuit','plant-forefoot',.73,/head|neck|leg|shell|tail/i],
 swan:['frost-glide','arched-canopy','tail-circuit','return-arc',.82,/neck|wing|left|right|tail/i],
 'black-yao':['half-beat-set','arched-canopy','side-rake','quiet-neck-unwind',1.01,/robe|cloth|mask|arm|hand/i],
 'star-furnace':['flute-count-in','petal-gather','petal-bloom','flute-wave-release',.79,/rim|shell|door|lid|ember/i],
 'sky-vine':['ground-weave','roots-close','arched-canopy','arched-bough',1.04,/branch|leaf|tip|stem|root/i],
 'dragon-wand':['straight-arc','arched-canopy','neck-coil','lower-shoulder-drive',1.04,/shaft|dragon|head|coil/i],
 'snake-wand':['neck-coil','flute-count-in','tail-circuit','side-rake',1.01,/shaft|snake|head|tail|coil/i],
 dream:['petal-gather','flute-count-in','paired-arc','petal-bloom',.89,/shard|mirror|core|mesh|ribbon/i],
 gem:['petal-bloom','turn-armour-facet','paired-arc','petal-gather',.73,/prism|core|facet|frame|shard/i]
};
for(const [id,row] of Object.entries(rows)){
 const f=all[id];if(!f)continue;
 const strong=row[4],joint=row[5],k=f.moves;
 k.forEach((move,i)=>{
   const cue=move.ops.find(o=>o.op==='footwork')?.cue;
   if(!cue||A.defs[cue])return;
   const proto=A.defs[row[i].toLowerCase()],max=move.tag==='heavy'?1.06:.94;
   if(!proto)return;
   const speed=1+(3-f.speed)*.037+Math.max(0,move.cost)*.024;
   const weight=(.90+move.cost*.048+(move.priority>1?.037:0))*strong;
   // An anatomical turn remains recognizably the same voicing in every view;
   // speed, brace depth and lift are based on the spirit and resource costs.
   A.defs[cue]={style:proto.style,span:Math.round(Math.max(330,Math.min(620,proto.span*speed))),
    part:joint,bias:Math.min(.40,proto.bias*strong),
    k:proto.k.map(([t,x,y,p,yaw,bank])=>[t,
      Math.max(-.27,Math.min(.34,x*weight)),Math.max(-.13,Math.min(.29,y*max*strong)),
      p*max, yaw*weight,bank*(.84+strong*.18)])};
 });
}
})();
