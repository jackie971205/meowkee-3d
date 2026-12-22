// SC='story&school=hire&kitchen=3' node tests/solo-0180.cjs fusion441 41
// SC='story&school=hire' node tests/solo-0180.cjs fusion441 62
module.exports=({D,F,ok,W,H,R,tick,wait,cash,node,fit200,seat210,jobs,xs,A,store})=>{
 const dlg=node('studio440'),info=node('equipment440'),board=node('board440'),apply=node('apply440');
 dlg.showModal=()=>dlg.open=true;dlg.close=()=>dlg.open=false;
 const open=()=>{node('shop440').onclick();ok(dlg.open)};
 const act=(...ids)=>ids.forEach(k440=>dlg.onclick({target:{closest:()=>({dataset:{k440}})}}));
 const original=cash(),a=R[0],b=R[2],layout=()=>W.here522().kitchen440;
 const cap=()=>D('cap440(re[0])'),time=()=>D('quick440(re[0],re[0].equip,re[0].extra440)');
 const assertGrid=()=>{
  const k=layout();const spots=k.slots.concat(k.extras).filter(x=>x&&Math.abs(x)<=7);
  ok.equal(spots.length,new Set(spots).size);ok(spots.every(x=>Math.abs(x)<=k.size/2));
  ok.equal(k.slots.filter(Boolean).length,R.filter(s=>s.unlocked).length);
  for(const s of R)if(s.unlocked){
   const i=s.idx;
   ok.equal(s.kit430.position.x,s.x);ok.equal(s.kit430.name,D('hk240()').appliance461(s.id).name);
   ok.equal(s.x,k.slots[i]*1.30);ok.equal(s.proxy.position.x,s.x);ok.equal(s.passProxy460.position.x,s.x);ok.equal(s.cookX,s.x);
   ok.equal(s.fused441,k.extras[i]===9);
   if(s.fused441){ok(s.extra440&&s.equip>=1);ok.equal(s.auxX440,0);ok(!s.auxKit440?.visible)}
  }
 };
 ok(D('hireDemo250'));
 if(!D('demo441')){
  // Start with a fraction of a full kitchen. Buy a real auxiliary, select it,
  // merge, then move immediately. A sentinel must never move to a physical tile.
  node('upClose').onclick();fit200();D('tt(18000);mkWorld.owner110.credit=Owner110.marks[11]');
  open();act('up','aux','expand','expand','fuse','apply');
  ok.equal(layout().size,8);ok.equal(a.fused441,false);ok(a.extra440);assertGrid();
  const before=cash(),single=time(),slot=layout().extras[0];
  open();act('p'+slot,'expand','fuse','p5','apply','apply');
  ok.equal(before-cash(),1250);ok.equal(a.x,5*1.30);ok(a.fused441);assertGrid();
  ok.equal(single,time());ok.equal(cap(),4);
  open();act('up','apply');ok.equal(before-cash(),2800);ok.equal(a.equip,2);ok.equal(cap(),5);
  const faster=time();ok(faster<single);
  open();act('aux','aux','apply');ok(a.extra440&&!a.fused441);ok.equal(cap(),5);ok(time()>faster);
  open();act('fuse','apply');ok.equal(cash(),before-2800);ok.equal(time(),faster);assertGrid();
  // Two actual bills, five matching items. A single batch must still use two trays.
  for(let i=0;i<2;i++){
   W.door.splice(0);W.door.push({n:1,share:false,ttl:100,patience:100});tick(2);seat210();
   wait(()=>xs[i].state!=='enter');
   xs[i].items.splice(0,xs[i].items.length,...Array(i?2:3).fill(a));
   ok(F.add(1,xs[i]));wait(()=>!F.job)
  }
  const orders=jobs.filter(j=>j.type==='serve'),first=orders[0],last=orders[4];
  ok.equal(orders.length,5);
  ok(F.add(2,first.cust,null,false,first));wait(()=>F.job?.step==='cook');
  ok.equal(F.job.jobs.length,5);
  ok.equal(first.snap.cookDur,faster*2.6);
  open();act('aux','apply');ok(a.fused441);assertGrid();
  ok(F.add(3,first.cust));wait(()=>F.job?.k===3);
  ok.equal(F.job.jobs.length,3);wait(()=>!F.job);
  ok.equal(orders.filter(x=>jobs.includes(x)).length,2);
  ok(F.add(3,last.cust));wait(()=>F.job?.k===3);ok.equal(F.job.jobs.length,2);wait(()=>!F.job);
  ok.equal(first.cust.servedCount,3);ok.equal(last.cust.servedCount,2);
  const funds=cash();
  for(const g of [first.cust,last.cust]){
   wait(()=>g.timer<=0,450);ok(F.add(4,g));wait(()=>!F.job);ok(!F.add(4,g))
  }
  ok.equal(W.lesson.tables310,17);ok(cash()>funds);ok.equal(F.stats.done[3],2);
  console.log('PASS fusion441 progression, 8→10 bays, 5 portions, two trays, two receipts', {single,faster});
  return
 }
 const ready=W.here522().kitchen440;
 ok.equal(ready.size,14);ok.equal(ready.extras[0],8);ok.equal(R.filter(W.onSale).length,8);assertGrid();
 if(process.env.SOAK441){
  D('tt(160000)');
  const mix=['move','aux','up','up','fuse','aux','undo','fuse','fuse','expand',...D('bays440(14)').map(x=>'p'+x)];
  let applied=0;
  for(let n=0;n<240;n++){
   const before=cash(),grades=R.map(s=>s.equip),had=layout().extras.slice();
   open();
   for(let i=0;i<12;i++)act(mix[Math.floor(Math.random()*mix.length)]);
   if(n%7===0)act('close');
   else {act('apply','apply');applied++}
   ok(!dlg.open);assertGrid();
   let expected=0;
   for(const s of R){
    const i=s.idx,p=layout().extras[i];
    ok(s.equip>=grades[i]&&s.equip<=3);
    for(let l=grades[i];l<s.equip;l++)expected+=[380,1550,5200][l];
    ok(!had[i]||p);
    if(!had[i]&&p)expected+=950;
    ok([0,8,9].includes(p));
   }
   ok.equal(cash(),before-expected);
   if(n%24===0)ok(A.exportSaveCode().startsWith('MKCHAIN6.'));
  }
  console.log('PASS 2880 randomized commands',applied,'commits',cash());return
 }
 const price=a.price,cap0=cap(),old=time();
 open();ok(info.innerHTML.includes('免費融合'));ok.equal((board.innerHTML.match(/>停售</g)||[]).length,6);
 const clock=D('nn');act('fuse','fuse');tick(5);ok.equal(clock,D('nn'));ok(!a.fused441);ok.equal(apply.textContent,'免費套用');
 act('undo','close');ok.equal(layout().extras[0],8);
 open();act('fuse','apply','apply');assertGrid();ok(a.fused441);
 ok.equal(cash(),original);ok.equal(a.price,price);ok.equal(cap(),cap0+1);
 const fast=time();ok(Math.abs(old/fast-1.2)<1e-6);
 for(let n=0;n<3;n++){
  open();act('aux','apply');ok(!a.extra440);ok.equal(layout().extras[0],8);
  open();act('fuse','apply');ok(a.fused441);ok.equal(cash(),original);ok.equal(time(),fast);assertGrid()
 }
 // Nothing debited on cancel or a failed affordability check.
 open();act('p-2','fuse','fuse');ok(apply.textContent.includes('$950'));
 act('aux','apply');ok(!b.extra440);ok.equal(cash(),original);
 open();act('p-2','fuse');D('tt(949)');act('apply');ok(dlg.open);
 ok(!b.extra440);ok.equal(cash(),949);act('close');D('tt(950)');
 open();act('p-2','fuse','apply','apply');ok(b.fused441);ok.equal(cash(),0);
 open();act('p-2','aux','apply');open();act('p-2','fuse','apply');ok(b.fused441);ok.equal(cash(),0);
 D('tt(6000)');
 open();act('move','p-2','apply');assertGrid();ok(a.fused441&&b.fused441);ok.equal(a.x,-2.6);
 D('mkShowFood();art75.tick()');fit200();tick(55);
 const tea=jobs.find(j=>j.station===a),bun=jobs.find(j=>j.station===b);
 ok(bun&&tea);ok(F.add(2,bun.cust,null,false,bun));ok(F.add(2,tea.cust,null,false,tea));ok(F.add(3,bun.cust));
 wait(()=>F.late440(),150);
 open();act('aux','apply');ok(a.fused441);assertGrid();
 wait(()=>F.job?.j===tea&&F.job?.step==='cook');
 ok.equal(F.job.jobs.length,2);ok(Math.abs(tea.snap.cookDur-fast*1.4)<.001);
 wait(()=>!F.job&&!F.line.length,350);
 ok.equal(xs.reduce((n,g)=>n+g.servedCount,0),3);ok.equal(F.stats.done[3],1);
 ok(!Object.keys(store).some(k=>k.startsWith('mk.60.main.')));
 console.log('PASS fusion441 full board, stored, buy, restore, swap, parallel cooking, single tray',{old,fast,capacity:cap()})
}
