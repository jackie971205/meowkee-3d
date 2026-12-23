// node tests/service-0500.cjs 41 or STAGE=top node tests/service-0500.cjs 43
// Instrument real kitchen/serving callbacks, with independent counters in
// place of the partner notebook. No written save or external browser needed.
const fs=require('fs'),file=require('path').resolve('tests/economy-0270.cjs');
process.argv=['node',file,'sample',String(Number(process.argv[2])||41),process.env.STAGE||'late','idle','120','mixed'];
const setup=fs.readFileSync(file,'utf8').split("if(mode110==='prices'){")[0].replace("vm.runInThisContext(s,",`
 s=s.replace("function mkDone(job,s){","function mkDone(job,s){globalThis.observe500?.(job,s)")
 .replace("function Ly(n){","function Ly(n){globalThis.take500?.(n);");
 vm.runInThisContext(s,`);
new Function('require',setup+';\n('+run.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,13).join("\\n"));process.exitCode=1}')(require('module').createRequire(file));
function run(){
 let ms=0;performance.now=()=>ms;
 const api=D('mates500'),station=new Map(R.map(x=>[x.idx,x]));
 const ids=Cw.team().map(p=>p.id),floor=D('wr()');
 ok(D('live490()'));ok(floor>=1&&ids.length>=1);
 const chefs=new Set(),floorIds=new Set(),observed=new WeakSet();
 const tally={cooked:0,plated:0,served:0,manualCook:0,manualServe:0,cookRate:0,walk:0,loaded:0,clear:0,quality:0,side:0,linked:0,restored:0};
 let expected=null,ticket=null,tag=null;
 const called=w=>{ok(Number.isInteger(w)&&w>=0&&w<floor,'unpaid slot '+w);floorIds.add(w)};
 const checkCook=(id,i)=>{ok(ids.includes(id));ok(station.has(i));chefs.add(id)};
 const completion=(j,s)=>{
  if(j.ship||j.rush78||j.cust?.terms?.visit90)return;
  const q=j.snap;
  if(q.crew70==='steam'&&q.cat!=null&&!ids.includes(q.cat))return;
  if(q.crew70==='owner'||q.cat==null||q.rang60||q.brew65||q.hand67){tally.manualCook++;return}
  ok(!q.cooked);ok(!expected);expected={q,s,rate:q.rate};tally.plated++
 };
 globalThis.observe500=completion;
 globalThis.take500=w=>{
  const j=w.task;if(j.ship||j.rush78||j.cust?.terms?.visit90)return;
  const slot=D('$e').indexOf(w);
  if(slot===-1){tally.manualServe++;return}
  ok(!ticket);ok(j.snap?.cooked);
  if(j.side)tally.side++;
  ticket={slot,chef:j.snap.chef500??null,idx:j.station.idx,rate:j.rate};
  if(j.snap===tag)tally.restored++
 };
 Object.assign(api,{
  cookRate(id,i,depth,z){checkCook(id,i);ok.equal(z.cat,id);ok(Number.isInteger(depth)&&depth>=1);tally.cookRate++;return 1.06},
  walkRate(n,carrying){called(n);ok(typeof carrying==='boolean');tally.walk++;if(carrying)tally.loaded++;return 1.05},
  clearRate(n){called(n);tally.clear++;return 1.08},
  quality(id,i,z){checkCook(id,i);ok(expected);ok.equal(z,expected.q);tally.quality++;return 2},
  cooked(id,q,s){
   ok(expected);ok.equal(q,expected.q);ok.equal(expected.s,s);
   ok(q.cooked&&q.chef500===id&&id===q.cat);ok.equal(q.rate,expected.rate+2);
   ok(!observed.has(q));observed.add(q);expected=null;tally.cooked++
  },
  served(n,chef,item){
   ok(ticket);called(n);ok.equal(n,ticket.slot);ok.equal(item.floor500,n);
   ok.equal(item.idx,ticket.idx);ok.equal(chef,ticket.chef);ok.equal(item.chef500??null,chef);
   ok.equal(item.quality,ticket.rate);ok(!observed.has(item));observed.add(item);
   if(chef!=null){checkCook(chef,item.idx);tally.linked++}
   ticket=null;tally.served++
  }
 });
 const tick=()=>{ms+=250;sim(.25);ok(!expected&&!ticket)};
 const queue=()=>D('In.concat($e.flatMap(w=>[w.task,w.task?.side])).filter(j=>j?.snap?.cooked&&j.snap.chef500!=null&&j.cust?.table?.customer===j.cust)');
 const rows=()=>D('Xs.filter(g=>g.table?.customer===g&&g.state!=="leave").flatMap(g=>g.billItems||[]).filter(a=>Number.isInteger(a.floor500)).map(i=>[i.idx,i.floor500,i.chef500??null]).sort()');
 const stamps=()=>queue().map(j=>[j.station.idx,j.snap.chef500,j.snap.rate]).sort();
 for(let n=0;n<300&&(!queue().length||!rows().length);n++)tick();
 const before=rows(),plates=stamps();ok(before.length&&plates.length);
 ok(W.save());ok(A.importSaveCode(A.exportSaveCode()).ok);
 D('business60.close();Vt=false;Dr("overview")');
 ok.deepEqual(stamps(),plates);ok.deepEqual(rows(),before);tag=queue()[0].snap;
 for(let n=0;n<340;n++)tick();
 ok(tally.restored===1,'pending dish should be delivered once');
 ok(tally.cooked>0&&tally.served>0&&tally.linked>0&&tally.side>0);
 for(let n=0;n<150;n++){
  if(n%4===0){
   const plate=H.ready()[0];
   if(plate&&tally.manualServe<3)H.send(plate);
   else for(const s of R)if(s.unlocked&&A.tapStation(s))break
  }
  tick();
 }
 ok(tally.manualServe>0);ok.equal(tally.plated,tally.cooked);ok.equal(tally.quality,tally.cooked);
 ok(tally.cookRate&&tally.clear&&tally.loaded&&tally.walk>tally.loaded);
 ok(W.save());
 console.log(JSON.stringify({seed:+process.argv[3],stage,chefs:[...chefs],servers:[...floorIds],...tally}))
}
