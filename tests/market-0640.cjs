/* From a flat release run node tests/market-0640.cjs late (Lv.48) or top (Lv.120).
   Set MARKET_UI=1 to exercise the comparison controller with the same assertions. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [stage='late',seed='411']=process.argv.slice(2);
const filename=path.resolve('tests/economy-0270.cjs'),src=fs.readFileSync(filename,'utf8');
Object.defineProperty(globalThis,'crypto',{configurable:true,value:undefined});
Date.now=()=>1798000000000+Number(seed);
const marker=src.indexOf('let ms=0;performance.now=');
assert(marker>0);
Object.assign(process.env,{SC:'story',GRADE:'',CHAIN_SAVE:''});
process.argv=['node',filename,'paths311',seed,stage,'idle','600','mixed'];
const d=src.slice(0,marker).replace('const t=x.shops','if(stage==="late")own.credit=Owner110.marks[47];const t=x.shops')+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(s=>s.length<500).slice(0,18).join("\\n"));process.exitCode=1}';
new Function('require',d)(require('node:module').createRequire(filename));
function exercise(){
 const M=D('market640'),T=D('team3'),F=D('floor640'),G=D('growth640');
 const crew=()=>Cw.team().map(p=>'c'+p.id),money=()=>D("q");
 const active=r=>r==='chef'?crew():F.active();
 const n=()=>crew().length+F.active().length;
 const imported=A.exportSaveCode();
 const restore=str=>{const r=A.importSaveCode(str);ok(r.ok,r.why);D('business60.close();Vt=false;Dr("overview")')};
 const reload=()=>restore(A.exportSaveCode());
 const packet=()=>JSON.stringify([money(),crew(),F.active(),F.bench(),T.data().people]);
 const enter=(row,out='')=>M.hire(row.key,out,row.cost,row.token);
 ok.equal(L.level(),stage==='late'?48:120);
 const cap=Cw.limits().total;
 console.log('Level',L.level(),cap,crew(),F.active(),Cw.limits(),money());
 // Same roster, wrong offer and wrong targets may never charge the player.
 D('tt(250000)');
 const first=M.list('chef').find(r=>!r.reserve);
 const old=packet();ok.equal(M.hire(first.key,'',first.cost+1,first.token).ok,false);
 ok.equal(M.hire(first.key,'',first.cost,'stale').ok,false);ok.equal(packet(),old);
 const stamp=Date.now();Date.now=()=>stamp+300001;ok.equal(enter(first).ok,false);ok.equal(packet(),old);
 T.data().tickets=1;ok(M.refresh().ok);ok(!M.refresh().ok);ok.equal(packet(),old);
 ok.equal(M.remaining(),300);
 for(let i=0;n()<cap&&i<12;i++){
  const role=['floor','chef'].find(r=>M.list(r).some(x=>!x.blocked&&!M.targets(x.key).length));
  ok(role,'unfilled position');
  const row=M.list(role).find(r=>!r.blocked&&!r.reserve&&r.stars>=4);
  ok(row);const prior=money(),size=n();
  ok(enter(row).ok);ok.equal(n(),size+1);ok.equal(money(),prior-row.cost);
  ok(active(role).includes(row.key));ok.equal(M.wage(row.key),row.wage);
 }
 ok(n()>=cap);
 for(const role of ['chef','floor']){
  const row=M.list(role).find(r=>!r.blocked&&!r.reserve&&r.stars>=4);
  ok(row);ok.deepEqual(M.targets(row.key),active(role));
  const out=M.targets(row.key)[0],size=n(),prior=money(),before=packet(),oldLvl=G.info(out).level;
  ok(!enter(row).ok);ok(!enter(row,role==='chef'?F.active()[0]:crew()[0]).ok);ok.equal(packet(),before);
  D('tt(0)');ok(!enter(row,out).ok);D('tt('+prior+')');ok.equal(packet(),before);
  if(role==='floor'){
    const orig=F.place;F.place=()=>false;
    const warn=console.warn;let rolledBack=false;
    console.warn=(...a)=>{if(a.join(' ').includes('Floor position changed'))rolledBack=true;else warn(...a)};
    try{ok(!enter(row,out).ok);ok(rolledBack)}finally{console.warn=warn;F.place=orig}
    ok.equal(packet(),before,'no cost, roster or identity changes on failed write');
  }

  if(process.env.MARKET_UI==='1'){
   const UI=D('counter640');UI.market(role);
   ok(UI.handle('view640',row.key));ok(UI.handle('out640',out));ok(UI.handle('accept640'));
  }else ok(enter(row,out).ok);
  ok.equal(money(),prior-row.cost);ok.equal(n(),size);
  ok(!enter(row,out).ok);ok.equal(money(),prior-row.cost);
  ok(!active(role).includes(out));ok(active(role).includes(row.key));ok.equal(M.wage(row.key),row.wage);
  ok.equal(G.info(row.key).stars,row.stars);ok.equal(G.info(out).level,oldLvl);
  reload();
  ok(!active(role).includes(out));ok(active(role).includes(row.key));
  const back=M.list(role).find(r=>r.key===out);
  ok(back?.reserve&&back.cost===0);ok(enter(back,row.key).ok);
  ok.equal(n(),size);ok(active(role).includes(out));ok.equal(G.info(out).level,oldLvl);
  ok.equal(money(),prior-row.cost);
  console.log(role,row.name,row.stars,row.cost,'replace, reload, return ok');
 }
 const both=packet();reload();ok.equal(packet(),both);ok.equal(n(),cap);
 restore(imported);
 // Tutorial and earned second staff coupon, each choice of first employee.
 for(const role of ['floor','chef']){

  restore(imported);
  const data=JSON.parse(JSON.stringify(T.data()));
  data.people=role==='chef'?[]:[data.people.find(p=>p.post&&p.site===0)];
  T.load(data);
  D('v.serviceCount='+(role==='chef'?1:0)+';Er();crew70.syncJobs()');
  Object.assign(W.lesson,{course330:{done:true,staff:true,ticket390:true},tables310:10});
  ok(M.list(role==='floor'?'chef':'floor').every(x=>x.blocked));
  const offers=M.list(role),free=offers.filter(r=>r.voucher);ok.equal(free.length,1);
  const row=free[0],prior=money();ok(!row.blocked);ok.equal(row.cost,0);
  ok(enter(row).ok);ok(!enter(row).ok);ok.equal(n(),2);ok.equal(money(),prior);
  ok(!M.list(role).some(r=>r.voucher));reload();ok.equal(n(),2);ok.equal(money(),prior);
  console.log('coupon',role,row.key,'ok');
 }
 console.log('market-0640 ok');
}
