'use strict';
// Input-level policy. Clock is elapsed play seconds, independent of frame count.
// Call player.step(elapsed) at least twice per second. No forced arrivals, staff
// assignments, ticket edits, direct payouts, teleporting or perfect-craft scripts.
module.exports=({D,H,F,mode})=>{
 if(!['auto','semi','active','relax'].includes(mode))throw Error('Unknown input policy '+mode);
 const active=mode==='active', every=mode==='relax'?20:active?1.5:5, inviteEvery=active?55:165;
 const metrics={invites:0,cook:0,send:0,boost:0,staffBoost:0,decisions:0,miss:0};
 const promo=D('typeof invite560!=="undefined"&&invite560.info?invite560:null');
 let budget=0,last=0;
 function flyers(now){
  if(!promo||mode==='auto'||!promo.enabled()||H.brewing())return;
  budget=Math.min(3,budget+(now-last)*(active?2.6:mode==='relax'?.37:.92));last=now;
  if(promo.info().busy)return;
  while(budget>=1){if(!promo.call())break;budget--;metrics.invites++}
 }
 const rows=()=>F.rows560?F.rows560():globalThis.testCollect400();
 let next=0,callAt=active?2:12;
 function step(now){
  flyers(now);
  if(mode==='auto'||now+1e-6<next||!F.engaged||H.brewing())return;
  next=now+every;
  metrics.decisions++;
  if(!promo&&now+1e-6>=callAt){
   const ok=D('typeof invite560!=="undefined" && invite560.call()');
   callAt=now+(ok?inviteEvery:Math.min(10,inviteEvery));
   if(ok){metrics.invites++;return 'invite'}
  }
  const all=rows(),busy=F.job||F.line.length;
  // Finish a started dish; when idle, help an urgent table or take a waiting
  // ticket. Extra taps use the same handler as the 3D equipment.
  // Light-touch: one optional action at most every 20s. Never tap to boost.
  const job=mode==='relax'?(!busy&&all.find(r=>r.kind==='send'||r.kind==='cook')):all.find(r=>r.kind==='boost')||(!busy&&all.find(r=>r.kind==='send'||r.kind==='cook'))||all.find(r=>r.kind==='staff');
  if(!job)return;
  const action=job.kind==='staff'?'staffBoost':job.kind;
  const accepted=job.kind==='send'?H.send(job.j):F.eq540(job.id,false,job.j);
  if(!accepted){metrics.miss++;return}
  metrics[action]++;
  return action
 }
 return {step,metrics}
};
