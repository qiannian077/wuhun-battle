'use strict';
const fightKey='douluo:arena:field-01:v1';
const STARTERS=['blue-grass','white-tiger','clear-hammer'];
const ELEMENTS={wood:{name:'木',icon:'♧',ink:'#4d9480',lit:'#b6e6a9'},water:{name:'水',icon:'≈',ink:'#476f94',lit:'#b0def8'},fire:{name:'火',icon:'✶',ink:'#aa5d57',lit:'#ffcd91'},plain:{name:'无',icon:'•',ink:'#77718c',lit:'#ede1f4'}};
const defeats={wood:'water',water:'fire',fire:'wood'};
const flameSet=new Set(['evil-phoenix','fire-dragon','fire-wolf','fire-shadow','fire-unicorn','fire-lord','flame-lion','fire-kite','thorn','star-furnace']);
const waterSet=new Set(['sea-god','ice-phoenix','dolphin','sea-dragon','sea-horse','sea-star','manta','sea-flute','sea-spear','xuanwu','blood-puffer','dark-turtle']);
const ARENA_ROLE={
 plant:{hp:97,atk:18,tech:29,tag:'续航',ability:'回枝环',effect:'恢复 11 体力',extra:'heal',color:'#a3e7ad'},
 beast:{hp:92,atk:20,tech:30,tag:'反制',ability:'灵跃截击',effect:'遇重击时抢先打断',extra:'interrupt',color:'#b8d8fb'},
 tool:{hp:98,atk:19,tech:36,tag:'破阵',ability:'叠纹破阵',effect:'穿过对手护盾',extra:'break',color:'#f6ca85'},
 food:{hp:107,atk:17,tech:26,tag:'补给',ability:'回气点心',effect:'恢复 17 体力',extra:'feast',color:'#f5a8a9'},
 special:{hp:100,atk:18,tech:32,tag:'卸力',ability:'移光印',effect:'削弱对手本轮出手',extra:'dampen',color:'#ceaef5'}
};
const THEMES=[
 {id:'ford',place:'晴溪浮台',name:'溪岩獭',model:'arena-otter',element:'water',hp:103,tag:'入门',bg:'water',
 flavor:'溪岩獭把水面当练习靶。看清重击再挡，它不会趁你忙时偷袭。',
 cycle:['splash','wait','surge','shell','splash'],intents:{
  splash:['水尾拍击','普通攻击 · 14',14,'hit','水光在尾尖聚起来。趁它没有防备，可以普攻攒魂力。'],
  wait:['潜泳蓄势','本轮不伤害',0,'charge','它先潜下去，下一轮是重击。现在可以普攻或趁空隙放魂技。'],
  surge:['逆水扑击','重击 · 30',30,'heavy','泡沫围住整个平台。此时防御，或用反制魂技中断。'],
  shell:['抱石护身','减伤 45%',0,'guard','它抱紧岩盾。可以用器武魂的破阵魂技穿盾，或轻击积魂力。']
 },
 prize:'第一枚试炼章',mark:'水纹章'},
 {id:'ridge',place:'云桥风廊',name:'松翼纸鸢',model:'arena-kite',element:'wood',hp:117,tag:'进阶',bg:'wood',
 flavor:'一只住在松梢的练习灵体。它会先用羽片架盾，再钻过风眼。',
 cycle:['sweep','windbreak','hover','dive','sweep','gust'],intents:{
  sweep:['侧翼拂击','普通攻击 · 17',17,'hit','它掠过低处，伤害不高，适合争取魂力。'],
  windbreak:['合翼架盾','减伤 45%',0,'guard','双翼交在正前方，器系魂技能穿盾。'],
  hover:['盘旋蓄势','本轮不伤害',0,'charge','盘旋越高，下一轮俯冲越猛。可在这一轮打出大伤害。'],
  dive:['燕尾俯冲','重击 · 34',34,'heavy','翅尖向内收束。防御能规避大半伤害，或用兽系的反制。'],
  gust:['逆身甩翼','普通攻击 · 20',20,'hit','风从侧后扑来，可以普攻换魂力，也可防御稳住体力。']
 },
 prize:'风廊练习章',mark:'风弧章'},
 {id:'kiln',place:'陶灯小院',name:'赤盏灯灵',model:'arena-lantern',element:'fire',hp:134,tag:'挑战',bg:'fire',
 flavor:'灯纹亮起来不代表马上出手。分清聚火和落火，你会发现它的间隙很长。',
 cycle:['spark','prime','flare','fence','spark','spark','prime','flare'],intents:{
  spark:['甩盏火星','普通攻击 · 19',19,'hit','火星只到近处。水属性魂技克火，也可先普攻蓄力。'],
  prime:['收火蓄势','本轮不伤害',0,'charge','灯火收进壳内，下一轮将喷发。现在是蓄魂力的机会。'],
  flare:['重焰回旋','重击 · 39',39,'heavy','灯花开始回旋。防御、兽系反制或特殊魂技卸力都能接住。'],
  fence:['合盏火幕','减伤 45%',0,'guard','陶盏合上，打实伤不容易。可用器系破阵，或借一回合稳定节奏。']
 },
 prize:'陶灯练习章',mark:'灯焰章'}
];
const elementOf=c=>flameSet.has(c.id)?'fire':waterSet.has(c.id)?'water':c.type==='plant'?'wood':'plain';
const playerFor=id=>{
 const c=LOOK.get(id)||LOOK.get('blue-grass'), role=ARENA_ROLE[c.type]||ARENA_ROLE.special;
 let name=role.ability;
 if(c.id==='blue-grass')name='蓝银缠绕';
 if(c.id==='white-tiger')name='白虎破风';
 if(c.id==='clear-hammer')name='昊天震地';
 return {id:c.id,c,role,element:elementOf(c),skill:name};
};
const cap=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const newBattle=()=>({v:1,selected:'blue-grass',area:'ford',wins:{},fight:null});
const pattern=(s)=>{
 const a=THEMES.find(t=>t.id===s.area)||THEMES[0], ix=a.cycle[(s.turn-1)%a.cycle.length], d=a.intents[ix];
 return {id:ix,name:d[0],display:d[1],power:d[2],kind:d[3],hint:d[4],a};
};
function intact(raw){
 const x=newBattle();if(!raw||raw.v!==1)return x;
 if(LOOK.has(raw.selected))x.selected=raw.selected;if(THEMES.some(t=>t.id===raw.area))x.area=raw.area;
 for(const t of THEMES)if(Number.isInteger(raw.wins?.[t.id])&&raw.wins[t.id]>0&&raw.wins[t.id]<=24)x.wins[t.id]=raw.wins[t.id];
 const q=raw.fight;const a=q&&THEMES.find(t=>t.id===q.area);if(!q||!a||!LOOK.has(q.id)||!Number.isInteger(q.turn)||q.turn<1||q.turn>25)return x;
 const p=playerFor(q.id),valid=(n,hi)=>Number.isInteger(n)&&n>=0&&n<=hi;
 if(valid(q.life,p.role.hp)&&valid(q.foe,a.hp)&&valid(q.energy,3)&&['live','win','try'].includes(q.result)&&Array.isArray(q.notes)&&q.notes.every(v=>typeof v==='string'&&v.length<=150)){
  if(q.result==='live'&&(q.life===0||q.foe===0)||q.result==='win'&&(q.foe!==0||q.life===0))return x;
  x.fight={id:q.id,area:q.area,turn:q.turn,life:q.life,foe:q.foe,energy:q.energy,result:q.result,notes:q.notes.slice(0,4)};
 }
 return x;
}
function begin(id,area){
 const p=playerFor(id),a=THEMES.find(t=>t.id===area)||THEMES[0];
 return {id:p.id,area:a.id,turn:1,life:p.role.hp,foe:a.hp,energy:1,result:'live',notes:[]}
}
function affinity(a,b){
 if(defeats[a]===b)return 1.24;
 if(defeats[b]===a)return .82;
 return 1;
}
function estimate(s,act){
 const p=playerFor(s.id),d=pattern(s),r=p.role;
 if(act==='guard')return 0;
 const raw=act==='skill'?Math.round(r.tech*affinity(p.element,d.a.element)):r.atk;
 return d.kind==='guard'&&!(act==='skill'&&r.extra==='break')?Math.max(1,Math.round(raw*.55)):raw;
}
function resolve(s,act){
 if(s.result!=='live'||!['strike','guard','skill'].includes(act)||act==='skill'&&s.energy<2)return null;
 const p=playerFor(s.id),r=p.role,d=pattern(s),events=[];let t={...s,notes:[]},player=t.life,enemy=t.foe;
 if(act==='guard'){
  events.push({kind:'guard',side:'you',who:p.c.name,line:'你防御，伤害减到约四分之一，获得 1 魂力。'});
  t.energy=cap(t.energy+1,0,3)
 }else{
  const prev=t.energy,dmg=Math.min(enemy,estimate(s,act));
  t.energy=cap(t.energy+(act==='skill'?-2:1),0,3);enemy-=dmg;
  let line=act==='strike'?'普攻命中 −'+dmg+'，'+(t.energy>prev?'获得 1 魂力。':'魂力已满。'):p.skill+'命中 −'+dmg+'。';
  const m=act==='skill'?affinity(p.element,d.a.element):1;
  if(m>1)line+=' '+ELEMENTS[p.element].name+'克'+ELEMENTS[d.a.element].name+'。';
  if(m<1)line+=' 对手属性抵消了一部分。';
  if(act==='skill'&&r.extra==='break'&&d.kind==='guard')line+=' 穿过了护盾。';
  if(d.kind==='guard'&&!(act==='skill'&&r.extra==='break'))line+=' 对手护盾挡了一部分。';
  if(act==='skill'&&['heal','feast'].includes(r.extra)){
   const healed=Math.min(r.extra==='heal'?11:17,p.role.hp-player);
   if(healed>0){player+=healed;line+=' 回复 '+healed+'。';}
  }
  events.push({kind:act,side:'you',who:p.c.name,damage:dmg,hit:'them',hp:enemy,healHP:player,energy:t.energy,line})
 }
 if(enemy>0){
  if(d.kind==='guard'||d.kind==='charge')events.push({kind:d.kind,side:'them',who:d.a.name,line:d.kind==='guard'?d.a.name+'完成本轮格挡。':d.a.name+'在蓄势，没打出伤害。'});
  else{
   let dmg=d.power,tag='';
   if(act==='guard'){dmg=Math.max(2,Math.ceil(dmg*.26));tag='，被防御挡掉大半'}
   if(act==='skill'&&r.extra==='interrupt'&&d.kind==='heavy'){dmg=0;tag='，被反制打断'}
   if(act==='skill'&&r.extra==='dampen'){dmg=Math.max(0,dmg-11);tag='，被卸掉 11 点力'}
   dmg=Math.min(player,dmg);player-=dmg;
   events.push({kind:dmg===0?'interrupt':d.kind,side:'them',hit:'you',damage:dmg,hp:player,who:d.a.name,line:d.name+tag+(dmg?'，你失去 '+dmg+' 体力。':'，你没受伤。')});
  }
 }
 t.life=player;t.foe=enemy;
 if(enemy<=0)t.result='win';
 else if(player<=0||s.turn>=23)t.result='try';
 else t.turn++;
 t.notes=[...events.map(e=>e.line),...s.notes].slice(0,4);
 return {after:t,events};
}
