/* Wave 7 recovery. Signed GLB rest coordinates are generated from the same six models. */
const S=(t,a,b)=>{let u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
const a=(t,i,j,k,l)=>S(t,i,j)-S(t,k,l);
const p=(t,i,j)=>{let u=(t-i)/(j-i);return u>0&&u<1?Math.sin(Math.PI*u)**2:0};
const rests={"fire-dragon":{"Hip":[[0,0.69,0.51],[-0.6804882,0,0,0.732759],null,[[0,0,0],[0,0,0,1]]],"Sternum":[[0,0.7899999,-0.3400001],[-0.6208707,0,0,0.783913],"Hip",null],"Neck":[[0,0.8799998,-0.6100002],[-0.4371375,0,0,0.8993947],"Sternum",null],"Skull":[[0,1.0999998,-0.8900002],[-0.7233469,0,0,0.6904848],"Neck",null],"Jaw":[[0,0.9899998,-0.9200003],[-0.6988386,0,0,0.7152794],"Skull",null],"Wing_over-elbow_L":[[-0.313,0.9499999,-0.3500001],[-0.1049142,0.1260612,-0.0841579,0.9828627],"Sternum",null],"Wing_wrist_L":[[-0.2280712,1.5389766,-0.4889919],[0.0185696,0.3552159,0.2758587,0.8929607],"Wing_over-elbow_L",null],"Wing_finger_L0":[[-0.4689593,1.9645716,-0.3738694],[-0.2324766,0.6001077,0.2808097,0.7120191],"Wing_wrist_L",null],"Wing_finger_L0_distal":[[-0.8494576,2.3760605,-0.3705197],[-0.1838683,0.5750782,0.1992506,0.7718658],"Wing_finger_L0",null],"Wing_finger_L1":[[-0.4689593,1.9645714,-0.3738693],[-0.3677667,0.7382115,0.3694499,0.4281333],"Wing_wrist_L",null],"Wing_finger_L1_distal":[[-1.1076862,2.3038887,-0.2024985],[-0.3073682,0.7455585,0.3087805,0.5043034],"Wing_finger_L1",null],"Wing_finger_L2":[[-0.4689594,1.9645715,-0.3738694],[-0.5697224,0.7690873,0.289579,0.0080683],"Wing_wrist_L",null],"Wing_finger_L2_distal":[[-1.223981,2.1215061,-2.02e-05],[-0.4991362,0.8214081,0.2647008,0.078008],"Wing_finger_L2",null],"Wing_finger_L3":[[-0.4689593,1.9645714,-0.3738694],[0.7329841,-0.4959952,0.1064702,0.4531966],"Wing_wrist_L",null],"Wing_finger_L3_distal":[[-1.2537028,1.8719561,0.1585128],[0.6729803,-0.5908523,0.084174,0.4369276],"Wing_finger_L3",null],"Wing_over-elbow_R":[[0.313,0.9499999,-0.3500001],[-0.1049142,-0.1260612,0.0841579,0.9828627],"Sternum",null],"Wing_wrist_R":[[0.2280712,1.5389766,-0.4889919],[0.0185696,-0.3552159,-0.2758587,0.8929607],"Wing_over-elbow_R",null],"Wing_finger_R0":[[0.4689593,1.9645716,-0.3738694],[-0.2324766,-0.6001077,-0.2808097,0.7120191],"Wing_wrist_R",null],"Wing_finger_R0_distal":[[0.8494576,2.3760605,-0.3705197],[-0.1838683,-0.5750782,-0.1992506,0.7718658],"Wing_finger_R0",null],"Wing_finger_R1":[[0.4689593,1.9645714,-0.3738693],[0.3622328,0.7452447,0.3679457,-0.4219167],"Wing_wrist_R",null],"Wing_finger_R1_distal":[[1.1010428,2.311543,-0.1934325],[-0.3100287,-0.7447522,-0.3069555,0.5049799],"Wing_finger_R1",null],"Wing_finger_R2":[[0.4689594,1.9645715,-0.3738694],[0.5566581,0.7768662,0.2942101,0.0071418],"Wing_wrist_R",null],"Wing_finger_R2_distal":[[1.2065755,2.1420943,0.0247001],[0.5024997,0.8211197,0.2588889,-0.0789492],"Wing_finger_R2",null],"Wing_finger_R3":[[0.4689593,1.9645714,-0.3738694],[0.7230927,0.4932431,-0.0849949,0.4760504],"Wing_wrist_R",null],"Wing_finger_R3_distal":[[1.225717,1.9072371,0.2022046],[0.6713777,0.5910358,-0.0942235,0.4370933],"Wing_finger_R3",null],"Caudal_0":[[0,0.68,0.6500001],[0.7955904,0,0,0.605835],"Hip",null],"Caudal_1":[[0,0.6000003,0.9400001],[0.8754457,0,0,0.4833164],"Caudal_0",null],"Caudal_2":[[0,0.4300008,1.2100002],[0.8506502,0,0,0.5257322],"Caudal_1",null],"Caudal_3":[[0,0.2900011,1.4900001],[0.7595088,0,0,0.6504971],"Caudal_2",null],"Caudal_4":[[0,0.2480013,1.7600003],[0.7127409,0,0,0.7014274],"Caudal_3",null],"Caudal_5":[[0,0.2440015,2.0100003],[0.6724736,0,0,0.7401211],"Caudal_4",null],"Fore_L_upper":[[-0.36,0.7599998,-0.5400001],[0.9753478,-0.095795,-0.095795,0.1741931],null,[[0,0,0],[0,0,0,1]]],"Fore_L_lower":[[-0.42,0.4000001,-0.4],[0.8944106,-0.0514923,-0.0514923,-0.4412786],null,[[0,0,0],[0,0,0,1]]],"Fore_L_wrist":[[-0.4699999,0.18,-0.6850001],[0.9141775,0.03279,0.03279,-0.4026527],null,[[0,0,0],[0,0,0,1]]],"Fore_L_pad":[[-0.46,0.102,-0.77],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Hind_L_upper":[[-0.285,0.68,0.51],[0.9348505,-0.2104835,-0.2104835,0.1935149],null,[[0,0,0],[0,0,0,1]]],"Hind_L_lower":[[-0.382,0.42,0.65],[0.9243929,-0.0793068,-0.0793068,-0.3645802],null,[[0,0,0],[0,0,0,1]]],"Hind_L_wrist":[[-0.45,0.18,0.4300001],[0.9084705,0.0315972,0.0315972,-0.4155534],null,[[0,0,0],[0,0,0,1]]],"Hind_L_pad":[[-0.44,0.102,0.34],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Fore_R_upper":[[0.36,0.7599998,-0.5400001],[0.9753478,0.095795,0.095795,0.1741931],null,[[0,0,0],[0,0,0,1]]],"Fore_R_lower":[[0.42,0.4000001,-0.4],[0.8944106,0.0514923,0.0514923,-0.4412786],null,[[0,0,0],[0,0,0,1]]],"Fore_R_wrist":[[0.4699999,0.18,-0.6850001],[0.9141775,-0.03279,-0.03279,-0.4026527],null,[[0,0,0],[0,0,0,1]]],"Fore_R_pad":[[0.46,0.102,-0.77],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Hind_R_upper":[[0.285,0.68,0.51],[0.9348505,0.2104835,0.2104835,0.1935149],null,[[0,0,0],[0,0,0,1]]],"Hind_R_lower":[[0.382,0.42,0.65],[0.9243929,0.0793068,0.0793068,-0.3645802],null,[[0,0,0],[0,0,0,1]]],"Hind_R_wrist":[[0.45,0.18,0.4300001],[0.9084705,-0.0315972,-0.0315972,-0.4155534],null,[[0,0,0],[0,0,0,1]]],"Hind_R_pad":[[0.44,0.102,0.34],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]]},"lone-wolf":{"Hip":[[0,0.67,0.54],[-0.6360543,0,0,0.7716443],null,[[0,0,0],[0,0,0,1]]],"Thorax":[[0,0.7700001,-0.2599997],[-0.6669214,0,0,0.7451281],"Hip",null],"Neck":[[0,0.8200001,-0.4799997],[-0.4847684,0,0,0.8746425],"Thorax",null],"Head":[[0,1.0300001,-0.7799996],[-0.7443316,0,0,0.6678102],"Neck",null],"Jaw":[[0,0.9630001,-0.8599997],[-0.7337221,0,0,0.6794496],"Head",null],"Ear_L":[[-0.122,1.1050001,-0.8119998],[0.0282442,0.0815025,0.0815025,0.9929335],"Head",null],"Ear_R":[[0.122,1.1050001,-0.8119998],[0.0282442,-0.0815025,-0.0815025,0.9929335],"Head",null],"Tail_0":[[0,0.69,0.68],[0.8607899,0,0,0.5089604],"Hip",null],"Tail_1":[[0,0.591,0.8599998],[0.9104787,0,0,0.4135559],"Tail_0",null],"Tail_2":[[0,0.425,1.0499998],[0.8591516,0,0,0.5117211],"Tail_1",null],"Tail_3":[[0,0.2950001,1.2899997],[0.7808689,0,0,0.6246949],"Tail_2",null],"Tail_4":[[0,0.2500002,1.4899998],[0.6730435,0,0,0.7396029],"Tail_3",null],"Fore_L_upper":[[-0.17,0.7509999,-0.408],[0.9862502,-0.0260026,-0.0260026,0.1611157],null,[[0,0,0],[0,0,0,1]]],"Fore_L_lower":[[-0.186,0.398,-0.289],[0.9818166,0.0031183,0.0031183,-0.1897807],null,[[0,0,0],[0,0,0,1]]],"Fore_L_wrist":[[-0.184,0.144,-0.391],[0.9851246,-0.0336996,-0.0336996,-0.1651006],null,[[0,0,0],[0,0,0,1]]],"Fore_L_pad":[[-0.19,0.071,-0.416],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Hind_L_upper":[[-0.156,0.6940001,0.5239999],[0.934905,-0.0315698,-0.0315698,-0.3520786],null,[[0,0,0],[0,0,0,1]]],"Hind_L_lower":[[-0.182,0.4539999,0.3139999],[0.914059,-0.0511611,-0.0511611,0.3990754],null,[[0,0,0],[0,0,0,1]]],"Hind_L_wrist":[[-0.2,0.223,0.5650001],[0.9520052,0.0021248,0.0021248,-0.3060671],null,[[0,0,0],[0,0,0,1]]],"Hind_L_pad":[[-0.199,0.071,0.456],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Fore_R_upper":[[0.17,0.7509999,-0.408],[0.9862502,0.0260026,0.0260026,0.1611157],null,[[0,0,0],[0,0,0,1]]],"Fore_R_lower":[[0.186,0.398,-0.289],[0.9818166,-0.0031183,-0.0031183,-0.1897807],null,[[0,0,0],[0,0,0,1]]],"Fore_R_wrist":[[0.184,0.144,-0.391],[0.9851246,0.0336996,0.0336996,-0.1651006],null,[[0,0,0],[0,0,0,1]]],"Fore_R_pad":[[0.19,0.071,-0.416],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Hind_R_upper":[[0.156,0.6940001,0.5239999],[0.934905,0.0315698,0.0315698,-0.3520786],null,[[0,0,0],[0,0,0,1]]],"Hind_R_lower":[[0.182,0.4539999,0.3139999],[0.914059,0.0511611,0.0511611,0.3990754],null,[[0,0,0],[0,0,0,1]]],"Hind_R_wrist":[[0.2,0.223,0.5650001],[0.9520052,-0.0021248,-0.0021248,-0.3060671],null,[[0,0,0],[0,0,0,1]]],"Hind_R_pad":[[0.199,0.071,0.456],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]]},"fire-unicorn":{"Pelvis":[[0,1.03,0.31],[-0.5569755,0,0,0.8305289],null,[[0,0,0],[0,0,0,1]]],"Chest":[[0,1.2000001,-0.0599999],[-0.4424753,0,0,0.8967807],"Pelvis",null],"Neck":[[0,1.43,-0.3999999],[-0.479188,0,0,0.8777123],"Chest",null],"Cranium":[[0,1.61,-0.6999999],[-0.7071068,0,0,0.7071067],"Neck",null],"Jaw":[[0,1.4849998,-0.7099998],[-0.7328924,0,0,0.6803446],"Cranium",null],"Humerus_L":[[-0.23,1.4200002,-0.3499999],[0.9728131,-0.1074251,-0.1074251,-0.174798],"Chest",null],"Forearm_L":[[-0.3,1.1600001,-0.4399999],[-0.809344,0.0546773,0.0546774,0.5822226],"Humerus_L",null],"Humerus_R":[[0.23,1.4200002,-0.3499999],[0.9728131,0.1074251,0.1074251,-0.174798],"Chest",null],"Forearm_R":[[0.3,1.1600001,-0.4399999],[-0.809344,-0.0546773,-0.0546774,0.5822226],"Humerus_R",null],"Caudal_0":[[0,1.0300001,0.4700001],[0.8632096,0,0,0.5048458],"Pelvis",null],"Caudal_1":[[0,0.85,0.79],[0.9078733,0,0,0.4192446],"Caudal_0",null],"Caudal_2":[[0,0.6199999,1.0599999],[0.8618709,0,0,0.5071277],"Caudal_1",null],"Caudal_3":[[0,0.4699997,1.33],[0.834841,0,0,0.5504912],"Caudal_2",null],"Caudal_4":[[0,0.3499996,1.61],[0.7913344,0,0,0.6113835],"Caudal_3",null],"Caudal_5":[[0,0.2899996,1.8399999],[0.7398671,0,0,0.6727531],"Caudal_4",null],"Thigh_L":[[-0.2499999,1.1200001,0.2500001],[0.9530104,-0.1098571,-0.1098571,-0.2600655],null,[[0,0,0],[0,0,0,1]]],"Shank_L":[[-0.38,0.71,0.02],[0.9256135,0.0333623,0.0333623,0.3755177],null,[[0,0,0],[0,0,0,1]]],"Ankle_L":[[-0.36,0.32,0.4],[0.9472946,-0.0439597,-0.0439597,-0.3142738],null,[[0,0,0],[0,0,0,1]]],"Foot_L":[[-0.39,0.104,0.24],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Thigh_R":[[0.2499999,1.1200001,0.2500001],[0.9530104,0.1098571,0.1098571,-0.2600655],null,[[0,0,0],[0,0,0,1]]],"Shank_R":[[0.38,0.71,0.02],[0.9256135,-0.0333623,-0.0333623,0.3755177],null,[[0,0,0],[0,0,0,1]]],"Ankle_R":[[0.36,0.32,0.4],[0.9472946,0.0439597,0.0439597,-0.3142738],null,[[0,0,0],[0,0,0,1]]],"Foot_R":[[0.39,0.104,0.24],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]]},"thunder-spider":{"Body_mass":[[0,0.474,0.24],[-0.6657527,0,0,0.7461725],null,[[0,0,0],[0,0,0,1]]],"Cephalon":[[0,0.4850001,-0.33],[-0.7271851,0,0,0.6864414],"Body_mass",null],"Palp_L":[[-0.123,0.4290001,-0.5999999],[-0.6991905,0.2108017,0.2108018,0.6498137],"Cephalon",null],"Palp_R":[[0.123,0.4290001,-0.5999999],[-0.6991905,-0.2108017,-0.2108018,0.6498137],"Cephalon",null],"Spinneret":[[0,0.4659999,0.6499999],[0.7684928,0,0,0.6398584],"Body_mass",null],"L1_coxa":[[-0.153,0.473,-0.41],[-0.363423,0.2872541,0.2872541,0.8383877],null,[[0,0,0],[0,0,0,1]]],"L1_femur":[[-0.3550001,0.64,-0.54],[-0.4171078,0.2976754,0.2976755,0.8054811],null,[[0,0,0],[0,0,0,1]]],"L1_tibia":[[-0.611,0.807,-0.714],[0.9544162,-0.1738507,-0.1738507,-0.1692381],null,[[0,0,0],[0,0,0,1]]],"L1_tarsus":[[-0.855,0.256,-0.878],[0.93719,-0.2139885,-0.2139885,-0.1734725],null,[[0,0,0],[0,0,0,1]]],"L1_pad":[[-0.9710001,0.049,-0.9350001],[-0.623438,0.3336541,0.3336541,0.623438],null,[[0,0,0],[0,0,0,1]]],"L2_coxa":[[-0.196,0.471,-0.26],[-0.2082949,0.3561505,0.3561505,0.8384073],null,[[0,0,0],[0,0,0,1]]],"L2_femur":[[-0.4299999,0.6780002,-0.29],[-0.4662895,0.36566,0.36566,0.7177462],null,[[0,0,0],[0,0,0,1]]],"L2_tibia":[[-0.7789999,0.798,-0.4519999],[0.9615208,-0.1843884,-0.1843884,-0.0864845],null,[[0,0,0],[0,0,0,1]]],"L2_tarsus":[[-1.0070002,0.257,-0.5100001],[0.9374855,-0.2190969,-0.2190969,-0.1584741],null,[[0,0,0],[0,0,0,1]]],"L2_pad":[[-1.124,0.049,-0.559],[-0.6234381,0.3336539,0.333654,0.6234381],null,[[0,0,0],[0,0,0,1]]],"L3_coxa":[[-0.2029999,0.475,-0.083],[-0.1594167,0.4617484,0.4617485,0.7403803],null,[[0,0,0],[0,0,0,1]]],"L3_femur":[[-0.478,0.648,-0.02],[-0.3161713,0.5578632,0.5578633,0.5268897],null,[[0,0,0],[0,0,0,1]]],"L3_tibia":[[-0.891,0.7260002,0.107],[0.9355212,-0.2498001,-0.2498,-0.0001384],null,[[0,0,0],[0,0,0,1]]],"L3_tarsus":[[-1.165,0.213,0.1799999],[0.8913137,-0.3180784,-0.3180785,-0.0566758],null,[[0,0,0],[0,0,0,1]]],"L3_pad":[[-1.29,0.049,0.201],[-0.6234382,0.3336538,0.3336538,0.6234382],null,[[0,0,0],[0,0,0,1]]],"L4_coxa":[[-0.19,0.466,0.064],[-0.1127418,0.5563607,0.5563608,0.6068071],null,[[0,0,0],[0,0,0,1]]],"L4_femur":[[-0.449,0.581,0.22],[-0.2093957,0.6215708,0.6215708,0.428314],null,[[0,0,0],[0,0,0,1]]],"L4_tibia":[[-0.767,0.6370001,0.458],[0.8783288,-0.3363053,-0.3363053,0.0483328],null,[[0,0,0],[0,0,0,1]]],"L4_tarsus":[[-1.0899999,0.192,0.6379998],[0.8239383,-0.4001378,-0.4001378,0.0300876],null,[[0,0,0],[0,0,0,1]]],"L4_pad":[[-1.224,0.049,0.716],[-0.6234381,0.3336539,0.333654,0.6234381],null,[[0,0,0],[0,0,0,1]]],"R1_coxa":[[0.153,0.473,-0.41],[-0.363423,-0.2872541,-0.2872541,0.8383877],null,[[0,0,0],[0,0,0,1]]],"R1_femur":[[0.3550001,0.64,-0.54],[-0.4171078,-0.2976754,-0.2976755,0.8054811],null,[[0,0,0],[0,0,0,1]]],"R1_tibia":[[0.611,0.807,-0.714],[0.9544162,0.1738507,0.1738507,-0.1692381],null,[[0,0,0],[0,0,0,1]]],"R1_tarsus":[[0.855,0.256,-0.878],[0.93719,0.2139885,0.2139885,-0.1734725],null,[[0,0,0],[0,0,0,1]]],"R1_pad":[[0.9710001,0.049,-0.9350001],[-0.623438,-0.3336541,-0.3336541,0.623438],null,[[0,0,0],[0,0,0,1]]],"R2_coxa":[[0.196,0.471,-0.26],[-0.2082949,-0.3561505,-0.3561505,0.8384073],null,[[0,0,0],[0,0,0,1]]],"R2_femur":[[0.4299999,0.6780002,-0.29],[-0.4662895,-0.36566,-0.36566,0.7177462],null,[[0,0,0],[0,0,0,1]]],"R2_tibia":[[0.7789999,0.798,-0.4519999],[0.9615208,0.1843884,0.1843884,-0.0864845],null,[[0,0,0],[0,0,0,1]]],"R2_tarsus":[[1.0070002,0.257,-0.5100001],[0.9374855,0.2190969,0.2190969,-0.1584741],null,[[0,0,0],[0,0,0,1]]],"R2_pad":[[1.124,0.049,-0.559],[-0.6234381,-0.3336539,-0.333654,0.6234381],null,[[0,0,0],[0,0,0,1]]],"R3_coxa":[[0.2029999,0.475,-0.083],[-0.1594167,-0.4617484,-0.4617485,0.7403803],null,[[0,0,0],[0,0,0,1]]],"R3_femur":[[0.478,0.648,-0.02],[-0.3161713,-0.5578632,-0.5578633,0.5268897],null,[[0,0,0],[0,0,0,1]]],"R3_tibia":[[0.891,0.7260002,0.107],[0.9355212,0.2498001,0.2498,-0.0001384],null,[[0,0,0],[0,0,0,1]]],"R3_tarsus":[[1.165,0.213,0.1799999],[0.8913137,0.3180784,0.3180785,-0.0566758],null,[[0,0,0],[0,0,0,1]]],"R3_pad":[[1.29,0.049,0.201],[-0.6234382,-0.3336538,-0.3336538,0.6234382],null,[[0,0,0],[0,0,0,1]]],"R4_coxa":[[0.19,0.466,0.064],[-0.1127418,-0.5563607,-0.5563608,0.6068071],null,[[0,0,0],[0,0,0,1]]],"R4_femur":[[0.449,0.581,0.22],[0.2093957,0.6215708,0.6215708,-0.428314],null,[[0,0,0],[0,0,0,1]]],"R4_tibia":[[0.767,0.6370001,0.458],[0.8783288,0.3363053,0.3363053,0.0483328],null,[[0,0,0],[0,0,0,1]]],"R4_tarsus":[[1.0899999,0.192,0.6379998],[0.8239383,0.4001378,0.4001378,0.0300876],null,[[0,0,0],[0,0,0,1]]],"R4_pad":[[1.224,0.049,0.716],[-0.6234381,-0.3336539,-0.333654,0.6234381],null,[[0,0,0],[0,0,0,1]]],"Line_left_end":[[-0.971,0.05,-0.935],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Line_middle":[[0,0.24,-0.7],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Line_right_end":[[0.971,0.05,-0.935],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]]},"black-leopard":{"Root":[[0,0.02,0],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Hip":[[0,0.604,0.575],[-0.6767553,0,0,0.736208],"Root",null],"Chest":[[0,0.634,0.221],[-0.6503574,0,0,0.7596283],"Root",null],"Head":[[0,0.648,-0.4949999],[-0.76302,0,0,0.6463749],"Root",null],"Tail0":[[0,0.633,0.689],[0.6712566,0.4212921,0.4212921,0.440954],"Root",null],"Tail1":[[0.025,0.6000001,0.811],[0.8888553,0.2711029,0.271103,0.2508836],"Root",null],"Tail2":[[0.074,0.497,0.8949999],[0.9030381,0.282318,0.2823181,0.1584777],"Root",null],"Tail3":[[0.1239999,0.4030001,0.948],[0.6551238,0.5240282,0.5240282,-0.1469752],"Root",null],"Tail4":[[0.1900001,0.3710001,0.9760003],[0.7168092,0.411482,0.411482,-0.3841219],"Root",null],"Tail5":[[0.237,0.3519999,0.965],[-0.5179752,-0.3691527,-0.3691527,0.6776092],"Root",null],"foreRU":[[-0.241,0.711,-0.261],[0.9803162,-0.1116091,-0.1116091,0.1186045],"Root",null],"foreRL":[[-0.306,0.391,-0.1739999],[0.9551307,-0.0152834,-0.0152834,-0.295395],"Root",null],"foreRFoot":[[-0.318,0.132,-0.351],[-0.820198,0.018238,0.018238,0.571498],"Root",null],"hindRU":[[-0.181,0.6100001,0.592],[0.9381232,-0.1347422,-0.1347423,-0.2891606],"Root",null],"hindRL":[[-0.279,0.374,0.4420001],[0.9351693,-0.0440803,-0.0440803,0.348672],"Root",null],"hindRFoot":[[-0.295,0.141,0.6450001],[-0.8195222,0.0132679,0.0132679,0.5727402],"Root",null],"foreLU":[[0.241,0.711,-0.374],[0.9803162,0.1116091,0.1116091,0.1186045],"Root",null],"foreLL":[[0.306,0.3910001,-0.2869999],[0.9551307,0.0152834,0.0152834,-0.2953949],"Root",null],"foreLFoot":[[0.318,0.132,-0.464],[-0.820198,-0.018238,-0.018238,0.571498],"Root",null],"hindLU":[[0.181,0.61,0.479],[0.9381233,0.1347423,0.1347423,-0.2891603],"Root",null],"hindLL":[[0.2790001,0.3739999,0.3290001],[0.9351694,0.0440803,0.0440803,0.3486718],"Root",null],"hindLFoot":[[0.295,0.141,0.5320001],[-0.8195222,-0.0132679,-0.0132679,0.5727401],"Root",null],"Blade-1":[[-0.188,0.7859999,-0.084],[-0.7176611,0.0568278,0.0568278,0.6917396],"Root",null],"Ear-1":[[-0.145,0.7699999,-0.624],[0.1964775,0.1683658,0.1683658,0.9511585],"Root",null],"Blade1":[[0.188,0.7859999,-0.084],[-0.7176611,-0.0568278,-0.0568278,0.6917396],"Root",null],"Ear1":[[0.145,0.7699999,-0.624],[0.1964775,-0.1683658,-0.1683658,0.9511585],"Root",null]},"fire-kite":{"Air_root":[[0,1.05,0],[-0.7071068,0,0,0.7071068],null,[[0,0,0],[0,0,0,1]]],"Raptor_sternum":[[0,1.0499999,0.275],[-0.7071068,0,0,0.7071068],"Air_root",null],"Raptor_throat":[[0,1.065,-0.2419999],[-0.5683236,0,0,0.8228052],"Raptor_sternum",null],"Narrow_head":[[0,1.1299999,-0.4149998],[-0.6792945,0,0,0.7338658],"Raptor_throat",null],"Lower_hook":[[0,1.1169999,-0.5469998],[-0.7526065,0,0,0.6584705],"Narrow_head",null],"Rear_steering":[[0,1.0470002,0.4470001],[0.7723412,0,0,0.6352079],"Raptor_sternum",null],"Rudder_fork_0L":[[0.037,1.043,0.49],[0.7771432,0.1059816,0.1059817,0.6112153],"Rear_steering",null],"Rudder_fork_1L":[[0.068,1.0509999,0.479],[0.6335773,0.4257605,0.4257606,0.4858351],"Rear_steering",null],"Rudder_fork_2L":[[0.099,1.059,0.468],[0.4624975,0.5886701,0.5886701,0.3050099],"Rear_steering",null],"Rudder_fork_3L":[[0.13,1.067,0.457],[0.3429994,0.6533326,0.6533328,0.1693051],"Rear_steering",null],"Rudder_fork_4L":[[0.161,1.0749999,0.446],[0.2668208,0.6792699,0.67927,0.0774036],"Rear_steering",null],"Rudder_fork_0R":[[-0.037,1.043,0.49],[0.7771432,-0.1059816,-0.1059817,0.6112153],"Rear_steering",null],"Rudder_fork_1R":[[-0.068,1.0509999,0.479],[0.6335773,-0.4257605,-0.4257606,0.4858351],"Rear_steering",null],"Rudder_fork_2R":[[-0.099,1.059,0.468],[-0.4624975,0.5886701,0.5886701,-0.3050099],"Rear_steering",null],"Rudder_fork_3R":[[-0.13,1.067,0.457],[-0.3429994,0.6533326,0.6533328,-0.1693051],"Rear_steering",null],"Rudder_fork_4R":[[-0.161,1.0749999,0.446],[-0.2668208,0.6792699,0.67927,-0.0774036],"Rear_steering",null],"Scapula_BANKL":[[0.145,1.0620001,-0.029],[0.4479672,0.5818271,0.5818271,-0.3496852],"Raptor_sternum",null],"Wing_elbowL":[[0.441,1.0369999,0.087],[-0.5735718,-0.4279591,-0.4279591,0.5520121],"Scapula_BANKL",null],"Manus_finL":[[0.8380001,1.0269998,-0.0230001],[0.4238769,0.579173,0.5791731,-0.3865818],"Wing_elbowL",null],"Finger_vane_0L":[[1.2968003,1.0265497,0.17605],[0.4577265,0.5935277,0.5935278,-0.2931485],"Manus_finL",null],"Finger_vane_1L":[[1.2329123,1.0286067,0.152697],[0.3680749,0.6423617,0.6423618,-0.1981506],"Manus_finL",null],"Finger_vane_2L":[[1.1690239,1.0306637,0.1293439],[0.3055186,0.6662448,0.6662449,-0.1374553],"Manus_finL",null],"Finger_vane_3L":[[1.1051361,1.0327208,0.1059909],[0.2621714,0.678775,0.678775,-0.0989705],"Manus_finL",null],"Finger_vane_4L":[[1.041248,1.0347776,0.082638],[0.2308725,0.6860247,0.6860248,-0.0737425],"Manus_finL",null],"Finger_vane_5L":[[0.9773601,1.0368347,0.059285],[0.2072021,0.6906021,0.6906022,-0.0566088],"Manus_finL",null],"Finger_vane_6L":[[0.9134721,1.0388918,0.0359319],[0.1885565,0.6937052,0.6937052,-0.0446388],"Manus_finL",null],"Lower_remex_0L":[[0.4628351,1.0344499,0.15595],[0.2144558,0.6881687,0.6881688,0.0828019],"Wing_elbowL",null],"Lower_remex_1L":[[0.5148421,1.0331398,0.1415399],[0.1105839,0.7007283,0.7007283,-0.0757027],"Wing_elbowL",null],"Lower_remex_2L":[[0.5668492,1.0318298,0.1271299],[0.0749548,0.6965051,0.6965051,-0.1553805],"Wing_elbowL",null],"Lower_remex_3L":[[0.618856,1.0305198,0.11272],[0.0609712,0.6908301,0.6908301,-0.204426],"Wing_elbowL",null],"Lower_remex_4L":[[0.670863,1.0292098,0.0983099],[0.055463,0.6856397,0.6856397,-0.2381599],"Wing_elbowL",null],"Lower_remex_5L":[[0.72287,1.0278999,0.0839],[0.0537078,0.6811585,0.6811585,-0.2629864],"Wing_elbowL",null],"Lower_remex_6L":[[0.774877,1.0265899,0.0694899],[0.0537294,0.6773215,0.6773215,-0.2821068],"Wing_elbowL",null],"Abdominal_thighL":[[0.088,0.954,0.061],[0.8596838,0.1667496,0.1417783,0.4615596],"Raptor_sternum",null],"Folding_tarsusL":[[0.12,0.84756,0.2336799],[0.6303727,-0.3717343,-0.3095594,0.6071382],"Abdominal_thighL",null],"Retracting_talonL":[[0.1079999,0.8493199,0.36246],[0.7328485,0.198521,0.171563,0.6277647],"Folding_tarsusL",null],"Scapula_BANKR":[[-0.145,1.0620001,-0.029],[-0.4479672,0.5818271,0.5818271,0.3496852],"Raptor_sternum",null],"Wing_elbowR":[[-0.441,1.0369999,0.087],[-0.5735718,0.4279591,0.4279591,0.5520121],"Scapula_BANKR",null],"Manus_finR":[[-0.838,1.0269999,-0.0230001],[-0.4238769,0.579173,0.5791731,0.3865817],"Wing_elbowR",null],"Finger_vane_0R":[[-1.2968,1.0265497,0.17605],[-0.4577264,0.5935277,0.5935278,0.2931484],"Manus_finR",null],"Finger_vane_1R":[[-1.232912,1.0286069,0.152697],[-0.3680748,0.6423617,0.6423618,0.1981506],"Manus_finR",null],"Finger_vane_2R":[[-1.1690238,1.0306637,0.1293439],[-0.3055186,0.6662448,0.6662449,0.1374553],"Manus_finR",null],"Finger_vane_3R":[[-1.105136,1.0327207,0.1059909],[-0.2621713,0.678775,0.6787751,0.0989704],"Manus_finR",null],"Finger_vane_4R":[[-1.0412479,1.0347777,0.082638],[-0.2308725,0.6860247,0.6860248,0.0737424],"Manus_finR",null],"Finger_vane_5R":[[-0.9773601,1.0368349,0.0592849],[-0.2072021,0.6906021,0.6906022,0.0566088],"Manus_finR",null],"Finger_vane_6R":[[-0.913472,1.038892,0.035932],[-0.1885565,0.6937052,0.6937052,0.0446388],"Manus_finR",null],"Lower_remex_0R":[[-0.4628351,1.0344499,0.15595],[-0.2144558,0.6881687,0.6881689,-0.0828019],"Wing_elbowR",null],"Lower_remex_1R":[[-0.5148421,1.03314,0.1415399],[-0.1105838,0.7007283,0.7007283,0.0757027],"Wing_elbowR",null],"Lower_remex_2R":[[-0.5668491,1.0318299,0.1271299],[-0.0749548,0.6965051,0.6965051,0.1553805],"Wing_elbowR",null],"Lower_remex_3R":[[-0.618856,1.03052,0.11272],[-0.0609712,0.6908301,0.6908301,0.204426],"Wing_elbowR",null],"Lower_remex_4R":[[-0.670863,1.0292099,0.09831],[-0.055463,0.6856397,0.6856397,0.2381599],"Wing_elbowR",null],"Lower_remex_5R":[[-0.7228701,1.0278999,0.0839],[-0.0537077,0.6811584,0.6811585,0.2629863],"Wing_elbowR",null],"Lower_remex_6R":[[-0.774877,1.0265899,0.06949],[-0.0537294,0.6773215,0.6773215,0.2821068],"Wing_elbowR",null],"Abdominal_thighR":[[-0.088,0.954,0.061],[0.8596838,-0.1667496,-0.1417783,0.4615596],"Raptor_sternum",null],"Folding_tarsusR":[[-0.12,0.84756,0.2336799],[0.6303727,0.3717343,0.3095594,0.6071382],"Abdominal_thighR",null],"Retracting_talonR":[[-0.1079998,0.84932,0.3624599],[0.7328485,-0.1985211,-0.1715631,0.6277647],"Folding_tarsusR",null]}}, pair=['L','R'], sign=s=>s==='L'?1:-1, O=[0,0,0];
const add=(u,v)=>u.map((x,i)=>x+v[i]),sub=(u,v)=>u.map((x,i)=>x-v[i]),sc=(u,s)=>u.map(x=>x*s);
const dot=(u,v)=>u.reduce((d,x,i)=>d+x*v[i],0), mag=u=>Math.hypot(...u), unit=u=>sc(u,1/Math.max(1e-12,mag(u)));
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
const Q=([x,y,z,w],[u,v,s,t])=>[w*u+x*t+y*s-z*v,w*v+y*t+z*u-x*s,w*s+z*t+x*v-y*u,w*t-x*u-y*v-z*s];
const inv=([x,y,z,w])=>[-x,-y,-z,w];
const axis=(i,d)=>{const q=[0,0,0,Math.cos(d/2)];q[i]=Math.sin(d/2);return q};
const rot=(x=0,y=0,z=0)=>Q(Q(axis(1,y),axis(0,x)),axis(2,z)), I=rot();
const R=(v,q)=>Q(Q(q,[...v,0]),inv(q)).slice(0,3);
const eq=([x,y,z,w])=>[Math.atan2(-2*(y*z-x*w),1-2*(x*x+y*y)),Math.asin(Math.max(-1,Math.min(1,2*(x*z+y*w)))),Math.atan2(-2*(x*y-z*w),1-2*(y*y+z*z))];
const between=(u,v)=>{u=unit(u);v=unit(v);return unit([...cross(u,v),Math.max(.00001,1+dot(u,v))]);};
function rig(id,ctx){
 const data=rests[id],now=new Map(),at=n=>data[n][0],ori=n=>data[n][1];
 function local(n){
  if(!data[n])throw Error('Unknown signed articulation '+id+'/'+n);
  const [p,q,par,frame]=data[n],base=par?[at(par),ori(par)]:frame;
  return [R(sub(p,base[0]),inv(base[1])),Q(inv(base[1]),q)];
 }
 function pose(n){
  const v=now.get(n);if(v)return v;
  const [p,q,par]=data[n];if(!par)return {p,q};
  const cur=pose(par),loc=local(n);
  return {p:add(cur.p,R(loc[0],cur.q)),q:Q(cur.q,loc[1])};
 }
 function put(n,p,d){
  const [,q0,par,root]=data[n],base=par?pose(par):{p:root[0],q:root[1]},[l,qL]=local(n),q=Q(d,q0);
  const ds=sub(R(sub(p,base.p),inv(base.q)),l),dq=Q(Q(inv(qL),inv(base.q)),q);
  ctx.shift(n,...ds);ctx.bend(n,...eq(dq));
  now.set(n,{p,q});
 }
 const follow=(n,d)=>{const b=pose(n);put(n,b.p,Q(Q(d,b.q),inv(ori(n))));};
 const group=(n,dp,q)=>{const b=at(n);return {point:k=>add(add(b,dp),R(sub(at(k),b),q)),q};};
 const active=(n)=>{const b=pose(n);return {point:k=>add(b.p,R(sub(at(k),at(n)),Q(b.q,inv(ori(n))))),q:Q(b.q,inv(ori(n)))}};
 const leg=(ns,start,target,end=I,pole=I)=>{
  const [u,k,f]=ns,U=at(u),K=at(k),F=at(f),d0=sub(K,U),d1=sub(F,K),D0=unit(sub(F,U)),perp=sub(d0,sc(D0,dot(d0,D0)));
  const len1=mag(d0),len2=mag(d1),d=sub(target,start),n=unit(d),L=Math.min(Math.max(mag(d),Math.abs(len1-len2)+.00001),len1+len2-.00001);
  const v=R(perp,pole),vv=unit(sub(v,sc(n,dot(n,v)))),h=(len1*len1-len2*len2+L*L)/(2*L);
  const knee=add(start,add(sc(n,h),sc(vv,Math.sqrt(Math.max(0,len1*len1-h*h))))),toe=add(start,sc(n,L));
  put(u,start,between(d0,sub(knee,start)));put(k,knee,between(d1,sub(toe,knee)));put(f,toe,end);
 };
 const chain=(ns,origin,base,walk)=>{let xy=origin,q=base;
  for(let i=0;i<ns.length;i++){ if(i)xy=add(xy,R(sub(at(ns[i]),at(ns[i-1])),q));q=Q(base,walk(i));put(ns[i],xy,q);}
  return {p:xy,q};
 };
 return {at,ori,put,pose,follow,group,active,leg,chain};
}
const set=(r,n,d,q)=>{r.put(n,add(r.at(n),d),q);return r.group(n,d,q)};
const attachment=(r,g,n,q=I,d=O)=>r.put(n,add(g.point(n),d),Q(g.q,q));
const legGroups=(r,fore,hind,names,paw,pole=0)=>{
 for(const s of pair)for(const b of ['fore','hind']){
  const m=b==='fore'?fore:hind,ns=names(b,s),[d,q]=paw?.(s,b)??[O,I];
  r.leg(ns,m.point(ns[0]),add(r.at(ns[2]),d),q,Q(m.q,rot(0,pole*sign(s))));
 }
};
/* Independent artist timelines grafted onto exact approved V9 rigs.
   Y world-up/-Z front. Local shift + XYZ are calculated from each original skeleton.
   Analytics constrain a selected pad while the weight moves above it; no combat data here. */
const lx=s=>s==='L'?-1:1;
const step=(t,up,land,back,home)=>{
 const push=S(t,up,land)-S(t,back,home);
 return [push,p(t,up,land)+.84*p(t,back,home)];
};
function four(r,ns,start,d=O,q=I,pole=I){
 const [u,k,w,f]=ns,abs=add(r.at(f),d),offset=R(sub(r.at(w),r.at(f)),q),wrist=add(abs,offset);
 r.leg([u,k,w],start,wrist,q,pole);
 const actual=r.pose(w).p;r.put(f,sub(actual,offset),q);
}
const quadNodes=(s,j)=>['upper','lower','wrist','pad'].map(k=>j+'_'+s+'_'+k);
const clockChain=(r,g,ns,d)=>r.chain(ns,g.point(ns[0]),g.q,d);
function dragonBase(c,{D=O,H=I,F=O,B=I,n=I,k=I,j=I,wings=()=>[I,I,0],tail=()=>I}){
 const r=rig('fire-dragon',c),h=set(r,'Hip',D,H);
 attachment(r,h,'Sternum',B,F);const front=r.active('Sternum');
 r.follow('Neck',n);r.follow('Skull',k);r.follow('Jaw',j);
 for(const s of pair){
  const sg=lx(s),[el,w,leaf]=wings(s);
  r.follow('Wing_over-elbow_'+s,el);r.follow('Wing_wrist_'+s,w);
  for(let z=0;z<4;z++){
   const v='Wing_finger_'+s+z,k=(z-1.5)*leaf;
   r.follow(v,rot(.12*k,-sg*.48*k,sg*.50*k));
   r.follow(v+'_distal',rot(.20*k,sg*.25*k,-sg*.47*k));
  }
  for(const l of ['Fore','Hind']){
   const ns=quadNodes(s,l),m=l==='Fore'?front:h;four(r,ns,m.point(ns[0]),O,I,m.q);
  }
 }
 const caudal=Array.from({length:6},(_,i)=>'Caudal_'+i);
 clockChain(r,h,caudal,tail);
}
const dragon={
 'fd-tail-tint':c=>{
  const t=c.t,w=a(t,.03,.22,.27,.47),s=a(t,.23,.49,.57,.92);
  dragonBase(c,{D:[-.032*w+.040*s,-.019*w,.017*w],H:rot(.024*w,.105*w-.12*s,-.033*s),
   B:rot(.036*w,-.127*w+.073*s,.034*s),n:rot(.078*w),k:rot(0,.09*s),
   wings:s=>[rot(0,0,-lx(s)*.12*w),rot(0,lx(s)*.09*w),.085*w],
   tail:i=>{const d=.029*i;return rot(.054*a(t,.18+d,.39+d,.54+d,.81+d)-.014*w,(-.22+.039*i)*a(t,.04+d,.25+d,.35+d,.48+d)+(.33-.045*i)*a(t,.23+d,.47+d,.54+d,.81+d),.035*s);}});
 },
 'fd-push-plume':c=>{
  const t=c.t,l=a(t,.02,.23,.26,.43),b=a(t,.22,.42,.54,.83),n=a(t,.28,.48,.71,.93),jaw=a(t,.36,.52,.66,.83);
  dragonBase(c,{D:[0,-.035*l,.018*l],F:[0,.075*b,-.062*b],B:rot(.21*b-.075*l),n:rot(.26*n-.11*l),k:rot(-.14*n),j:rot(.31*jaw),
   wings:s=>[rot(0,lx(s)*.067*b,-lx(s)*.09*b),rot(0,0,lx(s)*.10*l),.08*b],tail:i=>rot(-.019*i*b,.026*i*b)});
 },
 'fd-vent-neck':c=>{
  const t=c.t,l=a(t,.03,.36,.64,.97),a1=a(t,.11,.39,.48,.72),a2=a(t,.45,.61,.67,.85);
  dragonBase(c,{D:[0,-.078*l,.023*l],H:rot(-.035*l),F:[0,-.067*l,-.021*l],B:rot(-.185*l),n:rot(-.31*l),k:rot(.19*l),j:rot(.13*a1+.085*a2),
   wings:s=>{const c=a(t,s==='L'?.03:.08,.37,.66,.98);return [rot(.03*c,lx(s)*.19*c,lx(s)*.14*c),rot(.052*c,lx(s)*.16*c,lx(s)*.105*c),-.09*c]},
   tail:i=>rot((-.043+.011*i)*l,.019*i*a2)});
 },
 'fd-longflare':c=>{
  const t=c.t,prep=a(t,.02,.15,.21,.38),crest=a(t,.21,.44,.69,.96),f=p(t,.39,.69);
  dragonBase(c,{D:[.012*prep,-.036*prep,.025*prep],F:[0,.064*crest,-.068*crest],B:rot(.145*crest-.095*prep),
   n:rot(.19*crest),k:rot(.15*crest),j:rot(.38*f),
   wings:s=>{const d=s==='L'?0:.039,o=a(t,.13+d,.38+d,.64+d,.91+d),last=a(t,.20+d,.48+d,.62+d,.9+d),z=lx(s);return [rot(0,z*.14*o,-z*.36*o),rot(-.065*o,z*.075*last,-z*.12*last),.235*last];},
   tail:i=>rot(-.12*crest+.021*i*crest,.066*crest-.018*i*f)});
 }
};
const wolfN=Array.from({length:5},(_,i)=>'Tail_'+i);
function wolfBase(c,{D=O,H=I,F=O,B=I,N=I,K=I,J=I,ears=()=>I,tail=()=>I,paws}){
 const r=rig('lone-wolf',c),rear=set(r,'Hip',D,H);attachment(r,rear,'Thorax',B,F);const front=r.active('Thorax');
 r.follow('Neck',N);r.follow('Head',K);r.follow('Jaw',J);for(const s of pair)r.follow('Ear_'+s,ears(s));
 clockChain(r,rear,wolfN,tail);
 for(const s of pair)for(const l of ['Fore','Hind']){
  const m=l==='Fore'?front:rear,ns=quadNodes(s,l),[d,q]=paws?.(s,l)??[O,I];four(r,ns,m.point(ns[0]),d,q,m.q);
 }
}
const wolf={
 'lw-step-paw':c=>{
  const t=c.t,k=a(t,.09,.37,.60,.94),[f,y]=step(t,.17,.47,.61,.91),look=a(t,.03,.29,.49,.66);
  wolfBase(c,{D:[-.012*k,-.017*k,-.041*k],H:rot(0,.08*k,.06*k),F:[-.026*k,-.021*k,-.033*k],B:rot(-.053*k,-.12*k,.097*k),N:rot(0,-.082*look),
   K:rot(-.088*look,.085*k),ears:s=>rot(.12*k,lx(s)*.12*k),tail:i=>rot(.026*k,(.16-.025*i)*k,.055*k),
   paws:(s,l)=>s==='R'&&l==='Fore'?[[.072*f,.098*y,-.16*f],rot(.12*y)]:[O,I]});
 },
 'lw-low-hide':c=>{
  const t=c.t,h=a(t,.08,.37,.73,.97),fore=a(t,.014,.30,.74,.97);
  wolfBase(c,{D:[.012*h,-.112*h,.043*h],H:rot(-.07*h),F:[0,-.071*fore,.035*fore],B:rot(-.108*fore,.024*h),N:rot(-.22*fore),K:rot(.16*fore),
   ears:s=>rot(-.34*fore,lx(s)*.12*h,lx(s)*.052*fore),tail:i=>rot(.07*h-.01*i*h,.18*h-.024*i*h)});
 },
 'lw-drop-hide':c=>{
  const t=c.t,low=a(t,.02,.21,.25,.54),high=a(t,.24,.50,.65,.96),hind=a(t,.35,.58,.66,.95);
  wolfBase(c,{D:[0,-.057*low-.010*hind,.025*low-.016*hind],H:rot(-.047*low+.055*hind),F:[0,-.045*low-.009*high,-.035*high],
   B:rot(-.16*low+.13*high),N:rot(.18*high),K:rot(-.16*high),J:rot(.10*p(t,.43,.71)),
   ears:s=>rot(-.15*low+.27*high,lx(s)*.035*high),tail:i=>rot(-.20*hind+.02*i*hind,.035*i*hind)});
 },
 'lw-last-space':c=>{
  const t=c.t,push=a(t,.21,.40,.56,.85),coil=a(t,.02,.17,.23,.45),hold=a(t,.12,.36,.58,.91),[f,y]=step(t,.19,.43,.59,.87);
  wolfBase(c,{D:[.044*coil-.018*push,-.07*coil-.03*push,.016*coil-.092*push],H:rot(.13*push-.056*coil,.09*hold,-.043*hold),F:[-.025*push,-.052*push,-.066*push],
   B:rot(-.18*push,-.14*hold),N:rot(.10*push,-.08*hold),K:rot(-.08*push),J:rot(.18*p(t,.32,.74)),
   ears:s=>rot(-.25*push,lx(s)*.10*hold),tail:i=>rot(-.11*push,(.22-.048*i)*a(t,.07+i*.021,.28+i*.018,.58+i*.016,.88+i*.02)),
   paws:(s,l)=>s==='L'&&l==='Fore'?[[-.023*f,.097*y,-.242*f],rot(.17*y)]:[O,I]});
 }
};
const unicornTail=Array.from({length:6},(_,i)=>'Caudal_'+i);
function unicornBase(c,{d=O,b=I,dc=O,C=I,N=I,K=I,J=I,tail=()=>I,arms=()=>[I,I],feet}){
 const r=rig('fire-unicorn',c),hip=set(r,'Pelvis',d,b);
 attachment(r,hip,'Chest',C,dc);
 r.follow('Neck',N);r.follow('Cranium',K);r.follow('Jaw',J);
 clockChain(r,hip,unicornTail,tail);
 for(const s of pair){
  const [u,l]=arms(s);r.follow('Humerus_'+s,u);r.follow('Forearm_'+s,l);
  const ns=['Thigh','Shank','Ankle','Foot'].map(k=>k+'_'+s),[v,q]=feet?.(s)??[O,I];
  four(r,ns,hip.point(ns[0]),v,q,hip.q);
 }
}
const unicorn={
 'fu-tailline':c=>{
  const t=c.t,cock=a(t,.025,.23,.28,.48),g=a(t,.33,.50,.63,.92);
  unicornBase(c,{d:[-.035*cock+.052*g,-.039*cock,.016*cock],b:rot(.019*g,.14*cock-.094*g,.061*g),
   C:rot(.035*g,-.13*cock+.15*g,-.053*g),K:rot(0,.125*g),arms:s=>[rot(-.12*g,0,lx(s)*.095*g),rot(.11*g)],
   tail:i=>{const q=i*.028,u=a(t,.11+q,.29+q,.37+q,.50+q),v=a(t,.28+q,.47+q,.54+q,.83+q);return rot(-.11*v+.07*u,(-.31+i*.043)*u+(.37-i*.044)*v,0)}});
 },
 'fu-horn-fix':c=>{
  const t=c.t,s=a(t,.04,.29,.75,.96),g=a(t,.12,.32,.76,.94);
  unicornBase(c,{d:[-.041*s,-.091*s,.027*s],b:rot(-.04*s,-.094*s,-.031*s),
   dc:[0,-.023*s,-.012*s],C:rot(-.08*s,.119*s),N:rot(-.12*g,.22*g),K:rot(.083*g,-.13*g,.036*g),
   arms:x=>[rot(.15*g,0,-lx(x)*.095*g),rot(-.24*g)],tail:i=>rot(.07*s,-.022*i*g)});
 },
 'fu-lift-rim':c=>{
  const t=c.t,down=a(t,.02,.25,.28,.48),up=a(t,.28,.50,.64,.92),catchup=a(t,.43,.61,.68,.92);
  unicornBase(c,{d:[0,-.097*down+.045*up,-.034*up],b:rot(-.075*down+.089*up),dc:[0,-.048*down+.059*up,-.039*up],
   C:rot(-.19*down+.23*up),N:rot(-.27*down+.29*up),K:rot(-.19*down+.23*up),J:rot(.09*catchup),
   arms:x=>[rot(-.095*up,0,lx(x)*.10*catchup),rot(.18*catchup)],tail:i=>rot(-.11*catchup+.025*i*catchup)});
 },
 'fu-shunt-fire':c=>{
  const t=c.t,curb=a(t,.08,.37,.58,.9),[stride,pad]=step(t,.10,.43,.61,.91),puff=a(t,.32,.54,.66,.79),check=a(t,.05,.21,.39,.57);
  unicornBase(c,{d:[.097*curb,-.021*curb,-.036*curb],b:rot(-.027*check,-.18*curb,-.076*curb),
   dc:[.049*curb,-.023*curb,-.036*puff],C:rot(-.12*puff,.29*curb,.051*curb),N:rot(.063*puff,.14*curb),K:rot(-.10*puff,-.083*curb),J:rot(.2*puff),
   feet:s=>s==='R'?[[.12*stride,.084*pad,-.145*stride],rot(0,.10*pad,-.04*pad)]:[O,I],
   arms:s=>s==='R'?[rot(.28*curb,0,.083*curb),rot(-.34*curb)]:[rot(-.113*check,0,-.072*curb),rot(.15*check)],
   tail:i=>rot(-.08*curb,(-.16+i*.022)*curb)});
 }
};
function thunderBase(c,{d=O,B=I,head=I,abd=I,palp=()=>I,feet,line=()=>O}){
 const r=rig('thunder-spider',c),shell=set(r,'Body_mass',d,B);
 r.follow('Cephalon',head);r.follow('Spinneret',abd);
 for(const s of pair)r.follow('Palp_'+s,palp(s));
 for(const s of pair)for(let i=1;i<=4;i++){
  const h=s+i+'_',co=h+'coxa',ns=['femur','tibia','tarsus','pad'].map(k=>h+k),[k,q,curl]=feet?.(s,i)??[O,I,0];
  attachment(r,shell,co,rot(0,lx(s)*curl,0));
  const m=r.active(co);
  four(r,ns,m.point(ns[0]),k,q,m.q);
 }
 // The approved model contains a decorative real span. Endpoints follow pads.
 // This pose actuation is not the V9 opponent's persistent trigger state.
 for(const s of pair){
  const side=s==='L'?'left':'right',n='Line_'+side+'_end',pad=s+'1_pad',g=r.active(pad);
  attachment(r,g,n);
 }
 const L=sub(r.pose('L1_pad').p,r.at('L1_pad')),R=sub(r.pose('R1_pad').p,r.at('R1_pad'));
 r.put('Line_middle',add(add(r.at('Line_middle'),sc(add(L,R),.5)),line()),I);
}
const thunder={
 'ts-glance':c=>{
  const t=c.t,a1=p(t,.07,.32),tap=a(t,.11,.29,.57,.84),back=p(t,.56,.89),m=a(t,.18,.31,.58,.81);
  thunderBase(c,{d:[.023*m,-.033*m,-.014*m],B:rot(-.045*m,-.075*m,.036*m),head:rot(-.13*m,.15*m),
   palp:s=>rot(.155*p(t,s==='L'?.20:.29,s==='L'?.47:.60),lx(s)*.10*m),abd:rot(.075*m),
   feet:(s,i)=>s==='L'&&i===1?[[-.065*tap,.089*a1+.081*back,-.138*tap],rot(.09*(a1-back)),.055*tap]:[O,I,0],
   line:()=>[0,-.019*m,0]});
 },
 'ts-live-wire':c=>{
  const t=c.t,cue=a(t,.07,.27,.69,.95),left=a(t,.13,.36,.61,.91),right=a(t,.19,.42,.67,.97),taut=a(t,.28,.47,.61,.86);
  thunderBase(c,{d:[0,.067*cue,.03*cue],B:rot(.12*cue),head:rot(.12*cue),abd:rot(-.18*taut),
   palp:s=>rot(-.15*taut,lx(s)*.18*cue),
   feet:(s,i)=>{const g=s==='L'?left:right;return i===1?[[lx(s)*.115*g,.223*g,.067*g],rot(-.16*g,0,lx(s)*.15*g),lx(s)*.06*g]:[O,I,0]},
   line:()=>[0,.083*taut,.085*taut]});
 },
 'ts-cut-wire':c=>{
  const t=c.t,g=a(t,.16,.43,.56,.88),pin=p(t,.24,.60),pre=a(t,.08,.30,.62,.90),opp=a(t,.10,.35,.52,.82);
  thunderBase(c,{d:[-.057*g,.022*pre,-.048*g],B:rot(-.08*g,.15*g,-.057*g),head:rot(-.14*g,-.13*g),
   palp:s=>s==='R'?rot(.087*g,.36*pin):rot(-.17*opp,-.20*opp),abd:rot(.15*g,-.075*pre),
   feet:(s,i)=>i!==1?[O,I,0]:s==='R'?[[-.182*g,.113*pin+.009*g,-.165*g],rot(.15*pin,0,-.11*g),-.083*g]:[[0,.085*opp,.015*opp],rot(-.13*opp),.047*opp],
   line:()=>[-.094*g,-.090*pin,.031*g]});
 },
 'ts-ground-legs':c=>{
  const t=c.t,l=a(t,.05,.35,.66,.97),pre=a(t,.05,.24,.32,.51),vent=a(t,.31,.52,.61,.79);
  thunderBase(c,{d:[0,-.135*l,.026*l],B:rot(-.11*l),head:rot(.095*l),abd:rot(-.22*vent+.079*pre),
   palp:s=>rot(.25*l,lx(s)*.16*vent),
   feet:(s,i)=>[O,I,(i-2)*lx(s)*.045*l],line:()=>[0,-.010*l,.006*l]});
 }
};
function leopardBase(c,{D=O,H=I,F=O,B=I,N=O,K=I,ear=()=>I,scap=()=>I,tail=()=>I,paws}){
 const r=rig('black-leopard',c),hip=set(r,'Hip',D,H),front=set(r,'Chest',F,B);
 attachment(r,front,'Head',K,N);
 const head=r.active('Head');for(const s of pair){const i=s==='R'?-1:1;attachment(r,front,'Blade'+i,scap(s));attachment(r,head,'Ear'+i,ear(s));}
 clockChain(r,hip,Array.from({length:6},(_,i)=>'Tail'+i),tail);
 legGroups(r,front,hip,(b,s)=>[b+s+'U',b+s+'L',b+s+'Foot'],paws);
}
const leopard={
 'bl-corkscrew':c=>{
  const t=c.t,k=a(t,.04,.34,.60,.9),h=a(t,.12,.40,.65,.92),[f,y]=step(t,.07,.32,.56,.86);
  leopardBase(c,{D:[-.045*h,-.027*h,-.053*h],H:rot(.082*h,.18*h,.064*h),F:[.085*k,-.04*k,-.096*k],
   B:rot(-.08*k,-.22*k,-.122*k),N:[.031*k,.012*k,-.031*k],K:rot(-.14*k,.12*k,.05*k),
   ear:s=>rot(.135*k,0,lx(s)*.088*k),scap:s=>rot(0,lx(s)*.07*k,lx(s)*.21*k),
   tail:i=>rot(.032*k,-(.20-.02*i)*h,.034*h),
   paws:(s,b)=>s==='L'&&b==='fore'?[[.108*f,.092*y,-.111*f],rot(.10*y,-.053*y)]:[O,I]});
 },
 'bl-shoulders':c=>{
  const t=c.t,near=a(t,.04,.29,.75,.97),trail=a(t,.21,.48,.68,.97);
  leopardBase(c,{D:[-.028*trail,-.099*trail,.049*trail],H:rot(-.114*trail,.104*trail,.09*trail),F:[-.034*near,-.145*near,.062*near],B:rot(-.13*near,.10*near,-.087*near),
   N:[0,-.023*near,-.047*near],K:rot(.13*near,.095*trail),scap:s=>rot(-.09*near,0,lx(s)*.33*near),
   ear:s=>rot(-.24*near,0,lx(s)*.07*near),tail:i=>rot(-.065*trail,.25*trail+.034*i*trail,-.10*trail)});
 },
 'bl-fringe':c=>{
  const t=c.t,wait=a(t,.035,.28,.43,.61),hook=a(t,.37,.58,.72,.94),[f,y]=step(t,.39,.64,.73,.95);
  leopardBase(c,{D:[.027*wait,-.053*wait,.05*wait-.077*hook],H:rot(.06*hook,.13*wait-.078*hook),F:[-.118*hook,-.053*hook,-.109*hook],
   B:rot(-.105*hook,.28*hook,.105*hook),N:[-.040*hook,.013*hook,-.027*hook],K:rot(.033*hook,-.18*hook,.061*hook),
   scap:s=>rot(.11*hook,0,lx(s)*.15*hook),ear:s=>rot(-.09*hook,lx(s)*.074*wait),
   tail:i=>rot(.044*hook,-.33*hook+.04*i*hook,.047*hook),
   paws:(s,b)=>s==='R'&&b==='fore'?[[-.132*f,.097*y,-.193*f],rot(.15*y,.22*y)]:[O,I]});
 },
 'bl-out':c=>{
  const t=c.t,coil=a(t,.02,.23,.26,.42),f=p(t,.22,.72),h=p(t,.27,.77),g=a(t,.22,.43,.56,.76),w=p(t,.31,.71),fg=a(t,.23,.42,.56,.72),hg=a(t,.28,.45,.61,.76);
  leopardBase(c,{D:[.066*g,.19*h-.076*coil,-.09*g],H:rot(.24*h-.15*coil,-.09*g,-.02*g),F:[.072*g,.245*f-.07*coil,-.15*g],
   B:rot(.23*f-.13*coil,.13*g,-.15*g),N:[.02*g,0,-.03*g],K:rot(-.17*f,-.15*g),
   scap:s=>rot(.18*w,0,lx(s)*.15*w),ear:s=>rot(-.145*f,0,lx(s)*.054*w),
   tail:i=>rot((-.29+i*.04)*h,.092*g-.035*i*w),
   paws:(s,b)=>b==='fore'?[[.058*fg,.19*f,-.14*fg],rot(.17*f)]:[[.062*hg,.146*h,-.071*hg],rot(-.105*h)]});
 }
};
function kiteBase(c,{d=O,B=I,T=I,N=I,J=I,tail=()=>I,spread=()=>0,wing,talons=()=>I}){
 const r=rig('fire-kite',c);
 set(r,'Air_root',d,B);
 r.follow('Raptor_throat',T);r.follow('Narrow_head',N);r.follow('Lower_hook',J);
 const [v,M]=tail();r.follow('Rear_steering',v??I);
 for(const s of pair){
  const z=-lx(s),[up,el,fin,vane,inner]=wing(s);
  r.follow('Scapula_BANK'+s,up);r.follow('Wing_elbow'+s,el);r.follow('Manus_fin'+s,fin);
  for(let i=0;i<7;i++){
   r.follow('Finger_vane_'+i+s,rot((i-3)*.085*vane, z*.32*vane*(1-i*.078),-z*.093*vane));
   r.follow('Lower_remex_'+i+s,rot((i-3)*.06*inner,z*.17*inner,.10*z*inner));
  }
  const v=spread(s);
  for(let i=0;i<5;i++)r.follow('Rudder_fork_'+i+s,rot(M*(1-i*.13),z*v*(.98-.16*i),-z*.061*v));
  r.follow('Folding_tarsus'+s,talons(s));
 }
}
const kite={
 'fk-thermal':c=>{
  const t=c.t,ax=a(t,.04,.30,.54,.93),bank=a(t,.13,.38,.69,.96),unf=a(t,.26,.53,.66,.93);
  kiteBase(c,{d:[.152*ax,.171*bank,.075*ax],B:rot(.08*bank,.28*ax,-.33*bank),T:rot(-.081*bank),N:rot(.051*bank,-.142*ax,.096*bank),
   tail:()=>[rot(-.135*bank,-.39*ax,.08*bank),-.105*ax],spread:s=>s==='L'?.18*bank:.095*ax,
   wing:s=>s==='L'?[rot(0,.136*unf,.112*bank),rot(-.058*ax,0,-.080*unf),rot(0,.125*unf,.077*bank),.18*unf,.086*bank]:
     [rot(.02*unf,.30*bank,.126*bank),rot(0,.21*bank,-.094*unf),rot(0,.225*unf,.135*bank),-.24*unf,-.124*bank]});
 },
 'fk-flee':c=>{
  const t=c.t,b=a(t,.03,.29,.60,.90),w=a(t,.07,.31,.52,.85),reverse=a(t,.40,.61,.73,.95);
  kiteBase(c,{d:[-.133*b,.057*b,.25*b],B:rot(.19*b,-.184*b,.20*b),T:rot(-.19*b),N:rot(-.08*b,.15*b),J:rot(.065*reverse),
   tail:()=>[rot(.25*w,.16*b,-.072*reverse),-.22*w],spread:s=>-.27*w+.04*reverse,
   wing:s=>{const z=-lx(s),x=s==='L'?w:a(t,.105,.41,.59,.94);return [rot(.10*x,-z*.60*x,-z*.06*x),rot(-.14*x,-z*.32*x,.12*z*b),rot(-.16*x,-z*.19*x,.075*z*reverse),-.28*x,-.17*x];},
   talons:()=>rot(-.27*w)});
 },
 'fk-descend':c=>{
  const t=c.t,lift=a(t,.02,.19,.25,.41),dive=a(t,.23,.48,.67,.93),brake=a(t,.50,.71,.77,.97);
  kiteBase(c,{d:[.116*dive,.205*lift-.224*dive,.039*lift-.23*dive],B:rot(.15*lift-.39*dive+.105*brake,-.14*dive,.29*dive),
   T:rot(-.19*dive+.18*brake),N:rot(.12*dive,-.083*dive),J:rot(.16*p(t,.37,.68)),
   tail:()=>[rot(.13*dive-.18*brake,.17*dive),.04*brake],spread:s=>(s==='L'?.24:.13)*brake-.105*dive,
   wing:s=>{const z=-lx(s),lean=s==='L'?dive:a(t,.30,.49,.69,.94);return [rot(-.11*lean,-z*.15*lean,z*(-.20*lean+.12*brake)),rot(0,-z*.26*lean,z*.14*brake),rot(.12*lean,z*.16*brake,-z*.15*lean),.19*brake-.11*lean,.16*brake];},
   talons:s=>rot((s==='L'?.25:.16)*brake)});
 },
 'fk-kick':c=>{
  const t=c.t,wind=a(t,.04,.22,.28,.46),tap=a(t,.27,.43,.56,.84),echo=p(t,.48,.80),wide=a(t,.13,.35,.60,.91);
  kiteBase(c,{d:[-.097*wide,.105*wind+.042*tap,-.036*tap],B:rot(-.075*wind+.134*tap,.069*wide,-.098*wide),
   T:rot(-.074*tap),N:rot(-.078*tap,-.16*tap,.066*tap),
   tail:()=>[rot(-.32*wind+.27*tap-.093*echo,.27*wind-.33*tap,.14*tap),.174*echo-.093*tap],
   spread:s=>s==='L'?.31*tap-.12*wind:-.075*wind+.23*echo,
   wing:s=>{const z=-lx(s);return [rot(.04*tap,-z*.103*wind,z*.099*wide),rot(-.05*wide,z*.076*wide,z*.029*tap),rot(.13*wide,-z*.075*echo,-z*.065*tap),.15*wide,.06*echo];}});
 }
};
const all={'fire-dragon':dragon,'lone-wolf':wolf,'fire-unicorn':unicorn,'thunder-spider':thunder,'black-leopard':leopard,'fire-kite':kite};
export const fauna8Poses=Object.fromEntries(Object.entries(all).map(([id,row])=>[id,Object.fromEntries(Object.entries(row).map(([k,fn])=>[k,c=>{if(c.t>0&&c.t<1)fn(c)}]))]));
const profile={
'fire-dragon':[['尾热扫地',575,'四掌撑住，摆幅沿尾根到六节末梢向侧扫过，翼膜固定而非扑起。'],['推脊吐火',550,'肩胸先抬，颈与颌分拍，尾端反向稳住。'],['低颈散热',605,'四脚压稳，颈伸向低位，两侧翼腕先后回收，颌做两次浅松。'],['展脊长焰',646,'肩先推，四根翼指由外而内分撑，左右短错相，颌最后打开。']],
'lone-wolf':[['独步过草',561,'右前掌抬过前沿，脚垫先落，其余三足仍接地。'],['蛰伏收肩',573,'簇肩沉下，前肘绕开胸，耳后压，四掌锁地。'],['辞伏追风',547,'从低肩起身，肩先抬、髋才跟，耳弹回，不把起身演作冲撞。'],['无影夺路',510,'后髋先负重，左前掌长探后短停，尾逐段向后伸稳。']],
'fire-unicorn':[['尾锋量线',596,'尾根先蓄反向，后六段分拍扫过，两足定住。'],['点角定线',612,'宽站承重，颈定向，额角随整个颅骨定位并短停，没有角的拆卸。'],['独角挑架',555,'先深沉胯、垂头蓄势，再抬胸昂首带起一体角。'],['斜步拨火',560,'右足斜迈，另一脚留地，胸和双前臂向相反方向回稳。']],
'thunder-spider':[['探爪地纹',495,'左首足做一抬一落再复位，背甲略倾，其余七个脚垫不滑。'],['悬丝牵雷',632,'两首足错相抬升并向外，现有模型的线端跟掌；持续减伤仍由原结算决定。'],['剪丝放响',540,'右首足横拢，左端短退，原线段下压后恢复；不新生攻击对象。'],['贴地散电',566,'八脚垫留在原位，胸腹下沉，前颚掌短舒张。']],
'black-leopard':[['黑纹踏斑',529,'胸与臀逆拧，左前掌短斜踏，肩片跟肩而非整身转。'],['伏肩藏尾',563,'胸线沉低，肩胛随弯，尾围住侧臀，仍保留四个承重点。'],['延步抹斑',592,'先等对面，再低伸右掌钩入，胸肩随之扭回。'],['纵身跃壳',648,'压肩缩腹，四足短悬，按模型真脚底判断离地而非小动画假跳。']],
'fire-kite':[['拾暖盘翼',642,'鸢左边担住弧、右翅有明显折肘，方向主要由叉尾改变。'],['撤翼回光',545,'体先回退，左右翅折肘错相，羽指出力变短，爪缩回。'],['抢天斜降',552,'轻升蓄段后斜落，肩低转、远翼较迟，末端叉尾张开缓住。'],['尾叉扣焰',526,'叉尾先反向摆后收正，两枝轮流翻压，翅轴只做补偿。']]
};
export const fauna8Meta=Object.fromEntries(Object.entries(profile).map(([id,row])=>[id,Object.fromEntries(Object.keys(all[id]).map((key,i)=>{const [label,ms,story]=row[i];return [key,{label,ms,story}]}))]));
export const fauna8Bindings=Object.freeze({"fire-dragon":{"schema":2,"file":"fire-dragon.material.d8b751920173.glb","sha256":"d8b7519201737cc184d3f816c56cb4c7debc164ae3970ead4df0d539934dcad8","skeletonSha256":"aca7bf1dac6ca446e1a7a05ba0c07bbf613a89625d5390a6ad0f24010dbe3dfe","bones":47},"lone-wolf":{"schema":2,"file":"lone-wolf.material.ce9bad6ba0b8.glb","sha256":"ce9bad6ba0b8991a3b6e2597c25ab84bb3f60d7c690c6505c6fffafed1ae7eed","skeletonSha256":"2ee0e82700e1d52c62389451607f12f728ebf997016c1092d148a6a04456929e","bones":28},"fire-unicorn":{"schema":2,"file":"fire-unicorn.material.334bd3ca8297.glb","sha256":"334bd3ca829734062e8771961e2940366dd209910a0f4f1a94d5ca3cd313093e","skeletonSha256":"ecd5556c3816fd74580f24c89bbb9879facf16a274aebf2a9671b6375d73c02f","bones":23},"thunder-spider":{"schema":2,"file":"thunder-spider.material.87476fe2f5af.glb","sha256":"87476fe2f5affa60c0a34032dbec8911bcfa016d2a451730b9cd367fbbc92d1d","skeletonSha256":"4ed33da3688a61f499aacd8e1934acaccf521f0158efb579dac594bb3ddf0870","bones":48},"black-leopard":{"schema":2,"file":"black-leopard.material.596544a03ccf.glb","sha256":"596544a03ccf56a677f684fdb9111cde54c994dbba67ba27bf81a874daf72784","skeletonSha256":"99a3d754cb83d0107139b1e58179b8877165d1207ede46eeb56df1e0b9631a7e","bones":26},"fire-kite":{"schema":2,"file":"fire-kite.material.f566a49f2f86.glb","sha256":"f566a49f2f869dffba4e79ef7a17271684df602c6d7efcb55bc9c220dcfd8f99","skeletonSha256":"86d3789d21ab6e9afe5dcad72dc48fbe76b594f32995f38fae1338a5fabe41a2","bones":56}});
