// Original compatibility rules, not a reconstruction of Seer source or netcode.
const sides=['player','foe'], opponent=s=>s==='player'?'foe':'player';
const member=(s,k)=>s[k].members[s[k].active], clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const allowed=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
const stats=['attack','defense','spAttack','spDefense','speed'];
const stat=(c,k)=>Math.max(1,c[k]*(c.stages[k]>=0?(2+c.stages[k])/2:2/(2-c.stages[k])));
const chart={wood:{water:2,flame:.5},water:{flame:2,wood:.5},flame:{wood:2,water:.5}};
const matchup=(a,b)=>chart[a]?.[b]??1; // Dormant historical prototype; kept byte-equivalent by behavior.
const triadWins=new Map([['wood','water'],['water','flame'],['flame','wood']]);
const triadNames=new Map([['wood','植'],['water','水'],['flame','火']]);
export const TRIAD_TRIAL='triad-trial-v1';
// Original playtest scale, NOT a verified early Seer rule. Unsupported pairs including
// same-element pairs are strictly neutral. No immunities and no same-type attack bonus.
export const triadFactor=(attacking,defending)=>triadWins.has(attacking)&&triadWins.get(attacking)===defending?1.5:
 triadWins.has(defending)&&triadWins.get(defending)===attacking ? .75 : 1;
const effective=(state,skill,foeType)=>state.elementProfile===TRIAD_TRIAL?triadFactor(skill.type,foeType):
 state.originalChart?matchup(skill.type,foeType):1;
const clone=x=>JSON.parse(JSON.stringify(x));
const isCounter=m=>m.category!=='status'&&[m.effect].flat().some(e=>e?.kind==='counter');
const categoryMatch=(m,category)=>!category||category==='attack'&&m.category!=='status'||m.category===category;
const protection=(unit,category,pierces=false,piercesGuard=false)=>!pierces&&unit.categoryScreen===category ? .45 : !piercesGuard&&unit.guard ? .5 : 1;
const bonusPower=(move,actor,victim,ctx)=>{
 const b=move.bonus;
 if(!b||!Number.isFinite(b.factor))return 1;
 if(b.when==='foe-ailment'&&victim.ailment?.kind===b.status||
    b.when==='self-low'&&actor.hp<=actor.maxHP*b.fraction||
    b.when==='foe-low'&&victim.hp<=victim.maxHP*b.fraction||
    b.when==='self-stage'&&actor.stages[b.stat]>0||
    b.when==='foe-stage'&&victim.stages[b.stat]>0||
    b.when==='self-ailment'&&actor.ailment?.kind===b.status||
    b.when==='received-hit'&&actor.receivedDirect>0||
    b.when==='foe-used'&&ctx.last?.id===victim.id&&ctx.last.category===b.category||
    b.when==='received-category'&&ctx.hurt?.category===b.category||
    b.when==='foe-switched'&&ctx.swap===victim.id||
    b.when==='foe-silent'&&ctx.last?.id!==victim.id||
    b.when==='turn-parity'&&ctx.turn%2===b.parity||
    b.when==='alone'&&ctx.alive===1||
    b.when==='faster'&&stat(actor,'speed')>stat(victim,'speed')||
    b.when==='slower'&&stat(actor,'speed')<stat(victim,'speed')||
    b.when==='foe-item'&&ctx.item===victim.id||
    b.when==='foe-priority'&&ctx.last?.id===victim.id&&ctx.last.priority>=b.atLeast||
    b.when==='high'&&actor.hp>=actor.maxHP*b.fraction)return clamp(b.factor,1,2);
 return 1;
};
const struggle={id:'last-effort',name:'余力',category:'physical',type:'neutral',power:35,accuracy:100,priority:0};
export function createBattle({player,foe,seed=1,originalChart=false,elementProfile=null}){
 const init=team=>{
  if(!Array.isArray(team)||team.length<1||team.length>3||new Set(team.map(c=>c.id)).size!==team.length)throw Error('invalid team');
  return {active:0,rations:1,members:team.map(c=>{
   if(!c.id||!allowed(c.hp,1,999)||!stats.every(k=>allowed(c[k],1,999))||!Array.isArray(c.moves)||c.moves.length<1||c.moves.length>4)throw Error('invalid fighter');
   for(const m of c.moves)if(!m.id||!['physical','special','status'].includes(m.category)||!allowed(m.pp,1,99)||!allowed(m.accuracy??100,1,100)||!allowed(m.priority??0,-7,7)||!allowed(m.power??0,m.category==='status'||isCounter(m)?0:1,250))throw Error('invalid skill');
   return {...clone(c),hp:c.hp,maxHP:c.hp,pp:c.moves.map(m=>m.pp),stages:Object.fromEntries(stats.map(k=>[k,0])),ailment:null,guard:false,receivedDirect:0};
  })};
 };
 return {originalChart:originalChart===true,...(elementProfile===TRIAD_TRIAL?{elementProfile}:{}),turn:1,phase:'choose',winner:null,needsReplacement:{player:false,foe:false},seed:(seed>>>0)||1,player:init(player),foe:init(foe)};
}
export function options(s,k){
 if(!sides.includes(k)||s.phase==='finished')return [];
 const slot=s[k], c=member(s,k);
 const sw=slot.members.flatMap((u,index)=>index!==slot.active&&u.hp>0?[{kind:'switch',index}]:[]);
 if(s.phase==='replace')return c.hp===0?sw:[{kind:'wait'}];
 if(!c.hp)return [];
 const moves=c.pp.flatMap((pp,index)=>pp>0?[{kind:'move',index}]:[]);
 return [...(moves.length?moves:[{kind:'move',index:-1}]),...sw,...(slot.rations&&c.hp<c.maxHP?[{kind:'item',index:0}]:[])];
}
export function chooseAI(s,k='foe'){
 const choices=options(s,k), c=member(s,k), d=member(s,opponent(k));let best=null, score=-Infinity;
 for(const a of choices){
  const m=a.index===-1?struggle:c.moves[a.index];
  const v=a.kind==='wait'?0:a.kind==='item'?(c.hp/c.maxHP<.25?67:-20):a.kind==='switch'?(s.phase==='replace'?stat(s[k].members[a.index],'speed'):-50):
   m.category==='status'?(m.effect?.kind==='heal'&&c.hp/c.maxHP<.45?70:m.effect?.kind==='stage'&&s.turn%3===1?48:15):
   (m.power??0)*(s.elementProfile===TRIAD_TRIAL&&isCounter(m)?1:effective(s,m,d.type))*(m.accuracy??100)/100+(m.priority??0)*7;
  if(v>score){score=v;best=a;}
 }
 return best;
}
export function resolve(input,playerAction,foeAction){
 const actions={player:playerAction,foe:foeAction};
 for(const k of sides){const opts=options(input,k);const a=actions[k];if(opts.length?!opts.some(x=>x.kind===a?.kind&&x.index===a?.index):a!=null)throw Error('illegal action: '+k);}
 if(input.phase==='finished')throw Error('battle finished');
 const s=clone(input),events=[],acted={},hurt={},swapped={},items={}, emit=(kind,side,extra={})=>events.push({kind,side,turn:s.turn,message:({move:'使用 '+(extra.name??''),damage:'受到 '+extra.value+' 点伤害'+(extra.effectiveness?(' · '+extra.typeLabel):''),heal:'恢复 '+extra.value+' 点体力','bench-heal':'备战队员恢复 '+extra.value+' 点体力','bench-heal-empty':'没有能接受治疗的备战队员',switch:'换上备战武魂',faint:'武魂退场',skip:'本轮未行动',miss:'招式未命中','counter-failed':'本回合没有受到直接伤害，未能反击','speed-tie':'同速，按本局种子决定先手',guard:'凝聚防护','category-screen':'只遮挡指定类别的直接伤害','status-screen':'预防指定异常','status-blocked':'挡下这次附加的异常','pp-drain':'本轮用过的招式额外减少 '+extra.value+' PP','pp-refill':'另一招恢复 '+extra.value+' PP','pp-none':'没有符合条件的招式','power-bonus':'触发条件增幅','focus-ready':'完成蓄势','focus-spent':'兑现已蓄势','focus-expired':'蓄势已过时','bench-cleanse':'为备战武魂解除状态','bench-cleanse-empty':'没有可净化的备战武魂',stage:'能力等级改变',ailment:'附加状态',recover:'状态结束',resisted:'已有状态，不叠加',finish:side==='draw'?'平局':'对战结束'})[kind],...extra});
 const random=()=>{let x=s.seed;x^=x<<13;x^=x>>>17;x^=x<<5;s.seed=x>>>0;return s.seed/4294967296;};
 const damage=(k,n,cause,typed)=>{const c=member(s,k),was=c.hp;c.hp=Math.max(0,c.hp-n);const value=was-c.hp;emit('damage',k,{id:c.id,hp:c.hp,value,cause,...typed});if(was&&c.hp===0)emit('faint',k,{id:c.id});return value;};
 const resetScreen=c=>{delete c.categoryScreen;delete c.statusScreen;};
 const change=(k,index)=>{const c=member(s,k);c.guard=false;c.receivedDirect=0;resetScreen(c);delete c.focus;for(const key of stats)c.stages[key]=0;s[k].active=index;emit('switch',k,{id:member(s,k).id,index});};
 const end=()=>{
  const live=sides.map(k=>s[k].members.some(c=>c.hp>0));
  if(!live[0]||!live[1]){s.phase='finished';s.winner=!live[0]&&!live[1]?'draw':live[0]?'player':'foe';emit('finish',s.winner);}
  else s.phase=sides.some(k=>!member(s,k).hp)?'replace':'choose';
  s.needsReplacement=Object.fromEntries(sides.map(k=>[k,s.phase==='replace'&&!member(s,k).hp]));
 };
 if(s.phase==='replace'){for(const k of sides)if(actions[k]?.kind==='switch')change(k,actions[k].index);end();return {state:s,events};}
 for(const k of sides){member(s,k).receivedDirect=0;member(s,k).guard=false;resetScreen(member(s,k));}
 const skill=(k,a)=>a.index===-1?struggle:member(s,k).moves[a.index];
 const priority=k=>actions[k].kind==='switch'?11:actions[k].kind==='item'?10:skill(k,actions[k]).priority??0;
 let d=priority('player')-priority('foe')||stat(member(s,'player'),'speed')-stat(member(s,'foe'),'speed');
 if(!d){d=random()<.5?1:-1;emit('speed-tie',d>0?'player':'foe');}
 for(const k of d>0?sides:[...sides].reverse()){
  const a=actions[k], u=member(s,k), o=opponent(k), v=member(s,o);
  if(!u.hp){emit('skip',k,{reason:'fainted'});continue;}
  if(a.kind==='switch'){change(k,a.index);swapped[k]=member(s,k).id;continue;}
  if(a.kind==='item'){items[k]=u.id;s[k].rations--;const before=u.hp;u.hp=Math.min(u.maxHP,u.hp+Math.ceil(u.maxHP*.33));emit('heal',k,{id:u.id,hp:u.hp,value:u.hp-before,cause:'ration'});continue;}
  if(!v.hp){emit('skip',k,{reason:'no-target'});continue;}
  const m=skill(k,a);
  if(u.ailment?.kind==='sleep'&&u.ailment.began<s.turn){emit('skip',k,{reason:'sleep'});continue;}
  if(a.index>=0)u.pp[a.index]--;
  acted[k]={id:u.id,index:a.index,category:m.category,priority:m.priority??0};
  emit('move',k,{id:u.id,skill:m.id,category:m.category,name:m.name,cue:m.cue,pp:a.index>=0?u.pp[a.index]:null});
  let stored=1;
  if(m.focus&&u.focus?.key===m.focus.key&&u.focus.until>=s.turn){
   stored=clamp(m.focus.factor,1,2);const key=u.focus.key;delete u.focus;emit('focus-spent',k,{id:u.id,key});
  }
  if((m.accuracy??100)<100 && random()*100>=(m.accuracy??100)){emit('miss',k,{skill:m.id});continue;}
  let struck=0;
  if(isCounter(m)){
   if(u.receivedDirect>0){struck=damage(o,Math.max(1,Math.floor(u.receivedDirect*1.25*protection(v,m.category))),m.id);}
   else emit('counter-failed',k,{skill:m.id,reason:'no-direct-damage'});
  }else if(m.category!=='status'){
   const special=m.category==='special', factor=effective(s,m,v.type);
   const powerFactor=stored*bonusPower(m,u,v,{last:acted[o],hurt:hurt[k],swap:swapped[o],item:items[o],turn:s.turn,alive:s[k].members.filter(x=>x.hp>0).length});
   if(powerFactor>1)emit('power-bonus',k,{id:u.id,skill:m.id,factor:powerFactor});
   const base=m.power*powerFactor*.45*stat(u,special?'spAttack':'attack')/stat(v,special?'spDefense':'defense')+3;
   const typed=s.elementProfile===TRIAD_TRIAL&&factor!==1
    ?{effectiveness:factor, attackType:m.type, defenseType:v.type, typeLabel:triadNames.get(m.type)+'攻'+triadNames.get(v.type)+(factor>1?'（压制）':'（受制）')+' ×'+factor}:undefined;
   struck=damage(o,Math.max(1,Math.floor(base*factor*protection(v,m.category,m.pierceScreen===true,m.pierceGuard===true))),m.id,typed);v.receivedDirect+=struck;if(struck)hurt[o]={category:m.category};
   if(a.index<0)damage(k,Math.max(1,Math.floor(u.maxHP/8)),'recoil');
  }
  for(const e of [m.effect].flat().filter(Boolean)){
   const target=e.target==='foe'?o:k,c=member(s,target);
   if(!c.hp||m.category!=='status'&&!struck)continue;
   if(e.chance!=null&&random()*100>=e.chance)continue;
   if(e.kind==='stage'&&stats.includes(e.stat)&&allowed((e.delta??e.amount),-3,3)){
    c.stages[e.stat]=clamp(c.stages[e.stat]+(e.delta??e.amount),-6,6);emit('stage',target,{stat:e.stat,value:c.stages[e.stat]});
   }else if(e.kind==='neutralize'&&stats.includes(e.stat)&&
     (e.direction==='positive'&&c.stages[e.stat]>0||e.direction==='negative'&&c.stages[e.stat]<0)){
    c.stages[e.stat]=0;emit('stage',target,{stat:e.stat,value:0,cause:'neutralize'});
   }else if(e.kind==='bench-heal'&&target===k){
    const party=s[k], order=party.members.map((a,i)=>({a,i}))
      .filter(({a,i})=>i!==party.active&&a.hp>0&&a.hp<a.maxHP)
      .sort((l,r)=>l.a.hp*r.a.maxHP-r.a.hp*l.a.maxHP||l.i-r.i);
    if(order.length){
     const {a,i}=order[0],before=a.hp;a.hp=Math.min(a.maxHP,a.hp+Math.floor(a.maxHP*clamp(e.fraction,0,1)));
     emit('bench-heal',k,{id:a.id,index:i,hp:a.hp,value:a.hp-before});
    }else emit('bench-heal-empty',k);
   }else if(e.kind==='drain'&&struck>0&&target===k){
    const before=c.hp;c.hp=Math.min(c.maxHP,c.hp+Math.floor(struck*clamp(e.fraction,0,1)));
    if(c.hp>before)emit('heal',target,{id:c.id,hp:c.hp,value:c.hp-before,cause:'drain'});
   }else if(e.kind==='category-screen'&&['physical','special'].includes(e.category)){
    c.categoryScreen=e.category;emit('category-screen',target,{category:e.category});
   }else if(e.kind==='status-screen'&&Array.isArray(e.statuses)){
    c.statusScreen=e.statuses.filter(x=>['burn','poison','sleep'].includes(x));
    emit('status-screen',target,{statuses:c.statusScreen});
   }else if(e.kind==='pp-drain-last'&&target===o&&allowed(e.amount,1,4)){
    const used=acted[o], idx=used?.index, move=used?.id===c.id&&c.moves[idx];
    if(move&&categoryMatch(move,e.category)&&c.pp[idx]>0){
     const before=c.pp[idx];c.pp[idx]=Math.max(0,c.pp[idx]-e.amount);
     emit('pp-drain',o,{id:c.id,index:idx,skill:move.id,name:move.name,pp:c.pp[idx],value:before-c.pp[idx]});
    }else emit('pp-none',k);
   }else if(e.kind==='pp-refill-own'&&target===k&&allowed(e.amount,1,4)){
    const available=c.moves.flatMap((m,i)=>i!==a.index&&categoryMatch(m,e.category)&&c.pp[i]<m.pp?[{i,m}]:[]);
    available.sort((l,r)=>c.pp[l.i]*r.m.pp-c.pp[r.i]*l.m.pp||l.i-r.i);
    if(available.length){
     const {i,m}=available[0],before=c.pp[i];c.pp[i]=Math.min(m.pp,c.pp[i]+e.amount);
     emit('pp-refill',k,{id:c.id,index:i,skill:m.id,name:m.name,pp:c.pp[i],value:c.pp[i]-before});
    }else emit('pp-none',k);
   }else if(e.kind==='exchange-stage'&&stats.includes(e.from)&&stats.includes(e.to)&&e.from!==e.to){
    const x=c.stages[e.from],y=c.stages[e.to];
    if(x!==y){c.stages[e.from]=y;c.stages[e.to]=x;emit('stage',target,{stat:e.from,value:y,cause:'exchange'});emit('stage',target,{stat:e.to,value:x,cause:'exchange'});}
   }else if(e.kind==='stage-transfer'&&target===o&&stats.includes(e.from)&&stats.includes(e.to)&&c.stages[e.from]>0&&u.stages[e.to]<6){
    c.stages[e.from]--;u.stages[e.to]++;emit('stage',o,{stat:e.from,value:c.stages[e.from],cause:'transfer'});emit('stage',k,{stat:e.to,value:u.stages[e.to],cause:'transfer'});
   }else if(e.kind==='hit-recoil'&&target===k&&struck>0){
    damage(k,Math.max(1,Math.floor(c.maxHP*clamp(e.fraction,0,1))),'recoil');
   }else if(e.kind==='focus'&&target===k&&typeof e.key==='string'&&allowed(e.rounds,1,4)){
    u.focus={key:e.key,until:s.turn+e.rounds};emit('focus-ready',k,{id:u.id,key:e.key,remaining:e.rounds});
   }else if(e.kind==='bench-cleanse'&&target===k){
    const party=s[k], list=party.members.map((a,i)=>({a,i}))
      .filter(({a,i})=>i!==party.active&&a.hp>0&&['poison','burn'].includes(a.ailment?.kind))
      .sort((l,r)=>l.a.hp*r.a.maxHP-r.a.hp*l.a.maxHP||l.i-r.i);
    if(list.length){
      const {a,i}=list[0],status=a.ailment.kind;a.ailment=null;
      emit('bench-cleanse',k,{id:a.id,index:i,status});
    }else emit('bench-cleanse-empty',k);
   }else if(e.kind==='heal'){
    const before=c.hp;c.hp=Math.min(c.maxHP,c.hp+Math.floor(c.maxHP*clamp(e.fraction??.25,0,1)));emit('heal',target,{hp:c.hp,value:c.hp-before});
   }else if(e.kind==='guard'){c.guard=true;emit('guard',target);}
   else if(e.kind==='cleanse'&&c.ailment&&['poison','burn'].includes(c.ailment.kind)&&e.permitted?.includes(c.ailment.kind)){
    const status=c.ailment.kind;c.ailment=null;emit('recover',target,{id:c.id,status,cause:'cleanse'});
   }
   else if(['ailment','condition'].includes(e.kind)&&['sleep','burn','poison'].includes(e.status)&&allowed(e.turns,1,5)){
    if(c.ailment)emit('resisted',target,{reason:'status-already-present'});
    else if(c.statusScreen?.includes(e.status))emit('status-blocked',target,{status:e.status});
    else{c.ailment={kind:e.status,remaining:e.turns,began:s.turn};emit('ailment',target,{status:e.status,remaining:e.turns});}
   }
  }
 }
 // After selected actions; ailments begin counting on the following round.
 const ticks=sides.filter(k=>{const c=member(s,k);return c.hp&&c.ailment&&c.ailment.began<s.turn;});
 for(const k of ticks){
  const c=member(s,k), a=c.ailment;
  if(a.kind!=='sleep')damage(k,Math.max(1,Math.floor(c.maxHP/(a.kind==='burn'?12:9))),a.kind);
  if(--a.remaining===0){emit('recover',k,{status:a.kind});c.ailment=null;}
 }
 for(const k of sides){
  const c=member(s,k);if(c.focus&&c.focus.until<=s.turn){const key=c.focus.key;delete c.focus;emit('focus-expired',k,{id:c.id,key});}
 }
 s.turn++;end();return {state:s,events};
}
