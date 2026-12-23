'use strict';
const $=q=>document.querySelector(q), main=$('#main'), dlg=$('#dialog'), storeId='douluo:resonance:c1';
let data=fresh(), view='ritual', stageFx=null, playing=false, allowSave=true, openTimer, revealAnimation=false, focused=null, msgTimer, soundCtx, albumFilter=-1, arenaId=0, combat=null;
try{const q=JSON.parse(localStorage.getItem(storeId));if(good(q))data=q}catch{allowSave=false}
const pref=()=>data.fx==='low'||motionSystem.matches;
function save(){try{localStorage.setItem(storeId,JSON.stringify(data));allowSave=true}catch{allowSave=false}}
function announce(s){
 clearTimeout(msgTimer);$('#toast').textContent=s;$('#toast').classList.add('visible');msgTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2600)
}
function font(k){
 const d={bag:'M4 7h16v14H4ZM4 10l8 5 8-5M9 2h6l2 5H7Z',grid:'M3 3h7v7H3zm11 0h7v7h-7zm0 11h7v7h-7zm-11 0h7v7H3Z',trial:'M2 13h4l3-7 4 13 3-8h6',orb:'M12 2Q13 10 22 12Q13 14 12 22Q11 14 2 12Q11 10 12 2Z',play:'M8 4l13 8-13 8Z',close:'M5 5l14 14M5 19 19 5',sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q6 7 0 14',mute:'M3 9h4l5-5v16l-5-5H3ZM16 8l6 8m0-8-6 8',next:'M6 4h2v16H6zm7 2 8 6-8 6Z',check:'m4 12 6 6L20 6',retry:'M4 7v5h5M4 12a8 8 0 1 1 2 6',leaf:'M5 19Q0 9 12 7q7-1 9-4 3 10-2 15t-14 1Zm0 0L17 8',info:'M12 2a10 10 0 1 0 .001 20A10 10 0 0 0 12 2Zm0 5h.01M12 11v6'};
 return '<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+d[k]+'"/></svg>'
}
function button(a,id,label,classes='',more=''){return '<button type="button" class="'+classes+'" data-a="'+a+'" data-i="'+id+'" '+more+'>'+label+'</button>'}
function css(h){return 'style="--glow:'+h.tone+';--mid:'+h.mid+';--shade:'+h.shade+';--line:'+h.line+'"'}
function addNotes(seq=[349,440,523], type='sine'){
 if(!data.sound)return;
 try{soundCtx??=new (window.AudioContext||window.webkitAudioContext)();if(soundCtx.state==='suspended')soundCtx.resume();seq.forEach((n,i)=>{
   const o=soundCtx.createOscillator(),g=soundCtx.createGain(),t=soundCtx.currentTime+i*.083;
   o.type=type;o.frequency.value=n;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.072,t+.036);g.gain.exponentialRampToValueAtTime(.0001,t+.46);
   o.connect(g);g.connect(soundCtx.destination);o.start(t);o.stop(t+.47)
 })}catch{}
}
function nav(){
 const opts=[['ritual','bag','唤醒'],['album','grid','图鉴'],['arena','trial','试炼']];
 $('#nav').innerHTML=opts.map(([k,i,n])=>button('nav',k,font(i)+'<span>'+n+'</span>','nbutton',k===view?'aria-current="page"':'')).join('');
 const f=$('#fx');f.textContent=pref()?'动效：柔和':'动效：完整';f.setAttribute('aria-pressed',pref());
 document.body.classList.toggle('reduced',pref());
}
function circleGlyph(c,h,focus=false){
 let pieces='';
 for(let j=0;j<28;j++){let a=j*2*Math.PI/28,r=j%4?49:54;pieces+='<circle cx="'+(64+Math.cos(a)*r)+'" cy="'+(64+Math.sin(a)*r)+'" r="'+(j%4?.7:1.5)+'" fill="'+h.tone+'"/>'}
 return '<svg class="glyph" viewBox="0 0 128 128" aria-hidden="true"><circle cx="64" cy="64" r="54" stroke="'+h.line+'" opacity=".36" fill="none"/><circle cx="64" cy="64" r="46" stroke="'+h.line+'" opacity=".38" stroke-dasharray="1 5" fill="none"/><g opacity=".75">'+pieces+'</g><g transform="translate(25 25) scale(.61)" stroke="'+(focus?'#fff1bd':h.tone)+'" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="'+drawings[c]+'"/></g></svg>'
}
function wrapper(h,bloom){
 let rows='';
 for(let j=0;j<12;j++){let y=22+j*23;rows+='<path stroke="'+h.line+'" stroke-width=".75" opacity=".63" fill="none" d="M8 '+y+'h24l10 8h12m178-8h-24l-10 8h-12"/>';}
 const material='<rect x="7" y="10" width="226" height="326" rx="14" fill="url(#cover)" stroke="'+h.line+'" stroke-width="1.2"/><rect x="16" y="19" width="208" height="308" rx="10" fill="none" stroke="#f5d49c" stroke-width=".9"/><rect x="22" y="26" width="196" height="296" rx="8" fill="none" stroke="'+h.line+'" stroke-dasharray="2 5"/>'+rows+'<path d="M58 72h124m-114 8h104M58 258h124m-114-8h104" stroke="#e8cea0" stroke-width="1" opacity=".6"/><circle cx="120" cy="164" r="66" fill="url(#center)" stroke="#f5d49c" stroke-width="1.25"/><circle cx="120" cy="164" r="58" fill="none" stroke="'+h.line+'" stroke-dasharray="3 6"/><g transform="translate(76 120) scale(.69)" fill="none" stroke="#ffe8a6" stroke-width="3.5" stroke-linejoin="round"><path d="'+drawings[h.art]+'"/></g><text x="120" y="55" text-anchor="middle" fill="#ffefc7" font-size="12" font-family="monospace" letter-spacing="2.4">'+h.en+'</text><text x="120" y="289" text-anchor="middle" font-family="serif" fill="#ffeabe" font-weight="700" font-size="23" letter-spacing="2">'+h.name+'</text><path d="M2 23 74 2h92l72 21v9H2Zm0 296h236v11l-72 20H74L2 330Z" fill="url(#metal)" stroke="#b89462" stroke-width="1.1"/><path d="M16 16h208M16 331h208" stroke="#ffe2a6" opacity=".6"/>';
 const defs='<defs><linearGradient id="cover" x1="0" x2="1" y1="0" y2="1"><stop stop-color="'+h.mid+'"/><stop offset=".23" stop-color="'+h.shade+'"/><stop offset=".67" stop-color="#0e1a25"/><stop offset="1" stop-color="'+h.mid+'"/></linearGradient><radialGradient id="center"><stop stop-color="'+h.mid+'"/><stop offset="1" stop-color="'+h.shade+'"/></radialGradient><linearGradient id="metal"><stop stop-color="#89654b"/><stop offset=".27" stop-color="#e8c78d"/><stop offset=".57" stop-color="#684b3d"/><stop offset=".87" stop-color="#d5aa74"/><stop offset="1" stop-color="#60483e"/></linearGradient><clipPath id="upper"><path d="M0 0h240v152l-24 4-18-7-20 11-21-8-21 13-20-10-25 14-24-10-22 8-21-8-24 9z"/></clipPath><clipPath id="lower"><path d="m0 168 24-9 21 8 22-8 24 10 25-14 20 10 21-13 21 8 20-11 18 7 24-4v204H0Z"/></clipPath></defs>';
 return '<svg aria-hidden="true" class="scroll '+(bloom?'split':'')+'" viewBox="0 0 240 352" fill="none">'+defs+'<g class="paper-top" clip-path="url(#upper)">'+material+'</g><g class="paper-down" clip-path="url(#lower)">'+material+'</g><path class="paper-seam" d="m10 165 14-6 21 8 22-8 24 10 25-14 20 10 21-13 21 8 20-11 18 7 14-2" stroke="#fff0b6" stroke-width="2"/></svg>';
}
function ringDots(p){
 return Array.from({length:5},(_,i)=>button('node',i,'<span>'+(i+1)+'</span>','node '+(i<p.step?'linked':i===p.step?'aim':'waiting'),'aria-label="连接第 '+(i+1)+' 个魂纹节点" '+(i!==p.step?'tabindex="-1"':'')+' aria-pressed="'+(i<p.step)+'"')).join('')
}
function portrait(c,mode,add='',suffix=''){
 const h=halls[c.hall];
 return '<div class="cardwrap '+mode+'" '+css(h)+'><div class="rolelist"><span>'+sign[c.group]+' '+groups[c.group]+'</span>'+add+'</div>'+circleGlyph(c.icon,h)+'<h3>'+c.name+'</h3><p class="cardbrief">'+c.brief+'</p><div class="statmini">'+stats.map((s,i)=>'<span title="'+s+'">'+s[0]+' <b>'+c.values[i]+'</b></span>').join('')+'</div>'+suffix+'</div>';
}
function stopVisual(){if(stageFx){stageFx.stop();stageFx=null}if(openTimer){clearTimeout(openTimer);openTimer=null}playing=false}
function realm(focus=false){
 stopVisual();nav();if(view==='album')gallery();else if(view==='arena')practice();else ritual();if(focus)main.focus({preventScroll:true});
}
function stageInner(h,mode,p){
 if(mode==='reveal')return '<div class="dealt '+(revealAnimation?'dealt-animated':'')+'">'+p.ids.map((id,i)=>'<div class="flight" style="--order:'+i+'">'+portrait(cards[id],'revealed',p.new[i]?'<span class="fresh">初见</span>':'<span>已有</span>')+'</div>').join('')+'</div>';
 return '<div class="foil '+(mode==='trace'?'charging':'')+'"><div class="stampmark">'+icon(h.seal,{size:48,weight:2.7})+'</div>'+wrapper(h,false)+'</div>'+(mode==='trace'?'<div id="nodes" class="nodes">'+ringDots(p)+'</div>':'');
}
function ritual(){
 const p=data.pending,mode=p?(p.step<5?'trace':'reveal'):'idle',h=halls[p?.pack??data.pack],n=cards.filter(c=>c.hall===(p?.pack??data.pack)&&data.counts[c.id]>0).length;
 main.innerHTML='<section class="opening" '+css(h)+'><div class="intro"><div class="kicker"><i></i>斗罗大陆 · 同人卡牌试玩<i></i></div><h1>'+(mode==='reveal'?'魂纹成形':'魂纹唤醒')+'</h1><p>'+(mode==='reveal'?'它们不只进图鉴，还能改变你在试炼中的做法。':mode==='trace'?'沿亮起的节点滑动或点击，五笔接成一枚魂环。':'点开卷轴，用指尖画出第一枚魂环。')+'</p></div><div id="field" class="field '+mode+'" aria-label="'+(mode==='trace'?'魂力描绘区':'卷轴与魂环')+'"><div class="fieldwash"></div><canvas id="sfx" aria-hidden="true"></canvas><div class="edge left"></div><div class="edge right"></div><span class="gridlabel gl-left">'+h.over+'</span><span class="gridlabel gl-right">'+h.en+'</span>'+stageInner(h,mode,p)+'</div>'+
 (mode==='trace'?'<div class="action"><p id="stepLabel" aria-live="polite">魂纹已连 '+p.step+' / 5</p><div class="actrow">'+button('auto',0,font('play')+'自动连线','soft')+button('skip',0,font('next')+'直接揭晓','soft')+'</div><p class="helptext">不计时，不扣分。结点亮起时按 Tab、回车也可以。</p></div>':mode==='reveal'?'<div class="action"><div class="actrow">'+button('closePack',0,'收起卡牌','soft')+button('try',0,font('trial')+'拿去试炼','gold')+'</div><p class="helptext">'+(allowSave?'已加入图鉴，刷新也不会丢失。':'浏览器未开放存档，请先不要关闭页面。')+'</p></div>':'<div class="action"><div class="switcher">'+halls.map((r,i)=>button('pack',i,r.name,'tag','aria-pressed="'+(i===data.pack)+'"')).join('')+'</div>'+button('go',0,font('orb')+'唤醒卷轴','gold entry')+'<p class="helptext">'+h.notes+'　图鉴 '+n+'/6 · 不付费</p></div>')+'</section>';
 revealAnimation=false;
 const st=$('#field');stageFx=sparks($('#sfx'),st,h.tone,h.mid,points=>{
  const ns=$('#nodes');if(ns)Array.from(ns.children).forEach((b,i)=>{b.style.left=points[i][0]+'px';b.style.top=points[i][1]+'px'})
 });if(stageFx){stageFx.setMode(mode);stageFx.setStep(p?.step??0);stageFx.low(pref())}
 if(mode==='trace')pointerTrace(st);
}
function link(i,{fromKeyboard=false,pointer=false,quiet=false}={}){
 const p=data.pending;if(!p||p.step>=5||p.step!==i||view!=='ritual')return;
 p.step++;save();stageFx?.setStep(p.step);stageFx?.sparks(i);if(!quiet)addNotes([349*(1.12246**i),524*(1.12246**i)]);
 const nodes=$('#nodes');if(nodes)Array.from(nodes.children).forEach((b,j)=>{
   b.classList.toggle('linked',j<p.step);b.classList.toggle('aim',j===p.step);b.classList.toggle('waiting',j>p.step);
   b.tabIndex=j===p.step?0:-1;b.setAttribute('aria-pressed',j<p.step);
 });
 const label=$('#stepLabel');if(label)label.textContent='魂纹已连 '+p.step+' / 5';
 if(p.step===5){beginBloom(false);return}
 if(fromKeyboard&&nodes)nodes.children[p.step]?.focus({preventScroll:true});
}
function pointerTrace(stage){
 let cursor=null, chosen=null, box=null, lastT=0;const pts=()=>stageFx?.points;
 const pos=e=>[e.clientX-box.left,e.clientY-box.top];
 const check=(a,b)=>{
   if(!stageFx||!data.pending||view!=='ritual')return;
   const dist=Math.hypot(b[0]-a[0],b[1]-a[1]),parts=Math.max(1,Math.ceil(dist/11)), radius=cl(Math.min(box.width,box.height)*.065,18,30);
   for(let j=1;j<=parts;j++){
      const i=data.pending.step;if(i>=5)break;const expected=pts()[i];if(!expected)break;
      const t=j/parts,x=a[0]+t*(b[0]-a[0]),y=a[1]+t*(b[1]-a[1]);
      if(Math.hypot(x-expected[0],y-expected[1])<=radius)link(i,{pointer:true});
   }
 };
 stage.addEventListener('pointerdown',e=>{
   if(chosen!==null||!e.isPrimary||e.button>0||data.pending?.step>=5)return;
   chosen=e.pointerId;box=stage.getBoundingClientRect();cursor=pos(e);lastT=e.timeStamp;
   stage.setPointerCapture(e.pointerId);stageFx?.setCursor(cursor);check(cursor,cursor); // tap and drag share the same next-node rule
 });
 stage.addEventListener('pointermove',e=>{
  if(e.pointerId!==chosen||!box||!cursor)return;const now=pos(e);
  check(cursor,now);if(e.timeStamp>=lastT){cursor=now;lastT=e.timeStamp;stageFx?.setCursor(cursor)}
 });
 const release=e=>{if(chosen===e.pointerId){chosen=null;cursor=null;stageFx?.setCursor(null)}};
 stage.addEventListener('pointerup',release);stage.addEventListener('pointercancel',release);stage.addEventListener('lostpointercapture',release);
}
function beginBloom(instant){
 const p=data.pending;if(!p)return;clearTimeout(openTimer);openTimer=null;playing=false;p.step=5;save();
 if(instant||pref()||view!=='ritual'){revealAnimation=false;realm();$('#field')?.setAttribute('tabindex','-1');$('#field')?.focus({preventScroll:true});return}
 const field=$('#field'), label=$('#stepLabel');if(label)label.textContent='魂环共鸣';field.className='field bloom';
 const top=field.querySelector('.scroll');top?.classList.add('split');$('#nodes')?.classList.add('leaving');stageFx?.setMode('bloom');stageFx?.setStep(5);stageFx?.blast();
 addNotes([262,392,523,785,1047]);
 openTimer=setTimeout(()=>{openTimer=null;revealAnimation=true;realm();$('#field')?.setAttribute('tabindex','-1');$('#field')?.focus({preventScroll:true})},779);
}
function autoLink(){
 if(!data.pending||playing)return;
 if(pref()){beginBloom(true);return}
 playing=true;const auto=$('[data-a="auto"]');if(auto)auto.disabled=true;
 const tick=()=>{if(!data.pending||view!=='ritual'||data.pending.step>=5)return;
 link(data.pending.step,{quiet:false});if(data.pending.step<5)openTimer=setTimeout(tick,374);
 };
 tick();
}
function switchView(next){view=next;realm(true);window.scrollTo({top:0,behavior:'instant'})}
function gallery(){
 const total=data.counts.filter(Boolean).length;
 const deck=cards.filter(c=>albumFilter<0||c.hall===albumFilter);
 main.innerHTML='<section class="page"><div class="kicker">SOUL INDEX</div><h1>魂纹图鉴</h1><p class="lede">已收录 '+total+' / 18 张。每卷各有一张武魂、拟态魂环和战术。未集齐时每卷至少入手一张新卡。</p><div class="galleryhead">'+button('filter',-1,'全部','tag','aria-pressed="'+(albumFilter<0)+'"')+halls.map((h,i)=>button('filter',i,h.name,'tag','aria-pressed="'+(albumFilter===i)+'"')).join('')+'</div><div class="gallery">'+deck.map(c=>portrait(c,data.counts[c.id]?'owned':'borrowed','<span>'+(data.counts[c.id]?'× '+data.counts[c.id]:'可借用')+'</span>',button('borrow',c.id,font('trial')+'放入试炼','soft use'))).join('')+'</div></section>';
}
function duo(){
 if(!combat||combat.id!==arenaId)return false;
 return combat;
}
function summary(){
 return '<div class="scorebar">'+power(data).map((v,i)=>'<div><span>'+sign[i]+' '+stats[i]+'</span><strong>'+v+'</strong><i style="--extent:'+Math.min(100,v/12*100)+'%"></i></div>').join('')+'</div>';
}
function deckSelect(){
 return '<div class="loadout">'+groups.map((g,i)=>{
    const c=cards[data.loadout[i]];
    return '<label class="slot"><span>'+sign[i]+' '+g+'</span>'+(c?circleGlyph(c.icon,halls[c.hall]):circleGlyph('orb',halls[i]))+'<select data-slot="'+i+'" aria-label="选择'+g+'"><option value=""'+(data.loadout[i]===null?' selected':'')+'>选择'+g+'</option>'+cards.filter(c=>c.group===i).map(c=>'<option value="'+c.id+'" '+(c.id===data.loadout[i]?'selected':'')+'>'+c.name+(data.counts[c.id]?'':' · 借')+'</option>').join('')+'</select>'+(c?'<small>'+stats.map((k,j)=>k[0]+' '+c.values[j]).join(' · ')+'</small>':'<small>可直接借用</small>')+'</label>';
 }).join('')+'</div>';
}
function trainingArt(active=null){
 const hue=arena[arenaId].color;
 return '<div class="training-art '+(active?(active.pass?'did-pass':'did-miss')+' act-'+active.action:'waiting')+'" style="--arena:'+hue+'" aria-hidden="true"><div class="training-orbit"></div><div class="ring pulse-a"></div><div class="ring pulse-b"></div><span class="token token-a"></span><span class="token token-b"></span><span class="token token-c"></span><div class="hero-chip">'+icon(data.loadout[0]===null?'spark':cards[data.loadout[0]].icon,{size:52})+'</div><div class="training-path"></div><div class="action-wave"></div><span class="fragment f1"></span><span class="fragment f2"></span><span class="fragment f3"></span><span class="fragment f4"></span></div>';
}
function practice(){
 const t=arena[arenaId],full=data.loadout.every(id=>id!==null),p=duo();
 const tabs='<div class="galleryhead">'+arena.map((a,i)=>button('arena',i,a.name,'tag','aria-pressed="'+(i===arenaId)+'"')).join('')+'</div>';
 const title='<div class="kicker">TACTICAL TRIAL</div><h1>共鸣试炼</h1><p class="lede">武魂定基础，魂环补长短，战术定出手。配完三张卡，读两轮阵形，再决定出哪一手。</p>';
 if(!p){
 main.innerHTML='<section class="page trialpage">'+title+tabs+'<section class="board"><div class="boardhead"><div><small>演练地点</small><h2>'+t.name+'</h2><p>'+t.preview+'</p></div><span class="badge">最佳 '+data.wins[arenaId]+' / 2</span></div>'+trainingArt()+deckSelect()+summary()+'<div class="boardactions">'+button('suggest',0,'快速配三张','soft')+button('startTrial',0,font('play')+'进入试炼','gold',full?'':'disabled')+'</div><p class="helptext">自由借用，次数不限。没有生命消耗、时间限制或付费。</p></section></section>';
 return;
 }
 const d=t.rounds[p.round], a=p.result, finished=a&&p.round===1;
 main.innerHTML='<section class="page trialpage">'+title+'<section class="board activeboard" id="trialPanel"><div class="boardhead"><div><small>第 '+(p.round+1)+' / 2 轮</small><h2>'+t.name+'</h2><p>'+d.tele+'</p></div><span class="badge">命中 '+p.won+' / 2</span></div>'+trainingArt(a)+summary()+
 (!a?'<p class="trialguide">时机合适会为该项能力加 2。门槛 '+d.need+'。</p><div class="reaction">'+stats.map((s,j)=>button('react',j,sign[j]+' '+s,'soft')).join('')+'</div>':'<div class="result '+(a.pass?'positive':'neutral')+'" id="result" tabindex="-1" aria-live="polite"><strong>'+a.label+'</strong><span>'+a.total+'</span><p>'+a.hint+'</p>'+(finished?'<p class="finished">两轮结束：命中 '+p.won+' / 2。可以换一张卡试试不同结果。</p>':'')+'</div><div class="boardactions">'+button('edit',0,'回去换卡','soft')+(finished?button('retry',0,font('retry')+'再试一轮','gold'):button('trialNext',0,'第二轮','gold'))+'</div>')+'</section></section>';
}
function sources(){
 const L=[
 ['腾讯视频动画 · 武魂觉醒与星斗大森林','https://www.youtube.com/watch?v=fUn2asVZA4M','用于确认武魂觉醒和星斗大森林的名字与世界背景。'],
 ['起点官方 · 武魂与魂环','https://dl.qidian.com/index.php/home/dldl/newsCont/id/130','官方改编介绍中说明魂环可对应魂技；本作不复刻其数值、等级或限制。'],
 ['授权改编方中手游 · 史莱克学院','https://www.cmge.com/cn/news/20230818171224','用于确认史莱克学院、星斗大森林等地点属于官方改编语境。']
 ];
 modal('<p class="kicker">DEVELOPMENT NOTES</p><h2 id="modal-title">设定来源</h2><p>《斗罗大陆》源自唐家三少的同名小说。本网页是非官方同人作品，不代表原作者或改编方。</p><p><b>可识别的原作设定：</b>武魂觉醒、魂环、星斗大森林、史莱克学院。</p><p><b>本作原创：</b>三个卷轴、十八张卡、配装数值、拟态魂环与全部试炼；未使用官方角色图、片段、音乐或商标图样。</p><ul class="sources">'+L.map(([title,url,note])=>'<li><a rel="noopener noreferrer" target="_blank" href="'+url+'">'+title+'</a><span>'+note+'</span></li>').join('')+'</ul>'+button('close',0,'回到试炼','soft'));
}
function modal(html){focused=document.activeElement;dlg.innerHTML='<div class="modal">'+button('close',0,font('close'),'soft x','aria-label="关闭"')+html+'</div>';if(!dlg.open)dlg.showModal()}
function close(){if(dlg.open){dlg.close();focused?.focus()}}
function take(a,i,e){
 const n=Number(i);
 switch(a){
 case 'nav':switchView(i);return;
 case 'pack':if(!data.pending){data.pack=n;save();realm()}return;
 case 'go':if(drawSoul(data)){save();addNotes([261,392,523]);realm();$('.node.aim')?.focus({preventScroll:true})}return;
 case 'node':link(n,{fromKeyboard:e.detail===0});return;
 case 'auto':autoLink();return;
 case 'skip':beginBloom(true);return;
 case 'closePack':data.pending=null;save();realm();$('.entry')?.focus({preventScroll:true});return;
 case 'try':if(data.pending)data.loadout=[...data.pending.ids];combat=null;save();switchView('arena');return;
 case 'filter':albumFilter=n;realm();return;
 case 'borrow':{const c=cards[n];data.loadout[c.group]=n;combat=null;save();switchView('arena');announce(c.name+' 已放入'+groups[c.group]+'位');return}
 case 'arena':arenaId=n;combat=null;practice();return;
 case 'suggest':data.loadout=arenaId===0?[13,15,4]:arenaId===1?[0,9,10]:[6,8,16];save();practice();announce('已配置，可按需要换卡');return;
 case 'startTrial':if(data.loadout.every(x=>x!==null)){combat={id:arenaId,round:0,won:0,result:null};practice();$('.reaction button')?.focus({preventScroll:true});addNotes([262,392,440])}return;
 case 'react':if(combat&&!combat.result){
   const c=combat, r=outcome(power(data),n,arena[arenaId].rounds[c.round]);c.result=r;if(r.pass)c.won++;
   if(c.round===1){data.wins[arenaId]=Math.max(data.wins[arenaId],c.won);save()}
   practice();$('#result')?.focus({preventScroll:true});addNotes(r.pass?[328,440,660,880]:[271,242,196]);return
 }return;
 case 'trialNext':if(combat?.result&&combat.round===0){combat.round=1;combat.result=null;practice();$('.reaction button')?.focus({preventScroll:true})}return;
 case 'retry':combat={id:arenaId,round:0,won:0,result:null};practice();$('.reaction button')?.focus({preventScroll:true});return;
 case 'edit':combat=null;practice();return;
 case 'fx':data.fx=data.fx==='low'?'system':'low';save();realm();announce(pref()?'柔和模式：停止循环与移动动效。':'完整动效已开启');return;
 case 'source':sources();return;
 case 'sound':data.sound=!data.sound;save();sounds();if(data.sound)addNotes();return;
 case 'close':close();return;
 }
}
function sounds(){
 const s=$('#sound');s.innerHTML=font(data.sound?'sound':'mute');s.setAttribute('aria-label',data.sound?'关闭音效':'开启音效');s.setAttribute('aria-pressed',data.sound)
}
document.addEventListener('click',e=>{if(e.target===dlg){close();return}const b=e.target.closest('button[data-a]');if(b&&!b.disabled)take(b.dataset.a,b.dataset.i,e)});
main.addEventListener('change',e=>{const slot=e.target.dataset.slot;if(slot!==undefined){const v=e.target.value;data.loadout[Number(slot)]=v===''?null:Number(v);save();practice();$('[data-slot="'+slot+'"]')?.focus({preventScroll:true})}});
motionSystem.addEventListener('change',()=>realm());
$('#mark').innerHTML=icon('spark',{size:36,weight:3.6});$('#fx').insertAdjacentHTML('beforebegin',button('sound',0,'','ghost dotbutton','id="sound"'));
sounds();realm();if(!allowSave)announce('当前浏览器无法保存新卡。');
