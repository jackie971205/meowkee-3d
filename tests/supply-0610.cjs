/* From flat release, run node tests/supply-0610.cjs [top|late] [seed].
   Run this file again from a flat 0600 build for the old reference. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [stage='late',seed='411']=process.argv.slice(2);
const filename=path.resolve('tests/economy-0270.cjs'),src=fs.readFileSync(filename,'utf8');
Object.defineProperty(globalThis,'crypto',{configurable:true,value:undefined});
Date.now=()=>1798000000000+Number(seed);
const marker=src.indexOf('let ms=0;performance.now=');
assert(marker>0);
Object.assign(process.env,{SC:'story',GRADE:'',CHAIN_SAVE:''});
process.argv=['node',filename,'paths311',seed,stage,'idle','600','mixed'];
const d=src.slice(0,marker)+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(s=>s.length<500).slice(0,18).join("\\n"));process.exitCode=1}';
new Function('require',d)(require('node:module').createRequire(filename));
function exercise(){
 const check=()=>R.filter(s=>s.unlocked&&!shop().kitchen440?.park570?.[s.idx]).map(s=>s.idx);
 const listed=()=>R.filter(W.onSale).map(s=>s.idx);
 const before=D('q'),changed=!!shop().profile.supply610;
 const legacy=parse(A.exportSaveCode());
 let snap=legacy.shops[0];
 const revenue=()=>D('q-(v.chefDebt||0)-(v.accrued3||0)')-(shop().dueRent||0);
 if(changed){
  snap.paused=[...new Set([...(snap.paused||[]),...check().slice(3)])];
  snap.promo80={kind:2,id:0,phase:0};snap.grade=2;snap.tariff=2;
  delete snap.profile.supply610;
  if(snap.board81)snap.board81.auto=true;
  if(snap.boss490)snap.boss490.plans=Array.from({length:4},()=>({mode:5,focus:0,discount:12,combo:[0,2],cooks:0,floor:0}));
  const restored=A.importSaveCode(code(legacy));ok(restored.ok,restored.why);
  D('business60.close();Vt=false;Dr("overview")');
  ok.deepEqual(check(),listed());ok.equal(W.policy521().price,1);ok.equal(W.here522().tariff,1);ok.equal(W.here522().grade,1);
  ok(!shop().promo80);ok(!shop().board81?.auto);ok(!D('state490().plans.some(x=>x.mode||x.focus===0)'));
  ok.equal(D('q'),before);
  ok(!W.change521('listing',0,1));ok(!W.change521('price',0,2));
  ok(!D('town80.board.toggle(0)'));ok(!D('town80.set("offer80",0,1)'));
  ok.deepEqual(check(),listed());
  let body=D('mkStationRows()');
  ok(body.includes('供應中'));ok(!/下架|落架|學食譜|備料位/.test(body));
  body=D('town80.board.panel(()=>"")');
  ok(!/自動配餐|快餐走量|精品慢食|經營方針|今市主打/.test(body));
 }
 // Reseed after loading for a comparable opening draw.
 seed=+process.argv[3];
 const base=revenue(),rows=Array.from({length:4},()=>({checks:0,total:0,heads:[0,0,0,0],dishes:[0,0,0]}));
 let elapsed=0;performance.now=()=>elapsed;
 const prior=W.record;
 W.record=function(gross,b,t){
  const money=prior.apply(this,arguments),m=t.terms?.house80,client=m?.shop82;
  if(m&&client){
   const r=rows[m.phase];r.checks++;r.total+=money;r.heads[client.k]+=t.party;
   for(const row of t.items)r.dishes[D('town80.g.lab.family90')(row.idx)]++;
  }
  return money
 };
 for(let j=0;j<4;j++){
  shop().market67=mkDay67.rows[j].start+1;mkDay67.step(shop(),0);
  for(let k=0;k<180;k++){elapsed+=500;sim(.5)}
  if(changed)ok.deepEqual(check(),listed())
 }
 if(changed){
  D('town80.board.step(true)');ok.deepEqual(check(),listed());ok(W.save());
  const again=A.importSaveCode(A.exportSaveCode());ok(again.ok,again.why);
  ok.deepEqual(check(),listed());ok(rows.every(r=>r.checks>0))
 }
 const finalNet=Math.round(revenue()-base);
 if(changed){
  const traded=D('mkStationRows()');
  ok(!/已落架|備料位/.test(traded));
  const ix=R.findIndex(t=>t.unlocked&&W.onSale(t)&&D("zr")(t)?.cost>0&&D("zr")(t)?.cost<D("q")&&!D("zr")(t)?.task?.soldNeed);
  if(ix>=0){
   const old=D("q"),c=D("zr")(R[ix]).cost;
   ok(D("Js")("evo:"+ix));ok(Math.abs(D("q")-old+c)<.001);
   ok.deepEqual(check(),listed())
  }
 }
 console.log(JSON.stringify({stage,seed:process.argv[3],lv:L.level(),changed,active:listed().length,unlocked:check().length,net:finalNet,rows}))
}
