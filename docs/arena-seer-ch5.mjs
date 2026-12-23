// Fifth group: original individual kits around changes of stance, whether to accept a hit,
// and choices that separate bypassing a specialized screen from bypassing ordinary guard.
export function chapterFive({M,S,H,D,K}){
 const G={kind:'guard'};
 const P=category=>({kind:'category-screen',category});
 const W=(...statuses)=>({kind:'status-screen',statuses});
 const X=(from,to)=>({kind:'exchange-stage',from,to});
 const C={kind:'cleanse',permitted:['poison','burn']};
 const R=fraction=>({kind:'hit-recoil',fraction});
 const B=(factor,when,extra={})=>({factor,when,...extra});
 return [
  K('jade-snake','碧磷蛇','venom','浅毒控换｜不把中毒当成伤害加成，靠撤毒、转甲和应对不同类别',105,79,65,91,78,83,[
   M('js-taste','短鳞试息','special','venom',58,21,97,'实伤命中后65%几率使目标中毒两轮。毒较短，用以打开后续时机。',{effect:D('poison',2,65),cue:'taste-the-draft'}),
   M('js-fold','低颈换壳','status','venom',0,10,100,'互换自己的物防与特防级数，不换面板数值；若两项原档相同则无变化。',{effect:X('defense','spDefense'),cue:'fold-neck'}),
   M('js-rinse','解剂回脉','status','venom',0,7,100,'清除自己中毒或灼伤，另使特防升一阶；被睡眠挡住时不能发动。',{effect:[C,S('spDefense',1)],cue:'clear-dose'}),
   M('js-swing','拧尾过坎','physical','venom',84,11,95,'较重物攻，命中压低对手物攻一阶。适合保住身体一侧薄的防御。',{effect:S('attack',-1,'foe'),cue:'circuit-tail'})]),
  K('manta','魔鬼鱼','water','贴流换轴｜抽走对手速度后在先手与迟到截流之间切换',113,71,74,91,86,76,[
   M('mr-glide','软翼落潮','special','water',59,23,100,'稳定特殊攻；命中降对手速度一阶。',{effect:S('speed',-1,'foe'),cue:'manta-glide'}),
   M('mr-rise','挑流先越','physical','water',42,20,100,'优先级 +2、较轻物攻；用于截住快于你的低血对手。',{priority:2,cue:'manta-rise'}),
   M('mr-kite','阔鳍换屏','status','water',0,11,100,'先让自己速度升一阶，再交换速度与物防级数，将快拍过渡成守势。',{effect:[S('speed',1),X('speed','defense')],cue:'manta-shadow'}),
   M('mr-reach','两鳍截流','special','water',78,9,95,'优先级 −1；若对手本轮早于你实际使用了特殊招，威力乘1.4；换人或用药不能触发。',{priority:-1,bonus:B(1.4,'foe-used',{category:'special'}),cue:'manta-double'})]),
  K('thorn','赤炎荆棘','wood','短势催火｜新灼伤与反伤重梗是两条路线，硬撞自己也会掉血',108,80,76,91,71,72,[
   M('th-hook-a','钩梢牵步','physical','wood',54,24,100,'命中降低对手速度一阶；用于延缓先手而不改自己防御。',{effect:S('speed',-1,'foe'),cue:'thorn-hook'}),
   M('th-ember-a','沿刺送烬','special','flame',59,16,96,'实伤命中后55%几率给目标3轮灼伤。',{effect:D('burn',3,55),cue:'thorn-spark'}),
   M('th-wreath-a','倒荆编雾','status','wood',0,11,100,'优先级 +2，本回合物攻直伤减至约45%，并使自己特攻升一阶。',{priority:2,effect:[P('physical'),S('spAttack',1)],cue:'thorn-wreath'}),
   M('th-crack-a','折梗砸隙','physical','wood',110,7,93,'重物攻；实伤后自己损失最大体力的十分之一，打倒对手也结算。',{effect:R(.1),cue:'thorn-cane'})]),
  K('white-drake','白甲地龙','stone','破偏盾｜以物防立片，可穿指定类别的屏障，却不能穿普通守势',133,93,100,61,67,41,[
   M('wd-brace-a','立片迎岩','status','stone',0,10,100,'自己的物防升两阶、特防降一阶；用壳的厚面交换耐久。',{effect:[S('defense',2),S('spDefense',-1)],cue:'wd-ridge'}),
   M('wd-cut-a','低脊越障','physical','stone',72,17,96,'无视专门挡物攻的类别屏障，仍会被通用守势减伤。',{pierceScreen:true,cue:'wd-rake'}),
   M('wd-tilt-a','换甲拆力','status','stone',0,9,100,'交换自己的物防与特防级数，用换甲把累积的厚度朝向另一侧。',{effect:X('defense','spDefense'),cue:'wd-pivot'}),
   M('wd-heavy-a','拱甲渡石','physical','stone',97,7,91,'优先级 −1；实伤命中才降低对手速度一阶。',{priority:-1,effect:S('speed',-1,'foe'),cue:'wd-shove'})]),
  K('dark-turtle','玄龟','water','挨一下再顶浪｜承受直伤会提高反顶的面板威力，面对蓄势时不额外增幅',141,81,93,70,86,29,[
   M('dt-scout','探颈细波','special','water',57,25,100,'用特攻打出稳定伤害，保留重物攻PP。',{cue:'dt-head'}),
   M('dt-shell-a','斜壳存力','status','stone',0,11,100,'优先级 +2，当前轮直接伤害减半，并自升一阶特防。',{priority:2,effect:[G,S('spDefense',1)],cue:'dt-shell'}),
   M('dt-stand-a','顶浪借潮','physical','water',71,9,94,'优先级 −1；本轮先承受常规招式的实际直伤则威力乘1.45；毒、火扣血不算。',{priority:-1,bonus:B(1.45,'received-hit'),cue:'dt-push'}),
   M('dt-river-a','止步慢涌','status','water',0,8,100,'自回复最大体力四分之一、物攻升一阶；无法在同回合用壳挡对手。',{effect:[H(.25),S('attack',1)],cue:'dt-river'})]),
  K('swan','天鹅','wind','撤羽做队伍后手｜速度强化可换特防，状态守势只防毒与睡眠',96,63,58,88,85,100,[
   M('swan-neck-a','垂颈搅波','special','water',61,22,100,'命中把对手物攻降低一阶，适合在换羽前稳住场面。',{effect:S('attack',-1,'foe'),cue:'sw-neck'}),
   M('swan-paddle-a','踏水抢浅','physical','wind',45,20,100,'优先级 +1，实伤命中让自己速度升一阶。',{priority:1,effect:S('speed',1),cue:'sw-paddle'}),
   M('swan-sweep-a','展翼改拍','status','wind',0,10,100,'交换自己的速度和特防级数，将此前积累的速度用来扛特攻。',{effect:X('speed','spDefense'),cue:'sw-crescent'}),
   M('swan-feather-a','轻翎护眠','status','wind',0,10,100,'优先级 +2，只阻本轮新上的中毒或睡眠，并回复最大体力六分之一。',{priority:2,effect:[W('poison','sleep'),H(1/6)],cue:'sw-fringe'})]),
  K('dream','残梦','shade','借对手空档｜等其真的用属性再加重梦劈，先睡再掩护也可，但两者不重复',101,58,73,96,83,74,[
   M('dr-drop-a','拾镜掠光','special','shade',59,24,100,'普通特殊攻；实伤命中降低对手特防一阶。',{effect:S('spDefense',-1,'foe'),cue:'dream-drop'}),
   M('dr-fold-a','合镜静帷','status','shade',0,6,77,'让目标睡眠两轮，从下一轮在场时才跳过出招。',{effect:D('sleep',2),cue:'dream-fold'}),
   M('dr-flip-a','翻页覆像','special','shade',75,9,93,'优先级 −2；若对手本轮较早确实用过属性招，威力乘1.5。它睡过头没出招不算。',{priority:-2,bonus:B(1.5,'foe-used',{category:'status'}),cue:'dream-flip'}),
   M('dr-seam-a','缝镜压帘','status','shade',0,10,100,'自己的特防升一阶，同时把敌方特攻压低一阶。',{effect:[S('spDefense',1),S('spAttack',-1,'foe')],cue:'dream-return'})]),
  K('etched-rod','龙纹棍','light','换纹换攻击类｜把物攻增益翻到特攻，不复制、不额外加一遍',109,88,79,83,69,67,[
   M('rod-etch-a','回纹描径','physical','light',60,22,100,'实伤命中后物攻升一阶。可续作物攻，也可转纹给特攻。',{effect:S('attack',1),cue:'rod-etch'}),
   M('rod-tilt-a','抵座翻纹','status','light',0,12,100,'交换自己的物攻、特攻级数；无论原级数正负都原样交换。',{effect:X('attack','spAttack'),cue:'rod-groove'}),
   M('rod-jolt-a','暗纹震照','special','light',89,8,94,'特攻重招，面对高物防时留着。',{cue:'rod-jolt'}),
   M('rod-loop-a','合纹藏劲','status','light',0,9,100,'优先级 +2，当前轮特攻直伤降到约45%；把自己的物防抬一阶。',{priority:2,effect:[P('special'),S('defense',1)],cue:'rod-seal'})]),
  K('star-furnace','天星炉','flame','闭口蓄炉｜先抬特防再加热，重火依赖自己的特防正级数',118,67,77,96,85,51,[
   M('sf-pull-a','屈柄送风','physical','plain',54,25,100,'平稳轻物攻，命中让对手速度下降一阶。',{effect:S('speed',-1,'foe'),cue:'sf-bellows'}),
   M('sf-coal-a','扣盖蓄炭','status','flame',0,10,100,'自身特防升两阶，速度降一阶；是否开炉要看能不能接住对手的先手。',{effect:[S('spDefense',2),S('speed',-1)],cue:'sf-coal'}),
   M('sf-cast-a','冷匣保温','status','stone',0,9,100,'把自身物防提高一阶，兼回复最大体力五分之一；不增加特攻。',{effect:[S('defense',1),H(.2)],cue:'sf-cast'}),
   M('sf-draft-a','推盖长焰','special','flame',74,10,93,'如果自己的特防级数为正，威力乘1.45。特防被抹掉则按平常威力。',{bonus:B(1.45,'self-stage',{stat:'spDefense'}),cue:'sf-draft'})]),
  K('fire-unicorn','独角火暴龙','flame','诱过物攻再起身｜真正观察到对方已物理出招才为挑脊加成，误判时改快步',112,103,78,78,63,78,[
   M('fu-tail-a','量尾一线','physical','flame',50,24,100,'优先级 +1 的稳妥物攻；实伤降低敌方速度一阶。',{priority:1,effect:S('speed',-1,'foe'),cue:'fu-tailline'}),
   M('fu-set-a','定线短立','status','stone',0,10,100,'本回合物理直伤降到约45%，并把自己的物攻抬一阶。优先级 +2。',{priority:2,effect:[P('physical'),S('attack',1)],cue:'fu-horn-fix'}),
   M('fu-lift-a','挑脊后至','physical','flame',83,8,93,'优先级 −2；敌方本轮实际已用物理招才使威力乘1.4，未用不算。',{priority:-2,bonus:B(1.4,'foe-used',{category:'physical'}),cue:'fu-lift-rim'}),
   M('fu-swerve-a','斜步散烬','special','flame',62,16,95,'实伤后50%几率让对手灼伤两轮，是不按物攻结算的备用。',{effect:D('burn',2,50),cue:'fu-shunt-fire'})]),
  K('flame-lion','烈焰雄狮','flame','独留半步｜不靠灼伤也能面压，清自灼同时抬速；重扑以物防作代价',118,101,76,78,67,75,[
   M('lion-rake-a','鬃侧短扑','physical','flame',56,23,100,'先手级数 +1 的物攻，留来收低体力目标。',{priority:1,cue:'fl-lion-rake'}),
   M('lion-shake-a','甩鬃清烬','status','flame',0,8,100,'清掉自己的灼伤（不会解毒），再抬速度一阶。带毒时也只会抬速度，不会强行解除。',{effect:[{kind:'cleanse',permitted:['burn']},S('speed',1)],cue:'fl-lion-shake'}),
   M('lion-shoulder-a','压肩破罩','physical','flame',104,7,90,'实伤命中后自己的物防降一阶：重扑后注意对方物攻反击。',{effect:S('defense',-1),cue:'fl-lion-shoulder'}),
   M('lion-sweep-a','鬃火横旋','special','flame',69,16,96,'特殊备用；实伤命中降低对方特防一阶，帮自己后续横旋。',{effect:S('spDefense',-1,'foe'),cue:'fl-lion-sweep'})]),
  K('fire-dragon','火龙','flame','吐息过热｜重吐伤己，散热可把已有的特攻强化转作特防但不复制',119,79,73,103,72,61,[
   M('fd-tail-a','地尾温痕','physical','flame',57,24,100,'普通物攻。实伤命中后35%几率使敌灼伤三轮。',{effect:D('burn',3,35),cue:'fd-tail-tint'}),
   M('fd-build-a','拱脊升温','status','flame',0,10,100,'自身特攻升两阶，物防降一阶。对面准备快物攻时应当谨慎。',{effect:[S('spAttack',2),S('defense',-1)],cue:'fd-push-plume'}),
   M('fd-vent-a','低颈退热','status','flame',0,10,100,'交换自身特攻与特防两项级数，同时恢复最大体力八分之一。不会保留两份同样的正级数。',{effect:[X('spAttack','spDefense'),H(.125)],cue:'fd-vent-neck'}),
   M('fd-burn-a','展脊远焰','special','flame',108,7,92,'实伤命中后自身损失最大体力的九分之一，打倒目标也会付出代价。',{effect:R(1/9),cue:'fd-longflare'})]),
  K('sea-dragon','海龙','water','用浪救备战｜需要先击中才给后排少量治疗；纯防守部位自己在前扛',123,86,83,90,86,58,[
   M('sd-swell-a','拱背起潮','physical','water',60,22,100,'命中降低敌人物攻一阶，适合先压物攻梁。',{effect:S('attack',-1,'foe'),cue:'s-dragon-surge'}),
   M('sd-aid-a','伏涡护行','special','water',67,11,95,'实伤才会治疗体力比例最低且受伤存活的备战队友，补它最大体力五分之一。不治自己，不复活。',{effect:{kind:'bench-heal',fraction:.2},cue:'s-dragon-trough'}),
   M('sd-rib-a','逆水侧盾','status','water',0,10,100,'优先级 +2，挡本轮一半直接伤害，把自身物防提高一阶。',{priority:2,effect:[G,S('defense',1)],cue:'s-dragon-tail'}),
   M('sd-roll-a','翻脊推澜','special','water',99,8,93,'低PP重特攻，实伤降低对方速度一阶；不附带后备治疗。',{effect:S('speed',-1,'foe'),cue:'s-dragon-column'})]),
  K('azure-bird','青鸾','wind','高飞穿偏屏｜能穿专门挡特攻的偏屏，物攻路线则把速度存成攻击',98,80,58,99,77,104,[
   M('az-crest-a','冠风试旋','special','wind',58,23,100,'常用特攻，实伤提高自己的速度一阶。',{effect:S('speed',1),cue:'azure-crest'}),
   M('az-bank-a','斜翼换锋','status','wind',0,11,100,'交换自己的速度、物攻现有级数。现有负级数也会照搬，不能当净化。',{effect:X('speed','attack'),cue:'azure-tilt'}),
   M('az-cross-a','交翼越幕','special','wind',81,10,94,'不受专门遮特殊攻的类别屏障影响；普通守势仍可挡。',{pierceScreen:true,cue:'azure-cross'}),
   M('az-sweep-a','巡风回镰','physical','wind',73,14,96,'物攻备用，命中压对手特攻一阶。',{effect:S('spAttack',-1,'foe'),cue:'azure-stream'})]),
  K('sky-vine','天青藤','wood','束快手、耗物招｜可清对方正速度，后出招只扣已经用过的物攻PP',119,75,83,78,79,62,[
   M('vine-feel-a','卷须攀刻','physical','wood',53,23,100,'稳定物攻，命中提高自身物防一阶。',{effect:S('defense',1),cue:'sv-finger'}),
   M('vine-fence-a','横须搭栅','status','wood',0,11,100,'抹掉对手的正速度级数，负级数留在原处；兼压低对手物攻一阶。',{effect:[{kind:'neutralize',direction:'positive',stat:'speed',target:'foe'},S('attack',-1,'foe')],cue:'sv-under'}),
   M('vine-flick-a','绷梢扣响','special','wood',77,9,95,'优先级 −2；有实伤且目标本轮先用过物理招，就额外再扣该招2 PP。',{priority:-2,effect:{kind:'pp-drain-last',target:'foe',amount:2,category:'physical'},cue:'sv-stop'}),
   M('vine-coast-a','翻藤隔雾','status','wood',0,10,100,'优先级 +2，只防本轮新中毒，同时回复最大体力六分之一。不治已中的毒。',{priority:2,effect:[W('poison'),H(1/6)],cue:'sv-drag'})]),
  K('fire-shadow','火影','shade','身着余火可变招｜选择护住肉身，或者带着灼伤换一次增幅，不抵消灼伤扣血',98,73,67,98,71,94,[
   M('shade-low-a','贴地慢烬','physical','shade',54,24,100,'实伤后45%几率让对手灼伤三轮。',{effect:D('burn',3,45),cue:'shadow-low'}),
   M('shade-rafter-a','上梁换帘','status','shade',0,10,100,'把特攻和速度的当前级数交换，可以把扰乱的速度负级数换过去，也会牺牲原有优势。',{effect:X('spAttack','speed'),cue:'shadow-rafter'}),
   M('shade-cross-a','逆帘带火','special','flame',79,9,93,'自身正被灼伤才让威力乘1.5；自身中毒不算，也不会因此解除灼伤。',{bonus:B(1.5,'self-ailment',{status:'burn'}),cue:'shadow-cross'}),
   M('shade-step-a','折步夺先','physical','shade',43,19,100,'优先级 +2 的轻攻，在对方残血时结束回合，不必带伤拖。',{priority:2,cue:'shadow-step'})]),
 ];
}
