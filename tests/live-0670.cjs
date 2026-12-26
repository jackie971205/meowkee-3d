// From a flat game root: node tests/live-0670.cjs [seed] [late|top].
// Real simulation, transactions, and Studio handlers with a mock DOM/storage.
// Disposable save only. No WebGL, touch hardware, or browser timing.
'use strict';
const fs=require('node:fs'),path=require('node:path'),file=path.resolve('tests/economy-0270.cjs');
const [seed='56',level='late']=process.argv.slice(2);
Object.assign(process.env,{SC:'story',GRADE:'',CHAIN_SAVE:''});
Object.defineProperty(globalThis,'crypto',{configurable:true,value:undefined});
Date.now=()=>1798000000000+Number(seed);
process.argv=['node',file,'paths311',seed,level,'auto','360','mixed'];
const src=fs.readFileSync(file,'utf8'),i=src.indexOf('let ms=0;performance.now=');
if(i<=0)throw Error('sim harness missing');
new Function('require',src.slice(0,i)+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<400).slice(0,52).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));

function exercise(){
 let ms=0;performance.now=()=>ms;
 const F=D('floor170'),E=D('mkEditor'),btn=id=>node(id).onclick(),step=()=>{ms+=500;sim(.5)};
 const records=D('captureTables'),core=D('()=>[nn,q,mkWorld.here522().market67,mkWorld.here522().dayClock,wr()]');


 const json=o=>JSON.parse(JSON.stringify(o));
 // An inactive clock can be absent in an old save or explicitly null in memory.
 const read=()=>json(records().map(({places,seat,...g})=>({...g,clock220:g.clock220??null})));
 const snap=()=>({records:read(),door:json(W.door),core:core(),roster:json(D('team3.data().people.map(p=>[p.id,p.site,p.post])'))});
 const current=()=>D('pn.map(({type,x,z,rot})=>({type,x,z,rot}))');
 const title=()=>node('ml-status').textContent;
 const commit=()=>{ok(!node('ml-apply').disabled,title());btn('ml-apply');ok(!D('Zi')&&!E.editing670(),title());ok(F.engaged)};
 const reload=()=>{
  const old=snap(),positions=current(),s=A.exportSaveCode(),r=A.importSaveCode(s);
  ok(r.ok,r.why);ok.deepEqual(current(),positions);ok.deepEqual(snap(),old);
  D('business60.close();Vt=false;Dr("overview")');D('owner180()')
 };
 const savePlan=name=>{
  btn('plans572');btn('newPlan572');node('planName572').value=name;btn('savePlan572');
  ok.equal(W.lesson.plans572.at(-1).name,name,node('planHint572').textContent);btn('exitPlan572')
 };
 const switchPlan=i=>{btn('plans572');btn('usePlan572-'+i);ok(node('planBook572').hidden,node('planHint572').textContent)};
 const pack=items=>'MKDECOR1.'+Buffer.from(JSON.stringify({v:2,items})).toString('base64');

 // Use orders actually created by this fixture, including a partially served table.
 for(let i=0;i<180;i++){step();if(records().some(g=>g.bills.length&&g.pending.length)&&records().length>=2)break}
 const initial=snap(),original=current(),live=D('Xs.slice()'),job=F.job,chairs=D('mkLiveRows()');
 ok(initial.records.length>=2);ok(initial.records.some(g=>g.bills.length&&g.pending.length));
 const before=records().map(g=>g.places);
 const list=D('pn.map(({type,x,z,rot,id})=>({type,x,z,rot,id})).reverse()');
 const remapped=D('mkAllocate')(list,chairs);
 ok.deepEqual(remapped,before.map(row=>row.map(({seat,slots})=>({seat:list.length-1-seat,slots}))));
 ok(!D('mkAllocate')([{type:'wood',x:1,z:1,rot:0}],chairs));

 const wood=D('cn.findIndex(t=>t.type==="wood")');
 if(wood>=0){
  const tables=[{type:'wood',id:D('cn')[wood].decorId,x:-2,z:0,rot:0},{type:'wood',id:'new',x:2,z:0,rot:0}];
  const ancient={seat:wood,places:[{seat:wood,slots:[0,1]}],party:3,share:false,oldParty:true};
  const extra={party:2,share:false};
  ok(D('mkAllocate')(tables,[ancient,extra]));
  ok(!D('mkAllocate')(tables,[{...ancient,oldParty:false},extra]))
 }
 // A preview is a pause. The tab returns after the offline threshold while
 // a partial draft exists, followed by a clean cancel and an exact comparison.
 ok(E.open());ok(E.editing670());savePlan('原店');
 btn('ml-clear');ok(node('ml-apply').disabled);
 btn('ml-add-wood');ok(!node('ml-put').disabled,title());ok(node('ml-apply').disabled);
 btn('ml-put');btn('ml-apply');ok(E.editing670());
 sim(120);W.step(60);W.pause();ok(W.sleeping);
 const previous=Date.now();Date.now=()=>previous+125000;
 W.resume();ok(E.editing670()&&!W.sleeping&&D('Zi'));ok(node('ml-apply').disabled);
 ok.deepEqual(snap(),initial);ok.deepEqual(current(),original);btn('ml-cancel');
 ok(!D('Zi')&&F.engaged);ok.equal(F.job,job);ok(live.every((g,i)=>D('Xs')[i]===g));ok.deepEqual(snap(),initial);

 // Overwrite a busy layout via an imported plan. Simulate quota failure
 // between validation and persistence, then retry the same draft once.
 const shifted=json(original).reverse();
 for(const t of shifted)t.x+=.25;
 const imp=D('mkReadLayout')(pack(shifted));ok(imp.ok,imp.why);ok(E.editing670());ok(!node('ml-apply').disabled,title());
 const save=localStorage.setItem;
 try{localStorage.setItem=()=>{throw Error('test-only quota failure')};btn('ml-apply')}finally{localStorage.setItem=save}
 ok(E.editing670()&&D('Zi'));ok.deepEqual(current(),original);ok.deepEqual(snap(),initial);
 commit();ok.deepEqual(current(),shifted);ok.deepEqual(snap(),initial);
 ok(E.open());savePlan('搬枱');btn('ml-cancel');reload();

 // Repeated switches must not advance play, reprice an order, or charge twice.
 for(let i=0;i<8;i++){
  ok(E.open());switchPlan(i%2);commit();ok.deepEqual(current(),i%2?shifted:original);
  ok.deepEqual(snap(),initial);if(i%3===0)reload()
 }
 const queue=records().reduce((n,g)=>n+g.pending.length,0);
 const oldGuests=D("Xs.filter(g=>g.state!=='leave')"),settled=new Set(),record=W.record;
 W.record=(amt,combo,g)=>{ok(!settled.has(g),'duplicate bill');settled.add(g);return record(amt,combo,g)};
 for(let i=0;i<360&&!oldGuests.every(g=>settled.has(g));i++)step();
 ok(oldGuests.every(g=>settled.has(g)),'initial guests must pay and leave after re-seating');
 ok(F.engaged);ok.deepEqual(current(),shifted);ok(W.save());
 console.log(JSON.stringify({pass:true,mode:'headless',stage,tables:original.length,groups:oldGuests.length,pending:queue,paid:settled.size,switches:8,reloads:4,hiddenSeconds:125,rollback:true,elapsed:ms/1000}))
}
