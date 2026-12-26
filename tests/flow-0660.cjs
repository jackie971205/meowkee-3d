// From a flat game root: node tests/flow-0660.cjs 56 late active 360
// Reuse paths311 ordinary Mong Kok business, two cooks and one/two servers,
// mixed skills, then compare a fixed playing policy. No renderer screenshots,
// payment injection, forced arrivals or fabricated user saves.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const profile=require('./assist-0560.cjs'),file=path.resolve('tests/economy-0270.cjs');
const [run='56',level='late',mode='auto',seconds='360']=process.argv.slice(2);
assert(['late','top'].includes(level));assert(['auto','semi','active'].includes(mode));
assert(+seconds>0&&Number.isInteger(+seconds));assert(Number.isInteger(+run));
Object.assign(process.env,{SC:'story',GRADE:'',CHAIN_SAVE:''});
Object.defineProperty(globalThis,'crypto',{configurable:true,value:undefined});
Date.now=()=>1798000000000+(+run);
process.argv=['node',file,'paths311',run,level,mode,seconds,'mixed'];
const src=fs.readFileSync(file,'utf8'),i=src.indexOf('let ms=0;performance.now=');
assert(i>0);
const init=src.slice(0,i).replace('vm.runInThisContext(s,{displayErrors:false})',`
 s=s.replace(',late440,available:can,eq540,',',rows560:collect330,late440,available:can,eq540,')
    .replace('function drop220(g){','function drop220(g){globalThis.missed560?.(g);');
 vm.runInThisContext(s,{displayErrors:false})`);
new Function('require','profile',init+';\n('+exercise.toString()+')(profile)\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<400).slice(0,16).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file),profile);

function exercise(profile){
 let ms=0;performance.now=()=>ms;
 const F=D('floor170'),player=profile({D,H,F,mode:style}),snapshot=D('()=>({money:q,debts:(v.chefDebt||0)+(v.accrued3||0),labor:v.wagePaid||0,clock:nn,level:school110.level(),tables:cn.length,service:wr(),rep:dt})');
 const round=n=>Math.round(n*100)/100;
 function state(){
  const s=shop(),a=snapshot();
  return {sales:s.activeSales||0,rent:(s.activeRent||0)+(s.dueRent||0),food:s.activeFood||0,care:s.activeCare72||0,wages:a.labor+a.debts,net:a.money-a.debts-(s.dueRent||0),plates:Cw.sold(),rep:a.rep}
 }
 const step=()=>{ms+=500;sim(.5)};
 const loaded=JSON.stringify(W.door);
 D("mkWorld.here522().lesson.grace660===1")||ok.fail("not migrated");
 D('mkWorld.here522()').lesson.grace660===1&&ok(W.save());
 ok(A.importSaveCode(A.exportSaveCode()).ok);
 D('business60.close();Vt=false;Dr("overview")');
 ok.deepEqual(W.door.map(g=>[g.ttl,g.patience]),JSON.parse(loaded).map(g=>[g.ttl,g.patience]));
 console.error('reload preserved',W.door.map(g=>[g.n,Math.floor(g.ttl),g.patience]));
 for(let i=0;i<60;i++)step();
 ok(F.engaged);ok(F.rows560);ok.equal(Cw.team().length,2);ok.equal(D('wr()'),front311);
 const initial=snapshot(),base=state(),meal=W.period;
 const start=F.stats.done.slice();
 if(process.env.DEBUG560)console.error(initial,base,{legacy:W.owner110.legacy,demo:D('trial110'),modern:D('modern220()'),course:D('course330()'),inv:D('typeof invite560'),rank:D('mates500.roster().map(v=>[v.key,mates500.profile(v.key).level])')});
 const parties={new:0,left:0,decline:0,in:0,oversize:0};
 const diners={...parties};
 globalThis.sample311=(kind,n)=>{parties[kind]++;diners[kind]+=n};
 let lostTables=0,partial=0,lostDiners=0;
 globalThis.missed560=g=>{if(g.servedCount){partial++}else{lostTables++;lostDiners+=g.party}};
 let rewarded=0,premium=0;let checks=0,people=0,wait=0,maxQueue=0,queueSeconds=0,readySeconds=0,ownerSeconds=0,totWaiting=0,pots=0,highPots=0;
 const payments=new WeakSet(),record=W.record;
 W.record=(amount,combo,ticket)=>{
  ok(!payments.has(ticket),'duplicate payment');payments.add(ticket);
  const value=record(amount,combo,ticket);
  if(ticket.terms?.flyer650===1&&!ticket.short220){
   ok(ticket.paidFlyer650>0);
   ok(Math.abs((amount-ticket.paidFlyer650)*.15-ticket.paidFlyer650)<.0051);
   rewarded++;premium+=ticket.paidFlyer650
  }else ok(!ticket.paidFlyer650);
  checks++;people+=ticket.party;wait+=ticket.waitT+(ticket.finishDelay||0);
  return value
 };
 for(let i=0;i<duration*2;i++){
  const I=D('invite560');
  if(style==='active'&&I.enabled()&&!I.info().busy){
   const r=I.call();if(r)player.metrics.invites++;
   if(!I.info().busy&&I.call())player.metrics.invites++;
  }
  step();
  if(F.job)ownerSeconds+=.5;
  if(W.door.length)queueSeconds+=.5;
  if(H.ready().length)readySeconds+=.5;
  totWaiting+=W.door.length*.5;
  maxQueue=Math.max(maxQueue,W.door.length);
  const busy=R.filter(r=>r.busy).length;
  highPots=Math.max(highPots,busy);pots+=busy*.5
 }
 const end=state(),elapsed=snapshot().clock-initial.clock;
 ok(Math.abs(elapsed-duration)<.001,'clock stalled');
 const delta=Object.fromEntries(Object.keys(base).map(k=>[k,round(end[k]-base[k])]));
 const other=round(delta.net-delta.sales+delta.rent+delta.food+delta.wages+delta.care);
 const unseated=parties.left-parties.decline,walkouts=unseated+lostTables;
 const result={seed:+process.argv[3],stage,mode:style,duration,lv:initial.level,tables:initial.tables,cooks:2,servers:initial.service,meal,end:W.period,
  ...delta,other,perMinute:round(delta.net*60/duration),checks,people,waitingSeconds:round(wait/checks),
  parties,diners,unseated,lostTables,lostDiners,walkouts,partial,maxQueue,queueSeconds,avgQueue:round(totWaiting/duration),readySeconds,ownerSeconds,meanPots:round(pots/duration),highPots,
  rewarded,premium,flyers:D('invite560.info()'),actions:player.metrics,jobsDone:F.stats.done.map((v,i)=>v-start[i])};
 for(const v of Object.values(delta))ok(Number.isFinite(v));ok(!shop().closed);
 ok(!Object.values(parties).some(n=>!Number.isFinite(n)));ok(unseated>=0);
 if(duration>=90)ok(checks>0&&delta.plates>0);
 console.log(JSON.stringify(result))
}
