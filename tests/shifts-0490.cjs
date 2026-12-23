// Run from the game directory. STAGE=late (Lv31) or top (Lv120).
// EXTENDED=1 also covers manual rest, rollback, branches and staff recall.
// Use the existing real-engine mock, with ephemeral localStorage only.
const FS=require('fs');
const root=process.cwd();
const runner=root+'/tests/economy-0270.cjs';
process.argv=['node',runner,'sample',process.env.SEED||'48101',process.env.STAGE||'late','idle','300',process.env.BUILD||'mixed'];
const source=FS.readFileSync(runner,'utf8').split("if(mode110==='prices'){")[0];
const tests=String.raw`
const shifts=D('shifts490');
function day(){return D('dayView67().i')}

const round=n=>+n.toFixed(5);
const close=(a,b)=>ok(Math.abs(a-b)<.0001,'expected '+b+', got '+a)

const run=plans=>ok(W.do522(()=>{
 for(let i=0;i<4;i++)Object.assign(D('plan490('+i+')'),plans[i]);
 shifts.tick(0);
}));
const change=plan=>run([plan,plan,plan,plan]);
const activeIds=()=>Cw.team().filter(p=>!shifts.off(p.id)).map(p=>p.id);
const ids=Cw.team().map(p=>p.id),posts=()=>Cw.team().map(p=>[p.id,p.post]),manual=posts(),front=Cw.dutyLimit();
const a=shifts.info();
ok(a.cooks>=2&&a.floor>=2)
ok.equal(a.pay,a.fullPay)
ok(D('live490()'));
const crew=()=>D('crew70.team().map(p=>[p.id,chefModels3.get(p.id)?.group.visible])')
const total=()=>D('v.wagePaid+(v.accrued3||0)+(v.chefDebt||0)')
const roster=()=>shifts.info();
const first=()=>Cw.team().sort((a,b)=>(b.rank||0)-(a.rank||0)||a.id-b.id)[0].id;
const saved=()=>{ok(W.save());return shop().profile}
function reduced(){
 const b=roster()
 ok.equal(b.targetCooks,1);ok.equal(b.targetFloor,1);
 ok.equal(b.activeCooks,1);ok.equal(b.activeFloor,1);
 ok.deepEqual(activeIds(),[first()])
 ok.deepEqual(crew().filter(x=>x[1]).map(x=>x[0]),[first()])
 ok(b.pay>0&&b.pay<b.fullPay)
 close(D('Ur()*60'),b.pay)
 ok.deepEqual(posts(),manual)
 ok.equal(Cw.dutyLimit(),front)
 ok.equal(D('$e.length'),D('nh()')+1)
 const profile=saved()
 ok.equal(profile.lines.length,1)
 ok.equal(profile.servers,D('nh()')+1)
 close(profile.lines[0].wage+profile.floor,b.pay)
}
const down={floor:1,cooks:1},up={floor:0,cooks:0};
change(down)
sim(12);reduced();
const prev=total(),t0=D('nn'),per=roster().pay;
sim(30)
close(total()-prev,per*(D('nn')-t0)/60)
change(up)
ok.deepEqual(roster(),a)
ok.deepEqual(activeIds(),ids)
ok.equal(D('$e.length'),D('nh()')+a.floor)
let jobs=[],trips=[];
for(let i=0;i<300;i++){
 sim(.2)
 jobs=D('In.filter(j=>j.snap?.cat!=null&&!j.snap.cooked&&j.snap.crew70==="staff")').filter(j=>j.snap.cat!==first())
 trips=D('$e.slice(nh()+1).filter(w=>w.task||w.trip77)')
 if(jobs.length&&trips.length)break
}
ok(jobs.length&&trips.length)
const tickets=jobs.map(j=>j.snap),before=trips.map(w=>w.task||w.trip77)
change(down)
for(const [i,w] of trips.entries()){
 ok(shifts.outgoing(w));ok(D('$e').includes(w));ok.equal(w.task||w.trip77,before[i])
}
for(const [i,j] of jobs.entries()){
 ok(!shifts.off(j.snap.cat));ok(shifts.leaving(j.snap.cat));ok.equal(j.snap,tickets[i]);
}
const during=roster();ok(during.activeCooks>1&&during.activeFloor>1)
const p=saved();ok.equal(p.lines.length,1);ok.equal(p.servers,D('nh()')+1)
sim(25)
for(const z of tickets)ok(z.cooked||!D('In').some(j=>j.snap===z))
reduced()
run([up,down,up,down])
for(const [i,t] of [1499.7,359.7,719.7,1079.7].entries()){
 shop().market67=t;sim(.7);ok.equal(day(),i)
 const n=roster(),full=i%2===0
 ok.equal(n.targetCooks,full?a.cooks:1)
 ok.equal(n.targetFloor,full?a.floor:1)
 if(full){ok.equal(n.activeCooks,a.cooks);ok.equal(n.activeFloor,a.floor)}
}
sim(20);reduced()
const code490=A.exportSaveCode()
ok(A.importSaveCode(code490).ok)
D('business60.close();Vt=false;Dr("overview")')
reduced()
const beforePause=W.summary().cash;
W.pause()
const real=Date.now,t490=+W.time+7200000;
Date.now=()=>t490;W.resume();const after=W.summary().cash;W.resume();ok.equal(W.summary().cash,after);Date.now=real;
ok(Number.isFinite(after));ok.deepEqual(posts(),manual)
change(up);ok.equal(roster().activeCooks,a.cooks);ok.equal(roster().activeFloor,a.floor);
if(process.env.EXTENDED==='1'){
 const bench=first()
 ok(Cw.setShift(bench,true))
 ok(Cw.floorDuty(a.floor-1))
 const manualFloor=Cw.dutyLimit(),manualIds=posts()
 ok.equal(manualFloor,a.floor-1)
 change(down)
 ok(!Cw.floorDuty(0))
 sim(30)
 ok(!activeIds().includes(bench))
 ok.equal(roster().activeCooks,1)
 ok.equal(roster().activeFloor,1)
 change(up)
 ok.equal(Cw.dutyLimit(),manualFloor)
 ok.deepEqual(posts(),manualIds)
 ok.equal(roster().activeCooks,a.cooks-1)
 ok.equal(roster().activeFloor,a.floor-1)
 ok(!activeIds().includes(bench))
 change(down)
 const prior=JSON.stringify(D('state490().plans'))
 let fresh=false
 const oldWarn=console.warn;
 try{
  console.warn=(...a)=>{if(!a.some(x=>String(x).includes('expected test rollback')))oldWarn(...a)};
  fresh=W.do522(()=>{D('plan490().cooks=0;plan490().floor=0;shifts490.tick(0)');throw Error('expected test rollback')})
 }finally{console.warn=oldWarn}
 ok(!fresh)
 ok.equal(JSON.stringify(D('state490().plans')),prior)
 ok.equal(roster().targetCooks,1);ok.equal(roster().targetFloor,1)
 console.log('manual roster and rollback PASS')
 if(W.plan(1).ready){
  ok(W.openNext(1,0,'house',1));D('mkTrip.skip();business60.close();Vt=false;Dr("overview")')
  ok.equal(W.current,1)
  ok(!shifts.locked())
  ok(!ids.some(id=>shifts.off(id)))
  ok.equal(roster().activeCooks,0)
  ok.equal(roster().activeFloor,0)
  ok(W.visit(0));D('mkTrip.skip();business60.close();Vt=false;Dr("overview")')
  ok.equal(W.current,0);ok.equal(roster().targetCooks,1);ok.equal(roster().targetFloor,1)
  ok.equal(Cw.dutyLimit(),manualFloor)
  ok.deepEqual(posts(),manualIds)
  const chosen=Cw.team().find(p=>shifts.off(p.id)).id;
  ok(W.visit(1));D('mkTrip.skip();business60.close();Vt=false;Dr("overview")')
  const pre=W.summary().shops[0].profile.net;
  ok(W.transfer(chosen,0))
  ok.equal(W.summary().shops[0].profile.net,pre)
  ok(W.visit(0));D('mkTrip.skip();business60.close();Vt=false;Dr("overview")')
  ok(!Cw.team().some(p=>p.id===chosen));ok.equal(roster().targetCooks,1)
  console.log('branch PASS')
 }
}
console.log('PASS',JSON.stringify({seed:process.argv[3],stage,full:a.pay,min:per,drain:during.pay,away:round(after-beforePause),jobs:jobs.length,trips:trips.length}))
`;
new Function('require',source+tests+'\n}catch(e){console.error(e);process.exit(1)}')(require('node:module').createRequire(runner));
