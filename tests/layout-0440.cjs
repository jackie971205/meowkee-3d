// SC='story&school=hire&kitchen=2' node tests/solo-0180.cjs layout440 41
module.exports=({D,F,ok,W,H,R,tick,wait,cash,node,fit200,seat210,jobs,xs,A,store})=>{
 ok(D('demo440'));
 const sheet=node('studio440'),gear=node('equipment440'),board=node('board440');
 sheet.showModal=()=>sheet.open=true;sheet.close=()=>sheet.open=false;
 const open=()=>{node('shop440').onclick();ok(sheet.open)};
 const act=(...ids)=>ids.forEach(k440=>sheet.onclick({target:{closest:()=>({dataset:{k440}})}}));
 const start=cash(),a=R[0],b=R[2],layout=()=>W.here522().kitchen440;
 const pace=()=>D('crew70.estimate(re[0])'),quick=()=>D('quick440(re[0],re[0].equip,re[0].extra440)'),cap=()=>D('cap440(re[0])');
 const slow=pace(),oldQuick=quick();
 open();ok.equal(start,7500);ok.equal(cap(),3);ok(board.innerHTML.includes('出餐'));
 const paused=D('nn');tick(6);ok.equal(paused,D('nn'));
 act('up','aux','expand','move','p-2','close');
 ok.equal(cash(),start);ok.equal(a.equip,0);ok(!layout());
 open();act('move','p-2','apply','apply');
 ok.equal(a.x,-2.6);ok.equal(b.x,-1.30);ok.equal(cash(),start);
 ok.equal(a.x,a.proxy.position.x);ok.equal(b.x,b.cookX);
 open();act('p2','up','aux','expand');
 ok.equal(cash(),start);ok.equal(a.equip,0);
 ok(node('apply440').textContent.includes('1,810'));
 act('apply','apply');
 ok.equal(cash(),start-1810);ok.equal(layout().size,6);ok.equal(a.equip,1);
 ok.equal(a.x,2.6);ok.equal(a.extra440,true);ok.equal(a.auxX440,1.30);
 ok(quick()<oldQuick);ok(pace()<slow);ok.equal(cap(),4);
 D('mkShowFood();art75.tick()');
 ok(a.auxKit440.visible);
 ok.equal(a.auxKit440.name,'冰室 · teaBoiler');ok.equal(a.auxKit440.position.x,a.auxX440);
 ok.equal(a.auxKit440.children[0].geometry,a.kit430.children[0].geometry);
 ok.equal(a.auxHit440.userData.station,a);
 const after=cash(),fast=pace();
 open();act('aux','apply');
 ok.equal(cash(),after);ok.equal(layout().extras[0],8);ok(!a.auxKit440.visible);
 ok(pace()>fast);ok.equal(cap(),3);
 open();act('aux','apply');
 ok.equal(cash(),after);ok.equal(layout().extras[0],1);ok.equal(cap(),4);
 open();act('up','up');ok(gear.innerHTML.includes('Lv.2'));ok.equal(node('apply440').textContent,'套用　$1,550');
 act('undo');ok(node('undo440').disabled);act('close');
 // A fixed demo with the original two parties. Follow a relocated appliance into the kitchen.
 fit200();tick(55);
 const tea=jobs.find(j=>j.station===a),bun=jobs.find(j=>j.station===b);
 ok(tea&&bun);ok(F.add(2,tea.cust,null,false,tea));
 wait(()=>F.job?.step==='cook');
 ok.equal(F.job.jobs.length,2);
 const hero=D('Rn.group.position');
 ok(Math.abs(hero.x-a.x)<.1&&Math.abs(hero.z+7.51)<.1&&Math.abs(hero.y-.12)<.025);
 const duration=tea.snap.cookDur;
 ok(duration>0&&duration<=quick()*1.4+.001);
 open();act('p3','apply');ok.equal(a.x,2.6);
 ok(F.add(2,bun.cust,null,false,bun));ok(F.add(3,bun.cust));
 wait(()=>!F.job&&!F.line.length,400);
 ok.equal(F.stats.done[3],1,'wait to pack a full tray if no urgent ticket');
 ok.equal(xs.reduce((n,g)=>n+g.servedCount,0),3);
 ok(!Object.keys(store).some(k=>k.startsWith('mk.60.main.')));
 // A declined purchase must not partially change the layout or charge the player.
 open();act('up','expand');D('tt(10)');act('apply');ok(sheet.open);
 ok.equal(a.equip,1);ok.equal(layout().size,6);ok.equal(cash(),10);
 act('close');
 // A pending legacy unlock must not evict a manually assigned backup.
 const k=D('MKRules.clone(mkWorld.here522().kitchen440)');
 k.size=4;
 const flags=R.map(s=>s.unlocked);
 R.forEach((s,i)=>s.unlocked=i<4);
 const next=D('layout440')(k);
 ok.deepEqual(next.extras,k.extras);
 ok.equal(next.slots[0],k.slots[0]);ok.equal(next.slots[2],k.slots[2]);
 ok.equal(new Set(next.slots.filter(Boolean)).size,3);ok(next.park570[3]);
 const live=W.here522().kitchen440;
 try{
  W.here522().kitchen440=k;R[3].unlocked=false;
  ok(!D('canPlace570(re[3])'));ok.equal(cash(),10);
  k.size=6;ok(D('canPlace570(re[3])'))
 }finally{W.here522().kitchen440=live}
 R.forEach((s,i)=>s.unlocked=flags[i]);
 console.log('PASS layout440',{paid:start-after,singleBefore:oldQuick,singleAfter:quick(),twoTea:duration,capacity:cap(),served:3})
}
