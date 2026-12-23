'use strict';
/* Original collectible-art meshes for the v7 weapon and apparition cards. */
(()=>{
const out=window.SCULPT_RELICS=Object.create(null), pi=Math.PI, tau=2*pi;
const sin=Math.sin,cos=Math.cos,lerp=(a,b,q)=>a+(b-a)*q, arr=(n,f)=>Array.from({length:n},(_,i)=>f(i,i/(n-1)));
const ease=(a,b,x)=>{const q=Math.max(0,Math.min(1,(x-a)/(b-a)));return q*q*(3-2*q)};
const arc=(t,period,s,a,b,c,d)=>{const x=(t+s)%period;return ease(a,b,x)*(1-ease(c,d,x))};
const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], norm=a=>mul(a,1/(Math.hypot(...a)||1));
const part=(v,faces,colors,tint,joint,anchor,metal=.28,roughness=.38)=>({kind:'mesh',v,faces,colors,tint,joint,anchor,material:{metal,roughness}});
function wire(path,rad,palette,j,at,n=6,finish=[.45,.38]){
 const v=[],f=[],c=[];
 for(let i=0;i<path.length;i++){const p=path[i],t=norm(sub(path[Math.min(i+1,path.length-1)],path[Math.max(0,i-1)])),u=norm(cross(t,Math.abs(t[2])>.91?[1,0,0]:[0,0,1])),w=norm(cross(t,u));
  let r=typeof rad==='function'?rad(i/(path.length-1),i):rad;
  for(let k=0;k<n;k++){const a=tau*k/n;v.push(add(p,add(mul(u,r*cos(a)),mul(w,r*sin(a)))))}
 }
 for(let i=0;i<path.length-1;i++)for(let k=0;k<n;k++){const a=i*n+k,b=i*n+(k+1)%n;f.push([a,b,b+n,a+n]);c.push(Array.isArray(palette)?palette[(k===0?1:k===n-1?2:i%11===0?3:0)%palette.length]:palette)}
 f.push(arr(n,i=>n-1-i),arr(n,i=>v.length-n+i));c.push(Array.isArray(palette)?palette[0]:palette,Array.isArray(palette)?palette[0]:palette);
 return part(v,f,c,Array.isArray(palette)?palette[0]:palette,j,at,...finish)
}
// XY silhouette with z-depth and narrow relief lips. A fan cap is only used on convex outlines.
function extrude(poly,z,d,palette,j,at,bev=.83){
 const pc=poly.reduce((p,u)=>[p[0]+u[0]/poly.length,p[1]+u[1]/poly.length],[0,0]),n=poly.length,v=[];
 for(const [s,zp] of [[bev,z-d],[1,z-d*.68],[1,z+d*.68],[bev,z+d]])for(const p of poly)v.push([lerp(pc[0],p[0],s),lerp(pc[1],p[1],s),zp]);
 const f=[arr(n,i=>n-1-i)], c=[palette[0]];
 for(let m=0;m<3;m++)for(let k=0;k<n;k++){const a=m*n+k,b=m*n+(k+1)%n;f.push([a,b,b+n,a+n]);c.push(palette[1+(m===1?0:(k+1)%Math.max(1,palette.length-1))]??palette[0])}
 f.push(arr(n,i=>3*n+i));c.push(palette[0]);
 return part(v,f,c,palette[0],j,at,.58,.33)
}
function cylinderX(x,w,y,z,ry,rz,p,j,anchor,n=8){
 const v=[], c=[],f=[];
 for(const [dx,s] of [[-.50,.84],[-.42,1],[.42,1],[.50,.84]])for(let i=0;i<n;i++){const a=(i+.5)*tau/n;v.push([x+dx*w,y+ry*s*cos(a),z+rz*s*sin(a)])}
 for(let k=0;k<3;k++)for(let i=0;i<n;i++){const x=k*n+i,b=k*n+(i+1)%n;f.push([x,b,b+n,x+n]);c.push(p[k===1?i%2:2]||p[0])}
 f.push(arr(n,i=>n-1-i),arr(n,i=>3*n+i));c.push(p[3]||p[0],p[3]||p[0]);return part(v,f,c,p[0],j,anchor,.65,.35)
}
function opal(p,r,h,tints,j,a,n=7){
 const v=[[p[0],p[1]+h,p[2]],[p[0],p[1]-h*.80,p[2]]],f=[],c=[];
 for(let i=0;i<n;i++){const u=tau*(i+.5)/n;v.push([p[0]+r*cos(u),p[1],p[2]+r*sin(u)])}
 for(let i=0;i<n;i++){const u=i+2,k=2+(i+1)%n;f.push([0,u,k],[1,k,u]);c.push(tints[i%tints.length],tints[(i+1)%tints.length])}
 return part(v,f,c,tints[0],j,a,.23,.26)
}
const MOD=(color,mesh,meshLite,pose,articulate,zoom=.93)=>({color,mesh,meshLite,pose,articulate,zoom});
const iron=['#353b53','#535f78','#8892ac','#202738'],gilt=['#ba7c47','#e2b56c','#714a3f','#eee0a2'];
{
 const a=[0,-.728,0],ink='#202638',scar='#f3915d';
 function make(hi){
  const h=[];
  h.push(cylinderX(0,.85,.486,0,.28,.263,iron,'impact',a,hi?12:8));
  for(const s of [-1,1]){
   h.push(cylinderX(s*.397,.127,.486,0,.323,.295,['#354358','#69788f','#ac8c68','#45485b'],'impact',a,hi?12:8));
   const pad=cylinderX(s*.474,.116,.486,0,.29,.266,['#444c61','#617188','#79879e','#394251'],'impact',a,hi?12:8);h.push(pad);
   h.push(cylinderX(s*.542,.076,.486,0,.218,.216,['#566477','#344154','#ab8762','#272e3d'],'impact',a,hi?12:8));
   h.push(cylinderX(s*.587,.056,.486,0,.151,.164,['#505c6a','#394452','#857153','#333849'],'impact',a,8));
   for(let i=0;i<(hi?8:4);i++){const q=tau*i/(hi?8:4);h.push(cylinderX(s*.576,.025,.486+.183*cos(q),.181*sin(q),.026,.026,gilt,'impact',a,6))}
  }
  const spine=arr(hi?15:9,(i,t)=>[0,lerp(-.83,.435,t),0]);h.push(wire(spine,(t)=>t<.12?.112:t>.83?.135:.086,['#2c2736','#57414a','#8291a5'],'impact',a,hi?10:8));
  for(const y of [-.804,-.744,-.235,-.155,.190,.245])h.push(wire([[0,y-.026,0],[0,y+.026,0]],y>.15?.145:.114,gilt,'impact',a,8));
  for(const s of [-1,1]){
   const rr=arr(hi?63:28,(i,t)=>[.097*cos(t*tau*5+s*.7),-.726+.47*t,.097*sin(t*tau*5+s*.7)]);
   h.push(wire(rr,.014,s>0?'#83645d':'#af765c','impact',a,hi?6:4,[.06,.72]));
   const sig=[[s*.338,.627,.231],[s*.256,.678,.247],[s*.173,.576,.271],[s*.233,.494,.284],[s*.17,.417,.269],[s*.094,.365,.247]];
   h.push(wire(sig,.014,scar,'impact',a,6),wire(sig.map(([x,y,z])=>[x,y,-z]),.012,'#e1a460','impact',a,5));
  }
  for(let i=0;i<(hi?15:7);i++){const t=i/(hi?15:7);h.push(opal([-.32+.64*t,-.62-.07*cos(t*tau),.17+.28*sin(t*pi)],.019+.006*(i%2),.041,['#d5b075','#c8734f','#ffe09a'],'flint'+i,[0,-.7,0],5))}
  return h
 }
 out['clear-hammer']=MOD('#f7a36e',make(1),make(0),t=>[.08,.31+.13*sin(t*.71),-.25,0],(t,j,i)=>{
 const wind=arc(t,4.3,0,.28,.87,.90,1.10),strike=arc(t,4.3,0,.92,1.16,1.29,1.90),settle=arc(t,4.3,0,1.32,1.58,1.68,2.0);
 if(j==='impact')return[.11*wind,-.25*wind+.26*strike,.28*wind-.61*strike+.11*settle,.09*wind-.13*strike,-.06*strike];
 return[0,0,0,-.28+(.41+.027*(i%4))*arc(t,4.3,0,1.13,1.37,1.45+(.029*i),1.91+(.02*i)),.16*sin(i*1.7)*strike]
 },.95)
}
{
 const a=[0,-.53,0],palette=['#647e93','#cfeff2','#8dd1df','#ddeef5','#386679'];
 const steel=['#6e7e96','#b5d8eb','#667a99','#d9dded'],storm=['#81a9bb','#c6e0f0','#d7f9e4'];
 function make(hi){
  const h=[];
  // Continuous six-ridge blade, silver edge meets an outlined fuller groove.
  const rings=[
   [-.37,.126,.096],[-.315,.169,.080],[-.20,.171,.076],[.115,.150,.077],[.373,.127,.074],[.643,.082,.058],[.791,.040,.038],[.894,.004,.006]
  ],v=[],f=[],c=[];const sides=10;
  for(const [y,w,d] of rings)for(const [x,z] of [[-1,0],[-.60,.57],[-.21,.88],[0,.72],[.21,.88],[.60,.57],[1,0],[.51,-.69],[0,-.89],[-.51,-.69]])v.push([x*w,y,z*d]);
  for(let i=0;i<rings.length-1;i++)for(let k=0;k<sides;k++){const u=i*sides+k,b=i*sides+(k+1)%sides;f.push([u,b,b+sides,u+sides]);c.push(k===0||k===5?'#edf4eb':k===2||k===3?'#324f64':palette[(k+i%2)%palette.length])}
  f.push(arr(sides,i=>sides-i-1),arr(sides,i=>(rings.length-1)*sides+i));c.push('#8493a8','#e5f8f4');h.push(part(v,f,c,palette[0],'blade',a,.82,.27));
  for(const k of [-1,1]){
   h.push(wire([[k*.025,-.31,.076],[k*.027,-.05,.070],[k*.022,.19,.065],[k*.014,.56,.054],[0,.82,.020]],.008,'#b0e1e2','blade',a,hi?7:5));
   h.push(extrude([[k*.015,-.415],[k*.195,-.393],[k*.306,-.335],[k*.406,-.322],[k*.329,-.459],[k*.190,-.507],[k*.043,-.48]],0,.069,steel,'guard'+k,[0,-.42,0],.91));
   h.push(wire([[k*.035,-.46,.065],[k*.141,-.457,.07],[k*.280,-.432,.067],[k*.358,-.355,.045]],.011,storm,'guard'+k,[0,-.42,0],6));
  }
  h.push(wire([[0,-.883,0],[0,-.446,0]],.078,['#273747','#415668','#608193'],'blade',a,10),opal([0,-.881,0],.091,.080,storm,'blade',a,7),opal([0,-.435,.082],.047,.078,storm,'blade',a,7));
  h.push(wire(arr(hi?43:21,(i,t)=>[.078*cos(t*tau*8),-.846+.35*t,.078*sin(t*tau*8)]),.013,'#7e91a0','blade',a,hi?6:4,[.3,.65]));
  // Individually timed companion shards. Not a copied animation.
  for(let i=0;i<(hi?7:5);i++){
   const s=i%2?-1:1,x=s*(.285+.062*(i/6)),y=.42-i*.153,z=-.09+.04*sin(i);
   const path=[[x-.047,y-.17],[x+.043,y-.14],[x+.037,y+.09],[x-.015,y+.18]];
   h.push(extrude(path,z,.023,['#7ab6c6','#baf1ed','#b4daea','#48677c'],'shard'+i,[x,y,z],.90))
  }
  return h
 }
 out['seven-sword']=MOD('#aae4eb',make(1),make(0),t=>[.12,.30+.22*sin(t*.87),-.15,.01],(t,j,i)=>{
  const drift=arc(t,4.4,.08,.18,.90,1.30,2.14), cut=arc(t,4.4,0,.93,1.30,1.49,2.11);
  if(j==='blade')return [.13*drift,.53*cut,.25*drift-.57*cut,.11*drift-.1*cut,.13*cut];
  if(j.startsWith('guard'))return[0,0,.035*sin(i*2)*drift,0,0];
  const n=+j.slice(-1),q=arc(t,4.4,n*.045,.29,.99,1.55,2.28);return [.41*q, n*.08+.8*q,(n%2?1:-1)*.43*q,.09*sin(n*1.3)*q,(n%2?-1:1)*(.08*q+.05*cut)]
 },.99)
}
{
 const root=[0,-.025,0],petal=['#5e90b8','#84bfd0','#c2f3f1','#45709e'], rim=['#8eb5ce','#d4e4ed','#a3c6d2'];
 function make(hi){
  const h=[],N=hi?24:16;
  // Given a limb's longitudinal source, derive the swept wing cross-section and mapped inlay.
  for(const s of [-1,1]){
   const at=[.16,0,0],joint='limb'+s;
   function center(t){return [.17+.21*sin(t*pi*.81)-.272*t*t,s*(.857*t),.085*sin(t*pi*1.13)]}
   const v=[],f=[],c=[];
   for(const [,t] of arr(N,(i,u)=>[i,u])){
    const p=center(t),half=(.047+.116*sin(pi*t)**1.6)*(1-.68*t),th=.055*(1-.63*t);
    for(const [a,b] of [[-1,0],[-.65,-.53],[0,-1],[.65,-.57],[1,0],[.7,.63],[0,1],[-.70,.55]])v.push(add(p,[a*half,0,b*th]));
   }
   for(let i=0;i<N-1;i++)for(let k=0;k<8;k++){const u=i*8+k,b=i*8+(k+1)%8;f.push([u,b,b+8,u+8]);c.push(petal[k===4||k===0?2:k===6?0:1])}
   h.push(part(v,f,c,petal[0],joint,at,.53,.32));
   h.push(wire(arr(N,(i,t)=>add(center(t),[.012,0,.056*(1-t*.61)])),.015,rim,joint,at,hi?8:6));
   for(let k=0;k<(hi?7:5);k++){
    const t=.205+k*.089, p=center(t), q=add(p,[.15+.12*sin(t*pi),s*(.145+(k%2)*.055),-.025]), cx=(p[0]+q[0])/2;
    const vl=[p,[cx+.015,lerp(p[1],q[1],.16),.045],q,[cx+.011,lerp(p[1],q[1],.78),.10],[p[0]+.011,p[1]+s*.061,.113]];
    h.push(part(vl,[[0,1,4],[1,2,4],[2,3,4],[3,0,4]],['#729cbb','#afd7e2','#d8f4ee','#5f83ad'],'#8ebed4',joint,at,.34,.33));
    if(hi)h.push(wire([p,[cx,lerp(p[1],q[1],.5),.073],q],.008,rim,joint,at,5))
   }
   const end=center(1),hub=[-.152,0,0];
   h.push(wire([end,hub],.010,['#b8effa','#dae6ee','#7299bf'],'string'+s,end,hi?7:5));
   h.push(opal(end,.034,.054,petal,joint,at,7))
  }
  h.push(wire([[.17,-.162,0],[.158,0,0],[.17,.162,0]],.073,['#3d4d6d','#637c9d','#9ab7be'],'limb0',root,10));
  for(const y of [-.173,-.118,.114,.167])h.push(wire([[.168,y-.018,0],[.168,y+.018,0]],.079,rim,'limb0',root,hi?10:8));
  h.push(opal([.17,0,.077],.057,.127,['#8bc3d6','#badee5','#def9f2'],'limb0',root,8));
  const a=[.034,0,.035],streak=[[-.237,0,.039],[-.019,0,.039],[.207,0,.039],[.425,0,.039],[.511,0,.039]];
  h.push(wire(streak,.016,['#95bddf','#e7f7ff','#e8f6e5'],'light',a,8));
  h.push(extrude([[.401,-.041],[.558,-.0005],[.401,.045],[.44,0]],.039,.014,['#d9f9fc','#a5e6e9','#ecfbff'],'light',a,.88));
  if(hi)for(const s of [-1,1])h.push(extrude([[-.207,s*.002],[-.299,s*.075],[-.318,s*.051],[-.257,s*.008]],.039,.013,['#7cbbd8','#c8eeef','#e7ffff'],'light',a,.87));
  return h
 }
 const anim=(t,j,i)=>{
  const time=t%4.7,pull=arc(t,4.7,0,.43,1.54,1.67,1.90), snap=arc(t,4.7,0,1.68,1.77,1.81,2.11), depart=arc(t,4.7,0,1.73,1.94,1.98,2.08), reform=arc(t,4.7,0,2.14,2.23,2.30,2.36);
  const x0=.17+.21*sin(pi*.81)-.272,y0=.857,centerX=.16,pull0=-.152;
  const a=.159*pull-.039*snap, X=centerX+(x0-centerX)*cos(a)-y0*sin(a),Y=(x0-centerX)*sin(a)+y0*cos(a),L=Math.hypot(pull0-x0,y0),joinX=X-Math.sqrt(Math.max(.001,L*L-Y*Y));
  if(j==='light')return[0,0,.05*depart,.11*depart,.43*depart+(joinX-pull0)-.14*reform-(time>=2.08&&time<2.18?.07:0)];
  if(j==='limb0')return[0,0,0,0,0];
  const side=j.endsWith('-1')?-1:1;
  if(j.startsWith('limb'))return[0,0,side*a,0,0];
  const turn=Math.atan2(-side*Y,joinX-X)-Math.atan2(-side*y0,pull0-x0);
  return[0,0,turn,side*(Y-y0),X-x0]
 };
 out['light-bow']=MOD('#bce8fe',make(1),make(0),t=>[.09,.18+.12*sin(t*.83),-.13-.082*sin(t*1.12),.03],anim,.92)
}
{
 // An engraved staff. The relief is cast onto a rust-red shaft, not an animal wrapped round it.
 const skin=['#553d39','#75574c','#98705b','#bc8f6f'],brass=['#b98651','#d7ad77','#eecca0','#594947'],a=[0,0,0];
 function make(hi){
  const h=[], N=hi?20:12;
  h.push(wire(arr(N,(i,t)=>[.018*sin(t*pi),lerp(-.890,.880,t),0]),t=>.077+.032*(Math.abs(t-.5)*2)**2,skin,'body',a,hi?12:9,[.51,.55]));
  for(const s of [-1,1]){
   for(const [k,y] of [.833,.774,.715,.616,.563].entries())h.push(wire([[0,s*y-.029,0],[0,s*y+.029,0]],.12-(k*.005),[brass[0],k%2?brass[3]:brass[1],brass[2],brass[1]],'body',a,hi?12:9));
   h.push(opal([0,s*.894,0],.124,.109,['#776056','#a67c55','#e7b97c','#9a725e'],'body',a,hi?10:8));
  }
  for(const phase of [0,pi]){
   const pth=arr(hi?77:33,(i,t)=>[.098*cos(phase+t*2.4*tau),-.62+1.24*t,.099*sin(phase+t*2.4*tau)]);
   h.push(wire(pth,t=>.01+.009*sin(t*pi),brass,'body',a,hi?7:5,[.76,.54]));
   for(let i=0;i<(hi?17:7);i++){
    const t=.083+i/(hi?22:9),q=phase+t*tau*2.4;
    const u=[.104*cos(q),-.62+1.24*t,.104*sin(q)],v=[.106*cos(q+.4),u[1]-.036,.106*sin(q+.4)],w=[.109*cos(q+.14),u[1]-.052,.109*sin(q+.14)];
    h.push(part([u,v,w],[[0,1,2]],[i%3===0?'#ead7ad':'#a36e46'],brass[0],'body',a,.67,.48))
   }
  }
  for(const s of [-1,1]){
   const rel=[[-.096,-.137,.082],[-.134,.066,.098],[-.275,.235,.075],[-.324,.407,.039],[-.269,.514,.028],[-.193,.469,.11],[-.129,.495,.102],[-.04,.558,.062],[-.056,.358,.084],[-.099,.239,.123],[-.090,.13,.092]];
   h.push(wire(rel.map(([x,y,z])=>[s*x,s*y,z]),.012,brass,'body',a,hi?7:5));
   h.push(wire(rel.slice(2,8).map(([x,y,z])=>[s*x*1.04,s*y,z+.028]),.008,'#d49a5b','body',a,5));
   h.push(opal([s*-.208,s*.430,.105],.022,.025,['#e7b449','#e3d893'],'seal'+s,[s*-.208,s*.43,.1],7));
  }
  return h
 }
 const model=MOD('#e4bc7f',make(1),make(0),t=>{
  const sweep=arc(t,4.93,0,.56,1.10,1.25,1.93),tw=arc(t,4.93,0,1.72,2.06,2.30,2.79),pause=arc(t,4.93,0,2.92,3.25,3.65,4.25);
  return[.11+.25*tw,.19+t*.105,.22+.79*sweep-1.23*tw,.055*pause];
 },(t,j)=>j.startsWith('seal')?[0,0,0,.026*sin(t*3.1),0]:[0,0,0,0,0],.94);
 out['etched-rod']=model
}
{
 const a=[0,.28,0],neck=[0,.42,0],cowl=['#253342','#394658','#57667a','#171f31'],hide=['#39465c','#536577','#627b83','#273540'],haze=['#63578f','#a889c3','#c0a7dd','#3d3b65'];
 function make(hi){
  const h=[];
  // Closed hollow-like torso: tailored neck, sloped under-arm and interrupted robe seam.
  const coarse=[[-.55,.080,.128,.49],[-.42,.198,.209,.29],[-.25,.31,.229,.19],[.025,.402,.198,.054],[.25,.409,.21,0],[.395,.297,.178,0],[.423,.174,.147,0]];
  const v=[],f=[],c=[],N=hi?20:12;
  for(let k=0;k<coarse.length;k++){
   const [y,xr,zr,drift]=coarse[k];
   for(let j=0;j<N;j++){const q=(j+.5)*tau/N,u=.024*sin(q*4+k*.9),s=.95+u;
    v.push([xr*cos(q)*s+.16*drift*sin(q*2.0),y+.031*drift*sin(q*2.8),zr*sin(q)*s+.24*drift])
   }
  }
  for(let k=0;k<coarse.length-1;k++)for(let j=0;j<N;j++){
   const i=k*N+j,b=k*N+(j+1)%N;f.push([i,b,b+N,i+N]);c.push(cowl[(j%5===0?3:j%4===0?2:(k+j)%2)])
  }
  f.push(arr(N,i=>N-i-1),arr(N,i=>N*(coarse.length-1)+i));c.push(cowl[3],cowl[1]);h.push(part(v,f,c,cowl[0],'torso',[0,.05,0],.16,.72));
  // A head shell with a broken-mask contour and asymmetric, continuous carved cheeks.
  const shell=[[-.20,.535],[-.228,.659],[-.162,.784],[-.045,.868],[.112,.84],[.223,.716],[.226,.548],[.119,.446],[.031,.417],[-.087,.447]];
  h.push(extrude(shell,.06,.17,cowl,'head',neck,.91));
  for(const s of [-1,1]){
   const x=s*.06, key='face'+s,light='#cab5ff';
   h.push(extrude([[s*.026,.588],[s*.152,.677],[s*.181,.666],[s*.14,.525],[s*.09,.476],[s*.032,.469]],.228,.035,hide,'head',neck,.83));
   const eye=wire([[x,.587,.271],[s*.111,.599,.263],[s*.14,.619,.252]],.009,light,'head',neck,6);eye.material.emission=.35;eye.glow=.31;h.push(eye);
   h.push(wire([[s*.13,.698,.23],[s*.057,.734,.249],[s*.019,.708,.261]],.013,['#655783','#9a87a9','#b49ec6'],'head',neck,6));
   const anchor=[s*.307,.226,0],j='shoulder'+s,arm=[anchor,[s*.49,.156,.07],[s*.50,-.073,.129],[s*.61,-.186,.131]];
   h.push(wire(arm,t=>.14-.079*t,hide,j,anchor,hi?13:9,[.33,.58]));
   h.push(extrude([[s*.24,.316],[s*.49,.345],[s*.65,.215],[s*.49,.143],[s*.39,.173]],.09,.106,cowl,j,anchor,.91));
   const claws=[.095,.048,0,-.048];
   for(let i=0;i<(hi?4:3);i++){
    const y=claws[i],fing=[[s*.605,-.183+y,.15],[s*(.684+.026*sin(i*2)),-.217+y,.24],[s*(.68+.039*sin(i*2)),-.313+y,.278]];
    h.push(wire(fing,t=>.026*(1-t)+.005,[hide[1],hide[2],haze[1]],j,anchor,7,[.37,.46]));
   }
   for(let k=0;k<(hi?5:3);k++){
    const w=.047+.008*(k%2),drift=k*.21,anchor2=[s*(.07+k*.04),-.03-k*.058,-.016],r=[],ff=[],cols=[];let n=hi?18:10;
    for(let i=0;i<n;i++){
      const t=i/(n-1),x=s*(.084+k*.054+.178*sin(pi*t)+.087*t),y=-.11-k*.049-.65*t,z=-.086+(.167+.15*(k%2))*t;
      r.push([x-w*(1-t*.7),y,z],[x,y+.022*sin(t*pi),z+.012],[x+w*(1-t*.7),y,z-.013])
    }
    for(let i=0;i<n-1;i++){for(const l of [0,1]){ff.push([i*3+l,i*3+l+1,(i+1)*3+l+1,(i+1)*3+l]);cols.push(cowl[(i+k+l)%4])}}
    h.push(part(r,ff,cols,cowl[0],'veil'+s+'_'+k,anchor2,0,.88))
   }
  }
  h.push(opal([0,.106,.229],.065,.097,haze,'torso',[0,.05,0],hi?10:7));
  h.push(wire([[0,-.42,.33],[.061,-.251,.222],[.095,-.09,.232],[.064,.06,.238],[.086,.22,.197],[.191,.354,.161]],.012,['#55627c','#8e7f9e'],'torso',[0,.05,0],hi?7:5));
  return h
 }
 const aMood=t=>arc(t,4.7,0,.32,.84,1.44,2.07);
 out['black-yao']=MOD('#a392cb',make(1),make(0),t=>[.10,.20+.24*aMood(t)-.11*sin(t*.85),-.034+.05*sin(t*1.12),-.045],(t,j,i)=>{
  const breathe=.038*sin(t*2.3-i*.3), curl=aMood(t), fl=sin(t*2.28-i*.72), s=j.startsWith('veil-')||j.endsWith('-1')?-1:1;
  if(j==='head')return[.11*curl,.19*curl,-.096*curl,.025*curl,0];
  if(j.startsWith('shoulder'))return[.25*curl,-s*.18*curl,s*.29*curl,.032*curl,-s*.05*curl];
  if(j.startsWith('veil'))return[.18*fl,.16*fl,s*(.09*fl+.12*curl),.062*fl,0];
  return [0,.047*breathe,0,breathe,0]
 },.93)
}
{
 const a=[0,0,0], glass=['#645f89','#9690b3','#b0a7d4','#43415f'], pearl=['#b69bd4','#e2d6ee','#faf0e1','#876a99'];
 function make(hi){
  const h=[], count=hi?9:7;
  // Broken hovering mirror. Each shard is a wedge, with a thin frame and differently oriented faceted slivers.
  for(let j=0;j<count;j++){
   const ang=tau*j/count, da=tau/count*.42, R=.68+.19*sin(ang)+.029*cos(ang*4),r=.58+.042*sin(ang*2.8),p=[R*cos(ang),R*sin(ang),.04*sin(ang*2)],joint='mirror'+j;
   const poly=[];
   for(const w of [-1,-.51,0,.52,1]){
    const q=ang+w*da,nr=R-.031*w*w-.013*sin(j);poly.push([nr*cos(q),nr*sin(q)])
   }
   for(const w of [1,.27,-.38,-1]){const q=ang+w*da,nr=r-(w===.27?.18:0)-(w===-.38?.06:0);poly.push([nr*cos(q),nr*sin(q)])}
   // Convex triangles avoid invisible caps on the notch in the inner edge.
   for(let i=0;i<poly.length;i++){
    const w=(i+1)%poly.length,m=[p[0]*.935,p[1]*.935];
    h.push(extrude([poly[i],poly[w],m],p[2],.032,[glass[(i+j)%3],glass[3],pearl[0],pearl[1]],joint,p,.92))
   }
   h.push(wire(poly.slice(0,5).map(x=>[...x,p[2]+.038]),.013,pearl,joint,p,hi?7:5,[.65,.31]));
   const crack=wire([poly[1],poly[7],poly[8]].map(x=>[...x,p[2]+.039]),.007,glass,joint,p,5,[.14,.53]);h.push(crack)
  }
  for(let j=0;j<(hi?5:3);j++){
   const Q=2.4*j,w=.253+.06*sin(j),p=[w*cos(Q),w*sin(Q),.127+.084*cos(Q)],joint='memory'+j;
   const cp=opal(p,.095-.009*j,.175-.018*j,[pearl[0],pearl[1],pearl[3],pearl[2]],joint,p,hi?10:7);cp.material.emission=.24;cp.glow=.23;h.push(cp)
  }
  for(let j=0;j<(hi?5:3);j++){
   const q=j/(hi?5:3), sign=j%2?1:-1,P=[-.37+.74*q,-.427,.13],v=[],f=[],c=[],n=hi?20:11;
   for(let i=0;i<n;i++){
    const t=i/(n-1),w=.061*sin(pi*t)**.68+.012,X=P[0]+sign*.28*sin(pi*t*.90),Y=P[1]-.53*t+.05*sin(j),Z=P[2]+.17*sin(t*pi*.79);
    v.push([X-w,Y,Z-.043],[X,Y,Z+.029],[X+w,Y,Z-.029])
   }
   for(let i=0;i<n-1;i++)for(let k=0;k<2;k++){f.push([3*i+k,3*i+k+1,3*i+k+4,3*i+k+3]);c.push(k===0?(i%4===0?pearl[1]:pearl[0]):glass[(i+j)%3])}
   h.push(part(v,f,c,pearl[0],'ribbon'+j,P,.09,.68))
  }
  return h
 }
 const anim=(t,j,i)=>{
  const breathe=arc(t,5.1,0,.62,1.62,2.52,3.50), clasp=arc(t,5.1,0,2.71,3.50,3.62,4.46), n=Number(j.replace(/[^0-9]/g,'')), side=n%2?-1:1;
  if(j.startsWith('mirror'))return [.63*breathe*side,.28*sin(n*2.8)*breathe,.26*cos(n*2.1)*breathe-.09*clasp,.108*sin(n*1.1)*breathe,.117*cos(n*1.7)*breathe];
  if(j.startsWith('memory'))return [.43+1.2*breathe,.15+t*.73,.7*sin(t*2.3+n)*breathe,-.077*side*breathe,.092*side*breathe];
  return [.13*sin(t*2.8+n),.22*sin(t*2.3+n),.18*sin(t*2.6+n),-.066*breathe,0]
 };
 out.dream=MOD('#cfb5ed',make(1),make(0),t=>[.1,.24+.30*arc(t,5.1,0,.62,1.62,2.52,3.5),.055*sin(t*.79),.04],anim,.87)
}
})();
