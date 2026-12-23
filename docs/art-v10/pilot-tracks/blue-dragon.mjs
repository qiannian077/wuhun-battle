const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const between=(t,a,b)=>smooth((t-a)/(b-a));
const gesture=(t,a,b,c,d)=>between(t,a,b)*(1-between(t,c,d));
const weight=(t,a,b)=>gesture(t,a,(a+b)*.5,(a+b)*.5,b);
const tail=['Balance.00','Balance.01','Balance.02','Balance.03','Balance.04','Balance.05','Balance.06','Balance.07','Balance.08','Balance.09','Balance.10','Balance.11'];
const traceTail=(t,bend,a,b,sx=0,sy=0,sz=0)=>{
  for(let i=0;i<tail.length;i++){const v=weight(t,a+i*.013,b+i*.013);bend(tail[i],sx*v,sy*v,sz*v);}
};
export const blueDragonMeta={
 'bd-surface-chime':{label:'沿壁试电',ms:490,story:'前掌推出贴地探线，头颈同侧伸探；尾端从前向后做小幅延迟平衡。'},
 'bd-still-pole':{label:'立足接地',ms:462,story:'前后腿宽下稳站，翼肘压低，尾巴先停止；头和下颌后收，不用泛用抖动解释护势。'},
 'bd-reverse-current':{label:'逆鳞短闪',ms:486,story:'收一侧翼而另一侧翼腕掀开，头颈横带，末端三根翼指错相弹回。'},
 'bd-thunder-hop':{label:'跳弧落雷',ms:615,story:'低肩与后胯蓄重、双翼先展开，前躯跳离后分先后落掌，再以尾节收平。'}
};
function foreleg(b,s,n,x=0){
 b('Fore.'+s+' humerus',.22*n,.05*x,.045*x);
 b('Fore.'+s+' radius',-.35*n,-.04*x,.025*x);
 b('Fore.'+s+' pad',.15*n,0,0);
}
function hindleg(b,s,n,x=0){
 b('Hind.'+s+' humerus',.20*n,-.075*x,0);
 b('Hind.'+s+' radius',-.27*n,.055*x,0);
 b('Hind.'+s+' pad',.12*n,0,0);
}
export const blueDragon={
 'bd-surface-chime':({t,bend,shift,kick})=>{
  const probe=gesture(t,.01,.28,.51,.84),reach=gesture(t,.15,.43,.55,.86),returning=weight(t,.57,.94);
  const side=.66, s=probe*.08;
  foreleg(bend,'L',.70*probe,-.6*probe);foreleg(bend,'R',-.16*reach,.03*reach);
  bend('Chest',.05*reach,.11*probe,-.055*probe);
  bend('Neck',.16*reach,-.13*reach,.03*returning);bend('Cranium',-.05*probe,.10*reach,0);bend('Jaw',.17*reach,0,0);
  bend('L wing bone',0,-s,.04*reach);bend('R wing bone',0,.12*reach,-.02*probe);
  traceTail(t,bend,.21,.76,-.012,.017*side,-.028);
  kick(.082*reach,.015*probe,0,.043*reach,-.027*probe);
 },
 'bd-still-pole':({t,bend,shift,kick})=>{
  const plant=gesture(t,.04,.26,.63,.88),lock=gesture(t,.20,.43,.57,.84),breath=weight(t,.30,.73);
  bend('Chest',.075*plant,0,0);bend('Croup',-.055*plant,0,0);
  bend('Neck',.13*plant,0,0);bend('Cranium',-.065*lock,0,0);bend('Jaw',.05*breath,0,0);
  bend('L wing bone',-.12*lock,-.13*plant,-.045*plant);bend('R wing bone',-.12*lock,.13*plant,.045*plant);
  bend('L wing forearm',-.08*lock,-.12*plant,0);bend('R wing forearm',-.08*lock,.12*plant,0);
  for(let i=0;i<tail.length;i++){const q=(1-i/17)*plant;bend(tail[i],.018*q,0,.021*q);}
  // Subtle root settling avoids visibly floating/clipping padded feet in the brace posture.
  kick(0,-.016*plant,0,0,0);
 },
 'bd-reverse-current':({t,bend,shift,kick})=>{
  const gather=gesture(t,.01,.19,.28,.48),flash=gesture(t,.23,.37,.56,.85),follow=gesture(t,.33,.47,.62,.91);
  bend('Chest',-.04*gather,-.14*flash,.055*gather);bend('Neck',.14*gather,-.25*flash,-.07*follow);
  bend('Cranium',.07*gather,-.20*flash,.10*follow);bend('Jaw',.23*flash,0,0);
  bend('L wing bone',.14*gather,-.26*gather,-.12*flash);bend('L wing forearm',-.10*gather,-.14*gather,0);
  bend('R wing bone',-.21*flash,.11*flash,.13*follow);bend('R wing forearm',.28*flash,-.09*gather,.08*follow);
  for(let i=1;i<=3;i++){
    const y=weight(t,.275+i*.037,.717+i*.023);bend('R digit '+i,.035*y,.095*y,0);bend('R digit '+i+' distal',.067*y,.032*y,0);
  }
  traceTail(t,bend,.25,.81,.009,.021,.023);
  kick(.047*flash-.06*gather,.016*flash,0,-.082*flash,.04*follow);
 },
 'bd-thunder-hop':({t,bend,shift,kick})=>{
  const weightDown=gesture(t,.01,.17,.27,.37),launch=gesture(t,.18,.36,.56,.81),left=gesture(t,.23,.40,.55,.69),right=gesture(t,.27,.46,.63,.76),damp=weight(t,.61,.94);
  bend('Chest',.09*weightDown-.13*launch+.08*damp,0,.03*damp);
  bend('Croup',-.13*weightDown+.16*launch,0,0);
  bend('Neck',-.10*launch+.13*damp,0,0);bend('Cranium',.18*launch-.09*damp,0,0);bend('Jaw',.26*right,0,0);
  foreleg(bend,'L',1.16*left-.44*weightDown);foreleg(bend,'R',1.18*right-.43*weightDown);
  hindleg(bend,'L',.72*launch+.48*weightDown);hindleg(bend,'R',.81*right+.43*weightDown);
  bend('L wing bone',-.23*launch,-.12*left,.04*damp);bend('R wing bone',-.23*launch,.10*right,-.04*damp);
  bend('L wing forearm',.13*damp,.10*left,0);bend('R wing forearm',.15*damp,-.12*right,0);
  traceTail(t,bend,.22,.795,-.024,0,.012);
  kick(.107*left+.055*damp,.114*launch-.026*weightDown,0,.022*right,-.037*damp);
 }
};
