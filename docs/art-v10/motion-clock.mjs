// This clock feeds only the signed 3D cover. Old V9 move results/inputs/audio are independent.
export function startVisual(now,ms){return {request:now,last:null,clock:0,ms};}
export function stepVisual(x,t){
 if(x.last===null){x.last=t;return {phase:.075,done:false};}
 const gap=Math.max(0,t-x.last);x.last=t;
 x.clock+=Math.min(90,gap);
 if(x.clock>=x.ms||t-x.request>Math.max(x.ms+430,x.ms*1.8))return {phase:1,done:true};
 return {phase:Math.min(.994,.075+.925*x.clock/x.ms),done:false};
}
