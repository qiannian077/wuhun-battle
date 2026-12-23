// Wave7 recovery. Pure scene presentation for fictional gallery objects.
// No game state, attack simulation, equipment operation or rig changes.
const S=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const P=(t,a,m,b)=>t<m?S((t-a)/(m-a)):S((b-t)/(b-m));
const H=(t,a,c,d,b)=>S((t-a)/(c-a))*(1-S((t-d)/(b-d)));
const prism='Floating prism group', frame='Primary collectible display pivot';
const shard=['I | broken prism, raised broad ridge','II | floating refraction facet','III | blunt suspended shard'];
const pivotY=[.327,.971,1.365];
const shell=i=>'Independent suspended shell fragment '+i;
const dragon='Outer independent dragon display carriage';
const roof=['Open pavilion roof edge; no solid bar',
 'One of three separated slim lattice columns 0','One of three separated slim lattice columns 1',
 'One of three separated slim lattice columns 2','Rear pavilion finial display seat'];
const slab='Exhibit indexing pivot', ring='Far independent ring shuttle pivot';
const wood='Horizontal display branch latch', cord='Delayed cord swing stem';

function around(bend,shift,n,x,y,z,X,Y,Z){
 const cx=Math.cos(x),sx=Math.sin(x),cy=Math.cos(y),sy=Math.sin(y),cz=Math.cos(z),sz=Math.sin(z);
 const a=cz*X-sz*Y,b=sz*X+cz*Y,c=cy*a+sy*Z,d=-sy*a+cy*Z;
 bend(n,x,y,z);shift(n,X-c,Y-cx*b+sx*d,Z-sx*b-cx*d);
}
function brokenPrisms(bend,shift,a,b,c){
 [a,b,c].forEach((w,i)=>around(bend,shift,shard[i],.078*w,.24*w,-.082*w,i===2?.036:0,pivotY[i],.004));
}
function tide(bend,shift,i,x,y,z,look,spread){
 bend(shell(i),.089*spread,look,.118*spread);
 shift(shell(i),x,y,z);
}

export const relic7Poses={
 'seven-sword':{
  'straight-cut':({t,bend,shift})=>{
   const read=P(t,0,.27,.606),glint=P(t,.19,.441,.823),last=P(t,.63,.79,1);
   bend(frame,0,.414*read-.069*last,.107*read);
   bend(prism,-.025*glint,.092*glint,-.055*glint);
   shift(prism,.028*read,.041*glint,0);
   brokenPrisms(bend,shift,.24*read,.39*glint,.62*P(t,.3,.576,.948));
  },
  'return-cut':({t,bend,shift})=>{
   const arc=H(t,0,.253,.444,.892),tip=P(t,.21,.493,.894),second=P(t,.522,.734,1);
   bend(frame,.023*arc,-.506*arc+.12*second,-.077*arc);
   bend(prism,.074*tip,-.135*tip,.064*tip);
   shift(prism,-.037*arc,.036*tip,-.052*arc);
   brokenPrisms(bend,shift,-.4*arc,-.42*tip,-.51*second);
  },
  'sheathed-ridge':({t,bend,shift})=>{
   const braces=H(t,0,.202,.566,.958),catcher=P(t,.33,.639,1);
   bend(frame,0,.13*braces-.047*catcher,-.16*braces);
   bend(prism,.11*braces,-.041*catcher,.055*braces);
   shift(prism,0,.107*braces,-.018*catcher);
   brokenPrisms(bend,shift,.08*braces,-.13*braces,.38*catcher);
  },
  'meet-arcs':({t,bend,shift})=>{
   const route=H(t,0,.2,.285,.489),echo=P(t,.224,.493,.843),lock=P(t,.643,.806,1);
   bend(frame,.071*route-.051*echo,.342*route-.49*echo+.092*lock,.112*route-.126*echo);
   bend(prism,-.062*route+.084*echo,.148*route-.132*echo,.041*lock);
   shift(prism,.059*route-.068*echo,.055*(route+echo),.029*echo);
   brokenPrisms(bend,shift,.55*route-.47*echo,.41*echo-.11*route,-.72*route+.42*lock);
  }
 },
 'sea-spear':{
  'sea-peg':({t,bend,shift})=>{
   const node=H(t,0,.205,.466,.81),twins=P(t,.442,.634,1);
   tide(bend,shift,1,0,-.070*node,.039*node,-.226*node,.56*node);
   tide(bend,shift,0,-.053*twins,.031*twins,-.03*twins,.13*twins,-.5*twins);
   tide(bend,shift,2,.035*twins,.045*twins,-.036*twins,-.15*twins,.46*twins);
  },
  'sea-ramp':({t,bend,shift})=>{
   const left=H(t,0,.248,.536,.923),right=H(t,.054,.29,.541,.961),echo=P(t,.30,.535,1);
   tide(bend,shift,0,-.133*left,.065*left,-.073*left,.221*left,-.76*left);
   tide(bend,shift,1,0,.06*echo,.097*echo,-.132*echo,.36*echo);
   tide(bend,shift,2,.122*right,.071*right,-.052*right,-.224*right,.91*right);
  },
  'sea-bore':({t,bend,shift})=>{
   const l=P(t,0,.24,.616),m=P(t,.109,.416,.81),r=P(t,.245,.581,1);
   tide(bend,shift,0,-.087*l,.056*l,-.086*l,.31*l,.69*l);
   tide(bend,shift,1,.024*m,.119*m,.109*m,-.279*m,-.63*m);
   tide(bend,shift,2,.111*r,.071*r,-.074*r,.316*r,.66*r);
  },
  'sea-swell':({t,bend,shift})=>{
   const lag=P(t,0,.218,.504),m=P(t,.167,.485,.841),c=P(t,.532,.724,1);
   tide(bend,shift,0,-.126*m,.058*lag,-.076*m,.283*m-.088*c,-.69*m);
   tide(bend,shift,1,0,.023*m,.093*lag+.068*c,-.25*lag+.09*c,.56*lag);
   tide(bend,shift,2,.108*m,.043*m,-.075*c,-.267*m+.073*c,.79*m);
  }
 },
 'dragon-staff':{
  'staff-spiral':({t,bend})=>{
   const tour=P(t,0,.397,.846),ripple=P(t,.33,.61,1);
   bend(dragon,0,.32*tour-.111*ripple,0);
  },
  'staff-pillar':({t,bend})=>{
   const fixed=H(t,0,.228,.542,.931),top=P(t,.102,.32,.729),settle=P(t,.582,.764,1);
   bend(dragon,0,.467*fixed-.063*settle+.029*top,0);
   bend(roof,0,-.111*top-.185*fixed+.073*settle,0);
  },
  'staff-sweep':({t,bend})=>{
   const pre=P(t,0,.231,.471),body=P(t,.221,.555,.9),tail=P(t,.567,.743,1);
   bend(dragon,0,.128*pre-.316*body+.071*tail,0);
  },
  'staff-wraparound':({t,bend})=>{
   const body=H(t,0,.156,.403,.779),rim=P(t,.201,.462,.851),stop=P(t,.553,.732,1);
   bend(dragon,0,-.183*body+.200*rim+.048*stop,0);
  }
 },
 'etched-rod':{
  'rod-etch':({t,bend,shift})=>{
   const see=P(t,0,.303,.767),follow=P(t,.281,.516,1);
   bend(slab,0,.31*see-.056*follow,0);
   bend(ring,0,-.186*follow,0);shift(ring,0,.034*follow,0);
  },
  'rod-groove':({t,bend,shift})=>{
   const back=H(t,0,.244,.538,.92),pause=P(t,.466,.688,1);
   bend(slab,0,-.372*back+.067*pause,0);
   bend(ring,0,.097*pause,0);shift(ring,0,.022*back,0);
  },
  'rod-jolt':({t,bend,shift})=>{
   const hop=P(t,0,.228,.581),flip=P(t,.167,.424,.742),after=P(t,.481,.726,1);
   bend(ring,0,-.204*hop+.104*after,0);shift(ring,0,.065*hop+.014*after,0);
   bend(slab,0,.283*flip-.192*after,0);
  },
  'rod-seal':({t,bend,shift})=>{
   const seat=H(t,0,.246,.495,.87),fold=P(t,.357,.666,1);
   bend(slab,0,.464*seat-.169*fold,0);
   bend(ring,0,.158*seat-.214*fold,0);shift(ring,0,.052*seat+.021*fold,0);
  }
 },
 'dragon-wand':{
  'dw-top':({t,bend})=>{
   const open=P(t,0,.260,.662),extra=P(t,.36,.602,1);
   bend(wood,-.034*open,.216*open,.121*open);
   bend(cord,-.13*extra,.098*extra,-.164*extra);
  },
  'dw-bottom':({t,bend})=>{
   const lean=H(t,0,.258,.513,.92),delay=P(t,.42,.686,1);
   bend(wood,.138*lean,-.241*lean,-.115*lean);
   bend(cord,.173*delay,-.139*delay,.231*delay);
  },
  'dw-rack':({t,bend})=>{
   const bank=H(t,0,.302,.553,.92),delay=P(t,.32,.61,1);
   bend(wood,-.079*bank,.363*bank,.061*bank);
   bend(cord,-.026*bank,.224*delay,-.198*delay);
  },
  'dw-sweep':({t,bend})=>{
   const a=H(t,0,.238,.308,.51),b=P(t,.216,.493,.841),after=P(t,.568,.76,1);
   bend(wood,.065*a-.091*b,-.283*a+.259*b-.096*after,.069*a-.079*b);
   bend(cord,-.124*b+.15*after,.198*b-.115*after,.218*b-.21*after);
  }
 }
};
const metadata={
 'seven-sword':{
  'straight-cut':['正锋绘弧',470,'三片断棱分别朝向光面，固定基线不移。'],
  'return-cut':['回锋画圈',519,'先换到裂月另一面，最上方钝棱后来回摆。'],
  'sheathed-ridge':['鞘沿挡线',532,'展棱抬过原留空，裂月两边保持分离，再回原位。'],
  'meet-arcs':['两弧归匣',605,'沿展件竖轴转两相，三块断棱都不接在一起。']},
 'sea-spear':{
  'sea-peg':['插矛定位',479,'仅居中潮壳虚悬下沉，两边晚应、台座不动。'],
  'sea-ramp':['压水矛尾',544,'左右壳并未相接，先后向外张并停一拍。'],
  'sea-bore':['沿标穿线',559,'分开的壳片显出内壁，各自退回不同的弧层。'],
  'sea-swell':['退浪拖尖',597,'左右潮壳先退，中间最后回到原悬位。']},
 'dragon-staff':{
  'staff-spiral':['盘龙迴握',491,'亭柱和顶饰固定，外面脊鳞整环绕过一面后偏相返回。'],
  'staff-pillar':['竖棍换轴',522,'外龙和配套亭座在同一中心相向转，柱顶和饰件仍固定成一体。'],
  'staff-sweep':['脱盘扫角',579,'外笼先偏转预摆，后来回向另一侧；亭柱和檐顶固定。'],
  'staff-wraparound':['环架打腕',531,'外笼反角沿座回，脊部迟过中线；浮雕保持一件。']},
 'etched-rod':{
  'rod-etch':['回把描纹',477,'釉足留在底托，石面显示正侧细纹，独立顶环晚动。'],
  'rod-groove':['抵地翻纹',535,'背侧云形纹停住一拍，带孔顶饰才回到原位置。'],
  'rod-jolt':['震出暗线',552,'顶环沿座轻升再落，刻纹两侧才依次显现。'],
  'rod-seal':['合纹藏劲',516,'正面细纹朝外停一拍，再回原槽，细顶环晚些复位。']},
 'dragon-wand':{
  'dw-top':['龙首点尺',482,'上刻花纹向前换一面，挂绳迟一拍，竖座保持不动。'],
  'dw-bottom':['杖根下刻',531,'上横枝从较低一面徐转，露出竖座旁原有的留空。'],
  'dw-rack':['横杖换面',543,'横枝缓慢偏转再停，从另一侧看雕缝和悬首。'],
  'dw-sweep':['双刻借脊',592,'原展轴两次换面，装饰绳拖后一拍落回原垂线。']}
};
export const relic7Meta=Object.fromEntries(Object.entries(metadata).map(([id,list])=>[id,
 Object.fromEntries(Object.entries(list).map(([key,[label,ms,story]])=>[key,{label,ms,story}]))]));
