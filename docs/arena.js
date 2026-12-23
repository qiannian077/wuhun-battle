'use strict';
const A=s=>document.querySelector(s), field=A('#field'), dialog=A('#arenaDialog'), statusBox=A('#arenaStatus'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const sound=()=>window.FolioAudio, delay=ms=>new Promise(r=>setTimeout(r,ms));
const kitBook=window.ArenaKits||null, advanced=!!kitBook, saveKey=advanced?'douluo:arena:wild-01:v2':fightKey;
const arenaThemes=advanced?THEMES.map(t=>{const e=kitBook.ENCOUNTERS[t.id];return {...t,place:e.name,name:e.spirit,hp:e.hp,flavor:e.lore,e}}):THEMES;
const beginLegacy=begin, legacyResult=resolve;
const newStage=newBattle;
const flagsCN={...(kitBook?.CHAPTER2_FLAGS||{}),seed:'蔓种',dew:'露膜',snagged:'缠脚',trail:'捕迹',weight:'重心',prism:'承光',light:'塔光',spring:'回弹',cinder:'羽灰',rush:'潜势',gust:'借风',flame:'蓄亮'};
const validCount=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
function safeStage(raw){
 if(!advanced)return intact(raw);
 const stage=newBattle(),src=raw||{},r=src.fight;
 if(kitBook.KITS[src.selected])stage.selected=src.selected;
 if(kitBook.ENCOUNTERS[src.area])stage.area=src.area;
 for(const a of arenaThemes)if(validCount(src.wins?.[a.id],1,24))stage.wins[a.id]=src.wins[a.id];
 if(r?.rev!==2||!kitBook.KITS[r.id]||!kitBook.ENCOUNTERS[r.area]||!validCount(r.turn,1,12)||!['live','try','win'].includes(r.result))return stage;
 const preset=kitBook.beginning(r.id,r.area), notes=Array.isArray(r.notes)?r.notes.filter(n=>typeof n==='string').slice(0,14).map(n=>n.slice(0,170)):[];
 for(const side of ['you','them']){
  const q=r[side],d=preset[side],moves=side==='you'?kitBook.KITS[r.id].moves:kitBook.ENCOUNTERS[r.area].moves;
  if(!q||q.id!==d.id||!validCount(q.hp,0,d.max)||!validCount(q.energy,0,5))return stage;
  d.hp=q.hp;d.energy=q.energy;
  if(side==='you'){
   const spec=kitBook.KITS[r.id];
   for(const [key,cfg] of Object.entries(spec.meters||{}))if(validCount(q.meters?.[key],0,cfg.max))d.meters[key]=q.meters[key];
   if(spec.rememberDamage&&validCount(q.recentDamage,0,8))d.recentDamage=q.recentDamage;
  }
  for(const f of Object.keys(flagsCN))if(validCount(q.flags?.[f],r.turn,14))d.flags[f]=q.flags[f];
  for(const m of moves){if(validCount(q.used?.[m.id],1,m.uses||12))d.used[m.id]=q.used[m.id];if(validCount(q.ready?.[m.id],r.turn,14))d.ready[m.id]=q.ready[m.id];}
 }
 if(r.result==='live'&&(!preset.you.hp||!preset.them.hp)||r.result==='win'&&(!preset.you.hp||preset.them.hp))return stage;
 stage.fight={...preset,life:preset.you.hp,foe:preset.them.hp,energy:preset.you.energy,turn:r.turn,result:r.result,notes};return stage
}
function fighter(id){
 const legacy=playerFor(id);if(!advanced)return legacy;
 const deck=kitBook.KITS[legacy.id]||kitBook.KITS['blue-grass'];
 return {...legacy,element:deck.element,role:{...legacy.role,hp:deck.hp,tag:'专属四招',effect:deck.identity},deck};
}
function startBattle(id,area){const s=advanced?kitBook.beginning(id,area):beginLegacy(id,area);return {...s,notes:[]}}
function preview(s){
 if(!advanced)return pattern(s);
 const m=kitBook.pattern(s),a=arenaThemes.find(x=>x.id===s.area),text={heavy:'重招',strike:'进攻',windup:'蓄势',ward:'防守'}[m.tag]||'准备';
 return {id:m.id,name:m.name,display:text+' · 优先 '+m.priority,kind:{windup:'charge',ward:'guard',strike:'hit'}[m.tag]||'heavy',hint:m.note,a};
}

let folio=newSave(), game=newStage(), busy=false, quiet=false, stores=true, lastFocus=null, deepNotice='';
try{
 folio=clean(JSON.parse(localStorage.getItem(key)));game=safeStage(JSON.parse(localStorage.getItem(saveKey)));
 quiet=localStorage.getItem(saveKey+':quiet')===null?folio.quiet:localStorage.getItem(saveKey+':quiet')==='1'
}catch{stores=false}
const available=c=>!!c&&MeshBook.has(c.id)&&(advanced?Boolean(kitBook.KITS[c.id]):STARTERS.includes(c.id)||Boolean(folio.counts[c.id]));
const setupArea=()=>arenaThemes.find(t=>t.id===game.area)||arenaThemes[0];
if(!available(LOOK.get(game.selected)))game.selected=STARTERS[0];
const requested=new URLSearchParams(location.search).get('spirit');
if(requested&&available(LOOK.get(requested))&&game.fight?.result!=='live'){game.selected=requested;game.fight=null;deepNotice='已选好 '+LOOK.get(requested).name+'。'}
else if(requested&&game.fight?.result==='live')deepNotice='已恢复上次的对战。结束本场后，可以更换武魂。';
if(requested){try{const u=new URL(location.href);u.searchParams.delete('spirit');history.replaceState(null,'',u);progress()}catch{}}
const low=()=>reduced.matches||quiet;
MeshBook.setReduce(low);
reduced.addEventListener('change',()=>{MeshBook.setReduce(low);updateSwitches()});
const txt=t=>String(t).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const ic=(type)=>({
  strike:'<path d="m5 18 3.5-6.5L18 3l2 2-8.5 9.5L5 18Zm1-5 5 5m-7 2 3-3"/>',
  guard:'<path d="M12 3 5.5 5.9v5.5c0 4 2.1 6.7 6.5 9.1 4.4-2.4 6.5-5.1 6.5-9.1V5.9L12 3Zm0 4v9m-3.8-4.5h7.6"/>',
  skill:'<path d="M12 2.7 14.2 9l6.3 2.2-6.3 2.2-2.2 6.3-2.2-6.3-6.3-2.2L9.8 9 12 2.7Zm6.8 12.5 1 2.3 2.3 1-2.3 1-1 2.3-1-2.3-2.3-1 2.3-1 1-2.3Z"/>',
  back:'<path d="m14.8 5-7 7 7 7m-7-7h13"/>',
  retry:'<path d="M5.3 10A7.3 7.3 0 1 1 6 17.4M5.3 10V4m0 6H11"/>',
  wood:'<path d="M5 17c.1-7.4 6-11.4 14-12-.4 8-4 14-11 14m-5 2 10-10"/>',
  water:'<path d="M12 3c-1.2 3.7-6 7.9-6 11.5a6 6 0 0 0 12 0C18 10.9 13.2 6.7 12 3Zm-3 13c.45 1.4 1.5 2 3 2"/>',
  fire:'<path d="M12 3c.5 4.5 5 5.1 5.7 10.1 1.2 4.6-2.3 7.2-5.8 7.2-4.2 0-6.3-2.6-6.3-5.5 0-2.4 1.3-4.1 2.3-5 .2 1.6 1.1 2.8 2 2.8 1.2-2.9 2.7-4.7 2.1-9.6Z"/>',
  plain:'<circle cx="12" cy="12" r="5"/><path d="M12 4v3m0 10v3M4 12h3m10 0h3"/>',
  help:'<path d="M9 9a3 3 0 1 1 4.7 2.6c-1.2.8-1.7 1.4-1.7 2.9m0 3.3v.2"/><circle cx="12" cy="12" r="9"/>',
  charge:'<path d="m13 2-7 12h5l-1 8 8-12h-5l1-8Z"/>',
  prize:'<path d="M5 4h14v10l-7 6-7-6V4Zm3.8 6.9 2.2 2.3 4.2-4.4M8 20l-2 2m10-2 2 2"/>'
}[type]||'');
const ico=(type,n=22)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.43" stroke-linecap="round" stroke-linejoin="round">'+ic(type)+'</svg>';
A('#arenaBrand').innerHTML=ico('back',18)+'<strong>武魂图鉴</strong>';
function progress(){try{localStorage.setItem(saveKey,JSON.stringify(game));stores=true}catch{stores=false}}
function announce(s){statusBox.textContent=s}
function updateSwitches(){
 let s=A('#arenaAudio'),m=A('#arenaMotion'),on=sound()?.enabled()??false;s.innerHTML=gIcon(on?'sound':'mute',18);s.setAttribute('aria-pressed',on);s.setAttribute('aria-label',on?'关闭音效':'开启音效');s.title=on?'声音开启':'声音关闭';
 m.setAttribute('aria-pressed',low());m.setAttribute('aria-label',quiet?'恢复完整动效':'开启柔和动作');m.title=reduced.matches?'跟随设备的减弱动作设置':quiet?'柔和动作':'完整动作';document.body.classList.toggle('arena-quiet',low());
}
function button(a,v,t,cl='',x=''){return '<button type="button" class="'+cl+'" data-do="'+a+'" data-value="'+v+'" '+x+'>'+t+'</button>'}
const eTag=(e)=>'<span class="element" data-element="'+e+'">'+ico(e,17)+ELEMENTS[e].name+(e==='plain'?'':'')+'</span>';
const sky=(theme)=>{
 const hues={water:['#1c4051','#0a2836','#194750','#7fbeba','#f5d5a2'],wood:['#294144','#132f31','#2c5342','#b4c59a','#f1d2a0'],fire:['#553c42','#2b252f','#563e42','#d39572','#ffdba7']}[theme.bg];
 return '<svg class="field-art" aria-hidden="true" viewBox="0 0 900 335" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="skyFill" x2="0" y2="1"><stop offset="0" stop-color="'+hues[0]+'"/><stop offset="1" stop-color="'+hues[1]+'"/></linearGradient><radialGradient id="sunFill"><stop offset="0" stop-color="'+hues[4]+'" stop-opacity=".45"/><stop offset="1" stop-color="'+hues[4]+'" stop-opacity="0"/></radialGradient><linearGradient id="platformFill" x2="0" y2="1"><stop stop-color="'+hues[0]+'"/><stop offset="1" stop-color="'+hues[1]+'"/></linearGradient><pattern id="fieldGrid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M0 30V0H30" fill="none" stroke="'+hues[3]+'" stroke-opacity=".09"/></pattern></defs><path fill="url(#skyFill)" d="M0 0h900v335H0z"/><circle cx="619" cy="83" r="154" fill="url(#sunFill)"/><circle cx="619" cy="83" r="33" fill="none" stroke="'+hues[4]+'" stroke-opacity=".40"/><circle cx="619" cy="83" r="42" fill="none" stroke="'+hues[4]+'" stroke-opacity=".20"/><path d="M0 152 81 106l57 12 103-64 95 45 52-24 115 37 103-43 122 73 91-29 81 24v198H0Z" fill="'+hues[2]+'" fill-opacity=".52"/><path d="M0 184 78 162l86 10 56-23 81 19 97-28 111 34 113-31 129 23 84-25 65 24v180H0Z" fill="'+hues[1]+'" fill-opacity=".67"/><path d="M0 218h900m-900 19h900m-900 45h900m-899 33h900M450 201l-139 134m139-134 139 134m-215-134L125 335m400-134 260 134m-165-134 265 102m-604-102L7 303" fill="none" stroke="'+hues[3]+'" stroke-opacity=".09"/><path d="M201 258l26-10 28 3 14-9 32 2 35-15 41 10 47-8 29 7 48-5 37 12 54-8 40 10 29-3 46 34-34 18-459 1-59-24Z" fill="url(#platformFill)" stroke="'+hues[3]+'" stroke-opacity=".41"/><path d="M252 260h396L588 282H289Z" fill="url(#fieldGrid)"/>'+Array.from({length:38},(_,i)=>'<circle cx="'+((i*149)%900)+'" cy="'+(19+(i*71)%202)+'" r="'+(.55+(i%4)*.18)+'" fill="'+hues[i%4===0?4:3]+'" opacity="'+(.18+i%4*.11)+'"/>').join('')+(theme.bg==='water'?'<g fill="none" stroke="'+hues[3]+'" stroke-opacity=".38"><path d="M51 245h126m553-4h107m-772 61h112m579-11h59m-780 29h122m613 2h77m-476-16h110"/><path stroke-dasharray="14 7 1 7" d="M28 226h155m547 3h132m-810 50h136m540 21h137"/></g>':theme.bg==='wood'?'<g fill="none" stroke="'+hues[3]+'" stroke-opacity=".26"><path d="M44 259 112 53l9 215m-7-196 29 32m-39 26-44-4m47-22-28 3M828 283l-34-197 27-62m-27 90-32 31m48 43 47 2"/></g>':'<g fill="none" stroke="'+hues[4]+'" stroke-opacity=".28"><path d="M65 235h125v-63H99v62m633 11h124v-64h-99v51"/><path stroke-dasharray="6 4" d="M104 146h40m638 9h46m-796 28h55m737 95h45"/></g>')+'</svg>';
};
function fieldNote(area,kind){
 const words=window.WildField?.story[area.id]?.[kind];
 if(!words)return '';
 const complete=kind==='lore';
 return '<aside class="wild-notes'+(complete?' wild-notes--after':'')+'"><small>'+(complete?'通过后解锁 · 同人野外见闻':'野外遭遇 · 原创同人')+'</small><p>'+txt(words)+'</p></aside>'
}
function stage(area,p,s=null){
 return '<section class="duel-stage" data-biome="'+area.bg+'" aria-label="'+area.place+'"><div class="stage-top"><span><i></i>'+area.place+'</span><span>'+ (s?'<b id="turnMark">回合 '+s.turn+'</b>':area.tag+'场 · 练习用灵体')+'</span></div>'+(window.WildField?.paint(area.id)||sky(area))+'<div class="combatants"><div class="actor you" style="--a:'+ELEMENTS[p.element].lit+'"><canvas aria-hidden="true" data-model="'+p.id+'" id="youCanvas"></canvas><div class="stand"></div><i class="float" id="youFloat" aria-hidden="true"></i><span class="actor-name">'+p.c.name+' · 你</span></div><div class="axial"><i></i><span>'+ (s?'VS':'练')+'</span><i></i></div><div class="actor them" style="--a:'+ELEMENTS[area.element].lit+'"><canvas aria-hidden="true" data-model="'+area.model+'" id="themCanvas"></canvas><div class="stand"></div><i class="float" id="themFloat" aria-hidden="true"></i><span class="actor-name">'+area.name+'</span></div></div><div id="stageFx" aria-hidden="true"><i></i><b></b><span></span></div></section>'
}
function mountField(){
 MeshBook.prune();
 field.querySelectorAll('canvas[data-model]').forEach(c=>MeshBook.mount(c,c.dataset.model));
}
const linkSource='<a href="https://seer.61.com/main/guide/jbcz.html" rel="noopener noreferrer" target="_blank">回合战斗玩法参考：淘米《赛尔号》操作指南</a>';
const skillSources='<p>独立套件的参考是淘米官方图鉴里每只精灵的技能表（没有复刻其招式或数值）：<a href="https://seer.61.com/main/spirit/70.html" target="_blank" rel="noopener noreferrer">雷伊</a>、<a href="https://seer.61.com/main/spirit/293.html" target="_blank" rel="noopener noreferrer">丽莎布布</a>、<a href="https://seer.61.com/main/spirit/296.html" target="_blank" rel="noopener noreferrer">鲁斯王</a>、<a href="https://seer.61.com/main/spirit/299.html" target="_blank" rel="noopener noreferrer">魔焰猩猩</a>。</p>';

function setup(){
 const area=setupArea(),p=fighter(game.selected),n=arenaThemes.filter(t=>game.wins[t.id]).length;
 field.innerHTML='<section class="arena-lobby"><div class="arena-index"><p class="arena-overline">FIELD NOTES / 01　训练场</p><div class="medals" title="已通过 '+n+' 个练习场" aria-label="已获 '+n+' / 3 枚练习章">'+ico('prize',19)+' <b>'+n+' / 3</b></div></div><div class="arena-heading"><h1>武魂对战<i>。</i></h1><p>看对手下一招，再决定出手或防御。</p></div>'+stage(area,p)+'<div class="lobby-action"><div class="chosen"><img alt="" src="./thumbs/'+p.id+'.webp"><div><strong>'+p.c.name+'</strong><small>'+eTag(p.element)+' · '+p.role.tag+(folio.counts[p.id]?' · 已收录':' · 可借用')+'</small></div></div>'+button('choose',0,'更换武魂','soft-btn pick')+button('begin',0,'开始一场 '+ico('strike',22),'fight-btn')+'</div><p class="lobby-tip">'+(deepNotice?txt(deepNotice)+' ':'')+'不用抽卡即可借用武魂。所有练习场都可以直接进入。'+(advanced?' '+Object.keys(kitBook.KITS).length+' / '+CATALOG.length+' 只武魂已具专属四招。':'')+(stores?'':' 本浏览器暂时不能保存进度。')+'</p>'+fieldNote(area,'intro')+(advanced?'<a class="old-lane" href="./arena-classic.html">找回旧对战进度，或练习其他武魂</a>':'')+'<section class="field-menu" aria-label="选择练习场">'+arenaThemes.map(t=>button('area',t.id,'<span class="area-mark" data-element="'+t.element+'">'+ico(t.element,21)+'</span><span><strong>'+t.place+'</strong><small>'+t.name+' · '+t.tag+'</small></span><small class="area-check">'+(game.wins[t.id]?'已通过':t.id===area.id?'已选择':'')+'</small>','area-btn','aria-pressed="'+(t.id===area.id)+'"')).join('')+'</section><details class="arena-lore"><summary>训练规则与玩法出处</summary><p>'+(advanced?'招式优先级决定先后；同级再比速度。只有招式明写「回灵」才增加魂力，最多 5 格。招式有各自的条件、次数或冷却；对手和这些数值都是原创同人规则，不是原作数值。':'每回合选一招，普攻或防御攒 1 格魂力，魂技耗 2 格。木克水、水克火、火克木，属性只影响魂技。训练数值与收藏稀有度无关；对手和训练属性是本页自制设定，不是原作数值。')+'</p><p>'+linkSource+'</p>'+(advanced?skillSources:'')+'</details></section>';
 mountField();
}
function meters(s,p,area){
 return '<div class="meters">'+[['you',p.c.name,p.element,s.life,p.role.hp],['them',area.name,area.element,s.foe,area.hp]].map(([side,name,element,hp,max])=>'<section class="meter '+side+'" style="--element:'+ELEMENTS[element].ink+'"><div><strong>'+name+'</strong>'+eTag(element)+'</div><div class="health"><div id="'+side+'Health" class="health-bar" role="meter" aria-label="'+name+'体力" aria-valuemin="0" aria-valuemax="'+max+'" aria-valuenow="'+hp+'"><span style="--health:'+hp/max*100+'%"></span></div><small id="'+side+'HP">'+hp+' / '+max+'</small></div></section>').join('')+'</div>';
}
function controls(s,p){
 if(s.result!=='live')return '';
 if(advanced){
  const deck=kitBook.KITS[s.id], ruleIcon={ward:'guard',windup:'charge',mend:'help',counter:'guard',heavy:'skill',tempo:'retry'};
  return '<div class="actions four-actions" role="group" aria-label="本轮专属招式">'+deck.moves.map(m=>{
   const used=s.you.used[m.id]||0,r=m.uses===undefined?null:m.uses-used,cd=Math.max(0,(s.you.ready[m.id]||0)-s.turn);
   const priority=m.priorityByFlag&&(s.you.flags[m.priorityByFlag.id]||0)>=s.turn?m.priorityByFlag.priority:m.priority;
   const order=' · 优先 '+(priority>0?'+':'')+priority;
   const reason=r===0?'次数用光':cd?'冷却 '+cd+' 回合':s.energy<m.cost?'还差 '+(m.cost-s.energy)+' 魂力':'';
   return button('turn',m.id,ico(ruleIcon[m.tag]||'strike',22)+'<span><small class="action-type">'+(m.cost?'耗 '+m.cost+' 魂力':'无消耗')+(r===null?'':' · 剩 '+r+' 次')+order+'</small><strong>'+m.name+'</strong><small>'+(reason||txt(m.note))+'</small></span>','action-btn '+(m.tag==='heavy'?'skill':m.tag),'title="'+txt(m.note)+'" '+(reason?'disabled aria-describedby="energyCaption"':''))
  }).join('')+'</div>';
 }
 return '<div class="actions" role="group" aria-label="本轮招式">'+[
 ['strike','普攻','普攻 · +1 魂力',estimate(s,'strike')+' 伤害 · +1 魂力'],
 ['guard','防御','防御 · +1 魂力','约减 74% 所受伤害 · +1 魂力'],
 ['skill',p.skill,'魂技 · −2 魂力',estimate(s,'skill')+' 伤害 · '+p.role.effect]
 ].map(([id,name,aria,cap])=>button('turn',id,ico(id,23)+'<span><small class="action-type">'+(id==='skill'?'魂技 · 2 魂力':'')+'</small><strong>'+name+'</strong><small>'+cap+'</small></span>','action-btn '+id, 'title="'+aria+'" '+(id==='skill'&&s.energy<2?'disabled aria-describedby="energyCaption"':''))).join('')+'</div>';
}
function energy(s){
 const count=advanced?5:3;
 return '<span id="energyCaption">魂力 '+s.energy+' / '+count+'</span><span class="orbs" aria-hidden="true">'+Array.from({length:count},(_,i)=>i+1).map(i=>'<i class="'+(i<=s.energy?'lit':'')+'"></i>').join('')+'</span>';
}
function report(s,area,p){
 const won=s.result==='win', restored=s.life>0;
 return '<section id="outcome" class="outcome '+(won?'victory':'retry')+'" tabindex="-1"><span class="result-seal">'+ico(won?'prize':'retry',32)+'</span><div><small>'+(won?area.prize:'练习结算')+'</small><h2>'+(won?'通过！'+area.mark:restored?'到达回合上限':'这场没赢')+'</h2><p>'+(won?'你用'+p.c.name+'完成了'+area.place+'。练习章已计入本浏览器。':(advanced?area.e.hint:area.id==='ford'?'第三轮会有 30 点重击。第二轮可攒魂力，第三轮记得防御或用兽系魂技反制。':area.id==='ridge'?'观察「盘旋蓄势」后的俯冲，提前攒魂力。面对架盾，可以用器系魂技穿过。':'看见「收火蓄势」，下一轮就准备接重击。可先用普攻攒魂力，再用魂技。'))+'</p></div><div class="result-ctas">'+button('rematch',0,'再来一场','soft-btn')+button('lobby',won?'next':'0',won&&area.id!=='kiln'?'去下一场':'返回训练场','fight-btn')+'</div></section>'+(won?fieldNote(area,'lore'):'');
}
function intent(s){
 const d=preview(s);
 return '<span class="intent-icon" data-intent="'+d.kind+'">'+ico(d.kind==='heavy'?'strike':d.kind==='hit'?'strike':d.kind,24)+'</span><div class="intent-copy"><small>对手将出</small><strong>'+d.name+' <small class="intent-value">'+d.display+'</small></strong><span>'+d.hint+'</span></div>';
}
function statusLine(s){
 if(!advanced)return '';
 const spec=kitBook.KITS[s.id];
 return ['you','them'].map((side,i)=>{
  const items=Object.entries(s[side]?.flags||{}).filter(([f,t])=>flagsCN[f]&&t>=s.turn).map(([f,t])=>flagsCN[f]+'（到'+t+'轮）');
  if(!i){
   for(const [id,m] of Object.entries(spec.meters||{}))items.push(m.name+' '+(s.you.meters?.[id]||0)+'/'+m.max);
   if(spec.rememberDamage)items.push('上轮受伤 '+(s.you.recentDamage||0));
  }
  return items.length?'<span><b>'+(i?'对手':'你')+'：</b>'+items.map(txt).join(' · ')+'</span>':'';
 }).join('')
}
function gameView(s){
 let p=fighter(s.id),area=arenaThemes.find(t=>t.id===s.area);
 field.innerHTML='<section class="arena-fight"><div class="arena-index"><p class="arena-overline">FIELD NOTES / 0'+(arenaThemes.indexOf(area)+1)+'　'+area.tag+'课</p>'+button('help',0,ico('help',19)+' 规则','text-btn')+button('leave',0,s.result==='live'?'退出本场':'训练场','text-btn leave')+'</div>'+meters(s,p,area)+stage(area,p,s)+'<div class="combat-dock" id="combatDock">'+(s.result==='live'?'<div class="fight-meta"><div id="intentBox" class="intent">'+intent(s)+'</div><div id="energyBox" class="energy" aria-label="魂力">'+energy(s)+'</div></div><div id="commands">'+controls(s,p)+'</div><p id="turnTip" class="turn-tip">'+(advanced?txt(p.deck.identity):(s.energy<2?'普攻或防御 +1 魂力，攒够 2 格就能用魂技。':'魂技优势：'+p.role.effect+'。'))+'</p>'+(advanced?'<div id="duelFlags" class="duel-flags">'+statusLine(s)+'</div>':''):report(s,area,p))+'<details class="battle-log" '+(s.result!=='live'?'open':'')+'><summary>交手记录</summary><ul id="combatLog">'+(s.notes.length?s.notes.map(x=>'<li>'+txt(x)+'</li>').join(''):'<li>练习开始。对手已经亮出行动意图。</li>')+'</ul></details></div></section>';
 mountField();
}
function render(){updateSwitches();if(game.fight)gameView(game.fight);else setup()}
function showDialog(contents){
 lastFocus=document.activeElement;dialog.innerHTML='<div class="arena-dialog-inner"><button type="button" class="arena-icon modal-close" data-do="close" aria-label="关闭">'+gIcon('close',20)+'</button>'+contents+'</div>';if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function picker(){
 const cards=CATALOG.filter(c=>available(c)).sort((a,b)=>Number(STARTERS.includes(b.id))-Number(STARTERS.includes(a.id))||Number(Boolean(folio.counts[b.id]))-Number(Boolean(folio.counts[a.id])));
 showDialog('<p class="arena-overline">GEAR LIST / 武魂名册</p><h2 id="dialogTitle">挑一位搭档</h2><p>'+(advanced?'所有专属武魂均可免费借用训练；借用不会改动你的图鉴。':'三位入门武魂免费借用。抽到别的武魂后，也可以带来训练。')+'</p>'+(advanced?'<label class="pick-search">查找武魂<input id="spiritSearch" type="search" placeholder="比如：雷鹰、七宝琉璃塔" maxlength="28"></label><p id="spiritCount" role="status" class="pick-count">'+cards.length+' 只可借用</p>':'')+'<div class="pick-grid">'+cards.map(c=>{const p=fighter(c.id);return button('select',c.id,'<img loading="lazy" alt="" src="./thumbs/'+c.id+'.webp"><strong>'+c.name+'</strong><span>'+eTag(p.element)+' '+p.role.tag+'</span><small>'+(advanced?'独立四招 · '+p.deck.identity:p.skill+' · '+p.role.effect)+'</small><small>'+(folio.counts[c.id]?'已收录':'借用')+'</small>','spirit-option','aria-pressed="'+(game.selected===c.id)+'" data-find="'+txt(c.name+' '+c.owner+' '+c.id)+'"')}).join('')+'</div>');
}
dialog.addEventListener('input',ev=>{
 if(ev.target.id!=='spiritSearch')return;
 const term=ev.target.value.trim().toLocaleLowerCase();let n=0;
 for(const b of dialog.querySelectorAll('.spirit-option')){const ok=(b.dataset.find||'').toLocaleLowerCase().includes(term);b.hidden=!ok;if(ok)n++}
 A('#spiritCount').textContent=n?n+' 只可借用':'没找到相符武魂';
});
function helpPage(){
 if(advanced)return showDialog('<p class="arena-overline">FIELD NOTES / 规则</p><h2 id="dialogTitle">四招组合，各有所长</h2><ul class="help-list"><li>看对手预告与招式条件。较高的优先级先行动；同优先级再比速度。</li><li>只有写明「回灵」的招式才能补魂力。耗灵、剩余次数和冷却都显示在招式上。</li><li>木克水、水克火、火克木，影响魂技的伤害，不影响物攻。双方护盾会被实际挡住的伤害消耗。</li><li>伤害拆解和顺序可展开「交手记录」核对。收藏稀有度不是战力。</li></ul>'+button('close',0,'明白了','fight-btn'));
 showDialog('<p class="arena-overline">FIELD NOTES / 规则</p><h2 id="dialogTitle">先看意图，再出手</h2><ul class="help-list"><li><b>普攻：</b>打掉对手体力，攒 1 格魂力。</li><li><b>防御：</b>把本轮受到的伤害压到约四分之一，攒 1 格魂力。</li><li><b>魂技：</b>耗 2 格魂力。兽系能打断重击、器系能穿盾，植物和食物可以回复。</li><li><b>训练属性：</b>木克水、水克火、火克木，只影响魂技的输出；「无」没有克制。</li></ul><p>全部三场都免费且可重玩。练习章与收藏进度分开，没有战力付费或稀有度加成。</p>'+button('close',0,'明白了','fight-btn'));
}
function leaveDialog(){
 showDialog('<p class="arena-overline">FIELD NOTES / 返回</p><h2 id="dialogTitle">退出本场练习？</h2><p>本场回合进度会清掉。已经获得的练习章和武魂卡不会受影响。</p><div class="leave-options">'+button('close',0,'继续练习','soft-btn')+button('lobby',0,'退出本场','fight-btn')+'</div>');
}
function closeDialog(){if(dialog.open)dialog.close()}
dialog.addEventListener('close',()=>{if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});dialog.innerHTML=''});
dialog.addEventListener('click',e=>{if(e.target===dialog)closeDialog()});
function meterUpdate(side,hp,max){
 const b=A('#'+side+'Health'),label=A('#'+side+'HP');
 if(b){b.setAttribute('aria-valuenow',hp);b.firstElementChild.style.setProperty('--health',(hp/max*100)+'%');b.classList.toggle('danger',hp/max<.26);}
 if(label)label.textContent=hp+' / '+max;
}
function floatMark(side,str,variant=''){
 const d=A('#'+side+'Float');if(!d)return;d.textContent=str;d.className='float '+variant;void d.offsetWidth;d.classList.add('pop');
}
function visual(e,elem){
 const stageFx=A('#stageFx');
 if(!stageFx)return;
 stageFx.removeAttribute('data-fx');stageFx.dataset.side=e.side;stageFx.dataset.element=elem;
 if(!low()){void stageFx.offsetWidth;stageFx.dataset.fx=e.kind;}
 const gestureKind={hit:'strike',heavy:'heavy',strike:'strike',skill:'skill',guard:'guard',charge:'charge',interrupt:'interrupt'}[e.kind];
 if(gestureKind&&!e.noMesh)MeshBook.gesture(A('#'+e.side+'Canvas'),gestureKind,e.side==='you'?1:-1);
}
function cue(e,player){
 const s=sound(),as={strike:'hit',hit:'hit',heavy:'heavy',skill:'skill',guard:'ward',charge:'charge',interrupt:'ward'};
 if(as[e.kind])s?.play('combat-'+as[e.kind],{quiet:e.side==='them'&&!['heavy','hit'].includes(e.kind)});
 if(e.kind==='skill'&&e.side==='you')s?.play('spirit',{...player.c,quiet:true,delay:.105});
}

async function turnBespoke(cmd){
 if(busy||!advanced||!game.fight||!kitBook.legal(game.fight,cmd))return;
 const prior=game.fight,p=fighter(prior.id),area=arenaThemes.find(a=>a.id===prior.area),r=kitBook.resolve(prior,cmd),t=r.after;
 const reportLines=r.events.map(e=>e.line?(e.side==='you'?'你':'对手')+'：'+e.line:null);
 t.notes=[...reportLines.filter(Boolean),...prior.notes].slice(0,14);
 game.fight=t;if(t.result==='win')game.wins[area.id]=Math.min(24,(game.wins[area.id]||0)+1);
 progress();busy=true;field.classList.add('resolving');
 field.querySelectorAll('.action-btn').forEach(b=>b.disabled=true);
 A('#turnTip').textContent='结算中：'+(r.order[0]==='you'?'你先行动':'对手先行动');
 const intentBox=A('#intentBox');intentBox?.setAttribute('aria-busy','true');
 const animate=()=>!low()&&!document.hidden;
 const pause=async n=>{if(animate())await delay(n)};
 const fieldLog=A('#combatLog');fieldLog?.replaceChildren();
 for(const [i,e] of r.events.entries()){
  const unit=e.side==='you'?p.deck:area.e, opponent=e.side==='you'?'them':'you';
  if(fieldLog&&reportLines[i]){const li=document.createElement('li');li.textContent=reportLines[i];fieldLog.appendChild(li);}
  if(e.kind==='footwork'){
   const cueDesign=window.ArenaMotion?.defs[e.cue],canvas=A('#'+e.side+'Canvas');if(!cueDesign||!canvas)continue;
   canvas.dataset.motionCue=e.cue;
   if(animate()){
    MeshBook.gesture(canvas,'bespoke',e.side==='you'?1:-1,cueDesign);
    const root=A('#stageFx');root.removeAttribute('data-fx');root.dataset.side=e.side;root.dataset.element=unit.element;
    root.dataset.motionCue=e.cue;root.innerHTML='<i></i><b></b><span></span>'+ArenaMotion.trace(cueDesign,e.side);
    await pause(Math.min(226,Math.round(cueDesign.span*.39)));
   }
   continue;
  }
  if(e.kind==='cast'){
   const move=unit.moves.find(n=>n.id===e.move),kind={heavy:'skill',ward:'guard',windup:'charge',mend:'charge',tempo:'charge',counter:'guard'}[move?.tag]||'strike';
   const hasDesign=r.events[i+1]?.kind==='footwork'&&Boolean(window.ArenaMotion?.defs[r.events[i+1].cue]);
   A('#stageFx').querySelector('.bespoke-trace')?.remove();
   if(!hasDesign)visual({...e,kind},unit.element);
   cue({...e,kind},p);
   floatMark(e.side,move?.name||'出招','guard-float');
   if(e.side==='you')A('#energyBox').innerHTML=energy({energy:e.energy});
   await pause(hasDesign?42:175)
  }else if(e.kind==='guard'||e.kind==='counter'){
   if(!A('#stageFx')?.querySelector('.bespoke-trace'))visual({...e,kind:'guard'},unit.element);floatMark(e.side,e.kind==='guard'?'护住':'卸力','guard-float');await pause(86)
  }else if(e.damage&&e.hit){
   meterUpdate(e.hit,e.hp,e.hit==='you'?p.role.hp:area.hp);
   if(e.kind==='burn')visual({...e,kind:'hit'},'fire');
   floatMark(e.hit,'−'+e.damage,e.kind==='burn'?'skill-float':'');
   MeshBook.gesture(A('#'+e.hit+'Canvas'),'impact',e.hit==='you'?1:-1);
   await pause(130)
  }else if(e.kind==='heal'&&e.healHP>0&&e.hit){
   meterUpdate(e.hit,e.hp,e.hit==='you'?p.role.hp:area.hp);floatMark(e.hit,'+'+e.healHP,'heal-float');await pause(125)
  }else if(e.kind==='strike'&&!e.damage){
   floatMark(opponent,'挡住','guard-float');await pause(85)
  }else if(e.kind==='soul'&&e.side==='you')A('#energyBox').innerHTML=energy({energy:e.energy});
 }
 busy=false;field.classList.remove('resolving');
 if(t.result==='live'){
  meterUpdate('you',t.life,p.role.hp);meterUpdate('them',t.foe,area.hp);
  A('#turnMark').textContent='回合 '+t.turn;A('#intentBox').innerHTML=intent(t);A('#intentBox').removeAttribute('aria-busy');
  A('#energyBox').innerHTML=energy(t);A('#commands').innerHTML=controls(t,p);
  A('#duelFlags').innerHTML=statusLine(t);A('#turnTip').textContent=p.deck.identity;
  if(document.activeElement===document.body||document.activeElement?.closest('#commands'))(Array.from(A('#commands').querySelectorAll('button:not([disabled])')).find(b=>b.dataset.value===cmd)||A('#commands button:not([disabled])'))?.focus({preventScroll:true});
  announce(reportLines.filter((x,i)=>r.events[i].kind==='cast'||r.events[i].damage).join(' ')+' 回合 '+t.turn+'，对手预告 '+preview(t).name+'。')
 }else{
  if(t.result==='win')sound()?.play('combat-win');
  A('#combatDock').innerHTML=report(t,area,p)+'<details class="battle-log" open><summary>交手记录</summary><ul>'+t.notes.map(n=>'<li>'+txt(n)+'</li>').join('')+'</ul></details>';
  field.querySelector('.leave').textContent='训练场';A('#outcome').focus();announce(t.result==='win'?'通过遭遇，新的野外见闻已经解锁。':'这场练习结束。');
 }
}
async function turn(cmd){
 if(busy||!game.fight||game.fight.result!=='live')return;
 const old=game.fight,r=legacyResult(old,cmd);
 if(!r)return;
 busy=true;const previousEnergy=old.energy,previousLife=old.life, p=fighter(old.id), a=arenaThemes.find(x=>x.id===old.area);
 game.fight=r.after;if(r.after.result==='win')game.wins[a.id]=Math.min(24,(game.wins[a.id]||0)+1);progress();
 field.querySelectorAll('.action-btn').forEach(b=>b.disabled=true);field.classList.add('resolving');
 const intentBox=A('#intentBox');if(intentBox)intentBox.setAttribute('aria-busy','true');
 A('#turnTip').textContent='这一轮正在结算…';
 const animated=()=>!low()&&!document.hidden;
 for(let i=0;i<r.events.length;i++){
  const e=r.events[i],log=A('#combatLog');
  visual(e,e.side==='you'?p.element:a.element);cue(e,p);
  if(animated())await delay(139);
  if(e.damage&&e.hit){
   meterUpdate(e.hit,e.hp,e.hit==='you'?p.role.hp:a.hp);
   floatMark(e.hit,'−'+e.damage,e.kind==='skill'?'skill-float':'');
   MeshBook.gesture(A('#'+e.hit+'Canvas'),'impact',e.hit==='you'?1:-1);
  }
  if(e.kind==='guard')floatMark(e.side,'格挡','guard-float');
  if(e.kind==='charge')floatMark(e.side,'蓄势','guard-float');
  if(e.kind==='interrupt')floatMark(e.side,'打断','guard-float');
  if(e.healHP>previousLife){meterUpdate('you',e.healHP,p.role.hp);floatMark('you','+'+(e.healHP-previousLife),'heal-float')}
  if(e.side==='you')A('#energyBox').innerHTML=energy({energy:e.kind==='guard'?Math.min(3,previousEnergy+1):r.after.energy});
  if(log){const li=document.createElement('li');li.textContent=e.line;log.prepend(li);while(log.children.length>4)log.lastChild.remove();}
  if(animated())await delay(e.kind==='skill'?360:257);
 }
 const s=r.after;busy=false;field.classList.remove('resolving');
 if(s.result==='live'){
  A('#turnMark').textContent='回合 '+s.turn;A('#intentBox').innerHTML=intent(s);A('#intentBox').removeAttribute('aria-busy');
  A('#energyBox').innerHTML=energy(s);A('#commands').innerHTML=controls(s,p);
  A('#turnTip').textContent=s.energy<2?'还差 '+(2-s.energy)+' 格魂力才能用魂技。':'魂技优势：'+p.role.effect+'。';
  if(document.activeElement===document.body||document.activeElement?.closest('#commands'))(A('#commands button[data-value="'+cmd+'"]:not([disabled])')||A('#commands button:not([disabled])'))?.focus({preventScroll:true});
  announce(r.events.map(e=>e.line).join(' ')+' 回合 '+s.turn+'，对手将出 '+preview(s).name+'。');
 }else{
  if(s.result==='win')sound()?.play('combat-win');
  const panel=A('#combatDock');panel.innerHTML=report(s,a,p)+'<details class="battle-log" open><summary>交手记录</summary><ul>'+s.notes.map(x=>'<li>'+txt(x)+'</li>').join('')+'</ul></details>';
  const leave=field.querySelector('.leave');if(leave)leave.textContent='训练场';
  A('#outcome').focus({preventScroll:false});announce(s.result==='win'?'通过练习。':'练习结束。');
 }
}
function enter(){
 game.fight=startBattle(game.selected,game.area);deepNotice='';progress();render();field.focus({preventScroll:false});announce('练习开始。回合 1。')
}
function returnToLobby(next){
 if(game.fight){const last=arenaThemes.findIndex(t=>t.id===game.fight.area);game.area=arenaThemes[Math.min(2,last+(next==='next'?1:0))]?.id||game.area;game.selected=game.fight.id;}
 game.fight=null;deepNotice='';closeDialog();progress();render();field.focus({preventScroll:false});
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='arenaAudio'){const a=sound();if(a){const on=a.setEnabled(!a.enabled());updateSwitches();announce(on?'音效已开启':'音效已关闭');}return}
 if(b.id==='arenaMotion'){quiet=!quiet;try{localStorage.setItem(saveKey+':quiet',quiet?'1':'0')}catch{}MeshBook.setReduce(low);updateSwitches();announce(low()?'使用柔和动作':'使用完整动作');return}
 const v=b.dataset.value, action=b.dataset.do;
 if(['turn','begin','rematch'].includes(action))sound()?.unlock();
 if(busy&&action!=='help'&&action!=='close')return;
 switch(action){
  case 'help':return helpPage();
  case 'close':return closeDialog();
  case 'choose':return picker();
  case 'select':
   if(!available(LOOK.get(v)))return;
   game.selected=v;deepNotice='';closeDialog();progress();setup();field.querySelector('[data-do=choose]').focus({preventScroll:true});return;
  case 'area':
   if(!arenaThemes.some(t=>t.id===v))return;game.area=v;deepNotice='';progress();setup();field.querySelector('[data-do=area][data-value="'+v+'"]').focus({preventScroll:true});return;
  case 'begin':return enter();
  case 'turn':return advanced?turnBespoke(v):turn(v);
  case 'rematch':game.selected=game.fight.id;game.area=game.fight.area;return enter();
  case 'leave':return game.fight.result==='live'?leaveDialog():returnToLobby(0);
  case 'lobby':return returnToLobby(v);
 }
});
window.addEventListener('pagehide',()=>sound()?.silence());
render();
