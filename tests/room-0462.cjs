// SC='story&school=profit&room=floor' node tests/solo-0180.cjs room462 41
// SC=story node tests/solo-0180.cjs room462 41
module.exports=({D,A,W,node,store,cash,ok})=>{
 const el=id=>node('ml-'+id),click=id=>el(id).onclick();
 const count=()=>D('cn.length'),editor=D('mkEditor'),sheet=node('mk-layout');
 const encode=items=>'MKDECOR1.'+Buffer.from(JSON.stringify({v:2,items,inventory:{},floorStyle:0,wallStyle:0})).toString('base64');
 const legacy=[[-2.5,-1],[0,-1],[2.5,-1],[-2.5,2.5],[2.5,2.5]].map(([x,z])=>({type:'bar',x,z,rot:0}));
 const limit=()=>D('mkLimit462()');
 const rows=()=>D('mkLiveRows()').map(o=>o.party).sort();
 const clear=()=>{
  ok.equal(D('mkBlock77(pn)'),'');ok.equal(D('mkIssue(pn)'),'');
  const edge=D('mkEdge()');
  ok.equal(D("Et.find(o=>o.label==='roomGate').z1"),edge+.46+.12);
  ok.equal(D("Et.filter(o=>o.label==='roomRail').length"),2);
  const pos=D('casePlace100()');
  ok(pos.x-pos.scale*1.84>3.4);
  ok(D('mkWalkBuild().pass'))
 };
 ok.equal(limit(),4);ok.equal(D('He'),0);
 ok.equal(D('mkEdge()'),4);ok.equal(D('mkPlot460()'),4);
 for(let i=0;i<=7;i++)ok.equal(D('mkEdge('+i+')'),[4,4.7,5.2,5.9,6.6,7.2,7.5,8][i]);
 ok.equal(D('mkServiceEdge462()'),5.115);clear();
 ok.equal(D('MKSpace460.benchZ'),-8.70);
 ok.equal(D('MKSpace460.gap'),.78);
 for(const type of ['wood','table','booth','bar','large','long']){
  ok.equal(D('mkTables462')([{type},{type:'plant'},{type:'chair'}]),1);
 }
 ok.match(D('mkIssue')(legacy),/4 張/);
 if(!D('demo450')){
  ok.equal(count(),3);ok.equal(D('mkIssue(mkDecode(mkStarter(0,0,1)).items)'),'');
  ok.match(D('mkFull462()'),/Lv.7/);
  ok(!W.budget('expand','pay',0));
  ok.equal(D('mkReadLayout')(encode(legacy)).ok,false);
  ok.equal(count(),3);ok.equal(limit(),4);
  // Load an old saved shop with five single tables. Imported furniture alone
  // must not unlock the same exception. A full save preserves its existing floor.
  const rules=D('MKRules'),old=rules.unpack(Buffer.from(A.exportSaveCode().slice(9),'base64').toString());
  old.shops[0].raw.decor=encode(legacy);
  const result=A.importSaveCode('MKCHAIN6.'+Buffer.from(rules.pack(old)).toString('base64'));
  ok(result.ok,result.why);ok.equal(count(),5);ok.equal(limit(),5);clear();
  ok.equal(D('He'),0);ok.equal(D('mkRoomStep'),0);
  ok.match(D('mkIssue')(legacy.concat({type:'bar',x:0,z:1,rot:0})),/5 張/);
  const before=cash();
  D('Zi=true');ok(W.layout({items:legacy.slice(0,4),floor:0,wall:0,inventory:{bar:1}},0));
  ok.equal(count(),4);ok.equal(limit(),5);ok.equal(cash(),before);
  ok(A.importSaveCode(A.exportSaveCode()).ok);ok.equal(limit(),5);
  D('Zi=true');ok(W.layout({items:legacy,floor:0,wall:0,inventory:{}},0));
  ok.equal(count(),5);ok.equal(limit(),5);ok.equal(cash(),before);clear();
  console.log('PASS room462 opening, import guard, legacy five-table layout, restock and reload');
  return
 }
 ok.equal(count(),4);ok.equal(cash(),7500);ok(D('school110.allow(15)'));
 const start=cash(),layout=D('Ko()'),visits=rows();ok(visits.length>0);
 ok.match(D('mkRoomNotice()'),/4 → 6 張/);
 editor.open();ok(sheet.open);
 ok.match(el('count').textContent,/4\/4/);ok(!el('grow462').hidden);
 for(const t of ['wood','table','bar','booth','large','long']){
  click('add-'+t);ok.match(el('status').textContent,/擴建/);ok.match(el('count').textContent,/4\/4/);
  ok(!D('Lr')(t,-1,-1,0).ok);
 }
 ok(!W.layout({items:legacy,floor:0,wall:0,inventory:{}},100));
 ok.equal(cash(),start);ok.equal(D('Ko()'),layout);
 click('clear');ok.match(el('count').textContent,/0\/4/);
 click('undo');ok.match(el('count').textContent,/4\/4/);
 click('wall');node('style570-wall1').onclick();ok(el('grow462').disabled);click('grow462');ok(sheet.open);
 click('undo');ok(!el('grow462').disabled);click('grow462');
 const expand=node('mk-chain');ok(expand.open&&!sheet.open);
 const act=mk=>expand.onclick({target:{closest:()=>({dataset:{mk}})}});
 ok.equal(cash(),start);ok.equal(W.fund().total,800);
 act('add:expand:0');ok.equal(cash(),start-200);ok.equal(limit(),4);ok.equal(D('mkEdge()'),4);
 act('pay:expand:0');ok(!expand.open);ok.equal(cash(),start-800);
 ok.equal(D('He'),1);ok.equal(D('mkEdge()'),4.7);ok.equal(count(),4);ok.equal(limit(),6);
 ok(!W.budget('expand','pay',0));ok.equal(cash(),start-800);
 clear();editor.open();ok(!el('grow462').hidden);
 click('add-wood');ok.match(el('count').textContent,/5\/6 張/);ok(!el('apply').disabled);
 ok.match(el('status').textContent,/預覽/);ok.equal(cash(),start-800);ok.equal(count(),4);
 click('undo');ok.match(el('count').textContent,/4\/6 張/);ok.equal(D('Ko()'),layout);
 click('add-wood');click('apply');ok(!sheet.open);
 ok.equal(count(),5);ok.equal(cash(),start-920);ok.deepEqual(rows(),visits);
 ok.equal(D('cn.reduce((a,t)=>a+dn[t.type].capacity,0)'),10);clear();
 const paid=cash(),code=A.exportSaveCode();ok(A.importSaveCode(code).ok);
 ok.equal(count(),5);ok.equal(D('He'),1);ok.equal(D('mkEdge()'),4.7);ok.equal(cash(),paid);clear();
 const oldSales=W.here522().activeSales;
 A.advance(120);ok(W.here522().activeSales>oldSales);ok(Number.isFinite(cash()));
 ok(W.save());ok(!Object.keys(store).some(k=>k.startsWith('mk.60.main')));
 console.log('PASS room462 expansion, no double charge, fifth table, guests, walkways and trial isolation',visits, W.here522().activeSales-oldSales);
};
