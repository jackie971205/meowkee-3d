// node tests/kitchen-0570.cjs [seed] from project root.
// Uses v0.56.0p3 rendered-equipment models and real transactions in the
// project's solo harness. DOM, hit targets and renderer are simulated.
const fs=require('node:fs'),path=require('node:path');
const file=path.join(__dirname,'solo-0180.cjs');
const marker="require('./layout-0440.cjs')";
process.env.SC='story&school=hire&kitchen=3';
process.argv=[process.argv[0],file,'layout440',process.argv[2]||'41'];
function exercise({D,ok,W,R,cash,node,A,store,jobs,xs}){
 const dlg=node('studio440'),board=node('board440'),rules=D('MKRules'),clone=rules.clone;
 dlg.showModal=()=>dlg.open=true;dlg.close=()=>dlg.open=false;
 const open=()=>{node('shop440').onclick();ok(dlg.open)};
 const act=(...ids)=>ids.forEach(k440=>dlg.onclick({target:{closest:()=>({dataset:{k440}})}}));
 const k=()=>W.here522().kitchen440,read=()=>rules.unpack(Buffer.from(A.exportSaveCode().slice(9),'base64').toString());
 const load=z=>A.importSaveCode('MKCHAIN6.'+Buffer.from(rules.pack(z)).toString('base64'));
 const tile=p=>({dataset:{k440:'p'+p},closest(){return this},classList:{add(){},remove(){}}});
 function drag(x,y,abort=false){
  const target=tile(x),dest=tile(y),p={target,pointerId:1,button:0,clientX:10,clientY:10,preventDefault(){}};
  document.elementFromPoint=()=>dest;board.contains=()=>true;
  board.setPointerCapture=()=>{};board.hasPointerCapture=()=>false;
  board.onpointerdown(p);board.onpointermove({...p,clientX:75});
  board[abort?'onpointercancel':'onpointerup']({...p,clientX:75});
 }
 const old=clone(k()),money=cash(),x=old.slots[0],y=old.slots[1];
 ok.equal(old.slots.filter(Boolean).length,14);
 open();drag(x,y,true);ok(node('undo440').disabled);drag(x,y);act('turn');
 ok(!node('undo440').disabled);ok.deepEqual(k(),old);
 act('step570','step570');ok(node('undo440').disabled);act('apply');ok.deepEqual(k(),old);
 open();drag(x,y);act('turn','close');ok.deepEqual(k(),old);ok.equal(cash(),money);
 open();drag(x,y);act('turn','apply','apply');
 ok.equal(k().slots[0],y);ok.equal(k().slots[1],x);
 ok.equal(k().rot570[0],1);ok.equal(R[0].kit430.rotation.y,Math.PI/2);
 ok.equal(R[0].x,y*1.30);ok.equal(R[0].proxy.position.x,R[0].x);ok.equal(cash(),money);
 // On-pass items, pending service tickets and customers who have yet to
 // place their order must all prevent storage, even on a paused recipe.
 const b=R[13],place=k().slots[13];
 for(const mode of ['pass','ticket','guest']){
  open();act('p'+place);if(mode==='pass')b.onPass++;
  if(mode==='ticket')jobs.push({station:b});if(mode==='guest')xs.push({items:[b],state:'order'});
  act('shelve');ok(node('undo440').disabled);act('close');
  if(mode==='pass')b.onPass--;if(mode==='ticket')jobs.pop();if(mode==='guest')xs.pop();
 }
 open();act('p'+place,'turn','shelve','apply');
 ok.equal(k().park570[13],place);ok.equal(k().slots[13],0);ok(!W.onSale(b));
 D('mkShowFood();art75.tick()');ok(b.parked570);ok(!b.kit430.visible);ok(!b.trivet.visible);
 ok(!D('town80.board.proposal([13])').length);ok(!D('town80.board.set([13])'));
 // Reassign the free bay to a physical backup. Never evict it on restore.
 open();act('p'+y,'aux','turn','apply');
 ok.equal(k().extras[0],place);ok.equal(R[0].auxKit440.rotation.y,Math.PI/2);
 open();act('back13');ok(node('undo440').disabled);act('close');
 const preserved=clone(k());D('mkRoomSync();mkRoomSync()');ok.deepEqual(k(),preserved);
 const stored=read();ok.deepEqual(stored.shops[0].kitchen440,preserved);
 const broken=[
  k=>k.rot570[0]=4,k=>k.rot570[0]=-1,k=>k.rot570[0]=.5,k=>k.rot570.push(1),
  k=>k.park570[0]=1,k=>k.park570[13]=8,k=>k.park570[13]='1',k=>k.park570.pop(),
  (k,s)=>s.paused=s.paused.filter(i=>i!==13)
 ];
 for(const change of broken){
  const bad=clone(stored),s=bad.shops[0];change(s.kitchen440,s);
  ok(!load(bad).ok);ok.deepEqual(k(),preserved);ok.equal(cash(),money)
 }
 open();act('p'+place,'aux','back13','apply');
 ok(!k().park570);ok.equal(k().slots[13],place);ok.equal(k().extras[0],8);
 ok.equal(R[13].kit430.rotation.y,Math.PI/2);ok(W.onSale(b));
 ok.equal(cash(),money);
 // Pausing a previously active dish must not be undone by auto menus.
 ok(W.onSale(R[1]));open();act('p'+k().slots[1],'shelve','apply');
 ok(!W.onSale(R[1]));ok(W.here522().paused.includes(1));
 ok(!D('town80.board.proposal([1])').length);ok(!D('town80.board.set([1])'));
 ok.equal(new Set(R.map(s=>s.cookX)).size,14);
 open();act('back1','apply');ok(W.onSale(R[1]));ok(!k().park570);
 ok(!D('town80.board.toggle(1)'));ok(W.onSale(R[1]));
 const result=load(stored);ok(result.ok,result.why);
 ok.deepEqual(k(),preserved);ok.equal(cash(),money);
 ok(!Object.keys(store).some(k=>k.startsWith('mk.60.main.')));
 console.log('PASS v0.57 kitchen',process.argv[3], '14 bays, drag, undo, rotate, pause, queue guards, backup, restore, malformed saves, round trip')
}
const src=fs.readFileSync(file,'utf8');
if(!src.includes(marker))throw Error('Missing solo harness hook');
new Function('require','__dirname',src.replace(marker,'('+exercise.toString()+')'))(require('node:module').createRequire(file),__dirname);
