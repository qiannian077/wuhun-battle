'use strict';
/* An original treatment of three bird spirits. Canon references name and shape category
   only; eye, vane geometry, markings and movement are designed for this folio. */
(()=>{
 const out=window.SCULPT_STUDY={}, T=Math.PI*2, sin=Math.sin, cos=Math.cos;
 const list=(n,f)=>Array.from({length:n},(_,i)=>f(i));
 const add=(a,b)=>a.map((q,i)=>q+b[i]),sub=(a,b)=>a.map((q,i)=>q-b[i]),len=a=>Math.hypot(...a)||1,unit=a=>a.map(v=>v/len(a)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const mat=(roughness,metal=0,emission=0,smooth=true)=>({roughness,metal,emission,smooth});
 const mesh=(v,faces,tint,colors,joint,anchor,material)=>({kind:'mesh',v,faces,tint,colors,joint,anchor,material});
 const sph=(p,s,tint,joint,anchor,sub=8,material=mat(.56))=>({kind:'ellipsoid',p,s,tint,joint,anchor,sides:sub,stacks:sub===8?5:8,material});
 function loft(points,n,tint,choose,joint,anchor,material){
  const v=[],f=[],c=[];
  for(let i=0;i<points.length;i++){
   const p=points[i],q=unit(sub(points[Math.min(i+1,points.length-1)].slice(0,3),points[Math.max(0,i-1)].slice(0,3)));
   const a=unit(cross(q,Math.abs(q[2])<.86?[0,0,1]:[0,1,0])),b=cross(q,a);
   for(let k=0;k<n;k++)v.push(add(p.slice(0,3),a.map((v,j)=>p[3]*cos(T*k/n)*v+p[4]*sin(T*k/n)*b[j])));
  }
  for(let i=0;i<points.length-1;i++)for(let j=0;j<n;j++){
   const k=(j+1)%n;
   f.push([i*n+j,i*n+k,(i+1)*n+k,(i+1)*n+j]);
   c.push(choose?choose(i,j,n):tint);
  }
  if(points[0][3]>.003)f.push(list(n,i=>n-1-i));
  if(points.at(-1)[3]>.003)f.push(list(n,i=>(points.length-1)*n+i));
  return mesh(v,f,tint,c,joint,anchor,material)
 }
 function vane(a,b,w,curve,colors,joint,anchor,n,rough=.61){
  const d=sub(b,a),l=unit([-d[1],d[0],0]),axis=[],material=mat(rough,.05),v=[],f=[],cc=[];
  for(let i=0;i<n;i++){
   const t=i/(n-1),amp=w*Math.pow(.014+.986*sin(Math.PI*t**.94),.68),jitter=i&&i<n-1?1-.11*(i%3):1;
   const p=add(a,d.map((q,j)=>q*t+(j===2?curve*sin(Math.PI*t):0)));
   axis.push([...p,.0055*(1-.8*t),.0055*(1-.8*t)]);
   v.push(add(p,l.map((q,j)=>q*amp*jitter+(j===2?-.012:0))),add(p,[0,0,.026*sin(Math.PI*t)]),add(p,l.map((q,j)=>-q*amp*.81+(j===2?-.022:0))));
  }
  for(let i=0;i<n-1;i++){
   const k=i*3;f.push([k,k+1,k+4,k+3],[k+1,k+2,k+5,k+4]);
   cc.push(colors[i/(n-1)>.76?2:0],colors[i/(n-1)>.76?2:1]);
  }
  return[mesh(v,f,colors[0],cc,joint,anchor,material),...(n>7?[loft(axis,4,colors[1],null,joint,anchor,mat(.48))]:[])]
 }
 const palettes={
  flame:{body:['#a53227','#fb8d46','#ed632d'],feathers:['#b93921','#ff9c4e','#ef7137'],cover:['#ad3c27','#ffc279','#fa763e'],tail:['#e14a33','#ffbe5e','#c64b4b'],bright:'#fff1b0',beak:'#e9a34d',bone:'#8f3025'},
  thunder:{body:['#333755','#cbbda4','#655a84'],feathers:['#343658','#74628e','#cec0ac'],cover:['#4d456b','#8b76a8','#e5cfab'],tail:['#373857','#776d9a','#c2b19f'],bright:'#ffee92',beak:'#d7aa57',bone:'#51445c'},
  azure:{body:['#2a7671','#8edcad','#499ec0'],feathers:['#287a76','#89c5a4','#86d4c7'],cover:['#388e88','#a6d7b2','#d9e5c5'],tail:['#407398','#78c8b0','#bce6c4'],bright:'#e2f5b8',beak:'#aac78e',bone:'#33625e'}
 };
 function bird(kind,lite){
  const q=palettes[kind], F=kind==='flame',E=kind==='thunder',lon=F?.66:E?.44:.62,
   wingY=F?.25:E?.12:.13, span=F?1.05:E?1.12:1.17,
   headH=F?.42:E?.22:.50, front=E?.51:.45, tilt=F?.33:E?.25:.31,
   root=[0,wingY,.05],head=[0,headH,front-.11],tail=[0,-lon*.51,-.15],
   ribs=[tail.map((z,i)=>i===0?0:z).concat(.04,.061),[0,-.22,-.10,.161,.189],
     [0,-.16,.04,.226,.213],[0,-.09,.20,E?.274:.21,.201],[0,.06,.265,.17,.158],
     [0,tilt-.04,front-.11,.104,.116],[0,headH-.035,front,.121,.119],[0,headH+.079,front+.049,.091,.101],
     [0,headH+.102,front+.055,.012,.022]];
  const n=lite?9:18, P=[];
  // Dorsal and ventral rings form one coherent loft, not disconnected spheres.
  P.push(loft(ribs,n,q.body[0],(i,j,m)=>j>m*.40&&j<m*.84?q.body[1]:(i>=4?q.body[2]:q.body[0]),'torso',root,mat(.52)));
  P.push(loft([[0,headH+.018,front+.057,.079,.067],[0,headH,front+.17,.064,E?.070:.033],[0,headH-.025,front+.237,.028,E?.038:.014],[0,headH-(E?.073:.034),front+.271,.001,.002]],lite?6:12,q.beak,(i,j)=>j%3===0?'#ceac72':q.beak,'beak',head,mat(.37,.20)));
  for(const S of [-1,1]){
   const eye=[.074*S,headH+.032,front+.118];
   P.push(sph(eye,[.036,.039,.031],E?'#735b49':q.bone,'torso',root,8,mat(.33)));
   P.push(sph(add(eye,[S*.014,.005,.013]),[.021,.026,.015],q.bright,'torso',root,8,mat(.29,.13,.14)));
   P.push(sph(add(eye,[S*.021,.003,.022]),[.010,.016,.010],'#231f29','torso',root,8,mat(.19)));
   const primary=[S*.16,wingY,.043],elbow=[S*(E?.49:.43),wingY+(F?.16:.07),.086],at=[S*(E?.63:.60),wingY+.16,.022],ja=S<0?'shoulderL':'shoulderR',jb=S<0?'wristL':'wristR';
   P.push(loft([[...primary,.10,.136],[S*.38,wingY+.074,.09,.10,.118],[...elbow,.08,.10],[S*.58,wingY+.104,.037,.044,.065],[...at,.024,.043]],lite?7:13,q.body[0],(i,j)=>j%5===0?q.cover[0]:q.body[0],ja,primary,mat(.58)));
   const count=lite?(E?6:7):(E?10:12), slices=lite?5:10;
   for(let j=0;j<count;j++){
    const v=j/(count-1), sa=[S*(.24+v*.48),wingY+.055+v*.12,.053-v*.09];
    const xy=F?[.40+v*.62,-.38+v*1.06]:E?[.33+v*.81,-.43+v*.66]:[.38+v*.79,-.34+v*.89];
    const end=[S*(xy[0]+.020*sin(v*8)),wingY+xy[1],-.15-.42*(1-v)**2];
    P.push(...vane(sa,end,(E?.102:.078)*(1-v*.37),-.049*(1-v),q.feathers,v>.55?jb:ja,v>.55?at:primary,slices))
   }
   for(let j=0;j<(lite?4:9);j++){
    const u=j/(lite?4:9), rp=[S*(.18+u*.45),wingY+.089+u*.092,.18], ep=[rp[0]+S*(.105+.10*u),rp[1]-.162+.086*u,.112-.11*u];
    P.push(...vane(rp,ep,.074-.018*u,.058,q.cover,u>.72?jb:ja,u>.72?at:primary,lite?4:8,.53))
   }
   const leg=[S*.112,-.29,.142],toe=[S*.16,-.54,.232];
   if(E){
    P.push(loft([[...leg,.064,.069],[S*.13,-.425,.15,.044,.047],[...toe,.029,.026]],lite?6:9,q.beak,null,'talon'+S,leg,mat(.58)));
    for(let j=0;j<3;j++)P.push(loft([[toe[0]+(j-1)*.030,toe[1],toe[2],.024,.021],[toe[0]+(j-1)*.041,toe[1]-.028,toe[2]+.09,.019,.018],[toe[0]+(j-1)*.053,toe[1]-.065,toe[2]+.129,.003,.002]],5,'#bd985b',null,'talon'+S,leg,mat(.47)));
   }
  }
  const tailN=lite?(E?3:4):(E?7:9);
  for(let i=0;i<tailN;i++){
   const u=(i/(tailN-1)-.5)*2,mu=Math.abs(u), end=F?[u*.34,-.94+mu*.12,-.23-mu*.33]:E?[u*.36,-.67+mu*.084,-.39]:[u*.42,-.91+mu*.22,-.22-mu*.22];
   P.push(...vane([u*.08,tail[1],tail[2]],end,E?.113:.067,-.024-mu*.049,q.tail,'streamer'+i,tail,lite?5:10,.59))
  }
  let crest=lite?3:6;
  if(!E)for(let i=0;i<crest;i++){
   const u=(i/(crest-1)-.5)*2;
   P.push(...vane([u*.025,headH+.073,front+.021],[u*.16,headH+(F?.30:.39)-Math.abs(u)*.10,front-.215],.038,-.058,q.cover,'crest'+i,head,lite?5:9,.54))
  }
  return P
 }
 for(const [id,k,light] of [['evil-phoenix','flame','#ffa761'],['thunder-eagle','thunder','#d2c2f4'],['azure-bird','azure','#a7ead6']]){
  const F=k==='flame',E=k==='thunder', pulse=t=>Math.max(0,sin(2*Math.PI*((t%3.7)/3.7-.42)))**3;
  out[id]={mesh:bird(k,false),meshLite:bird(k,true),motion:F?'flame':'glide',zoom:E?.93:.90,color:light,floor:-.95,
   pose(t){if(F)return [.25+.13*pulse(t),.35+.37*sin(t*1.16),.085*sin(t*1.8),.012+.109*pulse(t)];if(E)return [.27+.162*pulse(t),-.06+.53*sin(t*.77),-.07*sin(t*1.64),-.14+.105*pulse(t)];return [.14+.089*sin(t*.66),-.53+.38*sin(t*.95),.055*sin(t*1.19),.027+.038*sin(t*1.7)]},
   articulate(t,j,i){
    const S=j.endsWith('L')?-1:1;
    if(j.startsWith('shoulder'))return [F?.09*sin(5.1*t):.086*sin(2*t),0,S*(F?.29*sin(4.99*t):E?-.19+.38*pulse(t):.082*sin(1.83*t)),0,0];
    if(j.startsWith('wrist'))return [F?.20*sin(4.99*t-.53):.11*sin(2.2*t-.24),0,S*(F?.39*sin(4.99*t-.52):E?-.31+.46*pulse(t-.114):.116*sin(1.89*t-.41)),0,0];
    if(j.startsWith('streamer'))return [F?.27*sin(4.03*t-.19*i):E?.09*sin(t*1.63+i*.1):.219*sin(t*1.93-.32*i),0,.06*sin(2.2*t-i*.45),0,0];
    if(j.startsWith('crest'))return [.16*sin(t*2.6-i*.46),0,.062*cos(t*1.63-i*.32),0,0];
    if(j.startsWith('talon'))return [-.10+.27*pulse(t-.2),0,.048*sin(t*2+i),0,0];
    return [0,0,0,0,0]
   }
  }
 }
})();
