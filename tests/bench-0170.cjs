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
const S=D('shift160'), B=D('boss140'),Cw=D('crew70'),L=D('school110')
const stage=process.argv[4]||'early',style=process.argv[5]||'owner',duration=+(process.argv[6]||300)
const code=s=>'MKCHAIN6.'+Buffer.from(MKRules.pack(s)).toString('base64')
node('mk-skip').onclick()
if(stage!=='early'){
 const x=stage==='full'?JSON.parse(JSON.parse(Buffer.from(fs.readFileSync(process.env.FULL,'utf8').slice(9),'base64').toString()).body):D(({mid:'sampleStory121()',late:'trialStore130()',max:'sampleStory125()',expert:'sampleStory125()'})[stage]);x.time=Date.now()
 if(stage==='expert')x.shops[0].talent100.v=MK100.paired125(0,45)
 ok(A.importSaveCode(code(x)).ok)
}
D('business60.close();Vt=false;Dr("overview")')
let ms=0
performance.now=()=>ms
const bills=[],pays=[]
globalThis.onBill=(n,amt)=>bills.push([n.party,amt,n.waitT+(n.finishDelay||0),n.items.length,n.earned79?.duty||0])
D('const old160=mkWorld.record;mkWorld.record=(a,b,g)=>{const c=old160(a,b,g);onBill(g,c);return c}')
const bal=()=>D('q-(v.chefDebt||0)-(v.accrued3||0)'),cash=bal()
const base=D('crew70.sold()'),initial=L.level(), staff=Cw.team().length
const events={new:0,left:0,in:0,oversize:0}
globalThis.addHost=(k,n)=>events[k]+=n
D('mkHostEvent=((fn)=>(k,n)=>{fn(k,n);addHost(k,n)})(mkHostEvent)')
let taps=0,del=0,loops=0,lost=0,fail=0,enter=0,partial=0,pressed=0,until=0,prev='',last,track=null
const state=()=>S.state
const actions=['order','bill','stove','choose','ready','paid']
const remote=()=>{const s=D("In.find(j=>j.station&&j.type==='serve'&&Number.isFinite(mkTimeLeft(j.snap)))?.station");if(s&&D('Q0')(s))taps++}
const duties=['owner','mixed','plain','hold','easy']
const F=D('floor170'), types=['queue','rush','casual','special','cycle','seat','order','pan','tray','till','wipe'], order=[0,1,2,3,4,5];
let seq=0,peak=0,fullLog='',walkLog=0;
const pos=D('Rn.group.position')
if(process.env.SETUP)console.error(JSON.stringify({initial,ch:staff,p:D('v.serviceCount'),l:shop().talent100,period:W.period,ws:D('Ws'),cash,st:R.filter(s=>s.unlocked).map(s=>[s.x,s.idx]),v:W.current,he:D('He'),live:H.live(),trial:D('mkTutor.active()'),slot:window.mkSlot}))
seed=+(process.argv[3]||41)
if(types.includes(style)){ok(F.start());ok(F.engaged)}
for(let i=0;i<duration*5;i++){
 const age=i/5;
 if(duties.includes(style)&&age>=until){
  if(!state()){enter++;if(!S.start())fail++}
  if(state()!==prev){prev=state();pressed=i+(style==='easy'?5:2)}
  if(state()==='paid'&&last!==S.cash){last=S.cash;pays.push(last);loops++}
  if(actions.includes(state())&&i>=pressed){
   if(style==='mixed'&&state()==='paid'){D('Dr("overview")');until=age+44}
   else S.hit()
  }
  if(style==='hold'){
   if(!node('fast160').disabled&&i%6===0){node('fast160').onpointerup();node('fast160').onpointerdown({button:0,pointerId:1,preventDefault(){}});taps++}
  }else if(style==='easy'){if(state()==='cook'&&i%2===0&&S.tap())taps++}
  else if(style!=='plain'&&S.tap())taps++
 }else if(style==='tap')remote()
 else if(style==='drag'&&(i%3===0)){const j=H.ready()[0];if(j&&H.send(j))del++;else remote()}
 else if(style==='light'&&i%75<10)remote()
 else if(types.includes(style)){
  if(!F.engaged){ok(F.start());lost++}
  const t=F.job;
  if(i%(style==='casual'?60:5)===0&&F.line.length+(t?1:0)<(style==='casual'?1:3)){
   let k=types.indexOf(style)>=5?types.indexOf(style)-5:order[seq++%6]
   if(style==='special')k=[2,3,2,4][seq%4]
   if(style==='cycle')k=[0,1,4,5][seq%4]
   F.add(k)
  }
  if(i%5===0)F.render(age);
  if(style==='rush'&&F.tap()||style==='casual'&&i%60<7&&F.tap()||style==='special'&&F.tap())taps++
  const phase=t?.step+':'+F.line.map(x=>x.k);
  if(process.env.TRACE&&phase!==fullLog){fullLog=phase;console.error(age,phase,node('line170').textContent,F.stats.done,Math.round(pos.x*10),Math.round(pos.z*10))}
  peak=Math.max(peak,F.stats.streak)
 }
 const before=state();ms+=200
 sim(.2)
 if(before&&!state())lost++
 ok(Number.isFinite(bal()))
 if(state()&&process.env.TRACE&&track!==state()){track=state();console.error(age,state(),node('line160').textContent)}
 if(state()&&i%100===0)D('captureTables()')
}
const r=x=>Math.round(x*10)/10,mean=a=>a.reduce((s,b)=>s+b,0)/Math.max(1,a.length)
const net=bal()-cash
console.log(JSON.stringify({stage,style,seed:+process.argv[3],duration,net:r(net),per:r(net*60/duration),initial,final:L.level(),staff,stalls:R.filter(s=>s.unlocked).length,plates:Cw.sold()-base,lost,fail,enter,loops,walk:r(mean(pays.map(o=>o.walk))),avg:r(mean(pays.map(o=>o.seconds))),max:r(Math.max(0,...pays.map(o=>o.seconds))),taps,del,sales:bills.length,wait:r(mean(bills.map(v=>v[2]))),personal:r(pays.reduce((a,o)=>a+o.added,0)),...events,...F.stats,peak}))
}catch(e){console.error(e.stack.split('\n').filter(s=>s.length<500).slice(0,13).join('\n'));process.exitCode=1}
