// Four signature poses per spirit; all assets are fictional non-functional display objects.
const S=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const P=(t,a,i,b)=>t<i?S((t-a)/(i-a)):S((b-t)/(b-i));
const H=(t,a,c,d,b)=>S((t-a)/(c-a))*(1-S((t-d)/(b-d)));
const seat='Gem and open bearing frame travel group';
const qmul=([a,b,c,d],[x,y,z,w])=>[d*x+a*w+b*z-c*y,d*y-a*z+b*w+c*x,d*z+a*y-b*x+c*w,d*w-a*x-b*y-c*z];
const qi=([a,b,c,d])=>[-a,-b,-c,d];
const unit=p=>{const m=Math.hypot(...p)||1;return p.map(x=>x/m);};
const qa=(a,r)=>[...unit(a).map(x=>x*Math.sin(r/2)),Math.cos(r/2)];
const qe=(x,y,z)=>qmul(qmul(qa([1,0,0],x),qa([0,1,0],y)),qa([0,0,1],z));
function euler(q){
 const [x,y,z,w]=unit(q),m13=2*(x*z+w*y);
 return [Math.atan2(2*(w*x-y*z),1-2*(x*x+y*y)),Math.asin(Math.max(-1,Math.min(1,m13))),Math.atan2(2*(z*w-x*y),1-2*(y*y+z*z))];
}
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
const spin=(q,v)=>qmul(qmul(q,[...v,0]),qi(q)).slice(0,3);
// Exact signed mobile clip rest data: the 15 petal bones are siblings, not
// children of the disk bone. Apply crown motion coherently at every real root.
const stalk = [["Root to disk stalk 3",[-0.01500001,0.67799997,-0.025],[-0.01313905,-0.18447712,-0.18447714,0.9652791]],["Root to disk stalk 4",[0.07800004,0.9180001,-0.014],[-0.04476506,-0.16609512,-0.16609514,0.9709897]],["Root to disk stalk 5",[0.16299994,1.15499997,-0.022],[0.04102139,-0.0756311,-0.0756311,0.99341691]],["Tilt plane at raised crown",[0.19399996,1.36699998,-0.00199993],[0.34586167,-0.54386377,-0.54386485,0.53740311]],["Ray petal root 00",[-0.12288053,1.38747096,0.18854827],[-0.37278813,0.58785468,0.58785474,0.41216823]],["Ray petal root 01",[-0.08865917,1.52855051,0.15636957],[-0.15864158,0.50609493,0.50609499,0.68012398]],["Ray petal root 02",[-0.01043268,1.62272346,0.12291167],[-0.03624584,0.36273026,0.36273026,0.85763615]],["Ray petal root 03",[0.11852574,1.69897616,0.08162837],[0.02047588,0.13681023,0.13681024,0.98089075]],["Ray petal root 04",[0.23067321,1.7222532,0.05328503],[-0.00171742,-0.03556561,-0.03556562,0.99873286]],["Ray petal root 05",[0.38807666,1.68105853,0.02647658],[-0.10420934,-0.24754991,-0.24754991,0.93090194]],["Ray petal root 06",[0.47875056,1.59095013,0.02269091],[-0.22654176,-0.37556326,-0.37556329,0.81644553]],["Ray petal root 07",[0.53095651,1.45291722,0.03564186],[-0.4046745,-0.47196212,-0.47196215,0.62509364]],["Ray petal root 08",[0.53520232,1.31743121,0.05851845],[-0.58766299,-0.49397871,-0.49397871,0.40819398]],["Ray petal root 09",[0.49991244,1.19581175,0.08751059],[-0.74953818,-0.4461588,-0.4461588,0.20019293]],["Ray petal root 10",[0.39217329,1.08367109,0.13050708],[0.90730536,0.29681012,0.29681012,0.02458766]],["Ray petal root 11",[0.27768123,1.05280793,0.16069001],[0.97421247,0.12368862,0.12368862,0.14252162]],["Ray petal root 12",[0.12172081,1.08362806,0.18900846],[0.95573705,-0.16416106,-0.16416107,0.18074553]],["Ray petal root 13",[0.01934902,1.142362,0.20083424],[0.84423637,-0.37331349,-0.37331349,0.09240678]],["Ray petal root 14",[-0.08289855,1.25380051,0.20337707],[-0.61128271,0.55041993,0.55041993,0.14286138]]];
const crown=stalk[3][1];
// Per-ray safe directions against the signed neighboring petals and seed ring.
const raySafe=[.32,.208,-.089,-.16,.196,.208,-.249,0,0,-.117,.28,.092,0,0,.29];
function sun(bend,shift,angles,mv,fold){
 const rotation=qe(...angles);
 stalk.forEach(([name,p,q],i)=>{
  const off=p.map((x,j)=>x-crown[j]);
  const w=i<3?[.13,.35,.67][i]:1;
  const r=i<3?qe(...angles.map(a=>a*w)):rotation;
  const crease=i>3?qa(cross(off,[.30,.16,.941]),raySafe[i-4]*Math.max(0,fold(i-4))*3.0):qa([0,1,0],0);
  let d=spin(r,off);
  if(i<3)d=d.map((x,j)=>off[j]+(x-off[j])*.42);
  shift(name,...d.map((x,j)=>x-off[j]+mv[j]*w));
  bend(name,...euler(qmul(qmul(qi(q),qmul(r,crease)),q)));
 });
}
function notePose(bend,shift,l,r,roof){
 // True bone-local recession directions are from the signed opening clip.
 shift('portal cheek.L',-.113*l,0,-.018*l); bend('portal cheek.L',-.021*l,-.39*l,.135*l);
 shift('portal cheek.R', .124*r,0,-.023*r); bend('portal cheek.R',-.024*r,.43*r,-.148*r);
 shift('portal lintel',.011*roof,.033*roof,.09*roof);bend('portal lintel',-.191*roof,0,0);
}
function supportedFacet(bend,shift,n){
 const phase=Math.abs(n);
 const yaw=.033*phase;
 bend(seat,0,yaw,0);
 shift(seat,-.08*yaw,0,.32*yaw);
}
function armoredTide(bend,wind,catchUp){
 // Joint offsets affect the glove, bead and any shell mount together. The two
 // optional loose cloth tips are deliberately lagged separately from the hem.
 bend('tie_tail0',.109*wind-.064*catchUp,.06*catchUp,0);
 bend('tie_tail1',.073*catchUp,.065*wind,-.059*catchUp);
}
export const relic4Poses={
 'sea-god':{
  'mark-tide':({t,bend})=>{
   const reach=P(t,0,.258,.560), set=P(t,.21,.398,.667), cloth=P(t,.37,.631,.978);
   bend('fore.R',.15*reach,-.107*reach,.093*reach);
   bend('glove.R',-.133*reach,.103*set,-.084*set);
   bend('floating_tide',.068*set,.111*set,0);
   bend('neck',.118*set,-.89*.075*reach,0);
   armoredTide(bend,reach,cloth);
  },
  'tide-retreat':({t,bend})=>{
   const draw=H(t,0,.225,.53,.887), lag=P(t,.28,.56,.965), tuck=P(t,.64,.808,1);
   bend('chest',-.06*draw,-.094*draw,.047*draw);
   bend('fore.R',.071*draw,.149*draw,-.103*draw);
   bend('glove.R',.137*draw,-.116*draw,.054*tuck);
   bend('upper.L',-.071*lag,.04*lag,.051*lag);
   bend('neck',.042*draw,.075*draw,0);armoredTide(bend,draw,lag);
  },
  'crest-stone':({t,bend})=>{
   const lift=H(t,0,.258,.350,.52), arc=P(t,.29,.522,.783), drag=P(t,.455,.717,1);
   bend('chest',-.078*lift+.08*arc,.043*arc,0);
   bend('fore.R',.23*lift-.12*arc,.06*lift,-.07*arc);
   bend('glove.R',.087*lift-.12*arc,.19*arc,-.143*lift+.057*drag);
   bend('floating_tide',.165*lift,.106*arc,.172*arc);
   bend('neck',-.08*lift+.064*arc,.055*arc,0);armoredTide(bend,lift,drag);
  },
  'sluice':({t,bend})=>{
   const hand=H(t,0,.209,.54,.919),other=H(t,.06,.30,.55,.969),late=P(t,.58,.74,1);
   bend('fore.R',.141*hand,.173*hand,-.05*hand);
   bend('glove.R',.064*hand,0,.105*hand);
   bend('fore.L',.194*other,-.099*other,.088*other);
   bend('upper.L',.104*other,-.083*other,0);
   bend('neck',.167*other,.059*hand,0);armoredTide(bend,hand,late);
  }
 },
 'black-yao':{
  'by-rag':({t,bend,shift})=>{
   const left=P(t,0,.3,.707),middle=P(t,.26,.55,.929),wrist=P(t,0,.207,.526);
   notePose(bend,shift,.88*left,.31*middle,.61*middle);
   bend('sleeve.L',.14*wrist,-.085*wrist,.089*wrist);
   bend('palm.L',.121*wrist,0,.05*wrist);
   bend('neck',-.09*left,.16*left,0);
  },
  'by-glow':({t,bend,shift})=>{
   const l=H(t,0,.209,.413,.738), r=H(t,.061,.263,.439,.842),top=P(t,.18,.354,.697);
   notePose(bend,shift,.59*l,.69*r,.57*top);
   bend('palm.L',.172*l,-.13*l,0);bend('palm.R',.147*r,.13*r,0);
   bend('fingers.L',.16*l,.063*l,0);bend('fingers.R',.155*r,-.059*r,0);
   bend('neck',.127*top,0,-.061*r);
  },
  'by-side':({t,bend,shift})=>{
   const right=H(t,0,.221,.457,.847),left=P(t,.17,.408,.864),top=P(t,.32,.578,.971);
   notePose(bend,shift,.81*left,.97*right,.69*top);
   shift('portal master',.053*right-.029*left,.026*top,.067*right);
   bend('sleeve.R',-.132*right,.13*right,-.081*right);
   bend('palm.R',.195*right,.071*right,0);
   bend('neck',.04*top,-.197*right,0);
  },
  'by-muffle':({t,bend,shift})=>{
   const seat0=P(t,0,.219,.459), open=H(t,.22,.458,.559,.919),late=P(t,.49,.722,1);
   notePose(bend,shift,.29*seat0+.86*open,.23*seat0+.94*open,.43*seat0+.76*open);
   bend('neck',.158*seat0-.111*open,.179*open-.088*late,0);
   bend('sleeve.L',.131*seat0-.104*open,.096*open,0);
   bend('sleeve.R',.118*seat0-.069*open,0,-.105*open);
   bend('palm.R',.09*late,-.108*open,.057*open);
  }
 },
 'sunflower':{
  'sun-edge':({t,bend,shift})=>{
   const root=P(t,0,.217,.543), arc=P(t,.151,.346,.678), finish=P(t,.57,.73,1);
   sun(bend,shift,[.079*root-.17*arc,-.245*root+.21*arc,-.086*arc],[.085*arc,.022*root,.06*arc],i=>.18*P(t-((i+3)%15)*.018,.08,.275,.68));
   bend('High right fan tip',.075*finish,0,.13*arc);
  },
  'sun-face':({t,bend,shift})=>{
   const seek=H(t,0,.299,.549,.953), arrive=P(t,.265,.504,.91);
   sun(bend,shift,[-.161*seek,.501*seek,.166*seek],[.107*seek,.031*seek,.025*seek],i=>.075*P(t-i*.012,.162,.361,.772));
   bend('Lower left fan tip',.113*arrive,-.067*seek,.075*arrive);
  },
  'sun-flare':({t,bend,shift})=>{
   const pull=H(t,0,.241,.303,.505),swing=P(t,.303,.546,.86),settle=P(t,.68,.827,1);
   sun(bend,shift,[-.13*pull+.18*swing,.221*pull-.401*swing+.075*settle,.189*pull-.187*swing],[-.058*pull+.117*swing,.029*swing,.085*swing],i=>{
    const u=t-Math.min(i,15-i)*.028;
    return .105*P(u,.26,.425,.578)+.137*P(u,.46,.598,.797);
   });bend('High right fan tip',-.083*pull,.09*swing,.104*swing);
  },
  'sun-wrap':({t,bend,shift})=>{
   const modest=H(t,0,.224,.56,.93),letGo=P(t,.54,.71,1);
   sun(bend,shift,[.122*modest,-.137*modest,.04*letGo],[.026*modest,-.062*modest,.044*modest],i=>.27*H(t-Math.min(i,15-i)*.016,0,.234,.48,.86));
   bend('Lower left fan tip',-.057*letGo,.09*modest,.06*modest);
  }
 },
 'gem':{
  'gem-polish':({t,bend,shift,kick})=>{
   const rub=P(t,0,.213,.48), returner=P(t,.246,.44,.729), little=P(t,.61,.76,1);
   supportedFacet(bend,shift,.83*rub-.73*returner+.219*little);
   kick(0,0,0,.19*rub-.11*returner,0);
  },
  'gem-face':({t,bend,shift,kick})=>{
   const expose=H(t,0,.311,.547,.921), late=P(t,.61,.759,1);
   supportedFacet(bend,shift,expose-.153*late);
   kick(0,0,0,.62*expose-.07*late,0);
  },
  'gem-shell':({t,bend,shift,kick})=>{
   const meet=P(t,0,.198,.50), align=H(t,.17,.361,.602,.929), rest=P(t,.683,.822,1);
   supportedFacet(bend,shift,-.58*meet+.72*align-.18*rest);
   kick(0,0,0,-.29*align+.048*rest,0);
  },
  'gem-split':({t,bend,shift,kick})=>{
   const step=H(t,0,.209,.262,.455), re=P(t,.263,.544,.877), tick=P(t,.633,.805,1);
   supportedFacet(bend,shift,-.91*step+.92*re-.21*tick);
   kick(0,0,0,-.33*step+.41*re-.068*tick,0);
  }
 },
 'luo':{
  'l-forehead':({t,bend,shift})=>{
   const lower=P(t,0,.299,.655), ears=P(t,.19,.414,.767),snort=P(t,.507,.675,1);
   bend('Neck',.173*lower,0,0);shift('Neck',0,-.038*lower,-.022*lower);
   bend('Head',.22*lower,.065*snort,0);shift('Head',0,.028*lower,-.074*lower);
   bend('Nose',.098*lower-.061*snort,0,0);
   bend('EarLobe1',.172*ears,0,.118*ears);bend('EarLobe-1',.137*ears,0,-.092*ears);
  },
  'l-fill-belly':({t,bend,shift})=>{
   const a=P(t,0,.222,.465),b=P(t,.29,.556,.897),droop=P(t,.66,.814,1),charge=.53*a+b;
   shift('Belly',0,-.023*charge,.056*charge);bend('Belly',-.126*charge,0,0);
   shift('Chest',0,.021*charge,.037*charge);bend('Chest',-.071*charge,0,0);
   shift('Buccal1',.034*charge,.013*charge,0);shift('Buccal-1',-.034*charge,.013*charge,0);
   bend('EarBase1',.09*b,0,.13*droop);bend('EarBase-1',.11*a,0,-.121*droop);
   bend('Nose',-.08*charge+.058*droop,0,0);
  },
  'l-puff-bounce':({t,bend,shift,kick})=>{
   const pack=H(t,0,.232,.327,.492),hoist=P(t,.27,.519,.816),foot=P(t,.61,.743,1);
   shift('Belly',0,-.031*pack,-.057*pack);bend('Belly',.126*pack-.054*hoist,0,0);
   bend('Head',.118*pack-.176*hoist,0,0);shift('Head',0,-.037*pack,-.031*pack);
   bend('EarLobe1',-.157*hoist+.084*foot,0,.141*hoist);
   bend('EarLobe-1',-.18*hoist+.08*foot,0,-.123*hoist);
   bend('Tail',.177*hoist,-.063*foot,0);
   kick(-.144*hoist,.164*hoist,.027*hoist,-.15*hoist,.088*hoist);
  },
  'l-shoulder-out':({t,bend,shift,kick})=>{
   const settle=P(t,0,.211,.427), r=P(t,.184,.39,.633), l=P(t,.396,.614,.874),late=P(t,.666,.829,1);
   shift('Chest',.025*r-.029*l,.04*(r+l),-.03*settle+.03*(r+l));
   bend('Chest',.08*settle-.123*r+.095*l,.042*r-.07*l,.074*r-.096*l);
   bend('Head',.131*settle-.076*r+.101*l,-.094*r+.09*l,0);
   bend('EarBase1',-.119*r+.077*late,.035*l,.102*r);
   bend('EarBase-1',-.147*l+.078*late,-.033*r,-.094*l);
   shift('Belly',0,.021*l-late*.014,.03*(r-l));
   kick(.132*r+.10*l,.103*r+.108*l,.026*(r+l),.122*r-.109*l,-.041*r+.046*l);
  }
 }
};
export const relic4Meta={
 'sea-god':{
  'mark-tide':{label:'落潮刻度',ms:476,story:'腕先俯一下，指托珠和贝壳一起回，织带晚半拍。'},
  'tide-retreat':{label:'退潮留白',ms:530,story:'前臂让开身前空间，珠贴原指托，织带慢回。'},
  'crest-stone':{label:'立浪作槌',ms:598,story:'潮标随掌抬起又收，双足稳住、边带后落。'},
  'sluice':{label:'挡潮一闸',ms:522,story:'两肘错拍合成有空隙的框，原潮标仍在指上。'}
 },
 'black-yao':{
  'by-rag':{label:'投面折帘',ms:480,story:'左手先领左门片，悬楣在它后面开出真缝。'},
  'by-glow':{label:'指缝收影',ms:520,story:'两手后撤的时点不一，厚门片小张再齐收。'},
  'by-side':{label:'卸幕断招',ms:558,story:'右门先让，左门次开，上悬楣最后抬。'},
  'by-muffle':{label:'隔幕反刃',ms:603,story:'盲面先隐后露，两边厚门架向外错开。'}
 },
 'sunflower':{
  'sun-edge':{label:'追光掷籽',ms:496,story:'籽粒留在盘面，盘转向来处，射瓣接力点动。'},
  'sun-face':{label:'向日转盘',ms:551,story:'大盘与射瓣同轴缓转，向光一面稳定半拍。'},
  'sun-flare':{label:'日轮撒籽',ms:608,story:'大盘先收再反转，能活动的射瓣从两端沿弧传动。'},
  'sun-wrap':{label:'阖盘还露',ms:566,story:'有余量的射瓣从自己的根部收放，盘朝下，根扎稳。'}
 },
 'gem':{
  'gem-polish':{label:'磨边打面',ms:484,story:'异形晶体及三爪同座短滑，座面接住回摆。'},
  'gem-face':{label:'翻色替面',ms:535,story:'实物的另一片切面转向前，三只托爪仍保在承座。'},
  'gem-shell':{label:'错棱叠层',ms:529,story:'凸缘回整后停住，保持实棱和底座的支承。'},
  'gem-split':{label:'断面反折',ms:594,story:'整座先逆转后回折，晶体不碎裂，真切面轮换。'}
 },
 'luo':{
  'l-forehead':{label:'额角点地',ms:465,story:'大额短俯，耳尖迟半拍落下，短脚原地。'},
  'l-fill-belly':{label:'两口鼓气',ms:563,story:'腹围和双颊分两口鼓起，四爪不离地。'},
  'l-puff-bounce':{label:'向地回滚',ms:573,story:'重腹先收，全身小幅后弹再回到四爪。'},
  'l-shoulder-out':{label:'双响冲步',ms:628,story:'两侧肩线轮换够出两次重心，耳尖分别跟随。'}
 }
};
