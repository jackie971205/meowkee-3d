// Run against a flat build. Supply prior editions' *disposable* story
// exports as arguments (JSON objects with code). No player storage accessed.
'use strict';
const fs=require('node:fs'),path=require('node:path'),file=path.resolve('tests/economy-0270.cjs');
Object.assign(process.env,{SC:'story',GRADE:'',CHAIN_SAVE:''});
Object.defineProperty(globalThis,'crypto',{configurable:true,value:undefined});
Date.now=()=>1798000000056;
const paths=['tests/legacy-energy48.json',...process.argv.slice(2)];
process.argv=['node',file,'paths311','56','late','auto','360','mixed'];
const src=fs.readFileSync(file,'utf8'),i=src.indexOf('let ms=0;performance.now=');
if(i<=0)throw Error('sim harness missing');
new Function('require','paths',src.slice(0,i)+';\n('+exercise.toString()+')(paths)\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<400).slice(0,25).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file),paths);
function exercise(paths){
 let ms=0;performance.now=()=>ms;
 const result={kind:'Node game handlers with synthetic saves',editions:[],reloads:0,layoutCommits:0,periods:[],branchVisits:0};
 const E=D('mkEditor'),F=D('floor170'),b=D('business60');
 const core=()=>D('pn.map(({type,x,z,rot})=>({type,x,z,rot}))');
 const view=d=>JSON.parse(Buffer.from(d.slice(9),'base64url').toString()).items.map(({type,x,z,rot})=>({type,x,z,rot}));
 const tickets=scene=>scene.map(g=>({party:g.party,items:g.items,bills:g.bills.map(o=>[o.idx,o.price]),pending:g.pending.map(o=>[o.idx,!!o.snap?.cooked])}));
 const live=()=>tickets(D('captureTables()'));
 const snapshot=()=>JSON.parse(JSON.stringify([W.current,L.level(),core(),live(),D('q'),D('wr()'),Cw.team().length]));
 const enter=code=>{const r=A.importSaveCode(code);ok(r.ok,r.why);D('business60.close();Vt=false;Dr("overview");mkTrip.skip()')};
 const reload=()=>{const pre=snapshot();ok(W.save());enter(A.exportSaveCode());ok.deepEqual(snapshot(),pre);result.reloads++};
 const alter=items=>{
  const pre=live(),cash=D('q');ok(E.open({items}));ok(!node('ml-apply').disabled,node('ml-status').textContent);
  node('ml-apply').onclick();ok(!D('Zi'),node('ml-status').textContent);
  ok.deepEqual(core(),items);ok.deepEqual(live(),pre);ok.equal(cash,D('q'));result.layoutCommits++
 };
 const shift=(items,a)=>items.map(t=>({...t,x:t.x+a})).reverse();
 for(const file of paths){
  const a=JSON.parse(fs.readFileSync(file,'utf8'));
  const orig=JSON.parse(JSON.parse(Buffer.from(a.code.slice(9),'base64').toString()).body),h=orig.shops[orig.current];
  Date.now=()=>orig.time;
  enter(a.code);ok.equal(D('q'),orig.cash);ok.equal(L.level(),a.lv||a.level);
  ok.deepEqual(core(),view(h.raw.decor));ok.deepEqual(live(),tickets(h.scene));ok.equal(Cw.team().length,a.cooks||a.chefs);ok.equal(D('wr()'),a.floor||a.workers);
  const before=core(),groups=live().length;
  reload();alter(shift(before,.2));reload();alter(before);reload();
  result.editions.push({file,level:L.level(),tables:before.length,groups,originalFunds:true});
 }
 D('tt(400000);mkWorld.here522().stars130=3');
 for(let i=0;i<5&&D('wr()')<Math.min(D('v.serviceCount'),Cw.floorCap());i++){
  if(!Cw.floorDuty(D('wr()')+1))break
 }
 for(let i=0;i<6&&Cw.team().length<Cw.limits().cooks;i++){
  const d=R.find(t=>t.unlocked&&!D('team3').at(t.id));ok(d);ok(A.hireChef(d,true))
 }
 const staff=()=>[D('wr()'),Cw.team().length];
 result.staff={floor:staff()[0],chefs:staff()[1],limits:Cw.limits(),live:live().length,pending:live().reduce((n,r)=>n+r.pending.length,0)};
 ok.equal(staff()[1],Cw.limits().cooks);ok.equal(staff()[0],Cw.limits().floor);ok(live().length>=2);
 const full=staff(),home=core();
 for(let i=0;i<6;i++){
  alter(i%2?home:shift(home,-.2));ok.deepEqual(staff(),full);if(i%2)reload()
 }
 const positions=shift(home,.2);alter(positions);
 for(const t of [360,720,1080,1500]){
  shop().market67=t-.05;D('mkDay67.step(mkWorld.here522(),0)');
  const prev=D('dayView67().i');W.step(.15);
  const after=D('dayView67().i');ok.equal(after,(prev+1)%4);
  result.periods.push([prev,after]);ok.deepEqual(core(),positions);reload()
 }
 const oldGuests=D("Xs.filter(g=>g.state!=='leave')"),paid=new Set(),record=W.record;
 W.record=(amount,combo,g)=>{ok(!paid.has(g));paid.add(g);return record(amount,combo,g)};
 for(let i=0;i<360&&!oldGuests.every(g=>paid.has(g));i++){ms+=500;sim(.5)}
 ok(oldGuests.every(g=>paid.has(g)));result.staff.paidInitial=oldGuests.length;result.staff.elapsed=ms/1000;
 ok.deepEqual(core(),positions);ok.deepEqual(staff(),full);
 const q=W.plan(1);ok(q.ready);
 ok(E.open({items:home}));ok(!W.openNext(1,0,'house',1));ok.equal(W.current,0);
 ok(E.editing670());node('ml-cancel').onclick();ok.deepEqual(core(),positions);
 const originalCode=A.exportSaveCode();ok(W.openNext(1,0,'house',1));D('mkTrip.skip()');ok.equal(W.current,1);b.close();
 const unedited=core(),room=shift(unedited,-.2);
 ok(E.open({items:room}));ok(!W.visit(0));ok(!A.importSaveCode(originalCode).ok);
 ok(E.editing670());ok.equal(W.current,1);ok.deepEqual(core(),unedited);ok(!node('ml-apply').disabled);
 node('ml-apply').onclick();ok(!D('Zi'));ok.deepEqual(core(),room);result.layoutCommits++;
 result.interruptedDraftGuards=['openNext','visit','importSaveCode'];reload();
 const convert=(mode)=>{
  ok(b.set(mode));b.tick(shop(),.01);ok.equal(shop().mode60,mode)
 };
 convert('ship');ok(!E.open());ok.equal(core().length,0);reload();convert('house');ok.deepEqual(core(),room);reload();
 result.conversion='house > ship > house';
 if(!D('staff270()')){
  const dish=R.find(x=>x.unlocked);ok(dish);ok(A.hireChef(dish,true));if(!D('wr()'))A.upgradeAction('hire')
 }
 ok(D('staff270()'));D('opening270()');ok(!shop().open270);
 const visit=(id,items)=>{
  ok(W.visit(id));D('mkTrip.skip()');ok.equal(W.current,id);ok.deepEqual(core(),items);reload();result.branchVisits++
 };
 for(let i=0;i<4;i++){
  shop().dayClock=180*(i+1)-.05;W.step(.15);
  ok.equal(Math.floor(shop().dayClock/180),(i+1)%4);ok.deepEqual(core(),room);
  visit(0,positions);visit(1,room)
 }
 result.branchPeriods=4;
 console.log(JSON.stringify(result))
}
