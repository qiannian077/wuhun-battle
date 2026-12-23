/* Original pose overlays for signed formal models. No combat values, clips or meshes changed. */
const e=(t,a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
const a=(t,i,j,k,l)=>e(t,i,j)-e(t,k,l);
const p=(t,i,j)=>{const u=(t-i)/(j-i);return u>0&&u<1?Math.sin(Math.PI*u)**2:0};
const pair=['L','R'],sgn=s=>s==='L'?1:-1,dd=i=>String(i).padStart(2,'0');
const tag=i=>i>=0?'+'+i:String(i);
const snap3=(v)=>v.map(x=>Math.abs(x)<1e-11?0:x);


const rests={"sea-star":{"Central_disk":[[0,0.123,0],[-0.7026176,0,0,0.7115677],null,[[0,0,0],[0,0,0,1]]],"Ray_00":[[-0.0003198,0.1156,-0.1949997],[-0.7185999,0.0039136,0.0039136,0.6954017],"Central_disk",null],"Ray_01":[[-0.0023713,0.1095199,-0.3802426],[-0.7185237,0.0110413,0.0110413,0.6953272],"Ray_00",null],"Ray_02":[[-0.0090732,0.1024799,-0.5946808],[-0.7182731,0.021725,0.021725,0.6950826],"Ray_01",null],"Ray_03":[[-0.0204648,0.0963999,-0.7797314],[-0.7177182,0.0353066,0.0353066,0.6945412],"Ray_02",null],"Hydraulic_foot_03":[[-0.0289427,0.0669999,-0.8750714],[1,0,0,0],"Ray_03",null],"Hydraulic_foot_02":[[-0.0155497,0.0669999,-0.7115799],[1,0,0,2e-7],"Ray_02",null],"Hydraulic_foot_01":[[-0.0067052,0.0669999,-0.5376707],[1,0,0,1e-7],"Ray_01",null],"Hydraulic_foot_00":[[-0.0021334,0.0669999,-0.3670813],[1,0,0,1e-7],"Ray_00",null],"Ray_10":[[-0.1569173,0.1156196,-0.0516525],[-0.594008,0.4079826,0.4078397,0.5606884],"Central_disk",null],"Ray_11":[[-0.3048872,0.1095946,-0.1040095],[-0.6031147,0.3943042,0.3940704,0.5705132],"Ray_10",null],"Ray_12":[[-0.4733329,0.1026625,-0.172716],[-0.6161611,0.3734058,0.3730948,0.584563],"Ray_11",null],"Ray_13":[[-0.6147343,0.0967139,-0.2424013],[-0.6316163,0.3462887,0.3459233,0.6012337],"Ray_12",null],"Hydraulic_foot_13":[[-0.6856046,0.0673956,-0.2830835],[1,1e-7,-1e-7,1e-7],"Ray_13",null],"Hydraulic_foot_12":[[-0.5631896,0.0672614,-0.2154122],[1,1e-7,0,2e-7],"Ray_12",null],"Hydraulic_foot_11":[[-0.428949,0.0671492,-0.1533575],[1,0,-1e-7,1e-7],"Ray_11",null],"Hydraulic_foot_10":[[-0.294433,0.0670695,-0.1001167],[1,0,0,1e-7],"Ray_10",null],"Ray_20":[[-0.1069378,0.1155838,0.1482571],[-0.2524696,0.6735321,0.6737081,0.1695025],"Central_disk",null],"Ray_21":[[-0.2057319,0.1094584,0.2910982],[-0.2411785,0.677589,0.6778889,0.1522261],"Ray_20",null],"Ray_22":[[-0.3131142,0.1023293,0.4613137],[-0.2249857,0.6830399,0.6834652,0.1253525],"Ray_21",null],"Ray_23":[[-0.396595,0.0961407,0.6143013],[-0.2064116,0.688744,0.6892883,0.0889245],"Ray_22",null],"Hydraulic_foot_23":[[-0.4352645,0.0666733,0.6958532],[1,-1e-7,-2e-7,1e-7],"Ray_23",null],"Hydraulic_foot_22":[[-0.3670405,0.0667841,0.5571929],[1,0,-2e-7,1e-7],"Ray_22",null],"Hydraulic_foot_21":[[-0.2855183,0.0668768,0.4154117],[1,1e-7,-1e-7,0],"Ray_21",null],"Hydraulic_foot_20":[[-0.1988604,0.0669426,0.2808449],[1,0,-2e-7,1e-7],"Ray_20",null],"Ray_30":[[0.0877931,0.1155918,0.1213771],[0.2639792,0.6720053,0.672114,-0.164276],"Central_disk",null],"Ray_31":[[0.1697874,0.1094888,0.2376984],[0.2573298,0.6745398,0.6747247,-0.1533754],"Ray_30",null],"Ray_32":[[0.2612119,0.1024035,0.3748558],[0.247642,0.6781035,0.6783653,-0.1366366],"Ray_31",null],"Ray_33":[[0.3355584,0.0962685,0.4964285],[0.2359679,0.6821817,0.6825173,-0.1145314],"Ray_32",null],"Hydraulic_foot_33":[[0.371735,0.0668343,0.5605413],[1,1e-7,0,1e-7],"Ray_33",null],"Hydraulic_foot_32":[[0.3087633,0.0668905,0.4512458],[1,0,0,1e-7],"Ray_32",null],"Hydraulic_foot_31":[[0.2373801,0.0669375,0.3380539],[1,0,0,0],"Ray_31",null],"Hydraulic_foot_30":[[0.1640359,0.0669709,0.2293804],[1,0,0,1e-7],"Ray_30",null],"Ray_40":[[0.1650152,0.115622,-0.053916],[-0.5902375,-0.4122869,-0.4121329,0.5583778],"Central_disk",null],"Ray_41":[[0.3212931,0.1096036,-0.1066141],[-0.594173,-0.4065323,-0.4062751,0.5626993],"Ray_40",null],"Ray_42":[[0.5010108,0.1026846,-0.1712814],[-0.5999993,-0.397798,-0.3974433,0.5690311],"Ray_41",null],"Ray_43":[[0.6545565,0.0967519,-0.2318348],[-0.607241,-0.3865369,-0.3860976,0.5768676],"Ray_42",null],"Hydraulic_foot_43":[[0.7329471,0.0674434,-0.2652412],[1,0,1e-7,2e-7],"Ray_43",null],"Hydraulic_foot_42":[[0.5982059,0.067293,-0.2089245],[1,1e-7,1e-7,0],"Ray_42",null],"Hydraulic_foot_41":[[0.4533926,0.0671672,-0.1535927],[1,0,1e-7,0],"Ray_41",null],"Hydraulic_foot_40":[[0.3102151,0.0670779,-0.102792],[1,-1e-7,0,2e-7],"Ray_40",null]},"four-eye":{"Perch_bark_stays":[[0,0.025,0],[0.5,0.5,0.5,-0.5],null,[[0,0,0],[0,0,0,1]]],"Chest_rises_around_rigid_pelvis":[[0,0.564,0],[0.0545497,0,0,0.9985111],null,[[0,0,0],[0,0,0,1]]],"Mask_turns_around_cervical_arc":[[0,1.138,0.054],[0.7295166,0.0648737,0.0648733,0.6777819],null,[[0,0,0],[0,0,0,1]]],"Claws_load_L":[[-0.14,0.245,0.088],[-0.5182749,0.5187766,0.5187777,-0.439467],null,[[0,0,0],[0,0,0,1]]],"Folded_scapula_L":[[-0.21,0.7879998,0.0209999],[0.9553519,-0.124458,-0.124458,-0.2373249],null,[[0,0,0],[0,0,0,1]]],"Folded_pinion_L":[[-0.322813,0.4625778,-0.1395416],[0.9527248,-0.1025928,-0.1025928,-0.266955],null,[[0,0,0],[0,0,0,1]]],"Ear_feather_group_L":[[0.1189571,1.289837,0.0472381],[0.1276209,-0.194835,-0.194835,0.952781],null,[[0,0,0],[0,0,0,1]]],"Claws_load_R":[[0.14,0.245,0.088],[0.5182749,0.5187766,0.5187777,0.439467],null,[[0,0,0],[0,0,0,1]]],"Folded_scapula_R":[[0.21,0.7879998,0.0209999],[0.9553519,0.124458,0.124458,-0.2373249],null,[[0,0,0],[0,0,0,1]]],"Folded_pinion_R":[[0.322813,0.4625778,-0.1395416],[0.9527248,0.1025928,0.1025928,-0.266955],null,[[0,0,0],[0,0,0,1]]],"Ear_feather_group_R":[[-0.1190374,1.289837,0.0488399],[0.130639,0.1928243,0.1928243,0.9531899],null,[[0,0,0],[0,0,0,1]]],"Tail_plate_0":[[-0.06324,0.468,-0.224],[-0.7315107,0.1548205,0.1548205,0.6457192],null,[[0,0,0],[0,0,0,1]]],"Tail_plate_1":[[-0.03162,0.468,-0.224],[-0.7462397,0.0818404,0.0818404,0.6555385],null,[[0,0,0],[0,0,0,1]]],"Tail_plate_2":[[0,0.468,-0.224],[-0.7518736,0,0,0.6593073],null,[[0,0,0],[0,0,0,1]]],"Tail_plate_3":[[0.03162,0.468,-0.224],[-0.7462397,-0.0818404,-0.0818404,0.6555385],null,[[0,0,0],[0,0,0,1]]],"Tail_plate_4":[[0.06324,0.468,-0.224],[-0.7315107,-0.1548205,-0.1548205,0.6457192],null,[[0,0,0],[0,0,0,1]]]},"dark-turtle":{"Root":[[0,0.005,0],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Shell":[[0,0.24,0.12],[-0.6856276,0,0,0.7279525],"Root",null],"Neck0":[[0,0.246,-0.557],[-0.7799036,-0.0354582,-0.0354582,0.6238876],"Root",null],"Neck1":[[0.02,0.202,-0.7519999],[-0.6681647,0.0257661,0.0257661,0.7431205],"Root",null],"Head":[[0.009,0.218,-0.9019999],[-0.7083001,0.0116083,0.0116083,0.7057205],"Root",null],"Tail":[[0,0.224,0.685],[0.7045703,-0.3939557,-0.3939557,0.4395207],"Root",null],"hindRU":[[-0.29,0.249,0.4879999],[0.6811429,-0.4917559,-0.4917559,-0.2289031],"Root",null],"hindRV":[[-0.514,0.146,0.5310001],[0.7844462,-0.4091129,-0.409113,-0.2233771],"Root",null],"hindRF":[[-0.6190001,0.074,0.5289998],[-0.8092092,0.0524562,0.0524563,0.5828183],"Root",null],"foreRU":[[-0.307,0.231,-0.4339999],[0.703144,-0.4555253,-0.4555253,-0.3009683],"Root",null],"foreRV":[[-0.529,0.133,-0.4359999],[0.7943037,-0.257085,-0.257085,-0.4867199],"Root",null],"foreRF":[[-0.641,0.066,-0.545],[-0.7766469,0.0184061,0.0184061,0.6293981],"Root",null],"hindLU":[[0.29,0.249,0.46],[0.6811429,0.4917559,0.4917559,-0.2289031],"Root",null],"hindLV":[[0.5140001,0.146,0.503],[0.7844462,0.4091129,0.409113,-0.2233771],"Root",null],"hindLF":[[0.6190001,0.074,0.501],[-0.8092092,-0.0524562,-0.0524563,0.5828183],"Root",null],"foreLU":[[0.307,0.231,-0.462],[0.7031439,0.4555254,0.4555254,-0.3009683],"Root",null],"foreLV":[[0.529,0.133,-0.4639999],[0.7943037,0.257085,0.257085,-0.4867198],"Root",null],"foreLF":[[0.641,0.0660001,-0.5729999],[-0.7766469,-0.0184061,-0.0184062,0.6293981],"Root",null]},"flame-lion":{"Root":[[0,0,0],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Hind_pelvis":[[0,0.596,0.5049999],[-0.6839655,0,0,0.7295143],"Root",null],"Mid_rib":[[0,0.61,0.2879999],[-0.70053,0,0,0.7136229],"Hind_pelvis",null],"Sternum_and_scapulae":[[0,0.6159999,-0.036],[-0.6843548,0,0,0.7291491],"Mid_rib",null],"Heavy_neck":[[0,0.6369999,-0.3660001],[-0.5653737,0,0,0.8248348],"Sternum_and_scapulae",null],"Wide_lion_skull":[[0,0.7069999,-0.5470001],[-0.7657239,0,0,0.6431695],"Heavy_neck",null],"Lion_lower_jaw":[[0,0.6569999,-0.6120001],[-0.7893522,0,0,0.6139406],"Wide_lion_skull",null],"Round_earL":[[0.152,0.8109999,-0.5570001],[0.0453691,-0.5003493,-0.5003494,0.7051544],"Wide_lion_skull",null],"Round_earR":[[-0.152,0.8109999,-0.5570001],[0.0453691,0.5003493,0.5003494,0.7051544],"Wide_lion_skull",null],"Mane_band_000":[[0,0.8629998,-0.4890002],[0.7625167,0,0,0.6469686],"Heavy_neck",null],"Mane_band_001":[[0.0712399,0.8491298,-0.5155065],[0.4663506,0.5861931,0.5861931,0.3086622],"Heavy_neck",null],"Mane_band_002":[[0.121047,0.8186533,-0.5106233],[0.4185648,0.6244868,0.6244867,0.2117455],"Heavy_neck",null],"Mane_band_003":[[0.1652964,0.7576449,-0.4762262],[0.6477123,0.4957515,0.4957515,0.2982109],"Heavy_neck",null],"Mane_band_004":[[0.1769941,0.7003494,-0.4610086],[0.7761214,0.3681307,0.3681308,0.355802],"Heavy_neck",null],"Mane_band_005":[[0.1645019,0.6384671,-0.4771584],[0.825609,0.2911319,0.2911314,0.3858167],"Heavy_neck",null],"Mane_band_006":[[0.1213171,0.5795817,-0.5105111],[0.7436951,0.4234313,0.4234313,0.2972026],"Heavy_neck",null],"Mane_band_007":[[0.0727292,0.5494842,-0.5157455],[0.7733361,0.3207868,0.3207869,0.4428801],"Heavy_neck",null],"Mane_band_008":[[-0.0028185,0.5350206,-0.4876631],[0.8133049,-0.0173849,-0.0173848,0.5813181],"Heavy_neck",null],"Mane_band_009":[[-0.0688505,0.5479159,-0.4629174],[0.7386812,-0.3444688,-0.3444683,0.465868],"Heavy_neck",null],"Mane_band_010":[[-0.1218386,0.5800383,-0.4677087],[0.7510268,-0.3800808,-0.3800807,0.3834528],"Heavy_neck",null],"Mane_band_011":[[-0.1656402,0.6411933,-0.5021811],[0.8168157,-0.3289074,-0.3289077,0.3412503],"Heavy_neck",null],"Mane_band_012":[[-0.1769549,0.6952959,-0.5169359],[0.8004868,-0.3589185,-0.3589186,0.3187097],"Heavy_neck",null],"Mane_band_013":[[-0.1634292,0.7619775,-0.4996037],[0.668548,-0.471594,-0.4715941,0.3290011],"Heavy_neck",null],"Mane_band_014":[[-0.1225748,0.8173107,-0.4680255],[-0.3786292,0.6441464,0.6441463,-0.163679],"Heavy_neck",null],"Mane_band_015":[[-0.0729508,0.8484229,-0.4622208],[-0.472493,0.5728852,0.5728853,-0.3469227],"Heavy_neck",null],"Fore_upperL":[[0.149,0.5839999,-0.3070002],[0.9917931,0.0596125,0.0219987,0.1109451],"Sternum_and_scapulae",null],"Fore_lowerL":[[0.1787549,0.3298576,-0.2485504],[0.9677362,-0.0081581,0.0130548,-0.251495],"Fore_upperL",null],"Fore_footL":[[0.176,0.0689998,-0.3940001],[-0.7791343,-0.0314712,-0.0314712,0.6252751],"Fore_lowerL",null],"Fore_upperR":[[-0.149,0.5839999,-0.3070002],[0.9917931,-0.0596125,-0.0219987,0.1109451],"Sternum_and_scapulae",null],"Fore_lowerR":[[-0.1787549,0.3298576,-0.2485504],[0.9677362,0.0081581,-0.0130548,-0.251495],"Fore_upperR",null],"Fore_footR":[[-0.176,0.0689997,-0.3940002],[-0.7791343,0.0314712,0.0314712,0.6252751],"Fore_lowerR",null],"Mane_band_100":[[0.0346588,0.8477441,-0.3748765],[0.6195272,0.4116088,0.4116089,0.5266332],"Sternum_and_scapulae",null],"Mane_band_101":[[0.1142427,0.8237148,-0.3603064],[0.3451261,0.6551066,0.6551065,0.1501959],"Sternum_and_scapulae",null],"Mane_band_102":[[0.1670626,0.7867385,-0.3345319],[0.5728481,0.5454576,0.5454577,0.2771226],"Sternum_and_scapulae",null],"Mane_band_103":[[0.2106129,0.720063,-0.3193899],[0.6986422,0.4638609,0.4638609,0.2855961],"Sternum_and_scapulae",null],"Mane_band_104":[[0.2186218,0.6604839,-0.3362398],[0.7485349,0.3977217,0.3977218,0.3511842],"Sternum_and_scapulae",null],"Mane_band_105":[[0.1997576,0.5976297,-0.3649567],[0.7532132,0.4265579,0.4265579,0.2622339],"Sternum_and_scapulae",null],"Mane_band_106":[[0.1471207,0.5384061,-0.3731958],[0.6751319,0.4972504,0.4972503,0.2228923],"Sternum_and_scapulae",null],"Mane_band_107":[[0.0901794,0.5078801,-0.3545553],[0.7073907,0.425288,0.425288,0.3712933],"Sternum_and_scapulae",null],"Mane_band_108":[[0.0023836,0.4920104,-0.3239454],[0.7980845,0.0190559,0.0190559,0.6019426],"Sternum_and_scapulae",null],"Mane_band_109":[[-0.0751268,0.5028618,-0.32216],[0.658911,-0.4402189,-0.4402187,0.422198],"Sternum_and_scapulae",null],"Mane_band_110":[[-0.1391794,0.5327971,-0.3448871],[0.6679501,-0.4631435,-0.4631435,0.3533254],"Sternum_and_scapulae",null],"Mane_band_111":[[-0.1964971,0.5919664,-0.373086],[0.7388263,-0.4520105,-0.4520108,0.213327],"Sternum_and_scapulae",null],"Mane_band_112":[[-0.2168716,0.6461048,-0.3703994],[0.7910761,-0.3814746,-0.3814745,0.2883627],"Sternum_and_scapulae",null],"Mane_band_113":[[-0.212046,0.7157498,-0.341788],[0.6859555,-0.4730839,-0.4730839,0.2860912],"Sternum_and_scapulae",null],"Mane_band_114":[[-0.1756385,0.7779204,-0.3196818],[-0.4727749,0.610179,0.610179,-0.1784575],"Sternum_and_scapulae",null],"Mane_band_115":[[-0.1255471,0.8176659,-0.3263099],[-0.5148933,0.5658216,0.5658219,-0.3075327],"Sternum_and_scapulae",null],"Mane_band_116":[[-0.0401804,0.8469614,-0.3590896],[0.7238943,-0.2487544,-0.2487545,0.5934809],"Sternum_and_scapulae",null],"Mane_band_200":[[0.0835413,0.8265477,-0.2077039],[0.421722,0.6156557,0.6156559,0.253153],"Sternum_and_scapulae",null],"Mane_band_201":[[0.1703567,0.7798711,-0.179302],[0.6283246,0.508482,0.5084818,0.2968172],"Sternum_and_scapulae",null],"Mane_band_202":[[0.2176132,0.7218472,-0.1860578],[0.6466,0.5093177,0.5093179,0.2511954],"Sternum_and_scapulae",null],"Mane_band_203":[[0.2363357,0.6304852,-0.2230314],[0.6584322,0.4857179,0.4857182,0.3076084],"Sternum_and_scapulae",null],"Mane_band_204":[[0.212765,0.5595389,-0.2332822],[0.6368382,0.5286778,0.5286779,0.1882458],"Sternum_and_scapulae",null],"Mane_band_205":[[0.1531494,0.4969453,-0.2090122],[0.5370095,0.5921311,0.5921311,0.1018938],"Sternum_and_scapulae",null],"Mane_band_206":[[0.0553756,0.4563697,-0.1790773],[0.5599197,0.5208251,0.5208254,0.3794363],"Sternum_and_scapulae",null],"Mane_band_207":[[-0.0279024,0.4523491,-0.186158],[0.6204415,-0.4174498,-0.4174499,0.5162594],"Sternum_and_scapulae",null],"Mane_band_208":[[-0.1311993,0.483438,-0.2222324],[-0.4752684,0.5992826,0.5992827,-0.2363062],"Sternum_and_scapulae",null],"Mane_band_209":[[-0.1988944,0.5395033,-0.232947],[0.5998651,-0.5506317,-0.5506318,0.1837692],"Sternum_and_scapulae",null],"Mane_band_210":[[-0.2326771,0.6081156,-0.2100366],[0.7342616,-0.4472646,-0.4472647,0.2465128],"Sternum_and_scapulae",null],"Mane_band_211":[[-0.2270928,0.7005047,-0.1790227],[0.6050456,-0.5425631,-0.5425631,0.2125329],"Sternum_and_scapulae",null],"Mane_band_212":[[-0.1886286,0.7624526,-0.1866802],[-0.5407164,0.5744254,0.5744254,-0.2183958],"Sternum_and_scapulae",null],"Mane_band_213":[[-0.1085979,0.8174349,-0.2211575],[0.6353351,-0.4492868,-0.4492868,0.4388987],"Sternum_and_scapulae",null],"Mane_band_214":[[-0.0087312,0.8388683,-0.2325905],[0.7421232,-0.0945241,-0.0945242,0.6567979],"Sternum_and_scapulae",null],"Hind_upperL":[[0.142,0.549,0.5129999],[0.9330417,0.0855764,0.0581663,-0.3445673],"Hind_pelvis",null],"Hind_lowerL":[[0.1890965,0.3726858,0.3637645],[0.8692361,0.0138619,0.064002,0.4900411],"Hind_upperL",null],"Hock_pillarL":[[0.1779999,0.2235002,0.609],[0.948668,0.017352,0.017352,-0.3153201],"Hind_lowerL",null],"Hind_footL":[[0.1859999,0.0775001,0.5000001],[-0.7878848,-0.0184948,-0.0184948,0.6152669],"Hock_pillarL",null],"Hind_upperR":[[-0.142,0.549,0.5129999],[0.9330417,-0.0855764,-0.0581663,-0.3445673],"Hind_pelvis",null],"Hind_lowerR":[[-0.1890965,0.3726859,0.3637645],[0.8692361,-0.0138619,-0.064002,0.4900411],"Hind_upperR",null],"Hock_pillarR":[[-0.1779999,0.2235002,0.609],[0.948668,-0.017352,-0.017352,-0.3153202],"Hind_lowerR",null],"Hind_footR":[[-0.186,0.0775001,0.5],[-0.7878848,0.0184948,0.0184948,0.615267],"Hock_pillarR",null],"Whip_00":[[0,0.5759999,0.639],[0.7801052,-0.2639763,-0.2639763,0.5020647],"Hind_pelvis",null],"Whip_01":[[-0.028,0.508,0.8149999],[0.835227,-0.2862417,-0.2862417,0.3721926],"Whip_00",null],"Whip_02":[[-0.083,0.3919998,0.978],[0.8099245,-0.4013506,-0.4013506,0.1478436],"Whip_01",null],"Whip_03":[[-0.1710001,0.287,1.0709999],[-0.5623256,0.5791743,0.5791743,0.1135963],"Whip_02",null],"Whip_04":[[-0.282,0.2439999,1.1479999],[-0.282289,0.5517174,0.5517174,0.5581476],"Whip_03",null],"Whip_05":[[-0.402,0.274,1.1859997],[-0.2645426,0.4375839,0.4375839,0.7396337],"Whip_04",null],"Whip_06":[[-0.5070002,0.3309999,1.185],[-0.3746612,0.3416534,0.3416534,0.7913121],"Whip_05",null],"Whip_07":[[-0.589,0.381,1.1479998],[-0.5127674,0.329393,0.329393,0.7211589],"Whip_06",null]},"blood-puffer":{},"fox":{"Ground":[[0,0,0],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"High_pelvis":[[0,0.552,0.444],[-0.7935997,0,0,0.6084402],"Ground",null],"Rib_cage":[[0,0.5019999,0.258],[-0.6908163,0,0,0.7230303],"High_pelvis",null],"Long_sloped_shoulder":[[0,0.517,-0.071],[-0.6636471,0,0,0.7480458],"Rib_cage",null],"Raised_neck":[[0,0.531,-0.3],[-0.5412357,0,0,0.8408709],"Long_sloped_shoulder",null],"Narrow_skull":[[0,0.6269999,-0.5109999],[-0.7981932,0,0,0.6024016],"Raised_neck",null],"Low_jaw":[[0,0.5689999,-0.572],[-0.7736645,0,0,0.6335955],"Narrow_skull",null],"Ear_pinnaL":[[0.078,0.688,-0.528],[0.0418455,-0.3775231,-0.377523,0.8445127],"Narrow_skull",null],"Ear_pointL":[[0.17,0.7959999,-0.4740001],[0.180192,-0.2644707,-0.2644706,0.909748],"Ear_pinnaL",null],"Ear_pinnaR":[[-0.078,0.688,-0.528],[0.0418455,0.3775231,0.377523,0.8445127],"Narrow_skull",null],"Ear_pointR":[[-0.17,0.7959999,-0.4740001],[0.180192,0.2644707,0.2644706,0.909748],"Ear_pinnaR",null],"Fore_upperL":[[0.089,0.4569999,-0.291],[0.9677595,0.086261,0.1118326,0.2085521],"Long_sloped_shoulder",null],"Fore_lowerL":[[0.1132572,0.2759225,-0.2057264],[0.9720981,0.0189937,0.0084705,-0.2336511],"Fore_upperL",null],"Fore_footL":[[0.124,0.0420499,-0.325],[-0.7451339,-0.0700512,-0.0700512,0.6595159],"Fore_lowerL",null],"Fore_upperR":[[-0.089,0.4569999,-0.291],[0.9677595,-0.086261,-0.1118326,0.2085521],"Long_sloped_shoulder",null],"Fore_lowerR":[[-0.1132572,0.2759225,-0.2057264],[0.9720981,-0.0189937,-0.0084705,-0.2336511],"Fore_upperR",null],"Fore_footR":[[-0.124,0.0420499,-0.325],[-0.7451339,0.0700512,0.0700512,0.6595159],"Fore_lowerR",null],"Hind_upperL":[[0.086,0.489,0.4360001],[0.9251976,0.078811,0.0579607,-0.366659],"High_pelvis",null],"Hind_lowerL":[[0.1265244,0.3343558,0.2919795],[0.8398501,0.1420613,0.1807801,0.4917204],"Hind_upperL",null],"High_hockL":[[0.144,0.1975999,0.5440001],[0.9669482,0.0450029,0.0450029,-0.2469019],"Hind_lowerL",null],"Hind_footL":[[0.162,0.0536,0.466],[-0.7878447,-0.0196132,-0.0196132,0.615249],"High_hockL",null],"Hind_upperR":[[-0.086,0.489,0.4360001],[0.9251976,-0.078811,-0.0579607,-0.366659],"High_pelvis",null],"Hind_lowerR":[[-0.1265244,0.3343558,0.2919795],[0.8398501,-0.1420613,-0.1807801,0.4917204],"Hind_upperR",null],"High_hockR":[[-0.144,0.1975999,0.5440001],[0.9669482,-0.0450029,-0.0450029,-0.2469019],"Hind_lowerR",null],"Hind_footR":[[-0.162,0.0536,0.466],[-0.7878447,0.0196132,0.0196132,0.615249],"High_hockR",null],"Brush00":[[0,0.5009999,0.522],[-0.5323604,0.5635489,0.5635488,-0.2853379],"High_pelvis",null],"Brush01":[[-0.051,0.4639999,0.6939999],[0.6785049,-0.5187609,-0.5187609,-0.0374887],"Brush00",null],"Brush02":[[-0.208,0.367,0.7969999],[0.7471335,-0.4239123,-0.4239122,-0.2870336],"Brush01",null],"Brush03":[[-0.3720002,0.278,0.784],[-0.6750914,0.3391811,0.3391811,0.5605033],"Brush02",null],"Brush04":[[-0.5200001,0.2529999,0.6909999],[-0.6585991,0.1944893,0.1944894,0.7004249],"Brush03",null],"Brush05":[[-0.6130002,0.2629999,0.542],[-0.5958156,2e-7,1e-7,0.8031212],"Brush04",null],"Brush06":[[-0.6130002,0.3129999,0.377],[-0.5758991,-0.1147611,-0.1147613,0.801249],"Brush05",null],"Brush07":[[-0.5580002,0.3669999,0.2210001],[-0.5359131,-0.2397869,-0.2397871,0.7731762],"Brush06",null],"Brush08":[[-0.4630001,0.4139999,0.1130001],[-0.447306,-0.3853385,-0.3853385,0.7091867],"Brush07",null]}};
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
function rig5(id,ctx){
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
   const [u,k,f,hock]=ns,U=at(u),K=at(k),F=at(f),axis=sub(K,U),direct=normalize(sub(F,U));
   const L1=mag(axis),L2=mag(sub(F,K)),bendBase=sub(axis,scale(direct,dot(axis,direct)));
   const dest=sub(target,base),n=normalize(dest),d=Math.min(Math.max(mag(dest),Math.abs(L2-L1)+1e-5),L1+L2-1e-5);
   const pp=rotate(bendBase,pole),norm=normalize(sub(pp,scale(n,dot(pp,n))));
   const h=(d*d+L1*L1-L2*L2)/(2*d),radius=Math.sqrt(Math.max(0,L1*L1-h*h));
   const knee=add(base,add(scale(n,h),scale(norm,radius))),toe=add(base,scale(n,d));
   pos(u,base,between(axis,sub(knee,base)));
   const lower=between(sub(F,K),sub(toe,knee));pos(k,knee,lower);
   if(hock)pos(hock,add(knee,rotate(sub(at(hock),K),lower)),lower);
   pos(f,toe,foot);
 }
 return {at,Q,pos,get,group,follow,leg};
}
/* Radial star stays ground local. Each row uses the hierarchy between ray
   and tube foot: a planted tube never follows a raised distal ray. */
const Rq=(n,a)=>[...scale(normalize(n),Math.sin(a/2)),Math.cos(a/2)];
function seaStarBase(ctx,{shift=O,turn=I,ray,foot,braced=[]}){
 const r=rig5('sea-star',ctx),D=r.group('Central_disk',shift,turn);
 D.place('Central_disk');
 for(let i=0;i<5;i++){
  const axis0=r.at('Ray_'+i+'1'),crossUp=cross([axis0[0],0,axis0[2]],[0,1,0]);
  for(let j=0;j<4;j++){
   const [curl,yaw]=ray(i,j),k='Ray_'+i+j;
   if(braced.includes(i)&&j===0)r.pos(k,r.at(k),I);
   else r.follow(k,qmul(toQ(0,yaw),Rq(crossUp,curl)));
   const n='Hydraulic_foot_'+i+j,d=foot(i,j),natural=r.get(n);
   const desired=add(r.at(n),d), delta=sub(desired,natural.p);
   // Tube cups can stretch to the floor, but only within their own
   // connective cuff. Strongly lifted toes must follow the ray.
   const l=mag(delta),brace=l>.038?add(natural.p,scale(delta,.038/l)):desired;
   brace[1]=Math.max(brace[1],r.at(n)[1]);
   const orient=d[1]>.047?qmul(natural.q,qinv(r.Q(n))):I;
   r.pos(n,brace,orient);
  }
 }
}
const star={
 's-star-fans':ctx=>{
  const {t}=ctx,probe=a(t,0,.23,.38,.66),f=a(t,.17,.41,.57,.88);
  seaStarBase(ctx,{shift:[-.026*f,.014*probe,-.062*f],braced:[2,3,4],turn:toQ(.052*probe,-.066*f,0),
   ray:(i,j)=>i===0?[.10*probe+.048*f*j,-.124*f*(1-j*.19)]:i===1? [.035*f*(j+1),.044*f]:[.045*f,0],
   foot:(i,j)=>i===0&&j>=2?[-.018*f,.061*probe+.014*f,-.038*f]:i===1&&j===3?[-.047*f,.039*f,0]:O});
 },
 's-star-pinch':ctx=>{
  const {t}=ctx,arch=a(t,0,.27,.67,.99),over=a(t,.14,.41,.68,1);
  seaStarBase(ctx,{shift:[0,.024*arch,0],braced:[0,1,2,3,4],turn:toQ(.012*arch,0,0),
   ray:(i,j)=>{
    const pre=a(t,.033*i,.264+.020*i,.67+.017*i,.899+.024*i);
    return [.014*arch+([.014,.078,.205,.275][j])*pre,j*.008*Math.sin((i+.5)*2.513)*over];
   },foot:(i,j)=>j>=2?[0,.064*over*(j-1),0]:O});
 },
 's-star-turn':ctx=>{
  const {t}=ctx,tip=a(t,0,.2,.32,.45),lever=a(t,.24,.49,.58,.82),follow=p(t,.47,1);
  seaStarBase(ctx,{shift:[.055*lever,.031*lever,-.049*lever],braced:[0,1,2],turn:toQ(.106*lever,-.30*lever,.084*lever-.041*tip),
   ray:(i,j)=>{const run=p(t,.19+.028*i,.69+.039*i);return [i>=3?.09*tip+.13*run:.11*lever,.102*lever*(1-j*.16)-.07*follow]},
   foot:(i,j)=>i>=3?[.036*lever,.042*lever*(1+j*.20),-.035*lever]:O});
 },
 's-star-regrow':ctx=>{
  const {t}=ctx,orient=a(t,0,.26,.69,1),rel=p(t,.32,.88);
  seaStarBase(ctx,{shift:[-.008*orient,.022*orient,.023*orient],braced:[1,2],turn:toQ(.022*orient,.055*orient,.034*rel),
   ray:(i,j)=>{
     if(i===1||i===2)return [.017*orient,0];
     const k=i===0?2:i===3?0:1;const u=p(t,.17+.105*k,.62+.107*k);
     return [.17*u*(1-.09*j),.104*u*(k===1?-1:1)];},
   foot:(i,j)=>i!==1&&i!==2&&j>=2?[0,.061*rel*(1+j*.21),.024*rel]:O});
 }
};

/* Four-eye wings still consist of real folded pinions and scapulae; no
   invented wing joints. Talons travel separately from the fixed branch. */
function owlBase(ctx,{tr=O,body=I,neck=I,neckD=O,claw=()=>[O,I],wing=()=>[I,I],ear=()=>I,tail=()=>I}){
 const r=rig5('four-eye',ctx);
 const C=r.group('Chest_rises_around_rigid_pelvis',tr,body);
 C.place('Chest_rises_around_rigid_pelvis');
 const H='Mask_turns_around_cervical_arc',hg=r.group(H,add(sub(C.point(H),r.at(H)),neckD),qmul(body,neck));
 hg.place(H);
 for(const s of pair){
  const S='Folded_scapula_'+s,P='Folded_pinion_'+s,[w,k]=wing(s);
  C.place(S,w);
  const H2=r.group(S,sub(C.point(S),r.at(S)),qmul(C.r,w));
  H2.place(P,k);
  hg.place('Ear_feather_group_'+s,ear(s));
  const foot='Claws_load_'+s,[d,f]=claw(s);r.pos(foot,add(r.at(foot),d),f);
 }
 for(let j=0;j<5;j++)C.place('Tail_plate_'+j,tail(j));
}
const owl={
 'o-pole-rake':ctx=>{
  const {t}=ctx,see=a(t,0,.19,.28,.43), peck=a(t,.26,.46,.52,.77),recover=p(t,.45,.92);
  owlBase(ctx,{tr:[-.029*see,.012*peck,.038*peck],body:toQ(.103*peck,.084*see,-.053*see),neck:toQ(.238*peck,-.24*see+.120*peck,.065*see),
   neckD:[0,-.088*peck,.114*peck],ear:s=>toQ(-.085*recover,.18*sgn(s)*see,.17*sgn(s)*recover),
   wing:s=>[toQ(.092*peck,-.036*sgn(s)*peck),toQ(-.068*recover)],tail:j=>toQ(-.21*peck,.09*see*(j-2),0)});
 },
 'o-broad-climb':ctx=>{
  const {t}=ctx,down=a(t,0,.17,.29,.38),rise=a(t,.21,.46,.59,.92),follow=p(t,.46,.99);
  owlBase(ctx,{tr:[.042*rise,-.061*down+.231*rise,.029*rise],body:toQ(-.157*rise+.071*down,0,.092*rise),
   neck:toQ(.129*rise,-.12*rise,-.062*rise),claw:s=>[[.038*rise,(s==='L'?.177:.190)*rise,.019*rise],toQ(-.27*rise,0,.050*sgn(s)*rise)],
   wing:s=>{const g=s==='L'?rise:a(t,.20,.43,.62,.95);
    return [toQ(-.18*g,sgn(s)*.35*g,sgn(s)*.63*g),toQ(.028*g,-.15*sgn(s)*g,sgn(s)*.16*g)];},
   ear:s=>toQ(.13*rise,0,-.16*sgn(s)*rise),tail:j=>toQ(-.21*rise-.10*follow,.09*(j-2)*rise,0)});
 },
 'o-glide-down':ctx=>{
  const {t}=ctx,hop=a(t,.035,.22,.35,.56),lean=a(t,.27,.495,.57,.88),late=p(t,.6,1);
  owlBase(ctx,{tr:[-.077*hop+.112*lean,.194*hop+.073*lean,.127*lean],body:toQ(-.093*hop+.24*lean,.18*lean,-.21*lean),
   neck:toQ(.126*lean,-.195*lean,.12*lean),neckD:[0,-.026*lean,.041*lean],
   claw:s=>[[-.053*hop+.034*lean,(s==='L'?.148:.174)*hop+.032*lean,.071*lean],toQ(.16*lean-.33*hop,0,0)],
   wing:s=>s==='L'?[toQ(-.17*hop+.119*lean,.23*hop,.38*hop-.22*lean),toQ(.182*lean,.082*hop,0)]:
                       [toQ(.23*lean,-.28*hop+.12*lean,-.51*hop+.21*lean),toQ(.23*lean,-.21*hop,.097*late)],
   ear:s=>toQ(.21*hop,-.14*sgn(s)*lean,.14*sgn(s)*lean),tail:j=>toQ(-.198*hop+.245*lean,.09*(j-2)*lean,.072*late)});
 },
 'o-night-fold':ctx=>{
  const {t}=ctx, hop=a(t,0,.19,.31,.57),catching=a(t,.31,.55,.66,.93),held=p(t,.52,.94);
  owlBase(ctx,{tr:[-.025*hop,.131*hop-.09*catching,.029*hop],body:toQ(.16*catching-.08*hop,-.06*hop,0),neck:toQ(-.089*catching,.19*held,.072*held),neckD:[0,-.055*catching,0],
   claw:s=>{const f=s==='L'?a(t,0,.19,.30,.55):a(t,.046,.236,.38,.61);return [[0,.125*f,.034*f],toQ(.21*f,0,-sgn(s)*.092*f)]},
   wing:s=>[toQ(.17*catching,-sgn(s)*.20*catching,sgn(s)*.35*hop-sgn(s)*.141*catching),
            toQ(.098*catching,.19*sgn(s)*catching,sgn(s)*.060*held)],
   ear:s=>toQ(.16*catching,-.054*sgn(s)*held,.23*sgn(s)*held),tail:j=>toQ(.23*catching*(1-Math.abs(j-2)*.1),0,0)});
 }
};
function lowTurtle(ctx,{d=O,shell=I,neck=O,neck1=O,face=O,head=I,tail=I,paw=()=>O}){
 const r=rig5('dark-turtle',ctx),A=r.group('Shell',d,shell);A.place('Shell');
 const B=(k,k2,extra)=>add(A.point(k),rotate(extra,k2));
 const a0=B('Neck0',shell,[.09*neck[1],.055*neck[0],.041*neck[2]]);
 const s0=qmul(shell,toQ(...neck));
 r.pos('Neck0',a0,s0);
 const a1=add(a0,rotate(add(sub(r.at('Neck1'),r.at('Neck0')),neck1),s0));
 r.pos('Neck1',a1,qmul(s0,toQ(.25*neck[0],.20*neck[1],0)));
 const at=add(a1,rotate(add(sub(r.at('Head'),r.at('Neck1')),face),s0));
 r.pos('Head',at,qmul(s0,head));
 A.place('Tail',tail);
 for(const s of pair)for(const b of ['fore','hind']){
  const ns=['U','V','F'].map(n=>b+s+n),use=paw(s,b);
  r.leg(ns,A.point(ns[0]),add(r.at(ns[2]),use),toQ(-.83*use[1]),shell);
 }
}
const low={
 'dt-head':ctx=>{
  const {t}=ctx, feel=a(t,0,.29,.46,.83),step=p(t,.13,.62);
  lowTurtle(ctx,{d:[.019*feel,-.049*feel,-.036*feel],shell:toQ(-.011*feel,.112*feel,0),
   neck:[.054*feel,-.15*feel,.057*feel],neck1:[-.007*feel,.010*feel,-.054*feel],face:[.011*feel,.047*feel,-.058*feel],
   head:toQ(.16*feel,.054*feel,-.067*feel),tail:toQ(.033*feel,-.14*feel),
   paw:(s,b)=>s==='R'&&b==='fore'?[-.054*feel,.072*step,-.128*feel]:O});
 },
 'dt-shell':ctx=>{
  const {t}=ctx, tuck=a(t,0,.31,.66,1),hold=a(t,.12,.42,.68,.92);
  lowTurtle(ctx,{d:[.013*hold,-.067*tuck,.037*tuck],shell:toQ(.053*tuck,-.144*hold,.111*hold),
   neck:[.24*tuck,.565*hold,.10*hold],neck1:[-.039*tuck,-.031*tuck,.051*tuck],face:[-.052*hold,-.030*tuck,.046*tuck],
   head:toQ(-.261*tuck,-.26*hold,.13*hold),tail:toQ(-.13*hold,.203*hold,.13*hold),
   paw:(s,b)=>s==='R'&&b==='fore'?[-.037*tuck,.017*p(t,.14,.49),.056*tuck]:O});
 },
 'dt-push':ctx=>{
  const {t}=ctx,load=a(t,0,.23,.33,.45),lift=a(t,.23,.53,.62,.90),drop=p(t,.58,1);
  lowTurtle(ctx,{d:[-.060*lift,-.053*load-.027*lift,-.082*lift],shell:toQ(.039*load+.132*lift,-.166*lift,-.125*lift),
   neck:[.31*load-.288*lift,.16*lift,-.105*lift],neck1:[.021*lift,0,.03*load-.045*lift],face:[.012*lift,-.017*lift,.018*load-.075*lift],
   head:toQ(.18*lift,-.12*drop,-.124*lift),tail:toQ(-.22*lift,.16*lift,.08*drop),
   paw:(s,b)=>s==='L'&&b==='fore'?[.064*lift,.059*p(t,.27,.67),-.076*lift]:O});
 },
 'dt-river':ctx=>{
  const {t}=ctx,g=p(t,.02,.69),v=p(t,.13,.91),rest=a(t,.05,.32,.63,1);
  lowTurtle(ctx,{d:[0,-.026*rest,.012*rest],shell:toQ(.021*v),neck:[-.106*g,.031*rest,0],
   neck1:[0,.035*g,-.019*v],face:[.038*v,.065*v,-.030*g],head:toQ(-.18*v,.092*g,0),tail:toQ(-.053*v,.16*v,0)});
 }
};

const felineNames={
 lion:['Hind_pelvis','Mid_rib','Sternum_and_scapulae','Heavy_neck','Wide_lion_skull','Lion_lower_jaw','Hock_pillar'],
 fox:['High_pelvis','Rib_cage','Long_sloped_shoulder','Raised_neck','Narrow_skull','Low_jaw','High_hock']
};
function buildFeline(id,ctx,{d=O,body=I,rib=I,scap=I,neck=I,face=I,step=()=>O,jaw=0,ear=()=>I,tail=()=>I,mane=()=>I}){
 const real=id==='lion'?'flame-lion':id;
 const r=rig5(real,ctx),[P,M,S,N,H,J,K]=felineNames[id];
 const Pel=r.group(P,d,body);Pel.place(P);
 r.follow(M,rib);r.follow(S,scap);r.follow(N,neck);r.follow(H,face);
 if(jaw)r.follow(J,toQ(jaw));
 const parent=r.get(S),front=qmul(parent.q,qinv(r.Q(S)));
 const attach=k=>add(parent.p,rotate(sub(r.at(k),r.at(S)),front));
 for(const s of pair){
  const frontBones=['upper','lower','foot'].map(k=>'Fore_'+k+s);
  const backBones=['upper','lower','foot'].map(k=>'Hind_'+k+s).concat(K+s);
  const U=step(s,'fore'),V=step(s,'hind');
  r.leg(frontBones,attach(frontBones[0]),add(r.at(frontBones[2]),U),toQ(.82*U[1]),front);
  r.leg(backBones,Pel.point(backBones[0]),add(r.at(backBones[2]),V),toQ(.68*V[1]),body);
  if(id==='lion')r.follow('Round_ear'+s,ear(s));
  else {r.follow('Ear_pinna'+s,ear(s));r.follow('Ear_point'+s,qmul(ear(s),toQ(.06*U[1])));}
 }
 for(let j=0;j<(id==='lion'?8:9);j++)r.follow(id==='lion'?'Whip_'+dd(j):'Brush'+dd(j),tail(j));
 if(id==='lion')for(let i=0;i<3;i++)for(let j=0;j<[16,17,15][i];j++)r.follow('Mane_band_'+i+dd(j),mane(i,j));
}
function maneSet(t,j,i,param){
 const [start,end,A,spin] = param;
 const N=[16,17,15][i], q=j/N,angle=Math.PI*2*q;
 const lag=i*.082+.053*q;
 const u=p(t,start+lag,end+lag);
 return toQ(A*u*Math.sin(angle),A*u*Math.cos(angle)*.70+spin*u,A*u*Math.cos(angle)*.44);
}
const lion={
 'fl-lion-rake':ctx=>{
  const {t}=ctx, prepare=a(t,0,.20,.28,.41),rake=a(t,.20,.439,.54,.83),shiftBack=p(t,.49,.95);
  buildFeline('lion',ctx,{d:[-.06*rake,-.068*prepare-.077*rake,.029*prepare-.098*rake],body:toQ(0,.08*rake),
   rib:toQ(.054*prepare,.14*prepare-.23*rake,0),scap:toQ(-.088*prepare,.098*prepare+.091*rake,.114*rake),
   neck:toQ(.20*rake,-.17*prepare+.22*rake,-.059*rake),face:toQ(-.057*rake,-.15*rake,.092*rake),jaw:.083*rake,
   ear:s=>toQ(.32*shiftBack,0,.17*sgn(s)*rake),
   tail:j=>toQ(-.033*shiftBack,-.135*p(t,.18+.021*j,.77+.019*j),.049*rake),
   step:(s,b)=>s==='L'&&b==='fore'?[-.138*rake,.121*p(t,.151,.57),-.137*rake]:O,
   mane:(i,j)=>maneSet(t,j,i,[.11,.59,.23,.091])});
 },
 'fl-lion-shake':ctx=>{
  const {t}=ctx,brace=a(t,0,.22,.64,.96), shake=p(t,.22,.56)-.74*p(t,.40,.75);
  buildFeline('lion',ctx,{d:[0,-.114*brace,.035*brace],rib:toQ(-.06*brace),
   scap:toQ(.095*brace,.13*shake,0),neck:toQ(-.12*brace,.22*shake,.18*shake),
   face:toQ(-.091*brace,-.158*shake,-.16*shake),jaw:.121*brace,
   ear:s=>toQ(.21*brace,.07*shake,.19*sgn(s)*brace),
   tail:j=>toQ(.026*brace,.063*p(t,.20+.029*j,.69+.03*j),-.033*shake),
   mane:(i,j)=>qmul(maneSet(t,j,i,[.02,.48,.31,.078]),maneSet(t,j,i,[.31,.73,-.16,-.10]))});
 },
 'fl-lion-shoulder':ctx=>{
  const {t}=ctx, coil=a(t,0,.24,.31,.47),land=a(t,.22,.54,.66,.95),paw=p(t,.21,.60);
  buildFeline('lion',ctx,{d:[.094*land,-.097*coil-.115*land,-.198*land+.042*coil],body:toQ(0,.113*land,-.09*land),
   rib:toQ(.067*coil,.22*land,-.067*land),scap:toQ(.056*land,-.114*coil,-.122*land),neck:toQ(.199*land,-.17*land,0),
   face:toQ(-.13*land,.12*land,.064*land),jaw:.13*land,
   ear:s=>toQ(.16*land,0,.16*sgn(s)*coil),
   tail:j=>toQ(.037*land,-.12*p(t,.25+.019*j,.72+.019*j), -.071*land),
   step:(s,b)=>s==='R'&&b==='fore'?[.064*land,.118*paw,-.187*land]:O,
   mane:(i,j)=>maneSet(t,j,i,[.19,.69,.20,-.19])});
 },
 'fl-lion-sweep':ctx=>{
  const {t}=ctx,wind=a(t,0,.22,.32,.47),snap=a(t,.279,.51,.60,.88),roll=p(t,.52,1);
  buildFeline('lion',ctx,{d:[-.055*wind+.077*snap,-.127*wind-.166*snap,-.042*snap],body:toQ(.045*wind,-.13*snap,-.06*snap),
   rib:toQ(.047*wind,.25*wind-.22*snap,.15*wind),scap:toQ(.075*snap,.13*wind-.23*snap,-.065*snap),neck:toQ(-.154*wind+.076*snap,.24*wind-.31*snap,-.145*snap),
   face:toQ(.076*snap,.11*wind-.33*snap,.11*snap),jaw:.167*snap,
   ear:s=>toQ(.23*snap,.12*sgn(s)*wind,.09*sgn(s)*roll),
   tail:j=>toQ(.058*roll, .18*p(t,.22+.021*j,.72+.024*j),.022*snap),
   step:(s,b)=>s==='L'&&b==='fore'?[.054*snap,.059*p(t,.18,.55),-.056*snap]:O,
   mane:(i,j)=>qmul(maneSet(t,j,i,[.08,.51,.198,.099]),maneSet(t,j,i,[.35,.72,-.245,-.11]))});
 }
};
const fox={
 'f-flick-tuft':ctx=>{
  const {t}=ctx,set=a(t,0,.20,.35,.47),tip=a(t,.22,.51,.59,.89), reach=p(t,.20,.64);
  buildFeline('fox',ctx,{d:[-.029*set+.059*tip,-.058*set-.065*tip,-.038*tip],body:toQ(-.039*set,.079*tip,-.064*tip),
   rib:toQ(.051*set,-.07*tip,.035*tip),scap:toQ(.022*tip,-.043*tip),neck:toQ(.099*tip,-.14*tip,.081*tip),face:toQ(-.104*tip,.23*tip,-.07*tip),
   ear:s=>toQ(.19*set,.09*sgn(s)*tip,.10*sgn(s)*tip),
   tail:j=>toQ(-.068*p(t,.11+j*.021,.69+j*.024), .165*p(t,.14+j*.022,.70+j*.026),-.046*p(t,.26+j*.02,.70+j*.025)),
   step:(s,b)=>b==='fore'&&s==='R'?[.046*tip,.084*reach,-.085*tip]:O});
 },
 'f-read-silence':ctx=>{
  const {t}=ctx,hide=a(t,0,.27,.67,1),earL=p(t,.17,.66),earR=p(t,.26,.72),lean=p(t,.31,.94);
  buildFeline('fox',ctx,{d:[-.041*hide,-.071*hide,.047*hide],body:toQ(-.045*hide,-.09*hide,.028*hide),rib:toQ(.019*hide,.08*hide),
   scap:toQ(.076*hide,-.15*hide,0),neck:toQ(-.194*hide,-.291*hide,-.103*hide),face:toQ(.15*hide,-.357*hide,.134*hide),
   ear:s=>{const f=s==='L'?earL:earR;return toQ(.38*f,-.006*hide,-.27*sgn(s)*f)},
   tail:j=>toQ(.021*lean,-.080*p(t,.15+.021*j,.75+.022*j),-.09*lean)});
 },
 'f-return-mask':ctx=>{
  const {t}=ctx, prep=a(t,0,.22,.31,.45),flick=a(t,.28,.485,.57,.86),back=p(t,.52,1);
  buildFeline('fox',ctx,{d:[-.05*prep-.075*flick,-.118*prep-.104*flick,.027*prep-.090*flick],body:toQ(-.023*prep,-.25*prep+.182*flick,-.071*flick),
   rib:toQ(.059*prep,-.14*prep+.17*flick,.051*flick),scap:toQ(.12*flick,.26*flick,-.055*flick),
   neck:toQ(-.065*prep+.112*flick,-.24*prep+.13*flick,.109*flick),face:toQ(.118*flick,-.14*flick,-.103*flick),
   ear:s=>toQ(.41*prep-.137*flick,.20*sgn(s)*back,.104*sgn(s)*flick),
   tail:j=>{
    const A=rests.fox['Brush'+dd(Math.min(j,7))][0],B=rests.fox['Brush'+dd(Math.min(j+1,8))][0];
    const v=sub(B,A),up=Rq(cross(v,[0,1,0]),.080*prep+.061*flick);
    const q=toQ(0,-.047*p(t,.10+.017*j,.51+.021*j)+.073*p(t,.39+.022*j,.70+.023*j),-.019*flick);
    return qmul(q,up);
   },
   step:(s,b)=>b==='fore'&&s==='L'?[.058*flick,.088*p(t,.18,.61),-.145*flick]:O});
 },
 'f-clear-gaze':ctx=>{
  const {t}=ctx,duck=a(t,0,.205,.30,.44), glaze=a(t,.16,.315,.61,.89),trail=p(t,.52,.95);
  buildFeline('fox',ctx,{d:[.062*glaze,-.10*duck-.074*glaze,.067*glaze],body:toQ(-.038*duck,.067*glaze,-.071*glaze),
   rib:toQ(.071*duck,.097*glaze,.036*glaze),scap:toQ(.088*glaze,-.054*glaze),neck:toQ(.211*duck,.23*glaze,.066*glaze),
   face:toQ(-.17*duck,.295*glaze,-.2*glaze),ear:s=>toQ(.49*duck-.12*trail,-.094*sgn(s)*glaze,.118*sgn(s)*glaze),
   tail:j=>toQ(-.029*trail,.071*p(t,.22+.020*j,.76+.019*j),-.067*glaze),
   step:(s,b)=>b==='hind'&&s==='L'?[.083*glaze,.051*p(t,.10,.51),.035*glaze]:O});
 }
};

/* Breath is a true deforming bone in the signed GLB animation, not a
   morph target. The pilot may opt in to the same bounds via stretch. All
   independent dermal spine segments remain rooted; none separate. */
const spineCoord=[[0.3252,1.0323,-0.5978],[-0.319,1.0586,-0.5804],[-0.1704,0.5958,-0.5689],[0.1823,0.593,-0.5506],[0.4448,0.9127,-0.3573],[0.2162,1.2227,-0.3944],[-0.2056,1.223,-0.409],[-0.4443,0.8936,-0.3573],[-0.0132,0.486,-0.3646],[0.4136,1.1118,-0.1062],[-0.0047,1.3057,-0.165],[-0.4263,1.0899,-0.1232],[-0.3933,0.6677,-0.0977],[0.4041,0.6853,-0.1147],[0.4563,0.9444,0.1363],[0.1995,1.2659,0.1542],[-0.2198,1.2562,0.1628],[-0.4582,0.9495,0.1189],[-0.1664,0.4961,0.1888],[0.2327,0.5304,0.1801],[0.3362,1.0852,0.4287],[-0.3115,1.1135,0.4366],[-0.3149,0.7147,0.475],[0.3092,0.6863,0.4445]];
function pufferShape(ctx,b){const {stretch}=ctx;if(stretch)stretch('Breath',
 1+(.22*b),1+(.0279*b),1+(.203*b));}
function spines(bend,t,root,start,stop,factor,which=()=>1) {
 for(let i=0;i<24;i++){
  const [x,y,z]=spineCoord[i],q=root(i,x,y,z),u=p(t,start+q,stop+q);
  const w=which(x,y,z)*u*factor, handed=Math.sign(x);
  bend('Settling spine '+dd(i+1),w,.09*w*handed,.68*w*handed);
  bend('Settling spine '+dd(i+1)+' tip',-.48*w,0,.19*handed*w)
 }
}
function branchial(bend,left,right,fin) {
 bend('Gill L',.095*left,0,.245*left);
 bend('Gill R',-.089*right,0,-.245*right);
 bend('Pectoral L',.25*left,-.21*left,.145*fin);
 bend('Pectoral R',-.25*right,.21*right,-.145*fin);
 bend('Pectoral ray L',-.22*fin,.11*left,.17*fin);
 bend('Pectoral ray R',.22*fin,-.11*right,-.17*fin);
}
const puffer={
 'b-puffer-quill':ctx=>{
  const {t,bend,kick}=ctx, prep=a(t,0,.22,.31,.43),tip=a(t,.23,.42,.57,.90), recoil=p(t,.54,1);
  pufferShape(ctx,.19*tip);
  kick(.106*tip,-.024*tip,.053*prep-.095*tip,.10*tip, -.09*tip);
  bend('Swim',.10*tip-.092*prep,0,0);
  branchial(bend,.77*tip,.57*prep,.82*tip);
  bend('Dorsal root',.14*tip, .07*recoil,0);bend('Caudal rays',-.13*tip,.26*recoil,0);
  spines(bend,t,(_i,x,y,z)=>.039*(z+.7),.16,.69,.29,(x,y,z)=>e(-z,.08,.52)*(1+.16*x));
 },
 'b-puffer-bloat':ctx=>{
  const {t,bend,kick}=ctx,load=a(t,.012,.31,.67,.98), breaths=p(t,.13,.55),late=p(t,.48,1);
  pufferShape(ctx,1.18*load); // apex [1.2596, 1.032922, 1.23954]
  kick(0,.091*load,-.038*load,0,0);
  bend('Swim',-.076*load,0,.072*late);bend('Jaw',.255*breaths+.089*late,0,0);
  branchial(bend,.95*breaths+.47*late,.70*breaths+.59*late,.51*load);
  bend('Caudal root',.12*load,.16*late,0);bend('Dorsal root',-.12*load,0,0);bend('Anal rays',.15*late,0,0);
  spines(bend,t,(_i,x,y,z)=>.15*e(y,.64,1.25)+.02*e(z,-.5,.6),.055,.69,.17);
 },
 'b-puffer-exhale':ctx=>{
  const {t,bend,kick}=ctx,prep=a(t,0,.19,.275,.405),slip=a(t,.24,.43,.61,.92),trim=p(t,.52,1);
  pufferShape(ctx,.532*prep-.497*slip);
  kick(.233*slip,-.107*slip,.065*prep-.175*slip,-.16*slip,-.30*slip);
  bend('Swim',.14*slip-.08*prep,.073*slip,0);bend('Jaw',.20*slip,0,0);
  branchial(bend,-.89*slip,-.69*slip,-.73*slip);
  bend('Dorsal root',.31*slip,.06*trim,0);bend('Anal root',-.17*slip,0,.16*trim);
  bend('Caudal root',-.12*slip,.31*trim,0);bend('Caudal rays',.20*trim,.09*slip,0);
  spines(bend,t,(_i,x,y,z)=>.077*e(z,-.62,.68),.20,.67,-.33);
 },
 'b-puffer-spray':ctx=>{
  const {t,bend,kick}=ctx,load=a(t,0,.22,.35,.46),turn=a(t,.22,.51,.64,.88),late=p(t,.53,1);
  pufferShape(ctx,.74*load+.30*turn-.29*late);
  kick(-.044*load+.153*turn,.078*load-.058*turn,0,.49*turn,-.25*turn);
  bend('Swim',.099*turn,.13*turn,.09*load);
  branchial(bend,.37*turn,-.66*turn,.88*late);
  bend('Anal root',-.22*turn,0,.18*turn);bend('Dorsal rays',-.18*turn,.26*late,0);
  bend('Caudal root',.18*late,.37*turn,0);bend('Caudal rays',.14*turn,-.31*late,.12*late);
  spines(bend,t,(_i,x,y,z)=>.16*(Math.atan2(z,x)+Math.PI)/(Math.PI*2),.255,.745,.33);
 }
};
const moves5={'sea-star':star,'four-eye':owl,'dark-turtle':low,'flame-lion':lion,'blood-puffer':puffer,fox};
export const fauna5Poses=Object.fromEntries(Object.entries(moves5).map(([id,rows])=>[id,
 Object.fromEntries(Object.entries(rows).map(([key,fn])=>[key,ctx=>{if(ctx.t>0&&ctx.t<1)fn(ctx)}]))]));
export const fauna5Meta={
 'sea-star':{
  's-star-fans':{label:'触腕试沙',ms:513,story:'一腕试探，旁腕晚一步，近盘管足留在沙底。'},
  's-star-pinch':{label:'五腕收盘',ms:562,story:'五条腕尖错时翻起，腕根的管足不被抬走。'},
  's-star-turn':{label:'贴岩翻盘',ms:624,story:'先用贴底腕撑住，再沿盘边半倾，两条外腕留出回身余地。'},
  's-star-regrow':{label:'侧腕归位',ms:550,story:'后侧三腕分三拍卷展，对侧维持盘体支撑。'},
 },
 'four-eye':{
  'o-pole-rake':{label:'枝头轻啄',ms:489,story:'双爪勾住真枝，冠羽先偏，随后凹面眼盘短促俯啄。'},
  'o-broad-climb':{label:'垂翅抬高',ms:547,story:'伏身蹬枝，肩羽左右错时抬，爪离枝后再收稳。'},
  'o-glide-down':{label:'收翅斜俯',ms:602,story:'短跳起身，斜翼俯落，尾扇补平后两爪回枝。'},
  'o-night-fold':{label:'落枝藏翅',ms:582,story:'先后把两爪送回原枝，翼肩和耳羽在触枝后才收。'},
 },
 'dark-turtle':{
  'dt-head':{label:'探颈踏水',ms:521,story:'两节长颈低伸，外侧前足试出一步，壳桥仍贴底。'},
  'dt-shell':{label:'折颈斜壳',ms:550,story:'保留一体甲盘，双颈向侧后折，旧足位支着斜壳。'},
  'dt-push':{label:'壳缘顶浪',ms:625,story:'先让出近地壳缘，再用四肢接住短推，低颈伸直。'},
  'dt-river':{label:'止足长息',ms:548,story:'固定四足，颈节和头部先后慢起伏，末尾以小尾摆归静。'},
 },
 'flame-lion':{
  'fl-lion-rake':{label:'鬃侧扫掌',ms:519,story:'左前掌贴低线扫出，三圈鬃毛按先内后外传动。'},
  'fl-lion-shake':{label:'抖鬃拦烬',ms:546,story:'四掌保持接地，肩颈短摆，三层鬃圈错时反抖。'},
  'fl-lion-shoulder':{label:'肩扑破罩',ms:572,story:'胸肩压向一侧，异侧前掌接步，鬃圈随后回甩。'},
  'fl-lion-sweep':{label:'鬃火横扫',ms:617,story:'先拧躯干再横转头颈，环鬃分两波回摆，短步稳住。'},
 },
 'blood-puffer':{
  'b-puffer-quill':{label:'短刺试压',ms:470,story:'浮着轻试探，前区真棘短转，鳃与胸鳍负责定向。'},
  'b-puffer-bloat':{label:'吸流鼓囊',ms:552,story:'呼吸骨撑开囊体，鳃分拍开合，棘和鳍随体转动。'},
  'b-puffer-exhale':{label:'急缩穿隙',ms:529,story:'先小鼓后急缩，收窄胸鳍越过侧向空隙。'},
  'b-puffer-spray':{label:'回身排刺',ms:610,story:'第一拍转身，第二拍棘从一侧连到另一侧扇开，仍连在体表。'},
 },
 fox:{
  'f-flick-tuft':{label:'慢拂尾锋',ms:540,story:'三足稳重，一掌轻探，九节单尾从根慢摆到尾尖。'},
  'f-read-silence':{label:'卸眼入影',ms:536,story:'脚不追，狐面先偏开，两只尖耳迟半拍向后收。'},
  'f-return-mask':{label:'幻尾迎身',ms:579,story:'先转肩，尾巴反摆带着脸转回，前足踩低刹住。'},
  'f-clear-gaze':{label:'转目避势',ms:510,story:'颈骤转，耳尖先伏后起，一后掌外移撑住重心。'},
 },
};

