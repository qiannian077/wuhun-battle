'use strict';
// Orthographic-like real 3D painter with a shallow perspective, named appendage joints and faceted brass lighting.
(()=>{const models={...window.CORES,...window.SUPPLEMENTS,...window.EXTRAS,...window.HEROS,...window.REFINED_SET,...window.REFINED_LOCAL,...window.REFINED_HERO,...window.SCULPT_RELICS,...window.SCULPT_FAUNA,...window.SCULPT_STUDY,...window.SCULPT_SPIRITS,...window.SCULPT_DRAGONS,...window.SCULPT_QUADS,...window.ARENA_ASSETS};
 for(const id of ['star-furnace','swan'])if(models[id])models[id]={...models[id],zoom:(models[id].zoom||1)*(id==='swan'?.90:.94)};
 // Small camera pullback for large wings and the outer web during the duel only.
 for(const [id,n] of [['blue-dragon',.88],['death-spider',.86],['six-angel',.88]])models[id]={...models[id],combatZoom:n};
 const TAU=Math.PI*2, clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t;
 const rot=([x,y,z],a=0,b=0,c=0)=>{
  if(a){const s=Math.sin(a),q=Math.cos(a);[y,z]=[y*q-z*s,y*s+z*q]}
  if(b){const s=Math.sin(b),q=Math.cos(b);[x,z]=[x*q+z*s,z*q-x*s]}
  if(c){const s=Math.sin(c),q=Math.cos(c);[x,y]=[x*q-y*s,x*s+y*q]}
  return [x,y,z]
 };
 const add=(q,v)=>[q[0]+v[0],q[1]+v[1],q[2]+v[2]],sub=(q,v)=>[q[0]-v[0],q[1]-v[1],q[2]-v[2]];
 const hex=(s='#d4caeb')=>{s=/^#[0-9a-f]{6}$/i.test(s)?s:'#d4caeb';return [1,3,5].map(q=>parseInt(s.slice(q,q+2),16))};
 function build(src){
  let v=[],faces=[],P=src.p||[0,0,0],S=src.s||[1,1,1],rad=Math.max(.005,src.width||.04);
  const facesBetween=(n,m)=>{for(let j=0;j<m-1;j++)for(let i=0;i<n;i++){let a=j*n+i,b=j*n+((i+1)%n);faces.push([a,b,b+n,a+n])}};
  const num=(n,fallback,lo,hi)=>Number.isFinite(n)?clamp(Math.round(n),lo,hi):fallback;
  switch(src.kind){
  case 'box':v=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(q=>q.map((x,i)=>x*S[i]));faces=[[0,3,2,1],[4,5,6,7],[0,1,5,4],[3,7,6,2],[0,4,7,3],[1,2,6,5]];break;
  case 'taper':{const n=num(src.sides,10,3,24);for(let j=0;j<2;j++)for(let i=0;i<n;i++){let a=i*TAU/n,jr=j?(src.end??.7):1;v.push([Math.cos(a)*S[0]*jr,S[1]*(j*2-1),Math.sin(a)*S[2]*jr])}facesBetween(n,2);faces.push(Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>2*n-1-i));break}
  case 'ring':{const n=num(src.sides,24,8,64),m=6;for(let i=0;i<n;i++){const a=i*TAU/n;for(let j=0;j<m;j++){const b=j*TAU/m;v.push([Math.cos(a)*(S[0]+Math.cos(b)*rad),Math.sin(a)*(S[1]+Math.cos(b)*rad),Math.sin(b)*rad])}}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const next=(i+1)%n,k=(j+1)%m;faces.push([i*m+j,next*m+j,next*m+k,i*m+k])}break}
  case 'ribbon':{const ps=src.points||[],half=rad;
   for(let i=0;i<ps.length;i++){const p=ps[i],a=ps[Math.max(0,i-1)],b=ps[Math.min(i+1,ps.length-1)],t=i/(ps.length-1),wide=half*(.15+.85*Math.sin(Math.PI*t)**.75),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;
    const shade=src.ridge??.22,z=p[2];
    v.push([p[0]-dy/l*wide,p[1]+dx/l*wide,z-wide*.23],[p[0],p[1],z+wide*shade],[p[0]+dy/l*wide,p[1]-dx/l*wide,z-wide*.31]);
   }
   for(let i=0;i<ps.length-1;i++){const k=i*3;faces.push([k,k+3,k+4,k+1],[k+1,k+4,k+5,k+2])}break;
  }
  case 'mesh':v=src.v||[];faces=src.faces||[];break;
  default:{const n=num(src.sides,10,6,22),m=num(src.stacks,7,4,16);for(let j=0;j<m;j++)for(let i=0;i<n;i++){let a=i*TAU/n,b=-Math.PI/2+j/(m-1)*Math.PI;v.push([Math.cos(a)*Math.cos(b)*S[0],Math.sin(b)*S[1],Math.sin(a)*Math.cos(b)*S[2]])}facesBetween(n,m);}
  }
  return {verts:v.map(q=>add(rot(q,src.rx,src.ry,src.rz),P)),faces:faces.filter(f=>f.length>=3&&f.every(i=>i>=0&&i<v.length)),colors:(src.colors||src.faceColors||[]).map(hex),rgb:hex(src.tint),joint:src.joint||'',anchor:src.anchor||[0,0,0],glow:src.glow??0,material:src.material}
 }
 const baked=new Map();
 function mesh(id,lite=false){
  const chosen=lite&&models[id]?.meshLite?.length?models[id].meshLite:models[id]?.mesh,k=lite?id+'#lite':id;
  if(!baked.has(k)&&chosen?.length)baked.set(k,chosen.map(build));
  return baked.get(k)||null;
 }
 const mode=(name,t,n,joint)=>{
  let f=Math.sin(t*2.38+n*.8),g=Math.cos(t*1.9+n*.7);
  const wave=Math.sin(t*2.4-.27*n),intro=Math.exp(-t*3.1)*Math.sin(t*10);
  const nom=joint.toLowerCase();
  if(name==='grass')return [.09*g,.19*f,(nom==='stem'?.042:.22)*wave,0,0];
  if(name==='rabbit'){const t0=(t%1.82)/1.82,u=Math.max(0,Math.sin(Math.PI*2*t0));return [.1*f,.04*g,nom.startsWith('ear')?.26*Math.sin(t*7.1+n):nom==='tail'?.16*f:nom==='rear'||nom==='paw'?.15*Math.sin(t*5.9+n):.09*f,.11*u,0]}
  if(name==='strike'){const v=Math.sin(t*2.56),u=Math.sin(t*2.56+1.03);return [.052*g,nom==='surge'?.79*t:.1*g,nom==='surge'?.12*v:.18*u+.14*intro,nom==='surge'?.07*g:Math.max(0,.05*v),0]}
  if(name==='tower'||name==='chime'){let layer=Number(joint.replace('tier',''));layer=Number.isFinite(layer)?layer:1;return [.025*g,joint==='orbit'?t*.74:.09*Math.sin(t*1.8+layer*.73),.036*g,.04*Math.sin(t*2.15-layer*.45),0]}
  if(name==='pounce'||name==='stalk'||name==='stomp'){let rate=name==='stalk'?3.2:5.1,pace=Math.sin(t*rate+n*.43),drift=nom.includes('limb')?.3*pace:nom==='tail'?.31*Math.cos(t*rate*.7):.065*f;return [nom==='tail'?.32*g:.042*g,.12*f,drift,(name==='pounce'? .09:.046)*Math.sin(t*rate),0]}
  if(name==='glide'||name==='flutter'||name==='flame'){let k=nom.includes('wing'),sign=nom.endsWith('l')?1:-1,v=Math.sin(t*(name==='flame'?4.8:name==='flutter'?6:3.26));return [nom==='tail'?.25*f:.04*g,.085*f,k?sign*(.19+v*.39):.08*f,.1*Math.sin(t*2.7),0]}
  if(name==='coil')return [.19*g,.41*wave,.19*f,.06*g,0];
  if(name==='sword')return [.14*g,.2*f,.11*f+.21*intro,.035*f,0];
  if(name==='blink')return [.09*g,.3*f,.1*wave,.09*Math.cos(t*1.75+n*.42),0];
  if(name==='gust')return [.08*g,.52*wave,.17*f,.066*g,.035*wave];
  return [.045*g,.13*f,.07*wave,.055*g,0]
 };
 function body(name,t){
  const ease=1-Math.exp(-t*2.8), start=(1-ease)*-.58;
  if(name==='rabbit')return [.07+.045*Math.sin(t*4),.38+.32*Math.sin(t*1.09)+start,.021*Math.sin(t*3),Math.max(0,Math.sin(t*3.45))*.14-.1];
  if(name==='tower'||name==='chime')return [.08,t*.33-.33+start,0,.035*Math.sin(t*2)];
  if(name==='strike')return [.16*Math.sin(t*3.45),.34*Math.sin(t*1.44)+.24+start,-.105*Math.cos(t*1.85),.028*Math.sin(t*3)];
  if(name==='grass')return [.13,.17+.47*Math.sin(t*1.22)+start,.05*Math.sin(t*2.15),0];
  if(name==='glide'||name==='flutter'||name==='flame')return [.22+.07*Math.sin(t*2),.33+.66*Math.sin(t*.91)+start,.03*Math.sin(t*3),.07*Math.sin(t*1.9)];
  if(name==='pounce'||name==='stalk')return [.07,.34+.29*Math.sin(t*1.2)+start,0,-.03];
  return [.09,.34+.56*Math.sin(t*1.13)+start,.04*Math.sin(t*1.65),0];
 }
 const sceneClips=new Map();let tick=0,last=0,cursor=0, reduce=()=>false;
 function paint(s,now){
  let {canvas,g,m,id,w,h}=s;if(!w||!h)return;g.clearRect(0,0,w,h);
  let isLow=reduce(),t=isLow?.49:Math.max(0,(now-s.begin)*.001);
  const cx=w*.5,cy=h*.525, scale=Math.min(w,h)*.39*(m.zoom||1)*((canvas.id==='youCanvas'||canvas.id==='themCanvas')?(m.combatZoom??1):1), theta=m.yaw||0, hcol=m.color||'#d4c5f5';
  let glow=g.createRadialGradient(cx,cy,2,cx,cy,Math.min(w,h)*.54);glow.addColorStop(0,hcol+53);glow.addColorStop(.62,hcol+17);glow.addColorStop(1,hcol+'00');g.fillStyle=glow;g.fillRect(0,0,w,h);
  g.lineWidth=1;g.strokeStyle=hcol+34;
  const seatGlow=g.createRadialGradient(cx,h*.863,2,cx,h*.863,Math.min(w,h)*.40);
  seatGlow.addColorStop(0,hcol+'33');seatGlow.addColorStop(.45,hcol+'17');seatGlow.addColorStop(1,hcol+'00');
  g.save();g.translate(cx,h*.864);g.scale(1,.28);g.translate(-cx,-h*.864);g.fillStyle=seatGlow;g.fillRect(cx-w*.47,h*.864-h*.40,w*.94,h*.80);g.restore();
  const manual=typeof m.pose==='function'?m.pose(t):null;
  let [rx,ry,rz,y]=Array.isArray(manual)&&manual.length>=4&&manual.every(Number.isFinite)?manual:body(m.motion,t);
  let dx=0,physical=null,progress=0;
  if(!isLow&&s.action){
    const {kind,dir,at,design}=s.action, q=Math.max(0,(now-at)/(design?.span||490));
    if(q>=1)s.action=null;
    else{
      const e=Math.sin(Math.PI*q)**1.55,f=Math.sin(Math.PI*Math.min(1,q*1.5))**2;
      if(kind==='bespoke'&&design&&window.ArenaMotion){
        const [right,lift,pitch,yaw,bank]=window.ArenaMotion.sample(design,q);
        dx=dir*right;rx+=pitch;y+=lift;ry+=dir*yaw;rz+=dir*bank;
        physical=design;progress=q;
      }else if(kind==='strike'||kind==='heavy'){dx=dir*f*(kind==='heavy'?.37:.29);ry+=dir*e*.50;rz-=dir*f*.23;y+=.16*f;}
      else if(kind==='skill'){dx=dir*f*.20;y+=e*.24;ry+=dir*e*.48;rz-=dir*e*.12;}
      else if(kind==='guard'){dx=-dir*e*.095;rx+=.30*e;rz-=dir*e*.075;y-=.062*e;}
      else if(kind==='impact'||kind==='interrupt'){dx=-dir*f*.21;ry-=dir*e*.52;rz+=dir*e*.22;y-=.084*f;}
      else if(kind==='charge'){y+=.22*e;ry-=dir*e*.22;}
    }
  }
  const groups=new Map();let ix=0,tile=[];
  const parts=mesh(id,w<215||s.parallel),surface=window.FolioSurface;
  function joint(p){
   const key=p.joint;if(!key)return [0,0,0,0,0];
   if(groups.has(key))return groups.get(key);
   const i=++ix;let a=mode(m.motion,t,i,key);
   if(m.joints?.[key])a=m.joints[key].map((k,n)=>k*Math.sin(t*(n===3?2.6:3.17)+i*.79+n*.59));
   const custom=typeof m.articulate==='function'?m.articulate(t,key,i):null;
   if(Array.isArray(custom)&&custom.length>=4&&custom.every(Number.isFinite))a=custom;
   const j=[a[0]||0,a[1]||0,a[2]||0,a[3]||0,a[4]||0];
   if(physical?.part?.test(key)){const v=physical.bias*Math.sin(Math.PI*progress)**1.5,l=/left|(?:-|_)l$|L$/.test(key)?-1:1;j[0]+=.31*v;j[2]+=l*v;j[3]+=v*.10;}
   groups.set(key,j);return j
  }
  let shaded=false;
  if(surface){
   try{
    const axes=[[1,0,0],[0,1,0],[0,0,1]], root=axes.flatMap(v=>rot(v,rx,ry+theta,rz)),moves=parts.map(p=>{
     const [a,b,c,jy,jx]=joint(p),mat=axes.map(v=>rot(v,a,b,c)),off=sub(p.anchor,rot(p.anchor,a,b,c));
     return [mat[0][0],mat[1][0],mat[2][0],off[0]+jx,mat[0][1],mat[1][1],mat[2][1],off[1]+jy,mat[0][2],mat[1][2],mat[2][2],off[2]];
    });
    shaded=surface.draw(s,{parts,moves,root,minY:m.floor,dx,y,scale,tone:hex(hcol).map(x=>x/255)})
   }catch{}
  }
  if(!shaded)for(const p of parts){
   const j=joint(p);
   const coords=p.verts.map(v=>{
      let q=p.joint?add(rot(sub(v,p.anchor),j[0],j[1],j[2]),p.anchor):v;
      let r=rot([q[0]+j[4],q[1]+j[3],q[2]],rx,ry+theta,rz);
      let proj=6/(6-r[2]);return {xy:[cx+(r[0]+dx)*scale*proj,cy-(r[1]+y)*scale*proj],p:r}
   });
   for(let fi=0;fi<p.faces.length;fi++){
    let face=p.faces[fi],vs=face.map(j=>coords[j]);const a=sub(vs[1].p,vs[0].p),b=sub(vs[2].p,vs[0].p),norm=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mag=Math.hypot(...norm)||1;
    const front=norm[2]<0?-1:1, nx=norm[0]*front/mag, ny=norm[1]*front/mag,nz=norm[2]*front/mag;
    const light=Math.max(0.,-.37*nx+.63*ny+.685*nz),base=p.colors[fi]||p.rgb,mat=p.material||{};
    const ambient=.39+Math.max(0,ny)*.09, NdotH=.82*nz-.27*nx+.45*ny;
    const highlight=(.04+(mat.metal||.08)*.13)*Math.pow(Math.max(0,NdotH),8+(1-(mat.roughness??.57))*10);
    const shade=ambient+light*.88, emission=(mat.emission||p.glow||0)*.25;
    let color=base.map((q,i)=>Math.round(clamp(Math.pow(Math.pow(q/255,2.2)*(shade+emission)+highlight*(i===2?.74:1),1/2.2)*248,0,255)));
    tile.push({z:vs.reduce((n,v)=>n+v.p[2],0)/vs.length,pts:vs.map(x=>x.xy),fill:'rgb('+color.join(',')+')'});
   }
  }
  tile.sort((a,b)=>a.z-b.z);g.lineWidth=.45;g.lineJoin='round';
  for(const f of tile){g.beginPath();g.moveTo(...f.pts[0]);for(const v of f.pts.slice(1))g.lineTo(...v);g.closePath();g.fillStyle=f.fill;g.fill();g.lineWidth=.42;g.strokeStyle=f.fill;g.stroke()}
  if(!isLow){
   for(let i=0;i<(m.motion==='flame'?11:7);i++){
    const u=i*2.3998- t*(i%4? .42: -.57),r=(.72+(i%5)*.076)*scale,z=Math.sin(u);
    if(z<-.1)continue;
    let x=cx+Math.cos(u)*r, y=cy+Math.sin(u*.67+i*.33)*r*.7;g.globalAlpha=.18+z*.47;g.fillStyle=i%3?hcol:'#fff5d7';g.beginPath();g.arc(x,y,.59+(i%4)*.41,0,TAU);g.fill();g.globalAlpha=1;
   }
  }
 }
 function loop(now){
   const inDialog=document.querySelector?.('dialog[open]');
   const active=[...sceneClips.values()].filter(s=>s.visible&&!document.hidden&&(!inDialog||inDialog.contains(s.canvas)));
   if(active.length&&now-last>(active.length>1?17.2:31.7)){
     last=now;const start=performance.now(), many=active.length>1;
     for(const s of active)s.parallel=many;
     for(let i=0;i<active.length;i++){
       const s=active[(cursor++)%active.length];paint(s,now);
       if(many&&performance.now()-start>=10.8)break;
     }
   }
   if(sceneClips.size&&!reduce())tick=requestAnimationFrame(loop);else tick=0;
 }
 const ro=new ResizeObserver(list=>{for(const {target} of list){
   const s=sceneClips.get(target);if(!s)continue;
   const rect=target.getBoundingClientRect(), dpr=Math.min(devicePixelRatio||1,1.8);s.w=rect.width;s.h=rect.height;
   target.width=Math.round(rect.width*dpr);target.height=Math.round(rect.height*dpr);s.g.setTransform(dpr,0,0,dpr,0,0);paint(s,performance.now())
 }});
 const io=new IntersectionObserver(xs=>{for(const x of xs){const s=sceneClips.get(x.target);if(s)s.visible=x.isIntersecting}});
 function mount(canvas,id){if(!canvas||!mesh(id)||sceneClips.has(canvas))return false;
  let g=canvas.getContext('2d',{alpha:true});if(!g)return false;
  sceneClips.set(canvas,{canvas,g,m:models[id],id,visible:true,begin:performance.now(),w:0,h:0});ro.observe(canvas);io.observe(canvas);
  if(!tick&&!reduce())tick=requestAnimationFrame(loop);return true;
 }
 function prune(){for(const [canvas] of sceneClips)if(!canvas.isConnected){ro.unobserve(canvas);io.unobserve(canvas);sceneClips.delete(canvas)}}
 window.MeshBook={models,has:id=>!!models[id]?.mesh?.length,mount,prune,gesture(canvas,kind,dir=1,design=null){const s=sceneClips.get(canvas);if(!s||reduce())return false;s.action={kind,dir:dir<0?-1:1,at:performance.now(),design};return true},setReduce(f){reduce=f;const t=performance.now();for(const s of sceneClips.values())paint(s,t);if(!tick&&!reduce()&&sceneClips.size)tick=requestAnimationFrame(loop)},renderer(){return window.FolioSurface?.isReady()?'WebGL2':window.FolioSurface?.software()?'Software 3D':'Canvas'},stats(id){return mesh(id)?.reduce((n,p)=>n+p.faces.length,0)??0}};
})();
