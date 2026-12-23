// Node 24, from the flat game directory. Renderer, DOM, localStorage and wall clock are disposable.
// node tests/paired-0500.cjs                     # complete 3 arms × 5 paired seeds
// node tests/paired-0500.cjs 41 plain             # one control
// node tests/paired-0500.cjs 41 0                 # one path 0, full proficiency
// node tests/paired-0500.cjs 41 1                 # one path 1, full proficiency
// node tests/paired-0500.cjs 41 legacy            # compatibility dry run only, v0.49.2
// This is a short late-game sensitivity sample, not a player progression or price forecast.
// Random stream is identical at the split. Different service times can later change draw order.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const runner=path.resolve('tests/economy-0270.cjs');
const cases=['plain','0','1'],seeds=[41,42,43,44,45];
const round=n=>Math.round(100*n)/100;
if(!process.argv[2]){
 const {execFile}=require('node:child_process');
 const rows=[];
 async function collect(){
  for(const arm of cases)for(let n=0;n<seeds.length;n+=3){
   const batch=await Promise.all(seeds.slice(n,n+3).map(seed=>new Promise((resolve,reject)=>{
    execFile(process.execPath,[__filename,String(seed),arm],(err,out,stderr)=>{
     if(err)return reject(new Error(stderr||err.message))
     try{resolve(JSON.parse(out))}catch(e){reject(e)}
    })
   })));
   rows.push(...batch);
   for(const trial of batch)console.log(JSON.stringify(trial))
  }
  for(const seed of seeds){
   const trials=rows.filter(s=>s.seed===seed);
   assert.equal(trials.length,3);
   assert(trials.every(x=>JSON.stringify(x.start)===JSON.stringify(trials[0].start)),'unmatched setup for '+seed)
  }
  const mean=arm=>{
   const group=rows.filter(t=>t.arm===arm),out={};
   for(const k of ['net','gross','paid','plates','clients','meanWait','meanQuality','queuedSeconds','lostQueue','peakQueue','pairDishes']){
    out[k]=round(group.reduce((sum,v)=>sum+v[k],0)/group.length)
   }
   return out
  }
  const base=mean('plain');
  for(const arm of cases){
   const a=mean(arm);
   console.log(JSON.stringify({meanOf:seeds.length,arm,...a,deltaNetPct:round(100*(a.net/base.net-1)),deltaWaitPct:round(100*(a.meanWait/base.meanWait-1))}))
  }
 }
 collect().catch(e=>{console.error(e);process.exitCode=1});
}else{
 const arm=process.argv[3],seed=Number(process.argv[2]);
 assert(Number.isSafeInteger(seed)&&[...cases,'legacy'].includes(arm),'Expected seed and plain|0|1|legacy');
 const original=fs.readFileSync(runner,'utf8'),cut=original.indexOf('let ms=0;performance.now=');
 assert(cut>0);
 const harness=original.slice(0,cut).replace("if(mode110==='paths311')s=s.replace(", "if(mode110==='fusion441')s=s.replace(");
 assert.notEqual(harness,original.slice(0,cut));
 Object.assign(process.env,{SC:'story',GEAR:'2',DISHES:'14',MACHINE:'none',COOKS:'2',FIXED441:'',GRADE:''});
 process.argv=['node',runner,'fusion441',String(seed),'late','idle','240','mixed'];
 Date.now=()=>1797973200000;
 new Function('require','arm',harness+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,18).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(runner),arm)
}
function exercise(){
 const api=D('typeof mates500==="undefined"?null:mates500'),live=D('live490()');
 ok(live&&L.level()===31);
 ok.equal(arm==='legacy',!api,'legacy allowed only when testing 0.49.2');
 ok.equal(Cw.team().length,2);
 if(D('wr()')!==2)ok(Cw.floorDuty(2));
 ok.equal(D('wr()'),2);
 const fixture=D('state490()');fixture.quiet=true;
 shop().market67=5;
 const r=n=>Math.round(n*100)/100;
 const balance=()=>D('q-(v.chefDebt||0)-(v.accrued3||0)')-(shop().dueRent||0);
 const effects=['cookRate','walkRate','clearRate','quality'];
 let ms=0;performance.now=()=>ms;
 const tick=()=>{ms+=500;sim(.5)};
 // Common warm-up consumes the archived orders before setting up the three arms.
 // Mute only the four new effects during warm-up and in control. All other systems remain live.
 const stock={};
 if(api)for(const k of effects){ok.equal(typeof api[k],'function');stock[k]=api[k];api[k]=()=>k==='quality'?0:1}
 for(let i=0;i<60;i++)tick();
 ok.equal(D('dayView67().i'),0);
 const roster=api?api.roster().filter(p=>p.active).map(p=>p.key):[];
 const start={level:L.level(),cash:r(balance()),population:D('Xs.length'),queue:W.door.length,staff:roster,weather:fixture.weather,rng:seed,dishes:kitchenRun.active,cooks:Cw.team().length,floor:D('wr()')};
 const effectsSeen={};
 if(api){
  const choose=role=>roster.filter(k=>k.startsWith(role));
  ok.equal(choose('c').length,2);ok.equal(choose('w').length,2);
  for(const key of roster){
   const p=api.profile(key);p.xp=arm==='plain'?0:5000;p.path=Number(arm)||0
  }
  if(arm!=='plain'){
   api.pair(choose('c')[0],choose('w')[0]);
   ok.equal(api.summary().highest,5);
   for(const name of effects){
    const f=stock[name],neutral=name==='quality'?0:1;
    effectsSeen[name]=0;
    api[name]=function(...args){const v=f.apply(this,args);ok(Number.isFinite(v));if(v!==neutral)effectsSeen[name]++;return v}
   }
  }
 }
 const counts={new:0,in:0,left:0,oversize:0,decline:0};
 globalThis.sample311=(type,n)=>{counts[type]+=n};
 const base=balance(),init=D('nn'),gross0=shop().activeSales,record=W.record,duo0=api?.summary().pairs||0;
 let paid=0,plates=0,clients=0,wait=0,quality=0,queued=0,peak=0,gross=0;
 W.record=function(amount,b,t){
  ok(t?.billItems?.length>0);gross+=amount;paid++;clients+=t.party;wait+=t.waitT+(t.finishDelay||0);
  for(const o of t.billItems){quality+=o.quality??0;plates++}
  return record.apply(this,arguments)
 };
 for(let i=0;i<duration*2;i++){
  tick();
  if(W.door.length>0){queued+=.5;peak=Math.max(W.door.length,peak)}
 }
 const net=balance()-base;
 ok(Math.abs(gross-(shop().activeSales-gross0))<.01);
 ok(Math.abs(D('nn')-init-duration)<.01);
 ok.equal(D('dayView67().i'),0);
 ok(paid>0&&plates>0&&Number.isFinite(net+quality+wait)&&queued>0);
 if(api&&arm!=='plain')ok(Object.values(effectsSeen).some(x=>x>0));
 const result={seed:+process.argv[3],arm,endLevel:L.level(),duration,start,net:r(net),gross:r(gross),paid,plates,clients,
   meanWait:r(wait/paid),meanQuality:r(quality/plates),queuedSeconds:queued,peakQueue:peak,
   lostQueue:counts.left-counts.decline,door:counts,pairDishes:(api?.summary().pairs||0)-duo0,effectsSeen};
 console.log(JSON.stringify(result))
}
