import {castPresentation,outcomePresentation,skillHold} from './arena-seer-effects.mjs';
import {createBattle,options,resolve,chooseAI,TRIAD_TRIAL} from './classic-engine.mjs';
import {roster,byId,fields,layers,types,trainingRoster} from './arena-seer-roster.mjs';
const $=q=>document.querySelector(q), main=$('#classic-main'), announce=$('#round-announcement');
const chooseBase=['white-tiger','blue-grass','seven-tower'];
const media=matchMedia('(prefers-reduced-motion: reduce)');
const srcUrl='./art-v10/engine.mjs';
const book=window.MeshBook;
let chosen=[...chooseBase], area=fields[0], battle=null, busy=false, panel='moves', lines=[], loops=0, ticket=0;
let teamSearch='', teamLimit=18, triadOn=false;
let pendingBench=null, benchVersion=0;
let sealed=null,pendingChoice=null,choiceVersion=0,casts={};
let soundOn=window.FolioAudio?.enabled()!==false, detailFields=false, paintActor={player:null,foe:null}, art=null, hiID='', hiGeneration=0, noGPU=false, rendererError=false;
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const active=(s,key)=>s[key].members[s[key].active];
const percent=x=>x>0?('+'+x):String(x);
const stageNames={attack:'物攻',defense:'物防',spAttack:'特攻',spDefense:'特防',speed:'速度'};
const conditions={poison:'中毒',burn:'灼伤',sleep:'睡眠'};
const titleFor=(m)=>m.category==='status'?'属性招':layers[m.category]+'招';
function pause(ms){return media.matches?Promise.resolve():new Promise(r=>setTimeout(r,ms));}
function say(s){announce.textContent=s;}
function S(evt,id){if(soundOn)window.FolioAudio?.play(evt,id?{id}:undefined);}
function unlock(){if(soundOn)window.FolioAudio?.unlock();}
function listenMedia(){book?.setReduce(()=>media.matches);art?.setReduce(media.matches);}
media.addEventListener('change',listenMedia);listenMedia();
$('#classic-audio').addEventListener('click',()=>{soundOn=!soundOn;window.FolioAudio?.setEnabled(soundOn);$('#classic-audio').textContent=soundOn?'音效开':'音效关';$('#classic-audio').setAttribute('aria-pressed',String(soundOn));});
$('#classic-audio').textContent=soundOn?'音效开':'音效关';$('#classic-audio').setAttribute('aria-pressed',String(soundOn));
function rules(){return `<details class="rules" id="classic-rules"><summary>这版哪些取自经典《赛尔号》？</summary>
<p>参考的是旧版 PC 战斗：每招独立使用次数（PP），分物理、特殊、属性；可以换队员和用恢复道具。没有共享魂力条。每只上场武魂都有不同的四招。</p>
<p>公式没从旧官方资料核实的部分用公开的试点规则：换人、道具、技能依序分类；技能同优先级比速度，同速按本局种子决定；默认元素只显示，不加减伤；可在备战单独打开原创三元素试验。没有切入手游或新版的规则。</p>
<p>净化、清除能力变化、备战治疗、条件增幅、交换自身级数、选择性屏障和PP干扰是原创武魂技能；不是说旧版原作的数值与此相同。本页音效只在这次页面里开关，不改原站偏好。</p>
<p><a href="https://seer.61.com/main/guide/jbcz.html" target="_blank" rel="noopener noreferrer">旧官方操作指南</a>　<a href="https://seer.61.com/main/spirit/6.html" target="_blank" rel="noopener noreferrer">旧官方技能表例</a>　<a href="https://seer.61.com/main/spirit/293.html" target="_blank" rel="noopener noreferrer">续航型技能表例</a></p>
</details>`;}
function rosterMarkup(rows){return rows.map(k=>{const n=chosen.indexOf(k.id);return `<article class="pick ${n>=0?'picked':''}">
<img src="./thumbs/${E(k.id)}.webp" loading="lazy" decoding="async" alt="" width="48" height="48">
<div><h3>${E(k.name)}</h3><p>${E(k.role)}</p></div>
<button type="button" data-act="pick" data-id="${E(k.id)}" aria-pressed="${n>=0}" aria-label="${n>=0?'移出':'选择'}${E(k.name)}">${n===0?'首发':n>=0?'备战 '+(n+1):'选择'}</button>
${n>0?`<button type="button" data-act="lead" class="lead-btn" data-id="${E(k.id)}">设为首发</button>`:''}</article>`;}).join('');}
function drawRoster(){
 const node=main.querySelector('.roster'), count=$('#roster-match-count'), more=$('#roster-more');
 if(!node||!count||!more)return;
 const {rows,total}=trainingRoster({query:teamSearch,limit:teamLimit,selected:chosen});
 node.innerHTML=rows.length?rosterMarkup(rows):'<p class="roster-empty">未找到这只武魂。可以试试名字的一部分或打法。</p>';
 count.textContent='已显示 '+rows.length+' / '+total+' 只';
 more.hidden=rows.length>=total;
}
function areaMarkup(){return fields.map(f=>`<button type="button" class="field-pick" data-act="area" data-id="${f.id}" aria-pressed="${f.id===area.id}">${E(f.name)}</button>`).join('');}
function titlePlan(){return chosen.length?chosen.map((id,i)=>(i===0?'首发 ':'')+byId.get(id).name).join(' · '):'尚未选队员';}
function lobby(){
 ticket++;battle=null;busy=false;panel='moves';pendingBench=null;pendingChoice=null;sealed=null;casts={};paintActor={player:null,foe:null};killHigh();book?.prune();
 main.innerHTML=`<section class="intro" style="--field:url('./wild-field/${area.id}.webp')">
 <div class="intro-content"><p class="eyebrow">三对三单人练习 · 经典规则试点</p>
 <h1>经典小队对战</h1><p>看体力、数次数，再决定出招还是换位。</p></div>
 </section>
 <section class="brief" aria-label="备战设置">
 <h2>直接开始练习</h2><p id="team-note">${E(titlePlan())}</p>
 <div class="areas" role="group" aria-label="选择练习场">${areaMarkup()}</div><p id="field-note">${E(area.note)}</p>
 <details class="team-select"><summary>属性克制试验（可选）</summary>
 <p><label for="triad-mode"><input id="triad-mode" type="checkbox" aria-describedby="triad-rules" ${triadOn?'checked':''}> 启用本站三元素克制</label></p>
 <p id="triad-rules">水压火、火压植、植压水为 ×1.50；反过来为 ×0.75；其他等倍。只改变物理、特殊招的直接伤害，不改变属性招、固定扣血或治疗。不是核实的旧官方倍率。</p></details>
 <button class="primary" type="button" data-act="start" ${chosen.length!==3?'disabled':''}>开始三对三</button>
 <details id="team-picker" class="team-select" ${detailFields?'open':''}><summary>调整三位队员</summary><p>可免费试用 ${roster.length} 只，不需要抽到卡。第一位首发，另两位可在对战中换入。</p>
 <div class="team-find"><label for="team-search">找武魂</label><input id="team-search" type="search" maxlength="48" autocomplete="off" placeholder="名字、元素或打法" value="${E(teamSearch)}"><p id="roster-match-count" role="status" aria-live="polite"></p></div>
 <div class="roster"></div><button id="roster-more" type="button" data-act="more" class="more-roster" hidden>再显示 18 只</button></details>
 </section>${rules()}`;
 $('#triad-mode').addEventListener('change',e=>{triadOn=e.target.checked;});
 const dt=$('#team-picker');dt.addEventListener('toggle',()=>{detailFields=dt.open;});
 const search=$('#team-search'), filter=()=>{teamSearch=search.value;teamLimit=18;drawRoster();};
 search.addEventListener('input',e=>{if(!e.isComposing)filter();});
 search.addEventListener('compositionend',filter);
 drawRoster();
 book?.prune(); document.title='经典小队对战 · 武魂图鉴';
}
function updateLobby(){
 const ss=main.querySelector('.roster');if(!ss)return;
 drawRoster();
 $('#team-note').textContent=titlePlan();$('#field-note').textContent=area.note;
 main.querySelector('.intro').style.setProperty('--field',`url('./wild-field/${area.id}.webp')`);
 main.querySelectorAll('[data-act=area]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===area.id)));
 main.querySelector('[data-act=start]').disabled=chosen.length!==3;
}
function fixture(){
 const rosterFor=ids=>ids.map(id=>byId.get(id));
 return createBattle({player:rosterFor(chosen),foe:rosterFor(area.foe),seed:area.seed,elementProfile:triadOn?TRIAD_TRIAL:null});
}
function setupFight(){
 battle=fixture();busy=false;loops=0;panel='moves';pendingBench=null;pendingChoice=null;sealed=null;casts={};lines=['先出哪一招，由双方本轮的行动决定。'];paintActor={player:null,foe:null};
 main.innerHTML=`<section class="match" aria-labelledby="match-name">
 <div class="match-head"><div><h1 id="match-name">${E(area.name)}</h1><span id="turn-marker" tabindex="-1">第 1 回合</span>${battle.elementProfile===TRIAD_TRIAL?'<span>三元素试验</span>':''}</div><button data-act="leave" type="button">退出本场</button></div>
 <div class="hud" aria-label="出战状态"><div id="player-health"></div><div id="foe-health"></div></div>
 <div class="scene" style="--field:url('./wild-field/${area.id}.webp')" data-scene="${E(area.id)}">
 <figure class="unit player"><div class="art-slot" id="player-art"></div><span class="floater" aria-hidden="true"></span><figcaption>我方</figcaption></figure>
 <figure class="unit foe"><div class="art-slot" id="foe-art"></div><span class="floater" aria-hidden="true"></span><figcaption>对手</figcaption></figure>
 <div class="versus" aria-hidden="true">VS</div><div id="cast-fx" class="skill-fx" aria-hidden="true"></div><div id="outcome-fx" class="skill-fx" aria-hidden="true"></div></div>
 <div class="orders" id="orders"><div class="round-choice" id="round-choice"></div><div class="tabs" role="group" aria-label="本轮操作">
 <button type="button" data-act="panel" data-id="moves" aria-pressed="true">招式</button><button type="button" data-act="panel" data-id="switch" aria-pressed="false">换武魂</button><button type="button" data-act="panel" data-id="item" aria-pressed="false">道具</button>
 </div><div id="orders-detail"></div></div>
 <div class="field-log"><p id="last-beat">训练开始。</p><details id="read-log"><summary>交手记录</summary><ol id="battle-log" reversed></ol></details></div></section>${rules()}`;
 draw(battle);$('#turn-marker').focus({preventScroll:true});say('训练开始，第 1 回合。');
}
const statusMarkup=(k)=>{
 const mods=Object.entries(k.stages||{}).filter(x=>x[1]).map(([name,delta])=>E(stageNames[name]??name)+' '+percent(delta));
 if(k.ailment)mods.push(E(conditions[k.ailment.kind]??k.ailment.kind)+' · '+k.ailment.remaining+'轮');
 if(k.focus?.key==='wind-read')mods.push('读风已备');
 return mods.length?mods.join('　'):'无附加状态';
};
function meter(k,side){
 const label=side==='player'?'我方':'对手';return `<div class="meter-head"><strong>${E(k.name)}</strong><span>${E(types[k.type]??'普通')} · ${label}</span></div>
 <progress max="${k.maxHP}" value="${k.hp}" aria-label="${label}${E(k.name)}体力"></progress>
 <div class="meter-num"><b>${k.hp} / ${k.maxHP}</b><span>${statusMarkup(k)}</span></div>`;
}
function killHigh(){
 hiGeneration++;hiID='';art?.park();main.querySelector('.scene .hi')?.remove();main.querySelector('.scene .legacy-unit.concealed')?.classList.remove('concealed');
}
function actor(slot,k,side){
 const prev=paintActor[side]; if(prev?.id===k.id&&prev?.host===slot)return prev;
 if(side==='player')killHigh();
 const image=`<img aria-hidden="true" alt="" src="./thumbs/${E(k.id)}.webp" width="140" height="140">`;
 const actual=book?.has(k.id);
 slot.innerHTML=actual?`<canvas aria-hidden="true" class="legacy-unit" data-unit="${E(k.id)}"></canvas>`:image;
 const canvas=slot.querySelector('canvas');
 if(canvas&&!book.mount(canvas,k.id))slot.innerHTML=image;
 const result={id:k.id,host:slot,canvas:slot.querySelector('canvas')};
 paintActor[side]=result;book?.prune();
 if(side==='player')mountHigh(result);
 return result;
}
async function mountHigh(a){
 if(!a.canvas||noGPU||rendererError||!a.host.isConnected)return;
 const guard=hiGeneration;
 try{
  if(!art){
   const x=await import(srcUrl);
   if(guard!==hiGeneration)return;
   art??=x.makeEngine(()=>{
    rendererError=true;killHigh();
   });
   if(!art.canDrawGPU()){noGPU=true;art.retire();art=null;return;}
  }
  if(guard!==hiGeneration||!a.host.isConnected||!art)return;
  const c=document.createElement('canvas');c.className='hi';c.setAttribute('aria-hidden','true');a.host.append(c);
  const r=a.host.getBoundingClientRect();
  await art.activate({canvas:c,id:a.id,w:r.width,h:r.height,reduced:media.matches,withSkills:true,lightMode:area.id==='kiln'?'dark':area.id==='ridge'?'day':'twilight',stageMode:'live-stage',
   painted:()=>{if(c.isConnected&&guard===hiGeneration){hiID=a.id;c.classList.add('ready');a.canvas.classList.add('concealed');}},error:()=>{if(guard===hiGeneration){a.canvas.classList.remove('concealed');killHigh();}}});
 }catch{if(guard===hiGeneration){rendererError=true;killHigh();a.canvas?.classList.remove('concealed');}}
}
function updateActors(s){
 for(const side of ['player','foe']){
  const k=active(s,side);
  $('#'+side+'-health').innerHTML=meter(k,side);
  const slot=$('#'+side+'-art');actor(slot,k,side);slot.parentElement.classList.toggle('fainted',!k.hp);
 }
}
function same(a,b){return a.kind===b.kind&&a.index===b.index;}
function lockOpponent(s){
 if(s.phase!=='choose'){sealed=null;return;}
 if(sealed?.state!==s){
  const cmd=chooseAI(s);
  if(!cmd||!options(s,'foe').some(x=>same(x,cmd)))throw new Error('No legal opposing choice');
  sealed={state:s,cmd:Object.freeze({...cmd})};
 }
}
function commandName(s,side,a){
 if(a.kind==='switch')return '换上 '+s[side].members[a.index].name;
 if(a.kind==='item')return '备战恢复药';
 return a.index<0?'余力':active(s,side).moves[a.index].name;
}
function choiceFooter(s){
 const p=!busy&&pendingChoice?.state===s?pendingChoice:null;
 const label=p?commandName(s,'player',p.cmd):'点选招式或道具，再确认。';
 return `<p class="choice-preview" id="choice-preview">${E(label)}</p><div class="switch-actions"><button type="button" class="primary" data-act="confirm-choice" data-choice="${p?.version??''}" aria-describedby="choice-preview" ${p?'':'disabled'}>确认行动</button><button type="button" data-act="clear-choice" ${p?'':'disabled'}>清除选择</button></div>`;
}
function paintFX(id,phase,color,markup,ms=390){
 const el=$('#'+id);
 if(!el)return;
 el.innerHTML=`<div class="skill-token" data-phase="${phase}" style="--vfx-ink:${color};--cast-life:${ms}ms">${markup}</div>`;
}
function clearFX(){
 for(const id of ['cast-fx','outcome-fx']){const el=$('#'+id);if(el)el.innerHTML='';}
}
function actionBtn(a,name,otherKey,extras=''){const title=name.replace(/<[^>]+>/g,'');return `<button type="button" data-act="command" data-kind="${E(a.kind)}" data-index="${a.index??''}" aria-pressed="${Boolean(pendingChoice&&same(pendingChoice.cmd,a))}" ${extras} title="${E(title)}">${name}</button>`;}
function moveCard(m,i,st,opts){
 const legal=opts.some(o=>same(o,{kind:'move',index:i})),pp=st.pp[i],factor=m.priority??0; 
 const extra=m.power>0?'威力 '+m.power:[m.effect].flat().some(e=>e?.kind==='counter')?'条件回击':'无直接伤害';
 return actionBtn({kind:'move',index:i},`<span class="move-meta"><span>${titleFor(m)} · ${E(types[m.type]??'普通')}</span><b>PP ${pp}/${m.pp}</b></span>
 <strong>${E(m.name)}</strong><small class="move-values">${extra} · 命中 ${m.accuracy}%${factor?' · 优先 '+percent(factor):''}</small>
 <span class="move-effect">${pp?E(m.desc):'PP 已耗尽，不能再出招。'}</span>`,null,`class="move ${E(m.category)}" ${!legal||busy?'disabled':''}`);
}
function canPreviewSwitch(s){
 return !!s&&!busy&&panel==='switch'&&(s.phase==='choose'||(s.phase==='replace'&&s.needsReplacement.player));
}
function previewTarget(s,opts){
 if(!canPreviewSwitch(s)||pendingBench?.state!==s||!opts.some(o=>same(o,{kind:'switch',index:pendingBench.index})))return null;
 return pendingBench;
}
function bench(s,opts,selection){
 return s.player.members.map((k,i)=>{
  const isActive=i===s.player.active,can=opts.some(o=>same(o,{kind:'switch',index:i})),isSelected=i===selection?.index;
  return `<button type="button" class="bench" data-act="preview-bench" data-index="${i}" aria-pressed="${isSelected}" ${!can||busy?'disabled':''}>
  <img width="36" height="36" alt="" src="./thumbs/${E(k.id)}.webp"><span><strong>${E(k.name)}</strong><small>${!k.hp?'已退场':isActive?'正在出战':isSelected?'已选待确认':'备战'} · ${k.hp}/${k.maxHP}</small></span></button>`;
 }).join('');
}
function switchPanel(s,opts){
 const forced=s.phase==='replace', p=previewTarget(s,opts), k=p?s.player.members[p.index]:null;
 const prompt=busy?'换位正在结算。':k?`准备派出 <strong>${E(k.name)}</strong><span>体力 ${k.hp} / ${k.maxHP}</span>`:'先选队员，再确认出战。';
 const note=forced?'出战武魂已退场。选一名队员补位；确认不额外消耗回合或 PP。':'确认换位会占本轮行动，本轮的对手招式会打向换上的队员。只看队员不会消耗行动。';
 return `<p class="context-note">${note}</p><div class="bench-grid" role="group" aria-label="选择要出战的队员">${bench(s,opts,p)}</div>
 <div class="switch-summary" id="switch-preview">${prompt}</div>
 <div class="switch-actions"><button type="button" class="primary" data-act="confirm-bench" data-choice="${p?.version??''}" aria-describedby="switch-preview" ${p?'':'disabled'}>出战</button>
 <button type="button" data-act="clear-bench" ${busy||(forced&&!p)?'disabled':''}>${forced?'重新选择':'返回招式'}</button></div>`;
}
function drawControls(s){
 const box=$('#orders-detail'),buttons=main.querySelectorAll('[data-act=panel]'),k=active(s,'player'),opts=options(s,'player');
 if(s.phase==='replace'&&s.needsReplacement.player)panel='switch';
 if(s.phase==='finished'){
  buttons.forEach(x=>x.hidden=true);
  box.innerHTML=`<section class="ending"><h2>${s.winner==='player'?'通过本场训练':s.winner==='draw'?'双方同时退场':'对手赢得本场'}</h2><p>这是临时练习，图鉴与原训练档没有变动。</p><button type="button" class="primary" data-act="start">再打一场</button><button type="button" data-act="lobby">返回备战</button></section>`;
  return;
 }
 buttons.forEach(x=>{x.hidden=false;x.setAttribute('aria-pressed',String(panel===x.dataset.id));x.disabled=busy||s.phase==='replace';});
 if(s.phase==='replace'&&!s.needsReplacement.player){box.innerHTML='<p class="context-note">对手正在派下一位武魂。</p>';return;}
 if(panel==='switch'){box.innerHTML=switchPanel(s,opts);return;}
 if(panel==='item'){
  const available=opts.some(o=>o.kind==='item');
  box.innerHTML=`<p class="context-note">每场一份恢复药，补当前武魂约三分之一体力，占本轮行动。</p>`+actionBtn({kind:'item',index:0},`<strong>备战恢复药 · 剩 ${s.player.rations}</strong><small>${!s.player.rations?'本场已用完':k.hp===k.maxHP?'体力已满':'恢复体力'}</small>`,null,`class="ration" ${!available||busy?'disabled':''}`)+choiceFooter(s);
  return;
 }
 box.innerHTML=`<div class="moves" role="group" aria-label="本轮四招">${k.moves.map((m,i)=>moveCard(m,i,k,opts)).join('')}</div><details class="move-reference"><summary>查看四招效果</summary><ol>${k.moves.map(m=>'<li><strong>'+E(m.name)+'</strong>　'+E(m.desc)+'</li>').join('')}</ol></details>${opts.some(x=>x.kind==='move'&&x.index===-1)?actionBtn({kind:'move',index:-1},'<strong>余力</strong><small>所有招式次数耗尽。可以换位，或用余力进攻并承受反伤。</small>',null,`class="ration" ${busy?'disabled':''}`):''}`+choiceFooter(s);
}
function addLine(text){
 lines=[text,...lines].slice(0,32);
 $('#last-beat').textContent=text;
 $('#battle-log').innerHTML=lines.map(x=>'<li>'+E(x)+'</li>').join('');
}
function draw(s){
 lockOpponent(s);
 const info=$('#round-choice');
 info.textContent=s.phase==='choose'?'对手已暗选。你确认后，双方选择一起揭晓。':'';
 updateActors(s);drawControls(s);
 $('#turn-marker').textContent=s.phase==='replace'?'换位阶段':s.phase==='finished'?'本场结束':'第 '+s.turn+' 回合';
 $('#last-beat').textContent=lines[0]??'';
 $('#battle-log').innerHTML=lines.map(x=>'<li>'+E(x)+'</li>').join('');
}
function showHP(k,side){
 const m=$('#'+side+'-health');if(m)m.innerHTML=meter(k,side);
}
function displayEvent(e,view,after){
 const s=e.side,k=(s==='player'||s==='foe')?active(view,s):null, who=s==='player'?'我方':s==='foe'?'对手':'';
 const prefix=k?who+' '+k.name+'：':'';
 const delta=e.kind==='stage'&&k?e.value-(k.stages?.[e.stat]??0):0;
 const impact=outcomePresentation(e,casts,delta);if(impact)paintFX('outcome-fx',impact.phase,impact.color,impact.markup);
 if(e.kind==='switch'){view[s].active=e.index;updateActors(view);return who+'换上 '+active(view,s).name;}
 if(e.kind==='move'&&k){
  const cat=e.category,slot=paintActor[s],n=slot.host.parentElement;
  n.dataset.beat=cat?'move-'+cat:'move-physical';
  clearFX();casts[s]=e;casts.last=e;
  castPresentation(e,{
   reduced:media.matches,
   rig:key=>s==='player'&&hiID===k.id&&art?.playPilot(key)===true,
   gesture:(kind,direction,design)=>book?.gesture(slot.canvas,kind,direction,design),
   paint:(phase,color,markup,ms)=>paintFX('cast-fx',phase,color,markup,ms)
  });
  S(cat==='status'?'combat-charge':cat==='special'?'combat-skill':'combat-hit',k.id);
  return prefix+e.message+(e.pp==null?'':' · 剩 '+e.pp+' PP');
 }
 if(e.kind==='focus-ready'&&k){k.focus={key:e.key};showHP(k,s);return prefix+'读风就绪 · 接下来 '+e.remaining+' 轮';}
 if((e.kind==='focus-spent'||e.kind==='focus-expired')&&k){delete k.focus;showHP(k,s);return prefix+(e.kind==='focus-spent'?'已兑现读风':'读风已失效');}
 if(e.kind==='bench-cleanse'&&k){
  const benched=view[s].members[e.index];
  if(benched?.id===e.id){benched.ailment=null;S('combat-ward',e.id);return who+'备战 '+benched.name+'：解除'+(conditions[e.status]??e.status);}
  return prefix+e.message;
 }
 if(e.kind==='bench-heal'&&k){
  const benched=view[s].members[e.index];
  if(benched?.id===e.id){benched.hp=e.hp;S('combat-ward',e.id);return who+'备战 '+benched.name+'：恢复 '+e.value+' 点体力';}
  return prefix+e.message;
 }
 if(e.kind==='damage'||e.kind==='heal'){
  if(typeof e.hp==='number')k.hp=e.hp;
  showHP(k,s);
  const n=paintActor[s]?.host.parentElement;
  if(n){n.dataset.beat=e.kind;n.querySelector('.floater').textContent=(e.kind==='damage'?'−':'+')+e.value;}
  if(e.kind==='damage'&&n)book?.gesture(paintActor[s].canvas,'impact',s==='player'?-1:1);
  if(e.kind==='damage'&&s==='player'&&hiID===k.id)art?.react();
  S(e.kind==='damage'?'combat-hit':'combat-ward',k.id);
  return prefix+e.message;
 }
 if((e.kind==='pp-refill'||e.kind==='pp-drain')&&k){k.pp[e.index]=e.pp;return prefix+e.name+' '+(e.kind==='pp-refill'?'恢复':'减少')+' '+e.value+' PP，余 '+e.pp;}
 if(e.kind==='category-screen')return prefix+'本轮挡'+(e.category==='special'?'特殊':'物理')+'直接伤害';
 if(e.kind==='status-screen')return prefix+'防新'+e.statuses.map(s=>conditions[s]??s).join('／');
 if(e.kind==='status-blocked')return prefix+'挡下新'+(conditions[e.status]??e.status);
 if(e.kind==='power-bonus')return prefix+'触发威力 ×'+e.factor;
 if(e.kind==='stage'&&k){k.stages[e.stat]=e.value;showHP(k,s);return prefix+(stageNames[e.stat]??e.stat)+'到 '+percent(e.value)+'阶';}
 if(e.kind==='ailment'&&k){k.ailment={kind:e.status,remaining:e.remaining};showHP(k,s);return prefix+(conditions[e.status]??e.status)+'（'+e.remaining+'轮）';}
 if(e.kind==='recover'&&k){k.ailment=null;showHP(k,s);return prefix+(e.cause==='cleanse'?'解除'+(conditions[e.status]??e.status):'恢复正常');}
 if(e.kind==='skip'){return prefix+({fainted:'已退场，不能出招',sleep:'沉睡，这次不能出招', 'no-target':'目标已退场，未出招'}[e.reason]??e.message);}
 if(e.kind==='faint'){paintActor[s]?.host.parentElement.classList.add('fainted');return prefix+'退场';}
 if(e.kind==='counter-failed')return prefix+(e.message||'没有先承受直接伤害，未能回击');
 if(e.kind==='finish')return after.winner==='player'?'我方获得练习胜利。':after.winner==='draw'?'本场平局。':'对手获得练习胜利。';
 return prefix+(e.message??'本轮效果已处理');
}
async function commit(a){
 if(!battle||busy||!options(battle,'player').some(x=>same(a,x)))return;
 if(++loops>160){lines=['训练进入长局。可主动退出并开新场。',...lines];draw(battle);return;}
 const prev=battle,op=prev.phase==='choose'?sealed?.state===prev&&sealed.cmd:chooseAI(prev);
 if(!op)return;
 pendingBench=null;pendingChoice=null;casts={};clearFX();unlock();const signal=++ticket;busy=true;
 let r;
 try{r=resolve(prev,a,op);}catch(error){busy=false;say('本轮未结算。请选择合法行动。');main.dataset.lastError='action-rejected';draw(prev);return;}
 drawControls(prev);
 const reveal=prev.phase==='choose'?'第 '+prev.turn+' 回合揭晓：我方 '+commandName(prev,'player',a)+'；对手 '+commandName(prev,'foe',op):'';
 if(reveal){$('#round-choice').textContent=reveal;addLine(reveal);say(reveal);await pause(290);}
 else say('补位结算中。');
 if(signal!==ticket)return;
 const view=structuredClone(prev);
 for(const e of r.events){
  if(signal!==ticket)return;
  addLine(displayEvent(e,view,r.state));
  if(['move','switch','heal','bench-heal','damage','faint','miss'].includes(e.kind))await pause(e.kind==='move'?skillHold(e.skill):e.kind==='faint'?180:135);
  else if((e.kind==='focus-ready'&&casts.last?.skill==='lb-listen-a')||
          (e.kind==='focus-spent'&&casts.last?.skill==='lb-long-a')||
          (e.kind==='counter-failed'&&e.skill==='hammer-return')||
          (e.kind==='ailment'&&e.status==='sleep'&&casts.last?.skill==='rabbit-rest'))await pause(155);
  if(signal!==ticket)return;
  for(const side of ['player','foe']){const n=paintActor[side]?.host.parentElement;if(n){n.dataset.beat='';n.querySelector('.floater').textContent='';}}
 }
 if(signal!==ticket)return;
 clearFX();
 battle=r.state;busy=false;
 if(battle.phase==='replace'&&!battle.needsReplacement.player){
  // Forced enemy replacement resolves separately without consuming a round or any PP.
  draw(battle);return commit({kind:'wait'});
 }
 if(a.kind!=='move')panel='moves';
 draw(battle);
 if(battle.phase==='replace'||battle.phase==='finished')$('#turn-marker').focus({preventScroll:true});
 else {
  const next=main.querySelector('button[data-act=command]:not(:disabled)');
  next?.focus({preventScroll:true});
 }
 say(lines[0]+' '+$('#turn-marker').textContent);
}
main.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b||b.disabled||!main.contains(b))return;
 const d=b.dataset;
 if(d.act==='more'){
  const prior=teamLimit;teamLimit=Math.min(80,teamLimit+18);drawRoster();
  main.querySelectorAll('.roster [data-act=pick]')[prior]?.focus({preventScroll:true});
  return;
 }
 if(d.act==='pick'){
  const existing=chosen.indexOf(d.id);if(existing>=0)chosen.splice(existing,1);else if(chosen.length<3)chosen.push(d.id);else {say('已选三位，请先移出一位再换。');$('#team-note').textContent='已选三位，请先移出一位再换。';return;}updateLobby();main.querySelector(`[data-act=pick][data-id="${d.id}"]`)?.focus();return;
 }
 if(d.act==='lead'){if(chosen.includes(d.id)){chosen=[d.id,...chosen.filter(x=>x!==d.id)];updateLobby();main.querySelector(`[data-act=pick][data-id="${d.id}"]`)?.focus();}return;}
 if(d.act==='area'){area=fields.find(f=>f.id===d.id)??area;updateLobby();return;}
 if(d.act==='start'){if(chosen.length===3){unlock();loops=0;setupFight();}return;}
 if(d.act==='lobby'){lobby();$('#classic-main h1')?.scrollIntoView({block:'nearest'});return;}
 if(d.act==='leave'){if(battle?.phase==='finished')lobby();else $('#leave-classic').showModal();return;}
 if(d.act==='panel'){
  if(!busy&&battle?.phase==='choose'&&['moves','switch','item'].includes(d.id)){
   if(panel!==d.id){pendingBench=null;pendingChoice=null;}
   panel=d.id;drawControls(battle);
  }
  return;
 }
 if(d.act==='preview-bench'){
  if(!canPreviewSwitch(battle)||!/^\d+$/.test(d.index))return;
  const index=Number(d.index), opts=options(battle,'player');
  if(!opts.some(o=>same(o,{kind:'switch',index})))return;
  pendingBench={state:battle,index,version:++benchVersion};
  drawControls(battle);
  main.querySelector('button[data-act=preview-bench][aria-pressed="true"]')?.focus({preventScroll:true});
  const k=battle.player.members[index];
  say('已选 '+k.name+'，体力 '+k.hp+' / '+k.maxHP+'。按出战才换位。');
  return;
 }
 if(d.act==='clear-bench'){
  if(!canPreviewSwitch(battle))return;
  pendingBench=null;
  const forced=battle.phase==='replace';
  if(!forced)panel='moves';
  drawControls(battle);
  main.querySelector(forced?'button[data-act=preview-bench]:not(:disabled)':'[data-act=panel][data-id=moves]')?.focus({preventScroll:true});
  say(forced?'已清除选择，仍需选一位队员补位。':'已返回招式，没有换位。');
  return;
 }
 if(d.act==='confirm-bench'){
  if(!canPreviewSwitch(battle))return;
  const p=previewTarget(battle,options(battle,'player'));
  if(!p||d.choice!==String(p.version))return;
  pendingBench=null;
  void commit({kind:'switch',index:p.index});
  return;
 }
 if(d.act==='command'){
  if(battle?.phase!=='choose'||busy||!['move','item'].includes(d.kind)||!/^-?\d+$/.test(d.index))return;
  const cmd={kind:d.kind,index:Number(d.index)};
  if(!options(battle,'player').some(x=>same(x,cmd)))return;
  pendingChoice={state:battle,cmd,version:++choiceVersion};
  drawControls(battle);
  main.querySelector('button[data-act=command][aria-pressed="true"]')?.focus({preventScroll:true});
  say('已选 '+commandName(battle,'player',cmd)+'，确认后才出手。');return;
 }
 if(d.act==='clear-choice'){
  if(battle?.phase!=='choose'||busy||!pendingChoice)return;
  pendingChoice=null;drawControls(battle);
  main.querySelector('button[data-act=command]:not(:disabled)')?.focus({preventScroll:true});
  say('已清除选择，未消耗回合或次数。');return;
 }
 if(d.act==='confirm-choice'){
  const p=pendingChoice;
  if(battle?.phase!=='choose'||busy||!p||p.state!==battle||d.choice!==String(p.version))return;
  pendingChoice=null;void commit(p.cmd);return;
 }
});
$('#leave-classic').addEventListener('click',e=>{const which=e.target.closest('button')?.dataset.qa;if(!which)return;$('#leave-classic').close();if(which==='leave-confirm')lobby();});
window.addEventListener('resize',()=>{const n=paintActor.player?.host;if(art&&n?.isConnected){const r=n.getBoundingClientRect();art.adjust(r.width,r.height);}});
window.addEventListener('pagehide',()=>{ticket++;pendingBench=null;pendingChoice=null;sealed=null;clearFX();art?.retire();art=null;});
window.addEventListener('pageshow',e=>{if(e.persisted)lobby();});
lobby();
