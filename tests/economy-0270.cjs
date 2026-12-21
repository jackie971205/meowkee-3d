// Run from the release directory. DOM, renderer and clocks are stubs.
// node tests/economy-0270.cjs b 41 late drag 600 mixed
// node tests/economy-0270.cjs b 41 max tea 600 hand
// GRADE=20 node tests/economy-0270.cjs b 41 top idle 600 finance
// Solo comparison assumes seven starred districts at Lv.120. Set CHAIN_SAVE
// to a test-only 7-location MKCHAIN6 file to also exercise the branch tick.
// EARLY_SAVE supplies a post-reception single-shop save for stage "early".
// node tests/economy-0270.cjs prices 41 top idle 60 ops
// TYPE=ship node tests/economy-0270.cjs branch 41 top idle 60 ops
// node tests/economy-0270.cjs protection 41 mid idle 60 none
// node tests/economy-0270.cjs paths311 41 late tea 1500 hand
// Compare fixed staffing at Lv.31 or 120. One in-game day, then a real pause/resume with an 8h clock advance.
const mode110=process.argv[2]||'guide'
const fs=require('fs'),vm=require('vm')
let seed=+(process.argv[3]||41);Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
let nodes={},store={}
function mock(){let a;const cl=new Set(),props={nodeType:1,width:390,height:844,style:{setProperty(){},removeProperty(){}},dataset:{},classList:{contains:k=>cl.has(k),toggle:(k,v)=>v?cl.add(k):cl.delete(k),add:k=>cl.add(k),remove:k=>cl.delete(k)},children:new Proxy([],{get(o,k){return o[k]??(o[k]=mock())}}),innerHTML:'',innerText:'',textContent:'',value:'',hidden:false,open:false,querySelectorAll:s=>s=='button'?[mock(),mock()]:s=='.mk-meter'?Array.from({length:20},mock):[],querySelector:s=>node(s),measureText:s=>({width:s.length*17}),getBoundingClientRect:()=>({top:0,left:0,right:390,bottom:844,width:390,height:844}),getContext:()=>mock(),cloneNode:mock,remove(){},click(){},then:undefined};a=new Proxy(function(){return a},{get(o,k){if(k===Symbol.toPrimitive)return ()=>0;return k in props?props[k]:a},set(o,k,v){props[k]=v;return true}});return a}
let node=k=>nodes[k]??=mock(),noop=()=>{},mode=process.env.SC||'story';
Object.assign(globalThis,{window:globalThis,self:globalThis,document:{hidden:false,addEventListener:noop,removeEventListener:noop,body:mock(),head:mock(),documentElement:mock(),getElementById:node,createElement:()=>{let n=mock();n.showModal=()=>n.open=true;n.close=()=>n.open=false;Object.defineProperty;const o=new Proxy(n,{set(a,k,v){if(k==="id")nodes[v]=o;a[k]=v;return true}});return o},createElementNS:mock,querySelectorAll:()=>[],querySelector:s=>s.includes('.show')?null:node(s.replace(/^#/,''))},innerWidth:390,innerHeight:844,devicePixelRatio:1,requestAnimationFrame:noop,cancelAnimationFrame:noop,matchMedia:()=>({matches:false,addEventListener:noop}),getComputedStyle:mock,location:new URL('https://localhost/?play='+mode),addEventListener:noop,removeEventListener:noop,Image:class{},ResizeObserver:class{observe(){}},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},setInterval:noop,setTimeout:noop,mock,node})
let h=fs.readFileSync('index.html',"utf8").replace(/<script src="\.\/([\w.-]+)"><\/script>/g,(_,p)=>'<script>'+fs.readFileSync(p,'utf8')+'</script>')
try{for(let [,s] of [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].slice(0,4)){
s=s.replace('Mn=new il({antialias:!0,powerPreference:"high-performance"})','Mn=mock()').replace('Er();init3();bootChain();','globalThis.inspectGame=x=>eval(x);Er();init3();bootChain();')
s=s.replace("const p=pos.set(x,y,z).project(Xt);","const p={x:x/12,y:-z/10,z:0};").replace("const followTags=mkLabels();","const followTags=globalThis.testLabels=mkLabels();").replace("tags.set(g,b);layer.append(b);","tags.set(g,b);globalThis.testTags=tags;layer.append(b);")
s=s.replace("layer.addEventListener('click',chooseSite,true);","layer.addEventListener('click',chooseSite,true);globalThis.handUI={plates,rings,note,dropSites,tags,chooseSite,outside,reset,active:()=>touch};")
if(mode110==='paths311')s=s.replace("function mkHostEvent(type,n){","function mkHostEvent(type,n){globalThis.sample311?.(type,n);")
 .replace("door.splice(i,1);mkHostEvent('left',n);","globalThis.sample311?.('decline',n);door.splice(i,1);mkHostEvent('left',n);");
vm.runInThisContext(s,{displayErrors:false})}
let C=meowCompany,A=__proto3d,D=inspectGame,sim=t=>A.advance(t),status=()=>{let w=C.summary();return [w.current,Math.round(w.cash),w.shops.map(s=>[s.closed,s.staff,Math.round(s.receipts),s.servers,s.seats])]}
let ok=require('node:assert/strict'),W=D("mkWorld"),H=D('hands65'),shop=()=>W.here522(),R=A.stations;
const S=D('shift160'), B=D('boss140'),Cw=D('crew70'),L=D('school110')
const stage=process.argv[4]||'early',style=process.argv[5]||'owner',duration=+(process.argv[6]||300)
const code=s=>'MKCHAIN6.'+Buffer.from(MKRules.pack(s)).toString('base64')
node('mk-skip').onclick()
const build=process.argv[7]||'none';
const parse=str=>JSON.parse(JSON.parse(Buffer.from(str.slice(9),'base64').toString()).body);
const x=stage==='early'?parse(fs.readFileSync(process.env.EARLY_SAVE,'utf8')):D(({mid:'sampleStory121()',late:'trialStore130()',max:'sampleStory125()',top:'sampleStory125()'})[stage])
const own=x.owner110;own.keepPoints260=own.keptPaths260=0;if(stage==='top')own.service=Owner110.maxXP
const t=x.shops[0].talent100;
t.v=[0,0,0];t.slots=[null,null,null];t.bank=t.credit=0;x.rest=0;
if(stage==='top'&&process.env.CHAIN_SAVE){
 const w=parse(fs.readFileSync(process.env.CHAIN_SAVE,'utf8'));
 x.shops.push(...w.shops.slice(1));
 x.team.people.push(...w.team.people.filter(p=>p.site));
 for(const [i,s] of x.shops.entries()){
  s.stars130=1;
  if(i){s.raw.P.serviceCount=s.raw.serviceCount=1;s.till=30000}
 }
}
const compare311=mode110==='paths311',front311=stage==='late'?1:2;
if(compare311){
 ok(['late','top'].includes(stage));
 const home=x.shops[0];
 Object.assign(home.lesson,{start220:true,gift200:true,rounds220:3,solo180:3,done:true,skip:true,tables310:Math.max(15,home.raw.served),preserve310:false});
 home.crew70.front=front311;
 own.legacy=false;
}
x.time=Date.now();
const imp=A.importSaveCode(code(x));ok(imp.ok,imp.why)
D('business60.close();Vt=false;Dr("overview")')
own.legacy=false;W.owner110.legacy=false;if(!compare311)Object.assign(W.lesson,{start220:true,gift200:true,rounds220:3,solo180:3,done:true,skip:true,tables310:Math.max(15,Cw.sold()),preserve310:true});
shop().keep250=[0,0];if(stage==='top'&&!process.env.CHAIN_SAVE){Paths270.sync=w=>w.owner110.district270=7;W.owner110.district270=7;}
ok(D("modern220()"));
ok(Cw.spec100(build.startsWith('pair')?'pair':build,+build.slice(-1)))
if(mode110==='prices'){
const results=[];
for (const s of R){
 const a=[];
 for (let l=0;l<25;l++){
 const x={...s,step:Math.min(l,6),cycle:Math.max(1,l-5),hidden:0,label:null,unlocked:true,sold:99999};
 D('Ks')(x);
 const plan=D('zr')(x),p=D('mkPricePreview')(x,plan);
 a.push([x.name,x.cycle,plan.cost,p.gain,p.delta,+(p.keep?.profit-p.from?.profit).toFixed(2),!!p.sync,p.from?.sticker,p.to?.sticker,p.now,p.later])
 }
 results.push(a)
}

 const a=results.flat();ok.equal(a.length,350);
 for(const [name,lv,price,gain,delta,keep,sync,prev,next,now,later] of a){
   ok([price,gain,delta,prev,next,now,later].every(Number.isFinite),name);
   ok(gain>.01&&delta>.01&&next>prev&&later<=now+.001,name+' '+JSON.stringify([gain,delta,prev,next,now,later]))
 }
 console.log('upgrades',a.length,'lowest gain',Math.min(...a.map(r=>r[3])),'highest cost',Math.max(...a.map(r=>r[2])));
 process.exit(0)
}
if(mode110==='protection'){
 const start=D('q-v.accrued3'),paid=()=>D('q-v.accrued3');
 sim(75);const count=paid();sim(200);ok.equal(count,paid());ok(paid()>0);
 console.log('unattended trainee pause',start,count);process.exit(0)
}
if(mode110==='branch'){
 const type=process.env.TYPE||'house',d=type==='fine'?2:1;
 ok(W.plan(d).ready);ok(W.openNext(1,0,type,d));D('mkTrip.skip();business60.close();Vt=false;Dr("overview")');
 const amount=()=>D('q-(v.chefDebt||0)-(v.accrued3||0)')-(shop().dueRent||0);
 const opening=amount();sim(120);ok.equal(opening,amount());ok.equal(D('$e.length'),0);ok.equal(Cw.team().length,0);
 ok.equal(shop().activeSales,0);ok.equal(shop().grace,90);ok.equal(W.summary().shops[1].profile.net,0);
 ok(!node('hire270').hidden);node('hire270').onclick();D('desk3.leave(true)');
 ok(A.hireChef(R[0],true));const one=amount();sim(60);ok.equal(amount(),one);
 ok(W.visit(0));D('mkTrip.skip()');const b0=W.summary().shops[1].till;sim(60);ok.equal(W.summary().shops[1].till,b0);
 ok(W.visit(1));D('mkTrip.skip()');sim(1);
 if(!process.env.SINGLE)for(const s of R.filter(s=>s.unlocked&&!s.chefHired))ok(A.hireChef(s,true));
 node('hire270').onclick();sim(.5);ok.equal(D('wr()'),1);ok(!shop().open270);
 const begin=amount();sim(300);const live=amount()-begin;
 const sold=shop().activeSales;ok(sold>0);ok(Number.isFinite(live));ok.equal(shop().grace,0);ok(W.save());
 ok(W.visit(0));D('mkTrip.skip()');const b=W.summary().shops[1];sim(300);const y=W.summary().shops[1];
 ok(!y.closed);ok(Number.isFinite(y.till));ok(Math.abs((y.till-b.till)-(y.managed-b.managed))<.02);
 const old=y.profile.net;ok(Cw.spec100('none'));const newRate=W.summary().shops[1].profile.net;
 ok(newRate<=old+.01);ok(A.importSaveCode(A.exportSaveCode()).ok);
 console.log(type,{sold,live,remote:y.till-b.till,forecast:old,newRate});process.exit(0)
}
const kitchenRun=mode110==='fusion441'?require('./fusion-economy-0441.cjs')({D,R,W,Cw,ok,shop}):null;
const e=Cw.info100(),lvl=L.level();
if(process.env.GRADE)for(const s of R.filter(x=>x.unlocked)){s.hidden=0;s.step=6;s.cycle=+process.env.GRADE;D('Ks')(s)}
seed=+process.argv[3]
// Isolate the kitchen from changing guests, bills and floor traffic. Release
// identical pairs every half second and clear the pass immediately on plating.
// FIXED441=1 GEAR=2 DISHES=14 MACHINE=all COOKS=1 node tests/economy-0270.cjs fusion441 41 late idle 600 mixed
if(kitchenRun&&process.env.FIXED441){
 const line=D('In'),newOrder=D('mkFlow.order'),stepCook=D('(dt)=>{nn+=dt;crew70.kitchen(dt)}');
 const sent=[],seen=new Set(),durations=[],times=[];
 line.length=0; // Clear the saved fixture’s four old service tasks before measuring.
 const pattern=[0,2,4,3,6,7,1,5];
 let frame=0;
 for(;frame<12000&&seen.size<96;frame++){
  if(frame%5===0&&sent.length<96){
   const station=R[pattern[(frame/5)%8]];
   ok(W.onSale(station));
   const cust={terms:{service72:true},items:[station,station],party:2};
   for(let i=0;i<2;i++){
    const ticket=newOrder({type:'serve',cust,station});
    line.push(ticket);sent.push(ticket)
   }
  }
  stepCook(.1);
  for(let i=line.length-1;i>=0;i--){
   const j=line[i];if(!j.snap?.cooked)continue;
   ok(!seen.has(j));seen.add(j);
   durations.push(j.snap.cookDur);times.push(j.readyAt-j.placed);
   line.splice(i,1)
  }
 }
 ok.equal(line.length,0);ok.equal(seen.size,96);
 ok(sent.every(x=>seen.has(x)&&x.snap.menu===x.station.price));
 const avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
 console.log(JSON.stringify({...kitchenRun,seed:+process.argv[3],cooks:Cw.team().length,count:seen.size,seconds:frame/10,meanBatch:avg(durations),meanDelay:avg(times),faceValue:sent.reduce((v,t)=>v+t.snap.menu,0)}));
 process.exit(0)
}
let ms=0;performance.now=()=>ms;
let cups=0,crafted=0,taps=0,del=0,clients=0,checks=0,wait=0,revenue=0
const bill=W.record;
W.record=(a,b,g)=>{const c=bill(a,b,g);checks++;clients+=g.party;wait+=g.waitT+(g.finishDelay||0);revenue+=c;return c}
const bal=()=>D('q-(v.chefDebt||0)-(v.accrued3||0)')-(shop().dueRent||0);
const xp=()=>Owner110.info(W.owner110).xp
let queued=0,peak=0,held=0,readyPeak=0,blocked=0,time311=0;
const flow={left:0,decline:0,in:0,new:0,oversize:0};
const step=()=>{
 ms+=500;sim(.5);
 if(!compare311||!globalThis.sample311)return;
 const ready=H.ready(true).length;
 if(ready)held+=.5;
 readyPeak=Math.max(readyPeak,ready);
 peak=Math.max(W.door.length,peak);
 if(W.door.length){queued+=.5;if(D('mkDoorPlan(mkWorld.door).reason')==='load')blocked+=.5}
 time311+=.5
}
for(let i=0;i<60;i++)step()
clients=checks=wait=revenue=0;
if(compare311){
 ok.equal(D('wr()'),front311);ok.equal(Cw.team().length,2);
 globalThis.sample311=(type,n)=>{flow[type]+=n}
}
const gross=shop().activeSales,base=bal(),sold=Cw.sold(),old=xp(),nt=Cw.team().length,ws=D('$e.length'),initial=W.period,baseR=shop().activeRent
for(let i=0;i<duration*2;i++){
 if(style==='assist'){
  // Use the actual optional service button. The same ticket must not be accepted twice.
  if(i%2===0){
   D('boardHint220()');const b=node('learn220');
   if(!b.hidden&&!b.disabled&&b.dataset.path==='serve'){
    const click=b.onclick,f=D('floor170');
    ok(!f.job&&!f.line.length);click();ok(f.job&&f.job.k===3);del++;
    const ticket=f.job.j;ok(!D('$e').some(w=>w.task===ticket));click();ok.equal(f.job.j,ticket);ok(!f.line.length)
   }
  }
 }else if(style==='tea'&&i+9<duration*2&&i%10===0&&!H.stocked92(0)){
  const j=H.offer92(0),p=j&&H.make(j,'start');
  if(p){
    let t=ms;const mid=a=>(p.zones[a][0]+p.zones[a][1])/2;
    const hit=(n,op,val)=>{ms=t+n;return H.make(j,op,val)};
    step();ok(hit(500,'pull',mid(0)).hit);step();ok(hit(1000,'pull',mid(0)).hit);
    step();hit(1500,'milk');
    const halt=1500+Math.round(p.milkMs*mid(1))
    for(let k=2000;k<halt;k+=500)step();
    ok(hit(halt,'stop').hit);ms=t+Math.floor((halt-1)/500)*500;
    while(ms<t+3000)step();
    hit(3000,'aim');step();ok(hit(3900,'tilt').hit);ms=t+3500;step();step();
    const out=hit(4500,'finish');ok.equal(out.stars,3);cups++;crafted+=out.count||1;i+=9;
  }
 }else if(!['idle','tea'].includes(style)&&(style==='spam'||i%(style==='light'?10:2)===0)){
  const j=(style==='drag'||style==='light')&&H.ready()[0]
  if(j&&H.send(j))del++;
  else {for(const r of R)if(r.unlocked&&A.tapStation(r)){taps++;break}}
 }
 step()
}
const net=bal()-base,r=n=>Math.round(n*10)/10,up=xp()-old
let o={...kitchenRun,stage,style,build,seed:+process.argv[3],lv:lvl,points:e.points,spent:e.points-e.free,v:e.levels.join(''),nt,ws,initial,end:W.period,duration,taps,del,cups,crafted,net:r(net),per:r(net*60/duration),sales:r(shop().activeSales-gross),rent:r(shop().activeRent-baseR),plates:Cw.sold()-sold,checks,clients,wait:r(wait/checks),xp:up}
if(compare311){
 ok.equal(time311,duration);
 ok(checks>0&&o.plates>0&&Number.isFinite(o.wait));
 ok.equal(D('wr()'),front311);ok.equal(Cw.team().length,2);
 if(style==='tea')ok(cups>0);
 if(['drag','assist'].includes(style))ok(del>0);
 Object.assign(o,{cash:r(D('q')),queued,peak,held,readyPeak,blocked,flow,patienceLost:flow.left-flow.decline,handSeconds:cups*4.5});
 globalThis.sample311=null;
}
ok(Number.isFinite(net))
const before=bal(),start=Date.now(),date=Date.now,orig=xp();
W.pause();o.awayRate=r(W.summary().shops[0].profile.net);let seconds=+(process.env.AWAY||28800)
const resumeTime=W.time+seconds*1000;
Date.now=()=>resumeTime;W.resume();Date.now=date;
if(compare311){
 const after=bal();W.resume();ok.equal(bal(),after)
}
o.chain=W.summary().shops.map(s=>[s.name,s.staff,s.servers,Math.round(s.profile.net)]);o.away=r(W.summary().lastAway);o.diff=r(bal()-before);o.awayXP=xp()-orig;
ok(W.save());ok(Number.isFinite(o.away)&&o.away>=0);ok(A.importSaveCode(A.exportSaveCode()).ok);
if(kitchenRun){
 ok(checks>0&&Number.isFinite(o.wait));
 ok.equal(R.filter(s=>s.unlocked).length,kitchenRun.dishCount);
 ok.equal(R.filter(W.onSale).length,kitchenRun.active);
 ok.equal(R.filter(s=>s.fused441).length,({all:8,dual:4,first:1})[kitchenRun.mode]||0)
}
console.log(JSON.stringify(o))
}catch(e){console.error(e.stack.split('\n').filter(s=>s.length<500).slice(0,13).join('\n'));process.exitCode=1}
