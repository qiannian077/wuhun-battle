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

// Silvergrass: fluted sword leaves with a silver midrib, recurved blades, rising dew, split root tips.
function grass(fine){
 const mesh=[],joints={},corm=[0,-.73,0];
 const leafDefs=[
   // two deep rear leaves and a high central spear
   [[-.1,-.1,-.3],[-.43,.18,-.47],[-.65,.81,-.28],.123,-.78],
   [[.35,-.18,-.28],[.36,.65,-.39],[.78,.62,-.34],.121,.84],
   [[-.07,-.03,-.2],[-.19,.73,-.28],[.18,1.125,-.18],.12,-.45],
   // lateral scythes
   [[-.27,-.22,-.12],[-.98,-.38,-.08],[-1,.35,.02],.101,1.14],
   [[.23,-.1,-.05],[.94,-.29,-.19],[1.04,.32,-.19],.105,-1.44],
   // two mid-height blades
   [[-.17,-.14,.08],[-.6,.3,.31],[-.28,.91,.08],.118,1.22],
   [[.18,-.12,.17],[.55,.11,.29],[.39,.88,.12],.108,-1.3],
   // reversed tips in the foreground
   [[-.34,-.41,.13],[-.76,-.2,.38],[-.91,-.56,.17],.104,-.65],
   [[.18,-.39,.3],[.68,-.14,.48],[.91,-.48,.33],.115,.75],
   [[.05,-.23,.35],[.16,-.04,.27],[-.02,.4,.37],.073,.84],
   [[-.08,-.54,.42],[-.32,-.48,.48],[-.39,-.75,.43],.082,-.81],
   [[.09,-.52,.42],[.36,-.48,.53],[.51,-.72,.42],.071,.81]
 ];
 for(let i=0;i<leafDefs.length;i++){
   const [b,c,d,R,tw]=leafDefs[i],g=part('reed'+i,corm,'#439dda'), f=t=>cubic([corm,b,c,d],t);
   const rails=fine?[-1,-.929,-.67,-.32,-.073,.073,.32,.67,.929,1]:[-1,-.88,-.105,.105,.88,1];
   const silk=['#57dce5','#a3e9fe','#74f5ea','#72c4ff'][i%4], dusk=i<2?'#1a2e63':'#122464', pigment=['#17439d','#294db5','#1375b8','#15569c','#117daa'][i%5];
   function line(t,x){
     const v=tangent(f,t),e=norm([v[1],-v[0],0]),h=cross(e,v),w=R*(.16*(1-t)+.008+arc(t,.75)*(.55+.85*t)),
       angle=tw*(t-.28)+.23*sin(tau*t+i),bend=(-abs(x)*.44+.27*x*x+.051*cos(6*x+3*t))*w;
     return vec(vec(f(t),e,x*w*cos(angle)-bend*sin(angle)),h,x*w*sin(angle)+bend*cos(angle));
   }
   grid(g,rails.length-1,fine?(i>9?10:16):(i>9?5:9),(u,t,j)=>line(t,rails[j]),(u,t,j)=>{
     const x=(rails[j]+rails[j+1])*.5;
     const base=blend(blend(dusk,pigment,t*2.85),silk,t*t+.085*sin(t*12+i));
     if(abs(x)<.05)return blend('#59a7e9',ice,t*1.42);
     if(abs(x)>.9)return blend('#2175bd',silk,.32+.63*t);
     return blend(base,x>0?'#80fdef':'#172264',(.16+.23*abs(x))*arc(t,.5));
   });
   if(fine&&i<10)for(let k=0;k<5;k++)for(const s of [-1,1]){
     const t=.23+.095*k,glint=(v,x)=>vec(line(v,s*x),[0,0,.004]);
     quad(g,blend(pigment,silk,.36+.07*k),glint(t,.083),glint(t+.012,.09),glint(t+.162,.83),glint(t+.123,.59));
   }
   if(i===2||i===6||i===3||i===8){
     const p=vec(line(i===2?.775:.68,.19),[0,.018,.019]),r=i===6?.04:.028;
     bead(g,p,[r,r*1.12,r],(u,t)=>t<.4?'#57d5ec':t<.74?'#2876c6':aqua,fine?7:5,fine?5:3);
     if(fine)bead(g,vec(p,[-r*.31,r*.52,r*.8]),[r*.31,r*.28,r*.25],ice,5,3);
   }
   mesh.push(g);joints[g.joint]=[.05,.09+(i%3)*.03,i<3?.068:i<8?.109:.145,0];
 }
 const root=part('stem',corm), light=part('glint',[0,-.3,0]);
 bead(root,corm,[.155,.172,.14],(u,t)=>blend('#193677','#3bbddd',t),fine?12:8,5);
 for(let i=0;i<7;i++){
   const a=i*2.4, L=.19+(i%3)*.09;
   const f=t=>[cos(a+t*.5)*L*t,-.77-.147*t-.041*sin(6*t),sin(a+t*.5)*L*t];
   thread(root,f,t=>.026*(1-t)+.003, (u,t)=>blend('#2765ba','#99f8fa',t),fine?8:5,fine?4:3);
 }
 for(let i=0;i<3;i++){
   const a=2.09*i-.5;
   const f=t=>[(.13+.66*t)*cos(5.33*t+a),-.77+1.3*t+.08*sin(8*t+a),(.12+.47*t)*sin(5.33*t+a)];
   thread(light,f,t=>.0022+.005*arc(t), (u,t)=>blend('#238cd1','#c4fffc',t),fine?21:11,3);
   for(let j=0;j<(fine?4:2);j++){
     const t=1-j*.14,r=j===0?.037:j===1?.023:.012;
     bead(light,f(t),[r,r*1.34,r],(u,v)=>v>.54?ice:'#53d1ef',fine?6:4,3);
   }
 }
 joints.stem=[.02,.05,.035,0];joints.glint=[.06,.31,.06,.038];mesh.push(root,light);
 return {color:'#78e6fa',motion:'grass',mesh,joints};
}


// Moon hare: one continuous cheek-and-brow loft, velvet inset ear folds, two-stage irises.
// Keep the catchlights, the mouth and the whiskers on the skull's pivot when the hare leaps.
function rabbit(fine){
 const mesh=[],cen=[.157,.021,.146],earJoint=[0,.155,.07], rose='#c14e80',silk='#f7dae1',milk='#f9e8e2',lilac='#bf97bd',aub='#532044';
 const trunk=part('body',[-.14,-.27,0]),skull=part('head',earJoint),tail=part('tail',[-.49,-.21,-.12]);
 const near=fine?16:10,round=fine?11:6;
 function facial(a,b,h=0){
   const x=sin(a)*cos(b), y=sin(b),z=cos(a)*cos(b), cheek=exp(-((y+.29)**2)/.105);
   return vec(cen,[x*(.39+h+.043*cheek),y*(.343+h),z*(.353+h+.02*cheek)]);
 }
 grid(skull,fine?28:16,fine?16:10,(u,t)=>facial(u*tau,(t-.5)*PI),(u,t)=>{
   const c=abs(sin(u*PI)),depth=cos(tau*u)*sin(PI*t);
   return blend(blend('#d9a1b4',silk,unit(2.2*t-.19)),milk,unit(depth+.2)*arc(t,.7));
 },true);
 for(const s of [-1,1]){
   // Tea-colored irises are part of the sculpt, not 2D stickers.
   const a=s*.525, eye=(x,y,h=.024)=>facial(a+.184*x,.004+.226*y,.012+h-.01*(x*x+y*y));
   grid(skull,fine?16:10,fine?6:4,(u,r)=>{
     const x=sin(tau*u)*r,y=cos(tau*u)*r;
     return eye(x,y+.116*x*s,.028-.016*r*r)
   },(u,r)=>{
     const y=cos(tau*u)*r;
     return r>.83?'#3f1b34':y>.02?'#261636':r<.5?'#381833':y<-.47?'#f68388':'#a63665'
   },true);
   const glint=(x,y,z,r,col)=>{const p=eye(x,y,z);bead(skull,p,[r,r,r*.81],col,fine?7:5,fine?4:3)};
   glint(-.3,.378,.03,.019,'#fefdf9');if(fine)glint(.26,-.558,.027,.0092,'#ffe4be');
   const rim=t=>eye(s*(1.4*t-.18),.96-.31*t*t+.07*sin(6*t),.018);
   if(fine)thread(skull,rim,t=>.009*arc(t,.6)+.002,aub,6,3);
   const blush=(u,r)=>facial(s*.67+.225*r*sin(tau*u),-.293+.081*r*cos(tau*u),.009+.008*(1-r));
   grid(skull,fine?10:6,fine?2:1,blush,(u,r)=>blend('#ed829a','#ebb0b5',r),true);
   const smile=t=>facial(s*.178*t,-.185-.037*sin(PI*t),.017);
   thread(skull,smile,t=>.003+.0038*(1-t),'#7b3854',fine?7:4,3);
   if(fine) for(let j=-1;j<=1;j++){
     const start=facial(s*(.54+abs(j)*.042),-.31+j*.061,.025);
     const f=t=>vec(start,[s*(t*.31+.03*abs(j)),.068*j*t-.033*t*t,-.058*t]);
     thread(skull,f,t=>.004*(1-t)+.0015,'#f4bdca',4,3);
   }
   // The crescent has bevels on its two prongs.
   const moon=t=>facial(s*.146*sin(PI*.93*t),.35-.14*cos(t*PI*.96),.015);
   thread(skull,moon,t=>.002+.016*(1-t),t=>t>.6?warm:pale,fine?8:5,4);
 }
 bead(skull,facial(0,-.119,.012),[.042,.026,.022],(u,t)=>t>.61?'#d9557c':'#8d3358',fine?9:6,4,([x,y,z],u,t)=>[x*(.46+.78*t),y,z]);
 bead(skull,facial(0,.395,.024),[.024,.042,.023],(u,t)=>t>.5?'#fba1b5':rose,5,2);
 for(const s of [-1,1]){
   const root=[.157+s*.179,.233,.096],ear=part(s<0?'earL':'earR',root);
   // The outer ear leans back, the inside curls forward along its central groove.
   const nodes=s<0?[root,[-.175,.764,-.11],[-.501,.876,-.11],[-.702,.83,.081]]:[root,[.46,.58,-.05],[.467,1.055,-.088],[.279,1.115,.021]];
   const path=t=>cubic(nodes,t);
   const stops=fine?[-1,-.8,-.65,-.47,0,.47,.65,.8,1]:[-1,-.71,0,.71,1];
   const earPos=(t,x,front)=>{
     const p=path(t),d=tangent(path,t),e=norm([d[1],-d[0],0]),h=cross(e,d);
     const w=(.056*(1-t)+.004+.114*arc(t,.62)),twist=s*.28*(t-.48);
     let b=front?.28-.18*x*x+.036*cos(9*x)+.185*exp(-((abs(x)-.76)**2)/.029):-.35*(1-x*x)+.095;
     b+=x*twist-.055;
     return vec(vec(p,e,w*x),h,w*b);
   };
   grid(ear,stops.length-1,fine?14:8,(u,t,j)=>earPos(t,stops[j],true),(u,t,j)=>{
      const r=abs(stops[j]+stops[j+1])*.5;
      if(r>.69||t<.14||t>.91)return blend(lilac,milk,t+.2);
      return blend('#9f356a','#ffafbc',(.87-r*.44)*t+.26*arc(t,.9));
   });
   grid(ear,4,fine?12:7,(u,t)=>earPos(t,u*2-1,false),(u,t)=>blend('#a471a2','#edbcd0',t));
   if(fine){
     for(const q of [-1,1])thread(ear,t=>vec(earPos(.21+t*.66,q*(.31+.08*sin(t*PI)),true),[0,0,.004]),t=>.0022+.003*arc(t),'#ffd3c8',9,3);
   }
   if(s<0){
     const p=earPos(.41,-.93,true);
     bead(ear,p,[.053,.053,.056],(u,t)=>t>.72?pale:warm,7,4);
     bead(ear,vec(p,[.006,-.075,.01]),[.029,.059,.029],(u,t)=>t>.56?'#ffbbbc':'#b82359',6,2);
   }
   mesh.push(ear);
 }
 // Taper the waist and elongate the hindquarters in the direction of flight.
 bead(trunk,[-.109,-.318,-.088],[.392,.341,.291],(u,t)=>blend('#b180a4',milk,unit(.29+.56*t+.19*cos(tau*u))),near,round,([x,y,z],u,t)=>[x+.19*y,y-.15*x,z+.31*y]);
 bead(tail,[-.646,-.205,-.162],[.169,.149,.14],(u,t)=>blend(lilac,milk,t*1.45),fine?13:8,fine?9:5,([x,y,z],u,t)=>{
   const k=1+sin(u*tau*5+6*t)*arc(t)*.102;return [k*x,k*y,k*z];
 });
 for(const s of [-1,1]){
   const front=part(s<0?'paw':'pawR',[s*.17+.048,-.243,.11]);
   const rear=part(s<0?'rear':'rearR',[-.303,-.39,-.16]);
   const p=s<0?[-.382,-.451,.052]:[-.24,-.509,-.254];
   bead(rear,p,[.228,.225,.186],(u,t)=>blend('#bd80a5',silk,t+.18),fine?13:8,fine?8:5);
   const backPaw=s<0?[-.515,-.662,.116]:[-.183,-.724,-.176];
   bead(rear,backPaw,[.201,.116,.124],(u,t)=>blend('#d399b3',milk,t+.17),fine?11:8,fine?7:5,([x,y,z])=>[x,y-.31*x,z]);
   const limb=s<0?[[-.118,-.247,.107],[-.118,-.421,.248],[-.237,-.423,.373],[-.184,-.525,.482]]:[[.173,-.26,.123],[.279,-.34,.275],[.394,-.47,.341],[.407,-.417,.489]];
   const arm=t=>cubic(limb,t);
   thread(front,arm,t=>.086+.022*arc(t), (u,t)=>blend('#bf86a8',milk,t+.053),fine?7:5,fine?10:6,[0,1,0]);
   const toe=arm(1);
   bead(front,toe,[.121,.105,.117],(u,t)=>blend('#e1a9bc',milk,t+.14),fine?12:8,fine?7:5);
   const pad=vec(toe,[0,-.015,.114]);
   bead(front,pad,[.047,.034,.014],'#dd6f8f',fine?9:6,3);
   if(fine)for(const j of [-1,0,1])bead(front,vec(pad,[j*.044,.051-.008*abs(j),-.009]),[.015,.017,.011],'#ed87a2',6,3);
   mesh.push(rear,front);
 }
 // A knotted collar with two independently fluttering brocade ties.
 const knot=[-.023,-.249,.362];
 const collar=(u,t)=>[.037+(.297+.035*t)*sin(tau*u),-.206-.081*t-.035*cos(tau*u),.087+(.235+.03*t)*cos(tau*u)];
 grid(trunk,fine?17:12,4,collar,(u,t,i,j)=>[warm,'#8b2953','#b82e5e',gold][j],true);
 bead(trunk,knot,[.067,.083,.061],u=>u<.25?pale:warm,8,4);
 bead(trunk,vec(knot,[0,0,.04]),[.048,.058,.038],(u,t)=>t>.4?'#e85387':'#931e54',7,4);
 for(let i=0;i<2;i++){
   const g=part('sash'+i,[-.235,-.228,0]);
   const f=t=>cubic([[-.169,-.195,.136],[-.392,-.127,.27],[-.535,.245-i*.28,.257],[-.944,.126-i*.26,.135]],t);
   grid(g,fine?5:3,fine?12:7,(u,t)=>{
     const d=tangent(f,t),W=.039+.023*sin(t*PI),q=u*2-1,p=f(t);
     return vec(vec(p,[d[1],-d[0],0],q*W),[.06*abs(q)*t**6,0,.023*q+.069*sin(t*tau+.37*i)]);
   },(u,t)=>u<.22||u>.81?warm:blend('#9c204f','#ff72a0',t));
   mesh.push(g);
 }
 mesh.push(trunk,tail,skull);
 return {motion:'rabbit',color:'#f1a6c2',mesh,yaw:-.075};
}


// The seven glazed stories: alternating mineral glazes, gold cap ridges and visible eaves.
// The glass effect is made with bright facet edges and dark interior colors; no transparent sorting.
function tower(fine){
 const mesh=[],joints={}, y0=-.808,dy=.221,N=6,step=tau/N, brass='#ae6930',honey='#e8ab55',dark='#402543';
 const jewels=['#298888','#2faec2','#2584b7','#5663bf','#8c59a7','#ae487e','#d86950'];
 const point=(r,y,a)=>[r*sin(a),y,r*cos(a)];
 const post=(g,rows,sides=12,col=null)=>{
   for(let j=0;j<rows.length-1;j++){
     let [r,y,c]=rows[j],[R,Y]=rows[j+1];
     for(let k=0;k<sides;k++){
       let a=tau*k/sides,b=a+tau/sides;
       quad(g,col?col(c,j,k):c,point(r,y,a),point(r,y,b),point(R,Y,b),point(R,Y,a));
     }
   }
 };
 function cutgem(g,p,r,h,c,sides=6){
   for(let i=0;i<sides;i++){
     const a=tau*i/sides,b=tau*(i+1)/sides,l=vec(p,point(r,0,a)),v=vec(p,point(r,0,b));
     quad(g,i%2?c:blend(c,'#314186',.4),vec(p,[0,-h,0]),v,l);
     quad(g,i%2?blend(c,pale,.42):blend(c,ice,.78),l,v,vec(p,[0,h*.86,0]));
   }
 }
 const base=part('plinth',[0,-.895,0]);
 post(base,[[.34,-1.03,brass],[.44,-.999,honey],[.506,-.964,'#163450'],[.559,-.882,warm],[.627,-.861,brass],[.63,-.83,pale],[.584,-.808,'#9f5538'],[.174,-.805]],fine?12:8);
 for(let i=0;i<(fine?12:8);i++){
   const a=i*tau/(fine?12:8),b=(fine?.26:.38);
   const p=point(.392,-1.003,a),v=point(.66,-.846,a),l=point(.556,-.93,a-b),r=point(.556,-.93,a+b),m=point(.591,-.931,a);
   quad(base,'#135b73',p,l,m);quad(base,'#43a3ac',p,m,r);
   quad(base,'#8cd8c7',l,m,v);quad(base,'#30909c',m,r,v);
   if(fine)quad(base,honey,p,m,v,point(.579,-.916,a-.042));
 }
 joints.plinth=[0,.031,0,.019];mesh.push(base);
 for(let i=0;i<7;i++){
   const Y=y0+dy*i,r=.725-.067*i,p=.57*r, tint=jewels[i],wall=blend('#142446',tint,.35),high=blend(tint,ice,.56);
   const g=part('tier'+i,[0,Y+.098,0]),detail=fine?6:3;
   // Hexagonal lantern walls, one cusped lancet in every face.
   for(let s=0;s<N;s++){
     const a=(s+.5)*step;
     const frame=(x,y,z=0)=>vec(point(p*.866+z,Y+y,a),[cos(a),0,-sin(a)],x*p*.5);
     const stops=fine?[-1,-.87,-.66,-.47,-.34,0,.34,.47,.66,.87,1]:[-1,-.79,-.48,0,.48,.79,1];
     grid(g,stops.length-1,3,(u,t,k,j)=>{
       let x=stops[k],d=abs(x);
       return frame(x,[-.026,.01,.09+.042*max(0,1-d*2),.143][j],d>.8?.012:d<.42?.009:.002);
     },(u,t,k,j)=>{
       let x=abs(stops[k]+stops[k+1])*.5;
       if(j===0)return x>.86?brass:'#63314d';
       if(j===2)return x>.85?honey:wall;
       if(x>.85)return honey;
       if(x>.49)return wall;
       if(x>.34)return brass;
       return x<.01?'#fff7c8':i<2?'#ffe5a2':'#ffda94';
     });
     if(fine){
       // The crossing mullion and carved corbel over each glazed opening.
       quad(g,honey,frame(-.052,.01,.018),frame(.052,.01,.018),frame(.047,.114,.018),frame(-.047,.114,.018));
       quad(g,high,frame(-1,.079,.025),frame(-.738,.135,.076),frame(-1,.142,.092));
       quad(g,tint,frame(1,.079,.025),frame(.738,.135,.076),frame(1,.142,.092));
     }
     // Radial roof: each bay has a dished section and golden rolled drip edge.
     const bands=fine?[[.50,.142,0,wall],[.983,.091,.098,brass],[1,.109,.096,warm],[.974,.126,.094,tint],[.83,.13,.061,tint],[.668,.16,.023,tint],[.458,.229,.001,honey],[.423,.23,0,brass]]:[[.48,.139,0,wall],[.99,.094,.103,honey],[.993,.119,.097,tint],[.762,.139,.049,tint],[.435,.229,0,honey]];
     const roof=(x,k,rise=0)=>{
       const [w,y,h]=bands[k],v=abs(2*x-1),q=v**3,a0=a-step*.5;
       const l=point(r*w,0,a0),b=point(r*w,0,a0+step);
       let p=vec(l,sub(b,l),x);p[1]=Y+y+h*q+rise;
       return p;
     };
     grid(g,detail,bands.length-1,(u,t,j,k)=>roof(u,k),(u,t,j,k)=>{
       let c=bands[k][3];
       if(c!==tint)return c;
       return blend(tint,j%2?high:'#0f3156',.07+abs(u-.5)*.41+.1*(k%2));
     });
     if(fine){
       const ridges=[2,3,4,5,6];
       for(let k=0;k<ridges.length-1;k++){
         const u=ridges[k],v=ridges[k+1];
         quad(g,k%2?warm:honey,roof(.021,u,.004),roof(0,u,.021),roof(0,v,.021),roof(.021,v,.004));
         quad(g,k%2?brass:honey,roof(.979,u,.004),roof(1,u,.021),roof(1,v,.021),roof(.979,v,.004));
       }
       const tip=roof(0,2,.011),lip=vec(tip,point(.048,.041,a-step*.5));
       quad(g,warm,roof(0,4,.005),tip,lip);
       quad(g,honey,roof(.027,2),lip,roof(0,4,.018));
       const e=vec(tip,[0,-.007,0]);
       thread(g,t=>vec(e,[0,-.079*t,0]),.004,honey,1,3,[1,0,0]);
       cutgem(g,vec(e,[0,-.1,0]),.021,.045,high,4);
     }
   }
   mesh.push(g);
   // Separate layers respond in a traveling wave, without the windows leaving their sockets.
   joints[g.joint]=[.006,i%2?.087:.046,.006,.0175];
 }
 const top=part('crown',[0,.756,0]);
 post(top,[[.135,.707,brass],[.16,.752,honey],[.092,.797,'#823b42'],[.066,.814,pale],[.127,.836,brass],[.045,.855,warm],[.041,.924]],fine?10:6);
 const jewel=part('tip',[0,.905,0]);cutgem(jewel,[0,.979,0],.091,.139,'#76d4c7',fine?8:6);
 for(let k=0;k<4;k++){
   const a=k*PI*.5;
   const f=t=>point(.039+.106*arc(t*.65),.843+.199*t,a+.64*t);
   thread(top,f,t=>.011*(1-t)+.003,honey,fine?8:4,3,[0,1,0]);
 }
 joints.crown=[0,.14,0,.011];joints.tip=[0,.52,0,.021]; mesh.push(top,jewel);
 return {motion:'tower',color:'#fcdc93',mesh,joints};
}

 const sculpt=f=>{const model=f(true);model.mesh.forEach(weld);model.meshLite=f(false).mesh.map(weld);return model;}; window.HEROS={'blue-grass':sculpt(grass),'soft-rabbit':sculpt(rabbit),'seven-tower':sculpt(tower)};
})();

