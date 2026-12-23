// A visual-only layer over six existing signed museum/fantasy forms. No
// inference of damage, healing, resource, enemy priority or actual action order.
const S=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const P=(t,a,m,b)=>t<m?S((t-a)/(m-a)):S((b-t)/(b-m));
const H=(t,a,c,d,b)=>S((t-a)/(c-a))*(1-S((t-d)/(b-d)));
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const mul=(a,k)=>a.map(x=>x*k);
const unit=a=>mul(a,1/(Math.hypot(...a)||1));
const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const qmul=([a,b,c,d],[x,y,z,w])=>[d*x+a*w+b*z-c*y,d*y-a*z+b*w+c*x,d*z+a*y-b*x+c*w,d*w-a*x-b*y-c*z];
const qi=([x,y,z,w])=>[-x,-y,-z,w];
const qa=(x,y,z)=>qmul(qmul([Math.sin(x/2),0,0,Math.cos(x/2)],[0,Math.sin(y/2),0,Math.cos(y/2)]),[0,0,Math.sin(z/2),Math.cos(z/2)]);
const spin=(q,v)=>qmul(qmul(q,[...v,0]),qi(q)).slice(0,3);
function euler(q){
 const [x,y,z,w]=unit(q);
 return [Math.atan2(2*(w*x-y*z),1-2*(x*x+y*y)),Math.asin(Math.max(-1,Math.min(1,2*(x*z+w*y)))),Math.atan2(2*(z*w-x*y),1-2*(y*y+z*z))];
}
const arcQuat=(a,b)=>{a=unit(a);b=unit(b);return unit([...cross(a,b),1+dot(a,b)]);};
const chryRay='Mobile · Ray florets and calyx shells';
const chryDisk='Mobile · Disc tubes and continuous receptacle';
const flower=[chryRay,chryDisk],fc=[.001,.939,.003];
function chrys(bend,shift,shape,x,y,z,cup,open){
 const d=sub(fc,spin(qa(x,y,z),fc));bend(flower,x,y,z);shift(flower,...d);
 shape?.(chryRay,0,cup);shape?.(chryRay,1,open);
}
const leg={"Femur axis L":[[-0.14800000190734863,0.9891730546951294,-0.028355538845062256],[-0.0746789202094078,1.4592807864866053e-11,-0.0044349003583192825,0.9971977472305298]],"Femur axis R":[[0.14800000190734863,0.9891730546951294,-0.028355538845062256],[-0.0746789202094078,-1.4592807864866053e-11,0.0044349003583192825,0.9971977472305298]],"Fixed foot L":[[-0.1679999977350235,0.10700000077486038,-0.026000000536441803],[0,0,0,1]],"Fixed foot R":[[0.1679999977350235,0.10700000077486038,-0.026000000536441803],[0,0,0,1]],"Lower limb axis L":[[-0.15199999511241913,0.5419999957084656,0.039000000804662704],[0.0740591511130333,0,-0.018229946494102478,0.997087299823761]],"Lower limb axis R":[[0.15199999511241913,0.5419999957084656,0.039000000804662704],[0.0740591511130333,0,0.018229946494102478,0.997087299823761]]};
function plantedLeg(bend,shift,side,hipDelta){
 const fname='Femur axis '+side,kname='Lower limb axis '+side,aname='Fixed foot '+side;
 const [p,q0]=leg[fname],[k,r]=leg[kname],[a]=leg[aname];
 const p2=add(p,hipDelta),u=unit(sub(a,p2)),d=Math.hypot(...sub(a,p2));
 const l=Math.hypot(...sub(k,p)),m=Math.hypot(...sub(a,k));
 const v=sub(k,p2),normal=unit(sub(v,mul(u,dot(v,u))));
 const f=(l*l-m*m+d*d)/(2*d),rise=Math.sqrt(Math.max(0,l*l-f*f));
 const k2=add(add(p2,mul(u,f)),mul(normal,rise));
 shift(fname,...hipDelta);shift(kname,...sub(k2,k));
 bend(fname,...euler(qmul(qmul(qi(q0),arcQuat(sub(k,p),sub(k2,p2))),q0)));
 bend(kname,...euler(qmul(qmul(qi(r),arcQuat(sub(a,k),sub(a,k2))),r)));
}
function knees(bend,shift,x,y,z){
 plantedLeg(bend,shift,'L',[x,y,z]);plantedLeg(bend,shift,'R',[x,y,z]);
 shift('Pelvis root',x,y,z);shift('Thorax counter twist',x,.76*y,.76*z);
}
const candy=['Central oblong with oblique-lip cavity.001','Side raised shoulder pinch.001','Oval folded-center bean.001'];
const candyDy=[.0389039665,.0331078768,.0328448415];
function bean(bend,shift,shape,i,{x=0,y=0,z=0,yaw=0,p=0}){
 // Signed contact shape raises each lowest contact vertex linearly; cancel
 // that local support rise, not the whole bean volume.
 bend(candy[i],0,yaw,0);shift(candy[i],x,y-(shape?candyDy[i]*p:0),z);shape?.(candy[i],0,p);
}
const casingNames=['Cured casing · single volume, folded end sleeves.001','Twine: two open bow loops with crossed lips -1.001','Twine: two open bow loops with crossed lips 1.001'];
function casing(bend,shift,shape,press,rebound,yaw,x,z){
 // A single connected casing, with separate end twines authored for the
 // same two signed targets. Apply both weights to all connected pieces.
 bend(casingNames,0,yaw,0);shift(casingNames,x,shape?Math.max(0,.00285*rebound-.0057*press):0,z);
 for(const n of casingNames){shape?.(n,0,press);shape?.(n,1,rebound);}
}
const seq=n=>Array.from({length:n},(_,i)=>i);
const vineR=seq(12).map(i=>'Ascending runner '+String(i).padStart(2,'0'));
const leafYs=[.19,.36,.54,.63,.83,.91,1];
const coilYs=[.29,.47,.72,.93];
function vine4(bend,shift,params,leafTip,coilTip){
 const [x,y,z,yaw]=params;
 const d=u=>{const f=S((u-.16)/.84);return [x*f,y*f,z*f+Math.sin(Math.PI*f)*x*.18];};
 vineR.forEach((n,i)=>{
  const u=i/11, w=S((u-.27)/.73);
  bend(n,0,yaw*w,0);shift(n,...d(u));
 });
 leafYs.forEach((u,i)=>{
  const a=d(u), cap=leafTip(i);
  shift(['Cupped leaf base '+i,'Cupped leaf curl '+i],...a);
  bend('Cupped leaf curl '+i,.085*cap,.16*cap,.095*cap);
 });
 coilYs.forEach((u,j)=>seq(9).forEach(i=>{
  const v=i/8, n='Grasp strand '+j+'.'+i, c=coilTip(j);
  const a=d(u+.035*v);
  const amp=(.009+.025*v)*Math.sin(Math.PI*v*.57)*c, s=(j%2)?1:-1;
  shift(n,a[0]+s*amp,a[1]+.026*v*c,a[2]+.028*c*v);
  bend(n,.072*v*c,.14*s*v*c,.102*v*c);
 }));
}
export const relic5Poses={
 'chrysanthemum':{
  'chry-fold':({t,bend,shift,shape})=>{
   const nod=P(t,0,.272,.724),cup=P(t,.082,.324,.695),rip=P(t,.43,.643,1);
   chrys(bend,shift,shape, .115*nod+.108*rip,-.113*nod-.065*rip,.041*nod,.53*cup,.13*rip);
  },
  'chry-hardpetal':({t,bend,shift,shape})=>{
   const brace=H(t,0,.214,.511,.929), rest=P(t,.56,.71,1);
   chrys(bend,shift,shape,.165*brace,-.184*brace,.039*rest,.73*brace,.12*rest);
  },
  'chry-reverse':({t,bend,shift,shape})=>{
   const curl=H(t,0,.211,.293,.49),orbit=P(t,.231,.514,.887),delay=P(t,.557,.763,1);
   chrys(bend,shift,shape,.126*curl+.159*orbit,-.191*curl+.09*orbit-.063*delay,-.027*orbit,.43*curl,.30*orbit);
  },
  'chry-unfold':({t,bend,shift,shape})=>{
   const remain=H(t,0,.255,.40,.68),release=H(t,.31,.61,.685,.991);
   chrys(bend,shift,shape,.147*remain+.14*release,-.159*remain-.027*release,.032*release,.54*remain,.55*release);
  }
 },
 'skeleton':{
  'bone-finger':({t,bend,shift})=>{
   const bow=P(t,0,.244,.621),glance=P(t,.144,.36,.707),lean=P(t,.489,.715,1);
   knees(bend,shift,.010*glance-.012*lean,-.020*bow,.016*bow);
   bend('Thorax counter twist',-.18*bow,.10*glance,.087*glance);
   bend('Elbow hinge R',-.18*glance,.10*glance,0);bend('Radial wrist R',.33*glance-.074*lean,0,-.057*glance);
   bend('Skull condyles',.113*bow-.066*lean,-.092*glance,0);
  },
  'bone-rack':({t,bend,shift})=>{
   const set=H(t,0,.243,.532,.912), late=P(t,.47,.714,1);
   knees(bend,shift,-.014*set,-.013*set,-.017*set);
   bend('Thorax counter twist',.139*set,.059*set,0);
   bend('Scapula hinge L',-.072*set,.144*set,-.13*set);
   bend('Scapula hinge R',-.067*set,-.12*set,.127*set);
   bend('Elbow hinge L',.194*set,0,.037*late);bend('Elbow hinge R',.176*set,0,-.064*late);
   bend('Skull condyles',-.107*set,0,-.049*late);
  },
  'bone-wheel':({t,bend,shift})=>{
   const set=P(t,0,.212,.493),turn=P(t,.205,.485,.821), re=P(t,.525,.743,1);
   knees(bend,shift,-.018*set+.019*turn,-.026*turn,-.014*set+.016*turn);
   bend('Thorax counter twist',-.154*turn,-.27*set+.35*turn-.087*re,.106*turn);
   bend('Elbow hinge L',.162*set-.18*turn,.096*turn,.145*turn);
   bend('Elbow hinge R',-.108*set+.17*turn,-.13*turn,-.111*turn);
   bend('Radial wrist R',-.18*re,.087*re,0);bend('Skull condyles',.137*re,-.093*turn,0);
  },
  'bone-rejoin':({t,bend,shift})=>{
   const l=H(t,0,.212,.422,.848),r=H(t,.115,.357,.552,.949),join=P(t,.348,.56,1);
   knees(bend,shift,-.012*l+.012*r,-.016*join,.004*r);
   bend('Thorax counter twist',.098*join,-.112*l+.132*r,-.067*l+.074*r);
   bend('Scapula hinge L',.117*l,.085*l,.089*l);bend('Scapula hinge R',.116*r,-.10*r,-.097*r);
   bend('Radial wrist L',.167*l,.071*join,0);bend('Radial wrist R',.166*r,-.069*join,0);
   bend('Skull condyles',-.096*join,.077*l-.054*r,0);
  }
 },
 'fire-shadow':{
  'shadow-low':({t,bend})=>{
   const tuck=H(t,0,.192,.38,.798),rise=P(t,.42,.645,1);
   bend('chest',-.196*tuck,.103*tuck,-.085*tuck);
   bend('neck',.154*tuck,-.067*tuck,.063*tuck);
   bend('forearm.L',.157*tuck,.091*tuck,-.045*rise);
   bend('crest.L.2',.136*rise,.075*rise,0);
   bend('ember.R.2',.098*rise,-.075*rise,.063*rise);
  },
  'shadow-rafter':({t,bend})=>{
   const lift=H(t,0,.26,.531,.91),second=P(t,.372,.594,1);
   bend('chest',.126*lift,-.055*lift,.069*lift);
   bend('neck',-.203*lift,.09*lift,0);
   bend('forearm.R',.163*lift,-.126*lift,.056*lift);bend('hand.R',.177*lift,0,.072*lift);
   bend('crest.R.2',-.17*second,.126*lift,0);
   bend('ember.L.2',.087*second,-.067*second,0);
  },
  'shadow-cross':({t,bend})=>{
   const high=H(t,0,.20,.296,.482),cross=P(t,.19,.457,.826),settle=P(t,.613,.784,1);
   bend('chest',.104*high-.173*cross,-.248*high+.268*cross-.061*settle,-.06*high+.085*cross);
   bend('neck',-.106*high+.077*cross,.127*high-.092*cross,0);
   bend('forearm.L',-.133*high+.153*cross,.074*cross,.08*cross);
   bend('forearm.R',.166*high-.146*cross,-.075*cross,.07*high);
   bend('ember.R.2',.104*settle,.079*settle,.08*settle);
   bend('veil.L.2',-.105*settle,0,.067*settle);
  },
  'shadow-step':({t,bend})=>{
   const toe=H(t,0,.183,.363,.675), strong=P(t,.136,.365,.773),trail=P(t,.47,.711,1);
   // foot.R and toe.R share the signed heel/toe seam pivot. Rotations cancel
   // on the toe, so the fore sole remains still as the heel clears and returns.
   bend('foot.R',-.224*toe,0,0);bend('toe.R',.224*toe,0,0);
   bend('chest',-.132*strong,.176*strong,.059*strong);
   bend('neck',.103*strong,-.088*strong,0);
   bend('forearm.R',.197*strong,-.08*strong,.053*strong);
   bend('crest.L.2',-.124*trail,.093*trail,0);bend('ember.L.2',.104*trail,-.054*trail,0);
  }
 },
 'candy':{
  'candy-click':({t,bend,shift,shape})=>{
   const click=P(t,.08,.313,.609),echo=P(t,.38,.613,1);
   bean(bend,shift,shape,0,{p:.68*click,z:-.075*click,yaw:-.24*click});
   bean(bend,shift,shape,1,{p:.34*echo,x:.047*echo,yaw:.07*echo});
  },
  'candy-split':({t,bend,shift,shape})=>{
   const open=H(t,0,.245,.51,.923), offset=P(t,.317,.538,1);
   bean(bend,shift,shape,0,{p:.57*open,z:.097*open,yaw:.075*offset});
   bean(bend,shift,shape,1,{p:.31*offset,x:.20*open,z:-.064*open,yaw:.15*open});
   bean(bend,shift,shape,2,{p:.49*offset,x:-.21*open,z:-.056*open,yaw:-.17*open});
  },
  'candy-crack':({t,bend,shift,shape})=>{
   const r=P(t,0,.296,.52), pull=P(t,.27,.46,.747),echo=P(t,.455,.685,1);
   bean(bend,shift,shape,1,{p:.76*pull,x:.096*r+.062*pull,z:.097*r,yaw:.49*r-.38*pull});
   bean(bend,shift,shape,0,{p:.47*echo,z:.061*echo,yaw:.11*echo});
   bean(bend,shift,shape,2,{p:.2*echo,x:-.049*echo,yaw:-.09*echo});
  },
  'candy-refill':({t,bend,shift,shape})=>{
   const mid=H(t,0,.224,.36,.73), r=P(t,.19,.401,.755),l=P(t,.331,.570,.940);
   bean(bend,shift,shape,0,{p:.63*mid,z:.113*mid,yaw:.121*mid});
   bean(bend,shift,shape,1,{p:.62*r,x:.068*r,z:-.023*r,yaw:-.19*r});
   bean(bend,shift,shape,2,{p:.64*l,x:-.063*l,z:-.025*l,yaw:.204*l});
  }
 },
 'sky-vine':{
  'sv-finger':({t,bend,shift})=>{
   const reach=P(t,0,.284,.60),tick=P(t,.28,.471,.771),slip=P(t,.565,.784,1);
   vine4(bend,shift,[.057*reach,-.013*tick,.052*reach,-.139*tick],i=>i>=4?.69*tick-.43*slip:0,j=>j===3?1.36*tick-.69*slip:j===2?.27*reach:0);
  },
  'sv-under':({t,bend,shift})=>{
   const reach=H(t,0,.26,.554,.907), swing=P(t,.24,.487,1);
   vine4(bend,shift,[-.034*reach,.041*reach,.058*reach,.225*reach],i=>[.22,.39,.69,1,.62,.49,.11][i]*swing,j=>[0,.72,.92,.51][j]*reach);
  },
  'sv-stop':({t,bend,shift})=>{
   const pre=P(t,0,.229,.451), stop=H(t,.17,.361,.506,.905),lag=P(t,.522,.742,1);
   vine4(bend,shift,[-.043*pre+.075*stop,.032*stop,-.041*stop,-.183*stop],i=>i>=3?-.69*stop+.39*lag:0,j=>j>=2?-.92*stop+.51*lag:.23*pre);
  },
  'sv-drag':({t,bend,shift})=>{
   const first=P(t,0,.234,.455),arc=P(t,.197,.533,.851),settle=P(t,.59,.764,1);
   vine4(bend,shift,[.062*first-.081*arc,-.019*first+.031*arc,.089*arc,.27*arc-.118*first],i=>.81*P(t-i*.031,.26,.455,.8),j=>[.22,.46,.67,.95][j]*arc-.4*settle);
  }
 },
 'sausage':{
  'pack-slices':({t,bend,shift,shape})=>{
   const pack=P(t,0,.294,.661),lip=P(t,.398,.617,1);
   casing(bend,shift,shape,.64*pack,.37*lip,-.18*pack+.074*lip,.049*pack,.037*pack);
  },
  'steam-bite':({t,bend,shift,shape})=>{
   const soften=H(t,0,.241,.572,.94),slow=P(t,.407,.633,1);
   casing(bend,shift,shape,.34*soften,.54*slow,.25*soften,-.093*soften,.029*soften);
  },
  'skewer-box':({t,bend,shift,shape})=>{
   const pre=P(t,0,.206,.441),close=P(t,.211,.452,.717),late=P(t,.503,.696,1);
   casing(bend,shift,shape,.79*close,.52*pre+.365*late,.18*pre-.37*close+.098*late,.047*pre+.084*close,-.04*close);
  },
  'second-helping':({t,bend,shift,shape})=>{
   const open=P(t,0,.271,.613),turn=H(t,.185,.443,.588,.943),seal=P(t,.552,.74,1);
   casing(bend,shift,shape,.25*open+.39*seal,.62*open+.29*seal,-.26*open+.45*turn,-.11*open+.096*turn,.058*turn);
  }
 }
};
export const relic5Meta={
 'chrysanthemum':{
  'chry-fold':{label:'折蕊探路',ms:482,story:'花托向侧探，细长外瓣率先卷入，盘心仍贴住枝。'},
  'chry-hardpetal':{label:'硬瓣迭护',ms:538,story:'长射瓣围住盘缘短暂停驻，枝轴撑住。'},
  'chry-reverse':{label:'逆向风瓣',ms:544,story:'先收外瓣，再反摆原盘，较内层叶片迟开。'},
  'chry-unfold':{label:'迟绽圆盘',ms:615,story:'把半卷姿势留一拍，真晚瓣伸展后才整体回位。'}
 },
 'skeleton':{
  'bone-finger':{label:'指骨扣地',ms:490,story:'曲膝下沉，指骨短扣，另一侧胸肩吸收余势。'},
  'bone-rack':{label:'空胸立架',ms:533,story:'两肩胛托住胸架，膝微屈而双足不动。'},
  'bone-wheel':{label:'散节横翻',ms:581,story:'胸架先缩再反转，两膝和前臂抵住重心。'},
  'bone-rejoin':{label:'拾节重接',ms:572,story:'两前臂分先后向身前并拢，骨架始终连着。'}
 },
 'fire-shadow':{
  'shadow-low':{label:'贴地投影',ms:485,story:'胸口伏低，厚披边分别赶上肩步。'},
  'shadow-rafter':{label:'梁上挂影',ms:544,story:'上引空掌，下颌仰折，高披先起，低边稍落后。'},
  'shadow-cross':{label:'逆火交影',ms:575,story:'两肩先收后反转，陶披不同步展开。'},
  'shadow-step':{label:'踏低影抢身',ms:517,story:'右脚趾留地，右后跟随重心抬起，随后真实落回。'}
 },
 'candy':{
  'candy-click':{label:'脆豆点缀',ms:458,story:'中豆的真实壳纹先压，侧豆晚一拍应答。'},
  'candy-split':{label:'一豆分两半',ms:535,story:'两侧小豆分开再靠回，中央一颗不切断。'},
  'candy-crack':{label:'脆壳撞击',ms:516,story:'右豆斜回时外壳让力，另两颗随后轻颤。'},
  'candy-refill':{label:'揉豆续芯',ms:589,story:'三颗有先后地压实、复原，底边仍放在桌面。'}
 },
 'sky-vine':{
  'sv-finger':{label:'卷梢攀点',ms:488,story:'石面实根不动，最上束卷须先伸再试探。'},
  'sv-under':{label:'牵藤搭栅',ms:546,story:'从低向高推开上须与厚叶，底根仍托在原石。'},
  'sv-stop':{label:'急绷断势',ms:519,story:'上梢先伸再短收，厚叶受惯性滞后。'},
  'sv-drag':{label:'翻架合藤',ms:594,story:'不同高度的藤束先后转向，末叶分层回落。'}
 },
 'sausage':{
  'pack-slices':{label:'切片装匣',ms:487,story:'右端皮壳先压、左端慢回，两端真绳跟着。'},
  'steam-bite':{label:'热食一口',ms:554,story:'软壳稍陷再逐段回鼓，仍是一件完整物。'},
  'skewer-box':{label:'一盒烤签',ms:598,story:'左端回弹先起，右端壳肩后收，绳套错时。'},
  'second-helping':{label:'续味转桌',ms:542,story:'左肩先软后回，右端换向时迟一拍贴住。'}
 }
};
