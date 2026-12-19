const mode110=process.argv[2]||'queue'
const fs=require('fs'),vm=require('vm')
let seed=+(process.argv[3]||41);Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
let nodes={},store={},listen={}
function mock(){let a;const cl=new Set(),props={nodeType:1,width:390,height:844,style:{setProperty(){},removeProperty(){}},dataset:{},classList:{contains:k=>cl.has(k),toggle:(k,v)=>v?cl.add(k):cl.delete(k),add:k=>cl.add(k),remove:k=>cl.delete(k)},children:new Proxy([],{get(o,k){return o[k]??(o[k]=mock())}}),innerHTML:'',innerText:'',textContent:'',value:'',hidden:false,open:false,querySelectorAll:s=>s=='button'?[mock(),mock()]:s=='.mk-meter'?Array.from({length:20},mock):[],slots:{},querySelector:s=>props.slots[s]??=mock(),measureText:s=>({width:s.length*17}),getBoundingClientRect:()=>({top:0,left:0,right:390,bottom:844,width:390,height:844}),getContext:()=>mock(),cloneNode:mock,remove(){},click(){},then:undefined};a=new Proxy(function(){return a},{get(o,k){if(k===Symbol.toPrimitive)return ()=>0;return k in props?props[k]:a},set(o,k,v){props[k]=v;return true}});return a}
let node=k=>nodes[k]??=mock(),noop=()=>{},mode=['fuzz','pass'].includes(mode110)?'story':'story&school=free';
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
// node tests/commands-0190.cjs [queue|pass|fuzz|auto] 41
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
  const x=P.x,z=P.z,moving=F.engaged
  clock+=100;sim(.1)
  if(F.engaged){
   const d=Math.hypot(x-P.x,z-P.z)
   if(moving&&d>.00001){
    ok(d<.1*(4.65+.26*(D('mkEdge()')-4))*1.72+.001,'speed '+d)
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
const render=()=>F.render(clock/1000), head=node('next190')
if(['fuzz','pass'].includes(mode110)){
 node('mk-skip').onclick()
 const story=D('sampleStory125()');story.time=Date.now()
 ok(A.importSaveCode('MKCHAIN6.'+Buffer.from(MKRules.pack(story)).toString('base64')).ok)
 D('business60.close();Vt=false;Dr("overview")')
}
step(3);ok(F.engaged);ok.equal(D('Ws'),'overview')
if(mode110==='queue'){
 node('todo190').onclick();ok.equal(F.drawer,'jobs');ok(!node('keys170').hidden)
 node('todo190').onclick();ok.equal(F.drawer,'')
 wait(()=>{render();return head.job?.k===0||head.job?.k===1})
 head.onpointerdown();head.onclick();const first=F.job;ok(first)
 ok(F.add(5));ok(F.add(4));ok(F.add(3));ok(!F.add(2))
 const [wipe,bill,tray]=F.line
 step(1);render()
 const button=node('q170-3').querySelector('button')
 button.onpointerdown();clock+=430;button.onpointerup();button.onclick()
 ok.equal(F.job.id,first.id);ok.deepEqual(F.line.map(v=>v.id),[tray.id,wipe.id,bill.id])
 step();render()
 const x=node('q170-2').querySelector('button:last-child')
 x.onpointerdown();x.onclick();ok.deepEqual(F.line.map(v=>v.id),[tray.id,bill.id])
 ok.equal(F.job.id,first.id)
 press();step(4);ok(F.pace()>1);lift()
 wait(()=>F.job?.id!==first.id);ok(F.stats.done[first.k])
 step(280);ok(!F.job&&!F.line.length)
}else if(mode110==='pass'){
 let remote=0,assigned=0
 for(let i=0;i<800;i++){
  step()
  if(F.job)continue
  const plate=H.ready()[0];if(!plate)continue
  const g=plate.cust,prev=g.servedCount
  if(!F.add(0)&&!F.add(1)&&!F.add(5))continue
  if(!F.job){for(const a of F.line)F.cancel(a.id);continue}
  const before=F.job.id
  ok(H.send(plate)?.scheduled190);ok.equal(g.servedCount,prev);ok.equal(F.job.id,before)
  ok(F.trayBooked(plate));ok(!H.send(plate));ok(!H.ready().includes(plate))
  const cooking=jobs.find(j=>j.station&&D('K0')(j.station)?.task===j&&!F.held(j))
  if(cooking&&D('Q0')(cooking.station)){remote++;ok.equal(F.job.id,before)}
  let last='';wait(()=>{const s=[state(),F.line.map(t=>t.k),node('line170').textContent,jobs.includes(plate)].join(' ');if(process.env.TRACE&&s!==last){console.log(clock,s);last=s}return state()==='carry'})
  const id=F.job.id
  ok(F.picked(plate));F.cancel(id);ok.equal(F.job.id,id);ok.equal(F.job.j,plate)
  ok(!H.send(plate));wait(()=>!F.job)
  ok(g.servedCount>prev);ok(!jobs.includes(plate))
  assigned++
  if(assigned>=6&&remote)break
 }
 console.log({assigned,remote});ok(assigned>=3);ok(remote>0)
}else if(['fuzz','pass'].includes(mode110)){
 let r=1729;const rnd=()=>((r=(Math.imul(r,1664525)+1013904223)>>>0)/4294967296)
 for(let i=0;i<1800;i++){
  step();render()
  if(i%3===0){
   const a=F.line.at(-1),t=rnd()
   if(t<.1&&a)F.promote(a.id)
   else if(t<.18&&F.job)F.cancel(F.job.id)
   else if(t<.29&&a)F.cancel(a.id)
   else if(t<.48&&H.ready().length)H.send(H.ready()[0])
   else if(t<.63&&head.job){head.onpointerdown();head.onclick()}
   else add(Math.floor(6*rnd()))
  }
  if(i%2===0)F.tap()
  const all=F.line.concat(F.job||[])
  ok(all.length<=4);ok.equal(new Set(all.map(v=>v.id)).size,all.length)
  ok(!F.line.some(a=>a.ticket&&D('$e').some(w=>w.task===a.ticket||w.task?.side===a.ticket)))
 }
 step(320);ok(F.stats.done.every(v=>v>0));ok(!F.job&&!F.line.length);ok(receipts.size>30)
}else if(mode110==='auto'){
 const balance=q();step(1200);ok(q()>balance);ok.deepEqual(F.stats.done,[0,0,0,0,0,0])
}else throw Error(mode110)
if(!['fuzz','pass'].includes(mode110)){ok(W.save());ok.deepEqual(Object.keys(store).filter(k=>/^mk\.(60|130)/.test(k)),[])}
ok(F.engaged)
console.log('pass',mode110,receipts.size,JSON.stringify(F.stats))
}catch(e){console.error(e.stack.split('\n').filter(s=>s.length<500).slice(0,13).join('\n'));process.exitCode=1}
