// Finale indexed against the signed V9 animated fantasy exhibits. Numerical role design and all
// displayed skill descriptions are original; these collectible implements have no real function.
export function chapterSeven({M,S,H,D,K}){
 const G={kind:'guard'}, P=category=>({kind:'category-screen',category});
 const X=(from,to)=>({kind:'exchange-stage',from,to});
 const Q=(factor,when,extra={})=>({factor,when,...extra});
 return [
  K('spear','破魂枪','shade','破通用守势｜能越一般减伤，但相反仍挡在对应类别的偏屏前',106,91,71,81,70,77,[
   M('ps-ripple-a','缨光扫隙','special','shade',56,23,100,'平稳特殊攻；命中降低目标物防一阶，给下一记物攻预留空间。',{effect:S('defense',-1,'foe'),cue:'spear-tap'}),
   M('ps-quiet-a','静志立影','status','shade',0,11,100,'让自身物攻提升一阶，特防也提升一阶。',{effect:[S('attack',1),S('spDefense',1)],cue:'spear-stay'}),
   M('ps-cast-a','空痕破幕','physical','shade',80,9,94,'可越普通守势，但专挡物理的屏障仍按约45%减伤。即使越盾也不忽略物防。',{pierceGuard:true,cue:'spear-hole'}),
   M('ps-turn-a','倒影卸波','status','shade',0,10,100,'优先级 +2，当前回合把特殊直伤降到约45%，让自身物防提高一阶。',{priority:2,effect:[P('special'),S('defense',1)],cue:'spear-butt'})]),
  K('moonblade','月刃','light','月环换层｜割让防御级数来抬高攻击，模拟黑夜的有利不等于必先制',103,83,75,88,77,80,[
   M('mb-arc-a','半轮绽光','special','light',60,23,100,'命中提高自身特防一阶，可给今后交换级数。',{effect:S('spDefense',1),cue:'moon-release'}),
   M('mb-switch-a','反圆换明','status','light',0,12,100,'交换自己的特防和物攻级数。不会保留两处同等强化。',{effect:X('spDefense','attack'),cue:'moon-countercircle'}),
   M('mb-return-a','迟月回芒','physical','light',78,9,95,'优先级 −1；本轮先收到常规特殊招的实际伤害才有1.4倍威力。',{priority:-1,bonus:Q(1.4,'received-category',{category:'special'}),cue:'moon-catch'}),
   M('mb-ring-a','月脊轻击','physical','light',48,19,100,'优先级 +1；实伤降低敌人物防一阶。',{priority:1,effect:S('defense',-1,'foe'),cue:'moon-wheel'})]),
  K('sea-spear','海之矛','water','用药窗口｜本轮敌方真正使用回复道具才被赶上，回血技能不是道具',112,91,80,78,79,68,[
   M('ss-mark-a','潮标定界','status','water',0,10,100,'自己的物攻与特防各升一阶。',{effect:[S('attack',1),S('spDefense',1)],cue:'sea-peg'}),
   M('ss-ramp-a','压潮背鸣','special','water',60,21,100,'不依赖对方的特殊攻；命中降低敌特攻一阶。',{effect:S('spAttack',-1,'foe'),cue:'sea-ramp'}),
   M('ss-bore-a','顺流截补','physical','water',76,9,94,'本轮对手已用恢复道具才有1.5倍威力；自己的药、回血技能都不算。',{bonus:Q(1.5,'foe-item'),cue:'sea-bore'}),
   M('ss-wake-a','退潮回曲','status','water',0,9,100,'优先级 +2，物理直伤减到约45%；同时回复自己最大体力八分之一。',{priority:2,effect:[P('physical'),H(.125)],cue:'sea-swell'})]),
  K('light-bow','光翎神弓','light','读风后兑现｜只给一招留短时蓄辉；出招即消耗、落空也不退回',92,81,60,101,80,99,[
   M('lb-quick-a','短响先照','special','light',44,24,100,'优先级 +1，可以保留读风给高威力的蓄光特攻。',{priority:1,cue:'bow-quick'}),
   M('lb-listen-a','听风蓄辉','status','light',0,8,100,'获得两轮读风。读风只供顺风长照使用，重施会刷新；下场则清除。',{effect:{kind:'focus',key:'wind-read',rounds:2},cue:'bow-listen'}),
   M('lb-long-a','顺风长照','special','light',82,9,89,'有读风时消耗它并让威力乘1.5。技能出手即扣，未命中也会消耗；来不及出手则不扣。',{focus:{key:'wind-read',factor:1.5},cue:'bow-true'}),
   M('lb-off-a','舍弦侧辉','physical','light',65,16,97,'物攻备用；命中压低敌特攻一阶，不消耗读风。',{effect:S('spAttack',-1,'foe'),cue:'bow-off'})]),
  K('dragon-staff','盘龙棍','stone','借攻作盾再反换｜偷一阶物攻给物防，与从它拿速度不同',123,92,95,60,70,45,[
   M('ds-spiral-a','卷脊回纹','physical','stone',66,22,100,'命中使自己的物防提高一阶；用正面厚度为后续换位做准备。',{effect:S('defense',1),cue:'staff-spiral'}),
   M('ds-axis-a','立轴倒档','status','stone',0,10,100,'交换自身物防与物攻级数。负档也照样转移，不等于解除。',{effect:X('defense','attack'),cue:'staff-pillar'}),
   M('ds-fold-a','盘尾断流','special','stone',69,15,97,'特殊备用；实伤使对手攻击降低一阶，减轻前排压力。',{effect:S('attack',-1,'foe'),cue:'staff-sweep'}),
   M('ds-wrap-a','环架收势','status','stone',0,9,100,'只有敌人物攻为正，才从它取一阶转成自己一阶物防；自己物防满级时不消耗对方。',{effect:{kind:'stage-transfer',target:'foe',from:'attack',to:'defense'},cue:'staff-wraparound'})]),
  K('snake-spear','蛇矛','venom','反抢快招｜快速来势才增幅，通常晚动以便观察已出手的招式',102,94,71,77,71,82,[
   M('sps-one-a','孤纹呈影','physical','venom',63,21,100,'稳定物攻，命中让对手速度下降一阶。',{effect:S('speed',-1,'foe'),cue:'snake-spear-jab'}),
   M('sps-draw-a','曲纹偏引','status','venom',0,10,100,'自身物防和物攻各提一阶，不能让自己依靠 +1 抢过去。',{effect:[S('defense',1),S('attack',1)],cue:'snake-spear-end'}),
   M('sps-reverse-a','逆曲截快','physical','venom',79,9,93,'优先级 −2；本轮目标先用了优先级至少 +1 的招式，威力才乘1.5。同速先出普通招不算。',{priority:-2,bonus:Q(1.5,'foe-priority',{atLeast:1}),cue:'snake-spear-bend'}),
   M('sps-retract-a','回纹敛声','special','venom',66,17,98,'特殊备用。实伤后55%几率附上两轮中毒。',{effect:D('poison',2,55),cue:'snake-spear-drag'})]),
  K('blood-bear','血魔狂熊','stone','低体力仍有还手｜先续力还是保留低血增幅是选择，重砸受伤不等于无代价',137,99,89,56,71,37,[
   M('bb-step-a','踏土探势','physical','stone',63,24,100,'命中提高自身物防一阶。',{effect:S('defense',1),cue:'bb-earthen'}),
   M('bb-cover-a','交臂续息','status','stone',0,9,100,'优先级 +2，本轮通用守势减半，自回复最大体力八分之一。回复出低血线可能失去后续重击加成。',{priority:2,effect:[G,H(.125)],cue:'bb-cover'}),
   M('bb-drive-a','返身抱重','physical','stone',79,10,95,'自身出招时血量≤35%才有1.5倍威力。体力过低而先倒下便不能还手。',{bonus:Q(1.5,'self-low',{fraction:.35}),cue:'bb-return'}),
   M('bb-heavy-a','横步惊土','physical','stone',105,6,89,'实伤就使自己损失最大体力的九分之一；命中造成对方退场也要算。',{effect:{kind:'hit-recoil',fraction:1/9},cue:'bb-rampage'})]),
  K('black-leopard','黑纹鬼豹','shade','借快敌的空档｜特殊低返在实际速度较慢时更重；提速虽能抢攻，却会丢该加成',95,95,62,82,68,92,[
   M('bl-mark-a','踏斑读线','physical','shade',55,23,100,'命中把对手物防降一阶，不改变对手速度。',{effect:S('defense',-1,'foe'),cue:'bl-corkscrew'}),
   M('bl-coil-a','伏肩借影','status','shade',0,11,100,'自己的速度升两阶，物防降一阶。可以改变进攻线路，但不必盲目加速。',{effect:[S('speed',2),S('defense',-1)],cue:'bl-shoulders'}),
   M('bl-late-a','续步抹影','special','shade',76,9,94,'优先级 −1；比较能力级数之后，实际速度低于目标才有1.45倍威力。单纯晚动不算。',{priority:-1,bonus:Q(1.45,'slower'),cue:'bl-fringe'}),
   M('bl-pounce-a','纵影踏雾','physical','shade',86,12,95,'物攻备用，实伤降低对手特攻一阶。',{effect:S('spAttack',-1,'foe'),cue:'bl-out'})]),
  K('fire-kite','烈火灵鸢','flame','以充盈状态巡空｜高血才从焰俯里得到加成，撤翼回复会付特防代价',96,73,58,105,76,100,[
   M('fk-up-a','盘翼拾温','special','flame',57,22,100,'实伤提高自己特攻一阶。可连用但须防被抢先压血。',{effect:S('spAttack',1),cue:'fk-thermal'}),
   M('fk-ret-a','撤翼回暖','status','flame',0,8,100,'回复自己最大体力的四分之一，同时特防降低一阶。用回复再进入高血区。',{effect:[H(.25),S('spDefense',-1)],cue:'fk-flee'}),
   M('fk-drop-a','高温斜降','special','flame',80,9,93,'自身出招时体力≥70%才有1.45倍威力；若已被先制压低就按基础威力。',{bonus:Q(1.45,'high',{fraction:.7}),cue:'fk-descend'}),
   M('fk-tail-a','尾翎短扣','physical','flame',43,20,100,'优先级 +1，命中50%几率附两轮灼伤，是轻快手段。',{priority:1,effect:D('burn',2,50),cue:'fk-kick'})]),
  K('dragon-wand','龙杖','light','把强化的双防拆给进攻｜只从敌正物防取一级做自身特攻；高特防敌仍可走物理',114,74,81,91,89,57,[
   M('dwa-head-a','龙首点影','special','light',58,23,100,'实伤降低目标特防一阶，方便随后用强光伤害。',{effect:S('spDefense',-1,'foe'),cue:'dw-top'}),
   M('dwa-send-a','根纹取势','status','light',0,10,100,'对手若有正物防，把一阶挪为自己一阶特攻。自身特攻满档不会白扣敌。',{effect:{kind:'stage-transfer',target:'foe',from:'defense',to:'spAttack'},cue:'dw-bottom'}),
   M('dwa-still-a','横纹回静','status','stone',0,10,100,'优先级 +2，本轮通用守势减半，将自己的负速度级数恢复到零。',{priority:2,effect:[G,{kind:'neutralize',stat:'speed',direction:'negative'}],cue:'dw-rack'}),
   M('dwa-wheel-a','双刻归旋','physical','stone',84,11,95,'较强的物理招；实伤降低对方物攻一阶。',{effect:S('attack',-1,'foe'),cue:'dw-sweep'})]),
  K('snake-wand','蛇杖','venom','清后排的毒火｜不回复HP、不能解睡眠，不触碰已经退场的备战者',114,70,78,88,90,59,[
   M('swa-feeler-a','折纹试声','physical','venom',57,23,100,'物攻命中把敌速度降一阶，留节奏给自己晚动。',{effect:S('speed',-1,'foe'),cue:'swand-tenon'}),
   M('swa-rest-a','静纹护席','status','venom',0,9,100,'只清存活且中毒或灼伤、体力比例最低的备战队友；无合格队友也会扣PP。',{effect:{kind:'bench-cleanse'},cue:'swand-still'}),
   M('swa-up-a','钩影起伏','special','venom',88,10,94,'特攻重招；实伤后55%几率让敌中毒两轮。',{effect:D('poison',2,55),cue:'swand-lift'}),
   M('swa-slow-a','借声缓罩','status','venom',0,10,100,'优先级 +1，本轮特攻直伤减至约45%，同时让敌人物攻降一阶。',{priority:1,effect:[P('special'),S('attack',-1,'foe')],cue:'swand-side'})]),
 ];
}
