// Visual overlays over the signed V9 rigs. Local quaternion offsets; meters for
// shifts. No attack decisions, hit events or condition inference in this module.
const s = n => n <= 0 ? 0 : n >= 1 ? 1 : n*n*(3-2*n);
const P = (t,a,c,b) => t < c ? s((t-a)/(c-a)) : s((b-t)/(b-c));
const H = (t,a,c,d,b) => s((t-a)/(c-a))*(1-s((t-d)/(b-d)));
const pivot = 'CTRL • Held Pivot';
const flute = 'Spirit motion pivot';
const low = 'Eave lock hinge tier 2';
const high = 'Eave lock hinge tier 6';
const thor = 'Forward thorax lift';
const neck = 'Cantilever neck';
const skull = 'Skull hinge';
// Do not close the baselined dentition: the signed rest already seats overlapping teeth.
// The three existing cloth layers share incompatible skin-parent chains.
// Rotate the whole cloth-bearing witness around the planted right sole instead
// of forcing independently painted folds through one another. Head and sleeves
// retain additional independent animation.
function ghostTurn(bend,shift,yaw){
 const x=.174,z=-.050;
 const c=Math.cos(yaw),s=Math.sin(yaw);
 bend('world',0,yaw,0);
 shift('world',x-x*c-z*s,0,z+x*s-z*c);
}
const drift = ['Drift 0','Drift 1','Drift 2','Drift 3','Drift 4'];

function heel(kick,yaw,bank,y=0){kick(0,.72*Math.abs(Math.sin(bank))+y,0,yaw,bank);}

export const relicPoses = {
 'clear-hammer':{
  'tap-weight':({t,bend,shift})=>{
   const chuck=P(t,.03,.18,.34), knock=P(t,.23,.37,.55), stop=P(t,.50,.625,.91);
   bend(pivot,.09*chuck-.054*knock,.16*knock-.06*stop,.18*chuck-.285*knock+.068*stop);
   shift(pivot,0,.119*chuck+.13*knock+.03*stop,.06*knock);
  },
  'ground-anvil':({t,bend,shift})=>{
   const shoulder=H(t,0,.22,.57,.94), load=P(t,.235,.40,.62), seat=P(t,.635,.76,1);
   bend(pivot,-.07*shoulder,.36*shoulder-.08*load,.635*shoulder-.095*load+.069*seat);
   shift(pivot,-.122*shoulder,.25*shoulder-.067*load,-.092*shoulder);
  },
  'break-brace':({t,bend,shift,kick})=>{
   const gather=H(t,0,.31,.36,.55), down=P(t,.36,.55,.695), edge=P(t,.56,.68,.80), tail=P(t,.76,.855,1);
   bend(pivot,-.21*gather+.13*down,-.26*gather+.39*down+.13*edge,-.54*gather+.72*down+.16*edge-.10*tail);
   shift(pivot,.14*gather-.133*down,.325*gather+.105*down+.15*edge+.07*tail,.085*down);
   kick(.048*down,0,.05*down,0,0);
  },
  'reverse-core':({t,bend,shift,kick})=>{
   const slip=P(t,0,.205,.54), turn=P(t,.19,.405,.64), counter=P(t,.42,.62,.85), stop=P(t,.65,.80,1);
   bend(pivot,.08*slip-.23*turn+.1*counter,-.19*slip-.35*turn+.45*counter,-.12*slip+.35*turn-.32*counter+.076*stop);
   shift(pivot,.036*turn,.082*slip+.16*turn+.136*counter,.032*turn+.084*counter);
   kick(-.12*slip+.10*counter,0,0,0,0);
  }
 },
 'sea-flute':{
  'tap-flute':({t,bend,shift})=>{
   const up=P(t,0,.20,.50), knock=P(t,.195,.36,.61), settle=P(t,.51,.64,1);
   bend(flute,.07*up-.12*knock,.04*knock,.224*up-.16*knock+.047*settle);
   shift(flute,0,.077*up-.038*knock,0);
   drift.forEach((n,i)=>{const u=t-.026*i;const a=P(u,.205,.385,.585),b=P(u,.48,.598,.823);
    bend(n,-.099*a+.051*b,0,.13*a-.064*b);});
  },
  'borrow-half':({t,bend,shift})=>{
   const draw=H(t,0,.21,.56,.88), release=P(t,.68,.785,1);
   bend(flute,.109*draw,.47*draw-.094*release,-.135*draw);
   shift(flute,-.036*draw,.094*draw,-.079*draw);
   drift.forEach((n,i)=>{
    const u=t-.029*i, catchUp=H(u,.16,.40,.62,.851);
    bend(n,.02*catchUp,.088*catchUp,-.097*catchUp);
   });
  },
  'slice-note':({t,bend,shift})=>{
   const tuck=H(t,0,.19,.23,.38), snap=P(t,.21,.35,.63), rim=P(t,.43,.565,.785);
   bend(flute,-.12*tuck+.19*snap,.26*tuck-.52*snap+.12*rim,.13*tuck+.19*snap-.066*rim);
   shift(flute,.077*snap,.052*tuck+.12*snap-.024*rim,.065*snap);
   drift.forEach((n,i)=>{
    const u=t-.04*i,a=P(u,.13,.28,.46),b=P(u,.36,.49,.68);
    bend(n,-.072*a+.103*b,.10*b,-.135*a+.18*b);
   });
  },
  'tail-tone':({t,bend,shift,kick})=>{
   const breath=H(t,0,.26,.37,.55), wave=P(t,.38,.655,1);
   bend(flute,-.13*breath+.26*wave,.17*breath-.32*wave,.145*breath-.16*wave);
   shift(flute,-.083*wave,.14*breath-.036*wave,.112*wave);
   kick(.064*wave,0,.04*wave,0,0);
   drift.forEach((n,i)=>{const u=t-.055*i,b=P(u,.29,.465,.703),c=P(u,.5,.622,.779);
    bend(n,.083*b-.064*c,.061*b,-.15*b+.116*c);});
  }
 },
 'ghost':{
  'ghost-glimpse':({t,bend,shift})=>{
   const look=P(t,0,.155,.50), lean=P(t,.115,.39,.7), chase=P(t,.35,.528,.85);
   bend('cowl',-.098*look,.238*look-.08*chase,0);
   ghostTurn(bend,shift,.236*lean-.068*chase);
   bend('shoulder.left',.112*lean,-.105*lean,.09*lean);
   bend('elbow.left',.12*chase,0,-.053*chase);
  },
  'ghost-phase':({t,bend,shift})=>{
   const veil=H(t,0,.16,.42,.78), turn=H(t,.04,.225,.455,.825), fall=P(t,.48,.688,1);
   ghostTurn(bend,shift,-.462*turn+.058*fall);
   bend('cowl',.154*veil,.18*veil-.06*fall,-.068*veil);
   bend('shoulder.right',-.09*turn,.198*turn,.04*turn);
   bend('elbow.right',.07*turn,0,.04*turn);
  },
  'ghost-return':({t,bend,shift})=>{
   const hide=P(t,0,.215,.45), returner=P(t,.24,.45,.746), tail=P(t,.461,.65,1);
   ghostTurn(bend,shift,-.295*hide+.414*returner-.056*tail);
   bend('cowl',.074*hide-.069*returner,.154*hide-.19*returner,.027*tail);
   bend('shoulder.left',-.122*hide,0,-.07*hide);
   bend('shoulder.right',.114*returner,-.086*returner,.078*returner);
   bend('elbow.right',-.13*returner,-.042*returner,.055*tail);
  },
  'ghost-meet':({t,bend,shift})=>{
   const left=P(t,0,.215,.63), right=P(t,.14,.452,.76), join=H(t,.25,.405,.58,.87), drain=P(t,.61,.755,1);
   ghostTurn(bend,shift,-.119*left+.19*right-.062*drain);
   bend('cowl',.11*join,.093*left-.056*right,0);
   bend('shoulder.left',.105*left,.062*join,.085*left);
   bend('shoulder.right',.103*right,-.096*join,-.065*right);
   bend('elbow.left',.11*join,-.07*join,0);
   bend('elbow.right',.093*join,.05*join,0);
  }
 },
 'bone-dragon':{
  'b-spine-tap':({t,bend})=>{
   const coil=P(t,0,.205,.433), point=P(t,.18,.385,.61), catchUp=P(t,.485,.654,.88);
   bend(neck,-.16*coil+.22*point,-.043*catchUp,0);
   bend(skull,.08*coil+.11*point,.083*point,-.03*point);
   bend('Tail hinge 04',0,.14*catchUp,-.045*catchUp);
   bend('Tail hinge 07',-.034*catchUp,-.18*catchUp,0);
  },
  'b-build-arch':({t,bend})=>{
   const rise=H(t,0,.28,.54,.93), crane=H(t,.13,.37,.59,.95), settle=P(t,.62,.79,1);
   bend(thor,-.143*rise+.021*settle,0,0);
   bend(neck,-.10*rise,0,0);bend(skull,.095*crane,0,0);
   ['L','R'].forEach((side,i)=>{
    const sign=i?1:-1; const u=t-i*.025;const a=H(u,.09,.33,.60,.94),b=P(u,.215,.425,.81);
    bend('Wing scapular lift '+side,-.046*a,.077*sign*a,.23*sign*a);
    bend('Wing elbow fork '+side,.145*b,-.074*sign*b,.115*sign*b);
    bend('Wing carpal hub '+side,-.11*b,.13*sign*b,0);
   });
   bend('Tail hinge 01',.089*rise,0,0);
  },
  'b-press-arch':({t,bend})=>{
   const duck=H(t,0,.225,.54,.96), mute=P(t,.49,.66,.955);
   bend(neck,.17*duck,0,0);bend(skull,.10*duck,0,0);
   ['L','R'].forEach((side,i)=>{
    const sign=i?1:-1,u=t-i*.062,a=H(u,.015,.205,.48,.9),b=H(u,.068,.285,.52,.89);
    bend('Wing scapular lift '+side,.07*a,-.27*sign*a,.092*sign*a);
    bend('Wing elbow fork '+side,-.12*a,-.18*sign*b,.035*sign*b);
    bend('Wing carpal hub '+side,.17*b,-.13*sign*b,.04*sign*b);
    bend(['Wing ray '+side+'2','Wing ray '+side+'3'],.071*mute,.092*sign*b,0);
   });
   bend('Tail hinge 04',0,.091*mute,0);
  },
  'b-break-lintel':({t,bend})=>{
   const build=H(t,0,.28,.34,.535), cast=P(t,.36,.558,.733), echo=P(t,.53,.725,1);
   bend(thor,-.122*build+.079*cast-.022*echo,.03*cast,0);
   bend(neck,-.105*build+.255*cast,0,0);
   bend(skull,.035*build+.126*cast-.062*echo,-.032*cast,0);
   ['L','R'].forEach((side,i)=>{
    const sign=i?1:-1,u=t-i*.03,b=P(u,.34,.618,.925);
    bend('Wing scapular lift '+side,-.08*build+.06*b,0,sign*(.149*build-.097*b));
    bend('Wing elbow fork '+side,.131*b,.139*sign*b,-.068*sign*b);
    bend('Wing carpal hub '+side,.13*b,0,.11*sign*b);
   });
   [2,4,6,8].forEach((i,j)=>{const q=P(t-j*.035,.41,.633,.879);bend('Tail hinge 0'+i,.039*q,.082*q,0);});
  }
 },
 'nine-tower':{
  'lower-lantern':({t,bend,kick})=>{
   const unclip=P(t,.02,.19,.43), swing=H(t,.13,.29,.48,.82), seat=P(t,.68,.795,1);
   bend(low,.16*unclip+.39*swing-.041*seat,0,0);
   heel(kick,.47*swing-.05*seat,-.023*swing);
  },
  'upper-mirror':({t,bend,kick})=>{
   const raise=H(t,0,.255,.53,.92), ring=P(t,.45,.608,.85), settle=P(t,.73,.848,1);
   bend(high,-.49*raise+.076*ring,0,0);
   heel(kick,-.68*raise+.061*settle,.045*raise-.012*ring);
  },
  'two-storeys':({t,bend,kick})=>{
   const foot=P(t,.02,.287,.57), crown=P(t,.30,.61,.91), settle=P(t,.75,.865,1);
   bend(low,.46*foot+.09*crown,0,0);
   bend(high,-.07*foot-.47*crown,0,0);
   heel(kick,.40*foot-.58*crown+.065*settle,-.036*foot+.043*crown);
  },
  'drop-glass':({t,bend,kick})=>{
   const loosen=P(t,0,.207,.437), stow=P(t,.205,.487,.70), returner=P(t,.5,.729,1);
   bend(high,-.385*loosen+.135*stow-.055*returner,0,0);
   heel(kick,-.53*loosen+.24*stow-.085*returner,.026*loosen-.02*stow);
  }
 }
};

export const relicMeta = {
 'clear-hammer':{
  'tap-weight':{label:'叩柄',ms:445,story:'绕原握点短叩，柄和厚端面一起止住。'},
  'ground-anvil':{label:'立砧',ms:530,story:'厚端横住，压下半拍，卸力后才回位。'},
  'break-brace':{label:'崩棱',ms:632,story:'缓举急落，厚端止住，柄再回震。'},
  'reverse-core':{label:'震步',ms:515,story:'先短退卸力，从另一面翻转回势。'}
 },
 'sea-flute':{
  'tap-flute':{label:'叩管第一折',ms:448,story:'短抬笛首，末端织穗传回一声。'},
  'borrow-half':{label:'留半拍',ms:562,story:'收笛停住，端上的挂带晚半拍静下来。'},
  'slice-note':{label:'截音换拍',ms:499,story:'先收拍再反转转笛，五节织带逐段跟手。'},
  'tail-tone':{label:'尾音推潮',ms:612,story:'慢举笛口、沉送尾音，挂带回波从近到远。'}
 },
 'ghost':{
  'ghost-glimpse':{label:'留影点袭',ms:472,story:'兜帽先探，肩袖接上，衣帘绕右脚一侧收转。'},
  'ghost-phase':{label:'错相闪身',ms:519,story:'身形缩回领内，肩袖侧收，衣帘始终依附身体。'},
  'ghost-return':{label:'穿幕折回',ms:549,story:'先压一侧再反折，交替两肩领袖，右脚不横移。'},
  'ghost-meet':{label:'重影合身',ms:588,story:'左右袖分拍合向中线，再随中轴回收。'}
 },
 'bone-dragon':{
  'b-spine-tap':{label:'椎节叩点',ms:465,story:'两节颈椎先后前点，头骨回收后尾尖反弹。'},
  'b-build-arch':{label:'折骨立架',ms:566,story:'四爪原地，肋架起，双翼先托后展。'},
  'b-press-arch':{label:'借骨梁遮息',ms:549,story:'双肘依次收近胸架，颅下沉躲到骨翼内侧。'},
  'b-break-lintel':{label:'拆梁回砸',ms:624,story:'肋架先提后折压，翼肘晚收、尾椎分节卸力。'}
 },
 'nine-tower':{
  'lower-lantern':{label:'点底层灯',ms:475,story:'低檐锁片先开再轻叩，上檐保持原位。'},
  'upper-mirror':{label:'悬上层镜',ms:552,story:'转到上檐一面，高处锁片抬起并稳住半拍。'},
  'two-storeys':{label:'九层照合',ms:583,story:'低檐起势后高檐接上，两道锁片沿相反方向走。'},
  'drop-glass':{label:'撤灯散辉',ms:521,story:'只拨上檐锁片，回转扣住再落座，不碰低檐。'}
 }
};
