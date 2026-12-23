import {chapterTwo} from './arena-seer-ch2.mjs';
import {chapterThree} from './arena-seer-ch3.mjs';
import {chapterFour} from './arena-seer-ch4.mjs';
import {chapterFive} from './arena-seer-ch5.mjs';
import {chapterSix} from './arena-seer-ch6.mjs';
import {chapterSeven} from './arena-seer-ch7.mjs';
// Original roles and values. Only the broad combat structure is inspired by the
// old public PC documentation; these descriptions/abilities are independently written.
const M=(id,name,category,type,power,pp,accuracy,desc,opt={})=>({id,name,category,type,power,pp,accuracy,desc,...opt});
const S=(stat,delta,target='self')=>({kind:'stage',target,stat,delta});
const H=fraction=>({kind:'heal',fraction});
const D=(status,turns,chance=100)=>({kind:'condition',target:'foe',status,turns,chance});
const K=(id,name,type,role,hp,attack,defense,spAttack,spDefense,speed,moves)=>({id,name,type,role,hp,attack,defense,spAttack,spDefense,speed,moves});
export const roster=[
 K('white-tiger','白虎','plain','先手压制｜擅长抢节奏，防御偏轻',99,87,62,54,61,86,[
  M('tiger-check','探林踏','physical','plain',39,30,100,'出招优先级 +1，先于普通优先级招式。',{priority:1,cue:'trail-claw'}),
  M('tiger-brace','伏崖提息','status','plain',0,15,100,'把自己的物攻提高两阶，适合押对手换位。',{effect:S('attack',2),cue:'crouch'}),
  M('tiger-drop','白迹落潮','physical','plain',98,5,88,'低次数重招，命中不如探林踏稳定。',{cue:'hunt-pounce'}),
  M('tiger-roar','折声震纹','special','plain',46,20,100,'走特攻，用来绕过对手强化后的物防。',{cue:'bellow'})]),
 K('blue-grass','蓝银草','wood','消耗回稳｜靠持续状态与恢复慢慢拉开',114,53,69,73,85,61,[
  M('grass-toss','牵叶掠水','physical','wood',45,25,100,'稳定的物理招，主要留给特防很高的对手。',{cue:'vine-pull'}),
  M('grass-mark','余根留青','special','wood',58,15,92,'命中后有60%几率让对手中毒，持续3个轮末。',{effect:D('poison',3,60),cue:'coiling-roots'}),
  M('grass-heal','回苔蓄露','status','wood',0,10,100,'恢复自己最大体力的四分之一。',{effect:H(.25),cue:'dew-film'}),
  M('grass-shell','绕节缠织','status','wood',0,15,100,'降低对手速度一阶、物攻一阶。',{effect:[S('speed',-1,'foe'),S('attack',-1,'foe')],cue:'tangling-seed'})]),
 K('seven-tower','七宝琉璃塔','light','特防与回稳｜优先守势，能打后排节奏',106,54,74,76,102,55,[
  M('tower-light','琉影半照','special','light',50,30,100,'稳定特攻，与高物防对手换血。',{cue:'shine-dust'}),
  M('tower-guard','锁虹封层','status','light',0,12,100,'先制守住一回合，削弱本轮直接伤害。',{priority:2,effect:{kind:'guard'},cue:'hold-light'}),
  M('tower-layer','叠棱养辉','status','light',0,15,100,'抬高物防、特防各一阶，直至换位。',{effect:[S('defense',1),S('spDefense',1)],cue:'join-glass'}),
  M('tower-burst','展塔散星','special','light',92,5,91,'用剩余次数换高威力，别在对手守势中浪费。',{cue:'refract'})]),
 K('soft-rabbit','柔骨兔','plain','快手干扰｜用速度和换位保护低体力',87,76,58,66,58,112,[
  M('rabbit-tip','双回短步','physical','plain',44,30,100,'优先级 +1；不用牺牲低次数重招也能先手。',{priority:1,cue:'heel-tip'}),
  M('rabbit-rest','闭影寻静','status','plain',0,10,85,'尝试让对手睡眠1次行动，不造成伤害。',{effect:D('sleep',1),cue:'vault'}),
  M('rabbit-angle','疾影错步','status','plain',0,20,100,'提高自己速度一阶，降低对手物防一阶。',{effect:[S('speed',1),S('defense',-1,'foe')],cue:'double-step'}),
  M('rabbit-poke','月桥落点','physical','plain',86,8,96,'高速度下稳妥收尾，遇上先制技仍可能后手。',{cue:'overhead-flick'})]),
 K('clear-hammer','昊天锤','plain','慢速回击｜先吃得住，才有更重的回手',126,109,97,49,64,39,[
  M('hammer-brace','置砧稳肩','status','plain',0,20,100,'提高自己的物防两阶。',{effect:S('defense',2),cue:'ground-anvil'}),
  M('hammer-firm','石下闻钟','physical','plain',57,28,100,'常用物攻，不依赖对手先动。',{cue:'tap-weight'}),
  M('hammer-return','承震回声','physical','plain',0,5,100,'零威力物理回击；本轮先吃了直接伤害才生效。',{priority:-1,effect:{kind:'counter'},cue:'reverse-core'}),
  M('hammer-deep','深砧撼光','physical','plain',111,5,85,'高威力低次数，落空也会消耗次数。',{cue:'break-brace'})]),
 K('ice-phoenix','冰凤凰','ice','高速特攻｜对准较弱的防御数值',94,67,56,111,83,92,[
  M('ice-feathers','逆水展鳞','special','ice',65,25,100,'常驻特攻，使用次数较多。',{cue:'sheet-shear'}),
  M('ice-fall','寒雰压羽','status','ice',0,15,95,'降低对手特防两阶，给下一招创造空间。',{effect:S('spDefense',-2,'foe'),cue:'nest-wind'}),
  M('ice-wave','霜点过江','special','ice',98,5,88,'高威力的低次数招。打不进时换位，不必硬耗。',{cue:'whiteout'}),
  M('ice-quick','羽底回折','physical','ice',42,20,100,'优先级 +1 的物攻，补足高特防对手的缺口。',{priority:1,cue:'hoarfrost-pin'})]),
];
roster.push(...chapterTwo({M,S,H,D,K}),...chapterThree({M,S,H,K}),...chapterFour({M,S,H,D,K}),...chapterFive({M,S,H,D,K}),...chapterSix({M,S,H,D,K}),...chapterSeven({M,S,H,D,K}));
const rival=[
 K('arena-otter','溪岩獭','water','稳守后回击',111,80,83,62,76,66,[
  M('otter-track','踏石返潮','physical','water',53,30,100,'普通物攻。'),
  M('otter-cover','硬岸闭壳','status','water',0,8,100,'提高物防两阶。',{effect:S('defense',2)}),
  M('otter-return','湾心折浪','physical','water',0,5,100,'本轮被先击中才回击。',{priority:-1,effect:{kind:'counter'}}),
  M('otter-end','深潭一落','special','water',81,5,92,'重特攻。')]),
 K('arena-kite','盘风鸢','plain','高速抢先',90,79,59,83,64,103,[
  M('kite-rapid','擦云窄翼','physical','plain',41,25,100,'优先级 +1。',{priority:1}),
  M('kite-draft','掠岭换气','status','plain',0,10,100,'提高自己的特攻一阶。',{effect:S('spAttack',1)}),
  M('kite-dive','转崖下落','special','plain',88,5,93,'高威力特攻。'),
  M('kite-weaken','低云乱闪','status','plain',0,9,100,'降低对手速度一阶。',{effect:S('speed',-1,'foe')})]),
 K('arena-lantern','陶灯狐','flame','特攻与余火',105,68,69,97,78,71,[
  M('lantern-touch','挑灯试影','physical','flame',45,30,100,'普通物攻。'),
  M('lantern-burning','炉光印足','special','flame',60,15,95,'命中后45%几率灼伤三轮。',{effect:D('burn',3,45)}),
  M('lantern-reset','灯芯回暖','status','flame',0,8,100,'恢复四分之一最大体力。',{effect:H(.25)}),
  M('lantern-flash','借炉迸焰','special','flame',98,5,87,'高威力特攻。')]),
];
export const byId=new Map([...roster,...rival].map(x=>[x.id,x]));
export const fields=[
 {id:'ford',name:'林溪浅滩',note:'溪岩獭先发。它擅长守住物攻，可试着切特攻。',foe:['arena-otter','arena-kite','arena-lantern'],seed:22801},
 {id:'ridge',name:'剪风山脊',note:'盘风鸢先发，速度差在这里最容易观察。',foe:['arena-kite','arena-lantern','arena-otter'],seed:22883},
 {id:'kiln',name:'陶灯林道',note:'陶灯狐先发，注意余火和剩余体力。',foe:['arena-lantern','arena-otter','arena-kite'],seed:22967},
];
export const layers={physical:'物理',special:'特殊',status:'属性'};
export const types={plain:'普通',wood:'植',water:'水',light:'光',ice:'冰',flame:'火',storm:'雷',shade:'影',stone:'岩',venom:'毒',wind:'风'};

// Presentation-only local roster matching; selecting/paging never writes collection data.
const rankText=s=>String(s??'').normalize('NFKC').toLocaleLowerCase('zh-CN').trim();
export function trainingRoster({query='',limit=18,selected=[]}={}){
 const parts=rankText(query).split(/\s+/u).filter(Boolean);
 const rank=new Map(selected.map((id,i)=>[id,i]));
 const found=roster.filter(k=>parts.every(p=>rankText(k.name+' '+k.id+' '+k.role+' '+types[k.type]).includes(p)));
 if(!parts.length)found.sort((a,b)=>(rank.get(a.id)??100)-(rank.get(b.id)??100));
 const count=Number.isInteger(limit)?Math.min(80,Math.max(1,limit)):18;
 return {total:found.length,rows:found.slice(0,count)};
}
