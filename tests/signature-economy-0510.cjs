// Node 24. Run in the flat game directory with tests/economy-0270.cjs.
// node tests/signature-economy-0510.cjs                  (4 meals × 3 signatures × 5 seeds)
// node tests/signature-economy-0510.cjs 41 milktea lunch  (single arm)
// node /path/to/signature-economy-0510.cjs 41 legacy tea (0.50.0 checkout only)
// Test doubles for rendering, persistent storage, clocks, and the fixed opening roster only.
// All charges, bills, guest orders, waiting and staff progress use the game functions.
// Each meal starts independently. Avoid interpreting this as an operating day or a retention metric.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const runner=path.resolve('tests/economy-0270.cjs');
const arms=['off','milktea','noodle'],seeds=[41,42,43,44,45];
const meals=['breakfast','lunch','tea','dinner'];
const round=x=>Math.round(x*100)/100;
if(!process.argv[2]){
 const {execFile}=require('node:child_process');
 const one=([seed,arm,meal])=>new Promise((resolve,reject)=>{
  execFile(process.execPath,[__filename,String(seed),arm,meal],(err,out,stderr)=>{
   if(err)return reject(new Error([seed,arm,meal,stderr||err.message].join(' ')));
   try {resolve(JSON.parse(out))}catch(e){reject(e)}
  });
 });
 async function collect(){
  const rows=[];
  const jobs=meals.flatMap(meal=>seeds.flatMap(seed=>arms.map(arm=>[seed,arm,meal])));
  const concurrency=4;
  for(let i=0;i<jobs.length;i+=concurrency){
   const batch=await Promise.all(jobs.slice(i,i+concurrency).map(one));
   for(const row of batch){console.log(JSON.stringify(row));rows.push(row)}
  }
  for(const meal of meals)for(const seed of seeds){
   const group=rows.filter(row=>row.seed===seed&&row.meal===meal);
   assert.equal(group.length,3);
   for(const row of group)assert.deepEqual(row.start,group[0].start,'Different initial state for '+seed+' '+meal);
  }
  for(const meal of [...meals,'all']){
   const observations=rows.filter(t=>meal==='all'||t.meal===meal);
   const metrics=arm=>{
    const chosen=observations.filter(t=>t.arm===arm),out={meanOf:chosen.length};
    for(const k of ['net','gross','paid','plates','clients','meanWait','meanQuality','lostQueue','milkteaTables','noodleTables','regularVisits','sold','good','again','tier']){
     out[k]=round(chosen.reduce((sum,t)=>sum+t[k],0)/chosen.length);
     assert(Number.isFinite(out[k]),k);
    }
    out.bySegment=Array.from({length:4},(_,k)=>Object.fromEntries(['sold','good','again'].map(m=>[m,chosen.reduce((n,t)=>n+(t.groups[k]?.[m]||0),0)])));
    return out
   };
   const control=metrics('off');
   for(const arm of arms){
    const a=metrics(arm);
    const wins=observations.filter(t=>t.arm===arm&&t.net>observations.find(s=>s.arm==='off'&&s.seed===t.seed&&s.meal===t.meal).net).length;
    console.log(JSON.stringify({meal,arm,...a,deltaNetPct:round(100*(a.net/control.net-1)),deltaWaitPct:round(100*(a.meanWait/control.meanWait-1)),wins}))
   }
  }
 }
 collect().catch(e=>{console.error(e);process.exitCode=1});
}else{
 const [n,arm,meal]=process.argv.slice(2);
 assert(Number.isSafeInteger(+n)&&[...arms,'legacy'].includes(arm)&&meals.includes(meal),'Expect seed, off|milktea|noodle|legacy, breakfast|lunch|tea|dinner');
 const source=fs.readFileSync(runner,'utf8'),cut=source.indexOf('let ms=0;performance.now=');
 assert(cut>0);
 const setup=source.slice(0,cut).replace("if(mode110==='paths311')s=s.replace(","if(mode110==='fusion441')s=s.replace(");
 assert.notEqual(setup,source.slice(0,cut));
 Object.assign(process.env,{SC:'story',GEAR:'2',DISHES:'14',MACHINE:'none',COOKS:'2',FIXED441:'',GRADE:''});
 process.argv=['node',runner,'fusion441',n,'late','idle','240','mixed'];
 Date.now=()=>1797973200000;
 new Function('require','arm','meal',setup+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,17).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(runner),arm,meal);
}
function exercise(){
 const api=D('typeof street510==="undefined"?null:street510');
 ok.equal(!api,arm==='legacy');
 ok(D('live490()')&&L.level()===31);
 ok.equal(Cw.team().length,2);
 if(D('wr()')!==2)ok(Cw.floorDuty(2));
 ok.equal(D('wr()'),2);
 const fixture=D('state490()');fixture.quiet=true;
 const market=D('mkDay67.rows').find(x=>x.key===meal);
 shop().market67=market.start+5;
 D('mkDay67.step(mkWorld.here522(),0)');
 ok.equal(W.period,meal);
 const r=x=>Math.round(100*x)/100;
 const balance=()=>D('q-(v.chefDebt||0)-(v.accrued3||0)')-(shop().dueRent||0);
 let ms=0;performance.now=()=>ms;
 const tick=()=>{ms+=500;sim(.5)};
 // Common 30-second warm-up clears old tasks; the selected dish is the sole intervention.
 for(let i=0;i<60;i++)tick();
 ok.equal(W.period,meal);
 ok.equal(api?.summary().i??-1,-1);
 const tea=R.find(s=>s.id==='milktea').idx,noodles=R.find(s=>s.id==='noodle').idx;
 ok(W.onSale(R[tea])&&W.onSale(R[noodles]));
 const start={level:L.level(),cash:r(balance()),population:D('Xs.length'),queue:W.door.length,weather:fixture.weather,rng:seed,menu:R.filter(W.onSale).map(s=>s.id),cooks:Cw.team().length,floor:D('wr()'),regular:D('v.regularVisits'),clock:shop().market67};
 const index=R.findIndex(s=>s.id===arm);
 if(index>=0)ok(api.choose(index));
 ok.equal(api?.summary().i??-1,index);
 ok.equal(r(balance()),start.cash);
 const base=balance(),init=D('nn'),gross0=shop().activeSales,record=W.record;
 const counts={new:0,in:0,left:0,oversize:0,decline:0};
 globalThis.sample311=(type,n)=>{counts[type]+=n};
 let paid=0,plates=0,clients=0,wait=0,quality=0,gross=0,milkteaTables=0,noodleTables=0;
 W.record=function(amount,b,t){
  ok(t?.billItems?.length>0);
  gross+=amount;paid++;clients+=t.party;wait+=t.waitT+(t.finishDelay||0);
  const unique=new Set(t.billItems.map(o=>o.idx));
  if(unique.has(tea))milkteaTables++;
  if(unique.has(noodles))noodleTables++;
  for(const o of t.billItems){quality+=o.quality??0;plates++}
  return record.apply(this,arguments)
 };
 for(let i=0;i<duration*2;i++)tick();
 const net=balance()-base,regularVisits=D('v.regularVisits')-start.regular;
 const {i,sold,good,again,tier}=api?.summary()??{i:-1,sold:0,good:0,again:0,tier:0};
 ok.equal(i,index);
 ok(Math.abs(gross-(shop().activeSales-gross0))<.01);
 ok(Math.abs(D('nn')-init-duration)<.01);
 ok.equal(W.period,meal);ok(!D('dayView67().rest'));
 ok(paid>0&&plates>0&&Number.isFinite(net+quality+wait));
 ok([regularVisits,sold,good,again,tier].every(n=>Number.isSafeInteger(n)&&n>=0));
 ok(regularVisits<=paid&&sold<=paid&&good<=sold&&again<=paid);
 if(index<0)ok.equal(sold+good+again+tier,0);
 else ok(sold<=(index===tea?milkteaTables:noodleTables));
 const groups=index>=0?(api.ledger().book[index]||[]):[];
 for(const g of groups){
  const extra=g.extra530||0;
  ok(Number.isSafeInteger(extra)&&extra>=0&&extra<=g.good);
  ok(g.again*2<=g.good+extra,'return requires two earned stamps');
  ok(g.stamp<=2&&g.stamp>=0&&g.stamp+g.again*2<=g.good+extra);
 }
 const result={seed:+process.argv[3],meal,arm,duration,start,net:r(net),gross:r(gross),paid,plates,clients,
  meanWait:r(wait/paid),meanQuality:r(quality/plates),lostQueue:counts.left-counts.decline,
  milkteaTables,noodleTables,regularVisits,sold,good,again,tier,groups};
 console.log(JSON.stringify(result))
}
