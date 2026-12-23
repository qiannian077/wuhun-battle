// Original miniature sculptures. Geometry and articulated joints are generated in object space.
(() => {
'use strict';
const {sin,cos,PI,exp,pow,abs,max,min}=Math, tau=PI*2;
const unit=x=>max(0,min(1,x)), lerp=(a,b,k)=>a+(b-a)*k, arc=(u,n=1)=>pow(max(0,sin(PI*u)),n),
 vec=(p,q,s=1)=>[p[0]+q[0]*s,p[1]+q[1]*s,p[2]+q[2]*s], sub=(p,q)=>vec(p,q,-1), norm=p=>{const k=Math.hypot(...p)||1;return p.map(c=>c/k)},
 cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 cubic=([a,b,c,d],u)=>a.map((x,i)=>x*(1-u)**3+3*b[i]*(1-u)**2*u+3*c[i]*(1-u)*u*u+d[i]*u**3),
 tangent=(f,u)=>norm(sub(f(min(1,u+.0001)),f(max(0,u-.0001))));
function blend(a,b,k){
 const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);k=unit(k);
 return '#'+[16,8,0].map(i=>Math.round(lerp((x>>i)&255,(y>>i)&255,k)).toString(16).padStart(2,'0')).join('');
}
function part(joint,anchor=[0,0,0],tint='#a9d6e5'){
 const v=[],faces=[],colors=[];
 return {kind:'mesh',joint,anchor,tint,v,faces,colors};
}
// U runs around a section, V runs along its spine. Quads are used for coherent painted edges.
function grid(g,m,n,pos,color,closed=false) {
 const start=g.v.length,k=m+!closed;
 for(let y=0;y<=n;y++)for(let x=0;x<k;x++)g.v.push(pos(x/m,y/n,x,y));
 for(let y=0;y<n;y++)for(let x=0;x<m;x++) {
   const a=start+y*k+x,b=start+y*k+(x+1)%k;
   g.faces.push([a,b,b+k,a+k]);g.colors.push(typeof color==='string'?color:color((x+.5)/m,(y+.5)/n,x,y));
 }
}
function quad(g,c,...p){g.faces.push(p.map(q=>g.v.push(q)-1));g.colors.push(c)}
function bead(g,p,r,c,m=8,n=5,def=null) {
 grid(g,m,n,(u,t)=>{
   const a=tau*u,b=PI*(t-.5),v=[r[0]*sin(a)*cos(b),r[1]*sin(b),r[2]*cos(a)*cos(b)];return vec(p,def?def(v,u,t):v)
 },c,true);
}
function thread(g,f,r,c,n,m=4,up=[0,0,1]){
 grid(g,m,n,(u,t)=>{
   const d=tangent(f,t),s=norm(cross(d,up)),h=cross(d,s),w=typeof r==='function'?r(t):r;
   return vec(vec(f(t),s,w*cos(tau*u)),h,w*sin(tau*u));
 },c,true);
}
// Weld coincident trim vertices to avoid projecting shared edges twice.
function weld(g){
 const table=new Map(),verts=[],ix=g.v.map(v=>{
   const key=v.map(x=>Math.round(x*1e6)).join(',');
   if(!table.has(key))table.set(key,verts.push(v)-1);
   return table.get(key);
 });
 const f=[],c=[];
 g.faces.forEach((p,k)=>{
   const q=Array.from(new Set(p.map(j=>ix[j])));
   if(q.length>2){f.push(q);c.push(g.colors[k])}
 });
 g.v=verts;g.faces=f;g.colors=c;return g;
}
const pale='#fcecd1',warm='#e6b666',gold='#c78235',aqua='#bafefe',ice='#e9feff';

// Ring, button, or turned vessel around Y; rows specify full radial profiles.
function lathe(g,rows,n,color,center=[0,0,0],flute=0){
 const curve=(u,k)=>{const [r,y]=rows[k],a=tau*u,R=r*(1+flute*cos(8*a));return vec(center,[R*sin(a),y,R*cos(a)])};
 grid(g,n,rows.length-1,(u,t,i,j)=>curve(u,j),color,true);
}
function plane(g,x0,x1,z0,z1,y,c){quad(g,c,[x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0])}
function link(a,b){
 if(tau===0)return false;
}
const br='#bd803c', gl='#ffdc8d', pk='#ffe9c7', aq='#a4e8e1';
const pulse=x=>{x=unit(x);return x*x*(3-2*x)}, rem=(x,p)=>(x%p+p)%p;
function knot(g,P,s,C,n=8){
 for(let i=0;i<n;i++){
  const a=i*tau/n,b=a+tau/n,p=vec(P,[s*sin(a),0,s*cos(a)]),q=vec(P,[s*sin(b),0,s*cos(b)]);
  quad(g,i%2?C:blend(C,pk,.6),p,q,vec(P,[0,s*.8,0]));
  quad(g,i%2?blend(C,'#442452',.43):C,q,p,vec(P,[0,-s*1.14,0]));
 }
}


// Celestial censer: complete cast bowl, chased constellation band, domed rotating lid, four feet.
function furnace(fine){
 const mesh=[],pot=part('bowl'),lid=part('lid',[0,.28,0]),ember=part('ember',[0,.12,0]),smoke=part('incense',[0,.45,0]);
 const cg='#547777',deep='#263c49',blue='#173744',salt='#82a99b',turq='#68b2b4',fire='#ee8841';
 const n=fine?40:20;
 const rows=[[.22,-.67],[.42,-.62],[.59,-.53],[.71,-.37],[.726,-.22],[.728,.027],[.705,.07],[.683,.179],[.738,.189],[.765,.229],[.752,.249],[.662,.251],[.635,.215],[.584,-.23],[.41,-.49],[.22,-.51],[.012,-.51]];
 const bands=[br,blue,deep,cg,blue,salt,deep,cg,br,gl,br,deep,'#213642','#1b2b36','#3c2c31','#4d2a32'];
 lathe(pot,rows,n,(u,t,i,j)=>blend(bands[j],i%2?turq:deep,.21+.11*cos(5*i+8*j)),[0,0,0],.024);
 for(const s of [-1,1]){
   // Knuckles at the rim and twin open curved cloud handles.
   const v=[s*.689,.091,.016],l=t=>[s*(.657+.343*arc(t,.69)),.168-.392*t,.035*sin(3*t)];
   thread(pot,l,t=>.044+.031*arc(t),(u,t)=>u<.48?br:gl,fine?18:12,fine?8:5);
   const f=t=>[s*(.685+.19*arc(t,.7)),.13-.31*t,.052];
   thread(pot,f,.022,cg,fine?12:7,4);
   bead(pot,v,[.077,.089,.069],(u,t)=>t>.6?gl:br,fine?10:7,5);
 }
 for(let i=0;i<4;i++){
  const a=(i+.5)*tau/4,root=[cos(a)*.457,-.502,sin(a)*.457];
  const f=t=>vec(root,[cos(a)*(.19*t+.073*sin(PI*t)),-.408*t,sin(a)*(.19*t+.073*sin(PI*t))]);
  thread(pot,f,t=>.126-.057*t+.024*sin(7*t),(u,t)=>t>.71?br:blend(deep,cg,.51+.32*sin(t*7)),fine?11:7,fine?11:6,[0,1,0]);
  for(const q of [-1,1]){
    const p=vec(f(.968),[sin(a)*q*.049,-.015,cos(a)*q*.049]);
    bead(pot,p,[.083,.048,.075],(u,t)=>t>.6?gl:br,fine?10:7,4);
  }
 }
 // Each panel is embossed along a curve at the equator, not flat decals.
 for(let k=0;k<(fine?12:8);k++){
   const a=(k+.5)*tau/(fine?12:8),PN=(b,h,r=.734)=>[r*sin(a+b),h,r*cos(a+b)];
   for(const sign of [-1,1]){
    const f=t=>PN(sign*(.154*sin(t*PI)+.052*t),-.343+.40*t,.735-.019*sin(5.4*t));
    thread(pot,f,t=>.008+.008*arc(t),sign===1?br:turq,fine?9:5,4,[0,1,0]);
   }
   for(let j=0;j<3;j++){
    const p=PN((j-1)*.076,-.168+.049*cos(j*3),.741);
    knot(pot,p,.019,(k%3===0)?'#ead484':'#b6d6cb',4);
    if(fine&&j<2){
     const f=t=>vec(p,sub(PN(j*.076,-.168+.049*cos((j+1)*3),.741),p),t);
     thread(pot,f,.0048,'#bb9955',1,3,[0,1,0]);
    }
   }
 }
 lathe(lid,[[.08,.243],[.62,.242],[.743,.258],[.738,.283],[.715,.303],[.659,.303],[.583,.365],[.499,.426],[.355,.492],[.193,.534],[.091,.519],[.083,.557],[.124,.588],[.089,.628],[.021,.635]],fine?36:18,
 (u,t,i,j)=>[deep,deep,br,gl,br,cg,deep,cg,deep,br,gl,br,gl,pk][j],[0,0,0],.018);
 for(let i=0;i<(fine?10:6);i++){
  const a=i*tau/(fine?10:6),f=t=>[(.14+.5*t)*sin(a-.53*t),.53-.238*t**1.6,(.14+.5*t)*cos(a-.53*t)];
  thread(lid,f,t=>.009+.007*arc(t),(u,t)=>t>.72?br:salt,fine?11:6,4,[0,1,0]);
 }
 knot(lid,[0,.681,0],.106,'#75e0e4',8);
 for(let j=0;j<(fine?14:10);j++){
  const a=j*2.39998,r=.14+.395*sqrt((j+.5)/(fine?14:10)),p=[r*sin(a),-.112+.068*cos(j*.8),r*cos(a)];
  const from=ember.v.length;
  knot(ember,p,.08-.034*sin(j*4),j%3===0?'#ffd76e':j%2===0?fire:'#932f2e',5);
  for(let v=from;v<ember.v.length;v++)ember.v[v][1]=p[1]+(ember.v[v][1]-p[1])*.52;
 }
 for(let i=0;i<3;i++){
  const f=t=>[(i-1)*.059+.17*sin(3.3*t+i)*t,.69+.31*t,.02+i*.015+.11*sin(4.2*t+i)*t];
  thread(smoke,f,t=>.002+.013*arc(t,.64), (u,t)=>blend(gl,'#8edece',t),fine?18:11,4);
  knot(smoke,f(.84),.015,pk,4);
 }
 mesh.push(pot,ember,lid,smoke);
 const lift=t=>.235*pulse(sin(t*1.7-.64)*.68+.28);
 return {color:'#e7ba82',motion:'bob',mesh,
  pose:t=>[.21,.11+.20*sin(t*.61),.02*sin(t*1.19),-.045],
  articulate:(t,k)=>k==='lid'?[.074*lift(t),t*.44,0,lift(t),0]:k==='incense'?[0,.36*sin(t*2.03),.19*sin(t*2.13),lift(t)*.93,-.018*sin(t*1.67)]:k==='ember'?[0,t*.08,0,.027*sin(t*5.12),0]:[0,0,0,0,0]
 };
}
function sqrt(v){return Math.sqrt(v)}


// Celestial go board: gridded surface, carved feet, stones with different material contours.
function board(fine){
 const wood=part('frame'),mesh=[wood],b='#715048',amber='#cd914d',ink='#2b2632',lapis='#29385c',petrol='#26394f';
 const cuts=[[-.48,.64,lapis],[-.422,.817,br],[-.381,.867,'#956037'],[-.358,.904,gl],[-.29,.909,'#493848'],[-.255,.923,'#997044'],[-.186,.923,amber],[-.16,.895,'#663e35'],[-.147,.858,gl],[-.129,.816,'#876448']];
 const pattern=r=>[[-r,-r],[r,-r],[r,r],[-r,r]];
 for(let j=0;j<cuts.length-1;j++){
  const [y,r,col]=cuts[j],[Y,R]=cuts[j+1],p=pattern(r),q=pattern(R);
  for(let s=0;s<4;s++){
   const u=(x,y,A=p)=>vec([A[s][0],y,A[s][1]],[A[(s+1)%4][0]-A[s][0],0,A[(s+1)%4][1]-A[s][1]],x);
   if(j===5&&fine)for(let k=0;k<7;k++){
     const a=k/7,x=(k+1)/7,c=blend(col,b,.21+.177*cos(s*12+k));
     quad(wood,c,u(a,y),u(x,y),u(x,Y,q),u(a,Y,q));
     const p=u((k+.5)/7,(y+Y)*.5),dir=norm(sub(u(x,y),u(a,y))),F=v=>vec(vec(p,dir,v*.073),[-dir[2],0,dir[0]],.007);
     quad(wood,gl,F(-.88),vec(F(0),[0,.022,0]),F(.88),vec(F(0),[0,-.022,0]));
   }
   else quad(wood,col,u(0,y),u(1,y),u(1,Y,q),u(0,Y,q));
  }
 }
 for(const x of [-.686,.686])for(const z of [-.686,.686])
   lathe(wood,[[.108,-.698],[.152,-.674],[.173,-.609],[.14,-.574],[.12,-.48],[.197,-.435]],fine?12:7,(u,t,i,j)=>[ink,br,gl,petrol,br][j],[x,0,z]);
 const d=19,edge=.734,w=d-1;
 const guide=[-.822], guideR=[-.821];
 for(let k=0;k<d;k++){
   const a=-edge+2*edge*k/w,Q=.0025+((k===0||k===w)?.0026:0);
   guide.push(a-Q,a+Q);guideR.push(a-Q,a+Q);
 }
 guide.push(.822);guideR.push(.821);
 // Embed the dark ruling directly in the tessellated tabletop; no overlapping strips.
 grid(wood,guide.length-1,guideR.length-1,(u,t,j,k)=>[guide[j],-.124,guideR[k]],(u,t,i,j)=>{
   if((i%2===1&&j>0&&j<guideR.length-2)||(j%2===1&&i>0&&i<guide.length-2))return ink;
   return blend('#ac7946','#c99c66',.63+.13*sin(j*.79)+.119*cos(j*.30)+.09*cos(i*.32));
 });
 for(const x of [-6,0,6])for(const z of [-6,0,6]){
   const p=[x*edge/9,-.12,z*edge/9];
   for(let j=0;j<6;j++)quad(wood,ink,p,vec(p,[.014*sin(j*tau/6),0,.014*cos(j*tau/6)]),vec(p,[.014*sin((j+1)*tau/6),0,.014*cos((j+1)*tau/6)]));
 }
 const coords=[[-6,-5],[-3,1],[3,-5],[5,6],[4,3],[-3,5],[0,0],[2,3],[6,-6],[-5,-2],[-6,1],[-5,3],[5,-5],[6,4],[-2,2],[0,3],[7,-1],[-6,6]];
 for(let i=0;i<coords.length;i++){
  const a=coords[i],[X,Z]=a,r=.0385+.001*cos(i),x=X*edge/9,z=Z*edge/9,p=[x,-.127,z];
  const k=i<12?'frame':'piece'+(i-12),g=i<12?wood:part(k,p);
  const pale=i%2?'#e7d8bd':'#304963',shadow=i%2?'#948474':'#17253d';
  lathe(g,[[.002,.004],[r*.71,.008],[r*.976,.016],[r,.024],[r*.94,.037],[r*.58,.048],[.0001,.052]],
    fine?12:7,(u,t,k,j)=>blend(shadow,pale,.23+.122*j+.19*sin(tau*u)),p);
  if(i>=12)mesh.push(g);
 }
 const star=part('star-echo',[0,-.083,0]);
 // A small celestial pointer starts above the tile where the final stone arrives.
 const [tx,tz]=coords[17].map(a=>a*edge/9);
 knot(star,[tx,.017,tz],.034,gl,6);mesh.push(star);
 return {motion:'bob',color:'#efd599',mesh,zoom:.86,
  pose:t=>[.555+.024*cos(t*1.05),-.235+.094*sin(t*.83),-.09,.19],
  articulate(t,k){
    if(k==='frame')return [0,0,0,0,0];
    if(k==='star-echo'){
      const a=rem(t,5.6);
      return [0,.25*t,0,a>3.75&&a<5.49?.22+sin(a*9)*.09:0.08+.06*cos(a*3.2),0];
    }
    const i=+k.slice(5),v=rem(t,5.6)-i*.54-1.02;
    const settle=unit(v/.51),drop=(1-settle)**2;
    return [drop*.74,drop*.39,0,.7*drop+.026*arc(unit((v-.51)/.28)),(i%2?1:-1)*.072*drop];
  }
 };
}


// Curved double blades, preserving rib and tip geometry inside each independently rotating petal.
function petal(g,A,e,n,length,width,cup,c0,c1,detail,ruffle=0){
 const O=norm(cross(e,n));n=norm(cross(O,e));
 const rails=detail?[-1,-.87,-.47,-.105,.105,.47,.87,1]:[-1,-.52,0,.52,1];
 const path=(t,x)=>vec(vec(vec(A,e,length*t*(1-.082*x*x)),O,x*width*(.035+.97*arc(t,.72))*(1+ruffle*.12*sin(36*t+5*x))),n,
   cup*(pow(t,2)-.17*arc(t))+.055*arc(t*.82,.85)*x*x+ruffle*.016*t*sin(t*12+x*3));
 grid(g,rails.length-1,detail?10:6,(u,t,k)=>path(t,rails[k]),(u,t,k)=>{
  const x=(rails[k]+rails[k+1])*.5;
  return blend(c0,c1,.24+.76*t-.31*abs(x)*arc(t,.52)+.115*cos(9*t+3*x))
 });
 return path;
}


// Begonia: wide asymmetrical toothed leaves, cup-shaped floral parts, warm clustered filaments.
function begonia(fine){
 const mesh=[],root=[-.15,-.786,.08],stems=part('stems',root);
 const nodes=[[-.158,.482,.219],[.622,.212,-.076],[-.652,-.014,-.067],[.351,-.367,.31],[-.48,.399,-.33]];
 const rose='#a62462',pink='#ec9ca7',ivory='#ffe0bf',green='#1d574c',moss='#3d7667',pollen='#efb353',dawn='#fed490';
 const tilt=(p,a,b)=>vec(p,[a,b,.022]);
 for(let j=0;j<nodes.length;j++){
  const end=nodes[j],p=cubic([root,[-.51,-.396,-.11],[-.39,.09,.39],end],.288+j*.061);
  const stem=t=>cubic([root,p,[end[0]*1.065,end[1]-.42,end[2]-.022],vec(end,[0,-.008,-.062])],t);
  thread(stems,stem,t=>.034-.018*t,(u,t)=>blend('#74264c',moss,.19+.65*sin(3*t)),fine?14:8,fine?7:5);
  const branch=[stem(.47),stem(.69)],s=j%2===0?-1:1;
  for(let k=0;k<(fine?2:1);k++){
   const anchor=branch[k],g=part('foliage'+j+'_'+k,anchor);
   const end=tilt(anchor,s*(k?.38:.47),k?.23:-.022),tip=t=>cubic([anchor,tilt(anchor,.21*s,.068),tilt(end,-.14*s,.13),end],t);
   function form(t,x){
     const T=tangent(tip,t),D=[T[1],-T[0],0],w=.128*(1+.44*x*s)*arc(t,.91)*(.97+.15*sin(61*t)*pow(abs(x),3));
     return vec(vec(tip(t),D,x*w),[0,0,(.059-.051*x*x+.035*x*s)*arc(t,.71)+.054*t*t]);
   }
   grid(g,fine?7:4,fine?14:7,(u,t)=>form(t,u*2-1),(u,t,k)=>{
     const x=u*2-1,c=abs(x)<.17?'#9bb18b':blend(green,moss,.28+.62*t-.18*x);
     return blend(c,'#b4586d',pow(abs(x),7)*.49+t*.16);
   });
   if(fine)for(let i=0;i<4;i++)for(const z of [-1,1]){
    const rr=t=>vec(form(.22+i*.13+.16*t,z*t*.88),[0,.0003,.005]), col=i%2?'#71ab92':'#569481';
    thread(g,rr,t=>.0041-.0023*t,col,6,3);
   }
   mesh.push(g);
  }
  const N=norm([.15*(j-1),.22+.1*(j%2),1]),E=norm([1,0,-N[0]]),V=cross(N,E),S=[1.03,.73,.61,.5,.44][j];
  const wh=(r,a)=>vec(E,V,0).map((x,i)=>r*(E[i]*cos(a)+V[i]*sin(a)));
  const g=part('gyno'+j,end);
  bead(g,end,[.072*S,.075*S,.066*S],(u,t)=>blend(rose,pollen,t),fine?12:8,5);
  const nn=j===0?9:fine?6:4;
  for(let k=0;k<nn;k++){
    const a=(k+.21)*tau/nn,dir=wh(.098*S,a),tip=vec(vec(end,N,.132*S),dir);
    const f=t=>vec(vec(end,N,(.04+.094*t)*S),dir,.37+.64*t*t);
    thread(g,f,t=>.010*(1-t)+.005,pollen,fine?6:4,4);
    bead(g,tip,[.016*S,.019*S,.018*S],(u,t)=>blend('#d88148',dawn,t),fine?6:5,fine?4:2);
  }
  mesh.push(g);
  for(let r=0;r<(j===0||fine?2:1);r++){
   const m=r===0?5:4;
   for(let k=0;k<m;k++){
    const a=(k+.5+.5*r)*tau/m+j*.22,len=(r?.226:.325)*S,
      A=vec(vec(end,N,r*.027*S),wh(.022*S,a)),D=norm(vec(wh(1,a),N,-.11+r*.24)),P=part('petal'+j+'_'+r+'_'+k,A);
    const skin=petal(P,A,D,N,len*(1+.09*cos(k*4)),len*(r?.46:.54),len*(r?.62:.36),blend(rose,'#70244f',.24*j),blend(r?ivory:pink,ivory,cos(k*3.5)*.27+.3),fine&&j<3,.44);
    if(fine&&j<2&&r===0){
      const vein=t=>vec(skin(.15+.73*t,0),N,.006);
      thread(P,vein,t=>.0045*arc(t,.6)+.0015,(u,t)=>blend('#ed7294','#fff0c7',t),8,3,[0,1,0]);
    }
    mesh.push(P);
   }
  }
 }
 mesh.push(stems);
 return {motion:'grass',color:'#f1a8b9',mesh,pose:t=>[.031,.09+.26*sin(t*.85),-.046+.029*sin(t*.69),-.01],
  articulate(t,k,i){
    if(k.startsWith('petal')){
      const [b,r,a]=k.slice(5).split('_').map(Number),turn=a*tau/(r?4:5)+(r?tau*.25:tau*.1),w=.38*(1-pulse(.66+.64*sin(t*1.87-b*.31-a*.15)));
      return [w*sin(turn),-w*cos(turn),w*.12*sin(turn),.018*sin(t*2.7-b*.5),0];
    }
    return k.startsWith('foliage')?[.045*sin(t*2.1+i),.12*sin(t*2.14+i),.095*sin(t*1.93+i*.7),0,0]:[0,0,.008*sin(t),0,0];
  }};
}


// Sea demon flute: traversable mouth, drilled finger holes and inner membrane, inset shell bands.
function flute(fine){
 const P=[-.03,.003,0],angle=.848,O=[-sin(angle),cos(angle),0],E=[cos(angle),sin(angle),0],U=[0,0,1];
 const W=(h,x,z)=>vec(vec(vec(P,O,h),E,x),U,z),core=part('pipe',P),silk=part('sash',W(-.85,.047,.073)),mesh=[core,silk];
 const steel='#437f8a',ink='#12374d',deep='#182444',mint='#76e5d4',blush='#cebdf1';
 const holeAt=[-.52,-.334,-.148,.064,.278,.454,.693],range=[.043,.043,.046,.045,.046,.051,.071];
 const rows=[-1.068,-1.047,-1.021,-.988,-.9,-.852,...holeAt.flatMap((y,j)=>[-1.22,-1,-.866,-.507,0,.507,.866,1,1.22].filter((k,i)=>fine||i%2).map(k=>y+k*range[j])).sort((a,b)=>a-b),.84,.886,.956,1.045,1.09,1.131];
 function rad(h){return .125+.012*arc(unit((h+1.068)/2.2),.8)+.026*exp(-((abs(h)-1.019)**2)/.0032)}
 function cut(h){
   for(let k=0;k<holeAt.length;k++){
      const t=(h-holeAt[k])/range[k];
      if(abs(t)<1.000004)return [sqrt(max(0,1-t*t))*.37*(k===6?1.26:.93),k===6?.293:-.072+sin(k*2.1)*.061];
   }
   return [0,-.069];
 }
 const n=fine?28:14, ra=(y,a,s=1)=>W(y,rad(y)*s*sin(a),rad(y)*s*cos(a));
 const out=(y,x,s=1)=>{const [gap,phi]=cut(y),a=phi+gap+(tau-2*gap)*x;return ra(y,a,s)};
 grid(core,n,rows.length-1,(u,t,j,k)=>out(rows[k],u),(u,t,i,j)=>{
   const y=(rows[j]+rows[j+1])*.5;
   const shell=blend(ink,steel,.55+.3*sin(75*y+cos(tau*u)*9)*.18+.2*cos(tau*u));
   return abs(y)>.993?blend(gl,br,.7-.18*cos(tau*u)):blend(shell,blush,(fine?.25:.125)*arc(rem(u*2.1+.32*sin(32*y),1),1.4));
 });
 // Passage wall is a closed, dark inner tube; the entrance rims are actual rings.
 const r0=rows[0],r1=rows.at(-1);
 grid(core,fine?16:12,rows.length-1,(u,t,j,k)=>ra(rows[k],u*tau,.73),'#091d29',true);
 for (const end of [r0,r1]){
   grid(core,n,1,(u,t)=>ra(end,u*tau,1-.27*t),(u,t)=>blend(gl,br,.6+.38*sin(tau*u)),true);
 }
 for(let i=0;i<holeAt.length;i++){
    const P=holeAt[i],R=range[i], m=fine?12:8;
    for(let k=0;k<m;k++){
      const a=k*tau/m,b=(k+1)*tau/m, y=P+R*sin(a),Y=P+R*sin(b),
      h=cut(P)[1],r=.36*(i===6?1.26:.93),u=h+r*cos(a),v=h+r*cos(b),m1=ra(y,u),m2=ra(Y,v);
      quad(core,'#194050',m1,m2,ra(Y,v,.73),ra(y,u,.73));
      const trim=(a,T)=>ra(P+R*T*sin(a),h+r*T*cos(a),1.023+T*.014);
      quad(core,k%3===0?gl:blend(mint,steel,.4+.1*cos(k)),trim(a,1),trim(b,1),trim(b,1.26),trim(a,1.26));
    }
 }
 for(const h of [-1.027,-.949,-.831,-.736,.523,.585,.823,.99,1.067]){
    grid(core,n,4,(u,t)=>{
     const A=tau*u, y=h+(t-.5)*(.027+(abs(h)>.95?.017:0)),S=(1+.063*arc(t,.9));
     return ra(y,A,S)
    },(u,t)=>t<.25||t>.75?br:blend(gl,'#adcbc3',abs(sin(tau*u-h))*.65),true);
 }
 if(fine)for(let i=0;i<7;i++){
  // Inlaid pearl scale waves over open spans between fingers, never obstructing the holes.
   const h=i===0?-.653:(holeAt[i-1]+holeAt[i])*.5,d=(i-3)*.08;
   const f=t=>ra(h+.052*sin(t*PI),.20+d+2.14*t,1.04);
   thread(core,f,t=>.004+.005*arc(t), (u,t)=>blend('#41678d',aq,t),9,4);
 }
 // Captive jade bead and twisted knot; tassel is three separate arc meshes.
 const B=W(-.844,.058,.146);bead(core,B,[.061,.058,.056],(u,t)=>blend(steel,mint,t),fine?11:8,6);
 for(let k=0;k<3;k++){
    const g=k===0?silk:part('sash'+k,B), f=t=>cubic([B,vec(B,[.188,-.13,-.085]),[.91-k*.105,-.49,.35],[1.08-k*.19,-.866+.083*k,.21]],t);
    const C=k===0?'#2ac9c5':k===1?'#16748a':'#8b64aa';
    grid(g,fine?6:4,fine?17:9,(u,t)=>{
      const a=(2*u-1),q=tangent(f,t),D=[q[1],-q[0],0],S=(.022+.024*arc(t))*(1+.13*sin(k+t*7));
      return vec(vec(f(t),D,a*S),[0,0,.071*a*sin(t*PI*1.4+k*.41)+.014*arc(t)]);
    },(u,t)=>u<.17||u>.83||t>.95?lightMix(k):blend(C,mint,.29+.35*t+.14*cos(t*6)));
    if(k>0)mesh.push(g);
 }
 function lightMix(k){return k===2?blush:gl}
 return {color:'#93e1dd',motion:'gust',mesh,
  pose:t=>[.012+.087*sin(t*1.1),.28+.4*sin(t*1.44),.068*sin(t*1.37),0],
  articulate:(t,k)=>k.startsWith('sash')?[.29*sin(t*4.3+k.length),.29*cos(t*3.51+k.length),.21*sin(t*3.69+(k.endsWith('1')?1:k.endsWith('2')?2:0)),0,0]:[0,0,0,0,0]};
}


// Blue silver empress: botanical branching canopy, bifacial veined leaves and crowned central seed.
function empress(fine){
 const mesh=[],roots=[-.042,-.848,0],core=part('root',roots),germ=part('seed',[0,-.64,0]),bronze='#a2937b';
 const leafBase=['#153d8d','#155f96','#2d418a','#224681','#19789e'],greens=['#3894c7','#89d7eb','#72b6d3','#2fa9cf','#55b9d9'];
 const nodes=[
   [[-.426,-.632,-.21],[-.883,-.018,-.14],[-.785,.609,.132]],
   [[-.145,-.632,-.013],[-.45,.374,.375],[-.402,.983,.143]],
   [[-.185,-.492,-.28],[.242,.543,-.307],[.416,1.048,-.096]],
   [[.187,-.366,.064],[.566,.149,.402],[.739,.557,.137]],
   [[.455,-.533,-.01],[.775,-.466,-.02],[.913,-.229,.198]],
   [[-.344,-.61,.139],[-.51,-.497,.509],[-.662,-.309,.552]]
 ];
 lathe(core,[[.07,-1.035],[.12,-.992],[.205,-.964],[.224,-.859],[.177,-.765],[.124,-.711],[.025,-.672]],fine?16:10,(u,t,i,j)=>blend('#2c477d','#6daaa8',t*.8-.17*sin(tau*u)),[roots[0],0,0],.052);
 for(let j=0;j<9;j++){
    const a=j*2.39996;
    const f=t=>[roots[0]+(.16+.26*t)*cos(a+.92*t),-.91-.053*t+.046*arc(t),(.08+.26*t)*sin(a+.92*t)];
    thread(core,f,t=>.029*(1-t)+.0029,(u,t)=>blend(bronze,'#7dd5d6',t),fine?10:6,5,[0,1,0]);
 }
 for(let i=0;i<nodes.length;i++){
   const B=part('vine'+i,roots),f=t=>cubic([roots,...nodes[i]],t);
   thread(B,f,t=>.037*(1-t)+.0057,(u,t)=>blend('#24396c',greens[i%5],.3+.53*t+.16*sin(tau*u)),fine?25:14,fine?7:5);
   const trim=t=>vec(f(t),[.012*cos(7*t),0,.027*(1-t)+.005]);
   thread(B,trim,t=>.0067*(1-t)+.0033,(u,t)=>blend(br,pk,t*.8),fine?19:11,4);
   const count=fine?(i>3?3:i===0?5:6):(i>3?2:i===0?4:5);
   for(let k=0;k<count;k++){
    const T=.39+k*(.55/count),A=f(T),q=tangent(f,T),s=k%2?-1:1,
      D=norm([q[0]*.50+q[1]*s*.86,q[1]*.75-q[0]*s*.86,.32+.42*sin(i+k*.7)]),N=norm([.13*s,-.17+.23*cos(k),1]),
      W=(.185+.068*cos(k*2.8+i))*(1.01-.44*T),L=(.333+.145*arc(T,.8))*(1-.38*T)*(i===0?1.07:1);
    const rails=fine?[-1,-.8,-.48,-.08,.08,.44,.75,1]:[-1,-.08,.08,1],e=norm(cross(N,D)),Z=cross(D,e);
    const path=(t,x)=>vec(vec(vec(A,D,L*t*(1-.133*x*x)+.023*arc(t)),e,x*W*arc(t,.79)+.093*t*t*s),Z,.066*sin(t*2.8)-.087*t*t+(.07*x*x-.013*x)*arc(t,.82));
    grid(B,rails.length-1,fine?10:6,(u,t,j)=>path(t,rails[j]),(u,t,j)=>{
      const x=(rails[j]+rails[j+1])*.5,C=blend(leafBase[i%5],greens[i%5],.35+.46*t+.17*cos(x*3+t*8));
      return abs(x)<.039?blend(br,pk,.48+.49*t):abs(x)>.77?blend(C,greens[i%5],.73):blend(C,'#6fe0c5',.18*abs(x)*sin(PI*t));
    });
    if(fine&&k%2===0) for(let u=0;u<3;u++){
      const t0=.27+.171*u;
      for(const v of [-1,1]){
       const rib=t=>vec(path(t0+t*.148,v*.8*t),Z,.004);
       thread(B,rib,t=>.0043-.0028*t,(u,t)=>blend('#8fae94',greens[i%5],.33+.6*t),4,3);
      }
    }
   }
   const S=f(1),top=B;
   bead(top,S,[.034,.044,.034],(u,t)=>blend(br,aq,t),7,4);
   for(let k=0;k<5;k++){
    const a=k*tau/5+i*.33,D=[.8*cos(a),sin(a),.39],N=[.121,.133,1];
    petal(top,S,norm(D),norm(N),.089+(i%3)*.013,.026,.013,leafBase[i%5],i%2?'#b9dced':mintColor(),fine&&i<3);
   }
   knot(top,vec(S,[0,.001,.031]),.024,pk,6);
   mesh.push(B);
 }
 for(let k=0;k<4;k++){
   const a=k*tau/4+.28;
   const f=t=>[roots[0]+(.09+.126*arc(t,.85))*cos(9*t+a),-.87+.52*t,(.09+.126*arc(t,.85))*sin(9*t+a)];
   thread(germ,f,t=>.014*(1-t)+.007, (u,t)=>blend('#895d40',gl,.3+.67*t),fine?21:13,4,[0,1,0]);
 }
 knot(germ,[-.026,-.553,.202],.116,'#5f9bd7',8);
 mesh.push(core,germ);
 return {motion:'grass',color:'#abd6f4',mesh,zoom:.88,
  pose:t=>[.07,.03+.24*sin(t*1.06),-.005+.04*sin(t*1.89),0],
  articulate:(t,k)=>k.startsWith('vine')?[.054*sin(t*2.16+Number(k.slice(-1))*.37),.11*sin(t*1.87+Number(k.slice(-1))*.57),.124*sin(t*2.21-Number(k.slice(-1))*.581),0,0]:k==='seed'?[0,t*.4,.018,0,0]:[.034*sin(t*2.16),.045*sin(t*1.7),.041*sin(t*2.11),0,0]};
}
function mintColor(){return '#9ce3ef'}


// Gem cut: eight main facets, paired beveled star cuts, articulated chrysalis mounting.
function gemstone(fine){
 const mesh=[],eye=part('jewel'),lantern=part('setting',[0,-.518,0]),inner='#35135f',violet='#8044b9',pink='#b673b5',glass='#74aac6',wine='#3b265e',
   ice='#daf6ec',pearl='#dbd2e7',warm='#c8a676';
 const rows=[[.015,-.664,.2],[.193,-.373,.105],[.34,-.191,0],[.466,-.009,.065],[.47,.052,.065],[.404,.206,.031],[.318,.314,.021],[.24,.397,.011],[.156,.445,0],[.084,.47,0],[.003,.473,0]];
 const N=fine?12:8, angle=(k,r)=>k*tau/N+(k%2===0?.85:-.05)*tau/N*r;
 function position(k,j){
   const [r,h,s]=rows[j],a=angle(k,s);
   return [r*1.12*sin(a),h+Math.max(0,.415*cos(a))*(r-.37)*.37,r*.83*cos(a)];
 }
 for(let j=0;j<rows.length-1;j++)for(let k=0;k<N;k++){
    const p=position(k,j),q=position(k+1,j),a=position(k,j+1),b=position(k+1,j+1),u=cos((k+.2)*tau/N+1),
      c=[inner,violet,glass,pearl,pink,glass,violet,pearl,ice,turquoise()][j],t=unit(.43+.2*sin(k*3+j)+.21*u);
    const C=blend(c,wine,t),D=blend(c,j%3===1?ice:'#7c368b',.24+(k%3)*.16);
    if(j===1||j===2||j===4||j===5||j===7) {
      const lo=vec(p,sub(q,p),.45),hi=vec(a,sub(b,a),.59);
      quad(eye,C,p,lo,hi,a);quad(eye,D,lo,q,b,hi);
    } else quad(eye,C,p,q,b,a);
    if(fine&&j===4){
      const d=vec(a,sub(p,a),.11),e=vec(b,sub(q,b),.11),v=[.006*sin(k*tau/N),.001,.014*cos(k*tau/N)];
      quad(eye,k%3===1?glass:ice,vec(a,v),vec(b,v),vec(e,v),vec(d,v));
    }
 }
 function turquoise(){return '#85d0d4'}
 lathe(lantern,[[.042,-.991],[.203,-.938],[.287,-.887],[.379,-.838],[.408,-.78],[.372,-.712],[.273,-.672],[.163,-.63],[.046,-.61]],fine?22:12,(u,t,i,j)=>{
   const s=[br,wine,gl,br,inner,gl,glass,violet][j];
   return blend(s,i%3===1?pearl:wine,.14+.22*cos(i+j));
 });
 const n=fine?6:6;
 for(let j=0;j<n;j++){
   const a=(j+.4)*tau/n,A=[sin(a)*.271,-.73,cos(a)*.263],finger=part('bracket'+j,A),S=[sin(a),0,cos(a)],K=[cos(a),0,-sin(a)];
   const f=t=>vec(vec(A,S,.351*sin(t*PI*.91)),[0,1,0],.743*t-.061*arc(t));
   thread(finger,f,t=>.039*(1-t)+.013,(u,t)=>blend(br,gl,.08+.92*t+.22*sin(tau*u)),fine?20:11,fine?8:5,[0,1,0]);
   const T=f(.6);
   const g=t=>vec(vec(T,K,.19*sin(t*PI)),[0,1,0],.55*t);
   thread(finger,g,t=>.022*(1-t)+.004,(u,t)=>blend(warm,pk,t),fine?12:6,5);
   knot(finger,g(.95),.047,blend(gl,glass,.51),4);
   const o=part('satellite'+j,g(.95));
   knot(o,vec(g(.95),[0,.08+(j%3)*.046,0]),.043+(j%3)*.01,j%2===0?glass:pink,6);
   mesh.push(finger,o);
 }
 const glow=part('crest',[0,.64,0]);
 for(let i=0;i<3;i++){
  const a=i*tau/3,b=t=>[.13*sin(a+t*4),.61+.2*t,.125*cos(a+t*4)];
  thread(glow,b,t=>.002+.008*arc(t),i%2?pearl:glass,fine?12:8,3);
 }
 knot(glow,[0,.775,0],.048,pk,6);
 mesh.push(eye,lantern,glow);
 return {motion:'bob',color:'#e0b6eb',mesh,zoom:.93,pose:t=>[.09+.067*sin(t),.20+.27*sin(t*.9),.015*sin(t*1.3),0],
 articulate:(t,k)=>{
   const s=+k.slice(-1)||0,spread=pulse(.56+.58*sin(t*2-s*.33)),a=(s+.4)*tau/6;
   if(k.startsWith('bracket'))return [.218*spread*cos(a),.08*spread,.235*spread*sin(a),.013*spread,0];
   if(k.startsWith('satellite'))return [.06*sin(t*1.68),.43*t,.12*sin(t*2.3),.195*spread,.06*spread*sin(a)];
   if(k==='jewel')return [.09*sin(t*2.5),.65*t,.17*sin(t*1.81),.077*pulse(sin(t*1.7)),0];
   if(k==='crest')return [0,.82*t,0,.078*sin(t*3.2),0];
   return [0,0,0,0,0];
 }};
}

const modes={'star-furnace':furnace,'board-game':board,'begonia':begonia,'sea-flute':flute,'blue-empress':empress,'gem':gemstone};
window.REFINED_HERO=Object.fromEntries(Object.entries(modes).map(([k,g])=>{
   const model=g(true);model.mesh.forEach(weld); model.meshLite=g(false).mesh.map(weld);return [k,model]
}));
})();
