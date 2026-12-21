// node tests/solo-0180.cjs fusionstore441 41
// SC='story&school=hire&kitchen=2' node tests/solo-0180.cjs fusionstore441 41
module.exports=({D,W,A,ok,cash,store,R})=>{
 const rules=D('MKRules'),clone=rules.clone,practice=D('mapDemo130');
 const code=()=>A.exportSaveCode();
 const read=()=>rules.unpack(Buffer.from(code().slice(9),'base64').toString());
 const from=x=>A.importSaveCode('MKCHAIN6.'+Buffer.from(rules.pack(x)).toString('base64'));
 const keys=()=>Object.keys(store).filter(x=>x.startsWith('mk.60.main.'));
 const load=x=>{const r=from(x);ok(r.ok,r.why)};
 const write=k=>ok(W.do522(()=>{W.here522().kitchen440=clone(k);W.syncRoom()}));
 const check=k=>{
  D('mkShowFood();art75.tick()');
  ok.deepEqual(W.here522().kitchen440,k);
  for(const s of R){
   const p=k.extras[s.idx],physical=p!==8&&p!==9&&!!p;
   ok.equal(!!s.fused441,p===9);
   ok.equal(!!s.extra440,p===9||physical);
   ok.equal(s.auxX440,physical?p*1.15:0);
   if(!physical)ok(!s.auxKit440?.visible&&!s.auxMat440?.visible);
   if(s.unlocked)ok.equal(s.x,k.slots[s.idx]*1.15)
  }
  ok.deepEqual(read().shops[0].kitchen440,k)
 };
 // A naturally qualified shop with five equipped primaries. First exercise the
 // previous release's installed and shelved states, including a restored save.
 load(D('trialStore130()'));
 const old={size:10,slots:[-1,0,-2,1,2,0,3,0,0,0,0,0,0,0],extras:Array(14).fill(0)};
 old.extras[0]=-3;old.extras[2]=8;old.extras[3]=4;
 const start=cash(),tea=R[0];
 write(old);const legacy=read();check(old);ok(tea.auxKit440?.visible);
 const fused=clone(old);fused.extras[0]=9;fused.extras[4]=9;
 write(fused);check(fused);ok.equal(cash(),start);
 const good=read(),before=legacy.shops[0].profile.lines,after=good.shops[0].profile.lines;
 const payroll=rows=>rows.map(l=>[l.cat,l.wage,l.unit]);
 ok(before.length>0);ok.deepEqual(payroll(before),payroll(after));
 after.forEach((l,i)=>ok(l.seconds<=before[i].seconds&&l.capacity>=before[i].capacity));
 load(legacy);check(old);
 load(good);check(fused);ok.equal(cash(),start);
 // Reject malformed markers and grade / occupancy combinations. Prefer the
 // last good checkpoint, and never partly apply an invalid import.
 const changes=[
  k=>k.size=8,k=>k.slots[0]=0,k=>k.slots[0]=1,k=>k.slots[0]=9,
  k=>k.extras[0]=-9,k=>k.extras[0]=10,k=>k.extras[0]=9.5,k=>k.extras[0]='9',
  k=>k.extras[0]=[9],k=>k.extras.push(9),
  (k,r)=>{r[1].equip=1;k.slots[1]=-5;k.extras[1]=9},
  ...[0,4,'1',1.5].map(v=>(k,r)=>r[0].equip=v)
 ];
 const map=new Map(),mock={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
 rules.writeSlot(mock,'test.',good);
 for(const edit of changes){
  const bad=clone(good),shop=bad.shops[0];
  edit(shop.kitchen440,shop.raw.stations);bad.rev++;bad.shops[0].till+=123;
  map.set('test.'+bad.rev%2,rules.pack(bad));
  ok.equal(rules.readSlots(mock,'test.').rev,good.rev);
  ok(!from(bad).ok);ok.equal(cash(),start);ok.deepEqual(W.here522().kitchen440,fused)
 }
 if(!practice){
  const latest=()=>rules.readSlots({getItem:k=>store[k]},'mk.60.main.story.');
  ok.deepEqual(latest().shops[0].kitchen440,fused);
  // A write failure after modifying both the till and device must roll back both.
  const save=localStorage.setItem,warn=console.warn;
  try{
   console.warn=()=>{};localStorage.setItem=()=>{throw Error('simulated full storage')};
   ok(!W.do522(()=>{D('tt(q-123)');W.here522().kitchen440=clone(old);W.syncRoom()}))
  }finally{localStorage.setItem=save;console.warn=warn}
  ok.equal(cash(),start);check(fused);ok.deepEqual(latest().shops[0].kitchen440,fused)
 }
 // Check both live station flags and saved profiles when changing district.
 ok(W.plan(1).ready);ok(W.openNext(1,0,'ship',1));D('mkTrip.skip()');
 ok.equal(W.current,1);ok(!R.some(s=>s.fused441||s.extra440||s.auxX440));
 const branch=read();
 ok.equal(branch.shops[1].kitchen440,undefined);ok.deepEqual(branch.shops[0].kitchen440,fused);
 const invalidBranch=clone(branch);invalidBranch.shops[1].kitchen440=clone(fused);
 ok(!from(invalidBranch).ok);ok.equal(W.current,1);
 load(branch);ok(!R.some(s=>s.fused441||s.extra440||s.auxX440));
 ok(W.visit(0));D('mkTrip.skip()');check(fused);
 // A new primary must evict a physical backup ahead of a fused one even if the
 // fused station appears first. Verify full-board marker round trips as well.
 const all=clone(good),home=all.shops[0],k=home.kitchen440;
 Object.assign(k,{size:14,slots:D('bays440(14)'),extras:Array(14).fill(9)});
 home.raw.stations.forEach(s=>{s.unlocked=true;s.equip=Math.max(1,s.equip)});
 load(all);check(k);load(read());check(k);
 const next=clone(k);next.slots[13]=0;next.extras[13]=0;next.extras[12]=7;
 const refreshed=D('layout440')(next);
 ok.deepEqual(refreshed.slots,k.slots);ok.deepEqual(refreshed.extras,[...Array(12).fill(9),9,0]);
 if(practice)ok.equal(keys().length,0);else ok(keys().length>0);
 console.log('PASS fusionstore441',practice?'practice':'story',changes.length,'invalid layouts, checkpoint recovery, branch isolation, 14 fusions')
}
