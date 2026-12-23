'use strict';
/*! Original fan-made encounter scenery and field notes (not canon lore). */
(()=>{
 const story={
  ford:{intro:'你踩上湿滑的溪石，溪岩獭抱着一颗青石浮了上来。水面上的泡沫往里收时，离石沿远一点。',lore:'溪岩獭把会响的石头留在浅滩，水流一撞便像敲铃。你离开时，它把刚才挡过你的青石也放了进去。'},
  ridge:{intro:'山脊的芒草齐刷刷倒向谷口，松翼纸鸢却逆风盘旋。它合翼时能挡住阵风，翅尖一收就要俯冲。',lore:'松翼纸鸢不会叼走断枝，只把它们摆进风能吹到的缝里。干枝吹响就是顺风，够小一只纸鸢从峡口飞出去。'},
  kiln:{intro:'走到最后一盏陶灯，石阶自己亮了起来。赤盏灯灵把火缩回壳内，不是熄火，而是在准备喷发。',lore:'赤盏灯灵最擅长照亮脚下，而不是让人从远处看见。它把剩下的一点火分给下一段石阶，才慢慢挪回原位。'}
 };
 const aliases={'forest-stream':'ford','wind-ridge':'ridge','lantern-wood':'kiln'};
 for(const [a,id] of Object.entries(aliases))story[a]=story[id];
 const fx={
  ford:'<path class="wf-flow" d="M291 282q25-4 74 0m14-20q29-4 57 0m-26 38q52-7 114 0m-65-57q32-4 66-2m10 36q32-3 57 1" fill="none" stroke="#c8e0bb" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="16 15 28 19"/>',
  ridge:'<g class="wf-breeze" fill="none" stroke="#d4ead6" stroke-width="1.18" stroke-linecap="round"><path stroke-dasharray="38 27 22" d="M287 117q87-17 173 3t173-7m-326 14q76-11 156 14t129-7m-39-30q53 10 90-7"/></g>',
  kiln:'<g class="wf-embers" fill="#ffe3a8"><circle cx="302" cy="231" r="1.2"/><circle cx="325" cy="239" r="1"/><circle cx="544" cy="193" r="1.1"/><circle cx="583" cy="230" r="1.3"/><circle cx="643" cy="225" r="1.1"/><circle cx="626" cy="234" r=".9"/><circle cx="718" cy="251" r="1.1"/></g>'
 };
 const paint=(id)=>{id=aliases[id]||id;if(!Object.prototype.hasOwnProperty.call(fx,id))return '';
  return '<div class="field-art wild-field" data-wild="'+id+'" aria-hidden="true"><img alt="" draggable="false" src="./wild-field/'+id+'.webp" width="1080" height="432" decoding="async"><svg class="wild-field-fx" viewBox="0 0 900 360" preserveAspectRatio="xMidYMid slice">'+fx[id]+'</svg></div>';
 };
 window.WildField={paint,story};
})();
