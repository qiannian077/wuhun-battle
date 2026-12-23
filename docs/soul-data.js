'use strict';
const halls=[
 {name:'武魂觉醒',over:'一 · 立形',en:'AWAKENING',tone:'#a1f0c8',mid:'#438d81',shade:'#123335',line:'#84ba9d',notes:'从晶石里的微光，读出武魂的轮廓。',seal:'spark', art:'crystal'},
 {name:'星斗林缘',over:'二 · 闻迹',en:'FOREST EDGE',tone:'#9fd2ff',mid:'#3885a4',shade:'#162d44',line:'#6eafd9',notes:'兽足掠过水面，涟漪先替它说了话。',seal:'pine',art:'leaf'},
 {name:'史莱克练习场',over:'三 · 应势',en:'ACADEMY',tone:'#eec997',mid:'#b17964',shade:'#3d2633',line:'#d6a276',notes:'在校场里试一手。胜负之外，有更妙的解法。',seal:'tower',art:'shield'}
];
const groups=['武魂','拟态魂环','战术'];
const stats=['攻势','护持','灵动'];
const sign=['◆','◉','⌁'];
const cards=[
 [0,0,'青藤心', '牵住、托住，像一棵随身的小树。', [1,3,2],'sprout'],
 [0,0,'雾晶镜', '镜片转向，营造出第二个闪身的方向。',[2,1,3],'crystal'],
 [0,1,'晨露纹', '一圈露珠连成薄膜，把猛烈的劲卸向两侧。',[1,3,1],'droplets'],
 [0,1,'映枝纹', '环影分成两道，跨出时脚底更轻。',[1,1,3],'orb'],
 [0,2,'起手留步', '留一步空位，第二次转向才有余裕。',[0,1,2],'steps'],
 [0,2,'分流架式', '斜着支住前方，再把气流引开。',[0,3,0],'fan'],
 [1,0,'夜羽鸮', '翎尖先于声音穿过林间的风。',[2,0,4],'feather'],
 [1,0,'浅湾灵鲤', '鱼尾推起一弧护水，队友能顺势穿过去。',[1,4,1],'fish'],
 [1,1,'逐风纹', '最外一圈轻得透明，倏忽便跨过脚踝。',[1,1,3],'wind'],
 [1,1,'林荫纹', '地上多了一圈重叠的枝影，护住脚下。',[0,4,1],'leaf'],
 [1,2,'沿湾折返', '走弧而不抢直线，减少回身时的惯性。',[0,1,2],'orbit'],
 [1,2,'拂羽短冲', '以小幅度的两次发力换一次重击。',[2,0,1],'arrow'],
 [2,0,'铜雨伞', '伞骨向外扣合，脚下会留一片稳定的圆。',[1,4,1],'shield'],
 [2,0,'星火锻锤', '挥动虽慢，接触点却能把魂力压得很实。',[4,1,1],'hammer'],
 [2,1,'回岩纹', '外圈收回来，能将第一段来势反弹。',[1,3,1],'block'],
 [2,1,'鸣星纹', '热光聚在锤头，击中后浮起细碎星屑。',[4,0,1],'spark'],
 [2,2,'并肩定阵', '先护住前排，让两侧的人看清来路。',[0,3,0],'tower'],
 [2,2,'叩星三段', '把一次用力分成三拍，最后一下最扎实。',[3,0,0],'triple']
].map(([hall,group,name,brief,values,icon],id)=>({id,hall,group,name,brief,values,icon}));
const arena=[
 {name:'校场木靶',preview:'气流演练 · 三个飘靶',color:'#ffd29a',rounds:[{tele:'三枚木靶在中线并拢。',best:0,need:7},{tele:'靶标在上下两侧错开，留出横移缝隙。',best:2,need:6}]},
 {name:'林缘风阵',preview:'护送演练 · 阵眼灯',color:'#9fefcd',rounds:[{tele:'迎面卷来横风，阵眼灯正在后方摇晃。',best:1,need:6},{tele:'地上的亮带交错，只留下一条可以绕行的弧线。',best:2,need:7}]},
 {name:'桥上接力',preview:'位移演练 · 三枚记号',color:'#abccff',rounds:[{tele:'前桥让出一条窄弧，接力记号需要顺着弧取下。',best:2,need:7},{tele:'最后一轮来风更急，要先守住已点亮的接力灯。',best:1,need:6}]}
];
const drawings={
 spark:'M64 13Q67 48 111 64Q67 71 64 110Q59 72 16 64Q58 56 64 13Z M64 6v15m0 86v15M8 64h18m78 0h16',
 sprout:'M63 111Q72 82 61 55M60 78Q24 68 27 45Q54 42 61 65M64 65Q59 25 100 17Q107 51 64 65M42 108Q64 118 91 102M49 38Q32 31 34 17Q53 20 55 40',
 crystal:'M64 9 103 42 83 102 64 118 44 99 25 40 64 9ZM25 40l39 17 39-15M64 9v109M44 99l20-42 19 45',
 droplets:'M70 15Q102 48 102 68a28 28 0 0 1-56 0q0-18 24-53ZM34 63Q50 82 50 98a16 16 0 0 1-32 0q0-15 16-35ZM68 88q10 8 19 0',
 orb:'M64 27a37 37 0 1 0 .011 74A37 37 0 0 0 64 27Zm0 16a21 21 0 1 0 .011 42A21 21 0 0 0 64 43Zm0 13 8 8-8 8-8-8ZM12 64q12-19 52-19m0 38q43-2 52-19',
 steps:'M24 75l18-15 18 15-18 22ZM50 44l16-14 15 17-15 17ZM79 20l11-10 15 13-12 14ZM19 106l33-20m1 26 54-55',
 fan:'M18 81Q32 21 101 18L118 84Q57 78 52 107ZM52 107l3-66m-3 66 23-79m-23 79 44-86m-44 86 58-54',
 feather:'M31 104Q45 74 76 36M37 95Q21 54 62 32Q94 8 107 20Q109 53 96 60L72 61l14 9Q67 95 37 95ZM57 69l-7-12m25 0-5-14',
 fish:'M98 62l17-19v38L98 66Q71 100 32 85L15 65Q52 25 98 62ZM47 52q24 3 29 16-7 10-22 16M36 65h1m32-22-12-18-18 24m9 41 19 15 9-18',
 wind:'M11 47h68q16 0 16-12t-13-12q-12 0-12 10M16 62h91q14 0 14 14t-14 13Q94 89 94 77M22 78h45q13 0 13 12t-13 13q-13 0-13-10',
 leaf:'M23 96Q12 57 50 44Q83 35 102 17 119 66 89 92 58 112 23 96ZM23 96l64-59M41 81l-4-20m20 4 27 6',
 orbit:'M64 39a25 25 0 1 0 .01 50A25 25 0 1 0 64 39ZM23 88C6 69 37 40 66 30c36-14 57-3 51 10-5 17-28 34-62 48 7 14 23 21 38 11',
 arrow:'M106 24 64 38 77 48 29 96 38 105 88 54l12 11 6-41ZM17 91l21-21m5-26 25-25',
 shield:'M64 13q20 13 42 15v28Q103 95 64 114 22 92 22 55V28Q47 26 64 13ZM64 27v68m-22-31h44M50 39l14 16 14-16',
 hammer:'M37 57 64 33 74 42 45 77 32 107l-16-14 20-27ZM50 29l36-20 32 31-17 32-32-15ZM86 9l-7 21 22 42M50 29l29 1 39 10',
 block:'M64 16 111 43v47l-48 27-47-28V44l48-28Zm0 0v53m47-26L64 69 16 44m48 25v48',
 tower:'M18 108V57h23V26h46v31h23v51ZM41 57h46M64 26V11m0 0 21 8-21 7m-10 82V89h20v19M30 72v14m68-14v14M64 43v13',
 pine:'M65 10 38 48h15L28 76h19L18 103h92L81 76h20L76 48h15ZM65 103v15',
 triple:'M51 15 22 64h20l-7 31 29-46H45ZM94 35 65 83h19l-8 31 31-44H88ZM63 76 48 105'
};
function icon(name,{size=128,stroke='currentColor',weight=4.3,extra=''}={}){
 return '<svg '+extra+' viewBox="0 0 128 128" width="'+size+'" height="'+size+'" fill="none" aria-hidden="true"><path d="'+drawings[name]+'" stroke="'+stroke+'" stroke-width="'+weight+'" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
const fresh=()=>({v:1,counts:Array(18).fill(0),pack:0,opens:0,pending:null,loadout:[null,null,null],wins:[0,0,0],fx:'system',sound:false});
const safeN=(x,max=1e8)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
function good(p){
 return p&&p.v===1&&Array.isArray(p.counts)&&p.counts.length===18&&p.counts.every(x=>safeN(x))&&safeN(p.pack,2)&&safeN(p.opens)&&Array.isArray(p.wins)&&p.wins.length===3&&p.wins.every(x=>safeN(x,2))&&Array.isArray(p.loadout)&&p.loadout.length===3&&p.loadout.every((x,i)=>x===null||safeN(x,17)&&cards[x].group===i)&&['system','low'].includes(p.fx)&&typeof p.sound==='boolean'&&(p.pending===null||p.pending&&safeN(p.pending.pack,2)&&safeN(p.pending.step,5)&&Array.isArray(p.pending.ids)&&p.pending.ids.length===3&&p.pending.ids.every((x,i)=>safeN(x,17)&&cards[x].group===i&&cards[x].hall===p.pending.pack&&p.counts[x]>0)&&Array.isArray(p.pending.new)&&p.pending.new.length===3&&p.pending.new.every(x=>typeof x==='boolean'));
}
function drawSoul(p,r=Math.random){
 if(p.pending)return false;
 const pool=cards.filter(c=>c.hall===p.pack);
 let xs=pool.filter(c=>p.counts[c.id]===0);
 const choose=a=>a[Math.floor(r()*a.length)];
 const guaranteed=xs.length?choose(xs):null;
 const ids=groups.map((_,i)=>guaranteed?.group===i?guaranteed.id:choose(pool.filter(c=>c.group===i)).id);
 p.pending={ids,pack:p.pack,step:0,new:ids.map(x=>!p.counts[x])};p.opens++;
 ids.forEach(x=>p.counts[x]++);
 return true;
}
function power(p){return stats.map((_,i)=>p.loadout.reduce((sum,id)=>sum+(id===null?0:cards[id].values[i]),0))}
function outcome(values, action, test){
 const learned=action===test.best, skill=values[action]+(learned?2:0);
 const pass=skill>=test.need, label=pass?(learned?'共鸣完成':'另辟一径'):(learned?'方向对了，数值还差一点':'这一手没接住');
 const total=stats[action]+' '+values[action]+(learned?' ＋ 时机加成 2':' ＋ 时机加成 0')+' / 门槛 '+test.need;
 const hint=pass?(learned?'读对了阵形，魂力也刚好跟上。':'时机不是最佳，你的配置用更高的'+stats[action]+'补了回来。'):'本轮更适合「'+stats[test.best]+'」。这项能力有 '+values[test.best]+'，读对+2。也可换入增添该项能力的卡。';
 return {pass,learned,label,total,hint,action};
}
