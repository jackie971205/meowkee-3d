/*
 Use economy-0270.cjs's real ticket, staff, cashier, rent and offline simulation.
 Set only starting inventory, availability and roster. Averages are operating
 income before capital cost. Start from supplied late or top campaign fixtures.
*/
// Main shop, 14 physical bays, all unlocked dishes active from v0.61 and 10 or 14 unlocked.
// GEAR=2 DISHES=10 MACHINE=bench node tests/economy-0270.cjs fusion441 41 late idle 180 mixed
// GEAR=2 DISHES=10 MACHINE=dual node tests/economy-0270.cjs fusion441 41 late idle 180 mixed
// GEAR=2 DISHES=14 MACHINE=all COOKS=1 node tests/economy-0270.cjs fusion441 41 late idle 180 mixed
module.exports=({D,R,W,Cw,ok,shop})=>{
const dishCount=Number(process.env.DISHES||10),gearLevel=Number(process.env.GEAR||1);
const cooks=Number(process.env.COOKS||0),mode=process.env.MACHINE||'none';
const active=shop().profile.supply610?dishCount:Math.min(dishCount,8),priority=[0,2,3,4,6,5,1,7];
ok([10,14].includes(dishCount));ok([1,2,3].includes(gearLevel));
ok(['none','bench','dual','all','shelf','first'].includes(mode));
if(mode==='bench')ok.equal(dishCount,10);
const extraIds=mode==='none'?[]:mode==='all'?priority:mode==='first'?[0]:priority.slice(0,4);
if(cooks)for(const p of Cw.team().slice(cooks))ok(Cw.setShift(p.id,true));
ok(W.do522(()=>{
 for(const s of R){
  s.equip=s.idx<dishCount?gearLevel:0;
  if(!s.unlocked&&s.idx<dishCount){
   s.unlocked=true;
   D('v.collection').add(s.idx+':0');D('hi')(s)
  }
  if(s.idx>=dishCount&&s.unlocked){ok(!s.chefHired);s.unlocked=false}
 }
 shop().paused=R.filter(s=>s.unlocked&&s.idx>=active).map(s=>s.idx);
 const k=D('layout440')({size:14,slots:Array(14).fill(0),extras:Array(14).fill(0)});
 const empty=D('bays440')(14).filter(p=>!k.slots.includes(p));
 for(const i of extraIds)k.extras[i]=mode==='bench'?empty.shift():mode==='shelf'?8:9;
 shop().kitchen440=k;
 W.syncRoom();
}));
ok.equal(R.filter(s=>s.unlocked).length,dishCount);
ok.equal(R.filter(s=>W.onSale(s)).length,active);
if(cooks)ok.equal(Cw.team().length,cooks);
for(const s of R){
 const selected=extraIds.includes(s.idx)&&mode!=='shelf';
 ok.equal(!!s.extra440,selected);
 ok.equal(!!s.fused441,selected&&mode!=='bench');
}
const meanCook=()=>R.filter(W.onSale).reduce((a,s)=>a+Cw.estimate(s),0)/active;
return {dishCount,active,mode,gearLevel,meanCook:meanCook(),tea:Cw.estimate(R[0])};
};
