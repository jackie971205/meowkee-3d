const mode110=process.argv[2]||'guide'
const fs=require('fs'),vm=require('vm')
let seed=+(process.argv[3]||41);Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
let nodes={},store={},listen={}
function mock(){let a;const cl=new Set(),props={nodeType:1,width:390,height:844,style:{setProperty(){},removeProperty(){}},dataset:{},classList:{contains:k=>cl.has(k),toggle:(k,v)=>v?cl.add(k):cl.delete(k),add:k=>cl.add(k),remove:k=>cl.delete(k)},children:new Proxy([],{get(o,k){return o[k]??(o[k]=mock())}}),innerHTML:'',innerText:'',textContent:'',value:'',hidden:false,open:false,querySelectorAll:s=>s=='button'?[mock(),mock()]:s=='.mk-meter'?Array.from({length:20},mock):[],querySelector:s=>node(s),measureText:s=>({width:s.length*17}),getBoundingClientRect:()=>({top:0,left:0,right:390,bottom:844,width:390,height:844}),getContext:()=>mock(),cloneNode:mock,remove(){},click(){},then:undefined};a=new Proxy(function(){return a},{get(o,k){if(k===Symbol.toPrimitive)return ()=>0;return k in props?props[k]:a},set(o,k,v){props[k]=v;return true}});return a}
let node=k=>nodes[k]??=mock(),noop=()=>{},mode=process.env.SC||'story';
Object.assign(globalThis,{window:globalThis,self:globalThis,document:{hidden:false,addEventListener:noop,removeEventListener:noop,body:mock(),head:mock(),documentElement:mock(),getElementById:node,createElement:()=>{let n=mock();n.showModal=()=>n.open=true;n.close=()=>n.open=false;Object.defineProperty;const o=new Proxy(n,{set(a,k,v){if(k==="id")nodes[v]=o;a[k]=v;return true}});return o},createElementNS:mock,querySelectorAll:()=>[],querySelector:s=>s.includes('.show')?null:node(s.replace(/^#/,''))},innerWidth:390,innerHeight:844,devicePixelRatio:1,requestAnimationFrame:noop,cancelAnimationFrame:noop,matchMedia:()=>({matches:false,addEventListener:noop}),getComputedStyle:mock,location:new URL('https://localhost/?play='+mode),addEventListener:(k,f)=>(listen[k]??=[]).push(f),removeEventListener:noop,Image:class{},ResizeObserver:class{observe(){}},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},setInterval:noop,setTimeout:noop,mock,node})
let h=fs.readFileSync('index.html',"utf8").replace(/<script src="\.\/([\w.-]+)"><\/script>/g,(_,p)=>'<script>'+fs.readFileSync(p,'utf8')+'</script>')
try{for(let [,s] of [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].slice(0,4)){
s=s.replace('Mn=new il({antialias:!0,powerPreference:"high-performance"})','Mn=mock()').replace('Er();init3();bootChain();','globalThis.inspectGame=x=>eval(x);Er();init3();bootChain();')
s=s.replace("const p=pos.set(x,y,z).project(Xt);","const p={x:x/12,y:-z/10,z:0};").replace("const followTags=mkLabels();","const followTags=globalThis.testLabels=mkLabels();").replace("tags.set(g,b);layer.append(b);","tags.set(g,b);globalThis.testTags=tags;layer.append(b);")
s=s.replace("layer.addEventListener('click',chooseSite,true);","layer.addEventListener('click',chooseSite,true);globalThis.handUI={plates,rings,note,dropSites,tags,chooseSite,outside,reset,active:()=>touch};")
vm.runInThisContext(s,{displayErrors:false})}
let C=meowCompany,A=__proto3d,D=inspectGame,sim=t=>A.advance(t),status=()=>{let w=C.summary();return [w.current,Math.round(w.cash),w.shops.map(s=>[s.closed,s.staff,Math.round(s.receipts),s.servers,s.seats])]}
let ok=require('node:assert/strict'),W=D("mkWorld"),H=D('hands65'),shop=()=>W.here522(),R=A.stations;
// Drive actual game logic and scene updates, without WebGL or real audio.
// node tests/free-0170.cjs all 41
// node tests/free-0170.cjs [cancel|reload] 41 [greet|lead|write|cook|carry|pay|wipe]
// SC='story&school=free' node tests/free-0170.cjs preview 41
const F=D('floor170'),B=D('boss140'),state=()=>F.job?.step;
let clock=0
performance.now=()=>clock
const receipts=new Map(),jobs=D('In'),P=D('Rn.group.position')
globalThis.on170=(g,value)=>{
 ok(Number.isFinite(value));if(!g?.table)return
 ok(!receipts.has(g),'double charge')
 ok.equal(g.items.length,g.billItems.length)
 ok(g.billItems.every(r=>r.price>0))
 ok.deepEqual(g.items.map(s=>s.idx).sort(),g.billItems.map(r=>r.idx).sort())
 ok.equal(g.earned79.duty,F.tip(g))
 receipts.set(g,value)
}
D('const bill170=mkWorld.record;mkWorld.record=(x,y,t)=>{const value=bill170(x,y,t);on170(t,value);return value}')
function step(n=1){
 for(let k=0;k<n;k++){
  const x=P.x,z=P.z
  clock+=100;sim(.1)
  if(F.engaged){
   const d=Math.hypot(x-P.x,z-P.z)
   if(d>.00001){
    ok(d<.52,'speed '+d)
    ok(D('mkWalkMap').free(x,z,P.x,P.z),'path clipped')
   }
   B.tick(.09);ok(D('Rn.group.visible'));ok.equal(B.mode,'')
  }
  ok(Number.isFinite(D('q')))
  D('captureTables()')
 }
}
const wait=(predicate,n=300)=>{
 for(let i=0;i<n&&!predicate();i++)step()
 ok(predicate(),node('line170').textContent+' '+state())
}
const save=()=>A.exportSaveCode()
const add=k=>node('job170-'+k).onclick()
const press=()=>node('fire170').onpointerdown({button:0,pointerId:4,preventDefault(){}})
const lift=()=>node('fire170').onpointerup()
const q=()=>D('q')
const n=mode110
if(n==='preview'){
 ok(F.engaged);ok.equal(D('Ws'),'overview')
 for(let i=0;i<36;i++){add(i%6);step(18)}
 ok(F.stats.done.every(v=>v>0))
 ok(receipts.size>0);ok(W.save());ok.deepEqual(Object.keys(store).filter(k=>/^mk\.(60|130)/.test(k)),[])
 console.log('preview',F.stats)
}else{
 ok(!F.available())
 node('mk-skip').onclick();D('business60.close();Vt=false;Dr("overview")')
 if(n==='workers'||n==='fuzz'){
  const story=D('sampleStory125()');story.time=Date.now()
  ok(A.importSaveCode('MKCHAIN6.'+Buffer.from(MKRules.pack(story)).toString('base64')).ok)
  D('business60.close();Vt=false;Dr("overview")')
 }
 ok(H.open170());ok(F.engaged);ok(H.onFloor170())
 if(n==='workers'){
  let stole=0,paired=0,clear=0
  for(let i=0;i<1200;i++){
   step()
   if(F.job)continue
   const row=D('$e').find(w=>w.state==='walk'&&!w.tray.visible&&['clear','serve'].includes(w.task?.type)&&!H.skip(w.task))
   if(!row)continue
   const j=row.task,other=j.side
   if(j.type==='clear'){ok(F.add(5,null,j.table));clear++}
   else{
    if(!F.add(3,j.cust))continue
    if(F.job?.jobs.includes(j)){
     stole++;if(other){paired++;ok(F.job.jobs.includes(other)||D('In').includes(other))}
    }
   }
   if(F.job&&i%2===0)F.cancel(F.job.id)
  }
  F.stop();step(300);ok(stole&&clear&&paired);console.log({stole,paired,clear,bills:receipts.size})
 }else if(n==='fuzz'){
  const rng=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
  let segments=0
  for(let i=0;i<1900;i++){
   if(!F.engaged)ok(F.start())
   if(i%4===0){if(rng()<.16&&F.job)F.cancel(F.job.id);else add(Math.floor(6*rng()))}
   if(i%3===0)F.tap()
   if(i%179===175){F.stop();step(4);segments++}
   ok(F.line.length+Number(!!F.job)<=4)
   step()
  }
  F.stop();step(400);ok(receipts.size>60);console.log({segments,bills:receipts.size})
 }else if(n==='idle'){
  step(950);ok(!F.engaged);ok(receipts.size&&q()>500)
  ok(F.start());F.ground({x:0,z:-2});step(20);ok(P.z<0)
  const motion=(type,code)=>listen[type].forEach(f=>f({type,code,preventDefault(){},stopImmediatePropagation(){},target:{}}))
  const start=P.z;motion('keydown','ArrowDown');step(5);motion('keyup','ArrowDown');ok(P.z>start)
  const last=P.z;step(2);ok.equal(P.z,last)
  D('Dr("kitchen")');ok(!F.engaged);ok(!F.job);step(300);console.log('Idle and view change clear ownership')
 }else if(n==='queue'){
  ok(add(4));ok(add(5));ok(add(3));ok(add(2));ok(!add(1))
  step();const last=F.line.at(-1)
  node('q170-3').querySelector('button').onclick();ok.equal(F.line[0]?.id,last.id)
  F.cancel(last.id);ok.equal(F.line.length,3)
  for(const a of F.line)F.cancel(a.id);ok(!F.line.length)
  for(let i=0;i<32;i++){press();lift()}
  ok(!F.job);ok(!D("business60.hold"));ok(!D("Zi"));ok(F.engaged)
  ok(add(5));ok(add(1));step(100);ok(F.stats.done[1]>0);F.stop();step(300)
  console.log('4 slots, promotion, cancel, skip unavailable, no pop-up')
 }else{
  const before=q(),target=process.argv[4]||'end'
  for(let i=0;i<4;i++)ok(add(i))
  ok(!add(4))
  let g,plate,fastAt,boost=0
  const props=new Set()
  for(let i=0;i<550;i++){
   if(F.job?.g&&!g)g=F.job.g
   if(F.tool)props.add(F.tool)
   if(state()===target)break
   if(state()==='cook'){
    if(!plate){plate=F.job.j;fastAt=clock;ok(F.held(plate));ok(!H.ready().includes(plate));press()}
    if(n==='repeat'&&i%2===0){lift();press()}
   }else if(plate&&!boost&&plate.snap.cooked){
    lift();boost=clock-fastAt;ok(plate.snap.tapCount>=3);ok(boost/1000<plate.snap.cookDur)
   }
   if(state()==='carry'){
    if(n==='blur')listen.blur.forEach(f=>f());
    ok(F.picked(F.job.j));ok(!H.ready().includes(F.job.j))
   }
   if(F.stats.done[1]&&![F.job,...F.line].some(t=>t?.k===4)&&!F.stats.done[4])add(4)
   if(F.stats.done[2]&&![F.job,...F.line].some(t=>t?.k===5)&&!F.stats.done[5])add(5)
   if(F.stats.done.every(Boolean))break
   step()
  }
  if(n==='cancel'||n==='reload'){
   ok.equal(state(),target)
   const ticket=F.job,who=ticket.g||g,bills=receipts.size
   if(n==='cancel'){
    F.cancel(ticket.id);F.stop();step(850)
    ok(receipts.has(who));ok.equal(who.items.length,who.billItems.length)
   }else{
    const cash=q(),code=save();ok(code.startsWith('MKCHAIN6.'));ok(A.importSaveCode(code).ok)
    ok.equal(q(),cash);ok(!F.engaged);ok(!F.job);step(850);ok(receipts.size>bills)
    if(target!=='wipe'&&g.pct170)ok([...receipts.keys()].some(t=>t.earned79.duty>0),'earned tips survive a reload')
   }
   ok(D('!In.some(j=>j.snap?.crew70==="owner"&&!j.snap.cooked)'));ok(!D('Xs.some(g=>g.wait170!==undefined)'))
   ok(receipts.size>1);console.log(n,target,receipts.size)
  }else{
   ok.deepEqual(F.stats.done,[1,1,1,1,1,1]);ok(receipts.has(g))
   ok(F.stats.earned>0);ok(F.stats.walked>0);ok.equal(g.table.state,'free')
   ok.deepEqual([...props].sort(),['coin','cook','pad','tray','wipe'])
   ok(F.stats.streak>1);ok.equal(F.stats.handed,0)
   ok(q()>before);const till=q();F.cancel(0);ok.equal(till,q())
   console.log('six jobs',F.stats,'taps',plate.snap.tapCount,'ms',boost,'bill',receipts.get(g))
   step(135);ok.equal(F.stats.streak,0);node('auto170').onclick();ok(!F.engaged);step(550);ok(receipts.size>1)
  }
 }
}
}catch(e){console.error(e.stack.split('\n').filter(s=>s.length<500).slice(0,13).join('\n'));process.exitCode=1}
