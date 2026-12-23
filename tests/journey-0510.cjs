// Independent small-sample test of tier progression on an existing Lv.31 shop.
// node tests/journey-0510.cjs 41 milktea
// Requires the flat game files and tests/economy-0270.cjs. Actual cashiers and arrival logic.
// Test doubles replace storage, rendering and clocks. No prefilled street ledger or free sales.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const runner=path.resolve('tests/economy-0270.cjs');
const n=+(process.argv[2]||41),dish=process.argv[3]||'milktea';
assert(Number.isSafeInteger(n));
const source=fs.readFileSync(runner,'utf8'),cut=source.indexOf('let ms=0;performance.now=');
assert(cut>0);
Object.assign(process.env,{SC:'story',GEAR:'2',DISHES:'14',MACHINE:'none',COOKS:'2',FIXED441:'',GRADE:''});
process.argv=['node',runner,'fusion441',String(n),'late','idle','6000','mixed'];
Date.now=()=>1797973200000;
new Function('require','dish',source.slice(0,cut)+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,17).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(runner),dish);
function exercise(){
 const api=D('street510'),period=()=>D('dayView67().i');
 ok(D('live490()')&&L.level()===31);
 ok.equal(Cw.team().length,2);
 if(D('wr()')!==2)ok(Cw.floorDuty(2));
 const fixture=D('state490()');fixture.quiet=true;
 shop().market67=5;D('mkDay67.step(mkWorld.here522(),0)');
 ok.equal(W.period,'breakfast');
 let ms=0;performance.now=()=>ms;
 const tick=()=>{ms+=500;sim(.5)};
 for(let i=0;i<60;i++)tick();
 const index=R.findIndex(s=>s.id===dish);
 ok(index>=0&&W.onSale(R[index]));ok.equal(api.summary().i,-1);
 ok(api.choose(index));ok.equal(api.summary().sold,0);
 const goals=[3,18,90],markers=[],paidByMeal=[0,0,0,0];
 const count=()=>paidByMeal.reduce((a,b)=>a+b,0),record=W.record;
 let sales=0,secs=0,imports=0,last=api.summary(),held=0;
 W.record=function(amount,b,t){
  paidByMeal[period()]++;
  if(t.billItems.some(o=>o.idx===index))sales++;
  return record.apply(this,arguments)
 };
 const reload=()=>{
  const before=JSON.stringify(api.ledger().book[index]);
  ok(W.save());
  const load=A.importSaveCode(A.exportSaveCode());ok(load.ok,load.why);
  D('business60.close();Vt=false;Dr("overview")');
  ok.equal(index,api.summary().i);
  ok.equal(before,JSON.stringify(api.ledger().book[index]));
  imports++;
 };
 while(secs<duration&&last.tier<3){
  const now=D('nn');
  tick();
  const delta=D('nn')-now;
  if(delta<.001){ok(++held<3,'simulation paused');continue}
  ok(Math.abs(delta-.5)<1e-5);secs+=.5;
  const actual=api.summary();
  ok.equal(actual.i,index);
  ok(actual.sold>=last.sold&&actual.sold<=sales);
  ok(actual.again>=last.again&&actual.again*2<=actual.good&&actual.good<=actual.sold);
  ok.equal(actual.tier,goals.filter(x=>actual.again>=x).length);
  if(actual.tier>last.tier){
   ok.equal(api.sign().tier,actual.tier);
   const entry={seed:+process.argv[3],dish,secs,paid:count(),...actual};
   markers.push(entry);
   console.log(JSON.stringify(entry));
   reload()
  }
  last=actual;
 }
 console.log(JSON.stringify({seed:+process.argv[3],dish,secs,paidByMeal,sales,imports,levels:markers.map(e=>e.secs),final:last}));
 ok.equal(imports,3);
}

