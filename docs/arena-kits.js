'use strict';
(()=>{

const MAX_TURN=12, CAP=5;
const beats={wood:'water',water:'fire',fire:'wood'};
const hit=(base,type='physical',o={})=>({op:'hit',base,type,...o});
const flag=(id,rounds=1,side='self')=>({op:'flag',id,rounds,side});
const clear=(id,side='self')=>({op:'clear',id,side});
const ward=(physical,spirit,total)=>({op:'ward',physical,spirit,total});
const heal=(amount,o={})=>({op:'heal',amount,...o});
const soul=amount=>({op:'soul',amount});
const damp=amount=>({op:'damp',amount});
const cond=(test,yes,no=[])=>({op:'if',test,yes,no});
const has=(flag,side='self')=>({flag,side});
const chosen=tag=>({tag});
const move=(id,name,priority,note,ops,opts={})=>({id,name,priority,note,ops,cost:0,cooldown:0,tag:'strike',...opts});
const KITS={
 'blue-grass':{name:'蓝银草',identity:'把草种留在对手身上，等缠根带破绽；露膜只挡魂技。',element:'wood',hp:44,speed:3,moves:[
  move('tangling-seed','蔓种',0,'物攻6，伤到体力才会播种；种子持续到下轮结束。回灵1。',[hit(6),cond({lastHit:1},[flag('seed',1,'foe')]),soul(1)]),
  move('dew-film','回露膜',2,'本轮抵挡最多8点魂技；确实挡住后，回合末恢复至多3点体力。',[ward(0,8,8),flag('dew',0)],{cooldown:1,tag:'ward'}),
  move('coiling-roots','绞根',-1,'无种力量7，有种力量15并拔除种子；拔根的伤害无视前4点护盾。',[cond(has('seed','foe'),[hit(15,'spirit',{pierce:4}),clear('seed','foe')],[hit(7,'spirit')])],{cost:2,tag:'heavy'}),
  move('vine-pull','抽枝',1,'物攻7；截断尚未出手的蓄势时，回灵1并阻断下轮加成。',[hit(7),cond({unactedTag:'windup'},[flag('snagged',0,'foe'),soul(1)])],{uses:2})
 ]},
 'white-tiger':{name:'白虎',identity:'先手追猎，把对手的空档换成下一次跃扑；既怕伏盾也能用吼声压慢招。',element:'plain',hp:41,speed:5,moves:[
  move('trail-claw','寻迹爪',1,'物攻7；先于对手且真的打伤它时，取得下轮捕迹并额外回灵1。',[hit(7),soul(1),cond({lastHit:1,unacted:true},[flag('trail'),soul(1)])]),
  move('bellow','断势吼',2,'若对手还没打出重招，令该招每次打击的基础减6；其他情况打出3点。',[cond({unactedTag:'heavy'},[damp(6)],[hit(3)])],{uses:2,tag:'counter'}),
  move('hunt-pounce','追踪跃扑',0,'物攻9；消耗捕迹换成15。若撞上先架好的盾，仍会受盾阻挡。',[cond(has('trail'),[clear('trail'),hit(15)],[hit(9)])],{cost:2}),
  move('crouch','沉身换步',3,'回灵2；若敌人已预告普通或重击，本轮挡最多5点物攻。',[soul(2),cond({tag:['strike','heavy']},[ward(5,0,5)])],{cooldown:1,tag:'ward'})
 ]},
 'clear-hammer':{name:'昊天锤',identity:'先把来势卸进锤柄；蓄势后慢招砸盾，没蓄势则有反震代价。',element:'plain',hp:47,speed:1,moves:[
  move('tap-weight','叩柄',0,'物攻7、回灵1；这招不需要重心和准备。',[hit(7),soul(1)]),
  move('ground-anvil','立砧',2,'架住最多8点物攻或4点魂技、回灵2；重心可留到下两轮。',[ward(8,4,8),flag('weight',2),soul(2)],{cooldown:1,tag:'windup'}),
  move('break-brace','崩棱',-2,'物攻12；有重心则改为22、无视前6点护盾；无重心会自损3。',[cond(has('weight'),[clear('weight'),hit(22,'physical',{pierce:6})],[hit(12),heal(-3)])],{cost:3,uses:3,tag:'heavy'}),
  move('reverse-core','震步',-1,'若本轮已经受到打击，将实际失去的体力折成额外物攻，最多加4。',[hit(5,'physical',{bonus:'taken',cap:4})],{cost:1})
 ]},
 'seven-tower':{name:'七宝琉璃塔',identity:'接住真实伤害才攒塔光；弱场合先用照尘，塔光可以拿来回血或穿盾。',element:'plain',hp:43,speed:2,moves:[
  move('shine-dust','照尘',0,'无属性魂技7，回灵1。',[hit(7,'spirit'),soul(1)]),
  move('hold-light','承光',2,'同轮挡6物攻/9魂技；实际挡住至少4才获得一枚塔光，留两轮。',[ward(6,9,9),flag('prism',0)],{cooldown:1,tag:'ward'}),
  move('join-glass','合琉',1,'消耗塔光恢复7，否则仅恢复2；不造成伤害。',[cond(has('light'),[clear('light'),heal(7)],[heal(2)])],{cost:1,uses:2,tag:'mend'}),
  move('refract','折辉',0,'魂技基础8；有塔光改为14并无视前5点盾。',[cond(has('light'),[clear('light'),hit(14,'spirit',{pierce:5})],[hit(8,'spirit')])],{cost:2})
 ]},
 'soft-rabbit':{name:'柔骨兔',identity:'夺得回弹后连打两段，共用一层盾而不是连挡两次；擅长在对手硬直时离地。',element:'plain',hp:39,speed:6,moves:[
  move('heel-tip','点踵',1,'轻快物攻6、回灵1。',[hit(6),soul(1)]),
  move('vault','留影翻',3,'本轮第一次受物攻可挡最多8点，获得下一轮回弹。',[ward(8,0,8),flag('spring',1)],{cooldown:1,tag:'ward'}),
  move('double-step','双踏',-1,'先打7；若有回弹，消耗回弹再打8。同一层盾按实际抵挡量递减。',[hit(7),cond(has('spring'),[clear('spring'),hit(8)])],{cost:2,tag:'heavy'}),
  move('overhead-flick','落点换边',2,'若对手蓄势，本轮不阻断它，换得两点魂力和下轮回弹；否则物攻5。',[cond(chosen('windup'),[soul(2),flag('spring',1)],[hit(5)])],{uses:2,tag:'tempo'})
 ]},
 'evil-phoenix':{name:'邪火凤凰',identity:'羽灰只在有限两轮续伤，激羽可以提前引爆；冲刺会反噬自己，不适合只选最大威力。',element:'fire',hp:40,speed:4,moves:[
  move('ember-feather','撒焰翎',0,'火魂技5；穿盾伤体力才留羽灰。羽灰在本轮和下轮末各掉2，不叠加。回灵1。',[hit(5,'spirit'),cond({lastHit:1},[flag('cinder',1,'foe')]),soul(1)]),
  move('fan-cinders','激羽',1,'实体羽刃物攻8；若对方身上有羽灰，清空羽灰，把本次物攻提高到14。',[cond(has('cinder','foe'),[clear('cinder','foe'),hit(14)],[hit(8)])],{cost:2}),
  move('wing-veil','烬翼',3,'展开翼膜挡7点魂技，回灵2；挡不到对应伤害也会花一回合。',[ward(0,7,7),soul(2)],{cooldown:1,tag:'ward'}),
  move('flare-arc','焚弧',-1,'火魂技18，余温自损3。慢于大部分攻击。',[hit(18,'spirit'),heal(-3)],{cost:3,uses:2,tag:'heavy'})
 ]}
};

const change=(meter,delta)=>({op:'meter',meter,delta});
const collect=(meter,max)=>({op:'remember',meter,max});
const repair=(meter,limit)=>({op:'recover-meter',meter,limit});
const anim=(cue)=>({op:'footwork',cue});
const meterAt=(meter,atLeast)=>({meter,atLeast});
const moved={acted:true};
const CHAPTER2_FLAGS={...{"aftertaste":"余滋","lowLamp":"底灯","highLamp":"上灯","wingOath":"翼誓","goldPollen":"花粉","ghostDouble":"重影","phaseSlip":"错相","spearEye":"枪眼","shadowLow":"低影","shadowHigh":"高影","thornBurr":"倒刺","outerBlade":"外刃","spearPeg":"矛标","falseSkin":"虚蜕","kilnCoat":"熔壳","bowWind":"读风","spearCurve":"曲线","sugarCoat":"甜衣","boardMid":"中棋","boardEdge":"角棋","te-wire":"引雷线","sh-coiled":"卷尾","ma-draft":"贴流","gc-lock":"守住金脊","az-gyre":"环流","az-bank":"斜翼","bp-bloat":"鼓囊","bl-mark":"留斑","fk-lift":"暖升","wd-ridge":"立片","dt-foot":"足位","sw-turn":"回旋","by-curtain":"影幕","sv-loop":"藤结","dw-top":"上刻","dw-low":"下刻","snw-hook":"钩势","dr-page":"残页","gm-band":"色谱"},...{"a_snare":"牵足网","a_dry":"干气","a_dampJade":"湿气","a_boneArch":"骨梁架","a_illusion":"幻尾","a_airHigh":"高位","a_bearFoot":"稳脚","a_recoilStance":"后座","a_leftSwift":"左雨线","a_rightSwift":"右雨线","a_rhinoFront":"正甲位","a_rhinoSide":"侧甲位","a_grounded":"接电","a_turtleShell":"闭壳","a_ring":"响铃","a_lowFlame":"追焰","a_wristLift":"臂势","a_lowHide":"蛰伏","a_hornLine":"角线","a_floatShell":"浮膜","a_wolfLeft":"左听","a_wolfRight":"右听","a_triggerWire":"雷丝"},flank:'侧位',straightArc:'正锋',bentArc:'回锋',salve:'余香',beat:'借拍',facetSet:'立晶架'};
Object.assign(KITS,{
 'ghost-cat':{name:'幽冥灵猫',identity:'读到架盾与蓄势就切向侧后；侧位可换穿盾，错过窗口仍能晚落。',reference:'伏身切侧、短滑步、后爪收势',element:'plain',hp:42,speed:6,moves:[
  move('low-prowl','低伏探爪',0,'物攻7、回灵1；对手架盾时不找正面硬拼，额外取得侧位到下轮。',[anim('low-slide'),hit(7),soul(1),cond(chosen('ward'),[flag('flank',1)])]),
  move('slip-lantern','借影切侧',3,'预告架盾或蓄势时，取得到下轮的侧位并回灵2；否则只架最多6点物攻。',[anim('side-dash'),cond(chosen(['ward','windup']),[flag('flank',1),soul(2)],[ward(6,0,6)])],{tag:'tempo',cooldown:1}),
  move('side-rake','侧位裂影',0,'物攻9；消耗侧位令本击14、无视护盾前5点。',[anim('side-rake'),cond(has('flank'),[clear('flank'),hit(14,'physical',{pierce:5})],[hit(9)])],{cost:2}),
  move('last-paw','收步回爪',-2,'让敌手先动：它这轮没打伤你，回爪物攻12；真的打伤你就只走出物攻6。',[anim('land-behind'),cond({acted:true,takenAtMost:0},[hit(12)],[hit(6)])],{cost:1,uses:3})
 ]},
 'blue-empress':{name:'蓝银皇',identity:'慢养常驻根域，临危抽根挡魂或以根力穿壳。根域不是蓝银草的一轮敌方标记。',reference:'根丝铺地、抬藤护圈、收根合拢',element:'wood',hp:45,speed:3,meters:{grove:{name:'根域',max:3}},moves:[
  move('earth-threads','牵地',0,'物攻6、回灵1。若确实穿盾，根域+1（本战保留，最多3）。',[anim('ground-weave'),hit(6),soul(1),cond({lastHit:1},[change('grove',1)])]),
  move('low-grove','伏林引水',2,'本轮最多挡7点物攻（挡3点魂技）、回灵1；对手蓄势则趁空截水加2级根域。',[anim('folded-roots'),ward(7,3,7),soul(1),cond(chosen('windup'),[change('grove',2)])],{tag:'ward',cooldown:1}),
  move('river-collar','原根回护',3,'花1级根域改用16点魂盾；零根域只有5点魂盾。不恢复体力。',[anim('arched-canopy'),cond(meterAt('grove',1),[change('grove',-1),ward(0,16,16)],[ward(0,5,5)])],{cost:1,tag:'ward',cooldown:1}),
  move('old-forest','成林合势',-2,'藤魂技11；遇火改用物攻10，根丝从地底合围。用掉当前根域，结算时每级额外加4点实威力（最多12）。',[anim('roots-close'),cond({foeElement:'fire'},[hit(10,'physical',{fromMeter:{id:'grove',step:4,label:'根域'},pierce:2})],[hit(11,'spirit',{fromMeter:{id:'grove',step:4,label:'根域'},pierce:2})]),change('grove',-3)],{cost:2,tag:'heavy',uses:3})
 ]},
 'seven-sword':{name:'七杀剑',identity:'正锋和回锋两种剑路恰好相反，连续重复只有单弧，交替留双弧才能开匣。',reference:'水平亮刃、回手反弧、两圈合一',element:'plain',hp:43,speed:4,moves:[
  move('straight-cut','正锋绘弧',0,'物攻6、回灵1，留正锋到下两轮；已有回锋则本击物攻9。',[anim('straight-arc'),cond(has('bentArc'),[hit(9)],[hit(6)]),flag('straightArc',2),soul(1)]),
  move('return-cut','回锋画圈',1,'魂技5、回灵1，留回锋到下两轮；已有正锋则本击魂技8。',[anim('return-arc'),cond(has('straightArc'),[hit(8,'spirit')],[hit(5,'spirit')]),flag('bentArc',2),soul(1)]),
  move('sheathed-ridge','鞘沿挡线',2,'有正锋时只挡8物攻；没有时挡8魂技。挡法取决于上步，不是万能盾。',[anim('scabbard-set'),cond(has('straightArc'),[ward(8,0,8)],[ward(0,8,8)])],{tag:'ward',cooldown:1}),
  move('meet-arcs','两弧归匣',-1,'正锋+回锋齐全：物攻18并无视前4点护盾，消耗双弧；否则只是物攻8，不消耗剩弧。',[anim('paired-arc'),cond({all:[has('straightArc'),has('bentArc')]},[clear('straightArc'),clear('bentArc'),hit(18,'physical',{pierce:4})],[hit(8)])],{cost:2,tag:'heavy',uses:3})
 ]},
 'ice-phoenix':{name:'冰凤凰',identity:'霜量一回合不添就融，须在生霜、花霜护翎、结晶兑现之间取舍。不是邪火凤凰的续伤药。',reference:'贴地掠冰、冰翎包拢、陡然抖散薄雾',element:'water',hp:44,speed:4,meters:{frost:{name:'霜量',max:3,idleDecay:1}},moves:[
  move('hoarfrost-pin','霜针掠羽',0,'物攻7、回灵1；确实伤敌才添1级霜量。整轮不添霜，轮末自动融1级。',[anim('frost-glide'),hit(7),soul(1),cond({lastHit:1},[change('frost',1)])]),
  move('nest-wind','冷翎拢风',2,'挡最多8魂技/3物攻并回灵1；敌方架盾或蓄势时，没挨打也得1级霜。',[anim('ice-wings-fold'),ward(3,8,8),soul(1),cond(chosen(['windup','ward']),[change('frost',1)])],{tag:'ward',cooldown:1}),
  move('sheet-shear','薄冰斜划',1,'花1级霜提前打出12点物攻，否则只6点；优先级高于绝大多数重击。',[anim('ice-edge-skim'),cond(meterAt('frost',1),[change('frost',-1),hit(12)],[hit(6)])],{cost:1,uses:3}),
  move('whiteout','融霜跃坠',-1,'霜量达到2才花2级换成17点水魂技；不够则仅8点水魂技。',[anim('ice-wing-plunge'),cond(meterAt('frost',2),[change('frost',-2),hit(17,'spirit')],[hit(8,'spirit')])],{cost:2,tag:'heavy'})
 ]},
 'jade-snake':{name:'碧磷蛇',identity:'先读重招和蓄势提取蛇药，药可换疗伤或穿盾；用于克制迟发攻击，不是中毒掉血。',reference:'盘身抬首、错位偏头、沿地横移',element:'wood',hp:44,speed:3,meters:{serum:{name:'蛇药',max:2}},moves:[
  move('taste-the-draft','探鳞试息',0,'物攻7、回灵1。打伤正在架盾或蓄势的敌人时，攒1剂蛇药。',[anim('snake-head-sway'),hit(7),soul(1),cond({lastHit:1,tag:['ward','windup']},[change('serum',1)])]),
  move('fold-neck','错脉退颈',3,'预告重击才回缩：挡最多9魂技/4物攻、取1剂蛇药；其他回合只换回1魂力。',[anim('neck-coil'),cond(chosen('heavy'),[ward(4,9,9),change('serum',1)],[soul(1)])],{tag:'ward',cooldown:1}),
  move('clear-dose','回剂散逆',1,'花1剂蛇药恢复至多6点；无药只恢复至多2点。次数少，可省到逆克局。',[anim('quiet-neck-unwind'),cond(meterAt('serum',1),[change('serum',-1),heal(6)],[heal(2)])],{tag:'mend',cost:1,uses:2}),
  move('circuit-tail','回环压棱',-1,'物攻9；花1剂蛇药压至物攻14并无视前5点盾。不是持续毒伤。',[anim('tail-circuit'),cond(meterAt('serum',1),[change('serum',-1),hit(14,'physical',{pierce:5})],[hit(9)])],{cost:2,tag:'heavy'})
 ]},
 'begonia':{name:'九心海棠',identity:'仅回收上轮真实受伤入瓣盏，能疗回或用余香反击。伤害已挡就无从回收；不能反复收同一轮。',reference:'花瓣回收、余香抬高、轻落花钵',element:'wood',hp:47,speed:2,rememberDamage:true,meters:{petal:{name:'瓣盏',max:8}},moves:[
  move('scatter-stamen','散蕊短击',0,'物攻7、回灵1；上一轮确实回了血，余香可把本次提至14。',[anim('stamen-drift'),cond(has('salve'),[clear('salve'),hit(14)],[hit(7)]),soul(1)]),
  move('collect-hurt','拢上一轮',2,'把上轮未被盾挡掉的实际受伤记成瓣盏，最多8、不是加到旧存量；伴有4点魂盾，另回灵2。',[anim('petal-gather'),collect('petal',8),ward(0,4,4),soul(2)],{tag:'windup',cooldown:1}),
  move('reopen-flower','返苞疗息',2,'耗瓣盏恢复实际缺失体力，最多8；没受伤、没储量就不回血，不浪费瓣盏。实际回血才有下一轮余香。',[anim('petal-bloom'),repair('petal',8),cond({healedAtLeast:1},[flag('salve',1)])],{cost:1,uses:3,tag:'mend'}),
  move('against-branch','反枝留盏',-1,'花系魂技9；若瓣盏至少4，耗4借实枝改为物攻17并无视前4点盾。',[anim('arched-bough'),cond(meterAt('petal',4),[change('petal',-4),hit(17,'physical',{pierce:4})],[hit(9,'spirit')])],{cost:2,tag:'heavy'})
 ]},
 'sea-flute':{name:'海魔笛',identity:'借拍可以把同一记截音从慢招翻成先手。也能省下节拍给推潮，吃下出手晚的风险去换破盾。',reference:'抬笛吸息、一步切拍、尾音扩圈',element:'water',hp:43,speed:3,moves:[
  move('tap-flute','叩管第一折',0,'实体低音物攻7、回灵1。',[anim('flute-count-in'),hit(7),soul(1)]),
  move('borrow-half','留半拍',2,'回灵2、取得到下轮的借拍；对面比你快时，身体转边可多挡7点物攻或7点魂技。',[anim('half-beat-set'),soul(2),flag('beat',1),cond({fasterFoe:true},[ward(7,7,7)])],{tag:'tempo',cooldown:1}),
  move('slice-note','截音换拍',-1,'无借拍是优先−1的物攻7；有借拍会在战前变为优先+2、消耗借拍做物攻12并穿3盾。',[anim('flute-syncopate'),cond(has('beat'),[clear('beat'),hit(12,'physical',{pierce:3})],[hit(7)])],{priorityByFlag:{id:'beat',priority:2},cost:1}),
  move('tail-tone','尾音推潮',-2,'慢推为水魂技10；敌手已出招且存借拍时，耗拍把水魂技提到17并穿4盾。',[anim('flute-wave-release'),cond({all:[has('beat'),moved]},[clear('beat'),hit(17,'spirit',{pierce:4})],[hit(10,'spirit')])],{cost:2,tag:'heavy',uses:3})
 ]},
 'mammoth':{name:'钻石猛犸',identity:'只有晶架足足挡住一次伤害而且不漏血，才留下完好晶层；保层撞击或主动卸晶接盾。',reference:'低头稳足、肩甲转面、前蹄掉晶',element:'plain',hp:48,speed:1,meters:{facets:{name:'晶层',max:2,endGain:{flag:'facetSet',blockedAtLeast:4,takenAtMost:0,delta:1}}},moves:[
  move('front-step','沉足探距',0,'慢物攻7、回灵1，普通推进不储晶层。',[anim('plant-forefoot'),hit(7),soul(1)]),
  move('facet-still','立面晶架',3,'挡至11物攻或5魂技，同时回灵1；实际挡≥4且本轮没漏体力，轮末留下1层晶。',[anim('brace-armour-facet'),ward(11,5,11),flag('facetSet',0),soul(1)],{tag:'ward',cooldown:1}),
  move('grind-facet','卸晶护楔',2,'耗1层晶架出9点魂盾，否则只能挡4物攻；解决晶架漏魂技的问题。',[anim('turn-armour-facet'),cond(meterAt('facets',1),[change('facets',-1),ward(0,9,9)],[ward(4,0,4)])],{tag:'ward',cost:1,cooldown:1}),
  move('facet-drive','折面撞阶',-2,'慢物攻10，依据已有晶层每层额外+4并无视前3盾；若打出伤害才耗1层。',[anim('lower-shoulder-drive'),hit(10,'physical',{fromMeter:{id:'facets',step:4,label:'晶层'},pierce:3}),cond({lastHit:1},[change('facets',-1)])],{cost:2,tag:'heavy'})
 ]}
});

Object.assign(KITS,{

 'death-spider':{name:'死亡蛛皇',identity:'布网不能强压体力；留丝改写对手慢招的代价，随后选兑现还是维持网。',reference:'贴地架丝、横挑蛛腿、拖网压近',element:'plain',hp:46,speed:3,moves:[
  move('d-web-peck','贴伏点颚',0,'实体物攻8，回1魂力。本招不改网。',[anim('death-spider-low-tap'),hit(8),soul(1)]),
  move('d-plant-cord','结牵足网',1,'不伤害；给对手挂网至下两轮，遇已有架盾的意图时回2魂力，其他意图回1。',[anim('death-spider-cast-line'),flag('a_snare',2,'foe'),cond(chosen('ward'),[soul(2)],[soul(1)])],{tag:'windup',cooldown:1}),
  move('d-drag-cord','回拖暗丝',2,'若带网对手正要用重招，削去该次重招每段基础5，并扯掉网；否则只做物攻5。',[anim('death-spider-drag-line'),cond({all:[has('a_snare','foe'),{unactedTag:'heavy'}]},[damp(5),clear('a_snare','foe')],[hit(5)])],{cost:1,tag:'counter'}),
  move('d-root-web','八足压网',-1,'没有网物攻10；带网时消耗网变成物攻16、穿4点盾。',[anim('death-spider-web-fold'),cond(has('a_snare','foe'),[clear('a_snare','foe'),hit(16,'physical',{pierce:4})],[hit(10)])],{cost:2,tag:'heavy'})
 ]},
 'soul-spider':{name:'噬魂蛛皇',identity:'靠吞没正在汇集的魂屑囤量，屑可换魂力或催化近击；不铺网、不附毒。',reference:'抬颚引魂、聚屑回纳、单腿刺落',element:'plain',hp:46,speed:3,meters:{husk:{name:'魂屑',max:3}},moves:[
  move('s-shell-inscribe','背壳落纹',0,'魂技8、回1魂力。若实际未伤体力（撞盾），掠回1屑。',[anim('soul-spider-shell-engrave'),hit(8,'spirit'),soul(1),cond({not:{lastHit:1}},[change('husk',1)])]),
  move('s-cut-murmur','吞蓄回声',2,'对面正在无伤害蓄势时，攒2屑；其余时候短挡7魂技，不减对手进度。',[anim('soul-spider-murmur-draw'),cond(chosen('windup'),[change('husk',2)],[ward(0,7,7)])],{tag:'tempo',cooldown:1}),
  move('s-husk-bank','含屑换息',1,'用1屑回3魂力；无屑只回1魂力。在需要较长恢复时可省屑给下招。',[anim('soul-spider-husk-swallow'),cond(meterAt('husk',1),[change('husk',-1),soul(3)],[soul(1)])],{tag:'tempo',uses:3}),
  move('s-rend-silt','分屑戳脊',-1,'物攻10；已有2屑时耗2屑，第一击10物攻，第二击7魂技。共享一层盾，不会再次刷新对手护盾。',[anim('soul-spider-husk-rend'),cond(meterAt('husk',2),[change('husk',-2),hit(10),hit(7,'spirit')],[hit(10)])],{cost:2,tag:'heavy'})
 ]},
 'jade-emperor':{name:'碧磷蛇皇',identity:'湿药气护身，干药气切招，两气互斥。和碧磷蛇囤蛇药不是一个角色。',reference:'伏地药湿、扬鳞吹干、盘蛇甩颈',element:'wood',hp:50,speed:3,moves:[
  move('j-wet-ring','潮鳞换药',2,'清掉干气，留湿气到下两轮。挡10魂技并回1魂力。',[anim('jade-emperor-wet-coil'),clear('a_dry'),flag('a_dampJade',2),ward(0,10,10),soul(1)],{tag:'ward',cooldown:1}),
  move('j-dry-hiss','燥鸣摆药',0,'物攻7、回1魂力；清掉湿气，留干气到下轮。',[anim('jade-emperor-dry-shiver'),hit(7),clear('a_dampJade'),flag('a_dry',1),soul(1)]),
  move('j-anise-fang','转颈折牙',-1,'干气下:16物攻消耗干气；湿气下:12木魂技并挡不住的力化回2体力，消耗湿气；无气:8物攻。',[anim('jade-emperor-neck-turn'),cond(has('a_dry'),[clear('a_dry'),hit(16)],[cond(has('a_dampJade'),[clear('a_dampJade'),hit(12,'spirit'),cond({lastHit:1},[heal(2)])],[hit(8)])])],{cost:2,tag:'heavy'}),
  move('j-sweep-shed','抖鳞除尘',1,'对面摆盾时穿4盾并做物攻8；其余时候只做物攻6但多回1魂力。药气不变。',[anim('jade-emperor-scaled-sweep'),cond(chosen('ward'),[hit(8,'physical',{pierce:4})],[hit(6),soul(1)])],{uses:3})
 ]},
 'bone-dragon':{name:'骨龙',identity:'临时骨架不吸魂、不储珠；用架子托住魂技，或拆下骨梁打一记重击，只能选一。',reference:'立骨梁、脊骨併拢、拆下落地',element:'plain',hp:50,speed:1,moves:[
  move('b-spine-tap','椎节叩点',0,'物攻8，回1魂力；不耗骨架。',[anim('bone-dragon-spine-peck'),hit(8),soul(1)]),
  move('b-build-arch','折骨立架',2,'架子留至下两轮；本轮挡8物攻或3魂技，并回2魂力。',[anim('bone-dragon-arch-raise'),flag('a_boneArch',2),ward(8,3,8),soul(2)],{tag:'windup',cooldown:1}),
  move('b-press-arch','借骨梁遮息',3,'耗架子挡15魂技；无架子只挡4魂技。其间不会据此攒额外能量。',[anim('bone-dragon-arch-cover'),cond(has('a_boneArch'),[clear('a_boneArch'),ward(0,15,15)],[ward(0,4,4)])],{tag:'ward',cost:1,cooldown:1}),
  move('b-break-lintel','拆梁回砸',-2,'有架子耗架子做18物攻并固定穿5点盾；没架子做物攻9。',[anim('bone-dragon-lintel-slam'),cond(has('a_boneArch'),[clear('a_boneArch'),hit(18,'physical',{pierce:5})],[hit(9)])],{cost:2,tag:'heavy',uses:3})
 ]},
 'fox':{name:'妖狐',identity:'对面不出手时留下幻尾；回身靠幻尾改出招顺序而非制造随机失手。',reference:'慢眨留影、偏首诱敌、甩尾转身',element:'plain',hp:45,speed:5,moves:[
  move('f-flick-tuft','慢拂尾锋',0,'物攻8，回1魂力。如果对面意图架盾，在它忙时留至下轮的幻尾。',[anim('fox-slow-tail'),hit(8),soul(1),cond(chosen('ward'),[flag('a_illusion',1)])]),
  move('f-read-silence','卸眼入影',1,'对面蓄势时不打也不挡，只留幻尾并回2魂力；别的回合只能挡5点魂技。',[anim('fox-look-away'),cond(chosen('windup'),[flag('a_illusion',1),soul(2)],[ward(0,5,5)])],{tag:'tempo',cooldown:1}),
  move('f-return-mask','幻尾迎身',-2,'无幻尾时慢击，做物攻8。有幻尾时改优先+1、耗幻尾改魂技14。',[anim('fox-quick-return'),cond(has('a_illusion'),[clear('a_illusion'),hit(14,'spirit')],[hit(8)])],{priorityByFlag:{id:'a_illusion',priority:1},cost:2,uses:3}),
  move('f-clear-gaze','转目避势',3,'对重击做物盾4/魂盾9；若对面不重击，只让己方回1魂力。',[anim('fox-eye-turn'),cond(chosen('heavy'),[ward(4,9,9)],[soul(1)])],{tag:'ward',cooldown:1})
 ]},
 'luo':{name:'罗三炮',identity:'装两格腹气，有气才可靠；最后一口还能向地借弹，耗光后要重新鼓腹。',reference:'鼓腹跺地、后滚借弹、顶肩反冲',element:'plain',hp:49,speed:3,meters:{puff:{name:'腹气',max:2}},moves:[
  move('l-forehead','额角点地',0,'物攻7，回1魂力，不必花腹气。',[anim('luo-forehead-tap'),hit(7),soul(1)]),
  move('l-fill-belly','两口鼓气',1,'肚里加2格气，实际最多2；回1魂力。此招不伤害且不可连用。',[anim('luo-belly-fill'),change('puff',2),soul(1)],{tag:'windup',cooldown:1}),
  move('l-puff-bounce','向地回滚',3,'有气则花1格以挡8物攻/10魂技；空腹只向后滚，挡3点物攻。',[anim('luo-bounce'),cond(meterAt('puff',1),[change('puff',-1),ward(8,10,10)],[ward(3,0,3)])],{tag:'ward',cooldown:1}),
  move('l-shoulder-out','双响冲步',-1,'两格气时花2做魂技17；一格花1做魂技12；空腹只够物攻8。',[anim('luo-shoulder-delivery'),cond(meterAt('puff',2),[change('puff',-2),hit(17,'spirit')],[cond(meterAt('puff',1),[change('puff',-1),hit(12,'spirit')],[hit(8)])])],{cost:2,tag:'heavy'})
 ]},
 'four-eye':{name:'猫鹰',identity:'地上起飞慢，半空低掠快。保高位只能维持一轮，提前选俯落还是不冒险。',reference:'四目压视、蓬翼蹬地、斜翼落枝',element:'plain',hp:45,speed:5,moves:[
  move('o-pole-rake','枝头轻啄',0,'物攻7、回1魂力；若仍在高位则变魂技9并回1魂力，不立即失去高位。',[anim('owl-branch-peck'),cond(has('a_airHigh'),[hit(9,'spirit')],[hit(7)]),soul(1)]),
  move('o-broad-climb','垂翅抬高',1,'不上伤害，留高位至下一轮，回2魂力；上升中物盾只挡4。',[anim('owl-shallow-ascent'),flag('a_airHigh',1),ward(4,0,4),soul(2)],{tag:'windup',cooldown:1}),
  move('o-glide-down','收翅斜俯',-1,'无高位则物攻8、优先−1；高位则优先+2，消耗高位做14物攻并穿2盾。',[anim('owl-tilt-plunge'),cond(has('a_airHigh'),[clear('a_airHigh'),hit(14,'physical',{pierce:2})],[hit(8)])],{priorityByFlag:{id:'a_airHigh',priority:2},cost:2}),
  move('o-night-fold','落枝藏翅',2,'花掉高位并专挡9点魂技；没在高位时挡5点魂技，但多回1魂力。',[anim('owl-branch-land'),cond(has('a_airHigh'),[clear('a_airHigh'),ward(0,9,9)],[ward(0,5,5),soul(1)])],{tag:'ward',cooldown:1})
 ]},
 'bear':{name:'大力金刚熊',identity:'前脚留稳才承后坐，遇重招不是快打而是抵住脚；接下来把站桩或后座换成不同反压。',reference:'提肘沉肩、掌托厚实、脚印后压',element:'plain',hp:52,speed:1,moves:[
  move('k-pad-step','掌垫稳踏',0,'物攻8、回1魂力，留下稳脚到下轮。',[anim('iron-bear-tread'),hit(8),flag('a_bearFoot',1),soul(1)]),
  move('k-catch-brunt','架臂抱冲',3,'若对方意图重击，挡11物攻/12魂技；稳脚还在，则把稳脚换成下轮后座。其他时候只挡7物攻。',[anim('iron-bear-palm-catch'),cond(chosen('heavy'),[ward(11,12,12),cond(has('a_bearFoot'),[clear('a_bearFoot'),flag('a_recoilStance',1)])],[ward(7,0,7)])],{tag:'ward',cooldown:1}),
  move('k-push-back','重掌推回',-1,'正常物攻9；有后座则消耗它换17物攻，映出动作并不受对手随机命中影响。',[anim('iron-bear-upper-push'),cond(has('a_recoilStance'),[clear('a_recoilStance'),hit(17)],[hit(9)])],{cost:2,tag:'heavy'}),
  move('k-low-breath','抱根换气',1,'有稳脚则消耗它，回2魂力与至多4点体力；若脚没稳只能回1魂力。',[anim('iron-bear-root-crouch'),cond(has('a_bearFoot'),[clear('a_bearFoot'),soul(2),heal(4)],[soul(1)])],{uses:3,tag:'mend'})
 ]},

 'fire-dragon':{name:'火龙',identity:'热息强但热量不会自行散：在暖火和过热之间，决定重喷、冷却还是贴身打。',reference:'燃纹沿背扩展、短喷之后低颈散热、侧身压尾',element:'fire',hp:49,speed:3,meters:{heat:{name:'脊热',max:3}},moves:[
  move('fd-tail-tint','尾热扫地',0,'物攻8，回1魂力。尾扫不继续叠热。',[anim('fire-dragon-tail-tint'),hit(8),soul(1)]),
  move('fd-push-plume','推脊吐火',0,'低于过热时火魂技9并加1脊热、回1魂力；已有3热就烫回去，只用物攻5、不回灵。',[anim('fire-dragon-plume-raise'),cond(meterAt('heat',3),[hit(5)],[hit(9,'spirit'),change('heat',1),soul(1)])]),
  move('fd-vent-neck','低颈散热',2,'至少2热时散2热、挡12魂技并回1魂力；不够则散1热且只挡6魂技。',[anim('fire-dragon-neck-vent'),cond(meterAt('heat',2),[change('heat',-2),ward(0,12,12),soul(1)],[change('heat',-1),ward(0,6,6)])],{tag:'ward',cooldown:1}),
  move('fd-longflare','展脊长焰',-2,'热量恰为2才能散1热打火魂技18；热量0–1或满热3时都只做物攻10。',[anim('fire-dragon-spine-flare'),cond({all:[meterAt('heat',2),{not:meterAt('heat',3)}]},[change('heat',-1),hit(18,'spirit')],[hit(10)])],{cost:2,tag:'heavy',uses:3})
 ]},
 'swift':{name:'尖尾雨燕',identity:'折返左右才能带劲，同向连飞只会白费；方向与安全位可由一步收翎重置。',reference:'左右两侧掠过、尖尾拧身、收成细线',element:'plain',hp:44,speed:6,moves:[
  move('ra-left','左雨线',1,'物攻6并回1魂力；上次走右时清右线，折返变物攻10；新左线保留到下轮。',[anim('swift-bank-left'),cond(has('a_rightSwift'),[hit(10)],[hit(6)]),clear('a_rightSwift'),flag('a_leftSwift',1),soul(1)]),
  move('ra-right','右雨线',1,'物攻6并回1魂力；上次走左时清左线，折返变物攻10；新右线保留到下轮。',[anim('swift-bank-right'),cond(has('a_leftSwift'),[hit(10)],[hit(6)]),clear('a_leftSwift'),flag('a_rightSwift',1),soul(1)]),
  move('ra-tuck','急收尾羽',3,'收掉刚才的左右线，并挡最多8物攻/5魂技；拖慢一拍，下一步不再有折返劲。',[anim('swift-close-tail'),clear('a_leftSwift'),clear('a_rightSwift'),ward(8,5,8)],{tag:'ward',cooldown:1}),
  move('ra-slit','斜切雨门',0,'还有任一侧线时，消耗它换14魂技，固定穿3盾；没有侧线则物攻8。',[anim('swift-slit-rain'),cond({aAny:[has('a_leftSwift'),has('a_rightSwift')]},[clear('a_leftSwift'),clear('a_rightSwift'),hit(14,'spirit',{pierce:3})],[hit(8)])],{cost:2,uses:3})
 ]},
 'rhino':{name:'板甲巨犀',identity:'顶和让是两套板甲角度，撞阶会用掉适合的角度；与猛犸储存晶层不同。',reference:'朝向正面厚板和偏置肩板、转面后冲步',element:'plain',hp:51,speed:2,moves:[
  move('rh-ensquare','正举额甲',2,'朝正位，清侧位，挡10物攻并回1魂力。正位保留两轮。',[anim('plate-rhino-away-square'),flag('a_rhinoFront',2),clear('a_rhinoSide'),ward(10,0,10),soul(1)],{tag:'ward',cooldown:1}),
  move('rh-skirt','侧让肩甲',2,'走侧位、清正位，挡10魂技并回1魂力。侧位保留两轮。',[anim('plate-rhino-side-shift'),flag('a_rhinoSide',2),clear('a_rhinoFront'),ward(0,10,10),soul(1)],{tag:'ward',cooldown:1}),
  move('rh-square-run','正肩撞步',0,'有正位则消耗它做13物攻；没正位只做8物攻。都回1魂力。',[anim('plate-rhino-point-step'),cond(has('a_rhinoFront'),[clear('a_rhinoFront'),hit(13)],[hit(8)]),soul(1)]),
  move('rh-edge-run','肩沿压步',-1,'有侧位则消耗它做16物攻并穿5盾；没侧位则物攻9。',[anim('plate-rhino-side-drive'),cond(has('a_rhinoSide'),[clear('a_rhinoSide'),hit(16,'physical',{pierce:5})],[hit(9)])],{cost:2,tag:'heavy',uses:3})
 ]},
 'blue-dragon':{name:'蓝电霸王龙',identity:'打在挡住的面上也能传电：靠接地激进、受限的储电窗口兑现。不是火龙改蓝色。',reference:'低头接地、背脊亮纹上窜、逆鳞压闪',element:'plain',hp:47,speed:4,moves:[
  move('bd-surface-chime','沿壁试电',0,'魂技8并回1魂力；若对面盾完全挡住，攒一层接电至下两轮。',[anim('blue-dragon-wall-charge'),hit(8,'spirit'),soul(1),cond({not:{lastHit:1}},[flag('a_grounded',2)])]),
  move('bd-still-pole','立足接地',2,'当己方站稳回2魂力，留下接电到下轮，同时只挡6魂技。',[anim('blue-dragon-ground-pole'),ward(0,6,6),flag('a_grounded',1),soul(2)],{tag:'windup',cooldown:1}),
  move('bd-reverse-current','逆鳞短闪',1,'接电时耗掉状态，造成12魂技；否则物攻8，仍然回1魂力。',[anim('blue-dragon-counter-spark'),cond(has('a_grounded'),[clear('a_grounded'),hit(12,'spirit')],[hit(8)]),soul(1)],{uses:3}),
  move('bd-thunder-hop','跳弧落雷',-1,'有接电才耗接电做18魂技并穿前6盾；没接电则做10魂技。',[anim('blue-dragon-jump-wire'),cond(has('a_grounded'),[clear('a_grounded'),hit(18,'spirit',{pierce:6})],[hit(10,'spirit')])],{cost:3,tag:'heavy'})
 ]},
 'xuanwu':{name:'玄武龟',identity:'缩进去会停掉拍击，壳能拿来卸守也能翻开砸。敌手看到的时钟不会因为壳停摆。',reference:'重壳内缩、顶壳撑开、龟甲半圈翻正',element:'water',hp:51,speed:1,moves:[
  move('xu-board-tail','裸壳拍水',0,'未缩壳时物攻8、回1魂力。缩着壳搬不动尾，只回2魂力。',[anim('xuanwu-tail-paddle'),cond(has('a_turtleShell'),[soul(2)],[hit(8),soul(1)])]),
  move('xu-close-rim','闭壳内收',3,'挡10物攻/7魂技，闭壳状态延至下两轮，开壳前拍水会变回气。',[anim('xuanwu-draw-in'),ward(10,7,10),flag('a_turtleShell',2)],{tag:'ward',cooldown:1}),
  move('xu-tilt-rim','侧壳领流',2,'已有闭壳才可卸壳挡14魂技并回1魂力；没壳时只挡5魂技、同样回1魂力。',[anim('xuanwu-shell-tilt'),cond(has('a_turtleShell'),[clear('a_turtleShell'),ward(0,14,14)],[ward(0,5,5)]),soul(1)],{tag:'ward',cooldown:1}),
  move('xu-open-ground','翻甲开波',-1,'闭壳时翻开为16水魂技配4穿盾；开着就只能物攻10。',[anim('xuanwu-open-shell-wave'),cond(has('a_turtleShell'),[clear('a_turtleShell'),hit(16,'spirit',{pierce:4})],[hit(10)])],{cost:2,tag:'heavy'})
 ]},
 'windbell':{name:'风铃鸟',identity:'得等对方已有动作而自己没受伤，铃才真的响；响铃拿去凑两段或护身，铃音不能无限接。',reference:'尾羽拖铃、缩身拨铃、横飞余响',element:'plain',hp:46,speed:4,moves:[
  move('wi-feather-knock','尾羽敲铃',0,'物攻8，回1魂力。主动敲只试音，不留响铃。',[anim('windbell-tail-knock'),hit(8),soul(1)]),
  move('wi-listen-late','迟到听铃',-2,'对手已行动、且你这轮未受伤时，留下响铃并回2魂力；否则只回1。',[anim('windbell-delay-listen'),cond({acted:true,takenAtMost:0},[flag('a_ring',1),soul(2)],[soul(1)])],{tag:'windup',cooldown:1}),
  move('wi-return-tone','横飞余响',0,'响铃消耗后音波打两段8魂技及7物攻；无铃处只有物攻8。',[anim('windbell-lateral-tone'),cond(has('a_ring'),[clear('a_ring'),hit(8,'spirit'),hit(7)],[hit(8)])],{cost:2}),
  move('wi-dampen-tone','拢羽收声',3,'有响铃耗它挡10魂技或7物攻；无铃不敲，静站只挡5物攻。',[anim('windbell-fold-feathers'),cond(has('a_ring'),[clear('a_ring'),ward(7,10,10)],[ward(5,0,5)])],{tag:'ward',cooldown:1})
 ]},
 'leopard':{name:'鬼豹',identity:'靠敌方受伤程度开追击窗。少血才值得抢，不能用空蹲伪造侧位。',reference:'低步压切、盯着差半步时机、扑后掠开',element:'plain',hp:43,speed:6,moves:[
  move('lp-angled-paw','斜踏轻爪',0,'物攻8、回1魂力。只负责压低血线。',[anim('ghost-leopard-angle-step'),hit(8),soul(1)]),
  move('lp-weak-chase','趁隙追扑',2,'敌若剩体力≤16，做物攻12；还充足就只有物攻5。优先高，但不靠概率暴击。',[anim('ghost-leopard-collapse-pounce'),cond({aFoeHpAtMost:16},[hit(12)],[hit(5)])],{cost:1,uses:3}),
  move('lp-edge-mark','审步凝影',1,'对手体力大于16时补2魂力并挡5物攻；已经低血则不用久等，改为物攻7但不回灵。',[anim('ghost-leopard-freeze-read'),cond({aFoeHpAtMost:16},[hit(7)],[soul(2),ward(5,0,5)])],{tag:'tempo',cooldown:1}),
  move('lp-veil-slip','挪影掠线',-1,'常规物攻9；遇敌先竖盾则绕盾5点再做物攻10，不跟侧位体系共用资源。',[anim('ghost-leopard-past-line'),cond(chosen('ward'),[hit(10,'physical',{pierce:5})],[hit(9)])],{cost:2})
 ]},

 'fire-wolf':{name:'烈火苍狼',identity:'越接近危险才越快，但需要主动压住火息。回血可能让追击格消失，既保命也有代价。',reference:'火息压到胸口、脚跟退让、鬃火窜亮',element:'fire',hp:50,speed:5,moves:[
  move('fw-rim-coal','焰沿轻踏',0,'物攻8、回1魂力，稳住局面。',[anim('fire-wolf-coal-step'),hit(8),soul(1)]),
  move('fw-heat-loop','胸火回环',2,'自己体力≤24时留追焰至下一轮并挡10魂技；超过24时只挡5魂技、不可凭空留追焰。',[anim('fire-wolf-hold-breath'),cond({aSelfHpAtMost:24},[flag('a_lowFlame',1),ward(0,10,10)],[ward(0,5,5)])],{tag:'ward',cooldown:1}),
  move('fw-burning-window','低线逐焰',1,'有追焰且体力仍≤24才消耗追焰打火魂技16；其他情况物攻10。',[anim('fire-wolf-surge-low'),cond({all:[has('a_lowFlame'),{aSelfHpAtMost:24}]},[clear('a_lowFlame'),hit(16,'spirit')],[hit(10)])],{cost:2,uses:3}),
  move('fw-roll-embers','滚身灭火',3,'回血至多4并回1魂力；熄火也会清追焰。仅能使用两次。',[anim('fire-wolf-roll-cooling'),clear('a_lowFlame'),heal(4),soul(1)],{tag:'mend',uses:2})
 ]},
 'gorilla':{name:'大力猩猩',identity:'奇数轮攒下一步，偶数轮释放；轮号是摆在面前的选择，不看稀有度或随机暴击。',reference:'单掌偶拳、深蹲上提、左右换位有间隔',element:'plain',hp:51,speed:2,moves:[
  move('ga-odd-palm','奇轮拍掌',0,'物攻8、回1魂力；奇数轮拍出下一轮臂势。偶数轮不会补臂势。',[anim('gorilla-open-palm'),hit(8),soul(1),cond({aParity:'odd'},[flag('a_wristLift',1)])]),
  move('ga-even-swing','偶轮回臂',-1,'偶数轮且有臂势，花臂势做17物攻；没同两项只做物攻9。',[anim('gorilla-return-arc'),cond({all:[{aParity:'even'},has('a_wristLift')]},[clear('a_wristLift'),hit(17)],[hit(9)])],{cost:2,tag:'heavy'}),
  move('ga-wide-base','坐胯撑架',2,'奇数轮挡10物攻；偶数轮挡9魂技。同一招受轮次影响。',[anim('gorilla-wide-feet'),cond({aParity:'odd'},[ward(10,0,10)],[ward(0,9,9)])],{tag:'ward',cooldown:1}),
  move('ga-tiptoe','垫足换拍',1,'把臂势主动取消：偶数轮回2魂力，奇数轮只回1且做物攻5。',[anim('gorilla-toe-pivot'),clear('a_wristLift'),cond({aParity:'even'},[soul(2)],[hit(5),soul(1)])],{tag:'tempo',uses:3})
 ]},
 'lone-wolf':{name:'独狼',identity:'没有待兑现状态时，独步更利落；潜伏一轮虽安全，下轮要选择撤伏或接受出手被拖慢。',reference:'独步长划、压肩蛰伏、缓撤伏位',element:'plain',hp:45,speed:5,moves:[
  move('lw-step-paw','独步过草',0,'未伏地时物攻9、回1魂力；自己还蛰伏则动不开，只做物攻5，不回魂力。',[anim('lone-wolf-walk-long'),cond(has('a_lowHide'),[hit(5)],[hit(9),soul(1)])]),
  move('lw-low-hide','蛰伏收肩',2,'挡9物攻/7魂技，伏位留到下轮；伏着时普通攻击变弱。',[anim('lone-wolf-shoulder-low'),flag('a_lowHide',1),ward(9,7,9)],{tag:'ward',cooldown:1}),
  move('lw-drop-hide','辞伏追风',1,'主动离伏：原本伏着则解除、回2魂力，不造成伤害；未伏时物攻8。',[anim('lone-wolf-stand-out'),cond(has('a_lowHide'),[clear('a_lowHide'),soul(2)],[hit(8)])],{tag:'tempo'}),
  move('lw-last-space','无影夺路',-1,'没有伏位的直冲做16物攻；伏未撤只敢短冲物攻10，不会移除伏位。',[anim('lone-wolf-open-ground'),cond(has('a_lowHide'),[hit(10)],[hit(16)])],{cost:2,tag:'heavy',uses:3})
 ]},
 'fire-unicorn':{name:'独角火暴龙',identity:'必须先给单角量线；押对护盾这一回合才值得带角挑盾，撞空很耗力。',reference:'歪首校角、短步蓄脚、压低单角挑开',element:'fire',hp:49,speed:3,moves:[
  move('fu-tailline','尾锋量线',0,'物攻8、回1魂力，不做已描好的角线。',[anim('horn-fire-tail-line'),hit(8),soul(1)]),
  move('fu-horn-fix','点角定线',2,'回2魂力，定角保留至下轮。本轮最多挡4物攻；对蓄势有效却不会打断敌人。',[anim('horn-fire-angle-set'),flag('a_hornLine',1),ward(4,0,4),soul(2)],{tag:'windup',cooldown:1}),
  move('fu-lift-rim','独角挑架',0,'有角线、且敌手预告竖盾，消耗角线打17物攻并穿盾8；定了线但没看见架盾则物攻10且不耗线，无线做物攻8。',[anim('horn-fire-lift-shield'),cond({all:[has('a_hornLine'),chosen('ward')]},[clear('a_hornLine'),hit(17,'physical',{pierce:8})],[cond(has('a_hornLine'),[hit(10)],[hit(8)])])],{cost:2}),
  move('fu-shunt-fire','斜步拨火',1,'贴近作11火魂技；有角线还可回1魂力，再撤掉线。',[anim('horn-fire-bend-plume'),hit(11,'spirit'),cond(has('a_hornLine'),[clear('a_hornLine'),soul(1)])],{cost:2,uses:3})
 ]},
 'dolphin':{name:'莹玉海豚',identity:'只有浮盾真挡到来势才落两颗浮玉；花玉换贴水冲或回气。它们不是壳，也不是会自动回血。',reference:'弧跃、贴水滑升、浮珠追踪',element:'water',hp:48,speed:4,meters:{buoy:{name:'浮玉',max:2,endGain:{flag:'a_floatShell',blockedAtLeast:1,takenAtMost:99,delta:1}}},moves:[
  move('do-surface','贴水拨鳍',0,'物攻8并回1魂力；保持轻盈，不动水珠。',[anim('jade-dolphin-surface-fin'),hit(8),soul(1)]),
  move('do-float-bubble','托潮浮膜',2,'挡7物攻/6魂技；实际挡住哪怕1点才在轮末落1浮玉。',[anim('jade-dolphin-wake-shield'),ward(7,6,7),flag('a_floatShell',0)],{tag:'ward',cooldown:1}),
  move('do-arc-loop','回浪借浮',1,'花1浮玉做物攻13并回1魂力；空珠只有物攻7，且不补灵。',[anim('jade-dolphin-arc-loop'),cond(meterAt('buoy',1),[change('buoy',-1),hit(13),soul(1)],[hit(7)])],{cost:1,uses:4}),
  move('do-wake-pair','双玉踏浪',-1,'两浮玉才能耗尽它们变16水魂技加4穿盾；只剩一粒或没玉时做10水魂技，保留玉。',[anim('jade-dolphin-double-splash'),cond(meterAt('buoy',2),[change('buoy',-2),hit(16,'spirit',{pierce:4})],[hit(10,'spirit')])],{cost:2,tag:'heavy'})
 ]},
 'double-wolf':{name:'疾风双头狼',identity:'左耳专收攻击风声，右耳只听无伤害动作。用哪只头盯哪个预告，决定后面该合撕还是留一侧保护。',reference:'双头分向辨风、单头先拧、两股包拢',element:'plain',hp:46,speed:5,moves:[
  move('dw-left-ear','左首听击',1,'物攻7、回1魂力。只有对方预告普通攻击或重击，才能留左听至下两轮。',[anim('dual-wolf-left-listen'),hit(7),soul(1),cond(chosen(['strike','heavy']),[flag('a_wolfLeft',2)])]),
  move('dw-right-ear','右首听空',1,'物攻7、回1魂力。只有预告蓄势/护盾才能留右听至下两轮。',[anim('dual-wolf-right-listen'),hit(7),soul(1),cond(chosen(['windup','ward']),[flag('a_wolfRight',2)])]),
  move('dw-cross-break','交错两首',-1,'双听齐备才用掉双听，打9物攻+8魂技。只有左听则耗左听打12物攻；只有右听或都没有仅9物攻，保右。',[anim('dual-wolf-head-cross'),cond({all:[has('a_wolfLeft'),has('a_wolfRight')]},[clear('a_wolfLeft'),clear('a_wolfRight'),hit(9),hit(8,'spirit')],[cond(has('a_wolfLeft'),[clear('a_wolfLeft'),hit(12)],[hit(9)])])],{cost:2,tag:'heavy'}),
  move('dw-split-angles','分向罩肩',3,'有右听时耗右听挡10魂技；只有左听时保留左听挡7物攻；都没有挡4物攻。',[anim('dual-wolf-split-guard'),cond(has('a_wolfRight'),[clear('a_wolfRight'),ward(0,10,10)],[cond(has('a_wolfLeft'),[ward(7,0,7)],[ward(4,0,4)])])],{tag:'ward',cooldown:1})
 ]},
 'thunder-spider':{name:'雷蛛',identity:'给对手挂一条导线，不按轮伤害；仅其第一次打魂技触发，削4基础后放掉。也可主动剪线把能量释放。',reference:'悬低线、线只遇魂波瞬亮、用腿拉断线',element:'plain',hp:46,speed:4,moves:[
  move('ts-glance','探爪地纹',0,'物攻8并回1魂力，不布线。',[anim('thunder-spider-floor-tap'),hit(8),soul(1)]),
  move('ts-live-wire','悬丝牵雷',2,'把导线留在对手身上至后两轮，回1魂力；它首次魂技打击才触电减基础4，没有跳过出招。',[anim('thunder-spider-hang-wire'),flag('a_triggerWire',2,'foe'),soul(1)],{tag:'windup',cooldown:1}),
  move('ts-cut-wire','剪丝放响',1,'主动剪现存导线使它不再削减对手，转为己方14魂技；导线已经触发时只做物攻9。',[anim('thunder-spider-slice-wire'),cond(has('a_triggerWire','foe'),[clear('a_triggerWire','foe'),hit(14,'spirit')],[hit(9)])],{cost:2}),
  move('ts-ground-legs','贴地散电',3,'若导线在，保留导线再挡8物攻/4魂技；已无线时挡5魂技并回1魂力。',[anim('thunder-spider-ground-stance'),cond(has('a_triggerWire','foe'),[ward(8,4,8)],[ward(0,5,5),soul(1)])],{tag:'ward',cooldown:1})
 ]},

});
Object.assign(KITS,{
 'sausage':{name:'香肠',element:'plain',hp:45,speed:3,identity:'边打边备餐；必须真吃回血才有余滋，烤串则直接用配料。',meters:{meal:{name:'备料',max:3}},moves:[
 move('pack-slices','切片装匣',0,'物攻6、回灵1，增加1份备料。',[anim('pack-slices'),hit(6),soul(1),change('meal',1)]),
 move('steam-bite','热食一口',2,'花1备料回复6。确实回复至少3才留下余滋至下轮。',[anim('steam-bite'),cond(meterAt('meal',1),[change('meal',-1),heal(6),cond({healedAtLeast:3},[flag('aftertaste')])])],{cost:1,uses:3,tag:'mend'}),
 move('skewer-box','一盒烤签',-1,'物攻7；逐份备料再加4、清空备料，无视护盾前2点。',[anim('skewer-box'),hit(7,'physical',{fromMeter:{id:'meal',label:'备料',step:4},pierce:2}),change('meal',-3)],{cost:2}),
 move('second-helping','续味转桌',1,'有余滋则花掉它先削敌本轮每段4，再物攻8；否则仅物攻5。',[anim('second-helping'),cond(has('aftertaste'),[clear('aftertaste'),damp(4),hit(8)],[hit(5)])],{uses:3,tag:'counter'})
 ]},
 'nine-tower':{name:'九宝琉璃塔',element:'plain',hp:44,speed:2,identity:'不是单攒塔光：底层和上层分别对不同的来势开合，合齐才可换两道棱光。',moves:[
 move('lower-lantern','点底层灯',0,'魂技7、回灵1，底灯留两轮。',[anim('lower-lantern'),hit(7,'spirit'),soul(1),flag('lowLamp',2)]),
 move('upper-mirror','悬上层镜',3,'预告重招时只挡10魂技；其他预告挡7物攻。上灯留两轮。',[anim('upper-mirror'),cond(chosen('heavy'),[ward(0,10,10)],[ward(7,0,7)]),flag('highLamp',2)],{cooldown:1,tag:'ward'}),
 move('two-storeys','九层照合',-1,'双灯齐发先物攻8再魂技9并清双灯；否则单次魂技8。',[anim('two-storeys'),cond({all:[has('lowLamp'),has('highLamp')]},[clear('lowLamp'),clear('highLamp'),hit(8),hit(9,'spirit')],[hit(8,'spirit')])],{cost:2,uses:3}),
 move('drop-glass','撤灯散辉',1,'撤上灯可回复5并回灵2；无上灯只物攻6、回灵1。',[anim('drop-glass'),cond(has('highLamp'),[clear('highLamp'),heal(5),soul(2)],[hit(6),soul(1)])],{tag:'tempo',uses:3})
 ]},
 'six-angel':{name:'六翼天使',element:'plain',hp:42,speed:5,identity:'首发的翼誓来自真实抢先；等敌先出招则改用低空截翼。',moves:[
 move('first-pinions','六翼晨誓',1,'魂技7、回灵1；若对手尚未出手并受到体力伤，立翼誓至下轮。',[anim('first-pinions'),hit(7,'spirit'),soul(1),cond({unacted:true,lastHit:1},[flag('wingOath')])]),
 move('fold-six','叠翼止照',3,'架8魂盾；遇对手格挡时改为回灵2，不架盾。',[anim('fold-six'),cond(chosen('ward'),[soul(2)],[ward(0,8,8)])],{tag:'ward',cooldown:1}),
 move('dive-oath','坠翼兑现',-1,'魂技10，有翼誓升级至17并消耗，未受伤另回复3。',[anim('dive-oath'),cond(has('wingOath'),[clear('wingOath'),hit(17,'spirit'),cond({takenAtMost:0},[heal(3)])],[hit(10,'spirit')])],{cost:2,uses:3}),
 move('low-feather','掠地横翼',-2,'物攻7；敌人已出手且你本轮零伤时物攻12。',[anim('low-feather'),cond({acted:true,takenAtMost:0},[hit(12)],[hit(7)])],{cost:1})
 ]},
 'sea-god':{name:'海神',element:'water',hp:46,speed:3,identity:'量三次潮位；御潮与拔浪争用同一份潮力。遇木可走实体浪槌。',meters:{tide:{name:'潮位',max:3}},moves:[
 move('mark-tide','落潮刻度',0,'物攻7、回灵1；真伤增加1潮位。',[anim('mark-tide'),hit(7),soul(1),cond({lastHit:1},[change('tide',1)])]),
 move('tide-retreat','退潮留白',2,'预告无伤蓄势时涨2潮；否则用7物/4魂盾。',[anim('tide-retreat'),cond(chosen('windup'),[change('tide',2),soul(1)],[ward(7,4,7)])],{tag:'ward',cooldown:1}),
 move('crest-stone','立浪作槌',-1,'通常水魂9，遇木改物攻9；花掉全部潮位，每潮加4。',[anim('crest-stone'),cond({foeElement:'wood'},[hit(9,'physical',{fromMeter:{id:'tide',label:'潮位',step:4}})],[hit(9,'spirit',{fromMeter:{id:'tide',label:'潮位',step:4}})]),change('tide',-3)],{cost:2,uses:3}),
 move('sluice','挡潮一闸',3,'花1潮位开12魂盾；没有潮位时开4魂盾。',[anim('sluice'),cond(meterAt('tide',1),[change('tide',-1),ward(0,12,12)],[ward(0,4,4)])],{tag:'ward',cost:1,cooldown:1})
 ]},
 'chrysanthemum':{name:'奇茸通天菊',element:'wood',hp:43,speed:4,identity:'花盘先迎盾再反切；若选慢绽，须撑过对手来招才能全开。',moves:[
 move('chry-fold','折蕊探路',0,'物攻7、回灵1，预告架盾则标记对手花粉至下轮。',[anim('chry-fold'),hit(7),soul(1),cond(chosen('ward'),[flag('goldPollen',1,'foe')])]),
 move('chry-hardpetal','硬瓣迭护',2,'架7物/5魂盾；对手蓄势则改为标记花粉并回灵1。',[anim('chry-hardpetal'),cond(chosen('windup'),[flag('goldPollen',1,'foe'),soul(1)],[ward(7,5,7)])],{tag:'ward',cooldown:1}),
 move('chry-reverse','逆向风瓣',1,'物攻8；有敌方花粉，物攻14且穿前4点盾，清花粉。',[anim('chry-reverse'),cond(has('goldPollen','foe'),[clear('goldPollen','foe'),hit(14,'physical',{pierce:4})],[hit(8)])],{cost:2}),
 move('chry-unfold','迟绽圆盘',-2,'本轮最多损3体力时魂技15（遇火改物攻15），否则物攻6。',[anim('chry-unfold'),cond({takenAtMost:3},[cond({foeElement:'fire'},[hit(15)],[hit(15,'spirit')])],[hit(6)])],{cost:2,uses:3})
 ]},
 'ghost':{name:'鬼魅',element:'plain',hp:41,speed:6,identity:'身形错相让自己本轮先挡物攻，折回时可以利用错相改写先后。',moves:[
 move('ghost-glimpse','留影点袭',0,'魂技7、回灵1；抢先且确实打伤才在对手身边留下重影。',[anim('ghost-glimpse'),hit(7,'spirit'),soul(1),cond({lastHit:1,unacted:true},[flag('ghostDouble',1,'foe')])]),
 move('ghost-phase','错相闪身',3,'挡7物攻、留错相一轮；不挡魂技。',[anim('ghost-phase'),ward(7,0,7),flag('phaseSlip')],{cooldown:1,tag:'ward'}),
 move('ghost-return','穿幕折回',-1,'物攻9；有错相时改优先2并穿盾3，消耗错相。',[anim('ghost-return'),cond(has('phaseSlip'),[clear('phaseSlip'),hit(9,'physical',{pierce:3})],[hit(9)])],{cost:1,priorityByFlag:{id:'phaseSlip',priority:2}}),
 move('ghost-meet','重影合身',-1,'清敌方重影才魂技16；无重影只有8。不创造或消耗自己的错相。',[anim('ghost-meet'),cond(has('ghostDouble','foe'),[clear('ghostDouble','foe'),hit(16,'spirit')],[hit(8,'spirit')])],{cost:2})
 ]},
 'spear':{name:'破魂枪',element:'plain',hp:42,speed:4,identity:'捉重招时以枪尾卸力，空档时闭步存一点破绽而非套枪枪伤。',moves:[
 move('spear-tap','枪缨试隙',0,'物攻7、回灵1，真伤且对方挡势时给敌留枪眼至下轮。',[anim('spear-tap'),hit(7),soul(1),cond({lastHit:1,tag:'ward'},[flag('spearEye',1,'foe')])]),
 move('spear-stay','静步立枪',2,'读到蓄势则留敌枪眼、回灵2；否则挡7物攻。',[anim('spear-stay'),cond(chosen('windup'),[flag('spearEye',1,'foe'),soul(2)],[ward(7,0,7)])],{tag:'tempo',cooldown:1}),
 move('spear-hole','循眼递锋',-1,'物攻9，有枪眼升级为物攻18并穿盾6、清标记。',[anim('spear-hole'),cond(has('spearEye','foe'),[clear('spearEye','foe'),hit(18,'physical',{pierce:6})],[hit(9)])],{cost:2,uses:3}),
 move('spear-butt','倒攥卸劲',3,'重招未出则每段基础-7；否则物攻5，不额外回灵。',[anim('spear-butt'),cond({unactedTag:'heavy'},[damp(7)],[hit(5)])],{uses:2,tag:'counter'})
 ]},
 'staff':{name:'治疗权杖',element:'plain',hp:45,speed:2,identity:'记住上一轮真实伤情，比受击当刻更适合排治疗；药膜不会虚报治疗量。',rememberDamage:true,meters:{dose:{name:'药膜',max:8}},moves:[
 move('staff-band','点杖结带',0,'魂技7、回灵1；记录上一轮伤害作药膜，最多8。',[anim('staff-band'),hit(7,'spirit'),soul(1),collect('dose',8)]),
 move('staff-wrap','螺膜复压',2,'先加最多5点实际药膜治疗，再挡4物/4魂。',[anim('staff-wrap'),repair('dose',5),ward(4,4,4)],{cost:1,uses:3,tag:'mend'}),
 move('staff-hold','止痛分担',3,'未出的重招每段基础-5，否则只回灵1。',[anim('staff-hold'),cond({unactedTag:'heavy'},[damp(5)],[soul(1)])],{tag:'counter',cooldown:1}),
 move('staff-cast','剩药散芒',-1,'魂技8，每点药膜加1物料伤害，再清空药膜。',[anim('staff-cast'),hit(8,'spirit',{fromMeter:{id:'dose',label:'药膜',step:1}}),change('dose',-8)],{cost:2})
 ]},
 'skeleton':{name:'骷髅',element:'plain',hp:44,speed:3,identity:'拆掉自己的支架换出角度，比低体力硬拼更稳；重新搭架需要回合。',meters:{ribs:{name:'肋片',max:3}},moves:[
 move('bone-finger','指骨扣地',0,'物攻7、回灵1，真伤后收1片肋。',[anim('bone-finger'),hit(7),soul(1),cond({lastHit:1},[change('ribs',1)])]),
 move('bone-rack','空胸立架',2,'有肋片则用1片挡10物攻；否则用4物盾。',[anim('bone-rack'),cond(meterAt('ribs',1),[change('ribs',-1),ward(10,0,10)],[ward(4,0,4)])],{tag:'ward'}),
 move('bone-wheel','散节横翻',-1,'物攻8，每片肋加4并消耗全部；若没肋片只翻出基础。',[anim('bone-wheel'),hit(8,'physical',{fromMeter:{id:'ribs',label:'肋片',step:4}}),change('ribs',-3)],{cost:2}),
 move('bone-rejoin','拾节重接',1,'预告蓄势时补2片肋并回复4；否则魂技6。',[anim('bone-rejoin'),cond(chosen('windup'),[change('ribs',2),heal(4)],[hit(6,'spirit')])],{uses:3,tag:'mend'})
 ]},
 'fire-shadow':{name:'火影',element:'fire',hp:43,speed:4,identity:'人形投影预存高低两处，追爆可用高影，低影用来抢步。',moves:[
 move('shadow-low','贴地投影',0,'物攻7、回灵1，留低影至下轮。',[anim('shadow-low'),hit(7),soul(1),flag('shadowLow')]),
 move('shadow-rafter','梁上挂影',2,'挡最多8魂技，留高影两轮，不挡体术。',[anim('shadow-rafter'),ward(0,8,8),flag('shadowHigh',2)],{tag:'ward',cooldown:1}),
 move('shadow-cross','逆火交影',-1,'有高影时消耗它造成魂技15；遇水改成物攻13。无高影只物攻7。',[anim('shadow-cross'),cond(has('shadowHigh'),[clear('shadowHigh'),cond({foeElement:'water'},[hit(13)],[hit(15,'spirit')])],[hit(7)])],{cost:2}),
 move('shadow-step','踏低影抢身',0,'有低影改优先2、耗它并卸对手每段3，物攻8；否则物攻5。',[anim('shadow-step'),cond(has('shadowLow'),[clear('shadowLow'),damp(3),hit(8)],[hit(5)])],{cost:1,priorityByFlag:{id:'shadowLow',priority:2}})
 ]},
 'sunflower':{name:'太阳花',element:'wood',hp:42,speed:4,identity:'逆光先折叶存光，热轮消耗光；非蓄势轮不能凭空日照。',meters:{sun:{name:'余照',max:3,idleDecay:1}},moves:[
 move('sun-edge','追光掷籽',0,'物攻7、回灵1；抢先得1余照，没得照的回合末减1。',[anim('sun-edge'),hit(7),soul(1),cond({unacted:true},[change('sun',1)])]),
 move('sun-face','向日转盘',3,'敌方蓄势时取得3余照、回灵1；不蓄势时只挡8魂攻。',[anim('sun-face'),cond(chosen('windup'),[change('sun',3),soul(1)],[ward(0,8,8)])],{tag:'tempo',cooldown:1}),
 move('sun-flare','日轮撒籽',-1,'物攻8，每层照加4并清空，很亮但不改速度。',[anim('sun-flare'),hit(8,'physical',{fromMeter:{id:'sun',label:'余照',step:4}}),change('sun',-3)],{cost:2}),
 move('sun-wrap','阖盘还露',2,'消耗至少2余照才能回复6；否则回灵1并造成魂技4。',[anim('sun-wrap'),cond(meterAt('sun',2),[change('sun',-2),heal(6)],[hit(4,'spirit'),soul(1)])],{uses:3,tag:'mend'})
 ]},
 'thorn':{name:'赤炎荆棘',element:'fire',hp:43,speed:3,identity:'只在敌方进攻前抓住轮次铺刺；有伤则点燃，但对水可靠实体荆梗。',moves:[
 move('thorn-hook','钩刺牵脚',1,'物攻7、回灵1。敌人预告进攻时在它身边铺倒刺至下轮。',[anim('thorn-hook'),hit(7),soul(1),cond(chosen(['strike','heavy']),[flag('thornBurr',1,'foe')])]),
 move('thorn-spark','沿刺送火',0,'火魂6。有倒刺且打中体力才耗倒刺，留下不叠加的两次羽灰类灼伤。',[anim('thorn-spark'),hit(6,'spirit'),cond({all:[has('thornBurr','foe'),{lastHit:1}]},[clear('thornBurr','foe'),flag('cinder',1,'foe')])],{cost:1}),
 move('thorn-wreath','倒刺结篱',2,'敌方有倒刺则本轮挡9物攻；否则只挡4物攻/4魂技。',[anim('thorn-wreath'),cond(has('thornBurr','foe'),[ward(9,0,9)],[ward(4,4,4)])],{tag:'ward',cooldown:1}),
 move('thorn-cane','折荆抽梗',-1,'只打实体：清倒刺换物攻17；没刺则物攻8。',[anim('thorn-cane'),cond(has('thornBurr','foe'),[clear('thornBurr','foe'),hit(17)],[hit(8)])],{cost:2})
 ]},
 'moonblade':{name:'月刃',element:'plain',hp:42,speed:5,identity:'抛出的刃有两个去向，立即反圆与慢接刃争用同一枚外刃。',moves:[
 move('moon-release','放出半弧',1,'物攻7、回灵1，留外刃到下两轮。',[anim('moon-release'),hit(7),soul(1),flag('outerBlade',2)]),
 move('moon-countercircle','反圆封匣',2,'有外刃时耗掉，先架8魂盾，再物攻5；否则只架5物盾。',[anim('moon-countercircle'),cond(has('outerBlade'),[clear('outerBlade'),ward(0,8,8),hit(5)],[ward(5,0,5)])],{cost:1,tag:'ward'}),
 move('moon-catch','迟接双刃',-2,'外刃在且本轮没受5点以上时，耗刃打两段物攻9；否则单段7。',[anim('moon-catch'),cond({all:[has('outerBlade'),{takenAtMost:4}]},[clear('outerBlade'),hit(9),hit(9)],[hit(7)])],{cost:2,uses:3}),
 move('moon-wheel','月脊敲击',0,'物攻8，敌我都不改变外刃；另回灵1。',[anim('moon-wheel'),hit(8),soul(1)],{uses:3})
 ]},
 'sea-spear':{name:'海之矛',element:'water',hp:44,speed:4,identity:'用矛尾扎点抵住轻袭，等低潮才从扎点改路穿盾。',moves:[
 move('sea-peg','插矛定位',0,'物攻7、回灵1；敌人还没有行动则固定矛标至下两轮。',[anim('sea-peg'),hit(7),soul(1),cond({unacted:true},[flag('spearPeg',2)])]),
 move('sea-ramp','压水矛尾',3,'预告物攻时挡8物攻；预告蓄势时留矛标并回灵2。',[anim('sea-ramp'),cond(chosen('windup'),[flag('spearPeg',2),soul(2)],[ward(8,0,8)])],{tag:'ward',cooldown:1}),
 move('sea-bore','沿标穿线',-1,'花矛标换物攻16、穿盾5；没定位则水魂8。',[anim('sea-bore'),cond(has('spearPeg'),[clear('spearPeg'),hit(16,'physical',{pierce:5})],[hit(8,'spirit')])],{cost:2}),
 move('sea-swell','退浪拖尖',-2,'本轮已掉体力则水魂基础8、按损失再加最多5；否则仅8。',[anim('sea-swell'),hit(8,'spirit',{bonus:'taken',cap:5})],{cost:1,uses:3})
 ]},
 'illusion-serpent':{name:'虚幻之蛇',element:'plain',hp:41,speed:5,identity:'先用空蜕骗敌攻，幻压要押中防守或空放；没有持续毒。',moves:[
 move('illusion-inlay','影蛇试壁',0,'魂技7、回灵1，若敌预告护盾则保留虚蜕至下轮。',[anim('illusion-inlay'),hit(7,'spirit'),soul(1),cond(chosen('ward'),[flag('falseSkin')])]),
 move('illusion-shape','借蜕绕背',3,'强攻将临时先削弱每段4并留虚蜕，否则回灵2。',[anim('illusion-shape'),cond(chosen('heavy'),[damp(4),flag('falseSkin')],[soul(2)])],{tag:'counter',uses:3}),
 move('illusion-stare','空蜕压影',-1,'有虚蜕且本轮没受伤则魂技18并耗蜕；否则只魂技8。',[anim('illusion-stare'),cond({all:[has('falseSkin'),{takenAtMost:0}]},[clear('falseSkin'),hit(18,'spirit')],[hit(8,'spirit')])],{cost:2}),
 move('illusion-band','裂纹实咬',1,'物攻8、无视盾2；只在敌人仍未行动时回灵1。',[anim('illusion-band'),hit(8,'physical',{pierce:2}),cond({unacted:true},[soul(1)])],{cost:1})
 ]},
 'fire-lord':{name:'火焰领主',element:'fire',hp:46,speed:2,identity:'用熔壳承伤存炉温，再取炉温决定输出/消灾。',meters:{forge:{name:'炉温',max:3,endGain:{flag:'kilnCoat',blockedAtLeast:4,takenAtMost:5,delta:2}}},moves:[
 move('lord-tile','炉砖落手',0,'物攻7、回灵1；预告蓄势则额外增炉温1。',[anim('lord-tile'),hit(7),soul(1),cond(chosen('windup'),[change('forge',1)])]),
 move('lord-clay','熔壳合缝',3,'挡8物/9魂；挡至少4且漏伤不超过5，回合末涨2炉温。',[anim('lord-clay'),ward(8,9,9),flag('kilnCoat',0)],{tag:'ward',cooldown:1}),
 move('lord-knock','推炉开门',-1,'物攻8，每层炉温加4；结算后清空炉温，避免水克。',[anim('lord-knock'),hit(8,'physical',{fromMeter:{id:'forge',label:'炉温',step:4}}),change('forge',-3)],{cost:2}),
 move('lord-douse','淬壳止火',2,'若有炉温，耗1炉温恢复4、回灵2；没有则仅回灵1。',[anim('lord-douse'),cond(meterAt('forge',1),[change('forge',-1),heal(4),soul(2)],[soul(1)])],{uses:2,tag:'mend'})
 ]},
 'light-bow':{name:'光翎神弓',element:'plain',hp:42,speed:5,identity:'先辨风向拉弦，敌方需用快招或等弓手松弦破套。',moves:[
 move('bow-quick','短弦响',1,'物攻7、回灵1，打到体力且敌在防守则读风两轮。',[anim('bow-quick'),hit(7),soul(1),cond({lastHit:1,tag:'ward'},[flag('bowWind',2)])]),
 move('bow-listen','听风持满',2,'如果对手没预告蓄势，挡5魂；若预告蓄势，可直接读风并回灵2。',[anim('bow-listen'),cond(chosen('windup'),[flag('bowWind',2),soul(2)],[ward(0,5,5)])],{tag:'tempo',cooldown:1}),
 move('bow-true','顺风长射',-1,'读风时只需物攻16且穿5盾，并消耗读风；否则物攻8。',[anim('bow-true'),cond(has('bowWind'),[clear('bowWind'),hit(16,'physical',{pierce:5})],[hit(8)])],{cost:2,uses:4}),
 move('bow-off','舍弦侧拨',3,'若读过风则取消读风并让尚未出手敌方每段-5；否则只物攻6。',[anim('bow-off'),cond(has('bowWind'),[clear('bowWind'),damp(5)],[hit(6)])],{cost:1,tag:'counter'})
 ]},
 'dragon-staff':{name:'盘龙棍',element:'plain',hp:46,speed:3,identity:'以连绵棍势换长架或扫扇，站着不生新势时盘势掉一层。',meters:{coil:{name:'连盘',max:3,idleDecay:1}},moves:[
 move('staff-spiral','盘龙迴握',0,'物攻7、回灵1；加1连盘，没挣到连盘的回合末减1。',[anim('staff-spiral'),hit(7),soul(1),change('coil',1)]),
 move('staff-pillar','竖棍换轴',2,'面对普通攻势时架8物盾、加一连盘；其他只回灵2。',[anim('staff-pillar'),cond(chosen('strike'),[ward(8,0,8),change('coil',1)],[soul(2)])],{tag:'ward',cooldown:1}),
 move('staff-sweep','脱盘扫角',-2,'物攻8，每连盘加4，随后放掉所有连盘。',[anim('staff-sweep'),hit(8,'physical',{fromMeter:{id:'coil',label:'连盘',step:4}}),change('coil',-3)],{cost:2}),
 move('staff-wraparound','环架打腕',1,'有至少2连盘则耗一层打8物攻并先卸力3，否则打6魂技。',[anim('staff-wraparound'),cond(meterAt('coil',2),[change('coil',-1),damp(3),hit(8)],[hit(6,'spirit')])],{cost:1})
 ]},
 'snake-spear':{name:'蛇矛',element:'plain',hp:43,speed:5,identity:'蛇矛拨离来锋时只能在敌手先动后走准确的逆线；抢先刺不走此路。',moves:[
 move('snake-spear-jab','弯刃单递',1,'物攻7、回灵1；若确实打中体力，读取下一轮曲线。',[anim('snake-spear-jab'),hit(7),soul(1),cond({lastHit:1},[flag('spearCurve')])]),
 move('snake-spear-end','勾柄导劲',3,'本回合挡最多8物攻。若对方蓄势，导向空中改回灵2。',[anim('snake-spear-end'),cond(chosen('windup'),[soul(2)],[ward(8,0,8)])],{tag:'ward',cooldown:1}),
 move('snake-spear-bend','反曲后刺',-2,'有曲线且敌已行动，则消费标记打物攻15、穿盾3；否则物攻8。',[anim('snake-spear-bend'),cond({all:[has('spearCurve'),{acted:true}]},[clear('spearCurve'),hit(15,'physical',{pierce:3})],[hit(8)])],{cost:2}),
 move('snake-spear-drag','反钩收柄',2,'有曲线且重招未动则消费曲线、削每段基础6，其他情况物攻6。',[anim('snake-spear-drag'),cond({all:[has('spearCurve'),{unactedTag:'heavy'}]},[clear('spearCurve'),damp(6)],[hit(6)])],{uses:3,tag:'counter'})
 ]},
 'candy':{name:'糖豆',element:'plain',hp:44,speed:4,identity:'先手可留甜衣；没抢到时，可在真补给后补一层，回血、护魂和脆壳抢同一层。',moves:[
 move('candy-click','脆豆点缀',0,'物攻7、回灵1。对手还未行动时留下甜衣至下轮。',[anim('candy-click'),hit(7),soul(1),cond({unacted:true},[flag('sugarCoat')])]),
 move('candy-split','一豆分两半',3,'有甜衣便耗掉恢复5和挡5魂；无甜衣仅回灵2。',[anim('candy-split'),cond(has('sugarCoat'),[clear('sugarCoat'),heal(5),ward(0,5,5)],[soul(2)])],{uses:3,tag:'mend'}),
 move('candy-crack','脆壳撞击',1,'物攻8；有甜衣则耗掉增到13。先于敌动才回灵1。',[anim('candy-crack'),cond(has('sugarCoat'),[clear('sugarCoat'),hit(13)],[hit(8)]),cond({unacted:true},[soul(1)])],{cost:2}),
 move('candy-refill','揉豆续芯',-1,'真实回复至少3便留甜衣，否则只回复，不产生资源。',[anim('candy-refill'),heal(4),cond({healedAtLeast:3},[flag('sugarCoat',2)])],{cost:1,uses:2,tag:'mend'})
 ]},
 'board-game':{name:'星罗棋',element:'plain',hp:44,speed:3,identity:'开角与争中形成可见棋形；弃子不同时攒两处。',moves:[
 move('board-corner','角上落子',0,'物攻7、回灵1，留角棋两轮。已有中棋时穿盾2。',[anim('board-corner'),cond(has('boardMid'),[hit(7,'physical',{pierce:2})],[hit(7)]),soul(1),flag('boardEdge',2)]),
 move('board-mid','抢中封线',3,'挡6物/6魂；有角棋才得到两轮中棋。',[anim('board-mid'),ward(6,6,6),cond(has('boardEdge'),[flag('boardMid',2)])],{tag:'ward',cooldown:1}),
 move('board-net','连线围棋',-1,'角中齐备时清两处、魂技17穿盾4，否则魂技8。',[anim('board-net'),cond({all:[has('boardEdge'),has('boardMid')]},[clear('boardEdge'),clear('boardMid'),hit(17,'spirit',{pierce:4})],[hit(8,'spirit')])],{cost:2}),
 move('board-drop','主动弃角',1,'耗角棋换回灵2并物攻8；无角仅物攻5。',[anim('board-drop'),cond(has('boardEdge'),[clear('boardEdge'),soul(2),hit(8)],[hit(5)])],{uses:3,tag:'tempo'})
 ]},
 'etched-rod':{name:'龙纹棍',element:'plain',hp:45,speed:3,identity:'器上有可读交叉纹；等被打过才显裂隙，震纹用的是实际受损。',rememberDamage:true,meters:{engrave:{name:'显纹',max:5}},moves:[
 move('rod-etch','回把描纹',0,'物攻7、回灵1，并从上轮实伤收显纹，至多5。',[anim('rod-etch'),hit(7),soul(1),collect('engrave',5)]),
 move('rod-groove','抵地翻纹',2,'挡8物/4魂；对方蓄势时另补2显纹。',[anim('rod-groove'),ward(8,4,8),cond(chosen('windup'),[change('engrave',2)])],{tag:'ward',cooldown:1}),
 move('rod-jolt','震出暗线',-1,'物攻9；每点显纹加2，随后清空。',[anim('rod-jolt'),hit(9,'physical',{fromMeter:{id:'engrave',label:'显纹',step:2}}),change('engrave',-5)],{cost:2}),
 move('rod-seal','合纹藏劲',1,'有至少2显纹时用2点换魂技10、回灵1；否则魂技6。',[anim('rod-seal'),cond(meterAt('engrave',2),[change('engrave',-2),hit(10,'spirit'),soul(1)],[hit(6,'spirit')])],{cost:1,uses:4})
 ]},

 'thunder-eagle':{name:'雷鹰',identity:'把高处电线接到敌身：顺势接线和抢先闪落不同。',element:'plain',hp:43,speed:6,moves:[
  move('t-eagle-skim','擦崖拾电',1,'物攻7、回灵1；敌手准备蓄势时留一道引雷线至下一轮。',[anim('te-wingtip-skid'),hit(7),soul(1),cond(chosen('windup'),[flag('te-wire',1,'foe')])]),
  move('t-eagle-belly','收翼负云',2,'挡8物攻；对手预告重招时不挡物攻，改挡9魂技。回灵1。',[anim('te-folded-breast'),cond(chosen('heavy'),[ward(0,9,9)],[ward(8,0,8)]),soul(1)],{cooldown:1,tag:'ward'}),
  move('t-eagle-drop','断线闪落',1,'物攻9；对方有引雷线则改为17并穿盾2，用掉引雷线。',[anim('te-hook-dive'),cond(has('te-wire','foe'),[clear('te-wire','foe'),hit(17,'physical',{pierce:2})],[hit(9)])],{cost:2,tag:'heavy'}),
  move('t-eagle-return','浮空折返',-2,'对方先动且未伤你，物攻13；否则只回来换气，魂攻4、回灵2。',[anim('te-air-u-turn'),cond({acted:true,takenAtMost:0},[hit(13)],[hit(4,'spirit'),soul(2)])],{uses:3,tag:'tempo'})
 ]},
 'sea-dragon':{name:'海龙',identity:'水压可蓄可泄；顶流和回流是两种花法，水伤被克时仍有躯体撞击。',element:'water',hp:46,speed:3,meters:{head:{name:'水压',max:3}},moves:[
  move('s-dragon-surge','拱背提潮',0,'水魂技7，回灵1。真实伤到敌手则加一级水压。',[anim('sd-backwave'),hit(7,'spirit'),soul(1),cond({lastHit:1},[change('head',1)])]),
  move('s-dragon-trough','伏涡纳流',2,'挡8魂技或5物攻；迎重招多收一级水压，回灵1。',[anim('sd-inward-coil'),ward(5,8,8),cond(chosen('heavy'),[change('head',1)]),soul(1)],{cooldown:1,tag:'ward'}),
  move('s-dragon-tail','逆流侧摆',0,'物攻9；水压足两级时卸两级，改为物攻16穿4盾。',[anim('sd-tail-slingshot'),cond(meterAt('head',2),[change('head',-2),hit(16,'physical',{pierce:4})],[hit(9)])],{cost:1}),
  move('s-dragon-column','海槽翻脊',-2,'水魂技10，每级水压另外加3点威力；发招后完全泄压。',[anim('sd-upspout'),hit(10,'spirit',{fromMeter:{id:'head',step:3,label:'水压'}}),change('head',-3)],{cost:2,uses:3,tag:'heavy'})
 ]},
 'sea-horse':{name:'海马',identity:'卷尾把敌冲拖成慢回合。贴底保持安稳，但早出会破坏节拍。',element:'water',hp:44,speed:2,moves:[
  move('s-horse-piston','吻管吐流',0,'物攻7、回灵1；对方已出手且这轮没伤你，给自己留卷尾至下轮。',[anim('sh-tube-pulse'),hit(7),soul(1),cond({acted:true,takenAtMost:0},[flag('sh-coiled',1)])]),
  move('s-horse-curl','卷尾伏底',3,'挡9物攻或4魂技。自己卷尾至下轮、回灵1。',[anim('sh-tail-grip'),ward(9,4,9),flag('sh-coiled',1),soul(1)],{cooldown:2,tag:'ward'}),
  move('s-horse-sweep','贴砂逆蹬',-2,'后手物攻8；若对方动过且自己已卷尾，物攻15、穿3盾并展开尾巴。',[anim('sh-sand-uncurl'),cond({all:[has('sh-coiled'),moved]},[clear('sh-coiled'),hit(15,'physical',{pierce:3})],[hit(8)])],{cost:1}),
  move('s-horse-snub','短吻截涌',1,'水魂技8；尚未出手的重招减弱4，再用吻部点出额外物攻3。',[anim('sh-stop-jet'),hit(8,'spirit'),cond({unactedTag:'heavy'},[damp(4),hit(3)])],{cost:2,uses:3,tag:'counter'})
 ]},
 'sea-star':{name:'海星',identity:'腕力由慢步回收；可把腕力旋到击面，也可卸腕续航。',element:'water',hp:46,speed:1,meters:{arms:{name:'展腕',max:5}},moves:[
  move('s-star-fans','触腕试沙',0,'物攻7、回灵1；对手已动则展开一腕。',[anim('ss-three-arm-crawl'),hit(7),soul(1),cond(moved,[change('arms',1)])]),
  move('s-star-pinch','五腕收盘',3,'共享挡8物攻或8魂技；对方无伤行动时趁势展开两腕。',[anim('ss-five-arm-rosette'),ward(8,8,8),cond(chosen(['ward','windup']),[change('arms',2)])],{cooldown:1,tag:'ward'}),
  move('s-star-turn','贴岩翻盘',-1,'水魂技8，每条展腕补2点，随后收两条腕（不必清空）。',[anim('ss-pentagonal-invert'),hit(8,'spirit',{fromMeter:{id:'arms',step:2,label:'展腕'}}),change('arms',-2)],{cost:1,tag:'heavy'}),
  move('s-star-regrow','侧腕归位',2,'展三腕才恢复9、回灵2并收三腕；不足三腕只回3体力。',[anim('ss-regrow-edge'),cond(meterAt('arms',3),[change('arms',-3),heal(9),soul(2)],[heal(3)])],{uses:2,tag:'mend'})
 ]},
 'manta':{name:'魔鬼鱼',identity:'顺势滑翔积低流；抬翼越过挡堤，从低处收鳍反更省力。',element:'water',hp:43,speed:5,moves:[
  move('manta-glide','翻鳍贴流',1,'物攻6、回灵1；先于对手时留贴流两轮。',[anim('ma-wing-camber'),hit(6),soul(1),cond({unacted:true},[flag('ma-draft',2)])]),
  move('manta-rise','挑翼过堤',0,'物攻9；贴流时面对护盾，展开成物攻15并穿6盾，失去贴流。',[anim('ma-overbank-roll'),cond({all:[has('ma-draft'),chosen('ward')]},[clear('ma-draft'),hit(15,'physical',{pierce:6})],[hit(9)])],{cost:1}),
  move('manta-shadow','阔鳍低伏',2,'共享挡6物攻或4魂技，回灵2；潜流仍在时额外抬高本轮魂盾至10。',[anim('ma-wing-shadow'),cond(has('ma-draft'),[ward(6,10,10)],[ward(6,4,6)]),soul(2)],{cooldown:1,tag:'ward'}),
  move('manta-double','头鳍抄流',-1,'先以水魂技9引开目光；此轮确实伤到敌手且漂在贴流中，再补实体6并耗掉贴流。',[anim('ma-cephalic-snap'),hit(9,'spirit'),cond({all:[has('ma-draft'),{lastHit:1}]},[clear('ma-draft'),hit(6)])],{cost:2,uses:3,tag:'heavy'})
 ]},
 'gold-croc':{name:'黄金鳄王',identity:'硬背接击磨出齿隙，闭颚的时机比连咬更重要。',element:'plain',hp:49,speed:2,meters:{teeth:{name:'齿势',max:2,endGain:{flag:'gc-lock',blockedAtLeast:5,takenAtMost:5,delta:1}}},moves:[
  move('g-croc-tooth','低吻磕石',0,'物攻8、回灵1。',[anim('gc-graze-snout'),hit(8),soul(1)]),
  move('g-croc-ridge','金脊防翻',3,'挡至11物攻或6魂技；挡住至少5且漏血不超过5，轮末积一齿势。',[anim('gc-armour-roll'),ward(11,6,11),flag('gc-lock',0)],{cooldown:1,tag:'ward'}),
  move('g-croc-bite','闭颚震锁',1,'无齿势只物攻8；有齿势则耗1、物攻15，令尚未出手的重招减弱3。',[anim('gc-jaw-latch'),cond(meterAt('teeth',1),[change('teeth',-1),hit(15),cond({unactedTag:'heavy'},[damp(3)])],[hit(8)])],{cost:2}),
  move('g-croc-roll','翻身扫湾',-2,'物攻10＋每齿势3点；旋身不耗齿，但因反转自身失2点体力。',[anim('gc-death-roll'),hit(10,'physical',{fromMeter:{id:'teeth',step:3,label:'齿势'}}),heal(-2)],{cost:1,uses:3,tag:'heavy'})
 ]},
 'azure-bird':{name:'青鸾',identity:'把翼面抬到两种不同攻角。太早划落会丢掉环流。',element:'wood',hp:44,speed:5,moves:[
  move('azure-crest','抬冠拢风',0,'木魂技7、回灵1；敌手已有行动时更容易借风，留环流至下轮。',[anim('az-lift-crest'),hit(7,'spirit'),soul(1),cond(moved,[flag('az-gyre',1)])]),
  move('azure-tilt','斜翼读崖',3,'回灵2，留两轮斜翼；只有面对普通或重招才挡9魂技。',[anim('az-bank-high'),soul(2),flag('az-bank',2),cond(chosen(['strike','heavy']),[ward(0,9,9)])],{cooldown:2,tag:'tempo'}),
  move('azure-cross','回旋交翼',-2,'既有环流又有斜翼时以物攻17穿4盾并耗双势；否则物攻10。',[anim('az-cross-wing'),cond({all:[has('az-gyre'),has('az-bank')]},[clear('az-gyre'),clear('az-bank'),hit(17,'physical',{pierce:4})],[hit(10)])],{cost:1,tag:'heavy'}),
  move('azure-stream','巡风剪羽',1,'木魂技9；若斜翼还在，对未出手的蓄势另回1灵并阻其留势。',[anim('az-shear-feathers'),hit(9,'spirit'),cond({all:[has('az-bank'),{unactedTag:'windup'}]},[soul(1),flag('snagged',0,'foe')])],{cost:2,uses:3,tag:'counter'})
 ]},
 'flame-lion':{name:'烈焰雄狮',identity:'受击之后才抖出鬃火；不必烧尽每一丝火，也可用肩扑破盾。',element:'fire',hp:47,speed:4,meters:{mane:{name:'鬃火',max:3}},moves:[
  move('fl-lion-rake','鬃侧扫掌',0,'物攻8、回灵1；本轮先挨打才积一层鬃火。',[anim('fl-mane-ripple'),hit(8),soul(1),cond({not:{takenAtMost:0}},[change('mane',1)])]),
  move('fl-lion-shake','抖鬃拦烬',2,'挡火魂技与其他魂攻至10，物攻至4。回灵1；敌手预告重招才添一层鬃火。',[anim('fl-splay-mane'),ward(4,10,10),soul(1),cond(chosen('heavy'),[change('mane',1)])],{cooldown:1,tag:'ward'}),
  move('fl-lion-shoulder','肩扑破罩',0,'物攻10；有鬃火且敌手计划架盾时，耗一层、物攻15并穿5盾。',[anim('fl-shoulder-crush'),cond({all:[meterAt('mane',1),chosen('ward')]},[change('mane',-1),hit(15,'physical',{pierce:5})],[hit(10)])],{cost:2}),
  move('fl-lion-sweep','鬃火横扫',-1,'火魂技8，按鬃火每层补4点，使用后灭掉一层。',[anim('fl-burning-arc'),hit(8,'spirit',{fromMeter:{id:'mane',step:4,label:'鬃火'}}),change('mane',-1)],{cost:1,uses:3,tag:'heavy'})
 ]},
 'blood-puffer':{name:'刺血河豚',identity:'先鼓囊则可放气闪过；收住尖刺、挡住物攻和顶出尖刺并不是同一步。',element:'water',hp:46,speed:2,moves:[
  move('b-puffer-quill','短刺试压',0,'物攻7、回灵1；对手先攻击你且没造成实伤才留鼓囊。',[anim('bp-short-quill'),hit(7),soul(1),cond({all:[moved,chosen('strike'),{takenAtMost:0}]},[flag('bp-bloat',1)])]),
  move('b-puffer-bloat','吸流鼓囊',3,'挡10物攻或5魂技、留鼓囊到下轮；不回灵。',[anim('bp-expand-sac'),ward(10,5,10),flag('bp-bloat',1)],{cooldown:1,tag:'ward'}),
  move('b-puffer-exhale','急缩穿隙',2,'有鼓囊可耗掉它，物攻11、回灵2。无鼓囊仅物攻5、回灵1。',[anim('bp-snap-deflate'),cond(has('bp-bloat'),[clear('bp-bloat'),hit(11),soul(2)],[hit(5),soul(1)])],{uses:3}),
  move('b-puffer-spray','回身排刺',-2,'先水魂攻6，再物攻7；有鼓囊时实体刺穿5盾并耗囊。两击共用同一面盾。',[anim('bp-radial-spines'),hit(6,'spirit'),cond(has('bp-bloat'),[clear('bp-bloat'),hit(7,'physical',{pierce:5})],[hit(7)])],{cost:2,tag:'heavy'})
 ]},
 'blood-bear':{name:'血魔狂熊',identity:'不只是越怒越打：真实挨打的当轮，后手反掌才能借力；鲁莽会露空。',element:'plain',hp:49,speed:1,moves:[
  move('bb-earthen','踏土探掌',0,'物攻8、回灵1；本轮已损失体力时额外回灵1。',[anim('bb-paw-plant'),hit(8),soul(1),cond({not:{takenAtMost:0}},[soul(1)])]),
  move('bb-cover','交臂压息',3,'共享挡9物攻或9魂技。敌手预告蓄势时，不白等，额外恢复4、回灵1。',[anim('bb-cross-forearms'),ward(9,9,9),cond(chosen('windup'),[heal(4),soul(1)])],{cooldown:1,tag:'ward'}),
  move('bb-return','反势抱摔',-2,'慢物攻9，本轮已经损失的体力额外折算至多7点。',[anim('bb-clinch-return'),hit(9,'physical',{bonus:'taken',cap:7})],{cost:2,tag:'heavy'}),
  move('bb-rampage','横步砸落',1,'快物攻12；对面若架盾，你亏3体力（不是无代价穿盾）。',[anim('bb-stomp-lateral'),hit(12),cond(chosen('ward'),[heal(-3)])],{cost:1,uses:3})
 ]},
 'black-leopard':{name:'黑纹鬼豹',identity:'把斑影留给对手暴起的前一刻。真正的优势是抢进后延迟收爪。',element:'plain',hp:43,speed:6,moves:[
  move('bl-corkscrew','黑纹踏斑',1,'物攻7、回灵1；对手还没行动且预告普通或重攻，留斑至下轮。',[anim('bl-stalking-stride'),hit(7),soul(1),cond({all:[{unacted:true},chosen(['strike','heavy'])]},[flag('bl-mark',1)])]),
  move('bl-shoulders','伏肩藏尾',3,'只挡实体攻击至10；若敌手预告魂系重招，不挡实体，改令其基础减7。',[anim('bl-shoulder-crouch'),cond(chosen('heavy'),[damp(7)],[ward(10,0,10)])],{cooldown:2,tag:'counter'}),
  move('bl-fringe','延步抹斑',-2,'有斑且敌已出手，物攻15、回灵1，并耗斑；否则物攻8。',[anim('bl-slow-hookstep'),cond({all:[has('bl-mark'),moved]},[clear('bl-mark'),hit(15),soul(1)],[hit(8)])],{cost:1}),
  move('bl-out','纵身跃壳',1,'物攻10穿3盾；敌手预告护盾或蓄势，另恢复4（避开反打）。',[anim('bl-vault-rib'),hit(10,'physical',{pierce:3}),cond(chosen(['ward','windup']),[heal(4)])],{cost:2,uses:3,tag:'tempo'})
 ]},
 'fire-kite':{name:'烈火灵鸢',identity:'先探热流才可逼得俯冲更快；逆向飞羽可以只退不烧。',element:'fire',hp:44,speed:5,moves:[
  move('fk-thermal','拾暖盘翼',0,'火魂技7、回灵1；敌预告不伤人时回旋安稳，再留暖升至下轮。',[anim('fk-thermal-circle'),hit(7,'spirit'),soul(1),cond(chosen(['ward','windup']),[flag('fk-lift',1)])]),
  move('fk-flee','撤翼回光',2,'共享挡6物攻或8魂技，回灵1；有暖升时额外恢复4但失去暖升。',[anim('fk-turn-wingtip'),ward(6,8,8),soul(1),cond(has('fk-lift'),[clear('fk-lift'),heal(4)] )],{cooldown:1,tag:'ward'}),
  move('fk-descend','抢天斜降',-2,'物攻10；持暖升时优先从−2变+2，物攻15并耗暖升。',[anim('fk-slant-drop'),cond(has('fk-lift'),[clear('fk-lift'),hit(15)],[hit(10)])],{priorityByFlag:{id:'fk-lift',priority:2},cost:2,tag:'heavy'}),
  move('fk-kick','尾叉扣焰',-1,'先物攻6；若被盾完全挡住，就不烧魂火，改为回灵2；否则补火魂技6。',[anim('fk-fork-tail-jab'),hit(6),cond({lastHit:1},[hit(6,'spirit')],[soul(2)])],{cost:1,uses:3})
 ]},
 'white-drake':{name:'白甲地龙',identity:'把瓦状甲片立在地脊上，先接实打再考虑用剩甲卸力或顶开盾。',element:'plain',hp:50,speed:1,meters:{plates:{name:'余甲',max:3,endGain:{flag:'wd-ridge',blockedAtLeast:3,takenAtMost:4,delta:1}}},moves:[
  move('wd-ridge','立片迎地',2,'共享挡9魂技或7物攻；实挡3以上且漏血至多4时，立起一枚余甲。',[anim('wd-back-plate-rise'),ward(7,9,9),flag('wd-ridge',0)],{cooldown:1,tag:'ward'}),
  move('wd-rake','低脊推瓦',0,'物攻8、回灵1；对手蓄势后打中则立起一枚余甲。',[anim('wd-foreclaw-rake'),hit(8),soul(1),cond({all:[chosen('windup'),{lastHit:1}]},[change('plates',1)])]),
  move('wd-pivot','换甲拆力',3,'若至少一枚余甲且敌将出重招，耗一枚减敌基础6并回灵1；否则只挡5物攻。',[anim('wd-shed-armoured-side'),cond({all:[meterAt('plates',1),{unactedTag:'heavy'}]},[change('plates',-1),damp(6),soul(1)],[ward(5,0,5)])],{cooldown:1,tag:'counter'}),
  move('wd-shove','拱甲推山',-2,'物攻10，每枚余甲额外补3点；敌架盾会耗一枚甲来穿3盾。',[anim('wd-plated-head-push'),cond(chosen('ward'),[hit(10,'physical',{pierce:3,fromMeter:{id:'plates',step:3,label:'余甲'}}),change('plates',-1)],[hit(10,'physical',{fromMeter:{id:'plates',step:3,label:'余甲'}})])],{cost:2,tag:'heavy',uses:3})
 ]},
 'dark-turtle':{name:'玄龟',identity:'用折颈和翻壳交换先后手；甲壳不蓄层数，重点是躲过上一次之后再顶开。',element:'water',hp:50,speed:1,moves:[
  move('dt-head','探颈踏水',0,'物攻8、回灵1；敌先行动后，此轮不伤你才保持足位到下轮。',[anim('dt-neck-step'),hit(8),soul(1),cond({acted:true,takenAtMost:0},[flag('dt-foot',1)])]),
  move('dt-shell','折颈斜壳',3,'挡11物攻或6魂技。保持旧足位时改挡10魂攻或6物攻。',[anim('dt-head-retract'),cond(has('dt-foot'),[ward(6,10,10)],[ward(11,6,11)])],{cooldown:1,tag:'ward'}),
  move('dt-push','壳缘顶浪',-2,'水魂技9；有足位时，耗掉足位并改为物攻14穿5盾。',[anim('dt-rim-pivot'),cond(has('dt-foot'),[clear('dt-foot'),hit(14,'physical',{pierce:5})],[hit(9,'spirit')])],{cost:1,tag:'heavy'}),
  move('dt-river','止足长息',1,'回灵2；对手计划蓄势则另恢复6，保持足位到下轮。',[anim('dt-underwater-breath'),soul(2),cond(chosen('windup'),[heal(6),flag('dt-foot',1)])],{uses:2,tag:'mend'})
 ]},
 'swan':{name:'天鹅',identity:'水面飞行的反转点不在蓄力，而在上一击有没有把回身用掉。',element:'plain',hp:46,speed:4,moves:[
  move('sw-neck','掠水垂颈',0,'物攻7、回灵1。若对手速度快于你，另留回旋至下轮。',[anim('sw-lowered-neck-glide'),hit(7),soul(1),cond({fasterFoe:true},[flag('sw-turn',1)])]),
  move('sw-paddle','踏水反进',3,'挡7物攻或7魂技，成功与否都留回旋到下轮，但冷却2轮。',[anim('sw-webbed-counterstep'),ward(7,7,7),flag('sw-turn',1)],{cooldown:2,tag:'ward'}),
  move('sw-crescent','展翅回环',1,'物攻9；先手且有回旋改物攻14并耗掉，晚动则不耗回旋。',[anim('sw-half-loop-overhead'),cond({all:[has('sw-turn'),{unacted:true}]},[clear('sw-turn'),hit(14)],[hit(9)])],{cost:1}),
  move('sw-fringe','轻羽归流',-2,'魂技8，若轮到你时未受实伤，额外回灵1并恢复5。',[anim('sw-feather-rest'),hit(8,'spirit'),cond({takenAtMost:0},[heal(5),soul(1)])],{uses:3,tag:'mend'})
 ]},
 'black-yao':{name:'黑妖',identity:'影幕藏在你和敌人之间，只在读对架势时留下；拉幕可以反制重招，也可以切断对手盾线。',element:'plain',hp:44,speed:5,moves:[
  move('by-rag','投面折帘',0,'魂技7、回灵1；对面架盾会留影幕一轮。',[anim('by-mask-flick'),hit(7,'spirit'),soul(1),cond(chosen('ward'),[flag('by-curtain',1)])]),
  move('by-glow','指缝收影',2,'挡5物攻或9魂攻。对方蓄势时添影幕至两轮，无额外攻击。',[anim('by-finger-gather'),ward(5,9,9),cond(chosen('windup'),[flag('by-curtain',2)])],{cooldown:1,tag:'ward'}),
  move('by-side','卸幕断招',3,'有影幕且对手未出重招时耗幕，削弱其基础8；不满足则只物攻5、回1灵。',[anim('by-curtain-tear'),cond({all:[has('by-curtain'),{unactedTag:'heavy'}]},[clear('by-curtain'),damp(8)],[hit(5),soul(1)])],{cost:1,uses:2,tag:'counter'}),
  move('by-muffle','隔幕反刃',-1,'没有影幕只魂技9；耗影幕改物攻15，能穿4盾。',[anim('by-mask-underhand'),cond(has('by-curtain'),[clear('by-curtain'),hit(15,'physical',{pierce:4})],[hit(9,'spirit')])],{cost:2,tag:'heavy'})
 ]},
 'star-furnace':{name:'天星炉',identity:'三格炉温会在不添火时降下。出路是留一格做冷铁，不是总添到最热。',element:'fire',hp:47,speed:2,meters:{heat:{name:'炉温',max:3,idleDecay:1}},moves:[
  move('sf-bellows','屈柄压风',0,'物攻7、回灵1，添炉温1（本轮不降温）。',[anim('sf-bellows-push'),hit(7),soul(1),change('heat',1)]),
  move('sf-coal','盖炉收焰',2,'物攻7或魂攻9的共享盾；对面将出重招时，从炉盖添炉温2。',[anim('sf-lid-lock'),ward(7,9,9),cond(chosen('heavy'),[change('heat',2)])],{cooldown:1,tag:'ward'}),
  move('sf-cast','冷铁定模',-1,'物攻9；有炉温可耗1改物攻14，立即回灵1（轮末仍会降温）。',[anim('sf-quench-pour'),cond(meterAt('heat',1),[change('heat',-1),hit(14),soul(1)],[hit(9)])],{cost:1}),
  move('sf-draft','推盖出焰',0,'火魂技9，按每格炉温再补3点威力；清空炉温。满炉使用会自损3。',[anim('sf-open-hot-lid'),hit(9,'spirit',{fromMeter:{id:'heat',step:3,label:'炉温'}}),cond(meterAt('heat',3),[heal(-3)]),change('heat',-3)],{cost:2,uses:3,tag:'heavy'})
 ]},
 'sky-vine':{name:'天青藤',identity:'借对方护盾后的空面攀援，挂不住就不要硬扯。拆旧藤结可拖重招或织隔障。',element:'wood',hp:46,speed:4,moves:[
  move('sv-finger','卷梢攀点',0,'物攻7、回灵1；对方架盾时从侧边钩住藤结到下两轮。',[anim('sv-search-tip'),hit(7),soul(1),cond(chosen('ward'),[flag('sv-loop',2)])]),
  move('sv-under','牵藤搭栅',2,'无藤结挡8魂攻或4物攻；有藤结则消耗，改挡12魂攻或9物攻。',[anim('sv-woven-lattice'),cond(has('sv-loop'),[clear('sv-loop'),ward(9,12,12)],[ward(4,8,8)])],{cooldown:1,tag:'ward'}),
  move('sv-stop','急绷断势',3,'对面尚未出重招且有藤结，耗结减基础6、物攻5；否则物攻7。',[anim('sv-cinch-line'),cond({all:[has('sv-loop'),{unactedTag:'heavy'}]},[clear('sv-loop'),damp(6),hit(5)],[hit(7)])],{cost:1,uses:3,tag:'counter'}),
  move('sv-drag','翻架合藤',-1,'木魂技9；有藤结不消耗，另补实体物攻6；每次攻击分别走护盾。',[anim('sv-flip-trellis'),hit(9,'spirit'),cond(has('sv-loop'),[hit(6)])],{cost:2,tag:'heavy'})
 ]},
 'dragon-wand':{name:'龙杖',identity:'用杖尺敲出上段与下段。敲不到的时候转杖绕盾，不靠龙形特效冒充新招。',element:'plain',hp:46,speed:4,moves:[
  move('dw-top','龙首点尺',1,'物攻7、回灵1，记录上刻到下轮；如果已有下刻，物攻改9。',[anim('dw-crest-upper-touch'),cond(has('dw-low'),[hit(9)],[hit(7)]),flag('dw-top',1),soul(1)]),
  move('dw-bottom','杖根下刻',-1,'魂技7，记录下刻至下两轮；若手上有上刻，额外回2灵，否则回1灵。',[anim('dw-footmeasure'),hit(7,'spirit'),cond(has('dw-top'),[soul(2)],[soul(1)]),flag('dw-low',2)]),
  move('dw-rack','横杖换面',3,'挡9物攻或7魂攻，敌架盾时不耗两刻，反保住上刻至下一轮。',[anim('dw-quarterturn-crossbar'),ward(9,7,9),cond(chosen('ward'),[flag('dw-top',1)])],{cooldown:1,tag:'ward'}),
  move('dw-sweep','双刻借脊',0,'物攻9、穿2盾；手上双刻全在，耗掉双刻打物攻16、穿6盾。',[anim('dw-carved-ridge-sweep'),cond({all:[has('dw-top'),has('dw-low')]},[clear('dw-top'),clear('dw-low'),hit(16,'physical',{pierce:6})],[hit(9,'physical',{pierce:2})])],{cost:2,tag:'heavy'})
 ]},
 'snake-wand':{name:'蛇杖',identity:'杖头偏斜制造长度错觉：只有先屈再点才算过盾，正面置杖也能稳妥活下来。',element:'plain',hp:45,speed:4,moves:[
  move('swand-tenon','折杖藏钩',1,'物攻7、回灵1；先动且敌还要攻击时，在下轮前保留钩势。',[anim('snw-elbow-hook'),hit(7),soul(1),cond({all:[{unacted:true},chosen(['heavy','strike'])]},[flag('snw-hook',1)])]),
  move('swand-still','静杖顶地',3,'挡8魂攻或5物攻；对手蓄势时回灵2，不伤对手。',[anim('snw-ground-anchor'),ward(5,8,8),cond(chosen('windup'),[soul(2)])],{cooldown:1,tag:'ward'}),
  move('swand-lift','钩头起落',-1,'物攻9。有钩势时先进行物攻11穿4盾，后附魂攻4，并耗掉钩势。',[anim('snw-hooktip-flick'),cond(has('snw-hook'),[clear('snw-hook'),hit(11,'physical',{pierce:4}),hit(4,'spirit')],[hit(9)])],{cost:2,tag:'heavy'}),
  move('swand-side','借力借声',-2,'魂技8；本轮若已受伤，按受伤量额外补至多5，但不恢复体力。',[anim('snw-staff-rebound'),hit(8,'spirit',{bonus:'taken',cap:5})],{cost:1,uses:3})
 ]},
 'dream':{name:'残梦',identity:'把余梦放到对手已经出完的一轮。追击会截断余梦，也可拿来交换反势。',element:'plain',hp:45,speed:3,moves:[
  move('dream-drop','坠镜拾梦',-1,'魂攻8、回灵1；对方已动且没打伤你才能留残页至下轮。',[anim('dr-falling-shards'),hit(8,'spirit'),soul(1),cond({acted:true,takenAtMost:0},[flag('dr-page',1)])]),
  move('dream-fold','合镜剪重',3,'若留着残页且敌重招尚未出手，耗页令它基础减7，同时挡5物攻；否则共享挡6物攻、6魂攻。',[anim('dr-close-shard-fan'),cond({all:[has('dr-page'),{unactedTag:'heavy'}]},[clear('dr-page'),damp(7),ward(5,0,5)],[ward(6,6,6)])],{cooldown:1,tag:'counter'}),
  move('dream-flip','翻页实体',1,'物攻8；耗残页改为物攻14穿3盾，敌手若计划架盾另回灵1。',[anim('dr-single-page-flip'),cond(has('dr-page'),[clear('dr-page'),hit(14,'physical',{pierce:3}),cond(chosen('ward'),[soul(1)])],[hit(8)])],{cost:2}),
  move('dream-return','碎镜缝边',-2,'魂攻7；若轮到你且本轮未受实伤，恢复5；若挨打，则额外物攻4（不治疗）。',[anim('dr-stitch-mirror'),hit(7,'spirit'),cond({takenAtMost:0},[heal(5)],[hit(4)])],{cost:1,uses:3,tag:'mend'})
 ]},
 'gem':{name:'宝石',identity:'棱光只记录一面的打法，换面而非复制上一轮才有收益。',element:'plain',hp:46,speed:3,moves:[
  move('gem-polish','磨边打面',0,'物攻7、回灵1；若刚用过折色，耗色谱、物攻10并穿2盾。',[anim('gm-grind-angle'),cond(has('gm-band'),[clear('gm-band'),hit(10,'physical',{pierce:2})],[hit(7)]),soul(1)]),
  move('gem-face','翻色替面',1,'魂攻7、留色谱至下两轮；对方若已备护盾，为折损额外回灵1。',[anim('gm-prism-face'),hit(7,'spirit'),flag('gm-band',2),cond(chosen('ward'),[soul(1)])],{uses:4}),
  move('gem-shell','错棱叠层',3,'默认共享盾6/6；若有色谱，耗色谱以物盾5、魂盾12立壳并回1灵。',[anim('gm-laminate-shell'),cond(has('gm-band'),[clear('gm-band'),ward(5,12,12),soul(1)],[ward(6,6,6)])],{cooldown:1,tag:'ward'}),
  move('gem-split','断面反折',-2,'魂攻10；若有色谱且本轮没有受体力伤，耗色谱改为魂攻15，接着物攻4。',[anim('gm-double-refraction'),cond({all:[has('gm-band'),{takenAtMost:0}]},[clear('gm-band'),hit(15,'spirit'),hit(4)],[hit(10,'spirit')])],{cost:2,tag:'heavy'})
 ]},

});
const ENCOUNTERS={
 ford:{name:'林溪浅滩',spirit:'溪岩獭',model:'arena-otter',terrain:'forest-stream',element:'water',speed:2,hp:32,
   lore:'退水后，那三枚卵总被溪石带来的涌浪推离凹窝，溪岩獭只好抱石垫住缺口。',after:'你从浅处绕开石窝。溪岩獭松开前掌，让你踩过一排露水的踏石。',hint:'潜泳没有伤害：可铺种、立砧或追击；看见下轮抬头再防守。',
   moves:[
   move('splash','水尾拍击',0,'物攻9。',[hit(9)]),
   move('wait','潜泳蓄势',0,'现在不打；下轮逆流重拍加6。',[cond({not:{flag:'snagged'}},[flag('rush',1)])],{tag:'windup'}),
   move('surge','逆流重拍',-1,'水魂技11；若仍有潜泳加成，改为17。',[cond(has('rush'),[clear('rush'),hit(17,'spirit')],[hit(11,'spirit')])],{tag:'heavy'}),
   move('shell','抱石护窝',2,'挡最多9点物攻或6点魂技。',[ward(9,6,9)],{tag:'ward'})],
   cycle:['splash','wait','surge','shell','splash']},
 ridge:{name:'剪风山脊',spirit:'松翼纸鸢',model:'arena-kite',terrain:'wind-ridge',element:'wood',speed:4,hp:37,
   lore:'岩缝里有个纸窝。松翼纸鸢把每一阵横风写在纸边，风急时会把翅膀合成瓦片。',after:'你等后一阵横风过了才离开。纸鸢捡回一截松枝，塞到离风口更远的窝底。',hint:'纸翼挡单击，但护盾只是一层。双段能磨掉它；盘旋后准备接住俯冲。',
   moves:[
   move('sweep','侧翼拂击',0,'物攻9。',[hit(9)]),
   move('windbreak','折翼挡风',2,'总共只挡6点，无论打几次。',[ward(6,6,6)],{tag:'ward'}),
   move('hover','贴崖盘旋',0,'现在不打，下轮魂技多4。',[cond({not:{flag:'snagged'}},[flag('gust',1)])],{tag:'windup'}),
   move('dive','燕尾俯冲',-1,'藤魂技13；借到风则改为17。',[cond(has('gust'),[clear('gust'),hit(17,'spirit')],[hit(13,'spirit')])],{tag:'heavy'}),
   move('gust','回转甩翼',1,'物攻10，跑得快。',[hit(10)])],
   cycle:['sweep','windbreak','hover','dive','sweep','gust']},
 kiln:{name:'提灯林道',spirit:'赤盏灯灵',model:'arena-lantern',terrain:'lantern-wood',element:'fire',speed:3,hp:39,
   lore:'夜落以后，藤墙长得一样。小灯灵每隔几步点一只暗盏，给晚归的小兽留路标。',after:'你把掀翻的灯罩扶好。它吹灭过亮的一盏，树根下露出回村的小径。',hint:'灯盏先暗才炸亮。打掉本轮亮度或挡住魂技，单靠连续物攻容易被灼伤。',
   moves:[
   move('spark','拂出火星',0,'火魂技8。',[hit(8,'spirit')]),
   move('prime','收火入盏',0,'本轮没有伤害；下轮重焰增加7点。',[cond({not:{flag:'snagged'}},[flag('flame',1)])],{tag:'windup'}),
   move('flare','灯芯重焰',-1,'火魂技12；蓄亮时19。',[cond(has('flame'),[clear('flame'),hit(19,'spirit')],[hit(12,'spirit')])],{tag:'heavy'}),
   move('fence','合盏',2,'挡6物攻或9魂技。',[ward(6,9,9)],{tag:'ward'})],
   cycle:['spark','prime','flare','fence','spark']}
};
function beginning(id,area){
 const ks=KITS[id], f=ENCOUNTERS[area];
 if(!ks||!f)throw new Error('此武魂或场景尚无专属实战规则');
 const side=(id,hp,energy)=>({id,hp,max:hp,energy,flags:{},used:{},ready:{}});
 const you=side(id,ks.hp,1);
 if(ks.meters)you.meters=Object.fromEntries(Object.keys(ks.meters).map(key=>[key,0]));
 if(ks.rememberDamage)you.recentDamage=0;
 return {rev:2,id,area,turn:1,life:ks.hp,foe:f.hp,energy:1,result:'live',you,them:side(area,f.hp,0)};
}
const index=(list,id)=>list.find(m=>m.id===id);
function legal(s,id){
 const m=index(KITS[s.id].moves,id);
 return s.result==='live'&&!!m&&s.you.energy>=m.cost&&(!m.uses||(s.you.used[id]||0)<m.uses)&&
  s.turn>=(s.you.ready[id]||1);
}
function pattern(s){
 const a=ENCOUNTERS[s.area],id=a.cycle[(s.turn-1)%a.cycle.length];
 return index(a.moves,id);
}
function resolve(s,act,override){
 if(!legal(s,act))return null;
 const k=KITS[s.id], foe=ENCOUNTERS[s.area], c={you:k,them:foe};
 const p=index(k.moves,act), v=override?index(foe.moves,override):pattern(s);
 if(!v)throw new Error('未知对手招式');
 const picks={you:p,them:v}, t=s.turn;
 const dup=a=>({...a,flags:{...a.flags},used:{...a.used},ready:{...a.ready},...(a.meters?{meters:{...a.meters}}:{})});
 const st={...s,you:dup(s.you),them:dup(s.them)};
 const fresh=()=>({shell:null,lastHit:0,lastHeal:0,taken:0,blocked:0,damp:0,acted:false,gained:new Set()});
 const rec={you:fresh(),them:fresh()}, events=[];
 const e=(kind,side,extra={})=> {
  const self=st[side];const who=side==='you'?k.name:foe.spirit;
  events.push({kind,side,who,damage:0,hit:null,hp:self.hp,healHP:0,energy:self.energy,...extra});
 };
 const across=a=>a==='you'?'them':'you';
 const flagAlive=(a,id)=>Object.hasOwn(st[a].flags,id)&&st[a].flags[id]>=t;
 function test(a,tst){
  const b=across(a), rb=rec[b];
  if(tst.aAny&&!tst.aAny.some(rule=>test(a,rule)))return false;
  if(tst.aFoeHpAtMost!==undefined&&st[b].hp>tst.aFoeHpAtMost)return false;
  if(tst.aSelfHpAtMost!==undefined&&st[a].hp>tst.aSelfHpAtMost)return false;
  if(tst.aParity && (t%2===1?'odd':'even')!==tst.aParity)return false;
  if(tst.not)return !test(a,tst.not);
  if(tst.all&&!tst.all.every(z=>test(a,z)))return false;
  if(tst.acted&&!rb.acted)return false;
  if(tst.foeElement&&tst.foeElement!==c[b].element)return false;
  if(tst.fasterFoe&&!(c[b].speed>c[a].speed))return false;
  if(tst.takenAtMost!==undefined&&rec[a].taken>tst.takenAtMost)return false;
  if(tst.healedAtLeast!==undefined&&rec[a].lastHeal<tst.healedAtLeast)return false;
  if(tst.meter&&(st[a].meters?.[tst.meter]||0)<tst.atLeast)return false;
  if(tst.flag&&!flagAlive(tst.side==='foe'?b:a,tst.flag))return false;
  if(tst.tag&&![tst.tag].flat().includes(picks[b].tag))return false;
  if(tst.unactedTag&&(rb.acted||picks[b].tag!==tst.unactedTag))return false;
  if(tst.unacted&&rb.acted)return false;
  if(tst.lastHit&&rec[a].lastHit<tst.lastHit)return false;
  return true;
 }
 function lose(a,n){const z=st[a];const l=Math.min(z.hp,n);z.hp-=l;rec[a].taken+=l;return l;}
 function addFlag(a,id,life){
  st[a].flags[id]=t+life;
 }
 const fname={...CHAPTER2_FLAGS,seed:'蔓种',dew:'露膜',snagged:'缠脚',trail:'捕迹',weight:'重心',prism:'承光',light:'塔光',spring:'回弹',cinder:'羽灰',rush:'潜势',gust:'借风',flame:'蓄亮'};
 function alter(a,id,delta){
  const def=c[a].meters?.[id], r=rec[a], q=st[a];
  if(!def||!q.meters)return 0;
  const old=q.meters[id];
  q.meters[id]=Math.max(0,Math.min(def.max,old+delta));
  const applied=q.meters[id]-old;
  if(delta>0)r.gained.add(id); // 霜已经满量时，添霜也算维持
  if(applied)e('meter',a,{meter:id,delta:applied,value:q.meters[id],line:def.name+' '+(applied>0?'+':'')+applied+' → '+q.meters[id]});
  return applied;
 }
 function run(a,seq){
  const b=across(a), ra=rec[a], rb=rec[b], self=st[a], enemy=st[b];
  for(const x of seq){
   if(!self.hp||(!enemy.hp&&!(x.op==='heal'&&x.amount<0)))continue;
   if(x.op==='if'){run(a,test(a,x.test)?x.yes:x.no);continue;}
   if(x.op==='flag'||x.op==='clear'){
    const w=x.side==='foe'?b:a;
    if(x.op==='flag'){addFlag(w,x.id,x.rounds);e('status',a,{target:w,flag:x.id,expires:t+x.rounds,line:fname[x.id]+'：'+(x.rounds?'保留至第 '+(t+x.rounds)+' 轮结束':'本轮结算后消失')});}
    else{delete st[w].flags[x.id];e('status',a,{target:w,flag:x.id,line:'消耗'+fname[x.id]});}
    continue;
   }
   if(x.op==='footwork'){
    e('footwork',a,{cue:x.cue,line:''});
   }
   if(x.op==='meter')alter(a,x.meter,x.delta);
   if(x.op==='remember'){
    const n=Math.min(x.max,self.recentDamage||0);
    alter(a,x.meter,n-(self.meters?.[x.meter]||0));self.recentDamage=0;
   }
   if(x.op==='recover-meter'){
    const actual=Math.min(self.max-self.hp,self.meters?.[x.meter]||0,x.limit);
    alter(a,x.meter,-actual);self.hp+=actual;ra.lastHeal=actual;
    e('heal',a,{hit:a,healHP:actual,hp:self.hp,line:(c[a].meters?.[x.meter]?.name||'瓣盏')+'归还 '+actual+'，实耗 '+actual});
   }
   if(x.op==='soul'){
    const old=self.energy;self.energy=Math.min(CAP,self.energy+x.amount);
    e('soul',a,{line:'魂力 +'+(self.energy-old)});
   }
   if(x.op==='ward'){
    ra.shell={physical:x.physical,spirit:x.spirit,left:x.total};
    e('guard',a,{guard:{...ra.shell},line:'本轮架盾：物 '+x.physical+'／魂 '+x.spirit+'，共享上限 '+x.total});
   }
   if(x.op==='damp'){
    rb.damp=x.amount;
    e('counter',a,{line:'削弱对手本轮招式，每段基础 −'+x.amount+'；不跳过回合'});
   }
   if(x.op==='heal'){
    if(x.amount<0){
     const cost=Math.min(self.hp-1,-x.amount);
     self.hp-=cost;e('recoil',a,{damage:cost,hit:a,hp:self.hp,line:'反震自损 '+cost+'，至少保留1点'});
    }else{
     const add=Math.min(self.max-self.hp,x.amount);self.hp+=add;
     e('heal',a,{hit:a,healHP:add,hp:self.hp,line:'实际恢复 '+add});
    }
   }
   if(x.op==='hit'){
    const kind=x.type;
    const thread=kind==='spirit'&&flagAlive(a,'a_triggerWire');
    if(thread){delete st[a].flags.a_triggerWire;e('counter',b,{target:a,line:'雷丝遇到魂技，基础削4，本条丝即断'});}
    const base=Math.max(0,x.base-ra.damp-(thread?4:0));
    const mult=kind==='physical'?2:beats[c[a].element]===c[b].element?3:beats[c[b].element]===c[a].element?1:2;
    const mb=x.fromMeter?x.fromMeter.step*(self.meters?.[x.fromMeter.id]||0):0;
    const bonus=x.bonus==='taken'?Math.min(ra.taken,x.cap):mb;
    const raw=Math.floor(base*mult/2)+bonus;
    const block=rb.shell?Math.min(raw,Math.max(0,Math.min(rb.shell[kind],rb.shell.left)-(x.pierce||0))):0;
    if(rb.shell)rb.shell.left-=block;
    rb.blocked+=block;
    const l=lose(b,raw-block);ra.lastHit=l;
    e('strike',a,{hit:b,damage:l,hp:enemy.hp,base,mult:mult/2,bonus,block,remainingWard:rb.shell?.left||0,line:'基础 '+base+'×'+(mult/2)+(bonus?'＋'+(x.fromMeter?.label||'反势')+' '+bonus:'')+'－盾 '+block+' → 实掉 '+l});
   }
  }
 }
 const priority=(a)=>picks[a].priorityByFlag&&flagAlive(a,picks[a].priorityByFlag.id)?picks[a].priorityByFlag.priority:picks[a].priority;
 const order=['you','them'].sort((a,b)=>priority(b)-priority(a)||c[b].speed-c[a].speed||(a==='you'?-1:1));
 for(const a of order){
  const b=across(a);if(!st[a].hp||!st[b].hp)break;
  const m=picks[a];rec[a].acted=true;st[a].energy-=m.cost;
  if(m.uses!==undefined)st[a].used[m.id]=(st[a].used[m.id]||0)+1;
  if(m.cooldown)st[a].ready[m.id]=t+m.cooldown+1;
  e('cast',a,{move:m.id,line:m.name+'；优先 '+priority(a)+'，耗灵 '+m.cost});
  run(a,m.ops);
 }
 if(st.you.hp&&st.them.hp){
  // 两边的末轮损伤基于同一快照，一起结算；同归算重试。
  const ashes=['you','them'].filter(a=>flagAlive(a,'cinder'));
  for(const a of ashes){let l=lose(a,2);e('burn',across(a),{hit:a,damage:l,hp:st[a].hp,line:'羽灰掉 '+l+'，一次2点，不叠加'});}
 }
 if(st.you.hp&&st.them.hp) for(const a of ['you','them']){
  if(flagAlive(a,'dew')&&rec[a].blocked>0){const add=Math.min(3,rec[a].blocked,st[a].max-st[a].hp);st[a].hp+=add;e('heal',a,{hit:a,healHP:add,hp:st[a].hp,line:'露膜接住魂技后恢复 '+add});}
  if(flagAlive(a,'prism')&&rec[a].blocked>=4){addFlag(a,'light',2);e('status',a,{flag:'light',expires:t+2,line:'实际挡下 '+rec[a].blocked+'，塔光保留两轮'});}
 }
 if(st.you.hp&&st.them.hp) for(const a of ['you','them']){
  const def=c[a], q=st[a], f=rec[a];
  if(def.rememberDamage)q.recentDamage=Math.min(8,f.taken);
  for(const [key,m] of Object.entries(def.meters||{})){
   if(m.endGain&&flagAlive(a,m.endGain.flag)&&f.blocked>=m.endGain.blockedAtLeast&&f.taken<=m.endGain.takenAtMost)alter(a,key,m.endGain.delta);
   if(m.idleDecay&&!f.gained.has(key))alter(a,key,-m.idleDecay);
  }
 }
 if(!st.you.hp)st.result='try';else if(!st.them.hp)st.result='win';else if(t>=MAX_TURN)st.result='try';else st.turn++;
 for(const a of ['you','them'])for(const [f,round] of Object.entries(st[a].flags))if(round<st.turn)delete st[a].flags[f];
 st.life=st.you.hp;st.foe=st.them.hp;st.energy=st.you.energy;
 return {after:st,events,order,intent:v.id};
}
function forecast(s,a){
 const z=resolve(s,a);if(!z)return null;
 return {order:z.order,damageToFoe:s.foe-z.after.foe,damageToYou:s.life-z.after.life,energy:z.after.energy,events:z.events};
}
function replay(id,area,actions){
 let s=beginning(id,area), rounds=[];
 for(const move of actions){
  const z=resolve(s,move);if(!z)throw new Error('非法回放动作 '+move);s=z.after;rounds.push(z);
 }
 return {after:s,rounds};
}
function search(s,log=[],seen=new Set()){
 if(s.result!=='live')return s.result==='win'?log:null;
 const key=JSON.stringify(s);
 if(seen.has(key))return null;seen.add(key);
 const next=KITS[s.id].moves.filter(m=>legal(s,m.id)).map(m=>[m.id,resolve(s,m.id).after]);
 next.sort((a,b)=>(b[1].life-b[1].foe+b[1].energy)-(a[1].life-a[1].foe+a[1].energy));
 for(const [id,v] of next){const p=search(v,[...log,id],seen);if(p)return p;}
 return null;
}
window.ArenaKits={KITS,ENCOUNTERS,MAX_TURN,CHAPTER2_FLAGS,beginning,legal,pattern,resolve,forecast,replay,search};

})();
