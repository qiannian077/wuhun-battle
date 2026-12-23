'use strict';
const TYPES={plant:{name:'植物武魂',short:'植物',en:'BOTANIC'},beast:{name:'兽武魂',short:'兽',en:'BEAST'},tool:{name:'器武魂',short:'器',en:'ARTIFACT'},food:{name:'食物系',short:'食物',en:'FOOD'},special:{name:'特殊武魂',short:'特殊',en:'SPECIAL'}};
const RARITY=[
 {code:'N',name:'常见',light:'#d5f3ff',edge:'#83a7b9',dark:'#1e4958',deep:'#0d2a36',wash:'#ecf5f6',shade:'#376477',weight:55},
 {code:'R',name:'稀有',light:'#c6fbdc',edge:'#7bc3a3',dark:'#215648',deep:'#102d2b',wash:'#e4f3ed',shade:'#386e58',weight:27},
 {code:'SR',name:'珍稀',light:'#e5cfff',edge:'#b18bdd',dark:'#503777',deep:'#271942',wash:'#f2eaf9',shade:'#6f4da0',weight:12},
 {code:'SSR',name:'传说',light:'#ffe6b0',edge:'#d8ab52',dark:'#6b471f',deep:'#37241d',wash:'#fbf2dc',shade:'#997338',weight:5},
 {code:'UR',name:'典藏',light:'#fff0e1',edge:'#e9a4bb',dark:'#69334e',deep:'#35213e',wash:'#f9ebf0',shade:'#a0547c',weight:1}
];
const CATALOG=[...starter,...additional].map(([id,name,owner,type,r,art,source,brief,verified],pos)=>({id,name,owner,type,r,art,source:typeof source==='number'?qsrc(source):source==='adaption-phe'?worldSources.qidian:source,brief:brief||'按武魂的外在形态收录。',verified:verified||'授权改编资料',pos:pos+1}));
const LOOK=new Map(CATALOG.map(c=>[c.id,c]));
const types=Object.keys(TYPES);
const seedSets=[['blue-grass','soft-rabbit','clear-hammer'],['white-tiger','seven-tower','ghost-cat']];
const newSave=()=>({v:1,packs:0,counts:{},pack:null,quiet:false,old:null});
const key='douluo:folio:20261215:v1';
const integer=(v,max=999999)=>Number.isInteger(v)&&v>=0&&v<=max;
function clean(o){
 const s=newSave();
 if(!o||o.v!==1)return s;
 if(integer(o.packs))s.packs=o.packs;
 s.quiet=o.quiet===true;
 if(o.counts&&typeof o.counts==='object')for(const [id,n] of Object.entries(o.counts))if(LOOK.has(id)&&integer(n)&&n>0)s.counts[id]=n;
 if(o.old&&integer(o.old.cards)&&integer(o.old.packs))s.old={cards:o.old.cards,packs:o.old.packs};
 const p=o.pack;
 if(p&&Array.isArray(p.ids)&&p.ids.length===3&&p.ids.every(n=>LOOK.has(n))&&new Set(p.ids).size===3&&Array.isArray(p.flipped)&&p.flipped.length===3&&p.flipped.every(x=>typeof x==='boolean')&&Array.isArray(p.new)&&p.new.length===3&&p.new.every(x=>typeof x==='boolean')&&typeof p.open==='boolean'&&(p.open||!p.flipped.some(Boolean))){
  if(p.ids.every((x,i)=>!p.flipped[i]||s.counts[x]>0))s.pack={ids:[...p.ids],flipped:[...p.flipped],new:[...p.new],open:p.open};
 }
 return s;
}
function legacy(s,m){
 
 if(m&&m.v===1&&Array.isArray(m.counts)&&m.counts.length===18&&m.counts.every(x=>integer(x))&&integer(m.opens))s.old={cards:m.counts.filter(Boolean).length,packs:m.opens};
}
function choose(arr,r){return arr[Math.min(arr.length-1,Math.floor(r()*arr.length))]}
function pickWeighted(pool,r){
 const tiers=RARITY.map((a,i)=>({a,items:pool.filter(x=>x.r===i)})).filter(t=>t.items.length);
 let draw=r()*tiers.reduce((sum,t)=>sum+t.a.weight,0);
 for(const t of tiers){draw-=t.a.weight;if(draw<0)return choose(t.items,r)}
 return choose(tiers.at(-1).items,r);
}
function deal(s,r=Math.random,pool=CATALOG){
 if(s.pack&&!s.pack.flipped.every(Boolean))return false;
 let ids=seedSets[s.packs];if(ids&&!ids.every(id=>pool.some(c=>c.id===id)))ids=null;
 if(!ids){
  const unowned=pool.filter(x=>!s.counts[x.id]);
  ids=[(unowned.length?choose(unowned,r):pickWeighted(pool,r)).id];
  while(ids.length<3)ids.push(pickWeighted(pool.filter(c=>!ids.includes(c.id)),r).id);
  if(r()<.5)[ids[0],ids[2]]=[ids[2],ids[0]];
 }
 s.pack={ids:[...ids],flipped:[false,false,false],new:ids.map(n=>!s.counts[n]),open:false};s.packs++;return true;
}
function turn(s,i){
 if(!s.pack?.open||!integer(i,2)||s.pack.flipped[i])return false;
 s.pack.flipped[i]=true;const id=s.pack.ids[i];s.counts[id]=Math.min(999999,(s.counts[id]||0)+1);return true;
}
