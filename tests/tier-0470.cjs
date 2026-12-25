// SC='story&school=profit&room=floor' node tests/solo-0180.cjs tier470 41
module.exports=({D,W,A,cash,node,ok,store})=>{
 const el=id=>node('ml-'+id),click=id=>el(id).onclick(),editor=D('mkEditor');
 const coords=()=>JSON.stringify(D('pn.map(({type,x,z,rot})=>[type,x,z,rot])'));
 const add=()=>{const n=parseInt(el('count').textContent),live=coords();click('add-wood');
  if(parseInt(el('count').textContent)===n){console.log('opt-in auto',n+1,el('status').textContent);click('reset')}
  ok.equal(parseInt(el('count').textContent),n+1,el('status').textContent);ok.equal(coords(),live)
 };
 const visitors=()=>D('mkLiveRows()').map(r=>r.party).sort();
 const start=visitors();ok.deepEqual(start,[2,3]);
 if(D("params260.get('room')==='build'")){
  ok(node('mk-chain').open);ok.equal(cash(),400000);node('mk-chain').close()
 }else D('tt(900000)');
 let balance=cash();
 const prices=[800,2400,6500,16000,38000,90000,210000];
 for(const [level,cost] of prices.entries()){
  const cap=6+level*2,at=D('mkEdge()'),before=D('Ko()');
  const beforeCoords=coords();editor.open();ok(!el('grow462').hidden);click('grow462');
  const chain=node('mk-chain');ok(chain.open);
  const preview=D('mkPreview470(mkWorld.fund())');
  ok(preview.includes((cap-2)+' → '+cap+' 張'));ok(preview.includes('<svg'));
  ok.equal(D('Ko()'),before);ok.equal(cash(),balance);
  chain.onclick({target:{closest:()=>({dataset:{mk:'pay:expand:'+level}})}});
  balance-=cost;ok.equal(coords(),beforeCoords);
  ok(!chain.open);ok.equal(cash(),balance);ok.equal(D('mkLimit462()'),cap);
  ok(D('mkEdge()')>at);ok.equal(D('cn.length'),cap-2);
  const front=D('mkShopfront470()');ok(front.lift.x>D('mkEdge()'));ok(!front.lift.enabled);
  if(D("params260.get('room')==='build'"))ok(node('mk-layout').open);else editor.open();
  add();ok(!el('apply').disabled,el('status').textContent);
  add();ok(!el('apply').disabled,el('status').textContent);
  ok(el('count').textContent.startsWith(cap+'/'+cap));click('add-bar');
  ok(el('count').textContent.startsWith(cap+'/'+cap));click('undo');
  ok(el('count').textContent.startsWith((cap-1)+'/'+cap));add();
  ok.equal(cash(),balance);click('apply');balance-=240;
  ok.equal(cash(),balance);ok.equal(D('cn.length'),cap);ok.deepEqual(visitors(),start);
  const saved=coords();ok(A.importSaveCode(A.exportSaveCode()).ok);ok.equal(coords(),saved);
  ok.equal(cash(),balance);ok.equal(D('cn.length'),cap);ok.deepEqual(visitors(),start);
  ok.equal(D('mkIssue(pn)'),'');ok.equal(D('mkBlock77(pn)'),'');
  const items=D('pn'),map=D('mkWalkBuild')(.39,false,items);ok(map.pass);
  for(const a of items)for(let j=0;j<2;j++)ok(!map.seatSide(a,j).screened,'screened '+cap+' '+a.id+' '+j);
  console.log('tier',level+1,'cap',cap,'cash',balance,'reachable seats',cap*2);
 }
 editor.open();ok(el('grow462').hidden);editor.close();
 D("mkPage.show('expand')");ok(!node('mk-chain').open);
 ok(W.save());ok(!Object.keys(store).some(k=>k.startsWith('mk.60.main')));
 console.log('PASS tier470 seven upgrades via UI, cap, all wood seats, guests, undo, reload, max and trial isolation')
}
