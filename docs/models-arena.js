'use strict';
/* Original practice spirits: geometry designed for this site, not adopted from a game. */
(()=>{
const arena=window.ARENA_ASSETS={}, T=Math.PI*2, sin=Math.sin, cos=Math.cos, list=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const E=(p,s,tint,joint,anchor,rz=0,sides=11,stacks=7)=>({kind:'ellipsoid',p,s,tint,joint,anchor,rz,sides,stacks});
const C=(p,s,tint,joint,anchor,rz=0,end=.52,sides=9)=>({kind:'taper',p,s,tint,joint,anchor,rz,end,sides});
const B=(p,s,tint,joint,anchor,rz=0)=>({kind:'box',p,s,tint,joint,anchor,rz});
const R=(points,width,tint,joint,anchor)=>({kind:'ribbon',points,width,tint,joint,anchor});
const add=(a,b)=>a.map((q,i)=>q+b[i]),sub=(a,b)=>a.map((q,i)=>q-b[i]),norm=(a)=>{let d=Math.hypot(...a)||1;return a.map(x=>x/d)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function tubing(path,r,ink,joint,anchor,sides=6){
 const V=[],F=[];
 for(let i=0;i<path.length;i++){
  const n=norm(sub(path[Math.min(i+1,path.length-1)],path[Math.max(0,i-1)])),u=norm(cross(n,Math.abs(n[2])>.89?[1,0,0]:[0,0,1])),w=cross(n,u),rr=typeof r==='function'?r(i/(path.length-1)):r;
  for(let k=0;k<sides;k++)V.push(add(path[i],u.map((x,j)=>rr*(x*cos(T*k/sides)+w[j]*sin(T*k/sides)))));
 }
 for(let i=0;i<path.length-1;i++)for(let j=0;j<sides;j++)F.push([i*sides+j,i*sides+(j+1)%sides,(i+1)*sides+(j+1)%sides,(i+1)*sides+j]);
 return {kind:'mesh',v:V,faces:F,tint:ink,joint,anchor}
}
{
 const core=[-.07,-.22,0],neck=[-.39,.03,0],root=[.35,-.46,.04],dark='#4a6468',fur='#6d8783',sand='#cad0a5',wave='#b0f4ed';
 const model=[
 E(core,[.49,.55,.39],fur,'core',core), E([-.2,-.29,.26],[.34,.42,.17],sand,'core',core,-.14),
 E([-.46,.28,.03],[.37,.31,.33],dark,'head',neck,.19),E([-.57,.18,.245],[.26,.16,.16],sand,'head',neck,.08),
 E([-.771,.224,.28],[.07,.042,.062],'#202c38','head',neck),E([-.47,.326,.336],[.055,.061,.029],'#122435','head',neck),E([-.481,.35,.359],[.018,.019,.009],'#efffe8','head',neck),
 E([-.605,.548,.018],[.1,.13,.083],fur,'head',neck,.27),E([-.269,.504,-.12],[.11,.12,.09],dark,'head',neck,-.2),
 E([-.31,-.7,.205],[.24,.11,.15],dark,'feet',core,.12),E([.062,-.71,.12],[.19,.098,.13],fur,'feet',core,-.07),
 tubing(list(19,i=>{let u=i/18;return [.32+(.56*sin(u*2.9)), -.44+.71*u-.28*sin(u*3.45),.035+.2*sin(u*2.46)]}),u=>.176*(1-u)+.022,'#557774','tail',root,8),
 E([.05,-.02,.358],[.198,.227,.106],'#434d59','stone',core,-.11,7,4),
 R([[.018,-.23,.455],[.128,-.073,.465],[.025,.021,.488],[-.078,.122,.43]],.026,wave,'stone',core)
 ];
 for(let i=0;i<6;i++)model.push(E([.12+(i%2)*.135,-.04-i*.084,.29],[.07,.042,.058],i%2?dark:'#90a08d','core',core,0,6,4));
 for(let i=0;i<4;i++)model.push(tubing([[-.659,.207-i*.022,.343],[-.778,.185-i*.035,.36],[-.906,.151-i*.046,.362]],.009,'#dee4b8','head',neck,4));
 arena['arena-otter']={mesh:model,color:'#5ec8d4',motion:'stalk',zoom:.92,pose:t=>[.13,.19+.25*sin(t*1.38),.04*sin(t*3),.02*sin(t*4)],articulate(t,j){switch(j){case 'tail':return [.15*sin(t*4.2),.19*sin(t*4),-.31*sin(t*3.4),0,0];case 'head':return [.05*sin(t*3.3),-.13*sin(t*2),.10*sin(t*3),.02*sin(t*3),0];case 'stone':return [0,0,.09*sin(t*2.8),.03*sin(t*2.8),0];default:return [0,0,.028*sin(t*4),.028*sin(t*4),0]}}};
}
{
 const teal='#4c8f75',jade='#719c67',ivory='#e7d6a0',leaf='#a9c884', gold='#f1d79b';
 const model=[E([0,-.05,.13],[.21,.24,.34],jade,'torso',[0,0,0]),E([-.045,.235,.281],[.16,.15,.188],teal,'head',[0,.15,.15],.11),C([-.175,.197,.36],[.057,.092,.075],gold,'head',[0,.15,.15],1.04,.05),E([-.132,.269,.426],[.039,.035,.019],'#102e35','head',[0,.15,.15]),E([-.145,.28,.444],[.011,.012,.009],'#fff2bb','head',[0,.15,.15])];
 for(const side of [-1,1]){
  const j=side===1?'port':'starboard',a=[side*.11,.04,.04];
  for(let i=0;i<5;i++){
   const w=.92-i*.091,x=side*(.15+i*.035),y=.11-i*.049,z=.13-i*.086;
   const v=[[x,y,z],[side*(.49+i*.039),y+.12,z+.086],[side*w,y+.227,z-.049],[side*(w-.11),y+.068,z-.176],[x+side*.16,y-.114,z-.12],[side*(.45+i*.036),y+.037,z-.068]];
   model.push({kind:'mesh',v,faces:[[0,1,5],[1,2,5],[2,3,5],[3,4,5],[4,0,5]],colors:[teal,i%2?jade:ivory,leaf,jade,teal],tint:jade,joint:j,anchor:a});
   model.push(tubing([v[0],v[1],v[2]],.013,gold,j,a,4));
  }
  model.push(tubing(list(13,i=>{let v=i/12;return[side*(.057+.309*v),-.17-.57*v,.24-.18*v+.12*sin(v*T)]}),v=>.024*(1-v)+.009,ivory,'tail',[.02,-.15,.17],5))
 }
 model.push(E([0,-.102,.389],[.083,.095,.042],'#ebc67b','torso',[0,0,0],0,7,5));
 arena['arena-kite']={mesh:model,color:'#a8d990',motion:'glide',zoom:1,pose:t=>[.30+.12*sin(t*2.2),-.29+.32*sin(t*1.8),.08*sin(t*2.6),.08+.11*sin(t*2.8)],articulate(t,j){if(j==='port'||j==='starboard')return [.10*sin(t*5.2),.05*sin(t*4), (j==='port'?1:-1)*(.09+.37*sin(t*5.4)),0,0];if(j==='tail')return [.21*sin(t*5.3),.22*sin(t*5.8),.19*sin(t*4.7),0,0];return [0,.085*sin(t*3.7),0,0,0]}};
}
{
 const ink='#623a3e',red='#944c46',edge='#f0a765',iris='#ffe9a3',orange='#e36e43',root=[0,-.26,0], center=[0,.04,0];
 const model=[E([0,.045,0],[.265,.415,.265],'#e48943','fire',center,0,10,6),E([0,.111,.09],[.15,.37,.13],iris,'fire',center,-.12,9,7)];
 for(let k=0;k<6;k++){
  const a=(k/6)*T, joint='shell'+k, v=[],faces=[], colors=[];
  const skin=(ang,r,y)=>[cos(ang)*r,y,sin(ang)*r];
  for(let u=0;u<7;u++)for(let j=0;j<5;j++){const f=u/6;v.push(skin(a+(j-2)*.198,.27+.38*sin(Math.PI*f*.94),-.44+.93*f+.04*cos((j-2)*1.1)))}
  for(let u=0;u<6;u++)for(let j=0;j<4;j++)if(!((u===3||u===4)&&(j===1||j===2))){faces.push([u*5+j,u*5+j+1,(u+1)*5+j+1,(u+1)*5+j]);colors.push(u<=1?ink:u>=5?orange:j===0||j===3?'#c16f53':red)}
  model.push({kind:'mesh',v,faces,tint:red,colors,joint,anchor:root});
  model.push(tubing([v[16],v[18],v[23],v[22],v[21],v[16]],.014,edge,joint,root,4));
  model.push(tubing(list(8,i=>skin(a-.39+.78*i/7,.379,.48+.04*cos((i/7-.5)*2.3))),.025,edge,joint,root,5));
  if(k%2===0)model.push(tubing(list(13,i=>skin(a+.2*sin(i/12*2.6),.31+.32*i/12,-.43-.37*i/12+.07*sin(i/12*T))),u=>.050-.031*u,ink,'root'+k,root,6));
 }
 model.push(tubing(list(21,i=>{let a=i/20*T;return [.113*cos(a),.52+.13*sin(a),.12]}),.031,edge,'handle',[0,.49,.12],6));
 for(let i=0;i<5;i++){const a=i*T/5;model.push(E([.18*cos(a),.49,.18*sin(a)],[.074,.24,.082],i===2?iris:orange,'fire',center,.2*sin(a),7,5));}
 arena['arena-lantern']={mesh:model,color:'#ef9c68',motion:'flame',zoom:.96,pose:t=>[.05,.38+t*.22,.055*sin(t*4.1),.01+.072*sin(t*2.8)],articulate(t,j){
  if(j==='fire')return [.08*sin(t*7),.15*sin(t*6),.19*sin(t*5.5),.094*sin(t*5.8),.05*sin(t*6.1)];
  if(j.startsWith('shell')){const i=+j.at(-1),a=i*T/6,en=.045+.060*sin(t*2.8-i*.3);return [en*sin(a),0,-en*cos(a),.021*sin(t*2.8-i*.24),0]}
  return [.11*sin(t*3),.06*sin(t*4),.13*sin(t*4.2),0,0]
 }};
}
})();
