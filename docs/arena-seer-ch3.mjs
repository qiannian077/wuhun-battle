// Original support/disruption/finisher roles; each cue stays on the signed actor.
export function chapterThree({M,S,H,K}){
 const G={kind:'guard'};
 const N=(direction,stat,target='self')=>({kind:'neutralize',direction,stat,target});
 return [
  K('nine-tower','九宝琉璃塔','light','退敌叠层｜拆已强化的双防，再叠自己的特殊伤害',120,60,82,88,100,51,[
   M('nine-low','底阁试拍','physical','light',54,26,100,'稳妥的物攻，命中使对手速度降一阶。',{effect:S('speed',-1,'foe'),cue:'lower-lantern'}),
   M('nine-high','悬镜收垒','status','light',0,8,100,'把对手正级数的物防、特防分别归零；它们原有的负级数不变。',{effect:[N('positive','defense','foe'),N('positive','spDefense','foe')],cue:'upper-mirror'}),
   M('nine-unison','九棱并照','special','light',88,8,91,'特殊伤害命中后抬高自己特攻一阶；空招不会叠层。',{effect:S('spAttack',1),cue:'two-storeys'}),
   M('nine-breathe','落檐归光','status','light',0,10,100,'优先级 +1，恢复最大体力的五分之一；不会像七宝塔的守招那样挡伤害。',{priority:1,effect:H(.2),cue:'drop-glass'})]),
  K('blue-empress','蓝银皇','wood','韧根解缠｜松开自己的减速与破甲，选择伏叶恢复或分冠重击',132,61,76,91,89,54,[
   M('empress-ground','二根解结','status','wood',0,9,100,'只归零自己负级数的速度和物防，不降低自己已经升高的能力。',{effect:[N('negative','speed'),N('negative','defense')],cue:'earth-threads'}),
   M('empress-water','伏叶饮河','status','wood',0,7,100,'恢复最大体力的三成；伏叶时自己的速度降一阶。',{effect:[H(.3),S('speed',-1)],cue:'low-grove'}),
   M('empress-ring','双冠收流','special','wood',58,20,100,'命中降低对手物攻一阶，保护较薄的物防。',{effect:S('attack',-1,'foe'),cue:'river-collar'}),
   M('empress-grove','旧林合冠','special','wood',101,5,92,'高威力、低PP特攻。命中让对手特攻降一阶。',{effect:S('spAttack',-1,'foe'),cue:'old-forest'})]),
  K('six-angel','六翼天使','light','翼序蓄势｜抬势可追速度；用撤翼抵挡或硬吃再落重招',103,80,70,104,86,80,[
   M('angel-rise','晨翼次开','status','light',0,9,100,'自己的特攻、速度各升一阶；换位会清掉这两项提升。',{effect:[S('spAttack',1),S('speed',1)],cue:'first-pinions'}),
   M('angel-fold','返翼收白','status','light',0,10,100,'优先级 +2，本轮直接伤害减半；同时抬高自己物防一阶。',{priority:2,effect:[G,S('defense',1)],cue:'fold-six'}),
   M('angel-dive','三扇沉光','special','light',113,5,91,'优先级 −1 的重特攻；对手不先出招时也照样结算。',{priority:-1,cue:'dive-oath'}),
   M('angel-edge','贴岩横翎','physical','light',46,23,100,'优先级 +1 的轻物攻。跟迟发三扇沉光择机使用。',{priority:1,cue:'low-feather'})]),
  K('sea-god','海神','water','留白反潮｜减速与守势拉开时机，等对手真打再回潮回血',121,85,80,89,90,55,[
   M('sea-mark','指环记涨','special','water',63,24,100,'命中降低对手速度一阶。换人可消去该级数变化。',{effect:S('speed',-1,'foe'),cue:'mark-tide'}),
   M('sea-rest','退流留座','status','water',0,8,100,'恢复最大体力的四分之一，自身速度降一阶。',{effect:[H(.25),S('speed',-1)],cue:'tide-retreat'}),
   M('sea-counter','回标反浪','physical','water',0,6,100,'优先级 −2；先吃了直接伤害才回击，成功回击会补回自身最大体力的八分之一。',{priority:-2,effect:[{kind:'counter'},H(.125)],cue:'crest-stone'}),
   M('sea-gate','环闸消锋','status','water',0,12,97,'优先级 +1；限本轮减直接伤害，同时压低敌人物攻一阶。',{priority:1,effect:[G,S('attack',-1,'foe')],cue:'sluice'})]),
  K('seven-sword','七杀剑','light','折棱破阵｜用特殊光痕压敌物防，改走物攻；自身换防取速',98,111,64,68,61,88,[
   M('sword-line','三棱映弧','physical','light',74,20,100,'日常物攻，不依赖强化，靠物攻数值结算。',{cue:'straight-cut'}),
   M('sword-loop','倒影刻隙','special','light',45,19,100,'这一招按特攻结算；命中先留下物防下降一阶，方便下轮改用物攻。',{effect:S('defense',-1,'foe'),cue:'return-cut'}),
   M('sword-sheathe','空匣换势','status','light',0,8,100,'自身速度和物攻各升一阶，特防降一阶；对面是特攻手时要慎用。',{effect:[S('speed',1),S('attack',1),S('spDefense',-1)],cue:'sheathed-ridge'}),
   M('sword-close','双弧收势','physical','light',106,6,89,'用于终结的重物攻；不命中也会扣一次PP。',{cue:'meet-arcs'})]),
  K('chrysanthemum','奇茸通天菊','wood','瓣盘耐久｜拉低对手特攻，迟绽伤害命中后回体',112,72,78,88,83,64,[
   M('chry-feeler','逢风试瓣','physical','wood',42,24,100,'优先级 +1；命中减敌速度一阶。',{priority:1,effect:S('speed',-1,'foe'),cue:'chry-fold'}),
   M('chry-ring','硬瓣围盏','status','wood',0,12,100,'自己特防升一阶，同时压低对手特攻一阶。',{effect:[S('spDefense',1),S('spAttack',-1,'foe')],cue:'chry-hardpetal'}),
   M('chry-reed','翻瓣送风','physical','wind',71,17,97,'中威力物攻，用来绕开抬特防的目标。',{cue:'chry-reverse'}),
   M('chry-late','迟瓣留露','special','wood',90,7,93,'优先级 −1；命中且实际造成伤害才回复最大体力的六分之一。',{priority:-1,effect:H(1/6),cue:'chry-unfold'})]),
  K('ghost','鬼魅','shade','先避再现｜第一拍挡冲击再加速，折回时以物防换补给',91,76,58,98,76,105,[
   M('ghost-poke','兜影先至','special','shade',52,22,100,'快节奏特殊招；相同优先级仍按速度排。',{cue:'ghost-glimpse'}),
   M('ghost-veil','收领避锋','status','shade',0,9,100,'优先级 +2，本轮挡一半直接伤害且自己速度升一阶。',{priority:2,effect:[G,S('speed',1)],cue:'ghost-phase'}),
   M('ghost-swirl','穿帘折归','special','shade',88,7,92,'命中回复最大体力十分之一，但自己物防降一阶。',{effect:[H(.1),S('defense',-1)],cue:'ghost-return'}),
   M('ghost-close','重袖淡影','status','shade',0,11,96,'让对手物攻降一阶，速度也降一阶。适合妨碍追击。',{effect:[S('attack',-1,'foe'),S('speed',-1,'foe')],cue:'ghost-meet'})]),
  K('gem','宝石','light','换面平衡｜物防与特防一高一低，重光射出后特攻回落',115,63,88,94,82,67,[
   M('gem-edge','磨沿试光','physical','stone',51,24,100,'稳定轻物攻；命中使自己的物防升一阶。',{effect:S('defense',1),cue:'gem-polish'}),
   M('gem-turn','转面借色','status','light',0,13,100,'自身特防升两阶，物防降一阶。只在主要被特攻时划算。',{effect:[S('spDefense',2),S('defense',-1)],cue:'gem-face'}),
   M('gem-layer','错棱藏辉','status','light',0,9,100,'自身物防升两阶，特防降一阶。与转面借色取舍相反。',{effect:[S('defense',2),S('spDefense',-1)],cue:'gem-shell'}),
   M('gem-break','断辉回晕','special','light',103,6,96,'高威力，但命中后自身特攻降一阶，反复用会变弱。',{effect:S('spAttack',-1),cue:'gem-split'})]),
  K('staff','治疗权杖','light','救后排｜能治疗体力比例最低的备战同伴，自己留场承压',120,48,74,78,98,61,[
   M('staff-bend','环扣留息','status','light',0,8,100,'治疗体力比例最低且受伤的备战同伴，恢复其最大体力三成；不能复活，也不治疗自己。没有符合的队员仍扣PP。',{effect:{kind:'bench-heal',fraction:.3},cue:'staff-band'}),
   M('staff-wrap-soft','软环受力','status','light',0,11,100,'优先级 +2，挡下本轮一半直接伤害；自身只恢复最大体力的八分之一。',{priority:2,effect:[G,H(.125)],cue:'staff-wrap'}),
   M('staff-tend','回环护心','status','light',0,12,100,'自身特防升一阶；把自身负级数的特攻归零，正级数留着。',{effect:[S('spDefense',1),N('negative','spAttack')],cue:'staff-hold'}),
   M('staff-lamp','余露散成','special','light',78,18,98,'本套唯一攻击动作。不要只救备战而没有换上的机会。',{cue:'staff-cast'})]),
  K('xuanwu','玄武龟','water','先合后开｜首拍闭壳扛直伤，再选侧甲回血或打开弱点来重击',143,77,101,68,82,32,[
   M('xuan-tail','贴底甩潮','physical','water',75,17,94,'优先级 −1；打中后压低对手速度一阶。',{priority:-1,effect:S('speed',-1,'foe'),cue:'xu-board-tail'}),
   M('xuan-close','合缘藏首','status','stone',0,8,100,'优先级 +3，挡本轮一半直接伤害且自身物防升一阶。',{priority:3,effect:[G,S('defense',1)],cue:'xu-close-rim'}),
   M('xuan-sip','侧甲返流','special','water',49,22,100,'命中有实伤才回复最大体力的七分之一。',{effect:H(1/7),cue:'xu-tilt-rim'}),
   M('xuan-spill','揭甲扬潮','special','water',100,6,92,'重特攻；命中时甲缘敞开，自身特防降一阶。',{effect:S('spDefense',-1),cue:'xu-open-ground'})]),
  K('soul-spider','噬魂蛛皇','shade','吞取直接伤害｜不是毒耗，守势会同时减少敌伤与吸收回体',109,78,71,96,83,69,[
   M('ssp-inscribe','背纹抹势','status','shade',0,10,96,'把对手正级数的特攻归零；对手若已被降特攻，保留其降低。',{effect:N('positive','spAttack','foe'),cue:'s-shell-inscribe'}),
   M('ssp-feed','口梭吞声','special','shade',65,10,94,'回复实际伤害的六成，向下取整。打守势或残血时吸得更少。',{effect:{kind:'drain',fraction:.6},cue:'s-cut-murmur'}),
   M('ssp-breathe','含屑还息','status','shade',0,11,100,'自己的特攻和特防升一阶；没有额外回血。',{effect:[S('spAttack',1),S('spDefense',1)],cue:'s-husk-bank'}),
   M('ssp-sting','错足挑脊','physical','shade',83,14,96,'实伤命中降低对手物防一阶，面对偏高的特防可换用此招。',{effect:S('defense',-1,'foe'),cue:'s-rend-silt'})]),
  K('windbell','风铃鸟','wind','迟听破快｜拆敌方速度强化；先后顺序可用短响微调',90,67,57,87,70,111,[
   M('bell-tap','尾羽短响','special','wind',43,26,100,'优先级 +1 的短响特攻，适合收低体力。',{priority:1,cue:'wi-feather-knock'}),
   M('bell-late','迟声截势','status','wind',0,9,100,'优先级 −1，清掉对手正级数的速度和物攻，不干扰负级数。',{priority:-1,effect:[N('positive','speed','foe'),N('positive','attack','foe')],cue:'wi-listen-late'}),
   M('bell-arc','横喉带音','special','wind',87,7,92,'命中降低对手特防一阶，可给下次短响增势。',{effect:S('spDefense',-1,'foe'),cue:'wi-return-tone'}),
   M('bell-fold','拢羽存声','status','wind',0,10,100,'自己的速度升两阶、特攻升一阶；只在能接住当轮伤害时蓄势。',{effect:[S('speed',2),S('spAttack',1)],cue:'wi-dampen-tone'})]),
 ];
}
