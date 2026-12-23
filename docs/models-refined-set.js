/* Long-tail study, original procedural models (fan interpretation, not official assets).
 * Y up, Z forward. Visible sculpted contours at 87px, with tailored action loops.
 * Shared anatomy utilities do not share the finished mesh, silhouette, or animation.
 */
(() => {
'use strict';
const S=window.REFINED_SET=Object.create(null), {sin,cos,hypot,PI}=Math, T=PI*2;
const oatmeal='#e7d6b3', engraved='#48657b', frost='#e4f9ff', air='#75ccd8', jade='#70d69a';
const mirror=f=>{f(-1,'L');f(1,'R')};
const seq=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const vAdd=(a,b)=>a.map((x,i)=>x+b[i]), vSub=(a,b)=>a.map((x,i)=>x-b[i]), scale=(a,k)=>a.map(x=>x*k);
const normal=(a)=>scale(a,1/(hypot(...a)||1)),cross=([x,y,z],[X,Y,Z])=>[y*Z-z*Y,z*X-x*Z,x*Y-y*X];
const vMix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
function create(id,{motion,color,yaw,zoom=1,pose,articulate},fn){
 const model=S[id]={mesh:[],meshLite:[],joints:{},motion,color,yaw,zoom,pose,articulate};const pivots={};let lite=false;
 const part=(key,pivot,rx,ry,rz,dy=0)=>{pivots[key]=pivot;model.joints[key]=[rx,ry,rz,dy];return key};
 const put=(src,joint)=>(lite?model.meshLite:model.mesh).push({...src,joint,anchor:pivots[joint]||[0,0,0]});
 const oval=(c,p,s,j,rz=0,ry=0,high=0)=>{const r=Math.max(...s);put({kind:'ellipsoid',p,s,rz,ry,tint:c,sides:lite?(r<.17?6:8):high?12:r<.055?6:r<.18?8:10,stacks:lite?(r<.2?4:5):high?8:r<.055?4:r<.18?5:7},j)};
 const block=(c,p,s,j,rz=0,ry=0)=>put({kind:'box',p,s,rz,ry,tint:c},j);
 const ring=(c,p,s,w,j,rx=0,ry=0,rz=0)=>put({kind:'ring',p,s,width:w,sides:lite?12:18,tint:c,rz,ry,rx},j);
 const skin=(v,faces,colors,j)=>put({kind:'mesh',v,faces,colors,tint:colors[0]},j);
 const gem=(c,p,w,h,j)=>{const [x,y,z]=p;skin([[x,y+h,z],[x+w,y,z],[x,y-h,z],[x-w,y,z],[x,y,z+w*.68],[x,y,z-w*.68]],[[0,1,4],[1,2,4],[2,3,4],[3,0,4],[1,0,5],[2,1,5],[3,2,5],[0,3,5]],[c,c,c,frost,c,c,c,c],j)};
 // Surface of a transverse sweep: independent tangents and elliptical section axes.
 const sweep=(path,radii,j,material,sides=8,caps=true)=>{
   if(lite) sides=Math.max(5,Math.round(sides*.65));
   const verts=[],colors=[],faces=[];
   path.forEach((p,i)=>{
    const dir=normal(vSub(path[Math.min(path.length-1,i+1)],path[Math.max(i-1,0)]));
    const up=Math.abs(dir[2])>.92?[0,1,0]:[0,0,1];
    const lateral=normal(cross(dir,up)),depth=normal(cross(lateral,dir));
    const radius=Array.isArray(radii[i])?radii[i]:[radii[i],radii[i]];
    for(let k=0;k<sides;k++){
      const a=k*T/sides,q=vAdd(p,vAdd(scale(lateral,cos(a)*radius[0]),scale(depth,sin(a)*radius[1])));verts.push(q);
      if(i){const lo=i*sides+k,hi=i*sides+(k+1)%sides;faces.push([lo-sides,hi-sides,hi,lo]);colors.push(typeof material==='string'?material:material(i,k,sides))}
    }
   });
   if(caps){faces.push(Array.from({length:sides},(_,i)=>i).reverse(),Array.from({length:sides},(_,i)=>verts.length-sides+i));colors.push(colors[0],colors.at(-1))}
   skin(verts,faces,colors,j);
 };
 const branch=(c,A,B,w,d,j,end=.02)=>sweep([A,B],[[w,d],[end,end*.82]],j,c,w<.048?6:8);
 const stroke=(c,points,r,j)=>sweep(points,points.map((_,i)=>i===0||i===points.length-1?r*.66:r),j,c,5);
 const bead=(c,p,r,j)=>oval(c,p,[r,r,r],j);
 const eye=(x,y,z,w,iris,j,angle=0)=>{
   oval('#253046',[x,y,z],[w*1.03,w*.78,w*.34],j,angle);
   oval(iris,[x,y,z+w*.30],[w*.76,w*.56,w*.23],j,angle);
   oval('#0d263f',[x+w*.079,y,z+w*.50],[w*.30,w*.49,w*.18],j,angle);
   bead('#fdfcde',[x-w*.171,y+w*.191,z+w*.612],w*.139,j)
 };
 const shutter=(c,p,a,w,h,d,j,tint=frost)=>{
   const [x,y,z]=p, v=[[-w,-h,0],[w*.69,-h,0],[w,h*.39,0],[w*.31,h,0],[-w*.63,h*.82,0],[-w*.36,.04,d], [w*.48,.08,d*.83]];
   skin(v.map(([u,v,z0])=>[x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a),z+z0]),[[0,1,6,5],[1,2,6],[2,3,6],[3,4,5,6],[4,0,5]], [c,c,tint,c,c],j)
 };
 const helpers={part,oval,ring,block,gem,sweep,branch,stroke,bead,eye,skin,shutter};
 fn(helpers);lite=true;fn(helpers);
}
const beat=(t,s,k)=>Math.sin(t*s+k),puff=(x)=>Math.max(0,x)**3;
function stride(t,k,side=0){return beat(t,5.2,k+side)}


create('mammoth',{motion:'stomp',color:'#abcdec',yaw:-.15,zoom:.96,
 pose:t=>[.055+.038*beat(t,2.6,0),-.235+.31*beat(t,1.07,-.3),-.014*beat(t,4.7,0),.033*puff(beat(t,4.7,0))],
 articulate:(t,k,i)=>k.startsWith('step')?[.04,0,.154*stride(t,i,0),.041*puff(stride(t,i,1)),0]:k==='trunk'?[.24*beat(t,2.2,.4),.39*beat(t,2.2,-.73),.092*beat(t,3,.2),.027*beat(t,2.2,0),0]:k==='head'?[.117*beat(t,4.7,1),.071*beat(t,1.9,0),-.047*beat(t,4.7,0),0,0]:null
},({part,oval,gem,sweep,branch,stroke,bead,eye,shutter})=>{
  const torso=part('torso',[-.24,.027,-.081],.076,.087,.039,.021);
  // High shoulder, neck ruff, domed head, full four-legged volume.
  oval('#526c87',[-.22,.098,-.116],[.581,.445,.337],torso,-.049,0,1);
  oval('#668b9f',[-.035,.224,-.039],[.324,.401,.332],torso,-.283,0,1);
  seq(12,i=>{
   const x=-.683+(i%6)*.161,y=.28-Math.floor(i/6)*.251+.04*sin(i),z=.155+.074*sin((i%6)*.5);
   branch(i%3===2?'#9cbcd5':'#627e98',[x,y+.11,z],[x-.05,y-.158,z+.023],.088,.044,torso);
  });
  seq(4,i=>{
   const x=[-.593,-.102,-.49,.142][i],z=i%2?.133:-.297;
   const k=part('step'+i,[x,-.061,z],.088,.04,(i%2?-.166:.14),.021);
   sweep([[x,-.069,z],[x-.036,-.28,z],[x+.014,-.565,z],[x+.042,-.702,z]],[[.18,.148],[.159,.136],[.116,.116],[.136,.132]],k,(u,n)=>n%4!==2?'#597e9a':'#a0becd');
   oval('#4f667f',[x+.041,-.693,z+.014],[.15,.077,.136],k,.069);
   seq(3,m=>bead(oatmeal,[x+.079+m*.049-.052,-.704,z+.126],.025,k));
  });
  const head=part('head',[.116,.097,.058],.108,.137,.047,.022);
  oval('#779ab4',[.262,.313,.163],[.322,.331,.29],head,.016,0,1);
  oval('#a0bccd',[.321,.17,.293],[.215,.188,.168],head,-.387);
  mirror((s,K)=>{
   const k=part('ear'+K,[.29+s*.187,.359,.121],.19,.19*s,.185*s,.014);
   sweep([[.284+s*.137,.364,.102],[.326+s*.272,.254,.123],[.307+s*.35,.09,.106],[.295+s*.22,-.018,.113]],[[.123,.066],[.13,.066],[.098,.063],[.005,.005]],k,(i,n)=>n%2?'#739ab1':'#9fc8d5');
   eye(s*.142+.352,.294+.035*s,.418,.057,'#385f91',head,s*.181);
   const q=s===1?1:0;
   const x=.248+.266*q,z=.305-.229*q;
   sweep([[x,.119,z],[x+.039,-.052,z+.1],[x+.17,-.138,z+.213],[x+.309,-.074,z+.217],[x+.404,.063,z+.187],[x+.458,.242,z+.161]],[[.074,.073],[.086,.079],[.071,.066],[.05,.046],[.028,.028],[.004,.004]],head,(i,n)=>n%3?oatmeal:'#ffefd5',9);
  });
  for(let i=0;i<7;i++){
   const x=.133+i*.065,y=.565-.114*Math.abs((i-3)/3),z=.318+.073*sin(i*.49);
   shutter(i%2?'#81caef':'#bdddfa',[x,y,z],.97-i*.256,.05,.093,.061,head);
   gem(i%2?'#6fb2dd':frost,[x,y+.018,z+.066],.028,.05,head);
  }
  const tr=part('trunk',[.434,.189,.422],.24,.34,-.185,.019);
  const p=[[.432,.192,.397],[.499,.034,.472],[.506,-.139,.527],[.531,-.354,.551],[.639,-.481,.579],[.755,-.493,.564],[.811,-.37,.527]];
  sweep(p,[.117,.11,.098,.082,.065,.06,.063],tr,(i,n)=>n%4===1?'#b1cdeb':'#739ab9',10);
  for(let i=1;i<=4;i++){
    const [x,y,z]=p[i];
    stroke('#4d7397',[[x-.062,y+.023,z+.047],[x-.009,y+.036,z+.102],[x+.063,y+.005,z+.046]],.015,tr);
  }
  oval('#435571',p.at(-1),[.056,.043,.064],tr,-.24);
});
create('white-drake',{motion:'stomp',color:'#d3edf9',yaw:-.31,zoom:.92,
 pose:t=>[.078,-.137+.294*beat(t,1.14,.85),-.022*beat(t,4.8,0),.03*puff(beat(t,4.8,0))],
 articulate:(t,k,i)=>k.startsWith('step')?[.08*stride(t,i),0,.198*stride(t,i,1),.033*puff(stride(t,i,1.6)),0]:k==='tail'?[.132*beat(t,2.3,0),.274*beat(t,2.3,1),.172*beat(t,2.3,-.7),.038*beat(t,2.3,.6),0]:k==='jaw'?[.05*beat(t,2.5,0),.063*beat(t,2.5,1),-.21*puff(beat(t,3.3,-.6)),0,0]:null
},({part,oval,gem,sweep,branch,stroke,bead,eye,shutter})=>{
 const j=part('carapace',[-.12,-.105,-.081],.05,.097,.043,.013);
 sweep([[-.613,-.071,-.12],[-.458,.028,-.094],[-.18,.077,-.015],[.137,.079,.013],[.416,.06,.036]],[[.16,.143],[.31,.242],[.36,.321],[.289,.254],[.173,.194]],j,(i,n)=>n>=5?'#aed1de':'#7797ad',12);
 for(let r=0;r<3;r++)for(let i=0;i<6-r;i++){
   const x=-.511+i*.172+r*.044,y=.309-.143*r+.041*sin(i*.72),z=.125+.1*r+.015*cos(i);
   shutter(r%2?'#b6d9e5':'#e1f2f5',[x,y,z],-.28+r*.305,.112,.113,.066-r*.008,j,'#a6c9d9');
   stroke('#6489a5',[[x-.06,y+.068,z+.033],[x-.032,y+.029,z+.071],[x+.039,y-.031,z+.041]],.0088,j);
 }
 seq(5,i=>{
  const x=-.506+i*.181,y=.317+.056*sin(i*.71);
  sweep([[x-.096,y,-.161],[x-.029,y+.122,-.137],[x-.134,y+.319-.04*i,-.104]],[[.102,.09],[.076,.063],[.008,.008]],j,(r,n)=>n%3?frost:'#95b7c7',6);
 });
 const tail=part('tail',[-.55,-.026,-.142],.115,.29,.229,.028);
 sweep([[-.479,.009,-.126],[-.72,.018,-.137],[-.899,.179,-.091],[-.966,.304,-.013],[-.925,.463,.024],[-.86,.527,.052]],[[.196,.151],[.134,.118],[.103,.091],[.078,.068],[.043,.042],[.004,.004]],tail,(i,n)=>n%3?'#9bbdcf':frost);
 for(let i=0;i<3;i++)shutter('#d9f1f4',[-.671-i*.098,.146+i*.119,.06],.4+i*.219,.091,.084,.048,tail);
 seq(4,i=>{
  const x=i>=2?.12:-.441,z=i%2?.159:-.196;
  const k=part('step'+i,[x,-.061,z],.069,.091,i%2?.173:-.16,.024);
  sweep([[x,-.07,z],[x-.009,-.252,z],[x-.058,-.412,z+.003],[x+.057,-.58,z+.058]],[[.137,.124],[.111,.093],[.08,.079],[.112,.117]],k,'#739caf',8);
  shutter('#c7e1ea',[x-.068,-.39,z+.086],.17,.105,.148,.048,k);
  seq(3,m=>branch('#e2eef1',[x+.024+m*.066,-.566,z+.136],[x+.101+m*.07,-.622,z+.164],.037,.03,k))
 });
 const h=part('head',[.319,.049,.098],.105,.136,.083,.017);
 sweep([[.302,.083,.003],[.503,.112,.044],[.653,.043,.096],[.839,.033,.117]],[[.183,.16],[.229,.232],[.14,.177],[.108,.145]],h,(i,n)=>n%2?'#92b6c4':'#bdd5dd',10);
 eye(.582,.144,.277,.062,'#8de1fa',h,-.309);
 shutter('#e7f2ec',[.528,.259,.215],.127,.127,.094,.069,h);
 branch(frost,[.741,.104,.118],[.823,.325,.173],.071,.079,h);
 branch('#c6dce2',[.418,.228,.005],[.316,.469,.179],.109,.063,h);
 for(let i=0;i<4;i++)branch(oatmeal,[.615+i*.061,-.019,.236],[.627+i*.061,-.099,.236],.026,.02,h);
 const jaw=part('jaw',[.459,.035,.083],.073,.04,.204,.011);
 sweep([[.459,-.02,.083],[.556,-.099,.111],[.722,-.086,.118],[.831,-.033,.12]],[[.101,.124],[.102,.142],[.067,.139],[.039,.104]],jaw,'#789aa9',8);
});


create('jade-snake',{motion:'coil',color:'#7cdb9e',yaw:-.23,zoom:.96,
 pose:t=>[.087,-.102+.328*beat(t,1.14,.53),-.057*beat(t,2.5,0),.028*beat(t,2.5,.41)],
 articulate:(t,k)=>k==='coil'?[.124*beat(t,2.4,0),.144*beat(t,2.4,1),.109*beat(t,2.4,-.7),0,0]:k==='head'?[.128*beat(t,2.4,-1.6),.19*beat(t,2.4,-.5),.111*beat(t,2.4,-1.74),.032*beat(t,2.4,-1.9),0]:k==='fork'?[.081*beat(t,10,1),.087*beat(t,10,0),.27*beat(t,15,-1),0,.072*puff(beat(t,2.72,.38))]:null
},({part,oval,sweep,branch,stroke,bead,eye,shutter})=>{
 const c=part('coil',[.09,-.135,.038],.127,-.147,.189,.02);
 // Two overlapping coils; with belly scutes tracking the curve instead of spheres stacked end-to-end.
 const p=[[-.846,-.279,-.095],[-.677,-.522,-.23],[-.411,-.655,-.261],[-.036,-.701,-.19],[.393,-.677,-.058],[.67,-.54,.104],[.711,-.31,.191],[.507,-.183,.247],[.118,-.178,.279],[-.265,-.249,.238],[-.492,-.149,.154],[-.519,.137,.116],[-.341,.352,.158],[-.119,.526,.224],[.205,.506,.232]];
 const r=[.016,.047,.066,.076,.101,.112,.124,.139,.146,.15,.155,.148,.124,.121,.135];
 const skin=(i,n)=>n>3&&n<=6?['#bccf82','#d9e69b'][i%2]:n%3===2?'#378065':'#58ae79';
 sweep(p,r,c,skin,12);
 p.slice(2,-1).forEach(([x,y,z],i)=>{
  const d=r[i+2];
  shutter(i%2?'#72bc65':'#87d481',[x,y+d*.19,z+d*.79],.64*i,.068,.042,.037,c,'#bcebad');
  for(let j=-1;j<=1;j+=2)stroke('#32766a',[[x+j*.036,y-d*.51,z+d*.82],[x+j*.052,y-d*.568,z+d*.64]],.014,c);
 });
 const t=part('tail',[-.615,-.53,-.197],.137,.29,.217,.024);
 sweep([[-.701,-.566,-.23],[-.742,-.465,-.193],[-.853,-.351,-.155],[-.878,-.188,-.124],[-.783,-.083,-.069]],[.069,.05,.047,.029,.004],t,'#4a9a69',9);
 const h=part('head',[.09,.509,.231],.123,.18,.105,.025);
 sweep([[.064,.505,.199],[.23,.519,.247],[.429,.549,.297],[.62,.525,.312],[.708,.493,.297]],[[.108,.114],[.163,.159],[.163,.18],[.093,.14],[.068,.08]],h,(i,n)=>n%3?'#67ba6a':'#96cd81',12);
 sweep([[.288,.444,.223],[.493,.407,.318],[.658,.44,.354]],[[.076,.11],[.06,.124],[.018,.057]],h,'#cbe5a6',10);
 shutter('#71be78',[.373,.604,.382],-.254,.125,.047,.056,h,'#c1e19a');
 eye(.407,.541,.452,.068,'#f4d375',h,.16);
 stroke('#465655',[[.421,.457,.459],[.565,.465,.446],[.676,.478,.388]],.017,h);
 bead('#1e584d',[.658,.507,.405],.017,h);bead(oatmeal,[.19,.583,.332],.026,h);
 const f=part('fork',[.659,.463,.331],.094,.117,.266,.026);
 stroke('#e56c89',[[.666,.464,.314],[.756,.43,.368],[.831,.433,.387]],.017,f);
 stroke('#ff88a5',[[.82,.437,.387],[.873,.485,.385],[.925,.49,.397]],.014,f);
 stroke('#ff88a5',[[.825,.435,.384],[.881,.404,.387],[.934,.408,.405]],.014,f);
});
create('rhino',{motion:'stomp',color:'#b4cad6',yaw:-.19,zoom:.95,
 pose:t=>[.074,-.189+.334*beat(t,1.19,.82),-.024*puff(beat(t,5,0)),.045*puff(beat(t,5,.1))],
 articulate:(t,k,i)=>k.startsWith('leg')?[.05*beat(t,5,i),.017,.176*beat(t,5,i),.056*puff(beat(t,5,i+.9)),0]:k==='head'?[.062*beat(t,5,.28),.093*beat(t,2.1,-.4),-.17*puff(beat(t,2.35,1)),0,0]:k==='tail'?[.101*beat(t,5,.53),.26*beat(t,4.35,-1.1),.256*beat(t,4.35,.19),.025*beat(t,4.35,1.1),0]:null
},({part,oval,block,sweep,branch,stroke,bead,eye,shutter})=>{
 const j=part('armor',[-.069,-.02,-.106],.043,.138,.039,.019);
 sweep([[-.689,-.003,-.116],[-.463,.053,-.163],[-.193,.028,-.128],[.171,.066,-.043],[.405,.089,.008]],[[.21,.223],[.391,.327],[.403,.378],[.354,.326],[.203,.231]],j,(i,n)=>n%4?'#7294a5':'#425978',14);
 // Curved laminated plates, pitted dark seams and a separately lifted pauldron.
 for(let i=0;i<4;i++){
  const x=-.49+i*.204,y=.144+(i<2?.025:.056);
  const h=i===3?part('pauldron',[.149,.058,.103],.116,.22,.127,.024):j;
  shutter(i%2?'#9bb5c3':'#bad2d6',[x,y,.136],.32-.137*i,.161,.225,.144,h,'#e2ece8');
  shutter('#7090a7',[x-.028,y-.258,.117],.18-.1*i,.103,.081,.072,h);
  stroke('#425978',[[x-.146,y+.117,.153],[x-.106,y+.021,.273],[x-.073,y-.134,.212]],.022,h);
  for(let u=0;u<2;u++)bead(u?'#314f6f':'#698b9b',[x+.048-u*.071,y-.115,.263],.021,h);
 }
 seq(4,i=>{
  const x=[-.504,-.448,.232,.281][i],z=i%2?.177:-.266;
  const l=part('leg'+i,[x,-.159,z],.121,.078,i%2?-.166:.152,.026)
  sweep([[x,-.119,z],[x-.046,-.35,z],[x-.003,-.55,z],[x+.052,-.665,z+.012]],[[.164,.156],[.132,.125],[.104,.118],[.138,.14]],l,'#63849a',8);
  shutter('#9fb7c1',[x-.026,-.343,z+.143],.169,.105,.108,.063,l);
  oval('#435e76',[x+.056,-.635,z+.038],[.163,.083,.164],l);
  seq(3,n=>bead('#a6b9c1',[x-.036+n*.071,-.659,z+.174],.038,l));
 });
 const h=part('head',[.242,.174,.062],.148,.138,-.17,.022);
 sweep([[.263,.072,.077],[.457,-.022,.104],[.649,-.122,.159],[.839,-.159,.17]],[[.236,.218],[.262,.271],[.155,.219],[.14,.178]],h,(i,n)=>n%3?'#668b9e':'#a6bdc8',11);
 oval('#809fab',[.759,-.179,.178],[.189,.126,.198],h,-.218);
 eye(.514,-.006,.356,.066,'#d7b36c',h,-.28);
 stroke('#466174',[[.431,.05,.335],[.504,.055,.403],[.59,.018,.334]],.039,h);
 for(const z of [.096,.241])branch('#89a6bc',[.325,.215,z],[.239,.434,z-.043],.089,.047,h);
 // The bowed horn and rear nub keep distinctive rhino proportions and carved growth rings.
 sweep([[.676,-.031,.148],[.747,.163,.16],[.779,.369,.169],[.739,.512,.138]],[[.132,.109],[.095,.091],[.038,.042],[.003,.003]],h,(i,k)=>i===1?'#e4d9ba':k%3?'#d6c9ae':'#f2e5c7',12);
 sweep([[.529,.107,.113],[.563,.288,.105],[.545,.407,.09]],[[.087,.093],[.044,.052],[.004,.004]],h,oatmeal,9);
 oval('#3c5b65',[.855,-.169,.35],[.044,.027,.02],h,-.279);
 const tail=part('tail',[-.586,.128,-.186],.109,.233,.242,.023);
 stroke('#759098',[[-.586,.128,-.193],[-.762,.077,-.198],[-.86,-.13,-.166],[-.881,-.295,-.101]],.052,tail);oval('#4c6c88',[-.886,-.286,-.098],[.062,.09,.047],tail,-.09);
});


create('blood-puffer',{motion:'hover',color:'#ffa7a0',yaw:-.321,zoom:.92,
 pose:t=>[.066,-.291+.28*beat(t,1.7,-.6),.073*beat(t,2.2,1),.061*beat(t,2.2,-.12)],
 articulate:(t,k,i)=>{
  if(k.startsWith('spine')){
   const expand=puff(beat(t,1.9,.52)), len=parseInt(k.slice(5),10);
   return [.207*expand*cos(len*.83),.145*expand*sin(len*.62),len%2?-.253*expand:.25*expand,-.016+.029*expand,0]
  }
  if(k==='tail')return [.235*beat(t,6.8,0),.24*beat(t,5.7,.63),.181*beat(t,5.7,0),0,0];
  if(k==='gill')return [.117*beat(t,7,1),.127*beat(t,7,.46),.218*beat(t,7,0),0,0];
  if(k==='jaw')return [.117*beat(t,2,0),0,.081*puff(beat(t,2,0)),.037*beat(t,2.2,0),0];return null
 }
},({part,oval,gem,sweep,branch,stroke,bead,eye,shutter})=>{
 const j=part('body',[.019,.028,.019],.074,.179,.061,.061);
 // Matched belly and vermilion carapace with individually anchored bristles.
 const path=[[-.5,.046,-.045],[-.36,.032,.008],[-.096,.047,.087],[.146,.074,.105],[.42,.099,.096],[.533,.11,.091]];
 sweep(path,[[.127,.129],[.32,.291],[.435,.36],[.419,.373],[.303,.29],[.108,.118]],j,(i,n)=>n<4||n>12?(n%3?'#e7ab77':'#f9cf9e'):n%2?'#bb4f59':'#dc6469',16);
 for(let n=0;n<12;n++){
  const a=n*T/12,x=.012+.418*sin(a),y=.063+.389*cos(a),z=.109+.167*cos(a*.88),h=.157+.194*sin(n*.909)**2;
  const k=part('spine'+n,[x,y,z],.139,.133,n%2?.176:-.181,.011);
  const start=[x,y,z],tip=[x+h*sin(a),y+h*cos(a),z-.087+.1*sin(a*1.77)];
  stroke('#f09b8c',[[x*.92,.055+(y-.055)*.91,z+.034],[x,y,z+.098],[x*1.077,.058+(y-.058)*1.063,z+.066]],.024,j);
  sweep([start,vMix(start,tip,.49),tip],[[.075,.069],[.043,.042],[.003,.003]],k,(i,n)=>i===1?'#a54c63':oatmeal,7);
 }
 for(let i=0;i<7;i++){
  const x=-.347+i*.091,y=.152+.112*sin(i*1.21),z=.386+.082*sin(i*.64);
  shutter(i%3?'#bd4f65':'#e98283',[x,y,z],.21+.224*sin(i),.036,.028,.033,j,'#f2828c');
 }
 eye(.29,.231,.366,.099,'#6fc0c3',j,-.337);
 stroke('#9c3f56',[[.164,.328,.334],[.266,.344,.409],[.362,.303,.381],[.413,.232,.331]],.028,j);
 const a=part('jaw',[.46,.096,.151],.07,.079,.139,.018);
 oval('#dd807d',[.525,.113,.165],[.123,.073,.104],a,-.16);oval('#9d3f56',[.564,.071,.179],[.097,.043,.097],a);
 const f=part('gill',[.029,-.065,.38],.274,.229,.298,.021);
 for(let i=0;i<3;i++)branch(i%2?'#e28e73':'#ffc483',[.058,-.058-i*.026,.401],[-.216+i*.041,-.224-i*.058,.461],.064,.044,f);
 stroke('#894454',[[-.028,.102,.426],[-.072,.042,.468],[-.06,-.055,.464]],.021,j);
 const tail=part('tail',[-.43,.032,-.021],.245,.214,.252,.02);
 mirror((s)=>sweep([[-.4,.041,.025],[-.629,.041+s*.153,-.058],[-.85,.019+s*.25,-.083],[-.907,.021+s*.319,-.093]],[[.10,.054],[.12,.056],[.053,.02],[.008,.008]],tail,(i,n)=>n%2?'#f2a877':'#d86775',8));
 for(let i=0;i<3;i++)bead(air,[.729+.093*sin(i*1.1),.231+i*.105,.081-.07*i],.025+.009*i,a);
});
create('skeleton',{motion:'blink',color:'#e0e2c5',yaw:-.19,zoom:.95,
 pose:t=>[.078,.057+.32*beat(t,1.18,.79),.044*beat(t,2.13,.31),.047*beat(t,2.13,.65)],
 articulate:(t,k,i)=>k==='jaw'?[.313*puff(beat(t,3.7,.1)),.023*beat(t,3.7,.6),.064*beat(t,3.7,-.54),-.043*puff(beat(t,3.7,.2)),0]:k.startsWith('fore')?[.169*beat(t,2.05,i),.185*beat(t,2.05,i+1),.213*beat(t,2.05,i*.8),.038*beat(t,2.05,i+1.5),0]:null
},({part,oval,gem,sweep,branch,stroke,bead,eye,shutter,skin})=>{
 const h=part('skull',[0,.327,.118],.118,.17,.093,.024);
 // Zygomatic arches and bone brow surround the recesses; face is linked to the neck vertebrae.
 oval('#d2bb9d',[0,.501,.121],[.331,.313,.283],h,0,0,1);
 mirror((s)=>{
  oval('#3a3143',[s*.134,.441,.349],[.107,.113,.055],h,-.111*s);
  oval('#49606b',[s*.128,.42,.381],[.069,.059,.045],h,-.102*s);
  bead('#bfead7',[s*.123,.42,.402],.037,h);
  stroke(oatmeal,[[s*.029,.50,.386],[s*.122,.542,.395],[s*.225,.514,.331],[s*.269,.411,.27],[s*.237,.332,.302],[s*.191,.31,.342]],.036,h);
 });
 oval('#292e3f',[0,.353,.373],[.056,.07,.039],h);
 oval('#e4cfaf',[0,.323,.314],[.176,.072,.101],h);
 seq(6,i=>oval(i%2?'#f0dcac':'#faf0ce',[-.121+i*.048,.285,.384+.02*sin(i*.61)],[.025,.052,.03],h));
 const jaw=part('jaw',[0,.337,.223],.253,-.122,.068,.031);
 mirror((s)=>sweep([[.228*s,.373,.222],[.206*s,.24,.261],[.158*s,.189,.329],[.055*s,.177,.356],[0,.179,.357]],[[.048,.04],[.059,.038],[.062,.036],[.057,.032],[.05,.025]],jaw,oatmeal,8));
 seq(5,i=>oval(oatmeal,[.049*(i-2),.217,.364],[.023,.038,.027],jaw));
 const body=part('cage',[0,-.247,-.06],.082,.146,.046,.026);
 seq(8,i=>oval(i%2?'#b99e82':'#f0dbb3',[.044*sin(i*.81),.208-i*.109,-.054],[.056,.055,.069],body));
 for(let r=0;r<5;r++)mirror((s,k)=>{
  const y=.091-r*.105,width=.249+.049*sin(r*.71),z=.116+.06*sin(r*.54);
  sweep([[.044*s,y,-.093],[width*s,y+.041,-.087],[width*1.101*s,y-.033,.034],[width*.81*s,y-.111,z],[.092*s,y-.148,z+.019]],[[.033,.03],[.033,.033],[.031,.029],[.029,.026],[.019,.018]],body,(u,n)=>n%3?'#ccb08b':'#f4e5bd',7)
 });
 mirror((s,k)=>{
  branch(oatmeal,[s*.041,.132,.088],[s*.354,.13,.011],.038,.035,body,.01);
  const arm=part('upper'+k,[s*.319,.116,-.018],.214,.141,.183*s,.037);
  const A=[s*.34,.122,.01],B=[s*.529,-.234,.02];
  bead('#bfa58c',A,.066,arm);stroke(oatmeal,[A,[s*.421,-.001,.016],B],.045,arm);bead('#e7d6bc',B,.066,arm);
  const f=part('fore'+k,B,.212,.162,.232*s,.036);
  for(let i=0;i<2;i++)stroke(i?'#dfc5a5':'#b8a088',[[s*(.517+.039*i),-.204,.033],[s*(.625+.032*i),-.375,.062],[s*(.751+.032*i),-.416,.072]],.034,f);
  for(let i=0;i<4;i++)branch(oatmeal,[s*(.741+i*.024),-.423+i*.022,.089],[s*(.832+i*.041),-.391+i*.032,.11],.029,.022,f);
  sweep([[0,-.572,-.044],[s*.183,-.596,-.037],[s*.255,-.675,.078],[s*.136,-.744,.135]],[[.055,.064],[.081,.051],[.076,.047],[.039,.043]],body,'#d4c0a1',8);
 });
 gem('#8edbb5',[0,-.281,.174],.077,.092,body);
 mirror((s,k)=>{
   const l=part('leg'+k,[.136*s,-.634,.08],.189,.116,.178*s,.028);
   stroke('#c6b295',[[s*.146,-.646,.08],[s*.227,-.776,.05],[s*.205,-.903,.106]],.041,l);
   for(let i=0;i<3;i++)branch(oatmeal,[s*(.202+.018*i),-.883,.117],[s*(.259+.027*i),-.928,.197],.026,.022,l);
 });
});


function canine(fn,{x=.15,y=.16,z=.16,s=1,d=1,j,skin='#962c42',muzzle='#f6ac65',iris='#ffdb87'}={}){
 const {oval,eye,sweep,stroke,branch,bead,shutter}=fn;
 const p=(X,Y,Z)=>[x+X*s*d,y+Y*s,z+Z*s];
 const sizes=(A,B,C)=>[A*s,B*s,C*s];
 oval(skin,p(.002,.031,-.003),sizes(.25,.29,.232),j,.08*d,0,1);
 mirror((k)=>{
   const a=k*d;
   const base=p(.117*a,.169,-.063),tip=p(.25*a,.532,-.051);
   sweep([base,p(.169*a,.261,-.048),tip],[[.105*s,.078*s],[.078*s,.069*s],[.005,.004]],j,(i,n)=>n%3?skin:muzzle,7);
   sweep([p(.13*a,.2,.006),p(.2*a,.368,-.008),p(.238*a,.497,-.049)],[[.058*s,.022*s],[.04*s,.018*s],[.004,.004]],j,muzzle,5);
   eye(...p(.131*a+.057,.086,.208),s*.061,iris,j,.44*k*d);
   stroke(skin,[p(.07+.081*a,.146,.235),p(.126+.059*a,.2,.232),p(.165+.082*a,.169,.208)],s*.025,j);
   for(let i=0;i<4;i++)branch(i%3===1?muzzle:skin,p(.143*a,.081-i*.068,.123),p((.312-.044*i)*a,.087-i*.126,.06),.081*s,.064*s,j,.008);
 });
 sweep([p(.117,-.037,.077),p(.264,-.041,.165),p(.373,-.011,.168),p(.416,.031,.151)],[[.113*s,.126*s],[.11*s,.108*s],[.078*s,.079*s],[.057*s,.067*s]],j,(i,n)=>n%3?muzzle:skin,10);
 oval('#352c41',p(.408,.03,.155),sizes(.065,.056,.076),j,-.129*d);
 stroke('#664255',[p(.145,-.109,.135),p(.306,-.099,.24),p(.418,-.031,.18)],s*.016,j);
}
create('fire-wolf',{motion:'flame',color:'#f7ac69',yaw:-.279,zoom:.89,
 pose:t=>[.058,-.159+.29*beat(t,1.35,1),.045*beat(t,3.8,.2),.031*puff(beat(t,4.5,1.2))],
 articulate:(t,k,i)=>k.startsWith('paw')?[.078*stride(t,i,0),.048*stride(t,i,.18),.195*stride(t,i,1),.059*puff(stride(t,i,.81)),0]:k==='tail'?[.167*beat(t,4.35,0),.241*beat(t,4.35,1.1),-.189*beat(t,4.35,.75),.023*beat(t,4.35,-1),0]:k==='jaw'?[.12*beat(t,2.79,0),.02, -.235*puff(beat(t,2.79,.1)),0,0]:null
},fn=>{
 const {part,oval,gem,sweep,branch,stroke,bead,eye,shutter}=fn;
 const b=part('coat',[-.225,-.145,-.106],.078,.123,-.038,.019);
 const flare=part('embers',[0,.221,-.12],.129,.181,.135,.03);
 sweep([[-.649,-.068,-.149],[-.436,-.069,-.101],[-.123,.002,-.079],[.132,.122,.044],[.315,.27,.125]],[[.124,.124],[.207,.171],[.244,.209],[.206,.173],[.108,.131]],b,(u,n)=>n>3&&n<8?'#db823f':'#a2444e',12);
 seq(4,i=>{
  const x=[-.464,-.544,.223,.274][i],z=i%2?.122:-.204,a=part('paw'+i,[x,-.073,z],.101,.039,i%2?.182:-.184,.026);
  const p=[[x,-.073,z],[x+(.075*(i>=2?1:-1)),-.332,z],[x+(.05*(i>=2?-1:1)),-.563,z+.047],[x+.155,-.657,z+.073]];
  sweep(p,[[.112,.107],[.092,.081],[.055,.073],[.083,.069]],a,(r,n)=>r!==1&&n<4?'#db9153':'#9c4251',8);
  oval('#75334b',[x+.146,-.663,z+.087],[.091,.057,.077],a);
  for(let n=0;n<3;n++)bead('#eedcaf',[x+.191,-.685,z+.057+n*.035],.018,a);
 });
 const h=part('head',[.213,.15,.035],.141,.17,.083,.022);
 canine(fn,{x:.333,y:.278,z:.147,s:.914,d:1,j:h});
 const jaw=part('jaw',[.375,.16,.213],.067,.04,-.17,.018);
 sweep([[.369,.184,.192],[.534,.141,.249],[.642,.209,.272]],[[.096,.096],[.076,.12],[.035,.074]],jaw,'#be714e',8);
 branch('#efdfbf',[.592,.235,.348],[.612,.147,.341],.026,.019,h);
 const t=part('tail',[-.557,-.046,-.126],.159,.26,.213,.026);
 sweep([[-.548,-.042,-.113],[-.752,.073,-.198],[-.89,.296,-.173],[-.829,.478,-.126],[-.647,.568,-.024],[-.663,.767,.027]],[[.115,.126],[.137,.123],[.125,.116],[.109,.092],[.059,.068],[.005,.005]],t,(i,n)=>i<3?'#b3493d':n%3?'#f39b4b':oatmeal,10);
 for(let i=0;i<9;i++){
  const x=-.543+i*.087,y=.14+.109*sin(i*.23),a=part('ember'+i,[x,y,-.128],.128,.147,.13,.029);
  sweep([[x,y,-.102],[x-.051,y+.128,-.09],[x-.024,y+.217,-.08],[x-.093,y+.312+.063*sin(i*1.61),-.06]],[[.097,.056],[.085,.042],[.057,.038],[.004,.004]],a,(r,n)=>r<2?'#dc623f':n%3?'#f3a86c':oatmeal,6);
  if(i%2===0)gem(i%4===2?'#ff944c':'#ffdc82',[x-.107,y+.392+.079*sin(i*1.61),-.02],.024,.043,flare);
 }
});
create('double-wolf',{motion:'gust',color:'#93dce7',yaw:-.224,zoom:.9,
 pose:t=>[.074,-.19+.259*beat(t,1.3,.53),.038*beat(t,2.7,0),.04*beat(t,2.7,.4)],
 articulate:(t,k,i)=>{
 const s=k.endsWith('L')?-1:1,a=k.endsWith('L')?2.76:0;
 if(k.startsWith('howl'))return [.097*beat(t,2.3,a),.181*s*beat(t,2.3,a+1),.19*s*puff(beat(t,2.3,a+.62)),.045*beat(t,2.3,a),0];
 if(k.startsWith('jaw'))return [.2*puff(beat(t,2.3,a+.92)),.13*s*beat(t,2.3,a+1),-.218*s*puff(beat(t,2.3,a-.32)),.016*beat(t,2.3,a),0];
 if(k.startsWith('ruff'))return [.142*beat(t,4.42,a+i*.24),.217*s*beat(t,4.42,a+i*.41),.165*beat(t,4.42,a+i*.52),.019*beat(t,4.42,a+i*.33),0];
 return null
 }
},fn=>{
 const {part,oval,gem,sweep,branch,stroke,bead,eye,shutter}=fn;
 const c=part('withers',[0,-.21,-.111],.07,.118,.046,.02);
 sweep([[.079,-.638,-.128],[.015,-.492,-.088],[0,-.208,-.016],[0,.048,.032]],[[.144,.093],[.352,.188],[.403,.217],[.374,.208]],c,(i,n)=>n%3===2?'#5e84ae':'#536b94',12);
 mirror((s,k)=>{
  const x=.294*s,y=.207,z=.119;
  const h=part('howl'+k,[s*.124,-.056,.074],.157,.175*s,.159*s,.03);
  const tint=s<0?'#3b8791':'#637abb',pale=s<0?'#98dcce':'#bedaf5';
  sweep([[s*.065,-.329,.031],[s*.2,-.116,.065],[s*.266,.068,.105],[s*.32,.219,.121]],[[.196,.153],[.203,.171],[.162,.171],[.119,.142]],h,(i,n)=>n%3?tint:pale,10);
  canine(fn,{x,y,z,s:.97,d:s,j:h,skin:tint,muzzle:pale,iris:s>0?'#8cecf0':'#d8e990'});
  const a=part('jaw'+k,[x+s*.063,y-.096,z+.171],.043,.062,.226*s,.02);
  sweep([[x+s*.041,y-.105,z+.17],[x+s*.205,y-.092,z+.201],[x+s*.34,y-.071,z+.171]],[[.092,.085],[.076,.089],[.02,.047]],a,tint,8);
  branch(oatmeal,[x+s*.267,y-.023,z+.223],[x+s*.271,y-.115,z+.236],.029,.022,h);
  for(let i=0;i<7;i++){
   const off=.055*i,u=s*(.163+off),v=-.173+.031*i;
   const f=part('ruff'+i+k,[u,v,.027],.16,.176*s,.143,.029);
   sweep([[u,v,.023],[u+s*.117,v-.147,.02],[u+s*.187,v-.237,.027],[u+s*(.289-.01*i),v-.354+.108*sin(i*.62),.065]],[[.1,.057],[.071,.05],[.043,.044],[.006,.006]],f,(r,n)=>r%3===1?pale:tint,6);
  }
  const w=part('wake'+k,[.185*s,-.47,-.022],.15,.206*s,.192*s,.043);
  sweep([[.1*s,-.548,.171],[.294*s,-.644,.115],[.683*s,-.603,.041],[.849*s,-.387,.004],[.987*s,-.341,-.018]],[[.028,.018],[.045,.028],[.063,.034],[.038,.025],[.003,.003]],w,(r,n)=>n%3?air:frost,5);
 });
 gem('#d9e5c4',[0,-.375,.234],.068,.083,c);
});
})();

