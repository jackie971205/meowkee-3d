// Run with node tests/plans-0572.cjs in a 0.57 flat build.
// EXPAND572=1 for seven expansions or MIX572=1 for a mixed late-game plan with all eight new items.
// Actual Studio handlers and game state, stub DOM, rendering and audio.
// Test a disposable studio profile only. No production storage or saves.
process.env.SC='story&school=profit&room='+(process.env.EXPAND572?'floor':'studio');
const fs=require('fs'),path=require('path'),file=path.resolve('tests/solo-0180.cjs');
let text=fs.readFileSync(file,'utf8');
text=text.slice(0,text.indexOf("if(mode110==='models420')"));
process.argv=['node',file,'tier470','41'];
new Function('require',text+';('+main.toString()+')();}catch(e){console.error(e.stack?.split("\\n").filter(x=>x.length<500).slice(0,12).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));
function main(){
 const open=()=>{if(!D('Zi'))D('mkEditor.open()');ok(D('Zi'))},btn=id=>node(id).onclick(),rows=()=>W.lesson.plans572||[],snapshot=()=>JSON.stringify(rows()),score=()=>D('Ai()');
 const coords=()=>JSON.stringify(D('pn.map(a=>[a.type,a.x,a.z,a.rot,a.style240])')),part=t=>D('pn').filter(a=>a.type===t);
 let reloads=0,switches=0;
 function reload(){
  const pre=snapshot(),base=coords(),credit=cash(),before=score();
  const r=A.importSaveCode(A.exportSaveCode());ok(r.ok,r.why);ok.equal(snapshot(),pre);ok.equal(coords(),base);ok.equal(cash(),credit);ok.equal(score(),before);reloads++
 }
 const book=()=>{btn('plans572');ok(!node('planBook572').hidden)},exit=()=>btn('exitPlan572'),enter=name=>{node('planName572').value=name;btn('savePlan572')};
 const create=name=>{book();btn('newPlan572');enter(name);ok.equal(rows().at(-1)?.name,name,node('planHint572').textContent);exit()};
 const stage=i=>{book();btn('usePlan572-'+i);ok(node('planBook572').hidden,node('planHint572').textContent);switches++};
 const save=(debit=0)=>{const q=cash();ok(!node('ml-apply').disabled,node('ml-status').textContent);btn('ml-apply');ok(!D('Zi'));ok.equal(cash(),q-debit)};
 const original=coords(),credit=cash();open();create('街坊茶室');btn('ml-cancel');ok.equal(cash(),credit);ok.equal(coords(),original);reload();
 if(process.env.MIX572){
  const plan=[['view572',-5.7,-1.35],['view572',5.7,-1.35],['snug572',-5.6,2.5,2],['snug572',5.6,2.5],['table',-2.5,2.5,1],['wood',2.5,2.5,3],['lino572',-2,-1],['fluted572',2,-1],['trellis572',-4.25,5],['neon572',4.25,5],['jukebox572',-6.7,5],['fountain572',6.85,5]].map(([type,x,z,rot=0],i)=>({type,x,z,rot,id:'piece'+i}));
  const cost=plan.reduce((s,a)=>s+Number(a.type!=='wood')*D('dn')[a.type].price,0);
  ok(D('Zi=true'));ok(W.layout({items:plan,inventory:{wood:3},floor:0,wall:0,light:0},cost));D('Zi=false');
  ok.equal(credit-cash(),cost);ok.equal(D('cn.length'),6);
  const mixed=coords(),paid=cash(),oldScore=score();open();create('窗邊卡位');btn('ml-cancel');reload();
  open();stage(0);save();ok.equal(coords(),original);ok.equal(score(),oldScore);open();stage(1);save();ok.equal(coords(),mixed);ok.equal(score(),oldScore);ok.equal(cash(),paid);reload();
  console.log('PASS all new furniture in plans, store and recover six decor and four seat pieces plus one table with no additional charge');return
 }
 if(process.env.EXPAND572){
  D('tt(900000)');
  for(let i=0;i<7;i++){
   ok(W.budget('expand','pay',i));ok.equal(coords(),original);ok.equal(rows().length,1);ok.equal(rows()[0].name,'街坊茶室')
  }
  open();btn('ml-add-wood');btn('ml-add-wood');create('六枱');save(240);const six=coords();ok.equal(D('cn.length'),6);reload();
  open();stage(0);save();ok.equal(coords(),original);ok.equal(D('Ti.wood'),2);open();stage(1);save();ok.equal(coords(),six);reload();
  ok.equal(D('He'),7);console.log('PASS 7 expansions, named layouts, shared tables, 3 save round trips');return
 }
 bookCheck();
 function bookCheck(){
  open();book();btn('editPlan572-0');btn('copyPlan572-0');enter('街坊茶室');ok.equal(rows().length,1);enter('副本');ok.equal(rows().length,2);
  btn('editPlan572-1');btn('renamePlan572-1');enter('B 版 🍵');ok.equal(rows()[1].name,'B 版 🍵');exit();btn('ml-cancel');reload()
 }
 open();btn('tab-art');btn('ml-add-step570');btn('ml-add-step570');btn('ml-add-chair');btn('ml-chair240');btn('ml-chair240');
 btn('tab-style');btn('ml-floor');btn('style570-floor4');btn('ml-wall');btn('style570-wall4');btn('ml-light');btn('style570-light1');
 create('夜花園');ok.equal(rows().length,3);ok.equal(cash(),credit);ok.equal(coords(),original);ok.equal(score(),0);
 stage(0);ok(node('ml-apply').textContent.includes('返回'));btn('ml-undo');ok(node('ml-apply').textContent.includes('1,860'),node('ml-apply').textContent);
 btn('ml-cancel');ok.equal(cash(),credit);ok.equal(coords(),original);reload();
 open();stage(2);save(1860);const garden=coords(),paid=cash(),value=score();ok.equal(value,5);ok.equal(part('chair')[0].style240,2);ok.equal(part('step570').length,2);reload();
 for(let i=0;i<3;i++){
  open();stage(0);save();ok.equal(coords(),original);ok.equal(D('Ti.step570'),2);ok.equal(D('Ti.chair'),1);ok.equal(W.lesson.studio570.chairs[0],2);ok.equal(score(),value);
  open();stage(2);save();ok.equal(coords(),garden);ok.equal(cash(),paid);ok.equal(score(),value);ok.equal(W.lesson.light570,1);ok.equal(D('Ji'),4);ok.equal(D('Ki'),4);
 }
 ok.equal(D('mkBlock77(pn)'),'');reload();
 ok(D('counter562.buy(20)'));open();btn('tab-stock');btn('ml-add-f563_20');create('燈牌');save();ok.equal(part('f563_20').length,1);reload();
 open();stage(0);save();ok.equal(part('f563_20').length,0);open();stage(3);save();ok.equal(part('f563_20').length,1);ok.equal(score(),value);
 open();book();btn('editPlan572-3');btn('replacePlan572-3');btn('stopPlan572');ok.equal(rows()[3].name,'燈牌');
 btn('editPlan572-0');btn('copyPlan572-0');enter('窗邊');btn('editPlan572-0');btn('copyPlan572-0');enter('備用');ok.equal(rows().length,6);ok(node('newPlan572').hidden);
 btn('editPlan572-5');btn('replacePlan572-5');enter('更新');ok.equal(rows()[5].name,'更新');ok.deepEqual(rows()[5].spec,rows()[3].spec);exit();
 const before=snapshot(),old=coords(),funds=cash(),originalTx=W.do522;W.do522=()=>false;
 book();btn('editPlan572-0');btn('renamePlan572-0');enter('失敗');ok.equal(snapshot(),before);W.do522=originalTx;exit();
 const untrusted=rows()[0].spec,storeParts=JSON.stringify(untrusted.parts);
 untrusted.parts[0][0]='toString';book();ok(node('usePlan572-0').disabled);exit();untrusted.parts=JSON.parse(storeParts);
 untrusted.parts[1][1]=untrusted.parts[0][1];untrusted.parts[1][2]=untrusted.parts[0][2];book();btn('usePlan572-0');ok(!node('planBook572').hidden);exit();untrusted.parts=JSON.parse(storeParts);
 ok.equal(coords(),old);ok.equal(funds,cash());ok.equal(snapshot(),before);btn('ml-cancel');reload();
 ok(!Object.keys(store).some(k=>k.startsWith('mk.60.main')));
 console.log('PASS 6 designs, copy, rename, cancel, explicit overwrite, duplicate name, malformed & blocked designs, old fixture, shared finish/chair/inventory, transaction refusal',JSON.stringify({switches,reloads,paid:1860,score:value}))
}
