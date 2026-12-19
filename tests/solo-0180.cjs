// node tests/solo-0180.cjs scene200 41 (or world200, shop200, service200, quiet200)
// Real game + camera + pointer handlers; the DOM, audio and renderer are stubs.
const mode110=process.argv[2]||'guide'
const fs=require('fs'),vm=require('vm')
let seed=+(process.argv[3]||41);Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
let nodes={},store={}
function mock(){let a;const cl=new Set(),props={nodeType:1,width:390,height:844,style:{setProperty(){},removeProperty(){}},dataset:{},classList:{contains:k=>cl.has(k),toggle:(k,v)=>v?cl.add(k):cl.delete(k),add:k=>cl.add(k),remove:k=>cl.delete(k)},children:new Proxy([],{get(o,k){return o[k]??(o[k]=mock())}}),innerHTML:'',innerText:'',textContent:'',value:'',hidden:false,open:false,querySelectorAll:s=>s=='button'?[mock(),mock()]:s=='.mk-meter'?Array.from({length:20},mock):[],querySelector:s=>node(s),measureText:s=>({width:s.length*17}),getBoundingClientRect:()=>({top:0,left:0,right:390,bottom:844,width:390,height:844}),getContext:()=>mock(),cloneNode:mock,remove(){},click(){},then:undefined};a=new Proxy(function(){return a},{get(o,k){if(k===Symbol.toPrimitive)return ()=>0;return k in props?props[k]:a},set(o,k,v){props[k]=v;return true}});return a}
let node=k=>nodes[k]??=mock(),noop=()=>{},mode=process.env.SC||(mode110==='demo'?'story&school=solo':'story');
Object.assign(globalThis,{window:globalThis,self:globalThis,document:{hidden:false,addEventListener:noop,removeEventListener:noop,body:mock(),head:mock(),documentElement:mock(),getElementById:node,createElement:()=>{let n=mock();n.showModal=()=>n.open=true;n.close=()=>n.open=false;Object.defineProperty;const o=new Proxy(n,{set(a,k,v){if(k==="id")nodes[v]=o;a[k]=v;return true}});return o},createElementNS:mock,querySelectorAll:()=>[],querySelector:s=>s.includes('.show')?null:node(s.replace(/^#/,''))},innerWidth:390,innerHeight:844,devicePixelRatio:1,requestAnimationFrame:noop,cancelAnimationFrame:noop,matchMedia:()=>({matches:false,addEventListener:noop}),getComputedStyle:mock,location:new URL('https://localhost/?play='+mode),addEventListener:noop,removeEventListener:noop,Image:class{},ResizeObserver:class{observe(){}},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},setInterval:(fn,ms)=>{if(ms===5000&&String(fn).includes('rushUntil'))globalThis.rushCheck201=fn},setTimeout:noop,mock,node})
let h=fs.readFileSync('index.html',"utf8").replace(/<script src="\.\/([\w.-]+)"><\/script>/g,(_,p)=>'<script>'+fs.readFileSync(p,'utf8')+'</script>')
try{for(let [,s] of [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].slice(0,4)){
s=s.replace('Mn=new il({antialias:!0,powerPreference:"high-performance"})','Mn=mock()').replace('Er();init3();bootChain();','globalThis.inspectGame=x=>eval(x);Er();init3();bootChain();')
s=s.replace("const followTags=mkLabels();","const followTags=globalThis.testLabels=mkLabels();").replace("tags.set(g,b);layer.append(b);","tags.set(g,b);globalThis.testTags=tags;layer.append(b);")
s=s.replace("layer.addEventListener('click',chooseSite,true);","layer.addEventListener('click',chooseSite,true);globalThis.handUI={passes,plates,rings,note,dropSites,tags,chooseSite,outside,reset,active:()=>touch};")
vm.runInThisContext(s,{displayErrors:false})}
let C=meowCompany,A=__proto3d,D=inspectGame,sim=t=>A.advance(t),status=()=>{let w=C.summary();return [w.current,Math.round(w.cash),w.shops.map(s=>[s.closed,s.staff,Math.round(s.receipts),s.servers,s.seats])]}
let ok=require('node:assert/strict'),W=D("mkWorld"),H=D('hands65'),shop=()=>W.here522(),R=A.stations;
const F=D('floor170'),B=D('boss140'),jobs=D('In'),xs=D('Xs'),cash=()=>D('q'),key=()=>node('go180').dataset.step,press=()=>scene200?hit200():node('go180').onclick()
let clock=1000;performance.now=()=>clock
const scene200=['scene200','world200'].includes(mode110),world200=mode110==='world200';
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
function hit200(){
 const b=node('cue180'),k=key();ok(!b.hidden&&!b.disabled,'cue '+k);
 ok.equal(b.dataset.step,k);ok(node('go180').hidden);
 ok.equal(node('work170').dataset.drawer,'');ok.deepEqual(open200(),[0]);
 const x=parseFloat(b.style.left),y=parseFloat(b.style.top);
 ok(x>=45&&x<=innerWidth-45&&y>=50&&y<=innerHeight-70,k+' on screen');
 console.log('cue',k,b.textContent,x,y);
 if(world200){
  if(k==='0')return target200('[0,0.78,mkEdge()+1.18]');
  if(k==='lead')return target200('[cn[0].x,.7,cn[0].z]');
  if(k==='2')return target200('[re[0].x,1.5,-5.64]');
  if(['1','4','5'].includes(k))return target200('[cn[0].x,.7,cn[0].z]');
 }
 if(k==='3'){
  const ptr={pointerId:42,button:0,clientX:x,clientY:y,stopPropagation(){},preventDefault(){}};
  testLabels();
  const cupPlate=handUI.passes.get(R[0]);
  ok(cupPlate&&!cupPlate.hidden&&cupPlate.job.cust.firstTea,'real cup is available at the pass');
  ok(parseFloat(cupPlate.style.width)>=44&&parseFloat(cupPlate.style.height)>=44);
  const drag=(good,button=b)=>{
   const start={...ptr,clientX:parseFloat(button.style.left),clientY:parseFloat(button.style.top)};
   button.onpointerdown(start);ok(handUI.active(),'captured pass');
   const ring=handUI.rings[0];ok(!ring.hidden);
   const e={...ptr,clientX:good?parseFloat(ring.style.left):0,clientY:good?parseFloat(ring.style.top):0};
   button.onpointermove(e);button.onpointerup(e);if(button===b)b.onclick({detail:1});
   ok(!handUI.active())
  };
  if(world200){
   drag(false);tick(2);ok(!F.job&&key()==='3');ok.equal(cash(),500);
   drag(true,cupPlate)
  }else{b.onpointerdown(ptr);b.onpointerup(ptr);b.onclick({detail:1})}
  return
 }
 if(k==='4'){b.touch200='3';b.onclick({detail:0});return}
 b.onpointerdown();b.onclick()
}
function tick(n=1){for(let i=0;i<n;i++){clock+=100;sim(.1);B.tick(.09);if(scene200)F.render(clock/1000)}}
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
 wait(()=>H.brewing());const j=tea(),practice=!j;
 const timers=new Map,old=globalThis.setTimeout;
 const btn=node('.go67');
 globalThis.setTimeout=(fn,n)=>timers.set(n,fn);
 function hold(nt){const e={pointerId:1,preventDefault(){},stopPropagation(){},button:0};btn.onpointerdown(e);tick(nt);btn.onpointerup(e);tick(3)}
 try{
  for(const i of [9,9,7,8])hold(i);
  ok(!j?.snap.cooked);tick(7);ok(timers.has(670),'real final pour');timers.get(670)();
  ok(practice?!H.brewing():j.snap.cooked);tick(13);timers.get(1250)();ok(!node('tea67').open)
 }finally{globalThis.setTimeout=old}
}
if(scene200){fit200();ok.equal(D('dt'),0);noRush201()}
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
if(scene200){
 const drink=node('tea200'),spot=node('call200'),gift=node('gift200');
 const p={pointerId:11,button:0,clientX:110,clientY:147,stopPropagation(){},preventDefault(){}};
 const hit=b=>{b.onpointerdown(p);if(b===spot)b.onpointerup(p);b.onclick({detail:1});tick(2)};
 const doJob=k=>{
  wait(()=>!spot.hidden&&spot.dataset.task===String(k),500);console.log('spot',k,node('say200').textContent,spot.style.left,spot.style.top,clock);
  hit(spot)
 };
 noRush201();ok(!gift.hidden);ok.deepEqual(open200(),[0,2]);ok.equal(R[2].sold,0);ok.equal(W.door.length,0);
 ok.equal(D('school110.level()'),2);
 const list=D('mkStationRows()');
 ok.equal((list.match(/data-uprow/g)||[]).length,14);
 ok.equal((list.match(/mk-prod later200/g)||[]).length,12);
 ok(list.includes('Lv.4 開放')&&list.includes('Lv.12 開放')&&list.includes('餐蛋麵')&&list.includes('$900'));
 ok.equal(D('school110.parts.stations[3]'),2);
 ok(!drink.hidden&&drink.offer.type==='practice');
 const xp=JSON.stringify(W.owner110),prep=JSON.stringify(shop().prep92);
 node('got200').onclick();hit(drink);playCup();
 ok(gift.hidden);ok.equal(cash(),first);ok.equal(D('crew70.sold()'),1);
 ok.equal(xp,JSON.stringify(W.owner110));ok.equal(prep,JSON.stringify(shop().prep92));
 ok.equal(W.door.length,1);ok(!H.brewing());
 doJob(0);doJob('lead');doJob(1);
 wait(()=>!drink.hidden&&drink.offer.type==='order');
 ok(!spot.hidden&&spot.job?.k===2);ok.equal(spot.job.j.station.idx,0);
 const center201=b=>parseFloat(b.style.left),dish201=s=>D('Math.round((new D().set(re['+s.idx+'].x,2.3,-5.8).project(Xt).x+1)*innerWidth/2)');
 function aligned201(s){
  ok.equal(center201(spot),dish201(s),'quick cook should point to '+s.name);
  ok(Math.abs(center201(drink)-center201(spot))>99);
  ok(center201(drink)>=56&&center201(drink)<=innerWidth-56);
  ok.equal(drink.dataset.side,'yes')
 }
 aligned201(R[0]);
 console.log(node('line170').textContent);ok.match(node('line170').textContent,/連撳/);
 hit(drink);wait(()=>H.brewing());
 node('.back67').onclick();tick(5);ok(!H.brewing());ok.equal(cash(),first);
 wait(()=>!drink.hidden&&drink.offer.type==='order');
 hit(drink);playCup();doJob(3);doJob(4);doJob(5);
 wait(()=>!F.job);ok(W.door.length===0);ok(cash()>first);const second=cash();
 doJob(0);doJob('lead');doJob(1);
 wait(()=>!spot.hidden&&spot.job.k===2);
 const plate=spot.job.j;ok.equal(plate.station.idx,2);aligned201(R[2]);const beforeBoost=center201(spot);
 doJob(2);wait(()=>F.job?.step==='cook');ok.equal(spot.dataset.task,'boost');ok.equal(center201(spot),beforeBoost,'acceleration stays at the same position');
 hit(spot);hit(spot);tick();ok(plate.snap.tapCount>0);
 spot.onpointerdown(p);wait(()=>plate.snap.cooked);spot.onpointerup(p);spot.onclick({detail:1});
 tick(6);ok(!F.line.length&&!F.job);ok.equal(cash(),second);
 doJob(3);doJob(4);doJob(5);wait(()=>!F.job);
 ok.deepEqual(F.stats.done,[3,3,3,3,3,3]);ok(cash()>second);
 ok.deepEqual(open200(),[0,2]);ok.equal(R[0].sold,2);ok.equal(R[2].sold,1);
 console.log('scene sales',first,second,cash(),'boosts',plate.snap.tapCount);
 restore();ok.deepEqual(open200(),[0,2]);ok(!W.lesson.welcome200&&W.lesson.gift200);ok(gift.hidden);
}

if(['quiet200','service200','jobs200'].includes(mode110)){
 const auto=mode110==='jobs200',idle=mode110==='quiet200',log=[];
 let max=0,nonzero=0,two=0,count=0,seated=0,stuck=0,last=null,alone=true,pop=0,prev=new Set(),before=first,guests=0,sold=1;
 fit200();const head=node('next190');
 for(let i=0;i<4650;i+=5){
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
  if(auto&&D('school110.level()')>=3&&!D('crew70.team().length')&&!F.job&&cash()>230){A.hireChef(R[0],true)}
  if(auto&&D('school110.level()')>=4&&cash()>D('zo()')&&!D('$e.length')&&!F.job){A.upgradeAction('hire')}
  if(auto&&!D('need180()'))continue;
  F.render(clock/1000);
  if(F.answer()){F.add(0);continue}
  if(F.job){if(F.job.step==='cook')F.tap();continue}
  if(head.job&&!head.disabled){head.onpointerdown();head.onclick()}
 }
 console.log(JSON.stringify({mode:mode110,seed:process.argv[3],log,cash:+cash().toFixed(2),sales:D('crew70.sold()'),staff:D('[crew70.team().length,$e.length]')}));
 ok(log.some(m=>m.shift==='午市'));
 if(idle){ok.equal(cash(),first);ok.equal(D('crew70.sold()'),1)}
 else ok(cash()>first)
 if(auto)ok(!D('need180()'))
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
 const b=node('next190');
 function quick(k){
  wait(()=>{F.render(clock/1000);return b.job?.k===k});
  if(k==='4'){b.touch200='3';b.onclick({detail:0});return}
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
if(mode110==='shop200')checkHud(true,false);else if(!['jobs200','service200'].includes(mode110))checkHud(false,false);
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
