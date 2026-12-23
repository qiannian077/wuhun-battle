'use strict';
// Original geometry: stylized figural sculpts, not an adaptation render.
(()=>{
 const out=window.SCULPT_DRAGONS={},P=Math.PI,T=2*P,sin=Math.sin,cos=Math.cos;
 const list=(n,f)=>Array.from({length:n},(_,i)=>f(i)),add=(a,b)=>a.map((q,i)=>q+b[i]),sub=(a,b)=>a.map((q,i)=>q-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
 const lerp=(a,b,t)=>a+(b-a)*t,mix=(a,b,t)=>a.map((x,i)=>lerp(x,b[i],t));
 const mat=(roughness=.57,metal=0,emission=0)=>({roughness,metal,emission});
 const mesh=(v,faces,tint,joint,anchor,material,colors)=>({kind:'mesh',v,faces,tint,joint,anchor,material,colors});
 const color=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t)).toString(16).padStart(2,'0')).join('');
 function tube(path,n,tint,j,a,material,pigment,up=[0,0,1]){
  const v=[],f=[],c=[];
  path.forEach((p,i)=>{
   const d=unit(sub(path[Math.min(path.length-1,i+1)].slice(0,3),path[Math.max(0,i-1)].slice(0,3)));
   let U=unit(cross(d,up));if(Math.hypot(...U)<.1) U=unit(cross(d,[0,1,0]));
   const V=cross(d,U),W=p[3],H=p[4]??W;
   for(let k=0;k<n;k++){const t=T*k/n;v.push(p.slice(0,3).map((q,z)=>q+U[z]*W*cos(t)+V[z]*H*sin(t)));}
  });
  for(let i=0;i<path.length-1;i++)for(let k=0;k<n;k++){
   const b=i*n+(k+1)%n;f.push([i*n+k,b,b+n,(i+1)*n+k]);c.push(pigment?pigment(i,k,n):tint);
  }
  f.push(list(n,i=>n-1-i));f.push(list(n,i=>(path.length-1)*n+i));
  return mesh(v,f,tint,j,a,material,c);
 }
 const capsule=(a,b,w,h,ink,j,p,n=8,m=mat(.52))=>tube([[...a,w,w],[...mix(a,b,.29),w*1.10,w*.92],[...mix(a,b,.66),h,h],[...b,.007,.007]],n,ink,j,p,m);
 function shell(pts,depth,ink,j,a,m,border=ink){
  const L=pts.length,v=pts.map(p=>[p[0],p[1],p[2]+depth]);v.push(...pts.map(p=>[p[0],p[1],p[2]-depth]));
  const C=pts.reduce((sum,p)=>add(sum,p),[0,0,0]).map(q=>q/L);v.push([C[0],C[1],C[2]+depth*1.7],[C[0],C[1],C[2]-depth]);
  let faces=[],colors=[];for(let i=0;i<L;i++){let k=(i+1)%L;faces.push([i,k,2*L],[i+L,2*L+1,k+L],[i,i+L,k+L,k]);colors.push(i%3===0?border:ink,ink,border);}
  return mesh(v,faces,ink,j,a,m,colors)
 }
 const bead=(p,s,ink,j,a,n=8,m=mat(.45))=>({kind:'ellipsoid',p,s,tint:ink,joint:j,anchor:a,sides:n,stacks:5,material:m});
 const tubeAxis=(p,r,j,a,ink,N=7)=>capsule(p,r,.023,.016,ink,j,a,N);
 const bonePalette=['#8e8b85','#e5d7b2','#7d877b','#b8b29f'];
 function dragon(lite,bone){
  const M=[],N=lite?(bone?7:8):15, base=bone?'#aaa594':'#35628c',dark=bone?'#5b5e59':'#21385a', bright=bone?'#dfd4b9':'#79bddd', gold=bone?'#756e5e':'#e88853', origin=[-.05,.0,0],head=[.39,.30,.06],mouth=[.53,.24,.06];
  const skin=mat(bone?.64:.43,bone?.03:.19),shellMat=mat(.42,.18),amber=mat(.22,.21,.21);
  const tail=list(lite?13:23,i=>{const u=i/(lite?12:22);return [-.24-.92*u,.045+.23*u+.11*sin(u*T),-.02-.14*sin(u*P),(.15*(1-u)**1.14+.008)*(bone?.55:1),(.18*(1-u)**1.3+.008)*(bone?.55:1)]});
  M.push(tube(tail,N,base,'tail',[-.23,.05,0],skin,(i,k,n)=>k===Math.floor(n*.43)?bright:color(base,dark,.1+(i%2)*.17)));
  if(!bone){
   M.push(tube([[-.38,.0,0,.12,.13],[-.30,.01,.02,.185,.183],[-.12,.04,.02,.25,.215],[.05,.07,.009,.272,.211],[.22,.118,.05,.206,.161],[.27,.204,.065,.142,.12],[.37,.285,.066,.135,.125],[.46,.36,.06,.152,.124],[.52,.37,.053,.132,.108]],N,base,'torso',origin,skin,(i,k,n)=>k>n*.61&&k<n*.96?color('#5f82af','#c1b895',(i%3)*.12):color(base,dark,(i+k)%5*.07)));
  }else{
   M.push(tube([[-.45,.0,0,.073,.081],[-.31,.08,0,.11,.105],[-.15,.16,0,.113,.102],[.03,.23,.01,.092,.084],[.22,.208,.023,.071,.092],[.30,.273,.034,.064,.073],[.47,.345,.058,.08,.087]],N,base,'torso',origin,skin));
   for(const S of [-1,1])for(let i=0;i<(lite?4:7);i++){
    const k=i/(lite?3:6),x=-.32+.63*k,z=.22+.035*sin(k*P),y=.122+.128*k;
    M.push(tube([[x,y,.02*S,.031,.033],[x-.084,y-.026,z*.69*S,.044,.046],[x-.13,y-.16,z*S,.034,.034],[x-.097,y-.30,z*.68*S,.021,.028],[x-.069,y-.327,z*.28*S,.005,.008]],lite?5:8,bright,'rib'+S+'-'+i,[x,y,0],skin,(i,j)=>bonePalette[(i+Math.floor(j/3))%4]));
   }
  }
  const J='jaw',H='head',snout=[[.39,.33,.062,.10,.116],[.49,.39,.06,.165,.136],[.59,.354,.061,.149,.131],[.68,.30,.065,.095,.091],[.76,.296,.061,.076,.071],[.83,.28,.064,.032,.054]];
  M.push(tube(snout,N,bone?bright:base,H,head,skin,(i,k,n)=>bone?color(base,bright,(k%4)*.19):color(base,bright,Math.min(.54,(i+k)%4*.135))));
  M.push(tube([[.493,.243,.06,.064,.122],[.58,.199,.06,.077,.121],[.693,.201,.063,.045,.081],[.804,.232,.06,.021,.053]],N,bone?base:'#304b61',J,mouth,skin));
  M.push(tube([[.537,.222,.061,.017,.109],[.668,.222,.062,.019,.087],[.793,.246,.06,.005,.054]],lite?6:10,bone?'#3b4543':'#4d252c',J,mouth,mat(.62)));
  for(const S of [-1,1]){
   const z=S*.116+.063;
   M.push(shell([[.465,.39,z],[.517,.416,z],[.594,.372,z*.96],[.631,.334,z*.97],[.586,.291,z],[.518,.296,z]],.025,dark,H,head,mat(.59)));
   M.push(bead([.565,.358,z+S*.030],[.052,.017,.027],bone?'#cbb767':'#a8e1ed',H,head,lite?7:10,amber));
   M.push(bead([.590,.357,z+S*.047],[.009,.015,.008],bone?'#433b31':'#223f59',H,head,7,mat(.26)));
   M.push(tube([[.578,.401,z,.057,.040],[.493,.442,z*.92,.046,.048],[.410,.568,z*.81,.024,.026],[.335,.635,z*.83,.004,.006]],N,bone?'#c1b99d':'#759cca',H,head,mat(.57,.13)));
   M.push(capsule([.459,.345,z],[.278,.403,z*1.18],.064,.038,bone?base:bright,H,head,N,skin));
   for(let i=0;i<(lite?3:7);i++){
    const xx=.576+i*(lite?.079:.037);
    M.push(capsule([xx,.267,z-S*(xx-.52)*.21],[xx+.021,.211-i*.0017,z-S*(xx-.52)*.23],.021,.011,bone?'#ecdeb7':'#e4dbb7',H,head,lite?4:6,mat(.49)));
   }
   const fw=[.156,.07,S*.14],tw=[-.235,-.011,S*.135],dl=S<0?'L':'R';
   for(const [i,leg] of [fw,tw].entries()){
    const x=leg[0],z=leg[2],d=i?.13:.08,j=(i?'hind':'fore')+dl;
    const path=[[...leg,(bone?.052:.112),bone?.059:.12],[x+d,-.17,z*1.54,.079,.069],[x-d*.20,-.29,z*1.64,.053,.044],[x+d*.34,-.50,z*1.46,.036,.042],[x+d*.61,-.55,z*1.51,.041,.064]];
    M.push(tube(path,lite?7:N,bone?bright:base,j,leg,skin,(s,k)=>bone?color(bright,dark,.13*(k%4)):color(base,bright,.08*(k%5))));
    for(let q=0;q<3;q++) M.push(capsule([x+d*.6,-.54,z*1.50+(q-1)*.043],[x+d*.6+.106+.025*(q===1),-.588,z*1.48+(q-1)*.055],.027,.015,bone?'#e0d4b6':'#718db0',j,leg,lite?4:7,skin));
   }
   const a=[-.02,.16,S*.14];const j='wing'+dl;
   const wing=bone?[a,[-.105,.55,S*.38],[-.27,.83,S*.59],[-.50,.77,S*.73],[-.73,.63,S*.72],[-.80,.34,S*.61],[-.61,.39,S*.49],[-.45,.22,S*.40],[-.14,.18,S*.23]]
   :[a,[.00,.49,S*.42],[-.23,.76,S*.62],[-.53,.73,S*.69],[-.84,.62,S*.58],[-.77,.36,S*.50],[-.52,.39,S*.47],[-.33,.22,S*.29],[-.16,.18,S*.23]];
   const wpoints=wing.map(q=>q.slice());
   if(!bone){M.push(shell(wpoints,.012,'#335a83',j,a,mat(.66), '#5c83a9'));}
   for(const k of (lite&&bone?[2,4,7]:[2,4,5,7])){
    const q=wing[k],v=wing[2];
    M.push(tube([[...a,.034,.037],[...(k===2?wing[1]:mix(v,q,.12)),bone?.042:.032,.035],[...mix((k===2?wing[1]:v),q,.64),.020,.025],[...q,.004,.004]],lite?5:8,bright,j,a,skin,(i,j)=>bone?color(bright,dark,.265*(i%3)):color(bright,base,j%2*.19)));
   }
   if(!lite||bone)for(let i=0;i<(lite?3:5);i++){
    const x=-.31+i*.11,y=.11+(bone?.13:.16)*sin(P*(i+1)/7);
    M.push(shell([[x-.13,y,S*.166],[x-.086,y+.17,S*.20],[x+.06,y+.195,S*.24],[x+.13,y+.075,S*.245],[x+.008,y-.02,S*.192]],.019,bone?base:'#39688f','torso',origin,shellMat,bone?'#b7ac90':'#699ac3'));
   }
  }
  for(let i=0;i<(lite?6:12);i++){
   const u=i/(lite?5:11),r=.56-.99*u, h=.466-.20*u-.19*sin(u*P);
   M.push(tube([[r+.05,h,0,.05,.05],[r-.01,h+.084,0,.035,.038],[r-.065,h+.14+.037*sin(i),0,.004,.003]],lite?4:7,bone?bright:color('#536aa4','#99d1e5',u),'torso',origin,skin));
  }
  return M
 }
 for(const [id,bone,ink] of [['blue-dragon',false,'#7bc8ef'],['bone-dragon',true,'#ddcda6']]){
 out[id]={mesh:dragon(false,bone),meshLite:dragon(true,bone),color:ink,zoom:bone?.92:.95,floor:-.60,
  pose(t){const step=sin(t*(bone?2.6:3.20)),lift=Math.max(0,sin(t*(bone?2.05:2.8)-.84))**3;return [.18+.055*step, -.18+.27*sin(t*.51),.038*step,.018+.051*lift]},
  articulate(t,j,i){
   const s=j.endsWith('L')?-1:1,v=sin(t*(bone?2.9:3.6)-.27*i);
   if(j.startsWith('wing'))return [.10*v,.087*s*cos(t*2.8),s*(bone?.065+.20*sin(t*3.0):.16+.35*sin(t*3.6)),.015*v,0];
   if(j==='tail')return [.12*v,.18*sin(t*2.8),.083*sin(t*1.7),0,0];
   if(j==='head')return [.05*v,-.12*sin(t*.87),.07*cos(t*2),.016*v,0];
   if(j==='jaw')return [0,.039*v,-Math.max(0,sin(t*2.1-1.4))*(bone?.26:.23),-.006,0];
   if(j.startsWith('rib'))return [.095*v,.058*sin(t*1.76-.12*i),.015*v,.006*v,0];
   if(j.startsWith('fore')||j.startsWith('hind'))return [.075*v,0,.16*v,Math.max(0,v)*.058,.017*v];
   return [.034*v,0,0,.011*v,0]
  }};
 }
 function snake(lite){
  const M=[],N=lite?11:18,D=lite?34:63,C=[-.06,.30,0],J='neck',H='head',S=mat(.46,.09);
  const colors=['#143e35','#28674e','#367761','#628976','#c1b76f','#1c473e'];
  const base=list(D,i=>{
   const t=i/(D-1),a=-1.20+T*1.19*t,R=.77-.31*t;
   return [.12+R*cos(a),-.66+.275*t+.034*sin(a*1.3),R*sin(a)*.59,(.022+.112*sin(t*P*.74)),(.022+.116*sin(t*P*.74))*.85]
  });
  const paint=(i,j,n)=>{const u=j/n;if(u>.67&&u<.96)return color(colors[3],colors[4],(i%3)*.19);return colors[(j%9===0||i%5===0&&j%3===0)?0:(i+j*2)%4+1]};
  M.push(tube(base,N,colors[1],'coil',[.1,-.63,0],S,paint));
  const tip=base.at(-1).slice(0,3),path=[[...tip,.12,.11],[.27,-.32,-.045,.159,.144],[.12,-.21,-.029,.165,.149],[-.06,-.09,-.005,.159,.144],[-.155,.115,.018,.146,.131],[-.124,.31,.04,.154,.118],[-.17,.43,.088,.13,.103]];
  M.push(tube(path,N,colors[1],J,tip,S,paint));
  const nrows=lite?9:14, cols=lite?13:21,v=[],f=[],inks=[];
  for(let y=0;y<nrows;y++)for(let x=0;x<cols;x++){
   const r=y/(nrows-1),u=(x/(cols-1)-.5)*2,W=.13+.48*sin(P*r)**.7;
   v.push([-.15+W*u,-.22+r*.80,.072+.11*sin(P*r)*(.88-u*u)-.113*Math.abs(u)**.64]);
  }
  for(let y=0;y<nrows-1;y++)for(let x=0;x<cols-1;x++){
   const a=y*cols+x,r=y/(nrows-1),u=(x/(cols-1)-.5)*2,mag=Math.abs(u);
   f.push([a,a+1,a+1+cols,a+cols]);
   inks.push(mag<.14? (y%2?'#a5935a':'#c9b975'):mag>.83?'#499782':
    (Math.abs(mag-(.35+.18*cos(r*T)))<.092?(r>.44?'#22473b':'#d5bb60'):
    color(y%2?'#538166':'#6c9373','#173d32',mag*.82)));
  }
  M.push(mesh(v,f,'#427a66','hood',C,mat(.52,.04),inks));
  const headpath=[[-.175,.433,.078,.092,.112],[-.165,.496,.133,.105,.148],[-.147,.474,.233,.086,.122],[-.124,.433,.319,.061,.089],[-.111,.413,.369,.033,.048]];
  M.push(tube(headpath,N,'#416453',H,C,mat(.45,.12), (i,j,n)=>color(colors[1], '#9daf70', i%2*.21+j/n*.27)));
  const jaw=[-.152,.395,.161];M.push(tube([[-.16,.403,.129,.04,.115],[-.132,.375,.225,.049,.103],[-.117,.380,.319,.022,.073],[-.11,.405,.369,.009,.053]],N,'#969663','jaw',jaw,S));
  for(const S1 of [-1,1]){
   const x=-.157+S1*.109;
   M.push(bead([x,.479,.25],[.050,.025,.030],'#274638',H,C,8,mat(.37)));
   M.push(bead([x+S1*.021,.479,.275],[.021,.016,.023],'#e8b65a',H,C,8,mat(.23,.03,.24)));
   M.push(bead([x+S1*.025,.480,.289],[.007,.014,.010],'#27362e',H,C,7,mat(.33)));
   M.push(capsule([-.113+S1*.077,.410,.289],[-.109+S1*.060,.352,.314],.022,.012,'#eedba5',H,C,lite?5:7,mat(.55)));
  }
  M.push(tube([[-.11,.384,.326,.012,.022],[-.108,.365,.409,.008,.013],[-.100,.354,.461,.007,.013]],6,'#a94460','tongue',jaw,mat(.59)));
  for(const S1 of [-1,1])M.push(capsule([-.103,.355,.457],[-.102+S1*.034,.340,.492],.009,.005,'#c9786d','tongue',jaw,5));
  return M;
 }
 out['jade-emperor']={mesh:snake(false),meshLite:snake(true),color:'#9bc9a5',zoom:1.04,floor:-.72,
  pose(t){return [.32+.06*sin(t*1.21),.41+.29*sin(t*.63),.027*sin(t*1.89),.013+.02*sin(t*2.27)]},
  articulate(t,j,i){const f=Math.max(0,sin(t*2.7-1.63))**2;
   if(j==='hood')return [.08*sin(t*2.3),.09*sin(t*2.0),.10*sin(t*2.25),.031*f,0];
   if(j==='jaw')return [-.21*f,0,.011*sin(t*2),-.016*f,0];
   if(j==='tongue')return [-.26+f*.25,.07*sin(t*18)*f,.02*sin(t*15),-.068*(1-f),-.02*(1-f)];
   if(j==='coil')return [.041*sin(t*2),.055*sin(t*.8),.035*sin(t*1.4),0,0];
   return [.045*cos(t*2.26),.078*sin(t*2.06),.095*sin(t*2.25),.029*f,0]
  }};
 function spider(lite,soul){
  const M=[],N=lite?7:15, low=soul?'#25544f':'#48223e',side=soul?'#4e8976':'#774060',edge=soul?'#a6daa3':'#b9769c',front=[0,-.12,.20],back=[0,-.04,-.45],dust=soul?'#4c8582':'#92506e',bodymat=mat(.48,.14),shine=mat(.30,.25,.06),foothold=soul?-.70:-.56;
  const path=soul?[[0,-.09,.02,.105,.11],[0,-.01,-.12,.177,.17],[0,.076,-.34,.215,.204],[0,.119,-.55,.189,.176],[0,.15,-.68,.148,.119],[0,.133,-.83,.073,.072],[0,.12,-.94,.012,.017]]:
  [[0,-.11,.02,.096,.107],[0,-.037,-.095,.228,.238],[0,.046,-.27,.318,.268],[0,.068,-.45,.345,.289],[0,.057,-.67,.299,.239],[0,-.016,-.815,.209,.143],[0,-.061,-.96,.025,.033]];
  M.push(tube(path,N,side,'abdomen',back,bodymat,(i,j,n)=>color(side,low,(.8+.18*cos(T*j/n))*(i%3===0?.68:.42))));
  M.push(tube([[0,-.13,.53,.074,.145],[0,-.09,.411,.119,.248],[0,-.07,.274,.165,.300],[0,-.09,.125,.147,.259],[0,-.118,.03,.088,.116]],N,side,'carapace',front,bodymat,(i,j)=>color(side,low,(i+j)%5*.13)));
  const count=lite?4:soul?9:7;
  for(let i=0;i<count;i++){
   const t=i/(count-1),z=-.04-t*.81,w=(soul?.20:.31)*sin(P*(.16+.78*t))**.68,y=(soul?.258:.315)+.037*sin(P*t);
   M.push(shell([[-w,y-.076,z],[0,y+.033,z+.080],[w,y-.058,z],[w*.67,y-.084,z-.073],[0,y+.008,z-.108],[-w*.70,y-.069,z-.069]],.021,color(side,edge,(i%3)*.24),'abdomen',back,shine,i%3===1?edge:dust));
   if(!soul&&i%2===0)M.push(tube([[0,y-.019,z,.048,.058],[0,y+.092,z-.042,.027,.030],[0,y+.124,z-.084,.005,.003]],lite?5:8,edge,'abdomen',back,shine));
  }
  for(const sign of [-1,1]){
   const s=sign>0?'R':'L';
   for(let i=0;i<4;i++){
    const t=i/3, J='leg'+s+i, a=[sign*(.19+.043*sin(t*P)),-.122,.27-t*.67],len=soul?.94:.87, b=[sign*(.41+t*.11),soul?.17+.13*sin(t*P):.025+.12*sin(t*P),a[2]+.24-.39*t],
     k=[sign*(.62+.19*sin(P*t)), soul?.234+.035*i:.095+.047*sin(P*t),a[2]+.28-.46*t],
     flank=[sign*(len+.091*sin(t*P)),-.265+(soul?.10:.04)*sin(P*t),a[2]+.33-.60*t],
     toe=[sign*(len+.077*sin(t*P)),foothold,a[2]+.40-.69*t];
    const w=soul?.048:.083;
    const tri=[[...a,w*1.03,w],[...mix(a,b,.55),w,w],[...b,w*.71,w*.90],[...k,w*.69,w*.59],[...mix(k,flank,.57),w*.57,w*.63],[...flank,w*.46,w*.41],[...mix(flank,toe,.63),w*.23,w*.20],[...toe,.012,.012]];
    M.push(tube(tri,N,side,J,a,bodymat,(q,j,n)=>color(q%2?side:low,edge,j>n*.44&&j<n*.60?.54:.11)));
    const p=mix(k,flank,.31);
    M.push(shell([[k[0],k[1]-.026,k[2]],[k[0]-sign*.038,k[1]+.066,k[2]-.019],[p[0]+sign*.064,p[1]+.014,p[2]],[flank[0],flank[1],flank[2]]],lite?.013:.019,dust,J,a,shine,edge));
    if(soul)M.push(capsule([k[0],k[1]+.012,k[2]],[k[0]-sign*.084,k[1]+.074,k[2]-.062],.035,.014,edge,J,a,lite?5:8,shine));
    if(!lite)for(let v=0;v<3;v++){
     const p=mix(k,flank,.24+v*.22);M.push(capsule(p,add(p,[-sign*.034,.064,-.041]),.018,.008,edge,J,a,5,mat(.69)));
    }
   }
   const jaw=[sign*(soul?.082:.128),-.156,.427],j='fang'+s;
   M.push(tube([[...jaw,.07,.083],[sign*.124,-.151,.549,.068,.056],[sign*(soul?.15:.12),-.187,.653,.041,.050],[sign*(soul?.099:.065),-.305,.70,.021,.023],[sign*.050,-.323,.696,.007,.007]],N,soul?'#a1bb88':'#bc7f9b',j,jaw,shine,(i,k)=>color(i===0?side:edge,soul?'#c8d6a0':'#deb4b2',i*.18)));
   for(let q=0;q<(lite?2:4);q++){
    const x=sign*(.04+.048*q),y=-.029-.041*(q%2),z=.456-.064*q;
    M.push(bead([x,y,z],[.020+.003*(q===0),.021,.024],soul?'#bce19c':'#e597a4','carapace',front,7,mat(.27,.02,.34)));
   }
  }
  return M
 }
 for(const [id,soul,ink] of [['death-spider',false,'#c887a7'],['soul-spider',true,'#9ed6a8']]){
 out[id]={mesh:spider(false,soul),meshLite:spider(true,soul),color:ink,floor:soul?-.70:-.55,zoom:soul?.98:1.03,
  pose(t){const u=sin(t*(soul?1.95:1.34));return [soul?.53+.035*sin(t*2.91):.63+.037*sin(t*1.95),soul?-.26+.19*u:.21+.21*u,.035*sin(t*1.6),.014+.017*sin(t*3.26)]},
  articulate(t,j,i){
   const k=+(j.at(-1)),right=j.includes('R')?1:-1;
   if(j.startsWith('leg')){
    const speed=soul?5.7:3.6,w=sin(t*speed-k*1.23+(right===1?0:P)),plant=Math.max(0,w)**2;
    return [.087*w,.08*right*sin(t*speed-k*.74),right*(soul?.16:.124)*w,plant*(soul?.072:.049),right*.022*plant]
   }
   if(j.startsWith('fang'))return [.10*sin(t*3.1),right*(soul?.31:.22)*(Math.max(0,sin(t*2.46))**2),right*.07*sin(t*2.3),0,0];
   if(j==='abdomen')return [.072*sin(t*2.66-.75),.032*sin(t*2.4),0,.021*sin(t*2.14),0];
   return [.055*sin(t*2.02),0,.026*sin(t*.95),.012*sin(t*2.6),0]
  }};
 }
})();
