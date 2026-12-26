// Run from flattened build: node tests/timing-0650.cjs 44 0 (or 2, 6). CHEF=1 staff. BUSY=1 queued.
// Test native shift + real seats and gestures. Synthetic pointer cadence, simulated game time to completion before banners. No GPU/browser.
'use strict'
const fs=require('node:fs'),path=require('node:path');
const f=path.resolve('tests/solo-0180.cjs'),raw=fs.readFileSync(f,'utf8');
process.env.SC='story&school=hire';process.env.AUTOSERVICE='1';
process.argv=['node',f,'orders540',process.argv[2]||'41',process.argv[3]||'2'];
const first=raw.split("if(mode110==='passive440')")[0].replace('vm.runInThisContext(s,{displayErrors:false})', 's=s.replace(" function collect330(){"," globalThis.ledger540=ord540; globalThis.collect540=collect330; function collect330(){"); vm.runInThisContext(s,{displayErrors:false})');
new Function('require',first+';\n('+check.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,14).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(f));
function check(){
 fit200();node('upClose').onclick();
const id=Number(process.argv[4]),s=R[id],staff=!!process.env.CHEF,waiting=!!process.env.BUSY;
if(!s.unlocked)D("re["+id+"].unlocked=true;hi(re["+id+"]);mkRoomSync();St()");
Object.assign(W.owner110,{service:D('Owner110.marks[15]'),extra:0,study:0,credit:0});
s.equip=1;if(staff)ok(D('fill3')(R[0]));
W.door.splice(0);W.door.push({n:1,share:false,ttl:100,patience:100});tick(2);seat210();
wait(()=>xs[0].state!=='enter');
const who=xs[0];who.items.splice(0,who.items.length,s,s);
ok(F.add(1,who));wait(()=>!F.job);
const my=jobs.filter(j=>j.type==='serve'&&j.cust===who);
const start=D('nn');ok.equal(my.length,2);const before=cash();
if(staff){
 wait(()=>my.every(j=>j.snap?.cooked),550);
 console.log(JSON.stringify({id,staff:true,count:2,time:+(D('nn')-start).toFixed(2),level:D('growth640.level("c"+crew70.team()[0].id)'),chef:D('crew70.team()[0].id'),stars:D('growth640.stars("c"+crew70.team()[0].id)'),equip:s.equip}));
 return
}
for(const k of ['orders400','cook220','sheet430']){
 const b=node(k);b.showModal=()=>b.open=true;b.close=()=>{b.open=false;b.onclose?.()}
}
if(waiting){ok(F.add(4));ok(F.line.length)}
const base=clock;
node('more330').onclick();ok(node('orders400').open);
const html=node('book400').innerHTML;
ok(html.includes('data-do540="hand650"'),html.slice(-300));ok(html.includes('手作 ×2'));
node('orders400').onclick({target:{closest:()=>({dataset:{do540:'hand650',id540:String(id)}})}});
ok(!node('orders400').open);
const j=my[0],board=node(id===0?'tea67':id===6?'roast69':'cook220');
ok(board.open&&H.brewing(j));ok.equal(base,clock);ok.equal(D('nn'),start);
const timers=new Map(),prev=globalThis.setTimeout;
globalThis.setTimeout=(fn,t)=>{timers.set(t,fn)};
try{
 if(id===0){
  const btn=node('.go67');
  function hold(ms){const e=ptr210(110,140);btn.onpointerdown(e);tick(ms);btn.onpointerup(e)}
  hold(6);tick(2);hold(6);tick(2);
  hold([5,7,9][j.snap.taste68]);tick(2);hold([6,6,7][j.snap.taste68]);
  tick(7);ok(timers.has(670));timers.get(670)()
 }
 if(id===2){
  const b=node('board220'),game=D('cook220');b.getBoundingClientRect=()=>({left:0,top:0,width:400,height:320});
  const drag=(...pts)=>{tick(6);b.onpointerdown(ptr210(...pts[0]));for(const v of pts.slice(1)){tick(4);b.onpointermove(ptr210(...v))}b.onpointerup(ptr210(...pts.at(-1)))};
  drag([124,177],[251,174],[137,180],[248,174]);drag([228,163],[325-game.test,159]);drag([98,265],[216,168]);ok(!game.active)
 }
 if(id===6){
  const sample=D('roastModel69')(j.station.name,j.snap.cut69).state;
  const b=node('.board69');b.getBoundingClientRect=()=>({left:0,top:0,width:300,height:240});
  const stroke=(...points)=>{
   const p=([x,y])=>ptr210(x*.75,y*.75);
   tick(3);b.onpointerdown(p(points[0]));tick(3);for(const a of points.slice(1))b.onpointermove(p(a));b.onpointerup(p(points.at(-1)))
  };
  for(const x of sample.cuts)stroke([x,90],[x,210]);
  for(const to of sample.riceTargets)stroke([91,169],to);
  sample.slots.forEach((target,i)=>stroke(sample.tray[i],target));
  stroke(...sample.line)
 }
}finally{globalThis.setTimeout=prev}
ok(my.every(j=>j.snap?.hand67&&j.snap.cooked&&j.snap.grade68>=2),'missing batch '+JSON.stringify(my.map(x=>x.snap)));
ok.equal(cash(),before);console.log(JSON.stringify({id,staff:false,busy:waiting,count:2,time:(clock-base)/1000,grades:my.map(j=>j.snap.grade68),quality:my.map(j=>j.snap.rate),incomePct:my.map(j=>j.snap.handCook70),equip:s.equip}));
}
