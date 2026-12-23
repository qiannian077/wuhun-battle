/* Signed WhiteTiger rig, reproduced as four additive silhouettes, not an inspection clip. */
const eased=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const ramp=(t,a,b)=>eased((t-a)/(b-a));
const hold=(t,a,b,c,d)=>ramp(t,a,b)*(1-ramp(t,c,d));
const sway=(t,a,b)=>{let x=(t-a)/(b-a);return x>0&&x<1?Math.sin(Math.PI*x)**2:0;};
const front=(bend,side,lead,lo=1)=>{
 bend('front.scapula.'+side,.12*lead,0,.08*lead);
 bend('front.upper.'+side,.65*lead,.13*lead,.10*lead);
 bend('front.forearm.'+side,-.50*lead,.03*lead,-.10*lead);
 bend('front.palm.'+side,.12*lead,.06*lead,0);
 bend('front.digits.'+side,.18*lead*lo,0,0);
};
export const tigerMeta=Object.freeze({
 'trail-claw':{label:'寻迹爪',ms:438,story:'右掌伸探，鼻侧跟进，尾梢抵消换重。'},
 bellow:{label:'断势吼',ms:488,story:'前足不跳，肩胸先稳，颈抬、下颌张合再合颌。'},
 'hunt-pounce':{label:'追踪跃扑',ms:555,story:'先伏低压后腿，双掌分相腾空，右掌先落再收重心。'},
 crouch:{label:'沉身换步',ms:488,story:'上半身沉稳侧偏，左掌踏出半步再把重心收回来。'}
});
export const tiger={
 'trail-claw':({t,bend,kick})=>{
  const probe=hold(t,.02,.24,.50,.82),follow=hold(t,.15,.4,.57,.86),rebound=sway(t,.46,.95);
  front(bend,'R',probe);bend('front.scapula.L',-.09*follow,0,-.08*follow);
  bend('neck',.12*follow,.26*follow,.085*follow);bend('skull',-.08*probe,.12*follow,0);
  bend('tail0',0,-.22*follow,.12*rebound);bend('tail1',0,-.12*rebound,.12*follow);
  kick(.125*follow,.024*probe,0,.036*follow,-.06*follow);
 },
 bellow:({t,bend,kick})=>{
  const brace=hold(t,.015,.24,.67,1),open=hold(t,.17,.41,.57,.82),c=sway(t,.40,.86);
  bend('ribcage',-.12*brace,0,0);
  bend('neck',-.23*open,0,-.04*brace);bend('skull',-.32*open,.06*c,0);
  bend('jaw',.64*open+.11*c,0,.04*c);bend(['ear.L','ear.R'],-.19*c,0,0);
  bend('tail0',0,.12*brace,0);bend('tail1',0,.20*c,0);
  bend('front.scapula.L',.03*brace,0,0);bend('front.scapula.R',.03*brace,0,0);
  kick(-.034*brace,.032*brace,0,0,.035*c);
 },
 'hunt-pounce':({t,bend,kick})=>{
  const load=hold(t,.01,.18,.24,.37),air=hold(t,.26,.42,.54,.75),lead=hold(t,.29,.48,.59,.73),follow=hold(t,.34,.51,.67,.82),land=sway(t,.59,.92);
  bend('ribcage',.19*load-.12*lead+.10*land,0,0);
  bend(['hind.thigh.L','hind.thigh.R'],.34*load-.18*air,0,0);
  bend(['hind.shin.L','hind.shin.R'],-.37*load+.17*air,0,0);
  bend(['hind.pastern.L','hind.pastern.R'],.16*load,0,0);
  front(bend,'R',.82*lead-.19*load);front(bend,'L',.70*follow-.15*load);
  bend('tail0',.12*load,-.14*air,.27*air);bend('tail1',.08*air,.12*land,.17*air);
  bend('neck',.07*load-.11*air,0,0);bend('jaw',.22*lead,0,0);
  kick(.295*air+.077*land,.19*air-.049*load-.032*land,0,.17*air,-.11*lead);
 },
 crouch:({t,bend,kick})=>{
  const low=hold(t,.04,.29,.62,.96),left=hold(t,.16,.38,.57,.81),bias=sway(t,.24,.79);
  bend('ribcage',.14*low,.08*left,-.13*left);
  bend('neck',.12*low,-.13*left,.05*left);bend('skull',-.15*low,.05*left,0);
  front(bend,'L',.62*left);front(bend,'R',-.22*low);
  bend('hind.thigh.L',.19*low,0,-.06*low);bend('hind.shin.L',-.31*low,0,0);
  bend('hind.thigh.R',.18*low,0,.09*left);bend('hind.shin.R',-.28*low,0,0);
  bend('tail0',0,.24*low,-.16*bias);bend('tail1',.07*left,.11*left,-.12*low);
  kick(-.061*left,-.095*low,-.026*bias,-.12*left,.095*left);
 }
};
