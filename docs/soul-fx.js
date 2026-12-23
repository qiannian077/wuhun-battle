'use strict';
const motionSystem=matchMedia('(prefers-reduced-motion: reduce)');
const frac=(n)=>n-Math.floor(n), rseed=(n)=>frac(Math.sin(n*135.45+1.748)*9732.37);
const PI=Math.PI, TAU=PI*2, cl=(n,a,b)=>Math.min(b,Math.max(a,n));
function sparks(canvas,stage,tone,shade,onSize){
 const g=canvas.getContext('2d');if(!g)return null;
 let W=0,H=0,R=0,X=0,Y=0, raf=0, stopped=false, cursor=null,burst=[], t0=performance.now(), bloomAt=null, low=false;
 const points=[], bg=(i)=>[rseed(i-12),rseed(i+7),rseed(i*6+81),rseed(i*5+31)];
 const dust=Array.from({length:96},(_,i)=>bg(i)),streaks=Array.from({length:20},(_,i)=>bg(i+152));
 let step=0,mode='idle';
 function resize(){
   const rect=stage.getBoundingClientRect();W=rect.width;H=rect.height;
   const ratio=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);g.setTransform(ratio,0,0,ratio,0,0);
   X=W*.5;Y=H*.488;R=Math.min(H*.316,W*.35,200);
   for(let i=0;i<5;i++){let a=-PI*.5+i*TAU/5; points[i]=[X+Math.cos(a)*R,Y+Math.sin(a)*R]}
   onSize(points);if(low)paint(performance.now());
 }
 function line(ax,ay,bx,by,col,w,alpha=1){
  g.globalAlpha=alpha;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.stroke();g.globalAlpha=1;
 }
 function arc(x,y,r,a,b,col,w,alpha=1){
  if(r<=0)return;g.globalAlpha=alpha;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a,b);g.stroke();g.globalAlpha=1;
 }
 function spot(x,y,r,col,alpha=1){
  g.globalAlpha=alpha;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.globalAlpha=1;
 }
 const trailColor=tone, gold='#f3cb83';
 function emanate(x,y,count){
   if(low)return;
   const now=performance.now();
   for(let i=0;i<count;i++){const a=rseed(i*19+now)*TAU,s=25+rseed(i+17)*176;burst.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.53+rseed(i*42)*.64,at:now,rad:.95+rseed(i*8)*1.7,c:i%3!==0?tone:gold});}
 }
 function layers(t){
  g.save();
  // Ground: three ellipse planes and axial vanishing guides.
  for(let i=0;i<3;i++){
    g.beginPath();g.ellipse(X,H*.82+i*9,Math.min(W*.46,R*1.9)+i*22,15+i*9,0,0,TAU);g.strokeStyle=i===1?tone:gold;g.globalAlpha=.17-i*.036;g.lineWidth=.8;g.stroke();
  }
  g.restore();
  for(let i=0;i<13;i++){let d=(i-6)/6;line(X+R*.7*d,H*.75,X+W*.76*d,H, tone,.75,.11)}
  for(let i=0;i<5;i++){line(W*.11,H*.82+i*H*.046,W*.89,H*.82+i*H*.046,gold,.65,.09)}
  // Depth: drift goes diagonally; the embers in foreground move faster than stars.
  for(let i=0;i<dust.length;i++){
    const [ox,oy,z,p]=dust[i], a=i%12===0? .64:.17;
    const x=W*frac(ox+t*.007*(z+.2)),y=H*frac(1+oy-t*.015*(z+.2));
    if(i%12===0){line(x-3.3,y,x+3.3,y,tone,.7,a);line(x,y-3.7,x,y+3.7,gold,.8,a)}
    else spot(x,y,.42+z*1.4,i%3? trailColor:gold,a+.09*Math.sin(p*29+t));
  }
  const glow=g.createRadialGradient(X,Y-R*.15,10,X,Y-R*.15,R*1.96);glow.addColorStop(0,shade);glow.addColorStop(1,'transparent');g.globalAlpha=.28;g.fillStyle=glow;g.fillRect(0,0,W,H);g.globalAlpha=1;
 }
 function orbit(t,scale){
  const alpha=mode==='idle'?.30:mode==='reveal'?.26:.64;
  g.save();g.translate(X,Y);g.scale(scale,scale);g.translate(-X,-Y);
  arc(X,Y,R*1.33,0,TAU,tone,1,alpha*.29);
  arc(X,Y,R*1.21,0,TAU,gold,1,alpha*.54);
  arc(X,Y,R*.90,0,TAU,tone,.85,alpha*.26);
  const drift=t*.29;
  for(let j=0;j<6;j++){
   const a=drift+j*TAU/6;
   arc(X,Y,R*1.15,a,a+.53,tone,1.6,alpha*.67);arc(X,Y,R*1.07,a+.11,a+.71,gold,.9,alpha*.57);
  }
  for(let a=0;a<90;a++){
   let u=a*TAU/90+drift*.18, d=a%5===0?9:3;
   line(X+Math.cos(u)*(R*1.29-d),Y+Math.sin(u)*(R*1.29-d),X+Math.cos(u)*R*1.29,Y+Math.sin(u)*R*1.29,a%5===0?gold:tone,a%5===0?1.2:.75,alpha*.8);
  }
  for(let j=0;j<4;j++){
    let a=-drift*.71+j*PI/2,p=R*1.29;const px=X+p*Math.cos(a),py=Y+p*Math.sin(a);
    spot(px,py,2.3,gold,alpha);arc(px,py,5.2,0,TAU,tone,1,alpha);
  }
  if(mode==='trace'||mode==='bloom')for(let j=0;j<5;j++){
    const a=points[j], b=points[(j+1)%5];line(...a,...b,tone,.95,.17);
  }
  if(mode==='trace'||mode==='bloom'){
    const active=points[Math.min(4,step)];if(step<5){arc(...active,13+((t*26)%16),0,TAU,tone,.85,.32);arc(...active,18+((t*20)%12),0,TAU,gold,.55,.21)}
    for(let j=1;j<step;j++){
      const a=points[j-1],b=points[j];g.shadowBlur=15;g.shadowColor=tone;line(...a,...b,tone,3,.88);g.shadowBlur=0;line(...a,...b,'#fff5d8',1.08,.94);
      for(let z=0;z<4;z++){const m=frac(t*.9+z*.22);spot(a[0]+(b[0]-a[0])*m,a[1]+(b[1]-a[1])*m,1.6,gold,.91)}
    }
    if(cursor&&step>0&&step<5){let a=points[step-1];line(...a,...cursor,tone,2,.36);spot(...cursor,2.1,gold,.72)}
    if(step===5){
      const start=points[4],end=points[0];g.shadowBlur=24;g.shadowColor=tone;
      line(...start,...end,tone,3.3,.87);g.shadowBlur=0;
    }
  }
  g.restore();
 }
 function paint(now){
  if(stopped||W<=0)return;
  const t=low?2.8:(now-t0)/1000, dt=bloomAt===null?-1:(now-bloomAt)/1000;
  g.clearRect(0,0,W,H);
  layers(t);orbit(t, dt>=0&&dt<1.3?1+Math.sin(cl(dt,0,1)*PI)*.075:1);
  if(!low&&dt>=0&&dt<1.9){
   for(let i=0;i<4;i++){
    let q=cl((dt-i*.095)/.96,0,1), e=1-(1-q)**3;
    if(q>0&&q<1){
      g.shadowBlur=(1-q)*18;g.shadowColor=tone;arc(X,Y,R*(.88+.8*e),0,TAU,i===1?gold:tone,i===0?4:1.6,.64*(1-q));g.shadowBlur=0;
    }
   }
   for(let i=0;i<streaks.length;i++){
    const [z,w,v,u]=streaks[i],a=z*TAU,s=cl((dt-u*.15)/.94,0,1);
    if(s>0&&s<1){const start=R*.41+(R*1.27)*(1-(1-s)**3);let len=(9+v*55)*(1-s);line(X+Math.cos(a)*start,Y+Math.sin(a)*start,X+Math.cos(a)*(start+len),Y+Math.sin(a)*(start+len),w>.5?gold:tone,.9+v,.72*(1-s))}
   }
  }
  burst=burst.filter(p=>(now-p.at)/1000<p.life);
  for(const p of burst){let d=(now-p.at)/1000,fade=1-d/p.life;
   spot(p.x+p.vx*d,p.y+p.vy*d+31*d*d,p.rad*fade,p.c,fade*.92);
  }
 }
 function loop(now){paint(now);if(!stopped&&!low)raf=requestAnimationFrame(loop)}
 const ro=new ResizeObserver(resize);ro.observe(stage);resize();
 return {
   points, setMode(m){mode=m;if(low)paint(performance.now())}, setStep(s){step=s;if(low)paint(performance.now())},
   setCursor(point){cursor=point;if(low)paint(performance.now())},
   sparks(i){const p=points[i];if(p)emanate(...p,19)}, blast(){bloomAt=performance.now();emanate(X,Y,118);},
   low(v){low=v;cancelAnimationFrame(raf);if(v){cursor=null;burst=[];paint(performance.now())}else raf=requestAnimationFrame(loop)},
   stop(){stopped=true;cancelAnimationFrame(raf);ro.disconnect()}
 };
}
