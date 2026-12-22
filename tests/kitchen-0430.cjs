// SC='story&school=hire' node tests/solo-0180.cjs kitchen430 41
module.exports=({D,F,ok,W,H,R,tick,wait,cash,node,fit200,seat210,jobs,xs})=>{
 ok(D('hireDemo250'),'Set SC=story&school=hire');
 // Leave the practice hiring panel. Seat two parties via the real gesture handlers.
 fit200();node('upClose').onclick();
 D('restoreDirty180({dirty180:[{seat:0,party:1,dish:2}]})');
 const wipe=jobs.find(j=>j.type==='clear');
 for(let i=0;i<2;i++){
  W.door.splice(0);W.door.push({n:1,share:false,ttl:100,patience:100});tick(2);seat210();
  wait(()=>xs[i].state!=='enter');
  // Fix the menu before printing real orders. No fabricated sales or completion.
  xs[i].items.splice(0,xs[i].items.length,R[2]);
  if(!i)xs[i].items.push(R[2]);
  ok(F.add(1,xs[i]));wait(()=>!F.job)
 }
 ok.equal(xs[0].table.x,2.5);ok.equal(xs[1].table.z,2.5);
 const serve=()=>jobs.filter(j=>j.type==='serve');
 const [a,b,c]=serve(),before=cash();
 ok.equal(serve().length,3);ok(a.cust===b.cust&&a.cust!==c.cust);
 const sheet=node('sheet430'), list=node('list430');
 sheet.showModal=()=>sheet.open=true;
 sheet.close=()=>{sheet.open=false;sheet.onclose()};
 const click=dataset=>list.onclick({target:{closest:()=>({dataset})}});
 node('plan430').onclick();ok(sheet.open);
 const paused=D('nn');tick(7);ok.equal(D('nn'),paused);
 click({pick430:'0'});ok.equal(F.job?.jobs.length,3);
 // Reserve two tasks, reprioritize, cancel all and retry on the same tickets.
 click({pick430:'0'});click({pick430:'0'});
 ok.equal(F.line.length,2);
 const [tray,clear]=F.line;
 ok(F.trayBooked(a));ok(F.trayBooked(wipe));
 click({first430:clear.id});ok(F.line[0]===clear);
 click({stop430:clear.id});ok(!F.trayBooked(wipe));
 click({stop430:tray.id});ok(!F.trayBooked(a));
 click({stop430:F.job.id});sheet.close();ok(!F.job);ok.equal(serve().length,3);
 ok(serve().every(j=>!j.snap.cooked&&!F.held(j)));
 ok(F.add(2,a.cust,null,false,a));ok.equal(F.job.jobs.length,3);
 wait(()=>F.job?.step==='cook');
 const hero=D("Rn.group.position");
 ok(Math.abs(hero.z+7.51)<.1&&Math.abs(hero.y-.12)<.025&&Math.abs(hero.x-a.station.x)<.1,"cook only in the aisle at the target station");
 const inReach=g=>Math.hypot(g.table.x-hero.x,g.table.z-hero.z)<2.1&&hero.y<.3;
 const duration=a.snap.cookDur;ok(duration>0&&Number.isFinite(duration));
 ok(F.add(3,a.cust));wait(()=>F.job?.k===3);
 ok.equal(F.job.jobs.length,3);ok(serve().every(j=>j.snap.cooked&&F.serving(j)));
 // Drop at the chosen table first, then the second, then clear on the way back.
 wait(()=>a.cust.servedCount===2);
 ok(inReach(a.cust),"first drop within reach");
 ok.equal(c.cust.servedCount,0);ok.equal(serve().length,1);ok(serve()[0]===c);
 ok(F.job.g===c.cust);ok.equal(F.job.step,'carry');
 wait(()=>c.cust.servedCount===1);
 ok(inReach(c.cust),"second drop within reach");
 ok(F.job?.j===wipe,'expected nearby return wipe');
 ok.equal(serve().length,0);ok(F.job?.autoWipe430);
 wait(()=>!F.job);ok.equal(wipe.table.state,'free');ok(!jobs.includes(wipe));ok.equal(cash(),before)
 for(const g of [a.cust,c.cust]){
  wait(()=>g.timer<=0,400);ok(F.add(4,g));wait(()=>!F.job)
  ok(g.state==='leave'||!xs.includes(g));ok(!F.add(4,g))
 }
 ok.equal(W.lesson.tables310,17);ok(Number.isFinite(cash())&&cash()>before);
 ok.deepEqual(F.stats.done.slice(2),[1,1,2,1]);
 ok.equal(F.stats.handed,0);
 console.log('kitchen430 PASS', {duration,portions:3,stops:2,receipts:2,cleaned:1,cash:cash()});
}
