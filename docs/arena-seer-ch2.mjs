// 10 authored extension kits. "cue" references only the same creature's signed V9 visual track.
export function chapterTwo({M,S,H,D,K}){
 const G={kind:'guard'}, C={kind:'counter'}, P={kind:'cleanse',permitted:['poison','burn']};
 return [
  K('blue-dragon','蓝电霸王龙','storm','双路充电｜用特殊招拆开物防；对手试探时充势、抢先收尾',111,86,74,95,73,77,[
   M('bd-pivot','贴壁叩电','special','storm',48,22,100,'稳定特攻；命中让对手速度降一阶，为下一回合争先。',{effect:S('speed',-1,'foe'),cue:'bd-surface-chime'}),
   M('bd-align','静鳞聚极','status','storm',0,9,100,'自己的物攻、特攻各升一阶；换位会清除积攒的级数。',{effect:[S('attack',1),S('spAttack',1)],cue:'bd-still-pole'}),
   M('bd-wire','跃脊落雷','special','storm',103,5,86,'低PP的高威力特攻。蓄势成功时是主要爆发。',{cue:'bd-thunder-hop'}),
   M('bd-dash','翻鳞一闪','physical','storm',47,14,100,'优先级 +1 的物理招；可跨过仍比你快的普通招。',{priority:1,cue:'bd-reverse-current'})]),
  K('ghost-cat','幽冥灵猫','shade','先扰后切｜专压特攻，耐久薄，难以与重坦正面对耗',88,91,57,54,62,116,[
   M('cat-trace','灯侧擦地','physical','shade',38,24,100,'优先级 +2，威力不高。优先封住低体力目标的反手。',{priority:2,cue:'slip-lantern'}),
   M('cat-low','退灯潜影','status','shade',0,12,95,'使对手特攻降两阶；对纯物攻的对手没有压制效果。',{effect:S('spAttack',-2,'foe'),cue:'low-prowl'}),
   M('cat-cross','斜月双痕','physical','shade',69,17,97,'命中降低对手物防一阶，给后续两招撕开缺口。',{effect:S('defense',-1,'foe'),cue:'side-rake'}),
   M('cat-drift','坐影回爪','physical','shade',95,5,94,'比斜月双痕重，但会让自己的物防降一阶。',{effect:S('defense',-1),cue:'last-paw'})]),
  K('sea-flute','海魔笛','water','调频抢拍｜可压慢对手，也可花少量PP赌两次行动的休止',101,52,67,87,98,63,[
   M('flute-held','借潮息拍','status','water',0,10,100,'恢复自己最大体力的六分之一，特防升一阶。',{effect:[H(1/6),S('spDefense',1)],cue:'borrow-half'}),
   M('flute-fast','斜孔短声','special','water',40,25,100,'优先级 +1 的特攻；快，但威力不及长音。',{priority:1,cue:'slice-note'}),
   M('flute-sleep','潮底休节','status','water',0,5,72,'命中后使对手睡眠，接下来的两轮只要仍在场就不能出招（换上未睡者可绕开）。',{effect:D('sleep',2),cue:'tail-tone'}),
   M('flute-slow','叩潮慢拍','special','water',74,12,95,'命中把对手速度降一阶；对手换下时该速度变化消失。',{effect:S('speed',-1,'foe'),cue:'tap-flute'})]),
  K('mammoth','钻石猛犸','stone','牺牲先手换甲｜物防厚，能边推进边加固，怕持续特攻',138,93,108,58,60,37,[
   M('mammoth-impel','叠晶探步','physical','stone',62,20,100,'命中后抬高自己的物防一阶。先被击倒时不会生效。',{effect:S('defense',1),cue:'front-step'}),
   M('mammoth-slabs','合板立面','status','stone',0,9,100,'自己的物防升两阶，速度降一阶；用先手换持续抗打。',{effect:[S('defense',2),S('speed',-1)],cue:'facet-still'}),
   M('mammoth-road','叠晶冲阶','physical','stone',98,6,91,'重物攻；命中让对手物防降一阶。',{effect:S('defense',-1,'foe'),cue:'facet-drive'}),
   M('mammoth-murmur','碎晶回鸣','special','light',56,17,100,'错开晶肩发出特殊震鸣，面对叠物防的对手有备用打法。',{cue:'grind-facet'})]),
  K('evil-phoenix','邪火凤凰','flame','纵火爆发｜能抬高特攻，但让自己更怕反手的特殊招',99,67,63,109,65,77,[
   M('ember-pierce','赤羽擦云','special','flame',56,22,100,'命中后40%几率灼伤对手，持续四个轮末。',{effect:D('burn',4,40),cue:'ember-feather'}),
   M('ember-aerial','扇烬续形','status','flame',0,8,100,'自己的特攻升两阶，特防降一阶。对方准备重特攻时慎用。',{effect:[S('spAttack',2),S('spDefense',-1)],cue:'fan-cinders'}),
   M('ember-arc','离巢灼弧','special','flame',109,5,83,'高威力、低命中；对方退场前可用赤羽收尾省PP。',{cue:'flare-arc'}),
   M('ember-fold','抱翎避焰','status','flame',0,14,100,'优先级 +2，挡掉本轮一半直接伤害；已经附着的灼伤不会被挡住。',{priority:2,effect:G,cue:'wing-veil'})]),
  K('death-spider','死亡蛛皇','venom','铺网腐蚀｜先布四轮毒，再靠降速和吸血维持场面',119,75,86,81,77,57,[
   M('dsp-return','横绳倒拽','physical','venom',57,19,100,'命中后降低对手速度一阶，换下后复原。',{effect:S('speed',-1,'foe'),cue:'d-drag-cord'}),
   M('dsp-net','沉蛛布络','status','venom',0,7,91,'不直接伤害；可使对手中毒，之后四个轮末每次损失最大体力约九分之一。',{effect:D('poison',4),cue:'d-plant-cord'}),
   M('dsp-pin','盘丝收锚','status','venom',0,12,100,'自己的物防升一阶，并使对手物攻降一阶。',{effect:[S('defense',1),S('attack',-1,'foe')],cue:'d-root-web'}),
   M('dsp-drain','网腹回饮','special','venom',76,8,94,'命中且有实际伤害才回复自己最大体力的八分之一。',{effect:H(.125),cue:'d-web-peck'})]),
  K('begonia','九心海棠','wood','净化续航｜用有限的疗愈次数抗毒火，取胜仍靠伤害和换位',128,44,68,82,104,52,[
   M('beg-clear','两瓣扫尘','status','wood',0,6,100,'清掉自己的中毒或灼伤，并恢复最大体力的五分之一；睡着时不能发动。',{effect:[P,H(.2)],cue:'against-branch'}),
   M('beg-shield','蕊下积凉','status','wood',0,10,100,'自己物防、特防各升一阶，给后面的疗愈争取空间。',{effect:[S('defense',1),S('spDefense',1)],cue:'collect-hurt'}),
   M('beg-mend','旧枝再开','status','wood',0,4,100,'恢复自己最大体力的五分之二；低体力再用更划算。',{effect:H(.4),cue:'reopen-flower'}),
   M('beg-shed','九芯散露','special','wood',88,18,98,'这组唯一的攻击招。防守一味拖延会先耗完疗愈PP。',{cue:'scatter-stamen'})]),
  K('bone-dragon','骨龙','shade','压低两路火力｜双防均衡，低速；靠重置换位制造机会',124,76,82,86,85,43,[
   M('bdr-fall','拱尾压影','special','shade',93,7,90,'高威力特攻；命中降低对手特防一阶。',{effect:S('spDefense',-1,'foe'),cue:'b-break-lintel'}),
   M('bdr-rib','交肋驻廊','status','shade',0,10,100,'优先级 +1，守当前回合的直接伤害，同时让自己特防升一阶。',{priority:1,effect:[G,S('spDefense',1)],cue:'b-build-arch'}),
   M('bdr-muffle','窄廊压声','status','shade',0,10,93,'降低对手物攻和特攻各一阶；对手换下时会清除。',{effect:[S('attack',-1,'foe'),S('spAttack',-1,'foe')],cue:'b-press-arch'}),
   M('bdr-ram','脊节顿音','physical','shade',63,26,100,'命中可靠的物攻，可避开特防叠起来的对手。',{cue:'b-spine-tap'})]),
  K('swift','尖尾雨燕','wind','快飞避战｜越过先制抢残血，遇到高物防尽早转特攻',86,79,55,83,60,123,[
   M('swift-skim','燕尾擦流','physical','wind',35,28,100,'优先级 +2；低威力，留给已经受伤的对手。',{priority:2,cue:'ra-left'}),
   M('swift-turn','右云侧切','special','wind',59,20,100,'特攻命中降低对手物攻一阶，压住较慢的物攻手。',{effect:S('attack',-1,'foe'),cue:'ra-right'}),
   M('swift-slip','越隘穿岚','special','wind',93,5,88,'特攻高威力；用光后仍可用右云侧切。',{cue:'ra-slit'}),
   M('swift-tuck','缩翼借风','status','wind',0,9,100,'自己速度升两阶，并恢复最大体力的八分之一。',{effect:[S('speed',2),H(.125)],cue:'ra-tuck'})]),
  K('sausage','香肠','plain','备粮韧性｜自己调养；选择补体力，或强身后打一记慢击',122,84,76,54,91,49,[
   M('ration-small','切片养身','status','plain',0,12,100,'恢复最大体力的五分之一，同时让自己物防升一阶。',{effect:[H(.2),S('defense',1)],cue:'pack-slices'}),
   M('ration-heavy','热口满尝','status','plain',0,5,100,'恢复最大体力的三分之一并让自己物攻升一阶；低PP，不能当无限道具。',{effect:[H(1/3),S('attack',1)],cue:'second-helping'}),
   M('ration-kit','扎盒压步','physical','plain',107,6,93,'优先级 −1，出手慢但威力高；被提前击倒不会扣PP。',{priority:-1,cue:'skewer-box'}),
   M('ration-steam','熏汽扑面','special','flame',54,22,100,'稳定的特殊招；命中降低对手特攻一阶。',{effect:S('spAttack',-1,'foe'),cue:'steam-bite'})]),
 ];
}
