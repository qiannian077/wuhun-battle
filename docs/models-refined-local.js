'use strict';
(()=> {
const out=window.REFINED_LOCAL=Object.create(null), P=Math.PI,T=2*P;
const sin=Math.sin, cos=Math.cos;
const list=(n,f)=>Array.from({length:n},(_,i)=>f(i,n));
const E=(p,s,tint,joint,anchor,rz=0,extra={})=>({kind:'ellipsoid',p,s,tint,joint,anchor,rz,sides:15,stacks:10,...extra});
const F=(points,width,tint,joint,anchor)=>({kind:'ribbon',points,width,tint,joint,anchor});
const C=(p,s,tint,joint,anchor,rz=0,end=.42,sides=9)=>({kind:'taper',p,s,tint,joint,anchor,rz,end,sides});
const r=(f,n,a,b)=>list(n,(i)=>f(a+(b-a)*i/(n-1),i));
const vadd=(a,b)=>a.map((q,i)=>q+b[i]),vsub=(a,b)=>a.map((q,i)=>q-b[i]);
const xprod=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{let l=Math.hypot(...a)||1;return a.map(x=>x/l)};
function Hose(points,rad,tint,joint,anchor,sides=9,bands){
 let v=[],faces=[],colors=[];
 for(let k=0;k<points.length;k++){const p=points[k],f=unit(vsub(points[Math.min(k+1,points.length-1)],points[Math.max(k-1,0)]));
  const vs=unit(xprod(f,Math.abs(f[2])>.8?[0,1,0]:[0,0,1])),vv=xprod(vs,f),R=typeof rad==='function'?rad(k/(points.length-1)):rad;
  for(let j=0;j<sides;j++){const a=j*T/sides;v.push(vadd(p,vs.map((q,i)=>R*(q*cos(a)+vv[i]*sin(a)))))}
 }
 for(let k=0;k<points.length-1;k++)for(let j=0;j<sides;j++){
  const N=(j+1)%sides,i=k*sides;faces.push([i+j,i+N,i+N+sides,i+j+sides]);colors.push(bands?bands(k,j,points.length,sides):tint);
 }
 return {kind:'mesh',v,faces,colors,tint,joint,anchor}
}
function diffStrip(points,width,tint,j,A){
 let [a,b]=[points[0],points.at(-1)],dir=unit(vsub(b,a)),s=unit([-dir[1],dir[0],0]);
 const v=points.flatMap((p,k)=>{let t=k/(points.length-1),w=width*(.17+.83*sin(P*t)**.61);return [vadd(p,s.map(x=>x*-w)),vadd(p,[0,0,.014]),vadd(p,s.map(x=>x*w))]});
 const faces=[];for(let k=0;k<points.length-1;k++)faces.push([3*k,3*k+3,3*k+4,3*k+1],[3*k+1,3*k+4,3*k+5,3*k+2]);return {kind:'mesh',v,faces,tint,joint:j,anchor:A};
}
const stripes=['#4a5267','#3f4b61','#596377'];
function tiger(lite){
 const fur='#f1eae2',silver='#dadfe6',snow='#fff3df',dark='#354354',nose='#76546b',eye='#6aceed',A=[.62,.02,0];
 const e=(p,s,t,c,o,rz=0)=>E(p,s,t,c,o,rz,lite?{sides:11,stacks:7}:{});
 const parts=[
 e([-.15,-.05,0],[.59,.30,.31],silver,'ribs',[-.13,-.04,0],.11),
 e([.28,.045,0],[.28,.324,.323],fur,'shoulder',[.24,-.09,0],-.19),
 e([-.53,-.083,0],[.299,.271,.299],fur,'hip',[-.46,-.09,0],.27),
 e([.482,.052,.013],[.292,.268,.248],silver,'neck',[.3,.03,0],.21),
 e([.659,.137,.009],[.265,.239,.261],snow,'head',A,-.2),
 e([.719,.103,.008],[.318,.172,.239],fur,'head',A,-.126),
 e([.678,-.018,.006],[.253,.166,.241],silver,'head',A,0)
 ];
 for(const q of [-1,1]){
  parts.push(e([.58,.34,.156*q],[.094,.108,.074],fur,'head',A,-.13),e([.607,.337,.18*q],[.051,.067,.075],nose,'head',A,-.12),
   e([.791,.151,.207*q],[.091,.066,.059],dark,'head',A,.17),
   e([.81,.153,.247*q],[.049,.03,.027],eye,'head',A,.15),e([.823,.153,.27*q],[.021,.019,.014],'#241e33','head',A,.16),
   e([.90,-.02,.118*q],[.151,.097,.12],snow,'jaw',[.82,.006,0],.082),e([.908,-.092,.106*q],[.16,.064,.109],'#dbcbcc','jaw',[.82,.006,0],.042));
  for(let j=0;j<(lite?2:4);j++){
   const c=.667+j*.077,V=.262-j*.011;
   parts.push(diffStrip([[c,.265,V*.55*q],[c-.021,.22,V*.86*q],[c+.045,.188,V*q],[c+.054,.136,V*.95*q]],.016,stripes[j%3],'head',A));
  }
  const whisk=lite?2:4;
  for(let j=0;j<whisk;j++)parts.push(Hose([[.921,-.019-j*.022,.19*q],[.986,-.019-j*.026,.255*q],[1.036,.026-j*.043,.346*q]],a=>.006*(1-.73*a),silver,'jaw',[.82,.006,0],4));
  for(let j=0;j<6;j++){const x=-.53+j*.141,y=.201+.039*sin(j*1.5),W=.29;
   parts.push(diffStrip([[x,y,q*.082],[x-.027,y-.075,q*.239],[x-.12+sin(j)*.04,y-.155,q*(W+.022)],[x-.067,y-.271,q*(W+.045)]],.042,stripes[j%3],j<2?'hip':j>3?'shoulder':'ribs',j<2?[-.46,-.09,0]:j>3?[.24,-.09,0]:[-.13,-.04,0]));
  }
 }
 parts.push(e([1.02,.019,0],[.063,.051,.078],nose,'head',A,0),diffStrip([[.82,-.099,.114],[.91,-.122,.111],[.991,-.098,.1]],.021,'#5a4c60','jaw',[.82,.006,0]));
 for(const x of [-.51,.43])for(const q of [-1,1]){
  const j=(x<0)===(q>0)?'footA':'footB',a=[x,-.14,.2*q],d=x<0?-.048:.025;
  parts.push(e([x+d,-.343,.213*q],[.14,.27,.136],fur,j,a,x<0?-.39:.11),
   e([x+.09,-.555,.21*q],[.098,.229,.105],silver,j,a,x<0?.23:-.18),e([x+.145,-.752,.21*q],[.177,.069,.125],snow,j,a,.04));
  for(let k=0;k<3;k++)parts.push(diffStrip([[x+.22,-.716,.135*q+k*.053*q],[x+.247,-.756,.132*q+k*.055*q]],.006,'#bfafb3',j,a));
 }
 parts.push(Hose([[-.71,-.043,.005],[-.88,.087,-.026],[-1.049,.24,-.002],[-1.119,.435,.083],[-1.043,.555,.153],[-.914,.566,.222]],t=>.104-.055*t,fur,'tail',[-.72,-.06,0],lite?8:13,(k,j)=> k%2?'#59647a':silver));
 return parts;
}
out['white-tiger']={
 color:'#a9ddff',motion:'pounce',zoom:.89,yaw:-.23,mesh:tiger(false),meshLite:tiger(true),
 pose(t){let c=t*1.7;return [.09+.018*sin(c), .17+.55*sin(t*.63), .044*sin(c),-.04+.055*Math.max(0,sin(c*1.7))]},
 articulate(t,k,j){const c=t*3.35,p=sin(c),s=t*2.16;
  if(k==='footA'||k==='footB'){const q=k==='footA'?0:P;return [.047*cos(c+q),0,.19*sin(c+q),.058*Math.max(0,sin(c+q))]}
  if(k==='head'||k==='jaw')return [.075*sin(s-.5),-.06*sin(c),-.055*cos(c),k==='jaw'?-.027*Math.max(0,sin(t*1.33)):0];
  if(k==='tail')return [.18*sin(c-.2),.36*sin(s+.2),.29*sin(t*1.83),.023*cos(c)];
  if(k==='hip'||k==='shoulder'||k==='ribs'||k==='neck')return [.038*sin(c+j*.45),.064*sin(c+j*.35),.048*sin(c+j*.29),.026*cos(c+j*.29)];
  return null;
 }
};
function cat(lite){
 const ash='#8461b1',purple='#5e4482',gold='#b3f5de',A=[.445,.146,.02],pieces=[];
 const e=(p,s,t,c,o,rz=0,rx=0)=>E(p,s,t,c,o,rz,{rx,sides:lite?10:14,stacks:lite?7:9});
 pieces.push(e([-.13,-.028,0],[.618,.217,.235],purple,'spine',[-.12,-.02,0],.136),
 e([.18,-.028,0],[.32,.234,.21],ash,'shoulder',[.14,-.07,0],-.21),
 e([-.49,-.086,0],[.274,.218,.246],'#7760a6','hip',[-.46,-.09,0],.09),
 e([.423,.115,.016],[.213,.177,.175],ash,'head',A,-.16),
 e([.538,.036,.059],[.158,.122,.158],'#9f77b4','head',A,-.20),
 e([.659,.014,.018],[.053,.028,.053],'#553e6e','head',A),e([.557,-.062,.046],[.142,.049,.121],'#a17db3','jaw',[.51,.04,.04]));
 for(const q of [-1,1]){
  const ear=[[.317,.205,.104*q],[.365,.453,.183*q],[.473,.223,.153*q]];
  pieces.push({kind:'mesh',v:[...ear,[.367,.266,.08*q],[.393,.371,.172*q]],faces:[[0,1,4],[0,4,2],[1,2,4],[0,3,1],[1,3,2],[2,3,0]],colors:['#b38bc8','#ba8bcb','#c18ec7','#6c4a91','#7d589c','#63457e'],tint:ash,joint:'ear'+q,anchor:ear[0]},
   e([.531,.147,.18*q],[.066,.044,.019],'#45345b','head',A,.05),e([.547,.15,.185*q],[.049,.023,.017],gold,'head',A,.23),
   diffStrip([[.55,.163,.198*q],[.556,.14,.201*q]],.009,'#373674','head',A));
  for(let k=0;k<(lite?2:5);k++)pieces.push(Hose([[.566,.027-k*.013,.152*q],[.675,.035-k*.015,.217*q],[.734,.075-k*.045,.281*q]],t=>.005*(1-.7*t),'#c4addd','head',A,4));
  for(const x of [-.49,.24]){
    const j=(q>0)===(x>0)?'pawA':'pawB', a=[x,-.125,.16*q], rear=x<0, t=rear?-.27:.16;
    pieces.push(e([x+(rear?-.04:.01),-.248,.157*q],[.103,.193,.092],ash,j,a,t),
     e([x+(rear?.03:.02),-.473,.172*q],[.069,.258,.068],purple,j,a,-.24),
     e([x+.083,-.698,.175*q],[.14,.049,.081],'#9875b8',j,a,0));
  }
  for(let k=0;k<4;k++)pieces.push(diffStrip([[-.55+k*.24,.13,.111*q],[-.53+k*.24,.102,.207*q],[-.58+k*.28,-.10,.24*q]],.043,'#9179ae','spine',[-.13,-.02,0]));
 }
 pieces.push(Hose(r((t)=>[-.62-.63*sin(t*.9),-.08+.67*(1-cos(t))+.19*t,.09+.23*sin(t*2.5)],lite?13:22,0,1.49),z=>.075*(.97-z*.57),ash,'tail',[-.62,-.09,0],lite?8:13,(k,j,n)=>k>n*.78?'#bc93cb':j%3?'#8266ae':'#9a79bd'));
 return pieces;
}
out['ghost-cat']={
 motion:'stalk',color:'#d8bcf4',zoom:.86,yaw:-.18,mesh:cat(false),meshLite:cat(true),
 pose(t){return [.035,.20+.65*sin(t*.69),-.035*cos(t*1.12),-.055+.023*sin(t*2.53)]},
 articulate(t,k,j){
   const a=t*2.66;let f=sin(a);
   if(k==='tail')return [.16*sin(a-.9),.42*sin(a*.85),.23*cos(a-.6),.027*f];
   if(k.startsWith('ear'))return [.094*sin(t*4.2+j),.13*cos(a+j*.58),.12*sin(t*3.2+j),0];
   if(k==='head')return [.12*sin(a*.73),.22*sin(a*.41),-.06*cos(a),0];
   if(k==='jaw')return [.05*f,0,-.08*Math.max(0,sin(a)),0];
   if(k.startsWith('paw')){const q=k==='pawA'?0:P;return [0,0,.25*sin(a+q),.08*Math.max(0,sin(a+q))]}
   return [.05*sin(a+j*.32),.07*cos(a+j*.27),.055*sin(a+j*.2),.023*f];
 }
};
function featherRay(start,end,w,c,joint,A,bend=.06){
 const d=vsub(end,start);
 const a=[start,[start[0]+d[0]*.3,start[1]+d[1]*.32,start[2]+d[2]*.29+bend],[start[0]+d[0]*.66,start[1]+d[1]*.66,start[2]+d[2]*.64+bend*.43],end];
 return [diffStrip(a,w,c,joint,A),Hose(a,t=>.0025+.0010*(1-t),'#acbfd4',joint,A,4)];
}
function swift(lite){
 let a=[E([0,.01,.08],[.164,.393,.182],'#647c99','body',[0,0,0],-.015,{sides:14,stacks:9}),
 E([.012,.355,.139],[.154,.168,.138],'#819eb4','head',[0,.25,.075]),
 E([.016,.406,.257],[.073,.05,.092],'#384858','head',[0,.25,.075]),
 E([0,.235,.19],[.1,.156,.103],'#d7d9cf','body',[0,0,0]),
 E([-.098,.384,.211],[.027,.028,.017],'#29384d','head',[0,.25,.075]),
 E([.116,.384,.206],[.025,.026,.019],'#29384d','head',[0,.25,.075])];
 for(let i=0;i<2;i++){
   const q=i===0?-1:1,j=q<0?'wingL':'wingR',root=[q*.087,.17,.029];
   const fin=[root,[q*.45,.087,-.019],[q*.83,.385,-.103],[q*1.09,.689,-.08]];
   a.push(diffStrip(fin,.139,'#7c91a8',j,root),diffStrip([root,[q*.34,.13,.065],[q*.55,.227,.02],[q*.88,.466,-.025]],.077,'#a5b8d1',j,root));
   for(let k=0;k<(lite?9:14);k++){
     const u=k/(lite?8:13),u2=u*u;
     const s=[q*(.177+.763*u),.14+.423*u2,.02-.09*u];
     const z=[q*(s[0]*q+.32+.036*u),s[1]-(.48-.29*u),.08-.15*u];
     a.push(...featherRay(s,z,.057-.025*u,['#7d99b4','#92aac4','#5d739c','#60778e'][k%4],j,root,.07));
   }
   const zz=q<0?'tailL':'tailR',top=[q*.063,-.25,-.022];
   for(let k=0;k<3;k++)a.push(...featherRay([q*(.04+.028*k),-.29,.009],[q*(.29+.046*k),-.88+.047*k,.066+.013*k],.076-.019*k,['#5f7290','#829cb8','#91a7bb'][k],zz,top,.087));
 }
 return a;
}
out.swift={
 color:'#b8dcf8',motion:'glide',zoom:.81,yaw:-.04,mesh:swift(false),meshLite:swift(true),
 pose(t){let b=t*2.03;return [.11+.14*sin(b),.36*sin(t*.89), .25*sin(t*.87)-.17*cos(b),.084*sin(b*.72)]},
 articulate(t,k){let c=t*4.72+.64*sin(t*1.85),lift=.24+.57*sin(c);if(k==='wingL'||k==='wingR'){let n=k==='wingL'?-1:1;return [.20*cos(c)*n,.47*cos(c-.3)*n,lift*n,.041*sin(c)]}
   if(k.startsWith('tail'))return [.28*sin(c-.55),.11*(k==='tailL'?-1:1)*sin(c),.20*cos(c-.31),0];if(k==='head')return [.091*sin(c*.44),-.17*sin(c*.51),.17*cos(c*.54),0];return null
 }
};
function horse(lite){
 let a=[],A=[-.23,-.13,.027],B=[-.15,.47,.028],root=[-.27,.20,0];
 const body=r(x=>[-.19+.24*sin(x*1.17),-.45+.89*x,.08-.04*sin(x*2.1)],lite?11:18,0,1);
 a.push(Hose(body,t=>.21+.06*sin(P*t)-.11*t,'#7bb8b7','torso',A,lite?12:16,(k,j)=>j%5===1?'#74acaf':k%3===0?'#86b9bb':'#7fb6ae'));
 const tiles=lite?7:10;
 for(let i=0;i<tiles;i++){let t=i/(tiles-1),p=[-.194+.239*sin(t*1.17),-.446+.83*t,.085-.04*sin(t*2.1)],w=.232+.044*sin(P*t)-t*.119;
  for(let k=0;k<(lite?7:12);k++){let a0=(k/(lite?7:12))*T, q=[p[0]+cos(a0)*w,p[1]+.028*sin(a0),p[2]+sin(a0)*w],
   tint=sin(a0)>.11?'#a6cac0':i%2?'#6593a8':'#7eb0bc';a.push(E(q,[.045,.045,.044],tint,'torso',A,0,{sides:lite?7:8,stacks:lite?5:5}));}
 }
 a.push(E([-.075,.544,.041],[.218,.183,.127],'#8fc4bc','head',B,.279),E([.093,.52,.075],[.16,.114,.117],'#acd3c7','head',B,-.5),
 Hose([[.088,.57,.08],[.25,.557,.107],[.395,.508,.131],[.45,.473,.143]],t=>.069-.031*t,'#a0c1bf','head',B,lite?10:16),
 E([.448,.471,.144],[.054,.041,.055],'#568f99','head',B,.167),E([.032,.58,.156],[.043,.045,.024],'#254b5d','head',B,0),E([.045,.592,.172],[.012,.014,.01],'#fce9a6','head',B));
 for(let i=0;i<8;i++)a.push(C([-.257-.078*cos(i*.58),.742-i*.104,.045],[.049,.118+(7-i)*.009,.058],i%2?'#7cb9b0':'#92c0c0','crest',root,.7+i*.08,.06,lite?5:8));
 const spiral=r(q=>[-.23+cos(q)*(.49-.035*q),-.507+sin(q)*(.337-.022*q),.11+.063*sin(q*.75)],lite?35:61,.26,10.46);
 a.push(Hose(spiral,t=>.094*(1-t*.86),'#96b5ad','tail',[-.22,-.36,.08],lite?10:14,(u,j)=>u%3===0?'#a3c9b8':j%4===0?'#719fa6':'#85b4b4'));
 for(let i=0;i<(lite?7:12);i++){let z=(i%2)*.057,q=[-.35-.02*sin(i*.72),.18-i*.035,.09+z];
  a.push(...featherRay(q,[-.64-.068*sin(i*.67),.225-i*.048,.21+z],.028,i%2?'#abddd1':'#6ba6b2','fin',[-.37,.024,.095],.045));}
 return a;
}
out['sea-horse']={
 motion:'coil',color:'#a3e8da',zoom:.91,yaw:-.06,mesh:horse(false),meshLite:horse(true),
 pose(t){return [.122+.036*sin(t*1.8),.69*sin(t*.82)-.24,.096*cos(t*1.72)-.057,.062*sin(t*2.3)]},
 articulate(t,k){const a=t*3.12;
 if(k==='fin')return [.31*sin(a*1.7),.43*sin(a*1.5),.14*cos(a*1.63),.026*sin(a)];
 if(k==='tail')return [.26*sin(a*.73),.32*sin(a*.63),.31*cos(a*.78),.04*sin(a*.72)];
 if(k==='head')return [.078*sin(a),.12*sin(a*.8+.35),-.095*cos(a*.7),0];
 if(k==='crest')return [.072*sin(a*.9),.14*cos(a*.77),-.064*sin(a*.71),0];
 return [.04*sin(a*.73),.1*cos(a*.63),.039*sin(a*.67),0]}
};
function wingMesh(q,lite){
 const v=[],faces=[],colors=[],N=lite?9:14,M=lite?5:8,A=[q*.125,.12,0],j=q<0?'wingL':'wingR';
 for(let i=0;i<N;i++){const s=i/(N-1),x=q*(.09+.99*s),tip=(.52*s*s-.02*s),w=.335*(1-s**1.77)+.024;
  for(let k=0;k<M;k++){const a=k/(M-1);v.push([x,tip+(a-.5)*2*w,.07+.16*sin(P*a)*(1-.61*s)+.13*sin(s*2.28)-.23*s*s])}
 }
 for(let i=0;i<N-1;i++)for(let j=0;j<M-1;j++)faces.push([i*M+j,(i+1)*M+j,(i+1)*M+j+1,i*M+j+1]),colors.push(j===0?'#c5cde3':i%6===0?'#607bab':'#586d9f');
 return {kind:'mesh',v,faces,colors,tint:'#697fae',joint:j,anchor:A};
}
function manta(lite){
 let a=[E([0,.02,.071],[.29,.519,.162],'#6c7ea7','body',[0,0,0],.018,{sides:16,stacks:13}),
 E([0,.233,.139],[.344,.233,.12],'#7688b7','head',[0,.202,0],.008,{sides:15,stacks:10}),
 E([0,.125,-.081],[.258,.335,.079],'#c6cddc','body',[0,0,0],0,{sides:13,stacks:9}),
 Hose(r(q=>[.129*sin(q*2.2),-.42-.62*q,.036+.139*q+.088*sin(q*5)],lite?14:24,0,1),t=>.041*(1-.89*t),'#6c82b5','tail',[0,-.37,.03],lite?7:9)];
 for(const q of [-1,1]){
  const A=[.111*q,.124,0],j=q<0?'wingL':'wingR';
  a.push(wingMesh(q,lite),
   Hose(r(s=>[q*(s*.98+.116),.305+.142*s+.24*s*s,.069+.10*sin(s*2.28)-.23*s*s],lite?13:23,0,1), t=>.027*(1-.75*t),'#8da9cf',j,A,7),
   Hose([[q*.195,.357,.134],[q*.283,.488,.171],[q*.363,.588,.192],[q*.410,.677,.199]], t=>.065-.047*t,'#809cc5','head',[0,.22,.03],lite?10:13),
   E([q*.236,.31,.248],[.029,.026,.021],'#242c55','head',[0,.202,0],.12));
  for(let k=0;k<5;k++)a.push(Hose([[q*.10,.164-k*.053,.208],[q*.16,.171-k*.056,.195],[q*.205,.16-k*.055,.191]],.008,'#ccd5eb','body',[0,0,0],5));
 }
 return a;
}
out.manta={motion:'glide',color:'#a2c4ef',zoom:.87,yaw:-.07,mesh:manta(false),meshLite:manta(true),
 pose(t){let u=t*1.42;return [.31+.099*sin(u)-.05*cos(u*2),.48*sin(u*.43),.23*cos(u*.69),.068*sin(u*.79)]},
 articulate(t,k){const a=t*3.02;
  if(k.startsWith('wing')){const q=k==='wingL'?-1:1;return [.094*cos(a),q*(.38*sin(a+.2)+.125),q*.29*sin(a-.4),.067*sin(a-.13)]}
  if(k==='tail')return [.142*sin(a-.7),.489*cos(a-.62),.271*sin(a-.67),.022*sin(a*.87)];
  if(k==='head')return [.073*sin(a-.02),.064*sin(a*.55),0,.018*sin(a*.91)];
  return [.067*cos(a),.031*sin(a),.041*sin(a),.016*cos(a)];
 }
};
function shellHex(cx,cz,rx,rz,color,edge){
 const dome=(x,z)=>-.096+.435*Math.sqrt(Math.max(.01,1-(x/.663)**2-(z/.479)**2));
 const ring=list(6,j=>[cx+rx*cos(j*T/6),cz+rz*sin(j*T/6)]),v=[...ring.map(([x,z])=>[x,dome(x,z)+.016,z]),...ring.map(([x,z])=>[x*.935+cx*.065,dome(x,z)+.043,z*.935+cz*.065]),[cx,dome(cx,cz)+.054,cz]];
 const faces=[],colors=[];
 for(let i=0;i<6;i++){const j=(i+1)%6;faces.push([i,j,j+6,i+6],[i+6,j+6,12]);colors.push(edge,color)}
 return {kind:'mesh',v,faces,colors,tint:color,joint:'shell',anchor:[0,-.18,0]};
}
function turtle(lite){
 const a=[],A=[0,-.18,0],h=[.459,-.12,.02],codes=['#4e7a73','#547d77','#54746f','#476b68','#5e9388','#60877a'];
 a.push(E([0,-.096,.0],[.663,.445,.479],'#375853','shell',A,0,{sides:lite?19:26,stacks:lite?10:14}),E([0,-.219,0],[.653,.166,.459],'#7c8268','belly',A,0,{sides:lite?13:18}),
  Hose(r(q=>[.66*cos(q),-.157+.028*cos(q*2),.48*sin(q)],lite?22:36,0,T),.056,'#5d8d7e','shell',A,lite?7:10,(k,j)=>k%3===1?'#7e9472':'#6b8e71'));
 const cells=[[0,0,.178,.145],[-.282,0,.14,.13],[.279,0,.14,.124],[-.17,.224,.132,.106],[.145,.253,.145,.104],[.153,-.248,.142,.102],[-.179,-.221,.144,.104],[-.455,.133,.09,.083],[.441,.146,.086,.088],[.448,-.136,.089,.083],[-.454,-.132,.091,.087]];
 for(let i=0;i<cells.length;i++){const [x,z,w,d]=cells[i];a.push(shellHex(x,z,w,d,codes[i%codes.length],'#315d55'));if(!lite&&i<8)a.push(Hose(r(q=>[x+w*.69*cos(q), -.047+.435*Math.sqrt(Math.max(.035,1-((x+w*.69*cos(q))/.663)**2-((z+d*.69*sin(q))/.479)**2)), z+d*.69*sin(q)],13,0,T),.009,'#9aab8a','shell',A,5));}
 a.push(Hose([[.41,-.184,0],[.52,-.14,.042],[.667,-.083,.063],[.764,-.04,.067]], t=>.11*(1-.34*t),'#719581','neck',h,lite?9:13),E([.801,-.019,.062],[.194,.149,.142],'#9eb19a','head',h,.12),
  E([.903,-.046,.058],[.096,.073,.116],'#bcc4a0','head',h,-.12),E([.852,.031,.181],[.045,.044,.031],'#394d4d','head',h,-.05),E([.868,.032,.2],[.025,.026,.017],'#e7cb90','head',h),
  Hose([[-.515,-.169,-.012],[-.713,-.289,-.063],[-.852,-.18,-.038],[-.916,-.237,.03]],t=>.053*(1-.62*t),'#638f80','tail',[-.49,-.174,0],8));
 for(let q of [-1,1])for(const x of [-.425,.376]){
  const J=(q>0)===(x>0)?'legA':'legB',root=[x,-.173,q*.23];
  a.push(E([x,-.298,q*.348],[.14,.233,.133],'#6f8c79',J,root,x>0?-.25:.18),E([x+.052,-.491,q*.392],[.166,.064,.143],'#98a18b',J,root,.044));
  for(let u=0;u<3;u++)a.push(C([x+.166,-.491,q*.343+u*.049*q],[.019,.044,.022],'#c9cfac',J,root,-P/2,.08,6));
 }
 return a;
}
out['dark-turtle']={
 motion:'stomp',color:'#aed3b4',zoom:.9,yaw:-.166,mesh:turtle(false),meshLite:turtle(true),
 pose(t){let a=t*1.83;return [.33+.048*sin(a-1),.27+.58*sin(t*.58),.023*cos(a),-.032+.043*Math.max(0,sin(a*1.7))]},
 articulate(t,k,j){const a=t*2.7,q=k==='legA'?0:P;
 if(k.startsWith('leg'))return [.11*sin(a+q),.071*cos(a+q),.21*sin(a+q),.044*Math.max(0,sin(a+q))];
 if(k==='head'||k==='neck')return [.067*sin(a*.77),.15*cos(a*.62),.108*sin(a*.61),.043*sin(a*.7),.041*sin(a*.66)];
 if(k==='tail')return [.23*sin(a*.81),.33*cos(a*.71),.21*sin(a*.73),0];
 return [.02*cos(a+j),.035*sin(a+j*.48),-.019*cos(a+j*.19),0];
 }
};
})();
