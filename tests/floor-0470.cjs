// From release root: node tests/floor-0470.cjs 47001 10 90 4
const fs=require('node:fs'),assert=require('node:assert/strict');
const [first,count,duration,tables]=process.argv.slice(2).map(Number);
assert([4,6].includes(tables));
process.env.SC='story&school=profit&room=floor';
const original=fs.readFileSync('tests/solo-0180.cjs','utf8');
let engine=original.slice(0,original.indexOf('if(mode110===\'models420\')'));
engine=engine.replace('let seed=+(process.argv[3]||41);','let seed=k;')
 .replace('vm.runInThisContext(s,{displayErrors:false})}', 'all+=s+"\\n;\\n";} initGame(all);')
 .replace('let h=fs.readFileSync','let all="";let h=fs.readFileSync');
// Compile once per batch. Separate RNG streams by call site so art draws do
// not alter guests or dish selections. VISUAL=1 restores the non-rendered
// animation and mesh work. Economy, paths and 100 ms steps stay intact.
const initGame=s=>{
 let n=0;
 s=s.replaceAll('Math.random()',()=> 'globalThis.roll470('+(n++)+')');
 if(!process.env.VISUAL)s=s
  .replace('function mkDishMesh(parent,s,x,y,z,scale,served420=false){','$&const obj470=new Se;parent.add(obj470);return obj470;')
  .replace('function ii(n){n.updateMatrixWorld(!0);','function ii(n){return n;n.updateMatrixWorld(!0);')
  .replace('function Nf(n,e,t,i,s){','$&return;')
  .replace('function Si(n,e,t="idle",i=1){','$&return;')
  .replace('mkWorld&&mkFlow.paint(),Ay(!0);','void 0;return;')
  .replace('const size=512,bytes=new Uint8Array(size*size*4)','const size=4,bytes=new Uint8Array(size*size*4)')
  .replace('const group=cache[k].clone(),a={group,phase:', 'const group=cache[k].clone(false),a={group,phase:')
  .replace("a.face420=group.getObjectByName('face420');","a.face420=new Se;")
  .replace('a[name]=group.getObjectByName(name);','a[name]=group.getObjectByName(name)||new Se;')
  .replace('return Ui(),nn}var frame77=', 'return nn}var frame77=');
 new Function(s)();
};
const run=new Function('require','initGame','k', engine+`
return {D,W,A,node,cash,store};
}catch(e){throw e}`);
// Reload the opening trial save every time. Keep the batch size and order
// from compare-0470.py to reproduce the same runtime and UI cache history.
let launcher,save;
Date.now=()=>1797724800000;
function trial(k){
 const counters=[];
 globalThis.roll470=i=>{
  let x=counters[i]??((k^Math.imul(i+1,0x9e3779b9))>>>0);
  x=counters[i]=(x+0x6D2B79F5)|0;
  x=Math.imul(x^(x>>>15),x|1);x^=x+Math.imul(x^(x>>>7),x|61);
  return ((x^(x>>>14))>>>0)/4294967296
 };
 const {D,W,A,cash,store}=launcher??=run(require,initGame,47000);
 save??=A.exportSaveCode();
 counters.length=0;
 D('nn=0');
 const test=A.importSaveCode(save);
 assert(test.ok,test.why);
 D('business60.close();Vt=false;Dr("overview")');

 assert.equal(cash(),7500);assert.equal(D('cn.length'),4);assert.equal(D('He'),0);
 if(tables===6){
  assert(W.budget('expand','pay',0));
  assert.equal(W.fund().total,2400);assert.equal(D('mkEdge()'),4.7);
  const plan=D('pn').concat([{type:'wood',id:'new1'},{type:'wood',id:'new2'}])
   .map((a,i)=>({...a,x:i%2?2.5:-2.5,z:[-1.38,1.17,3.72][i>>1],rot:i%2?3:1}));
  assert.equal(plan.length,6);assert(plan.every(a=>a.type==='wood'));
  assert.equal(D('mkIssue')(plan)||D('mkSeatIssue')(plan),'');
  D('Zi=true');
  assert(W.layout({items:plan,floor:0,wall:0,inventory:{}},240));
  D('Zi=false');
  assert.equal(D('cn.reduce((a,t)=>a+dn[t.type].capacity,0)'),12);
  assert(D('mkWalkBuild().pass'));
  assert.equal(D('mkLiveRows().map(o=>o.party).sort().join()'),'2,3');
 }
 assert.equal(cash(),tables===6?6460:7500);
 assert.equal(D('cn.length'),tables);assert.equal(D('mkIssue(pn)||mkSeatIssue(pn)'),'');
 counters.length=0;
 // Match the dinner HUD. Net excludes the one-time investment. Delta is
 // the actual cash movement since opening after layout and expansion costs.
 const wages=()=>D('v.wagePaid+(v.chefDebt||0)+(v.accrued3||0)');
 const initial=wages();
 const balance=cash(),start=D('nn'),sold=W.here522().activeSales;
 const record=W.record;
 let checks=0,plates=0,wait=0,receipts=0;
 W.record=(a,b,g)=>{
  const pay=record(a,b,g);
  receipts+=pay;
  checks++;
  plates+=g.billItems.length;
  wait+=g.waitT+(g.finishDelay||0);
  return pay
 };
 A.advance(duration);
 W.record=record;
 const elapsed=Math.round(D('nn')-start),delta=+(cash()-balance).toFixed(2);
 assert.equal(elapsed,duration);assert(plates>0&&Number.isFinite(wait)&&Number.isFinite(delta));
 assert(W.here522().activeSales>sold);assert(!Object.keys(store).some(k=>k.startsWith('mk.60.main')));
 console.log(JSON.stringify({k,tables,balance,elapsed,checks,plates,delta,wait:+(wait/checks).toFixed(3),net:+(receipts-wages()+initial).toFixed(2)}));
}
for(let i=0;i<count;i++)trial(first+i);
