// Additive poses for five signed, fictional display forms. No rules are
// implemented here; none of the gestures announces conditional damage or healing.
const S=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const P=(t,a,m,b)=>t<m?S((t-a)/(m-a)):S((b-t)/(b-m));
const H=(t,a,c,d,b)=>S((t-a)/(c-a))*(1-S((t-d)/(b-d)));
const lid='Lid hinge, fixed display axle';
const peg=['Stone 1 | low lentil','Stone 2 | high river pebble','Stone 3 | low lentil'];
const lot=i=>'Orbit arc pivot '+i;
const tepal='Widely cupped tepals (2 broad + 3 inner).001';
const ovary='Nine paired stigmas in a single ovary.001';
const leaves='Asymmetric palm-veined leaves & stem cyme.001';
const flower=[tepal,ovary];

function carry(shift,i,dx,dz,timing,y=0){
 // k0 stone bottoms are .56; the signed geometric grid top is .39.
 // Translating only while above the grid avoids a pretend glide through it.
 const [up,start,seat,wait,pick,clear,last]=timing;
 const at=S((up-start)/(seat-start))*(1-S((up-pick)/(clear-pick)));
 const touchdown=H(up,seat-.12,seat,wait,pick);
 const hover=P(up,Math.max(0,start-.045),(start+seat)*.5,seat);
 const withdraw=P(up,pick,(pick+last)*.5,last);
 const x=dx*at,z=dz*at;
 shift(peg[i],x,-.17*touchdown+(y+.055)*hover+(y+.079)*withdraw,z);
}
function hingeAt(bend,shift,n,x,y,z,X,Y,Z){
 // Compensation of an offset pivot for a glTF XYZ local quaternion.
 const cx=Math.cos(x),sx=Math.sin(x),cy=Math.cos(y),sy=Math.sin(y),cz=Math.cos(z),sz=Math.sin(z);
 const ax=X*cz-Y*sz, ay=X*sz+Y*cz;
 const bx=ax*cy+Z*sy,bz=-ax*sy+Z*cy;
 bend(n,x,y,z);
 shift(n,X-bx,Y-ay*cx+bz*sx,Z-ay*sx-bz*cx);
}
function flowerTurn(bend,shift,x,y,z){
 hingeAt(bend,shift,flower,x,y,z,.025,.939,.206);
}
function rock(kick,yaw,roll){kick(0,.62*Math.abs(Math.sin(roll)),0,yaw,roll);}

export const relic3Poses={
 'star-furnace':{
  'sf-bellows':({t,bend,kick})=>{
   const take=P(t,0,.195,.371), press=P(t,.30,.468,.673), recoil=P(t,.587,.704,.90);
   bend(lid,-.23*take-.145*press-.064*recoil,0,0);
   rock(kick,.12*take-.24*press+.052*recoil,.021*press);
  },
  'sf-coal':({t,bend,kick})=>{
   const gap=P(t,0,.185,.355), lock=H(t,.19,.37,.68,.91), shake=P(t,.684,.781,1);
   bend(lid,-.196*gap-.036*shake,0,0);
   rock(kick,-.31*lock+.08*shake,-.027*gap);
  },
  'sf-cast':({t,bend,kick})=>{
   const side=H(t,0,.275,.51,.916), stay=H(t,.07,.26,.59,.955), set=P(t,.632,.775,1);
   bend(lid,-.278*stay-.067*set,0,0);
   rock(kick,.69*side-.07*set,.105*side-.024*set);
  },
  'sf-draft':({t,bend,kick})=>{
   const open=P(t,.04,.44,.82), hold=H(t,.215,.41,.52,.76), heel=P(t,.689,.805,1);
   bend(lid,-.265*open-.2*hold-.094*heel,0,0);
   rock(kick,-.194*open+.476*hold-.081*heel,.067*open);
  }
 },
 'board-game':{
  'board-corner':({t,shift,kick})=>{
   carry(shift,0,-.574,-.492,[t,.01,.36,.54,.66,.92,1],.075);
   kick(0,0,0,.12*P(t,0,.37,.8),0);
  },
  'board-mid':({t,shift,kick})=>{
   carry(shift,1,-.082,0,[t,.055,.305,.615,.735,.965,1],.13);
   kick(0,0,0,-.36*H(t,0,.275,.53,.92),0);
  },
  'board-net':({t,shift,kick})=>{
   carry(shift,0,-.492,-.410,[t,.012,.27,.445,.65,.84,.98],.052);
   carry(shift,1,-.410,-.656,[t,.069,.39,.49,.73,.93,.995],.078);
   carry(shift,2,-.246,-.82,[t,.102,.49,.62,.78,.985,1],.106);
   kick(0,0,0,.21*H(t,0,.27,.65,.97)-.126*P(t,.67,.82,1),0);
  },
  'board-drop':({t,shift,kick})=>{
   const touch=H(t,0,.23,.305,.407), bail=P(t,.32,.621,.994), recoil=P(t,.60,.79,1);
   shift(peg[0],-.574*touch-.78*bail,-.17*touch+.30*bail+.066*recoil,-.492*touch-.47*bail);
   kick(0,0,0,.161*touch-.29*bail,0);
  }
 },
 'fire-lord':{
  'lord-tile':({t,bend})=>{
   const lift=P(t,0,.238,.484), lower=H(t,.20,.438,.548,.777), stop=P(t,.638,.766,1);
   bend('bicep.R',.132*lift,-.081*lift,-.174*lift+.085*lower);
   bend('arm.R',.37*lift-.22*lower+.066*stop,.105*lift,0);
   bend('palm.R',.158*lift-.153*lower,0,.047*stop);
   bend('neck',.092*lower,-.059*lift,0);
  },
  'lord-clay':({t,bend})=>{
   const left=H(t,0,.218,.546,.915),right=H(t,.05,.291,.562,.93),hold=P(t,.54,.725,1);
   bend('bicep.L',.07*left,.088*left,.138*left);
   bend('bicep.R',-.04*right,.124*right,.126*right);
   bend('arm.L',.247*left,.097*left,-.071*left);
   bend('arm.R',.242*right,-.093*right,.07*right);
   bend('palm.L',-.126*left,.076*left,0);bend('palm.R',-.126*right,-.076*right,0);
   bend('neck',.108*hold,0,0);
  },
  'lord-knock':({t,bend})=>{
   const prep=P(t,0,.222,.42), push=H(t,.23,.49,.585,.901),slip=P(t,.56,.747,1);
   bend('bicep.L',-.10*prep,.05*push,.125*push);
   bend('bicep.R',.084*prep,-.14*push,-.183*push);
   bend('arm.L',.248*prep+.134*push,0,-.097*push+.054*slip);
   bend('arm.R',.296*prep-.19*push,.14*push,-.16*push-.075*slip);
   bend('vent.L',0,.113*push,.105*slip);bend('vent.R',0,-.12*push,-.098*slip);
   bend('neck',-.085*prep+.078*push,0,0);
  },
  'lord-douse':({t,bend})=>{
   const slant=P(t,.012,.297,.602), settle=H(t,.226,.435,.655,.959),fix=P(t,.65,.807,1);
   bend('arm.L',-.26*slant+.21*settle,-.105*settle,0);
   bend('arm.R',-.16*slant+.17*settle,.098*settle,0);
   bend('palm.L',.14*slant-.071*fix,.06*settle,0);
   bend('palm.R',.15*slant-.069*fix,-.071*settle,0);
   bend('vent.L',.101*fix,-.119*settle,0);bend('vent.R',.105*fix,.111*settle,0);
   bend('neck',.192*settle,0,-.045*slant);
  }
 },
 'dream':{
  'dream-drop':({t,bend,shift})=>{
   const high0=P(t,0,.29,.72),high1=P(t,.08,.423,.835),pick=P(t,.51,.745,1);
   bend(lot(0),.23*high0,0,.164*high0);shift(lot(0),-.08*high0,-.091*high0,.098*high0);
   bend(lot(1),.16*high1,-.38*high1,-.192*high1);shift(lot(1),.066*high1,-.143*high1,-.066*high1);
   bend(lot(2),-.098*pick,0,.102*pick);shift(lot(2),.037*pick,.064*pick,0);
  },
  'dream-fold':({t,bend,shift})=>{
   const left=H(t,0,.21,.487,.90),right=H(t,.06,.286,.57,.97),cover=P(t,.28,.435,.785);
   bend(lot(4),-.159*left,-.52*left,.12*left);shift(lot(4),-.062*left,0,-.095*left);
   bend(lot(2),.155*right,.51*right,-.092*right);shift(lot(2),.074*right,-.019*right,.10*right);
   bend(lot(5),.207*cover,.124*cover,0);shift(lot(5),0,0,.049*cover);
  },
  'dream-flip':({t,bend,shift})=>{
   const clear=H(t,0,.235,.676,.985),turn=P(t,.13,.475,.855),echo=P(t,.516,.702,1);
   shift(lot(1),.162*clear,.093*clear,-.229*clear);
   bend(lot(1),.115*clear,-2.025*turn,-.159*echo);
   bend(lot(2),-.127*echo,.252*echo,.042*echo);shift(lot(2),.05*echo,0,.027*echo);
  },
  'dream-return':({t,bend,shift})=>{
   const bring=H(t,0,.33,.49,.91), rim=H(t,.17,.437,.59,.985), breathe=P(t,.50,.742,1);
   shift(lot(3),.055*bring,.097*bring,-.051*bring);bend(lot(3),-.24*bring,.19*bring,.153*bring);
   shift(lot(0),-.042*rim,-.038*rim,.063*rim);bend(lot(0),.089*rim,-.11*rim,-.14*rim);
   shift(lot(5),0,-.031*breathe,.074*breathe);bend(lot(5),.166*breathe,.154*breathe,-.106*breathe);
  }
 },
 'begonia':{
  'scatter-stamen':({t,bend,shift,shape})=>{
   const dip=P(t,0,.32,.648), pulse=P(t,.18,.39,.66),stay=P(t,.614,.762,1);
   flowerTurn(bend,shift,-.235*dip+.049*stay,.111*dip,-.087*dip);
   if(shape)shape(tepal,0,.55*pulse);
  },
  'collect-hurt':({t,bend,shift,shape})=>{
   const cup=H(t,0,.23,.587,.939), gather=P(t,.18,.407,.791);
   flowerTurn(bend,shift,.135*cup,-.132*cup,.04*gather);
   if(shape){shape(tepal,0,.38*gather);shape(tepal,1,.30*cup);}
  },
  'reopen-flower':({t,bend,shift,shape})=>{
   const close=H(t,0,.235,.345,.62), stay=P(t,.365,.617,1), side=P(t,.512,.728,.974);
   flowerTurn(bend,shift,.132*close-.147*stay,.149*stay,.053*close-.046*stay);
   if(shape){shape(tepal,0,.68*close);shape(tepal,1,.32*P(t,.556,.746,.985));shape(leaves,2,.76*side);}
  },
  'against-branch':({t,bend,shift,shape})=>{
   const load=H(t,0,.24,.31,.525),ward=P(t,.30,.57,.889),after=P(t,.672,.815,1);
   flowerTurn(bend,shift,-.056*load+.076*ward,-.174*load+.257*ward,-.213*load+.286*ward-.064*after);
   if(shape){shape(tepal,0,.46*ward);shape(tepal,1,.245*load);shape(leaves,2,.79*ward);}
  }
 }
};
export const relic3Meta={
 'star-furnace':{
  'sf-bellows':{label:'屈柄压风',ms:479,story:'原铰上两次浅启，放低炉盖后回翘。'},
  'sf-coal':{label:'盖炉收焰',ms:501,story:'炉盖小开再盖，固定一拍后才回气。'},
  'sf-cast':{label:'冷铁定模',ms:564,story:'炉盖留缝，横转露出一侧厚壁，放平再合。'},
  'sf-draft':{label:'推盖出焰',ms:605,story:'真厚盖迅速展出空腔，越过半程后逐渐收住。'}
 },
 'board-game':{
  'board-corner':{label:'角上落子',ms:548,story:'一枚低扁棋子跨过棋线，在空角平落。'},
  'board-mid':{label:'抢中封线',ms:506,story:'高棋子悬到中宫，下落后稳稳停住。'},
  'board-net':{label:'连线围棋',ms:650,story:'三枚棋子按不同拍子进入同一条横线。'},
  'board-drop':{label:'主动弃角',ms:553,story:'先落在侧角，再把这一枚反向抽离。'}
 },
 'fire-lord':{
  'lord-tile':{label:'炉砖落手',ms:495,story:'单侧岩陶前臂抬落，两侧质量的差别来自一快一稳。'},
  'lord-clay':{label:'熔壳合缝',ms:533,story:'两个外壳错半拍变窄，护住炉口但不穿入胸甲。'},
  'lord-knock':{label:'推炉开门',ms:579,story:'两臂先蓄后打开，炉槽边的两片岩陶余势外展。'},
  'lord-douse':{label:'淬壳止火',ms:552,story:'空掌变平、上身落稳，余摆由通气片收住。'}
 },
 'dream':{
  'dream-drop':{label:'坠镜拾梦',ms:493,story:'高处两片先后下坠，各保留彼此的真实前后层。'},
  'dream-fold':{label:'合镜剪重',ms:542,story:'两侧弧片分层扇折，中间的小镜最后响应。'},
  'dream-flip':{label:'翻页实体',ms:565,story:'一片留够间隙再翻到板背，邻片直到回程才轻响。'},
  'dream-return':{label:'碎镜缝边',ms:570,story:'下片向侧片边缘对线，短暂对齐后分别回到原位。'}
 },
 'begonia':{
  'scatter-stamen':{label:'散蕊短击',ms:468,story:'大花杯短探，花轴带完整九蕊共同掠过。'},
  'collect-hurt':{label:'拢上一轮',ms:548,story:'花唇朝内扣出盏形，花托维持同一着点。'},
  'reopen-flower':{label:'返苞疗息',ms:603,story:'先返苞，再分两拍打开；侧花随后回息。'},
  'against-branch':{label:'反枝留盏',ms:576,story:'花轴先弯再回扬，不牵动底叶和根。'}
 }
};
