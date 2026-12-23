/* This file is a presentation-only enhancement. V9 page, audio, combat and persistent data are unchanged. */
(()=>{
 'use strict';
 const root=document.documentElement;
 const variant=new URLSearchParams(location.search);
 const audit=variant.get('art-qa')==='1';
 let enabled=variant.get('art')!=='legacy',adapter=null,enginePromise=null,active=null,surface=null,epoch=0,scheduled=0,deadline=0,restock=0,bad=new WeakSet(),observers=new WeakMap(),focusTray=null;
 const layerMode=document.body.dataset.vaultView??'folio';
 const pilotOn=layerMode==='arena'&&variant.get('pilot')==='1';
 const qaSoftware=pilotOn&&audit&&location.hostname==='127.0.0.1'&&variant.get('software-pilot')==='1';
 const supported=Object.fromEntries(Object.entries({"white-tiger":["bellow","crouch","hunt-pounce","trail-claw"],"blue-grass":["coiling-roots","dew-film","tangling-seed","vine-pull"],"seven-tower":["hold-light","join-glass","refract","shine-dust"],"blue-dragon":["bd-reverse-current","bd-still-pole","bd-surface-chime","bd-thunder-hop"],"soft-rabbit":["double-step","heel-tip","overhead-flick","vault"],"ghost-cat":["last-paw","low-prowl","side-rake","slip-lantern"],"ice-phoenix":["hoarfrost-pin","nest-wind","sheet-shear","whiteout"],"manta":["manta-double","manta-glide","manta-rise","manta-shadow"],"jade-snake":["circuit-tail","clear-dose","fold-neck","taste-the-draft"],"clear-hammer":["break-brace","ground-anvil","reverse-core","tap-weight"],"sea-flute":["borrow-half","slice-note","tail-tone","tap-flute"],"ghost":["ghost-glimpse","ghost-meet","ghost-phase","ghost-return"],"bone-dragon":["b-break-lintel","b-build-arch","b-press-arch","b-spine-tap"],"nine-tower":["drop-glass","lower-lantern","two-storeys","upper-mirror"],"evil-phoenix":["ember-feather","fan-cinders","flare-arc","wing-veil"],"mammoth":["facet-drive","facet-still","front-step","grind-facet"],"jade-emperor":["j-anise-fang","j-dry-hiss","j-sweep-shed","j-wet-ring"],"swift":["ra-left","ra-right","ra-slit","ra-tuck"],"gold-croc":["g-croc-bite","g-croc-ridge","g-croc-roll","g-croc-tooth"],"star-furnace":["sf-bellows","sf-cast","sf-coal","sf-draft"],"board-game":["board-corner","board-drop","board-mid","board-net"],"fire-lord":["lord-clay","lord-douse","lord-knock","lord-tile"],"dream":["dream-drop","dream-flip","dream-fold","dream-return"],"begonia":["against-branch","collect-hurt","reopen-flower","scatter-stamen"],"death-spider":["d-drag-cord","d-plant-cord","d-root-web","d-web-peck"],"dolphin":["do-arc-loop","do-float-bubble","do-surface","do-wake-pair"],"rhino":["rh-edge-run","rh-ensquare","rh-skirt","rh-square-run"],"six-angel":["dive-oath","first-pinions","fold-six","low-feather"],"xuanwu":["xu-board-tail","xu-close-rim","xu-open-ground","xu-tilt-rim"],"sea-horse":["s-horse-curl","s-horse-piston","s-horse-snub","s-horse-sweep"],"sea-god":["crest-stone","mark-tide","sluice","tide-retreat"],"black-yao":["by-glow","by-muffle","by-rag","by-side"],"sunflower":["sun-edge","sun-face","sun-flare","sun-wrap"],"gem":["gem-face","gem-polish","gem-shell","gem-split"],"luo":["l-fill-belly","l-forehead","l-puff-bounce","l-shoulder-out"],"chrysanthemum":["chry-fold","chry-hardpetal","chry-reverse","chry-unfold"],"skeleton":["bone-finger","bone-rack","bone-rejoin","bone-wheel"],"fire-shadow":["shadow-cross","shadow-low","shadow-rafter","shadow-step"],"candy":["candy-click","candy-crack","candy-refill","candy-split"],"sky-vine":["sv-drag","sv-finger","sv-stop","sv-under"],"sausage":["pack-slices","second-helping","skewer-box","steam-bite"],"sea-star":["s-star-fans","s-star-pinch","s-star-regrow","s-star-turn"],"four-eye":["o-broad-climb","o-glide-down","o-night-fold","o-pole-rake"],"dark-turtle":["dt-head","dt-push","dt-river","dt-shell"],"flame-lion":["fl-lion-rake","fl-lion-shake","fl-lion-shoulder","fl-lion-sweep"],"blood-puffer":["b-puffer-bloat","b-puffer-exhale","b-puffer-quill","b-puffer-spray"],"fox":["f-clear-gaze","f-flick-tuft","f-read-silence","f-return-mask"],"blue-empress":["earth-threads","low-grove","old-forest","river-collar"],"thorn":["thorn-cane","thorn-hook","thorn-spark","thorn-wreath"],"staff":["staff-band","staff-cast","staff-hold","staff-wrap"],"windbell":["wi-dampen-tone","wi-feather-knock","wi-listen-late","wi-return-tone"],"swan":["sw-crescent","sw-fringe","sw-neck","sw-paddle"],"gorilla":["ga-even-swing","ga-odd-palm","ga-tiptoe","ga-wide-base"],"azure-bird":["azure-crest","azure-cross","azure-stream","azure-tilt"],"white-drake":["wd-pivot","wd-rake","wd-ridge","wd-shove"],"illusion-serpent":["illusion-band","illusion-inlay","illusion-shape","illusion-stare"],"blood-bear":["bb-cover","bb-earthen","bb-rampage","bb-return"],"leopard":["lp-angled-paw","lp-edge-mark","lp-veil-slip","lp-weak-chase"],"bear":["k-catch-brunt","k-low-breath","k-pad-step","k-push-back"],"fire-wolf":["fw-burning-window","fw-heat-loop","fw-rim-coal","fw-roll-embers"],"double-wolf":["dw-cross-break","dw-left-ear","dw-right-ear","dw-split-angles"],"sea-dragon":["s-dragon-column","s-dragon-surge","s-dragon-tail","s-dragon-trough"],"thunder-eagle":["t-eagle-belly","t-eagle-drop","t-eagle-return","t-eagle-skim"],"soul-spider":["s-cut-murmur","s-husk-bank","s-rend-silt","s-shell-inscribe"],"seven-sword":["meet-arcs","return-cut","sheathed-ridge","straight-cut"],"sea-spear":["sea-bore","sea-peg","sea-ramp","sea-swell"],"dragon-staff":["staff-pillar","staff-spiral","staff-sweep","staff-wraparound"],"etched-rod":["rod-etch","rod-groove","rod-jolt","rod-seal"],"dragon-wand":["dw-bottom","dw-rack","dw-sweep","dw-top"],"fire-dragon":["fd-longflare","fd-push-plume","fd-tail-tint","fd-vent-neck"],"lone-wolf":["lw-drop-hide","lw-last-space","lw-low-hide","lw-step-paw"],"fire-unicorn":["fu-horn-fix","fu-lift-rim","fu-shunt-fire","fu-tailline"],"thunder-spider":["ts-cut-wire","ts-glance","ts-ground-legs","ts-live-wire"],"black-leopard":["bl-corkscrew","bl-fringe","bl-out","bl-shoulders"],"fire-kite":["fk-descend","fk-flee","fk-kick","fk-thermal"],"spear":["spear-butt","spear-hole","spear-stay","spear-tap"],"moonblade":["moon-catch","moon-countercircle","moon-release","moon-wheel"],"light-bow":["bow-listen","bow-off","bow-quick","bow-true"],"snake-spear":["snake-spear-bend","snake-spear-drag","snake-spear-end","snake-spear-jab"],"snake-wand":["swand-lift","swand-side","swand-still","swand-tenon"]}).map(([k,v])=>[k,new Set(v)]));
 let pending=null;const oldFight=new WeakSet();let listened=false;
 const inFight=el=>Boolean(el?.closest('.arena-fight'));
 const prefers=matchMedia('(prefers-reduced-motion: reduce)');
 const telemetry={path:layerMode,mode:enabled?'formal':'legacy',loads:[],trackLoads:[],aborts:[],painted:[],lifecycle:[],fallbacks:[],selected:null,render:'cold',activeLayers:0,maxDecoded:0,pilotEnabled:pilotOn,softwareOnlyQA:qaSoftware,skills:[],skips:[]};
 let diagnosticOutput=null;
 if(audit){
  diagnosticOutput=document.createElement('output');
  diagnosticOutput.id='art-qa-status';diagnosticOutput.setAttribute('aria-hidden','true');diagnosticOutput.hidden=true;
  document.body.append(diagnosticOutput);
 }
 function note(){
  telemetry.mode=enabled?'formal':'legacy';
  telemetry.activeLayers=Number(Boolean(surface?.isConnected&&surface.classList.contains('vault-visible')));
  if(audit){telemetry.renderResources=adapter?.getState?.()??{liveDecoded:0,pending:0,output:false,liveRAF:false};diagnosticOutput.textContent=JSON.stringify(telemetry);}
 }
 const toggle=document.getElementById('vault-art-toggle');
 function updateToggle(){
  if(toggle){toggle.textContent=enabled?'新模':'旧模';toggle.setAttribute('aria-pressed',String(enabled));toggle.title=enabled?'切换回原版模型':'启用正式材质';toggle.setAttribute('aria-label',enabled?'切换回原版模型':'启用正式材质');}
  note();
 }
 function seen(e){
  if(!e?.isConnected||!e.dataset.model)return false;
  const r=e.parentElement.getBoundingClientRect();
  return e.parentElement.clientWidth>36&&e.parentElement.clientHeight>36&&r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight&&!document.hidden;
 }
 const reduced=()=>prefers.matches||document.body.classList.contains('quiet')||document.documentElement.classList.contains('quiet')||document.querySelector('#arenaMotion')?.getAttribute('aria-pressed')==='true';
 function mountPoint(){
  if(!enabled)return null;
  if(layerMode==='arena'){
   // Outside the opt-in battle pilot the original fight stays unchanged.
   const player=document.querySelector('#field .arena-lobby #youCanvas[data-model]');
   if(seen(player))return player;
   const fighting=document.querySelector('#field .arena-fight #youCanvas[data-model]');
   if(pilotOn&&seen(fighting)&&supported[fighting.dataset.model]&&!oldFight.has(fighting))return fighting;
   return null;
  }
  const modal=document.querySelector('dialog[open]');
  if(modal){const x=modal.querySelector('.detail-model .model-host[data-model]');return seen(x)?x:null;}
  // Stable focus among visible cards prevents fetching three modules when “全部翻开” completes.
  const visible=[...document.querySelectorAll('#main .trio-card.open .reveal-model .model-host[data-model]')].filter(seen);
  if(focusTray){
   const focus=visible.find(c=>c.closest('[data-tray]')===focusTray);
   if(focus)return focus;
   if(!focusTray.isConnected)focusTray=null;
  }
  return visible.includes(active)?active:visible[0]??null;
 }
 function clean(disconnect=false){
  ++epoch;clearTimeout(deadline);deadline=0;
  const before=active,cover=surface;active=null;surface=null;
  adapter?.park();telemetry.selected=null;pending=null;
  if(before)before.classList.remove('vault-legacy-obscured');
  if(cover){
   cover.classList.remove('vault-visible');
   cover.remove();
  }
  if(disconnect&&before){
   const ro=observers.get(before);ro?.disconnect();observers.delete(before);
  }
  note();
 }
 function warmEngine(){
  if(enginePromise)return enginePromise;
  enginePromise=import('./engine.mjs').then(x=>{
   adapter=x.makeEngine((reason,evt)=>{
    const prev=adapter,badTarget=active;
    if(badTarget)fallback(badTarget,epoch,reason);
    if(evt?.rendererLost&&prev){
      // Don't retry in the existing fight. A later, distinct actor may start an independent context.
      adapter=null;enginePromise=null;
      queueMicrotask(()=>prev.retire());
    }
   },e=>{
    if(e.type==='get')telemetry.loads.push(e.model);
    else if(e.type==='cancel')telemetry.aborts.push(e.key);
    else if(e.type==='combat-kit')telemetry.trackLoads.push({id:e.id,group:e.group});
    note();
   },x=>{telemetry.skills.push({...x,stage:inFight(active)?'battle':'lobby'});note();});
   return adapter;
  }).catch(e=>{enginePromise=null;throw e;});
  return enginePromise;
 }
 function fallback(target,token,why){
  if(token!==epoch||target!==active)return;
  bad.add(target);if(inFight(target))oldFight.add(target);telemetry.fallbacks.push({id:target.dataset.model,why:String(why).slice(0,140)});telemetry.render='legacy-fallback';
  clean(true);
 }
 if(audit&&location.hostname==='127.0.0.1'&&variant.get('art-loss')==='1'){
  document.addEventListener('vault-test-context-loss',()=>{
    const mode=adapter?.triggerLossForPrivateTest()??false;telemetry.contextLossProbe={simulatedCall:!!mode,kind:mode};
    note();
  });
 }
 function show(target){
  if(active===target){
   adapter?.setReduce(reduced());return;
  }
  clean(true);
  if(!target||bad.has(target))return;
  active=target;const token=epoch,id=target.dataset.model;
  telemetry.selected=id;
  const cover=document.createElement('canvas');cover.className='vault-fg';cover.setAttribute('aria-hidden','true');cover.dataset.artId=id;surface=cover;
  target.parentElement.append(cover);note();
  deadline=setTimeout(()=>fallback(target,token,'等待正式素材过长'),6500);
  warmEngine().then(eng=>{
   if(token!==epoch||target!==active||!enabled||!target.isConnected||document.hidden)return;
   if(inFight(target)&&!qaSoftware&&!eng.canDrawGPU()){
    fallback(target,token,'WebGL不可用，保留原版战斗');return;
   }
   const parent=target.parentElement;const r={width:parent.clientWidth,height:Math.max(68,parent.clientHeight-(layerMode==='arena'?18:0))};
   const ro=new ResizeObserver(()=>{if(epoch===token&&cover.isConnected)eng.adjust(parent.clientWidth,Math.max(68,parent.clientHeight-(layerMode==='arena'?18:0)));});
   ro.observe(target.parentElement);observers.set(target,ro);
   // Baseline comparison switch is only available to the explicitly local QA host.
   const baseline=qaSoftware&&variant.get('art-studio')==='base';
   const sceneId=target.closest('.duel-stage')?.querySelector('.wild-field')?.dataset.wild;
   const qLight=qaSoftware?variant.get('art-palette'):null;
   const lightMode=qLight==='day'||qLight==='dark'?qLight:sceneId==='kiln'?'dark':sceneId==='ridge'?'day':'twilight';
   eng.activate({canvas:cover,id,w:r.width,h:r.height,reduced:reduced(),withSkills:inFight(target),lightMode,stageMode:inFight(target)&&!baseline?'live-stage':'normal',painted:e=>{
    if(token!==epoch||target!==active||!cover.isConnected||target.dataset.model!==e.model)return;
    clearTimeout(deadline);deadline=0;cover.classList.add('vault-visible');target.classList.add('vault-legacy-obscured');
    telemetry.render=e.engine;telemetry.maxDecoded=Math.max(telemetry.maxDecoded,e.readyCache??0);telemetry.painted.push({id,width:e.rawWidth,height:e.rawHeight,clips:e.clipCount,stage:inFight(target)?'battle':layerMode==='arena'?'lobby':'folio'});
    note();
   },error:e=>fallback(target,token,e)});
  }).catch(e=>fallback(target,token,e?.message??String(e)));
 }
 function update(){
  if(scheduled)return;
  scheduled=requestAnimationFrame(()=>{
   scheduled=0;
   const target=mountPoint();
   if(active&&active.dataset.model!==telemetry.selected){clean(true);}
   if(!target&&document.hidden){if(active)clean(true);return;}
   show(target);
  });
 }
 toggle?.addEventListener('click',()=>{
  enabled=!enabled;if(enabled){bad=new WeakSet();}else clean(true);
  updateToggle();update();
 });
 // Keep original rendering registered, including all world- and skill-animation gestures.
 // Only the cover is removed, never the original canvas or any operation event.
 if(layerMode==='folio'){
  document.getElementById('main')?.addEventListener('click',e=>{
   const userFlip=e.target.closest('.trio-card[data-action="flip"]:not(.open)');
   if(userFlip)focusTray=userFlip.closest('[data-tray]');
   else if(e.target.closest('[data-action="flipall"],[data-action="next"]'))focusTray=null;
  },true);
 }
 if(layerMode==='arena'){
  const field=document.getElementById('field');
  field?.addEventListener('click',e=>{
   const b=e.target.closest('button[data-do]');
   if(!b||b.disabled)return;
   if(['begin','rematch','leave','lobby'].includes(b.dataset.do)){
    const previous=audit?adapter?.getState?.():null;
    if(active)clean(true);
    if(audit){const next=adapter?.getState?.()??{liveDecoded:0,pending:0,output:false,liveRAF:false};telemetry.lifecycle.push({type:b.dataset.do,trusted:e.isTrusted,previous,next});note();}
    return;
   }
   if(b.dataset.do!=='turn'||!pilotOn||field.classList.contains('resolving'))return;
   const actor=field.querySelector('.arena-fight #youCanvas[data-model]');
   if(!actor||!supported[actor.dataset.model]?.has(b.dataset.value))return;
   if(!enabled||!surface?.classList.contains('vault-visible')||actor!==active){
    if(!oldFight.has(actor)){oldFight.add(actor);telemetry.skips.push({id:actor.dataset.model,move:b.dataset.value,reason:'实际出招时正式材质未就绪/禁用，整场保留原版'});}
    if(active===actor)clean(true);note();return;
   }
   pending={actor,move:b.dataset.value,done:false};
  },true);
  if(pilotOn&&window.MeshBook&&!listened){
   listened=true;
   const original=window.MeshBook.gesture;
   window.MeshBook.gesture=function(canvas,kind,dir,design){
    const ok=original.call(this,canvas,kind,dir,design);
    if(!ok||!inFight(canvas)||canvas!==active||!surface?.classList.contains('vault-visible'))return ok;
    try{
     if(kind==='impact'){adapter?.react();return ok;}
     if(pending?.actor===canvas&&!pending.done&&field.classList.contains('resolving')){
      pending.done=true;
      if(!adapter?.playPilot(pending.move)){
       telemetry.skips.push({id:canvas.dataset.model,move:pending.move,reason:'动作层未能启动，保留原事件和画面'});
       oldFight.add(canvas);clean(true);
      }
     }
    }catch(err){oldFight.add(canvas);fallback(canvas,epoch,err?.message??String(err));}
    return ok;
   };
  }
 }
 const watch=new MutationObserver(batch=>{
  if(batch.some(x=>x.type==='attributes'||[...x.addedNodes,...x.removedNodes].some(n=>n.nodeType===1&&!n.classList?.contains('vault-fg')))){
   if(!enabled)return;
   if(active&&!active.isConnected)clean(true);
   update();
  }
 });
 const observe=()=>watch.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','class','aria-pressed','data-model']});
 observe();
 document.body.addEventListener('transitionend',e=>{if(e.propertyName==='transform'&&e.target.closest('.trio-card'))update();},true);
 window.addEventListener('resize',update,{passive:true});window.addEventListener('scroll',update,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clean(true);else update();});prefers.addEventListener('change',update);
 window.addEventListener('pagehide',()=>{watch.disconnect();clean(true);});
 window.addEventListener('pageshow',e=>{if(e.persisted){observe();update();}});
 updateToggle();update();
})();
