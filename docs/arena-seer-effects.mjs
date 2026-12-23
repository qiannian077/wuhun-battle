/* Original small, static-art skill effects. Runtime inputs select whitelisted geometry. */
const F=(phase,color,svg,gesture,timing=null)=>Object.freeze({phase,color,svg,gesture,timing});
const shapes={
 'tiger-check':F('trace','#efd5ac','<path d="M55 119l28-13m-22 17 30-13m-23 17 26-10M101 112l21-10m-13 13 22-8"/><circle cx="95" cy="123" r="2"/>',[.22,.04,.16,.27,-.12]),
 'tiger-brace':F('settle','#e6c68a','<path d="M40 103q39 46 78 0m-67 7q28 25 56 0M48 86l14 6m46-10-15 7"/><ellipse cx="79" cy="124" rx="22" ry="5"/>',[-.08,-.11,.29,-.06,.06]),
 'tiger-drop':F('stamp','#ffd7a4','<path d="M51 109Q107 28 190 100m-13 17 13-15 12 16m-3 7 24-8m-30 9-24 5M116 70l20-6"/><path d="M204 110l24-10 12 8"/>',[.38,.23,-.18,.18,-.23]),
 'tiger-roar':F('fan','#e9e4b8','<path d="M90 85l107-38m-106 42 110 9m-54-37q24 26 4 49m15-62q34 36 4 66m20-78q28 44 9 83"/>',[.08,.09,-.34,.05,.13]),
 'grass-toss':F('trace','#a4e6bc','<path d="M70 113Q138 64 227 103q16 2 23-13m-88 3-16-20 22 5-6 15m22 7 20-16-2 13-18 3"/>',[.26,.05,-.17,.14,-.09]),
 'grass-mark':F('lattice','#aee3ae','<path d="M189 113q34-42 71-8t-65 14q-15-11 16-22t55 4M210 121l7-24m19 30 6-33m16 26 9-16"/>',[.12,-.04,.24,.31,-.06]),
 'grass-heal':F('rise','#b8ffe1','<path d="M77 61q-18 26 0 31 17-5 0-31Zm-18 39q17 20 41 0m-43 14q21 12 46 0"/><circle cx="50" cy="94" r="3"/><circle cx="107" cy="87" r="2"/>',[-.04,.16,-.21,-.19,.09]),
 'grass-shell':F('lattice','#b8e293','<path d="M206 126v-24l-12-10m12 17 13-11m13 28v-31l-12-16m13 27 12-13m14 29v-17l14-11m-70 29h76"/>',[.05,.10,.29,-.30,.20]),
 'tower-light':F('prism','#fff2ae','<path d="M59 109l18-30 18 28-36 2zm17-24 165 18m-80-10 60-11m-38 15 59 20"/>',[.14,.10,-.08,.42,-.15]),
 'tower-guard':F('settle','#ffe7a5','<path d="M52 112l7-39 18-12 19 13 8 36-28 14zm6-22 18-9 22 10m-42 9 20-7 25 9"/>',[-.09,-.05,.06,.16,-.06]),
 'tower-layer':F('rise','#e5d2ff','<path d="M49 118l27-12 29 12-27 11Zm6-23 21-11 24 10-22 10Zm6-22 15-11 17 10-15 10z"/>',[-.02,.19,.11,-.31,.08]),
 'tower-burst':F('prism','#ffe1a7','<path d="M77 56l8 20 21 5-19 7-5 21-10-18-21-4 17-10zm20 26 94-30m-100 36 151 3m-144 1 100 28"/><path d="M217 68l3-7 3 7 7 3-7 4-3 7-3-7-7-4z"/>',[.18,.21,-.24,.29,.23]),
 'otter-track':F('trace','#a8dbfd','<path d="M38 116q26-16 57 1t55-8m-85 15q22-8 49 0m17-18 18-5m11 8 12-7"/><ellipse cx="99" cy="119" rx="11" ry="3"/>',[.25,.06,.15,.22,.16]),
 'otter-cover':F('settle','#c3d9eb','<path d="M41 114q7-42 37-43 28 1 40 40L41 114zm12-12 20-19 25 5 10 14m-39 8 4-27m20 25-5-19"/>',[-.13,-.12,.24,.13,-.17]),
 'otter-return':F('sweep','#a8ebfa','<path d="M54 97q50-21 78 6-44-7-70 17m67-17 44-22m-35 24q20-7 43 0"/><circle cx="49" cy="113" r="4"/>',[-.09,.02,.29,-.45,-.19]),
 'otter-end':F('stamp','#96dffd','<path d="M194 40q-10 30 3 53m21-56q13 31-6 57m-30-8q32 14 56-2m-44 8 11 20 12-19m-26 18-20 10m53-11 25 10"/><ellipse cx="206" cy="123" rx="28" ry="4"/>',[.13,.24,-.32,.19,.09]),
 'kite-rapid':F('trace','#c7e8f5','<path d="M68 55Q114 29 180 53l-26 5m-43 4 62 3-18 11m-7-31 56 12m-95 25 59-4"/><path d="m153 48 18 4-12 5Z"/>',[.23,.17,-.13,.22,-.21],[303,.12,.38,.63]),
 'kite-draft':F('rise','#b0dce9','<path d="M51 110q-25-39 26-48 27 12-17 23 10-42 56-44m-38 66q48-29 21-54m-55 60 12-11"/><circle cx="113" cy="67" r="3"/>',[-.08,.24,-.24,-.23,.12],[509,.23,.63,.86]),
 'kite-dive':F('stamp','#c0d4fa','<path d="M46 45q75-33 121 3l67 61-20-8m-39-36 31 34m-25-18-6 22 24 10 17-13m-19 18 42-4"/><path d="m211 107 18-11-3 17"/>',[.33,.27,.30,.15,.16],[413,.18,.58,.72]),
 'kite-weaken':F('sweep','#a9badc','<path d="M157 111q-8-15 10-19 11-17 29 0 14-13 29 4 21-3 24 13l-92 2zm16 7h60m-48 10 14-6 11 6 15-8"/>',[.09,-.07,.19,-.37,-.11],[473,.27,.55,.80]),
 'lantern-touch':F('trace','#ffd69c','<path d="M71 93 116 75l31 14-33 3m21 1 16 16m-47-17 11 14m7-25 11-18m22 23 10 4"/><circle cx="135" cy="71" r="3"/>',[.20,.10,-.17,.24,.08],[337,.14,.41,.64]),
 'lantern-burning':F('lattice','#ffc07c','<path d="M154 123q45-36 78-18 23 14-12 24-51 5-49-12 2-8 23-9l11-17m22 31q13-16 8-31m-32 31q-13-18 0-26"/>',[.17,.06,.31,.04,-.10],[479,.24,.61,.83]),
 'lantern-reset':F('rise','#ffdda3','<path d="M60 74q19-34 33 5l-7 18H64zm5 30h27m-34 8q20 7 42 1M49 87q-10-12 4-20m46 1q14 8 2 19"/><path d="M80 65q-1-17 9-19"/>',[-.10,-.06,-.17,.17,.13],[533,.29,.67,.88]),
 'lantern-flash':F('fan','#ffcf92','<path d="M78 91 167 49l-8 18 74-17-28 21 42 6-50 11 50 12-55 6 20 12-53-20 5 14-85-15m57-17 37-8m7 25 33 9"/>',[.25,.15,-.14,-.22,.23],[439,.19,.46,.77]),
 'swa-feeler-a':F('trace','#d1baf6','<path d="M69 90q14-8 24 1l49-10 18 9 23-14 19 17m-80-4 6 12m45-17 6 13m-80-19 13 4"/>',[.15,.075,.05,.53,-.12],[353,.17,.44,.71]),
 'swa-rest-a':F('settle','#bcdadb','<path d="M31 116l13-23 18 12 1 22-32-11zm32 4 22-27 18 13-6 24-34-10m-15-2 4-16m29 23 8-23"/><path stroke-dasharray="3 4" d="M40 91q37-34 61 8"/>',[-.15,-.035,.27,-.17,.085],[487,.27,.60,.88]),
 'swa-up-a':F('sweep','#ccb1ef','<path d="M72 112q67 9 99-37 12-24-7-32-21 0-13 18 6 7 16 4m19 62q23-22 54-19m-33-10 29 5-14 16"/>',[.18,.14,-.24,.42,.06],[467,.18,.53,.79]),
 'swa-slow-a':F('lattice','#c4c3ee','<path d="M43 113 54 72l30-12 26 37-13 21m-45-32 52 5m-53 9 54 2m-34-35-11 46m29-48 10 45M195 120l-9-12 16 3 9-14 14 14"/>',[-.11,.05,.13,-.46,.15],[451,.29,.48,.76]),
 'beg-clear':F('sweep','#f7bacc','<path d="M69 110q-27-4-24-28 16-5 27 14m8 14q29-7 25-29-17 2-23 12M42 112q37 16 67-4m-50-5-15-8m57 6 12-8"/>',[-.06,.10,-.31,.13,-.16],[391,.20,.57,.75]),
 'beg-shield':F('settle','#d6b5d8','<path d="M79 121Q44 111 46 75q23-7 33 44 8-45 35-43 0 37-35 45zm-24-32 16 19m35-17-19 17"/><ellipse cx="79" cy="125" rx="28" ry="3"/>',[-.13,-.08,.21,-.12,.19],[497,.32,.59,.84]),
 'beg-mend':F('rise','#ffd2db','<path d="M78 123q1-39 4-62m-4 28-18-10m19 25 20-13m-17-25q-30-6-14-23 14-13 16 13 3-22 18-12 17 16-18 22"/><ellipse cx="80" cy="117" rx="23" ry="6"/>',[-.025,.22,-.19,.08,.24],[523,.26,.68,.91]),
 'beg-shed':F('fan','#f4c1cd','<path d="M80 91q42-26 83-14l55 19m-117 1q57-4 124 15m-92-26 8-14m11 27 18 12"/><circle cx="171" cy="78" r="3"/><circle cx="187" cy="81" r="2"/><circle cx="201" cy="86" r="3"/><circle cx="216" cy="90" r="2"/><circle cx="169" cy="94" r="3"/><circle cx="190" cy="98" r="4"/><circle cx="207" cy="101" r="2"/><circle cx="226" cy="109" r="4"/><circle cx="184" cy="115" r="2"/>',[.16,.12,-.22,-.25,.105],[427,.21,.51,.82])

,
 'rabbit-tip':F('trace','#f2d6bf','<path d="M53 123q18-26 39-5l2 5m1-5q16-28 37-10l4 7m42-5 14-14m9 18 13-14"/><ellipse class="echo" cx="140" cy="126" rx="19" ry="3"/>',[.28,.052,-.10,.31,-.13],[286,.12,.35,.66]),
 'rabbit-rest':F('settle','#d3cbe8','<path d="M53 114c9-29 47-36 68-6m-57 13q22-9 47 0m-33-34-7-20m18 19 9-21"/><circle class="echo" cx="125" cy="95" r="2"/><circle class="echo" cx="115" cy="77" r="3"/>',[-.072,-.065,.19,-.19,.14],[462,.26,.58,.83]),
 'rabbit-angle':F('sweep','#f4dfae','<path d="M49 120q17-45 42-20 4 8 12 6m-38 11 10-9m32-13q21-43 41-11l12 13"/><path class="echo" d="M176 121l17-14 18 12 13-16 16 15m-40 7 9-5m25 4 7-9"/>',[.23,.11,-.17,.54,.112],[374,.15,.44,.72]),
 'rabbit-poke':F('stamp','#efc6b2','<path d="M59 103Q118 12 229 102m-92-51 13-8m17 18 15-3m-57-11 14-13m58 46 15 2"/><path class="echo" d="M211 115q14-17 31 1m-42 6 9-7m36 4 13 3"/>',[.35,.31,-.24,-.20,-.18],[438,.18,.62,.77]),
 'ice-feathers':F('fan','#b2e8fb','<path d="M53 93 94 64l-12 24-28 9zm34 1 47-24-16 24-31 1zm30 9 52-16-12 14-40 5z"/><path class="echo" d="M146 114l50-16-11 21-39-3zm26 11 51-16-19 19z"/>',[.18,.21,-.30,.35,.20],[405,.21,.48,.81]),
 'ice-fall':F('settle','#c4e6ef','<path d="M181 46l23 10-18 49-18-7zm26 9 22 10-15 46-22-6zm23 9 22 8-7 47-24-7z"/><path class="echo" d="M170 122l24 7 29-1 25-5m-61 9 37 2 17-5"/>',[-.053,.071,.27,-.31,-.21],[528,.25,.60,.84]),
 'ice-wave':F('lattice','#d9effc','<path d="M85 116l13-30 13 26 13-18 14 21 13-35 15 33 16-17 18 18 14-36 19 38m-154 10 158-1"/><path class="echo" d="m105 129 13-14 11 11 19-12 18 15 17-13 13 9 13-11 12 11 17-11"/>',[.26,.32,-.12,.17,-.214],[556,.29,.64,.92]),
 'ice-quick':F('sweep','#c0eef7','<path d="M46 128q40-29 62-27l-6 8 16-5q13-3 41 1m-83 18 37-7 10-10-2 12m12 1 24-9"/><path class="echo" d="M167 116l23-3m8 4 21-5"/>',[.29,.075,.17,-.41,.182],[299,.13,.33,.63]),
 'hammer-brace':F('settle','#dacca7','<path d="M46 121l9-19h44l9 19-62 0zm14-21V86h36v14m-28-13V72h20v14m-51 40h82m-81 5h82"/>',[-.108,-.112,.32,-.08,.035],[534,.25,.62,.90]),
 'hammer-firm':F('trace','#e6ccad','<ellipse cx="83" cy="119" rx="26" ry="6"/><ellipse class="echo" cx="83" cy="119" rx="42" ry="10"/><path d="M71 108l3-19 12-4 9 10-3 13m5-19 7-5m-43 7-7-4"/>',[.22,.055,.20,.31,.03],[348,.18,.42,.73]),
 'hammer-return':F('sweep','#e3d8bf','<path d="M53 114q33-33 69-5m-61 10q22-18 51-8m-36-23 7 10 8-14m-32 30 10-6m35 3 10 5"/><path class="echo" d="M64 123l18-5 21 3"/>',[-.16,-.044,.22,-.54,.17],[477,.27,.52,.81]),
 'hammer-deep':F('stamp','#efd6ad','<path d="M70 45h44l-7 29-39-2zm9 33 3 34m13-34-1 31m-32-32 6 7m46-6-5 10m74 29 33-13 30 15"/><path class="echo" d="m199 116 10-12 13 11m10 2 17 4"/>',[.27,.22,-.34,.10,-.22],[559,.31,.66,.83]),
 'lb-quick-a':F('trace','#fbecac','<path d="M67 93l71-11m-45 17 83-12m-9 6 33-5m-9-6 12-3m23 2 18-4"/><path class="echo" d="m226 81 6-7 4 7-7 5z"/>',[.16,.059,-.11,.46,-.20],[270,.09,.32,.59]),
 'lb-listen-a':F('rise','#f9e4b2','<path d="M59 96q18-23 43 0-24 14-43 0zm-10-13q28-26 63-2m-49 25 35 0"/><path class="echo" d="M78 55l0 12m14-12v12m-34 45 12 9m17-8 12 9"/>',[-.035,.16,-.31,-.20,.114],[511,.27,.67,.87]),
 'lb-long-a':F('prism','#f7eda9','<path d="M63 104q48-51 119-32l53 16m-155 25q54-30 109-22l29 10m-64-29 33 5m13 29 26-6 17 3"/><path class="echo" d="M125 85l9-15 12 11-9 10z"/>',[.23,.24,-.27,.25,-.149],[532,.22,.64,.91]),
 'lb-off-a':F('sweep','#ffeec8','<path d="M58 84Q132 39 172 80l31 25-11-19m-84-9 31-9m-14 22q24-11 50-1m28 14 22 11"/><path class="echo" d="M212 114l14-1 8 8m7-10 11 8"/>',[.175,.10,.11,-.55,-.139],[386,.17,.52,.74])
};
export const skillKeys=Object.freeze(Object.keys(shapes));
export function signatureFor(id){return Object.hasOwn(shapes,id)?shapes[id]:null;}
export function skillHold(id){const t=signatureFor(id)?.timing;return t?Math.min(420,t[0]-40):230;}
function svg(body,side){
 return '<svg aria-hidden="true" viewBox="0 0 320 150" preserveAspectRatio="none"><g'+(side==='foe'?' transform="translate(320 0) scale(-1 1)"':'')+'>'+body+'</g></svg>';
}
export function castPresentation(event,{reduced=false,rig,gesture,paint}={}){
 const slot=signatureFor(event.skill),direction=event.side==='foe'?-1:1;
 const ready=!reduced&&event.cue&&rig?.(event.cue)===true;
 if(!ready&&!reduced){
  if(slot){
   const t=slot.gesture, [span,a,b,c]=slot.timing??[430,.22,.52,.73];
   gesture?.('bespoke',direction,{span,part:slot.timing?/leaf|stem|root|front|paw|head|core|tower|shell|wing|crest|tail|petal/i:/leaf|stem|root|front|paw|head|core|tower|shell/i,bias:.14,
    k:[[0,0,0,0,0,0],[a,...t.map(v=>-v*.32)],[b,...t],[c,...t.map(v=>v*.37)],[1,0,0,0,0,0]]});
  }else gesture?.(event.category==='status'?'guard':event.category==='special'?'skill':'strike',direction,null);
 }
 if(slot)paint?.(slot.phase,slot.color,svg(slot.svg,event.side),slot.timing?.[0]??390);
 return {usedRig:!!ready,signature:!!slot};
}
export function outcomePresentation(e,casts,stageDelta=0){
 const s=e.side, other=s==='player'?'foe':'player', own=casts[s], enemy=casts[other];
 const kind=e.kind;
 const wind=(kind==='focus-ready'||kind==='focus-spent')&&e.key==='wind-read'&&casts.last?.side===s;
 const from=kind==='damage'&&signatureFor(e.cause)&&(enemy?.skill===e.cause||own?.skill===e.cause)?e.cause:
  kind==='damage'?null:kind==='miss'&&own?.skill===e.skill?e.skill:e.cause==='ration'?null:casts.last?.skill;
 if(!signatureFor(from))return null;
 const art={
  damage:from==='hammer-return'?'<path d="M48 102q28-24 55 0m-62 8q33-28 71 0m-61 8q24-19 49 0M60 124h25"/>':
   from==='hammer-deep'?'<path d="M76 107l-22-14m22 14 34-12m-34 12 34 15m-34-15-28 18m28-18 2-25m-2 25 2 26"/>':
   '<path d="M76 94l-15-10m18 6 6-14m-2 18 17-5m-17 9 12 9m-18-8-10 13"/>',
  'counter-failed':from==='hammer-return'?'<path stroke-dasharray="4 4" d="M55 109q20-22 34 0m-12-24 0-10"/>':null,
  'focus-ready':wind&&from==='lb-listen-a'?'<path d="M48 92q25-24 53-2m-43 9q19-14 33-2m-16-28v-8m11 10 4-7"/>':null,
  'focus-spent':wind&&from==='lb-long-a'?'<path d="M52 106q62-59 121-34m-105 31q53-28 95-19m-101 29 17-2"/>':null,
  miss:'<path stroke-dasharray="4 5" d="M53 90q25-16 51-2"/>',
  ailment:e.status==='sleep'&&from==='rabbit-rest'?'<path d="M56 94q21 18 41-3m-32 12-4 6m15-3v7m10-9 5 5"/><path d="M89 77l11-2-9 13 13-2"/>':
   '<circle cx="70" cy="99" r="4"/><circle cx="84" cy="107" r="4"/><circle cx="93" cy="94" r="3"/>',
  guard:'<path d="M55 111q-5-28 23-36 24 9 24 35l-24 12z"/>',
  stage:stageDelta<0?'<path d="M56 91l8 10 8-10m5-9 8 10 8-10"/>':stageDelta>0?'<path d="M56 101l8-10 8 10m5-9 8-10 8 10"/>':'<path d="M56 97h37"/>',
  'bench-cleanse':'<path d="M48 115l10-11 10 11-10 9zm39 4 10-11 10 11-10 9zm-25-20 10-4 6 4m-1 0-3 7"/>',
  'category-screen':'<path d="M55 103l10-23 15-9 15 10 9 24-24 13zm13-9 23 5m-23 3 20 5"/>',
  recover:e.cause==='cleanse'?'<path d="M51 105q24-19 49-5m-37-5 7-11m17 15 9-13m-39 20 6 7m15-9 8 8"/>':null,
  heal:'<path d="M76 79v26m-13-13h26"/><circle cx="76" cy="92" r="19"/>'
 }[kind];
 if(!art||((kind==='damage'||kind==='heal')&&!(e.value>0)))return null;
 return {markup:svg(art,s),phase:kind,color:kind==='ailment'?(e.status==='burn'?'#ffad76':e.status==='sleep'&&from==='rabbit-rest'?'#cfc0ee':'#d59bf1'):signatureFor(from).color};
}

