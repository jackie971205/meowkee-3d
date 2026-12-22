// SC='story&lang=tw' node tests/solo-0180.cjs first300 41
// node tests/solo-0180.cjs cover290    or    SLOW=1 BREW=1 node tests/solo-0180.cjs welcome290 41
// node tests/solo-0180.cjs scene200 41 (or world200, shop200, service200, quiet200, runner210, chef210, jobs200, hold210)
// Real game + camera + pointer handlers; the DOM, audio and renderer are stubs.
const mode110=process.argv[2]||'guide'
const fs=require('fs'),vm=require('vm')
let seed=+(process.argv[3]||41);Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
let nodes={},store={}
function mock(){let a;const cl=new Set(),props={nodeType:1,width:390,height:844,style:{setProperty(){},removeProperty(){}},dataset:{},classList:{contains:k=>cl.has(k),toggle:(k,v)=>v?cl.add(k):cl.delete(k),add:k=>cl.add(k),remove:k=>cl.delete(k)},children:new Proxy([],{get(o,k){return o[k]??(o[k]=mock())}}),innerHTML:'',innerText:'',textContent:'',value:'',hidden:false,open:false,querySelectorAll:s=>s=='button'?[mock(),mock()]:s=='.mk-meter'?Array.from({length:20},mock):[],querySelector:s=>node(s),measureText:s=>({width:s.length*17}),getBoundingClientRect:()=>({top:0,left:0,right:390,bottom:844,width:390,height:844}),getContext:()=>mock(),cloneNode:mock,remove(){},click(){},then:undefined};a=new Proxy(function(){return a},{get(o,k){if(k===Symbol.toPrimitive)return ()=>0;return k in props?props[k]:a},set(o,k,v){props[k]=v;return true}});return a}
let node=k=>nodes[k]??=mock(),noop=()=>{},mode=mode110==='career260'?'story&school=career&stage=120':mode110==='bun260'?'story&school=bun':mode110==='pace260'?'story&school=walk':mode110==='hire250'?'story&school=hire':process.env.SC||(mode110==='demo'?'story&school=solo':'story');
Object.assign(globalThis,{window:globalThis,self:globalThis,document:{hidden:false,addEventListener:noop,removeEventListener:noop,body:mock(),head:mock(),documentElement:mock(),getElementById:node,createElement:()=>{let n=mock();n.showModal=()=>n.open=true;n.close=()=>n.open=false;Object.defineProperty;const o=new Proxy(n,{set(a,k,v){if(k==="id")nodes[v]=o;a[k]=v;return true}});return o},createElementNS:mock,querySelectorAll:()=>[],querySelector:s=>s.includes('.show')?null:node(s.replace(/^#/,''))},innerWidth:390,innerHeight:844,devicePixelRatio:1,requestAnimationFrame:noop,cancelAnimationFrame:noop,matchMedia:()=>({matches:false,addEventListener:noop}),getComputedStyle:mock,location:new URL('https://localhost/?play='+mode),addEventListener:noop,removeEventListener:noop,Image:class{},ResizeObserver:class{observe(){}},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},setInterval:(fn,ms)=>{if(ms===5000&&String(fn).includes('rushUntil'))globalThis.rushCheck201=fn},setTimeout:noop,mock,node})
let h=fs.readFileSync('index.html',"utf8").replace(/<script src="\.\/([\w.-]+)"><\/script>/g,(_,p)=>'<script>'+fs.readFileSync(p,'utf8')+'</script>')
try{for(let [,s] of [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].slice(0,4)){
s=s.replace('Mn=new il({antialias:!0,powerPreference:"high-performance"})','Mn=mock()').replace('Er();init3();bootChain();','globalThis.inspectGame=x=>eval(x);Er();init3();bootChain();')
s=s.replace("const followTags=mkLabels();","const followTags=globalThis.testLabels=mkLabels();").replace("tags.set(g,b);layer.append(b);","tags.set(g,b);globalThis.testTags=tags;layer.append(b);")
s=s.replace("layer.addEventListener('click',chooseSite,true);","layer.addEventListener('click',chooseSite,true);globalThis.handUI={passes,plates,rings,note,dropSites,tags,chooseSite,outside,reset,active:()=>touch};")
s=s.replace('const wipes210=new Map(), rings210=new Map();','const wipes210=new Map(), rings210=new Map();globalThis.testScene210={wipes:wipes210,rings:rings210};');
if(['next','run','stall','hold210','floorOnly','away','shop200'].includes(mode110))s=s.replace("l.start220=true;","l.start220=false;");
s=s.replace("return {open,close,check,get active()", "return {get test(){return s.thick},open,close,check,get active()");
if(mode110==='opening330')s=s.replace("const credited=mkWorld?.record(i,combo,n)??i;","globalThis.audit430?.(n,nn,i);const credited=mkWorld?.record(i,combo,n)??i;");
if(mode110==='opening330')s=s.replace(" function collect330(){"," globalThis.testCollect400=collect330; function collect330(){");
if(mode110==='opening330'||process.env.AUTOSERVICE)s=s.replace("const tickets330=new Map(), controls330=new Map();","const tickets330=globalThis.testRows330=new Map(), controls330=globalThis.testRail330=new Map();");
if(mode110==='hire250')s=s.replace("d.addEventListener('click',e=>{\n   const b=e.target.closest('[data-op]')","d.addEventListener('click',globalThis.teamClick250=e=>{\n   const b=e.target.closest('[data-op]')");
if(mode110==='route310'&&s.includes('function allowDoor200()')){
 const pace=process.env.PACE||'B';
 if(pace==='A')s=s.replace('count<7?1:2','count<5?1:2').replace('if(training310()&&!first220())return tables310()<7?3:tables310()<11?3.5:4;','');
 if(pace==='C')s=s.replace('tables310()<7?3:tables310()<11?3.5:4','tables310()<7?2.25:tables310()<11?2.625:3').replace('function MM(n){return xe','function MM(n){return (training310()?1.25:1)*xe');
}
vm.runInThisContext(s,{displayErrors:false})}
let C=meowCompany,A=__proto3d,D=inspectGame,sim=t=>A.advance(t),status=()=>{let w=C.summary();return [w.current,Math.round(w.cash),w.shops.map(s=>[s.closed,s.staff,Math.round(s.receipts),s.servers,s.seats])]}
let ok=require('node:assert/strict'),W=D("mkWorld"),H=D('hands65'),shop=()=>W.here522(),R=A.stations;
const F=D('floor170'),B=D('boss140'),jobs=D('In'),xs=D('Xs'),cash=()=>D('q'),key=()=>node('go180').dataset.step,press=()=>first210()
let clock=1000;performance.now=()=>clock
if(mode110==='models420'){
const result=D(`(()=>{
   let maxReach=0,maxTrayError=0,maxFloat=0,rows=[];
   const workers=$e;
   for(let i=workers.length;i<6;i++)Jl();
   let c=staff420(6);
   K.add(c.group);c.group.position.set(0,MKSpace460.floorY,MKSpace460.cookZ);c.group.userData.mode70='cook';
   c.group.visible=true;f0[0]=c;
   for(let i=0;i<6;i++){
    const w=$e[i];
    w.char.group.visible=true;w.tray.visible=true;w.food=mkDishMesh(w.tray,re[0],0,.05,0,.8);
   }
   for(let idx of [0,2,4,6]){
    re.forEach((s,j)=>{s.busy=+(j===idx);s.unlocked=j===idx});
    c.group.position.x=re[idx].x;c.group.position.z=re[idx].cookZ;
    for(let t=0;t<18;t++){
     nn+=.117;
     for(const w of $e)w.char.group.position.z+=.081;
     art75.tick();
     for(const w of $e){
      const a=w.char.staff420;
      maxTrayError=Math.max(maxTrayError,Math.abs(a.pawR.position.y-w.tray.position.y+.075));
      maxFloat=Math.max(maxFloat,Math.abs(Math.min(w.char.legL.position.y,w.char.legR.position.y)-.37));
     }
     maxReach=Math.max(maxReach,c.staff420.pawR.position.distanceTo(c.armR.position),c.staff420.pawL.position.distanceTo(c.armL.position));
     if(t===0)rows.push([idx,c.staff420.pawR.position.toArray(),c.staff420.pawL.position.toArray()])
    }
   }
   const w=workers[0];w.tray.visible=false;w.task={table:cn[0]};w.state='clearing';art75.tick();
   const names=workers.map(w=>w.char.group.userData.uniform420);
   names.push(c.group.userData.uniform420);
   return {names,maxReach,maxTrayError,maxFloat,rows}
})()`);
console.log(JSON.stringify(result));ok(Number.isFinite(result.maxReach));ok(result.maxTrayError<.0001);ok(result.maxFloat<.001);ok(new Set(result.names).size===7);process.exit();
}
const opening290=mode110==='welcome290',slow290=opening290&&!!process.env.SLOW;
const scene200=['first300','welcome290','scene200','world200','expire220','games220','batch250','staff220'].includes(mode110),world200=mode110==='world200';
const open200=()=>R.filter(s=>s.unlocked).map(s=>s.idx);
function noRush201(){
 const rand=Math.random;
 try{Math.random=()=>0;globalThis.rushCheck201();ok.equal(D('v.rushUntil'),0,'no random double income while learning')}
 finally{Math.random=rand}
}
function fit200(){
 innerWidth=Number(process.env.WIDTH)||390;innerHeight=Number(process.env.HEIGHT)||844;
 node('rack170').offsetHeight=44;
 D(`(()=>{
 const [yaw,pol,dist,x,y,z,fov]=mkFrame();
 Xt.aspect=innerWidth/innerHeight;Xt.fov=fov;Xt.updateProjectionMatrix();Xt.position.set(x,y+Math.cos(pol)*dist,z+Math.sin(pol)*dist);Xt.lookAt(x,y,z);Xt.updateMatrixWorld();
 K.updateMatrixWorld(true);
 })()`)
}
function target200(code){
 fit200();
 const xy=D(`(()=>{const p=new D().set(...(${code})).project(Xt);return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]})()`);
 const [x,y]=xy;ok(x>=0&&x<=innerWidth&&y>0&&y<=innerHeight);
 node('game').getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight});
 const old=D('oi.getBoundingClientRect');D('oi').getBoundingClientRect=node('game').getBoundingClientRect;
 try{D('By')(x,y)}finally{D('oi').getBoundingClientRect=old}
}
const point210=b=>[parseFloat(b.style.left),parseFloat(b.style.top)];
const ptr210=(x,y)=>({pointerId:99,button:0,clientX:x,clientY:y,preventDefault(){},stopPropagation(){}});
const project210=t=>{const p=new (D('D'))(t.x,.94,t.z).project(D('Xt'));return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]};
function seat210(test=false){
 const b=node('guest210');F.render(clock/1000);
 const entry=F.job?.entry||W.door[D('mkDoorPlan(mkWorld.door).i')];
 const plan=D("mkDoorPlan(mkWorld.door)"),t=world200?D('cn[0]'):plan.choice.places[0].t;
 const p=ptr210(...point210(b)),q=ptr210(...project210(t));ok(!b.hidden);
 ok.equal(b.dataset.party,entry.n+' 位');
 if(test){
  const bal=cash();
  b.onpointerdown(p);ok(F.answer());b.onpointerup(p);ok(!F.job);
  b.onpointerdown(p);b.onpointermove(q);b.onpointercancel(q);ok(!F.job);ok(!xs.length);
  b.onpointerdown(p);b.onpointermove(ptr210(0,10));b.onpointerup(ptr210(0,10));ok(!F.job);ok.equal(cash(),bal);ok(W.door.includes(entry))
 }
 b.onpointerdown(p);ok(testScene210.rings.has(t));b.onpointermove(q);
 const pin=testScene210.rings.get(t);ok(!pin.hidden&&pin.classList.contains('over210'));
 b.onpointerup(q);ok(!F.job);ok(!W.door.includes(entry));
 if(process.env.MARKET360&&W.frontLog.events.at(-1)?.type==='left'){
  ok(!node('tip210').hidden);ok.match(node('tip210').textContent,/嫌貴|唔合適/);return
 }
 if(mode110==="route310"&&W.lesson.tables310>=15&&W.frontLog.events.at(-1)?.type==="left")return;ok(xs.some(g=>g.table.places.some(s=>s.t===t)))
}
function wipe210(test=false,direction=1){
 F.render(clock/1000);
 const [t,b]=Array.from(testScene210.wipes)[0]||[];ok(t&&b,'swipe target');
 const [x,y]=point210(b),p=ptr210(x,y),q=ptr210(x+direction*65,y);
 if(test){
  F.table(t.places[0].t);node('go180').onclick();
  b.onpointerdown(p);b.onpointerup(p);b.onclick();
  b.onpointerdown(p);b.onpointermove(q);b.onpointercancel(q);
  b.onpointerdown(p);b.onpointerup(ptr210(x+12,y+45));ok(!F.job);ok.equal(t.state,'dirty')
 }
 b.onpointerdown(p);b.onpointermove(q);ok.equal(b.classList.contains('ready210'),!!D('modern220()'));
 for(let i=0;i<D('dirt220')(t);i++){b.onpointermove(q);b.onpointermove(p)}
 ok(b.classList.contains('ready210'));b.onpointerup(p);
 ok(F.job?.k===5);ok.equal(t.state,'dirty');ok.equal(F.job.t,t)
}
function deliver210(b,wrong=false){
 testLabels();
 const start=ptr210(...point210(b));b.onpointerdown(start);ok(handUI.active());
 const ring=handUI.rings.find(r=>!r.hidden);ok(ring);
 const drop=wrong?ptr210(3,1):ptr210(...point210(ring));
 b.onpointermove(drop);ok.equal(ring.classList.contains('over210'),!wrong);b.onpointerup(drop);if(b===node('call200')||b===node('cue180'))b.onclick({detail:1})
}
function first210(){
 const k=key(),b=node('cue180');
 if(k==='lead')return seat210(scene200);
 if(k==='5')return wipe210(scene200,world200?-1:1);
 if(k==='3'){
  testLabels();const plate=handUI.passes.get(R[0]);ok(!plate.hidden);
  if(scene200){
   ok(plate.job.cust.firstTea);
   F.table(null,plate.job.cust);node('go180').onclick();ok(!F.job);
   for(const c of [plate,b]){
    const p=ptr210(...point210(c));c.onpointerdown(p);c.onpointerup(p);if(c===b)c.onclick({detail:1});tick(2);
    ok(!F.job&&key()==='3');ok.equal(cash(),500);
    deliver210(c,true);tick(2);ok(!F.job&&key()==='3');ok.equal(cash(),500)
   }
  }
  return deliver210(world200?plate:b)
 }
 if(scene200)return hit200();
 return node('go180').onclick()
}


function hit200(){
 const b=node('cue180'),k=key();ok(!b.hidden&&!b.disabled,'cue '+k);
 ok.equal(b.dataset.step,k);ok(node('go180').hidden);
 ok.equal(node('work170').dataset.drawer,'');ok.deepEqual(open200(),[0]);
 const x=parseFloat(b.style.left),y=parseFloat(b.style.top);
 ok(x>=45&&x<=innerWidth-45&&y>=50&&y<=innerHeight-70,k+' on screen');
 console.log('cue',k,b.textContent,x,y);
 if(world200){
  if(k==='0')return target200('[0,0.78,mkEdge()+1.18]');
  
  if(k==='2')return target200('[re[0].x,1.5,-5.64]');
  if(['1','4'].includes(k))return target200('[cn[0].x,.7,cn[0].z]');
 }
 if(k==='4'){b.touch200='3';b.onclick({detail:0});return}
 b.onpointerdown();b.onclick()
}
function tick(n=1){for(let i=0;i<n;i++){clock+=100;sim(.1);if(process.env.POSES420)D('art75.tick()');B.tick(.09);F.render(clock/1000)}}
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
 if(opening290){
  ok(!node('card290').hidden);ok.equal(node('card290').dataset.count,'0');
  if(['lead','3','5'].includes(k)){
   tick(2);
   if(k==='3'){
    ok(node('demo290').hidden);ok(!node('pass350').hidden);ok.match(node('hint330').textContent,/綠圈/)
   }else{ok(!node('demo290').hidden,k+' gesture');ok.equal(node('demo290').dataset.act,k==='5'?'wipe':k)}
  }
 }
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
 wait(()=>H.brewing());const j=tea(),practice=!j;
 const timers=new Map,old=globalThis.setTimeout;
 const btn=node('.go67');
 globalThis.setTimeout=(fn,n)=>timers.set(n,fn);
 function hold(nt){const e={pointerId:1,preventDefault(){},stopPropagation(){},button:0};btn.onpointerdown(e);tick(nt);btn.onpointerup(e);tick(3)}
 try{
  for(const i of [9,9,7,8])hold(i);
  ok(!j?.snap.cooked);tick(7);ok(timers.has(670),'real final pour');timers.get(670)();
  ok(practice?!H.brewing():j.snap.cooked);tick(13);
  if(practice){
   ok(!timers.has(1250));ok(btn.textContent.includes('再沖'));btn.onclick({detail:1});
   ok(H.brewing());node('.back67').onclick();ok(!H.brewing())
  }else timers.get(1250)();
  ok(!node('tea67').open)
 }finally{globalThis.setTimeout=old}
}
let paidBursts=0;
const attach=node('work170').append;
node('work170').append=(...nodes)=>{for(const n of nodes)if(n.className==='coin210')paidBursts++;attach(...nodes)};
if(mode110==='passive440'){require('./passive-0440.cjs')({D,F,ok,W,H,R,tick,wait,cash,node,fit200,seat210,jobs,xs,A,store});process.exit(0)}
if(mode110==='storage440'){require('./storage-0440.cjs')({D,F,ok,W,H,R,tick,wait,cash,node,fit200,seat210,jobs,xs,A,store});process.exit(0)}
if(mode110==='fusionstore441'){require('./fusionstore-0441.cjs')({D,F,ok,W,H,R,tick,wait,cash,node,fit200,seat210,jobs,xs,A,store});process.exit(0)}
if(mode110==='fund470'){require('./fund-0470.cjs')({D,W,A,cash,node,ok,store});process.exit(0)}
if(mode110==='rounds470'){require('./rounds-0470.cjs')({D,ok});process.exit(0)}
if(mode110==='tier470'){require('./tier-0470.cjs')({D,W,A,cash,node,ok,store});process.exit(0)}
if(mode110==='room462'){require('./room-0462.cjs')({D,R,A,ok,node,store,cash,W});process.exit(0)}
if(mode110==='equipment461'){require('./equipment-0461.cjs')({D,R,A,ok,store,W,fit200});process.exit(0)}
if(mode110==='dinner450'){require('./dinner-0450.cjs')({D,R,A,ok,node,store,cash,W});process.exit(0)}
if(mode110==='fusion441'){require('./fusion-0441.cjs')({D,F,ok,W,H,R,tick,wait,cash,node,fit200,seat210,jobs,xs,A,store});process.exit(0)}
if(mode110==='layout440'){require('./layout-0440.cjs')({D,F,ok,W,H,R,tick,wait,cash,node,fit200,seat210,jobs,xs,A,store});process.exit(0)}
if(mode110==='kitchen430'){require('./kitchen-0430.cjs')({D,F,ok,W,H,R,tick,wait,cash,node,fit200,seat210,jobs,xs});process.exit(0)}
if(mode110==='opening330'){
 if(process.env.GUIDE410){
  // Let the regular render loop dispatch tutorials, including native dialogs.
  globalThis.HTMLElement=class HTMLElement{};
  const views=['book312','sheet312','brief400','hub390','orders400','lesson330','notes370','tea67','cook220'].map(node);
  for(const view of views){
   view.showModal=()=>{view.open=true};
   view.close=()=>{view.open=false;view.onclose?.()}
  }
  const select=document.querySelector;
  document.querySelector=s=>s==='dialog[open],#upgradePanel.show'
   ?views.find(v=>v.open)||(node('upgradePanel').classList.contains('show')?node('upgradePanel'):null):select(s);
  node('more330').click=()=>node('more330').onclick();
  if(process.env.FILM420){
   globalThis.HTMLDialogElement=class{};
   D('album420=mount312()')
  }
 }
 require('./opening-0330.cjs')({D,F,ok,W,H,R,tick,wait,cash,key,node,clock:()=>clock,advance:t=>clock+=t,ptr210,seat210,wipe210,playCup,deliver210,restore,fit200,state});process.exit(0)
}
if(mode110==='cover290'){
 const m=D('MK100'),paths=D('Paths270');
 const check=(x,y)=>ok(Math.abs(x-y)<.00001,x+' vs '+y);
 const fresh=rank=>({v:[0,rank,0],bank:0,credit:0,auto:false,cool:0,fire:0,slots:[null,null,null]});
 for(let i=0;i<=5;i++){
  const z=fresh(i);m.tick(z,630);const b=630*12;
  const held=JSON.stringify(z),q=m.rest(z,b,28800);
  ok.equal(held,JSON.stringify(z));check(q.seconds,630*m.refills[i]*(.02+m.extra[i]));
  ok(m.check(z));check(m.rest(z,b,59,true).seconds,0);ok.equal(JSON.stringify(z),held);
  const a=m.rest(z,b,3600,true),c=m.rest(z,a.balance,25200,true);
  check(a.seconds+c.seconds,q.seconds);check(m.rest(z,c.balance,28800,true).seconds,0);
  const max=fresh(i);m.tick(max,86400);
  const full=m.rest(max,14400,28800);check(full.seconds,m.capHours[i]*3600*(.02+m.extra[i]));
  ok(full.seconds<=2.026*14400*.02)
 }
 // All 65 legal allocations, including split skill nodes.
 let count=0;
 for(let i=0;i<=3;i++)for(let j=0;j<=3;j++)for(let k=0;k<=3;k++)for(let star=0;star<=1;star++){
  const grid=[[0,0,0,0],[i,j,k,star],[0,0,0,0]];
  if(star&&i+j+k!==9)continue;
  const z={...fresh(0),grid270:grid,v:paths.tiers(grid)};m.tick(z,630);
  const normal=m.rest(z,7560,28800);
  ok(normal.seconds>=151.2-1e-7&&normal.seconds<=238.14+1e-7);
  z.v=[0,5,0];z.grid270=[[0,0,0,0],[3,3,3,1],[0,0,0,0]];
  check(m.rest(z,7560,28800).seconds,normal.seconds);count++
 }
 ok.equal(count,65);
 const legacy={...fresh(5),bank:36000,credit:36000*.044};
 ok(m.check(legacy));m.tick(legacy,1);check(legacy.bank,36000);
 check(m.rest(legacy,14400,28800,true).seconds,21600*.027);
 check(legacy.bank,14400);ok(m.check(legacy));
 check(m.rest(legacy,0,28800,true).seconds,14400*.027);
 check(legacy.bank,0);check(legacy.credit,0);
 console.log('passed allowance, 65 grids, preview, split returns, old 10h, no duplicate');process.exit(0)
}

fit200();if(scene200){ok.equal(D('dt'),0);noRush201()}
if(mode110==='save260'){
 const save=D("sampleStory125()");
 save.shops[0].talent100.v=[5,0,0];save.shops[0].talent100.slots[0]=[0,5,0];
 const code=s=>'MKCHAIN6.'+Buffer.from(MKRules.pack(s)).toString('base64');
 ok(A.importSaveCode(code(save)).ok);
 const P=D('crew70'),z=W.owner110;
 ok.equal(z.keepPoints260,45);ok.equal(z.keptPaths260,3);ok.equal(P.tree100().v[0],5);
 ok(P.spec100('load',0));ok.equal(P.tree100().v[1],5);
 ok(P.spec100('ops'));ok.equal(P.tree100().v[2],4);ok(!P.spec100('add',2));
 ok(W.save());restore();ok.equal(W.owner110.keptPaths260,3);ok.equal(P.tree100().v[2],4);
 W.owner110.service=Owner110.marks[104];ok(!P.spec100('add',2));restore();ok.equal(P.tree100().v[2],4);
 ok(P.spec100('hand'));ok(P.spec100('pair',1));restore();
 ok.equal(P.tree100().v[1],5);
 const before=Owner110.info(W.owner110).xp,now=Date.now();
 MK100.tick(P.tree100(),1800);W.pause();Date.now=()=>now+480*60000;W.resume();
 ok(W.finance125>0);ok(Owner110.info(W.owner110).xp>before);
 ok(W.save());restore();
 console.log('pass save260');process.exit(0)
}
if(mode110==='pace260'){
 const z=W.owner110,P=D("crew70"),level=()=>Owner110.info(z);
 z.keepPoints260=0;z.keptPaths260=0;
 const build=process.env.BUILD||'none';
 ok(P.spec100(build));
 console.log('start',level(),P.info100(),P.sold(),status());
 sim(30);
 const before=level(),sold=P.sold(),money=cash();
 const minutes=Number(process.env.MINUTES||10);
 let taps=0;
 for(let m=0;m<minutes;m++){
  if(process.env.TAP)for(let j=0;j<60;j++){sim(1);for(const r of R)if(r.unlocked&&A.tapStation(r)){taps++;break}}
  else sim(60)
 }
 console.log('build',build,'taps',taps);
 const delta=level().xp-before.xp;
 console.log('minutes',minutes,'servings',P.sold()-sold,'cash',Math.round(cash()-money),'XP',delta,'50-100 hours',(Owner110.marks[99]-Owner110.marks[49])*minutes/60/delta,'50-101 hours',(Owner110.marks[100]-Owner110.marks[49])*minutes/60/delta);
 ok(delta>0);process.exit(0)
}
if(mode110==='bun260'){
 ok(D("bunReady260()"));ok.deepEqual(open200(),[0]);ok(node('upgrade').classList.contains('bunGuide260'));
 node('upgrade').onclick();ok(D("Js('bun260')"));ok.deepEqual(open200(),[0,2]);ok(!D("Js('bun260')"));
 ok(!Object.keys(store).some(k=>k.startsWith('mk.60.main.')));console.log('pass bun260');process.exit(0)
}
if(mode110==='career260'){
 const P=D('crew70'),z=W.owner110,biz=node('biz60'),html=()=>biz.innerHTML;
 ok.equal(Owner110.info(z).lv,120);ok(biz.open);ok(html().includes('stage=105'));
 const click=key=>{
   const b=[...html().matchAll(/<button [^>]*>/g)].map(m=>m[0]).find(t=>t.includes('data-route="'+key+'"'));
   ok(b&&!b.includes('disabled'),key+' '+b+' '+html().slice(-180));
   biz.onclick({target:{closest:()=>({dataset:{route:key}})}})
 }
 const hit=k=>click('path121:'+k);
 ok.equal(P.info100().points,125);
 for(let i=0;i<3;i++){
  hit('branch270:'+i);
  for(const n of [0,1,2,0,1,2,0,1,2,3]){
   const k=n+i*4,from=P.free100();
   hit('node270:'+k);ok(html().includes('確認學習'));hit('applynode270:'+k);ok(P.free100()<from)
  }
  ok.equal(P.free100(),25);ok.equal(P.lv100(i),5);hit('tree');hit('slots');hit('write:'+i);
  hit('tree');click('sheet70:reset70');click('reset70');ok.equal(P.free100(),125);
 }
 for(let i=0;i<3;i++){hit('slots');hit('load270:'+i);hit('applyload270:'+i);ok.equal(P.lv100(i),5)}
 for(let i=0;i<4;i++){
  hit('suggest');hit('preset270:'+i);hit('applypreset270:'+i);ok.equal(P.free100(),i===3?0:25)
 }
 for(let lv=1;lv<=120;lv++)for(let areas=0;areas<=7;areas++){
  const who={...Owner110.fresh(),service:Owner110.marks[lv-1],district270:areas};
  const amount=Paths270.points(who);
  for(const k of Paths270.keys){
   const grid=Paths270.preset(who,k);
   ok(Paths270.accepts(who,grid));ok(Paths270.cost(grid)<=amount);
   ok.equal(Paths270.tiers(grid).includes(5),lv>=105&&areas>=5&&k!=='mixed')
  }
 }
 ok(!Object.keys(store).some(k=>k.startsWith('mk.60.main.')));
 console.log('pass career270 · 30 nodes · 3840 builds · 3 slots · 4 presets · no writes');process.exit(0)
}

if(mode110==='hire250'){
 const a=window.meow.host.staff250,body=()=>node('.mk-list').innerHTML;
 const press=(op)=>{
  const raw=[...body().matchAll(/<button [^>]+>/g)].map(x=>x[0]).find(t=>t.includes('data-op="'+op+'"'));
  ok(raw&&!raw.includes('disabled'),op+' '+body().slice(-220));
  const data=Object.fromEntries([...raw.matchAll(/data-(\w+)="([^"]*)"/g)].map(m=>[m[1],m[2]]));
  globalThis.teamClick250({target:{closest:()=>({dataset:data})}})
 };
 const cook=process.argv[3]==='41';
 ok(a().paused);
 const clockBefore=D('nn'),repBefore=D('dt'),amountBefore=cash();
 sim(90);
 ok.equal(D('nn'),clockBefore);ok.equal(D('dt'),repBefore);ok.equal(cash(),amountBefore);
 node('upgradePanel').classList.remove('show');
 sim(1);ok(D('nn')>clockBefore);ok.equal(a().paused,false);
 D("desk3.show(null,'market')");ok(a().paused);
 console.log('90s hiring pause and resume OK');
 console.log(cash(),a(),body().slice(0,100));
 ok.equal(a().lv,10);ok.equal(a().cap.total,1);ok.equal(a().paid,0);ok.equal(D('crew70.team().length'),0);
 const first=cash();
 press(cook?'chef250':'floorPick250');if(cook)press('next250');
 ok(body().includes('每分鐘人工'));ok.equal(cash(),first);
 press(cook?'hire':'floor250');ok(cash()<first);ok.equal(a().on,+!cook);
 console.log('after 1',cash(),a().todo);
 if(process.env.SWAP){
  const money=cash();ok(a().swap);press('swap310');ok.equal(a().on,+cook);ok.equal(D('crew70.team().length'),+!cook);
  ok(!a().swap);ok(!window.meow.host.swap310());ok.equal(cash(),money);restore();
  ok(!a().swap);ok.equal(a().on,+cook);ok.equal(D('crew70.team().length'),+!cook);
  console.log('PASS single switch',cook?'to floor':'to chef',money);process.exit(0)
 }
 ok.equal(D('crew70.team().length'),+cook);ok(a().locked.includes('15'));
 const now=cash();A.upgradeAction('hire');ok(!A.hireChef(R[2],true));ok.equal(cash(),now);
 W.owner110.credit=1930;D("school110.paint();desk3.show(null,'market')");
 press(!cook?'chef250':'floorPick250');press(!cook?'hire':'floor250');
 ok.equal(a().on,1);ok.equal(D('crew70.team().length'),1);ok.equal(a().pay,32);
 console.log('after 2',cash(),a().todo);
 ok.equal(a().cap.cooks,1);ok.equal(a().cap.floor,1);
 const P=D('crew70');
 ok(P.spec100('ops'));ok.equal(P.limits().cooks,2);ok.equal(P.limits().floor,2);
 D('tt(80000)');R[0].sold=1050;
 W.owner110.credit=Owner110.marks[104];W.owner110.keptPaths260=7;W.owner110.honour270=100;
 ok(P.spec100('ops'));ok.equal(P.limits().cooks,6);ok.equal(P.limits().floor,5);ok.equal(P.limits().total,9);
 for(const j of [1,3,4,5])R[j].unlocked=true;
 if(process.env.AUTOSERVICE){
  // Established shop, both jobs staffed. Let real parties arrive and order.
  for(const r of R)r.unlocked=true;
  D("school110.paint();desk3.leave(true);Vt=false;Dr('overview')");
  node('upgradePanel').classList.remove('show');fit200();tick(5);
  ok(!D('need180()'));ok(F.engaged);
  let seen=0,held=0,star=0;
  const sold=D('crew70.sold()');
  for(let t=0;t<1800;t++){
   tick();
   if(node('kitchen330').hidden)continue;
   for(const row of testRows330.values()){
    const el=testRail330.get(row.id);
    if(row.kind!=='staff')continue;
    seen++;const z=row.j.snap;
    if(!held&&z.progress>.4&&z.progress<.75&&!z.tapCount){
     const event=ptr210(167,642);el.onpointerdown(event);tick(6);el.onpointerup(event);
     ok.equal(z.tapCount,0,'holding a chef ticket must not boost');held++;
    }else if(!star&&el.dataset.gold330==='true'){
     const event=ptr210(182,675);el.onpointerdown(event);el.onpointerup(event);
     if(z.progress>=1)star++;
    }
   }
   if(held&&star&&D('crew70.sold()')>sold)break
  }
  console.log('late shift',{seen,held,star,sold,after:D('crew70.sold()')});
  ok(seen&&held&&star);ok(D('crew70.sold()')>sold);process.exit(0)
 }
 if(process.env.PREP){
  ok(P.spec100('hand'));R[6].unlocked=true;D("school110.paint();desk3.leave(true);Vt=false;Dr('overview')");
  node('upgradePanel').classList.remove('show');fit200();tick(5);
  const button=node('tea200');
  console.log('prepare',D('training310()'),D('crew70.lv100(0)'),H.offer92(0)?.prep92,H.offer92(6)?.prep92,W.door.length,F.job?.k,button.hidden,button.offer?.type);
  ok(!button.hidden&&button.offer?.type==='prep');ok.equal(button.offer.j.station.idx,0);
  button.onpointerdown();button.onclick();ok(H.brewing());node('.back67').onclick();ok(!H.brewing());
  const prep=W.here522().prep92??={};
  prep[0]={n:2,stars:3,quality:14,bonus:0,tip:2};tick(5);
  ok(!button.hidden&&button.offer?.type==='prep');ok.equal(button.offer.j.station.idx,6);
  button.onpointerdown();button.onclick();ok(H.brewing());ok(node('roast69').open);
  node('.exit69').onclick();ok(!H.brewing());ok.equal(H.stocked92(0),2);
  prep[6]={n:2,stars:4,quality:14,bonus:0,tip:2};tick(5);ok(button.hidden);
  console.log('PASS tea and roast prep, cancel, no duplicate when stocked');process.exit(0)
 }
 if(process.env.RESPEC){
  for(const i of [1,2,3])ok(A.hireChef(R[i],true));
  for(let i=0;i<4;i++)A.upgradeAction('hire');
  ok.equal(P.team().length,4);ok.equal(a().on,5);
  const money=cash(),people=D('team3.data().people.map(p=>[p.id,p.xp])');
  ok(P.spec100('hand'));ok.equal(cash(),money);
  console.log('post-respec',P.team().length,a().on,a().paid);
  ok.equal(P.team().length,1);ok.equal(a().on,3);ok.equal(a().paid,5);ok(!D('need180()'));
  ok.deepEqual(D('team3.data().people.map(p=>[p.id,p.xp])'),people);
  ok(W.save());restore();ok.equal(P.team().length,1);ok.equal(a().on,3);ok.equal(a().paid,5);
  ok(P.spec100('ops'));ok.equal(a().on,5);ok.equal(P.team().length,1);
  console.log('PASS respec, reserve and reload');process.exit(0)
 }
 for(const i of [1,2,3,4,5])ok(A.hireChef(R[i],true));
 for(let i=0;i<4;i++)A.upgradeAction('hire');
 ok.equal(P.team().length,6);ok.equal(a().on,3);
 console.log('full ops',a().on,P.team().length,D('uM()'));
 const mainShop=W.here522();W.lesson.preserve310=true;delete mainShop.keep250;P.tree100().v=[0,0,0];P.tree100().grid270=Paths270.blank();P.arrive();
 console.log('old duty',mainShop.keep250,P.team().length,a().on);ok.equal(P.team().length,6);ok.equal(a().on,3);
 const code=A.exportSaveCode();
 const oldcash=cash();const res=A.importSaveCode(code);console.log('reload',res.ok,res.why,P.team().length,a().on);ok(res.ok);ok.equal(cash(),oldcash);ok.equal(P.team().length,6);ok.equal(a().on,3);
 ok(P.spec100('ops'));ok(P.spec100('hand'));ok.equal(P.team().length,4);ok.equal(a().on,3);
 ok.equal(D('team3.data().people.length'),6);ok.equal(a().paid,3);
 console.log('hand',a().on,P.team().length,D('uM()'));
 ok(P.spec100('ops'));ok.equal(a().on,3);ok.equal(P.team().length,4);
 for(const i of [0,1,2,3,4,5])ok.equal(D('MK100.handLimit('+i+')'),[1,2,2,3,4,5][i]);
 ok(W.save());ok(!Object.keys(store).some(k=>k.includes('main.story.')));
 console.log('pass hire250');process.exit(0)
}
tick(3);
if(process.env.OLD){
 const result=A.importSaveCode(fs.readFileSync(process.env.OLD,'utf8'));ok(result.ok,result.why);
 const stat=()=>[cash(),D('wr()'),D('crew70.team().length'),D('school110.level()')];
 console.log('imported',stat(),W.lesson.tables310,W.lesson.preserve310);
 ok.equal(cash(),1280);ok.equal(D('wr()'),1);ok.equal(D('crew70.team().length'),1);
 const before=stat();restore();ok.deepEqual(stat(),before);console.log('PASS save',process.env.OLD);process.exit(0)
}
ok(D('guide180()'));ok(F.engaged);ok.deepEqual(counts(),[0,0,0,0,0,0,0]);ok.equal(W.door.length,1);ok.equal(W.door[0].n,1);
ok.equal(key(),'lead');ok.equal(xs.length,0);
if(mode110==='party310'){
 const tables=D('cn'),types=D('dn'),t=tables[0],b=node('guest210');
 const large=Object.keys(types).find(k=>types[k].capacity===8);
 ok(large);t.type=large;
 for(let n=1;n<=8;n++){
  W.door[0].n=n;F.render(clock/1000);
  ok.equal(b.dataset.party,n+' 位');
  const p=ptr210(...point210(b));b.onpointerdown(p);
  ok.equal(node('trail210').textContent,n+' 位');
  ok.equal(testScene210.rings.get(t).dataset.fit,n===8?'yes':'extra');
  b.onpointercancel(p);ok(!F.job);ok.equal(W.door.length,1);ok.equal(xs.length,0)
 }
 const party=W.door[0],seat=tables[1],p=ptr210(...point210(b)),q=ptr210(...project210(seat));
 party.n=4;party.share=true;
 const assertReject=(test)=>{
  b.onpointerdown(p);b.onpointermove(q);ok(!testScene210.rings.get(seat).hidden);
  ok.equal(testScene210.rings.get(seat).dataset.fit,'no');ok.match(node('trail210').textContent,test);
  b.onpointerup(q);ok(!F.job);ok.equal(xs.length,0);ok.equal(W.door[0],party)
 };
 seat.type='wood';seat.book=[];seat.state='free';seat.rot=1;tables[2].rot=0;
 assertReject(/只餘 2/);
 seat.state='dirty';seat.book=[{state:'dirty',share:true,places:[{t:seat,slots:[0]}]}];assertReject(/清理/);
 seat.state='occupied';seat.book[0].state='eat';seat.book[0].share=false;assertReject(/不搭桌/);
 seat.book[0].places[0].slots=[0,1];assertReject(/坐滿/);
 const other=tables[2];seat.book=[];seat.state='free';seat.rot=other.rot=0;other.type='wood';
 other.x=seat.x+2.4;other.z=seat.z;
 b.onpointerdown(p);ok.equal(testScene210.rings.get(seat).dataset.fit,'join');b.onpointermove(q);b.onpointercancel(q);
 ok.equal(W.door[0],party);ok.equal(xs.length,0);
 console.log('PASS party labels and fitting, 1-8, dirty, sharing, full, join, cancel');process.exit(0)
}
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
ok.equal(paidBursts,0);freeze('4');wait(()=>key()==='5');ok(cash()>500);
ok.equal(paidBursts,3,'one manual payment');const first=cash();
freeze('5');wait(()=>!D('guide180()'));ok.equal(first,cash());ok.equal(D('cn.filter(t=>t.state==="free").length'),3);ok.equal(D('crew70.sold()'),1);
if(scene200){
 const drink=node('tea200'),spot=node('call200'),gift=node('gift200');
 const p={pointerId:11,button:0,clientX:110,clientY:147,stopPropagation(){},preventDefault(){}};
 const hit=b=>{b.onpointerdown(p);if(b===spot)b.onpointerup(p);b.onclick({detail:1});tick(2)};
 const doJob=k=>{
  if(k===5){wait(()=>testScene210.wipes.size,500);wipe210(false,-1);tick(2);return}
  wait(()=>!spot.hidden&&spot.dataset.task===String(k),500);
  if(k==='lead'){seat210();tick(2);return}
  if(k===3){
    testLabels();
    const [,trayY]=point210(handUI.passes.get(spot.job.j.station));
    ok(parseFloat(spot.style.top)<=trayY-12,'keep drag call above tray, clear of table orders');
    ok(drink.hidden||drink.offer.type!=='practice');deliver210(spot);tick(2);return
  }
  console.log('spot',k,node('say200').textContent,spot.style.left,spot.style.top,clock);
  hit(spot)
 };
 noRush201();ok.deepEqual(open200(),[0]);ok.equal(D('rounds220()'),1);
 ok(!D('Pi(re[2])'));ok.deepEqual(open200(),[0]);ok.equal(first,cash());
 ok.equal((D('mkStationRows()').match(/data-uprow/g)||[]).length,14);
 function teaRound(){
  const n=D('rounds220()');
  
  if(slow290){
   wait(()=>W.door.length);tick(230);ok(!F.job);ok.equal(W.door.length,1)
  }
  doJob('lead');doJob(1);
  if(opening290){
   wait(()=>!spot.hidden&&spot.dataset.task==='2');
   ok(!drink.hidden&&drink.offer.type==='order');
   ok.equal(node('card290').dataset.count,String(n));
   ok(!node('learn220').hidden);
   if(n===1)ok.equal(node('learn220').textContent,D('modern220()')?'輕撳黃掣開煮，再連撳加速。按實唔計':'試吓撳「快煮」，再連撳加速');
   else ok.match(node('learn220').textContent,/你揀/);
   if(n===2&&process.env.BREW){
    hit(drink);wait(()=>H.brewing());
    if(slow290){tick(480);ok(H.brewing(),'opening brew expired')}
    playCup();doJob(3);doJob(4);doJob(5);wait(()=>!F.job);return
   }
  }
  doJob(2);
  wait(()=>F.job?.step==='cook');
  for(let i=0;i<48&&F.job;i++){if(F.job.step==='cook')F.tap();tick(2)}
  doJob(3);doJob(4);doJob(5);wait(()=>!F.job)
 }
 teaRound();ok.equal(D('rounds220()'),2);ok.deepEqual(open200(),[0]);
 if(world200){restore();ok(D('first220()'));ok.equal(D('rounds220()'),2)}
 teaRound();ok.equal(D('rounds220()'),3);tick(8);
 if(opening290){
  ok.equal(W.door.length,0);ok.equal(node('card290').dataset.count,'3');
  ok(node('tea200').hidden);ok(!node('learn220').disabled);ok.match(node('learn220').textContent,/餐品/);
  ok.equal(D('wr()'),0);ok(!D('crew70.team().length'))
 }
 ok.equal(R[0].sold,3);ok(!node('learn220').hidden);ok.deepEqual(open200(),[0]);
 const before=cash();
 ok(!D("Js('bun260')"));ok(node('upgrade').classList.contains('bunGuide260'));
 node('learn220').onclick();tick(2);ok.deepEqual(open200(),[0]);
 if(world200){restore();ok(D('bunReady260()'))}
 node('upgrade').onclick();ok(node('upgradePanel').classList.contains('show'));
 ok(D("mkStationRows().startsWith('<article class=\"mk-prod bunCard260')"));
 ok(D("Js('bun260')"));ok(!D("Js('bun260')"));tick(4);ok.deepEqual(open200(),[0,2]);ok.equal(before,cash());
 ok(!node('upgradePanel').classList.contains('show'));
 console.log('three cups',before,clock/1000,D('school110.level()'));
 if(mode110==='staff220'){
  ok.equal(W.lesson.tables310,3);
  ok(!A.hireChef(R[0],true));A.upgradeAction('hire');ok.equal(D('wr()'),0);ok.equal(cash(),before);
  W.owner110.credit=548;A.upgradeAction('hire');ok(!A.hireChef(R[0],true));ok.equal(D('wr()'),0);ok.equal(cash(),before);
  W.lesson.course330={done:true};W.lesson.tables310=6;W.owner110.credit=960;A.upgradeAction('hire');tick();ok.equal(D('wr()'),1);ok.equal(D('uM()'),26);
  ok(!A.hireChef(R[0],true));ok.equal(D('minStaff220()'),12);W.lesson.tables310=10;ok.equal(D('crew70.limits().total'),2);
  W.owner110.credit=1930;ok(A.hireChef(R[0],true));tick(2);
  for(const [xp,wage,roles] of [[249,26,[false,true,true]],[740,26,[false,false,true]],[1310,26,[false,false,false]],[1930,32,[false,false,false]],[2690,37,[false,false,false]],[3290,42,[false,false,false]]]){
   W.owner110.credit=xp;ok.equal(D('uM()'),wage);ok.deepEqual(D('[clear220(),pay220(),head220()]'),roles)
  }
  ok(!D('need180()'));ok(W.save());restore();ok.equal(D('wr()'),1);ok(!D('need180()'));
  const snap=A.exportSaveCode();
  for(const xp of [1930,2690,3290]){
   ok(A.importSaveCode(snap).ok);W.owner110.credit=xp;tick(1);const money=cash();
   away();console.log('offline',xp,cash()-money);ok(cash()>money)
  }
 }else if(mode110==='expire220'){
  W.lesson.course330={done:true};W.lesson.tables310=15;
  wait(()=>W.door.length);W.door[0].ttl=.05;tick(2);ok(!W.door.length);ok(W.lesson.slow220>59);
  doJob('lead');wait(()=>xs.some(g=>g.wait170!=null));
  tick(330);ok(!xs.some(g=>g.wait170!=null));ok.equal(cash(),before);
  doJob('lead');doJob(1);wait(()=>jobs.some(j=>j.cust));
  tick(510);ok(!jobs.some(j=>j.cust));ok.equal(cash(),before);
  doJob('lead');wait(()=>xs.some(g=>g.wait170!=null));
  const g=xs.find(g=>g.wait170!=null);g.items.push(R[0]);
  doJob(1);doJob(2);wait(()=>!F.job);doJob(3);wait(()=>g.servedCount===1);
  g.billItems[0].tip65=9;wait(()=>g.short220,630);
  ok.equal(g.items.length,1);ok.equal(g.billItems.length,1);ok(!jobs.some(j=>j.cust===g));
  wait(()=>g.noTip220,280);ok.equal(cash(),before);doJob(4);wait(()=>cash()>before);
  ok.equal(g.earned79.tips,0);ok.equal(g.earned79.duty,0);ok.equal(g.earned79.street,0);
  console.log('partial charge',cash()-before,g.billItems[0].price);
 }else{
  doJob('lead');doJob(1);
  wait(()=>!spot.hidden&&spot.job.k===2);
  const plate=spot.job.j;ok.equal(plate.station.idx,2);
  if(opening290){
   ok(node('card290').hidden);ok(node('demo290').hidden);ok.match(node('learn220').textContent,/夾牛油/);
   if(process.env.SC?.includes('school=solo'))ok(!Object.keys(store).some(k=>k.includes('main.story.')));
  }
  if(['games220','batch250','first300','welcome290','world200','scene200'].includes(mode110)){
    const b=node('board220'),game=D('cook220');b.getBoundingClientRect=()=>({left:0,top:0,width:400,height:320});
    wait(()=>!drink.hidden&&drink.offer?.type==='order');if(mode110!=='batch250'){
     if(process.env.HOLD){
      let run;const later=globalThis.setTimeout;
      globalThis.setTimeout=(f,t,...args)=>t===400?(run=f,0):later(f,t,...args);
      const e=ptr210(...point210(spot));spot.onpointerdown(e);globalThis.setTimeout=later;
      ok(run);clock+=400;run();spot.onpointerup(e);spot.onclick({detail:1})
     }else hit(drink);
     wait(()=>game.active)
    }
    function drag(...points){
     b.onpointerdown(ptr210(...points[0]));
     for(const v of points.slice(1)){clock+=135;b.onpointermove(ptr210(...v))}
     b.onpointerup(ptr210(...points.at(-1)))
    }
    if(mode110==='batch250'){
     // Duplicate only the tickets in this ticket fixture. Complete one real bun minigame.
     W.owner110.credit=Owner110.marks[104];W.owner110.keptPaths260=7;W.owner110.honour270=100;R[0].sold=1050;
     const same=()=>({...plate,snap:undefined});
     const price=plate.station.price;
     const mismatch={...same(),snap:{menu:price+5,crew70:'waiting',progress:0}};
     const held={...same(),keep78:true},busy={...same(),snap:{menu:price,crew70:'staff',progress:.15}};
     const extras=Array.from({length:5},same);
     plate.cust.items.push(...extras.map(()=>plate.station));
     jobs.push(...extras);
     const P=D('crew70');
     for(const [i,total] of [1,2,2,2,3,3,3,4,4,4,5].entries()){
      if(i)ok(P.spec100("add",0));ok.equal(H.portions250(plate),total);
     }
     tick(5);
     ok.equal(H.portions250(plate),5);console.log('label',node('teaText200').textContent,drink.offer?.label,drink.hidden,drink.offer?.j===plate,drink.offer?.j===mismatch);
     ok(node('teaText200').textContent.includes('×5'));hit(drink);wait(()=>game.active);
     jobs.unshift(mismatch,held,busy);
     drag([124,177],[251,174],[137,180],[248,174]);
     drag([228,163],[325-game.test,159]);
     drag([98,265],[216,168]);
     console.log('batch250',plate.snap.cooked,extras.map(x=>x.snap?.cooked),cash());
     ok(plate.snap.cooked);ok.equal(extras.filter(x=>x.snap?.cooked).length,4);
     for(const x of [mismatch,held,busy])ok(!x.snap?.cooked);
     ok.equal(cash(),before);console.log('pass batch250');process.exit(0)
    }

    drag([124,177],[251,174],[137,180],[248,174]);
    drag([228,163],[325-game.test,159]);
    drag([98,265],[216,168]);
    ok(!game.active);ok(plate.snap.cooked);ok.equal(plate.snap.tip65,9);tick(15);ok.equal(cash(),before);
    R[6].unlocked=true;const j={station:R[6],practice200:true},a=H.bbq(j,'start').state;
    for(const x of a.cuts)ok(H.bbq(j,'cut',[x,160]));
    for(const to of a.riceTargets)ok(H.bbq(j,'drop',{from:[91,169],to}));
    a.slots.forEach((to,i)=>ok(H.bbq(j,'drop',{from:a.tray[i],to})));
    ok.equal(H.bbq(j,'sauce',a.line).stars,4);ok.equal(cash(),before);
    if(process.env.RATING){
     const oldClock=clock, cup={station:R[0],practice200:true};
     for(const slip of [0,1]){
      const t=H.make(cup,'start');ok(t);clock+=27000;
      const first=clock;ok(H.make(cup,'begin311'));
      for(let i=0;i<2;i++){clock+=800;ok(H.make(cup,'pull',.7).hit)}
      ok(H.make(cup,'milk'));clock+=t.milkMs*.38;ok(H.make(cup,'stop').hit);
      clock=first+18500+slip-825;ok(H.make(cup,'aim'));clock+=825;ok(H.make(cup,'tilt').hit);
      clock+=1234;const result=H.make(cup,'finish');ok.equal(result.stars,3-slip);
      ok.equal(result.report311.late,!!slip);ok.equal(result.report311.hits,3);
      ok(!H.make(cup,'finish'));ok.equal(cash(),before);
      const b=H.bbq(j,'start').state;clock+=30000;const begin=clock;ok(H.bbq(j,'begin311'));
      for(const x of b.cuts)ok(H.bbq(j,'cut',[x,160]));
      for(const to of b.riceTargets)ok(H.bbq(j,'drop',{from:[91,169],to}));
      b.slots.forEach((to,i)=>ok(H.bbq(j,'drop',{from:b.tray[i],to})));
      clock=begin+30000+slip;const roast=H.bbq(j,'sauce',b.line);
      ok.equal(roast.stars,slip?2:4);ok.equal(roast.report311.stars,3-slip);
      ok.equal(roast.report311.hits,4);ok.equal(roast.report311.late,!!slip);
      ok(!H.bbq(j,'sauce',b.line));ok.equal(cash(),before)
     }
     clock=oldClock;
     H.play160(0,cup);playCup();ok.equal(cash(),before);
     const sample=D('roastModel69')(j.station.name,Math.floor(clock)%65536).state;
     H.play160(6,j);const board=node('.board69');
     board.getBoundingClientRect=()=>({left:0,top:0,width:300,height:240});
     const stroke=(...points)=>{
      const p=([x,y])=>ptr210(x*.75,y*.75);
      board.onpointerdown(p(points[0]));
      for(const point of points.slice(1))board.onpointermove(p(point));
      board.onpointerup(p(points.at(-1)))
     };
     for(const x of sample.cuts)stroke([x,90],[x,210]);
     for(const to of sample.riceTargets)stroke([91,169],to);
     sample.slots.forEach((target,i)=>stroke(sample.tray[i],target));
     stroke(...sample.line);ok(!H.brewing());ok(!node('.again69').hidden);
     ok.match(node('.hint69').textContent,/★★★/);
     node('.again69').onclick();ok(H.brewing());ok(node('.again69').hidden);
     node('.exit69').onclick();ok(!H.brewing());ok.equal(cash(),before);
     console.log('PASS first input; exact tea and roast limits vs +1 ms; no duplicate reward; practice replay');
    }
    R[6].unlocked=false;
  }else{
    doJob(2);wait(()=>F.job?.step==='cook');hit(spot);hit(spot);tick();ok(plate.snap.tapCount>0);
    spot.onpointerdown(p);wait(()=>plate.snap.cooked);spot.onpointerup(p);spot.onclick({detail:1});tick(6)
  }
  doJob(3);doJob(4);doJob(5);wait(()=>!F.job);
  ok.equal(R[2].sold,1);ok(cash()>before);
  if(mode110==='first300'){
    tick(3);
    const card=node('learn220'),balance=cash(),s=R[4],price=s.openCost;
    ok.equal(D('gate330()'),'staff');
    // The following hints still apply to existing, pre-0.33 saves at table four.
    delete W.lesson.course330;restore();ok(!D('lesson330()'));
    ok.equal(D('school110.level()'),4);ok(D('noodle300()'));// Arrivals now accelerate on table 5. Check the tip in an idle interval.
    if(W.door.length){ok(card.hidden);W.door.length=0;D('boardHint220()')}
    ok(!card.hidden);ok.equal(card.dataset.path,'open');
    ok(card.textContent.includes('$'+Math.ceil(price-balance)));
    console.log('fourth',D('MKLanguage300.mode'),balance,D("mkText300(de('learn220').textContent)"));
    card.onclick();ok(node('upgradePanel').classList.contains('show'));ok.equal(D('vt'),'stations');
    ok.equal(D('mkPart'),1);const cards=[...D('mkStationRows()').matchAll(/data-uprow="(\d+)" data-open="0"/g)].map(m=>R[+m[1]].openCost);
    ok(cards.length>=2);ok.deepEqual(cards,[...cards].sort((a,b)=>a-b));
    ok(!D("Js('evo:4')"));ok.equal(cash(),balance);ok(!s.unlocked);
    W.owner110.muted=true;ok(!D('noodle300()'));W.owner110.muted=false;
    D('q=1000');D("openingHint300(de('learn220'))");ok(!card.textContent.includes('仲差'));
    ok(D("Js('evo:4')"));ok(s.unlocked);ok.equal(cash(),1000-price);ok(!D('noodle300()'));
    W.owner110.credit=740;D("openingHint300(de('learn220'))");ok(card.textContent.includes('4/6'));W.lesson.tables310=6;
    W.owner110.credit=960;ok.equal(D('notice220()[0]'),65);
    console.log('PASS first300');process.exit(0)
  }

  restore();ok.deepEqual(open200(),[0,2]);ok(W.lesson.gift200);
 }

}

if(mode110==='route310'){
 // Continue an existing shop with 4 sales. This archived route allows the
 // first hire after 6 and can defer it. New games use opening-0330.cjs.
 W.lesson.tables310=4;W.lesson.solo180=3;W.lesson.done=W.lesson.welcome=W.lesson.paid=true;W.lesson.rounds220=3;
 delete W.lesson.course330;D('openingGift200(mkWorld.lesson)');W.lesson.welcome200=false;
 R[0].sold=3;R[2].sold=1;W.owner110.credit=44;D('tt(650)');restore();
 ok(!D('lesson330()'));ok.equal(D('firstHire330()'),6);
 const role=process.env.ROLE||'chef',strategy=process.env.BUILD||'ops',pace=process.env.PACE||'B';
 ok(['finance','ops','hand','mixed'].includes(strategy));const crew=D('crew70'),team=D('team3'),level=()=>D('school110.level()'),n=()=>W.lesson.tables310;
 const act=()=>{const b=node('call200');
  if(F.job){if(F.job.step==='cook'){F.tap();return 1}return 0}
  if(testScene210.wipes.size&&(b.hidden||b.job?.answer)){wipe210();return 1}
  if(b.hidden)return 0;
  if(b.job?.answer)seat210();
  else if(b.job?.k===3)deliver210(b);
  else {const p=ptr210(...point210(b));b.onpointerdown(p);b.onpointerup(p);b.onclick({detail:1})}
  return 1
 };
 let hired=false,logged=false,tries=0,penalty=0,at6,at15,actions=0,idle=0,maxDoor=0,cash6=0;
 fit200();
 const start=clock;
 for(let i=0;i<48000;i++){
  if(!D('need180()')&&n()>15){clock+=5000;sim(5)}
  else tick(5);
  if(D('bunReady260()')){node('upgrade').onclick();ok(D("Js('bun260')"))}
  if(n()<6&&n()>=3&&!F.job&&tries!==n()){
   tries=n();const before=cash();ok(!A.hireChef(R[0],true));A.upgradeAction('hire');ok.equal(cash(),before);ok.equal(D('wr()'),0)
  }
  if(n()===6&&!at6){
   at6=clock/1000;cash6=cash();ok.equal(crew.limits().total,1);
   if(role==='solo')window.meow.host.defer310();
   else {
    if(role==='chef')ok(A.hireChef(R[0],true));else A.upgradeAction('hire');
    ok.equal(D('wr()')+crew.team().length,1);
    const before=cash();ok(!A.hireChef(R[2],true));A.upgradeAction('hire');ok.equal(cash(),before);
    ok(W.save());hired=true;
   }
  }
  if(!logged){
   if(W.lesson.slow220>0||W.frontLog.events.some(e=>e.type==='left'))penalty++;
   maxDoor=Math.max(maxDoor,W.door.length);
   if(n()>=15){
    at15=clock/1000;logged=true;
    console.log(JSON.stringify({role,pace,start:start/1000,at6,cash6,at15,actions,idle,maxDoor,cash:cash(),penalty,lv:level(),sold:crew.sold()}));
    ok.equal(penalty,0);ok(Number.isFinite(cash()));ok(at6>0);
    if(!process.env.FULL){restore();ok(n()>=15);ok.equal(D('wr()')+crew.team().length,+hired);console.log('PASS route310');process.exit(0)}
   }
  }
  if(logged&&i%6===0){
   const l=level();
   if(l>=10&&crew.free100()>0)crew.spec100(strategy);
   if(l>=15&&D('v.serviceCount')<Math.min(2,crew.floorCap())&&cash()>D('zo()')+120&&(crew.team().length||!D('v.serviceCount')))A.upgradeAction("hire");
   if(l>=15&&crew.room()&&crew.team().length<4&&cash()>team.price()+100){const food=R.find(s=>s.unlocked&&!team.at(s.id));if(food)A.hireChef(food,true)}
   for(const j of [3,4,6])if(!R[j].unlocked&&cash()>R[j].openCost+200&&l>=D('stallLevel200')(R[j]))A.upgradeStation(R[j],true);
   for(const food of R.filter(r=>r.unlocked&&r.step<6&&r.cycle<=1))if(cash()>A.upgradeCost(food)+300)A.upgradeStation(food,true);
   for(const food of R.filter(s=>s.chefHired)){
    let p=team.at(food.id);
    if(p&&team.next(p)?.ready&&cash()>team.next(p).cost+350)W.rise(food,p,p.rank)
   }
   if(l>=11)for(let r of R.filter(s=>s.unlocked&&s.equip<2))if(cash()>crew.cost(r)+800)crew.gear(r.idx,r.equip);
   if(l>=7&&D('Ft<6&&q>ko()+900'))A.upgradeAction('waiterTrain');
   if(l>=7&&D('tn<4&&q>Lf()+900'))W.trainKitchen(D('tn'));
   if(i%600===0)console.log('status',clock/1000,n(),level(),Math.floor(cash()),D('wr()'),crew.team().length,Math.floor(shop().activeSales),shop().stars130);
   if(shop().stars130>0){console.log('PASS star',role,strategy,crew.info100().levels,clock/1000,n(),level(),cash(),shop().activeSales,shop().stars130);process.exit(0)}
  }
  if(D('need180()')){let a=act();actions+=a;if(!a&&!F.job)idle+=.5}
  if(!logged&&i>2000){state();throw Error('stuck '+n())}
 }
 state();throw Error('no star')
}

if(['quiet200','service200','jobs200','chef210','runner210'].includes(mode110)){
 const auto=mode110==='jobs200',idle=mode110==='quiet200',log=[];
 let max=0,nonzero=0,two=0,count=0,seated=0,stuck=0,last=null,alone=true,pop=0,prev=new Set(),before=first,guests=0,sold=1;
 fit200();
 for(let i=0;i<(auto?23600:4650);i+=5){
  tick(5);
  const m=D('dayView67()'),hour=m.label,door=W.door;
  if(hour!==last||i===4645){
   if(last!==null)log.push({shift:last,s:count/2,any:Math.round(nonzero*100/count),multi:Math.round(two*100/count),max,newGroups:guests,profit:+(cash()-before).toFixed(2),served:D('crew70.sold()')-sold,fame:+D('dt').toFixed(2),level:D('school110.level()')});
   max=nonzero=two=count=guests=0;before=cash();last=hour;sold=D('crew70.sold()')
  }
  for(const g of door)if(!prev.has(g))guests++;
  prev=new Set(door);
  const n=door.length;
  max=Math.max(max,n);count++;nonzero+=+(n>0);two+=+(n>1);
  if(!auto&&!idle&&D('typeof oneAtATime200!=="undefined"&&oneAtATime200()')){
   ok(n<=1);if(n)ok(!xs.some(g=>g.state!=='leave'))
  }
  if(idle)continue;
  if(D('bunReady260()')){node('upgrade').onclick();ok(D("Js('bun260')"))}
  if(i%1000===0)console.log(i/10,D('school110.level()'),counts(),cash(),F.job?.step,node('call200').dataset.task,D('[crew70.team().length,wr()]'));
  if((auto||mode110==='chef210')&&D('school110.level()>=minStaff220()')&&!D('crew70.team().length')&&!F.job&&cash()>230){A.hireChef(R[0],true)}
  if((auto||mode110==='runner210')&&D('school110.level()>=minStaff220()')&&cash()>D('zo()')&&!D('$e.length')&&!F.job){A.upgradeAction('hire')}
  if(auto&&!D('need180()'))continue;
  F.render(clock/1000);
  if(F.answer()||!node('call200').hidden&&node('call200').dataset.task==='lead'){seat210();continue}
  if(F.job){if(F.job.step==='cook')F.tap();continue}
  const b=node('call200');
  if(testScene210.wipes.size&&(b.hidden||b.job?.k===0))wipe210();
  else if(!b.hidden){
    if(b.job?.k===3)deliver210(b);
    else{const p=ptr210(...point210(b));b.onpointerdown(p);b.onpointerup(p);b.onclick({detail:1})}
  }
 }
 console.log(JSON.stringify({mode:mode110,seed:process.argv[3],log,cash:+cash().toFixed(2),sales:D('crew70.sold()'),staff:D('[crew70.team().length,$e.length]')}));
 ok(log.some(m=>m.shift==='午市'));
 if(idle){ok.equal(cash(),first);ok.equal(D('crew70.sold()'),1)}
 else ok(cash()>first)
 if(auto){
  ok(!D('need180()'));const net=()=>cash()-D('(v.accrued3||0)+(v.chefDebt||0)');
  const beforeXP=Owner110.info(W.owner110).xp,old=net(),qty=D('crew70.sold()'),done=F.stats.done.slice();
  tick(1800);ok(net()>old);ok.deepEqual(F.stats.done,done);
  console.log('XP gained',Owner110.info(W.owner110).xp-beforeXP,'staff only 180s after hire net',+(net()-old).toFixed(2),'portions',D('crew70.sold()')-qty)
 }
}

if(mode110==='shop200'){
 // Use the render, category and actual purchase routes. Extra cash alone must not bypass a level.
 const categories=(part)=>{
  const html=D('mkStationRows()'),rows=Array.from(html.matchAll(/<article [^>]*data-uprow="(\d+)" data-open="([01])"[^>]*>([\s\S]*?)<\/article>/g),m=>({
   classList:{contains:()=>false},textContent:'',dataset:{uprow:m[1],open:m[2]},querySelector:sel=>sel.includes(':enabled')&&/class="upBtn"[^>]*data-paction="evo:[^"]+"\s*>/.test(m[3])?{dataset:{}}:null
  }));
  const template={content:{children:rows,querySelector:()=>rows.find(a=>!a.hidden)}};
  D('vt="stations";mkLastTab=vt;mkPart='+part+';mkOrganize')(template);
  ok.match(node('mk-parts').innerHTML,/未開檔/);ok.equal(rows.length,14);
  return rows.filter(a=>!a.hidden).map(a=>+a.dataset.uprow)
 };
 ok.equal(categories(1).length,14);ok.deepEqual(categories(2),[0,2]);ok.equal(categories(3).length,12);ok.deepEqual(categories(4),[]);
 D('tt(2500)');ok(!D('Js("evo:4")'));ok.equal(cash(),2500);ok(!R[4].unlocked);ok(!categories(4).includes(4));
 W.owner110.credit=63;D('school110.paint()');
 ok.equal(D('school110.level()'),4);ok(categories(4).includes(4));ok(!categories(4).includes(3));
 ok(D('Js("evo:4")'));ok.equal(cash(),1600);ok(R[4].unlocked);
 ok.deepEqual(categories(2),[0,2,4]);ok.equal(categories(3).length,11);
 restore();ok.equal(cash(),1600);ok.deepEqual(open200(),[0,2,4]);
 ok(A.hireChef(R[0],true));fit200();tick(5);
 const drink=node('tea200');wait(()=>!drink.hidden&&drink.offer?.type==='prep');
 drink.onpointerdown();drink.onclick();wait(()=>H.brewing());tick(1);
 node('.back67').onclick();tick(2);ok(!H.brewing());ok.equal(D('crew70.sold()'),1);
 console.log('all 14, owned 2 → 3, locked 12 → 11, paid once, staff prep works')
}

if(mode110==='next'){
 const s=node('call200'),doit=k=>{
  wait(()=>!s.hidden&&s.dataset.task===String(k),500);
  const p=ptr210(...point210(s));s.onpointerdown(p);s.onpointerup(p);s.onclick({detail:1});tick(2)
 };
 wait(()=>!s.hidden&&s.dataset.task==='lead',500);seat210();doit(1);doit(2);
 wait(()=>s.dataset.task==='boost'&&!s.hidden);
 const plate=F.job.j;
 const p=ptr210(...point210(s));s.onpointerdown(p);wait(()=>plate.snap.cooked);s.onpointerup(p);
 ok(plate.snap.tapCount>0);ok(!F.trayBooked(plate));wait(()=>!s.hidden&&s.dataset.task==='3');
 deliver210(s);wait(()=>F.job?.step==='carry');ok.equal(F.job.j,plate);
 const del=F.job.id;F.cancel(del);ok.equal(F.job.id,del);wait(()=>!F.job);
 ok.equal(cash(),first);doit(4);wait(()=>cash()>first);const second=cash();
 wait(()=>testScene210.wipes.size);wipe210();wait(()=>!F.job);
 ok.deepEqual(F.stats.done,[2,2,2,2,2,2]);tick(90);ok.equal(cash(),second)
}
function checkHud(c,f){
 D('mkFlow.paint(true)');const h=node('mk-flow').innerHTML;
 ok.equal(h.includes('廚師 0 人'),!c);ok.equal(h.includes('樓面 0 人'),!f);
 ok(!D("mkFlow.panel(()=>24)").includes('undefined'))
}
if(mode110==='shop200')checkHud(true,false);else if(!scene200&&!['hold210','jobs200','service200','chef210','runner210'].includes(mode110))checkHud(false,false);
console.log('first',JSON.stringify(steps),F.stats)
if(mode110==='demo'){
 ok(D('soloDemo180'));ok(W.save());ok.equal(Object.keys(store).length,0);
}
if(strict||reload){
 tick(1050);ok.equal(cash(),first);ok.equal(counts()[0],0);
 ok.equal(C.summary().shops[0].profile.net,0);
}
const act=(k)=>{if(k===0)seat210();else if(k===5)wipe210();else ok(F.add(k),'job '+k);tick(1);wait(()=>!F.job&&!F.line.length)}
function away(){
 const old=Date.now;W.pause();Date.now=()=>W.time+3600000;
 try{W.resume()}finally{Date.now=old}
 tick(4)
}
if(mode110==='hold210'){
 W.owner110.credit=63;ok(A.hireChef(R[0],true));A.upgradeAction('hire');tick(5);ok(!D('need180()'));
 wait(()=>H.ready(true).length,800);testLabels();
 const plate=H.ready(true)[0],g=plate.cust,b=handUI.passes.get(plate.station),from=ptr210(...point210(b));
 ok(b&&!b.hidden);ok.equal(plate,b.job);
 const n=g.servedCount;
 b.onpointerdown(from);ok(H.held(plate));tick(18);testLabels();ok(H.held(plate));ok(jobs.includes(plate));ok.equal(n,g.servedCount);
 b.onpointercancel(from);ok(!H.held(plate));wait(()=>g.servedCount>n,200);
 wait(()=>H.ready(true).length,800);testLabels();
 const next=H.ready(true)[0],ticket=next.cust,prev=ticket.servedCount;
 deliver210(handUI.passes.get(next.station));ok(F.serving(next));ok(!H.send(next));
 wait(()=>!F.job,200);ok(ticket.servedCount>prev);ok(!jobs.includes(next));ok(!H.held(next));
 console.log('held ready ticket while staff on duty, handed back on cancel, then served another')
}
if(mode110==='floorOnly'){
 W.owner110.credit=63;D('school110.paint()');
 A.upgradeAction("hire");tick(1);ok.equal(D('$e.length'),1);checkHud(false,true);
 wait(()=>jobs.some(j=>j.type==='serve'));tick(180);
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
  // The minute between day parts suspends arrivals. Keep the normal 50s budget for service.
  const shift=D('dayView67()');
  wait(()=>W.door.length>0,500+(shift.rest?10*shift.left:0));
  ok(F.add(0));wait(()=>F.answer());ok(!counts()[0]);act(0);
  if(a===2&&strict){tick(130);ok(!jobs.some(j=>j.type==='serve'))}
  act(1);
  if(a===2&&strict){tick(300);ok(!jobs.find(j=>j.type==='serve').snap?.cooked)}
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
