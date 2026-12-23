'use strict';
/* Original material sculpture for the folio; the licensed sources name the spirits,
  not the face, cloth topology, markings, lighting or performance drawn here. */
(()=>{
 const S=window.SCULPT_SPIRITS={},pi=Math.PI,T=2*pi,sin=Math.sin,cos=Math.cos;
 const list=(n,f)=>Array.from({length:n},(_,i)=>f(i));
 const sum=(a,b)=>a.map((n,i)=>n+b[i]),sub=(a,b)=>a.map((n,i)=>n-b[i]);
 const vec=(a,n)=>a.map(v=>v*n),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>vec(a,1/(Math.hypot(...a)||1));
 const mat=(roughness,metal=0,emission=0,smooth=true)=>({roughness,metal,emission,smooth});
 const qu=(v,f,tint,c,joint,anchor,material)=>({kind:'mesh',v,faces:f,tint,colors:c,joint,anchor,material});
 const ball=(p,s,tint,joint,anchor,rough=.54)=>({kind:'ellipsoid',p,s,tint,joint,anchor,sides:12,stacks:6,material:mat(rough)});
 function tube(points,n,tint,paint,joint,anchor,material=mat(.56)){
  const v=[],f=[],co=[];let last=null;
  for(let i=0;i<points.length;i++){
   const p=points[i],P=p.slice(0,3),fwd=unit(sub(points[Math.min(i+1,points.length-1)].slice(0,3),points[Math.max(0,i-1)].slice(0,3)));
   let n1=unit(cross(fwd,Math.abs(fwd[2])<.91?[0,0,1]:[0,1,0]));
   if(last&&last[0]*n1[0]+last[1]*n1[1]+last[2]*n1[2]<0)n1=vec(n1,-1);
   last=n1;const n2=cross(fwd,n1);
   for(let j=0;j<n;j++){const a=j*T/n;v.push(sum(P,sum(vec(n1,p[3]*cos(a)),vec(n2,(p[4]??p[3])*sin(a)))))}
  }
  for(let i=0;i<points.length-1;i++)for(let j=0;j<n;j++){
   const k=(j+1)%n;f.push([i*n+j,i*n+k,(i+1)*n+k,(i+1)*n+j]);co.push(paint?paint(i,j,n):tint);
  }
  if(points[0][3]>.004)f.push(list(n,i=>n-i-1));
  if(points.at(-1)[3]>.004)f.push(list(n,i=>(points.length-1)*n+i));
  return qu(v,f,tint,co,joint,anchor,material)
 }
 const stem=(a,b,r,c,j,A,n=7,ma=mat(.48),tip=r)=>tube([[...a,r,r],[...mix(a,b,.47),(r+tip)/2,(r+tip)/2],[...b,tip,tip]],n,c,null,j,A,ma);
 function feather(a,b,width,curve,c,n,j,anchor){
  const d=sub(b,a),u=unit([-d[1],d[0],0]),v=[],f=[],cs=[];
  for(let i=0;i<n;i++){
   const p=i/(n-1),k=width*Math.pow(.005+.995*sin(pi*p**.84),.74),z=curve*sin(pi*p);
   const V=sum(mix(a,b,p),[0,0,z]);const notch=i%4===2?.86:1;
   v.push(sum(V,vec(u,k*notch)),sum(V,[0,0,.030*sin(pi*p)]),sum(V,vec(u,-.78*k)));
  }
  for(let i=0;i<n-1;i++){
   const k=i*3;f.push([k,k+1,k+4,k+3],[k+1,k+2,k+5,k+4]);cs.push(c[i/(n-1)>.77?2:0],c[i/(n-1)>.77?2:1]);
  }
  return qu(v,f,c[0],cs,j,anchor,mat(.32,.28,.03))
 }
 function torus(x,y,z,rx,ry,minor,n,c,paint,j,A,ma=mat(.35,.5)){
  const v=[],f=[],cs=[],m=5;
  for(let i=0;i<n;i++)for(let a=0;a<m;a++){const t=i*T/n,u=a*T/m;v.push([x+(rx+minor*cos(u))*cos(t),y+(ry+minor*cos(u))*sin(t),z+minor*sin(u)]);}
  for(let i=0;i<n;i++)for(let a=0;a<m;a++){const k=(i+1)%n,b=(a+1)%m;f.push([i*m+a,k*m+a,k*m+b,i*m+b]);cs.push(paint?paint(i,a):c)}
  return qu(v,f,c,cs,j,A,ma)
 }
 function angel(lite){
  const A=[0,.20,0], N=lite?7:13, bronze='#975e36', ivory='#eadfba', w='wing', G=mat(.35,.51), ar=[];
  const torso=[ [0,-.43,-.01,.117,.083],[0,-.28,0,.144,.097],[0,-.11,0,.145,.115],[0,.092,.007,.184,.119],[0,.22,.01,.166,.086],[0,.31,.008,.062,.060] ];
  ar.push(tube(torso,N,ivory,(i,j)=>j%4===1?bronze:i<2?'#9f7e58':'#d8c591','sash',[0,-.19,0],G));
  const head=[0,.313,.013];
  ar.push(tube([[0,.307,.014,.065,.060],[0,.385,.021,.082,.075],[0,.463,.027,.093,.071],[0,.54,.011,.071,.067],[0,.576,.003,.003,.003]],N,ivory,(i,j,n)=>j<n*.25||j>n*.79?'#a47745':'#f2e7c8','head',head,mat(.42,.25)));
  const plane=[[-.15,.22,.089],[-.084,.267,.109],[0,.220,.145],[.084,.267,.109],[.15,.22,.089],[.10,.058,.127],[0,-.035,.138],[-.10,.058,.127],[0,.135,.178]];
  ar.push(qu(plane,[[0,1,8],[1,2,8],[2,3,8],[3,4,8],[4,5,8],[5,6,8],[6,7,8],[7,0,8]],'#caa968',['#bea46e','#e7d5a1','#e5c780','#e9d3a7','#bea06a','#8a603c','#8e6b43','#ad9165'],'sash',[0,-.19,0],G));
  ar.push(tube([[0,.448,.103,.017,.010],[0,.425,.124,.014,.011],[0,.392,.107,.010,.009]],lite?5:8,'#f5e4b6',null,'head',head,mat(.48,.12)));
  ar.push(stem([-.027,.376,.103],[.027,.376,.103],.008,'#95754c','head',head,6,G,.006));
  for(const x of [-1,1]){
   const arm0=[x*.141,.223,.052],arm1=[x*(x===1?.287:.226),.019,.083],arm2=[x*(x===1?.338:.181),-.179,.173];const j='arm'+x;
   ar.push(tube([[...arm0,.074,.063],[...arm1,.056,.047],[...arm2,.044,.040],[x*(x===1?.352:.17),-.219,.187,.031,.026]],N,bronze,(i,j)=>j%3===0?ivory:bronze,j,arm0,G));
   ar.push(tube([[x*.067,-.23,.001,.051,.061],[x*.092,-.495,0,.047,.048],[x*.115,-.715,.018,.035,.043],[x*.125,-.811,.099,.037,.050]],N,'#b49766',(i,j)=>i===2&&j%2===0?'#f4dfb4':'#ad906f','leg'+x,[x*.07,-.27,.003],G));
   ar.push(stem([x*.019,.442,.107],[x*.075,.456,.087],.011,'#735139','head',head,6,G,.009));
   ar.push(stem([x*.021,.455,.104],[x*.087,.47,.081],.008,'#f2deaa','head',head,5,G,.006));
   for(let k=0;k<(lite?2:4);k++){
    const u=k/(lite?2:4),a=[x*(.035+u*.04),-.115,.110-u*.07],b=[x*(.106+u*.10),-.600+u*.07,.097-u*.054];
    ar.push(feather(a,b,.037-.008*u,.02,['#aa8758','#e3d1a1','#b7996a'],lite?5:8,'mantle'+x,[0,-.11,0]))
   }
   for(let tier=0;tier<3;tier++){
    const wc=w+tier+(x<0?'L':'R'), p=[x*.092,.23-tier*.142,-.05-tier*.034],l=lite?6:11;
    // All three pairs have their own shoulder hinge, vane plan and phase.
    const length=[.90,.97,.62][tier],slope=[.45,.13,-.39][tier], base=[x*.04,p[1],p[2]];
    ar.push(tube([[...base,.049,.06],[x*length*.43,p[1]+slope*.47,p[2]-.11,.055,.044],[x*length*.71,p[1]+slope*.92,p[2]-.053,.025,.017]],lite?6:9,bronze,(i,j)=>j%2?'#dfc282':bronze,wc,p,G));
    for(let i=0;i<l;i++){
     const u=i/(l-1),arm=[x*(.093+length*u*.60),p[1]+slope*.6*u,p[2]-.069*sin(pi*u)];
     const tip=[x*(.42+length*.63*u),p[1]+slope*(.50+.61*u)-(.04+(1-u)*.16),p[2]-.093+u*.18];
     ar.push(feather(arm,tip,.054*(1-u*.23),.028,['#b99a66','#f3e5c0',u>.63?'#ddab5f':'#dbd4ba'],lite?5:9,wc,p));
    }
    if(!lite)for(let i=0;i<7;i++){
     const u=i/6,at=[x*(.13+u*length*.40),p[1]+slope*u*.4,p[2]+.044];
     ar.push(feather(at,sum(at,[x*.12,-.09,.015]),.029,.020,['#b69561','#e6c787','#b49a7a'],6,wc,p))
    }
   }
  }
  ar.push(torus(0,.577,-.031,.154,.147,.011,lite?14:33,'#d1af68',null,'sun',[0,.567,-.04],mat(.35,.68,.08)));
  const anchor=[.292,-.14,.17];
  ar.push(stem([.322,-.181,.204],[.433,-.53,.235],.024,'#eed18f','arm1',[.141,.223,.052],7,G,.022));
  ar.push(feather([.397,-.432,.24],[.604,-.825,.295],.047,.022,['#f2e7b5','#ae8c50','#e4bb68'],lite?6:11,'arm1',[.141,.223,.052]));
  return ar
 }
 function sea(lite){
  const ar=[],n=lite?8:15,tint='#529296',gold='#c9ae68',foam='#bfedcc',mask='#ddcda6',col=[0,.16,0],dress=[0,-.203,.000];
  ar.push(tube([[0,-.65,.11,.014,.018],[0,-.45,.02,.139,.136],[0,-.21,0,.138,.117],[0,-.025,-.02,.166,.144],[0,.17,.013,.186,.105],[0,.26,.071,.092,.068]],n,tint,(i,j,n)=>j>n*.32&&j<n*.74?'#4e8c97':i<3?'#24697a':'#83bba6','torso',col,mat(.38,.28)));
  const H=[0,.23,.060];
  ar.push(tube([[0,.23,.062,.057,.064],[0,.327,.075,.087,.077],[0,.428,.065,.103,.081],[0,.49,.031,.085,.056],[0,.51,.01,.030,.036]],n,mask,(i,j)=>i>1&&j%6===0?'#f3d99f':mask,'head',H,mat(.53,.12)));
  ar.push(tube([[-.113,.42,-.014,.02,.025],[-.059,.535,.021,.044,.04],[0,.56,.034,.038,.038],[.07,.52,.029,.044,.04],[.109,.428,-.017,.023,.024]],lite?6:10,'#a68a49',(i,j)=>i%2?'#e6c274':'#b49c61','head',H,mat(.37,.51)));
  ar.push(tube([[0,.397,.141,.016,.013],[0,.373,.165,.013,.012],[0,.355,.147,.011,.009]],lite?6:8,'#edd3ac',null,'head',H,mat(.51)));
  ar.push(stem([-.027,.335,.142],[.027,.335,.144],.0075,'#876d56','head',H,6,mat(.54),.0065));
  ar.push(torus(0,.16,.106,.109,.11,.007,lite?14:25,gold,null,'torso',col,mat(.36,.56)));
  for(const x of [-1,1]){
   ar.push(stem([x*.02,.402,.148],[x*.073,.403,.128],.0085,'#39454b','head',H,5,mat(.45),.007));
   ar.push(stem([x*.021,.416,.146],[x*.079,.419,.119],.006,'#9d8266','head',H,5,mat(.46),.006));
   for(let j=0;j<(lite?3:7);j++){
    const u=(j+.5)/(lite?3:7),w=x*.078,T=pi*u;
    ar.push(stem([w,-.12-u*.35,.120+sin(T)*.026],[x*(.13+u*.175),-.23-u*.414,.141-u*.048],.0065,foam,'drape'+x,dress,5,mat(.38,.18),.003));
   }
   let k='silk'+x;
   const P=list(lite?9:17,i=>{let u=i/((lite?9:17)-1);return[x*(.11+.22*sin(pi*u**.75)),.475-u*.88,-.043-.16*u+.08*sin(u*T),.040*(1-u)+.004,.024*(1-u)+.004]});
   ar.push(tube(P,lite?5:8,'#99c2ad',(i,j)=>j%3===0?'#487d83':'#98b9a5',k,H,mat(.48,.09)));
   const arm=[x*.141,.19,.016];const J='arm'+x;
   const end=[x*(x===1?.37:.32),x===1?.07:-.21,.18];
   ar.push(tube([[...arm,.073,.070],[x*.26,.028,.085,.058,.051],[...end,.038,.038]],lite?7:11,'#67a79c',(i,j)=>j%4===0?gold:tint,J,arm,mat(.40,.27)));
   ar.push(ball(end,[.044,.054,.042],mask,J,arm));
   for(let i=0;i<(lite?3:5);i++){
    const u=i/(lite?3:5),start=[x*(.09+u*.04),-.17,.045-u*.088],end=[x*(.38+u*.25),-.75+.097*u,-.047+u*.29];
    ar.push(feather(start,end,.094-u*.023,.14*(1-u),['#226779','#76c5ba','#a3ddbd'],lite?6:11,'drape'+x,dress))
   }
  }
  const right=[.141,.19,.016],a=[.371,-.77,.169],b=[.371,.617,.172];
  ar.push(stem(a,b,.029,'#c29e60','arm1',right,8,mat(.31,.70),.017));
  ar.push(torus(.371,.435,.174,.105,.097,.013,lite?16:30,'#e0c98f',null,'arm1',right,mat(.32,.61)));
  for(const x of [-1,0,1])ar.push(tube([[.371,.39,.174,.027,.021],[.371+x*.095,.49,.174,.029,.022],[.371+x*.116,.618+(x===0?.110:0),.178,.014,.012],[.371+x*.126,.683+(x===0?.126:0),.171,.002,.002]],lite?5:9,'#d4bd87',(i,j)=>j%3===0?'#65b0ac':'#d6b575','arm1',right,mat(.31,.51)));
  for(let i=0;i<(lite?3:7);i++){
   const k=i*T/(lite?3:7),u0=[.13*cos(k),-.53,.13*sin(k)];
   ar.push(feather(u0,[.50*cos(k+.75),-.77+.046*sin(k),.43*sin(k+.75)],.070,.06,[tint,foam,'#66b0a7'],lite?5:11,'jet'+i,[0,-.57,0]))
  }
  return ar
 }
 function fire(lite,shadow){
  const ar=[],n=lite?7:14,rock=shadow?'#69292e':'#463c41',red=shadow?'#bc4435':'#86726b',copper=shadow?'#8e3539':'#84564a',lava=shadow?'#ed6a3f':'#f3a64d',line='#f2b16c', torso=[0,.17,0], base=[0,-.32,0];
  const m=mat(shadow?.53:.72,shadow?.17:.065,.025,false), e=mat(.41,.1,.33);
  const bulk=shadow?.80:1.18;
  const path=[
   [0,-.505,-.085,.044,.051],[0,-.365,-.020,.129*bulk,.118],
   [0,-.196,.008,.164*bulk,.132],[0,-.043,.029,.239*bulk,.155],
   [0,.125,.006,.278*bulk,.169],[0,.249,-.01,.222*bulk,.142],
   [0,.317,.04,.104,.094]];
  ar.push(tube(path,n,rock,(i,j,n)=>j>=n*.27&&j<=n*.61?i%3===0?red:rock:i===3?copper:rock,'torso',torso,m));
  const H=[0,.298,.048];
  ar.push(tube([[0,.302,.088,.07,.068],[0,.368,.101,.098,.067],[0,.487,.084,.132,.084],[0,.566,.044,.104,.063],[0,.591,.007,.031,.042]],n,rock,(i,j)=>i===1&&j%3===0?red:rock,'head',H,m));
  const plate=[[-.21*bulk,.174,.091],[-.13*bulk,.132,.165],[0,.179,.143],[.13*bulk,.132,.165],[.21*bulk,.174,.091],[.178*bulk,.023,.153],[.091*bulk,-.042,.168],[0,-.12,.164],[-.091*bulk,-.042,.168],[-.178*bulk,.023,.153],[0,.045,.188]];
  ar.push(qu(plate,[[0,1,10],[1,2,10],[2,3,10],[3,4,10],[4,5,10],[5,6,10],[6,7,10],[7,8,10],[8,9,10],[9,0,10]],rock,[red,rock,copper,red,copper,rock,red,copper,rock,red],'torso',torso,m));
  ar.push(tube([[0,.462,.139,.027,.027],[0,.426,.179,.021,.022],[0,.387,.148,.015,.017]],lite?5:7,red,null,'head',H,m));
  for(const sign of [-1,1]){
   const F=[sign*.092,.462,.143];
   ar.push(stem([sign*.028,.422,.178],F,.013,lava,'head',H,6,e,.007));
   const cheek=[[sign*.026,.412,.18],[sign*.098,.423,.131],[sign*.095,.369,.126],[sign*.046,.348,.145],[sign*.067,.391,.164]];
   ar.push(qu(cheek,[[0,1,4],[1,2,4],[2,3,4],[3,0,4]],rock,[rock,copper,red,rock],'head',H,m));
   const jt='arm'+sign, shoulder=[sign*.208*bulk,.177,.037],elbow=[sign*.358*bulk,-.04,.06],hand=[sign*(shadow?.40:.468),-.27,.152];
   ar.push(tube([[...shoulder,.11*bulk,.093],[...elbow,.103*bulk,.087],[...hand,.089,.086],[hand[0]+sign*.02,hand[1]-.09,hand[2]+.02,.050,.056]],n,rock,(i,j)=>j%4===1?red:rock,jt,shoulder,m));
   if(!shadow)for(let u=0;u<(lite?3:5);u++){
    const p=mix(shoulder,elbow,u/(lite?3:5)),a=sign*(.046+.026*sin(u));
    const t=[[p[0]+a,p[1]+.062,p[2]+.08],[p[0]+a*.27,p[1]+.010,p[2]+.128],[p[0]+a*.88,p[1]-.070,p[2]+.114],[p[0]+a*1.44,p[1]-.013,p[2]+.097]];
    ar.push(qu(t,[[0,1,2],[0,2,3]],red,[u%2?copper:red,rock],jt,shoulder,m));
   }
   for(let u=0;u<3;u++){
    const S=[hand[0]+sign*(u-1)*.047,hand[1]-.034,hand[2]+.033],G=[S[0]+sign*(u-1)*.024,S[1]-(shadow?.106:.083),S[2]+.022];
    ar.push(stem(S,G,.026,copper,jt,shoulder,lite?5:7,m,.013));
   }
   if(!shadow){
    const leg='leg'+sign,h=[sign*.092,-.29,-.017],k=[sign*.154,-.54,.032],P=[sign*.182,-.762,.073];
    ar.push(tube([[...h,.079,.084],[...k,.105,.089],[...P,.098,.091],[P[0]+sign*.04,-.813,.142,.091,.11]],n,rock,(i,j)=>i===1&&j%3===0?copper:rock,leg,h,m))
   }
   const ember=shadow?'emberTail'+sign:'cone'+sign;
   for(let v=0;v<(lite?3:6);v++){
    const t=v/(lite?3:6);
    const a=shadow?[sign*.09,-.18+.10*t,-.077+t*.09]:[sign*(.045+.23*t),.28-t*.15,-.015-.064*t];
    const b=shadow?[sign*(.35+.37*t),-.74+.61*t,.109-.25*t]:[sign*(.20+.35*t),.74-t*.21,.043+.066*t];
    ar.push(feather(a,b,.089-.036*t,shadow?.126:.041,[rock,lava,shadow?'#d45633':'#f7bc71'],lite?5:10,ember,shadow?base:torso))
   }
   const seams=[
    [[sign*.062,.251,.128],[sign*.074,.117,.190],[sign*.132,.072,.174],[sign*.092,-.034,.180],[sign*.155,-.107,.098]],
    [[sign*.242*bulk,.191,.081],[sign*.263*bulk,.111,.144],[sign*.365*bulk,.064,.132],[sign*.358*bulk,-.016,.145]]
   ];
   for(const [i,s] of seams.entries()){
    ar.push(tube(s.map((p,j)=>[...p,.010+.006*(1-j/(s.length-1)),.012]),lite?4:6,i===0?lava:line,null,i===0?'torso':jt,i===0?torso:shoulder,e))
   }
  }
  if(shadow)for(let j=0;j<(lite?4:9);j++){
   const a=j*T/(lite?4:9);
   ar.push(feather([.12*cos(a),-.30,.066*sin(a)],[.34*cos(a+.86),-.89+.059*sin(a),.28*sin(a+.86)],.102,.079,['#6c2833','#d8573c','#aa3937'],lite?5:10,'train'+j,base))
  }
  return ar
 }
 function turtle(lite){
  const ar=[],N=lite?18:36,layers=lite?6:12,C=[.121,-.075,-.034],A=[.12,.010,.04],stone='#31576b',sky='#7da7a4',deep='#28394f',glint='#a0c6b3',g=mat(.48,.22);
  const v=[],f=[],co=[];
  for(let i=0;i<layers;i++)for(let j=0;j<N;j++){
   const t=i/(layers-1),a=j*T/N,R=sin(1.53*t)+.014;
   v.push([C[0]+.67*R*cos(a),C[1]+.55*(1-t**1.55)+.019*cos(a*8)*R,C[2]+.48*R*sin(a)]);
  }
  for(let i=0;i<layers-1;i++)for(let j=0;j<N;j++){
   const k=(j+1)%N;f.push([i*N+j,i*N+k,(i+1)*N+k,(i+1)*N+j]);co.push(i%3===2?deep:j%(lite?3:6)===0?'#416477':stone)
  }
  ar.push(qu(v,f,stone,co,'carapace',A,g));
  ar.push(tube([[0,-.29,-.022,.49,.28],[.031,-.217,0,.59,.408],[.064,-.095,-.026,.56,.43]],lite?16:26,'#565e63',(i,j)=>j%4===0?'#74807d':'#485866','torso',A,g));
  for(let row=0;row<3;row++){
   const n=(lite?5:8)+row,r=(row+1)*.156;
   const skin=(x,z)=>{const rho=Math.min(1,Math.hypot((x-C[0])/.67,(z-C[2])/.48)),v=Math.asin(rho)/1.53;return C[1]+.55*(1-v**1.55)+.012};
   for(let j=0;j<n;j++){
    const a=j*T/n+row*.225,pos=[C[0]+r*cos(a),0,C[2]+r*.69*sin(a)];
    pos[1]=skin(pos[0],pos[2]);const w=(row+1)*.025+.036;
    const V=list(6,k=>{let t=k*T/6,b=cos(t)*w,d=sin(t)*w*.72;return[pos[0]+b,skin(pos[0]+b,pos[2]+d),pos[2]+d]});
    const peak=sum(pos,[row*.006,.035-row*.004,0]); const top=[...V,peak], F=V.map((_,k)=>[k,(k+1)%6,6]);
    ar.push(qu(top,F,row%2?sky:'#669395',F.map((_,k)=>k%2?'#789e9c':'#4e7981'),'carapace',A,mat(.54,.16,.01,false)));
   }
  }
  for(const side of [-1,1]){
    for(const front of [-1,1]){
     const pivot=[.10+front*.31,-.16,side*.26],j='leg'+front+(side<0?'L':'R');
     const P=[.11+front*.40,-.39,side*.39],end=[.08+front*.53,-.49,side*.45];
     ar.push(tube([[...pivot,.13,.105],[...P,.104,.087],[...end,.084,.104]],lite?7:12,deep,(i,k)=>k%4===0?sky:deep,j,pivot,g));
     for(let z=0;z<3;z++){const u=sum(end,[front*.008,.033,(z-1)*.046]);ar.push(stem(u,sum(u,[front*.051,-.018,side*.038]),.022,glint,j,pivot,5,g,.008))}
    }
  }
  const H=[-.424,-.089,.071];
  ar.push(tube([[...H,.112,.109],[-.545,-.069,.122,.086,.095],[-.63,.058,.148,.074,.074],[-.718,.066,.164,.106,.090],[-.817,.015,.173,.088,.071],[-.883,-.014,.178,.036,.047]],lite?8:15,stone,(i,j,n)=>i>2&&j>n*.22&&j<n*.69?'#769796':stone,'neck',H,g));
  ar.push(ball([-.755,.097,.229],[.025,.031,.023],'#f0c882','neck',H,.29));
  ar.push(ball([-.769,.095,.247],[.012,.015,.009],'#342a33','neck',H,.20));
  ar.push(tube([[.63,-.151,-.011,.087,.07],[.77,-.236,.016,.053,.045],[.88,-.199,.064,.019,.022],[.918,-.137,.105,.002,.002]],lite?6:10,deep,null,'tail',[.623,-.154,-.011],g));
  return ar
 }
 const ff=t=>Math.max(0,sin(t*1.6-.62))**3;
 const D=[
  ['six-angel',angel,'#ead9a5',.91,-.82,'glide'],['sea-god',sea,'#94dad0',.94,-.80,'chime'],
  ['fire-lord',l=>fire(l,false),'#ffaf72',.90,-.82,'flame'],['fire-shadow',l=>fire(l,true),'#e6796f',.95,-.91,'flame'],
  ['xuanwu',turtle,'#91c4bd',.94,-.505,'stomp']
 ];
 for(const [id,get,color,zoom,floor,motion] of D)S[id]={mesh:get(false),meshLite:get(true),color,zoom,floor,motion,pose(t){
   if(id==='xuanwu')return[.25+.065*sin(t*.9),.23+.29*sin(t*.94),.023*sin(t*2.45),.02*ff(t)];
   if(id==='fire-lord')return[.085+.09*ff(t),-.27+.44*sin(t*.85),.025*sin(t*2.8),.032*ff(t)];
   if(id==='fire-shadow')return[.13+.08*sin(t*1.23),.41+.41*sin(t*.90),.071*sin(t*2.12),.031+.11*ff(t)];
   if(id==='six-angel')return[.12+.055*sin(t*1.2),.13+.24*sin(t*.92),.021*sin(t*2.0),.064+.054*sin(t*1.67)];
   return[.14+.083*sin(t*.96),.23+.34*sin(t*.86),.049*sin(t*2.26),.041+.066*sin(t*2.17)];
  },articulate(t,key,i){
   const x=key.endsWith('L')?-1:key.endsWith('R')?1:key.endsWith('-1')?-1:1,f=ff(t),n=sin(t*3.4-i*.225);
   if(id==='six-angel'){
    if(key.startsWith('wing')){const k=+key[4]||0;return [.19*sin(t*(2.37-k*.28)-k*.61),x*.16*sin(t*2.22-k*.43),x*(.085+.28*sin(t*(2.42-k*.2)-k*.85)),.025*sin(t*2.26-k*.7),0];}
    if(key==='sun')return [0,.43*t,.024*sin(t*1.4),.031*sin(t*2.17),0];
    if(key.startsWith('mantle'))return [.18*n,.10*n,x*.15*n,.035*n,x*.012*n];
    if(key.startsWith('arm'))return [.21*f,x*.14*f,x*.20*f,.03*f,.016*x*f];
   }else if(id==='sea-god'){
    if(key.startsWith('drape')||key.startsWith('silk'))return [.16*n,.19*sin(t*2.25+i*.41),x*.22*n,.054*n,x*.025*n];
    if(key.startsWith('jet'))return [.18*n, .25*n,.32*n,.13*Math.max(0,n),.055*n];
    if(key.startsWith('arm'))return [-.22*f,x*.21*n,x*.15*f,.03*f,.05*x*f];
   }else if(id.startsWith('fire')){
    if(key.startsWith('cone')||key.startsWith('ember')||key.startsWith('train'))return [.25*n,.16*sin(t*4.4+i*.68),x*.31*n,.085*n,.022*n];
    if(key.startsWith('leg'))return [.063*n,0,x*.074*f,Math.max(0,n)*.054,0];
    if(key.startsWith('arm'))return [-.259*f,x*.17*n,x*.267*f,.064*f,.023*x*f];
   }else if(id==='xuanwu'){
    if(key==='neck')return [.097*n,-.23*f,.086*n,.039*f,-.065*f];
    if(key==='tail')return [.08*n,.24*sin(t*3.75),.095*n,0,0];
    if(key.startsWith('leg'))return [.07*n,.09*n,.19*n,.054*Math.max(0,n),.030*n];
    if(key==='carapace')return [.037*n,0,.068*sin(t*1.2),.015*n,0];
   }
   if(key==='head')return [.034*n,.125*sin(t*1.7),.015*n,.011*n,0];
   return [0,0,.025*n,0,0];
  }};
})();
