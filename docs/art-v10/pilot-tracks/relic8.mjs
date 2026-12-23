// Final Wave8: display-only timing. Names are original V9 event keys, not
// instructions to build, handle, launch or simulate a real weapon.
const C=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const P=(t,a,m,b)=>t<m?C((t-a)/(m-a)):C((b-t)/(b-m));
const H=(t,a,c,d,b)=>C((t-a)/(c-a))*(1-C((t-d)/(b-d)));
const stamp=i=>'Brittle stamp segment '+i;
const tag=i=>'Floating seal piece '+i;
const crescent=i=>'Independent invisible display pivot '+i;
const echo=i=>'Detached lunar echo hinge '+i;
const leaf=['Left long leaf display rotation','Right short leaf display rotation'];
const coil=i=>'Coiled carved name band '+i;
const loops='Paired spring-clay loops pressed together';
const attached=['Dark hollow bracket connective 0','Dark hollow bracket connective 1'];
function displayCollar(bend,shift,y){
 // The open loops and their two fitted curved collars form one actual
 // display assembly. Turn around the existing upright anchor. Their
 // relative contact does not slip and the stone foot is not animated.
 const x=-.027;
 bend(loops,0,y,0);
 bend(attached,0,y,0);
 shift(attached,x*(1-Math.cos(y)),0,x*Math.sin(y));
}
function seal(bend,shift,i,x,y,z,look,ripple=0){
 bend(stamp(i),.084*ripple,look,.112*ripple);shift(stamp(i),x,y,z);
}
function coin(bend,shift,i,spread,phase){
 bend(tag(i),.098*phase,0,(i===0?1:-1)*.144*phase);
 shift(tag(i),(i===0?-1:1)*.035*spread,.052*phase,-.102*spread);
}
function moon(bend,shift,i,x,y,z,pitch,yaw,turn,trace){
 bend(crescent(i),pitch,yaw,turn);
 shift(crescent(i),(i===0?-1:1)*x,y,z);
 bend(echo(i),.044*trace,.082*trace,(i===0?-1:1)*.056*trace);
 shift(echo(i),0,.026*trace,-.081*Math.abs(trace));
}
function fossil(bend,shift,i,x,y,z,pitch,turn){
 bend(coil(i),pitch,0,turn);shift(coil(i),x,y,z);
}

export const relic8Poses={
 'spear': {
  'spear-tap':({t,bend,shift})=>{
   for(let i=0;i<4;i++){
    const v=P(t-i*.071,0,.254,.703);
    seal(bend,shift,i,-.018*v,.034*v,.11*v,.24*v,(-1)**i*v);
   }
   const q=P(t,.285,.54,1);coin(bend,shift,0,.73*q,q);
  },
  'spear-stay':({t,bend,shift})=>{
   const scaffold=H(t,0,.221,.543,.894);
   const late=P(t,.354,.612,1);
   seal(bend,shift,0,-.057*scaffold,0,.038*scaffold,-.18*scaffold,-.53*scaffold);
   seal(bend,shift,1,-.034*scaffold,.049*scaffold,.072*scaffold,.156*scaffold,.49*scaffold);
   seal(bend,shift,2,.032*scaffold,.075*scaffold,.088*scaffold,-.27*scaffold,-.56*scaffold);
   seal(bend,shift,3,.02*scaffold,.135*scaffold,.117*scaffold,.32*scaffold,.71*scaffold);
   coin(bend,shift,1,late,.49*late);
  },
  'spear-hole':({t,bend,shift})=>{
   for(let i=0;i<4;i++){
    const t0=t-i*.052,a=P(t0,0,.204,.425),b=P(t0,.193,.448,.826);
    seal(bend,shift,i,.048*(i-1.4)*b,.081*b*Math.max(0,i-1),.106*a+.155*b,.284*a-.35*b,.77*b-.25*a);
   }
   const p=P(t,.404,.636,1);coin(bend,shift,0,p,-.68*p);coin(bend,shift,1,.74*p,.82*p);
  },
  'spear-butt':({t,bend,shift})=>{
   for(let i=3;i>=0;i--){
    const v=t-(3-i)*.049,a=H(v,0,.215,.373,.777);
    seal(bend,shift,i,(.045*i-.075)*a,.041*a*i,.121*a,-.309*a,(.44-.31*i)*a);
   }
   const q=P(t,0,.224,.703),r=P(t,.195,.457,1);coin(bend,shift,0,.83*q,.76*r);coin(bend,shift,1,.93*r,-.54*q);
  }
 },
 'moonblade': {
  'moon-release':({t,bend,shift})=>{
   const a=P(t,0,.259,.72),b=P(t,.235,.544,.91);
   moon(bend,shift,0,.13*a,.042*a,.079*a,-.055*a,.355*a,.239*a,.79*b);
   moon(bend,shift,1,.052*b,.062*b,-.077*b,.084*b,-.158*b,-.061*b,.72*b);
  },
  'moon-countercircle':({t,bend,shift})=>{
   const a=H(t,0,.22,.50,.914),b=H(t,.082,.31,.511,.95),w=P(t,.42,.673,1);
   moon(bend,shift,0,.081*a,.022*a,-.093*a,.076*a,-.372*a,-.183*a,-.84*w);
   moon(bend,shift,1,.15*b,.029*b,.112*b,-.044*b,.382*b,.166*b,.93*w);
  },
  'moon-catch':({t,bend,shift})=>{
   const a=H(t,0,.211,.512,.901),b=P(t,.287,.568,.95),trace=P(t,.52,.762,1);
   moon(bend,shift,0,.101*a,-.098*a,-.091*a,.107*a,-.249*a,.164*a,.93*trace);
   moon(bend,shift,1,.07*b,.167*b,.099*b,-.09*b,.271*b,-.207*b,-.95*trace);
  },
  'moon-wheel':({t,bend,shift})=>{
   const a=P(t,0,.22,.485),b=P(t,.191,.501,.892),c=P(t,.624,.81,1);
   moon(bend,shift,0,.06*(a+b),.061*a-.052*b,.077*a-.058*b,.075*a-.081*b,-.211*a+.413*b,.075*b,.84*c);
   moon(bend,shift,1,.039*a+.071*b,-.071*a+.038*b,-.122*a+.082*b,-.075*a+.061*b,.239*a-.378*b,-.066*b,.68*c);
  }
 },
 'light-bow': {
  'bow-quick':({t,bend})=>{
   const a=P(t,0,.255,.589),b=P(t,.237,.514,.914);
   bend(leaf[0],.057*a,.43*a,.212*a);bend(leaf[1],-.068*b,-.274*b,-.10*b);
  },
  'bow-listen':({t,bend})=>{
   const pose=H(t,0,.257,.542,.927),late=P(t,.488,.728,1);
   bend(leaf[0],-.125*pose,.271*pose-.061*late,.239*pose);
   bend(leaf[1],.092*pose,-.408*pose+.095*late,-.285*pose);
  },
  'bow-true':({t,bend})=>{
   const right=H(t,0,.218,.327,.648),left=P(t,.178,.439,.839),settle=P(t,.531,.729,1);
   bend(leaf[0],.161*left,.479*left-.103*settle,.171*left);
   bend(leaf[1],-.129*right,-.498*right+.137*settle,-.142*right-.104*settle);
  },
  'bow-off':({t,bend})=>{
   const left=P(t,0,.275,.633),right=P(t,.191,.477,.933),rest=P(t,.612,.822,1);
   bend(leaf[0],-.169*left,-.404*left+.148*rest,.219*left);
   bend(leaf[1],.158*right,.357*right-.124*rest,-.187*right);
  }
 },
 'snake-spear': {
  'snake-spear-jab':({t,bend,shift})=>{
   const a=P(t,0,.255,.652),b=P(t,.118,.405,.822),c=P(t,.261,.553,1);
   fossil(bend,shift,0,-.083*a,.045*a,.129*a,-.25*a,.18*a);
   fossil(bend,shift,1,.018*b,.088*b,.133*b,-.158*b,-.21*b);
   fossil(bend,shift,2,.067*c,-.041*c,.151*c,.083*c,.29*c);
  },
  'snake-spear-end':({t,bend,shift})=>{
   const a=H(t,0,.231,.466,.893),b=P(t,.209,.456,1);
   fossil(bend,shift,0,-.097*a,.102*a,.113*a,.089*a,-.22*a);
   fossil(bend,shift,1,.017*b,-.014*b,.192*b,-.147*b,.14*b);
   fossil(bend,shift,2,.12*a,.037*a,.09*a,-.21*a,.32*a);
  },
  'snake-spear-bend':({t,bend,shift})=>{
   const a=P(t,0,.243,.635),b=P(t,.131,.451,.813),c=P(t,.421,.689,1);
   fossil(bend,shift,1,.051*a,.076*a,.155*a,.27*a,-.31*a);
   fossil(bend,shift,0,-.094*b,-.059*b,.119*b,-.307*b,.239*b);
   fossil(bend,shift,2,.098*c,.121*c,.135*c,.22*c,.23*c);
  },
  'snake-spear-drag':({t,bend,shift})=>{
   const right=P(t,0,.215,.625),mid=P(t,.14,.435,.851),left=P(t,.285,.577,1);
   fossil(bend,shift,2,.112*right,.094*right,.144*right,-.257*right,.316*right);
   fossil(bend,shift,1,-.023*mid,.087*mid,.168*mid,.175*mid,-.24*mid);
   fossil(bend,shift,0,-.066*left,-.062*left,.127*left,-.287*left,-.219*left);
  }
 },
 'snake-wand': {
  'swand-tenon':({t,bend,shift})=>{
   const off=P(t,0,.25,.565),after=P(t,.415,.631,1);
   displayCollar(bend,shift,.412*off-.155*after);
  },
  'swand-still':({t,bend,shift})=>{
   const pause=H(t,0,.25,.56,.911),re=P(t,.57,.75,1);
   displayCollar(bend,shift,-.485*pause+.102*re);
  },
  'swand-lift':({t,bend,shift})=>{
   const a=H(t,0,.247,.348,.491),b=P(t,.26,.508,.889),r=P(t,.534,.744,1);
   displayCollar(bend,shift,.192*a+.504*b-.14*r);
  },
  'swand-side':({t,bend,shift})=>{
   const a=P(t,0,.202,.52),b=P(t,.193,.497,.827),ret=P(t,.565,.775,1);
   displayCollar(bend,shift,-.308*a+.436*b-.102*ret);
  }
 }
};
const metadata={
 spear:{
  'spear-tap':['枪缨试隙',475,'四段陶印各转一点，左小币慢半拍。'],
  'spear-stay':['静步立枪',543,'上层印先错开，下两段较早停，展架一直不动。'],
  'spear-hole':['循眼递锋',582,'断印在不同景深依次显出，不拼成一根连续物。'],
  'spear-butt':['倒攥卸劲',520,'从上到下逆序显纹，双币各守自己的悬位。']},
 moonblade:{
  'moon-release':['放出半弧',485,'厚长弧先让出观赏角，另一片薄边到后面才转。'],
  'moon-countercircle':['反圆封匣',536,'两道月相分别偏向反面，薄边从原来的空隙回去。'],
  'moon-catch':['迟接双刃',602,'左弧先停、右弧晚抬，两层薄边一直在背后。'],
  'moon-wheel':['月脊敲击',497,'左、右厚月相绕各自展心慢慢换光面。']},
 'light-bow':{
  'bow-quick':['短弦响',473,'长羽先转一个小角，右边短羽慢一拍跟。'],
  'bow-listen':['听风持满',543,'两枚真羽相向斜摆又停，低台与垫座不动。'],
  'bow-true':['顺风长射',580,'短羽先换去侧面，长羽随后显出刻面，二者各自归位。'],
  'bow-off':['舍弦侧拨',526,'左羽退回背光，右羽转出另一道反向剪影。']},
 'snake-spear':{
  'snake-spear-jab':['弯刃单递',470,'三块独立化石先从左方显示开环内壁。'],
  'snake-spear-end':['勾柄导劲',529,'左、右两圈先展并稳住，中央圈仍留真实空档。'],
  'snake-spear-bend':['反曲后刺',594,'中圈先露背，再让两侧从不同高度慢慢压回。'],
  'snake-spear-drag':['反钩收柄',547,'右圈到左圈依次回原挂位，固定木底座不偏。']},
 'snake-wand':{
  'swand-tenon':['折杖藏钩',481,'陶双圈绕展轴侧转，回程轻轻越过中线。'],
  'swand-still':['静杖顶地',540,'两枚陶圈保持另一角度一拍，底托不动。'],
  'swand-lift':['钩头起落',577,'换到能看见环孔的角度，稍停后回原陶座。'],
  'swand-side':['借力借声',557,'沿独立展轴两次换面，两个陶圈始终连着原架。']}
};
export const relic8Meta=Object.fromEntries(Object.entries(metadata).map(([id,list])=>[id,
 Object.fromEntries(Object.entries(list).map(([m,[label,ms,story]])=>[m,{label,ms,story}]))]));
