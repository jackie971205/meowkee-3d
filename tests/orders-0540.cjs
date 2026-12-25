// Run from flattened build: node tests/orders-0540.cjs 41
// Test native shift + real seats and gestures. No wall clock, 3D, audio or browser.
'use strict'
const fs=require('node:fs'),path=require('node:path');
const f=path.resolve('tests/solo-0180.cjs'),raw=fs.readFileSync(f,'utf8');
process.env.SC='story&school=hire';process.env.AUTOSERVICE='1';
process.argv=['node',f,'orders540',process.argv[2]||'41'];
const first=raw.split("if(mode110==='passive440')")[0].replace('vm.runInThisContext(s,{displayErrors:false})', 's=s.replace(" function collect330(){"," globalThis.ledger540=ord540; globalThis.collect540=collect330; function collect330(){"); vm.runInThisContext(s,{displayErrors:false})');
new Function('require',first+';\n('+check.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,14).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(f));
function check(){
 fit200();node('upClose').onclick();
 for(let i=0;i<2;i++){
  W.door.splice(0);W.door.push({n:1,share:false,ttl:100,patience:100});tick(2);seat210();
  wait(()=>xs[i].state!=='enter');
  xs[i].items.splice(0,xs[i].items.length,R[2],R[2]);ok(F.add(1,xs[i]));wait(()=>!F.job)
 }
 const count=()=>{const x=ledger540().get(2);return x?[x.waiting,x.cooking,x.ready,x.moving]:[0,0,0,0]};
 const book=node('orders400'),button=node('more330'),panel=node('book400'),sheet=node('sheet430');
 for(const dlg of [book,sheet]){
  dlg.showModal=()=>dlg.open=true;dlg.close=()=>{dlg.open=false;dlg.onclose?.()}
 }
 const click=(mode,id='2')=>book.onclick({target:{closest:()=>({dataset:{do540:mode,id540:id}})}});
 const open=()=>{button.onclick();ok(book.open)};
 const before=cash();ok.deepEqual(count(),[4,0,0,0]);
 const first=jobs.find(j=>j.type==='serve');
 const extra=R.filter(s=>s!==R[2]).map(station=>({...first,station,snap:undefined}));
 jobs.push(...extra);
 const save=first.cust.clock220;
 first.cust.clock220={left:6};
 ok.equal(ledger540().size,14);ok.equal(ledger540().get(2).urgent,true);
 open();ok.equal((panel.innerHTML.match(/data-row400=/g)||[]).length,14);
 ok.match(panel.innerHTML,/6 秒/);click('bill');ok(!node('bills540').hidden);click('dish');ok(!node('dishes540').hidden);
 book.close();first.cust.clock220=save;jobs.splice(-extra.length);
 open();const paused=D('nn');tick(3);ok.equal(D('nn'),paused);
 click('plan');ok(sheet.open);sheet.close();
 open();ok.match(panel.innerHTML,/快煮 ×3/);click('make');ok(!book.open);
 ok.deepEqual(count(),[1,3,0,0]);ok.equal(F.job.jobs.length,3);
 open();ok.match(panel.innerHTML,/待煮 <b>1<\/b>/);ok.match(panel.innerHTML,/製作中 <b>3<\/b>/);book.close();ok.equal(cash(),before);
 wait(()=>!F.job);ok.deepEqual(count(),[1,0,3,0]);
 ok.deepEqual(collect540().filter(x=>x.id===2).map(x=>x.kind).sort(),['cook','send']);
 open();ok.match(panel.innerHTML,/待送 <b>3<\/b>/);click('tray');
 const dish=[...testRail330.values()].find(b=>b.row330?.kind==='send');ok(dish);
 ok(!node('pass350').hidden && !dish.hidden);ok(Number.isFinite(parseFloat(dish.style.left)+parseFloat(dish.style.top)));deliver210(dish,true);ok(!F.job);
 deliver210(dish);wait(()=>F.job?.step==='carry');
 ok.deepEqual(count(),[1,0,0,3]);
 wait(()=>!F.job);ok.deepEqual(count(),[1,0,0,0]);
 console.log(JSON.stringify({seed:process.argv[3],syntheticDishCount:14,direct:'1+3 / 3+1',cycle:'wait, batch, ready, failed drag, real drag, moving, delivered',billSwitch:true,plan:true,passed:true}))
}
