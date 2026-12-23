// Tactical fourth group. Effects not established in the PC materials below are original.
export function chapterFour({M,S,H,D,K}){
 const W=(...statuses)=>({kind:'status-screen',statuses});
 const P=category=>({kind:'category-screen',category});
 const L=(amount,category)=>({kind:'pp-drain-last',target:'foe',amount,category});
 const R=(amount,category)=>({kind:'pp-refill-own',amount,category});
 const B=(factor,opt)=>({factor,...opt});
 return [
  K('jade-emperor','碧磷蛇皇','venom','先下毒再增幅｜毒没上、被净化或换人时不吃加成',114,72,75,101,82,67,[
   M('jade-rain','濡鳞换息','status','venom',0,8,94,'把目前在场的对手置于中毒，之后四个轮末掉体力；若已有另一种状态则不上毒。',{effect:D('poison',4),cue:'j-wet-ring'}),
   M('jade-bite','燥鸣催鳞','special','venom',72,13,94,'只对已经中毒的目标，招式威力乘1.45；对手换人、被净化后不加成。',{bonus:B(1.45,{when:'foe-ailment',status:'poison'}),cue:'j-dry-hiss'}),
   M('jade-ankle','转鳞触脊','physical','venom',55,24,100,'基本物攻，实伤命中压低对手特攻一阶。',{effect:S('spAttack',-1,'foe'),cue:'j-anise-fang'}),
   M('jade-cast','抖鳞偏守','status','venom',0,11,100,'优先级 +2；本轮把直接物理伤害减至约45%，但不能抵挡特攻。',{priority:2,effect:P('physical'),cue:'j-sweep-shed'})]),
  K('luo','罗三炮','plain','吃压再翻滚｜体力越过低线后有特攻反扑，挡错类别会失去节奏',106,65,73,81,80,65,[
   M('luo-fore','额缘点响','physical','plain',59,24,100,'普通物攻；命中降低对手物防一阶。',{effect:S('defense',-1,'foe'),cue:'l-forehead'}),
   M('luo-fill','鼓息隔音','status','plain',0,10,100,'优先级 +2，本轮直接特殊伤害减至约45%，并使自己特攻升一阶。',{priority:2,effect:[P('special'),S('spAttack',1)],cue:'l-fill-belly'}),
   M('luo-roll','翻腹回震','special','plain',70,8,95,'出手时自己体力≤40%才有1.5倍威力；若被先打倒就出不了招。',{bonus:B(1.5,{when:'self-low',fraction:.4}),cue:'l-puff-bounce'}),
   M('luo-trot','踏步先哼','physical','plain',43,18,100,'优先级 +1，先击低体力的对手；比点响轻。',{priority:1,cue:'l-shoulder-out'})]),
  K('four-eye','猫鹰','wind','夜视扰强｜优先对已经准备过的目标出手，先压飞行路线再俯击',100,72,62,90,79,96,[
   M('owl-pole','枝头探迹','physical','wind',50,28,100,'稳定命中；降低对手速度一阶。',{effect:S('speed',-1,'foe'),cue:'o-pole-rake'}),
   M('owl-lift','宽翼阅影','status','wind',0,9,100,'自己特攻升一阶，同时让对手特防降一阶。',{effect:[S('spAttack',1),S('spDefense',-1,'foe')],cue:'o-broad-climb'}),
   M('owl-dive','斜俯过枝','special','wind',81,8,91,'若对手出招时特攻级数仍为正，则威力乘1.4。',{bonus:B(1.4,{when:'foe-stage',stat:'spAttack'}),cue:'o-glide-down'}),
   M('owl-rest','藏翅静听','status','wind',0,10,100,'优先级 +1；本轮阻挡新附的睡眠并使自身物防升一阶。已经睡着不能靠它醒来。',{priority:1,effect:[W('sleep'),S('defense',1)],cue:'o-night-fold'})]),
  K('dolphin','莹玉海豚','water','避毒控攻｜可预防新毒火但不会净化，借伏涌抬住特防',111,66,71,89,88,80,[
   M('dol-surface','玉鳍拨水','special','water',56,25,100,'稳定特攻，命中让对手物攻降一阶。',{effect:S('attack',-1,'foe'),cue:'do-surface'}),
   M('dol-cover','浮膜隔沫','status','water',0,11,100,'优先级 +2；只挡本轮新上的中毒或灼伤，兼自回八分之一体力。已有异常不会被解除。',{priority:2,effect:[W('poison','burn'),H(.125)],cue:'do-float-bubble'}),
   M('dol-loop','回身借浪','physical','water',66,17,98,'走物攻；有实伤时自身特防升一阶。',{effect:S('spDefense',1),cue:'do-arc-loop'}),
   M('dol-dive','双玉落潮','special','water',95,7,91,'重特攻，命中让自身变得更慢一阶。',{effect:S('speed',-1),cue:'do-wake-pair'})]),
  K('sea-horse','海马','water','卷尾立阵｜先卷尾增防，再用和甲势联动的短吻进攻',121,74,84,81,84,51,[
   M('horse-stream','细吻排流','special','water',57,23,100,'常用特攻，命中降低对手特防一阶。',{effect:S('spDefense',-1,'foe'),cue:'s-horse-piston'}),
   M('horse-curl','旋尾伏沙','status','water',0,9,100,'自身物防升两阶，速度降一阶。',{effect:[S('defense',2),S('speed',-1)],cue:'s-horse-curl'}),
   M('horse-lean','逆蹬扫砂','physical','stone',63,16,96,'命中降低对手物攻一阶，减小当前物理压力。',{effect:S('attack',-1,'foe'),cue:'s-horse-sweep'}),
   M('horse-stout','卷环截涌','special','water',70,8,95,'若自身物防级数为正，招式威力乘1.45；正级数被抹掉就不增幅。',{bonus:B(1.45,{when:'self-stage',stat:'defense'}),cue:'s-horse-snub'})]),
  K('board-game','星罗棋','light','根据对手已下棋步耗PP｜被打倒就无法回棋，面对换位或补药不扣对方PP',111,58,78,87,91,56,[
   M('board-corner-a','落角探路','special','light',53,23,100,'稳定特攻；命中使对手物防降一阶，适合给下次换上的物攻队友创造空间。',{effect:S('defense',-1,'foe'),cue:'board-corner'}),
   M('board-junction','中盘谋线','status','light',0,11,100,'自己的物防、特防各升一阶；盘面较稳才适合慢手断招。',{effect:[S('defense',1),S('spDefense',1)],cue:'board-mid'}),
   M('board-trap','围角断路','special','light',79,9,93,'优先级 −2，先造成伤害；若目标本轮已经实际用招，就扣那招2 PP（扣到0为止）。',{priority:-2,effect:L(2),cue:'board-net'}),
   M('board-recover','弃角拾子','status','light',0,4,100,'给自己另一招补2 PP。优先补比例消耗最多的招，持平则补所在栏位靠前的招。不能补这招自己。',{effect:R(2),cue:'board-drop'})]),
  K('candy','糖豆','plain','给进攻留备用｜分豆补攻击PP，代价是不能补属性招，外壳短挡状态',117,72,74,73,89,62,[
   M('candy-dot','脆芯小弹','special','plain',49,25,100,'普通特攻；命中让对手特防降一阶。',{effect:S('spDefense',-1,'foe'),cue:'candy-click'}),
   M('candy-share','分心蓄脆','status','plain',0,6,100,'把自己另一种攻击招的PP补3；不补属性类，挑比例消耗最大的一招。',{effect:R(3,'attack'),cue:'candy-split'}),
   M('candy-crunch','脆壳并震','physical','plain',94,7,93,'低PP重物攻，受伤时也可决定先补攻击次数再继续。',{cue:'candy-crack'}),
   M('candy-plug','揉芯隔灼','status','plain',0,11,100,'优先级 +2，本轮挡新灼伤，再回复最大体力的五分之一；不会净化已有灼伤。',{priority:2,effect:[W('burn'),H(.2)],cue:'candy-refill'})]),
  K('fox','妖狐','shade','读梦后迎击｜先使目标睡眠；若本轮醒转、免疫或换入清醒者便失去增幅',94,64,58,100,83,97,[
   M('fox-fringe','慢尾试探','special','shade',51,25,100,'稳定特攻，命中使对手特攻降一阶。',{effect:S('spAttack',-1,'foe'),cue:'f-flick-tuft'}),
   M('fox-read','让目入静','status','shade',0,6,77,'使对手下一轮在场时不能出招；本轮还可出招，先入睡也不会立即中断。',{effect:D('sleep',1),cue:'f-read-silence'}),
   M('fox-mask','迎梦换面','special','shade',74,10,93,'目标当前仍在睡眠时威力乘1.5，否则没有增益。',{bonus:B(1.5,{when:'foe-ailment',status:'sleep'}),cue:'f-return-mask'}),
   M('fox-look','转眸避势','status','shade',0,11,100,'立即提高物防两阶，却降低自己特防一阶。若对手主要是特攻，付出的代价更大。',{effect:[S('defense',2),S('spDefense',-1)],cue:'f-clear-gaze'})]),
  K('leopard','鬼豹','shade','斜线猎体｜用快步保住先手；需要趁对手已经受创才接重扑',92,98,65,65,60,110,[
   M('lp-step','斜爪破草','physical','shade',44,25,100,'优先级 +1 的小伤害，适合把对手推进低血线。',{priority:1,cue:'lp-angled-paw'}),
   M('lp-chase','贴隙追扑','physical','shade',73,9,93,'若目标出招时体力≤45%，威力乘1.45；换上满体力对手不会触发。',{bonus:B(1.45,{when:'foe-low',fraction:.45}),cue:'lp-weak-chase'}),
   M('lp-read','停步闻风','status','shade',0,13,97,'自己速度升一阶，并令对手特防降两阶；转特殊招时要先看先手。',{effect:[S('speed',1),S('spDefense',-2,'foe')],cue:'lp-edge-mark'}),
   M('lp-slip','贴边扫声','special','shade',68,16,98,'绕开强物防；命中还会压低目标特攻一阶。',{effect:S('spAttack',-1,'foe'),cue:'lp-veil-slip'})]),
  K('skeleton','骷髅','shade','压住叠物攻的对手｜借敌方已起的物攻势增幅，松架时不挡直伤',115,83,88,59,72,50,[
   M('skel-jab','指节叩地','physical','shade',57,26,100,'稳定物攻，命中使敌人物防降一阶。',{effect:S('defense',-1,'foe'),cue:'bone-finger'}),
   M('skel-frame','空胸疏盾','status','shade',0,10,100,'优先级 +1，本轮特殊直伤减至约45%，自己物攻抬高一阶。',{priority:1,effect:[P('special'),S('attack',1)],cue:'bone-rack'}),
   M('skel-roll','借力横骨','physical','shade',77,8,92,'若对手物攻级数为正，威力乘1.45；目标负级数不会触发。',{bonus:B(1.45,{when:'foe-stage',stat:'attack'}),cue:'bone-wheel'}),
   M('skel-join','拾节缓合','status','shade',0,7,100,'恢复最大体力四分之一，但自己的速度降一阶。',{effect:[H(.25),S('speed',-1)],cue:'bone-rejoin'})]),
  K('sunflower','太阳花','wood','趁对方起特防穿透｜保自己清醒，恢复时要让出部分物防',109,57,67,93,91,65,[
   M('sun-edge-v','轮沿追光','physical','light',46,23,100,'优先级 +1；小物攻，给高特防对手留第二种伤害。',{priority:1,cue:'sun-edge'}),
   M('sun-read','转盘望日','status','wood',0,10,100,'优先级 +1；挡本轮新睡眠，同时自升特攻一阶。不清既有状态。',{priority:1,effect:[W('sleep'),S('spAttack',1)],cue:'sun-face'}),
   M('sun-cast','日轮穿翳','special','light',77,9,94,'若对手特防级数为正，出招威力乘1.5。仍按该特防实际结算，并非忽略防御。',{bonus:B(1.5,{when:'foe-stage',stat:'spDefense'}),cue:'sun-flare'}),
   M('sun-sip','阖盘还露','status','wood',0,7,100,'恢复最大体力三成，同时自降物防一阶，避免物理强击时贪回体。',{effect:[H(.3),S('defense',-1)],cue:'sun-wrap'})]),
  K('sea-star','海星','water','留住防护次数｜只补另一种属性招PP；对轻快提速者有一记回应',128,80,89,73,75,40,[
   M('star-check','触腕探沙','physical','water',62,22,100,'常用物攻，命中压低目标速度一阶。',{effect:S('speed',-1,'foe'),cue:'s-star-fans'}),
   M('star-plate','五腕叠壳','status','stone',0,7,100,'优先级 +2，本轮物理直伤减至约45%，并自身升一阶特防。',{priority:2,effect:[P('physical'),S('spDefense',1)],cue:'s-star-pinch'}),
   M('star-turn-a','翻盘借势','physical','water',72,8,92,'目标速度级数在正档时威力乘1.45；对未提速者仍按基础威力。',{bonus:B(1.45,{when:'foe-stage',stat:'speed'}),cue:'s-star-turn'}),
   M('star-realign','回腕续息','status','water',0,5,100,'自补八分之一体力，且恢复另一项属性招2 PP（最多原上限）。',{effect:[H(.125),R(2,'status')],cue:'s-star-regrow'})]),
  K('black-yao','黑妖','shade','等对手先用属性才断招｜不扣物理/特殊招，换人或用药也可避开',110,68,75,96,87,59,[
   M('yao-shade','帘眼散尘','special','shade',56,25,100,'实伤后自升物防一阶，用于顶住物攻压力。',{effect:S('defense',1),cue:'by-rag'}),
   M('yao-fold','掩灯绝眠','status','shade',0,10,100,'优先级 +2，本轮只防新睡眠，不挡伤害；自升特防一阶。',{priority:2,effect:[W('sleep'),S('spDefense',1)],cue:'by-glow'}),
   M('yao-jam','卸幕禁咒','special','shade',81,7,96,'优先级 −2，造成实伤后，仅在对手刚实际使用属性招时额外扣那一招3 PP。',{priority:-2,effect:L(3,'status'),cue:'by-side'}),
   M('yao-drift','隔门回缝','physical','shade',71,14,97,'物理备用；命中降对手物攻一阶，对纯特攻目标没有压制效果。',{effect:S('attack',-1,'foe'),cue:'by-muffle'})]),
  K('fire-lord','火焰领主','flame','压炉后放重砖｜能硬扛物理，却需冒特防下降的风险才能催动重招',126,97,91,86,64,43,[
   M('lord-throw','炉砖滚落','physical','flame',76,10,93,'出招时自己的物攻级数若是正数，威力乘1.45。换位或清强化后不再增幅。',{bonus:B(1.45,{when:'self-stage',stat:'attack'}),cue:'lord-tile'}),
   M('lord-fuse','拢壳压炉','status','flame',0,9,100,'自身物攻升两阶，同时自身特防降一阶；以暴露换更重的回合。',{effect:[S('attack',2),S('spDefense',-1)],cue:'lord-clay'}),
   M('lord-door','推门散炭','special','flame',67,18,96,'打中特殊伤害后50%几率附着3轮灼伤。已有异常时不覆写。',{effect:D('burn',3,50),cue:'lord-knock'}),
   M('lord-quench','淬壳止风','status','stone',0,8,100,'优先级 +2，只把本轮物理直接伤害减到约45%，兼自回六分之一体力。',{priority:2,effect:[P('physical'),H(1/6)],cue:'lord-douse'})]),
 ];
}
