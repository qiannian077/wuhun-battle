'use strict';
/* Original creature meshes, based on the names/animal distinctions in the folio.
   No animation stills, textures, or meshes have been extracted from the series. */
(()=>{
const OUT=window.SCULPT_QUADS={},TAU=Math.PI*2,S=Math.sin,C=Math.cos;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,b)=>a.map(x=>x*b);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>mul(a,1/(Math.hypot(...a)||1));
const M=(roughness,metal=0,emission=0,smooth=true)=>({roughness,metal,emission,smooth});
const fur=M(.76),scale=M(.58,.07),horn=M(.42,.18),plate=M(.38,.24),eyes=M(.25,.06,.24),bone=M(.58);
const mesh=(v,faces,tint,colors,joint,anchor,material)=>({kind:'mesh',v,faces,tint,colors,joint,anchor,material});
function sweep(path,n,color,joint,anchor,mat=fur,paint=null){
 const v=[],f=[],cc=[];
 for(let i=0;i<path.length;i++){
  const q=path[i],p=q.slice(0,3),t=unit(sub(path[Math.min(path.length-1,i+1)].slice(0,3),path[Math.max(0,i-1)].slice(0,3)));
  const u=unit(cross(t,Math.abs(t[2])>.91?[0,1,0]:[0,0,1])),w=cross(t,u);
  for(let s=0;s<n;s++){const a=s*TAU/n;v.push(add(p,add(mul(u,q[3]*C(a)),mul(w,q[4]*S(a)))));}
 }
 for(let i=0;i<path.length-1;i++)for(let k=0;k<n;k++){
  const j=(k+1)%n;f.push([i*n+k,i*n+j,(i+1)*n+j,(i+1)*n+k]);cc.push(paint?paint(i,k,n):color);
 }
 f.push(Array.from({length:n},(_,i)=>n-1-i),Array.from({length:n},(_,i)=>(path.length-1)*n+i));
 return mesh(v,f,color,cc,joint,anchor,mat)
}
function loft(L,path,color,joint,anchor,mat=fur,paint=null){return sweep(path,L?7:16,color,joint,anchor,mat,paint)}
function wedge(a,b,w,l,c1,c2,joint,anchor,mat=plate){
 const d=sub(b,a),s=unit(cross(d,Math.abs(d[2])<.94?[0,0,1]:[0,1,0])),u=unit(cross(s,d)),p=add(a,mul(d,.42)),q=add(a,mul(d,.76));
 return mesh([add(a,mul(s,.26*w)),add(p,mul(s,w)),add(q,mul(s,.64*w)),b,add(q,mul(s,-.64*w)),add(p,mul(s,-w)),add(a,mul(s,-.26*w)),add(p,mul(u,l)),add(q,mul(u,.42*l))],[[0,1,7],[1,2,8,7],[2,3,8],[3,4,8],[4,5,7,8],[5,6,7],[6,0,7],[0,6,5,4,3,2,1]],c1,[c1,c1,c2,c2,c2,c1,c2,c1],joint,anchor,mat);
}
function orb(p,s,tint,joint,anchor,material=fur){return {kind:'ellipsoid',p,s,tint,joint,anchor,material,sides:7,stacks:5}}
function eye(P,L,loc,iris,joint,anchor){
 P.push(orb(loc,[.039,.028,.012],'#1f1823',joint,anchor,eyes));
 P.push(orb(add(loc,[.005,.005,.010*Math.sign(loc[2])]),[.022,.020,.010],iris,joint,anchor,eyes));
 if(!L)P.push(orb(add(loc,[.009,.004,.018*Math.sign(loc[2])]),[.009,.014,.005],'#241825',joint,anchor,eyes));
}
function limb(P,L,x,y,z,foot,sw,ank,c,tip,j,spread=0){
 const a=[x,y,z],k=[x+sw,y-.30,z+spread],h=[foot-.058,-.782,z+spread],toe=[foot+.112,-.867,z+spread];
 P.push(loft(L,[[...a,ank*1.59,ank*1.46],[...k,ank*1.18,ank],[...h,ank*.73,ank*.82],[foot+.023,-.875,z+spread,ank*.61,ank*.92],[...toe,ank*.43,ank*.61]],c,j,a,fur,(i,k,n)=>i===3&&C(k*TAU/n)<.2?tip:c));
 for(let n=0;n<(L?2:4);n++){
  const d=(n-(L?.5:1.5))*ank*.43,point=[toe[0]+.045,toe[1]-.014,toe[2]+d];
  P.push(wedge([toe[0]-.035,toe[1]+.012,point[2]],point,ank*.19,.015,tip,c,j,a,bone));
 }
}
function wolf(L){
 const P=[],grey='#667281',mane='#354653',ash='#a8a99b',dark='#303944',a=[.48,.247,0],chin=[.72,.163,0],tail=[-.61,.102,0];
 P.push(loft(L,[[-.76,.08,0,.02,.02],[-.59,.06,0,.26,.25],[-.37,.06,0,.26,.20],[-.08,.094,0,.225,.19],[.22,.105,0,.36,.283],[.42,.13,0,.34,.27],[.55,.19,0,.273,.209],[.63,.21,0,.12,.12]],grey,'ribcage',[.25,.16,0],fur,(i,k,n)=>C(k*TAU/n)<-.36?(i>=4?mane:dark):C(k*TAU/n)>.61?ash:grey));
 P.push(loft(L,[[.37,.26,0,.27,.245],[.52,.31,0,.23,.186],[.65,.291,0,.222,.19],[.79,.252,0,.17,.15],[.94,.203,0,.081,.095],[1.059,.194,0,.044,.075]],grey,'head',a,fur,(i,k,n)=>C(k*TAU/n)<-.27?grey:i>2?ash:mane));
 P.push(loft(L,[[.72,.13,0,.129,.112],[.85,.111,0,.070,.087],[.997,.149,0,.036,.058]],ash,'jaw',chin));
 P.push(orb([1.052,.209,0],[.057,.049,.084],dark,'head',a,M(.38)));
 for(const side of [-1,1]){
  const z=side*.144;
  P.push(wedge([.578,.40,z],[.509,.689,z*1.25],.088,.059,grey,dark,'ear'+side,a,fur));
  P.push(wedge([.591,.428,z*1.22],[.526,.630,z*1.25],.051,.035,'#b28482',mane,'ear'+side,a,fur));
  eye(P,L,[.798,.293,side*.137],'#f2c66e','head',a);
  for(let i=0;i<(L?3:7);i++){const p=.37-i*.078;P.push(wedge([p,.35-i*.013,side*.22],[p-.235,.03-i*.017,side*(.263+i*.003)],.064,.040,i%2?mane:grey,ash,'ribcage',[.25,.16,0],fur));}
  limb(P,L,.29,.032,side*.22,.405-side*.08,.067,.092,side===1?grey:mane,ash,'foreleg'+side,.021*side);
  limb(P,L,-.49,.038,side*.19,-.57+side*.046,-.17,.097,side===1?grey:mane,ash,'hindleg'+side,.019*side);
 }
 P.push(loft(L,[[...tail,.105,.103],[-.83,.02,0,.126,.119],[-1.01,-.13,.07,.116,.099],[-1.16,-.26,.16,.07,.071],[-1.28,-.313,.19,.02,.018]],mane,'tail',tail,fur,(i,k,n)=>i>=3?ash:i%2?grey:mane));
 return P
}
function leopard(L){
 const P=[],base='#967caa',shadow='#413453',flank='#c3a2b9',ink='#55405f',a=[.59,.045,0],tail=[-.67,.062,0];
 P.push(loft(L,[[-.80,.065,0,.035,.042],[-.64,.02,0,.207,.234],[-.44,-.03,0,.22,.235],[-.13,.005,0,.177,.164],[.17,.032,0,.269,.225],[.42,.05,0,.268,.207],[.58,.045,0,.18,.162],[.71,.049,0,.09,.09]],base,'waist',[.08,-.03,0],fur,(i,k,n)=>C(k*TAU/n)>.65?flank:C(k*TAU/n)<-.66?shadow:base));
 P.push(loft(L,[[.43,.089,0,.133,.147],[.66,.108,0,.21,.163],[.81,.077,0,.173,.174],[.939,.011,0,.101,.133],[1.04,-.011,0,.062,.094]],base,'head',a,fur,(i,k,n)=>i>=2&&C(k*TAU/n)>.24?flank:base));
 P.push(loft(L,[[.78,-.015,0,.095,.12],[.88,-.099,0,.056,.094],[1.01,-.066,0,.033,.078]],flank,'jaw',[.74,.02,0]));
 P.push(orb([1.047,.012,0],[.045,.039,.096],shadow,'head',a,M(.37)));
 for(const s of [-1,1]){
  let z=s*.154;P.push(orb([.657,.251,z],[.095,.094,.043],base,'ear'+s,a));P.push(orb([.673,.263,z+s*.020],[.061,.060,.029],'#ad859a','ear'+s,a));
  eye(P,L,[.876,.117,s*.153],'#e9d29a','head',a);
  limb(P,L,.358,-.01,s*.178,.527-s*.154,.05,.068,base,flank,'foreleg'+s,.026*s);
  limb(P,L,-.512,-.062,s*.194,-.59+s*.17,-.128,.080,base,flank,'hindleg'+s,s*.024);
  // True rosette pieces hug the flank; slit seams are fixed in the mesh, not screen sprites.
  for(let i=0;i<(L?9:21);i++){
   const x=-.57+i%(L?5:7)*.155,y=-.066+Math.floor(i/(L?5:7))*.117,r=(x>.05?.221:x<-.39?.215:.172)-Math.abs(y)*.18;
   const cx=x+Math.floor(i/(L?5:7))*.032,pt=[cx,y,s*(r+.006)],v=[],f=[];
   for(let k=0;k<6;k++){const t=k*TAU/6;v.push([pt[0]+.043*C(t),pt[1]+.036*S(t),pt[2]+s*.004],[pt[0]+.025*C(t),pt[1]+.018*S(t),pt[2]+s*.010]);}
   for(let k=0;k<6;k++)if((k+i)%5)f.push([k*2,(k*2+2)%12,(k*2+3)%12,k*2+1]);
   P.push(mesh(v,f,ink,null,'waist',[.08,-.03,0],fur));
  }
 }
 P.push(loft(L,[[...tail,.071,.074],[-.93,.079,0,.077,.064],[-1.13,.127,.04,.071,.061],[-1.32,.251,.10,.062,.045],[-1.42,.357,.21,.043,.036],[-1.405,.435,.28,.014,.014]],base,'tail',tail,fur,(i,k,n)=>i===4?shadow:i%2?ink:base));
 return P
}
function black(L){
 const P=[],obs='#303b58',gloss='#575d81',steel='#717b91',edge='#8790b6',uv='#c4b5fc',a=[.443,.096,0],mantle=[.227,.231,0],tail=[-.55,.118,0];
 P.push(loft(L,[[-.68,.15,0,.05,.065],[-.54,.102,0,.255,.233],[-.31,.015,0,.25,.244],[-.12,.035,0,.277,.246],[.13,.107,0,.389,.31],[.33,.13,0,.304,.29],[.49,.115,0,.228,.199],[.58,.075,0,.134,.14]],obs,'chest',mantle,fur,(i,k,n)=>C(k*TAU/n)<-.35?gloss:(i+2*k)%11===0?gloss:obs));
 P.push(loft(L,[[.28,.133,0,.17,.18],[.435,.122,0,.273,.242],[.58,.071,0,.232,.216],[.74,.029,0,.168,.194],[.886,-.015,0,.076,.132],[.944,-.015,0,.048,.115]],gloss,'head',a,fur,(i,k,n)=>i>=3&&C(k*TAU/n)>.25?steel:obs));
 P.push(orb([.947,.01,0],[.045,.051,.117],obs,'head',a,M(.28,.14)));
 P.push(loft(L,[[.57,-.054,0,.128,.139],[.741,-.136,0,.076,.141],[.888,-.087,0,.040,.104]],steel,'jaw',[.548,-.031,0]));
 for(const s of [-1,1]){
  const z=s*.179;
  P.push(wedge([.459,.306,z],[.322,.526,z*1.44],.096,.065,edge,obs,'ear'+s,a,fur));
  eye(P,L,[.694,.144,s*.183],uv,'head',a);
  limb(P,L,.193,.019,s*.254,.49+s*.08,.17,.13,gloss,steel,'foreleg'+s,.041*s);
  limb(P,L,-.45,.02,s*.227,-.62-s*.13,-.218,.112,obs,steel,'hindleg'+s,.030*s);
  for(let i=0;i<(L?5:10);i++){
   const t=i/(L?4:9),x=.32-t*.72,y=.365-.12*t,zz=s*(.193+.04*S(t*3.14)),q=[x,y,zz];
   P.push(wedge(q,[x-.17,y-.192,zz+s*.097],.096-.036*t,.061,i%2?'#292c46':gloss,i%2?steel:edge,'shoulder'+s,mantle,plate));
   if(!L)P.push(wedge(add(q,[.019,-.092,.087*s]),[x-.22,y-.33,zz+s*.11],.079,.038,obs,gloss,'shoulder'+s,mantle,plate));
  }
 }
 P.push(loft(L,[[...tail,.091,.086],[-.75,.12,-.07,.090,.084],[-.97,.12,-.07,.071,.067],[-1.13,.276,-.025,.059,.060],[-1.18,.443,.09,.055,.044],[-1.10,.494,.27,.03,.031],[-1.022,.493,.34,.009,.012]],obs,'tail',tail,fur,(i,k,n)=>i%2===1?gloss:obs));
 return P
}
function bear(L){
 const P=[],mah='#653746',dark='#361f32',mar='#a75b52',och='#edaf8c',rust='#8e4555',a=[.49,.276,0],back=[-.14,.02,0],shoulder=[.247,.25,0];
 P.push(loft(L,[[-.65,-.12,0,.103,.145],[-.54,-.135,0,.337,.351],[-.30,-.086,0,.406,.393],[-.032,.015,0,.490,.459],[.187,.114,0,.541,.50],[.381,.123,0,.465,.386],[.51,.19,0,.292,.272]],mah,'trunk',back,fur,(i,k,n)=>C(k*TAU/n)<-.39?rust:C(k*TAU/n)>.39?dark:mah));
 P.push(loft(L,[[.251,.307,0,.212,.225],[.484,.302,0,.307,.264],[.641,.23,0,.234,.274],[.801,.166,0,.17,.231],[.955,.139,0,.093,.171],[1.032,.15,0,.079,.132]],mah,'head',a,fur,(i,k,n)=>i>=3?C(k*TAU/n)>.37?mar:rust:mah));
 P.push(loft(L,[[.54,.106,0,.174,.217],[.79,.013,0,.099,.18],[.962,.073,0,.057,.119]],dark,'jaw',[.575,.124,0],fur));
 P.push(orb([1.005,.181,0],[.056,.071,.15],dark,'head',a,M(.38)));
 for(const s of [-1,1]){
  P.push(orb([.433,.503,s*.205],[.096,.092,.064],mah,'ear'+s,a));P.push(orb([.451,.513,s*.237],[.056,.060,.039],mar,'ear'+s,a));
  eye(P,L,[.743,.293,s*.222],'#ffd0a4','head',a);
  limb(P,L,.291,-.012,s*.382,.499+s*.092,.19,.151,mah,och,'foreleg'+s,.041*s);
  limb(P,L,-.424,-.174,s*.286,-.593-s*.029,-.138,.139,dark,och,'hindleg'+s,.016*s);
  for(let i=0;i<(L?5:11);i++){
   const t=i/(L?4:10),x=.43-t*.78,y=.445-.134*t,z=s*(.22+.13*S(t*3.14));
   P.push(wedge([x,y,z],[x-.132,y-.31,z+s*.12],.127-.023*t,.096-t*.057,i%2?mah:rust,i%2?dark:och,'ruff'+s,shoulder,fur));
   if(!L)P.push(wedge([x+.062,y-.179,z+s*.105],[x-.068,y-.463,z+s*.146],.091,.068,mah,mar,'ruff'+s,shoulder,fur));
  }
  P.push(wedge([.83,.088,s*.148],[.91,-.052,s*.144],.033,.019,'#e5c3aa',och,'head',a,bone));
 }
 P.push(orb([-.661,-.198,.01],[.104,.12,.111],dark,'trunk',back));
 return P
}
function dino(L){
 const P=[],coal='#492e38',rust='#c1533f',ember='#ee8542',tan='#c79867',iron='#67434b',cream='#ffe0a3',a=[.481,.308,0],jaw=[.589,.239,0],tail=[-.461,.017,0], back=[-.098,.037,0];
 P.push(loft(L,[[-.612,-.035,0,.062,.079],[-.458,-.025,0,.271,.226],[-.24,.035,0,.373,.293],[-.036,.102,0,.335,.27],[.177,.225,0,.251,.202],[.338,.317,0,.19,.163],[.506,.346,0,.121,.110]],rust,'breath',back,scale,(i,k,n)=>C(k*TAU/n)>.46?tan:C(k*TAU/n)<-.36?iron:rust));
 P.push(loft(L,[[.292,.359,0,.126,.132],[.469,.392,0,.199,.184],[.609,.369,0,.19,.196],[.765,.345,0,.136,.153],[.946,.321,0,.092,.139],[1.016,.307,0,.058,.109]],rust,'head',a,scale,(i,k,n)=>C(k*TAU/n)<-.09?iron:C(k*TAU/n)>.46?tan:rust));
 P.push(loft(L,[[.511,.248,0,.119,.167],[.658,.191,0,.102,.166],[.813,.198,0,.062,.129],[.984,.254,0,.028,.087]],tan,'jaw',jaw,scale));
 P.push(loft(L,[[.764,.407,0,.118,.07],[.845,.488,0,.084,.062],[.943,.570,0,.053,.044],[1.074,.644,.006,.018,.018],[1.117,.679,.012,.001,.002]],cream,'head',a,horn,(i,k,n)=>i===0?ochre:k%5===0?tan:cream));
 for(const s of [-1,1]){
  eye(P,L,[.694,.405,s*.173],'#ffe294','head',a);
  P.push(orb([.963,.344,s*.104],[.022,.018,.016],coal,'head',a,M(.46)));
  for(let i=0;i<(L?3:6);i++){const t=i/(L?3:6),x=.629+t*.332,b=[x,.271+t*.018,s*(.148-.039*t)];P.push(wedge(b,add(b,[.026,-.071+.033*t,-.016*s]),.021,.014,cream,tan,'head',a,bone));}
  limb(P,L,-.253,-.068,s*.243,.05-s*.151,-.14,.142,rust,cream,'hindleg'+s,.063*s);
  const f=[.16,.049,s*.163],g=[.33,-.245,s*.224];
  P.push(loft(L,[[...f,.086,.079],[.179,-.124,s*.215,.067,.062],[...g,.046,.047],[.433,-.19,s*.245,.023,.027]],iron,'forearm'+s,f,scale));
  for(let k=0;k<2;k++)P.push(wedge([.390,-.189,s*.229+k*.026],[.48,-.202,s*.24+k*.033],.021,.014,cream,tan,'forearm'+s,f,bone));
 }
 P.push(loft(L,[[...tail,.155,.141],[-.677,-.10,.008,.183,.143],[-.856,-.199,.046,.129,.103],[-1.04,-.286,.10,.105,.074],[-1.22,-.335,.157,.076,.057],[-1.359,-.259,.245,.050,.041],[-1.408,-.162,.29,.018,.016]],iron,'tail',tail,scale,(i,k,n)=>i%2?iron:rust));
 for(let i=0;i<(L?7:14);i++){
  const t=i/(L?6:13),x=.247-t*1.43,y=x>-.43?.417-.080*S(t*2.3):.353-(.74*t);
  const j=x>-.51?'breath':'tail',p=[x,y,0];
  P.push(wedge(p,[x-.077,y+(t>.6?.112:.225),.015],.069-.03*t,.057,iron,ember,j,j==='tail'?tail:back,plate));
 }
 return P
}
const ochre='#9b543e';
const recipes={
 'lone-wolf':[wolf,'#9ec1c1',.90,-.19],
 'leopard':[leopard,'#b984ba',.76,-.19],
 'black-leopard':[black,'#a099fd',.88,-.27],
 'blood-bear':[bear,'#e88e83',.94,-.38],
 'fire-unicorn':[dino,'#ffc581',.79,-.20]
};
for(const [id,[make,color,zoom,yaw]] of Object.entries(recipes)){
 const rootMotion=t=>{
  if(id==='lone-wolf')return [.028*C(t*2),yaw+.22*S(t*1.1),-.029*S(t*1.5),-.020+.016*S(t*2.7)];
  if(id==='leopard')return [.017*S(t*2.1),yaw+.18*S(t*1.6),.019*S(t*2.8),-.035+.016*C(t*3.4)];
  if(id==='black-leopard')return [.056*C(t*2.1),yaw+.139*S(t*1.21),-.021*S(t*2.5),-.044+.015*C(t*3.8)];
  if(id==='blood-bear')return [.047*S(t*1.8),yaw+.21*S(t*.82),.029*C(t*2.1),-.035+.019*S(t*2.2)];
  return [.040*S(t*2.5),yaw+.18*S(t*1.23),-.035*S(t*2.6),-.052+.021*C(t*2.6)];
 };
 OUT[id]={mesh:make(false),meshLite:make(true),motion:'stalk',color,zoom,floor:-.92,pose:rootMotion,
 articulate(t,key,i){
  const s=key.includes('-1')?-1:1,p=t*(id==='blood-bear'?1.7:id==='leopard'?3.25:2.5),v=S(p+.56*i);
  if(key==='tail')return [S(p*.73)*.15,S(p*.64+.6)*.24,S(p*1.14)*.12,0,0];
  if(key==='head')return [.034*v,.083*S(p*.82),.055*v+.043*S(p*.42),.018*v,0];
  if(key==='jaw'){const w=Math.max(0,S(t*(id==='fire-unicorn'?1.87:.97)-.86));return [0,0,-(.035+(id==='blood-bear'||id==='fire-unicorn'?.22:.10)*w**4),0,0];}
  if(key.startsWith('ear'))return [.054*v,.091*v,s*.11*v,0,0];
  if(key.startsWith('forearm'))return [s*.082*v,.054*v,-.22*v,.05*v,.024*v];
  if(key.includes('leg'))return [s*.016*v,.018*v,.037*v,Math.max(0,.023*S(p+.7*i)),0];
  if(key.startsWith('ruff')||key.startsWith('shoulder'))return [s*.065*v,.018*v,-.048*v,.017*v,0];
  return [.031*v,.027*v,.033*v,.029*v,0];
 }};
}
})();
