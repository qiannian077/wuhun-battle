import {startVisual,stepVisual} from './motion-clock.mjs';
import * as T from 'three';
import {catalogueLoader} from './vault-loader.mjs';

import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function makeEngine(onError=()=>{},onNetwork=()=>{},onPilot=()=>{}){
const stage={dataset:{},size:{width:130,height:130}};
const ang={value:0};
const status={textContent:''};
const poses={},meta={},requestedKits=new Set();let trackRegistry=null,battleKit=false;
 async function warmTracks(id){
   if(poses[id]&&meta[id])return;
   try{
     if(!trackRegistry)trackRegistry=import('./pilot-tracks/registry.mjs');
     const read=await trackRegistry,result=await read.forActor(id);
     if(!result)throw Error('缺少专属骨骼动作');
     poses[id]=result.pose;meta[id]=result.notes;
     if(!requestedKits.has(result.packageName)){requestedKits.add(result.packageName);onNetwork({type:'combat-kit',id,group:result.packageName});}
   }catch(e){trackRegistry=null;throw e;}
 }
 const loader=new GLTFLoader();let output=null,outputContext=null,blocked=false,onReady=null;
const stageTreatment=Object.freeze({
 'blue-grass':{framing:'small radial foliage',scale:.88,look:[1.22,1.42,-4.31],fill:1.02,rim:.48,pct:1.23,floor:10,dayPct:.90,aimY:0},
 'seven-tower':{framing:'tall relic',scale:.90,look:[1.81,1.08,-4.20],fill:.86,rim:.44,pct:1.16,floor:6,dayPct:1.05,aimY:-.013},
 'white-tiger':{framing:'running quadruped',scale:.97,look:[2.25,1.02,-4.05],fill:.45,rim:.22,pct:1.08,floor:4,aimY:.016},
 'soft-rabbit':{framing:'small leaping mammal',scale:.70,look:[2.2,1.30,-4.1],fill:.65,rim:.26,pct:1.12,floor:8,aimY:.07},
 'ghost-cat':{framing:'low running mammal',scale:.94,look:[2.58,1.20,-4.0],fill:.94,rim:.55,pct:1.19,floor:13,aimY:.013},
 'ice-phoenix':{framing:'wing spread',scale:.83,look:[2.02,1.44,-4.00],fill:.55,rim:.28,pct:1.13,floor:6,aimY:.012},
 'manta':{framing:'low horizontal swimmer',scale:.91,look:[1.55,2.63,-4.10],fill:.89,rim:.34,pct:1.18,floor:11,aimY:.03},
 'jade-snake':{framing:'coiled floor silhouette',scale:.85,look:[1.62,2.47,-4.32],fill:.85,rim:.47,pct:1.14,floor:8,aimY:.025},
 'clear-hammer':{framing:'hinged museum relic',scale:.91,look:[1.92,1.37,-4.15],fill:.60,rim:.38,pct:1.16,floor:8,aimY:.01},
 'sea-flute':{framing:'thin horizontal instrument',scale:1.02,look:[1.8,1.76,-4.20],fill:.80,rim:.40,pct:1.22,floor:11,aimY:.01},
 'ghost':{framing:'upright cloth silhouette',scale:1.01,look:[1.85,1.26,-4.13],fill:1.11,rim:.65,pct:1.24,floor:13,aimY:.02},
 'bone-dragon':{framing:'wide rib and wing',scale:.88,look:[1.91,1.31,-4.08],fill:.64,rim:.34,pct:1.13,floor:7,aimY:.02},
 'nine-tower':{framing:'tall multi-tier relic',scale:1.01,look:[1.8,1.13,-4.19],fill:.89,rim:.35,pct:1.18,floor:7,aimY:.01},
 'blue-dragon':{framing:'wide grounded winger',scale:.94,look:[3.46,1.39,-3.61],fill:.86,rim:.41,pct:1.19,floor:10,dayPct:.93,aimY:.037},
 'evil-phoenix':{framing:'split primary feather and long tail',scale:.92,look:[2.50,1.36,-4.03],fill:1.07,rim:.48,pct:1.29,floor:39,dayPct:.96,dayFloor:.96,aimY:.018},
 'mammoth':{framing:'wide shoulder and trunk',scale:.91,look:[2.80,1.23,-4.04],fill:.59,rim:.31,pct:1.14,floor:7,dayPct:.99,aimY:.010},
 'jade-emperor':{framing:'low coils and raised neck',scale:.92,look:[1.66,2.45,-4.20],fill:.76,rim:.36,pct:1.15,floor:10,dayPct:.91,aimY:.009},
 'swift':{framing:'leveled air corridor',scale:.94,look:[2.20,1.80,-4.45],fill:.67,rim:.30,pct:1.12,floor:8,dayPct:.96,aimY:.033,aimRight:.135},
 'gold-croc':{framing:'long low armored bank shape',scale:.94,look:[2.89,1.68,-4.07],fill:.62,rim:.31,pct:1.12,floor:8,dayPct:.96,aimY:.01},
 'star-furnace':{framing:'deep hollow relic and rim',scale:.87,look:[2.00,1.83,-4.17],fill:.74,rim:.33,pct:1.16,floor:8,dayPct:1.03,aimY:-.009},
 'board-game':{framing:'angled wide board and pieces',scale:.88,look:[1.40,3.85,-3.50],fill:.59,rim:.25,pct:1.12,floor:6,dayPct:.99,aimY:.016},
 'fire-lord':{framing:'heavy upright shoulders and open torso',scale:.92,look:[2.25,1.32,-4.38],fill:.87,rim:.41,pct:1.19,floor:11,dayPct:.97,aimY:.006},
 'dream':{framing:'thick fragments in spaced volume',scale:.96,look:[2.3,1.36,-4.27],fill:.75,rim:.42,pct:1.14,floor:8,dayPct:.99,aimY:-.006},
 'begonia':{framing:'nine-floret crown and resting root',scale:.88,look:[1.70,1.69,-4.19],fill:.65,rim:.36,pct:1.12,floor:7,dayPct:.95,aimY:.004},
 'death-spider':{framing:'eight-foot low shell and mouth silhouette',scale:.94,look:[-2.2,1.85,4.35],fill:.98,rim:.43,pct:1.31,floor:31,dayPct:.95,dayFloor:1.2,aimY:.02},
 'dolphin':{framing:'surface swimmer, trunk and fluke',scale:.90,look:[2.44,1.60,-4.14],fill:.67,rim:.32,pct:1.16,floor:11,dayPct:.95,dayFloor:1.2,aimY:.04},
 'rhino':{framing:'broad armored shoulder and flank',scale:.91,look:[2.3,.87,-4.1],fill:.71,rim:.31,pct:1.17,floor:19,dayPct:.97,dayFloor:1.3,aimY:.015},
 'six-angel':{framing:'three-tier wings and tall body',scale:1.05,look:[1.67,1.17,-4.58],fill:.55,rim:.31,pct:1.11,floor:8,dayPct:.96,dayFloor:1.2,aimY:.04},
 'xuanwu':{framing:'wide raised shell and short pillars',scale:.91,look:[2.25,1.70,-4.19],fill:.72,rim:.34,pct:1.17,floor:12,dayPct:.97,dayFloor:1.5,aimY:.02},
 'sea-horse':{framing:'curled rising seahorse and thin palette',scale:1.045,look:[2.60,1.28,-3.99],fill:.76,rim:.35,pct:1.16,floor:10,dayPct:.94,dayFloor:1.0,aimY:-.022},
 'sea-god':{framing:'tall figure and separately suspended disc',scale:.92,look:[2.44,1.08,-4.17],fill:.67,rim:.35,pct:1.13,floor:10,dayPct:.96,dayFloor:1.2,aimY:.005},
 'black-yao':{framing:'wide door and layered cloth shadow',scale:.93,look:[2.32,1.13,-4.14],fill:.97,rim:.47,pct:1.23,floor:28,dayPct:.94,dayFloor:1.0,aimY:.008},
 'sunflower':{framing:'open disk and silhouette of petals',scale:.91,look:[1.87,1.66,-4.13],fill:.58,rim:.29,pct:1.11,floor:9,dayPct:.94,dayFloor:1.0,aimY:.018},
 'gem':{framing:'angular core and small inlaid prongs',scale:.87,look:[2.06,1.72,-4.14],fill:.69,rim:.36,pct:1.15,floor:12,dayPct:.95,dayFloor:1.0,aimY:.013},
 'luo':{framing:'low seated big ears and belly',scale:.86,look:[2.11,1.38,-4.36],fill:.68,rim:.29,pct:1.12,floor:10,dayPct:.95,dayFloor:1.0,aimY:.019},
 'sea-star':{framing:'five low contact arms in a slanted disk',scale:.90,look:[2.07,2.64,-4.20],fill:.70,rim:.31,pct:1.15,floor:13,dayPct:.94,dayFloor:1.2,aimY:-.012},
 'four-eye':{framing:'perched owl and side fanned wings',scale:.95,look:[1.88,1.30,4.30],fill:.68,rim:.33,pct:1.14,floor:13,dayPct:.96,dayFloor:1.0,aimY:.012},
 'dark-turtle':{framing:'low flat rim and weight shifting legs',scale:.93,look:[2.72,1.62,-3.70],fill:.84,rim:.34,pct:1.21,floor:23,dayPct:.95,dayFloor:1.0,aimY:.014},
 'flame-lion':{framing:'strong tabby shoulders and layered mane',scale:.845,look:[2.63,1.24,-4.34],fill:.73,rim:.35,pct:1.16,floor:15,dayPct:.96,dayFloor:1.0,aimY:.02},
 'blood-puffer':{framing:'buoyant round body and short flippers',scale:.805,look:[2.28,1.48,-4.18],fill:.66,rim:.31,pct:1.15,floor:13,dayPct:.95,dayFloor:1.0,aimY:.013},
 'fox':{framing:'slender quadruped, ear and separate tails',scale:.857,look:[2.44,1.12,-4.23],fill:.69,rim:.34,pct:1.14,floor:14,dayPct:.96,dayFloor:1.15,aimY:.020},
 'chrysanthemum':{framing:'curling petal disc in top-forward projection',scale:.91,look:[1.75,2.02,-4.22],fill:.57,rim:.31,pct:1.12,floor:11,dayPct:.93,dayFloor:1.0,aimY:.006},
 'skeleton':{framing:'upright hollow figure and leg fulcrum',scale:.94,look:[2.34,1.26,-4.28],fill:.56,rim:.30,pct:1.12,floor:11,dayPct:.89,dayFloor:1.1,aimY:.01},
 'fire-shadow':{framing:'low clay figure and separating coat',scale:.91,look:[2.23,1.31,-4.10],fill:1.02,rim:.45,pct:1.23,floor:28,dayPct:.95,dayFloor:1.4,aimY:.025},
 'candy':{framing:'small joined objects and lid seams',scale:1.00,look:[1.84,1.57,-4.31],fill:.68,rim:.31,pct:1.15,floor:14,dayPct:.96,dayFloor:1.0,aimY:.012,aimRight:-.04},
 'sky-vine':{framing:'stone support and extended tendrils',scale:.97,look:[2.52,1.76,4.83],fill:.78,rim:.36,pct:1.18,floor:19,dayPct:.92,dayFloor:1.0,aimY:.022},
 'sausage':{framing:'compact supported shape with two loose knots',scale:.955,look:[2.11,1.66,-4.27],fill:.66,rim:.32,pct:1.14,floor:13,dayPct:.96,dayFloor:1.0,aimY:.008,aimRight:-.022},
 'gorilla':{framing:'knuckle bearing, upright chest and long forearms',scale:.90,look:[3.35,1.22,-4.35],fill:.81,rim:.37,pct:1.18,floor:19,dayPct:.96,dayFloor:1.1,aimY:.015},
 'azure-bird':{framing:'long neck and thin fan at full wingspan',scale:.91,look:[1.97,1.38,-4.26],fill:.61,rim:.33,pct:1.14,floor:13,dayPct:.93,dayFloor:1.1,aimY:.025},
 'white-drake':{framing:'ground armor belting and low tail arc',scale:.90,look:[-3.00,.98,-3.90],fill:.61,rim:.33,pct:1.13,floor:11,dayPct:.94,dayFloor:1.1,aimY:.012},
 'illusion-serpent':{framing:'negative space between two airborne sections',scale:1.032,look:[3.98,1.62,3.59],fill:.70,rim:.43,pct:1.17,floor:16,dayPct:.95,dayFloor:1.1,aimY:.015},
 'blood-bear':{framing:'shifted weight below asymmetric shoulder shields',scale:.858,look:[1.81,.88,-4.45],fill:.77,rim:.40,pct:1.18,floor:18,dayPct:.94,dayFloor:1.1,aimY:.010},
 'leopard':{framing:'low forepaw toss and long horizontal motion',scale:.96,look:[3.15,1.13,-4.40],fill:.80,rim:.39,pct:1.19,floor:20,dayPct:.95,dayFloor:1.1,aimY:.019},
 'blue-empress':{framing:'branch crown above grounded white root',scale:.92,look:[1.76,1.72,-4.20],fill:.79,rim:.43,pct:1.20,floor:18,dayPct:.91,dayFloor:1.0,aimY:.012},
 'thorn':{framing:'branch tension and fixed spreading roots',scale:.95,look:[1.98,1.68,4.15],fill:.76,rim:.41,pct:1.17,floor:17,dayPct:.93,dayFloor:1.0,aimY:.017},
 'staff':{framing:'high enclosure and ring outline',scale:.90,look:[2.04,1.34,-4.38],fill:.66,rim:.38,pct:1.15,floor:13,dayPct:.94,dayFloor:1.0,aimY:.010},
 'windbell':{framing:'narrow downturned wing tips and wrist profile',scale:.91,look:[1.25,1.79,4.30],fill:.72,rim:.34,pct:1.15,floor:16,dayPct:.93,dayFloor:1.1,aimY:.013,aimRight:-.026},
 'swan':{framing:'S-curved neck and two half-submerged hind feet',scale:.79,look:[2.74,1.74,-4.15],fill:.55,rim:.30,pct:1.10,floor:9,dayPct:.91,dayFloor:1.0,aimY:.021},
 'bear':{framing:'round ears and palmar support',scale:.78,look:[2.65,1.38,-4.38],fill:.71,rim:.32,pct:1.15,floor:14,dayPct:.94,dayFloor:1.1,aimY:.019},
 'fire-wolf':{framing:'front muzzle, nearby first paw and falling tail',scale:.74,look:[-2.85,1.33,-4.25],fill:.72,rim:.39,pct:1.18,floor:17,dayPct:.95,dayFloor:1,aimY:.015},
 'double-wolf':{framing:'staggered heads and shoulder',scale:.91,look:[2.43,1.70,-4.48],fill:.73,rim:.36,pct:1.16,floor:15,dayPct:.94,dayFloor:1.1,aimY:.010},
 'sea-dragon':{framing:'tail visible through highest roll',scale:.915,look:[2.32,1.67,-4.53],fill:.73,rim:.42,pct:1.18,floor:17,dayPct:.93,dayFloor:1.1,aimY:.013},
 'thunder-eagle':{framing:'wing ledges and claw silhouette',scale:.916,look:[1.96,1.73,-4.69],fill:.73,rim:.40,pct:1.17,floor:16,dayPct:.94,dayFloor:1.1,aimY:.018},
 'soul-spider':{framing:'front mouth gap and branch leg outlines',scale:.84,look:[-2.40,1.45,4.30],fill:.70,rim:.35,pct:1.16,floor:16,dayPct:.93,dayFloor:1.1,aimY:.006},
 'seven-sword':{framing:'split mineral installation',scale:.91,look:[1.64,1.65,-4.86],fill:.65,rim:.34,pct:1.12,floor:11,dayPct:.93,dayFloor:1.0,aimY:.012},
 'sea-spear':{framing:'thick shell volumes individually visible',scale:.94,look:[2.67,1.67,-4.32],fill:.66,rim:.32,pct:1.13,floor:11,dayPct:.94,dayFloor:1,aimY:.014},
 'dragon-staff':{framing:'footing and stationary ensemble legibility',scale:.91,look:[2.80,1.63,-4.28],fill:.68,rim:.36,pct:1.14,floor:14,dayPct:.93,dayFloor:1,aimY:-.013},
 'etched-rod':{framing:'flat relief face and hollow sleeve',scale:.93,look:[2.40,1.58,-4.50],fill:.67,rim:.36,pct:1.14,floor:14,dayPct:.93,dayFloor:1,aimY:.017},
 'dragon-wand':{framing:'horizontal clasp, cord and planted socket',scale:.95,look:[2.25,1.74,-4.24],fill:.69,rim:.38,pct:1.15,floor:14,dayPct:.94,dayFloor:1.1,aimY:.016},
'fire-dragon':{framing:'membrane silhouette and four anchor feet',scale:.82,look:[2.74,1.47,-3.95],fill:.72,rim:.39,pct:1.16,floor:17,dayPct:.94,dayFloor:1,aimY:.015},
 'lone-wolf':{framing:'narrow brisk torso with tucked standing feet',scale:.73,look:[2.8,1.24,-4.55],fill:.73,rim:.36,pct:1.16,floor:16,dayPct:.95,dayFloor:1.1,aimY:.020},
 'fire-unicorn':{framing:'short forearms and brow ornament over seated tail',scale:.81,look:[3.10,1.45,-4.27],fill:.72,rim:.38,pct:1.16,floor:14,dayPct:.94,dayFloor:1.1,aimY:.019},
 'thunder-spider':{framing:'fine front appendages and separate long feet',scale:.9,look:[2.74,1.8,-3.89],fill:.74,rim:.36,pct:1.15,floor:13,dayPct:.94,dayFloor:1.0,aimY:.015},
 'black-leopard':{framing:'low feline and new airborne arc',scale:.83,look:[2.38,1.08,-4.29],fill:.78,rim:.41,pct:1.19,floor:18,dayPct:.94,dayFloor:1.1,aimY:.023},
 'fire-kite':{framing:'slender forest bird with visible split tail',scale:.84,look:[1.66,1.74,-4.58],fill:.70,rim:.40,pct:1.17,floor:15,dayPct:.93,dayFloor:1.1,aimY:.015},
 'spear':{framing:'stepped exhibit imprints read over stone',scale:.94,look:[1.72,1.64,4.22],fill:.68,rim:.33,pct:1.13,floor:12,dayPct:.94,dayFloor:1,aimY:.016},
 'moonblade':{framing:'two separated moon arcs and negative space',scale:.994,look:[1.45,1.39,-4.43],fill:.70,rim:.35,pct:1.14,floor:14,dayPct:.93,dayFloor:1.1,aimY:.013},
 'light-bow':{framing:'flared feather layers, retain different visual weight',scale:.95,look:[2.39,1.53,-4.22],fill:.68,rim:.34,pct:1.13,floor:13,dayPct:.93,dayFloor:1,aimY:.016},
 'snake-spear':{framing:'three spaced strata of fossil relief',scale:.97,look:[1.55,1.60,4.2],fill:.71,rim:.36,pct:1.14,floor:14,dayPct:.92,dayFloor:1,aimY:.017},
 'snake-wand':{framing:'opposing thick rings over a planted exhibit base',scale:.92,look:[2.27,1.61,-4.19],fill:.69,rim:.36,pct:1.14,floor:13,dayPct:.93,dayFloor:1,aimY:.013}
});
 let appliedTreatment=null,stageScopes='normal',stageLight='twilight';let diagnosticPhase=null;
 const stableProbe=location.hostname==='127.0.0.1'&&new URLSearchParams(location.search).get('art-phase')==='1';
 
let effort=null,reaction=null,rig=null,sampleSignature='';const pilotVector=new T.Vector3(),Q=new T.Quaternion(),rot=new T.Euler(),cameraRight=new T.Vector3(),lastPilotKey={x:0,y:0,z:0};

const files={"blue-grass":{"white":"blue-grass.white.2e22cc64022d.glb","material":"blue-grass.material.99ec223e4365.glb"},"soft-rabbit":{"white":"soft-rabbit.white.8a1236c19359.glb","material":"soft-rabbit.material.b9b7f08a929a.glb"},"clear-hammer":{"white":"clear-hammer.white.914e89cd0c7f.glb","material":"clear-hammer.material.dae31023e201.glb"},"white-tiger":{"white":"white-tiger.white.bc9146a01fb1.glb","material":"white-tiger.material.c50778666380.glb"},"seven-tower":{"white":"seven-tower.white.6adf16cc4e02.glb","material":"seven-tower.material.d7c2d357431d.glb"},"ghost-cat":{"white":"ghost-cat.white.5147f27f0da2.glb","material":"ghost-cat.material.eff623475af2.glb"},"sausage":{"white":"sausage.white.7bdf39e239b1.glb","material":"sausage.material.4aea015a2690.glb"},"evil-phoenix":{"white":"evil-phoenix.white.e0c7c7356013.glb","material":"evil-phoenix.material.f2f5194c7a70.glb"},"nine-tower":{"white":"nine-tower.white.beb2f42e375e.glb","material":"nine-tower.material.5be36d1665fd.glb"},"blue-empress":{"white":"blue-empress.white.1b090e03eb09.glb","material":"blue-empress.material.bdbb79766928.glb"},"death-spider":{"white":"death-spider.white.245aab9a68e8.glb","material":"death-spider.material.b2ea2bcdf53d.glb"},"soul-spider":{"white":"soul-spider.white.6aab3fe2e385.glb","material":"soul-spider.material.aa24320a1f9d.glb"},"six-angel":{"white":"six-angel.white.103d6613db7b.glb","material":"six-angel.material.1194062597c5.glb"},"sea-god":{"white":"sea-god.white.0ace20546ee3.glb","material":"sea-god.material.fc01d51ad12b.glb"},"seven-sword":{"white":"seven-sword.white.d06b3aa3a546.glb","material":"seven-sword.material.6811c93d45c9.glb"},"chrysanthemum":{"white":"chrysanthemum.white.a238a8102441.glb","material":"chrysanthemum.material.c4bd408d8899.glb"},"jade-emperor":{"white":"jade-emperor.white.86b74510b6ed.glb","material":"jade-emperor.material.fac1b37d8ec4.glb"},"bone-dragon":{"white":"bone-dragon.white.b55cf80bbace.glb","material":"bone-dragon.material.945879c632f8.glb"},"ghost":{"white":"ghost.white.a5c16258ea1f.glb","material":"ghost.material.d801f64a0867.glb"},"fox":{"white":"fox.white.b4a8dedbc072.glb","material":"fox.material.a60c4d6a3c02.glb"},"luo":{"white":"luo.white.9c37277e5090.glb","material":"luo.material.446d7780e99e.glb"},"four-eye":{"white":"four-eye.white.a4d05c7f03c7.glb","material":"four-eye.material.63efa35fd82a.glb"},"bear":{"white":"bear.white.77299f357808.glb","material":"bear.material.18f7349af538.glb"},"fire-dragon":{"white":"fire-dragon.white.1f3a0c3a9ec9.glb","material":"fire-dragon.material.d8b751920173.glb"},"swift":{"white":"swift.white.ff9a851ef08c.glb","material":"swift.material.48e2c7834512.glb"},"spear":{"white":"spear.white.7cae637bb2b9.glb","material":"spear.material.ba534f865bcf.glb"},"rhino":{"white":"rhino.white.fc197bc19944.glb","material":"rhino.material.b5d502db2756.glb"},"jade-snake":{"white":"jade-snake.white.21caf013ec98.glb","material":"jade-snake.material.4b314d6f558f.glb"},"staff":{"white":"staff.white.6ef779e34576.glb","material":"staff.material.74da1485e7ee.glb"},"blue-dragon":{"white":"blue-dragon.white.b0c03841e64a.glb","material":"blue-dragon.material.c0ebf3689a17.glb"},"xuanwu":{"white":"xuanwu.white.ed90148144d9.glb","material":"xuanwu.material.0ee2a0196138.glb"},"windbell":{"white":"windbell.white.6dc1813dc040.glb","material":"windbell.material.3d74fea6914d.glb"},"leopard":{"white":"leopard.white.c9eb556dc855.glb","material":"leopard.material.be75cba844e1.glb"},"begonia":{"white":"begonia.white.2dd73de52415.glb","material":"begonia.material.84449868a6d8.glb"},"fire-wolf":{"white":"fire-wolf.white.6c3c6981c7bf.glb","material":"fire-wolf.material.8eddc559b5fa.glb"},"gorilla":{"white":"gorilla.white.3ceab677330f.glb","material":"gorilla.material.5c08eee6a099.glb"},"lone-wolf":{"white":"lone-wolf.white.45949b61a3dc.glb","material":"lone-wolf.material.ce9bad6ba0b8.glb"},"skeleton":{"white":"skeleton.white.5a15997d5630.glb","material":"skeleton.material.0262ce4184e5.glb"},"mammoth":{"white":"mammoth.white.348152ed6b58.glb","material":"mammoth.material.4a4c9234f244.glb"},"fire-shadow":{"white":"fire-shadow.white.532f9a90fac5.glb","material":"fire-shadow.material.4f765e0eee37.glb"},"fire-unicorn":{"white":"fire-unicorn.white.b99aec7f0efe.glb","material":"fire-unicorn.material.334bd3ca8297.glb"},"ice-phoenix":{"white":"ice-phoenix.white.d75523d2f0ab.glb","material":"ice-phoenix.material.3f4e93b4c050.glb"},"dolphin":{"white":"dolphin.white.6feb0cebb397.glb","material":"dolphin.material.7882ea3929cd.glb"},"double-wolf":{"white":"double-wolf.white.0b87adca8aaf.glb","material":"double-wolf.material.94edb21b343b.glb"},"thunder-spider":{"white":"thunder-spider.white.a2f477abe1f7.glb","material":"thunder-spider.material.87476fe2f5af.glb"},"thunder-eagle":{"white":"thunder-eagle.white.f50a637ed8f2.glb","material":"thunder-eagle.material.41225ca462d7.glb"},"sunflower":{"white":"sunflower.white.d03a9524dd8f.glb","material":"sunflower.material.f3bb1fb88369.glb"},"thorn":{"white":"thorn.white.a7543c2b52c3.glb","material":"thorn.material.adeedd4e69a7.glb"},"moonblade":{"white":"moonblade.white.83fe7f60ad68.glb","material":"moonblade.material.8a944b55fa83.glb"},"sea-dragon":{"white":"sea-dragon.white.711e3cfabc53.glb","material":"sea-dragon.material.e9209b2ac1c0.glb"},"sea-horse":{"white":"sea-horse.white.61632ec158fe.glb","material":"sea-horse.material.f2522895bdb0.glb"},"sea-star":{"white":"sea-star.white.62bde0060c56.glb","material":"sea-star.material.7e8d9fbc1ca0.glb"},"manta":{"white":"manta.white.4b47872e78d0.glb","material":"manta.material.e44789639d4e.glb"},"sea-flute":{"white":"sea-flute.white.181f7d5342f9.glb","material":"sea-flute.material.3fc4ff02f57f.glb"},"sea-spear":{"white":"sea-spear.white.fa401e8e46e9.glb","material":"sea-spear.material.c3f876f9a257.glb"},"illusion-serpent":{"white":"illusion-serpent.white.01de9e3c2aea.glb","material":"illusion-serpent.material.e6a9aa0ff2cc.glb"},"fire-lord":{"white":"fire-lord.white.dba2c7c689ae.glb","material":"fire-lord.material.545b38d14fe2.glb"},"gold-croc":{"white":"gold-croc.white.100ad2906e44.glb","material":"gold-croc.material.29d05323f764.glb"},"azure-bird":{"white":"azure-bird.white.4da4d1248f4c.glb","material":"azure-bird.material.fa56dc436c42.glb"},"flame-lion":{"white":"flame-lion.white.8863ee064e16.glb","material":"flame-lion.material.59e81a1581d2.glb"},"light-bow":{"white":"light-bow.white.293713b937ae.glb","material":"light-bow.material.53924fb6f8c1.glb"},"dragon-staff":{"white":"dragon-staff.white.5c01c33c867e.glb","material":"dragon-staff.material.0d4671b57278.glb"},"snake-spear":{"white":"snake-spear.white.16db26903120.glb","material":"snake-spear.material.15c132c21ab6.glb"},"blood-puffer":{"white":"blood-puffer.white.ef141d6507d2.glb","material":"blood-puffer.material.338c0dc7da21.glb"},"blood-bear":{"white":"blood-bear.white.6611601588b1.glb","material":"blood-bear.material.c6786c9bb6ec.glb"},"black-leopard":{"white":"black-leopard.white.870fff82db22.glb","material":"black-leopard.material.596544a03ccf.glb"},"fire-kite":{"white":"fire-kite.white.49e0b763955d.glb","material":"fire-kite.material.f566a49f2f86.glb"},"white-drake":{"white":"white-drake.white.cf8de2bfa56d.glb","material":"white-drake.material.71d133fb1045.glb"},"candy":{"white":"candy.white.e4a4e733ccae.glb","material":"candy.material.05d6acee5ced.glb"},"board-game":{"white":"board-game.white.6e0b781f2cc7.glb","material":"board-game.material.fb51cd37f7c6.glb"},"etched-rod":{"white":"etched-rod.white.cf852f17b35d.glb","material":"etched-rod.material.04a2440428ef.glb"},"black-yao":{"white":"black-yao.white.0faedc603d67.glb","material":"black-yao.material.ece240839b7e.glb"},"star-furnace":{"white":"star-furnace.white.5e0d963ba81c.glb","material":"star-furnace.material.699276d25f27.glb"},"sky-vine":{"white":"sky-vine.white.542fcf67f8be.glb","material":"sky-vine.material.4cd1340d908c.glb"},"dragon-wand":{"white":"dragon-wand.white.012e7a50b82e.glb","material":"dragon-wand.material.45fbb9b42ac0.glb"},"snake-wand":{"white":"snake-wand.white.7b2663248e75.glb","material":"snake-wand.material.d3c9eb49a4b9.glb"},"dream":{"white":"dream.white.165cb508ffce.glb","material":"dream.material.942b5b3f34c0.glb"},"dark-turtle":{"white":"dark-turtle.white.5047f78b1127.glb","material":"dark-turtle.material.1fa3a94390b9.glb"},"gem":{"white":"gem.white.045342ec0e81.glb","material":"gem.material.9fb4d68531dd.glb"},"swan":{"white":"swan.white.ac9fbad382eb.glb","material":"swan.material.ab2fc4fffb38.glb"}};
const ids={"blue-grass": ["蓝银草", "十一狭叶的弧度和实根冠，主叶脉随叶走　根冠不动，叶尖滞后收拢与弹出", [1.9, 1.13, -4.29], 1.03, ""], "soft-rabbit": ["柔骨兔", "长脚掌与短鼻，落地时耳根不同方向　后腿先蹬，四足腾空后先前掌接地", [1.9, 1.13, -4.29], 1.03, ""], "clear-hammer": ["昊天锤", "横向双砧与夹腰榫，握把和端面真实厚度　绕真实握点蓄势、落端、停顿再回弹", [1.9, 1.13, -4.29], 1.03, ""], "white-tiger": ["白虎", "大猫前肩体块、虎吻和厚掌，不靠纹样认虎　四脚逐步承力，肩胛随对侧步幅起伏", [1.9, 1.13, -4.29], 1.03, ""], "seven-tower": ["七宝琉璃塔", "七层由重底到尖刹的收分，各檐有底托　底先稳，檐下细件错相停稳", [1.9, 1.13, -4.29], 1.03, ""], "ghost-cat": ["幽冥灵猫", "胸腹低，耳宽，尾尖上勾，不像豹；骨架更纤细　侧压前掌，尾巴抵消侧移", [1.9, 1.13, -4.29], 1.03, ""], "sausage": ["香肠", "鼓起肠衣、双端绳扣和内收端结，不是椭球　一端轻压，肠衣回弹而绳结只小幅滞后", [1.9, 1.13, -4.29], 1.03, ""], "evil-phoenix": ["邪火凤凰", "轴对称的冠火源自凤冠，尾焰有多条羽骨　先并翼再立胸展开，长尾后到", [1.9, 1.13, -4.29], 1.03, ""], "nine-tower": ["九宝琉璃塔", "九重塔心和镂空窗；七宝没有的外檐框架　底内层与上镜依次搭合，各自停止", [1.9, 1.13, -4.29], 1.03, ""], "blue-empress": ["蓝银皇", "主根分二股的冠伞，外生叶缠成护冠　内叶护冠，外叶更迟收并回位", [1.9, 1.13, -4.29], 1.03, ""], "death-spider": ["死亡蛛皇", "沉低背甲、倒伏重心、外展螯肢，腿粗根窄尖　左右四对腿交替，螯叠下又回到前方", [1.9, 1.13, -4.29], 1.03, ""], "soul-spider": ["噬魂蛛皇", "长纤腿、尖背与分别可动的内外口器　先探两前足再抬腹，触地法线验证", [1.9, 1.13, -4.29], 1.03, ""], "six-angel": ["六翼天使", "人形胸甲与三对不同功能的真羽层　上翼升、侧翼挡、下翼制动先后分开", [1.9, 1.13, -4.29], 1.03, ""], "sea-god": ["海神", "承重的人形鞋足/裙摆和三叉戟握点，潮服非鱼尾　转戟时腕先动，垂带留惯性", [1.9, 1.13, -4.29], 1.03, ""], "seven-sword": ["七杀剑", "刃脊向尖收敛，两面的刃材过渡真实　沿剑心正斩→反挑，保持握点熟悉", [1.9, 1.13, -4.29], 1.03, ""], "chrysanthemum": ["奇茸通天菊", "卷瓣盘，外瓣厚过内蕊，根叶不对称　外圈先迎弹开、花心落后展开", [1.9, 1.13, -4.29], 1.03, ""], "jade-emperor": ["碧磷蛇皇", "首尾不同截面、冠膜有厚度、眼窝真实内凹。　盘身不漂，首颈拉长，双侧冠肋随头错时打开。", [2.17, 1.9, -4.8], 1.14, ""], "bone-dragon": ["骨龙", "镂空分节肋架、几处贯通负空间与独立骨翅　肩股带动翼爪，尾椎接力反摆", [1.9, 1.13, -4.29], 1.03, ""], "ghost": ["鬼魅", "披垂宽度沿真实肩肘骨架，面具嵌在兜帽内　局部身侧消隐用结构藏在高领，不加烟", [1.9, 1.13, -4.29], 1.03, ""], "fox": ["妖狐", "后腿高胯，尖吻及厚尾根，尾不靠圆圈画　抬耳观察、低头再卷尾护侧", [1.9, 1.13, -4.29], 1.03, ""], "luo": ["罗三炮", "大耳杯、重腹、着地短腿和连续鼻褶　鼻先内收，真实颈抬8.1cm，短足与坐垫保持原点", [2.7, 1.18, -4.4], 1.06, ""], "four-eye": ["猫鹰", "猫鹰凹面盘、耳束、收拢飞羽和脚爪接枝特点　上下支撑结构真实接触，左右脚不漂，胸、头、耳分别迟滞", [1.88, 1.3, 4.3], 1.05, ""], "bear": ["大力金刚熊", "厚肩与圆鼓耳，后脚更圆，不作血魔甲肩　前掌向落点外旋，胸垂一拍再回", [1.9, 1.13, -4.29], 1.03, ""], "fire-dragon": ["火龙", "过肘厚腕支住薄翼膜，双翼折回不做贴片　肩胸先压，翼峰后展开，两前足错时卸力仍至少三足撑", [2.74, 1.4, -3.95], 1.11, ""], "swift": ["尖尾雨燕", "窄镰翼、短叉尾，小脚折在飞胸下而不做水鸟　两次短收翼峰34/72帧，翼展2.698→1.441m，推掠58.7cm", [1.8, 1.68, -4.55], 1.09, ""], "spear": ["破魂枪", "四块不同厚度的失落拓印与两枚钝圆展签，无实际武器结构　各拓印浮动展陈和签片错时归位，全部实体分开", [1.72, 1.64, 4.22], 1.06, ""], "rhino": ["板甲巨犀", "双角、厚肩、卷腹与可动甲带。　三足负重时低头，前臂压肩带，另一前蹄抬起。", [2.3, 0.87, 4.1], 1.06, ""], "jade-snake": ["碧磷蛇", "低窄长颈无冠芒，真正连续蛇身与颌口　贴地探头，微后拉尾卷留接地", [1.9, 1.13, -4.29], 1.03, ""], "staff": ["治疗权杖", "杖头围拢柔弧而非海矛尖锋，握区平顺　旋掌一小圈，杖环随轴回归", [1.9, 1.13, -4.29], 1.03, ""], "blue-dragon": ["蓝电霸王龙", "棱骨沿背到翼根，翼膜承力边，不是电芒徽章　脚爪压地，左右翼角按发力不同步", [1.9, 1.13, -4.29], 1.03, ""], "xuanwu": ["玄武龟", "高甲穹门与连续腹甲；甲缘同步露短粗四肢　收头缩四肢，再逐足外翻撑甲", [1.9, 1.13, -4.29], 1.03, ""], "windbell": ["风铃鸟", "短喙、窄身、针形飞羽和连续翼腕。　悬翔时手腕、针羽和折爪各处错相。", [1.25, 2.35, 4.3], 1.13, ""], "leopard": ["鬼豹", "低圆耳、宽包脊与窄腹，身形无黑纹外凸甲　短步实际位移1.45m，着地锚不漂，短瞬全腾空", [3.3, 1.15, -4.32], 1.06, "Pelvic saddle"], "begonia": ["九心海棠", "九幼蕊要由同一花托长出；内瓣厚折　花盘半开再回抱，细枝留后随动", [1.9, 1.13, -4.29], 1.03, ""], "fire-wolf": ["烈火苍狼", "弓背低伏、细尾和侧鬃；不套狮子的颈圈。　胸先落、脚掌支撑，尾比后膝晚19帧下垂。", [2.3, 0.92, 4.16], 1.06, ""], "gorilla": ["大力猩猩", "长前臂、宽背高肩与四瓣实际屈指背　四点支撑，数值质心向指背移8.95cm，不是实测力量", [3.8, 1.3, -4.4], 1.03, ""], "lone-wolf": ["独狼", "薄肋细颈、无鬃收腰，耳鼻尾不是烈火苍狼变色　停步后耳、鼻、尾三段峰30/49/66帧", [2.85, 1.15, -4.4], 1.09, ""], "skeleton": ["骷髅", "真骨件的关节铰接、椎体排布和骨架负空间　下颚打开，锁骨与前臂屈曲不穿插", [1.9, 1.13, -4.29], 1.03, ""], "mammoth": ["钻石猛犸", "台阶晶甲沿双肩，微曲长牙与独立柔鼻　长鼻向侧、前蹄驻足再把肩甲推前", [1.9, 1.13, -4.29], 1.03, ""], "fire-shadow": ["火影", "躯干压低，余烬面具和不对称布层。　脚尖先触地再放后跟，侧褶和内褶有各自延迟。", [1.26, 0.54, -4.1], 1.08, ""], "fire-unicorn": ["独角火暴龙", "厚胯沉尾，前臂极短，头骨一个实角　两脚钉住，骨盆压117mm，额角根始终嵌在额骨", [3.17, 1.42, -4.4], 1.1, ""], "ice-phoenix": ["冰凤凰", "泛冰薄锐几何附着真实扁长翅，别做火凤换色　双翼先护胸再锐折，尾羽掠地", [1.9, 1.13, -4.29], 1.03, ""], "dolphin": ["莹玉海豚", "镰状真背脊、短吻额和水平双尾叶　局部尾叶上下82.4cm，左右胸鳍峰值间隔10帧", [3.25, 1.6, -3.1], 1.04, ""], "double-wolf": ["疾风双头狼", "连续胸笼与两条深根颈区，耳缺和眉形左右相异　左抬闻、右先压，鼻峰相差33帧；三脚锁地", [3.2, 1.01, -4.18], 1.11, ""], "thunder-spider": ["雷蛛", "独立狭壳，八足在不同下撑位置；两前足托细丝　后六足承重，丝端实嵌两根前托，双前足峰值相差7帧", [2.72, 1.8, -3.77], 1.1, ""], "thunder-eagle": ["雷鹰", "大宽指翎、弯喙、短尾和接地时实际角度变化　左右先后34/36–37帧落停，胸部其后下沉17.11cm", [2.02, 1.41, -4.69], 1.1, ""], "sunflower": ["太阳花", "实体螺旋种盘、15瓣与弯茎　根锁定，主盘轴转向伴随两片叶变形", [1.86, 1.29, 4.25], 1.08, ""], "thorn": ["赤炎荆棘", "同一不规则根盘分三路卷茎，棘有弧钩和厚度　地底根锁住，远枝相互避开，侧支比主枝晚弯", [1.98, 1.68, 4.15], 1.08, ""], "moonblade": ["月刃", "手握环和月形弧刃连续，内外刀面真有厚度　两片独立绕握轴开合再归拢", [1.9, 1.13, -4.29], 1.03, ""], "sea-dragon": ["海龙", "窄水脊、扁鼻、封闭细鳃瓣和水平尾　尾叶上下净行程90cm，鳃侧位移4.46–5.28cm", [2.4, 1.73, -4.13], 1.1, ""], "sea-horse": ["海马", "吻管、外骨节、背膜与顺延卷尾　贴底收尾，背膜快微颤、躯干慢摆", [1.9, 1.13, -4.29], 1.03, ""], "sea-star": ["海星", "腹侧放射口槽，低档仍有真凹杯管足　四腕维持触底，一腕远管足抬21cm并回落", [2.21, 3.6, -3.95], 1.04, ""], "manta": ["魔鬼鱼", "宽翼平面有厚胸、头角双瓣与细尾　头瓣独动、胸鳍从根到末端传绒波", [1.9, 1.13, -4.29], 1.03, ""], "sea-flute": ["海魔笛", "握端的真声孔与开口面，节奏挂穗可动　吸息时斜抬，尾穗慢半拍落", [1.9, 1.13, -4.29], 1.03, ""], "sea-spear": ["海之矛", "三块悬浮潮壳有真壁厚和内壳纹，不做直杆与刺尖　三块标本独立绕装置慢开，不赋予道具武器功能", [2.6, 1.5, -4.16], 1.08, ""], "illusion-serpent": ["虚幻之蛇", "双重实体非幻影重复，单体薄背褶有真厚度　主和影均有16段脊轴，各有活动下颚，脊褶错相", [3.98, 1.62, 3.59], 1.11, ""], "fire-lord": ["火焰领主", "七片厚岩围出深胸腔，空手与两层护臂　前臂提起压落，真实贴合皮芯，f51–57完全驻停", [1.54, 0.54, -4.5], 1.04, ""], "gold-croc": ["黄金鳄王", "扁顶长吻、油厚背鳞和重尾，鳄颌真实铰链　低腹撑四足、下颌打开、宽尾蓄摆", [1.9, 1.13, -4.29], 1.03, ""], "azure-bird": ["青鸾", "长颈清宽翼、分层羽与开合双尾　上臂到腕传递折展，双足先落站稳", [1.9, 1.13, -4.29], 1.03, ""], "flame-lion": ["烈焰雄狮", "三圈鬃群及前肩有真实体积。　压胸后先探前掌再落，鬃束分三段晃动。", [-2.1, 0.69, -3.9], 1.01, ""], "light-bow": ["光翎神弓", "两片非对称羽页厚实、离散短刻片；无正常弓结构　两片残翎错时展面后停定，无拉弦、弹射", [2.39, 1.53, -4.22], 1.08, ""], "dragon-staff": ["盘龙棍", "连续立体盘龙绕三根透空亭柱，不是龙纹棍浅刻　外盘顶座分别错时展陈，192/108对局部零相交", [2.54, 1.6, -4.25], 1.02, ""], "snake-spear": ["蛇矛", "三块宽弧蛇形化石拓片错层，非矛杆或尖锋　展示凸肋在前后层错相，真实厚度来自塑形", [1.55, 1.6, 4.2], 1.07, ""], "blood-puffer": ["刺血河豚", "圆腹充气时可见内部厚度，24棘长在体表　骨控鼓体宽1.29倍，鳃瓣先于小胸鳍摆开", [2.65, 1.2, -3.6], 1.16, ""], "blood-bear": ["血魔狂熊", "不对称厚甲、侧视强肩、短耳深不突出　右掌探272mm，另三掌锁定，胸肩随着触地转移重量", [1.81, 0.8, -4.45], 1.08, ""], "black-leopard": ["黑纹鬼豹", "从背向前肩环绕的真浮纹，胸伏、腰收、短尾　带三点支撑的第四掌抬7.97cm，尾巴横向补5.6cm", [2.36, 0.96, -4.18], 1.06, ""], "fire-kite": ["烈火灵鸢", "长楔翼硬朗，较深的双叉尾和钩趾。　持续悬翔中收爪，腕和叉尾分时间发力。", [1.6, 1.84, -4.6], 1.09, ""], "white-drake": ["白甲地龙", "三条独立甲带压在低宽软躯体，胸腹不成块。　重心先着眼于支撑掌，尾尖迟滞带过。", [-3.0, 0.78, -3.9], 1.03, ""], "candy": ["糖豆", "熬糖的帽纹及不同凹面，不做完美圆球　小幅弹起，底部由接触压形", [1.9, 1.13, -4.29], 1.03, ""], "board-game": ["星罗棋", "盘边实框、棋子落点和棋窝比例　一步提子落子，盘面与其他颗粒静止", [1.9, 1.13, -4.29], 1.03, ""], "etched-rod": ["龙纹棍", "纵向凹槽与龙纹浮雕各有真实雕塑深度　展托转约17.8°，实心与空环错相停位", [2.52, 1.41, -4.23], 1.06, ""], "black-yao": ["黑妖", "无眼孔封面、异形长袖和三块独立厚门体　左右腕先领，门框错相拉出真实负空间，有间隙回位", [1.29, 0.52, -4.26], 1.025, ""], "star-furnace": ["天星炉", "有真实并未填死的炉腔、铰轴和厚壁。　炉盖沿枢轴慢起后停，先露炉沿再见内腔。", [2.9, 2.22, -3.7], 1.05, ""], "sky-vine": ["天青藤", "贴石攀附的卷须和纵脉深叶，不是蓝银草几何　四组气根实接石面，游离末梢伸卷，最低根部不漂", [2.52, 1.76, 4.83], 1.06, ""], "dragon-wand": ["龙杖", "镂空龙咬扣真剖面与宽厚木刻横冠　参差横冠转轴与垂帘聚成镇座，错相静止", [2.22, 1.76, -4.27], 1.06, ""], "snake-wand": ["蛇杖", "前后错开厚双环与短梗展台　压缩约至87%再轻弹，双环不互卡", [2.27, 1.61, -4.19], 1.05, ""], "dream": ["残梦", "碎镜厚度、两面不同的切口和悬挂核结构　镜片方向逐片回拢，核先稳住并固定", [1.9, 1.13, -4.29], 1.03, ""], "dark-turtle": ["玄龟", "低空腔宽甲、腹甲和连接桥，新造舵形大盾　四足锁定，颈探11.78cm、甲前缘起5cm后回位", [2.72, 1.62, -3.7], 1.04, ""], "gem": ["宝石", "不对称切面与三个实物托爪。　轴上侧移、反向回位，接触爪不漂浮。", [2.5, 1.72, -4.0], 1.12, ""], "swan": ["天鹅", "厚浮胸、S形真颈和长尾羽及实体蹼　左右划水各31帧全蹼脱离基准水面、各约6帧穿过水线再入水", [2.74, 1.74, -4.15], 1.08, ""]};
const tintedKeys = new Set(Object.keys(files));
let current="",tinted=true,frameScale=1;
const scene=new T.Scene(),modelRoot=new T.Group();scene.add(modelRoot);const camera=new T.OrthographicCamera(-1.1,1.1,1.1,-1.1,.03,60);
camera.position.set(2.0,1.85,-3.28);camera.lookAt(0,.71,0);camera.updateMatrixWorld();
const ambient=new T.HemisphereLight('#c8e4ea','#263943',1.2),key=new T.DirectionalLight('#fff9e6',2.02),back=new T.DirectionalLight('#a6d8ef',2.25);
key.position.set(-2,4,-3);back.position.set(3,2,2);scene.add(ambient,key,back);
const fill=new T.DirectionalLight('#d6ebff',0),bounce=new T.HemisphereLight('#d8e6f4','#6e6c62',0);
fill.position.set(1.5,2.8,-4);scene.add(fill,bounce);
const shapeBox=[0,0,0,0];
function applyTreatment(id){
 const spec=stageScopes==='live-stage'?stageTreatment[id]??null:null;
 const diffuse={day:.24,twilight:.67,dark:1}[stageLight]??.67;
 appliedTreatment=spec?{...spec,pct:stageLight==='day'?spec.dayPct??1.03:1+(spec.pct-1)*diffuse,floor:stageLight==='day'?(spec.dayFloor??spec.floor*.12):spec.floor*diffuse}:null;
 fill.intensity=(spec?.fill??0)*diffuse;bounce.intensity=(spec?.rim??0)*diffuse;
 stage.dataset.framing=(spec?.framing??'baseline')+' / '+stageLight;
 if(renderer)renderer.toneMappingExposure=!spec?1.12:stageLight==='day'?.99:1.12+.08*diffuse;
}
let renderer,ctx,canvas,mode='';const projected=new T.Vector3(),normal=new T.Vector3(),bend=new T.Vector3(),lightN=new T.Vector3(),nearorm=new T.Vector3();
try{
 if(new URLSearchParams(location.search).get('art-quality')==='software')throw Error('Known software QA option');
 const c=document.createElement('canvas');if(!c.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'}))throw Error('Unavailable');
 renderer=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(1.65,window.devicePixelRatio||1));
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;key.castShadow=true;
 key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0004;key.shadow.normalBias=.026;Object.assign(key.shadow.camera,{left:-2,right:2,top:2,bottom:-2});
 const plane=new T.Mesh(new T.PlaneGeometry(7,7),new T.ShadowMaterial({color:0x0a1520,opacity:.40}));plane.rotation.x=-Math.PI/2;plane.receiveShadow=true;scene.add(plane);
 canvas=c;mode='GPU 真3D'
}catch{
 canvas=document.createElement('canvas');ctx=canvas.getContext('2d',{alpha:true});mode='软件真3D（简化材质）'
}
function loseCurrent(note){
 if(blocked)return;
 blocked=true;onError(note,{rendererLost:true});
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();loseCurrent('当前绘图设备已断开');});
function triggerLossForPrivateTest(){
 const q=new URLSearchParams(location.search);
 if(location.hostname!=='127.0.0.1'||q.get('art-qa')!=='1'||q.get('art-loss')!=='1'||blocked)return false;
 if(renderer){
   const gl=renderer.getContext();if(!gl||!gl.getExtension('WEBGL_lose_context'))return false;
   renderer.forceContextLoss();return 'browser-WebGL-extension';
 }
 if(q.get('art-virtual-loss')==='1'){
   canvas.dispatchEvent(new Event('webglcontextlost',{cancelable:true}));
   return 'synthetic-event-on-software-canvas';
 }
 return false;
}
let iw=0,ih=0,backing,buffer,depth,shadow,BC,active,mixer,parts=[],isPaused=matchMedia('(prefers-reduced-motion: reduce)').matches,press=null,version=0,phase=0,frame=0,emotion=1;
const csr=(x)=>Math.max(.0,Math.min(1,x));
function stats(){
 if(!active)return;
 const n=parts.reduce((y,p)=>y+((p.geometry.index?.count??p.geometry.attributes.position.count)/3),0);
 status.textContent=mode+' · '+ (active.userData.variant==='material'?'正式材质':'白模')+' · '+Math.round(n).toLocaleString('zh-CN')+' 三角';
}
const L=new T.Vector3(-.38,.75,-.55).normalize(),Rim=new T.Vector3(.65,.46,.69).normalize(),H=new T.Vector3(.32,.71,-.64).normalize();
function softResize(rect){
 const k=Math.min(1,(rect.width>=236?298:202)/Math.max(rect.width,rect.height));
 iw=Math.max(90,Math.round(rect.width*k));ih=Math.max(90,Math.round(rect.height*k));
 canvas.width=iw;canvas.height=ih;
 if(!backing){backing=document.createElement('canvas');BC=backing.getContext('2d');}
 backing.width=iw;backing.height=ih;buffer=BC.createImageData(iw,ih);depth=new Float32Array(iw*ih);shadow=new Uint8Array(iw*ih)
}
function fit(){
 let {width:w,height:h}=stage.size;let base=frameScale;let a=w/h;
 camera.left=-base*a;camera.right=base*a;camera.top=base;camera.bottom=-base;
 if(a<1.05){let f=Math.min(1.3,1.05/a);camera.top*=f;camera.bottom*=f;camera.right*=f;camera.left*=f;}
 camera.updateProjectionMatrix();if(renderer){renderer.setPixelRatio(stage.dataset.meter&&stage.dataset.meter!=='auto'?1:Math.min(1.65,window.devicePixelRatio||1));renderer.setSize(w,h,false);}else softResize({width:w,height:h});stage.dataset.rawWidth=String(canvas.width);stage.dataset.rawHeight=String(canvas.height);show()
}
const textures=new WeakMap();
function mapPixels(m){
 const t=m?.map;if(!t?.image)return null;if(textures.has(t))return textures.get(t);
 try{const canvas=document.createElement('canvas'),img=t.image,r=Math.min(1,768/Math.max(img.width,img.height));
 const w=canvas.width=Math.max(1,Math.round(img.width*r)),h=canvas.height=Math.max(1,Math.round(img.height*r));
 const k=canvas.getContext('2d',{willReadFrequently:true});k.drawImage(img,0,0,w,h);
 const result={a:k.getImageData(0,0,w,h).data,w,h,flip:t.flipY};textures.set(t,result);return result;}
 catch{textures.set(t,null);return null;}
}
const capByte=x=>Math.min(255,Math.max(0,x));
const uvClamp=x=>Math.min(.999999,Math.max(0,x));
function triangle(points,idx1,idx2,idx3,alphaOn,map){
 const offset=alphaOn?6:0,A=idx1*10,B=idx2*10,C=idx3*10;
 const a=points[A+offset],b=points[A+offset+1], x=points[B+offset]-a,y=points[B+offset+1]-b,
  u=points[C+offset]-a,v=points[C+offset+1]-b,D=x*v-y*u;
 if(Math.abs(D)<.06)return;
 const k=v/D,l=-y/D,m=-u/D,n=x/D;
 const x0=Math.max(0,Math.floor(Math.min(a,points[B+offset],points[C+offset]))),x1=Math.min(iw-1,Math.ceil(Math.max(a,points[B+offset],points[C+offset])));
 const y0=Math.max(0,Math.floor(Math.min(b,points[B+offset+1],points[C+offset+1]))),y1=Math.min(ih-1,Math.ceil(Math.max(b,points[B+offset+1],points[C+offset+1])));
 const rgba=buffer.data,za=points[A+2],zb=points[B+2]-za,zc=points[C+2]-za;
 const ra=points[A+3],ga=points[A+4],ba=points[A+5],rb=points[B+3]-ra,gb=points[B+4]-ga,bb=points[B+5]-ba,
  rc=points[C+3]-ra,gc=points[C+4]-ga,bc=points[C+5]-ba;
 const us=points[A+8],vs=points[A+9],ub=points[B+8]-us,vb=points[B+9]-vs,uc=points[C+8]-us,vc=points[C+9]-vs;
 for(let i=y0;i<=y1;i++){
  let w=(x0+.5-a)*k+(i+.5-b)*m,t=(x0+.5-a)*l+(i+.5-b)*n,j=i*iw+x0;
  for(let z=x0;z<=x1;z++,w+=k,t+=l,j++)if(w>=-.0002&&t>=-.0002&&w+t<=1.0002){
    if(alphaOn){shadow[j]=1;continue;}
    const p=za+w*zb+t*zc;if(p>depth[j])continue;
    depth[j]=p;let ix=j*4;
    let pr=ra+w*rb+t*rc,pg=ga+w*gb+t*gc,pb=ba+w*bb+t*bc;
    if(map){let u0=uvClamp(us+w*ub+t*uc),v0=uvClamp(vs+w*vb+t*vc);if(map.flip)v0=uvClamp(1-v0);
      let ii=((v0*map.h|0)*map.w+(u0*map.w|0))*4;pr=capByte(map.a[ii]*pr/230);pg=capByte(map.a[ii+1]*pg/230);pb=capByte(map.a[ii+2]*pb/230);}
    if(appliedTreatment){
      const l=(pr*21+pg*71+pb*8)/25500;
      const d=appliedTreatment.floor*(1-l)*(1-l),k=appliedTreatment.pct;
      pr=capByte(pr*k+d*.96);pg=capByte(pg*k+d*1.03);pb=capByte(pb*k+d*1.10);
    }
    rgba[ix]=pr;rgba[ix+1]=pg;rgba[ix+2]=pb;rgba[ix+3]=255
  }
 }
}
function cpu(){
 if(!iw||!ih||!active)return;
 shadow.fill(0);depth.fill(1e10);buffer.data.fill(0);
 scene.updateMatrixWorld(true);
 for(const M of parts){
  if(M.skeleton)M.skeleton.update();
  const G=M.geometry,P=G.attributes.position,O=G.attributes.normal,C=G.attributes.color,UV=G.attributes.uv;let count=P.count,A=M.userData.software;
  if(!A||A.length!==count*10)A=M.userData.software=new Float32Array(count*10);
  const material=Array.isArray(M.material)?M.material[0]:M.material;
  const tex=UV?mapPixels(material):null, met=material?.metalness||0,rough=material?.roughness??.7,col=material?.color;
  const c3=col?[col.r,col.g,col.b]:[1,1,1];
  for(let i=0;i<count;i++){
   M.getVertexPosition(i,projected);projected.applyMatrix4(M.matrixWorld);
   bend.copy(projected);const z=projected.y;
   normal.fromBufferAttribute(O,i);
   for(let k=0;k<(G.morphAttributes?.normal?.length||0);k++){const w=M.morphTargetInfluences?.[k]||0;if(!w)continue;nearorm.fromBufferAttribute(G.morphAttributes.normal[k],i);if(!G.morphTargetsRelative)nearorm.sub(normal);normal.addScaledVector(nearorm,w);}
   lightN.fromBufferAttribute(P,i).add(normal);if(M.isSkinnedMesh)M.applyBoneTransform(i,lightN);lightN.applyMatrix4(M.matrixWorld).sub(bend).normalize();
   const viewN=normal.copy(camera.position).sub(projected).normalize();
   if(lightN.dot(viewN)<0)lightN.negate();
   const tint=C?[C.getX(i)*c3[0],C.getY(i)*c3[1],C.getZ(i)*c3[2]]:c3;
   const kd=.27+.72*Math.max(0,L.dot(lightN))*(1-met*.79)+.28*Math.max(0,lightN.y)*(1-met*.55);
   const halo=Math.pow(Math.max(0,Rim.dot(lightN)),1.7)*(1-Math.max(0,viewN.dot(lightN)))*.16;
   const glint=Math.pow(Math.max(0,H.dot(lightN)),10+(1-rough)*27)*(.09+met*.36);
   projected.project(camera);
   const ix=i*10;A[ix]=(projected.x*.5+.5)*iw;A[ix+1]=(.5-projected.y*.5)*ih;A[ix+2]=projected.z;
   for(let j=0;j<3;j++)A[ix+3+j]=Math.pow(csr(tint[j]*kd+glint+halo*(j===2?.87:.57)),1/2.2)*251;
   const bias=Math.max(0,z);bend.x+=bias*.27;bend.y=.001;bend.z+=bias*.24;bend.project(camera);
   A[ix+6]=(bend.x*.5+.5)*iw;A[ix+7]=(.5-bend.y*.5)*ih;if(UV){A[ix+8]=UV.getX(i);A[ix+9]=UV.getY(i);}
  }
  const N=G.index,I=N?N.array:null,lim=I?.length||count;
  for(let i=0;i<lim;i+=3){const a=I?I[i]:i,b=I?I[i+1]:i+1,c=I?I[i+2]:i+2;triangle(A,a,b,c,true,null);triangle(A,a,b,c,false,tex);}
 }
 const px=buffer.data;
 for(let i=iw;i<iw*ih-iw;i++)if(!px[i*4+3]){
  const w=(shadow[i]*4+shadow[i-1]+shadow[i+1]+shadow[i-iw]+shadow[i+iw]);
  if(w){const j=i*4;px[j]=4;px[j+1]=11;px[j+2]=16;px[j+3]=w*(current==='dolphin'||current==='blood-puffer'?4:9);}
 }
 let hash=0,xlo=iw,ylo=ih,xhi=0,yhi=0;for(let i=0;i<iw*ih;i++){let j=i*4;if(px[j+3]!==255)continue;const x=i%iw,y=(i/iw)|0;xlo=Math.min(xlo,x);ylo=Math.min(ylo,y);xhi=Math.max(xhi,x);yhi=Math.max(yhi,y);if(i%13===0)hash=(Math.imul(hash,65599)+px[j]+px[j+1]*3+px[j+2]*19+(i%953)*17)>>>0;}shapeBox[0]=xlo;shapeBox[1]=ylo;shapeBox[2]=iw-1-xhi;shapeBox[3]=ih-1-yhi;
 stage.dataset.actualShape=shapeBox.join(',');stage.dataset.drawSignature=hash.toString(16); BC.putImageData(buffer,0,0);ctx.clearRect(0,0,iw,ih);ctx.drawImage(backing,0,0,iw,ih);
}
let aimBase=null,offsetBase=null,followBone=null,followBase=null;const followPos=new T.Vector3(),origin2=new T.Vector3(),axisY=new T.Vector3(0,1,0);
function aimCamera(){
 if(!aimBase)return;followPos.set(0,0,0);
 if(followBone){followBone.getWorldPosition(followPos);followPos.sub(followBase);followPos.x-=lastPilotKey.x;followPos.z-=lastPilotKey.z;followPos.y=0;}
 origin2.copy(aimBase).add(followPos);
 camera.position.copy(offsetBase).applyAxisAngle(axisY,-T.MathUtils.degToRad(Number(ang.value))).add(origin2);
 camera.lookAt(origin2);camera.updateMatrixWorld();
}
function show(){
 if(!active||blocked)return;
 aimCamera();try{if(renderer)renderer.render(scene,camera);else cpu();}catch(e){loseCurrent('绘图设备或上下文异常');return;}
 stage.dataset.frame=String(++frame);stage.dataset.phase=phase.toFixed(3);
 if(output&&outputContext&&output.isConnected){
  if(output.width!==canvas.width||output.height!==canvas.height){output.width=canvas.width;output.height=canvas.height;}
  outputContext.clearRect(0,0,output.width,output.height);
  outputContext.drawImage(canvas,0,0);
  output.dataset.frame=stage.dataset.frame;
  output.dataset.pilotPhase=effort?(diagnosticPhase??Math.min(1,Math.max(0,(performance.now()-effort.at)/effort.ms))).toFixed(3):'';
  output.dataset.pilotSkill=effort?.move??'';
  output.dataset.framing=stage.dataset.framing;
  if(!renderer)output.dataset.nativeMargins=stage.dataset.actualShape??'';

  if(effort){
   if(stage.dataset.drawSignature){
    const u=diagnosticPhase??0;
    effort.pixels.add(stage.dataset.drawSignature);
    for(let i=0;i<3;i++)if(u>=[.23,.49,.72][i]&&!effort.samples[i])effort.samples[i]=stage.dataset.drawSignature;
   }
   if(!renderer&&iw&&ih&&shapeBox[0]+shapeBox[2]<iw&&shapeBox[1]+shapeBox[3]<ih){
     for(let j=0;j<4;j++)effort.margin[j]=Math.min(effort.margin[j],shapeBox[j]);
     effort.cropSamples++;
   }
   effort.frames++;
  }
  if(onReady){const cb=onReady;onReady=null;cb({model:current,engine:stage.dataset.engine,clipCount:+stage.dataset.clips,rawWidth:canvas.width,rawHeight:canvas.height,readyCache:assetScheduler.counts().completed});}
 }
}
let duration=5,loadedBytes=new Set();
 stage.dataset.cancellations='0';stage.dataset.networkRequests='0';
function disposePack(scene){
 const G=new Set(),M=new Set(),P=new Set();
 scene.traverse(o=>{if(o.isMesh){G.add(o.geometry);for(const m of [].concat(o.material))if(m){M.add(m);for(const k of Object.values(m))if(k?.isTexture)P.add(k);}}});
 for(const x of G)x.dispose();for(const x of M)x.dispose();for(const x of P)x.dispose();
}
const assetScheduler=catalogueLoader({
 request:async (path,signal)=>{
  stage.dataset.networkRequests=String(+stage.dataset.networkRequests+1);onNetwork({type:'get',model:current,key:path});
  const canceled=()=>{stage.dataset.cancellations=String(+stage.dataset.cancellations+1);onNetwork({type:'cancel',key:path});};
  signal.addEventListener('abort',canceled,{once:true});
  try {
   const url=new URL('./models/'+path,import.meta.url);
   const probe=new URLSearchParams(location.search);
   if(probe.get('art-qa')==='1'&&location.hostname==='127.0.0.1'&&probe.get('art-fail')===current)url.pathname+='.private-test-missing';
   if(probe.get('art-qa')==='1'&&location.hostname==='127.0.0.1'&&probe.get('art-slow')===current){
    await new Promise((done,reject)=>{
     const abort=()=>{clearTimeout(timer);reject(new DOMException('aborted','AbortError'));};
     const timer=setTimeout(()=>{signal.removeEventListener('abort',abort);done();},7600);
     signal.addEventListener('abort',abort,{once:true});
    });
   }
   const response=await fetch(url,{signal,credentials:'same-origin'});
   if(!response.ok)throw Error('GLB '+response.status);
   return await response.arrayBuffer();
  } finally{signal.removeEventListener('abort',canceled)}
 },
 decode:raw=>loader.parseAsync(raw,new URL('./models/',import.meta.url).href),
 dispose:result=>disposePack(result.scene)
});
window.addEventListener('pagehide',()=>assetScheduler.close());
async function load(k,keep=0){
 const gen=++version,key=current,mode=tinted?'material':'white',path=files[key][mode];if(mixer){mixer.stopAllAction();mixer.uncacheRoot(mixer.getRoot());mixer=null;}followBone=null;aimBase=null;if(active)modelRoot.clear();active=null;parts=[];if(ctx)ctx.clearRect(0,0,iw,ih);
 stage.dataset.model='';status.textContent='正在载入 '+ids[k][0]+(mode==='material'?' 的正式材质。':' 的独立白模。');
 const found=await assetScheduler.select(path);
 if(gen!==version||!found.active||!found.asset)return;
 const g=found.asset;
 loadedBytes.add(key+':'+mode);stage.dataset.requested=[...loadedBytes].sort().join(',');
 stage.dataset.cached=String(assetScheduler.counts().completed);
 duration=Math.max(.01,...g.animations.map(a=>a.duration));phase=0;active=g.scene;
 if(mixer){mixer.stopAllAction();mixer.uncacheRoot(mixer.getRoot());}
 modelRoot.add(active);active.userData.variant=mode;parts=[];
 active.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;parts.push(o);}});
 mixer=new T.AnimationMixer(active);for(const clip of g.animations)mixer.clipAction(clip).reset().play();mixer.setTime(0);
 modelRoot.updateMatrixWorld(true);
 followBone=ids[key][4]?(active.getObjectByName(ids[key][4])||active.getObjectByName(ids[key][4].replace(/ /g,'_'))):null;
 followBase=followBone?followBone.getWorldPosition(new T.Vector3()).clone():null;
 const measured=new T.Box3();const move=new T.Vector3(),minus=new T.Vector3();
 for(let i=0;i<9;i++){
  mixer.setTime((duration-.00005)*i/8);active.updateMatrixWorld(true);for(const p of parts)if(p.skeleton)p.skeleton.update();
  const frameB=new T.Box3().setFromObject(active,true);
  if(followBone){
   followBone.getWorldPosition(move);move.sub(followBase);move.y=0;minus.copy(move).multiplyScalar(-1);frameB.translate(minus);
  }
  measured.union(frameB);
 }
 phase=Math.max(0,Math.min(1,keep))*Math.max(.0001,duration-.0002);mixer.setTime(phase);stage.dataset.following=followBone?'pelvis-xz':'none';
 const v=measured.getSize(new T.Vector3()),at=measured.getCenter(new T.Vector3());if(!Number.isFinite(at.y)||!v.y)throw Error('无法检测真实形体');
 applyTreatment(key);frameScale=Math.max(v.y*.65,Math.hypot(v.x,v.z)*.56)*ids[key][3]*(appliedTreatment?.scale??1);
 if(appliedTreatment)at.y+=v.y*appliedTreatment.aimY;
 const view=new T.Vector3(...(appliedTreatment?.look??ids[key][2])).normalize().multiplyScalar(Math.max(3.7,frameScale*4.75));
 if(appliedTreatment?.aimRight)at.addScaledVector(new T.Vector3(0,1,0).cross(view).normalize(),-frameScale*appliedTreatment.aimRight);
 aimBase=at.clone();offsetBase=view.clone();aimCamera();
 stage.dataset.engine=renderer?'GPU 真实3D':'软件真实3D';stage.dataset.variant=mode;stage.dataset.model=key;stage.dataset.clips=String(g.animations.length);
 stage.dataset.joints=String(Math.max(...parts.map(m=>m.skeleton?.bones.length||0)));makeRig();stats();fit();
}
const keyName=n=>String(n??'').toLowerCase().replace(/[^a-z0-9-]/g,'');
function resetRoot(){
 modelRoot.position.set(0,0,0);modelRoot.quaternion.identity();modelRoot.scale.set(1,1,1);
 lastPilotKey.x=lastPilotKey.y=lastPilotKey.z=0;
}
function makeRig(){
 rig=null;if(!active||!poses[current])return;
 const nodes=new Map(),rest=[],bindScale=new Map();
 mixer.setTime(0);
 active.traverse(o=>{nodes.set(keyName(o.name),o);bindScale.set(o,o.scale.clone());rest.push([o,o.position.clone(),o.quaternion.clone(),o.scale.clone(),o.morphTargetInfluences?.slice()??null]);});
 rig={nodes,rest,bindScale};
 mixer.setTime(phase);
}
function resetRig(){
 if(!rig)return;
 for(const [o,p,q,s,shape]of rig.rest){o.position.copy(p);o.quaternion.copy(q);o.scale.copy(s);if(shape)for(let j=0;j<shape.length;j++)o.morphTargetInfluences[j]=shape[j];}
}
function localList(names,fn){
 for(const name of Array.isArray(names)?names:[names]){
  const o=rig.nodes.get(keyName(name));if(o)fn(o);else if(effort)effort.missing.add(name);
 }
}
function poseBend(names,x,y,z){
 rot.set(x,y,z,'XYZ');Q.setFromEuler(rot);
 localList(names,o=>o.quaternion.multiply(Q));
}
function shift(names,x,y,z){localList(names,o=>o.position.add(pilotVector.set(x,y,z)));}
function shape(names,index,v){
 localList(names,o=>{
  if(Number.isInteger(index)&&index>=0&&index<(o.morphTargetInfluences?.length??0)&&Number.isFinite(v))o.morphTargetInfluences[index]=T.MathUtils.clamp(v,0,1);
  else if(effort)effort.missing.add(o.name+' morph '+index);
 });
}

function stretch(name,x,y,z){
 const bone=keyName(name);
 if(!rig||current!=='blood-puffer'||bone!=='breath'){if(effort)effort.missing.add('scale not signed for '+String(name));return;}
 const o=rig.nodes.get(bone),neutral=o&&rig.bindScale.get(o);
 if(!neutral||[x,y,z].some(s=>!Number.isFinite(s)||s<.86||s>1.30)){if(effort)effort.missing.add(String(name)+' scale');return;}
 o.scale.set(neutral.x*x,neutral.y*y,neutral.z*z);
}
function kick(x,y,z,yaw,roll){
 cameraRight.set(1,0,0).applyQuaternion(camera.quaternion);
 const depth=offsetBase?new T.Vector3(offsetBase.x,0,offsetBase.z).normalize():new T.Vector3(0,0,1);
 modelRoot.position.addScaledVector(cameraRight,x).addScaledVector(depth,z);modelRoot.position.y+=y;
 modelRoot.rotateY(yaw);modelRoot.rotateZ(roll);
 lastPilotKey.x=modelRoot.position.x;lastPilotKey.y=modelRoot.position.y;lastPilotKey.z=modelRoot.position.z;
}
function endEffort(reason){
 if(!effort)return;
 const e=effort;effort=null;
 onPilot({kind:'end',id:e.id,move:e.move,ms:e.ms,frames:e.frames,uniqueSoftwareFrames:e.pixels.size,snapshots:e.samples,missing:[...e.missing],cropSamples:e.cropSamples,minMargins:e.cropSamples?e.margin:null,framing:stage.dataset.framing,reason});
}
function playPilot(move){
 if(!active||!output?.isConnected||blocked||isPaused||!rig||!poses[current]?.[move])return false;
 endEffort('next verified action');
 const ms=meta[current][move].ms;
 effort={id:current,move,at:performance.now(),timing:startVisual(performance.now(),ms),ms,frames:0,pixels:new Set(),samples:[],missing:new Set(),margin:[Infinity,Infinity,Infinity,Infinity],cropSamples:0};
 reaction=null;
 onPilot({kind:'start',id:current,move,ms,label:meta[current][move].label,notShowcase:true});
 if(!raf)raf=requestAnimationFrame(cycle);
 return true;
}
function react(){
 if(!active||!output||blocked||isPaused||!rig)return;
 reaction={at:performance.now()};if(!raf)raf=requestAnimationFrame(cycle);
}
let lastRender=0,raf=0,servicesOn=true;
function cycle(t){
 if(active&&output?.isConnected&&!blocked&&!document.hidden&&!isPaused&&t-lastRender>(renderer?23:36)&&servicesOn){
  const dt=lastRender?Math.min(.13,(t-lastRender)*.001):0;lastRender=t;resetRoot();
  const motionTick=effort?stepVisual(effort.timing,t):null;
  if(motionTick?.done){endEffort('timeline finished');resetRig();phase=0;}
  diagnosticPhase=null;
  if(effort){
   resetRig();mixer.setTime(0);
   let f=motionTick.phase;
   if(stableProbe&&f>=.38&&!effort.proofShown){f=.38;effort.proofShown=true;}
   diagnosticPhase=f;
   poses[current][effort.move]({t:f,bend:poseBend,shift,shape,stretch,kick});
  }else{phase=(phase+dt)%duration;mixer.setTime(phase);}
  if(reaction){
   const u=(t-reaction.at)/202;
   if(u>=1)reaction=null;
   else if(u>=0){const f=Math.sin(Math.PI*u)**2;kick(-.074*f,.01*f,0,.03*f,.05*f);}
  }
  show();
 }
 if(output?.isConnected&&!blocked&&!isPaused)raf=requestAnimationFrame(cycle);else raf=0;
}
function park(){
 endEffort('detached');reaction=null;resetRig();resetRoot();rig=null;
 ++version;current='';onReady=null;output=null;outputContext=null;lastRender=0;
 assetScheduler.park();
 if(raf){cancelAnimationFrame(raf);raf=0;}
 if(mixer){mixer.stopAllAction();mixer.uncacheRoot(mixer.getRoot());mixer=null;}
 if(active){modelRoot.clear();active=null;}
 followBase=followBone=aimBase=null;parts=[];
}
function adjust(w,h){
 const bounded=x=>Math.max(68,Math.min(420,Math.round(x)||130));
 const width=bounded(w),height=bounded(h);
 if(width===stage.size.width&&height===stage.size.height&&canvas.width>0)return;
 stage.size={width,height};if(active)fit();
}
function setReduce(v){ const n=Boolean(v);if(isPaused===n)return;isPaused=n;lastRender=0;if(active&&n){endEffort('reduced motion');reaction=null;resetRig();resetRoot();mixer?.setTime(0);if(raf){cancelAnimationFrame(raf);raf=0;}show();}else if(active&&output&&!raf)raf=requestAnimationFrame(cycle); }
function turn(deg){ang.value=Math.max(-180,Math.min(180,Number(deg)||0));if(active)show();}
async function activate({canvas:destination,id,w,h,reduced,stageMode='normal',lightMode='twilight',withSkills=false,painted,error}){
 if(blocked){error('渲染器不可用');return;}
 park();if(!files[id]?.material){error('缺少正式材质');return;}
 output=destination;outputContext=destination.getContext('2d',{alpha:true});if(!outputContext){park();error('显示容器不可用');return;}
 stageScopes=stageMode;stageLight=lightMode;battleKit=withSkills;current=id;tinted=true;phase=0;ang.value=0;onReady=painted;setReduce(reduced);adjust(w,h);
 const key=version+1;
 try{
   if(battleKit){const t=version;await warmTracks(id);if(t!==version)return;}
   await load(id);if(key===version&&!raf&&!isPaused)raf=requestAnimationFrame(cycle);
 }
 catch(err){if(key===version){park();error(err?.message??String(err));}}
}
function retire(){
 park();assetScheduler.close();
 renderer?.dispose();
}
return {activate,park,retire,triggerLossForPrivateTest,adjust,setReduce,turn,playPilot,react,canDrawGPU:()=>Boolean(renderer)&&!blocked,getState:()=>({...stage.dataset,output:Boolean(output),pending:assetScheduler.counts().pending,liveDecoded:assetScheduler.counts().completed,liveRAF:Boolean(raf)})};
}
