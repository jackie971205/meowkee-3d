// Node 24. Run in the flat v0.53.0 game directory.
// BASE0520=/absolute/path/to/flat/0.52.0 node tests/carry-0530.cjs 41
// STAGE=top BASE0520=/absolute/path/to/flat/0.52.0 node tests/carry-0530.cjs 42
// Exports the previous build's actual shop using isolated in-memory storage,
// imports it in the candidate and performs a second round trip with live orders.
'use strict';
const fs=require('node:fs'),path=require('node:path'),child=require('node:child_process'),assert=require('node:assert/strict');
const file=path.resolve('tests/economy-0270.cjs'),raw=fs.readFileSync(file,'utf8');
const stage=process.env.STAGE||'late',n=process.argv[2]||'41';
assert(['late','top'].includes(stage)&&Number.isSafeInteger(+n));
const mode=process.env.TEST510MODE;
const marker=raw.indexOf('let ms=0;performance.now=');assert(marker>0);
Object.assign(process.env,{SC:'story',GRADE:'',CHAIN_SAVE:''});
Date.now=()=>1797973200000;
if(mode!=='make')assert(process.env.BASE0520,'Set BASE0520 to the flat v0.52.0 directory');
const previous=mode==='make'?null:child.execFileSync(process.execPath,[__filename,n],{cwd:process.env.BASE0520,env:{...process.env,TEST510MODE:'make'},encoding:'utf8',maxBuffer:5000000});
process.argv=['node',file,'paths311',n,stage,'idle','140','mixed'];
new Function('require','previous',raw.slice(0,marker)+';\n('+exercise.toString()+')(previous)\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<380).slice(0,16).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file),previous)
function exercise(previous){
 let ms=0;performance.now=()=>ms;
 const advance=n=>{for(let k=0;k<n*2;k++){ms+=500;sim(.5)}};
 const state=()=>D('state490()'),tally=()=>state().jobs.reduce((a,j)=>a+j.bills,0);
 const M=D('mates500'),X=D('district500');
 // Capture values by copy, never compare a mutable alias after the next tick.
 const copy=x=>JSON.parse(JSON.stringify(x));
 const old=()=>copy({study:W.owner110.study,read:W.owner110.read,unlocked:R.map(x=>[x.id,x.unlocked,x.equip,x.step,x.cycle,W.onSale(x)]),
   intro:[state().guide520,state().all520,state().manual520,state().invite520],bank:D('q'),earned:W.here522().activeSales,stars:W.here522().stars130,career:W.owner110.service,
   chosen:D('street510.ledger().i'),list:D('street510.summary()'),team:M.roster().map(x=>[x.key,M.profile(x.key).xp]),plans:state().plans,skills:state().skills.ids,jobs:tally(),silent:state().silent,
    pair:M.selected(),mates:M.summary(),sign:X.sign()?.name,regular:D('v.regularVisits'),points:D('v.regulars')});
 if(previous===null){
  ok(D('typeof reviewBill520==="function"'));ok(D('live490()'));
  const skill=D('skills490');
  ok(skill.action('path-1'));ok(skill.action('auto-1'));
  state().plans.forEach(p=>{p.mode=2;p.focus=0});state().silent=true;
  const roster=M.roster().filter(x=>x.active);
  ok(M.pair(roster.find(x=>!x.floor).key,roster.find(x=>x.floor).key));
  ok(D('street510.choose(0)'));advance(125);ok(tally()>=8);ok(X.action('hang-0'));ok(W.save());
  console.log(JSON.stringify({snapshot:old(),code:A.exportSaveCode()}));return
 }
 const prior=JSON.parse(previous.trim().split('\n').pop());
 const restore=code=>{const r=A.importSaveCode(code);ok(r.ok,r.why);D('business60.close();Vt=false;Dr("overview")')};
 restore(prior.code);ok.deepEqual(old(),prior.snapshot);
 const api=D('street510'),sig=()=>copy(api.summary()),dst=R.find(s=>s.id==='milktea').idx;
 ok.equal(sig().i,0);ok(sig().sold>0);ok.equal(state().guide520,prior.snapshot.intro[0]);const prevSold=sig().sold;
 ok(W.onSale(R[dst]));ok(!api.choose(dst));ok.equal(sig().i,dst);
 ok.deepEqual(old(),prior.snapshot);
 const entries=()=>copy(api.ledger().book[dst]||[]);
 const inflight=()=>D("Xs.map(g=>g.terms?.street510).filter(Boolean).map(p=>[p.i,p.k,p.back,p.deal].join('-')).sort()");
 const record=W.record;let paid=0,eligible=0;
 W.record=function(amount,b,t){
  paid++;if(t.billItems.some(o=>o.idx===dst))eligible++;
  return record.apply(this,arguments)
 };
 advance(110);
 ok(W.here522().review520?.level>=12);
 const progress=copy(W.here522().review520);
 const before=sig(),ledger=old(),groups=entries(),tickets=inflight();
 ok(before.sold>prevSold&&before.sold-prevSold<=eligible);ok.equal(ledger.jobs-prior.snapshot.jobs,paid);
 ok(W.save());restore(A.exportSaveCode());
 ok.deepEqual(old(),ledger);ok.deepEqual(progress,copy(W.here522().review520));ok.deepEqual(sig(),before);ok.deepEqual(entries(),groups);ok.deepEqual(inflight(),tickets);
 // Controlled gate checks only. No stale dish mutation from tutorial, demo menu or delivery.
 const blocked=(obj,key,value)=>{
  const keep=obj[key];obj[key]=value;
  try {ok(!D('live490()'));ok(!api.choose(-1))}
  finally{obj[key]=keep}
  ok.equal(sig().i,dst);
 };
 blocked(L,'level',()=>11);blocked(window,'mkSlot','cases');blocked(shop(),'mode60','ship');blocked(W.lesson,'course330',{done:false});
 for(const bad of [null,NaN,Infinity,-2,14,'0',{},1.2])ok(!api.choose(bad));
 ok.deepEqual(sig(),before);
 const second=R.find(s=>s.idx!==dst&&W.onSale(s)).idx;
 ok(api.choose(second));ok.equal(sig().i,second);
 ok(api.choose(-1));ok.equal(sig().i,-1);
 ok(api.choose(dst));ok.deepEqual(sig(),before);
 // Keep operating after a reload to detect lost state or repeated credit.
 const oldCount=eligible;
 advance(60);ok(sig().sold>before.sold);ok(sig().sold-before.sold<=eligible-oldCount);
 const end=sig();ok(W.save());restore(A.exportSaveCode());ok.deepEqual(sig(),end);
 // Simulate a failed persistent write. A failed transaction may not leak the new choice.
 const put=localStorage.setItem,warn=console.warn;
 let attempts=0;
 try{
  console.warn=()=>{};
  localStorage.setItem=()=>{attempts++;throw Error('simulated full storage')};
  ok(!api.choose(second))
 }finally{localStorage.setItem=put;console.warn=warn}
 ok(attempts>0);ok.deepEqual(sig(),end);ok(W.save());
 const codeNow=A.exportSaveCode(),beforeReject=old();
 ok(!A.importSaveCode(codeNow.slice(0,-9)).ok);
 ok.deepEqual(old(),beforeReject);
 console.log(JSON.stringify({seed:+process.argv[3],stage,oldBills:prior.snapshot.jobs,oldPair:prior.snapshot.pair,oldSign:prior.snapshot.sign,paid,eligible,before,tickets:tickets.length,end,reloads:2,rollback:true,pass:true}))
}
