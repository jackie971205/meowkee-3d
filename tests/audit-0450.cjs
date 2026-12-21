// Run from release root. node tests/audit-0450.cjs 1001 1 240
// Test-only instrumentation. The economy test loads the actual four release scripts.
// Separate pseudo-random streams by draw site (including Three.js), with a
// common start per pair. No changes to clock, routing, menu choice or payment.
const fs=require('node:fs'),path=require('node:path'),testDir=path.resolve('tests');
const localRequire=require('node:module').createRequire(path.join(testDir,'economy-0270.cjs'));
let js=fs.readFileSync('tests/economy-0270.cjs','utf8');
function inject(from,to){
 if(js.split(from).length!==2)throw Error(from);
 js=js.replace(from,()=>to)
}
let counters=[],salt=0;
function reset(k){counters=[];globalThis.roll450=i=>{
 let x=counters[i]??((k^Math.imul(i+1,0x9e3779b9))>>>0);
 x=counters[i]=(x+0x6D2B79F5)|0;
 x=Math.imul(x^(x>>>15),x|1);x^=x+Math.imul(x^(x>>>7),x|61);
 return ((x^(x>>>14))>>>0)/4294967296
}}
reset(+process.argv[2]);globalThis.instrument450=s=>{
 // Hypothetical comparison only. Remove the Lv.3 exception and leave the
 // automatic tea and bakery steps in place. No production asset is changed.
 if(process.env.SERIAL450)s=s.replace("||s.equip>=3))z.crew70='steam'", "))z.crew70='steam'");
 if(!process.env.JOINT)s=s.replaceAll('Math.random()',()=> 'globalThis.roll450('+(salt++)+')');
 // Dish meshes, limb poses & particles only. Do not omit movements or collisions.
 if(!process.env.JOINT&&!process.env.VISUAL)s=s
  .replace('function mkDishMesh(parent,s,x,y,z,scale,served420=false){','$&const obj450=new Se;parent.add(obj450);return obj450;')
  .replace('function Si(n,e,t="idle",i=1){','$&return;')
  .replace('mkWorld&&mkFlow.paint(),Ay(!0);','void 0;return;');
 return s.replace('function mkHostEvent(type,n){','$&globalThis.trace450?.host(type,n);')
 .replace("door.splice(i,1);mkHostEvent('left',n);","globalThis.trace450?.host('decline',n);$&")
 .replace('crew70?.market74.deliver(job,nn);','globalThis.trace450?.drop(job,nn);$&')
};
const [start,count,secs]=process.argv.slice(2).map(Number),env=process.env;
process.argv=['node','tests/economy-0270.cjs','fusion441',String(start),env.STAGE||'late',env.STYLE||'idle',String(secs),env.BUILD||'mixed'];
inject('vm.runInThisContext(s,','vm.runInThisContext(globalThis.instrument450(s),');
// Never reuse a running world across trials.
if(count!==1)throw Error('Launch one new process per trial');
inject('const stage=process.argv','const k=+process.argv[3];const stage=process.argv');
if(env.CARD450)inject("const e=Cw.info100(),lvl=L.level();",`
 const choice=process.env.CARD450;
 ok(['price','fast'].includes(choice)&&kitchenRun.dishCount===14);
 const value=t=>choice==='price'?-W.lab82.sticky(t):Cw.estimate({...t,extra440:false,fused441:false});
 const ranked=R.map(t=>[t.idx,value(t)]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);
 const selected=ranked.slice(0,8).map(a=>a[0]);
 ok(W.do522(()=>{
  const home=shop();
  home.paused=ranked.slice(8).map(a=>a[0]);
  home.kitchen440.extras=R.map(t=>selected.includes(t.idx)&&kitchenRun.mode==='all'?9:0);
  W.syncRoom()
 }));
 ok.equal(R.filter(W.onSale).length,8);
 for(const t of R)ok.equal(!!t.fused441,W.onSale(t)&&kitchenRun.mode==='all');
 Object.assign(kitchenRun,{choice,selected,tea:Cw.estimate(R[0]),meanCook:R.filter(W.onSale).reduce((s,t)=>s+Cw.estimate(t),0)/8});
 const e=Cw.info100(),lvl=L.level();`);
inject('seed=+process.argv[3]\n',`seed=k; reset(k);
const ledger=()=>({food:shop().activeFood||0,care:shop().activeCare72||0,wage:D('v.wagePaid+(v.chefDebt||0)+(v.accrued3||0)'),fee:D('v.autoSalaryPaid||0'),pending:D("Xs.reduce((a,g)=>a+(g.state==='leave'?0:g.items.length),0)")});
let trace={paid:0,face:0,tip:0,fast:0,kitchen:0,floor:0,carry:0,n:0,new:0,in:0,left:0,oversize:0,decline:0,menu:Array(14).fill(0)};
`);
inject('checks++;clients+=g.party;',`checks++;clients+=g.party;
 trace.paid+=g.billItems.length;trace.face+=g.billItems.reduce((v,a)=>v+a.price,0);
 for(const a of g.billItems)trace.menu[a.idx]++;
 trace.tip+=g.tip71||0;trace.fast+=+(g.waitT+(g.finishDelay||0)<10);`);
inject('clients=checks=wait=revenue=0;',`clients=checks=wait=revenue=0;
 const zero=ledger();trace.paid=trace.face=trace.tip=trace.fast=0;trace.menu.fill(0);
 const start450=D('nn');
 globalThis.trace450={host:(t,n)=>trace[t]+=n,drop:(j,now)=>{
  if(j.rush78)return;
  trace.n++;trace.kitchen+=j.readyAt-j.placed;trace.floor+=now-j.readyAt;
  trace.carry+=now-(j.pickedAt??j.readyAt);
 }};`);
inject('if(compare311){\n ok.equal(time311',`const end=ledger();
for(const key in zero)trace[key]=r(end[key]-zero[key]);
const residual=net-revenue+end.wage-zero.wage;
Object.assign(o,trace,{face:r(trace.face),tip:r(trace.tip),wipStart:zero.pending,wipEnd:end.pending,core:r(revenue),residual:r(residual),elapsed:r(D('nn')-start450),runner:D('Ft'),foodRate:W.terms521().base71});
for(const z of ['kitchen','floor','carry'])o[z]=+(trace[z]/trace.n).toFixed(4);
ok(trace.paid>0&&trace.n>0&&o.elapsed===duration&&trace.menu.reduce((a,b)=>a+b)===trace.paid);
if(compare311){
 ok.equal(time311`);
new Function('require','reset',js)(localRequire,reset);
