// Reproducible 0.12.0 regression & progression checks. Run from repo root with Node 24+.
// node tests/owner-0120.cjs check
// node tests/owner-0120.cjs guide
// node tests/owner-0120.cjs market
// node tests/owner-0120.cjs active 41
// node tests/owner-0120.cjs idle 41
// node tests/owner-0120.cjs mixed 41  (15s of help every 90s)
// SKIP=1 to skip optional trials. By default each group starts on the staff route.
// AFK=1 node tests/owner-0120.cjs idle 41   (30 minutes without any actions from Lv.35)
// LEAN=1 node tests/owner-0120.cjs idle 71
// Mock DOM/WebGL only. Guide/market use isolated level fixtures to test links & restrictions.
// Growth starts fresh. All strategies revisit purchases every 15 simulated seconds.
// Columns: seconds, boss level, sold, cash, revenue, stalls, chefs, servers, tables, recipes, taps, served by hand, trials passed, losses, hits, extra tips.
const mode110=process.argv[2]||'guide'
const fs=require('fs'),vm=require('vm')
let seed=+(process.argv[3]||41);Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
let nodes={},store={}
function mock(){let a;const cl=new Set(),props={nodeType:1,width:390,height:844,style:{setProperty(){},removeProperty(){}},dataset:{},classList:{contains:k=>cl.has(k),toggle:(k,v)=>v?cl.add(k):cl.delete(k),add:k=>cl.add(k),remove:k=>cl.delete(k)},children:new Proxy([],{get(o,k){return o[k]??(o[k]=mock())}}),innerHTML:'',innerText:'',textContent:'',value:'',hidden:false,open:false,querySelectorAll:s=>s=='button'?[mock(),mock()]:s=='.mk-meter'?Array.from({length:20},mock):[],querySelector:s=>node(s),measureText:s=>({width:s.length*17}),getBoundingClientRect:()=>({top:0,left:0,right:390,bottom:844,width:390,height:844}),getContext:()=>mock(),cloneNode:mock,remove(){},click(){},then:undefined};a=new Proxy(function(){return a},{get(o,k){if(k===Symbol.toPrimitive)return ()=>0;return k in props?props[k]:a},set(o,k,v){props[k]=v;return true}});return a}
let node=k=>nodes[k]??=mock(),noop=()=>{},mode='story';
Object.assign(globalThis,{window:globalThis,self:globalThis,document:{hidden:false,addEventListener:noop,removeEventListener:noop,body:mock(),head:mock(),documentElement:mock(),getElementById:node,createElement:()=>{let n=mock();n.showModal=()=>n.open=true;n.close=()=>n.open=false;Object.defineProperty;const o=new Proxy(n,{set(a,k,v){if(k==="id")nodes[v]=o;a[k]=v;return true}});return o},createElementNS:mock,querySelectorAll:()=>[],querySelector:s=>s.includes('.show')?null:node(s.replace(/^#/,''))},innerWidth:390,innerHeight:844,devicePixelRatio:1,requestAnimationFrame:noop,cancelAnimationFrame:noop,matchMedia:()=>({matches:false,addEventListener:noop}),getComputedStyle:mock,location:new URL('https://localhost/?play='+mode),addEventListener:noop,removeEventListener:noop,Image:class{},ResizeObserver:class{observe(){}},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},setInterval:noop,setTimeout:noop,mock,node})
let h=fs.readFileSync('index.html',"utf8").replace(/<script src="\.\/([\w.-]+)"><\/script>/g,(_,p)=>'<script>'+fs.readFileSync(p,'utf8')+'</script>')
try{for(let [,s] of [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].slice(0,4)){
s=s.replace('Mn=new il({antialias:!0,powerPreference:"high-performance"})','Mn=mock()').replace('Er();init3();bootChain();','globalThis.inspectGame=x=>eval(x);Er();init3();bootChain();')
s=s.replace("const p=pos.set(x,y,z).project(Xt);","const p={x:x/12,y:-z/10,z:0};").replace("const followTags=mkLabels();","const followTags=globalThis.testLabels=mkLabels();").replace("tags.set(g,b);layer.append(b);","tags.set(g,b);globalThis.testTags=tags;layer.append(b);")
vm.runInThisContext(s,{displayErrors:false})}
let C=meowCompany,A=__proto3d,D=inspectGame,sim=t=>A.advance(t),status=()=>{let w=C.summary();return [w.current,Math.round(w.cash),w.shops.map(s=>[s.closed,s.staff,Math.round(s.receipts),s.servers,s.seats])]}
let ok=require('node:assert/strict'),W=D("mkWorld"),H=D('hands65'),shop=()=>W.here522(),R=A.stations;
if(mode110==='check'){
 const L=D('school110'),P=node('owner110'),use=k=>P.onclick({target:{closest:()=>({dataset:{school:k}})}})
 node('mk-skip').onclick();sim(2)
 ok(!W.eligible120());ok(!W.choose120(0));
 W.owner110.credit=Owner110.marks[34];L.paint();L.home();ok(P.innerHTML.includes('中環試業'));use('c120')
 ok(P.innerHTML.includes('上班族快餐'));use('c120go0');ok.equal(W.pilot120.run,0)
 L.home();use('c120');use('c120switch');use('c120reset');ok.equal(W.pilot120.run,-1);use('c120go1')
 ok.equal(W.pilot120.run,1)
 sim(12)
 const snap=JSON.stringify(W.pilot120)
 ok(A.importSaveCode(A.exportSaveCode()).ok);ok.equal(JSON.stringify(W.pilot120),snap)
 L.home();use('c120');use('c120bank');ok(node('mk-chain').open);node('mk-chain').close()
 L.route(52);ok(node('mk-chain').open);node('mk-chain').close()
 const test=()=>({shops:[{mode60:'house'}],owner110:{...Owner110.fresh(),credit:12100},current:0,hq:0})
 const w=test(),p=Pilot120.state(w),bill={waitT:8,billItems:[{idx:0,serve70:15,hand67:true,grade68:3},{idx:6}]}
 for(let i=0;i<100;i++)ok.equal(Pilot120.tip(w,[{price:50}]),0)
 ok.equal(p.pot,36000)
 ok.equal(Pilot120.tip(w,[{price:50,tapped78:true,serve70:15}]),5750)
 ok.equal(Pilot120.tip(w,[{price:50,hand67:true}]),8000)
 ok.equal(p.paid,13750);ok(Pilot120.valid(p))
 ok(Pilot120.choose(w,0));ok(!Pilot120.choose(w,0))
 Pilot120.settle(w,{...bill,ship:true},100);Pilot120.settle(w,{billItems:bill.billItems},99);ok.equal(p.total,0)
 for(let n=0;n<60;n++)Pilot120.settle(w,{...bill,waitT:60},100)
 ok.equal(p.run,-1);ok.equal(p.failed,1);ok.equal(w.hq,0)
 for(const path of [0,1]){
  const v=test(),s=Pilot120.state(v)
  for(let n=0;n<9;n++){
    if(n%3===0)ok(Pilot120.choose(v,path))
    const m=Pilot120.mission(s)
    for(let j=0;j<m.paths[path][0];j++)Pilot120.settle(v,bill,150)
    ok.equal(s.round,n+1);ok(Pilot120.valid(JSON.parse(JSON.stringify(s))))
  }
  ok(!Pilot120.choose(v,1));Pilot120.settle(v,bill,150);ok.equal(v.hq,21600)
  ok(Pilot120.start(v));ok(!Pilot120.start(v))
  for(let i=0;i<20;i++)Pilot120.settle(v,i<5?bill:{waitT:12,billItems:[{idx:0}]},150)
  ok.equal(s.pot,36000);ok.equal(s.best,5);ok.equal(s.sprint,0);ok.equal(v.hq,21600)
  s.pot=0;ok(Pilot120.start(v));for(let i=0;i<20;i++)Pilot120.settle(v,{waitT:1,billItems:[{idx:6}]},55)
  ok.equal(s.pot,0);ok.equal(s.best,5);ok.equal(v.hq,21600)
  ok(!Pilot120.valid({...s,grants:0}));ok(!Pilot120.valid({...s,run:0}))
 }
 const late=test();late.shops.push({mode60:'ship'})
 ok(Pilot120.choose(late,0));late.current=1;Pilot120.settle(late,bill,150);ok.equal(late.pilot120.hits,0)
 late.current=0;Pilot120.settle(late,bill,150);ok.equal(late.pilot120.hits,1)
 const legacy={owner110:{...Owner110.fresh(),v120:undefined,service:465}}
 for(let i=0;i<3;i++)ok.equal(Owner110.info(Owner110.resume(legacy)).xp,960)
 console.log('Trial actions, ledger, cap, save/reload, migration, failure, both routes, nine grants and completion OK')
}else
 if(mode110==='guide'){
const L=D('school110'),P=node('owner110'),B=node('biz60'),use=k=>P.onclick({target:{closest:()=>({dataset:{school:k}})}})
const fresh=()=>{D('mkCoach.refresh()');for(let i=0;i<40;i++){if(!node('mk-next').hidden)node('mk-next').onclick();sim(1);D('mkCoach.refresh()');if(shop().lesson.done)return i+1}throw Error('stuck')}
ok.equal(L.level(),1)
ok(!A.hireChef(R[0],true));ok(!A.upgradeStation(R[1],true))
console.log("First sale",fresh(),L.level(),W.owner110)
ok(shop().lesson.boosted&&shop().lesson.paid)
ok(!A.hireChef(R[0],true));ok(!A.upgradeStation(R[6],true))
ok(!W.unlocked110(8))
ok(!D("crew70.cup73.available()"))
node('mk-help').onclick()
ok(P.open);ok(P.innerHTML.includes("practice2"));ok(!node("mk-coach").innerHTML.includes("投資"))
const t=D('nn');sim(1);ok.equal(t,D('nn'))
const money=D('q')
const start=W.owner110.study
use('topic2');use('no');ok.equal(W.owner110.study,start)
use('yes');ok.equal(W.owner110.study,start+5)
use('home');use('topic2');use('yes');ok.equal(W.owner110.study,start+5)
use('home');use('mute');ok(W.owner110.muted);use('close')
ok.equal(D('q'),money)
const code=A.exportSaveCode();ok(A.importSaveCode(code).ok);ok(W.owner110.muted&&W.owner110.read.includes(2))
console.log('No repeat credit, no charge, persisted')
sim(2)
W.owner110.muted=false
for(const key of Object.keys(L.topics)){
 const id=+key;const [n]=L.topics[id];W.owner110.credit=Owner110.marks[n-1];L.paint()
 L.home();use('topic'+key);ok(!P.innerHTML.includes('點樣升級？'))
 if(id!==1)use('show');else use('yes')
 ok(P.innerHTML.includes(L.topics[id][5]),'Missing '+key)
 try{use('go');console.log(key,L.topics[id][1],'ok')}catch(e){console.log(key,'ERROR',e.stack.split('\n').slice(0,4));process.exitCode=1}
 if(D('business60.hold'))D('business60.close()')
 if(node('mk-chain').open)node('mk-chain').close()
 D('Zi=false');node('upgradePanel').classList.remove('show')
}
} else if(mode110==='market'){
node('mk-skip').onclick();
const L=D("school110"),b=node('biz60'),clickBiz=k=>b.onclick({target:{closest:()=>({dataset:{route:k}})}}),close=()=>D("business60.close()")
sim(3)
const setlv=lv=>{W.owner110.credit=Owner110.marks[lv-1];L.paint()}
setlv(8)
ok(A.upgradeStation(R[3],true))
ok(shop().board81);console.log('opened',shop().board81.num)
L.route(8);ok(b.innerHTML.includes('早晨快線'))
clickBiz('start73:0');ok(shop().cup73.run);sim(8)
console.log('cup',shop().cup73.run?.score)
for(const i of [16,18,20,22,24,56]){
 setlv(L.topics[i][0]);L.route(i);console.log(i,b.innerHTML.length,b.innerHTML.includes('今日餐牌'),b.innerHTML.includes('lab82:save'))
 if(i===16)ok(!b.innerHTML.includes('save81'))
 if(i===18)ok(b.innerHTML.includes('save81'))
 if(i===20){ok(b.innerHTML.includes('lab82:save'));ok(!D("town80.g.lab.set(0,1,12)"))}
 if(i===22)ok(D("town80.g.lab.set(0,1,12)"))
 if(i===24)ok(D("town80.g.lab.plan(1)"))
 close()
}
console.log('All day cards OK')
}else {
ok(['active','idle','mixed'].includes(mode110))
const crew=D('crew70'),money=()=>D('q'), gate=()=>C.summary().gate, team=meow.team
let active=mode110!=='idle', seconds=0, clicks=0, deliveries=0, now=0, last=0
performance.now=()=>now
function run(t){
 if(!active||mode110==='mixed'&&seconds%90>=15){sim(t);seconds+=t;if(active)now+=t*1000;return}
 for(let i=0;i<t*2;i++){
  now+=500
  if(H.ready().length&&H.send(H.ready()[0])) deliveries++
  else if(i%2===0)for(let r of R)if(r.unlocked&&A.tapStation(r)){clicks++;break}
  sim(.5);seconds+=.5
 }
}
const lv=()=>D('school110.level()')
function shopActions(){
 const pilot=W.pilot120
 if(W.eligible120()&&!process.env.SKIP&&pilot.run===-1&&pilot.round<9&&pilot.failed<12){
   const path=process.env.HAND?1:0
   ok(W.choose120(path))
 }
 const sales=crew.sold(),l=lv(),n=crew.team().length
 if(l>=3&&crew.room()&&n<4&&money()>team.price()+70){let dest=R.find(r=>r.unlocked&&!team.at(r.id));if(dest)A.hireChef(dest,true)}
 if(l>=4&&D('v.serviceCount')<(sales>300?3:sales>70?2:1)&&money()>D('zo()')+250&&D('v.serviceCount')<crew.floorCap())A.upgradeAction("hire")
 if(l>=10&&crew.free100()>0){let v=D('MK100.preset("'+(active?'mixed':'ops')+'",crew70.info100().points)');if(v.join()!=crew.tree100().v.join())crew.spec100(active?'mixed':'ops')}
 if(l>=7)for(let r of R.filter(x=>x.chefHired)){let p=team.at(r.id);if(p&&team.next(p)?.ready&&money()>team.next(p).cost+350)W.rise(r,p,p.rank)}
 if(l>=6&&D('pn.length')===3&&money()>450){
  const items=D("pn.map(({type,x,z,rot,id})=>({type,x,z,rot,id}))");items.push({type:'wood',x:2.5,z:2.5,rot:3})
  D('Zi=true');try{W.layout({items,inventory:{},floor:0,wall:0},120)}finally{D('Zi=false')}
 }
 if(l>=7&&money()>800&&!R[3].unlocked)A.upgradeStation(R[3],true)
 if(l>=12&&money()>3700&&!R[6].unlocked)A.upgradeStation(R[6],true)
 if(l>=15&&D('He')<2&&W.fund().ready&&money()>W.fund().due+400)W.budget('expand','pay',D('He'))
 if(l>=2&&!(process.env.LEAN&&crew.sold()>900))for(let r of R.filter(s=>s.unlocked&&s.step<6&&s.cycle<=1))if(money()>A.upgradeCost(r)+220)A.upgradeStation(r,true)
 if(l>=11)for(let r of R.filter(s=>s.unlocked&&s.equip<2))if(money()>crew.cost(r)+800)crew.gear(r.idx,r.equip)
 if(l>=7&&D("Ft<6&&q>ko()+900"))A.upgradeAction('waiterTrain')
 if(l>=7&&D("tn<4&&q>Lf()+900"))W.trainKitchen(D('tn'))
}
function log(){const s=C.summary();console.log(seconds,lv(),crew.sold(),Math.round(s.cash),Math.round(s.gate.earned),s.gate.count,s.gate.staff,s.shops[0].servers,s.shops[0].seats,R.filter(x=>x.unlocked).map(x=>x.step).join(''),clicks,deliveries,W.pilot120.round,W.pilot120.failed,W.pilot120.hits,Math.round(W.pilot120.paid/100))}
{
 for(let i=0;i<60;i++){
  D('mkCoach.refresh()')
  if(!node('mk-next').hidden){console.log('TIP',i,node('mk-next').textContent);node('mk-next').onclick()}
  sim(1);seconds++;now+=1000
  if(shop().lesson.done)break
 }
 ok(shop().lesson.done&&shop().lesson.boosted)
}
run(2)
for(let i=0;i<1250;i++){
 if(process.env.AFK&&lv()>=35){
  const cash=money(),sales=crew.sold();run(1800)
  console.log('AFK30',Math.round(money()-cash),crew.sold()-sales)
  ok(money()>cash);ok(crew.sold()>sales);ok.equal(W.pilot120.paid,0);break
 }
 if(money()+W.treasury110<100500||shop().activeSales<150000)shopActions();if(i%20===0||lv()!==last){log();last=lv()}
 if(money()+W.treasury110>=100500&&shop().activeSales>=150000&&crew.team().length>=2 ){
  console.log('QUALIFIED',seconds,lv(),money(),JSON.stringify(W.pilot120));
  ok(W.change521('deposit',0,0));ok(lv()>=40);log();ok(gate().ready);ok(W.openNext(1,0,'house'));ok(W.current===1);ok(lv()>=42);console.log("CENTRAL",seconds,lv(),status());ok(A.importSaveCode(A.exportSaveCode()).ok);break
 }
 run(15)
}

if(!process.env.AFK)ok.equal(W.current,1,'Did not reach Central')
}
}catch(e){console.error(e.stack.split('\n').filter(s=>s.length<500).slice(0,12).join('\n'));process.exitCode=1}
