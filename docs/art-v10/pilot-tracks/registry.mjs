/** Resolve only the reviewed actor's signed combat tracks when needed. */
const registry=new Map();
const Group=(name,load,rows)=>{
 for(const [id,pose,notes] of rows)registry.set(id,{name,load,pose,notes});
};
Group('tiger',()=>import('./tiger.mjs'),[['white-tiger','tiger','tigerMeta']]);
Group('grass',()=>import('./grass.mjs'),[['blue-grass','grass','grassMeta']]);
Group('tower',()=>import('./tower.mjs'),[['seven-tower','tower','towerMeta']]);
Group('blue-dragon',()=>import('./blue-dragon.mjs'),[['blue-dragon','blueDragon','blueDragonMeta']]);
Group('fauna-2',()=>import('./fauna.mjs'),['soft-rabbit','ghost-cat','ice-phoenix','manta','jade-snake'].map(x=>[x,'faunaPoses','faunaMeta']));
Group('relic-2',()=>import('./relic.mjs'),['clear-hammer','sea-flute','ghost','bone-dragon','nine-tower'].map(x=>[x,'relicPoses','relicMeta']));
Group('fauna-3',()=>import('./fauna3.mjs'),['evil-phoenix','mammoth','jade-emperor','swift','gold-croc'].map(x=>[x,'fauna3Poses','fauna3Meta']));
Group('relic-3',()=>import('./relic3.mjs'),['star-furnace','board-game','fire-lord','dream','begonia'].map(x=>[x,'relic3Poses','relic3Meta']));
Group('fauna-4',()=>import('./fauna4.mjs'),['death-spider','dolphin','rhino','six-angel','xuanwu','sea-horse'].map(x=>[x,'fauna4Poses','fauna4Meta']));
Group('relic-4',()=>import('./relic4.mjs'),['sea-god','black-yao','sunflower','gem','luo'].map(x=>[x,'relic4Poses','relic4Meta']));
Group('fauna-5',()=>import('./fauna5.mjs'),['sea-star','four-eye','dark-turtle','flame-lion','blood-puffer','fox'].map(x=>[x,'fauna5Poses','fauna5Meta']));
Group('relic-5',()=>import('./relic5.mjs'),['chrysanthemum','skeleton','fire-shadow','candy','sky-vine','sausage'].map(x=>[x,'relic5Poses','relic5Meta']));
Group('fauna-6',()=>import('./fauna6.mjs'),['gorilla','azure-bird','white-drake','illusion-serpent','blood-bear','leopard'].map(x=>[x,'fauna6Poses','fauna6Meta']));
Group('relic-6',()=>import('./relic6.mjs'),['blue-empress','thorn','staff','windbell','swan'].map(x=>[x,'relic6Poses','relic6Meta']));
Group('fauna-7',()=>import('./fauna7.mjs'),["bear","fire-wolf","double-wolf","sea-dragon","thunder-eagle","soul-spider"].map(x=>[x,'fauna7Poses','fauna7Meta']));
Group('relic-7',()=>import('./relic7.mjs'),["seven-sword","sea-spear","dragon-staff","etched-rod","dragon-wand"].map(x=>[x,'relic7Poses','relic7Meta']));
Group('fauna-8',()=>import('./fauna8.mjs'),["fire-dragon","lone-wolf","fire-unicorn","thunder-spider","black-leopard","fire-kite"].map(x=>[x,'fauna8Poses','fauna8Meta']));
Group('relic-8',()=>import('./relic8.mjs'),["spear","moonblade","light-bow","snake-spear","snake-wand"].map(x=>[x,'relic8Poses','relic8Meta']));
export async function forActor(id){
 const row=registry.get(id);if(!row)return null;
 const module=await row.load();
 const pose=module[row.pose]?.[id]??module[row.pose],notes=module[row.notes]?.[id]??module[row.notes];
 if(!pose||!notes)throw Error('Cannot resolve the reviewed combat tracks');
 return {pose,notes,packageName:row.name};
}
export const modelIds=[...registry.keys()];
