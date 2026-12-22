// SC='story&school=hire&kitchen=1' node tests/solo-0180.cjs passive440 41
module.exports=({D,F,ok,W,H,R,tick,wait,cash,node,fit200,seat210,jobs,xs})=>{
 ok(D('demo430'),'Set SC=story&school=hire&kitchen=1');
 fit200();tick(55);
 const bun=jobs.find(j=>j.station===R[2]),tea=jobs.find(j=>j.station===R[0]);
 const hero=D("Rn.group.position");
 ok(bun&&tea);
 const cook=j=>ok(F.add(2,j.cust,null,false,j));
 const start=()=>{
  cook(bun);ok(F.add(3,bun.cust));cook(tea);
  wait(()=>F.late440(),150);
  ok(F.job.j===tea);
  ok(F.held(tea)&&F.held(bun)&&F.trayBooked(bun));
  ok.equal(bun.snap.crew70,'owner');
  ok.equal(F.tap(false,bun),false);
  const progress=bun.snap.progress;tick(3);
  ok(bun.snap.progress>progress&&!bun.snap.cooked,'timer advances while making tea');
  ok(!F.add(2,bun.cust,null,false,bun),'cannot claim the same order twice')
 };
 start();
 const parked=F.line.find(a=>a.oven440),saved=bun.snap.progress,original=parked.original.get(bun);
 ok(parked);
 ok(node('plan430').innerHTML.includes('timer440'),'passive timer in the plan');
 F.cancel(parked.id);
 ok(!F.held(bun)&&!F.late440()&&!F.cookingBooked(bun)&&!F.trayBooked(bun));
 ok.equal(bun.snap.crew70,'waiting');
 ok.equal(bun.snap.progress,saved);
 ok.equal(bun.snap.cookDur,original);
 ok(F.job.j===tea&&F.held(tea));
 F.cancel(F.job.id);ok(!F.job&&!F.line.length);
 start();
 wait(()=>F.job?.resume440,150);
 ok(F.job.j===bun&&tea.snap.cooked&&!bun.snap.cooked);
 wait(()=>F.job?.step==='cook',150);
 ok(Math.abs(hero.z+7.51)<.1&&Math.abs(hero.y-.12)<.025&&Math.abs(hero.x-bun.station.x)<.1,'owner returns to the same station to plate');
 wait(()=>bun.snap.cooked);
 ok(!F.late440());
 wait(()=>!F.job&&!F.line.length,250);
 ok.equal(xs.reduce((n,g)=>n+g.servedCount,0),3);
 ok.equal(F.stats.handed,0);ok.equal(F.stats.done[2],2);ok.equal(F.stats.done[3],1);
 console.log('passive440 PASS',{portions:3,served:3,cancelled:1,progress:saved,plated:true});
}
