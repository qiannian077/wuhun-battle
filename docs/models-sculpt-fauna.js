'use strict';
/* Six original anatomical reinterpretations of canonical spirit identities.
   Qidian official setting references: roles 1016, 2014, 1034. No source artwork used. */
(()=>{
const OUT=window.SCULPT_FAUNA=Object.create(null), TAU=2*Math.PI, sin=Math.sin, cos=Math.cos, sqrt=Math.sqrt;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i,i/Math.max(1,n-1)));
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), mix=(a,b,u)=>a+(b-a)*u, sm=(x)=>{x=clamp(x);return x*x*(3-2*x)}, ad=(a,b)=>a.map((q,i)=>q+b[i]), sb=(a,b)=>a.map((q,i)=>q-b[i]), sq=(v,x)=>v.map(r=>r*x), dot=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0), norm=a=>sq(a,1/(Math.hypot(...a)||1)), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const col=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),clamp(t))).toString(16).padStart(2,'0')).join('');
const shade=(c,n)=>col(c,n<0?'#121428':'#fff8e9',Math.abs(n));
const M=(v,faces,tint,joint,anchor,colors,roughness=.56,metal=.0)=>({kind:'mesh',v,faces,tint,joint,anchor,colors,material:{roughness,metal}});
/* Four anchor scalars define the center and two cross-section profiles of a loft.
   Values between anchors are Catmull-Rom interpolated on the anatomical centerline. */
function interp(a,t){
 const k=(a.length-1)*clamp(t),i=Math.min(a.length-2,Math.floor(k)),u=k-i;
 const A=a[Math.max(i-1,0)],B=a[i],C=a[i+1],D=a[Math.min(a.length-1,i+2)];
 return B.map((b,x)=>.5*((2*b)+(-A[x]+C[x])*u+(2*A[x]-5*b+4*C[x]-D[x])*u*u+(-A[x]+3*b-3*C[x]+D[x])*u*u*u));
}
function loft(a,n,m,tint,joint,anchor,paint,up=[0,1,0],warp,roughness=.58,metal=0){
 const v=[],faces=[],colors=paint?[]:undefined, base=[];
 for(let i=0;i<n;i++){
  const t=i/(n-1), P=interp(a,t), F=norm(sb(interp(a,t+.007).slice(0,3),interp(a,t-.007).slice(0,3)));
  const ref=Math.abs(dot(up,F))>.95?[0,0,1]:up, U=norm(cross(F,ref)), W=cross(F,U);
  base.push(P.slice(0,3));
  for(let k=0;k<m;k++){
   const r=TAU*k/m,d=warp?warp(t,r):1;v.push(ad(P.slice(0,3),ad(sq(U,Math.max(.002,P[3])*cos(r)*d),sq(W,Math.max(.002,P[4])*sin(r)*d))))
  }
 }
 for(let i=0;i<n-1;i++)for(let k=0;k<m;k++){
   const l=(k+1)%m;faces.push([i*m+k,i*m+l,(i+1)*m+l,(i+1)*m+k]);if(paint)colors.push(paint((i+.5)/(n-1),TAU*(k+.5)/m,v[i*m+k],k,i));
 }
 for(const s of [0,1]){const bias=s?(n-1)*m:0,vi=v.length;v.push(base[s?n-1:0]);
   for(let k=0;k<m;k++){const l=(k+1)%m;faces.push(s?[bias+k,bias+l,vi]:[bias+l,bias+k,vi]);if(paint)colors.push(tint)}
 }
 return M(v,faces,tint,joint,anchor,colors,roughness,metal)
}
const ball=(p,s,color,joint,a,N,m,ink,roughness=.5)=>loft(rep(10,(i,t)=>{let w=.007+.993*sin(Math.PI*t);return[p[0],p[1]-s[1]*cos(Math.PI*t),p[2],s[0]*w,s[2]*w]}),N,m,color,joint,a,ink,[0,0,1],null,roughness);
function leaf(root,end,w,h,color,mid,joint,anchor,wide=1){
 const V=[],F=[],C=[],d=norm(sb(end,root)),U=norm(cross(d,Math.abs(d[2])>.85?[0,1,0]:[0,0,1])),W=cross(d,U),q=mid||sq(ad(root,end),.5);
 for(let n=0;n<5;n++){
  let t=n/4,p=[0,1,2].map(i=>(1-t)*(1-t)*root[i]+2*t*(1-t)*q[i]+t*t*end[i]),b=(.012+.988*sin(Math.PI*t))*(1.12-t*wide*.44);
  V.push(ad(p,sq(U,-w*b)),ad(p,sq(W,h*b)),ad(p,sq(U,w*b)),ad(p,sq(W,-h*b*.3)));
 }
 for(let n=0;n<4;n++)for(let k=0;k<4;k++){let l=(k+1)%4;F.push([4*n+k,4*n+l,4*n+4+l,4*n+4+k]);C.push(shade(color,(1-n*.33)*((k===1||k===0)?.11:-.12)))}
 return M(V,F,color,joint,anchor,C,.65)
}
const arc=(points,w,c,j,a,n,m)=>loft(points.map((p,i)=>[...p,w*(1-.8*i/(points.length-1)),w*(1-.8*i/(points.length-1))]),n,m,c,j,a,null,[0,1,0],null,.46);
function felid(tiger,lo){
 const out=[], n=lo?9:22, m=lo?9:18;
 const ivory=tiger?'#dcdde1':'#563d64', flank=tiger?'#adbbc9':'#3d2d50',cream=tiger?'#efece5':'#775878',dark=tiger?'#192a43':'#241c38',tip=tiger?'#192639':'#9d71ae',eye=tiger?'#d2ba7a':'#ddbbef'; 
 const torA=tiger?[[ -.75,-.015,0,.091,.13],[-.53,-.037,0,.34,.356],[-.30,-.100,0,.31,.345],[.028,-.13,0,.243,.247],[.34,-.15,0,.24,.222],[.55,-.14,0,.293,.268],[.72,-.16,0,.15,.159],[.75,-.15,0,.036,.041]]
 :[[-.74,-.146,0,.072,.089],[-.55,-.10,0,.211,.232],[-.30,-.117,0,.215,.235],[.02,-.115,0,.171,.181],[.27,-.104,0,.153,.169],[.52,-.11,0,.22,.22],[.63,-.12,0,.12,.14],[.68,-.12,0,.028,.029]];
 const bodyAnchor=[-.38,-.25,0], headAnchor=tiger?[-.54,.135,0]:[-.62,.035,0];
 function pal(u,r,p,k,i){const belly=sm((-p[1]-.22)*6); let a=col(col(ivory,flank,.25+.30*absSin(r)),cream,belly*.86);
  if(tiger){
   let f=.5+.5*cos((u*5.8+.31*sin(r*2)+.14*sin(r*5))*TAU);let b=sm((f-.69)*4.8)*(1-belly*.94);
   if(absSin(r)>.89&&u>.35&&u<.67)b*=.7;
   a=col(a,dark,b*.99);
  }else{let rosette=sm((cos(r*8+u*17)*sin(u*53+r*2)-.45)*2.2);
   a=col(a,'#614767',rosette*.55);a=col(a,'#857299',sm((p[1]-.01)*3.1)*.48);
  }
  return shade(a,.018*sin(k*31+i*21));
 }
 out.push(loft(torA,n,m,ivory,'breath',bodyAnchor,pal,[0,1,0],(t,r)=>1+.038*sin(r*3+.7)*sin(t*TAU),.70));
 const h=tiger?[[-1.108,.152,0,.034,.046],[-1.052,.156,0,.096,.104],[-.96,.191,0,.17,.148],[-.855,.253,0,.208,.267],[-.716,.234,0,.227,.221],[-.604,.184,0,.191,.188],[-.529,.169,0,.079,.099]]
 :[[-1.035,.027,0,.026,.036],[-.978,.054,0,.067,.086],[-.891,.108,0,.119,.12],[-.795,.156,0,.169,.155],[-.681,.124,0,.154,.125],[-.628,.063,0,.062,.084]];
 const headY=tiger?.245:.136, near=tiger?.194:.141;
 out.push(loft(h,lo?9:16,lo?10:18,ivory,'head',headAnchor,(t,r,p,k,i)=>{
   const b=clamp((headY-p[1])*4.8+.14), a=col(ivory,cream,b), stripe=absSin(r*4+t*11.7)>.66 && t>.44&&p[1]>headY+.019;
   return col(a,tiger?dark:'#855d91',stripe?(tiger?.97:.40):.035+.05*sin(k*2+i));
 },[0,1,0],null,.65));
 const sn=tiger?[-1.105,.171,.019]:[-1.045,.056,0];
 out.push(ball(sn,[tiger?.073:.047,tiger?.043:.031,tiger?.078:.052],tiger?'#604255':'#9f6b96','head',headAnchor,lo?5:9,lo?6:11,null,.26));
 for(const s of [-1,1]){
   const mx=tiger?-.995:-.969,my=tiger?.097:.016,mz=s*(tiger?.101:.063);
   out.push(ball([mx,my,mz],[tiger?.136:.082,tiger?.092:.063,tiger?.107:.073],cream,'head',headAnchor,lo?4:9,lo?6:11,null,.72));
   const ex=tiger?-.893:-.875,ey=tiger?.285:.168,ez=s*near;
   out.push(ball([ex,ey,ez],[tiger?.094:.087,tiger?.056:.059,.023],dark,'head',headAnchor,lo?5:9,lo?7:10,null,.48));
   out.push(ball([ex-.022,ey,ez+s*.019],[tiger?.043:.051,tiger?.034:.041,.016],eye,'head',headAnchor,lo?5:8,lo?6:9,null,.22));
   out.push(ball([ex-.029,ey,ez+s*.032],[tiger?.016:.009,tiger?.030:.036,.007],tiger?'#132032':'#251330','head',headAnchor,lo?4:6,lo?5:8,null,.2));
   out.push(ball([ex-.034,ey+.013,ez+s*.039],[.011,.009,.004],'#fff7df','head',headAnchor,4,5));
   const j=s>0?'earA':'earB', pivot=[tiger?-.709:-.74,tiger?.38:.245,s*(tiger?.142:.096)];
   if(tiger){
    out.push(loft([[pivot[0],pivot[1]-.051,pivot[2],.090,.085],[pivot[0]+.021,pivot[1]+.055,s*.185,.101,.079],[pivot[0]+.039,pivot[1]+.119,s*.211,.065,.047],[pivot[0]+.048,pivot[1]+.147,s*.213,.008,.008]],lo?6:11,lo?8:13,ivory,j,pivot,(u,r,p)=>col(ivory,dark,sm((p[1]-pivot[1]-.039)*11)*sm((-p[0]-.67)*14)),[0,0,1],null,.71));
    out.push(ball([pivot[0]-.040,pivot[1]+.056,s*.197],[.024,.064,.058],'#a58899',j,pivot,lo?5:8,lo?6:9));
   }else{
    out.push(loft([[pivot[0]-.02,pivot[1]-.006,pivot[2],.078,.099],[pivot[0]-.002,pivot[1]+.09,s*.153,.070,.088],[pivot[0]+.058,pivot[1]+.126,s*.181,.032,.054],[pivot[0]+.09,pivot[1]+.176,s*.186,.004,.004]],lo?7:11,lo?8:12,flank,j,pivot,(u,r)=>col(flank,tip,.26+u*.48),[0,0,1], (t,r)=>1+.13*sin(r*2),.62));
    out.push(leaf([pivot[0]-.060,pivot[1]+.045,s*.101],[pivot[0]+.058,pivot[1]+.145,s*.178],.039,.016,'#ac6f91',[pivot[0]-.005,pivot[1]+.103,s*.149],j,pivot));
   }
   for(let q=0;q<(lo?2:4);q++){
     const x=mx-.042+(q%2)*.038,y=my+.006+q*.018,z=mz+s*(.074+.015*sin(q*3));
     out.push(arc([[x,y,z],[x+.018,y+.012,z+s*.082],[x+.062,y-.02,z+s*(.165+q*.012)],[x+.129,y-.037+q*.02,z+s*(.23+q*.013)]],tiger?.008:.006,tiger?'#edeeeb':'#ae94ba','head',headAnchor,lo?5:9,4));
   }
   if(!lo)for(let k=0;k<(tiger?6:4);k++){
    const u=k/5,root=[-.737+u*.16,(tiger?.20:.105)-.22*u,s*(near+.014+.04*u)],end=[root[0]+.13-u*.08,root[1]-.052-.047*u,s*(Math.abs(root[2])+.058+.05*u)];
    out.push(leaf(root,end,.019+.008*u,.013,col(cream,ivory,.22+u*.75),null,'head',headAnchor));
   }
   for(const front of [true,false]){
    const j=(front?'fore':'hind')+(s>0?'A':'B'),offset=s*(tiger?.183:.149),q=s<0?.05:0;
    const x=(front?(tiger?-.47:-.49):(tiger?.505:.48))+q,y=-.17,fy=tiger?-.71:-.69;
    const base=[x,y,offset];
    const A=front?[[x,-.135,offset,tiger?.15:.091,tiger?.163:.108],[x-.032,-.328,offset*1.106,.115,tiger?.135:.082],[x-.006,-.465,offset*1.16,.079,tiger?.098:.057],[x-.024,fy+.093,offset*1.2,.068,tiger?.082:.051],[x-.053,fy+.043,offset*1.2,.057,.068]]
        :[[x,-.124,offset,tiger?.21:.136,tiger?.222:.139],[x-.02,-.33,offset*1.15,tiger?.15:.098,tiger?.154:.116],[x+.088,-.44,offset*1.14,.092,.108],[x+.126,-.551,offset*1.13,.061,tiger?.077:.053],[x+.066,fy+.044,offset*1.18,.061,.066]];
    out.push(loft(A,lo?7:16,lo?8:15,ivory,j,base,
      (t,r,p)=>tiger?col(col(ivory,cream,t*.75),dark,sm((cos(t*21+r*.7)-.45)*2)*.97):col(flank,tip,.09+t*.26),[0,0,1],null,.7));
    const px=A.at(-1)[0]-(front?.064:.045),pz=A.at(-1)[2];
    out.push(ball([px,fy+.004,pz],[tiger?.121:.093,tiger?.053:.044,tiger?.111:.079],tiger?cream:'#6b507a',j,base,lo?4:8,lo?5:10,null,.66));
    if(!lo)for(let k=-1;k<=1;k++)out.push(ball([px-.065,fy+.002,pz+k*(tiger?.043:.031)],[.053,.030,.026],tiger?'#e3e1da':'#705880',j,base,6,8));
   }
 }
 const j='tail',start=[.66,-.136,.015], Ts=tiger?[[.659,-.137,.015,.095,.092],[.818,-.126,.022,.09,.083],[.98,-.145,.087,.069,.059],[1.10,-.075,.155,.052,.061],[1.112,.110,.205,.052,.052],[1.065,.267,.22,.042,.042],[.966,.303,.229,.017,.021],[.902,.302,.235,.005,.004]]
 :[[.627,-.088,-.016,.073,.071],[.825,-.06,.006,.060,.059],[.987,.072,.015,.051,.05],[1.052,.217,.019,.046,.045],[1.052,.411,.044,.043,.044],[.946,.570,.074,.036,.035],[.825,.631,.111,.025,.025],[.753,.577,.143,.007,.006]];
 out.push(loft(Ts,lo?13:27,lo?8:14,flank,j,start,(t,r)=>tiger?col(ivory,dark,Math.max(sm((cos(t*38+.2*sin(r))-.18)*1.8),sm((t-.85)*8))):col('#413052','#9c75b2',t*t*.77+.06*cos(r*4)),[0,1,0],null,.65));
 return out;
}
const absSin=a=>Math.abs(sin(a));
function felMotion(t,j,cat){
 const w=.74,tau=TAU*0.36, step=(1-cos(t*tau))*.5, sniff=sin(t*1.65), pulse=sm((sin(t*.89-1.2)-.56)*2.5), flick=sin(t*3.4)*sm((sin(t*1.33)-.63)*3);
 if(j==='tail')return[(cat?.28:.135)*sin(t*2.8),.19*sin(t*2.1), (cat?.27:.14)*sin(t*2.36)+.068*flick,.007*sin(t*2),0];
 if(j==='head')return [.048*sniff,.105*sin(t*1.26)+.05*flick,(cat?.09:.048)*pulse-.025*sniff,-.028*pulse,0];
 if(j==='earA'||j==='earB'){const s=j==='earA'?1:-1;return[.10*flick,.14*flick*s,.06*sin(t*2.3+.24*s),0,0]}
 if(j==='breath')return [.017*sin(t*3.1),0,(cat?.034:.018)*pulse,.018*sin(t*(cat?3.15:2.43)),0];
 if(j==='foreA')return [0,.012*pulse,(cat?.29:.165)*pulse,.062*pulse, (cat?-.066:-.043)*pulse];
 if(j==='foreB')return [.017*step,0,.036*sin(t*tau),.004*step,0];
 if(j==='hindA')return [.012*sin(t*2),0,-.034*pulse,.004*pulse,0];
 return [0,0,.032*pulse,0,0];
}
function makeFeline(id,tiger){
 OUT[id]={mesh:felid(tiger,false),meshLite:felid(tiger,true),color:tiger?'#b5d9ed':'#c89fda',
  zoom:tiger?.905:.93,pose:t=>[.18+.025*cos(t*1.9),.435+.24*sin(t*.64),-.016+.023*sin(t*1.37),tiger?.005:.015],
  articulate:(t,j)=>felMotion(t,j,!tiger)};
}
makeFeline('white-tiger',true);
makeFeline('ghost-cat',false);
function flightWing(s,lo,ray){
 const out=[],pivot=[s*(ray?.22:.12),.05,.06],outer=[s*(ray?.67:.57),.1,-.10],joint=s>0?'wingA':'wingB',tip=s>0?'tipA':'tipB';
 const light=ray?'#516781':'#72778c',base=ray?'#273d54':'#33394f',edge=ray?'#788fa2':'#ae9c8e';
 const N=lo?15:33,Mm=lo?7:13, Q=ray?[[.16,.035,.35,-.29,.05],[.34,.094,.46,-.48,.089],[.57,.12,.248,-.473,.072],[.83,.17,.014,-.263,.042],[1.133,.295,-.190,-.219,.015]]
 :[[.10,.055,.35,-.16,.054],[.25,.08,.408,-.22,.058],[.43,.104,.29,-.32,.048],[.67,.119,.14,-.433,.034],[.877,.17,-.09,-.53,.019],[1.13,.248,-.55,-.586,.003]];
 {
  const v=[],f=[],c=[];
  for(const side of [1,-1])for(let i=0;i<N;i++)for(let k=0;k<Mm;k++){
   const p=interp(Q,i/(N-1)), u=(k/(Mm-1)), ridge=sin(Math.PI*u)**.64;
   const y=p[1]+side*ridge*p[4]+(ray?-.17:.045)*(u-.45)**2;
   v.push([s*p[0],y,mix(p[2],p[3],u)]);
  }
  const run=N*Mm;
  for(let side=0;side<2;side++)for(let i=0;i<N-1;i++)for(let j=0;j<Mm-1;j++){
    const k=side*run+i*Mm+j,quart=[k,k+Mm,k+Mm+1,k+1],u=(i+.25)/(N-1),h=j/(Mm-1),vStripe=sm((cos(h*26+u*21)-.48)*2.5);
    if((s<0)!==!!side)quart.reverse();
    f.push(quart);
    const main=side?(ray?'#c9c7c3':'#aea2a0'):col(base,light,.28+.72*(1-h)*u);
    const fade=ray?(side?.085:.16):.14;
    c.push(col(main,edge,vStripe*fade +((h<.15&&!side)?.24:0)+((h>.88&&!side)?.11:0)));
   }
  out.push(M(v,f,base,joint,pivot,c,ray?.40:.69));
 }
 if(ray){
   if(!lo)for(let k=0;k<7;k++){
     const u=.15+k*.1, p=interp(Q,u), z=mix(p[2],p[3],.16+.07*sin(k*2)),y=p[1]+p[4]*.71;
     out.push(arc([[s*p[0],y,z],[s*(p[0]-.047),y+.011,z-.052],[s*(p[0]-.049),y-.005,z-.102]],.0085,'#9bbbb8',joint,pivot,6,4));
   }
 }else{
   for(let i=0;i<(lo?5:9);i++){
     const t=.28+(i+1)/(lo?6:10)*.65, p=interp(Q,t), z=mix(p[2],p[3],.64), E=mix(p[2],p[3],1)+.03;
     out.push(leaf([s*p[0],p[1]+p[4]*.68,z],[s*(p[0]+.113),p[1]-.026,E-.094],lo?.064:.038,p[4]*.38,
      col(base,edge,i===0?.32:.13+.12*sin(i*1.9)),[s*(p[0]+.088),p[1]+p[4]*.86,(z+E)*.5],(i===0&&t<.6)?tip:joint,(i===0&&t<.6)?outer:pivot));
   }
 }
 return out;
}
function flight(ray,lo){
  const out=[],base=ray?'#2a4258':'#514d63',pale=ray?'#cccdca':'#e0d3c4', trim=ray?'#83b7b4':'#caaa93', A=[0,.06,.16];
  if(ray){
   out.push(loft([[0,.05,.61,.058,.024],[0,.05,.50,.24,.072],[0,.05,.31,.359,.14],[0,.047,.042,.448,.166],[0,.015,-.22,.293,.118],[0,-.02,-.39,.142,.071],[0,-.013,-.53,.051,.032],[0,-.02,-.60,.027,.02]],lo?14:27,lo?12:22,base,'breathe',A,(t,r,p)=>col(base,pale,sm((-p[1]-.018)*15)*.94),[0,1,0],(t,a)=>1+.025*cos(a*8),.40));
   const tailA=[0,-.032,-.5];
   out.push(loft([[0,-.02,-.464,.05,.04],[0,.005,-.625,.035,.029],[.018,-.051,-.752,.03,.02],[.10,-.119,-.959,.017,.019],[.32,-.10,-1.116,.012,.015],[.417,-.027,-1.08,.003,.004]],lo?15:30,lo?7:11,base,'tail',tailA,(t,r)=>col(base,pale,sm(cos(t*55+r*.33)*2.6)*t*.34),[0,1,0],null,.34));
   for(const s of [-1,1]){
    const J=s<0?'hornB':'hornA', pivot=[s*.22,.049,.461];
    out.push(loft([[s*.22,.05,.397,.053,.05],[s*.24,.038,.501,.049,.043],[s*.267,-.006,.608,.044,.043],[s*.233,-.027,.707,.033,.035],[s*.179,-.005,.748,.013,.013],[s*.135,.025,.72,.003,.004]],lo?10:20,lo?7:12,base,J,pivot,(t,r,p)=>col(base,trim,clamp((t-.44)*1.18)+.04*cos(r*3)),[0,1,0],null,.46));
    out.push(ball([s*.239,.116,.469],[.045,.024,.035],'#111e33','breathe',A,lo?5:10,lo?6:9,null,.19));
    out.push(ball([s*.241,.14,.464],[.018,.006,.018],'#abcad0','breathe',A,4,6,null,.2));
    if(!lo)for(let k=0;k<5;k++){
     const x=s*(.135+k*.032),yy=-.094+.007*k;
     out.push(arc([[x,yy,.281-k*.018],[x+s*.016,yy-.008,.236-k*.017],[x+s*.012,yy-.011,.212-k*.019]],.009,'#777c8f','breathe',A,6,4));
    }
   }
   out.push(arc([[-.114,.008,.545],[-.05,-.009,.591],[.05,-.009,.591],[.112,.009,.546]],.016,'#101c2e','breathe',A,lo?8:16,5));
  }else{
   out.push(loft([[0,.09,.72,.02,.032],[0,.10,.592,.124,.111],[0,.06,.37,.147,.165],[0,.042,.20,.158,.177],[0,.00,-.07,.14,.119],[0,-.035,-.30,.098,.088],[0,-.053,-.42,.041,.041]],lo?13:23,lo?12:20,base,'neck',A,(t,r,p)=>col(base,pale,sm((-p[1]+.016)*8.8)*.85),[0,1,0],null,.73));
   out.push(loft([[0,.092,.594,.06,.041],[0,.079,.737,.054,.039],[0,.061,.84,.013,.012],[0,.054,.864,.003,.003]],lo?8:14,lo?7:10,'#81616c','neck',A,(t,r)=>col('#8e6b69','#2e3045',t*.85),[0,1,0],null,.51));
   for(const s of [-1,1]){
    out.push(ball([s*.11,.148,.553],[.026,.027,.044],'#23192e','neck',A,lo?5:9,lo?6:10,null,.18));
    out.push(ball([s*.13,.156,.567],[.008,.010,.012],'#f7d5b3','neck',A,4,6,null,.16));
    for(let i=0;i<(lo?2:4);i++)out.push(leaf([s*(.017+i*.016),-.035,-.30], [s*(.09+i*.033),-.116-.009*i,-.91-.048*i], .022+.004*i,.013,col(base,trim,.43+i*.10),[s*(.11+i*.036),-.061,-.59],s<0?'tailB':'tailA',[0,-.03,-.33]));
   }
  }
  out.push(...flightWing(-1,lo,ray),...flightWing(1,lo,ray));
  return out;
}
function flightAction(t,j,ray){
 const R=ray?sin(t*2.18):sin(t*4.25),W=ray?sin(t*2.18-.65):sin(t*4.25-.54);
 if(j.startsWith('wing'))return [.112*R,.04*W,(j.endsWith('A')?1:-1)*(ray?.24:.33)*R,0,0];
 if(j.startsWith('tip'))return [.14*W,.075*R,(j.endsWith('A')?1:-1)*((ray?.43:.57)*W*.7+.195*R),0,0];
 if(j.startsWith('horn'))return [.14*W,.20*sin(t*1.9+(j.endsWith('A')?0:1)),.051*R,.014*W,0];
 if(j.startsWith('tail'))return [.135*W,.28*sin(t*(ray?2.3:3.0)),.08*W,.014*R,0];
 return [.033*W,.08*sin(t*1.65),.022*R,0,0];
}
for(const [id,ray] of [['swift',false],['manta',true]])OUT[id]={mesh:flight(ray,false),meshLite:flight(ray,true),
 color:ray?'#8cbac7':'#cfb3ce',zoom:ray?.92:.95,
 pose:t=>[(ray?.73:-.54)+.12*sin(t*(ray?.88:1.87)),(ray?-.39:.27)+.24*sin(t*.72),-.025+.135*sin(t*(ray?1.29:1.75)),.043*sin(t*2.64)],
 articulate:(t,j)=>flightAction(t,j,ray)};
function horse(lo){
 const parts=[],navy='#364763', bronze='#6c999f',beige='#d2be9c',seam='#1c3a4c',ink='#a7cfcc',head=[-.139,.52,0];
 const rings=[[.293,-.51,0,.075,.062],[.177,-.37,0,.132,.117],[.101,-.24,0,.173,.183],[.128,-.062,0,.185,.262],[.092,.142,0,.162,.223],[.007,.287,0,.111,.168],[-.075,.459,0,.105,.146],[-.140,.589,0,.108,.124]];
 const armor=(t,r,p,k,i)=>{let low=cos(r)>.05, yellow=clamp((-p[0]+.21)*1.96);return col(col(low?bronze:navy,beige,yellow*.42),seam,sm((cos(t*60)-.73)*3)*.69)};
 parts.push(loft(rings,lo?20:38,lo?13:24,bronze,'trunk',[.11,-.24,0],armor,[0,0,1],(t,r)=>1+.07*cos(r*7),.41));
 const current=[.287,-.463,0],tail=[[.286,-.46,0,.078,.066],[.353,-.61,.02,.074,.063],[.317,-.785,.035,.073,.056],[.194,-.905,.052,.056,.042],[.014,-.916,.066,.049,.037],[-.121,-.806,.084,.045,.034],[-.085,-.654,.103,.040,.028],[.044,-.615,.120,.035,.031],[.123,-.671,.137,.028,.026],[.088,-.735,.154,.020,.019],[.025,-.750,.171,.008,.009]];
 parts.push(loft(tail,lo?22:42,lo?9:17,bronze,'curl',current,(t,r)=>col(col(bronze,seam,.38+.27*t),ink,sm((cos(t*84+.42*sin(r))-.52)*2.5)*(.34-.102*t)),[0,1,0],(t,r)=>1+.05*cos(r*6),.39));
 const nose=[[-.620,.454,0,.039,.032],[-.577,.471,0,.070,.046],[-.494,.489,0,.060,.058],[-.374,.505,0,.073,.077],[-.295,.575,0,.116,.122],[-.180,.63,0,.174,.174],[-.082,.607,0,.140,.142],[-.016,.528,0,.086,.085]];
 parts.push(loft(nose,lo?16:25,lo?11:18,bronze,'head',head,(t,r,p)=>col(col(bronze,beige,sm((.55-p[1])*4)*.65),navy,sm((p[1]-.61)*6)*.55),[0,1,0],(t,r)=>1+.065*cos(r*4),.42));
 for(const s of [-1,1]){
  const x=-.258,y=.617,z=s*.159;
  parts.push(ball([x,y,z],[.081,.056,.027],seam,'head',head,lo?6:10,lo?8:12,null,.43));
  parts.push(ball([x-.012,y,z+s*.022],[.051,.043,.014],'#bea775','head',head,lo?5:8,lo?7:10,null,.22));
  parts.push(ball([x-.023,y,z+s*.033],[.022,.034,.008],'#171d40','head',head,lo?5:7,lo?6:10,null,.15));
  parts.push(ball([x-.031,y+.019,z+s*.039],[.014,.009,.005],'#ece0b6','head',head,4,6,null,.12));
  const J=s>0?'ventralA':'ventralB',a=[-.115,.387,s*.11];
  for(let i=0;i<(lo?3:6);i++)parts.push(leaf([a[0]+.021*i,a[1]-.012*i,a[2]], [.131-.029*i,.382-.043*i,s*(.341+.013*i)],lo?.036:.022,.012,col(bronze,ink,.53+i*.05),[.026+.011*i,.415-.030*i,s*.252],J,a));
 }
 const crest=[[-.274,.672,0],[-.219,.776,.002],[-.118,.813,.009],[-.009,.738,.007],[.046,.609,.011],[.084,.524,.008]];
 for(let i=0;i<crest.length;i++){
  const [x,y,z]=crest[i], e=i<3?.092:.074;
  parts.push(leaf([x-.04,y-.026,z],[x+.065,y+e,z+.018],.027,.047,col(seam,ink,.29+i*.063),[x+.025,y+.045,z], 'head',head));
 }
 const fan=[.249,.152,.009];
 for(let i=0;i<(lo?4:8);i++){
   let u=i/(lo?3:7),y=.294-u*.41,x=.263+.31*sin((u*.84+.07)*Math.PI);
   parts.push(leaf([.195+.054*sin(u*4.5), .273-u*.33,.008], [x,y,.012+u*.025],lo?.048:.033,.019,col(navy,ink,.62+.17*cos(u*5)), [x-.077,y+.113,.029],'dorsal',fan));
 }
 if(!lo)for(const s of [-1,1])for(let k=0;k<8;k++){
   const t=(k+2)/11,p=interp(rings,t);
   for(let h=0;h<2;h++){
    const start=[p[0]+(h?-.055:.07),p[1]+.056,s*(p[3]*.97+p[4]*.09)];
    const end=[start[0]-.009,start[1]-.043,s*(Math.abs(start[2])+.029)];
    parts.push(leaf(start,end,.023,.011,col(beige,bronze,.16+.44*h),null,'trunk',[.11,-.24,0]));
   }
 }
 return parts;
}
OUT['sea-horse']={mesh:horse(false),meshLite:horse(true),color:'#a1cbbd',zoom:1.07,
 pose:t=>[.135+.036*sin(t*1.54),.36+.20*sin(t*.88),-.063+.065*sin(t*1.8),.058*sin(t*1.87)],
 articulate(t,j){
  if(j==='curl')return [.099*sin(t*2.1),.194*sin(t*2.05), .152*sin(t*1.9),.007*sin(t*2.2),0];
  if(j==='dorsal')return [.26*sin(t*8.2),.281*sin(t*8.8),-.052*sin(t*4.4),0,0];
  if(j.startsWith('ventral'))return [(.28*sin(t*6.85))*(j.endsWith('A')?1:-1),.152*sin(t*6.87),.09*cos(t*5.8),0,0];
  if(j==='head')return [.045*sin(t*2.24),.083*sin(t*1.98),.098*cos(t*1.62),.018*sin(t*2.32),0];
  return [.021*cos(t*1.39),0,-.03*sin(t*1.82),-.014*sin(t*2.3),0]
 }};
function turtle(lo){
 const out=[], green='#4e6158', jade='#677c69',gold='#a78d65',dark='#2a423f', darkShell='#384c49', lighter='#819285',fur='#8c9b71';
 const Y=.367,SX=.805,SZ=.566, belly=-.29;
 const p=(rho,a,off=0)=>[rho*SX*cos(a),belly+(Y-belly)*sqrt(Math.max(.004,1-rho*rho))+off,rho*SZ*sin(a)]; 
 const v=[],f=[],cs=[],K=lo?13:31,N=lo?6:16;
 for(let i=0;i<N;i++)for(let k=0;k<K;k++)v.push(p(.012+.988*i/(N-1),TAU*k/K));
 for(let i=0;i<N-1;i++)for(let k=0;k<K;k++){let l=(k+1)%K;f.push([i*K+k,(i+1)*K+k,(i+1)*K+l,i*K+l]);cs.push(shade(darkShell,.06*sin(i*2+k*1.5)))}
 out.push(M(v,f,darkShell,undefined,undefined,cs,.57));
 out.push(loft([[-.785,-.266,0,.089,.025],[-.595,-.303,0,.392,.131],[-.20,-.339,0,.483,.164],[.19,-.339,0,.449,.166],[.534,-.310,0,.303,.124],[.722,-.267,0,.039,.038]],lo?7:20,lo?8:18,'#646953',null,null,(u,r,p)=>col('#62716c',dark,sm((-p[1]-.336)*9)*.65),[0,1,0],null,.64));
 /* Individual fitted horn scutes on one dark shell. Their bevels have actual
    relief; inset rings gather around the center rather than a drawn checkerboard. */
 const panels=[[0,.0,0.219,0.219]];
 for(let i=0;i<7;i++)panels.push([.409,TAU*i/7,.245,.193]);
 for(let i=0;i<12;i++)panels.push([.750,TAU*(i+.5)/12,.205,.179]);
 function tile(rho,a,L,U,index){
   const cx=rho*cos(a),cz=rho*sin(a),V=lo?5:8;
   const verts=[],faces=[],colors=[],steps=lo?3:6,palette=col(jade,lighter,.31+.29*sin(index*8.71));
   for(let i=0;i<steps;i++){
    const u=(i/(steps-1)),n=.09+.91*u;
    for(let j=0;j<V;j++){
     const z=TAU*j/V+.375, x=cx+n*(L*cos(z)*cos(a)-U*sin(z)*sin(a)), y=cz+n*(L*cos(z)*sin(a)+U*sin(z)*cos(a));
     const bevel=.006+.026*sm((1-u)*3)+.009*(1-u)+((i%2===0&&!lo)?.008:0);
     verts.push(p(Math.min(.998,Math.hypot(x,y)),Math.atan2(y,x),bevel));
    }
   }
   const i0=verts.length;verts.push(p(rho,a,.069));
   for(let k=0;k<V;k++)faces.push([i0,(k+1)%V,k]),colors.push(shade(palette,.14));
   for(let i=0;i<steps-1;i++)for(let j=0;j<V;j++){let k=(j+1)%V;faces.push([i*V+j,i*V+k,(i+1)*V+k,(i+1)*V+j]);colors.push(col(shade(palette,.04*sin(j*1.7)+.06*sin(i*2)),i===steps-2?darkShell:gold,i===steps-2?.29:((i%2)?(.22+.07*sin(index)):.07)))}
   return M(verts,faces,palette,undefined,undefined,colors,.59);
 }
 panels.forEach((m,i)=>out.push(tile(...m,i)));
 const collar=[-.656,-.286,0],G=[[-1.10,-.209,0,.058,.051],[-1.043,-.194,0,.147,.106],[-.93,-.178,0,.156,.143],[-.824,-.221,0,.110,.113],[-.717,-.279,0,.086,.092],[-.593,-.306,0,.06,.064]];
 out.push(loft(G,lo?13:24,lo?11:19,jade,'neck',collar,(t,r,p)=>col(col(green,fur,sm((-p[1]-.172)*8)*.64),dark,.3*sm((cos(50*t+r*4.1)-.42)*2.6)*t),[0,1,0],(t,r)=>1+.04*cos(r*5),.69));
 for (const s of [-1,1]){
   const z=s*.134,x=-.983,y=-.134;
   out.push(ball([x,y,z],[.042,.041,.024],dark,'neck',collar,lo?5:8,lo?6:10));
   out.push(ball([x-.008,y,z+s*.020],[.020,.019,.009],'#c6aa6d','neck',collar,lo?5:7,lo?6:8,null,.22));
   out.push(ball([x-.009,y,z+s*.025],[.009,.013,.005],'#1d2425','neck',collar,4,6,null,.18));
   out.push(arc([[-1.079,-.253,s*.098],[-1.027,-.270,s*.126],[-.947,-.253,s*.143],[-.910,-.229,s*.132]],.013,dark,'neck',collar,lo?7:14,5));
   for(const fore of [true,false]){
    const x=fore?-.498:.474,z=s*(fore?.311:.36),a=[x,-.31,z],j=(fore?'foot':'heel')+(s===1?'A':'B'),y=-.6;
    out.push(loft([[x,-.285,z,.107,.11],[x-.037,-.364,z+s*.082,.105,.099],[x-.045,-.485,z+s*.134,.097,.081],[x-.063,y+.03,z+s*.134,.077,.079],[x-.131,y+.02,z+s*.136,.048,.054]],lo?6:14,lo?7:12,green,j,a,(u,r)=>col(green,fur,.31*u+sm((sin(u*47+r*4)-.48)*3)*.28),[0,1,0],(t,r)=>1+.051*cos(r*6),.70));
    for(let k=0;k<(lo?2:4);k++){
     const zz=z+s*.131+(.026*k-.037),xx=x-.125-.026*cos(k*1.25);
     out.push(loft([[xx,y+.047,zz,.022,.022],[xx-.054,y+.021,zz,.014,.018],[xx-.082,y+.003,zz,.003,.005]],lo?4:7,lo?4:7,'#aa9c78',j,a,null,[0,1,0],null,.52));
    }
   }
 }
 const r=[.616,-.293,0];out.push(loft([[.61,-.285,0,.070,.068],[.747,-.316,-.014,.062,.055],[.91,-.357,.025,.044,.039],[1.025,-.342,.072,.024,.020],[1.084,-.322,.12,.004,.004]],lo?10:17,lo?7:10,jade,'tail',r,(t,ang)=>col(green,dark,t*.60+sm((cos(t*30+ang)-.67)*3)*.25),[0,1,0],null,.63));
 return out;
}
OUT['dark-turtle']={mesh:turtle(false),meshLite:turtle(true),color:'#9caf9f',zoom:1.02,
 pose:t=>[.29+.058*sin(t*.88),.40+.20*sin(t*1.1),-.008+.012*sin(t*1.51),-.058],
 articulate(t,j){let e=sm((sin(t*1.3)-.06)*1.4);
  if(j==='neck')return [.036*sin(t*1.87),.145*sin(t*1.36),-.11*e,.056*e,-.086*e];
  if(j==='tail')return [.046*sin(t*1.76),.31*sin(t*1.43),.012*sin(t*1.27),0,0];
  if(j==='footA')return [.025*e,.015*sin(t*1.4),-.195*e,.042*e,-.028*e];
  if(j==='heelB')return [0,.032*e,.07*e,.017*e,.014*e];
  return [0,0,.03*sin(t*1.41),.004*sin(t*1.28),0];
 }};
})();
