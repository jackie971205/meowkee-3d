// cd to a flat game copy. node tests/patience-0560.cjs 44
// Same script on v0.55.0 phase two as a control. Shop, queue, seat, timings,
// ticket ownership, earnings and save handlers are real. Date/DOM/GPU are fixtures.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const file=path.resolve('tests/solo-0180.cjs');
const source=fs.readFileSync(file,'utf8').split("if(mode110==='passive440')")[0];
process.env.SC='story&school=hire';
process.argv=['node',file,'patience560',process.argv[2]||'44'];
new Function('require',source+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,16).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));
function exercise(){
 globalThis.HTMLElement=class{};
 fit200();node('upClose').onclick();
 ok(D('timed220()&&pay220()&&real180()'));
 const fresh=D('typeof severity560==="function"'),scale=fresh?D('patienceScale560()'):1,cut=fresh?D('severity560()'):1;
 const check=(x,y,eps=.001)=>ok(Math.abs(y-x)<=eps,x+' != '+y);
 const get=key=>D(key),limit=(base)=>Math.round(base*scale),clock=D('patience220');
 const metrics={seed:+process.argv[3],scale,cut};
 const money=cash();
 const fake=(items,invited=false)=>({state:'order',table:{},terms:invited?{visit90:{id:1}}:{},servedCount:0,items:Array(items).fill(R[0])});
 const party=fake(8),invite=fake(8,true);
 clock(party,0);clock(invite,0);
 metrics.large=party.clock220.left;metrics.invitation=invite.clock220.left;
 check(metrics.large,limit(78));check(metrics.invitation,78);
 if(fresh)ok.equal(get('queue560(90)'),90);
 const ticket=fake(2);clock(ticket,.1);check(ticket.clock220.left,limit(54)-.1);
 ticket.servedCount=1;clock(ticket,.1);check(ticket.clock220.left,limit(48)-.1);
 // Force two impatient parties out together. They must be removed and counted;
 // the current recovery window may not be prolonged by subsequent losses.
 const fame=get('dt=40'),without=get('arrivalDelay200(10,true)');
 W.door.splice(0);W.door.push(...[1,2].map(n=>({n,share:false,ttl:.05,patience:1})));tick(2);
 ok(!W.door.some(g=>g.ttl<=0));ok.equal(cash(),money);
 metrics.recovery=Math.round(W.lesson.slow220||0);
 metrics.costForTwo=+(fame-get('dt')).toFixed(3);metrics.trafficAfter=+(without/get('arrivalDelay200(10,true)')).toFixed(3);
 check(metrics.costForTwo,fresh?cut:2);check(metrics.recovery,Math.round(60*cut));check(metrics.trafficAfter,1-.2*cut,.002);
 const before=W.lesson.slow220||0;get('loss220("等位太耐 · 客人離開")');
 if(fresh)check(W.lesson.slow220||0,before);
 // One genuine arrival after clearing the queue; idle waiting is capped in test time.
 if(!W.door.length)wait(()=>W.door.length,1200);
 const door=W.door[0];metrics.queue=door.patience;
 ok(door.patience>0&&door.patience<=90);
 const unscaled=get('strategy490.patience(mkDay67.patience(dayView67(),mkWorld.door[0].n))');
 check(metrics.queue,Math.min(90,limit(unscaled)));
 seat210();let p=xs.find(t=>t.state!=='leave');wait(()=>p.state!=='enter');tick();
 ok.equal(p.clock220.kind,'等落單');metrics.order=Math.round(p.clock220.left);
 check(metrics.order,limit(32));
 p.clock220.left=.05;tick(2);ok.equal(p.state,'leave');ok.equal(cash(),money);
 const seat=(count)=>{
  W.door.splice(0);W.door.push({n:1,share:false,ttl:65,patience:65});tick(2);seat210();
  const g=xs.find(t=>t.state!=='leave');wait(()=>g.state!=='enter');g.items.splice(0,g.items.length,...Array.from({length:count},(_,i)=>i%2?R[2]:R[0]));
  ok(F.add(1,g));wait(()=>!F.job);tick(1);
  ok.equal(g.clock220.kind,'等餐');ok.equal(jobs.filter(j=>j.cust===g).length,count);
  return g
 };
 p=seat(2);
 metrics.twoDishes=Math.round(p.clock220.left);check(metrics.twoDishes,limit(54));
 p.clock220.left=.05;tick(2);ok.equal(p.state,'leave');ok(!jobs.some(j=>j.cust===p));ok.equal(cash(),money);
 p=seat(2);const j=jobs.find(j=>j.cust===p);
 ok(F.add(2,p,null,false,j));wait(()=>j.snap?.cooked&&!F.job,350);
 ok(F.add(3,p,null,false,j));wait(()=>p.servedCount===1&&!F.job);tick(1);
 metrics.oneDish=Math.round(p.clock220.left);check(metrics.oneDish,limit(48));
 p.billItems[0].tip65=9;p.clock220.left=.05;tick(2);
 ok(p.short220);ok.equal(p.items.length,1);ok(!jobs.some(z=>z.cust===p));ok.equal(cash(),money);
 wait(()=>p.clock220?.kind==='等埋單');
 metrics.pay=Math.round(p.clock220.left);check(metrics.pay,limit(20));
 p.clock220.left=.05;tick(2);ok(p.noTip220);ok.equal(cash(),money);
 ok(F.add(4,p));wait(()=>cash()>money);
 ok.equal(p.earned79.tips,0);ok.equal(p.earned79.duty,0);ok.equal(p.earned79.street,0);
 metrics.partialPayment=+(cash()-money).toFixed(2);
 const paid=cash();tick(5);ok.equal(cash(),paid);
 // The long timer must not restart on save/reopen. Reload invokes the actual
 // save/export/import code, with no storage written to a player's device.
 p=seat(4);tick(14);const left=p.clock220.left;
 ok(W.save());restore();
 p=xs.find(t=>t.state!=='leave');ok(p&&p.clock220);
 check(p.clock220.left,left-.5,.12);
 metrics.beforeSave=+left.toFixed(2);metrics.afterReload=+p.clock220.left.toFixed(2);
 console.log(JSON.stringify(metrics))
}
