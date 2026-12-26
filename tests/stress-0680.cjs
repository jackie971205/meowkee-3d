// Run from the flat build: node --expose-gc ../stress-0680.cjs
// Simulation with the real game, routing, Studio and save handlers. Mock DOM and renderer.
// The 18-table trial is disposable. Queue injections and display stock are fixtures.
process.env.SC='story&school=profit&boss=1&counter=18&auto=1&crew=48';
const fs=require('fs'),path=require('path'),file=path.resolve('tests/solo-0180.cjs');
process.env.MK_STRESS_FILE=path.join(__dirname,'stress68.json');
let text=fs.readFileSync(file,'utf8');
text=text.slice(0,text.indexOf("if(mode110==='models420')"));
process.argv=['node',file,'tier470','41'];
new Function('require',text+';('+main.toString()+')();}catch(e){console.error(e.stack?.split("\\n").filter(x=>x.length<500).slice(0,12).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));
function main(){
 const start=process.hrtime.bigint(),seconds=()=>Number(process.hrtime.bigint()-start)/1e9;
 const report={mode:'Node, mocked DOM and rendering, seeded peak queue',seed:41,passed:false,seconds:0,switches:0,reloads:0,peak:0,bills:0,plates:0,periods:[],heapMiB:[],sceneNodes:[]};
 const mem=()=>{global.gc?.();report.heapMiB.push(+((process.memoryUsage().heapUsed/1048576).toFixed(1)));report.sceneNodes.push(D("(()=>{let n=0;K.traverse(()=>n++);return n})()"))};
 const write=()=>{report.wallSeconds=+seconds().toFixed(1);fs.writeFileSync(process.env.MK_STRESS_FILE,JSON.stringify(report,null,1)+'\n')};
 try{
  D('business60.close();Vt=false;Dr("overview");tt(550000)');
  const E=D('mkEditor'),btn=id=>node(id).onclick(),get=D("()=>pn.map(({type,x,z,rot})=>({type,x,z,rot}))");
  const status=()=>node('ml-status').textContent,design=()=>JSON.stringify(get());
  const tickets=D("()=>captureTables().map(g=>[g.party,g.bills.length,g.pending.length]).sort((a,b)=>a.join().localeCompare(b.join()))");
  const commit=()=>{ok(!node('ml-apply').disabled,status());btn('ml-apply');ok(!D('Zi'),status())};
  const apply=(items,name)=>{
   const imp=D('mkReadLayout')('MKDECOR1.'+Buffer.from(JSON.stringify({v:2,items})).toString('base64'));
   ok(imp.ok,imp.why);commit();ok.deepEqual(get(),items);
   E.open();btn('plans572');btn('newPlan572');node('planName572').value=name;btn('savePlan572');
   ok.equal(W.lesson.plans572.at(-1)?.name,name,node('planHint572').textContent);btn('exitPlan572');btn('ml-cancel')
  };
  const reload=()=>{
   const before=design(),money=cash(),orders=tickets(),code=A.exportSaveCode();
   report.saveChars=code.length;
   const r=A.importSaveCode(code);ok(r.ok,r.why);ok.equal(cash(),money);ok.equal(design(),before);ok.deepEqual(tickets(),orders);
   D('business60.close();Vt=false;Dr("overview")');report.reloads++
  };
  const room=get();ok.equal(room.length,18);
  for(const side of [-1,1])for(let c=0;c<2;c++)for(let r=0;r<12;r++){
   room.push({type:(c+r)%3?'plant':'chair',x:side*(9.6+c*1.5),z:+(-2.2+1.18*r).toFixed(2),rot:r%4})
  }
  const alt=room.map(a=>({...a,x:+(a.x+.1).toFixed(2),z:+(a.z+.05).toFixed(2)}));
  apply(room,'晚市');apply(alt,'午市');reload();
  const plans=[JSON.stringify(room),JSON.stringify(alt)];
  const swap=i=>{
   const money=cash(),orders=tickets(),paused=D('nn');
   E.open();btn('plans572');btn('usePlan572-'+i);ok(node('planBook572').hidden,node('planHint572').textContent);
   commit();ok.equal(design(),plans[i]);ok.equal(money,cash());ok.deepEqual(tickets(),orders);ok.equal(paused,D('nn'));
   ok.equal(D('mkBlock77(pn)'),'');report.switches++
  };
  const occupancy=D("()=>cn.filter(t=>t.state!=='free').length");
  const fill=D(`()=>{for(let i=0;i<48&&cn.some(t=>t.state==='free');i++){
    mkWorld.door.unshift({n:2,share:false,ttl:180,patience:180,rush400:2});Yf(true)
  }}`);
  report.objects=room.length;report.tables=D('cn.length');report.employees=D('crew70.team().length');report.servers=D('$e.length');
  fill();report.peak=occupancy();ok.equal(report.peak,18);
  report.initialParties=tickets().length;mem();
  for(let i=0;i<6;i++){swap(i%2);if(i%2===1)reload()}
  mem();write();console.log('Prepared',JSON.stringify(report));
  const record=W.record;
  W.record=(a,b,g)=>{report.bills++;report.plates+=g.billItems.length;return record(a,b,g)};
  for(let k=0;k<10;k++){
   const prior=report.bills;
   for(let j=0;j<12;j++){
    const old=design(),since=D('nn');A.advance(10);ok(D('nn')-since>9.99);ok.equal(design(),old);
    report.peak=Math.max(occupancy(),report.peak);report.seconds+=10;
    ok(Number.isFinite(cash()))
   }
   report.periods.push(report.bills-prior);
   if(k%2===0){swap(report.switches%2);reload()}
   if(k===4&&seconds()<300)fill();
   mem();write();console.log('Period',report.seconds,report.periods.at(-1),report.heapMiB.at(-1),report.wallSeconds);
   if(seconds()>340&&report.seconds>=600)break
  }
  ok.equal(D('mkIssue(pn)||mkBlock77(pn)'),'');ok(report.bills>0);ok(report.periods.at(-1)>0);ok.equal(D('cn.length'),18);
  report.passed=true
 }catch(e){report.error=e.message.slice(0,300);throw e}finally{write();console.log(JSON.stringify(report))}
}
