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
vm.runInThisContext(s,{displayErrors:false})}
let C=meowCompany,A=__proto3d,D=inspectGame,sim=t=>A.advance(t),status=()=>{let w=C.summary();return [w.current,Math.round(w.cash),w.shops.map(s=>[s.closed,s.staff,Math.round(s.receipts),s.servers,s.seats])]}
let ok=require('node:assert/strict'),W=D("mkWorld"),H=D('hands65'),shop=()=>W.here522(),R=A.stations;
// Exercise the actual order, staff, account, tutorial and route implementations.
// No browser rendering; the DOM, clock and WebGL renderer are test doubles.
const S=D('shift160'),B=D('boss140'),state=()=>S.state,N=()=>D('nn')
let clock=0
performance.now=()=>clock
const tick=t=>{clock+=t*1000;sim(t)}
const see=(name,seconds=30)=>{
 for(let k=0;k<Math.ceil(seconds*10)&&state()!==name;k++){
  if(!state())break
  tick(.1)
 }
 ok.equal(state(),name,node('line160').textContent+' → '+name)
}
const click=()=>node('act160').onclick(),leave=()=>node('leave140').onclick()
const ledger=[]
globalThis.pay=(t,value)=>ledger.push({t,value})
D('const bill160=mkWorld.record;mkWorld.record=(x,y,t)=>{const value=bill160(x,y,t);pay(t,value);return value}')
const hit=()=>node('fast160').onpointerdown({pointerId:1,button:0,preventDefault(){}})
const reset=()=>node('fast160').onpointerup()
const receipt=t=>ledger.filter(row=>row.t===t)
const check=()=>{
 D('captureTables()');ok(Number.isFinite(D('q')))
 if(B.mode)B.tick(.06)
}
const file=()=>{let value=A.exportSaveCode();ok(value.startsWith('MKCHAIN6.'));return value}
const load=save=>{const result=A.importSaveCode(save);ok(result.ok,JSON.stringify(result).slice(0,100));check()}
const run=()=>{D('mkCoach.refresh()');if(!state())node('begin160').onclick();see('choose');check()}
const act=new Set(['order','stove','choose','ready','bill','paid'])
const advance=goal=>{
 for(let k=0;k<420&&state()!==goal&&state();k++){
  if(act.has(state()))click()
  tick(.1);check()
 }
 ok.equal(state(),goal)
}
const warm=()=>{
 node('mk-skip').onclick()
 const x=D('sampleStory125()');x.time=Date.now()
 load('MKCHAIN6.'+Buffer.from(MKRules.pack(x)).toString('base64'))
 D('business60.close();Vt=false;Dr("overview");mkCoach.refresh()');ok(!node('join160').hidden);node('join160').onclick()
}
if(mode110==='offline'){
 let now=Date.now();Date.now=()=>now
 const away=t=>{W.pause();now+=t*1000;W.resume();return W.summary().lastAway}
 ok.equal(away(1800),0)
 node('mk-skip').onclick()
 tick(65);ok(ledger.length)
 const q=D('q'),sold=D('crew70.sold()'),count=ledger.length
 ok.equal(away(55),0)
 const earned=away(1800);ok(earned>0&&earned<=43.2)
 ok(Math.abs(q+earned-D('q'))<.001);ok.equal(sold,D('crew70.sold()'));ok.equal(ledger.length,count)
 const save=file();load(save);ok(Math.abs(q+earned-D('q'))<.001)
 console.log('first shop offline, 30 min',earned)
}else if(['tea','roast','handover','save'].includes(mode110)){
 warm()
 const food=mode110==='roast'?6:0
 for(let k=0;k<2400;k++){
  const t=S.guest
  if(state()==='order'&&t.items.includes(R[food])){S.hit(food);break}
  if((state()==='order'||state()==='choose')&&mode110==='save'){click();break}
  if(act.has(state()))click()
  S.tap();tick(.2)
  if(!state())ok(S.start())
 }
 if(mode110==='save'){
  advance(process.argv[4]||'carry')
  const q=D('q'),data=file();load(data);ok.equal(D('q'),q);ok.equal(state(),'')
  tick(75);check();ok(ledger.length);ok(W.save());console.log('reloaded',process.argv[4],ledger.length)
 }else{
  see('stove');const t=S.guest,j=S.main
  ok.equal(j.station.idx,food);ok(!node('mini160').hidden);ok.equal(j.cust,t)
  if(mode110==='handover'){
   S.mini();ok(H.brewing(j));tick(.3);ok(H.make(j,'cancel'));node('tea67').open=false;tick(.1);see('cook');see('ready')
  }else if(food===0){
   const brew=(op,x)=>H.make(j,op,x),plan=brew('start');ok(plan)
   tick(.95);brew('pull',.73);tick(.95);brew('pull',.73);brew('milk');
   tick(plan.zones[1][0]+plan.zones[1][1]);brew('stop');brew('aim');tick(.89);brew('tilt');tick(.8);
   ok(brew('finish').stars>=2);tick(.15);see('ready');ok(j.snap.hand67)
  }else{
   ok(H.bbq(j,'start'));tick(.35);ok(H.bbq(j,'cancel'));click();see('ready')
  }
  ok(!H.ready().includes(j));click();see('bill',80);click();see('paid')
  ok.equal(receipt(t).length,1);ok.equal(t.billItems.length,t.items.length);ok(S.cash.tip>0);check()
  console.log(mode110,S.cash)
 }
}else if(['timeout','exit','return'].includes(mode110)){
 run()
 advance(process.argv[4]||'order')
 const t=S.guest
 if(mode110==='timeout')tick(23)
 else if(mode110==='return'){const save=file();load(save)}
 else leave()
 ok.equal(state(),'');tick(85);check()
 ok(ledger.length>0);ok(D('q')>500)
 if(t&&mode110!=='return'){ok.equal(receipt(t).length,1);ok.equal(t.items.length,t.billItems.length);ok.equal(t.earned79.duty,0)}
 console.log(mode110,process.argv[4],ledger.length)
}else{
 run();const first=W.door[0],before=D('q')
 if(process.env.SC){tick(40);ok.equal(first,W.door[0]);ok.deepEqual(Object.keys(store).filter(k=>k.startsWith('mk.60.main.')),[])}
 ok.equal(D('cn.length'),3)
 S.hit(999);ok.equal(state(),'choose');click();ok(!W.door.includes(first))
 const t=S.guest;see('order');check()
 ok(t.wait160);ok(!D('In').some(j=>j.cust===t));ok.equal(receipt(t).length,0)
 click();see('stove');check();ok.equal(S.main.cust,t);ok(H.skip(S.main))
 click();const j=S.main;ok.equal(state(),'cook');const duration=j.snap.cookDur;const from=N()
 if(mode110==='hold')hit()
 for(let i=0;i<80&&state()==='cook';i++){if(mode110!=='hold'&&i%2===0){hit();reset()}tick(.1)}
 reset();ok(j.snap.tapCount>=3);ok(N()-from<duration);ok.equal(state(),'ready')
 for(let i=0;i<12;i++){hit();reset();tick(.1)}
 ok.equal(t.servedCount,0);ok.equal(state(),'ready');click();check()
 ok.equal(S.tool,'tray');ok(!H.ready().includes(j));ok.equal(receipt(t).length,0)
 see('bill');check();ok.equal(t.servedCount,1);ok.equal(receipt(t).length,0);ok.equal(D('q'),before)
 click();ok.equal(state(),'paid');check()
 ok(S.cash.paid>0&&S.cash.walk>0&&S.cash.added>0&&S.cash.tip>0)
 ok(Math.abs(S.cash.paid+before-D('q'))<.001)
 console.log('first table',S.cash,'taps',j.snap.tapCount)
 click();leave();tick(60);ok.equal(receipt(t).length,1);ok(W.save());ok(D('q')>before);ok(ledger.length>1)
 if(process.env.SC)ok.deepEqual(Object.keys(store).filter(k=>k.startsWith('mk.60.main.')||k.startsWith('mk.130.')),[])
 else load(file())
}
}catch(e){console.error(e.stack.split('\n').filter(s=>s.length<400).slice(0,14).join('\n'));process.exitCode=1}
