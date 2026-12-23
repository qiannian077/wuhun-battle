'use strict';
/* One shared real-time WebGL surface: smooth corner normals, linear-light materials,
   depth-tested geometry, separate footprint shadow; no network textures required. */
window.FolioSurface=(()=>{
 const vertex=`#version 300 es
 precision highp float;precision highp int;
 layout(location=0) in vec3 point;layout(location=1) in vec3 normal;layout(location=2) in vec3 color;
 layout(location=3) in vec4 attr;
 uniform highp sampler2D joints;
 uniform mat3 root;
 uniform vec4 view;
 uniform vec3 offset;
 uniform vec2 shadow;
 uniform int mode;
 out vec3 vNormal;out vec3 vColor;out vec3 vPoint;out vec4 vMaterial;
 void main(){
  int j=int(attr.x+.5);vec4 a=texelFetch(joints,ivec2(0,j),0),b=texelFetch(joints,ivec2(1,j),0),c=texelFetch(joints,ivec2(2,j),0);
  vec3 p=root*vec3(dot(a.xyz,point)+a.w,dot(b.xyz,point)+b.w,dot(c.xyz,point)+c.w)+vec3(offset.xy,0.0);
  vNormal=root*vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal));
  vColor=color;vMaterial=attr;vPoint=p;
  if(mode==1){
   float h=max(0.,p.y-offset.z);
   p=vec3(p.x+.29*h+.126+shadow.x,offset.z,-.06+p.z*.59-.28*h+shadow.y);
  }
  float w=max(.25,1.-p.z/6.);
  float y=view.w;
  if(mode==1)y+=.111*p.z;
  gl_Position=vec4(p.x*view.x,p.y*view.y+y*w,-p.z*.07,w);
 }`;
 const fragment=`#version 300 es
 precision highp float;precision highp int;
 in vec3 vNormal;in vec3 vColor;in vec3 vPoint;in vec4 vMaterial;
 uniform int mode;
 uniform vec2 shadow;
 uniform vec3 tint;
 uniform float floorY;
 out vec4 outColor;
 void main(){
  if(mode==1){outColor=vec4(.022,.027,.032,.14);return;}
  vec3 v=normalize(vec3(0.,0.,6.)-vPoint);
  vec3 n=normalize(vNormal);
  if(dot(n,v)<0.) n=-n;
  vec3 key=normalize(vec3(-.45,.73,.75)),warm=normalize(vec3(.58,.64,-.68));
  vec3 h=normalize(key+v);
  float rough=clamp(vMaterial.y,.08,.93),metal=vMaterial.z,em=vMaterial.w;
  vec3 albedo=pow(max(vColor,vec3(.001)),vec3(2.2));
  float NdotL=max(0.,dot(n,key)),NdotV=max(.03,dot(n,v)),NdotH=max(0.,dot(n,h)),VdotH=max(0.,dot(v,h));
  float al=max(.014,rough*rough),a2=al*al,den=NdotH*NdotH*(a2-1.)+1.;
  float D=a2/(3.14159*den*den+.0001),k=(rough+1.)*(rough+1.)*.125;
  float vis=(NdotL/(NdotL*(1.-k)+k))*(NdotV/(NdotV*(1.-k)+k));
  vec3 F0=mix(vec3(.043),albedo,metal),F=F0+(1.-F0)*pow(1.-VdotH,5.);
  vec3 spec=min(vec3(.7),D*vis*F/(4.*max(.08,NdotL)*NdotV+.0001))*NdotL;
  float env=clamp(n.y*.30+.60,.22,.85),rim=pow(1.-NdotV,2.6)*max(0.,dot(warm,n));
  float ao=mix(.60,1.,smoothstep(0.,.70,vPoint.y-floorY));
  vec3 bounce=mix(vec3(.13,.16,.19),vec3(.26,.33,.42),env);
  vec3 keyColor=vec3(1.17,.99,.81);
  vec3 ref=mix(vec3(.40,.52,.68),max(vec3(.12),tint),.58);
  vec3 color=albedo*(bounce*ao+NdotL*.76*keyColor*(1.-metal*.65))+spec*keyColor+ref*rim*.37+albedo*em*.72;
  color=color/(vec3(1.)+color*.38);
  outColor=vec4(pow(max(color,vec3(0.)),vec3(1./2.2)),1.);
 }`;
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm=a=>{let d=Math.hypot(...a)||1;return a.map(x=>x/d)},matNum=(n,b)=>Number.isFinite(n)?Math.max(0,Math.min(1,n)):b;
 function pack(mesh) {
  const data=[];
  let low=Infinity,up=-Infinity;
  for(const [pi,p] of mesh.entries()){
   const fn=p.faces.map(face=>norm(cross(sub(p.verts[face[1]],p.verts[face[0]]),sub(p.verts[face[2]],p.verts[face[0]]))));
   const rings=Array.from({length:p.verts.length},()=>[]);
   p.faces.forEach((f,i)=>f.forEach(v=>rings[v].push(i)));
   const smooth=p.material?.smooth!==false;
   const nn=(v,fi)=>{
    if(!smooth)return fn[fi];
    const a=fn[fi], sum=[0,0,0];
    for(const j of rings[v])if(dot(a,fn[j])>.66){sum[0]+=fn[j][0];sum[1]+=fn[j][1];sum[2]+=fn[j][2];}
    return norm(Math.hypot(...sum)>.1?sum:a)
   };
   const m=p.material||{},rough=matNum(m.roughness,.57),metal=matNum(m.metal,.10),em=matNum(m.emission,Number.isFinite(p.glow)?p.glow*.5:0);
   for(const [fi,f] of p.faces.entries()){
    const c=(p.colors[fi]||p.rgb).map(x=>x/255),a=f[0];
    for(let i=1;i<f.length-1;i++)for(const v of [a,f[i],f[i+1]]){
     const point=p.verts[v];low=Math.min(low,point[1]);up=Math.max(up,point[1]);data.push(...point,...nn(v,fi),...c,pi,rough,metal,em);
    }
   }
  }
  return {attributes:new Float32Array(data),low,up}
 }
 let canvas,gl,program,un,atlas,banned=false,error="";
 const cache=new Map();
 function init(){
  if(gl)return true;
  if(banned||typeof document?.createElement!=='function')return false;
  try{
   canvas=document.createElement('canvas');
   gl=canvas.getContext('webgl2',{alpha:true,antialias:true,depth:true,premultipliedAlpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});
   if(!gl){banned=true;error="WebGL2 unavailable";return false;}
   const shader=(k,s)=>{const sh=gl.createShader(k);gl.shaderSource(sh,s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh};
   program=gl.createProgram();const v=shader(gl.VERTEX_SHADER,vertex),f=shader(gl.FRAGMENT_SHADER,fragment);
   gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);
   if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.deleteShader(v);gl.deleteShader(f);
   const keys=['joints','root','view','offset','shadow','mode','tint','floorY'];
   un=Object.fromEntries(keys.map(k=>[k,gl.getUniformLocation(program,k)]));
   atlas=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,atlas);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   canvas.addEventListener('webglcontextlost',()=>{banned=true;gl=null;cache.clear()},{once:true});
   return true
  }catch(e){banned=true;gl=null;error=String(e.message||e);return false}
 }
 function material(mesh){
  if(cache.has(mesh))return cache.get(mesh);
  const d=pack(mesh),a=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(a);
  gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d.attributes,gl.STATIC_DRAW);
  for(let i=0;i<4;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i===3?4:3,gl.FLOAT,false,52,12*i)}
  const r={a,b,n:d.attributes.length/13,low:d.low,up:d.up,params:new Float32Array(mesh.length*12)};
  if(cache.size>=18){const [key,old]=cache.entries().next().value;gl.deleteBuffer(old.b);gl.deleteVertexArray(old.a);cache.delete(key);}
  cache.set(mesh,r);return r
 }
 let softCanvas,softG,lastSize='',frame,zbuf,shadowBuf,softLast=0;const limits=new Map();
 function software(s,{parts,moves,root,minY,dx,y,scale,tone}){
  if(typeof document?.createElement!=='function')return false;
  if(!softCanvas){softCanvas=document.createElement('canvas');softG=softCanvas.getContext('2d');}
  if(!softG)return false;
  const w=s.w,h=s.h,k=Math.min(s.parallel?.9:(s.w<235?1.25:1.1),330/Math.max(w,h)),W=Math.ceil(w*k),H=Math.ceil(h*k),N=W*H,size=W+'x'+H;
  if(W<5||H<5)return false;
  if(size!==lastSize){softCanvas.width=W;softCanvas.height=H;frame=softG.createImageData(W,H);zbuf=new Float32Array(N);shadowBuf=new Uint8Array(N);lastSize=size;}
  let job=limits.get(parts);
  if(!job){job=pack(parts);if(limits.size>=12)limits.delete(limits.keys().next().value);limits.set(parts,job);}
  const d=job.attributes, rgb=frame.data ;rgb.fill(0);zbuf.fill(-1e9);shadowBuf.fill(0);
  const verts=d.length/13;
  if(!job.changed||job.changed.length!==verts*9)job.changed=new Float32Array(verts*9);
  const v=job.changed, S=scale*k, A=W*.5,B=H*.525, floor=Number.isFinite(minY)?minY:Math.max(-1.2,Math.min(-.62,job.low-.012));
  const r0=root[0],r1=root[1],r2=root[2],r3=root[3],r4=root[4],r5=root[5],r6=root[6],r7=root[7],r8=root[8];
  for(let i=0,j=0;i<d.length;i+=13,j+=9){
   const x=d[i],y0=d[i+1],z=d[i+2],nx=d[i+3],ny=d[i+4],nz=d[i+5],m=moves[d[i+9]];
   const a=x*m[0]+y0*m[1]+z*m[2]+m[3],b=x*m[4]+y0*m[5]+z*m[6]+m[7],c=x*m[8]+y0*m[9]+z*m[10]+m[11];
   const X=r0*a+r3*b+r6*c+dx,Y=r1*a+r4*b+r7*c+y,Z=r2*a+r5*b+r8*c,P=6/(6-Z);
   v[j]=A+X*S*P;v[j+1]=B-Y*S*P;v[j+2]=Z;
   const height=Math.max(0,Y-floor),zSh=Z*.62-height*.17,Psh=6/(6-zSh);
   v[j+3]=A+(X+.25*height+.061)*S*Psh;v[j+4]=B-floor*S*Psh-zSh*H*.056;
   const na=nx*m[0]+ny*m[1]+nz*m[2],nb=nx*m[4]+ny*m[5]+nz*m[6],nc=nx*m[8]+ny*m[9]+nz*m[10];
   let xx=r0*na+r3*nb+r6*nc,yy=r1*na+r4*nb+r7*nc,zz=r2*na+r5*nb+r8*nc;
   if(zz<0){xx=-xx;yy=-yy;zz=-zz}
   const a0=Math.min(1,height*.95),key=Math.max(0,-.38*xx+.64*yy+.670*zz),half=Math.max(0,-.23*xx+.43*yy+.872*zz);
   const rim=(1-zz)*(1-zz)*Math.max(0,.45*xx+.70*yy),rough=d[i+10],metal=d[i+11],em=d[i+12];
   const gloss=(.09+.45*metal)*Math.pow(half,6+Math.max(0,1-rough)*29), ambient=.35+.13*Math.max(0,yy)+.095*a0-.032*metal;
   const kd=ambient+key*.91+em*.28;
   for(let tint=0;tint<3;tint++){
    const base=d[i+6+tint], lt=tint===0?.97:tint===1?1:.95;
    v[j+5+tint]=Math.min(255,(base*Math.sqrt(kd*lt)+gloss*(.40+.10*tint)+rim*.36*tone[tint])*250)
   }
  }
  function drawTri(offset,shade){
   for(let i=0;i<v.length;i+=27){
    const j=i+9,l=i+18,x0=v[i+offset],y0=v[i+offset+1],x1=v[j+offset],y1=v[j+offset+1],x2=v[l+offset],y2=v[l+offset+1];
    const ax=x1-x0,ay=y1-y0,bx=x2-x0,by=y2-y0,D=ax*by-ay*bx;
    if(Math.abs(D)<.035)continue;
    const xlo=Math.max(0,Math.floor(Math.min(x0,x1,x2))),xhi=Math.min(W-1,Math.ceil(Math.max(x0,x1,x2)));
    const ylo=Math.max(0,Math.floor(Math.min(y0,y1,y2))),yhi=Math.min(H-1,Math.ceil(Math.max(y0,y1,y2)));
    const uf=by/D,vf=-ay/D,uq=-bx/D,vq=ax/D,r0=shade?0:v[i+5],g0=shade?0:v[i+6],b0=shade?0:v[i+7],z0=v[i+2];
    for(let yy=ylo;yy<=yhi;yy++){
     let u=(xlo+.5-x0)*uf+(yy+.5-y0)*uq,e=(xlo+.5-x0)*vf+(yy+.5-y0)*vq,J=yy*W+xlo;
     for(let xx=xlo;xx<=xhi;xx++,u+=uf,e+=vf,J++)if(u>=-.0002&&e>=-.0002&&u+e<=1.0002){
      if(shade){shadowBuf[J]=1;continue;}
      const z=z0+u*(v[j+2]-z0)+e*(v[l+2]-z0);
      if(z<zbuf[J])continue;
      zbuf[J]=z;const idx=J*4;
      rgb[idx]=r0+u*(v[j+5]-r0)+e*(v[l+5]-r0);rgb[idx+1]=g0+u*(v[j+6]-g0)+e*(v[l+6]-g0);rgb[idx+2]=b0+u*(v[j+7]-b0)+e*(v[l+7]-b0);rgb[idx+3]=255
     }
    }
   }
  }
  const time=performance.now();
  drawTri(3,true);drawTri(0,false);
  for(let j=W;j<N-W;j++)if(!rgb[j*4+3]){
   const cov=shadowBuf[j]*4+shadowBuf[j-W]+shadowBuf[j+W]+shadowBuf[j-1]+shadowBuf[j+1];
   if(cov){rgb[j*4]=10;rgb[j*4+1]=17;rgb[j*4+2]=20;rgb[j*4+3]=cov*14}
  }
  softG.putImageData(frame,0,0);s.g.drawImage(softCanvas,0,0,s.w,s.h);
  softLast=performance.now()-time;return true
 }
 function draw(s,params){
  if(!init())return software(s,params);
  const {parts,moves,root,minY,dx,y,scale,tone}=params;
  const {w,h,g}=s,W=s.canvas.width,H=s.canvas.height;
  if(!W||!H||parts.length>gl.getParameter(gl.MAX_TEXTURE_SIZE))return false;
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  gl.viewport(0,0,W,H);
  const r=material(parts);gl.bindVertexArray(r.a);gl.useProgram(program);
  for(let i=0;i<moves.length;i++)r.params.set(moves[i],i*12);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,atlas);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,3,moves.length,0,gl.RGBA,gl.FLOAT,r.params);
  gl.uniform1i(un.joints,0);gl.uniformMatrix3fv(un.root,false,root);
  const floor=Number.isFinite(minY)?minY:Math.max(-1.2,Math.min(-.62,r.low-.012));
  gl.uniform4f(un.view,scale*2/w,scale*2/h,0,-.05);
  gl.uniform3f(un.offset,dx,y,floor);gl.uniform1f(un.floorY,floor);gl.uniform3fv(un.tint,tone);
  gl.clearColor(0,0,0,0);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  // Render a moving footprint rather than a static glow circle below the mesh.
  gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.enable(gl.BLEND);
  gl.blendEquation(gl.MAX);gl.blendFunc(gl.ONE,gl.ONE);
  gl.uniform1i(un.mode,1);gl.uniform2f(un.shadow,0,0);
  gl.drawArrays(gl.TRIANGLES,0,r.n);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);gl.disable(gl.BLEND);
  gl.uniform1i(un.mode,0);gl.drawArrays(gl.TRIANGLES,0,r.n);
  g.drawImage(canvas,0,0,w,h);return true
 }
 return {draw,isReady:()=>!!gl,software:()=>!!softG,softCost:()=>softLast,error:()=>error}
})();
