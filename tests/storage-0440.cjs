// Run via node tests/solo-0180.cjs storage440 41, also with
// SC='story&school=hire&kitchen=1' to check the no-save practice path.
module.exports=({D,W,A,ok,cash,store})=>{
 const rules=D('MKRules'),clone=rules.clone;
 const code=()=>A.exportSaveCode();
 const read=()=>rules.unpack(Buffer.from(code().slice(9),'base64').toString());
 const start=read(),shop=start.shops[0];
 const keys=()=>Object.keys(store).filter(x=>x.startsWith('mk.60.main.'));
 const practice=D('mapDemo130');
 const original=cash();
 // No migration needed to read a save with no layout.
 delete shop.kitchen440;
 ok.equal(rules.unpack(rules.pack(start)).shops[0].kitchen440,undefined);
 const layout={size:4,slots:Array(14).fill(0),extras:Array(14).fill(0)};
 layout.slots[0]=2;
 if(shop.raw.stations[2].unlocked)layout.slots[2]=-1;
 layout.extras[0]=1;
 shop.raw.stations[0].equip=1;
 shop.kitchen440=layout;
 ok.deepEqual(rules.unpack(rules.pack(start)).shops[0].kitchen440,layout);
 const stored=clone(start);
 stored.shops[0].kitchen440.extras[0]=8;
 rules.unpack(rules.pack(stored));
 const checkpoints=new Map();
 const memory={getItem:k=>checkpoints.get(k)??null,setItem:(k,v)=>checkpoints.set(k,v)};
 rules.writeSlot(memory,'test.',start);
 const mutations=[
   k=>k.size=2,k=>k.size=5,k=>k.size=16,k=>k.slots.pop(),k=>k.extras.push(0),
   k=>k.slots[0]=1.5,k=>k.slots[4]=2,k=>k.extras[0]=2,k=>k.extras[0]=3,
   k=>k.slots[5]=9,k=>k.extras[1]=-8,k=>k.extras[1]=1,k=>k.extras[1]=-2,
   k=>k.slots[0]=0,k=>k.extras[0]=null,k=>k.slots[1]='1',k=>k.slots[1]=-3,k=>k.extras[4]=8
 ];
 for(const change of mutations){
  const attempt=clone(start);attempt.rev++;
  change(attempt.shops[0].kitchen440);
  const bad=rules.pack(attempt);
  ok.throws(()=>rules.unpack(bad),/Invalid kitchen/);
  checkpoints.set('test.'+attempt.rev%2,bad);
  ok.equal(rules.readSlots(memory,'test.').rev,start.rev,'fall back to the intact checkpoint')
 }
 ok(W.do522(()=>{D('re[0].equip=1');W.here522().kitchen440=clone(layout);W.syncRoom()}));
 ok.deepEqual(read().shops[0].kitchen440,layout);
 if(practice){
  ok.equal(keys().length,0,'demo must not touch production slots')
 }else{
  ok(keys().length>0);
  ok.deepEqual(rules.readSlots({getItem:k=>store[k]},'mk.60.main.story.').shops[0].kitchen440,layout);
  const result=A.importSaveCode(code());
  ok(result.ok,result.why);
  ok.deepEqual(W.here522().kitchen440,layout)
 }
 ok.equal(cash(),original);
 console.log('PASS storage440',practice?'practice':'story',mutations.length,'invalid layouts rejected, checkpoint recovery and valid round trip')
}
