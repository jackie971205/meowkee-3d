// Node 24 from the flat game directory: node tests/cuisine-0510.cjs
// Optional single dinner: node tests/cuisine-0510.cjs 41 fine
// Live Lv.31 archived kitchen. Use the same meal, skill, recipe ★, staff and floor
// in both arms, set only the two chefs' proficiency to rank 5 and choose their path.
// The 30 s common warm-up precedes assignment. Dishes in progress keep their style.
// Each trial measures 240 s of receipts in this shop. No scripted foodie visits.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const runner=path.resolve('tests/economy-0270.cjs'),arms=['quick','fine'],seeds=[41,42,43,44,45];
if(!process.argv[2]){
 const {execFile}=require('node:child_process');
 const rows=[];
 const play=(seed,arm)=>new Promise((resolve,reject)=>{
  execFile(process.execPath,[__filename,String(seed),arm],(err,out,stderr)=>{
   if(err)return reject(new Error([seed,arm,stderr||err.message].join(' ')));
   try {resolve(JSON.parse(out))}catch(e){reject(e)}
  });
 });
 async function run(){
  for(const seed of seeds){
   const pair=await Promise.all(arms.map(a=>play(seed,a)));
   assert.deepEqual(pair[0].start,pair[1].start,'mismatched dinner '+seed);
   for(const x of pair){console.log(JSON.stringify(x));rows.push(x)}
  }
  const round=x=>Math.round(100*x)/100;
  for(const arm of arms){
   const group=rows.filter(x=>x.arm===arm);
   const sum=k=>group.reduce((s,x)=>s+x[k],0);
   assert(sum('foodies')>0&&sum('sold')>0);
   console.log(JSON.stringify({arm,meanOf:group.length,net:round(sum('net')/group.length),paid:sum('paid'),
    sold:sum('sold'),noodles:sum('noodles'),meanQuality:round(sum('quality')/sum('noodles')),
    markedNoodles:sum('markedNoodles'),markedMeanQuality:round(sum('markedQuality')/sum('markedNoodles')),
    foodies:sum('foodies'),successes:sum('successes'),rate:round(100*sum('successes')/sum('foodies')),
    meanWait:round(sum('wait')/sum('paid')),returns:sum('returns')}));
  }
 }
 run().catch(e=>{console.error(e);process.exitCode=1});
}else{
 const n=+process.argv[2],arm=process.argv[3];
 assert(Number.isSafeInteger(n)&&arms.includes(arm));
 const source=fs.readFileSync(runner,'utf8'),cut=source.indexOf('let ms=0;performance.now=');
 assert(cut>0);
 Object.assign(process.env,{SC:'story',GEAR:'2',DISHES:'14',MACHINE:'none',COOKS:'2',FIXED441:'',GRADE:''});
 process.argv=['node',runner,'fusion441',String(n),'late','idle','240','mixed'];
 Date.now=()=>1797973200000;
 new Function('require','arm',source.slice(0,cut)+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,17).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(runner),arm);
}
function exercise(){
 const api=D('street510'),mates=D('mates500');
 ok(D('live490()')&&L.level()===31);
 ok.equal(Cw.team().length,2);
 if(D('wr()')!==2)ok(Cw.floorDuty(2));
 const fixture=D('state490()');fixture.quiet=true;
 shop().market67=1085;D('mkDay67.step(mkWorld.here522(),0)');
 const r=x=>Math.round(100*x)/100;
 const balance=()=>D('q-(v.chefDebt||0)-(v.accrued3||0)')-(shop().dueRent||0);
 let ms=0;performance.now=()=>ms;
 const tick=()=>{ms+=500;sim(.5)};
 for(let i=0;i<60;i++)tick();
 ok.equal(W.period,'dinner');ok.equal(api.summary().i,-1);
 const index=R.findIndex(s=>s.id==='noodle');
 const proposal=D('town80.g.lab').proposal(R[index]);
 ok(index>=0&&W.onSale(R[index])&&proposal.star);
 const roster=mates.roster().filter(x=>x.active).map(x=>x.key),chefs=roster.filter(k=>k.startsWith('c'));
 ok.equal(chefs.length,2);ok.equal(roster.length,4);
 const start={level:L.level(),cash:r(balance()),population:D('Xs.length'),queue:W.door.length,weather:fixture.weather,
   roster,rng:seed,menu:R.filter(W.onSale).map(s=>s.id),proposal,clock:shop().market67};
 for(const key of chefs){
  const p=mates.profile(key);p.xp=1800;p.path=Number(arm==='fine');ok.equal(mates.rank(p.xp),5)
 }
 ok(api.choose(index));ok.equal(api.summary().sold,0);
 ok.equal(r(balance()),start.cash);
 const base=balance(),init=D('nn'),gross0=shop().activeSales,record=W.record;
 let paid=0,wait=0,gross=0,noodles=0,quality=0,markedNoodles=0,markedQuality=0,foodies=0,successes=0;
 W.record=function(amount,b,t){
  const tag=t.terms?.street510;
  const rows=t.billItems.filter(o=>o.idx===index);
  const eligible=tag?.i===index&&rows.length>0&&amount>0&&!t.short220&&!t.ship&&t.billItems.length===t.items.length;
  gross+=amount;paid++;wait+=t.waitT+(t.finishDelay||0);
  const total=rows.reduce((s,o)=>s+o.quality,0);
  ok(Number.isFinite(total));
  quality+=total;noodles+=rows.length;
  if(eligible){
   markedNoodles+=rows.length;markedQuality+=total;
   if(tag.k===3){
    ok.equal(tag.target,55);
    foodies++;ok(!rows.some(o=>o.hand67));
    if(rows.some(o=>o.quality>=55))successes++
   }
  }
  return record.apply(this,arguments)
 };
 for(let i=0;i<duration*2;i++)tick();
 const net=balance()-base;
 ok(Math.abs(gross-(shop().activeSales-gross0))<.01);
 ok(Math.abs(D('nn')-init-duration)<.01);
 ok.equal(W.period,'dinner');ok(!D('dayView67().rest'));
 const ledger=api.ledger().book[index][3];
 ok.equal(ledger.sold,foodies);ok.equal(ledger.good,successes);
 ok(noodles>0&&markedNoodles>0&&Number.isFinite(net));
 const result={seed:+process.argv[3],arm,duration,start,net:r(net),paid,wait,sold:api.summary().sold,
  noodles,quality,meanQuality:r(quality/noodles),markedNoodles,markedQuality,
  foodies,successes,returns:api.summary().again};
 console.log(JSON.stringify(result))
}
