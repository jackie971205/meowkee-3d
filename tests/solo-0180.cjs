const mode110=process.argv[2]||'guide'
const fs=require('fs'),vm=require('vm')
let seed=+(process.argv[3]||41);Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
let nodes={},store={}
function mock(){let a;const cl=new Set(),props={nodeType:1,width:390,height:844,style:{setProperty(){},removeProperty(){}},dataset:{},classList:{contains:k=>cl.has(k),toggle:(k,v)=>v?cl.add(k):cl.delete(k),add:k=>cl.add(k),remove:k=>cl.delete(k)},children:new Proxy([],{get(o,k){return o[k]??(o[k]=mock())}}),innerHTML:'',innerText:'',textContent:'',value:'',hidden:false,open:false,querySelectorAll:s=>s=='button'?[mock(),mock()]:s=='.mk-meter'?Array.from({length:20},mock):[],querySelector:s=>node(s),measureText:s=>({width:s.length*17}),getBoundingClientRect:()=>({top:0,left:0,right:390,bottom:844,width:390,height:844}),getContext:()=>mock(),cloneNode:mock,remove(){},click(){},then:undefined};a=new Proxy(function(){return a},{get(o,k){if(k===Symbol.toPrimitive)return ()=>0;return k in props?props[k]:a},set(o,k,v){props[k]=v;return true}});return a}
let node=k=>nodes[k]??=mock(),noop=()=>{},mode=process.env.SC||(mode110==='demo'?'story&school=solo':'story');
Object.assign(globalThis,{window:globalThis,self:globalThis,document:{hidden:false,addEventListener:noop,removeEventListener:noop,body:mock(),head:mock(),documentElement:mock(),getElementById:node,createElement:()=>{let n=mock();n.showModal=()=>n.open=true;n.close=()=>n.open=false;Object.defineProperty;const o=new Proxy(n,{set(a,k,v){if(k==="id")nodes[v]=o;a[k]=v;return true}});return o},createElementNS:mock,querySelectorAll:()=>[],querySelector:s=>s.includes('.show')?null:node(s.replace(/^#/,''))},innerWidth:390,innerHeight:844,devicePixelRatio:1,requestAnimationFrame:noop,cancelAnimationFrame:noop,matchMedia:()=>({matches:false,addEventListener:noop}),getComputedStyle:mock,location:new URL('https://localhost/?play='+mode),addEventListener:noop,removeEventListener:noop,Image:class{},ResizeObserver:class{observe(){}},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},setInterval:noop,setTimeout:noop,mock,node})
let h=fs.readFileSync('index.html',"utf8").replace(/<script src="\.\/([\w.-]+)"><\/script>/g,(_,p)=>'<script>'+fs.readFileSync(p,'utf8')+'</script>')
try{for(let [,s] of [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].slice(0,4)){
s=s.replace('Mn=new il({antialias:!0,powerPreference:"high-performance"})','Mn=mock()').replace('Er();init3();bootChain();','globalThis.inspectGame=x=>eval(x);Er();init3();bootChain();')
s=s.replace("const p=pos.set(x,y,z).project(Xt);","const p={x:x/12,y:-z/10,z:0};").replace("const followTags=mkLabels();","const followTags=globalThis.testLabels=mkLabels();").replace("tags.set(g,b);layer.append(b);","tags.set(g,b);globalThis.testTags=tags;layer.append(b);")
s=s.replace("layer.addEventListener('click',chooseSite,true);","layer.addEventListener('click',chooseSite,true);globalThis.handUI={plates,rings,note,dropSites,tags,chooseSite,outside,reset,active:()=>touch};")
vm.runInThisContext(s,{displayErrors:false})}
let C=meowCompany,A=__proto3d,D=inspectGame,sim=t=>A.advance(t),status=()=>{let w=C.summary();return [w.current,Math.round(w.cash),w.shops.map(s=>[s.closed,s.staff,Math.round(s.receipts),s.servers,s.seats])]}
let ok=require('node:assert/strict'),W=D("mkWorld"),H=D('hands65'),shop=()=>W.here522(),R=A.stations;
const F=D('floor170'),B=D('boss140'),jobs=D('In'),xs=D('Xs'),cash=()=>D('q'),key=()=>node('go180').dataset.step,press=()=>node('go180').onclick()
let clock=1000;performance.now=()=>clock
function tick(n=1){for(let i=0;i<n;i++){clock+=100;sim(.1);B.tick(.09)}}
function wait(f,n=200){while(!f()&&n-->0)tick();if(!f()){state();throw Error('timeout '+String(f))}}
function state(){console.log([clock,key(),node('voice180').textContent,node('go180').textContent,F.job?.step,F.engaged,D('$e.length'),W.door.length,D('Xs.map(g=>[g.state,g.wait170,g.firstTea,g.items.length,g.servedCount])'),D('In.map(j=>[j.type,j.snap?.crew70,j.snap?.cooked])'),cash(),D('school110.level()')])}
const tea=()=>F.job?.j

const steps=[],counts=()=>D('[Xs.filter(g=>g.state!=="leave").length,In.filter(j=>j.type==="serve").length,In.filter(j=>j.type==="serve"&&j.snap?.cooked).length,re[0].sold,cn.filter(t=>t.state==="dirty").length,$e.length,crew70.team().length]');
const strict=mode110==='stall',reload=mode110==='reload';
function restore(){
 const amount=cash(),code=A.exportSaveCode();
 ok(code.startsWith('MKCHAIN6.'),code.slice(0,28));
 let res=A.importSaveCode(code);ok(res.ok,res.why);
 ok.equal(cash(),amount);tick(5);
}
function freeze(k){
 wait(()=>key()===k);const snap=counts(),bal=cash();
 if(strict){
  for(let i=0;i<6;i++)if(!(k==='lead'&&i===0)&&k!==String(i))ok(!F.add(i),'skipped '+k+' to '+i);
  tick(1030);
  ok.equal(key(),k);ok.equal(cash(),bal);ok.deepEqual(counts(),snap)
 }
 if(reload&&k!=='lead'){restore();wait(()=>key()===k);ok.deepEqual(counts(),snap)}
 ok.equal(D('wr()'),0);ok.equal(D('mkHall.userData.host100?.group.visible??false'),false);
 ok.equal(D('f0.filter(x=>x.group.visible).length'),0);steps.push([k,clock,node('go180').textContent,Number(cash().toFixed(2))]);press();tick(2)
}
function playCup(){
 wait(()=>H.brewing());const j=tea();
 const timers=new Map,old=globalThis.setTimeout;
 const btn=node('.go67');
 globalThis.setTimeout=(fn,n)=>timers.set(n,fn);
 function hold(nt){const e={pointerId:1,preventDefault(){},stopPropagation(){},button:0};btn.onpointerdown(e);tick(nt);btn.onpointerup(e);tick(3)}
 try{
  for(const i of [9,9,7,8])hold(i);
  ok(!j.snap.cooked);tick(7);ok(timers.has(670),'real final pour');timers.get(670)();
  ok(j.snap.cooked);tick(13);timers.get(1250)();ok(!node('tea67').open)
 }finally{globalThis.setTimeout=old}
}
tick(3);
ok(D('guide180()'));ok(F.engaged);ok.deepEqual(counts(),[0,0,0,0,0,0,0]);ok.equal(W.door.length,1);ok.equal(W.door[0].n,1);
freeze('0');wait(()=>F.job?.step==='ask180');ok.equal(D('Xs.length'),0);ok(node('go180').disabled);
freeze('lead');freeze('1');wait(()=>key()==='2');
ok.deepEqual(counts(),[1,1,0,0,0,0,0]);ok.deepEqual(D('Xs[0].items.map(s=>s.idx)'),[0]);ok(!D('Q0(re[0])'));
freeze('2');wait(()=>H.brewing());
if(strict||reload){
 const j=tea();tick(600);ok(H.brewing(j));ok(!j.snap.cooked);
 node('.back67').onclick();tick(4);ok(!j.snap.cooked);ok.equal(key(),'2');ok.equal(cash(),500);
 press();tick(3);wait(()=>H.brewing());ok.equal(tea(),j)
}
if(reload){restore();wait(()=>key()==='2');press();tick(3)}
playCup();freeze('3');wait(()=>F.job?.step==='carry');
ok.match(node('voice180').textContent,/送緊奶茶/);ok.equal(cash(),500);
freeze('4');wait(()=>key()==='5');ok(cash()>500);const first=cash();
freeze('5');wait(()=>!D('guide180()'));ok.equal(first,cash());ok.equal(D('cn.filter(t=>t.state==="free").length'),3);ok.equal(D('crew70.sold()'),1);
if(mode110==='next'){
 const b=node('next190');
 function quick(k){
  wait(()=>{F.render(clock/1000);return b.job?.k===k});
  b.onpointerdown();b.onclick();tick();
 }
 quick(0);wait(()=>F.answer());node('lead180').onclick()
 quick(1);quick(2)
 wait(()=>F.job?.step==='stove')
 const boost=node('fire170')
 boost.onpointerdown({button:0,pointerId:2,preventDefault(){}})
 wait(()=>F.job?.step==='cook')
 wait(()=>F.job?.j?.snap.tapCount>0)
 boost.onpointerup()
 const plate=F.job.j;quick(3)
 ok(F.trayBooked(plate));ok.equal(F.line[0].ticket,plate)
 const id=F.job.id
 while(F.job?.id===id){F.tap();tick(2)}
 wait(()=>F.job?.step==='carry')
 ok.equal(F.job.j,plate)
 const del=F.job.id;F.cancel(del);ok.equal(F.job.id,del)
 wait(()=>!F.job);ok.equal(cash(),first);wait(()=>plate.cust.timer<=0)
 quick(4);wait(()=>cash()>first);const second=cash()
 quick(5);wait(()=>!F.job)
 ok.deepEqual(F.stats.done,[2,2,2,2,2,2]);tick(90);ok.equal(cash(),second)
 console.log('two tables paid once each',first,second)
}

function checkHud(c,f){
 D('mkFlow.paint(true)');const h=node('mk-flow').innerHTML;
 ok.equal(h.includes('廚師 0 人'),!c);ok.equal(h.includes('樓面 0 人'),!f);
 ok(!D("mkFlow.panel(()=>24)").includes('undefined'))
}
checkHud(false,false);
console.log('first',JSON.stringify(steps),F.stats)
if(mode110==='demo'){
 ok(D('soloDemo180'));ok(W.save());ok.equal(Object.keys(store).length,0);
}
if(strict||reload){
 tick(1050);ok.equal(cash(),first);ok.equal(counts()[0],0);
 ok.equal(C.summary().shops[0].profile.net,0);
}
const act=(k)=>{ok(F.add(k),'job '+k);tick(1);wait(()=>!F.job&&!F.line.length)}
function away(){
 const old=Date.now;W.pause();Date.now=()=>W.time+3600000;
 try{W.resume()}finally{Date.now=old}
 tick(4)
}
if(mode110==='floorOnly'){
 W.owner110.credit=63;D('school110.paint()');
 A.upgradeAction("hire");tick(1);ok.equal(D('$e.length'),1);checkHud(false,true);
 wait(()=>jobs.some(j=>j.type==='serve'));tick(400);
 ok(!jobs.some(j=>j.type==='serve'&&j.snap?.cooked));ok.equal(counts()[3],1);
 ok(F.add(2));wait(()=>F.job?.step==='cook');wait(()=>F.job.j.snap.progress>.55);
 F.tap();F.cancel(F.job.id);tick(40);
 ok(!jobs.some(j=>j.type==='serve'&&j.snap?.cooked));act(2);wait(()=>D('crew70.sold()')>1);
 console.log('only runner, owner cancels and resumes',counts());
}
if(mode110==='away'){
 away();ok.equal(cash(),first);ok.equal(D('crew70.sold()'),1);
 W.owner110.credit=63;A.hireChef(R[0],true);tick(3);const minus=cash();
 away();ok(Math.abs(cash()-minus)<2);ok.equal(D('crew70.sold()'),1);ok.equal(D('wr()'),0);
 A.upgradeAction('hire');tick(4);ok.equal(D('wr()'),1);
 const old=cash();away();ok(cash()>old);ok.equal(D('wr()'),1);ok(!D('guide180()'));console.log('1 hour away solo $0, chef-only $0, both',cash()-old)
}


if(['debug','stall','run'].includes(mode110)){
 for(let a=2;a<=11;a++){
  wait(()=>W.door.length>0,500);
  ok(F.add(0));wait(()=>F.answer());ok(!counts()[0]);act(0);
  if(a===2&&strict){tick(130);ok(!jobs.some(j=>j.type==='serve'))}
  act(1);
  if(a===2&&strict){tick(1030);ok(!jobs.find(j=>j.type==='serve').snap?.cooked)}
  let t=0;
  while(jobs.some(j=>j.type==='serve')&&t++<20){
   if(!jobs.some(j=>j.type==='serve'&&j.snap?.cooked)){
    if(D('crew70.team().length'))wait(()=>jobs.some(j=>j.type==='serve'&&j.snap?.cooked));
    else{
     ok(F.add(2));wait(()=>F.job?.step==='cook');let count=0;while(F.job&&count<100){F.tap();tick(2);count++}ok(count<100);ok(jobs.find(j=>j.type==='serve').snap.tapCount)
    }
   }
   act(3)
  }
  if(a===2&&strict){tick(1030);ok.equal(cash(),first)}
  act(4);act(5);
  const lvl=D('school110.level()');
  if(lvl>=3&&!D('crew70.team().length')){A.hireChef(R[0],true);ok.equal(D('crew70.team().length'),1);ok.equal(D('$e.length'),0);checkHud(true,false);tick(160);ok(!counts()[0])}
  if(lvl>=4&&cash()>D('zo()')){
   A.upgradeAction("hire");tick(1);ok.equal(D('$e.length'),1);break
  }
 }
 if(mode110==='debug')state();
 ok.equal(D('$e.length'),1);ok.equal(D("crew70.team().length"),1);
 ok(F.engaged);checkHud(true,true);
 const before=cash(),sold=D('crew70.sold()');tick(1800);
 const status=C.summary().shops[0];ok(cash()>before,'auto net');ok(D('crew70.sold()')>sold);ok(Number.isFinite(cash()));
 console.log('fully staffed over 180s',Math.round((cash()-before)*100)/100,'portions',D('crew70.sold()')-sold,'forecast',status.profile.net, 'staff',status.staff,status.servers,'paid',shop().raw.P.serviceCount)
 ok(W.save());ok(status.profile.net>0);
}
console.log('pass',mode110)
}catch(e){console.error(e.stack.split('\n').filter(s=>s.length<500).slice(0,13).join('\n'));process.exitCode=1}
