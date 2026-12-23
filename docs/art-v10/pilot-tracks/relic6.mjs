// Wave 6 signed mesh overlays. Visual cues only: no game outcome or audio.
const S=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const P=(t,a,m,b)=>t<m?S((t-a)/(m-a)):S((b-t)/(b-m));
const H=(t,a,c,d,b)=>S((t-a)/(c-a))*(1-S((t-d)/(b-d)));
const add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]);
const Q=([a,b,c,d],[x,y,z,w])=>[d*x+a*w+b*z-c*y,d*y-a*z+b*w+c*x,d*z+a*y-b*x+c*w,d*w-a*x-b*y-c*z];
const inv=([x,y,z,w])=>[-x,-y,-z,w];
const QE=(x,y,z)=>Q(Q([Math.sin(x/2),0,0,Math.cos(x/2)],[0,Math.sin(y/2),0,Math.cos(y/2)]),[0,0,Math.sin(z/2),Math.cos(z/2)]);
const spin=(q,v)=>Q(Q(q,[...v,0]),inv(q)).slice(0,3);
function euler(q){
 const [x,y,z,w]=q.map(i=>i/(Math.hypot(...q)||1));
 return [Math.atan2(2*(w*x-y*z),1-2*(x*x+y*y)),Math.asin(Math.max(-1,Math.min(1,2*(x*z+w*y)))),Math.atan2(2*(z*w-x*y),1-2*(y*y+z*z))];
}
const seq=n=>Array.from({length:n},(_,i)=>i);
const inner='Two different linked protective arches.001';
const outer='Outer leaves and sub-canopy bracts.001';
const crown=[inner,outer], c0=[.013,.648,.041];
function empress(bend,shift,shape,x,y,z,guard,lateral,bud){
 const d=sub(c0,spin(QE(x,y,z),c0));bend(crown,x,y,z);shift(crown,...d);
 shape?.(inner,0,guard);shape?.(outer,1,lateral);shape?.(outer,2,bud);
}
const rCount=[7,7,6];
const spurs=[[.58,.875],[.55,.88],[.469,.88]];
function bramble(bend,shift,time,curve){
 rCount.forEach((n,j)=>{
  const pose=(name,u)=>{
   const [x,y,z,rot]=curve(j,u,time), a=S((u-.22)/.78);
   shift(name,x*a,y*a,z*a);bend(name,0,rot*a,(j===0?-1:1)*rot*a*.38);
  };
  seq(n).forEach(i=>pose('Vine '+j+' curved segment '+i,i/(n-1)));
  spurs[j].forEach((u,i)=>pose('Short branching spur '+(2*j+i),u));
 });
}
function pendant(bend,left,right,outL,outR){
 // The signed inner ring is nested into each rigid crown half at the
 // actual bearing seat. Move that mounted assembly at its physical yoke;
 // do not force either rim through the side of the same cast housing.
 bend('Cradle hinge anchor',.073*(left+right),.155*left-.113*right,.08*right-.049*left);
 bend('Outer petal articulated pin -1',-.165*outL,-.022*outL,.222*outL);
 bend('Outer petal articulated pin 1',-.149*outR,.027*outR,-.228*outR);
}
const birdRest={"L Scapula":[[-0.078000002,1.264000058,0.14200002],[-0.391923398,0.477091312,0.477091312,0.625430882]],"L Tapered elbow":[[-0.549371779,1.379354119,0.125],[-0.46979472,0.480790973,0.480790973,0.563003659]],"L Small wrist":[[-0.906864822,1.41400671,0.101000004],[-0.650695562,0.391976982,0.391976982,0.518944502]],"L Primary 0":[[-0.167560637,1.285917401,0.138770029],[-0.725878239,0.06277509,0.06277509,0.682069957]],"L Primary 1":[[-0.275504798,1.312333345,0.134876981],[-0.707877219,0.102183349,0.102183349,0.691394925]],"L Primary 2":[[-0.383448899,1.338749528,0.130983979],[-0.687103212,0.141178384,0.14117837,0.698588967]],"L Primary 3":[[-0.585121095,1.382819414,0.122599959],[-0.678085744,0.179554671,0.179554671,0.689724624]],"L Primary 4":[[-0.688794076,1.392868757,0.11563997],[-0.656858206,0.215329483,0.215329483,0.689785302]],"L Primary 5":[[-0.792466879,1.4029181,0.108680218],[-0.63514781,0.24790433,0.24790433,0.688239932]],"L Primary 6":[[-0.957836986,1.405440569,0.080540083],[-0.653535306,0.279306859,0.279306829,0.645652413]],"L Primary 7":[[-1.069048643,1.38675034,0.035900116],[-0.636627376,0.305943996,0.305943996,0.63835901]],"R Scapula":[[0.078000002,1.264000058,0.14200002],[-0.391923398,-0.477091312,-0.477091312,0.625430882]],"R Tapered elbow":[[0.549371779,1.379354119,0.125],[-0.46979472,-0.480790973,-0.480790973,0.563003659]],"R Small wrist":[[0.906864822,1.41400671,0.101000004],[-0.650695562,-0.391976982,-0.391976982,0.518944502]],"R Primary 0":[[0.167560637,1.285917401,0.138770029],[-0.725878239,-0.06277509,-0.06277509,0.682069957]],"R Primary 1":[[0.275504798,1.312333345,0.134876981],[-0.707877219,-0.102183349,-0.102183349,0.691394925]],"R Primary 2":[[0.383448899,1.338749528,0.130983979],[-0.687103212,-0.141178384,-0.14117837,0.698588967]],"R Primary 3":[[0.585121095,1.382819414,0.122599959],[-0.678085744,-0.179554671,-0.179554671,0.689724624]],"R Primary 4":[[0.688794076,1.392868757,0.11563997],[-0.656858206,-0.215329483,-0.215329483,0.689785302]],"R Primary 5":[[0.792466879,1.4029181,0.108680218],[-0.63514781,-0.24790433,-0.24790433,0.688239932]],"R Primary 6":[[0.957836986,1.405440569,0.080540083],[-0.653535306,-0.279306859,-0.279306829,0.645652413]],"R Primary 7":[[1.069048643,1.38675034,0.035900116],[-0.636627376,-0.305943996,-0.305943996,0.63835901]]};
function wings(bend,shift,side,sweep,lift,tuck){
 // The actual loaded wing joints and individual primaries are siblings.
 // Move each true feather root through the same shoulder chain; only more
 // distal joints inherit the measured wrist fold.
 const sign=side==='L'?-1:1;
 const [c]=birdRest[side+' Scapula'],[elbow]=birdRest[side+' Tapered elbow'];
 const outerQ=QE(-.033*lift,-sign*sweep,sign*lift);
 for(const [name,[p,q]] of Object.entries(birdRest)){
  if(!name.startsWith(side+' '))continue;
  const primary=Number(name.split(' ').at(-1));
  const w=name.includes('Scapula')?0:name.includes('elbow')?.25:name.includes('wrist')?1:S((primary-2)/5);
  const distal=QE(-.028*tuck*w,-sign*tuck*w,sign*.11*tuck*w);
  const local=add(elbow,spin(distal,sub(p,elbow)));
  const moved=add(c,spin(outerQ,sub(local,c)));
  shift(name,...sub(moved,p));
  bend(name,...euler(Q(Q(inv(q),Q(outerQ,distal)),q)));
 }
}
function tail(bend,t,amount,from){seq(4).forEach(i=>{
 const a=P(t-(from?3-i:i)*.031,.137,.36,.818)*amount;
 bend('Small tail '+i,-.27*a,.071*(i-1.5)*a,.086*(i-1.5)*a);
});}
function swimWings(bend,left,right){
 bend('Plumage shoulder.L',.061*left,-.021*left,.21*left);bend('Plumage shoulder.R',.067*right,.021*right,-.214*right);
 bend('Plumage wrist.L',-.148*left,-.088*left,.108*left);bend('Plumage wrist.R',-.15*right,.088*right,-.104*right);
 [left,right].forEach((v,i)=>seq(6).forEach(j=>bend('Lifted coverlet '+j+'.'+(i?'R':'L'),-.052*v*S(j/5),0,(i?-1:1)*.064*v*S(j/5))));
}
function neck(bend,t,low,bias){
 seq(7).forEach(i=>{
  const v=low(t-i*.017), s=[.16,.20,.233,.193,.105,-.068,-.111][i];
  bend('Cervical 0'+i,s*v,bias*v*(i>2?.058:.095),bias*v*.017);
 });
}
export const relic6Poses={
 'blue-empress':{
  'earth-threads':({t,bend,shift,shape})=>{
   const seek=P(t,0,.232,.572),after=P(t,.32,.582,.974);
   empress(bend,shift,shape,.09*seek,-.201*seek+.094*after,.062*seek,.56*seek,.16*after,.40*after);
  },
  'low-grove':({t,bend,shift,shape})=>{
   const close=H(t,0,.232,.51,.934),settle=P(t,.44,.653,1);
   empress(bend,shift,shape,.155*close,-.11*close,.093*close,.37*close,.66*close,.43*settle);
  },
  'river-collar':({t,bend,shift,shape})=>{
   const wall=H(t,0,.215,.449,.816),rim=H(t,.34,.548,.649,.963),seal=P(t,.535,.757,1);
   empress(bend,shift,shape,-.085*wall,.166*wall,-.07*rim,.55*wall,.31*rim,.29*seal);
  },
  'old-forest':({t,bend,shift,shape})=>{
   const close=H(t,0,.194,.297,.517),arc=P(t,.223,.516,.898),last=P(t,.56,.737,1);
   empress(bend,shift,shape,.084*close-.12*arc,-.182*close+.244*arc-.041*last,.102*arc-.06*close,.40*close+.24*arc,.47*P(t,.29,.563,.925),.56*last);
  }
 },
 'thorn':{
  'thorn-hook':({t,bend,shift})=>bramble(bend,shift,t,(j,u,k)=>{
   const f=P(k-u*.103,.024,.295,.813),g=P(k-u*.03,.40,.591,.92);
   return j===0?[.158*f,.043*f,.091*f,.21*f-.083*g]:j===1?[.042*g,.019*g,-.014*g,-.079*g]:[0,.027*g,.033*g,.05*g];
  }),
  'thorn-spark':({t,bend,shift})=>bramble(bend,shift,t,(j,u,k)=>{
   const f=P(k-u*.088-j*.066,0,.286,.736), w=j===0?-1:1;
   return [.078*w*f,.064*f,.06*f,.144*w*f];
  }),
  'thorn-wreath':({t,bend,shift})=>bramble(bend,shift,t,(j,u,k)=>{
   const f=H(k-j*.064,.016,.254,.48,.849),w=j===0?1:-1;
   return j<2?[.19*w*f,.032*f,-.066*f,.182*w*f]:[.039*f,.074*f,-.064*f,.072*f];
  }),
  'thorn-cane':({t,bend,shift})=>bramble(bend,shift,t,(j,u,k)=>{
   const v=k-u*.07-j*.061, a=P(v,0,.21,.49),b=P(v,.257,.46,.80),w=j%2?1:-1;
   return [.119*w*a-.153*w*b,-.019*a+.064*b,-.068*a+.092*b,.182* w*a-.247*w*b];
  })
 },
 'staff':{
  'staff-band':({t,bend})=>{
   const flick=P(t,0,.273,.617), settle=P(t,.379,.598,1);
   bend('Neutral display pivot',.088*flick,-.19*flick+.075*settle,.141*flick-.046*settle);
   pendant(bend,1.05*flick,.39*settle,.75*settle,.66*settle);
  },
  'staff-wrap':({t,bend})=>{
   const take=H(t,0,.245,.512,.9),quiet=P(t,.50,.71,1);
   bend('Neutral display pivot',-.113*take,.195*take,-.093*take);
   pendant(bend,.81*take,.76*take,.46*quiet,.59*quiet);
  },
  'staff-hold':({t,bend})=>{
   const outerL=H(t,0,.191,.47,.858),outerR=H(t,.062,.254,.521,.947),inner=P(t,.252,.537,1);
   bend('Neutral display pivot',.053*outerR,.285*outerL,-.17*outerR+.046*inner);
   pendant(bend,-.53*inner,-.48*inner,.80*outerL,.84*outerR);
  },
  'staff-cast':({t,bend})=>{
   const prime=P(t,0,.226,.432),out=P(t,.226,.474,.804),late=P(t,.491,.718,1);
   bend('Neutral display pivot',-.127*prime+.114*out,-.25*prime+.311*out,.114*prime-.152*out);
   pendant(bend,.64*out-.44*late,.72*late,.91*out-.21*late,.31*prime+.95*out);
  }
 },
 'windbell':{
  'wi-feather-knock':({t,bend,shift,kick})=>{
   const glance=P(t,0,.231,.589), rest=P(t,.473,.649,1);
   bend('Neck small nod',-.092*glance,.174*glance,.042*rest);
   wings(bend,shift,'L',.052*glance,-.089*glance,.038*rest);
   wings(bend,shift,'R',.085*glance,.094*glance,.063*rest);
   tail(bend,t,1,0);kick(.062*glance,.028*rest,0,.12*glance,.046*glance);
  },
  'wi-listen-late':({t,bend,shift,kick})=>{
   const wait=H(t,0,.203,.541,.917),ear=P(t,.41,.659,1);
   bend('Neck small nod',.164*wait,-.259*wait+.09*ear,.03*ear);
   wings(bend,shift,'L',.248*wait,.046*wait,.105*wait);
   wings(bend,shift,'R',.208*wait,-.061*wait,.097*wait);
   tail(bend,t-.085,.58,1);kick(-.061*wait,-.069*wait,0,-.18*wait,0);
  },
  'wi-return-tone':({t,bend,shift,kick})=>{
   const lead=P(t,0,.204,.432), slide=P(t,.163,.466,.833),after=P(t,.501,.719,1);
   bend('Neck small nod',.083*lead,.134*slide,-.069*after);
   wings(bend,shift,'L',.091*lead+.21*slide,.23*slide-.064*after,.094*after);
   wings(bend,shift,'R',.114*lead+.088*after,-.184*slide+.064*after,.073*slide);
   tail(bend,t,.88,1);kick(-.09*lead+.202*slide,.036*slide,.052*after,.215*slide,-.141*slide);
  },
  'wi-dampen-tone':({t,bend,shift,kick})=>{
   const l=H(t,0,.218,.518,.884),r=H(t,.059,.29,.567,.953),d=P(t,.456,.688,1);
   wings(bend,shift,'L',.34*l,-.141*l,.145*l);
   wings(bend,shift,'R',.32*r,.125*r,.131*r);
   bend('Neck small nod',.202*d,.076*r,-.048*l);tail(bend,t,.34,0);
   kick(0,-.11*d,0,.091*l-.071*r,0);
  }
 },
 'swan':{
  'sw-neck':({t,bend,kick})=>{
   const low=u=>P(u,0,.304,.794), glide=P(t,.11,.407,.899);
   neck(bend,t,low,-.32);swimWings(bend,.34*glide,.17*glide);
   bend('Beak and head',-.183*glide,0,.035*glide);
   bend('Tail cloak',-.084*glide,0,0);kick(.129*glide,0,.125*glide,.138*glide,.02*glide);
  },
  'sw-paddle':({t,bend,kick})=>{
   const l=H(t,0,.196,.285,.558),r=H(t,.204,.409,.514,.815),wake=P(t,.419,.704,1);
   neck(bend,t,u=>.45*P(u,.11,.388,.893),1);
   bend('Aft swimming thigh.L',-.14*l,-.15*l,-.32*l);
   bend('Swimming tarsus.L',.058*l,.14*l,-.38*l);bend('Web base.L',-.12*l,-.095*l,.54*l);bend('Web fold.L',.155*l,0,-.10*l);
   bend('Aft swimming thigh.R',.02*r,.115*r,.28*r);
   bend('Swimming tarsus.R',-.15*r,-.075*r,.319*r);bend('Web base.R',-.245*r,.117*r,-.18*r);bend('Web fold.R',.142*r,0,.08*r);
   swimWings(bend,.23*r,.19*l);bend('Tail cloak',.132*wake,0,0);
   kick(-.09*l+.10*r,0,-.112*l+.20*r,-.10*l+.18*r,.034*l-.035*r);
  },
  'sw-crescent':({t,bend,kick})=>{
   const inward=P(t,0,.211,.446),arc=H(t,.20,.422,.543,.911),edge=P(t,.55,.753,1);
   neck(bend,t,u=>P(u,.20,.44,.861),-1.39);
   swimWings(bend,.37*inward+.81*arc,.75*inward+.23*edge);
   bend('Beak and head',.077*inward,-.192*arc,.06*edge);
   bend('Tail cloak',0,-.119*arc,.087*edge);
   kick(-.06*inward+.181*arc,0,.163*arc,-.13*inward+.44*arc-.084*edge,-.03*arc);
  },
  'sw-fringe':({t,bend,kick})=>{
   const float=H(t,0,.279,.521,.929),left=P(t,.122,.394,.789),right=P(t,.269,.546,.937);
   neck(bend,t,u=>-.49*P(u,0,.343,.891),.31);
   swimWings(bend,.67*left,.64*right);
   bend('Beak and head',.13*float,0,0);
   bend('Tail cloak',-.14*float,-.064*right,.052*left);
   kick(.068*float,0,.077*float,-.13*float,.013*left-.012*right);
  }
 }
};

export const relic6Meta={
 'blue-empress':{
  'earth-threads':{label:'牵地',ms:469,story:'二叉根不动，低冠先探，短苞随后回折。'},
  'low-grove':{label:'伏林引水',ms:544,story:'宽外叶伏成矮拱，内冠守住分开的根轴。'},
  'river-collar':{label:'原根回护',ms:550,story:'两内冠先合，略宽的外冠稍迟覆到外圈。'},
  'old-forest':{label:'成林合势',ms:608,story:'两重冠架分拍回扣，嫩苞最后才受余势卷回。'}
 },
 'thorn':{
  'thorn-hook':{label:'钩刺牵脚',ms:478,story:'左侧低荆梗末端卷成浅弧，支根保持趴地。'},
  'thorn-spark':{label:'沿刺送火',ms:531,story:'节间的短波先后沿三真枝传过，不用换网格。'},
  'thorn-wreath':{label:'倒刺结篱',ms:547,story:'两支低弧交错靠近，同一丛的根与陶刺不分离。'},
  'thorn-cane':{label:'折荆抽梗',ms:591,story:'低梗先折后舒，第三短枝较迟归位。'}
 },
 'staff':{
  'staff-band':{label:'点杖结带',ms:485,story:'轴承处的环架先摆，两片独立外饰随后跟上。'},
  'staff-wrap':{label:'螺膜复压',ms:545,story:'整副内环架托住盘面，籽形饰物保持原悬点。'},
  'staff-hold':{label:'止痛分担',ms:528,story:'两边摆饰错拍停在各自托针，再从中心拢回。'},
  'staff-cast':{label:'剩药散芒',ms:598,story:'外饰先开，载着内环的真承架回转，实轴保持连接。'}
 },
 'windbell':{
  'wi-feather-knock':{label:'尾羽敲铃',ms:465,story:'真实尾根先拨，四片末羽错拍，不在模型上添假铃。'},
  'wi-listen-late':{label:'迟到听铃',ms:558,story:'颈朝一侧稍偏、双翅收住，尾端最后才颤。'},
  'wi-return-tone':{label:'横飞余响',ms:567,story:'悬身沿前方滑过，肩、腕与真尾根相继带羽。'},
  'wi-dampen-tone':{label:'拢羽收声',ms:553,story:'左翼先拢、右翼随后，余动慢慢消在四尾上。'}
 },
 'swan':{
  'sw-neck':{label:'掠水垂颈',ms:494,story:'长颈各节接力垂下，身躯沿同一高度缓掠。'},
  'sw-paddle':{label:'踏水反进',ms:553,story:'两只真蹼分拍收张，身子先让再反推进。'},
  'sw-crescent':{label:'展翅回环',ms:592,story:'折翼贴着浮身错相扬起，长颈向回弧引路。'},
  'sw-fringe':{label:'轻羽归流',ms:575,story:'左右覆羽晚收，长颈复直，尾羽随后回稳。'}
 }
};
