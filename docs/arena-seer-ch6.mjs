// This phase focuses on distinct animal/electric roles and counterplay around actions.
// Classic source material establishes the broad interface, not these independent details.
export function chapterSix({M,S,H,D,K}){
 const P=category=>({kind:'category-screen',category});const G={kind:'guard'};
 const W=(...statuses)=>({kind:'status-screen',statuses});
 const Q=(factor,when,extra={})=>({factor,when,...extra});
 const T=(from,to)=>({kind:'stage-transfer',target:'foe',from,to});
 return [
  K('bear','大力金刚熊','stone','以臂承物理后回掌｜特攻不会触发，架臂和出掌也不能同回合一起用',138,97,99,55,71,38,[
   M('bear-pad-a','稳掌压线','physical','stone',61,25,100,'常用物攻，命中让敌物攻降一阶，走连环压制路线。',{effect:S('attack',-1,'foe'),cue:'k-pad-step'}),
   M('bear-catch-a','抱冲架臂','status','stone',0,11,100,'优先级 +2，本轮物理直伤减至约45%，兼自身物防升一阶；不减特攻。',{priority:2,effect:[P('physical'),S('defense',1)],cue:'k-catch-brunt'}),
   M('bear-push-a','承掌倒推','physical','stone',82,9,93,'优先级 −1；本轮先吃常规物理实伤才有1.45倍威力。先吃特殊伤害或被放空不加成。',{priority:-1,bonus:Q(1.45,'received-category',{category:'physical'}),cue:'k-push-back'}),
   M('bear-root-a','抱根换息','status','stone',0,8,100,'恢复最大体力四分之一，再把自身物攻抬一阶。消耗整个回合行动。',{effect:[H(.25),S('attack',1)],cue:'k-low-breath'})]),
  K('rhino','板甲巨犀','stone','盯着换人进场｜重撞只对当轮主动换来的队员增力，强制替补不是同一回事',132,96,102,54,69,40,[
   M('rhino-square-a','额甲迎盾','status','stone',0,10,100,'自身物防升两阶，速度降一阶；用位置换耐久。',{effect:[S('defense',2),S('speed',-1)],cue:'rh-ensquare'}),
   M('rhino-side-a','侧甲错肩','special','stone',55,21,100,'非物攻的补充招；命中把敌速度降一阶。',{effect:S('speed',-1,'foe'),cue:'rh-skirt'}),
   M('rhino-run-a','正肩封岗','physical','stone',76,11,95,'只在敌本轮已经主动换人、目标就是换进来的武魂时，威力乘1.5；上回合退场后的强制替补不算。',{bonus:Q(1.5,'foe-switched'),cue:'rh-square-run'}),
   M('rhino-rim-a','沿甲沉步','physical','stone',95,8,91,'优先级 −1；实伤命中降低敌人物防一阶。',{priority:-1,effect:S('defense',-1,'foe'),cue:'rh-edge-run'})]),
  K('fire-wolf','烈火苍狼','flame','逐敌余烬｜对面着火才爆发，同时肯付自身反伤，熄火技能只保护自己',104,93,65,89,67,82,[
   M('fw-track-a','探烬轻踏','physical','flame',57,21,96,'打中后60%几率附上两轮灼伤，让下一招有窗口。',{effect:D('burn',2,60),cue:'fw-rim-coal'}),
   M('fw-coil-a','胸焰续脉','status','flame',0,11,100,'自身物攻加一阶，特攻也加一阶，换位后消失。',{effect:[S('attack',1),S('spAttack',1)],cue:'fw-heat-loop'}),
   M('fw-hunt-a','伏线逐焰','physical','flame',75,9,94,'目标已灼伤时威力乘1.45；任何实伤都会反伤自己最大体力十分之一。',{bonus:Q(1.45,'foe-ailment',{status:'burn'}),effect:{kind:'hit-recoil',fraction:.1},cue:'fw-burning-window'}),
   M('fw-roll-a','滚尘吐焰','special','flame',63,18,97,'特殊备用。实伤则清掉自己的灼伤；不解除中毒或敌人的火。',{effect:{kind:'cleanse',permitted:['burn']},cue:'fw-roll-embers'})]),
  K('gorilla','大力猩猩','stone','看回合单双拍｜奇数走物攻、偶数走特攻；换人不会重置全场回合',124,87,90,78,71,56,[
   M('ga-odd-a','奇拍压掌','physical','stone',69,16,96,'在奇数回合威力乘1.4；偶数回合仍可按基础威力出掌。',{bonus:Q(1.4,'turn-parity',{parity:1}),cue:'ga-odd-palm'}),
   M('ga-even-a','偶拍回声','special','stone',69,16,96,'在偶数回合威力乘1.4；奇数回合仍可按基础威力回声。',{bonus:Q(1.4,'turn-parity',{parity:0}),cue:'ga-even-swing'}),
   M('ga-wide-a','坐架托肋','status','stone',0,10,100,'提升自身物防和特防各一阶，但没有本轮减伤屏障。',{effect:[S('defense',1),S('spDefense',1)],cue:'ga-wide-base'}),
   M('ga-toe-a','垫足先拍','physical','plain',44,19,100,'优先级 +2，先拍后自身速度升一阶，能在非理想节拍收尾。',{priority:2,effect:S('speed',1),cue:'ga-tiptoe'})]),
  K('lone-wolf','独狼','shade','独行尾声｜只在己方真的只剩自己存活时增强，暂时没换人不算独行',105,92,65,71,70,89,[
   M('lw-run-a','独步寻风','physical','wind',54,23,100,'命中可降低目标物防一阶。',{effect:S('defense',-1,'foe'),cue:'lw-step-paw'}),
   M('lw-hide-a','低伏蓄息','status','shade',0,10,100,'自身物攻升一阶且回复最大体力六分之一，照常让出一回合。',{effect:[S('attack',1),H(1/6)],cue:'lw-low-hide'}),
   M('lw-pounce-a','伏去步疾','special','wind',64,17,97,'特殊备用，实伤提高自身速度一阶。',{effect:S('speed',1),cue:'lw-drop-hide'}),
   M('lw-alone-a','无影独路','physical','shade',83,8,91,'己方场上和备战加起来只剩自己存活时，威力乘1.5。只是单独在场、另有活队友时不算。',{bonus:Q(1.5,'alone'),cue:'lw-last-space'})]),
  K('double-wolf','疾风双头狼','wind','两首押行动｜一首赌对手先出物攻，另一首赌本轮无出招，两种条件互斥',109,93,69,90,66,96,[
   M('dw-left-a','左首候震','physical','wind',72,13,94,'优先级 −1；对方同轮已经实际使用物理招时威力乘1.45。空等没有加成。',{priority:-1,bonus:Q(1.45,'foe-used',{category:'physical'}),cue:'dw-left-ear'}),
   M('dw-right-a','右首听空','special','wind',72,13,94,'优先级 −2；自己行动时目标尚未出招则威力乘1.4，包括换到场上或较慢未出手；用了余力也算已经出招。',{priority:-2,bonus:Q(1.4,'foe-silent'),cue:'dw-right-ear'}),
   M('dw-cross-a','交首破缝','special','wind',86,8,91,'不赌时机的标准特殊重击，实伤降敌特防一阶。',{effect:S('spDefense',-1,'foe'),cue:'dw-cross-break'}),
   M('dw-cover-a','偏肩互望','status','wind',0,10,100,'自己的特防和速度各升一阶。不能挡直接伤害。',{effect:[S('spDefense',1),S('speed',1)],cue:'dw-split-angles'})]),
  K('thunder-spider','雷蛛','storm','抢速度级数｜只能从对手的正速度中借一格，压不出正级数就不获利',106,73,83,89,76,70,[
   M('ts-glance-a','探纹压地','physical','storm',55,23,100,'稳定物攻，实伤降低对手物攻一阶。',{effect:S('attack',-1,'foe'),cue:'ts-glance'}),
   M('ts-draw-a','牵线借快','status','storm',0,9,100,'对手若有正速度，则取一阶归自己速度；自身已满六阶、目标无正档时不转移。',{effect:T('speed','speed'),cue:'ts-live-wire'}),
   M('ts-cut-a','剪丝断响','special','storm',88,9,94,'特殊重击，实伤使对手特防降一阶。',{effect:S('spDefense',-1,'foe'),cue:'ts-cut-wire'}),
   M('ts-ground-a','贴地泄电','status','stone',0,11,100,'优先级 +2，只防本轮新上的灼伤，并把自身特防抬一阶。',{priority:2,effect:[W('burn'),S('spDefense',1)],cue:'ts-ground-legs'})]),
  K('thunder-eagle','雷鹰','storm','拼比较后的速度而不是先后｜偏翼可解自身减速，快时断线更疼',94,75,59,103,76,109,[
   M('te-skim-a','擦崖拾鸣','physical','wind',43,24,100,'优先级 +1；实伤提高己方速度一阶，给后续条件招做准备。',{priority:1,effect:S('speed',1),cue:'t-eagle-skim'}),
   M('te-fold-a','负云收翼','status','storm',0,11,100,'把自己负速度归零，再抬特防一阶。已有速度强化不会被降。',{effect:[{kind:'neutralize',stat:'speed',direction:'negative'},S('spDefense',1)],cue:'t-eagle-belly'}),
   M('te-drop-a','断线闪落','special','storm',76,9,94,'考虑级数后，自身速度严格大于目标时威力乘1.45。仅靠优先级提前出手不能骗到加成。',{bonus:Q(1.45,'faster'),cue:'t-eagle-drop'}),
   M('te-hook-a','浮尾回风','special','wind',64,16,97,'备用的特殊伤害；命中压低敌人物攻一阶。',{effect:S('attack',-1,'foe'),cue:'t-eagle-return'})]),
  K('illusion-serpent','虚幻之蛇','shade','借敌的物势藏特防｜偷来的只化成自己特防，目标负档或自身已满则停手',108,73,69,93,89,75,[
   M('is-touch-a','试壁拓影','special','shade',60,22,100,'命中降低对手特防一阶，连出更有压迫。',{effect:S('spDefense',-1,'foe'),cue:'illusion-inlay'}),
   M('is-take-a','借蜕换壳','status','shade',0,10,100,'从敌方正物攻挪走一阶，转成自己一阶特防。不会得到额外物攻。',{effect:T('attack','spDefense'),cue:'illusion-shape'}),
   M('is-eyes-a','空蜕看隙','status','shade',0,7,77,'命中令对手下一轮若仍在场就不能出招。本轮无法让对手立即停下。',{effect:D('sleep',1),cue:'illusion-stare'}),
   M('is-fang-a','裂影撞合','physical','shade',91,9,94,'较强物攻；实伤后自身特防降一阶，为暴露位置付代价。',{effect:S('spDefense',-1),cue:'illusion-band'})]),
  K('gold-croc','黄金鳄王','stone','让鳞收特攻后转卷尾｜半身重点挡特殊，物防可以转作物攻但不会复制',140,90,96,69,83,37,[
   M('gc-tooth-a','低吻碰砂','physical','stone',63,23,100,'实伤后自身物防升一阶，为后续转成攻势做准备。',{effect:S('defense',1),cue:'g-croc-tooth'}),
   M('gc-pivot-a','金脊抬侧','status','stone',0,10,100,'交换自己物防和物攻级数；负级数也交换，不等于净化。',{effect:{kind:'exchange-stage',from:'defense',to:'attack'},cue:'g-croc-ridge'}),
   M('gc-snap-a','合鳞静波','status','stone',0,10,100,'优先级 +2，降低本轮特殊直伤至约45%；自己恢复最大体力的八分之一。',{priority:2,effect:[P('special'),H(.125)],cue:'g-croc-bite'}),
   M('gc-roll-a','翻湾卷砧','physical','stone',81,9,94,'优先级 −1；本轮先承受常规特殊招的实际伤害时，威力乘1.45。物理与异常扣血都不算。',{priority:-1,bonus:Q(1.45,'received-category',{category:'special'}),cue:'g-croc-roll'})]),
  K('blood-puffer','刺血河豚','water','后手护回自己｜鼓身顶物理，排刺给短毒，不用毒就选快身刺',115,82,86,80,74,48,[
   M('bp-tap-a','短刺探流','physical','water',43,24,100,'优先级 +1；实伤使对手物攻降一阶。',{priority:1,effect:S('attack',-1,'foe'),cue:'b-puffer-quill'}),
   M('bp-bloat-a','吸流鼓囊','status','water',0,10,100,'优先级 +2，只把当前轮物理直伤压到约45%；自己物防升一阶。',{priority:2,effect:[P('physical'),S('defense',1)],cue:'b-puffer-bloat'}),
   M('bp-exhale-a','缩身换息','status','water',0,8,100,'回复最大体力四分之一，将原有负速度归零。身体快不快只由速度级数和基础值决定。',{effect:[H(.25),{kind:'neutralize',direction:'negative',stat:'speed'}],cue:'b-puffer-exhale'}),
   M('bp-spread-a','回身排刺','special','venom',77,11,95,'实伤后有65%几率给对手两轮中毒。命中同时自己物防会降一阶。',{effect:[D('poison',2,65),S('defense',-1)],cue:'b-puffer-spray'})]),
 ];
}
