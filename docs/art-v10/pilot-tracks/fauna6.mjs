/* Original pose overlays for signed formal models. No combat values, clips or meshes changed. */
const e=(t,a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
const a=(t,i,j,k,l)=>e(t,i,j)-e(t,k,l);
const p=(t,i,j)=>{const u=(t-i)/(j-i);return u>0&&u<1?Math.sin(Math.PI*u)**2:0};
const pair=['L','R'],sgn=s=>s==='L'?1:-1,dd=i=>String(i).padStart(2,'0');
const tag=i=>i>=0?'+'+i:String(i);
const snap3=(v)=>v.map(x=>Math.abs(x)<1e-11?0:x);


const rests={"gorilla":{"Root":[[0,0.02,0],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Hip":[[0,0.8719999,0.53],[-0.5811777,0,0,0.8137767],"Root",null],"Lumbar":[[0,0.99,0.1860001],[-0.5124184,0,0,0.8587359],"Root",null],"Chest":[[0,1.13,-0.0899999],[-0.5344416,0,0,0.8452054],"Root",null],"Head":[[0,1.317,-0.4649999],[-0.7227949,0,0,0.6910626],"Root",null],"Scapula-1":[[-0.241,1.2619998,-0.12],[-0.6984651,0.1876961,0.1876962,0.6645952],"Root",null],"Scapula1":[[0.241,1.2619998,-0.12],[-0.6984651,-0.1876961,-0.1876962,0.6645952],"Root",null],"foreRU":[[-0.3380001,1.2649996,-0.257],[0.9707112,-0.1692135,-0.1692135,0.0212917],"Root",null],"foreRL":[[-0.5269999,0.711,-0.199],[0.9571861,-0.0101885,-0.0101885,-0.2891143],"Root",null],"foreRPad":[[-0.541,0.252,-0.504],[0.8933175,-0.0059195,-0.0059195,-0.4493482],"Root",null],"hindRU":[[-0.178,0.893,0.5709999],[0.9490811,-0.1224196,-0.1224196,-0.2631956],"Root",null],"hindRL":[[-0.324,0.4839999,0.3399999],[0.9501524,0.0244481,0.0244481,0.3098628],"Root",null],"hindRPad":[[-0.311,0.149,0.5849999],[-0.8250842,0,0,0.5650098],"Root",null],"foreLU":[[0.338,1.2649997,-0.301],[0.9707112,0.1692135,0.1692135,0.0212918],"Root",null],"foreLL":[[0.527,0.711,-0.243],[0.9571861,0.0101885,0.0101885,-0.2891143],"Root",null],"foreLPad":[[0.541,0.252,-0.548],[0.8933175,0.0059195,0.0059195,-0.4493482],"Root",null],"hindLU":[[0.178,0.893,0.527],[0.9490811,0.1224196,0.1224196,-0.2631956],"Root",null],"hindLL":[[0.324,0.484,0.296],[0.9501524,-0.0244481,-0.0244481,0.3098628],"Root",null],"hindLPad":[[0.311,0.149,0.5409999],[-0.8250842,0,0,0.5650098],"Root",null]},"azure-bird":{"Root":[[0,-0.0053,0],[0,0,0,1],null,[[0,0,0],[0,0,0,1]]],"Breast":[[0,0.6447,0.27],[-0.6051265,0,0,0.7961293],"Root",null],"Neck":[[0,0.7546999,-0.2],[-0.1888036,0,0,0.9820149],"Breast",null],"Head":[[0,1.0698432,-0.3388698],[-0.431873,0,0,0.9019344],"Neck",null],"Mandible":[[0,1.2018731,-0.4870862],[-0.7301262,0,0,0.6833123],"Head",null],"Crest":[[0,1.2827762,-0.4059773],[0.3861605,0,0,0.9224316],"Head",null],"Tail_Root":[[0,0.6747,0.29],[0.6669215,0,0,0.745128],"Breast",null],"TailL":[[0.038,0.6946999,0.4799999],[0.0819192,0.6943298,0.6961423,-0.1630381],"Tail_Root",null],"TailR":[[-0.038,0.6946999,0.4799999],[-0.0819192,0.6943298,0.6961423,0.1630381],"Tail_Root",null],"ScapulaL":[[0.115,0.7846999,0.02],[0.2608615,0.6434873,0.6902626,-0.2035016],"Breast",null],"ElbowL":[[0.3503231,0.7507283,0.3184861],[0.1926638,0.6875957,0.6683415,-0.2083567],"ScapulaL",null],"WristL":[[0.578316,0.764321,0.6703875],[-0.0286484,0.7231362,0.6896207,-0.0260108],"ElbowL",null],"FanL":[[0.5658961,0.7664547,0.7554827],[-0.1714821,0.7027652,0.6672407,0.1774962],"WristL",null],"ShinL":[[0.108,0.4847,0.1749999],[0.9981798,0.0063469,0.0063469,0.0596367],"Breast",null],"FootL":[[0.111,0.2347,0.205],[0.9643046,0.0043724,0.0043724,-0.2647232],"ShinL",null],"ToesL":[[0.113,0.0747,0.11],[-0.7656758,-0.0102176,-0.0102176,0.6430643],"FootL",null],"ScapulaR":[[-0.115,0.7846999,0.02],[-0.2608615,0.6434873,0.6902626,0.2035016],"Breast",null],"ElbowR":[[-0.3503231,0.7507283,0.3184861],[-0.1926638,0.6875957,0.6683415,0.2083567],"ScapulaR",null],"WristR":[[-0.578316,0.764321,0.6703875],[0.0286484,0.7231362,0.6896207,0.0260108],"ElbowR",null],"FanR":[[-0.5658961,0.7664547,0.7554827],[0.1714821,0.7027652,0.6672407,-0.1774962],"WristR",null],"ShinR":[[-0.108,0.4847,0.1749999],[0.9981798,-0.0063469,-0.0063469,0.0596367],"Breast",null],"FootR":[[-0.111,0.2347,0.205],[0.9643046,-0.0043724,-0.0043724,-0.2647232],"ShinR",null],"ToesR":[[-0.113,0.0747,0.11],[-0.7656758,0.0102176,0.0102176,0.6430643],"FootR",null]},"white-drake":{"Pelvis":[[0,0.5400001,0.49],[-0.6375296,0,0,0.7704258],null,[[0,0,0],[0,0,0,1]]],"Shoulder":[[0,0.58,-0.3500001],[-0.6743383,0,0,0.7384226],"Pelvis",null],"Neck":[[0,0.56,-0.6300001],[-0.8190675,0,0,0.5736971],"Shoulder",null],"Head":[[0,0.4700001,-0.8600001],[-0.7597293,0,0,0.6502395],"Neck",null],"Jaw":[[0,0.3800001,-0.93],[-0.7496782,0,0,0.6618025],"Head",null],"Tail0":[[0,0.5200001,0.62],[0.8407742,0,0,0.541386],"Pelvis",null],"Tail1":[[0,0.4200003,0.84],[0.8649098,0,0,0.5019273],"Tail0",null],"Tail2":[[0,0.3000003,1.0500001],[0.8320502,0,0,0.5547004],"Tail1",null],"Tail3":[[0,0.2000005,1.2900002],[0.8072185,0,0,0.5902527],"Tail2",null],"Tail4":[[0,0.1300007,1.5100002],[0.7518162,0,0,0.6593727],"Tail3",null],"Tail5":[[0,0.1050008,1.7000002],[0.7288276,0,0,0.6846973],"Tail4",null],"Tail6":[[0,0.0950009,1.8600003],[0.6814523,0,0,0.7318625],"Tail5",null],"ForeLUpper":[[-0.36,0.58,-0.53],[0.9738058,-0.1304964,-0.1304964,-0.1328291],null,[[0,0,0],[0,0,0,1]]],"ForeLShin":[[-0.45,0.29,-0.6],[0.9876829,-0.1009423,-0.1009423,-0.064061],null,[[0,0,0],[0,0,0,1]]],"ForeLPad":[[-0.49,0.107,-0.62],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"ForeRUpper":[[0.36,0.58,-0.53],[0.9738058,0.1304964,0.1304964,-0.1328291],null,[[0,0,0],[0,0,0,1]]],"ForeRShin":[[0.45,0.29,-0.6],[0.9876829,0.1009423,0.1009423,-0.064061],null,[[0,0,0],[0,0,0,1]]],"ForeRPad":[[0.49,0.107,-0.62],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"RearLUpper":[[-0.33,0.53,0.42],[0.9851282,-0.0915123,-0.0915123,0.1130193],null,[[0,0,0],[0,0,0,1]]],"RearLShin":[[-0.37,0.2900001,0.48],[0.9823056,-0.0672954,-0.0672954,-0.1613018],null,[[0,0,0],[0,0,0,1]]],"RearLPad":[[-0.4,0.107,0.42],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"RearRUpper":[[0.33,0.53,0.42],[0.9851282,0.0915123,0.0915123,0.1130193],null,[[0,0,0],[0,0,0,1]]],"RearRShin":[[0.37,0.2900001,0.48],[0.9823056,0.0672954,0.0672954,-0.1613018],null,[[0,0,0],[0,0,0,1]]],"RearRPad":[[0.4,0.107,0.42],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]]},"illusion-serpent":{"Principal_axial_00":[[-0.694018,0.153,0.3237442],[-0.2558167,-0.5051269,-0.5051269,0.6513459],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_01":[[-0.4773046,0.2378465,0.3656121],[-0.2318494,-0.5328524,-0.5328524,0.6151281],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_02":[[-0.2251593,0.32853,0.4445632],[-0.2227479,-0.5288065,-0.5288065,0.6253885],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_03":[[0.0247733,0.4236811,0.5227654],[-0.2293306,-0.4909338,-0.4909338,0.6821844],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_04":[[0.2363198,0.52125,0.5627449],[-0.2580501,-0.3926971,-0.3926971,0.7905619],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_05":[[0.3802227,0.6188189,0.545344],[-0.3167081,-0.1821546,-0.1821546,0.9128721],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_06":[[0.4383685,0.7139699,0.4789011],[-0.3670909,0.0980587,0.0980587,0.9197898],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_07":[[0.4061907,0.8046535,0.3952548],[-0.3571998,0.3113611,0.3113611,0.8237213],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_08":[[0.2929359,0.8895,0.3344874],[-0.3096577,0.4447281,0.4447281,0.713124],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_09":[[0.1198169,0.9680285,0.3257182],[-0.2577279,0.5188775,0.5188776,0.6285766],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_10":[[-0.0835976,1.0407199,0.3731486],[-0.2134431,0.5513732,0.5513732,0.5885722],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_11":[[-0.2841511,1.1089437,0.4540513],[-0.1735058,0.547994,0.5479939,0.6077014],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_12":[[-0.4502576,1.17475,0.5296583],[-0.1337071,0.4778594,0.4778594,0.7248608],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_13":[[-0.5566465,1.240556,0.5637397],[-0.1908795,0.1743786,0.1743786,0.9501312],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_14":[[-0.5879847,1.3087801,0.5399641],[-0.3830455,-0.1655001,-0.1655001,0.8935858],null,[[0,0,0],[0,0,0,1]]],"Principal_axial_15":[[-0.5408564,1.3814715,0.4697244],[-0.4184463,-0.2912856,-0.2912856,0.8094493],null,[[0,0,0],[0,0,0,1]]],"Principal_skull":[[-0.467414,1.441794,0.3464912],[-0.0490324,-0.5922603,-0.5922604,0.5441058],null,[[0,0,0],[0,0,0,1]]],"Principal_lower_jaw":[[-0.4126125,1.4126985,0.3970499],[0.1116991,0.6196984,0.6196982,-0.4684778],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_00":[[0.4376694,0.1880001,-0.4965656],[-0.361587,-0.4454984,-0.4454984,0.6872533],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_01":[[0.60938,0.2507616,-0.514952],[-0.1799616,-0.4443985,-0.4443985,0.7567257],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_02":[[0.7107561,0.3165472,-0.500021],[0.2629511,-0.1385106,-0.1385106,0.9447149],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_03":[[0.7263771,0.3846473,-0.4557538],[0.0823371,0.4458775,0.4458775,0.7717558],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_04":[[0.6539662,0.4539999,-0.3939541],[-0.1557773,0.5281964,0.5281964,0.6463363],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_05":[[0.5046191,0.5233526,-0.3310999],[-0.268371,0.5225672,0.5225673,0.6179191],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_06":[[0.3010025,0.5914527,-0.2839509],[-0.3352107,0.4990047,0.4990048,0.6241974],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_07":[[0.0738133,0.6572384,-0.2650791],[-0.381169,0.4646893,0.4646893,0.6502599],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_08":[[-0.1429508,0.72,-0.2795164],[-0.4133706,0.4146907,0.4146907,0.6965544],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_09":[[-0.3171788,0.7794884,-0.3234133],[-0.4302889,0.3257538,0.3257538,0.7762863],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_10":[[-0.4235005,0.8359529,-0.3850649],[-0.4190455,0.1038253,0.1038254,0.8960142],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_11":[[-0.4470748,0.8901026,-0.4480324],[-0.3840035,-0.2661532,-0.2661532,0.8431289],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_12":[[-0.3857461,0.943,-0.4955262],[-0.3625357,-0.4339564,-0.4339564,0.7013784],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_13":[[-0.2502549,0.9958972,-0.5148823],[-0.3384841,-0.4972221,-0.4972221,0.6252751],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_14":[[-0.0624909,1.0500473,-0.5009394],[-0.3066461,-0.5281038,-0.5281038,0.5900685],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_axial_15":[[0.1479306,1.1065118,-0.4574156],[-0.2623702,-0.5427731,-0.5427731,0.5847706],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_skull":[[0.3743881,1.154036,-0.4508409],[0.1167122,0.6244146,0.6244148,0.4545227],null,[[0,0,0],[0,0,0,1]]],"Fold_echo_lower_jaw":[[0.3414823,1.1320873,-0.3817417],[-0.0270566,0.6765349,0.6765347,0.2896018],null,[[0,0,0],[0,0,0,1]]]},"blood-bear":{"root":[[0,0,0],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"load_proxy":[[-0.033,0.757,0.101],[-0.7071068,0,0,0.7071068],"root",null],"pelvis":[[-0.013,0.8339999,0.618],[-0.6827512,0,0,0.7306509],"root",null],"spine":[[0,0.841,0.134],[-0.6250119,-0.002103,-0.0026266,0.780608],"pelvis",null],"chest":[[0.004,0.971,-0.4459999],[-0.7579547,0.0055106,0.0047423,0.6522666],"spine",null],"neck":[[0,0.9299998,-0.7179999],[-0.6406308,0.0172568,0.020671,0.7673768],"chest",null],"skull":[[-0.016,0.9829998,-1.0099998],[-0.7297882,-0.0258581,-0.0241916,0.6827557],"neck",null],"jaw":[[-0.011,0.8659999,-1.0479998],[-0.840453,-0.0019936,-0.0012853,0.5418793],"skull",null],"earL":[[-0.208,1.148,-1.0009998],[-0.0453817,0.705649,0.1763538,0.6847623],"skull",null],"earR":[[0.2079999,1.1479998,-1.0009998],[0.1763539,0.6847622,-0.0453816,0.705649],"skull",null],"upperFL":[[-0.2949999,0.9469999,-0.5139999],[0.97594,-0.0859206,0.0175747,0.1996242],"chest",null],"lowerFL":[[-0.380265,0.5050985,-0.3253282],[0.9207096,-0.0070791,-0.0029999,-0.3901726],"upperFL",null],"pawFL":[[-0.403,0.0035,-0.7359999],[-0.7071068,0,0,0.7071068],"lowerFL",null],"upperFR":[[0.2949999,0.9469998,-0.5139999],[0.9701734,0.0844001,-0.0196947,0.2263896],"chest",null],"lowerFR":[[0.3792693,0.5159745,-0.3012564],[0.9274264,0.0081852,0.0033,-0.3739015],"upperFR",null],"pawFR":[[0.4030001,0.0035,-0.7009998],[-0.7071068,0,0,0.7071068],"lowerFR",null],"short_tail":[[0,0.8589999,0.9860001],[0.8360477,0.0105329,-0.0069104,0.548512],"pelvis",null],"upperHL":[[-0.278,0.8239999,0.646],[0.9958986,-0.0841668,0.0027954,0.0330767],"pelvis",null],"lowerHL":[[-0.3454668,0.4285751,0.6722955],[0.9230926,0.0183008,-0.0076143,0.3840667],"upperHL",null],"pawHL":[[-0.3469999,0.0034999,0.8350002],[-0.7071067,0,0,0.7071068],"lowerHL",null],"upperHR":[[0.2779999,0.8240001,0.6460001],[0.9949309,0.0910058,0.0038971,-0.0426057],"pelvis",null],"lowerHR":[[0.3509311,0.4301183,0.612204],[0.9242095,-0.0252527,0.0104078,0.3809079],"upperHR",null],"pawHR":[[0.3469999,0.0035001,0.7730002],[-0.7071069,0,0,0.7071067],"lowerHR",null]},"leopard":{"Pelvic_saddle":[[0,0.769,1.22],[-0.6390582,0,0,0.7691584],null,[[0,0,0],[0,0,0,1]]],"Lumbar_spring":[[0,0.8099999,1.0100002],[-0.7071068,0,0,0.7071067],"Pelvic_saddle",null],"Chest":[[0,0.7769999,0.6300003],[-0.7002317,0,0,0.7139156],"Lumbar_spring",null],"Neck":[[0,0.7699999,0.3500004],[-0.6154123,0,0,0.7882054],"Chest",null],"Head":[[0,0.8499998,0.1300004],[-0.71679,0,0,0.6972891],"Neck",null],"Jaw":[[0,0.7799997,0.0800004],[-0.7340107,0,0,0.6791379],"Head",null],"Rounded_ear_L":[[-0.121,0.9249998,0.1130004],[0.0617696,0.3104897,0.3104897,0.8963129],"Head",null],"Rounded_ear_R":[[0.121,0.9249998,0.1130004],[0.0617696,-0.3104897,-0.3104897,0.8963129],"Head",null],"Tail_0":[[0,0.764,1.3910002],[0.8420326,0,0,0.5394266],"Pelvic_saddle",null],"Tail_1":[[0,0.6600002,1.6170001],[0.868243,0,0,0.4961391],"Tail_0",null],"Tail_2":[[0,0.5280003,1.8410002],[0.7920509,0,0,0.6104551],"Tail_1",null],"Tail_3":[[0,0.4640003,2.0840002],[0.7489873,0,0,0.6625843],"Tail_2",null],"Tail_4":[[0,0.4350004,2.3200002],[0.6604042,0,0,0.7509103],"Tail_3",null],"Tail_5":[[0,0.4690004,2.584],[0.6000774,0,0,0.7999419],"Tail_4",null],"Fore_L_Upper":[[-0.164,0.747,0.3470002],[0.9820135,-0.0105111,-0.0105111,0.1882249],null,[[0,0,0],[0,0,0,1]]],"Fore_L_Lower":[[-0.17,0.413,0.48],[0.9729899,-0.0258903,-0.0258903,-0.2279254],null,[[0,0,0],[0,0,0,1]]],"Fore_L_Metapodial":[[-0.188,0.154,0.3520001],[0.971693,0.0184221,0.0184221,-0.234806],null,[[0,0,0],[0,0,0,1]]],"Fore_L_Pad":[[-0.184,0.074,0.311],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Hind_L_Upper":[[-0.167,0.7020002,1.2370001],[0.9572837,-0.0196133,-0.0196133,-0.287817],null,[[0,0,0],[0,0,0,1]]],"Hind_L_Lower":[[-0.182,0.446,1.0680002],[0.8954753,-0.0299679,-0.0299679,0.443089],null,[[0,0,0],[0,0,0,1]]],"Hind_L_Metapodial":[[-0.191,0.2449998,1.3320003],[0.9650348,-0.0330817,-0.0330817,-0.257913],null,[[0,0,0],[0,0,0,1]]],"Hind_L_Pad":[[-0.207,0.074,1.234],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Fore_R_Upper":[[0.164,0.747,0.3470002],[0.9820135,0.0105111,0.0105111,0.1882249],null,[[0,0,0],[0,0,0,1]]],"Fore_R_Lower":[[0.17,0.413,0.48],[0.9729899,0.0258903,0.0258903,-0.2279254],null,[[0,0,0],[0,0,0,1]]],"Fore_R_Metapodial":[[0.188,0.154,0.3520001],[0.971693,-0.0184221,-0.0184221,-0.234806],null,[[0,0,0],[0,0,0,1]]],"Fore_R_Pad":[[0.184,0.074,0.311],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Hind_R_Upper":[[0.167,0.7020002,1.2370001],[0.9572837,0.0196133,0.0196133,-0.287817],null,[[0,0,0],[0,0,0,1]]],"Hind_R_Lower":[[0.182,0.446,1.0680002],[0.8954753,0.0299679,0.0299679,0.443089],null,[[0,0,0],[0,0,0,1]]],"Hind_R_Metapodial":[[0.191,0.2449998,1.3320003],[0.9650348,0.0330817,0.0330817,-0.257913],null,[[0,0,0],[0,0,0,1]]],"Hind_R_Pad":[[0.207,0.074,1.234],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]]}};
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
function rig6(id,ctx){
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
/* Gorilla's four long chain supports are independent siblings in the
   signed rig. Plant the wrist pads, not a generic toe underneath them. */
function gorBase(ctx,{hip=O,H=I,lum=O,L=I,ch=O,C=I,neck=I,head=O,arm=()=>I,pad=()=>[O,I]}){
 const r=rig6('gorilla',ctx),P=r.group('Hip',hip,H),L0=r.group('Lumbar',lum,L),S=r.group('Chest',ch,C);
 P.place('Hip');L0.place('Lumbar');S.place('Chest');S.place('Head',neck,head);
 for(const s of pair){
  const k=s==='L'?'1':'-1';
  S.place('Scapula'+k,arm(s));
  for(const b of ['fore','hind']){
   const A=['U','L','Pad'].map(n=>b+s+n),m=b==='fore'?S:P,[d,q]=pad(s,b);
   r.leg(A,m.point(A[0]),add(r.at(A[2]),d),q,b==='hind'?qmul(m.r,toQ(0,-sgn(s)*Math.min(.51,mag(hip)*2.7))):m.r);
  }
 }
}
const gorilla={
 'ga-odd-palm':ctx=>{
  const {t}=ctx,load=a(t,0,.27,.38,.52),rise=p(t,.14,.57),tap=a(t,.26,.51,.60,.91);
  gorBase(ctx,{hip:[-.049*load,-.069*load,-.037*tap],H:toQ(-.048*load),
   lum:[-.046*load,-.061*load,-.058*tap],L:toQ(-.11*load,-.06*tap,.04*load),
   ch:[-.090*load,-.143*load-.069*tap,-.11*tap],C:toQ(.10*tap,.193*tap,.104*load),
   head:[.015*tap,-.005*load,-.08*tap],neck:toQ(-.135*tap,-.104*tap,-.067*tap),
   arm:s=>s==='R'?toQ(-.19*rise,.18*tap,-.16*tap):toQ(.062*load,-.058*tap,.034*load),
   pad:(s,b)=>s==='R'&&b==='fore'?[[.068*tap,.183*rise,-.197*tap],toQ(.32*rise,-.13*tap,.036*rise)]:[O,I]});
 },
 'ga-even-swing':ctx=>{
  const {t}=ctx,lean=a(t,0,.25,.35,.47), swing=a(t,.25,.47,.56,.83),lift=p(t,.12,.70),rest=p(t,.57,1);
  gorBase(ctx,{hip:[-.048*lean+.092*swing,-.145*lean-.072*swing,.047*lean-.041*swing],H:toQ(-.077*lean,.122*swing,-.067*swing),
   lum:[.056*swing,-.122*lean-.061*swing,.04*lean-.029*swing],L:toQ(.114*swing,.172*lean-.26*swing,.082*swing),
   ch:[.117*swing,-.122*lean-.094*swing,-.107*swing+.021*lean],C:toQ(.079*lean-.094*swing,.244*lean-.26*swing,-.13*swing),
   head:[-.055*swing,.013*rest,-.040*swing],neck:toQ(.11*lean-.091*swing,.14*swing,-.165*swing),
   arm:s=>s==='L'?toQ(-.23*lift,-.210*swing,.27*lift):toQ(.057*swing,-.098*lean,0),
   pad:(s,b)=>s==='L'&&b==='fore'?[[.219*lean-.244*swing,.221*lift,-.167*swing+.07*lean],toQ(.35*lift,.27*swing,-.263*lift)]:[O,I]});
 },
 'ga-wide-base':ctx=>{
  const {t}=ctx, squat=a(t,0,.30,.66,1),brace=a(t,.10,.36,.67,.95),h=p(t,.39,.83);
  gorBase(ctx,{hip:[0,-.211*squat,.05*squat],H:toQ(-.152*squat),
   lum:[0,-.229*squat,.055*squat],L:toQ(-.118*squat),
   ch:[0,-.209*brace,.061*squat],C:toQ(-.04*squat,0,.022*h),
   head:[0,-.026*brace,-.062*brace],neck:toQ(.23*brace,.05*h),
   arm:s=>toQ(.065*brace,-sgn(s)*.18*brace,.18*sgn(s)*squat),
   pad:(s,b)=>b==='hind'?[[sgn(s)*.028*squat, .017*p(t,s==='L'?0:.108,s==='L'?.26:.385),.025*squat],I]:[O,I]});
 },
 'ga-tiptoe':ctx=>{
  const {t}=ctx,off=a(t,0,.23,.34,.47), pivot=a(t,.25,.51,.61,.93),sw=p(t,.18,.65);
  gorBase(ctx,{hip:[.085*pivot,-.062*off-.119*pivot,.019*pivot],H:toQ(.14*pivot,.179*pivot,-.075*pivot),
   lum:[.027*pivot,-.119*pivot,.07*pivot],L:toQ(-.09*off,.12*pivot,.082*pivot),
   ch:[.068*pivot,-.097*off-.123*pivot,-.034*pivot],C:toQ(.077*pivot,-.17*pivot,.094*pivot),neck:toQ(-.179*pivot,.215*pivot,-.08*pivot),
   arm:s=>toQ(-.05*off,.09*sgn(s)*pivot,.05*sgn(s)*pivot),
   pad:(s,b)=>{
    if(b!=='hind'||s!=='R')return [O,I];
    const pin=[-.001,-.146,-.229], q=toQ(-.164*sw,-.25*pivot);
    return [sub(pin,rotate(pin,q)),q];
   }});
 }
};

function dragBase(ctx,{pel=O,body=I,sh=I,shD=O,n=I,neckD=O,face=I,jaw=I,tail=()=>I,foot=()=>[O,I]}){
 const r=rig6('white-drake',ctx),P=r.group('Pelvis',pel,body);
 P.place('Pelvis');
 const a=P.point('Shoulder'),Q=qmul(body,sh),S=r.group('Shoulder',add(sub(a,r.at('Shoulder')),shD),Q);
 S.place('Shoulder');r.pos('Neck',add(S.point('Neck'),neckD),qmul(Q,n));r.follow('Head',face);r.follow('Jaw',jaw);
 for(let j=0;j<7;j++)r.follow('Tail'+j,tail(j));
 for(const s of pair)for(const k of ['Fore','Rear']){
  const z=['Upper','Shin','Pad'].map(x=>k+s+x),[d,q]=foot(s,k),m=k==='Fore'?S:P;
  r.leg(z,m.point(z[0]),add(r.at(z[2]),d),q,m.r);
 }
}
const drake={
 'wd-ridge':ctx=>{
  const {t}=ctx,settle=a(t,0,.27,.64,1),front=a(t,.12,.34,.66,.91),mill=p(t,.39,.96);
  dragBase(ctx,{pel:[0,-.062*settle,.047*settle],body:toQ(-.091*settle),
   sh:toQ(-.078*front,0,.024*mill),shD:[0,.051*front,0],
   n:toQ(.237*front,-.041*mill),face:toQ(-.109*front),jaw:toQ(-.057*front),
   tail:j=>toQ(-.097*front*(1-j*.078)+.061*p(t,.22+j*.028,.65+j*.038),0,0)});
 },
 'wd-rake':ctx=>{
  const {t}=ctx, crouch=a(t,0,.24,.37,.48),stretch=a(t,.20,.46,.56,.86),lift=p(t,.17,.62);
  dragBase(ctx,{pel:[.055*stretch,-.069*crouch-.072*stretch,-.054*stretch],body:toQ(-.071*crouch,.10*stretch,.101*stretch),
   sh:toQ(.059*stretch,.052*crouch-.096*stretch,-.145*stretch),shD:[.026*stretch,-.077*stretch,-.081*stretch],
   n:toQ(-.101*stretch,.118*stretch),neckD:[0,.027*stretch,-.059*stretch],
   face:toQ(.083*stretch,.105*stretch,-.079*stretch),jaw:toQ(-.11*stretch),
   tail:j=>toQ(-.019*stretch,-.136*p(t,.26+j*.023,.70+j*.023),.10*stretch),
   foot:(s,k)=>s==='L'&&k==='Fore'?[[-.072*stretch,.091*lift,-.108*stretch],toQ(.126*lift)]:[O,I]});
 },
 'wd-pivot':ctx=>{
  const {t}=ctx, active=a(t,0,.28,.57,.887),letGo=p(t,.46,.96),load=a(t,.07,.24,.52,.95);
  dragBase(ctx,{pel:[-.063*active,-.064*load,.033*active],body:toQ(.048*load,-.167*active,-.196*active),
   sh:toQ(-.065*load,.071*active,.105*active),shD:[-.052*active,-.014*load,.008*active],
   n:toQ(.065*load,-.217*active,.137*active),face:toQ(-.11*active,.24*active,-.137*active),
   tail:j=>toQ(-.077*active,.153*p(t,.20+j*.025,.73+j*.023),-.034*letGo),
   foot:(s,k)=>s==='R'&&k==='Rear'?[[.059*active,.060*p(t,.15,.60),.051*active],toQ(.03*active)]:[O,I]});
 },
 'wd-shove':ctx=>{
  const {t}=ctx,pre=a(t,0,.22,.34,.51), drive=a(t,.26,.49,.63,.92),late=p(t,.52,.97);
  dragBase(ctx,{pel:[.024*drive,-.039*pre-.078*drive,.058*pre-.136*drive],body:toQ(-.105*pre-.046*drive,-.07*drive,-.065*drive),
   sh:toQ(.018*pre+.171*drive,.052*drive,.044*drive),shD:[.058*drive,-.086*drive,-.126*drive],
   n:toQ(.048*pre-.29*drive,.023*drive,-.064*drive),neckD:[0,.051*drive,-.072*drive],face:toQ(-.085*drive,-.107*drive,.092*drive),jaw:toQ(-.073*late),
   tail:j=>toQ(-.115*drive+.021*late,.138*p(t,.29+j*.026,.74+j*.02),.052*drive),
   foot:(s,k)=>k==='Fore'&&(s==='L'||s==='R')?[[.035*drive,.075*p(t,.22+(s==='L'?0:.13),.57+(s==='L'?0:.13)),-.147*drive],toQ(.018*drive)]:[O,I]});
 }
};
function azureFlight(ctx,{d=O,ch=I,neck=I,head=I,cre=I,jaw=I,tail=O,wing,foot=()=>[O,I]}){
 const r=rig6('azure-bird',ctx),body=r.group('Breast',d,ch);
 body.place('Breast');
 r.follow('Neck',neck);r.follow('Head',head);r.follow('Crest',cre);r.follow('Mandible',jaw);
 const [a,b,c]=tail;r.follow('Tail_Root',toQ(a,b,c));
 for(const s of pair){
  const k=sgn(s),[yaw,raise,cut,fan]=wing(s);
  r.follow('Scapula'+s,toQ(.085*raise,k*(yaw+.170*(e(ctx.t,0,.055)-e(ctx.t,.958,1))),k*raise));
  r.follow('Elbow'+s,toQ(.052*raise,k*.21*yaw,-k*.45*cut));
  r.follow('Wrist'+s,toQ(.23*cut,k*.32*cut,k*.12*fan));
  r.follow('Fan'+s,toQ(-.43*fan,-k*.17*cut,k*.27*fan));
  r.follow('Tail'+s,toQ(a*.31,k*.21*b,k*.66*c));
  const [f,p]=foot(s);r.leg(['Shin'+s,'Foot'+s,'Toes'+s],body.point('Shin'+s),add(r.at('Toes'+s),f),p,body.r);
 }
}
const azure={
 'azure-crest':ctx=>{
  const {t}=ctx, lift=a(t,0,.24,.55,.91),arc=a(t,.19,.40,.58,.92),tip=p(t,.37,1);
  azureFlight(ctx,{d:[0,-.024*lift,-.031*lift],ch:toQ(-.065*lift),
   neck:toQ(-.269*lift,.065*arc,.052*lift),head:toQ(.205*lift,-.095*arc,-.043*lift),cre:toQ(-.215*arc,.049*tip),
   jaw:toQ(-.047*tip),tail:[-.13*arc+-0.64*a(t,0,.11,.76,1),.14*lift,.078*tip],
   wing:s=>{const q=s==='L'? arc:a(t,.22,.48,.60,.99);return [.343*q,.273*q,.147*arc,.208*tip]}});
 },
 'azure-tilt':ctx=>{
  const {t,kick}=ctx, brace=a(t,0,.25,.36,.46),bank=a(t,.17,.42,.595,.90),rear=p(t,.53,1);
  kick(-.07*bank,.083*bank,0,-.19*bank,.063*bank);
  azureFlight(ctx,{d:[-.036*bank,-.034*brace,0],ch:toQ(-.068*brace,-.104*bank,-.10*bank),
   neck:toQ(.069*brace,.243*bank,.088*bank),head:toQ(-.04*brace,.136*bank,-.15*bank),cre:toQ(.17*rear,.058*bank),
   tail:[-.15*bank+-0.61*a(t,0,.11,.76,1),-.192*bank,-.125*bank],
   wing:s=>s==='L'?[.546*bank,.417*bank,.267*bank,.133*rear]:[.198*brace+.125*bank,.122*brace,.182*rear,.24*bank],
   foot:s=>[[0,.018*bank,0],I]});
 },
 'azure-cross':ctx=>{
  const {t,kick}=ctx,load=a(t,0,.23,.37,.49),crossing=a(t,.28,.49,.575,.84),stall=p(t,.49,1);
  kick(.071*load+.161*crossing,.188*crossing+.052*load,-.036*crossing,.34*crossing,-.119*crossing);
  azureFlight(ctx,{d:[0,-.021*load,-.059*crossing],ch:toQ(-.103*load+.117*crossing,.123*crossing,-.125*crossing),
   neck:toQ(-.139*load+.284*crossing,-.147*crossing,0),head:toQ(.056*stall,.075*crossing,.079*crossing),cre:toQ(.115*stall),
   tail:[-.153*crossing+-0.62*a(t,0,.11,.76,1),-.245*crossing,-.137*stall],
   wing:s=>s==='R'?[.36*load+.42*crossing,.37*load-.22*crossing,.38*crossing,.181*stall]:
                    [.23*load+.37*crossing,.141*load+.25*crossing,-.193*crossing,-.156*stall],
   foot:s=>[[.038*sgn(s)*crossing,.092*crossing,.035*crossing],toQ(.15*crossing)]});
 },
 'azure-stream':ctx=>{
  const {t,kick}=ctx,poise=a(t,0,.19,.32,.47),stream=a(t,.23,.44,.51,.79),tip=p(t,.40,.96);
  kick(-.11*stream,.074*poise+.115*stream,.05*poise,-.078*stream,.136*stream);
  azureFlight(ctx,{d:[0,0,-.027*stream],ch:toQ(-.093*poise+.098*stream,-.102*stream,.073*stream),
   neck:toQ(-.188*poise+.162*stream,.101*stream,.081*stream),head:toQ(.087*stream,.12*stream,-.113*stream),
   cre:toQ(-.26*stream),jaw:toQ(-.091*stream),tail:[.146*tip+-0.61*a(t,0,.11,.76,1),-.27*tip,.14*stream],
   wing:s=>s==='L'?[.298*poise+.628*stream,.445*poise-.115*stream,.24*tip,.39*tip]:
                    [.274*stream,.251*stream,-.087*stream,.191*tip],
   foot:s=>[[0,.031*stream,0],I]});
 }
};

/* Two opaque and independent axial chains. Cumulative rotations preserve
   the actual sixteen segment lengths. Jaw follows its true parent's skull
   pivot before rotating locally; neither snake is a translucent flipbook. */
function mirrored(ctx,{track}){
 const r=rig6('illusion-serpent',ctx);
 for(const form of ['Principal','Fold_echo']){
  const {offset,a,skull,jaw}=track(form);
  const base=form+'_axial_', n=i=>base+dd(i), Q=q=>toQ(...a(q));
  let p=add(r.at(n(0)),offset);
  for(let j=0;j<16;j++){
   if(j)p=add(p,rotate(sub(r.at(n(j)),r.at(n(j-1))),Q((j-.5)/15)));
   r.pos(n(j),p,Q(j/15));
  }
  const crown=form+'_skull',low=form+'_lower_jaw', rotation=Q(1),sk=qmul(rotation,skull);
  const h=add(p,rotate(sub(r.at(crown),r.at(n(15))),rotation));
  r.pos(crown,h,sk);r.pos(low,add(h,rotate(sub(r.at(low),r.at(crown)),sk)),qmul(sk,jaw));
 }
}
const illusion={
 'illusion-inlay':ctx=>{
  const {t}=ctx,lead=a(t,0,.26,.46,.73),rebound=p(t,.36,.91);
  mirrored(ctx,{track:form=>form==='Principal'?{
   offset:[.058*lead,.037*lead,-.075*lead],a:q=>[.25*lead*q**2,.34*lead*q*q,.16*lead*q],skull:toQ(.152*lead,.152*lead,-.12*lead),jaw:toQ(-.143*lead)
  }:{offset:[.066*rebound,-.045*rebound,.016*rebound],a:q=>[-.088*rebound*q,.163*rebound*q**2,.10*rebound*q],skull:toQ(-.135*rebound,.13*rebound,.061*rebound),jaw:toQ(-.105*rebound)}});
 },
 'illusion-shape':ctx=>{
  const {t}=ctx,short=a(t,0,.27,.56,.90),long=a(t,.20,.47,.60,.91);
  mirrored(ctx,{track:form=>form==='Principal'?{
   offset:[-.133*long,-.033*long,.198*long],a:q=>[.129*long*q,-.306*long*q,.20*long*q*q],skull:toQ(-.105*long,-.211*long,.121*long),jaw:toQ(-.047*long)
  }:{offset:[.184*short,.058*short,-.237*short],a:q=>[.127*short*q,.26*short*q,-.21*short*q*q],skull:toQ(.148*short,.227*short,-.197*short),jaw:toQ(-.105*short)}});
 },
 'illusion-stare':ctx=>{
  const {t}=ctx, compress=a(t,0,.31,.63,.98),punch=a(t,.16,.40,.665,.94),waver=p(t,.51,.91);
  mirrored(ctx,{track:form=>form==='Principal'?{
   offset:[.101*punch,.121*compress,.164*compress],a:q=>[.20*punch*q*q,.39*punch*q,.044*waver*q],skull:toQ(.31*punch,.23*punch,.17*waver),jaw:toQ(-.147*punch)
  }:{offset:[-.071*compress,-.061*punch,-.157*compress],a:q=>[.12*punch*q*q,-.24*punch*q,-.091*waver*q*q],skull:toQ(-.13*punch,-.16*punch,.12*waver),jaw:toQ(-.18*waver)}});
 },
 'illusion-band':ctx=>{
  const {t}=ctx,draw=a(t,0,.20,.30,.44),close=a(t,.19,.425,.51,.75),tail=p(t,.35,.94);
  mirrored(ctx,{track:form=>form==='Principal'?{
   offset:[-.084*draw-.028*close,.071*draw-.044*close,-.105*close],a:q=>[(.13*draw-.27*close)*q*q,(.23*draw-.206*close)*q*q,.089*draw*q],skull:toQ(.22*close,.172*close,-.085*draw),jaw:toQ(-.282*p(t,.15,.49))
  }:{offset:[.076*tail,.050*tail,.035*tail],a:q=>[.26*tail*q,-.21*tail*q,.079*tail*q*q],skull:toQ(.198*tail,.10*tail,.074*tail),jaw:toQ(-.115*tail)}});
 }
};
function ursine(ctx,{pel=O,P=I,back=I,shoulder=I,neck=I,face=I,ear=()=>I,tail=I,jaw=I,stance=()=>[O,I]}){
 const r=rig6('blood-bear',ctx),P0=r.group('pelvis',pel,P);
 P0.place('pelvis');r.follow('spine',back);r.follow('chest',shoulder);
 const c=r.get('chest'),S=r.group('chest',sub(c.p,r.at('chest')),qmul(c.q,qinv(r.Q('chest'))));
 r.follow('neck',neck);r.follow('skull',face);r.follow('jaw',jaw);r.follow('short_tail',tail);
 for (const s of pair) {
  r.follow('ear'+s,ear(s));
  for(const b of ['F','H']){
   const m=b==='F'?S:P0,ns=['upper','lower','paw'].map(n=>n+b+s),[d,q]=stance(s,b);
   r.leg(ns,m.point(ns[0]),add(r.at(ns[2]),d),q,b==='F'?qmul(m.r,toQ(0,-sgn(s)*Math.min(.72,mag(pel)*2.8))):m.r);
  }
 }
}
const bear={
 'bb-earthen':ctx=>{
  const {t}=ctx,prep=a(t,0,.20,.34,.49), lean=a(t,.16,.43,.58,.85), poke=p(t,.13,.58);
  ursine(ctx,{pel:[-.052*lean,-.049*prep-.091*lean,-.108*lean],P:toQ(.047*lean,.096*lean,-.065*lean),
   back:toQ(.059*prep,-.13*lean,.042*lean),shoulder:toQ(.11*prep+.103*lean,.076*lean,-.11*lean),
   neck:toQ(-.145*prep+.147*lean,-.141*lean,0),face:toQ(.092*prep-.076*lean,.099*lean,0),
   ear:s=>toQ(.16*prep,.047*sgn(s)*lean,-.071*sgn(s)*lean),tail:toQ(-.13*lean,-.215*lean,.14*lean),jaw:toQ(-.058*lean),
   stance:(s,b)=>s==='R'&&b==='F'?[[.052*lean,.092*poke,-.192*lean],toQ(.090*poke,0,-.076*poke)]:[O,I]});
 },
 'bb-cover':ctx=>{
  const {t}=ctx,settle=a(t,0,.23,.68,.98),fold=a(t,.12,.37,.61,.88),out=p(t,.45,.96);
  ursine(ctx,{pel:[.039*fold,-.119*settle,.042*settle],P:toQ(-.095*settle,-.13*fold,.104*fold),
   back:toQ(.109*fold,.07*fold,.045*fold),shoulder:toQ(-.078*fold,.084*fold,.068*fold),
   neck:toQ(.31*fold,-.057*fold,-.093*fold),face:toQ(-.105*fold,-.132*fold,.075*fold),jaw:toQ(-.046*out),
   ear:s=>toQ(.25*fold,.085*sgn(s)*fold,.152*sgn(s)*out),tail:toQ(.135*settle,.09*fold,0),
   stance:(s,b)=>b==='F'&&s==='L'?[[.132*fold,.129*fold,.063*fold],toQ(.19*fold,.17*fold,.15*fold)]:[O,I]});
 },
 'bb-return':ctx=>{
  const {t}=ctx, sit=a(t,0,.295,.35,.52),twist=a(t,.31,.55,.64,.92),step=p(t,.28,.73);
  ursine(ctx,{pel:[-.072*sit+.103*twist,-.129*sit-.098*twist,.080*sit-.094*twist],P:toQ(-.095*sit+.079*twist,-.111*twist,.097*twist),
   back:toQ(.079*sit,.17*sit-.19*twist,-.097*sit),
   shoulder:toQ(-.17*sit+.151*twist,.109*sit-.17*twist,.133*twist),neck:toQ(.14*sit+.234*twist,-.24*twist,-.178*twist),
   face:toQ(.139*sit-.146*twist,.224*twist,.101*twist),jaw:toQ(-.09*twist),
   ear:s=>toQ(.224*twist,.11*sgn(s)*twist,.101*sgn(s)*twist),tail:toQ(-.15*twist,-.23*twist,.14*twist),
   stance:(s,b)=>b==='F'&&s==='R'?[[.069*sit-.132*twist,.109*step,-.147*twist],toQ(.169*step,-.13*twist,.045*step)]:[O,I]});
 },
 'bb-rampage':ctx=>{
  const {t}=ctx,wind=a(t,0,.197,.30,.42),slam=a(t,.21,.49,.597,.88),after=p(t,.49,1),step=p(t,.19,.62);
  ursine(ctx,{pel:[.163*slam-.061*wind,-.082*wind-.094*slam,-.067*slam],P:toQ(-.044*wind,.181*slam,-.163*slam),
   back:toQ(.093*slam,.04*wind+.127*slam,-.085*slam),shoulder:toQ(.15*slam,-.167*slam,-.064*slam),
   neck:toQ(.281*slam,.194*slam,-.079*slam),face:toQ(-.191*slam,-.29*slam,.11*after),jaw:toQ(-.10*slam),
   ear:s=>toQ(.14*after,-.14*sgn(s)*slam,-.06*sgn(s)*wind),tail:toQ(-.11*wind,-.41*slam,.16*after),
   stance:(s,b)=>s==='R'&&b==='F'?[[.249*slam,.179*step,-.091*slam],toQ(.11*step,-.10*slam,.17*step)]:
                    b==='H'&&s==='R'?[[.119*slam,.081*p(t,.35,.78),.029*slam],I]:[O,I]});
 }
};
function spotted(ctx,{pel=O,body=I,spring=I,shoulder=I,n=I,h=I,tail=()=>I,ears=()=>I,paws=()=>[O,I],jaw=I}){
 const r=rig6('leopard',ctx),P=r.group('Pelvic_saddle',pel,body);
 P.place('Pelvic_saddle');r.follow('Lumbar_spring',spring);r.follow('Chest',shoulder);r.follow('Neck',n);r.follow('Head',h);r.follow('Jaw',jaw);
 const c=r.get('Chest'),C=r.group('Chest',sub(c.p,r.at('Chest')),qmul(c.q,qinv(r.Q('Chest'))));
 for(let j=0;j<6;j++)r.follow('Tail_'+j,tail(j));
 for(const s of pair){
  r.follow('Rounded_ear_'+s,ears(s));
  for(const b of ['Fore','Hind']){
   const k=b+'_'+s+'_',ns=['Upper','Lower','Pad','Metapodial'].map(x=>k+x),m=b==='Fore'?C:P,[d,q]=paws(b,s);
   r.leg(ns,m.point(ns[0]),add(r.at(ns[2]),d),q,m.r);
  }
 }
}
const leopard={
 'lp-angled-paw':ctx=>{
  const {t}=ctx,down=a(t,0,.21,.33,.46),pace=a(t,.20,.465,.58,.88),touch=p(t,.16,.61);
  spotted(ctx,{pel:[-.037*down+.069*pace,-.074*down-.084*pace,-.114*pace],body:toQ(-.052*down,.143*pace,-.096*pace),
   spring:toQ(.09*down,.113*pace,-.082*pace),shoulder:toQ(.11*pace,.179*pace,-.154*pace),
   n:toQ(.143*pace,.118*pace,.213*pace),h:toQ(-.128*pace,-.08*pace,-.113*pace),
   tail:j=>toQ(-.082*pace,-.183*p(t,.23+.026*j,.73+.022*j),.095*pace),
   ears:s=>toQ(.099*pace,0,.094*sgn(s)*pace),paws:(b,s)=>b==='Fore'&&s==='L'?[[-.117*pace,.095*touch,-.158*pace],toQ(.14*touch,.12*pace)]:[O,I]});
 },
 'lp-weak-chase':ctx=>{
  const {t}=ctx,coil=a(t,0,.22,.32,.43),air=a(t,.24,.446,.51,.63),land=a(t,.39,.61,.68,.91),load=p(t,.60,1);
  spotted(ctx,{pel:[-.027*air,-.168*coil+.137*air-.114*load,-.213*air-.285*land+.052*coil],body:toQ(.17*coil-.084*air+.058*land,.092*air),
   spring:toQ(.086*coil-.088*air-.061*load,.16*air,0),shoulder:toQ(.163*coil-.09*air+.17*land,-.143*air,.09*land),
   n:toQ(.202*coil-.112*air+.109*land,.114*air,-.09*land),h:toQ(-.091*coil+.055*land,-.151*land,.141*land),jaw:toQ(-.199*land),
   tail:j=>toQ(-.112*air+.031*load,-.175*p(t,.28+.025*j,.72+.023*j),.13*air+.05*land),
   ears:s=>toQ(.24*coil+.193*land,-.084*sgn(s)*land,.112*sgn(s)*load),
   paws:(b,s)=>{
    const k=(s==='R'?.052:0)+(b==='Hind'?.081:0),f=a(t,.19+k,.383+k,.459+k,.60+k),step=a(t,.248+k,.50+k,.64+k,.946+k*.35);
    return [[.042*sgn(s)*step,.236*f,-(.172+.047*(b==='Fore'))*step-.108*air],toQ(.19*f)];
   }});
 },
 'lp-edge-mark':ctx=>{
  const {t}=ctx,freeze=a(t,0,.23,.69,1),sight=a(t,.12,.34,.63,.96),ear1=p(t,.19,.57);
  spotted(ctx,{pel:[-.027*freeze,-.128*freeze,.073*freeze],body:toQ(-.053*freeze,-.083*freeze,-.038*freeze),
   spring:toQ(.069*freeze,.12*sight,-.061*sight),shoulder:toQ(.23*freeze,.151*sight,.078*sight),
   n:toQ(.319*freeze,.16*sight,-.121*sight),h:toQ(-.17*freeze,-.163*sight,.089*sight),
   ears:s=>toQ(.13*freeze,-.179*sgn(s)*ear1,.16*sgn(s)*sight),tail:j=>toQ(.045*freeze,.104*p(t,.088+.03*j,.64+.027*j),-.09*sight)});
 },
 'lp-veil-slip':ctx=>{
  const {t}=ctx,start=a(t,0,.24,.35,.49), step=a(t,.24,.48,.62,.93),f=p(t,.36,.92);
  spotted(ctx,{pel:[.154*step-.046*start,-.117*step-.099*start,-.148*step],body:toQ(.09*start,.13*start-.20*step,.087*step),
   spring:toQ(.053*start,.19*step,-.11*step),shoulder:toQ(.14*step,-.23*step,.13*step),n:toQ(.197*start,.35*step,-.145*step),
   h:toQ(-.145*step,-.27*step,.108*step),ears:s=>toQ(.15*step,-.128*sgn(s)*start,.18*sgn(s)*f),
   tail:j=>toQ(-.091*step,.159*p(t,.21+.023*j,.69+.022*j),-.07*step),
   paws:(b,s)=>{
    const q=(s==='L'?.15:0)+(b==='Hind'?.08:0),off=p(t,.12+q,.61+q),A=a(t,.154+q,.43+q,.52+q,.859+.072*q);
    return [[.117*A,.075*off,-.128*A],toQ(.11*off)];
   }});
 }
};
const moves6={gorilla,'azure-bird':azure,'white-drake':drake,'illusion-serpent':illusion,'blood-bear':bear,leopard};
export const fauna6Poses=Object.fromEntries(Object.entries(moves6).map(([id,rows])=>[id,
 Object.fromEntries(Object.entries(rows).map(([key,fn])=>[key,ctx=>{if(ctx.t>0&&ctx.t<1)fn(ctx)}]))]));
export const fauna6Meta={
 gorilla:{
  'ga-odd-palm':{label:'奇轮拍掌',ms:523,story:'右长臂先抬后拍，另一腕和双足做支撑。'},
  'ga-even-swing':{label:'偶轮回臂',ms:602,story:'胯先坐住，左臂从外缘回过胸前，右腕仍撑底。'},
  'ga-wide-base':{label:'坐胯撑架',ms:561,story:'长腕垫贴地，胸、腰、胯逐层压低，后脚打开承重。'},
  'ga-tiptoe':{label:'垫足换拍',ms:544,story:'后足跟升而前部转向，双腕稳住，腰胯错相换拍。'},
 },
 'azure-bird':{
  'azure-crest':{label:'抬冠拢风',ms:495,story:'头冠先昂，两翼根轻展，薄羽与分叉尾晚半拍回落。'},
  'azure-tilt':{label:'斜翼读崖',ms:530,story:'一侧肩翼抬成长面，另一侧收细，尾根反偏调平。'},
  'azure-cross':{label:'回旋交翼',ms:613,story:'胸背先斜转，两翼从不同高度交替扫过，翼尖不交叉。'},
  'azure-stream':{label:'巡风剪羽',ms:512,story:'一侧剪出细斜线，另一侧晚落，双尾分叉收势。'},
 },
 'white-drake':{
  'wd-ridge':{label:'立片迎地',ms:559,story:'腰低时肩脊隆起，背瓦与尾甲沿各自骨段起伏。'},
  'wd-rake':{label:'低脊推瓦',ms:536,story:'前掌沿地推半步，低甲随肩节向前压，尾尖稍迟。'},
  'wd-pivot':{label:'换甲拆力',ms:582,story:'侧转让另一列甲迎来势，后掌先挪再稳住背。'},
  'wd-shove':{label:'拱甲推山',ms:633,story:'背脊先蓄力，低额随后探，前掌错相把甲身送出。'},
 },
 'illusion-serpent':{
  'illusion-inlay':{label:'影蛇试壁',ms:497,story:'主身先绕出一点，短蜕后偏，保留实体间间隙。'},
  'illusion-shape':{label:'借蜕绕背',ms:568,story:'短蜕先让出斜隙，主身随后向后弯，两股轴线各自漂移。'},
  'illusion-stare':{label:'空蜕压影',ms:599,story:'主身抬高、短蜕压低，一前一后维持实形和厚度。'},
  'illusion-band':{label:'裂纹实咬',ms:526,story:'主颌在短冲时张合，短蜕晚半拍收势，均不落地。'},
 },
 'blood-bear':{
  'bb-earthen':{label:'踏土探掌',ms:556,story:'右掌探出前先换重量，强肩落在对侧三掌上。'},
  'bb-cover':{label:'交臂压息',ms:574,story:'短腕向内护胸，另一前掌和后掌支住不对称背甲。'},
  'bb-return':{label:'反势抱摔',ms:627,story:'先坐胯，胸背回拧；一掌沿低线揽回，肩甲随体压转。'},
  'bb-rampage':{label:'横步砸落',ms:578,story:'横跨先前掌后后掌，厚肩朝落点，尾端最后稳住。'},
 },
 leopard:{
  'lp-angled-paw':{label:'斜踏轻爪',ms:486,story:'低肩斜探，一只前掌贴低线换步，圆耳随头轻转。'},
  'lp-weak-chase':{label:'趁隙追扑',ms:586,story:'后腿蓄势，四掌错时离地，前掌先接住短扑。'},
  'lp-edge-mark':{label:'审步凝影',ms:567,story:'四掌留在旧位置，低胸转眼后有一段停顿。'},
  'lp-veil-slip':{label:'挪影掠线',ms:594,story:'肩胯分开转，四足侧向错步，斑纹与真实躯体同移。'},
 },
};

