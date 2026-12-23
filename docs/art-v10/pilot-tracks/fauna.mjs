/* Signed formal GLBs / V9 original moves. Additive local XYZ radians and local metre offsets.
   Grounded animal poses are checked against the signed rest frame; no damage or combat dependency. */
const e=(t,a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
const a=(t,i,j,k,l)=>e(t,i,j)-e(t,k,l);
const p=(t,i,j)=>{const u=(t-i)/(j-i);return u>0&&u<1?Math.sin(Math.PI*u)**2:0};
const pair=['L','R'];
const digits=i=>String(i).padStart(2,'0');

const rabbit={
 'heel-tip':({t,bend,shift})=>{
   const up=a(t,0,.23,.36,.48), tap=a(t,.33,.49,.53,.73), settle=p(t,.51,.96);
   shift('Pelvis',-.025*up, .016*up+.012*tap,-.035*up-.012*tap);
   bend('Neck',.105*up-.17*tap,0,-.03*up); bend('Head',-.05*up+.10*tap,0,.05*up);
   bend('Ear base.L',-.20*up+.125*settle,.03*up,-.04*up);bend('Ear edge.L',-.30*a(t,.12,.35,.49,.80),0,0);
   bend('Ear base.R',-.10*up+.17*settle,0,.10*up);bend('Tail',.16*tap,0,.08*up);
 },
 vault:({t,bend,shift})=>{
   const prep=a(t,0,.22,.27,.39), air=a(t,.25,.47,.54,.75), hush=p(t,.69,1);
   shift('Pelvis',0,.030*prep+.064*air,-.060*prep+.115*air-.026*hush);
   bend('Spine',-.20*prep+.20*air,0,-.05*air);bend('Chest',-.090*prep-.095*air,0,0);
   bend('Head',.17*prep+.31*air,0,-.13*air);bend('Ear base.L',-.50*air-.11*hush,0,-.10*prep);
   bend('Ear base.R',-.41*air-.13*hush,0,.13*prep);bend('Ear edge.L',-.23*p(t,.36,.92),0,0);
   bend('Ear edge.R',-.28*p(t,.41,.94),0,0);bend('Tail',-.38*air,0,-.08*air);
 },
 'double-step':({t,bend,shift})=>{
   const first=p(t,0,.49), second=p(t,.37,.88), down=p(t,.71,1);
   shift('Pelvis',.048*first-.048*second,.052*first+.041*second,.056*first-.014*second-.03*down);
   bend('Spine',-.10*first+.20*second,0,.105*first-.14*second);
   bend('Neck',.265*first-.09*second+.10*down,0,-.07*first+.04*second);
   bend('Head',-.065*first+.20*second,.04*first,-.06*second);
   bend('Ear base.L',-.30*first+.185*second,0,-.07*first);
   bend('Ear base.R',.11*first-.28*second,0,.07*second);
   bend('Ear edge.L',.23*p(t,.26,.62),0,0);bend('Ear edge.R',.30*p(t,.61,1),0,0);bend('Tail',0,0,.28*first-.25*second);
 },
 'overhead-flick':({t,bend,shift})=>{
   const draw=a(t,0,.23,.28,.43), transit=a(t,.26,.52,.57,.77), spot=a(t,.47,.67,.73,1);
   shift('Pelvis',-.06*draw+.14*spot,-.024*draw-.057*spot,.112*transit-.035*spot);
   bend('Pelvis',.055*draw,-.18*spot,.03*spot);bend('Spine',-.16*spot,.29*transit,-.05*spot);
   bend('Neck',-.22*transit,.21*transit+.13*spot,0);bend('Head',.13*spot,-.10*draw+.17*transit,0);
   bend('Ear base.L',-.33*transit,.08*spot,-.17*transit);
   bend('Ear base.R',-.42*transit,.13*spot,.09*transit);bend('Tail',0,.41*spot,-.13*transit);
 }
};
const catTail=(bend,t,start,end,amount,lag=.021)=>{
 for(let j=0;j<9;j++){const u=p(t,start+j*lag,end+j*lag);bend('Tail.'+digits(j),-.065*u*(1+j/9),.055*u,amount*u*(.52+.023*j))}
};
const cat={
 'low-prowl':({t,bend,shift})=>{
   const crouch=a(t,0,.28,.67,.97),reach=a(t,.21,.50,.60,.82),nose=p(t,.28,.84);
   shift('Pelvis',-.033*reach,.060*crouch,-.082*crouch);
   bend('Waist',.075*crouch,-.07*reach,.065*reach);
   bend('Chest',.14*crouch,-.04*reach,.03*reach);
   bend('Neck',.19*reach,.17*nose,.09*reach);bend('Skull',-.115*reach,-.13*reach,-.11*reach);
   bend('Ear.L',.12*crouch,0,-.16*crouch);bend('Ear.R',.21*crouch,0,.11*crouch);
   catTail(bend,t,.14,.79,-.081);
 },
 'slip-lantern':({t,bend,shift})=>{
   const brace=p(t,0,.48),slide=a(t,.19,.54,.67,1),spot=p(t,.36,.86);
   shift('Pelvis',.19*slide-.058*brace,-.03*slide,-.065*brace-.038*spot);
   bend('Pelvis',0,.165*slide,-.08*slide);bend('Waist',.045*brace,-.27*slide,.03*brace);
   bend('Chest',.10*brace,-.14*slide,-.095*spot);bend('Neck',-.096*spot,.26*spot,0);
   bend('Skull',.02*brace,.21*slide,-.06*spot);bend('Ear.R',0,0,.31*spot);
   catTail(bend,t,.17,.80,-.22,.018);
 },
 'side-rake':({t,bend,shift})=>{
   const coil=a(t,0,.26,.37,.52),sweep=a(t,.27,.48,.54,.78),set=p(t,.58,1);
   shift('Pelvis',.06*coil-.065*sweep,.008*coil+.04*sweep,-.047*coil+.021*sweep-.025*set);
   bend('Waist',.02*coil,.27*coil-.25*sweep,.095*coil);
   bend('Chest',-.21*coil-.12*sweep,-.24*coil+.31*sweep,-.08*coil+.103*sweep);
   bend('Neck',.145*coil+.20*sweep,.28*coil-.32*sweep,-.04*sweep);
   bend('Skull',.060*sweep,.10*sweep,.095*sweep);bend('Mandible',.125*sweep,0,0);
   catTail(bend,t,.26,.84,.17,.017);
 },
 'last-paw':({t,bend,shift})=>{
   const brake=a(t,0,.22,.43,.60),snap=a(t,.48,.64,.69,.89),drift=p(t,.64,1);
   shift('Pelvis',-.030*brake-.023*snap,-.040*brake+.003*snap,-.080*brake-.117*snap-.009*drift);
   bend('Pelvis',.01*brake,-.04*brake,0);bend('Waist',-.06*brake+.19*snap,.13*brake-.17*snap,0);
   bend('Chest',.12*brake+.09*snap,0,0);bend('Neck',-.20*brake+.25*snap,.16*brake-.095*snap,0);
   bend('Ear.L',.28*brake,0,-.19*snap);bend('Skull',-.07*brake+.09*snap,0,.15*snap);
   catTail(bend,t,.40,.85,-.16,.017);
 }
};

const wing=(bend,s,f,e0,w,n=0)=>{
 const sign=s==='L'?1:-1;
 bend('Protective shoulder.'+s,f,0,sign*n);
 bend('Braced elbow.'+s,e0,sign*.16*n,sign*.65*n);
 bend('Canted wrist.'+s,w,-sign*.10*n,-sign*.46*n);
};
const feather=(bend,s,t,from,to,amount)=>{
 const k=s==='L'?1:-1;
 for(let i=0;i<7;i++){const u=p(t,from+.018*i,to+.018*i);bend('Rime tip '+i+'.'+s,amount*u*(.62+i*.048),.04*k*u,.057*k*u)}
}
const shedding=(bend,t,from,to,A)=>{
 for(const [i,j] of [[-1,0],[0,1],[1,2]]){
  bend('Tail lozenge '+i,A*p(t,from+.025*j,to+.025*j),0,.08*i*p(t,from,to));
  bend('Tail lance '+i,-.58*A*p(t,from+.06+.018*j,to+.034+.018*j),0,0);
 }
};
const phoenix={
 'hoarfrost-pin':({t,bend})=>{
   const low=a(t,0,.24,.52,.88), skim=a(t,.12,.35,.51,.73), trail=p(t,.31,.97);
   bend('Cross chest',.19*low,0,.057*skim);bend('Neck base',.24*skim,0,-.02*low);bend('Head',-.101*skim,.03*skim,0);
   wing(bend,'L',.37*skim,-.14*skim,-.12*trail,.225*skim);
   wing(bend,'R',.29*skim,-.12*skim,-.16*trail,.282*skim);
   for(const s of pair)feather(bend,s,t,.22,.79,-.21);
   shedding(bend,t,.22,.85,.22);bend('Aft brace',-.47*a(t,0,.15,.61,.94),0,0)
 },
 'nest-wind':({t,bend})=>{
   const set=a(t,0,.26,.65,.98),cover=a(t,.08,.32,.68,.95),lock=a(t,.18,.40,.65,.99);
   bend('Cross chest',-.090*set,0,0);bend('Neck base',.21*set,0,0);bend('Head',.15*set,0,0);
   for(const s of pair){
    wing(bend,s,.34*cover,.36*lock,.10*lock,.34*cover);
    for(let j=0;j<5;j++)bend('Layer scale '+j+'.'+s,.155*a(t,.15+j*.022,.35+j*.017,.63,.91),0,0)
    feather(bend,s,t,.20,.89,.17);
   }
   bend('Aft brace',-.59*a(t,0,.14,.79,1),0,0)
 },
 'sheet-shear':({t,bend})=>{
   const pre=a(t,0,.23,.31,.48),cut=a(t,.22,.46,.526,.80),curl=p(t,.42,1);
   wing(bend,'L',.64*pre-.38*cut,.26*pre+.24*cut,.13*pre+.16*curl,.245*cut+0.32*a(t,0,.068,.25,.43));
   wing(bend,'R',.11*pre+.34*cut,.14*cut,-.06*cut,.19*cut+0.09*a(t,0,.10,.82,1));
   feather(bend,'L',t,.30,.77,.32);
   feather(bend,'R',t,.25,.79,-.14);
   bend('Cross chest',.05*pre+.12*cut,.081*cut,-.12*cut);
   bend('Head',.046*cut,.13*cut,.074*cut);
   shedding(bend,t,.30,.82,-.21);bend('Aft brace',-0.4*a(t,0,.105,.75,1),0,0)
 },
 whiteout:({t,bend,kick})=>{
   const pre=a(t,0,.19,.25,.34),rise=a(t,.18,.43,.475,.63),down=a(t,.445,.595,.64,.83),land=p(t,.69,1);
   kick(.04*rise, .228*rise+.142*down, -.032*down, -.05*rise, .025*rise);
   bend('Spine keel',.10*pre-.15*rise+.21*down,0,0);bend('Cross chest',-.16*rise+.25*down-.04*land,0,0);
   bend('Head',-.16*rise+.11*down+ .07*land,0,0);
   for(const s of pair) {
    wing(bend,s,.51*rise-.29*down,.26*rise-.16*down,-.15*down,.37*rise+.31*down);
    bend('Thigh.'+s,-.22*rise,0,0);bend('Tarsus.'+s,-.30*rise,0,0);bend('Foot.'+s,.32*rise,0,0);
    feather(bend,s,t,.50,.86,.23);
   }
   shedding(bend,t,.24,.88,.25);bend('Aft brace',-.62*a(t,0,.19,.68,.99),0,0)
 }
};

const fin=(bend,s,i,h,plane=0)=>{
 const k=s==='L'?1:-1;
 bend('Fin '+i+'.'+s,h,-k*.063*h,k*plane);
};
const rayTail=(bend,t,lo,hi,amt)=>{
 for(let j=0;j<9;j++){const u=p(t,lo+.022*j,hi+.022*j);bend('Tail '+digits(j),.15*amt*u,0,amt*u*(.65+.04*j))}
};
const manta={
 'manta-glide':({t,bend,kick})=>{
   const drive=p(t,.035,.88);
   kick(.092*drive,.041*drive,-.034*drive,0,.02*drive);
   bend('Thorax',-.10*drive,0,0);
   for(const s of pair)for(let i=0;i<4;i++){
    const u=t-.095*i, flow=.35*p(u,0,.47)-.205*p(u,.28,.70);
    fin(bend,s,i,flow*(1+.14*i),.11*flow)
   }
   rayTail(bend,t,.17,.78,.19);
 },
 'manta-rise':({t,bend,kick})=>{
   const unload=a(t,0,.23,.26,.33), bank=a(t,.20,.49,.54,.87), turn=p(t,.35,1);
   kick(.125*bank,.201*bank,-.025*unload,.21*bank,-.15*bank);
   bend('Thorax',.10*unload-.20*bank,.019*turn,0);bend('Rostrum',-.15*bank,0,-.12*turn);
   for(let i=0;i<4;i++){
    fin(bend,'L',i,.49*bank*(1-.13*i)-.075*unload,-.12*turn);
    fin(bend,'R',i,-.25*bank*(1-.15*i)+.10*unload,.09*turn);
   }
   bend('Pelvic lobe.L',.21*bank,0,0);bend('Pelvic lobe.R',-.19*bank,0,0);
   rayTail(bend,t,.24,.74,-.30);
 },
 'manta-shadow':({t,bend,kick})=>{
   const veil=a(t,0,.31,.68,1), close=a(t,.07,.35,.65,.97);
   kick(0,-.204*veil,0,0,0);
   bend('Thorax',.08*veil,0,0);bend('Rostrum',.17*veil,0,0);
   for(const s of pair){
    fin(bend,s,0,.14*veil,-.26*veil);
    fin(bend,s,1,-.047*close,-.17*close);
    fin(bend,s,2,-.25*close,-.028*close);
    fin(bend,s,3,-.38*close,.10*close);
    bend('Head leaf hinge.'+s,.14*close,0,s==='L'?-.32*close:.32*close)
   }
   bend('Dorsal base',.42*close,0,0);bend('Dorsal fin',-.20*close,0,0);
   rayTail(bend,t,.15,.73,.062)
 },
 'manta-double':({t,bend,kick})=>{
   const spread=a(t,.02,.25,.30,.41), pinch=a(t,.29,.44,.49,.66), second=a(t,.51,.64,.69,.91);
   kick(.044*spread+.095*second,.02*spread-.06*second,0, -.07*pinch,0);
   bend('Rostrum',-.12*spread+.085*pinch+.21*second,0,-.065*second);
   bend('Ventral jaw',.30*spread+.09*second,0,0);
   for(const s of pair){
    const k=s==='L'?1:-1;
    bend('Head leaf hinge.'+s,-.22*spread+.14*pinch+.24*second,-.05*k*second,k*(.32*spread-.54*pinch-.20*second));
    bend('Head leaf tip.'+s,.20*spread+.26*pinch+.37*second,0,k*(.087*spread-.19*pinch-.12*second));
    for(let i=0;i<4;i++)fin(bend,s,i,-.06*spread+.12*second*(1-.19*i),.045*second)
   }
   rayTail(bend,t,.46,.81,.14)
 }
};

/* All 26 Jade Snake bones are Armature siblings. Rebuild the medial line
   by rotating rest-segment vectors, never scaling it to fit a shape. Then
   rotate both face shells about the same head pivot before opening the jaw. */
const serpentRest= [[[-0.28,0.015829,1.585],[-0.673683,-0.073728,-0.073728,0.731628]],[[-0.248136,0.02835,1.435094],[-0.66216,-0.17079,-0.17079,0.70937]],[[-0.174459,0.038533,1.296526],[-0.633446,-0.26454,-0.26454,0.677335]],[[-0.063027,0.047777,1.181135],[-0.612447,-0.315174,-0.315174,0.65287]],[[0.067732,0.056162,1.082602],[-0.623233,-0.298594,-0.298594,0.658228]],[[0.195533,0.063651,0.975364],[-0.647673,-0.24749,-0.24749,0.676769]],[[0.30685,0.070195,0.847307],[-0.678552,-0.152985,-0.152985,0.701968]],[[0.379629,0.075764,0.691233],[-0.697475,-0.018505,-0.018505,0.716131]],[[0.388756,0.080365,0.517083],[-0.687737,0.128839,0.128839,0.702723]],[[0.32562,0.084037,0.352607],[-0.651862,0.25913,0.25913,0.663913]],[[0.204535,0.086853,0.222759],[-0.616776,0.337384,0.337384,0.626045]],[[0.054857,0.088909,0.125557],[-0.602863,0.364178,0.364178,0.609349]],[[-0.103134,0.090316,0.041552],[-0.619461,0.337399,0.337399,0.623371]],[[-0.253206,0.091185,-0.055906],[-0.659223,0.253404,0.253404,0.661058]],[[-0.372633,0.091618,-0.188543],[-0.696219,0.122788,0.122788,0.696509]],[[-0.433364,0.091689,-0.355402],[-0.697326,-0.043159,-0.043159,0.714151]],[[-0.411895,0.095874,-0.530254],[-0.641828,-0.19414,-0.19414,0.716014]],[[-0.319921,0.113447,-0.677444],[-0.58407,-0.278979,-0.278979,0.709368]],[[-0.195575,0.141371,-0.793398],[-0.55861,-0.282118,-0.282118,0.727169]],[[-0.072387,0.178173,-0.904318],[-0.568753,-0.206575,-0.206575,0.768878]],[[0.019905,0.222877,-1.036124],[-0.577169,-0.094566,-0.094566,0.805599]],[[0.06278,0.274661,-1.185647],[-0.564507,0.029261,0.029261,0.82439]],[[0.04972,0.332658,-1.334923],[-0.535435,0.114875,0.114875,0.828805]],[[0.000427,0.395601,-1.470354],[-0.511858,0.181458,0.181458,0.819846]],[[-0.016302,0.431553,-1.497126],[-0.585403,0.190411,0.190411,0.764716]],[[-0.082656,0.397878,-1.603315],[-0.585403,0.190411,0.190411,0.764716]]];
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const mulQ=([x,y,z,w],[u,v,s,t])=>[
 w*u+x*t+y*s-z*v,w*v+y*t+z*u-x*s,w*s+z*t+x*v-y*u,w*t-x*u-y*v-z*s];
const invQ=([x,y,z,w])=>[-x,-y,-z,w];
const around=(o,yaw,pitch)=>{
 const x=Math.sin(pitch/2),y=Math.sin(yaw/2),cx=Math.cos(pitch/2),cy=Math.cos(yaw/2);
 return [cy*x,y*cx,-y*x,cy*cx];
};
const rotateBy=(u,r)=>mulQ(mulQ(r,[...u,0]),invQ(r)).slice(0,3);
const xyzFromQ=([x,y,z,w])=>{
 const m13=2*(x*z+y*w), m11=1-2*(y*y+z*z), m12=2*(x*y-z*w);
 const m23=2*(y*z-x*w),m33=1-2*(x*x+y*y);
 return [Math.atan2(-m23,m33),Math.asin(Math.max(-1,Math.min(1,m13))),Math.atan2(-m12,m11)];
};
function serp({bend,shift},phase,open=0,tail=[0,0,0],stamp=0){
 const Q=q=>around(0,...phase(q));
 const sol=[add(serpentRest[0][0],tail)];
 for(let i=1;i<24;i++)sol.push(add(sol[i-1],rotateBy(sub(serpentRest[i][0],serpentRest[i-1][0]),Q((i-.5)/23))));
 const place=(i,n,p,r)=>{
  const [o,ref]=serpentRest[i];
  shift(n,...sub(p,o));
  bend(n,...xyzFromQ(mulQ(mulQ(invQ(ref),r),ref)));
 };
 for(let i=0;i<24;i++)place(i,'Axial '+digits(i),sol[i],Q(i/23));
 const r=Q(1), last=serpentRest[23][0], head=rotateBy(sub(serpentRest[24][0],last),r);
 const d=stamp===0?r:mulQ(r,around(0,stamp,0));
 const face=add(sol[23],head);
 place(24,'Cranial tilt',face,d);
 const jaw=add(face,rotateBy(sub(serpentRest[25][0],serpentRest[24][0]),d));
 const openQ=[Math.sin(-open/2),0,0,Math.cos(open/2)];
 // Lower jaw local hinge has X as the opening axis. This separate rotation
 // does not move the pivot and does not pull the cheek skin off the skull.
 place(25,'Lower mandible',jaw,mulQ(d,mulQ(mulQ(serpentRest[25][1],openQ),invQ(serpentRest[25][1]))));
}
const snake={
 'taste-the-draft':ctx=>{
   const {t}=ctx;
   const nose=.49*p(t,0,.54)-.36*p(t,.32,.93), sniff=p(t,.16,.83);
   serp(ctx,q=>[e(q,.54,.93)*nose,.095*sniff*q**7],
    .155*p(t,.13,.45)+.115*p(t,.47,.81),[0,0,0],nose*.18);
 },
 'fold-neck':ctx=>{
   const {t}=ctx;
   const recoil=a(t,0,.245,.62,1),wait=a(t,.16,.33,.57,.83);
   serp(ctx,q=>[.39*recoil*e(q,.32,.68)+.33*wait*e(q,.54,.92),-.28*recoil*e(q,.57,.96)],
    .044*p(t,.54,.91),[0,0,0],.12*recoil);
 },
 'clear-dose':ctx=>{
   const {t}=ctx;
   const flow=q=>p(t,.075+(1-q)*.25,.64+(1-q)*.27);
   serp(ctx,q=>[.125*flow(q)*e(q,.40,.84)*Math.cos((q-.7)*2.1),
                .165*flow(q)*e(q,.49,.86)],
     .135*p(t,.50,.84),[0,0,0],-.05*p(t,.45,1));
 },
 'circuit-tail':ctx=>{
   const {t}=ctx;
   const tap=p(t,.02,.68);
   serp(ctx,q=>{
    const run=p(t,.08+q*.28,.62+q*.24),anchor=e(q,.57,.94);
    return [.37*run*(1-anchor)-.136*tap*Math.sin(q*7)*(1-anchor),.045*run*e(q,.45,.68)];
   },.052*p(t,.45,.85),[.092*tap,.008*tap,-.073*tap],-.19*p(t,.35,.86))
 }
};
export const faunaMeta={
 'soft-rabbit':{
  'heel-tip':{label:'点踵',ms:438,story:'一侧前掌快抬轻点，耳尖在落掌后短迟回弹。'},
  vault:{label:'留影翻',ms:565,story:'后腿蹬起，收掌缩耳，前掌先落而后足接住。'},
  'double-step':{label:'双踏',ms:570,story:'左右交替连踏，耳根在第二次触地后收住。'},
  'overhead-flick':{label:'落点换边',ms:519,story:'先把重量压向一侧，离地换到另一侧蹲稳。'},
 },
 'ghost-cat':{
  'low-prowl':{label:'低伏探爪',ms:552,story:'胸腹压低，前掌沿地探出，鼻尖跟爪，尾节留后。'},
  'slip-lantern':{label:'借影切侧',ms:527,story:'短侧步让出正面，外侧前掌先落，尾梢反向摆回。'},
  'side-rake':{label:'侧位裂影',ms:497,story:'肩先反拧，抬起的前掌横切，收肩时尾端才回。'},
  'last-paw':{label:'收步回爪',ms:603,story:'先后坐让位，短停后再迟落前掌。'},
 },
 'ice-phoenix':{
  'hoarfrost-pin':{label:'霜针掠羽',ms:478,story:'颈胸低掠，双翅以不等角度展滑，尖翎逐片落后。'},
  'nest-wind':{label:'冷翎拢风',ms:542,story:'双肩先开，肘腕与五层翼片依次抬起，护在胸侧。'},
  'sheet-shear':{label:'薄冰斜划',ms:467,story:'一翅在高位蓄势，单翼沿斜线折出，另一侧支稳。'},
  whiteout:{label:'融霜跃坠',ms:612,story:'展翅跃起并收脚，向下压翼，尾羽比前身更晚停。'},
 },
 manta:{
  'manta-glide':{label:'翻鳍贴流',ms:509,story:'同向胸鳍波从根滑到尖，随后回卷，尾尖才随流。'},
  'manta-rise':{label:'挑翼过堤',ms:538,story:'一侧挑翼抬过，对侧收低，胸背短暂斜立。'},
  'manta-shadow':{label:'阔鳍低伏',ms:526,story:'身位降下，根鳍横撑，外鳍边缘垂低成罩。'},
  'manta-double':{label:'头鳍抄流',ms:594,story:'双头鳍先张后卷，第二拍以钝短收鳍压住前身。'},
 },
 'jade-snake':{
  'taste-the-draft':{label:'探鳞试息',ms:487,story:'颈上段左右探气，下颌在两次小摆中各开合一次。'},
  'fold-neck':{label:'错脉退颈',ms:532,story:'头颈贴着盘身侧后撤，末段尾锚不随头回缩。'},
  'clear-dose':{label:'回剂散逆',ms:544,story:'中颈像放松的活结，起伏后逐节平息，头缓合颌。'},
  'circuit-tail':{label:'回环压棱',ms:603,story:'尾根先收，再以低波推到中身，头反向稳住。'},
 }
};

const baked = {
 "soft-rabbit": {
  "fps": 36,
  "joints": [
   "Fore upper.L",
   "Fore lower.L",
   "Fore paw.L",
   "Hind upper.L",
   "Hind lower.L",
   "Hind paw.L",
   "Fore upper.R",
   "Fore lower.R",
   "Fore paw.R",
   "Hind upper.R",
   "Hind lower.R",
   "Hind paw.R"
  ],
  "moves": {
   "heel-tip": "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",
   "vault": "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",
   "double-step": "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",
   "overhead-flick": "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"
  }
 },
 "ghost-cat": {
  "fps": 36,
  "joints": [
   "Fore upper.L",
   "Fore lower.L",
   "Fore foot.L",
   "Hind upper.L",
   "Hind lower.L",
   "Hind hock.L",
   "Hind foot.L",
   "Fore upper.R",
   "Fore lower.R",
   "Fore foot.R",
   "Hind upper.R",
   "Hind lower.R",
   "Hind hock.R",
   "Hind foot.R"
  ],
  "moves": {
   "low-prowl": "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",
   "slip-lantern": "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",
   "side-rake": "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",
   "last-paw": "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"
  }
 }
};
const recipes={'soft-rabbit':rabbit,'ghost-cat':cat,'ice-phoenix':phoenix,manta,'jade-snake':snake};
/* Only the cat/rabbit foot contacts are baked; action phrasing is above.
   Thirty-seven additive solver samples per move, 0.1mrad quantization. */
export const faunaPoses={};
for(const [id,moves] of Object.entries(recipes)){
 faunaPoses[id]={};
 for(const [move,pose] of Object.entries(moves)){
  const g=baked[id];
  if(!g){faunaPoses[id][move]=pose;continue}
  const raw=atob(g.moves[move]);
  const contacts=new Int16Array(raw.length/2);
  for(let i=0;i<contacts.length;i++)contacts[i]=raw.charCodeAt(2*i)|(raw.charCodeAt(2*i+1)<<8);
  const size=g.joints.length*3;
  faunaPoses[id][move]=ctx=>{
   pose(ctx);
   const j=Math.min(g.fps,Math.max(0,g.fps*ctx.t)),lo=Math.floor(j),hi=Math.min(lo+1,g.fps),u=j-lo;
   const val=i=>(contacts[size*lo+i]+(contacts[size*hi+i]-contacts[size*lo+i])*u)*1e-4;
   for(let i=0;i<size;i+=3)ctx.bend(g.joints[i/3],val(i),val(i+1),val(i+2));
  };
 }
}

