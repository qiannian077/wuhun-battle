/* Private asset scheduler prototype; no DOM, storage, public hooks or public deployment. */
export function catalogueLoader({ request, decode, dispose, readyLimit=2, parallel=1 }) {
 if (readyLimit!==2 || parallel!==1) throw Error("Private gate: exactly 2 completed and 1 decode");
 const cache=new Map(), transit=new Map();
 let ticket=0, target=null, gate=Promise.resolve();
 const free=()=>{ while(cache.size>readyLimit){ const [k,asset]=cache.entries().next().value;cache.delete(k);dispose(asset); } };
 const stop=(record)=>{record.stopped=true;record.signal.abort()};
 function select(k){
  if (!k || typeof k!=="string") throw Error("An approved manifest key is required");
  const seq=++ticket;target=k;
  for (const [key,item] of transit) if (key!==k && !item.stopped) stop(item);
  if(cache.has(k)){const asset=cache.get(k);cache.delete(k);cache.set(k,asset);return Promise.resolve({key:k,active:true,asset,fromCache:true})}
  let o=transit.get(k);
  if(!o||o.stopped){
   o={signal:new AbortController(),stopped:false};
   transit.set(k,o);
   const x=o;
   // Fetch only the selected file. Parse jobs are serialized because glTF decoder cancellation is not portable.
   x.pending=(async()=>{
    try {
     const raw=await request(k,x.signal.signal);
     if(x.stopped) return null;
     const decodeOne=gate.then(async()=>{
      if(x.stopped)return null;
      const a=await decode(raw);
      if(x.stopped||target!==k){ dispose(a);return null; }
      cache.set(k,a); free(); return a;
     });
     gate=decodeOne.then(()=>undefined,()=>undefined);
     return await decodeOne;
    } catch(err) {
     if(x.stopped||err?.name==="AbortError") return null;
     throw err;
    } finally { if(transit.get(k)===x)transit.delete(k); }
   })();
  }
  return o.pending.then(asset=>({key:k,asset:asset??null,active:seq===ticket&&asset!==null&&target===k,fromCache:false}));
 }
 function park(){++ticket;target=null;for(const x of transit.values())stop(x);}
 function close(){
  ++ticket;target=null;
  for(const x of transit.values())stop(x);
  for(const a of cache.values())dispose(a);
  cache.clear();
 }
 return {select,close,park,counts:()=>({completed:cache.size,pending:transit.size,sequentialDecodes:1})}
}
