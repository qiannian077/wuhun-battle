/* Original pose overlays for signed formal models. No combat values, clips or meshes changed. */
const e=(t,a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
const a=(t,i,j,k,l)=>e(t,i,j)-e(t,k,l);
const p=(t,i,j)=>{const u=(t-i)/(j-i);return u>0&&u<1?Math.sin(Math.PI*u)**2:0};
const pair=['L','R'],sgn=s=>s==='L'?1:-1,dd=i=>String(i).padStart(2,'0');
const tag=i=>i>=0?'+'+i:String(i);
const snap3=(v)=>v.map(x=>Math.abs(x)<1e-11?0:x);


const rests={"death-spider":{"Prosoma":[[0,0.5246,0.16],[0.6900851,0,0,0.7237282],null,[[0,-0.0054,0],[0,0,0,1]]],"Posterior_carapace":[[0,0.5446,-0.22],[-0.6636471,0,0,0.7480458],null,[[0,-0.0054,0],[0,0,0,1]]],"L1_Coxa":[[-0.311,0.4375999,0.4900001],[-0.322041,0.5842142,0.5842141,0.4622524],null,[[0,-0.0054,0],[0,0,0,1]]],"L1_Femur":[[-0.4896961,0.4590435,0.5650524],[0.0654776,0.5289829,0.5289829,0.6603536],null,[[0,-0.0054,0],[0,0,0,1]]],"L1_Tibia":[[-0.9604563,0.7820147,1.048352],[0.9706201,-0.1348171,-0.1348171,0.1467829],null,[[0,-0.0054,0],[0,0,0,1]]],"L1_Tarsus":[[-1.1175057,0.1311799,1.2755057],[0.8103965,-0.4030831,-0.4030831,0.1352978],null,[[0,-0.0054,0],[0,0,0,1]]],"L2_Coxa":[[-0.362,0.4376,0.263],[-0.3864228,0.5404975,0.5404974,0.516142],null,[[0,-0.0054,0],[0,0,0,1]]],"L2_Femur":[[-0.5629876,0.4617184,0.3011876],[-0.1310858,0.5333192,0.5333192,0.6433955],null,[[0,-0.0054,0],[0,0,0,1]]],"L2_Tibia":[[-1.2304695,0.7823122,0.6245319],[0.9675237,-0.1719032,-0.1719032,0.0692568],null,[[0,-0.0054,0],[0,0,0,1]]],"L2_Tarsus":[[-1.4413998,0.1462303,0.7564303],[0.8928755,-0.2697178,-0.2697178,-0.2393282],null,[[0,-0.0054,0],[0,0,0,1]]],"L3_Coxa":[[-0.3759999,0.4376,0.039],[-0.4881226,0.4506583,0.4506583,0.5962806],null,[[0,-0.0054,0],[0,0,0,1]]],"L3_Femur":[[-0.581252,0.4622302,0.0020547],[-0.4205474,0.3251788,0.3251788,0.7820853],null,[[0,-0.0054,0],[0,0,0,1]]],"L3_Tibia":[[-1.1936686,0.8026766,-0.3474182],[0.9738085,-0.131902,-0.131902,-0.1300027],null,[[0,-0.0054,0],[0,0,0,1]]],"L3_Tarsus":[[-1.3995397,0.1441752,-0.5018264],[0.89378,-0.2406948,-0.2406948,-0.2920432],null,[[0,-0.0054,0],[0,0,0,1]]],"L4_Coxa":[[-0.326,0.4376,-0.166],[-0.5529916,0.3747302,0.3747302,0.6429268],null,[[0,-0.0054,0],[0,0,0,1]]],"L4_Femur":[[-0.4953995,0.4579279,-0.2473117],[-0.549696,0.1865394,0.1865394,0.7926162],null,[[0,-0.0054,0],[0,0,0,1]]],"L4_Tibia":[[-0.8945276,0.7178096,-0.8863478],[0.9326494,-0.1121226,-0.1121226,-0.3240711],null,[[0,-0.0054,0],[0,0,0,1]]],"L4_Tarsus":[[-1.1041969,0.1487888,-1.3173814],[0.8910735,-0.2150623,-0.2150623,-0.3368746],null,[[0,-0.0054,0],[0,0,0,1]]],"L_Palp":[[-0.248,0.4606,0.562],[0.5766323,-0.5522709,-0.5522709,0.2397681],null,[[0,-0.0054,0],[0,0,0,1]]],"L_Fang":[[-0.1270001,0.4136001,0.604],[0.8665423,0.1623985,0.1623985,0.4431228],null,[[0,-0.0054,0],[0,0,0,1]]],"R1_Coxa":[[0.311,0.4375999,0.4900001],[0.322041,0.5842142,0.5842141,-0.4622524],null,[[0,-0.0054,0],[0,0,0,1]]],"R1_Femur":[[0.4896961,0.4590435,0.5650524],[0.0654776,-0.5289829,-0.5289829,0.6603536],null,[[0,-0.0054,0],[0,0,0,1]]],"R1_Tibia":[[0.9604563,0.7820147,1.048352],[0.9706201,0.1348171,0.1348171,0.1467829],null,[[0,-0.0054,0],[0,0,0,1]]],"R1_Tarsus":[[1.1175057,0.1311799,1.2755057],[0.8103965,0.4030831,0.4030831,0.1352978],null,[[0,-0.0054,0],[0,0,0,1]]],"R2_Coxa":[[0.362,0.4376,0.263],[-0.3864228,-0.5404975,-0.5404974,0.516142],null,[[0,-0.0054,0],[0,0,0,1]]],"R2_Femur":[[0.5629876,0.4617184,0.3011876],[-0.1310858,-0.5333192,-0.5333192,0.6433955],null,[[0,-0.0054,0],[0,0,0,1]]],"R2_Tibia":[[1.2304695,0.7823122,0.6245319],[0.9675237,0.1719032,0.1719032,0.0692568],null,[[0,-0.0054,0],[0,0,0,1]]],"R2_Tarsus":[[1.4413998,0.1462303,0.7564303],[0.8928755,0.2697178,0.2697178,-0.2393282],null,[[0,-0.0054,0],[0,0,0,1]]],"R3_Coxa":[[0.3759999,0.4376,0.039],[-0.4881226,-0.4506583,-0.4506583,0.5962806],null,[[0,-0.0054,0],[0,0,0,1]]],"R3_Femur":[[0.581252,0.4622302,0.0020547],[-0.4205474,-0.3251788,-0.3251788,0.7820853],null,[[0,-0.0054,0],[0,0,0,1]]],"R3_Tibia":[[1.1936686,0.8026766,-0.3474182],[0.9738085,0.131902,0.131902,-0.1300027],null,[[0,-0.0054,0],[0,0,0,1]]],"R3_Tarsus":[[1.3995397,0.1441752,-0.5018264],[0.89378,0.2406948,0.2406948,-0.2920432],null,[[0,-0.0054,0],[0,0,0,1]]],"R4_Coxa":[[0.326,0.4376,-0.166],[-0.5529916,-0.3747302,-0.3747302,0.6429268],null,[[0,-0.0054,0],[0,0,0,1]]],"R4_Femur":[[0.4953995,0.4579279,-0.2473117],[-0.549696,-0.1865394,-0.1865394,0.7926162],null,[[0,-0.0054,0],[0,0,0,1]]],"R4_Tibia":[[0.8945276,0.7178096,-0.8863478],[0.9326494,0.1121226,0.1121226,-0.3240711],null,[[0,-0.0054,0],[0,0,0,1]]],"R4_Tarsus":[[1.1041969,0.1487888,-1.3173814],[0.8910735,0.2150623,0.2150623,-0.3368746],null,[[0,-0.0054,0],[0,0,0,1]]],"R_Palp":[[0.248,0.4606,0.562],[0.5766323,0.5522709,0.5522709,0.2397681],null,[[0,-0.0054,0],[0,0,0,1]]],"R_Fang":[[0.1270001,0.4136001,0.604],[0.8665423,-0.1623985,-0.1623985,0.4431228],null,[[0,-0.0054,0],[0,0,0,1]]]},"dolphin":{"Glide_root":[[0,0.973,0.05],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Chest":[[0,0.981,-0.02],[-0.6913317,0,0,0.7225376],"Glide_root",null],"Melon":[[0,0.995,-0.3369999],[-0.661561,0,0,0.7498913],"Chest",null],"Subterminal_jaw":[[0,0.965,-0.613],[-0.6337402,0,0,0.773546],"Melon",null],"Lumbar":[[-0.0000025,0.9819999,0.083],[0.7383424,-0.0004862,0.0004526,0.6744257],"Chest",null],"Tail_muscle_1":[[-0.000468,0.9503561,0.432],[0.7905459,-0.0018476,0.0017455,0.6123975],"Lumbar",null],"Tail_muscle_2":[[-0.0022132,0.8641417,0.7659998],[0.8404211,-0.0024273,0.0023289,0.5419235],"Tail_muscle_1",null],"Tail_stock":[[-0.0044897,0.7219001,1.0799999],[0.8085079,-0.001588,0.0015641,0.588481],"Tail_muscle_2",null],"Cartilage_fluke_hub":[[-0.0054071,0.6579427,1.2779998],[0.7560858,-0.0002102,0.0001893,0.6544725],"Tail_stock",null],"Tail_leafL":[[0.0475271,0.6553464,1.309],[0.3656432,0.5717521,0.6439972,-0.3530892],"Cartilage_fluke_hub",null],"Tail_flex_edgeL":[[0.2884737,0.6286114,1.4409998],[0.2720107,0.6125174,0.6588118,-0.3417594],"Tail_leafL",null],"Tail_leafR":[[-0.058473,0.6553464,1.3090004],[-0.3656956,0.5717283,0.6439548,0.353151],"Cartilage_fluke_hub",null],"Tail_flex_edgeR":[[-0.2995264,0.6286112,1.441],[-0.2720108,0.6125174,0.6588118,0.3417594],"Tail_leafR",null],"Shoulder_paddleL":[[0.16,0.8609999,-0.299],[0.7445592,0.4614561,0.461456,0.1405286],"Chest",null],"Paddle_tipL":[[0.2820001,0.7440001,-0.1599999],[0.5491668,0.5875248,0.5875246,0.0896953],"Shoulder_paddleL",null],"Shoulder_paddleR":[[-0.16,0.8609999,-0.299],[0.7445592,-0.4614561,-0.461456,0.1405286],"Chest",null],"Paddle_tipR":[[-0.2820001,0.744,-0.1599999],[-0.5491668,0.5875248,0.5875246,-0.0896953],"Shoulder_paddleR",null]},"rhino":{"Root":[[0,0.08,0],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Rump":[[0,0.7999999,0.67],[-0.6904848,0,0,0.7233469],"Root",null],"Chest":[[0,0.8199999,0.26],[-0.6512871,0,0,0.7588314],"Root",null],"Head":[[0,0.923,-0.6749999],[-0.8211299,0,0,0.5707413],"Root",null],"Tail":[[0,0.8499999,0.8800001],[0.9057173,0,0,0.4238822],"Root",null],"Ear-1":[[-0.1950001,1.0809999,-0.7230001],[0.0900951,0.2051103,0.2051103,0.9527551],"Root",null],"Flank-1":[[-0.323,0.93,0.27],[-0.6549718,0,0,0.7556533],"Root",null],"Shoulder-1":[[-0.3,1.005,-0.32],[-0.6549718,0,0,0.7556533],"Root",null],"Withers-1":[[-0.277,1.0799999,-0.47],[-0.6549718,0,0,0.7556533],"Root",null],"Ear1":[[0.1950001,1.0809999,-0.7230001],[0.0900951,-0.2051103,-0.2051103,0.9527551],"Root",null],"Flank1":[[0.323,0.93,0.27],[-0.6549718,0,0,0.7556533],"Root",null],"Shoulder1":[[0.3,1.005,-0.32],[-0.6549718,0,0,0.7556533],"Root",null],"Withers1":[[0.277,1.0799999,-0.47],[-0.6549718,0,0,0.7556533],"Root",null],"foreRU":[[-0.2579999,0.9929998,-0.366],[0.9887375,-0.0946879,-0.0946878,-0.0668324],"Root",null],"foreRD":[[-0.349,0.55,-0.4180001],[0.9984372,-0.0330238,-0.033024,-0.0306914],"Root",null],"foreRP":[[-0.372,0.213,-0.438],[-0.8468792,0.0096511,0.0096511,0.5316101],"Root",null],"hindRU":[[-0.247,0.798,0.6510002],[0.974038,-0.1403184,-0.1403184,-0.1089562],"Root",null],"hindRD":[[-0.356,0.4620001,0.589],[0.9657818,-0.017423,-0.017423,0.2581829],"Root",null],"hindRP":[[-0.364,0.181,0.751],[-0.8170772,0.0067592,0.0067592,0.576449],"Root",null],"foreLU":[[0.2579999,0.9929998,-0.427],[0.9887375,0.0946879,0.0946878,-0.0668324],"Root",null],"foreLD":[[0.3490001,0.55,-0.4790001],[0.9984372,0.0330238,0.033024,-0.0306916],"Root",null],"foreLP":[[0.372,0.213,-0.4990001],[-0.8468792,-0.0096511,-0.0096511,0.5316101],"Root",null],"hindLU":[[0.247,0.7979999,0.5900002],[0.974038,0.1403184,0.1403183,-0.1089562],"Root",null],"hindLD":[[0.356,0.462,0.5280001],[0.9657818,0.017423,0.017423,0.258183],"Root",null],"hindLP":[[0.364,0.181,0.6900001],[-0.8170772,-0.0067592,-0.0067592,0.576449],"Root",null]},"six-angel":{"root":[[0,0,0],[0,0,0,1],null,[[0,0,0],[0,0,0,1]]],"pelvis":[[0,1.01,0],[0,0,0,1],"root",null],"thorax_1":[[0,1.1849999,0],[-0.0148199,0,0,0.9998902],"pelvis",null],"neck":[[0,1.5559999,-0.011],[-0.0695834,0,0,0.9975761],"thorax_1",null],"helmet":[[0,1.6629999,-0.026],[-0.0331087,0,0,0.9994518],"neck",null],"upper_armR":[[-0.233,1.5350002,-0.011],[0.9214311,-0.2640026,-0.2640027,-0.1075636],"thorax_1",null],"forearmR":[[-0.3899999,1.2930001,-0.0279999],[0.8769836,-0.2574293,-0.2574293,-0.3136241],"upper_armR",null],"gloveR":[[-0.5280002,1.1419999,-0.1219999],[0.8981321,-0.2145492,-0.2145491,-0.3182705],"forearmR",null],"digit0R":[[-0.5306001,1.08164,-0.2023199],[0.9044774,0.1655198,0.1655198,-0.3565487],"gloveR",null],"digit1R":[[-0.5497,1.03364,-0.1753198],[0.9460928,-0.0568429,-0.0568429,-0.3137614],"gloveR",null],"digit2R":[[-0.5667001,1.0336399,-0.1753198],[0.9494249,-0.0753645,-0.0753645,-0.2953519],"gloveR",null],"digit3R":[[-0.5837003,1.0336399,-0.1753197],[0.9299845,-0.1046757,-0.1046757,-0.3364741],"gloveR",null],"digit4R":[[-0.6007001,1.03364,-0.1753199],[0.9086943,-0.134075,-0.134075,-0.3719174],"gloveR",null],"upper_armL":[[0.233,1.5349999,-0.0110001],[0.9229744,0.2463169,0.246317,-0.1636282],"thorax_1",null],"forearmL":[[0.3900001,1.2929999,-0.064],[0.8740762,0.2416406,0.2416407,-0.3452686],"upper_armL",null],"gloveL":[[0.5279999,1.1419999,-0.1779999],[0.8947837,0.2057739,0.2057739,-0.3386389],"forearmL",null],"digit0L":[[0.5305998,1.0816399,-0.2623199],[0.9044774,-0.1655197,-0.1655197,-0.3565488],"gloveL",null],"digit1L":[[0.5496999,1.03364,-0.2353198],[0.9460928,0.0568428,0.0568429,-0.3137615],"gloveL",null],"digit2L":[[0.5666998,1.03364,-0.2353199],[0.9494249,0.0753644,0.0753645,-0.2953521],"gloveL",null],"digit3L":[[0.5836999,1.03364,-0.2353198],[0.9299844,0.1046756,0.1046756,-0.3364743],"gloveL",null],"digit4L":[[0.6006999,1.03364,-0.23532],[0.9086943,0.134075,0.134075,-0.3719174],"gloveL",null],"wing_crest_rootR":[[-0.139,1.5490002,0.136],[-0.0570104,0.3781254,0.3781253,0.8430849],"thorax_1",null],"wing_crest_elbowR":[[-0.4940001,1.9179999,0.2349999],[-0.0745526,0.391433,0.391433,0.8294591],"wing_crest_rootR",null],"wing_crest_fanR":[[-0.8579998,2.2690001,0.3289998],[-0.0592841,0.3174723,0.3174723,0.8915762],"wing_crest_elbowR",null],"wing_crest_rootL":[[0.139,1.5490002,0.136],[-0.0570104,-0.3781254,-0.3781253,0.8430849],"thorax_1",null],"wing_crest_elbowL":[[0.4940001,1.9179999,0.2349999],[-0.0745526,-0.391433,-0.391433,0.8294591],"wing_crest_rootL",null],"wing_crest_fanL":[[0.8579998,2.2690001,0.3289998],[-0.0592841,-0.3174723,-0.3174723,0.8915762],"wing_crest_elbowL",null],"wing_mantle_rootR":[[-0.1430001,1.2989999,0.17],[-0.1895944,0.5253913,0.5253912,0.6418583],"thorax_1",null],"wing_mantle_elbowR":[[-0.6100001,1.4999999,0.3349999],[-0.3803377,0.551019,0.5510189,0.4980958],"wing_mantle_rootR",null],"wing_mantle_fanR":[[-1.1059998,1.5530001,0.4519999],[-0.3918628,0.5234753,0.5234752,0.5462517],"wing_mantle_elbowR",null],"wing_mantle_rootL":[[0.1430001,1.2989999,0.17],[-0.1895944,-0.5253913,-0.5253912,0.6418583],"thorax_1",null],"wing_mantle_elbowL":[[0.6100001,1.4999999,0.3349999],[0.3803377,0.551019,0.5510189,-0.4980958],"wing_mantle_rootL",null],"wing_mantle_fanL":[[1.1059998,1.5530001,0.4519999],[-0.3918628,-0.5234753,-0.5234752,0.5462517],"wing_mantle_elbowL",null],"tabardR":[[-0.063,1.0460002,-0.105],[0.9982434,-0.0409675,-0.040969,-0.0123846],"pelvis",null],"tabardL":[[0.063,1.0460002,-0.105],[0.9982434,0.0409675,0.040969,-0.0123846],"pelvis",null],"thighR":[[-0.126,1.0180001,0],[0.9988214,-0.0343038,-0.0343034,0.0015177],"pelvis",null],"shinR":[[-0.1570001,0.5659999,0.0024399],[0.9928903,-0.023171,-0.0231707,0.114434],"thighR",null],"bootR":[[-0.1760002,0.1119999,0.109],[-0.8272505,0.0198171,0.0198168,0.5611338],"shinR",null],"tassetR":[[-0.145,1.0430001,0],[0.9891707,-0.0980116,-0.0980111,-0.048259],"pelvis",null],"thighL":[[0.126,1.0179999,0],[0.9970735,0.0320816,0.0320838,-0.0615296],"pelvis",null],"shinL":[[0.157,0.5659998,-0.0550597],[0.9986254,0.0217834,0.0217858,0.0424054],"thighL",null],"bootL":[[0.1759996,0.1119996,-0.0159994],[-0.8272512,-0.0198181,-0.019819,0.5611326],"shinL",null],"tassetL":[[0.145,1.0430001,0],[0.9891707,0.0980116,0.0980111,-0.048259],"pelvis",null],"wing_stream_rootR":[[-0.107,1.007,0.165],[-0.539775,0.5641243,0.5641243,0.2686455],"pelvis",null],"wing_stream_elbowR":[[-0.365,0.945,0.263],[0.7747039,-0.4450172,-0.4450173,-0.0612633],"wing_stream_rootR",null],"wing_stream_fanR":[[-0.6169999,0.743,0.365],[0.8484768,-0.3711742,-0.3711742,-0.0674279],"wing_stream_elbowR",null],"wing_stream_rootL":[[0.107,1.007,0.165],[0.539775,0.5641243,0.5641243,-0.2686455],"pelvis",null],"wing_stream_elbowL":[[0.365,0.945,0.263],[0.7747039,0.4450172,0.4450173,-0.0612633],"wing_stream_rootL",null],"wing_stream_fanL":[[0.6169999,0.743,0.365],[0.8484768,0.3711742,0.3711742,-0.0674279],"wing_stream_elbowL",null]},"xuanwu":{"Root":[[0,0,0],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Bridge_and_shell":[[0,0.345,0],[-0.7071068,0,0,0.7071068],"Root",null],"Neck_collar":[[0,0.39,-0.3895775],[-0.7209662,0,0,0.6929702],"Bridge_and_shell",null],"Neck_throat":[[0,0.3818769,-0.5946257],[-0.7259768,0,0,0.6877192],"Neck_collar",null],"Head":[[0,0.3735247,-0.7469999],[-0.7300979,0,0,0.6833426],"Neck_throat",null],"Lower_beak":[[0,0.3355101,-0.8389999],[-0.7355525,0,0,0.6774677],"Head",null],"Tail":[[0,0.279,0.504],[0.7659195,0,0,0.6429365],"Bridge_and_shell",null],"Fore_upperL":[[0.246,0.287,-0.352],[0.8029603,0.3782717,0.3548054,-0.2937319],"Bridge_and_shell",null],"Fore_lowerL":[[0.431479,0.1639556,-0.3982122],[0.9109615,0.157013,0.189286,-0.3311598],"Fore_upperL",null],"Fore_footL":[[0.4819999,0.0741501,-0.4649999],[-0.7745408,-0.0255446,-0.0255445,0.6314915],"Fore_lowerL",null],"Hind_upperL":[[0.279,0.267,0.417],[0.8099389,0.4382912,0.3717706,-0.1169886],"Bridge_and_shell",null],"Hind_lowerL":[[0.4433003,0.1456909,0.4451159],[0.8947804,0.2350342,0.3789758,-0.0224575],"Hind_upperL",null],"Hind_footL":[[0.4809999,0.06915,0.457],[-0.7747151,-0.0248158,-0.0248157,0.6313357],"Hind_lowerL",null],"Fore_upperR":[[-0.246,0.287,-0.352],[0.8029603,-0.3782717,-0.3548054,-0.2937319],"Bridge_and_shell",null],"Fore_lowerR":[[-0.431479,0.1639556,-0.3982122],[0.9109615,-0.157013,-0.189286,-0.3311598],"Fore_upperR",null],"Fore_footR":[[-0.4819999,0.0741501,-0.4649999],[-0.7745408,0.0255446,0.0255445,0.6314915],"Fore_lowerR",null],"Hind_upperR":[[-0.279,0.267,0.417],[0.8099389,-0.4382912,-0.3717706,-0.1169886],"Bridge_and_shell",null],"Hind_lowerR":[[-0.4433003,0.1456909,0.4451159],[0.8947804,-0.2350342,-0.3789758,-0.0224575],"Hind_upperR",null],"Hind_footR":[[-0.4809999,0.06915,0.457],[-0.7747151,0.0248158,0.0248157,0.6313357],"Hind_lowerR",null]},"sea-horse":{"Root":[[0,0.165,0],[0,0,0,1],null,[[0,0,0],[0,0,0,1]]],"Torso":[[0,0.965,0.015],[-0.0453144,0,0,0.9989728],"Root",null],"Neck":[[0,1.2819999,0.055],[-0.1104682,0.0139173,-0.0116241,0.9937142],"Torso",null],"Head":[[0.0046538,1.5029242,0.009869],[-0.5606727,0.01773,-0.0038024,0.8278389],"Neck",null],"Snout":[[0.0035126,1.5858958,-0.1221439],[-0.801805,0.017994,0.0022421,0.5973106],"Head",null],"PectoralL":[[0.0663534,1.4463198,0.0553346],[0.1521006,-0.4559199,-0.5260284,0.7016385],"Neck",null],"PectoralR":[[-0.057565,1.4495658,0.058446],[0.1771339,0.4692437,0.5034993,0.7035072],"Neck",null],"Tail00":[[0,0.9629998,0.02],[0.9968527,0.0002765,-0.0034797,0.0791991],"Torso",null],"Tail01":[[0.0000457,0.9220204,0.0265528],[0.9998108,0.0011362,-0.0068732,0.0181617],"Tail00",null],"Tail02":[[0.0001504,0.8805478,0.0280592],[0.9993156,0.0026431,-0.0101283,-0.0354787],"Tail01",null],"Tail03":[[0.0003398,0.8391528,0.0251142],[0.9964212,0.0048121,-0.0131708,-0.0833561],"Tail02",null],"Tail04":[[0.0006466,0.7982314,0.0182151],[0.9917499,0.0076124,-0.0159161,-0.126968],"Tail03",null],"Tail05":[[0.0011055,0.7580743,0.0077535],[0.9856335,0.0109731,-0.01828,-0.167547],"Tail04",null],"Tail06":[[0.001749,0.7189143,-0.0059698],[0.9782208,0.0147899,-0.0201881,-0.2060528],"Tail05",null],"Tail07":[[0.0026046,0.6809566,-0.0227246],[0.9695493,0.0189324,-0.0215825,-0.2432078],"Tail06",null],"Tail08":[[0.0036924,0.6443958,-0.0423302],[0.95959,0.0232512,-0.0224268,-0.2795416],"Tail07",null],"Tail09":[[0.0050239,0.6094266,-0.064638],[0.9482752,0.0275849,-0.0227094,-0.3154324],"Tail08",null],"Tail10":[[0.0066005,0.5762481,-0.089517],[0.9355148,0.0317678,-0.0224456,-0.3511396],"Tail09",null],"Tail11":[[0.008413,0.5450656,-0.1168416],[0.921207,0.0356364,-0.0216769,-0.3868304],"Tail10",null],"Tail12":[[0.0104418,0.5160909,-0.146483],[0.9052441,0.0390365,-0.0204709,-0.4225994],"Tail11",null],"Tail13":[[0.0126568,0.4895402,-0.1783017],[0.8875163,0.0418295,-0.0189181,-0.4584835],"Tail12",null],"Tail14":[[0.0150182,0.4656327,-0.2121413],[0.8679149,0.043898,-0.0171288,-0.4944728],"Tail13",null],"Tail15":[[0.0174775,0.4445864,-0.2478243],[-0.846333,-0.0451509,0.0152287,0.5305186],"Tail14",null],"Tail16":[[0.0199786,0.4266159,-0.2851482],[-0.8226675,-0.0455261,0.0133522,0.5665398],"Tail15",null],"Tail17":[[0.0224593,0.4119282,-0.3238831],[-0.7968198,-0.0449947,0.0116387,0.602427],"Tail16",null],"Tail18":[[0.0248532,0.4007184,-0.3637689],[-0.7686972,-0.0435613,0.0102244,0.6380459],"Tail17",null],"Tail19":[[0.027091,0.3931654,-0.4045147],[-0.738214,-0.0412643,0.0092362,0.67324],"Tail18",null],"Dorsal0":[[0,1.041,0.054],[0.6898078,0,0,0.7239925],"Torso",null],"Dorsal1":[[0,1.0783334,0.0641667],[0.6871245,-0.006833,0.0382266,0.7255011],"Torso",null],"Dorsal2":[[0,1.1156665,0.0743333],[0.684089,-0.0107525,0.0593833,0.7268977],"Torso",null],"Dorsal3":[[0,1.153,0.0845],[0.6832911,-0.0098988,0.054159,0.7280673],"Torso",null],"Dorsal4":[[0,1.1903331,0.0946667],[0.6840164,-0.0045739,0.0248617,0.7290285],"Torso",null],"Dorsal5":[[0,1.2276666,0.1048333],[0.6830655,0.0028823,-0.0155225,0.7301865],"Torso",null],"Dorsal6":[[0,1.2649999,0.115],[0.6787184,0.0092844,-0.0489258,0.7327082],"Torso",null]}};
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

// Explicit links apply absolute world deltas through each actual parent, not
// assumptions about coordinate systems across unrelated GLBs.
function rig4(id,ctx){
 const R=rests[id],sol=new Map();
 const ref=k=>{const a=R[k];if(!a)throw new Error(id+' missing '+k);return a};
 const at=k=>ref(k)[0], Q=k=>ref(k)[1];
 const P=(k,p,q)=>({p,q});
 function local(k){
   const [p,q,parent,space]=ref(k),[pp,pq]=parent?[at(parent),Q(parent)]:space;
   return [rotate(sub(p,pp),qinv(pq)),qmul(qinv(pq),q)];
 }
 function get(k){
   const knew=sol.get(k);if(knew)return knew;
   const [p,q,parent,space]=ref(k);
   if(!parent)return P(k,p,q);
   const src=get(parent),[lp,lq]=local(k);
   return P(k,add(src.p,rotate(lp,src.q)),qmul(src.q,lq));
 }
 function pos(k,target,delta){
   const [,,parent,space]=ref(k),now=parent?get(parent):{p:space[0],q:space[1]};
   const [lp,lq]=local(k),newQ=qmul(delta,Q(k));
   const deltaQ=qmul(qmul(qinv(lq),qinv(now.q)),newQ);
   ctx.shift(k,...snap3(sub(rotate(sub(target,now.p),qinv(now.q)),lp)));
   ctx.bend(k,...snap3(eq(deltaQ)));
   sol.set(k,P(k,target,newQ));
 }
 const group=(k,d,r)=>{
   const base=at(k),p=add(base,d),point=m=>add(p,rotate(sub(at(m),base),r));
   return {r,p,point,place:(m,delta=I,extra=O)=>pos(m,add(point(m),extra),qmul(r,delta))};
 };
 const follow=(k,r)=>{const now=get(k);pos(k,now.p,qmul(qmul(r,now.q),qinv(Q(k))));};
 function leg(ns,base,target,foot=I,pole=I){
   const [u,k,f]=ns,U=at(u),K=at(k),F=at(f),axis=sub(K,U),direct=normalize(sub(F,U));
   const L1=mag(axis),L2=mag(sub(F,K)),bendBase=sub(axis,scale(direct,dot(axis,direct)));
   const dest=sub(target,base),n=normalize(dest),d=Math.min(Math.max(mag(dest),Math.abs(L2-L1)+1e-5),L1+L2-1e-5);
   const pp=rotate(bendBase,pole),norm=normalize(sub(pp,scale(n,dot(pp,n))));
   const h=(d*d+L1*L1-L2*L2)/(2*d),radius=Math.sqrt(Math.max(0,L1*L1-h*h));
   const knee=add(base,add(scale(n,h),scale(norm,radius))),toe=add(base,scale(n,d));
   pos(u,base,between(axis,sub(knee,base)));
   pos(k,knee,between(sub(F,K),sub(toe,knee)));
   pos(f,toe,foot);
 }
 return {at,Q,pos,get,group,follow,leg};
}
/* Eight leg sets and mandible plates. All thirty-eight joints are siblings.
   Coxa and femur bases move with the carved Prosoma, while each tarsus has
   its own ground/air target solved with both upper segment lengths held. */
function spiderBase(ctx,{ch=O,claw=()=>[I,O,I],rq=I,back=O,foot=()=>O,pole=()=>I}){
 const r=rig4('death-spider',ctx), front=r.group('Prosoma',ch,rq);
 front.place('Prosoma');r.pos('Posterior_carapace',add(r.at('Posterior_carapace'),back),toQ(.06*back[1],-.24*back[0],.16*back[0]));
 for(const s of pair){
  for(let j=1;j<=4;j++){
   const b=s+j+'_';
   front.place(b+'Coxa');const d=foot(s,j);
   r.leg(['Femur','Tibia','Tarsus'].map(t=>b+t),front.point(b+'Femur'),add(r.at(b+'Tarsus'),d),toQ(-.27*d[1]),qmul(rq,pole(s,j)));
  }
  const [hinge,extra,fang]=claw(s);
  front.place(s+'_Palp',hinge,extra);
  const Pg=r.group(s+'_Palp',sub(r.get(s+'_Palp').p,r.at(s+'_Palp')),qmul(rq,hinge));
  Pg.place(s+'_Fang',fang);
 }
}
const spider={
 'd-web-peck':ctx=>{
  const {t}=ctx,load=a(t,.01,.225,.32,.46),jab=a(t,.23,.45,.53,.81),after=p(t,.50,.92);
  spiderBase(ctx,{ch:[-.023*load,-.065*load-.075*jab,.092*jab-.024*load],
   rq:toQ(.09*jab,-.085*jab,.039*jab),back:[0,-.025*jab,.039*jab],
   claw:s=>[toQ(-.23*load+.28*jab,.17*sgn(s)*jab,0),[0,-.038*jab,.043*jab],toQ(.09*load-.19*after,-.09*sgn(s)*jab)],
   foot:(s,j)=>j===1&&s==='R'?[.045*jab,.079*p(t,.19,.58),.11*jab]:O});
 },
 'd-plant-cord':ctx=>{
  const {t}=ctx,set=a(t,0,.17,.63,.95), reachL=a(t,.10,.34,.39,.67),reachR=a(t,.25,.49,.58,.82);
  spiderBase(ctx,{ch:[-.070*reachL+.061*reachR,-.058*set,.076*set],rq:toQ(-.081*set,.20*reachL-.19*reachR,.045*(reachL-reachR)),back:[0,-.013*set,.049*set],
   claw:s=>{const q=s==='L'?reachL:reachR;return [toQ(-.12*q,sgn(s)*.28*q,.15*sgn(s)*q),[sgn(s)*-.053*q,.033*q,.041*q],toQ(-.13*q,sgn(s)*.093*q)]},
   foot:(s,j)=>{if(j>1)return O;const g=s==='L'?reachL:reachR;return [sgn(s)*.065*g,.114*g,.114*g]}});
 },
 'd-drag-cord':ctx=>{
  const {t}=ctx,reach=a(t,0,.18,.28,.38),drag=a(t,.31,.55,.66,.90),set=p(t,.53,1);
  spiderBase(ctx,{ch:[.028*drag,-.053*reach-.13*drag,.070*reach-.151*drag],rq:toQ(-.09*reach+.143*drag,-.091*drag,-.033*drag),
   back:[.02*drag,-.072*drag,-.096*drag],claw:s=>[toQ(-.15*reach+.14*drag,-sgn(s)*.18*drag,0),[sgn(s)*.022*drag,-.004*drag,.045*reach-.031*drag],toQ(.14*drag)],
   foot:(s,j)=>j===1?[sgn(s)*.034*reach,.066*reach+.051*set,.069*reach-.082*drag]:O});
 },
 'd-root-web':ctx=>{
  const {t}=ctx, crouch=a(t,0,.22,.33,.51), crush=a(t,.29,.52,.64,.914);
  spiderBase(ctx,{ch:[.041*crush,-.159*crouch-.12*crush,.153*crush],rq:toQ(.09*crush,.085*crush,-.03*crouch),back:[.021*crush,-.106*crouch-.069*crush,.092*crush],
   claw:s=>[toQ(.24*crush,-sgn(s)*.19*crush,0),[0,-.008*crush,.060*crush],toQ(-.31*crush)],
   foot:(s,j)=>{const k=(j%2)*.15+(s==='L'?0:.04),q=p(t,.22+k,.62+k);
    return [(s==='L'?1:-1)*.096*q,.038*q,.053*q*(j>=3?-.3:1)]},
   pole:(s,j)=>toQ(0,sgn(s)*.070*crush*(j-2.5),0)});
 }
};
function rhinoBase(ctx,{ch=O,rump=O,head=O,tail=O,arm=()=>O,hoof=()=>O,neck=I,body=I,hip=I}){
 const r=rig4('rhino',ctx),C=r.group('Chest',ch,body),H=r.group('Rump',rump,hip);
 C.place('Chest');H.place('Rump');H.place('Tail',toQ(...tail));
 const rota=qmul(C.r,neck),skull=r.group('Head',add(sub(C.point('Head'),r.at('Head')),head),rota);
 skull.place('Head');
 for(const s of pair){
  const n=s==='L'?'1':'-1';
  C.place('Shoulder'+n,toQ(...arm('shoulder',s)));C.place('Withers'+n,toQ(...arm('withers',s)));
  H.place('Flank'+n,toQ(...arm('flank',s)));skull.place('Ear'+n,toQ(...arm('ear',s)));
  for(const seg of ['fore','hind']){
   const m=seg==='fore'?C:H,names=['U','D','P'].map(t=>seg+s+t);
   const d=hoof(s,seg);
   r.leg(names,m.point(names[0]),add(r.at(names[2]),d),toQ(-.78*d[1]),m.r);
  }
 }
}
const rhino={
 'rh-ensquare':ctx=>{
  const {t}=ctx,low=a(t,0,.28,.67,1),plate=a(t,.10,.35,.64,.95),short=p(t,.39,.85);
  rhinoBase(ctx,{ch:[0,-.075*low,.041*low],rump:[0,-.04*low,.012*low],body:toQ(.05*low),
   neck:toQ(.18*low-.37*plate),head:[0,.055*plate,0],tail:[-.18*short,0,0],
   arm:(type,s)=>type==='shoulder'?[.086*plate,sgn(s)*-.097*plate,sgn(s)*.059*plate]:type==='withers'?[-.044*plate,sgn(s)*-.063*plate,sgn(s)*.042*plate]:O});
 },
 'rh-skirt':ctx=>{
  const {t}=ctx,take=a(t,0,.25,.56,.87),yielded=a(t,.15,.43,.61,.97);
  rhinoBase(ctx,{ch:[.132*yielded,-.086*take,.041*yielded],rump:[.059*yielded,-.052*take,-.025*yielded],
   body:toQ(.037*take,.23*yielded,-.13*yielded),hip:toQ(-.019*take,.08*yielded,-.085*yielded),neck:toQ(-.08*take,-.105*yielded,.068*yielded),
   tail:[.058*take,-.29*yielded,.18*yielded],
   arm:(type,s)=>type==='shoulder'?[.06*yielded,.115*yielded,-.12*yielded]:type==='ear'?[0,-.24*yielded,0]:O,
   hoof:(s,b)=>s==='L'&&b==='fore'?[.098*yielded,.067*p(t,.15,.57),.034*yielded]:O});
 },
 'rh-square-run':ctx=>{
  const {t}=ctx,coil=a(t,0,.20,.29,.44),thump=a(t,.24,.48,.60,.91),step=p(t,.15,.56);
  rhinoBase(ctx,{ch:[-.030*thump,-.091*thump-.056*coil,.064*coil-.156*thump],rump:[-.015*thump,-.075*thump,-.094*thump],
   body:toQ(.061*thump+.045*coil),hip:toQ(-.066*thump,0,.039*thump),neck:toQ(.10*thump+.070*coil),
   tail:[-.138*thump,.063*thump,0],arm:(type,s)=>type==='shoulder'?[.094*thump,0,.07*sgn(s)*thump]:type==='ear'?[.19*thump,0,0]:O,
   hoof:(s,b)=>s==='R'&&b==='fore'?[-.023*thump,.105*step,-.154*thump]:O});
 },
 'rh-edge-run':ctx=>{
  const {t}=ctx,w=a(t,.02,.225,.35,.46),slide=a(t,.21,.51,.63,.95),i=p(t,.28,.67);
  rhinoBase(ctx,{ch:[-.175*slide,-.092*w-.121*slide,-.165*slide+.039*w],rump:[-.101*slide,-.104*slide,-.064*slide],
   body:toQ(.08*w+.09*slide,-.22*slide,.13*slide),hip:toQ(-.038*slide,-.11*slide,.08*slide),neck:toQ(.097*w+.044*slide,.14*slide,-.06*slide),
   tail:[-.065*slide,.38*slide,.21*i],arm:(type,s)=>type==='shoulder'?[.164*i,-.081*slide,.093*slide*(s==='R'?1:.25)]:type==='flank'?[.048*i,.061*slide,-.072*i]:O,
   hoof:(s,b)=>s==='L'&&b==='fore'?[-.116*slide,.109*p(t,.21,.58),-.155*slide]:s==='R'&&b==='hind'?[-.095*slide,.058*p(t,.37,.74),-.067*slide]:O});
 }
};
const dolphinTail=(bend,t,start,stop,power,tailLag=.058,secondary=.14)=>{
 const chain=['Lumbar','Tail muscle 1','Tail muscle 2','Tail stock','Cartilage fluke hub'];
 chain.forEach((name,j)=>{
  const s=t-j*tailLag;
  const u=p(s,start,stop),v=p(s,start+.19,stop+.31)*(1-e(t,.86,1));
  bend(name,power*(.47+j*.11)*(u-secondary*v),0,0);
 });
 for(const [j,s] of pair.entries()){
   const q=p(t,start+.18+.027*j,stop+.245+.027*j);
   bend('Tail leaf.'+s,-.22*power*q,0,sgn(s)*.23*power*q);
   bend('Tail flex edge.'+s,-.42*power*q,0,0);
 }
};
const paddle=(bend,s,lower,splay,tip)=>{
 bend('Shoulder paddle.'+s,lower,splay*sgn(s),.31*lower*sgn(s));
 bend('Paddle tip.'+s,.55*tip,0,-.74*tip*sgn(s));
};
const dolphin={
 'do-surface':({t,bend,kick})=>{
  const level=a(t,0,.29,.60,1),lean=p(t,.13,.85), skim=p(t,.19,.64);
  kick(.103*level,.042*level,0,.10*level,.083*lean);
  bend('Chest',-.077*skim,-.02*lean,.074*level);bend('Melon',.175*skim,0,-.082*level);
  paddle(bend,'L',-.31*skim,.19*skim,.14*skim);
  paddle(bend,'R',-.18*p(t,.26,.80),.10*lean,.13*lean);
  dolphinTail(bend,t,0,.59,-.24,.052,.27);
 },
 'do-float-bubble':({t,bend,kick})=>{
  const up=a(t,0,.28,.67,1),float=a(t,.09,.34,.61,.89),reach=p(t,.18,.79);
  kick(0,.133*up,.029*float,0,-.035*up);bend('Chest',-.24*up,0,0);bend('Melon',.080*float,0,0);
  bend('Subterminal jaw',.087*reach,0,0);
  for(const s of pair)paddle(bend,s,.28*float,.22*up,-.28*reach);
  dolphinTail(bend,t,.11,.70,.21,.042,.14);
 },
 'do-arc-loop':({t,bend,kick})=>{
  const gather=a(t,0,.22,.38,.50),flight=a(t,.21,.42,.50,.68),sweep=a(t,.45,.64,.68,.98);
  kick(.125*flight+.223*sweep,.232*flight+.178*sweep,-.044*flight,.31*sweep,-.155*flight+.25*sweep);
  bend('Chest',-.39*flight+.255*sweep,0,.06*flight);
  bend('Melon',.20*flight-.125*sweep,.11*sweep,0);
  paddle(bend,'L',-.30*flight+.23*sweep,.094*flight,-.25*sweep);
  paddle(bend,'R',-.33*flight+.18*sweep,.32*flight,-.15*sweep);
  dolphinTail(bend,t,.03,.46,-.245,.053,.31);dolphinTail(bend,t,.38,.72,.095,.045,0);
 },
 'do-wake-pair':({t,bend,kick})=>{
  const first=p(t,.06,.49), second=p(t,.40,.84),lag=p(t,.57,1);
  kick(.058*first+.169*second,.107*first+.206*second,-.048*second, .067*second,.14*first-.11*second);
  bend('Chest',-.156*first-.27*second,-.12*lag,.049*second);
  bend('Melon',.11*first+.126*second,0,-.10*first+.06*second);
  paddle(bend,'L',-.40*first+.11*lag,.08*second,-.16*lag);
  paddle(bend,'R',-.25*second+.14*lag,.15*first,-.26*lag);
  dolphinTail(bend,t,0,.39,-.29,.035,.05);dolphinTail(bend,t,.32,.69,-.33,.056,.07);
 }
};

function testudo(ctx,{shell=I,drift=O,retract=0,neck=I,aim=O,head=I,tail=I,foot=()=>O}){
 const r=rig4('xuanwu',ctx),A=r.group('Bridge_and_shell',drift,shell);A.place('Bridge_and_shell');
 for(const s of pair)for(const b of ['Fore','Hind']){
  const names=['upper','lower','foot'].map(n=>b+'_'+n+s),d=foot(s,b);
  r.leg(names,A.point(names[0]),add(r.at(names[2]),d),toQ(.82*d[1]),shell);
 }
 // The testudine shell is a single rigid signed mesh. Neck and limbs retreat
 // under its physical rim rather than applying a fictitious shell hinge.
 const N='Neck_collar',T='Neck_throat',H='Head',J='Lower_beak',k='Tail';
 const g=r.group(N,sub(A.point(N),r.at(N)),qmul(shell,neck));
 g.place(N);
 const c=add(g.point(T),rotate([0,-.026*retract,.091*retract],g.r));
 const h=add(g.point(H),rotate(add([0,-.052*retract,.245*retract],aim),g.r));
 r.pos(T,c,g.r);
 r.pos(H,h,qmul(g.r,head));
 r.pos(J,add(h,rotate(sub(r.at(J),r.at(H)),qmul(g.r,head))),qmul(g.r,head));
 A.place(k,tail);
}
const turtle={
 'xu-board-tail':ctx=>{
  const {t}=ctx,brace=a(t,0,.22,.57,.92), slap=a(t,.20,.51,.575,.89), recoil=p(t,.48,1);
  testudo(ctx,{shell:toQ(.046*brace,-.072*slap,.106*slap),drift:[-.031*slap,-.043*brace,.030*slap],
   neck:toQ(.08*brace,-.17*slap,-.055*slap),head:toQ(-.085*recoil,.16*slap),
   tail:toQ(-.12*brace,.57*slap-.23*brace,.11*recoil)});
 },
 'xu-close-rim':ctx=>{
  const {t}=ctx,closed=a(t,0,.29,.66,1),f=a(t,.09,.36,.65,.94);
  testudo(ctx,{shell:toQ(.087*closed,0,0),drift:[0,-.052*closed,.041*closed],retract:1.02*f,
   neck:toQ(.11*f),head:toQ(-.19*f),tail:toQ(.22*f,.19*f),
   foot:(s,b)=>[-.092*sgn(s)*f,.025*p(t,.13,.64),b==='Fore'? .044*f:-.041*f]});
 },
 'xu-tilt-rim':ctx=>{
  const {t}=ctx,roll=a(t,0,.34,.60,.93),start=p(t,0,.36),lag=p(t,.49,.98);
  testudo(ctx,{shell:toQ(-.041*start,.172*roll,-.227*roll),drift:[.071*roll,-.033*start+.052*roll,-.019*roll],
   retract:.31*start,neck:toQ(.11*roll,-.22*roll,.16*roll),head:toQ(.048*roll,.118*lag,.031*lag),tail:toQ(-.088*roll,-.38*roll),
   foot:(s,b)=>s==='L'&&b==='Fore'?[.055*roll,.074*p(t,.21,.61),.061*roll]:O});
 },
 'xu-open-ground':ctx=>{
  const {t}=ctx,close=a(t,0,.21,.32,.46),pulse=a(t,.29,.51,.59,.88),wind=p(t,.54,1);
  testudo(ctx,{shell:toQ(.071*close+.225*pulse,-.139*pulse,.074*pulse),drift:[-.053*pulse,-.059*close+.067*pulse,-.076*pulse],
   retract:.77*close,neck:toQ(-.21*pulse,.135*pulse),aim:[.024*pulse,.075*pulse,-.064*pulse],
   head:toQ(.097*wind,-.13*pulse),tail:toQ(-.24*pulse,.28*pulse,-.07*pulse),
   foot:(s,b)=>b==='Fore'?[.052*sgn(s)*pulse,.062*p(t,.26+(s==='R'?0:.05),.68+(s==='R'?0:.04)),-.074*pulse]:O});
 }
};

const seaTail=(bend,t,how)=>{for (let j=0;j<20;j++){const [x,y,z]=how(t,j,j/19);bend('Tail.'+dd(j),x,y,z);}};
const sail=(bend,t,start,end,amp,rate=3)=>{
 for(let j=0;j<7;j++){const time=t-.014*j;const u=p(time,start,end),cycles=Math.sin(rate*2*Math.PI*(time-start));
   bend('Dorsal.'+j,.021*u,amp*u*cycles,.46*amp*u*(.68+j*.14));}
};
const sea={
 's-horse-piston':({t,bend,shift,kick})=>{
  const hold=a(t,0,.17,.32,.45), jet=a(t,.20,.395,.51,.68),tail=p(t,.30,.96);
  kick(.08*jet,-.018*jet,-.047*hold,0,0);
  bend('Torso',.078*hold-.055*jet,0,0);bend('Neck',-.095*hold-.20*jet,0,.075*jet);
  bend('Head',-.089*hold+.213*jet,0,-.037*jet);shift('Snout',0,.010*jet,-.017*jet);bend('Snout',.08*jet,0,0);
  bend('Pectoral.L',-.21*jet,.12*tail,.08*jet);bend('Pectoral.R',-.19*hold,-.097*tail,-.11*jet);
  sail(bend,t,.07,.79,.17);
  seaTail(bend,t,(t,j,q)=>[.040*(.24+.76*q)*p(t,.13+.018*j,.63+.018*j),-.041*tail*(q*.39),.022*tail*q]);
 },
 's-horse-curl':({t,bend,kick})=>{
  const drop=a(t,0,.225,.62,1), lock=a(t,.19,.39,.61,.89);
  kick(0,-.113*drop,.046*drop,0,.030*drop);
  bend('Torso',-.21*drop,0,.067*drop);bend('Neck',.13*drop,-.078*drop,0);
  bend('Head',.12*lock,.10*lock,.041*lock);
  for(const s of pair)bend('Pectoral.'+s,.24*lock,-.20*sgn(s)*lock,sgn(s)*.092*lock);
  sail(bend,t,.09,.48,.096,2);
  seaTail(bend,t,(t,j,q)=>[.116*(.38+.62*q)*a(t,.027*j,.345+.013*j,.64+.006*j,.89+.0055*j),-.056*q*lock, -.018*(1-q)*drop]);
 },
 's-horse-sweep':({t,bend,kick})=>{
  const grip=a(t,0,.21,.29,.42),drive=a(t,.22,.46,.59,.92),flick=p(t,.40,.94);
  kick(.202*drive,.124*drive,-.063*grip,.16*drive,-.101*drive);
  bend('Torso',-.26*grip+.215*drive,-.092*drive,.16*drive);
  bend('Neck',.215*grip-.097*drive,.111*drive,0);bend('Head',.126*grip+.082*drive,-.10*drive,-.085*drive);
  bend('Pectoral.R',-.30*drive,.18*drive,0);bend('Pectoral.L',-.24*grip,-.13*flick,.14*drive);
  sail(bend,t,.24,.83,.193);
  seaTail(bend,t,(t,j,q)=>{
   const g=p(t,.024*j,.42+.021*j),u=p(t,.26+.017*j,.63+.018*j);
   return [.10*g*q-.158*u*(.46+.54*q),.086*drive*(.3+.7*q),-.025*drive*q]
  });
 },
 's-horse-snub':({t,bend,kick})=>{
  const nod=p(t,0,.42), brake=a(t,.35,.59,.71,.93),tap=p(t,.50,.78);
  kick(-.025*nod-.11*brake,.079*nod-.041*brake,.095*brake, -.13*brake,.102*brake);
  bend('Torso',.094*nod-.16*brake,.132*brake,-.056*brake);bend('Neck',-.18*nod+.085*brake,0,.09*nod);
  bend('Head',.17*nod+.19*tap,.186*brake,0);bend('Snout',-.125*nod-.054*tap,0,0);
  bend('Pectoral.R',.43*brake,-.19*brake,.18*brake);bend('Pectoral.L',-.28*brake,.17*brake,.10*brake);
  sail(bend,t,.38,.86,.25,2);
  seaTail(bend,t,(t,j,q)=>[.112*p(t,.29+.021*j,.69+.015*j)*(.3+.7*q),-.047*p(t,.26+.02*j,.73+.012*j)*(1-q),.038*q*brake]);
 }
};
const ext=(angle,sign,seq)=>[angle,sign,seq];
function angelBase(ctx,{bodyShift=O,body=I,chest=I,tilt=I,tail=0,wings,arm,foot=()=>O}){
 const r=rig4('six-angel',ctx),pelvis=r.group('pelvis',bodyShift,body);
 pelvis.place('pelvis');r.follow('thorax_1',chest);r.follow('neck',tilt);
 for(const s of pair){
  const k=sgn(s),names=['thigh','shin','boot'].map(n=>n+s),d=foot(s);
  r.leg(names,pelvis.point(names[0]),add(r.at(names[2]),d),toQ(.68*d[1]),body);
  r.follow('tasset'+s,toQ(.062*tail,.07*k*tail,.05*k*tail));
  r.follow('tabard'+s,toQ(.21*tail,-.07*k*tail,.08*k*tail));
  const g=arm(s);r.follow('upper_arm'+s,toQ(...g[0]));r.follow('forearm'+s,toQ(...g[1]));r.follow('glove'+s,toQ(...g[2]));
  for(let j=0;j<4;j++)r.follow('digit'+j+s,toQ(g[3]*(1+.05*j)));
  for(const [j,band] of ['crest','mantle','stream'].entries()){
   const [fold,yaw,lift,f]=wings(j,s);
   const root='wing_'+band+'_';
   r.follow(root+'root'+s,toQ(.06*fold,k*yaw,k*lift));
   r.follow(root+'elbow'+s,toQ(.11*fold,k*.47*yaw,k*.37*lift));
   r.follow(root+'fan'+s,toQ(.24*f,-k*.29*yaw,k*.24*f));
  }
 }
}
const angel={
 'first-pinions':ctx=>{
  const {t}=ctx, bow=a(t,0,.17,.28,.41), stand=a(t,.13,.40,.56,.88),gesture=a(t,.19,.39,.60,.93),final=p(t,.59,1);
  angelBase(ctx,{bodyShift:[0,-.037*bow-.009*stand,-.052*stand],body:toQ(.038*bow),chest:toQ(.075*bow-.119*stand),
   tilt:toQ(.135*bow-.06*stand,0,0),tail:.52*stand-.38*final,
   wings:(i,s)=>{const u=a(t,.023+.105*i+(s==='R'?.028:0),.24+.104*i,.58+.043*i,.84+.05*i);
    if(i===0)return [.23*u,.265*u,.39*u,.15*u];
    if(i===1)return [-.17*u,.197*u,.13*u,.095*u];
    return [.32*u,-.26*u,-.028*u,.16*u]},
   arm:s=>s==='R'?[[.65*gesture,-.10*gesture,-.12*gesture],[.78*gesture,.15*gesture,0],[.08*gesture,-.22*gesture,0],-.17*gesture]:
                         [[.25*gesture,.14*gesture,.15*gesture],[.29*gesture,.05*gesture,0],O,.09*gesture]});
 },
 'fold-six':ctx=>{
  const {t}=ctx, crossIn=a(t,.035,.30,.70,1), cover=a(t,.10,.36,.63,.93);
  angelBase(ctx,{bodyShift:[0,-.078*crossIn,.018*crossIn],body:toQ(.056*crossIn),chest:toQ(.083*crossIn),
   tilt:toQ(.145*crossIn),tail:.5*cover,
   wings:(i,s)=>{
    const d=s==='L'?0:.045,u=a(t,.026+d+.033*i,.295+d+.049*i,.61+.033*i,.903+.048*i);
    if(i===0)return [-.145*u,.193*u,.21*u,-.18*u];
    if(i===1)return [.47*u,.55*u,-.16*u,.32*u];
    return [.18*u,-.26*u,.22*u,.17*u];
   },arm:s=>[[.63*cover,.28*sgn(s)*cover,.22*sgn(s)*cover],[.66*cover,.13*sgn(s)*cover,-.051*sgn(s)*cover],[-.21*cover,-.17*sgn(s)*cover,0],-.68*cover]});
 },
 'dive-oath':ctx=>{
  const {t,kick}=ctx,crouch=a(t,0,.20,.29,.41), jump=a(t,.19,.42,.465,.61), cut=a(t,.42,.575,.62,.82),land=p(t,.678,1);
  kick(.037*jump+.113*cut,.293*jump+.126*cut, -.08*cut,.055*cut,-.048*cut);
  angelBase(ctx,{bodyShift:[0,-.105*crouch+.058*jump-.098*land,-.073*cut],body:toQ(.085*jump+.088*cut),chest:toQ(-.19*jump+.293*cut),
   tilt:toQ(.25*cut-.083*jump,.14*cut,0),tail:-.61*jump+.76*cut,
   wings:(i,s)=>{
    const d=s==='R'?.020:0,u=a(t,.10+d+.052*i,.32+d+.069*i,.43+.042*i,.68+.054*i);
    const v=a(t,.38+d+.051*i,.57+d+.063*i,.64+.03*i,.86+.051*i);
    if(i===0)return [u*.21,.18*u+.16*v,.34*u-.17*v,-.25*v];
    if(i===1)return [-.28*u+.38*v,.278*u+.17*v,.26*u-.22*v,.22*v];
    return [.51*v,-.28*u-.35*v,.22*v,.17*v];
  },arm:s=>[[-.43*jump+.66*cut,.13*sgn(s)*cut,.22*sgn(s)*jump],[.48*jump+.24*cut,0,.14*sgn(s)*cut],[.238*cut,0,0],-.43*cut],
   foot:s=>[.026*sgn(s)*jump,.133*jump+.035*cut,s==='L'? .066*jump:-.063*jump]});
 },
 'low-feather':ctx=>{
  const {t}=ctx,prepare=a(t,0,.22,.33,.48),cut=a(t,.26,.51,.6,.88),end=p(t,.64,1);
  angelBase(ctx,{bodyShift:[-.082*prepare+.157*cut,-.110*prepare-.104*cut,-.046*cut],body:toQ(.14*prepare,.17*cut,-.065*cut),
   chest:toQ(.108*prepare-.030*cut,.21*cut,-.21*cut),tilt:toQ(.085*prepare,.07*cut,.15*cut),tail:.21*end+.52*cut,
   wings:(i,s)=>{
    const u=p(t,.13+.043*i+(s==='R'?.070:0),.72+.051*i+(s==='R'?.06:0));
    if(i===0)return [.21*u,.17*u,.24*u,-.21*u];
    if(i===1)return s==='L'?[.22*u,.56*u,-.245*u,-.25*u]:[-.27*u,.18*u,.27*u,.18*u];
    return [.20*u,-.34*u,.34*u,.32*u];
   },
   arm:s=>s==='L'? [[.26*cut,.44*cut,.54*cut],[.38*cut,-.16*cut,0],[-.18*cut,.16*cut,0],-.23*cut]:
                            [[.56*cut,.07*cut,-.03*cut],[.68*cut,.16*cut,.14*cut],O,-.49*cut],
   foot:s=>s==='L'?[.139*cut,.068*p(t,.26,.66),-.061*cut]:O});
 }
};
const moves4={'death-spider':spider,dolphin,rhino,'six-angel':angel,xuanwu:turtle,'sea-horse':sea};
export const fauna4Poses=Object.fromEntries(Object.entries(moves4).map(([id,rows])=>[id,
 Object.fromEntries(Object.entries(rows).map(([key,fn])=>[key,ctx=>{if(ctx.t>0&&ctx.t<1)fn(ctx)}]))]));

export const fauna4Meta={
 'death-spider':{
  'd-web-peck':{label:'贴伏点颚',ms:467,story:'压低前背，让一前足点地，双螯晚半拍扣回。'},
  'd-plant-cord':{label:'结牵足网',ms:565,story:'后六足分担重量，左右前足错时前送，螯肢趁势收丝。'},
  'd-drag-cord':{label:'回拖暗丝',ms:566,story:'双前足先够再向后勾，腹甲往后坐，后足支住。'},
  'd-root-web':{label:'八足压网',ms:631,story:'腹甲压低，八足分两侧错步，向内落地后把重心推前。'},
 },
 dolphin:{
  'do-surface':{label:'贴水拨鳍',ms:485,story:'短胸鳍一侧拨水，腰尾竖向送一下，双尾叶稍迟回平。'},
  'do-float-bubble':{label:'托潮浮膜',ms:527,story:'前胸抬向水面、双胸鳍左右撑稳，尾节在后方控深。'},
  'do-arc-loop':{label:'回浪借浮',ms:591,story:'头先引弧，躯干过弧顶后压低，双尾叶沿弧线迟回。'},
  'do-wake-pair':{label:'双玉踏浪',ms:603,story:'尾肌分两拍压浪，第二浪时胸鳍换角，尾叶末段柔回。'},
 },
 rhino:{
  'rh-ensquare':{label:'正举额甲',ms:546,story:'四蹄压稳，低肩稳胸后抬额，额甲跟头而不是飘起。'},
  'rh-skirt':{label:'侧让肩甲',ms:535,story:'外侧前蹄让半步，肩板和胸骨偏转，腹后的骨段带尾稳住。'},
  'rh-square-run':{label:'正肩撞步',ms:515,story:'肩胸先后摆出短预备，单前蹄承住向前重量。'},
  'rh-edge-run':{label:'肩沿压步',ms:611,story:'先闭住肩沿再斜跨，前后蹄错相接地，前甲带动腰腹。'},
 },
 'six-angel':{
  'first-pinions':{label:'六翼晨誓',ms:591,story:'上翼先升，侧翼慢一拍展开，下翼最后稳住，右手起誓。'},
  'fold-six':{label:'叠翼止照',ms:574,story:'侧翼向前拢，双掌收合，上翼与下翼分别支住轮廓。'},
  'dive-oath':{label:'坠翼兑现',ms:629,story:'屈膝斜落，三层翼错相刹停，双脚接重而非穿地落下。'},
  'low-feather':{label:'掠地横翼',ms:625,story:'下沉换步，一侧中翼横向划过，上翼和尾翼各自平衡。'},
 },
 xuanwu:{
  'xu-board-tail':{label:'裸壳拍水',ms:524,story:'短足撑实，壳桥微偏，尾部从短预备转成慢而宽的侧拍。'},
  'xu-close-rim':{label:'闭壳内收',ms:559,story:'龟甲整体压低，短腿与喙向物理甲缘内退，不拆开甲片。'},
  'xu-tilt-rim':{label:'侧壳领流',ms:552,story:'一侧足贴底带住壳缘，另一侧露出甲桥并旋回正。'},
  'xu-open-ground':{label:'翻甲开波',ms:620,story:'收紧后抬起前甲缘，颈喙和前足从低处重新伸开。'},
 },
 'sea-horse':{
  's-horse-piston':{label:'吻管吐流',ms:472,story:'吻管小幅前送，鳃侧胸鳍错位，远尾轻收稳住。'},
  's-horse-curl':{label:'卷尾伏底',ms:560,story:'身位略降，尾弧从根到尖收拢，竖向背膜减摆。'},
  's-horse-sweep':{label:'贴砂逆蹬',ms:601,story:'先收再释，贴砂侧移，尾端卷弧最后舒展。'},
  's-horse-snub':{label:'短吻截涌',ms:539,story:'短吻先点，胸节后撤，背膜高频微摆、尾尖低频回正。'},
 },
};

