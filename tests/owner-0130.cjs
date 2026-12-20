// Reproducible 0.13.1 regression & progression checks. Run from repo root with Node 24+.
// node tests/owner-0130.cjs map 41
// node tests/owner-0130.cjs skills
// node tests/owner-0130.cjs sample
// node tests/owner-0130.cjs arc 41
// node tests/owner-0130.cjs long 41
// node tests/owner-0130.cjs mastery
// node tests/owner-0130.cjs special 41
// node tests/owner-0130.cjs gesture 41  (also: drag, offset, abort, miss, timeout)
// node tests/owner-0130.cjs touch 41
// node tests/owner-0130.cjs statement
// node tests/owner-0130.cjs autoplay
// node tests/owner-0130.cjs release
// node tests/owner-0130.cjs cancel
// node tests/owner-0130.cjs check
// node tests/owner-0130.cjs guide
// node tests/owner-0130.cjs market
// node tests/owner-0130.cjs active 41
// node tests/owner-0130.cjs idle 41
// node tests/owner-0130.cjs mixed 41  (15s of help every 90s)
// FIVE=1 node tests/owner-0130.cjs mixed 41 2  (continue organically to all five one-star locations)
// FIVE=1 node tests/owner-0130.cjs active 73 1
// SKIP=1 to skip optional trials. By default each group starts on the staff route.
// AFK=1 node tests/owner-0130.cjs idle 41   (30 minutes without any actions from Lv.25)
// LEAN=1 node tests/owner-0130.cjs idle 71
// Mock DOM/WebGL only. Guide/market use isolated level fixtures to test links & restrictions.
// Growth starts fresh. All strategies revisit purchases every 15 simulated seconds.
// Columns: seconds, boss level, sold, cash, revenue, stalls, chefs, servers, tables, recipes, taps, served by hand, trials passed, losses, hits, extra tips.
const mode110=process.argv[2]||'guide'
const fs=require('fs'),vm=require('vm')
let seed=+(process.argv[3]||41);Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
let nodes={},store={}
function mock(){let a;const cl=new Set(),props={nodeType:1,width:390,height:844,style:{setProperty(){},removeProperty(){}},dataset:{},classList:{contains:k=>cl.has(k),toggle:(k,v)=>v?cl.add(k):cl.delete(k),add:k=>cl.add(k),remove:k=>cl.delete(k)},children:new Proxy([],{get(o,k){return o[k]??(o[k]=mock())}}),innerHTML:'',innerText:'',textContent:'',value:'',hidden:false,open:false,querySelectorAll:s=>s=='button'?[mock(),mock()]:s=='.mk-meter'?Array.from({length:20},mock):[],querySelector:s=>node(s),measureText:s=>({width:s.length*17}),getBoundingClientRect:()=>({top:0,left:0,right:390,bottom:844,width:390,height:844}),getContext:()=>mock(),cloneNode:mock,remove(){},click(){},then:undefined};a=new Proxy(function(){return a},{get(o,k){if(k===Symbol.toPrimitive)return ()=>0;return k in props?props[k]:a},set(o,k,v){props[k]=v;return true}});return a}
let node=k=>nodes[k]??=mock(),noop=()=>{},mode='story';
Object.assign(globalThis,{window:globalThis,self:globalThis,document:{hidden:false,addEventListener:noop,removeEventListener:noop,body:mock(),head:mock(),documentElement:mock(),getElementById:node,createElement:()=>{let n=mock();n.showModal=()=>n.open=true;n.close=()=>n.open=false;Object.defineProperty;const o=new Proxy(n,{set(a,k,v){if(k==="id")nodes[v]=o;a[k]=v;return true}});return o},createElementNS:mock,querySelectorAll:()=>[],querySelector:s=>s.includes('.show')?null:node(s.replace(/^#/,''))},innerWidth:390,innerHeight:844,devicePixelRatio:1,requestAnimationFrame:noop,cancelAnimationFrame:noop,matchMedia:()=>({matches:false,addEventListener:noop}),getComputedStyle:mock,location:new URL('https://localhost/?play='+mode+(['mastery','arc','long'].includes(mode110)?'&school=mastery':['special','sample','gesture','drag','offset','abort','miss','timeout','touch','statement','autoplay','release','cancel'].includes(mode110)?'&school=skills':'')),addEventListener:noop,removeEventListener:noop,Image:class{},ResizeObserver:class{observe(){}},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},setInterval:noop,setTimeout:noop,mock,node})
let h=fs.readFileSync('index.html',"utf8").replace(/<script src="\.\/([\w.-]+)"><\/script>/g,(_,p)=>'<script>'+fs.readFileSync(p,'utf8')+'</script>')
try{for(let [,s] of [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].slice(0,4)){
s=s.replace('Mn=new il({antialias:!0,powerPreference:"high-performance"})','Mn=mock()').replace('Er();init3();bootChain();','globalThis.inspectGame=x=>eval(x);Er();init3();bootChain();')
s=s.replace("const p=pos.set(x,y,z).project(Xt);","const p={x:x/12,y:-z/10,z:0};").replace("const followTags=mkLabels();","const followTags=globalThis.testLabels=mkLabels();").replace("tags.set(g,b);layer.append(b);","tags.set(g,b);globalThis.testTags=tags;layer.append(b);")
s=s.replace("layer.addEventListener('click',chooseSite,true);","layer.addEventListener('click',chooseSite,true);globalThis.handUI={plates,rings,note,dropSites,tags,chooseSite,outside,reset,active:()=>touch};")
vm.runInThisContext(s,{displayErrors:false})}
let C=meowCompany,A=__proto3d,D=inspectGame,sim=t=>A.advance(t),status=()=>{let w=C.summary();return [w.current,Math.round(w.cash),w.shops.map(s=>[s.closed,s.staff,Math.round(s.receipts),s.servers,s.seats])]}
let ok=require('node:assert/strict'),W=D("mkWorld"),H=D('hands65'),shop=()=>W.here522(),R=A.stations;
if(mode110==='map'){
 const start=D('trialStore130()'),get=()=>JSON.parse(JSON.parse(Buffer.from(A.exportSaveCode().slice(9),'base64').toString()).body);
 const code=s=>'MKCHAIN6.'+Buffer.from(MKRules.pack(s)).toString('base64'),read=s=>ok(A.importSaveCode(code(s)).ok)
 const dialog=node('mk-chain'),screen=()=>dialog.querySelector('main').innerHTML;
 const use=mk=>{ok(screen().includes('data-mk="'+mk+'"'),mk);dialog.onclick({target:{closest:()=>({dataset:{mk}})}})}
 node('mk-skip').onclick();D("mkPage.show('road')");ok(!screen().includes('undefined'));ok(!screen().includes('NaN'));ok(screen().includes('$135,000'))
 let v=MKRules.clone(start);delete v.shops[0].stars130;v.shops[0].activeSales=134999;v.hq=500000;read(v)
 ok(!W.openNext(1,0,'ship',1));ok(!W.openNext(1,0,'fine',2))
 v.shops[0].activeSales=135000;v.shops[0].net519.history=[1,-1,1];read(v);ok.equal(W.plan(2).permitted,false)
 v.shops[0].net519.history=[1,1,1];v.cash=v.shops[0].till=5499;v.hq=0;read(v);ok(W.plan(1).permitted);ok(!W.plan(2).ready)
 v.cash=v.shops[0].till=5500;read(v);ok(W.plan(2).ready);ok(!W.openNext(1,2,'fine',2))
 D("mkPage.show('road')");ok(screen().includes('旺角通關'));ok.equal((screen().match(/>可選址</g)||[]).length,2);
 use('pin:2');use('offer:2');use('review:1:0');ok(screen().includes('✓ 高級冰室'));use('open')
 ok.equal(W.region(1),2);ok.equal(shop().mode60,'fine');ok.equal(C.summary().shops[0].till,500);ok.equal(C.summary().hq,0);ok.equal(D('q'),5000)
 let one=get();one.shops[1].district130=0;ok(!A.importSaveCode(code(one)).ok);ok.equal(W.region(1),2)
 // Verify explicit confirmation, conservation and an enabled branch-first route with two contributors.
 {
  const fixture=get();fixture.hq=0;fixture.shops[0].till=24000;fixture.cash=fixture.shops[1].till=21000;fixture.shops[1].stars130=1;read(fixture)
  const g=W.plan(1),funding=g.pool.shares
  ok(funding.length===2&&funding.every(s=>s>0));ok.equal(funding[0]+funding[1],35000)
  const total=()=>C.summary().shops.reduce((s,t)=>s+t.till,C.summary().hq)
  const before=total()
  ok(!W.openNext(2,0,'ship',1));ok(!W.openNext(2,1,'ship',1,funding))
  for(let invalid of [[],[35000,0],[-5,35005],[NaN,NaN],[500,1],['15000',20000],new Array(2)])ok(!W.openNext(2,0,'ship',1,invalid))
  D("mkPage.show('road')");use('pin:1');use('pool:1')
  ok(screen().includes('確認合資開'));ok(screen().includes('尖沙咀分店'));ok.equal(total(),before)
  use('offer:1');ok.equal(total(),before);use('pool:1');use('open')
  ok.equal(W.region(2),1);ok.equal(total(),before-30000)
  ok(C.summary().shops.every(s=>s.till>=3000));ok(!W.openNext(2,0,'ship',1,funding))
  ok.equal(meow.team.openingLeft(),3)
  for(let r of R.filter(a=>a.unlocked))ok(A.hireChef(r,true))
  ok.equal(meow.team.openingLeft(),0);ok(D('q')>=1400);read(get());ok.equal(meow.team.openingLeft(),0)
  // Loan and cash safeguards, and prior quotes which no longer apply.
  fixture.cash=fixture.shops[1].till=4500;read(fixture)
  ok(!W.plan(1).pool.shares);ok(!W.openNext(2,0,'ship',1,funding))
  fixture.cash=fixture.shops[1].till=21000;fixture.shops[1].loan=400;read(fixture);ok(!W.plan(1).pool.shares)
 }
 for(let path of [[1,2,10,7],[1,10,2,7],[2,1,10,7],[2,10,1,7]]){
  let u=MKRules.clone(start);u.hq=2000000;read(u)
  for(let [j,d] of path.entries()){
   let k=j+1,mode=d===1?'ship':d===2?'fine':'house'
   if(j<3)ok(!W.openNext(k,0,'house',7))
   if(!j)ok(!W.openNext(k,0,'house',10));
   ok(W.openNext(k,0,mode,d));ok(!W.openNext(k,0,mode,d));ok(!W.openNext(k+1,0,mode,d))
   ok.equal(W.region(k),d);ok.equal(C.summary().shops[k].name,MKRules.sites[d].name)
   if(!j)ok(!W.plan(10).permitted)
   let t=shop();t.certified=true;t.activeSales=26000;ok.equal(C.summary().shops[k].stars,1)
   t.activeSales=45000;t.good130=75;ok.equal(C.summary().shops[k].stars,2)
   t.activeSales=90000;t.good130=180;t.best130=5;ok.equal(C.summary().shops[k].stars,3)
   sim(2);ok(W.visit(0));ok(W.visit(k));read(get());ok.equal(W.region(k),d);ok.equal(shop().stars130,3)
  }
  D("mkPage.show('road')");ok(screen().includes('五店齊開'));ok(screen().includes('13 / 15'))
 }
 let t=MKRules.clone(start.shops[0]);for(const [step,stars] of [[8,2],[9,3],[0,3]]){t.guide90.step=step;HK130.mark([t],0);ok.equal(t.stars130,stars)}
 console.log('OK · menu, gate boundary, split funding, four paths, districts, duplicate prevention, star retention, reload, completion')
}else 
if(['arc','long'].includes(mode110)){
 const P=D('crew70'),L=D('school110'),b=node('biz60'),M=MK126,d=()=>M.data(shop()),run=()=>M.game(shop());
 const go=k=>{
  ok(b.open&&b.innerHTML.includes('data-route="path121:'+k+'"'),k+' missing from '+b.innerHTML.replace(/<[^>]+>/g,' ').slice(0,255));
  b.onclick({target:{closest:()=>({dataset:{route:'path121:'+k}})}})
 };
 const open=()=>L.route(10),select=k=>{go('pair:'+k);go('okpair:'+k);go('tree');go('arc:'+k)};
 const save=()=>{ok(W.save());return A.exportSaveCode()},load=c=>ok(A.importSaveCode(c).ok);
 ok.equal(L.level(),120);ok(!M.begin(P,0));ok(!M.begin(P,2));ok(!M.begin(P,1));
 if(mode110==='arc'){
  select(2);ok(b.innerHTML.includes('八枱快線'));
  D("business60.show('owner66')");
  ok(b.innerHTML.includes('data-route="special126:2"'));
  b.onclick({target:{closest:()=>({dataset:{route:'special126:2'}})}});
  go('runArc:2');
  ok(!b.open&&run().k===2);ok(!MK124.start(P,2,0));ok(!M.begin(P,2));
  M.opening(shop(),{terms:{visit90:{id:15}},items:[{}]});
  ok.equal(run().tickets.length,0);
  // A perfect staff run is not a substitute for a player's first rush.
  const round=n=>{
   const a={k:2,id:1,hits:0,rescued:0,calls:0,tickets:[],t:0,limit:8};
   const record={wins:[0,0,n],run:a,sign:-1,results:[null,null,null]};
   const s={mode60:'house',talent100:{v:[3,2,5]},masters124:{arc126:record}};
   for(let i=0;i<8;i++){
    const t={terms:{},items:[0],servedCount:0};
    M.opening(s,t);M.tick(s,3.1);if(i===0)ok(M.call(s,t));
    t.servedCount=1;M.served(s,t,{})
   }
   return [s,record.results[2]]
  };
  const [s0,r0]=round(0),[s1,r1]=round(1);
  ok(r0.ok);ok.equal(r0.rescued,1);ok(!r1.ok);ok.equal(r1.hits,8);
  ok.equal(M.missed(s1,r1),'差 1 枱加急兼準時');ok.equal(M.goal(s1),6);
  ok.equal(M.needCalls(shop()),1);
  let early=0,used=0,called=false;
  for(let j=0;j<750&&run();j++){
   sim(.25);if(!run())break;
   testLabels();
   for(const t of D('Xs')){
    const a=run(),r=M.ticket(a,t),el=globalThis.testTags?.get(t);
    if(!r||!t.bubble||!el||el.hidden||r.call)continue;
    if(r.end-a.t>5.000001){ok(!M.call(shop(),t));early++;continue}
    if(a.calls===3){ok(!M.call(shop(),t));continue}
    if(!el.classList.contains('hurry126'))continue;
    const before=t.servedCount;el.onclick();ok.equal(t.servedCount,before);
    ok(r.call);ok(M.rush(shop(),t));ok(!M.call(shop(),t));used++;
    if(!called){H.open126();ok(b.open&&b.innerHTML.includes('剩餘加急'));go('resume');called=true}
   }
  }
  ok(early>0&&used>0&&used<=3);ok(!run());ok(d().results[2].rescued<=used);
  console.log('8-table service via labels',early,used,d().results[2]);
  ok(M.begin(P,2));sim(1);const start=JSON.stringify(run());load(save());ok.equal(JSON.stringify(run()),start);
  H.open126();go('quitArc:2');go('endArc:2');ok(!run());go('tree');go('suggest');select(0);
  ok(b.innerHTML.includes('茶餐接力'));go('runArc:0');ok(!b.open);
  ok.equal(run().seq[0],0);ok(!M.begin(P,0));
  const serve=(i,g,v)=>M.served(shop(),{},{idx:i,hand67:true,grade68:g,serve70:v});
  serve(6,3,65);serve(0,1,65);serve(0,3,0);ok.equal(run().hits,0);
  // Verify order matching, time limits, persistence, and sign ownership separately from the real tea/drag tests.
  const n=D('q');for(const i of run().seq)serve(i,2,65);
  ok.equal(n,D('q'));ok.equal(d().wins[0],1);ok(!run());ok(M.wear(P,0));ok(!M.wear(P,1));load(save());
  ok.equal(d().wins[0],1);ok(M.begin(P,0));ok.equal(run().limit,60);M.tick(shop(),61);ok(!run());ok(!d().results[0].ok);
  ok(M.begin(P,0));H.open126();go('tree');go('suggest');go('pair:1');ok(b.innerHTML.includes('會結束'));go('okpair:1');
  ok(!run());ok.equal(d().wins[0],1);ok(W.save());
 }else{
  select(1);ok(b.innerHTML.includes('商廈長約'));go('runArc:1');go('resume');
  ok(run().k===1);ok(!MK124.book(P,1));ok(!M.begin(P,1));
  const money=()=>D('q');let time=Date.now();Date.now=()=>time;
  const away=n=>{W.pause();time+=n*1000;W.resume();ok(W.save())};
  MK100.tick(P.tree100(),300);const [net,mgr]=W.preview124();
  const base=money(),rate=P.tree100().credit/P.tree100().bank;
  away(30);ok.equal(run().t,0);ok.equal(base,money());
  away(240);ok.equal(run().t,240);ok.equal(run().reward,0);const start=save();load(start);
  ok.equal(run().t,240);away(360);ok.equal(run().hits,1);
  ok.equal(run().reward,Math.round(10*rate*net*.09*100*(mgr?1.4:1)));
  away(1800);ok.equal(run().hits,2);away(3600);ok(!run());ok.equal(d().wins[1],1);
  ok.equal(d().sign,1);D('art75.tick()');ok.equal(D('c0.visible'),false);
  const prize=d().results[1].reward/100;ok(prize>0);ok(W.lastOrder124.includes('商廈'));
  const total=money();ok(!M.offline(shop(),6000,rate,net,mgr));away(60);ok.equal(d().wins[1],1);
  load(start);ok(M.stop(P,1));away(360);away(1800);away(3600);
  ok(Math.abs(total-money()-prize)<.012);console.log('long contract baseline',money()-base,'reward',prize);
  ok(M.begin(P,1));P.tree100().bank=80;P.tree100().credit=80*.028;
  away(36000);ok.equal(run().t,80);ok.equal(run().reward,0);ok.equal(P.tree100().bank,0);
  away(600);ok.equal(run().t,80);ok(!M.offline(shop(),6000,.028,-1,false));ok.equal(run().t,80);
  ok(M.stop(P,1));ok(MK124.book(P,1));ok(!M.begin(P,1));ok(W.save())
 }
 ok(!Object.keys(store).some(k=>k.startsWith('mk.60.main.story.')));
 console.log('OK · '+mode110)
}

else if(mode110==='mastery'){
 const P=D('crew70'),L=D('school110'),b=node('biz60'),go=k=>{
   ok(b.open&&b.innerHTML.includes('data-route="path121:'+k+'"'),k+' missing from '+b.innerHTML.replace(/<[^>]+>/g,' ').slice(0,220));
   b.onclick({target:{closest:()=>({dataset:{route:'path121:'+k}})}})
 };
 ok.equal(L.level(),120);ok.equal(P.info100().points,45);ok.equal(P.free100(),45);
 ok(b.open&&b.innerHTML.includes('滿級試玩'));
 const snap=()=>JSON.stringify(P.tree100()),before=snap();
 for(const [,budget] of MK100.milestones)for(const id of [0,1,2]){
   const v=MK100.paired125(id,budget);
   if(budget<39){ok.equal(v,null);continue}
   ok(MK100.valid(v)&&MK100.cost(v)<=budget);ok.equal(v[id],5);ok(v.includes(3))
 }
 for(const [i,v] of [[0,[5,2,3]],[1,[2,5,3]],[2,[3,2,5]],[3,[4,3,4]]]){
  const act=(i<3?'pair:':'pick:')+i;
  go(act);ok.equal(before,snap());ok(!/NaN|非數值|undefined/.test(b.innerHTML));
  ok.deepEqual(Paths121.target(P,i<3?'pair':'pick',i),v);
  if(i===0){ok(b.innerHTML.includes('+80%')&&b.innerHTML.includes('+65%'))}
  if(i===2){ok(b.innerHTML.includes('研發餐食材減幅')&&b.innerHTML.includes('10%'))}
  go('start')
 }
 const ticket=(o,price,expected,delta,count)=>{
  const x=owner79.empty(),detail={},s={};
  ok.equal(owner79.line(x,o,price,0,detail),expected);
  owner79.pay92(s,{earned79:x,detail92:detail});ok(owner79.valid92(s.work92));
  ok.equal(s.work92.master125||0,delta);ok.equal(s.work92.servings125||0,count);
  ok.equal(x.floor+x.kitchen,Math.round(expected*100));ok(owner79.impact122(s)>=delta)
 };
 ticket({serve70:65,chef70:80},40,58,1000,1);
 ticket({serve70:65,chef70:65},40,52,400,1);
 ticket({serve70:55,chef70:65},40,48,0,0);
 ticket({serve70:25,chef70:45},40,28,0,0);
 ticket({serve70:6555,chef70:8000},40,0,0,0);
 ticket({serve70:65,chef70:80},19.99,28.99,500,1);
 const build=(k,lvl)=>{go('pair:'+k);go('okpair:'+k);ok.deepEqual(P.info100().levels,lvl);go('tree');ok.equal(P.free100(),2)};
 build(2,[3,2,5]);D('business60.close()');
 const rec=W.record;let supply=0,count=0,hand=0;
 W.record=(amt,com,t)=>{
   const result=rec(amt,com,t);
   if(t?.earned79){
    let delta=0;
    for(const o of t.billItems||[]){
     const row=t.terms?.house80?.shop82?.rows?.find(a=>a.i===o.idx);
     if(row?.saved125){count++;supply+=row.saved125;delta+=row.saved125;ok(Math.abs(row.cost*(.963/.9-1)-row.saved125/100)<.012)}
    }
    ok.equal(t.detail92.supply125||0,delta);hand+=t.detail92.master125||0;
   }
   return result
 };
 const view=()=>shop().lab82.day.work92,first=view()?.supply125||0;
 sim(50);ok(supply>0);ok.equal(view().supply125,first+supply);ok.equal(view().foodCount125,count);
 L.route(10);ok(b.innerHTML.includes('同第 4 階比'));go('suggest');build(0,[5,2,3]);D('business60.close()');
 const saved=supply;
 for(let i=0;i<220;i++){sim(.2);const j=H.ready()[0];if(j)H.send(j,j.cust)}
 ok(hand>0);ok.equal(view().master125,hand);ok.equal(view().supply125,first+supply);
 ok(owner79.day92(shop().lab82.day,P.g.money).includes('親製或親送'));
 const code=A.exportSaveCode();ok(A.importSaveCode(code).ok);ok.equal(view().master125,hand);
 ok.equal(view().supply125,first+supply);ok(W.save());
 L.route(10);go('suggest');build(1,[2,5,3]);D('business60.close()');
 const clock=Date.now();Date.now=()=>clock;
 MK100.tick(P.tree100(),1800);ok(MK124.book(P,2));W.pause();Date.now=()=>clock+480*60000;W.resume();ok(W.save());
 ok(W.finance125>0&&W.finance125<=Math.round(100*W.summary().lastAway));ok(shop().masters124.receipt.bonus>0);
 L.route(10);ok(b.innerHTML.includes('上次離線 · 額外收入'));
 ok(Object.keys(store).some(k=>k.startsWith('mk.125.mastery.')));
 ok(!Object.keys(store).some(k=>/^mk\.(60\.main|121\.skills|110\.practice)\./.test(k)));
 console.log('Independent Lv120, preview parity, settled cents, switch under load, save, finance',saved,supply,hand,W.finance125);
}

else if(mode110==='special'){
 const P=D('crew70'),b=node('biz60'),L=D('school110'),go=k=>{
  ok(b.open&&b.innerHTML.includes('data-route="path121:'+k+'"'),k+' not visible in '+b.innerHTML.replace(/<[^>]+>/g,' ').slice(0,260));
  b.onclick({target:{closest:()=>({dataset:{route:'path121:'+k}})}})
 },M=MK124,m=()=>shop().masters124,open=()=>L.route(10),money=()=>D('q');
 ok(!m());ok(!M.start(P,2,0));ok(!M.book(P,1));
 go('pick:2');go('okpick:2');go('master:2');go('shift:1');
 ok(!b.open);ok(m().a);ok(!M.start(P,2,0));ok.equal(M.focus(shop(),0),1.18);
 sim(3);H.open124();go('swap:2');ok.equal(M.focus(shop(),0),.89);H.open124();go('swap:1');ok(!M.swap(P));
 H.open124();ok(b.innerHTML.includes('已調兩次，今更會繼續幫廚房'));ok(!b.innerHTML.includes('可以調 0 次'));go('resume');
 ok.equal(M.score({hits:8,k:2,grade:2,by:[7,1]}),'欠樓面');
 ok.equal(M.score({hits:9,k:2,grade:2,by:[6,3]}),'已達標');
 ok(W.save());const code=A.exportSaveCode();ok(A.importSaveCode(code).ok);ok.equal(m().a.swaps,2);
 for(let i=0;i<300&&m().a;i++)sim(1);
 ok(!m().a);ok.equal(m().results[1].done,12);ok.equal(M.focus(shop(),0),1);ok(W.save());
 console.log('ops settled',m().results[1].hits);
 // A change between delivery and payment cannot move a served table to
 // the opposite side. Only newly opened tables enter the round.
 const repeat=(split)=>{
  ok(M.start(P,2,0));let a=m().a;ok.equal(a.grade,1);
  M.paid(shop(),{terms:{shift124:m().id-1},waitT:2,billItems:[{}]});ok.equal(a.done,0);
  for(let x=0;x<12;x++){
   const table={terms:{},waitT:12,finishDelay:x<6?1:1.1,billItems:[{}]};
   M.opening(shop(),table);M.plated(shop(),table);
   if(x===1&&split)ok(M.swap(P));
   M.paid(shop(),table)
  }
  ok(!m().a);ok.equal(a.hits,6);ok.equal(a.slowestDs,131);ok.equal(M.passed(a),split);
  ok.deepEqual(a.by,split?[2,4]:[6,0]);ok(W.save())
 };
 if(m().wins[2]===1){repeat(false);repeat(true);ok.equal(m().wins[2],2)}

 open();go('master:2');go('shift:2');H.open124();go('end:2');go('endYes:2');ok(!m().a);
 go('tree');go('suggest');go('pick:1');go('okpick:1');go('master:1');go('book:1');
 ok.equal(m().book,1);ok(!M.book(P,2));go('resume');
 let time=Date.now()+1000;Date.now=()=>time;const away=seconds=>{W.pause();time+=seconds*1000;W.resume()};
 away(30);ok.equal(m().book,1);
 sim(2);away(600);ok.equal(m().book,0);ok.equal(m().receipt.reason,2);ok(!m().wins[1]);
 ok(M.book(P,1));sim(45);away(120);ok.equal(m().receipt.reason,1);ok(!m().wins[1]);
 ok(M.book(P,1));sim(45);const price=W.preview124(),expected=M.quote(P.tree100(),1,600,...price);
 ok(expected.bonus>0);const cash=money();away(600);
 ok.equal(m().receipt.bonus,expected.bonus);ok.equal(m().wins[1],1);ok.equal(m().book,0);ok(W.lastOrder124.includes('街坊茶會'));
 ok(Math.abs((money()-cash)-W.summary().lastAway)<.01);ok(W.save());
 console.log('tea party bonus',expected.bonus/100);
 open();go('income');ok(node('mk-chain').open);ok(node('mk-chain').querySelector('main').innerHTML.includes('街坊茶會'));node('mk-chain').close();
 away(600);ok.equal(m().wins[1],1);ok(!W.lastOrder124);
 open();go('master:1');go('wear:1');L.paint();ok.equal(D('Rn.group.userData.title121'),'商廈紅人');
 go('book:2');go('tree');go('suggest');go('pick:0');ok(b.innerHTML.includes('會取消'));go('okpick:0');
 ok.equal(m().book,0);ok.equal(m().wins[1],1);ok.equal(m().wear,1);go('master:0');go('shift:0');
 ok(!b.open&&m().a.k===0);ok(W.save());
 let ms=0,held=0,served=0;performance.now=()=>ms;
 const tick=dt=>{ms+=dt;sim(dt/1000)};
 for(let i=0;i<700&&m().a;i++){
  if(H.signature124()&&H.ready().length){
   const j=H.dock122(H.ready())[0];ok(j.snap.hand67&&j.snap.grade68>=2);
   ok(H.claim92()>0&&H.claim92()<=4.001);held++;H.pause(j);tick(350);H.pause(false);
   if(H.send(j,j.cust))served++;tick(400);
  }else if(!H.stocked92(0)&&H.offer92(0)&&held<2){
   const j=H.offer92(0),brew=(op,x)=>H.make(j,op,x),plan=brew('start');
   if(!plan){tick(300);continue}
   tick(950);brew('pull',.73);tick(950);brew('pull',.73);brew('milk');
   tick(Math.round((plan.zones[1][0]+plan.zones[1][1])*1000));brew('stop');brew('aim');tick(890);brew('tilt');tick(800);
   ok(brew('finish').stars>=2);tick(150)
  }else tick(500)
 }
 ok(held>0&&served>0);ok(!m().a);ok(m().results[0].hits>=1);ok.equal(m().wins[0],1);ok(W.save());
 console.log('handmade',held,served,m().results[0].hits);
 const keep=m().wins.slice(),stored=A.exportSaveCode();ok(A.importSaveCode(stored).ok);ok.deepEqual(m().wins,keep);
 R[0].sold=8100;open();go('suggest');go('pair:0');go('pick:0');go('okpick:0');
 ok.equal(P.free100(),15);go('plus:2');ok.equal(P.free100(),15);go('okplus:2');ok.deepEqual(P.info100().levels,[5,2,3]);
 ok(!P.spec100('plus',1));ok.equal(P.free100(),2);
 for(const [p,k,want] of [['ops',0,[3,2,5]],['finance',2,[2,5,3]],['hand',1,[5,3,2]]]){
   go('suggest');go('pair:'+['hand','finance','ops'].indexOf(p));go('pick:'+['hand','finance','ops'].indexOf(p));go('okpick:'+['hand','finance','ops'].indexOf(p));go('plus:'+k);go('okplus:'+k);
   ok.deepEqual(P.tree100().v,want);ok.deepEqual(m().wins,keep)
 }
 ok(W.save());
 const talent=P.tree100();MK100.tick(talent,900);
 const a=M.quote(talent,2,7199,500,true),c=M.quote(talent,2,7200,500,true);
 ok.equal(a.bonus,0);ok.equal(a.reason,1);ok(c.bonus>0);
 ok.equal(M.quote(talent,2,28800,500,true).bonus,c.bonus);
 ok.equal(M.quote(talent,2,7200,-15,true).reason,3);
 const fake={masters124:{...m(),book:2},managedSales:0,raw:{P:{runEarn:0}}};
 ok.equal(M.redeem(fake,c),c.bonus/100);ok.equal(M.redeem(fake,c),0);
 ok.equal(fake.managedSales,c.bonus/100);ok.equal(fake.raw.P.runEarn,c.bonus/100);
 ok(!Object.keys(store).some(k=>k.startsWith('mk.60.main.story.')));
 console.log('OK · live shifts, actual manual tea, offline credit, title and guarded side paths')
}

else if(['gesture','drag','offset','abort','miss','timeout','touch','statement','autoplay','release','cancel'].includes(mode110)){
 const P=D('crew70'),b=node('biz60'),g=P.g,click=k=>b.onclick({target:{closest:()=>({dataset:{route:k}})}}),go=k=>click('path121:'+k);
 const current=()=>owner79.impact122(shop()),bank=()=>P.tree100().bank;
 const data=()=>JSON.stringify([D('q'),P.tree100(),W.owner110,shop().lab82?.day?.work92,current(),W.base122]);
 const snapshot=data(),sold=P.sold();
 if(mode110==='statement'){
  const fixed=(n)=>Number(n.toFixed(2));
  const before=g.wages122(),stall=R.filter(s=>s.unlocked&&W.onSale(s)).sort((a,b)=>P.count(b)-P.count(a))[0];
  const oldTime=P.estimate(stall),newTime=P.estimate(stall,null,3);
  go('pick:2');ok(b.innerHTML.includes(oldTime.toFixed(2)+' → '+newTime.toFixed(2)));ok(b.innerHTML.includes(g.money(before)+' → '+g.money(before*.935)));
  go('start');go('pick:1');ok.equal(data(),snapshot);ok.equal(Paths121.offline122(P,3).minutes,240);
  ok(b.innerHTML.includes('可代管 4 小時'));ok(b.innerHTML.includes('約 27 分鐘'));go('start');go('pick:2');go('okpick:2');
  ok.equal(fixed(g.wages122()),fixed(.935*before));ok.equal(P.estimate(stall).toFixed(2),newTime.toFixed(2));
  go('tree');ok(b.innerHTML.includes('慳 '+g.money(before*.065)));ok(P.spec100('finance'));
  const old=bank();MK100.tick(P.tree100(),60);ok.equal(bank()-old,16*60);
  const rest=Paths121.offline122(P,3);ok.equal(rest.bank,16);ok.equal(rest.minutes,240);
  const prior=data();Paths121.offline122(P,5);ok.equal(prior,data());
  MK100.tick(P.tree100(),26*60);ok.equal(Paths121.offline122(P,3).minutes,420);ok.equal(Paths121.offline122(P,3).rate,'3.5%');
  const fixture={},detail={},lines=owner79.empty(),per={serve70:40,chef70:65};
  ok.equal(owner79.line(lines,per,40,0,detail),42);ok.equal(detail.skill122,1400);
  owner79.pay92(fixture,{earned79:lines,detail92:detail});ok.equal(owner79.impact122(fixture),1400);
  ok(owner79.day92(fixture,g.money).includes('+$42'));ok(owner79.day92(fixture,g.money).includes('+$14'));
  const empty={},test=owner79.empty();owner79.line(test,{serve70:25,chef70:45},40,0,empty);
  ok.equal(empty.skill122,0);ok.equal(owner79.impact122({}),0);
  go('income');ok(node('mk-chain').open);
  console.log('OK · no preview mutations, chef time and pay match, tiered time bank, receipt subset, ledger shortcut')
 }else{
  go('pick:0');ok.equal(snapshot,data());go('okpick:0');
  if(mode110==='autoplay')click('exit');else go('try:0');
  ok(!b.open);
  if(['gesture','drag','abort','offset','miss','timeout'].includes(mode110)){
   // Use the live view's own pointer handlers and two real orders.
   const ui=globalThis.handUI;
   for(let i=0;i<240&&H.claim92()<0;i++)sim(.25);
   ok(H.claim92()>0);testLabels();
   const src=ui.plates[0],j=src.job,c=j.cust,other=H.ready().find(k=>k!==j&&k.cust===c);
   const count=H.state().sent,items=c.billItems?.length||0;
   ok(other&&H.held(other)&&!src.hidden);
   for(const [cust,tag] of ui.tags){
    tag.getBoundingClientRect=()=>({left:120,right:178,top:122,bottom:154});
    tag.hidden=cust!==c
   }
   const evt=(x,y,target=src)=>({pointerId:1,button:0,clientX:x,clientY:y,preventDefault:noop,stopPropagation:noop,target});
   const start=evt(235,744),tap=()=>src.onpointerup(start);
   let delayed;const later=globalThis.setTimeout;
   globalThis.setTimeout=(cb,ms)=>{if(ms===5000)delayed=cb};
   src.onpointerdown(start);ok(ui.active());ok(H.held(j)&&H.held(other));
   const ring=ui.rings.find(e=>ui.dropSites.get(e)===c);ok(ring&&ring.textContent==='×2');
   const tag=ui.tags.get(c);ok(tag&&!tag.hidden);ok.equal(ui.dropSites.get(tag),c);
   tag.closest=()=>tag;ring.closest=()=>ring;src.closest=()=>null;
   const sendTap=()=>ui.chooseSite(evt(144,140,ring));
   if(['gesture','abort','timeout'].includes(mode110)){
    tap();src.onlostpointercapture(start);
    ok(ui.active().pick);ok.equal(H.state().sent,count);ok(!ui.note.hidden);ok(ui.note.textContent.includes('綠圈'));
    sim(1);testLabels();ok(H.held(other)&&H.held(j));
    if(mode110==='gesture'){ui.outside(evt(144,140,ring));sendTap();sendTap()}
    if(mode110==='abort')ui.outside(start);
    if(mode110==='timeout')delayed()
   }else{
    const dest=mode110==='miss'?evt(2,10):evt(144,mode110==='offset'?172:140);
    src.onpointermove(dest);sim(.75);testLabels();ok(H.held(j)&&H.held(other));
    // A new matching order may appear during the drag. The mock DOM defaults to a
    // full-screen rectangle. Give every other ticket its own non-overlapping cell.
    let row=0;
    for(const [guest,bubble] of ui.tags)if(guest!==c){
     const top=258+row++*42;
     bubble.getBoundingClientRect=()=>({left:235,right:305,top,bottom:top+32,width:70,height:32})
    }
    src.onpointerup(dest)
   }
   globalThis.setTimeout=later;
   ok(!ui.active());ok(!H.held(j)&&!H.held(other));ok.equal(ui.dropSites.size,0);
   const n=['miss','timeout','abort'].includes(mode110)?0:2;ok.equal(H.state().sent,count+n);ok.equal(c.billItems?.length||0,items+n);
   if(n){testLabels();ok(ui.note.textContent.includes('雙送 +$'));sim(35);ok(current()>0)}else{sim(35);ok.equal(current(),0)}
   console.log(mode110,'delivered',n,'skill cents',current())
  }

  else if(mode110==='touch'){
   // Only act on the mobile tray. Simulate 750ms recognition, 1s of dragging,
   // then a 1.5s break. No queue injection or stopping the simulation.
   let first=0,attempts=0,wins=0,missed=0,unseen=0,candidate=null,drag=null,wait=0,next=0;
   const paired=(j,list)=>j&&list.some(k=>k!==j&&j.cust===k.cust);
   for(let n=0;n<1200;n++){
    sim(.25);const list=H.ready(),j=H.dock122(list)[0];
    if(drag){
     if(n<next)continue;
     H.pause(false);const target=drag.cust,prior=target.billItems?.length||0;
     const result=H.send(drag,target);
     if(result?.double){
      const receipts=target.billItems.slice(prior);
      ok.equal(receipts.length,2);ok.equal(result.serveCents122,receipts.reduce((x,k)=>x+Math.round(k.price*k.serve70),0));
      wins++;first||=n/4;
     }else missed++;
     next=n+6;candidate=drag=null;continue
    }
    if(n<next)continue;
    if(candidate&&(!list.includes(candidate)||!paired(candidate,list)||candidate!==j)){unseen++;candidate=null}
    if(!candidate&&paired(j,list)){candidate=j;wait=n+3}
    if(candidate&&n>=wait){
     attempts++;drag=candidate;H.pause(drag);ok(H.paired122(drag,drag.cust));next=n+4;
    }
   }
   if(drag)H.pause(false);
   console.log({seed:process.argv[3],attempts,wins,missed,unseen,first,skillCents:current()});
   ok.equal(missed,0);ok(wins>0);ok(current()>0);ok(first<65);
   const gross=current(),cash=D('q');ok(A.importSaveCode(A.exportSaveCode()).ok);
   ok.equal(gross,current());ok.equal(cash,D('q'));ok(!H.waitingPair122());
   D("school110.route(10)");ok(b.innerHTML.includes('今日廚神加收'));ok(b.innerHTML.includes('+'+g.money(gross/100)));ok(b.innerHTML.includes('試一拖兩份'));go('try:0');ok(H.waitingPair122());H.reserve92(false)
  }else if(mode110==='autoplay'){
   ok(!H.waitingPair122());ok.equal(H.claim92(),0);for(let i=0;i<1200;i++)sim(.25);
   console.log('Auto',P.sold()-sold,Math.round(D('q')*100),current());ok(P.sold()>sold);ok(!current())
  }else{
   for(let i=0;i<230&&H.claim92()<0;i++)sim(.25);
   ok(H.claim92()>0&&H.claim92()<=3);
   const j=H.ready()[0],k=H.ready().find(x=>x!==j&&x.cust===j.cust);
   ok(k&&H.held(k));ok(H.skip(j));ok(H.skip(k));ok(H.paired122(j,j.cust));
   if(mode110==='cancel'){H.pause(j);sim(.75);ok(H.held(k));H.pause(false)}else sim(3.5);
   ok(!H.held(j)&&!H.held(k)&&!H.skip(j)&&!H.skip(k)&&!H.waitingPair122());
   ok.equal(H.claim92(),0);sim(25);ok(!H.ready().includes(j)&&!H.ready().includes(k));ok(W.save());
   console.log('OK · release and fallback',mode110)
  }
 }
}

else if(mode110==='sample'){
 const b=node('biz60'),L=D('school110'),p=D('crew70'),go=k=>b.onclick({target:{closest:()=>({dataset:{route:'path121:'+k}})}});
 ok.equal(L.level(),41);ok.equal(p.info100().points,12);ok.equal(p.free100(),12);
 ok(b.open&&b.innerHTML.includes('技能試玩')&&b.innerHTML.includes('今日想點樣打理間舖'));
 go('pick:0');go('okpick:0');go('try:0');ok(!b.open);ok(p.skill(1)>=2);
 const at=D('nn'),sold=p.sold();let doubles=0;
 const floor=D('floor170'),pairs=new Set();

 for(let n=0;n<1200;n++){
  sim(.25);const orders=H.ready(),j=orders.find(a=>orders.some(b=>a!==b&&b.cust===a.cust));
  if(floor.job?.jobs?.length===2&&floor.job.k===3)pairs.add(floor.job);
  if(j&&!floor.job){const result=H.send(j,j.cust);if(result?.double)doubles++}
 }
 ok(D('nn')>at);ok(p.sold()>sold);doubles+=[...pairs].filter(a=>a.jobs.every(x=>x.pickedAt!=null)).length;ok(doubles>0);ok(W.save());
 const keys=Object.keys(store);ok(keys.some(k=>k.startsWith('mk.121.skills.')));
 ok(!keys.some(k=>/mk\.60\.main\.story\.|mk\.110\.practice\./.test(k)));
 console.log('Independent skill trial from Lv.41, 300s',p.sold()-sold,'served,',doubles,'double deliveries');
}

else if(mode110==='skills'){
 const L=D('school110'),P=D('crew70'),B=node('biz60'),d=node('owner110');
 const use=(k,bypass=false)=>{
  if(!bypass)ok(B.innerHTML.includes('data-route="'+k+'"'),k+' missing');
  B.onclick({target:{closest:()=>({dataset:{route:k}})}})
 };
 const go=(s,override=false)=>use('path121:'+s,override),so=(k,override=false)=>{
  if(!override)ok(d.innerHTML.includes('data-school="'+k+'"'),k+' missing');
  d.onclick({target:{closest:()=>({dataset:{school:k}})}})
 };
 const val=()=>P.tree100(),eq=a=>ok.deepEqual(val().v,a),snap=()=>JSON.stringify(val());
 node('mk-skip').onclick();Object.assign(W.lesson,{solo180:3,done:true,paid:true,rounds220:3,gift200:true});sim(3);
 const cash=D('q'),z=D('Rn.group.userData');
 ok(!L.allow(10));ok(!P.spec100('hand'));L.home();so('r121');ok(d.innerHTML.includes('茶記新丁'));
 so('r121peek10');ok(d.innerHTML.includes('香江茶王'));ok(!d.innerHTML.includes('data-school="r121wear10"'));
 so('r121wear10',true);ok.equal(W.owner110.style121,undefined);so('close');
 W.owner110.credit=Owner110.marks[9];R[0].sold=190;L.paint();ok.equal(z.title121,'街坊老闆');
 const fresh=A.exportSaveCode();ok.equal(P.info100().points,1);
 W.owner110.credit=Owner110.marks[40];
 L.home();so('practice10');ok(B.innerHTML.includes('今日想點樣打理間舖'));
 ok.equal((B.innerHTML.match(/class="choice121"/g)||[]).length,3);
 const init=snap();
 go('pick:2');ok(B.innerHTML.includes('暫時未有員工當值'));ok(B.innerHTML.includes('+10.5%'));ok(B.innerHTML.includes('用 9 點，餘 3 點'));ok.equal(snap(),init);
 go('start');go('pick:0');ok(B.innerHTML.includes(R[0].name+' · 親送一份'));ok(B.innerHTML.includes(P.g.money(R[0].price*.25)+' → '+P.g.money(R[0].price*.4)));ok.equal(snap(),init);
 go('okpick:0');eq([3,0,0]);ok.equal(P.free100(),3);ok(W.owner110.chosen121);go('try:0');ok(!B.open);
 L.route(10);ok(!B.innerHTML.includes('今日想點樣打理間舖'));go('slots');go('write:0');go('tree');
 go('up:2');eq([3,0,0]);go('okup:2');eq([3,0,1]);
 go('up:0');ok(B.innerHTML.includes('仲差 7 點'));go('okup:0',true);eq([3,0,1]);
 go('slots');go('write:0');ok.deepEqual(val().slots[0],[3,0,0]);go('writeOK:0');ok.deepEqual(val().slots[0],[3,0,1]);go('tree');
 go('suggest');go('pick:1');ok(B.innerHTML.includes('down121'));go('okpick:1');go('try:1');ok(node('mk-chain').open);node('mk-chain').close();
 L.route(10);go('slots');go('write:1');go('slot:0');eq([0,3,0]);go('okslot:0');eq([3,0,1]);
 go('suggest');go('pick:2');go('okpick:2');go('try:2');ok(node('mk-chain').open);node('mk-chain').close();
 L.route(10);W.owner110.credit=Owner110.marks[106];R[0].sold=1500;go('suggest');go('pick:3');go('okpick:3');go('tree');
 eq([3,3,3]);ok.equal(P.free100(),6);ok.equal(H.unspent(),0);ok(B.innerHTML.includes('Lv.109'));
 W.owner110.credit=Owner110.marks[110];R[0].sold=2200;ok.equal(H.unspent(),9);go('slots');go('write:2');go('tree');
 MK100.tick(val(),17);const balance=val().bank,credit=val().credit,slots=JSON.stringify(val().slots);
 ok(balance>0&&credit>0);use('sheet70:reset70');eq([3,3,3]);use('reset70');eq([0,0,0]);ok.equal(val().bank,balance);ok.equal(val().credit,credit);
 go('suggest');go('pick:0');go('okpick:0');go('tree');use('fire100');ok.equal(val().fire,30);
 L.route(10);go('suggest');go('pick:2');ok(B.innerHTML.includes('爆發會結束'));go('okpick:2');go('tree');use('plan100');
 ok.equal(val().fire,0);ok(val().auto);go('slots');go('slot:1');ok(B.innerHTML.includes('分市備料會關閉'));go('okslot:1');ok(!val().auto);
 ok.equal(JSON.stringify(val().slots),slots);use('exit');
 const titles=new Set(),points=snap();
 for(let lv=10;lv<=50;lv+=5){
   W.owner110.credit=Owner110.marks[lv-1];L.paint();titles.add(z.title121);
   ok.equal(z.crown121,lv>=30);ok.equal(snap(),points)
 }
 ok.equal(titles.size,9);
 L.home();so('r121');ok(d.innerHTML.includes('11 / 11'));ok(d.innerHTML.includes('香江茶王'));
 const all=new Set();
 for(let k=0;k<=10;k++){
   so('r121peek'+k);
   if(k!==W.owner110.style121)so('r121wear'+k);
   ok.equal(W.owner110.style121,k);all.add(z.title121)
 }
 ok.equal(all.size,11);
 D('mkWear(1)');L.paint();ok(!z.crown121);D('mkWear(0)');L.paint();ok(z.crown121);
 so('r121peek3');so('r121wear3');ok.equal(z.title121,'人氣店主');so('close');
 const code=A.exportSaveCode();ok(A.importSaveCode(code).ok);L.paint();
 ok.equal(W.owner110.style121,3);ok(W.owner110.chosen121);ok.equal(snap(),points);ok.equal(D('q'),cash);
 L.home();so('r121');so('r121auto');ok.equal(z.title121,'香江茶王');so('r121see');ok.equal(D('Ws'),'boss');
 ok(A.importSaveCode(fresh).ok);L.paint();ok.equal(z.title121,'街坊老闆');
 L.route(10);go('later');ok(!B.open);eq([0,0,0]);ok(W.owner110.chosen121);
 L.route(10);ok(!B.innerHTML.includes('今日想點樣打理間舖'));use('exit');
 console.log('OK · locked/skip, 3 first choices, upgrades, free reset, 3 slots, alert, premium credit, cooldown, auto, 11 boss looks, costume, persistence')
}

else if(mode110==='check'){
 const L=D('school110'),P=node('owner110'),use=k=>P.onclick({target:{closest:()=>({dataset:{school:k}})}})
 node('mk-skip').onclick();sim(2)
 ok(!W.eligible120());ok(!W.choose120(0));
 W.owner110.credit=Owner110.marks[34];L.paint();L.home();ok(P.innerHTML.includes('開店試業'));use('c120')
 ok(P.innerHTML.includes('上班族快餐'));use('c120go0');ok.equal(W.pilot120.run,0)
 L.home();use('c120');use('c120switch');use('c120reset');ok.equal(W.pilot120.run,-1);use('c120go1')
 ok.equal(W.pilot120.run,1)
 sim(12)
 const snap=JSON.stringify(W.pilot120)
 ok(A.importSaveCode(A.exportSaveCode()).ok);ok.equal(JSON.stringify(W.pilot120),snap)
 L.home();use('c120');use('c120branch');ok(node('mk-chain').open);node('mk-chain').close()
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
 if(process.env.AFK&&lv()>=25){
  const cash=money(),sales=crew.sold();run(1800)
  console.log('AFK30',Math.round(money()-cash),crew.sold()-sales)
  ok(money()>cash);ok(crew.sold()>sales);ok.equal(W.pilot120.paid,0);break
 }

 if(!shop().stars130)shopActions();
 if(i%20===0||lv()!==last){log();last=lv()}
 if(shop().activeSales>=135000||shop().stars130){
  let g=gate()
  if(shop().stars130&&!globalThis.starTime){globalThis.starTime=seconds;console.log('STAR',seconds,lv(),money());}
  if(g.ready){
   const before=C.summary(),d=Number(process.argv[4]||2),route=d===2?'fine':'ship';
   const code=A.exportSaveCode();
   if(process.env.SNAPSHOT)fs.writeFileSync(process.env.SNAPSHOT,code);
   console.log('OPEN',mode110,process.argv[3],globalThis.starTime,seconds,lv(),Math.round(money()),Math.round(shop().activeSales),d);
   if(process.env.FIVE){
    const firstDistrict=d;
const path=firstDistrict===2?[2,10,1,7]:[1,2,10,7]
let mins=seconds/60
for(let [idx,d] of path.entries()){
 let mode=d===2?'fine':d===1||d===7?'ship':'house'
 ok(W.plan(d).permitted)
 let wait=0
 if(idx>0){
   if(!W.plan(d).pool?.shares)ok(W.visit(0))
   while(!(W.plan(d).pool?.shares||W.plan(d).ready)&&wait<160){sim(60);wait++;mins++}
 }
 const g=W.plan(d),budget=g.pool?.shares;
 const money=()=>C.summary().shops.reduce((n,s)=>n+s.till,C.summary().hq)
 const before=money()
 console.log('OPEN AT',d,mins,'wait',wait,'payers',budget)
 ok(W.openNext(idx+1,0,mode,d,budget))
 ok(Math.abs(money()-before+g.fee)<.01)
 let t=0
 for(let r of R.filter(r=>r.unlocked)){ok(A.hireChef(r,true))}
 ok(D('q')>=1400)
 while(!shop().stars130&&t<110&&W.current===idx+1){
  for(let s of R.filter(a=>a.unlocked)) if(s.step<4&&D('q')>A.upgradeCost(s)+1000)A.upgradeStation(s,true)
  sim(60);t++;mins++
 }
 console.log('Star',d,mins,t,Math.round(shop().activeSales),C.summary().shops.map(s=>[s.name,s.stars,Math.floor(s.till)]),shop().best130)
 ok(shop().stars130>=1);ok(W.current===idx+1)
 ok(A.importSaveCode(A.exportSaveCode()).ok)
}
console.log('FIVE COMPLETE',mins)
    break
   }
   ok(!W.openNext(1,0,route,7));ok(!W.openNext(1,0,route,10));
   ok(W.openNext(1,0,route,d));ok(!W.openNext(1,0,route,d));ok.equal(W.current,1);ok.equal(W.region(1),d);
   let after=C.summary();
   ok(Math.abs(after.shops[0].till+after.hq+after.cash-before.cash-before.hq)<.01);
   ok(after.cash===5000&&after.shops[0].till>=500);
   ok(A.importSaveCode(A.exportSaveCode()).ok);
   ok.equal(W.region(1),d);ok.equal(shop().mode60,route);
   console.log('STORE',after.shops[1].name,status());
   for(let r of R.filter(a=>a.unlocked))if(money()>team.price()+500)A.hireChef(r,true)
   console.log('START',status());
   for(let t=0;t<12&&W.current;t++){sim(60);console.log('MIN',t+1,W.current,Math.round(money()),W.current?Math.round(shop().activeSales):0,shop().wins,shop().good130,shop().certified)}
   ok.equal(W.current,1);ok(W.visit(0));ok.equal(shop().stars130,1);ok(W.visit(1));ok.equal(W.region(1),d);ok(A.importSaveCode(A.exportSaveCode()).ok);console.log('SUCCESS')
   break
  }
 }
 run(15)
}
if(!process.env.AFK)ok.equal(W.current,process.env.FIVE?4:1,'Did not reach branch')
}
}catch(e){console.error(e.stack.split('\n').filter(s=>s.length<500).slice(0,12).join('\n'));process.exitCode=1}
