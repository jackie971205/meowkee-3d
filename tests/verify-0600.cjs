// Run from a flat game release with 'node tests/verify-0600.cjs compare late 411'.
// No real saves or network. Exercise release code with the project's stub DOM.
// Run seed late 411 /tmp/late.json and seed top 411 /tmp/top.json in v0.59.3.
// For cold boot use seedSingle top 411 /tmp/top-single.json instead of seed.
// compare, plain, steady run on both. Pass a fixture as the last argument for
// steady, restore, trial and milestones. replay, daily, sweep and fullShelf need no save.
// limits top runs an accelerated counter source test, with synthetic samples and resources.
// sweep injects completed counters and checks payout only, not attainability.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [mode='compare',stage='late',seed='411',filePath]=process.argv.slice(2);
assert(['late','top'].includes(stage));
const Clock=Date;
globalThis.Date=class extends Clock {
 static day=24;
 static now(){return +new Clock(2026,11,Date.day,12)}
 constructor(...args){super(...(args.length?args:[Date.now()]))}
}
Object.defineProperty(globalThis,'crypto',{configurable:true,value:undefined});
const filename=path.resolve('tests/economy-0270.cjs');
const src=fs.readFileSync(filename,'utf8');
const marker=src.indexOf('let ms=0;performance.now=');
assert(marker>0);
Object.assign(process.env,{SC:mode==='trial'?(stage==='top'?'story&school=profit&boss=1&auto=1&counter=18':'story&school=breakfast'):'story',GRADE:'',CHAIN_SAVE:''});
process.argv=['node',filename,'paths311',seed,stage,'idle','600','mixed'];
const setup=mode==='trial'?src.slice(0,src.indexOf("node('mk-skip').onclick()")):src.slice(0,marker);
const fixtures=mode==='seedSingle'?setup.replace("Paths270.sync=w=>w.owner110.district270=7;W.owner110.district270=7;",""):setup;
const body=fixtures+';\n('+main.toString()+')(testMode,filePath)\n}catch(e){console.error(e.stack.split("\\n").filter(s=>s.length<500).slice(0,20).join("\\n"));process.exitCode=1}';
new Function('require','testMode','filePath',body)(require('node:module').createRequire(filename),mode,filePath);
function main(mode,filePath){
 let ms=0;performance.now=()=>ms;
 const cash=()=>D('q'),net=()=>cash()-D('(v.chefDebt||0)+(v.accrued3||0)')-(shop().dueRent||0);
 const round=n=>Math.round(n*100)/100;
 const step=(seconds)=>{for(let j=0;j<seconds*2;j++){ms+=500;sim(.5)}};
 const copy=x=>JSON.parse(JSON.stringify(x));
 const legacy=()=>copy({cash:cash(),hq:W.summary().hq,stars:shop().stars130,earned:shop().activeSales,
  raw:D('Ko()'),tickets:D("Xs.filter(g=>g.state!=='leave').map(g=>[g.party,g.items.map(o=>o.idx)]).map(JSON.stringify).sort()"),
  staff:D('team3.data().people').map(({id,xp,rank,post,site})=>[id,xp,rank,post,site]),servers:D('v.serviceCount'),
  guest:W.book580(),guild:D('guild590.book()'),stations:R.map(x=>[x.id,x.unlocked,x.equip,x.step,x.cycle,W.onSale(x)]),
  level:L.level(),layout:W.lesson.studio570,plans:W.lesson.plans572,
  milestones:D('Di'),goals:D('course330()?.goals390')});
 const restore=(code=A.exportSaveCode())=>{const ok1=A.importSaveCode(code);ok(ok1.ok,ok1.why);D('business60.close();Vt=false;Dr("overview")')};
 const startingLV=L.level();const present=D('typeof festival600!=="undefined"');
 const claim=()=>{
  const start=cash();
  if(present)D('festival600.take()');
  else {
   D("claim410(course330(),'all')");
   if(W.canCheckIn())ok(W.claimDaily());
   for(let n=0;n<40&&D("Ms()");n++)ok(D("Bf()"));
  }
  return cash()-start;
 };
 const report=o=>console.log(JSON.stringify({mode,stage,seed:+process.argv[3],startingLV,lv:L.level(),...o}));
 if(mode==='trial'){
  const backup=JSON.stringify(store);
  ok(D('trial110&&mapDemo130'));
  const tables=D('cn.length');
  ok.equal(tables,stage==='top'?18:4);
  const hasCourse=!!D("course330()?.done");
  if(present){
   const f=D("festival600"),ss=f.summary();
   ok.equal(ss.values.tables,tables);
   if(!hasCourse){
    const n=ss.s.daily.count,h=ss.b.stats.hand||0,quality=ss.b.stats.quality||0;
    for(let i=0;i<14;i++)D('settle360')({waitT:18,party:1},[{idx:0,hand67:false,grade68:1}]);
    const ds=f.summary();
    ok.equal(ds.s.daily.count,n+14);
    ok.equal(ds.b.stats.hand,h+14);ok.equal(ds.b.stats.quality||0,quality);
    ok.equal(ds.extra.filter(x=>x.kind==='rotate'&&x.ready).length,2)
   }
   claim();claim()
  }
  step(12);
  ok(W.save());ok.equal(JSON.stringify(store),backup,'trial must not write to any existing save');
  const exported=A.exportSaveCode();
  ok(parseTrial(exported).trial530);
  const fromMain=JSON.parse(fs.readFileSync(filePath,'utf8'));
  if(!present)ok(!parseTrial(fromMain.code).trial530);
  function parseTrial(str){return JSON.parse(JSON.parse(Buffer.from(str.slice(9),'base64').toString()).body)}
  return report({pass:true,tables,active:present,hasCourse})
 }
 ok(D('course330()?.done'),"fixture lacks graduation");
 if(['compare','plain','steady'].includes(mode)){
  let warmup=0;
  if(mode==='steady'){
   const prior=JSON.parse(fs.readFileSync(filePath,'utf8'));restore(prior.code);
   warmup=claim();
   seed=+process.argv[3]
  }
  const old=W.record;
  let checks=0,wait=0,manual=0,first=0,dups=0;
  W.record=function(a,b,g){const value=old.apply(this,arguments);checks++;wait+=g.waitT+(g.finishDelay||0);return value};
  const initial=net(),base=shop().activeSales,plates=Cw.sold();
  const interval=[];
  for(let j=0;j<10;j++){
   step(60);
   if(mode!=='plain'){
    const paid=claim();
    manual+=paid;
    if(!j)first=paid;
    const dup=claim();
    ok.equal(dup,0,'same-frame extra cash');
    dups++;
   }
   interval.push([checks,round(net()-initial),round(manual)]);
  }
  ok(Number.isFinite(net()));ok(checks>0);ok(W.save());
  return report({duration:duration,receipts:checks,warmup:round(warmup),orders:Cw.sold()-plates,sales:round(shop().activeSales-base),net:round(net()-initial),wait:round(wait/checks),first:round(first),manual:round(manual),dups,interval})
 }
 if(mode==='seed'||mode==='seedSingle'){
  step(125);claim();ok(W.save());
  const previous={data:legacy(),code:A.exportSaveCode()};
  fs.writeFileSync(filePath,JSON.stringify(previous));
  return report({bytes:previous.code.length,plates:Cw.sold()})
 }
 if(mode==='restore'){
  const prior=JSON.parse(fs.readFileSync(filePath,'utf8'));
  // New counters may be added to old records. Original fields and values must survive.
  function check(next,old,path='root'){
   if(old==null||typeof old!=='object'||Array.isArray(old))ok.deepEqual(next,old,path);
   else for(const [k,v] of Object.entries(old))check(next?.[k],v,path+'.'+k)
  }
  restore(prior.code);check(legacy(),prior.data);
  ok(W.save());restore();check(legacy(),prior.data);
  const first=claim();ok.equal(claim(),0);
  const after=legacy();
  ok(W.save());restore();ok.deepEqual(legacy(),after,'post award');ok.equal(claim(),0);
  return report({pass:true,first:round(first),old:round(prior.data.cash),checks:3,active:present})
 }
 if(mode==='milestones'){
  const prior=JSON.parse(fs.readFileSync(filePath,'utf8')),period=prior.data.goals.period;
  ok(period.win);ok(!period.stamp600);restore(prior.code);
  const f=D('festival600'),G=D('visitors580'),g=D('faces580.rows[0]');
  const initial=f.summary();
  ok.equal(initial.values.markets,1);
  ok.deepEqual(initial.b.stamps,[period.i]);
  const unlocked=D("[...v.collection].filter(x=>!String(x).endsWith(':0')).length");
  ok.equal(initial.values.evo,unlocked);
  const stampsBefore=initial.ready.filter(r=>r.line==='markets').length;
  ok.equal(stampsBefore,1);ok(f.take().count>0);
  for(let i=0;i<3;i++){
   f.snapshot();ok.equal(f.summary().values.markets,1);ok.equal(f.take().count,0);
   ok(W.save());restore();
   ok.equal(f.summary().values.markets,1);ok.equal(f.take().count,0)
  }
  const giftCounts=[];
  for(let i=G.book().guests[g.id]?.n||0;i<8;i++){
   const table={terms:{guest580:g.id,slot580:period.i},party:1,items:[R[g.dish]],billItems:[{idx:g.dish}]};
   G.paid(table,100);
   f.snapshot();
   const now=f.summary();
   giftCounts.push([i+1,now.values.souvenirs]);
   ok.equal(now.values.souvenirs,+(i+1>=6),'gift at visit six');
   if(i+1===6){ok(now.ready.some(x=>x.line==='souvenirs'));ok(f.take().count>0)}
   else ok(!now.ready.some(x=>x.line==='souvenirs'))
  }
  ok(W.save());restore();ok.equal(f.summary().values.souvenirs,1);
  ok(!f.summary().ready.some(x=>x.line==='souvenirs'));
  return report({pass:true,stampsBefore,stampAfterReload:f.summary().values.markets,giftCounts,unlocked})
 }
 if(mode==='fullShelf'){
  // All catalogue items are owned. Gifts become boxed props without changing the room.
  const f=D('festival600'),C=D('counter562');
  D('tt(5000000)');
  for(let i=0;i<34;i++)if(!C.owned(i))ok(C.buy(i),'catalogue item '+i);
  const counters=()=>copy({inventory:D('Ti'),layout:D('pn.map(({type,x,z,rot})=>[type,x,z,rot])'),shelf:W.lesson.shelf562});
  const first=counters(),total=o=>Object.values(o.inventory).reduce((x,y)=>x+y,0),gifts=[];
  for(let i=0;i<7;i++){
   Date.day=24+i;
   const old=counters(),n=f.summary().ready.filter(x=>Number.isInteger(x.gift)).length;
   const r=f.take(),next=counters();
   ok.equal(total(next)-total(old),n);
   ok.deepEqual(next.layout,first.layout);
   ok.deepEqual(next.shelf,first.shelf);
   ok.equal(f.take().count,0);
   ok(W.save());restore();ok.deepEqual(counters(),next);ok.equal(f.take().count,0);
   gifts.push(n)
  }
  ok(gifts.reduce((a,b)=>a+b,0)>=3);
  return report({pass:true,synthetic:true,boxed:gifts})
 }
 if(mode==='limits'){
  // Counter wiring test, independent of pacing. Invoke synthetic game events.
  // This is not a played route and this fixture must never be used as an actual save.
  const f=D('festival600'),G=D('guild590'),V=D('visitors580'),F=D('faces580'),C=D('counter562'),T=D('team3');
  const settle=D('settle360'),ceilings={},rows=f.summary().rows;
  for(const row of rows)ceilings[row.line]=row.max;
  ok.equal(Object.keys(ceilings).length,32);
  const bounds={chef:Cw.limits(5).cooks,floor:Cw.limits(5).floor,menu:R.length,recipes:R.length,guests:F.rows.length,trained:T.level({rank:4,xp:1e5}),tables:D('mkLimit462(7)'),expand:D('MK521.policy(mkWorld.here522(),0).max'),shelf:C.list().length,style:C.list().filter(z=>C.decor(z.id)).length,album:T.cats.length,evo:R.length*6};
  for(const [k,value] of Object.entries(bounds))ok(value>=ceilings[k],k+' ceiling '+value);
  D('tt(50000000)');
  for(let i=0;i<34;i++)if(!C.owned(i))ok(C.buy(i),'catalogue item '+i);
  const a=f.summary();
  ok.equal(a.values.shelf,34);ok.equal(a.values.style,6);
  const synthetic={tables:2000,open:R.map(v=>v.idx),hot:true,sign:0,tier:2,star:3,garden:true,flower:true,window:true,booth:true,divider:true,music:true};
  for(const g of F.rows)ok(V.eligible(g,{...synthetic,slot:g.slot}),'guest gated '+g.id);
  for(const station of R){
   station.sold=1e6;
   for(let n=0;n<7&&station.step<6;n++)A.upgradeStation(station,true)
  }
  ok(R.every(r=>r.unlocked&&r.step===6));
  const rounds=8000;
  // Force representative bills for all four markets, not a probability test.
  for(let i=0;i<rounds;i++){
   const k=Math.floor(i/40)%4;
   if(i%40===0)shop().market67=k*360+44;
   const guest=F.rows[i%F.rows.length],id=guest.id;
   const indices=[0,2,guest.dish,i%14];
   const items=indices.map(idx=>R[idx]),billItems=indices.map(idx=>({idx,grade68:i%2?3:1,hand67:!!(i%2)}));
   const t={terms:{guest580:id,slot580:k,foodTotal:30},party:4,waitT:12,items,billItems};
   if(i<5000){C.lock(t);ok(C.settle(t)>0)}
   if(i<180)f.touch('call');
   if(i<700)f.touch('buzz');
   G.tick('w0');G.tick('w1');
   V.paid(t,110);settle(t,billItems);W.record(475,false,t)
  }
  const v=f.summary().values;
  const receiptReady=['sales','menu','evo','paid','rush','markets','party','families','mixed','drinks','snacks','hand','quality','stars','recipes','call','buzz','skills','regular','visits','fave','guests','souvenirs','shelf','style','trained','floor'];
  for(const key of receiptReady)ok(v[key]>=ceilings[key],key+' got '+v[key]+' expected '+ceilings[key]);
  const hit=f.summary().b.stamps;
  ok.equal(new Set(hit).size,4);
  // Exercise photo matching over successive staff rotations with valid staff keys.
  const roster=copy(T.data());
  for(let id=0;id<15;id++){
   const tmp=copy(roster);
   if(!tmp.people.some(p=>p.id===id))tmp.people.push({id,xp:0,rank:0,site:0});
   T.load(tmp);
   const k='c'+id;
   const t={party:1,terms:{guest580:G.match(k)},items:[R[0]],billItems:[{idx:0,chef500:id}]};
   G.bonus(t,100);G.paid(t,100);
   ok(G.book().cards[k]>=1,'card '+k)
  }
  roster.people.forEach((p,i)=>p.post=R[i].id);
  D("v.serviceCount=4");T.load(roster);
  ok.equal(Cw.team().length,6);
  const furniture=D("(()=>{const model=[...pn];for(let z=-3;z<7&&model.length<18;z++)for(let x=-7;x<7&&model.length<18;x++){const u={x,z,id:200+model.length,rot:0,type:'plant'};if(!mkIssue([...model,u]))model.push(u)}return model.filter(x=>x.type==='plant')})()");
  ok.equal(furniture.length,10);
  const placed=D('pn');
  try{
   placed.push(...furniture);
   ok.equal(f.summary().values.furniture,10)
  }finally{placed.splice(-furniture.length)}
  D('He=7');
  receiptReady.push('album','chef','furniture','expand');
  const state=f.summary().values;
  const receipts=Object.fromEntries(receiptReady.map(k=>[k,state[k]]));
  const remaining=Object.keys(ceilings).filter(k=>!receiptReady.includes(k));
  ok.deepEqual(remaining,['tables']);
  for(const k of receiptReady)ok(receipts[k]>=ceilings[k],'counter '+k);
  return report({pass:true,synthetic:true,rounds,bounds,receipts,stamps:hit,remaining,ceilings,tableTest:'18 verified separately in trial top'})
 }
 if(mode==='sweep'){
  const f=D('festival600'),start=f.summary(),rows=start.rows;
  ok.equal(rows.length,160);ok.equal(new Set(rows.map(r=>r.key)).size,160);
  const award=rows.reduce((n,r)=>n+r.fee,0);
  ok.equal(new Set(rows.map(r=>r.group)).size,8);
  for(const r of rows)start.b.best[r.line]=r.max;
  const full=f.summary(),due=full.cash,prior=cash();
  ok.equal(full.ready.filter(r=>r.kind==='ach').length,160);
  D('tt(1e12)');
  ok.equal(f.take().cash,0,'cap blocked');ok.equal(cash(),1e12);
  ok.equal(f.summary().ready.filter(r=>r.kind==='ach').length,160);
  D('tt('+JSON.stringify(prior)+')');
  const first=f.take();ok.equal(round(cash()-prior),first.cash);
  ok(first.cash>=due);ok.equal(f.summary().rows.filter(r=>r.got).length,160);
  const after=cash();
  for(let i=0;i<100;i++)ok.equal(f.take().count,0);
  ok(W.save());restore();
  ok.equal(f.summary().rows.filter(r=>r.got).length,160);
  ok.equal(f.take().cash,0);ok.equal(cash(),after);
  return report({pass:true,synthetic:true,achievements:160,award,duplicateAttempts:100,cashCap:'blocked'})
 }
 if(mode==='daily'){
  const f=D("festival600"),g=()=>f.summary(),rows=()=>g().extra.filter(r=>r.kind==='rotate');
  const deliver=(hand=false)=>D('settle360')({waitT:28,party:1},[{idx:0,hand67:hand,grade68:hand?3:0}]);
  const type=()=>rows().map(y=>y.title).join(' / ');
  const rotation=[type()];
  deliver(true);
  ok.equal(g().s.daily.hand,1);ok.equal(g().b.stats.hand,1);
  ok(!g().s.daily.gothand);
  deliver(true);
  ok.equal(g().s.daily.hand,2);ok.equal(g().b.stats.hand,2);
  ok(g().s.daily.gothand);
  const totals=[];
  for(let i=0;i<7;i++){
   Date.day=24+i;
   if(i)rotation.push(type());
   for(let k=0;k<14;k++)deliver(false);
   ok.equal(rows().filter(y=>y.ready).length,2,'14 normal bills should complete both alternative goals');
   const previous=cash(),r=f.take();
   ok.equal(r.cash,round(cash()-previous));
   totals.push({day:i+1,cash:r.cash});
   ok.equal(rows().filter(y=>y.got).length,2);
   ok.equal(claim(),0);
   ok(W.save());restore();ok.equal(claim(),0)
  }
  ok.equal(new Set(rotation).size,7);
  const day=Date.day;
  Date.day=day-2;ok.equal(claim(),0);ok.equal(g().s.daily.date,20261230);
  Date.day=day;ok.equal(claim(),0);
  return report({pass:true,rotation,totals,hand:'2 different paid tables'})
 }
 if(mode==='replay'){
  const days=()=>D('v.checkinDay');
  const summary=()=>D("festival600.summary()");
  const take=()=>D("festival600.take()");
  const tally=()=>copy({cash:cash(),di:D('Di'),days:days(),goals:D('course330().goals390'),stock:W.lesson.shelf562,goods:W.lesson.studio570});
  const empty=label=>{
   const before=tally(),out=take();ok.equal(out.cash,0,label);ok.equal(out.count,0,label);ok.deepEqual(tally(),before,label);
   ok(!W.canCheckIn());ok(!W.claimDaily());ok.equal(D("claim410(course330(),'all')"),0,label);ok.equal(D("payTasks562(course330())"),0,label);ok(!D('Bf()'),label);
   ok.deepEqual(tally(),before,label)
  };
  ok(present);ok.equal(days(),0);
  step(60);
  const sum=summary();ok.equal(sum.rows.length,160);ok(sum.ready.length);
  const pre=tally(),save=A.exportSaveCode(),before=JSON.stringify(store),write=localStorage.setItem,warn=console.warn;
  let attempts=0,failed;
  try{
   console.warn=()=>{};localStorage.setItem=()=>{attempts++;throw Error('test-only quota')};
   failed=take()
  }finally{localStorage.setItem=write;console.warn=warn}
  ok(attempts>0);
  ok.equal(JSON.stringify(store),before,'failed write persisted');
  ok.deepEqual(tally(),pre,'rollback after storage failure');
  ok.equal(Number(failed?.cash)||0,0,'reported credits on failed write');
  const first=take();ok.equal(first.cash,round(cash()-pre.cash));
  ok.equal(days(),1);ok(first.count>0);
  empty('immediate');
  const post=tally();
  for(let i=0;i<3;i++){ok(W.save());restore();ok.deepEqual(tally(),post,'reload '+i);empty('replay '+i)}
  const code=A.exportSaveCode();ok(!A.importSaveCode(code.slice(0,-11)).ok);ok.deepEqual(tally(),post,'corrupt input');
  restore(save);
  const reclaimed=take();
  ok.equal(reclaimed.cash,first.cash);ok.deepEqual(tally(),post,'complete restore does not accumulate');
  const log=[];
  for(const date of [25,26,30,31,32,33,34,26,33,35]){
   const prev=days(),start=cash();
   Date.day=date;
   const due=W.canCheckIn();
   const offer=summary();
   const receipt=take();
   ok.equal(days(),prev+(due?1:0));
   ok.equal(receipt.cash,round(cash()-start));
   ok(days()<=7);
   empty('calendar '+date);ok(W.save());restore();empty('calendar reload '+date);
   log.push({day:date,count:days(),cash:receipt.cash,items:receipt.gifts.length})
  }
  ok.equal(days(),7);
  return report({pass:true,first,attempts,ready:sum.ready.length,after:summary().ready.length,log})
 }
 throw Error('unknown test mode '+mode)
}
