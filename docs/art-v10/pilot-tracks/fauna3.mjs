/* Original pose overlays for signed formal models. No combat values, clips or meshes changed. */
const e=(t,a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
const a=(t,i,j,k,l)=>e(t,i,j)-e(t,k,l);
const p=(t,i,j)=>{const u=(t-i)/(j-i);return u>0&&u<1?Math.sin(Math.PI*u)**2:0};
const pair=['L','R'],sgn=s=>s==='L'?1:-1,dd=i=>String(i).padStart(2,'0');
const tag=i=>i>=0?'+'+i:String(i);
const snap3=(v)=>v.map(x=>Math.abs(x)<1e-11?0:x);

const rests={"mammoth":{"Root":[[0,0.04,0],[-0.7071068,0,0,0.7071068],[0,0,0,1]],"Rump":[[0,1.125,0.71],[-0.7071068,0,0,0.7071068],[-0.7071068,0,0,0.7071068]],"Chest":[[0,1.125,0.3600001],[-0.6230557,0,0,0.7821775],[-0.7071068,0,0,0.7071068]],"Head":[[0,1.3300001,-0.66],[-0.6710053,0,0,0.7414525],[-0.7071068,0,0,0.7071068]],"Trunk00":[[0,1.4079999,-1.1089999],[0.8996224,0,0,-0.4366687],[-0.7071068,0,0,0.7071068]],"Trunk01":[[0,1.308,-1.2359999],[0.9868019,0,0,-0.1619323],[-0.7071068,0,0,0.7071068]],"Trunk02":[[0,1.1390002,-1.2930001],[0.9992268,0,0,-0.0393175],[-0.7071068,0,0,0.7071068]],"Trunk03":[[0,0.936,-1.3089999],[0.9969546,0,0,-0.077984],[-0.7071068,0,0,0.7071068]],"Trunk04":[[0,0.7200001,-1.343],[0.9930728,0,0,-0.1175004],[-0.7071068,0,0,0.7071068]],"Trunk05":[[0,0.5200002,-1.391],[0.9482395,0,0,-0.3175561],[-0.7071068,0,0,0.7071068]],"Trunk06":[[0,0.406,-1.4770001],[-0.7385011,-0.0329296,-0.0329296,0.6726421],[-0.7071068,0,0,0.7071068]],"Trunk07":[[0.0089999,0.3970002,-1.5729999],[-0.4266375,-0.0784913,-0.0784912,0.8975849],[-0.7071068,0,0,0.7071068]],"foreRupper":[[-0.3129999,1.2919998,-0.32],[0.9947312,-0.0346626,-0.0346626,-0.090038],[-0.7071068,0,0,0.7071068]],"foreRshin":[[-0.353,0.7700001,-0.414],[0.9994184,0.0190322,0.0190323,-0.0209363],[-0.7071068,0,0,0.7071068]],"foreRfoot":[[-0.336,0.333,-0.432],[0.9171636,-0.0350244,-0.0350244,-0.3954206],[-0.7071068,0,0,0.7071068]],"hindRupper":[[-0.299,1.13,0.6600001],[0.9959269,-0.0428704,-0.0428704,-0.0667368],[-0.7071068,0,0,0.7071068]],"hindRshin":[[-0.342,0.6639999,0.599],[0.988914,-0.0187724,-0.0187724,0.1460971],[-0.7071068,0,0,0.7071068]],"hindRfoot":[[-0.355,0.271,0.7180001],[0.8796118,-0.0151652,-0.0151652,-0.4752085],[-0.7071068,0,0,0.7071068]],"foreLupper":[[0.313,1.2920001,-0.4469999],[0.9947312,0.0346626,0.0346626,-0.090038],[-0.7071068,0,0,0.7071068]],"foreLshin":[[0.353,0.7700001,-0.541],[0.9994184,-0.0190322,-0.0190323,-0.0209363],[-0.7071068,0,0,0.7071068]],"foreLfoot":[[0.336,0.3330001,-0.559],[0.9171636,0.0350244,0.0350244,-0.3954206],[-0.7071068,0,0,0.7071068]],"hindLupper":[[0.299,1.1300001,0.787],[0.9959269,0.0428704,0.0428704,-0.066737],[-0.7071068,0,0,0.7071068]],"hindLshin":[[0.342,0.6639999,0.7259999],[0.9889139,0.0187724,0.0187724,0.1460972],[-0.7071068,0,0,0.7071068]],"hindLfoot":[[0.355,0.2709999,0.8449999],[0.8796117,0.0151652,0.0151652,-0.4752086],[-0.7071068,0,0,0.7071068]],"Plate-1":[[-0.3549999,1.415,-0.3849999],[-0.622041,0,0,0.7829846],[-0.7071068,0,0,0.7071068]],"Ear-1":[[-0.2669998,1.465,-0.8199999],[0.9583014,-0.1893422,-0.1893422,0.0997873],[-0.7071068,0,0,0.7071068]],"Plate1":[[0.3549999,1.415,-0.3849999],[-0.622041,0,0,0.7829846],[-0.7071068,0,0,0.7071068]],"Ear1":[[0.2669998,1.465,-0.8199999],[0.9583014,0.1893422,0.1893422,0.0997873],[-0.7071068,0,0,0.7071068]]},"jade-emperor":{"V00":[[0.530023,0.0375511,0.4648662],[-0.2060291,0.6431015,0.6431015,0.3610996],[0,0,0,1]],"V01":[[0.3813052,0.0554812,0.6031704],[-0.3256055,0.5990345,0.5990343,0.4198769],[0,0,0,1]],"V02":[[0.1972712,0.0699621,0.6947107],[-0.4178932,0.5402132,0.5402132,0.4916347],[0,0,0,1]],"V03":[[-0.0075853,0.083944,0.7307252],[-0.4967132,0.4698887,0.4698887,0.5582878],[0,0,0,1]],"V04":[[-0.2166842,0.0976443,0.7068882],[-0.5635143,0.3897672,0.3897672,0.6153168],[0,0,0,1]],"V05":[[-0.4126995,0.1106701,0.6237749],[-0.6179047,0.3015413,0.3015413,0.66056],[0,0,0,1]],"V06":[[-0.578996,0.1224321,0.4869296],[-0.6591043,0.2070225,0.2070225,0.6927228],[0,0,0,1]],"V07":[[-0.7010385,0.1323413,0.3065127],[-0.686343,0.1081536,0.1081536,0.7110126],[0,0,0,1]],"V08":[[-0.7676575,0.1399391,0.0965553],[-0.6990193,0.0069864,0.0069864,0.7150346],[0,0,0,1]],"V09":[[-0.7720593,0.1449845,-0.1261292],[-0.6967855,-0.0943631,-0.0943631,0.7047561],[0,0,0,1]],"V10":[[-0.7124929,0.1475002,-0.3432911],[-0.6795895,-0.1937735,-0.1937734,0.6804865],[0,0,0,1]],"V11":[[-0.5925062,0.147778,-0.5367399],[-0.6476833,-0.2891758,-0.2891758,0.6428538],[0,0,0,1]],"V12":[[-0.4207648,0.1463438,-0.6898667],[-0.6016114,-0.3786031,-0.3786031,0.5927758],[0,0,0,1]],"V13":[[-0.2104367,0.1438896,-0.7890683],[-0.542178,-0.4602234,-0.4602234,0.5314432],[0,0,0,1]],"V14":[[0.0218121,0.141181,-0.8249468],[0.4703989,0.5323653,0.5323654,-0.4603249],[0,0,0,1]],"V15":[[0.2571375,0.1389544,-0.7931846],[0.3874001,0.5935414,0.5935414,-0.3812326],[0,0,0,1]],"V16":[[0.4760454,0.1378171,-0.6950096],[0.2941388,0.6424702,0.6424703,-0.2965577],[0,0,0,1]],"V17":[[0.6600065,0.1381634,-0.5372078],[-0.3942874,-0.386228,-0.386228,0.739049],[0,0,0,1]],"V18":[[0.7729399,0.1885677,-0.5739021],[-0.2662299,-0.2968541,-0.2968541,0.8676848],[0,0,0,1]],"V19":[[0.8651704,0.2820015,-0.6130516],[-0.1659084,-0.1986496,-0.1986496,0.9452783],[0,0,0,1]],"V20":[[0.9371305,0.4231637,-0.6513136],[-0.0758875,-0.0953585,-0.0953585,0.9879548],[0,0,0,1]],"V21":[[0.9720282,0.5900546,-0.6739762],[-0.0457864,-0.0526267,-0.0526267,0.9961749],[0,0,0,1]],"V22":[[0.9920977,0.7712733,-0.6896564],[-0.0370841,-0.0369298,-0.0369298,0.9979465],[0,0,0,1]],"V23":[[1.0062404,0.95526,-0.7028448],[-0.0964332,-0.074517,-0.074517,0.989745],[0,0,0,1]],"V24":[[1.0352162,1.1289432,-0.7350259],[-0.2175969,-0.1238617,-0.1238617,0.9601917],[0,0,0,1]],"V25":[[1.0839413,1.2750047,-0.799686],[-0.4610987,-0.1728261,-0.1728261,0.8530242],[0,0,0,1]],"Wide_crest":[[1.1990495,1.3670259,-1.0296996],[-0.7389719,-0.1258352,-0.1258352,0.6498088],[0,0,0,1]],"Low_labial_joint":[[1.207438,1.3150538,-1.0519884],[-0.7443526,-0.1256322,-0.1256322,0.6437175],[0,0,0,1]],"Shield_rib_L00":[[0.9640017,0.5516695,-0.6687641],[-0.2344215,0.5409794,0.5409793,0.5997743],[0,0,0,1]],"Shield_rib_R00":[[0.9640018,0.5516697,-0.6687639],[-0.2344213,-0.5409794,-0.5409794,0.5997743],[0,0,0,1]],"Shield_rib_L01":[[0.9874817,0.7295932,-0.6860502],[-0.2895693,0.5589763,0.5589762,0.5396674],[0,0,0,1]],"Shield_rib_R01":[[0.9874816,0.7295932,-0.68605],[-0.2895693,-0.5589763,-0.5589762,0.5396674],[0,0,0,1]],"Shield_rib_L02":[[1.0029874,0.9129432,-0.6998113],[-0.3722445,0.5727208,0.5727206,0.4532285],[0,0,0,1]],"Shield_rib_R02":[[1.0029875,0.9129431,-0.6998113],[0.3722446,0.5727208,0.5727206,-0.4532285],[0,0,0,1]],"Shield_rib_L03":[[1.0285519,1.0889959,-0.7276241],[-0.4641519,0.5717607,0.5717607,0.3615833],[0,0,0,1]],"Shield_rib_R03":[[1.0285522,1.0889961,-0.7276241],[0.4641519,0.5717606,0.5717607,-0.3615833],[0,0,0,1]],"Shield_rib_L04":[[1.0727346,1.2414105,-0.7848141],[-0.5385111,0.5592533,0.5592534,0.2906495],[0,0,0,1]],"Shield_rib_R04":[[1.0727346,1.2414106,-0.784814],[0.5385111,0.5592533,0.5592534,-0.2906495],[0,0,0,1]],"Shield_rib_L05":[[1.1392026,1.3376639,-0.8881229],[0.5944231,-0.5428724,-0.5428724,-0.2392492],[0,0,0,1]],"Shield_rib_R05":[[1.139203,1.337664,-0.8881228],[0.5944231,0.5428724,0.5428724,-0.2392492],[0,0,0,1]]},"gold-croc":{"Root":[[0,0.007,0],[-0.7071068,0,0,0.7071068],[0,0,0,1]],"Dorsal0":[[0,0.34,-0.287],[-0.6446069,0,0,0.7645141],[-0.7071068,0,0,0.7071068]],"Dorsal1":[[0,0.34,-0.06],[-0.6446069,0,0,0.7645141],[-0.7071068,0,0,0.7071068]],"Dorsal2":[[0,0.34,0.183],[-0.6446069,0,0,0.7645142],[-0.7071068,0,0,0.7071068]],"Dorsal3":[[0,0.34,0.437],[-0.644607,0,0,0.7645141],[-0.7071068,0,0,0.7071068]],"Head":[[0,0.412,-0.5999999],[-0.6969362,0,0,0.7171331],[-0.7071068,0,0,0.7071068]],"Jaw":[[0,0.414,-0.743],[-0.7266274,0,0,0.6870318],[-0.7071068,0,0,0.7071068]],"Tail0":[[0,0.2979999,0.6260001],[0.7252747,0,0,0.6884596],[-0.7071068,0,0,0.7071068]],"Tail1":[[0,0.282,0.9329998],[0.7711437,0.1440823,0.1440826,0.6031731],[-0.7071068,0,0,0.7071068]],"Tail2":[[0.013,0.22,1.1939999],[0.6971813,0.3318915,0.3318915,0.5418804],[-0.7071068,0,0,0.7071068]],"Tail3":[[0.043,0.1639999,1.4779998],[0.3965416,0.6212594,0.6212595,0.2661355],[-0.7071068,0,0,0.7071068]],"Tail4":[[0.073,0.1479999,1.6599997],[0.5437288,0.5078158,0.5078159,0.4342871],[-0.7071068,0,0,0.7071068]],"Tail5":[[0.1000001,0.1219998,1.9000003],[0.5219543,0.5391351,0.5391353,0.3824006],[-0.7071068,0,0,0.7071068]],"foreRU":[[-0.2210001,0.372,-0.354],[0.7909009,-0.4052059,-0.4052058,-0.2146908],[-0.7071068,0,0,0.7071068]],"foreRS":[[-0.439,0.217,-0.3569999],[0.9031008,-0.1309626,-0.1309626,-0.3874358],[-0.7071068,0,0,0.7071068]],"foreRF":[[-0.503,0.091,-0.483],[-0.776526,0.0093562,0.0093562,0.6299463],[-0.7071068,0,0,0.7071068]],"hindRU":[[-0.213,0.325,0.5790001],[0.7424615,-0.4056552,-0.4056552,-0.3458883],[-0.7071068,0,0,0.7071068]],"hindRS":[[-0.4809999,0.194,0.5229999],[0.8501662,-0.3085814,-0.3085814,0.2945718],[-0.7071068,0,0,0.7071068]],"hindRF":[[-0.543,0.079,0.648],[-0.7687904,0.0284547,0.0284547,0.6382334],[-0.7071068,0,0,0.7071068]],"foreLU":[[0.221,0.372,-0.4090001],[0.7909009,0.4052059,0.4052058,-0.2146908],[-0.7071068,0,0,0.7071068]],"foreLS":[[0.439,0.217,-0.4119999],[0.9031008,0.1309626,0.1309626,-0.3874357],[-0.7071068,0,0,0.7071068]],"foreLF":[[0.503,0.091,-0.538],[-0.7765259,-0.0093562,-0.0093562,0.6299463],[-0.7071068,0,0,0.7071068]],"hindLU":[[0.213,0.325,0.524],[0.7424615,0.4056552,0.4056552,-0.3458883],[-0.7071068,0,0,0.7071068]],"hindLS":[[0.4809999,0.1939999,0.4679999],[0.8501662,0.3085814,0.3085814,0.2945718],[-0.7071068,0,0,0.7071068]],"hindLF":[[0.543,0.079,0.593],[-0.7687904,-0.0284546,-0.0284547,0.6382335],[-0.7071068,0,0,0.7071068]]}};
const add=(u,v)=>u.map((x,i)=>x+v[i]),sub=(u,v)=>u.map((x,i)=>x-v[i]),scale=(u,s)=>u.map(x=>x*s);
const dot=(u,v)=>u.reduce((d,x,i)=>d+x*v[i],0), mag=u=>Math.hypot(...u),normalize=u=>scale(u,1/Math.max(1e-10,mag(u)));
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
const qmul=([x,y,z,w],[u,v,s,t])=>[w*u+x*t+y*s-z*v,w*v+y*t+z*u-x*s,w*s+z*t+x*v-y*u,w*t-x*u-y*v-z*s];
const qinv=([x,y,z,w])=>[-x,-y,-z,w];
const axis=(i,q)=>{const d=[0,0,0,Math.cos(q/2)];d[i]=Math.sin(q/2);return d};
const toQ=(x=0,y=0,z=0)=>qmul(qmul(axis(1,y),axis(0,x)),axis(2,z));
const I=toQ(),O=[0,0,0];
const rotate=(u,r)=>qmul(qmul(r,[...u,0]),qinv(r)).slice(0,3);
const between=(u,v)=>{const U=normalize(u),V=normalize(v),d=cross(U,V);return normalize([...d,Math.max(.0001,1+dot(U,V))]);};
const eq=([x,y,z,w])=>[
 Math.atan2(-2*(y*z-x*w),1-2*(x*x+y*y)),Math.asin(Math.max(-1,Math.min(1,2*(x*z+y*w)))),Math.atan2(-2*(x*y-z*w),1-2*(y*y+z*z))
];
function support(id,ctx){
 const refs=rests[id],at=n=>refs[n][0];
 const place=(n,pt,r)=>{
  const [o,q,parent]=refs[n];
  ctx.shift(n,...snap3(rotate(sub(pt,o),qinv(parent))));
  ctx.bend(n,...snap3(eq(qmul(qmul(qinv(q),r),q))));
 };
 const group=(n,d,r)=>{const b=at(n),target=add(b,d);
  return {point:m=>add(target,rotate(sub(at(m),b),r)), place:m=>place(m,add(target,rotate(sub(at(m),b),r)),r),r,target};
 };
 const chain=(ns,base,rb,angs)=>{
  let pos=base;
  const rr=[];
  for(let i=0;i<ns.length;i++){
   const [x,y,z]=angs(i);
   const delta=qmul(rb,toQ(x,y,z));
   if(i){const segment=rotate(sub(at(ns[i]),at(ns[i-1])),rr[i-1]);pos=add(pos,segment);}
   rr.push(delta);place(ns[i],pos,delta);
  }
  return {r:rr.at(-1),at:pos};
 };
 // A two-segment leg whose pivots are Armature siblings. Foot orientation
 // remains the signed neutral when planted, and rotates only during swing.
 const leg=(list,base,target,foot=I,rPole=I)=>{
  const [u,k,f]=list,U=at(u),K=at(k),F=at(f);
  const len1=mag(sub(K,U)),len2=mag(sub(F,K)),origDir=normalize(sub(F,U));
  const axis0=sub(K,U),perp=sub(axis0,scale(origDir,dot(axis0,origDir)));
  const path=sub(target,base),n=normalize(path),d=Math.min(Math.max(mag(path),Math.abs(len2-len1)+.00001),len1+len2-.00001);
  const pole=rotate(perp,rPole),normal=normalize(sub(pole,scale(n,dot(pole,n))));
  const along=(d*d+len1*len1-len2*len2)/(2*d), h=Math.sqrt(Math.max(0,len1*len1-along*along));
  const knee=add(base,add(scale(n,along),scale(normal,h))),toe=add(base,scale(n,d));
  place(u,base,between(axis0,sub(knee,base)));
  place(k,knee,between(sub(F,K),sub(toe,knee)));
  place(f,toe,foot);
 };
 return {at,place,group,chain,leg};
}
const mammothLegs=(rig,chest,rump,offset)=>{
 for(const s of pair)for(const b of ['fore','hind']){
  const m=b==='fore'?chest:rump;
  const names=['upper','shin','foot'].map(part=>b+s+part);
  const d=offset(s,b);
  rig.leg(names,m.point(names[0]),add(rig.at(names[2]),d),toQ(Math.min(.23,Math.max(0,d[1])*1.6)),m.r);
 }
};
function pachy(ctx,{ch=O,chQ=I,ru=O,ruQ=I,headQ=I,plates=O,trunk=()=>O,hoof=()=>O,ears=0}){
 const r=support('mammoth',ctx),chest=r.group('Chest',ch,chQ),rump=r.group('Rump',ru,ruQ);
 chest.place('Chest');rump.place('Rump');
 const h=r.group('Head',sub(chest.point('Head'),r.at('Head')),qmul(chQ,headQ));h.place('Head');
 r.chain(Array.from({length:8},(_,i)=>'Trunk0'+i),h.point('Trunk00'),h.r,trunk);
 for(const [i,s] of pair.entries()){
  const n=i===0?'1':'-1', plate='Plate'+n, ear='Ear'+n;
  const [a,b,c]=plates;
  r.place(plate,chest.point(plate),qmul(chQ,toQ(a,b*sgn(s),c*sgn(s))));
  r.place(ear,h.point(ear),qmul(h.r,toQ(.12*ears,sgn(s)*.36*ears, .13*ears)));
 }
 mammothLegs(r,chest,rump,hoof);
}
const mammoth={
 'front-step':ctx=>{
  const {t}=ctx, up=a(t,0,.26,.31,.53), push=a(t,.18,.54,.65,.98),weight=p(t,.44,.94);
  pachy(ctx,{ch:[.055*up-.032*push,-.045*up-.096*push,-.15*push],chQ:toQ(.036*up+.035*push,.07*push,-.046*up),
   ru:[-.046*up,-.019*weight,-.061*push],headQ:toQ(.12*push,0,-.034*push),
   ears:-.33*weight,trunk:i=>[.19*p(t,.07+.035*i,.68+.035*i),-.25*p(t,.15+.022*i,.68+.024*i)*(i+1)/8,0],
   hoof:(s,b)=>s==='L'&&b==='fore'?[.025*up,.13*up,-.19*a(t,.03,.46,.54,.98)]:O});
 },
 'facet-still':ctx=>{
  const {t}=ctx, press=a(t,0,.24,.65,1),shell=a(t,.10,.315,.64,.92),recoil=p(t,.42,.79);
  pachy(ctx,{ch:[0,-.12*press+.018*recoil,.059*press],ru:[0,-.075*press,.034*press],
   chQ:toQ(-.08*press,0,.015*recoil),headQ:toQ(.27*press),
   plates:[.07*shell,-.126*shell,.11*shell],
   ears:.45*press,trunk:i=>[-.22*shell+.12*p(t,.40+.021*i,.80+.02*i),.045*shell,0]});
 },
 'grind-facet':ctx=>{
  const {t}=ctx, anchor=a(t,0,.24,.64,1),twist=a(t,.12,.41,.54,.94), fold=p(t,.19,.88);
  pachy(ctx,{ch:[.067*twist,-.069*anchor,-.028*twist],ru:[-.039*twist,-.039*anchor,.058*twist],
   chQ:toQ(.045*anchor,.22*twist,-.13*twist),ruQ:toQ(0,-.035*twist,.035*twist),
   headQ:toQ(-.13*fold,-.33*twist,.10*twist),plates:[.098*fold,.105*twist,-.115*twist],
   ears:-.33*fold,trunk:i=>[.09*p(t,.12+.042*i,.60+.038*i),.28*p(t,.12+.021*i,.74+.023*i)*(.3+.085*i),0]});
 },
 'facet-drive':ctx=>{
  const {t}=ctx, lower=a(t,0,.24,.37,.53),drive=a(t,.27,.545,.65,.94),drag=p(t,.58,1);
  pachy(ctx,{ch:[-.11*drive,-.090*lower-.143*drive,-.223*drive+.080*lower],ru:[.075*drive,-.04*lower-.053*drive,-.081*drive],
   chQ:toQ( .092*lower+.12*drive,-.18*drive,.063*drive),ruQ:toQ(-.07*drive,.04*drive,.07*drive),
   headQ:toQ(-.23*drive,.095*drive),plates:[.13*drive,.059*drive,-.051*drive],ears:.32*lower-.31*drag,
   trunk:i=>[-.12*lower-.15*drive+.114*p(t,.50+.025*i,.77+.026*i),.42*drive*(.4+i*.06),0],
   hoof:(s,b)=>s==='R'&&b==='fore'?[-.033*drive,.081*p(t,.19,.57),-.12*a(t,.23,.55,.64,.96)]:O});
 }
};

/* Croc rig: distinct 4-root back plates, a jaw that shares a head frame but
   rotates around its own hinge, and six sibling tail sections. */
function croco(ctx,{center=()=>[O,I],headQ=I,jaw=0,tail=()=>O,hoof=()=>O}){
 const r=support('gold-croc',ctx),body=Array.from({length:4},(_,i)=>{
   const [d,q]=center(i), f=r.group('Dorsal'+i,d,q);f.place('Dorsal'+i);return f;
 });
 const h=r.group('Head',sub(body[0].point('Head'),r.at('Head')),qmul(body[0].r,headQ));
 h.place('Head');r.place('Jaw',h.point('Jaw'),qmul(h.r,toQ(-jaw)));
 r.chain(Array.from({length:6},(_,i)=>'Tail'+i),body[3].point('Tail0'),body[3].r,tail);
 for(const s of pair)for(const [z,b] of ['fore','hind'].entries()){
   const names=['U','S','F'].map(n=>b+s+n),g=body[z*3],d=hoof(s,b);
   r.leg(names,g.point(names[0]),add(r.at(names[2]),d),toQ(-Math.min(.18,Math.max(0,d[1])*2)),g.r);
 }
}
const croc={
 'g-croc-tooth':ctx=>{
  const {t}=ctx, lean=a(t,0,.20,.32,.49),pop=a(t,.26,.455,.56,.74),tap=p(t,.51,.96);
  croco(ctx,{center:i=>[[-.019*lean,-.041*lean*(1-i/4)-.014*pop,(i*.04-.136)*pop],toQ(.088*lean-.087*pop*(1-i/4),0,0)],
   headQ:toQ(.115*lean-.089*pop,.088*pop,0),jaw:.060*pop,
   tail:i=>[-.18*lean-.042*tap,-.148*p(t,.35+.026*i,.71+.025*i),0],
   hoof:(s,b)=>s==='R'&&b==='fore'?[-.027*lean,.041*p(t,.17,.56),-.082*a(t,.16,.42,.62,.96)]:O});
 },
 'g-croc-ridge':ctx=>{
  const {t}=ctx,brace=a(t,0,.26,.70,1), bank=a(t,.12,.345,.62,.93),push=p(t,.46,.83);
  croco(ctx,{center:i=>[[.052*bank, -.024*brace+.016*push*(1-i*.24),.032*brace],toQ(-.02*brace,-.04*bank*(1-i/4),.225*bank*(1-i*.14))],
   headQ:toQ(.04*push,.085*bank,-.15*bank),jaw:.024*push,
   tail:i=>[-.029*brace,.17*p(t,.20+.024*i,.68+.028*i),-.10*bank],
   hoof:(s,b)=>s==='L'&&b==='fore'?[.088*bank,.023*p(t,.10,.40),.017*bank]:O});
 },
 'g-croc-bite':ctx=>{
  const {t}=ctx,hold=a(t,0,.15,.32,.47),open=a(t,.10,.39,.43,.49),clap=a(t,.38,.52,.555,.77),returning=p(t,.57,1);
  croco(ctx,{center:i=>[[0,.035*open*(1-i/4)-.013*clap,(i*.058-.15)*clap],toQ(-.044*open+.039*clap,0,0)],
   headQ:toQ(-.118*open+.065*clap,0,0),jaw:.23*open+.019*returning,
   tail:i=>[-.057*clap,.053*returning*(i+1)/6,.07*hold]});
 },
 'g-croc-roll':ctx=>{
  const {t}=ctx,set=a(t,0,.22,.32,.45), roll=a(t,.23,.52,.60,.86),lag=p(t,.47,1);
  croco(ctx,{center:i=>[[.049*set-.069*roll,-.039*set+.058*roll,.053*roll*(i-1)/2],toQ(-.044*roll,.14*roll*(i-1.5)/1.5,-.40*roll*(1-i*.082)+.080*set)],
   headQ:toQ(.05*set+.11*roll,-.17*roll,.185*roll),jaw:.096*p(t,.19,.69),
   tail:i=>[-.118*roll-.052*set, .42*p(t,.20+.039*i,.68+.036*i)-.20*set,-.17*lag*(1-i*.12)],
   hoof:(s,b)=>s==='R'&&b==='fore'?[.08*roll,.094*roll,-.04*roll]:O});
 }
};
/* Twelve real ribs follow neighbouring ring frames to open the mantle.
   Every coiled axial link is kept at its signed length. Tail/coil stay
   planted whenever the movement is only in the hood or head. */
function emperor(ctx,service){
 const r=support('jade-emperor',ctx),n=i=>'V'+dd(i);
 const P=(i)=>service.angles(i/25,i);
 const rotations=Array.from({length:26},(_,i)=>toQ(...P(i))),points=[r.at(n(0))];
 for(let i=1;i<26;i++){
  points.push(add(points[i-1],rotate(sub(r.at(n(i)),r.at(n(i-1))),toQ(...P(i-.5)))));
 }
 for(let i=0;i<26;i++)r.place(n(i),points[i],rotations[i]);
 const mount=(k,index)=>add(points[index],rotate(sub(r.at(k),r.at(n(index))),rotations[index]));
 for(const s of pair)for(let j=0;j<6;j++){
  const index=j<5?21+j:25, k='Shield_rib_'+s+dd(j), rr=rotations[index];
  const [x,y,z]=service.rib(j,sgn(s));
  r.place(k,mount(k,index),qmul(rr,toQ(x,y,z)));
 }
 const crown='Wide_crest',mandible='Low_labial_joint',rot=qmul(rotations[25],toQ(...service.face));
 r.place(crown,mount(crown,25),rot);
 r.place(mandible,add(mount(crown,25),rotate(sub(r.at(mandible),r.at(crown)),rot)),qmul(rot,toQ(service.jaw)));
}
const jade={
 'j-wet-ring':ctx=>{
  const {t}=ctx,sink=a(t,0,.27,.655,1),turn=a(t,.08,.39,.63,.94);
  emperor(ctx,{angles:q=>[.18*sink*e(q,.70,.94),-.37*turn*e(q,.69,1),.07*sink*e(q,.70,.92)],
   rib:(j,k)=>{const v=a(t,.033*j,.255+.024*j,.65,.92+.012*j);return [-.07*v,-k*.24*v,k*.12*v]},
   face:[.08*sink,-.14*turn,-.015*turn],jaw:.039*p(t,.46,.84)});
 },
 'j-dry-hiss':ctx=>{
  const {t}=ctx,neck=a(t,0,.26,.66,.95),surge=p(t,.17,.56)-.81*p(t,.36,.86);
  emperor(ctx,{angles:q=>[-.16*neck*e(q,.69,1),.22*surge*e(q,.7,.98),.075*neck*e(q,.7,.98)],
   rib:(j,k)=>{const v=a(t,.055*(5-j),.29+.043*(5-j),.65,.86+.024*(5-j));
    const tick=p(t,.20+.05*(5-j),.48+.055*(5-j))-.54*p(t,.34+.048*(5-j),.65+.055*(5-j));
    return [.043*v,k*(.13*v+.10*tick),-k*.06*v]},
   face:[-.08*neck,.27*surge,0],jaw:.14*p(t,.18,.52)+.08*p(t,.45,.79)});
 },
 'j-anise-fang':ctx=>{
  const {t}=ctx,pre=a(t,0,.24,.34,.46),coil=a(t,.23,.535,.60,.87),off=p(t,.56,1);
  emperor(ctx,{angles:q=>[.10*pre*e(q,.72,.96)+.42*coil*e(q,.75,.99),
     (.23*pre-.43*coil)*e(q,.69,.96),.15*coil*e(q,.70,1)],
   rib:(j,k)=>{const f=p(t,.245+.015*(5-j),.79+.022*(5-j));return [-.16*f,-k*.085*f,k*.10*f]},
   face:[-.14*coil,.20*pre-.39*coil,-.072*off],jaw:.215*p(t,.25,.58)});
 },
 'j-sweep-shed':ctx=>{
  const {t}=ctx,shook=p(t,.17,.57)-.71*p(t,.39,.89);
  emperor(ctx,{angles:(q,i)=>{
   const lead=p(t,.075+q*.51,.49+q*.50),reply=p(t,.23+q*.4,.63+q*.35);
   return [0,.192*lead*(1-e(q,.62,.83))-.111*reply*(1-e(q,.74,.97)),.045*shook*e(q,.69,1)]},
   rib:(j,k)=>{const pulse=p(t,.15+j*.055+(k>0?0:.09),.43+j*.055+(k>0?0:.09));return [.104*pulse,-k*.228*pulse,k*.067*pulse]},
   face:[.051*shook,-.172*shook,.11*shook],jaw:.045*p(t,.4,.76)});
 }
};

const wingRef={"evil-phoenix":{"ShoulderL":[-0.128235,0.6782407,0.5689204,-0.4470736],"ElbowL":[-0.0591145,0.6612584,0.5899879,-0.4595182],"WristL":[-0.2020028,0.7304373,0.628316,-0.1757137],"ShoulderR":[0.128235,0.6782407,0.5689204,0.4470736],"ElbowR":[0.0591145,0.6612584,0.5899879,0.4595182],"WristR":[0.2020028,0.7304373,0.628316,0.1757137]}};
function swing(bend,id,n,x,y,z){
 const w=wingRef[id][n];bend(n,...eq(qmul(qmul(qinv(w),toQ(x,y,z)),w)));
}
const fireWing=(bend,s,x,n,b,c)=>{
 const k=sgn(s);
 swing(bend,'evil-phoenix','Shoulder'+s,.075*x,k*(-1.06*n),k*(-.56*x));
 swing(bend,'evil-phoenix','Elbow'+s,.02*x,k*(-.18*n),k*(-.30*x+.14*b));
 swing(bend,'evil-phoenix','Wrist'+s,.07*c,k*(-.14*n),k*(.42*c));
};
const firePrim=(bend,s,t,head,stop,A,B)=>{
 const k=sgn(s);
 for(let j=0;j<7;j++){
  const f=p(t,head+j*.023,stop+j*.023);
  bend('Primary '+j+'.'+s,A*f*(.66+j*.075),k*.04*f,k*B*f);
 }
};
const fireTail=(bend,t,start,end,A)=>{
 for(let j=-3;j<=3;j++){
  const u=p(t,start+.022*Math.abs(j),end+.022*Math.abs(j));bend('Tail vane '+tag(j),.32*A*u,j*.12*A*u,.022*j*u)
 }
};
const fire={
 'ember-feather':({t,bend})=>{
  const lift=a(t,0,.23,.33,.58),drop=p(t,.27,.77);
  swing(bend,'evil-phoenix','ShoulderR',0,-.071*a(t,0,.049,.89,1),0);
  bend('Breast',-.12*lift+.045*drop,0,0);bend('Hawk neck',-.12*lift,.10*drop,-.04*lift);
  bend('Head',.18*drop,.13*lift,0);bend('Jaw',.094*drop,0,0);
  fireWing(bend,'L',-.25*lift,-.39*lift,.13*lift,-.19*drop);
  fireWing(bend,'R',-.092*lift,-.18*lift,.08*lift,-.11*drop);
  firePrim(bend,'L',t,.22,.74,-.42,.27);
  firePrim(bend,'R',t,.31,.76,-.15,.17);
  fireTail(bend,t,.33,.88,.23);
 },
 'fan-cinders':({t,bend})=>{
  const prep=a(t,0,.19,.27,.42), flick=a(t,.175,.375,.43,.71),spread=p(t,.36,.94);
  swing(bend,'evil-phoenix','ShoulderR',0,-0.12*a(t,0,.040,.94,1),0.09*a(t,0,.06,.952,1));
  bend('Body',-.06*prep+.055*flick,-.08*flick,-.04*flick);bend('Head',.04*prep,-.14*flick,-.04*spread);
  fireWing(bend,'R',-.26*prep+.18*flick,-.42*flick,.36*flick,-.12*spread);
  fireWing(bend,'L',-.22*flick,-.24*flick,-.095*flick,.087*spread);
  firePrim(bend,'R',t,.25,.74,.35,.27);
  firePrim(bend,'L',t,.27,.71,.21,.08);
  bend('Tail saddle',-.28*spread,-.08*spread,0);fireTail(bend,t,.29,.86,.48);
 },
 'wing-veil':({t,bend})=>{
  const brace=a(t,0,.24,.68,1), mantle=a(t,.085,.31,.675,.92);
  bend('Breast',-.075*brace,0,0);bend('Hawk neck',.18*brace,0,0);bend('Tail saddle',-.16*brace,0,0);
  for(const s of pair){
   fireWing(bend,s,-.37*mantle,-.36*mantle,.23*brace,-.24*mantle);
   for(let j=0;j<5;j++){const u=a(t,.09+.025*j,.335+.027*j,.665,.88+.025*j);bend('Secondary '+j+'.'+s,-.19*u,0,.087*sgn(s)*u);}
   firePrim(bend,s,t,.18,.855,-.31,.061);
  }
  fireTail(bend,t,.22,.80,-.23);
 },
 'flare-arc':({t,bend,kick})=>{
  const crouch=a(t,0,.205,.265,.39),climb=a(t,.20,.44,.485,.63),cut=a(t,.44,.585,.66,.86),set=p(t,.68,1);
  kick(.068*climb+.154*cut,.22*climb+.157*cut,-.067*cut,.160*cut,.084*cut);
  bend('Body',.069*crouch-.16*climb+.17*cut,.11*climb,-.073*cut);
  bend('Hawk neck',-.13*climb+.24*cut,0,.09*set);bend('Jaw',.16*cut,0,0);
  for(const s of pair){
   fireWing(bend,s,-.41*climb+.14*cut,-.42*climb-.28*cut,.18*climb,.13*cut);
   bend('Thigh.'+s,-.25*climb,0,0);bend('Ankle.'+s,-.18*climb,0,0);bend('Foot.'+s,.17*climb,0,0);
   firePrim(bend,s,t,.40,.81,.40,.14);
  }
  bend('Tail saddle',-.13*climb-.26*cut-.11*set,0,.15*cut);fireTail(bend,t,.37,.85,-.47);
 }
};
const swiftWing=(bend,s,y,z,w)=>{
 const k=sgn(s);
 bend('Short humerus.'+s,y,k*.06*w,k*z);
 bend('Pectoral elbow.'+s,.41*y,0,k*.73*z);
 bend('Scythe manus.'+s,-.22*y+.16*w,0,k*w);
};
function fork(bend,t,amount,clamp=0,sway=0) {
 for(const s of pair)for(let j=0;j<5;j++){
   const k=sgn(s);
   bend('Small fork '+j+'.'+s, amount*(.42+j*.14),k*.21*clamp,k*(clamp*.24+sway*k)*(.48+j*.11));
 }
}
function banking(ctx,d){
 const {t,bend,kick}=ctx;
 const gather=a(t,0,.175,.25,.36),push=a(t,.13,.43,.53,.88), lag=a(t,.27,.51,.64,.98);
 const fast=d>0 ? .24 : .225;
 const ascent=d>0 ? p(t,.22,.82) : 0;
 kick(d*fast*push,.046*lag+.075*ascent,.077*push,d*.34*push,d*.31*push);
 bend('Deep flight breast',-.06*push, .052*d*lag,-.10*d*lag);
 const s=d>0?'L':'R',r=d>0?'R':'L';
 swiftWing(bend,s,-.25*push,-.27*push,-.102*gather);
 swiftWing(bend,r,.24*push+.107*ascent,.105*push-(d<0?0.18*push:0),.15*lag-.055*ascent);
 bend('Small blunt head',.07*push,-.19*d*push,.08*d*lag);bend('Fork base',.13*gather, -.31*d*lag,-.13*d*push);
 fork(bend,t,.13*lag-.065*ascent,-.43*gather-.098*ascent,.37*d*lag);
 for(const [j,n] of [s,r].entries())for(let i=0;i<8;i++){
  const g=p(t,.13+.015*i+j*.035,.70+.016*i+j*.036);
  bend('Taper primary '+i+'.'+n,(j?-.16:.21)*g,sgn(n)*.092*g,0)
 }
}
const swift={
 'ra-left':ctx=>banking(ctx,-1),
 'ra-right':ctx=>banking(ctx,1),
 'ra-tuck':({t,bend,kick})=>{
  const reflex=a(t,0,.17,.31,.46),tuck=a(t,.12,.32,.63,.91),unfurl=p(t,.58,1);
  kick(-.05*reflex,-.144*tuck,-.098*tuck,0,0);
  bend('Small blunt head',.085*reflex-.052*tuck,0,0);bend('Fork base',.21*tuck-.10*unfurl,0,0);
  fork(bend,t,-.32*reflex+.11*unfurl,-.91*tuck,0);
  for(const s of pair){
   swiftWing(bend,s,.095*tuck,-.35*tuck,-.057*tuck);
   for(let i=0;i<8;i++)bend('Taper primary '+i+'.'+s,.135*unfurl,.025*sgn(s)*tuck,-.13*sgn(s)*tuck);
  }
 },
 'ra-slit':({t,bend,kick})=>{
  const bar=a(t,0,.225,.315,.455),shoot=a(t,.23,.43,.52,.77),scissor=a(t,.41,.585,.68,.945);
  kick(.211*shoot-.098*scissor,.164*bar-.139*shoot,.077*shoot, -.24*bar+.31*shoot,.095*bar-.22*shoot);
  bend('Small blunt head',-.13*bar+.21*shoot,.28*shoot,0);bend('Fork base',-.16*bar+.31*scissor, -.32*shoot,-.09*scissor);
  fork(bend,t,.15*shoot-.24*scissor,-.58*bar+.21*shoot,.64*scissor);
  swiftWing(bend,'L',-.136*bar-.25*shoot,-.31*bar+.12*shoot,-.18*scissor);
  swiftWing(bend,'R',.25*bar+.18*shoot,.41*shoot,.26*scissor);
  for(let j=0;j<8;j++) {
   const f=p(t,.28+.018*j,.69+.017*j);
   bend('Taper primary '+j+'.L',.105*f,0,.19*f);
   bend('Taper primary '+j+'.R',-.29*f,0,.11*f);
  }
 }
};
export const fauna3Poses={'evil-phoenix':fire,mammoth,'jade-emperor':jade,swift,'gold-croc':croc};
export const fauna3Meta={
 'evil-phoenix':{
  'ember-feather':{label:'撒焰翎',ms:459,story:'一翼抬梢，边翎从近处数到尖，另一翼随后拨回。'},
  'fan-cinders':{label:'激羽',ms:513,story:'肩先蓄，右缘急抖开，胸侧跟旋，长尾较迟收。'},
  'wing-veil':{label:'烬翼',ms:524,story:'双肩把翼幕向侧前撑开，侧翎向下扣住，长尾微收。'},
  'flare-arc':{label:'焚弧',ms:618,story:'蹬地斜跃，胸掠成弧线，压翎后带长尾收势。'},
 },
 mammoth:{
  'front-step':{label:'沉足探距',ms:577,story:'三掌撑住，左前蹄缓踩半步，长鼻稍后探距。'},
  'facet-still':{label:'立面晶架',ms:558,story:'四蹄稳立，肩胸压低，双肩晶甲转向正面卸力。'},
  'grind-facet':{label:'卸晶护楔',ms:553,story:'胸腹重心交错，单侧肩楔转出，长鼻弯开让位。'},
  'facet-drive':{label:'折面撞阶',ms:634,story:'身体先沉，右肩与前蹄先推，鼻节留后才收转。'},
 },
 'jade-emperor':{
  'j-wet-ring':{label:'潮鳞换药',ms:563,story:'盘底稳住，颈部向一侧落稳，十二张冠肋合成盾。'},
  'j-dry-hiss':{label:'燥鸣摆药',ms:504,story:'冠顶先张、下缘稍迟跟上，喉口两次促合。'},
  'j-anise-fang':{label:'转颈折牙',ms:608,story:'颈根不离盘，先错侧蓄势，折颈转头后口部收住。'},
  'j-sweep-shed':{label:'抖鳞除尘',ms:542,story:'盘尾节间递波，冠肋按前后节奏连抖两边。'},
 },
 swift:{
  'ra-left':{label:'左雨线',ms:460,story:'向左走低弧，外翼反挑，剪尾在越过中段后拧回。'},
  'ra-right':{label:'右雨线',ms:474,story:'朝右切风，换另一翼肩支撑，尾叉向反侧补偿。'},
  'ra-tuck':{label:'急收尾羽',ms:522,story:'剪尾小羽叠合成窄束，肩肘收拢，末段反向复展。'},
  'ra-slit':{label:'斜切雨门',ms:548,story:'先仰让风再斜切，一侧镰翎加深折角，尾叉回剪。'},
 },
 'gold-croc':{
  'g-croc-tooth':{label:'低吻磕石',ms:495,story:'肩胸压低，长吻擦过低线，右前掌随后落定。'},
  'g-croc-ridge':{label:'金脊防翻',ms:536,story:'四足压稳，背上四段甲脊倾向来势，尾末作支撑。'},
  'g-croc-bite':{label:'闭颚震锁',ms:486,story:'下颚绕真铰点张开，鼻颈先送出，再快速合颚。'},
  'g-croc-roll':{label:'翻身扫湾',ms:625,story:'背脊借三足短暂半侧，前掌一卸载，宽尾随身节后扫。'},
 },
};

