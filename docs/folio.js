'use strict';
const $=s=>document.querySelector(s), main=$('#main'), mod=$('#modal');
let state=newSave(),storeOK=true,page='open',flipsFrom=null,opening=false,opentimer=0,toastTimer=0,opener=null,firstStage=false,rareRaf=0;
const filter={term:'',type:'',tier:'',own:false}, reduce=matchMedia('(prefers-reduced-motion: reduce)');
const low=()=>reduce.matches||state.quiet;
const active=CATALOG.filter(c=>MeshBook.has(c.id)&&c.verified!=='待核验');
const activeIds=new Set(active.map(c=>c.id));
try{state=clean(JSON.parse(localStorage.getItem(key)));legacy(state,JSON.parse(localStorage.getItem('douluo:resonance:c1')))}catch{storeOK=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state));storeOK=true}catch{storeOK=false}}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('seen');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('seen'),2100)}
function button(action,value,txt,cls='',attrs=''){return '<button type="button" class="'+cls+'" data-action="'+action+'" data-value="'+value+'" '+attrs+'>'+txt+'</button>'}
function skin(level){const c=RARITY[level];return ' style="--accent:'+c.light+';--edge:'+c.edge+';--c-dark:'+c.dark+';--c-deep:'+c.deep+';--wash:'+c.wash+';--shade:'+c.shade+'"'}
function count(){return Object.keys(state.counts).length}
const aud=()=>window.FolioAudio;
function speak(event,data={}){try{aud()?.play(event,data)}catch{}}
function soundUnlock(){try{aud()?.unlock()}catch{}}
function updateSound(){
 const b=$('#soundButton');if(!b)return;
 const on=aud()?.enabled()??false;
 b.innerHTML=gIcon(on?'sound':'mute',18);b.setAttribute('aria-pressed',String(on));
 b.setAttribute('aria-label',on?'关闭音效':'开启音效');b.title=on?'声音开启':'声音关闭';
}
function toggleSound(){
 const a=aud();if(!a){toast('这个浏览器暂不能播放音效');return}
 const next=!a.enabled();a.setEnabled(next);updateSound();toast(next?'音效已开启':'音效已关闭');
}
function setTitle(name){
 document.title=name==='album'?'武魂图鉴 · 斗罗':'斗罗 · 武魂图鉴';
}
function tabs(){
 $('#nav').innerHTML=[['open','pack','开包'],['album','book','图鉴']].map(([k,a,n])=>button('nav',k,gIcon(a,20)+'<span>'+n+'</span>','tab',k===page?'aria-current="page"':'')).join('')+'<a class="tab" href="./arena.html">'+gIcon('spark',20)+'<span>对战</span></a>';
 $('#counter').innerHTML='<span aria-hidden="true">✦</span> <span>'+count()+' / '+active.length+'</span><span class="sr">已收录 '+count()+'，可抽 '+active.length+'</span>';
 document.body.classList.toggle('quiet',low());setTitle(page);updateSound();
}
function clearOpening(){
 if(opentimer){clearTimeout(opentimer);opentimer=0}
 opening=false;
}
const updateMesh=()=>{MeshBook.prune();document.querySelectorAll('.model-host[data-model]').forEach(c=>MeshBook.mount(c,c.dataset.model));};
function render(move=false){
 clearOpening();tabs();
 if(page==='album')showAlbum();else showOpen();
 if(move){main.focus({preventScroll:true});window.scrollTo(0,0)}
 updateMesh();
}
function stackInfo(k,alt){
 const newOnes=state.pack.new.filter(Boolean).length;
 if(k===3)return {heading:newOnes?'收进图鉴了':'这一包收好了',hint:newOnes?'新收录 '+newOnes+' 张。点卡面看模型和持有者。':'已收录的会记作副本。点卡面可以再看动效。'};
 return {heading:'翻一张看看',hint:alt?'第一包有三个熟面孔。点卡面翻开，也可一次翻完。':'每翻开一张，就会收进你的图鉴。'}
}
function pView(){
 return '<section class="pull-home"><div class="titleline"><p class="eyebrow"><span></span> FIRST SERIES <span></span></p><h1>抽一包武魂</h1><p class="deckline">蓝银草、昊天锤……看看这次是哪三张。</p></div><div class="display" aria-label="卡包展示"><div class="tablelines"></div><div class="under-shadow"></div><div id="paper" class="pouch" tabindex="-1"><button type="button" class="foil-button" data-action="extract" data-value="0" aria-label="抽一包（也可拖动封口）">'+tallPack()+'</button><span class="zip-dot" aria-hidden="true"></span></div><div id="fan" aria-hidden="true"></div></div><div class="under-actions">'+button('extract',0,gIcon('spark')+'抽一包','button main-button')+'<p class="deckline tiny">点开即拆，也可从左向右拖封口。</p></div></section>';
}
function artBox(c,mode,live=false){
 return '<div class="art-shell '+mode+'">'+badgeBg(c.r)+(activeIds.has(c.id)?(live?'<canvas class="model-host" data-model="'+c.id+'" aria-hidden="true"></canvas>':'<img class="specimen" src="thumbs/'+c.id+'.webp" alt="" loading="lazy" decoding="async">'):'<span class="silhouette">'+gIcon(typeIcon[c.type],54)+'</span>')+'</div>'
}
function visualFront(c,extra){
 return '<span class="number">NO. '+String(c.pos).padStart(3,'0')+'</span><span class="rarity">'+RARITY[c.r].code+'</span>'+artBox(c,'reveal-model',true)+'<span class="name">'+c.name+'</span><span class="kind">'+TYPES[c.type].name+' · '+c.owner+'</span>'+(extra?'<span class="brandnew">初见</span>':'');
}
function back(c,i){
 return '<span class="corner corner-a"></span><span class="corner corner-b"></span><span class="back-stars" aria-hidden="true">✧</span>'+badgeBg(2)+'<span class="crest">'+gIcon('spark',42)+'</span><span class="back-code">武魂 · '+String(i+1).padStart(2,'0')+'</span>'
}
function cardButton(c,i,open,animation){
 const b=button('flip',i,'<span class="trio-inner"><span class="back">'+back(c,i)+'</span><span class="front">'+(open?visualFront(c,state.pack.new[i]):'')+'</span></span>'+(!low()&&open&&animation?slips(c.r):''),'trio-card level-'+c.r+(open?' open':'')+(animation?' just':'')+' enter',
   'aria-label="'+(open?c.name+'，'+TYPES[c.type].name+'，'+RARITY[c.r].name+'，查看详情':'翻开第 '+(i+1)+' 张卡')+'"');
 return '<div class="tray-item" '+skin(c.r)+' data-tray="'+i+'">'+b+'</div>';
}
function deckView(){
 const p=state.pack,n=p.flipped.filter(Boolean).length,info=stackInfo(n,state.packs===1);
 return '<section class="pull-home after"><div class="titleline"><p class="eyebrow"><span></span> 第 '+state.packs+' 包 <span></span></p><h1 id="packTitle">'+info.heading+'</h1><p class="deckline" id="packHint">'+info.hint+'</p></div><div class="display show"><div class="tablelines"></div><div class="trio '+(firstStage?'float-in':'')+'" role="group" aria-label="本包三张武魂卡">'+p.ids.map((id,i)=>cardButton(LOOK.get(id),i,p.flipped[i],false)).join('')+'</div></div><div class="under-actions" id="actions">'+packButtons(n)+'</div></section>';
}
function packButtons(n){
 return n===3?button('next',0,gIcon('spark')+'下一包','button main-button')+button('nav','album','去图鉴','link-button'):button('flipall',0,gIcon('flip')+'全部翻开','button secondary-button')+'<p class="deckline tiny" aria-live="polite">已翻 '+n+' / 3</p>';
}
function showOpen(){
 const p=state.pack;main.innerHTML=p?.open?deckView():pView();
 if(!p?.open)wirePeel();
 firstStage=false;
}
function shuffleShreds(){
 const fan=$('#fan');if(!fan)return;let bits='';
 for(let i=0;i<19;i++){let a=(i/18)*Math.PI*.92+Math.PI*.04, x=Math.cos(a)*(55+i%5*17), y=-Math.sin(a)*(72+i%6*20)-21;bits+='<i style="--x:'+x.toFixed(1)+'px;--y:'+y.toFixed(1)+'px;--twist:'+(i*67-200)+'deg;--note:'+(i%6*.014)+'s;--warm:'+(i%3?'#e4c7a9':'#b7a4f0')+'"></i>'}
 fan.innerHTML=bits;fan.classList.add('burst');
}
function prepare(){
 if(active.length<3){toast('图鉴暂不能开包。');return false}
 if(state.pack&&!state.pack.open)return true;
 if(deal(state,Math.random,active)){save();return true}
 return false;
}
function openFoil(){
 if(opening||!prepare())return;
 speak('tear',{quiet:low()});
 opening=true;state.pack.open=true;save();
 if(low()){firstStage=false;render();speak('deal',{quiet:true,delay:.09});$('.trio-card')?.focus({preventScroll:true});return}
 const paper=$('#paper');
 if(!paper){render();return}
 paper.style.setProperty('--ink','1');paper.classList.add('opening');shuffleShreds();opentimer=setTimeout(()=>{
  opentimer=0;opening=false;firstStage=true;render();speak('deal');$('.trio-card')?.focus({preventScroll:true});
 },435)
}
function wirePeel(){
 const paper=$('#paper'),tap=paper?.querySelector('.foil-button');if(!tap)return;
 let down=null,startX=0,d=0,moved=false,suppress=false,scratches=0;
 tap.addEventListener('pointerdown',e=>{
  if(e.button>0||!e.isPrimary||opening)return;
  const rect=tap.getBoundingClientRect(), y=e.clientY-rect.top;
  if(y>rect.height*.40)return;
  soundUnlock();speak('open',{quiet:true});down=e.pointerId;startX=e.clientX;d=0;moved=false;scratches=0;
  tap.setPointerCapture(down);
 });
 tap.addEventListener('pointermove',e=>{
  if(down!==e.pointerId)return;
  const raw=e.clientX-startX,stage=tap.clientWidth;
  if(Math.abs(raw)>8){moved=true;suppress=true}
  d=Math.max(0,raw);const amount=Math.min(1,d/(stage*.64));
  paper.classList.add('peeling');paper.style.setProperty('--ink',amount);
  if(scratches===0&&amount>.22){scratches=1;speak('scratch',{index:0,quiet:true})}
  if(scratches===1&&amount>.58){scratches=2;speak('scratch',{index:1,quiet:true})}
  if(amount>.985){down=null;suppress=true;openFoil()}
 });
 const release=e=>{
  if(down!==e.pointerId)return;down=null;paper.classList.remove('peeling');
  if(d>tap.clientWidth*.35&&!opening)openFoil();else if(!opening)paper.style.setProperty('--ink',0);
  if(moved)setTimeout(()=>suppress=false,140)
 };
 tap.addEventListener('pointerup',release);tap.addEventListener('pointercancel',release);
 tap.addEventListener('click',e=>{if(suppress){e.stopPropagation();return}soundUnlock();openFoil();e.stopPropagation()});
}
function flipOne(i,pulse=true,suppressSpirit=false){
 if(!state.pack)return;
 if(state.pack.flipped[i]){if(pulse)cardDialog(LOOK.get(state.pack.ids[i]));return}
 if(!turn(state,i))return;
 save();const tray=$('[data-tray="'+i+'"]'), c=LOOK.get(state.pack.ids[i]), btn=tray.querySelector('.trio-card');
 btn.querySelector('.front').innerHTML=visualFront(c,state.pack.new[i]);btn.classList.add('open','flipping');btn.setAttribute('aria-label',c.name+'，'+TYPES[c.type].name+'，'+RARITY[c.r].name+'，查看详情');
 if(!low()&&c.r>=2){btn.insertAdjacentHTML('beforeend',slips(c.r));tray.classList.add('rare');}
 MeshBook.mount(btn.querySelector('.model-host'),c.id);speak('reveal',{...c,index:i,suppressSpirit,quiet:suppressSpirit,delay:low()?0:.025});tabs();
 const n=state.pack.flipped.filter(Boolean).length, info=stackInfo(n,state.packs===1);
 $('#packTitle').textContent=info.heading;$('#packHint').textContent=info.hint;
 if(n===3){const focused=document.activeElement?.dataset.action==='flipall';$('#actions').innerHTML=packButtons(n);if(focused)$('#actions button')?.focus({preventScroll:true})}
 else $('#actions .tiny').textContent='已翻 '+n+' / 3';
}
function flipAll(){
 const unset=state.pack?.flipped.map((x,i)=>x?-1:i).filter(x=>x!==-1);if(!unset?.length)return;
 const p=state.pack,top=unset.reduce((a,b)=>LOOK.get(p.ids[b]).r>LOOK.get(p.ids[a]).r?b:a); unset.forEach((ix,i)=>{if(i===0||low())flipOne(ix,false,ix!==top);else setTimeout(()=>{if(page==='open'&&state.pack===p)flipOne(ix,false,ix!==top)},i*105)});
}
function next(){
 if(!state.pack?.flipped.every(Boolean))return;
 state.pack=null;save();render();openFoil();
}
function filtered(){
 const q=filter.term.trim().toLowerCase();
 return CATALOG.filter(c=>(!filter.type||c.type===filter.type)&&(filter.tier===''||String(c.r)===filter.tier)&&(!filter.own||state.counts[c.id])&&(!q||(c.name+' '+c.owner+' '+RARITY[c.r].code).toLowerCase().includes(q)));
}
function showAlbum(){
 main.innerHTML='<section class="album"><div class="album-title"><p class="eyebrow">SPIRIT ARCHIVE</p><h1>武魂图鉴</h1><p class="deckline"><b>'+count()+'</b> / '+active.length+' 张可抽武魂'+(CATALOG.length>active.length?' · 另录 '+(CATALOG.length-active.length)+' 条资料':'')+'</p></div><div class="toolbox"><label class="search">查找武魂或魂师<input id="query" maxlength="42" placeholder="如：昊天锤、唐三" autocomplete="off"></label><label>武魂类别<select id="ctype"><option value="">全部类别</option>'+types.map(t=>'<option value="'+t+'">'+TYPES[t].name+'</option>').join('')+'</select></label><label>收藏稀有度<select id="ctier"><option value="">全部稀有度</option>'+RARITY.map((r,i)=>'<option value="'+i+'">'+r.code+' · '+r.name+'</option>').join('')+'</select></label><label class="check"><input id="ownedOnly" type="checkbox"> 只看已收录</label></div><div class="listsummary"><span id="list-count" aria-live="polite"></span><button class="link-button" data-action="about">范围及来源</button></div><div class="album-grid" id="matches"></div></section>';
 $('#query').value=filter.term;$('#ctype').value=filter.type;$('#ctier').value=filter.tier;$('#ownedOnly').checked=filter.own;results();
}
function asTile(c){
 const own=!!state.counts[c.id], enabled=activeIds.has(c.id);
 return '<div class="tilewrap"'+skin(c.r)+'>'+button('read',c.id,'<span class="tile-head"><span>'+RARITY[c.r].code+'</span><span>'+(own?'已收录 × '+state.counts[c.id]:enabled?'可抽':'资料条目')+'</span></span>'+artBox(c,'thumbnail')+'<strong>'+c.name+'</strong><small>'+TYPES[c.type].short+' · '+c.owner+'</small>',
 'album-tile '+(own?'owned':'not-owned'),'aria-label="'+c.name+'，'+TYPES[c.type].name+'，'+(own?'已收录':enabled?'可抽':'资料条目')+'"')+'</div>';
}
function results(){
 const set=filtered();$('#list-count').textContent='显示 '+set.length+' 项';
 $('#matches').innerHTML=set.length?set.map(asTile).join(''):'<div class="empty"><p>没找到相符条目。</p>'+button('reset',0,'清空筛选','button secondary-button')+'</div>';
}
function openDialog(html){
 opener=document.activeElement;mod.innerHTML='<div class="modal-content">'+button('close',0,gIcon('close'),'icon-button close-icon','aria-label="关闭"')+html+'</div>';if(!mod.open)mod.showModal();
 mod.scrollTop=0;updateMesh();
}
function cardDialog(c){
 const own=state.counts[c.id],enabled=activeIds.has(c.id);
 if(enabled)speak('spirit',{...c,quiet:true,delay:.055});
 openDialog('<article class="card-page"'+skin(c.r)+'><p class="eyebrow">档案 NO. '+String(c.pos).padStart(3,'0')+' · '+RARITY[c.r].code+' '+RARITY[c.r].name+'</p><h2 id="modal-title">'+c.name+'</h2><p class="card-metas">'+TYPES[c.type].name+' · '+c.owner+'</p>'+artBox(c,'detail-model',true)+'<p class="card-note">'+c.brief+'</p><p class="caption">'+(own?'图鉴中持有 '+own+' 张。':enabled?'可从常驻卡包抽到。':'资料条目：独立模型完成且核对出处后才会进包。')+' 收藏等级并非原作强度或魂环年限。</p>'+(enabled&&(own||window.ArenaRoster?.includes(c.id))?'<p><a class="button secondary-button arena-entry" href="'+(window.ArenaRoster?.includes(c.id)?'./arena.html':'./arena-classic.html')+'?spirit='+c.id+'">'+(window.ArenaRoster?.includes(c.id)?'带去对战':'去旧版训练')+' '+gIcon('spark',17)+'</a></p>':'')+'<a href="'+c.source+'" target="_blank" rel="noreferrer noopener">资料来源 · '+c.verified+'</a></article>');
}
document.addEventListener('error',e=>{if(e.target?.classList?.contains('specimen')){const c=e.target; c.replaceWith(Object.assign(document.createElement('span'),{className:'silhouette',textContent:'✦'}));}},true);
function about(){
 const olds=state.old?'旧版里有 '+state.old.cards+' 种试炼卡、开过 '+state.old.packs+' 包；沿用原浏览器里的存档。':'如果你玩过上一版，原数据仍在旧版页面，未与这本武魂图鉴混算。';
 openDialog('<p class="eyebrow">ABOUT THE FOLIO</p><h2 id="modal-title">说明与出处</h2><p>这是唐家三少《斗罗大陆》第一部的非官方同人图鉴。以第一部动画及授权改编资料相互核对，不含续作。无法证实已覆盖全部出场武魂，待做模型的条目不参与抽取。</p><p>现录 '+CATALOG.length+' 个条目，其中 '+active.length+' 张有独立三维体和动作、可以开出。武魂类别按外形展示；N / R / SR / SSR / UR 是本游戏的收藏等级，不是原作强度。</p><p>头两包是固定入门包；之后未集齐时，每包至少一张新卡。其余两张先按 55 / 27 / 12 / 5 / 1 的相对权重选可用等级，再从该等级抽取，不会在同一包里重复。没有付费、交易或价值兑换。</p><p>收藏只存本浏览器。开包可以跳过拖封，直接点「抽一包」。音效由浏览器实时合成，没有采样动画片段或原声；右上角可关闭，没有自动播放。</p><div class="access">'+button('motion',0,low()?'动作：柔和':'动作：完整','button secondary-button','aria-pressed="'+state.quiet+'"')+'</div><div class="source-list"><a href="'+worldSources.animation+'" target="_blank" rel="noreferrer noopener">腾讯视频 · 第一部动画</a><a href="'+worldSources.qidian+'" target="_blank" rel="noreferrer noopener">起点 · 授权作品资料</a><a href="'+worldSources.cmge+'" target="_blank" rel="noreferrer noopener">中手游 · 授权改编说明</a></div><p class="small">'+olds+'</p><div class="source-list"><a href="trial.html">旧版共鸣试炼</a></div>');
}
function closeDialog(){
 if(mod.open){mod.close();mod.innerHTML='';MeshBook.prune();if(opener?.isConnected)opener.focus({preventScroll:true})}
}
mod.addEventListener('close',()=>{mod.innerHTML='';MeshBook.prune();if(opener?.isConnected)opener.focus({preventScroll:true})});
function click(a,v){
 switch(a){
  case 'nav':if(page!==v)aud()?.silence();page=v;render(true);return;
  case 'extract':soundUnlock();openFoil();return;
  case 'flip':soundUnlock();flipOne(Number(v));return;
  case 'flipall':soundUnlock();flipAll();return;
  case 'next':soundUnlock();next();return;
  case 'read':soundUnlock();cardDialog(LOOK.get(v));return;
  case 'about':about();return;
  case 'audio':toggleSound();return;
  case 'reset':Object.assign(filter,{term:'',type:'',tier:'',own:false});showAlbum();$('#query')?.focus();return;
  case 'close':closeDialog();return;
  case 'motion':state.quiet=!state.quiet;save();document.body.classList.toggle('quiet',low());MeshBook.setReduce(low);about();return;
 }
}
document.addEventListener('click',e=>{if(e.target===mod){closeDialog();return}const b=e.target.closest('button[data-action]');if(b&&!b.disabled)click(b.dataset.action,b.dataset.value)});
main.addEventListener('input',e=>{if(e.target.id==='query'){filter.term=e.target.value;results()}});
main.addEventListener('change',e=>{const w=e.target;if(w.id==='ctype')filter.type=w.value;else if(w.id==='ctier')filter.tier=w.value;else if(w.id==='ownedOnly')filter.own=w.checked;else return;results()});
reduce.addEventListener('change',()=>{MeshBook.setReduce(low);tabs()});
$('#brandIcon').innerHTML=gIcon('spark',31);
MeshBook.setReduce(low);save();render();if(!storeOK)toast('这个浏览器未开放存档，关页会丢失本次记录。');
