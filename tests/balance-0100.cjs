// Reproducible headless checks for Meow Kee 3D 0.10.0, Node 24+. No dependencies.
// node tests/balance-0100.cjs late20 41 hand mix 150 wood
// node tests/balance-0100.cjs late20 77 532 idle 120 mixed lunch
// node tests/balance-0100.cjs mid 41 sweep
// node tests/balance-0100.cjs late20 41 safety
// Stage early/mid/late5/late20. Builds none/hand/ops/finance/mixed or three ranks.
// First digit is cooking, second is offline, third is management.
// Deterministic inputs, a mocked renderer and live game simulation. Each test starts
// from a staged shop, separate from the browser save. Revenue is change in till.
// The sweep projects repeated days with a fixed managed forecast and no spending.
const [stage="late20",seedArg="41",build="mixed",styleArg="idle",duration="150",floorArg="wood",meal="breakfast"]=process.argv.slice(2)
process.argv=[process.execPath,__filename,"test",seedArg,"h",stage,build,styleArg,duration,floorArg,meal]
process.chdir(require("node:path").resolve(__dirname,".."))
const fs=require("node:fs"),vm=require("node:vm")
let seed=+process.argv[3]||41;Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
const noop=()=>{},nodes={},store={},node=k=>nodes[k]??=mock();
function mock(){let a,cl=new Set(),props={nodeType:1,width:390,height:844,clientWidth:390,clientHeight:844,style:{setProperty(){},removeProperty(){}},dataset:{},classList:{contains:k=>cl.has(k),toggle:(k,v)=>v?cl.add(k):cl.delete(k),add:k=>cl.add(k),remove:k=>cl.delete(k)},textContent:'',innerHTML:'',value:'',open:false,children:[],childNodes:[{}],getAnimations:()=>[],querySelector:k=>k.startsWith('#upgradePanel.show')?null:node(k),querySelectorAll:k=>k==='.mk-meter'?Array.from({length:28},mock):k==='button'?[mock(),mock(),mock()]:[],getElementById:node,cloneNode:()=>mock(),setAttribute:noop,getAttribute:()=>null,createElement:()=>mock(),createElementNS:()=>mock(),createTextNode:()=>mock(),getBoundingClientRect:()=>({width:390,height:844,left:0,top:0}),showModal(){this.open=true},close(){this.open=false},getContext:()=>mock(),createLinearGradient:()=>mock(),createRadialGradient:()=>mock(),measureText:x=>({width:10*String(x).length}),appendChild:x=>x,closest:()=>null,hasAttribute:()=>false,hidden:false};
return a=new Proxy(props,{get(o,k){if(k in o)return o[k];if(['documentElement','head','body','domElement','shadowMap','capabilities','parentElement','firstElementChild','parentNode','lastElementChild','content'].includes(k))return o[k]=mock();return noop}})}
let ms=0;globalThis.performance={now:()=>ms};let frame,draws=0;
Object.assign(globalThis,{window:globalThis,self:globalThis,location:{search:'?play=story',href:'https://example.org/?play=story',pathname:'/'},devicePixelRatio:1,innerWidth:390,innerHeight:844,screen:{width:390,height:844},document:mock(),getComputedStyle:()=>mock(),Image:class{constructor(){return mock()}},matchMedia:()=>({matches:false,addEventListener:noop}),addEventListener:noop,requestAnimationFrame:f=>{if(f.name==='Z0')frame=f},cancelAnimationFrame:noop,ResizeObserver:class{observe(){}},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},setInterval:noop,setTimeout:noop,mock,node,incDraw:()=>draws++})
try{let h=fs.readFileSync("index.html","utf8").replace(/<script src="\.\/([\w.-]+)"><\/script>/g,(_,p)=>'<script>'+fs.readFileSync(p,'utf8')+'</script>')
if(!h.includes("0.10.0"))throw Error("Use the 0.10.0 release checkout")
for(let [,s] of [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].slice(0,4)){
s=s.replace('Mn=new il({antialias:!0,powerPreference:"high-performance"})','Mn=Object.assign(mock(),{render:incDraw})').replace('Er();init3();bootChain();','globalThis.inspectGame=x=>eval(x);Er();init3();bootChain();')
vm.runInThisContext(s,{displayErrors:false})}
let C=meowCompany,A=__proto3d,D=inspectGame,sim=t=>A.advance(t),W=D('mkWorld'),H=D("hands65"),shop=()=>W.here522(),ok=require('node:assert/strict')
node('mk-skip').onclick();

function prepare(){
const mode=process.argv[5]||'grow',R=A.stations,T=meow.team,cash=()=>D("q"),n=+process.argv[6]||30,late=mode.startsWith('late'),mid=mode.startsWith("mid"),manual=mode.endsWith("tap")
D("bf=1");sim(.2);T.data().seed71=41
function staff(){for(const k of [0,4,2,6,1,3])if(!R[k].chefHired&&R[k].unlocked&&D("crew70.room()"))A.hireChef(R[k],true)}
const add=[6,3,5,1,8,7,9,10,11,12,13]
if(late||mid||mode==="early"){
 A.setMoney(2000000)
 for(let k of add.slice(0,late?11:mid?2:1))A.upgradeStation(R[k],true)
 for(let s of R.filter(s=>s.unlocked)){s.sold=late?1000:mid?55:4;s.step=late?6:mid?3:0;s.cycle=late?(mode==="late20"?20:mode==="late3"?3:5):1;s.equip=late?3:mid?1:0;D("Ks(re["+s.idx+"])")}
 if(mid||late){D("He="+(late?7:4)+";Ft="+(late?14:5)+";tn="+(late?5:2)+";mkEnterRoom(mkWorld.here522());mkShowFood()")
 let items=[];for(let x of (late?[-5.7,-2.35,2.35,5.7]:[-3.6,3.6]))for(let z of (late?[-1.05,1.83,4.71]:[-.5,2,4.5])){if(x===0&&z>4)continue;items.push({x,z,rot:1,type:"wood"})}
 const code='MKDECOR1.'+btoa(JSON.stringify({v:2,items,inventory:{},floorStyle:0,wallStyle:0}))
 ok(D("mkLoadFloor('"+code+"')").ok)
 D('mkEnterRoom(mkWorld.here522());mkShowFood()');staff()
 for(let p of D('crew70.team()')){p.rank=late?4:1;p.xp=late?3200:115;D('sync3("'+p.post+'",team3.at("'+p.post+'"),team3.level(team3.at("'+p.post+'")))')}
 D("v.serviceCount="+(late?4:2)+";Er()")
}else ok(A.hireChef(R[0],true))}else{staff()}

if(late){
 D("tn=5;Ft=19;v.reno.fill(3);Zo(100);v.rep=95;crew70.data().path=[2,1,3];v.serviceCount=5;Er()")
 if(D('crew70.room()'))staff()
 for(let p of D('crew70.team()')){p.rank=4;p.xp=4200;D('sync3("'+p.post+'",team3.at("'+p.post+'"),team3.level(team3.at("'+p.post+'")))')}
 if(mode==="late20"){
  for(let p of D("crew70.team()"))Object.assign(p,{stars71:5,rank:4,xp:20000,craft:3,ability71:3,focus:"pace"})
  shop().cup73.best=[140,150,24,38];shop().cup73.own.fill(2);shop().fit.fill(4)
  D("v.rep=100;v.regulars.fill(110);v.regularVisits=1999;v.group.stage=2;re[0].hidden=2;Ks(re[0]);v.managers={0:true,1:true,2:true};Er()")
 }
 let snap=A.exportSaveCode();ok(A.importSaveCode(snap).ok)

 
}


}
if(build==="safety"){
 prepare()
let c=D("crew70"),M=D("MK100"),r=shop(),z=c.tree100(),start=c.sold();const result=[]
for(const k of ['ops','mixed','hand','finance']){
 ok(c.spec100(k));ok(c.spec100('save',2));ok(c.spec100('none'));ok(c.spec100('load',2));ok(C.save());
 const j=C.summary();ok(D('bossSheet70(crew70,(k,x)=>x,"skills70")').includes('廚神'))
 result.push([k,j.shops[0].profile.net,!!j.shops[0].offBonus,z.v])
}
ok(!c.spec100('add',1)&&!c.spec100('nothing'))
const sale=()=>A.exportSaveCode();let save=sale()
ok(A.importSaveCode(save).ok);z=c.tree100()
ok(z.v[1]===5&&z.bank===0)
M.tick(z,900);ok(z.bank===18000);ok(c.spec100('ops'));ok(M.rest(z,14400,36000).seconds===288);ok(c.spec100('finance'))
let before=C.summary(), money=before.cash,now0=Date.now
ok(Math.abs(before.away100.seconds-864)<1e-6)
try{W.pause();Date.now=()=>now0()+12*3600e3;W.resume()}finally{Date.now=now0}
let after=C.summary();ok(after.lastAway>0&&after.rest===0&&c.tree100().bank===0)
let actual=after.cash-money,est=before.shops[0].profile.net*(before.shops[0].offBonus?1.4:1)*before.away100.seconds/60
console.log(result,{actual,est,credited:after.lastAway,bal:after.away100})
ok(c.spec100("hand"));ok(c.fire100());ok(!c.fire100());ok(H.portion100(0,3)===5);ok(c.spec100("ops"));ok(c.spec100("hand"));ok(!c.fire100());ok(H.portion100(0,3)===4);ok(H.portion100(6,4)===5)
ok(c.spec100("ops"));ok(c.plan100(true));ok(c.spec100('add',0));ok(c.spec100('add',0));ok(c.spec100('add',0));ok(!c.spec100('add',0));ok(c.free100()===6)
ok(A.importSaveCode(sale()).ok);ok(c.tree100().auto)
console.log(D('[mkDoorPlan([{n:8,share:false,ttl:15},{n:1,share:true,ttl:30}]).i,casePlace100(),K.userData.right100.position,mkHall.userData.host100.group.visible,mkHall.userData.host100.armL.parent!=null]'))

}else if(build==="sweep"){
 prepare()
const [mode,route,style,seconds,layout]=process.argv.slice(5),seed0=process.argv[3],R=A.stations,T=D("town80"),lab=T.g.lab,crew=D("crew70"),P=D("mkFlow"),end=mode.startsWith('late'),ttl=+seconds
if(mode==='late5'){for(let r of R)r.sold=110}
if(layout==='mixed'&&end){
 const items=[];for(let x of [-5.7,-2.35,2.35,5.7])for(let z of [-1.05,1.83,4.71])items.push({x,z,rot:1,type:x===5.7?'booth':x===-5.7?'round':'wood'})
 const code='MKDECOR1.'+btoa(JSON.stringify({v:2,items,inventory:{},floorStyle:0,wallStyle:0}))
 ok(D("mkLoadFloor('"+code+"')").ok);D('mkEnterRoom(mkWorld.here522());mkShowFood()')
}
ok(T.board.set(end?[0,1,2,3,4,5,6,7]:R.filter(x=>x.unlocked).map(x=>x.idx)))
ok(lab.plan(layout==='fresh'?2:1));if(end)shop().lab82.xp.fill(30)
{if(/^\d{3}$/.test(route)){crew.tree100().v=Array.from(route,Number);ok(crew.free100()>=0)}else ok(crew.spec100('none'));if(mode==='late20'&&route==='ops')crew.plan100(true)}
D('Er()')

const M=D('MK100'),a=[],state=crew.tree100(),budget=crew.info100().points
for(let m=0;m<=5;m++)for(let f=0;f<=5;f++)for(let o=0;o<=5;o++){
 const v=[m,f,o];if(M.cost(v)>budget)continue;
 state.v=v;D("Er()");ok(C.save());const j=C.summary().shops[0]
 a.push({v:v.join(''),budget,cost:M.cost(v),cash:j.profile.net,boost:j.offBonus?1.4:1})
}
console.log(a.length,((a,M)=>{let result=[],samples=0;
 for(let active of [15,60,240,480]){
 const tiers={1:[],7:[],30:[]};
 for(let {v,cash,boost} of a){
  const z={v:Array.from(v,Number),bank:0,credit:0,fire:0,cool:0,slots:[null,null,null],auto:false};let b=14400,sum=0;
  for(let days=1;days<=30;days++){
   const extra=active*60;M.tick(z,extra);b=Math.min(14400,b+12*extra)
   const rest=M.rest(z,b,(1440-active)*60,true);b=rest.balance;
   let income=rest.seconds*boost*cash/60;
   if(!M.check(z)||!Number.isFinite(income)||income<0||M.rest(z,b,3600).seconds>1e-6)throw Error('ledger '+v);
   sum+=income;samples++;
   if(tiers[days])tiers[days].push({v,daily:Math.round(sum/days),equivalent:sum/days/a[0].cash})
  }
 }
 for(let [days,tab]of Object.entries(tiers)){
   tab.sort((a,b)=>b.daily-a.daily);let champ=tab[0],best=v=>tab.find(t=>t.v===v)?.daily;
   result.push({active,days:+days,best:champ.v,eq:+champ.equivalent.toFixed(1),top:champ.daily,base:best('000'),finance:best("050"),ops:best("005"),mixed:best('434')})
 }
 }
 return {samples,result}
})(a,M))

}else{
prepare()
const [mode,route,style,seconds,layout]=process.argv.slice(5),seed0=process.argv[3],R=A.stations,T=D("town80"),lab=T.g.lab,crew=D("crew70"),P=D("mkFlow"),end=mode.startsWith('late'),ttl=+seconds
if(mode==='late5'){for(let r of R)r.sold=110}
if(layout==='mixed'&&end){
 const items=[];for(let x of [-5.7,-2.35,2.35,5.7])for(let z of [-1.05,1.83,4.71])items.push({x,z,rot:1,type:x===5.7?'booth':x===-5.7?'table':'wood'})
 const code='MKDECOR1.'+btoa(JSON.stringify({v:2,items,inventory:{},floorStyle:0,wallStyle:0}))
 ok(D("mkLoadFloor('"+code+"')").ok);D('mkEnterRoom(mkWorld.here522());mkShowFood()')
}
ok(T.board.set(end?[0,1,2,3,4,5,6,7]:R.filter(x=>x.unlocked).map(x=>x.idx)))
ok(lab.plan(layout==='fresh'?2:1));if(end)shop().lab82.xp.fill(30)
{if(/^\d{3}$/.test(route)){crew.tree100().v=Array.from(route,Number);ok(crew.free100()>=0)}else ok(crew.spec100(route),route);if(mode==='late20'&&route==='ops')crew.plan100(true)}
if(process.argv[10]==='lunch'){shop().market67=360;shop().dayClock=180}D('Er()')
const net=()=>D("q"),book=()=>shop().lab82.day,median=a=>a.sort((a,b)=>a-b)[a.length>>1]||0
let reasons={},tea=[],bbq=[],drop=[],parties=0,orders=0,sent=0,miss=0,stalls=0,blocked=0,waiting=0,ready=P.ready,served=P.served
P.ready=j=>{ready(j);if(!j.rush78&&j.station.idx===0)tea.push(j.readyAt-j.placed);if(!j.rush78&&j.station.idx===6)bbq.push(j.readyAt-j.placed)}
P.served=j=>{orders++;drop.push(D('nn')-j.readyAt);served(j)}
const base=net(),start=D('nn');let pending,plays=0,chill=0,send=null,help=0
function tick(){
 if(style==='idle')return
 if(pending){
 let {j,t,tea,start,end}=pending;if(ms<end)return
 let r,now=ms
 if(tea){
  ms=start+950;H.make(j,'pull',.73);ms+=950;H.make(j,'pull',.73)
  H.make(j,'milk');ms+=Math.round((t.zones[1][0]+t.zones[1][1])*1000);H.make(j,'stop')
  H.make(j,'aim');ms+=890;H.make(j,'tilt');ms=now;r=H.make(j,'finish')
 }else{
 let b=t.state,act=(k,x)=>H.bbq(j,k,x)
 for(const x of b.cuts)act('cut',[x,160])
 for(const to of b.riceTargets)act('drop',{from:[91,169],to})
 for(let i=0;i<4;i++)act('drop',{from:b.tray[i],to:b.slots[i]})
 r=act('sauce',b.line)
 }
 pending=null;chill=ms+1750;if(r){plays++;help+=r.count}else miss++
 return
 }
 if(send){if(ms>=send.end){if(H.send(send.j))sent++;else miss++;H.pause(false);send=null;chill=ms+750}return}
 if(ms<chill)return
 if(style!=='drag'){
 for(let idx of style==='bbq'?[6]:style==='tea'?[0]:plays%2?[6,0]:[0,6]){
 if(H.stocked92(idx))continue;const j=H.offer92(idx);if(!j)continue;let t=idx?H.bbq(j,'start'):H.make(j,'start')
 if(t){pending={t,j,tea:!idx,start:ms,end:ms+(idx?8500:5500)};return}
 }}
 if(style==='mix'||style==='drag'){
 if(!H.claim92())H.reserve92(true);const j=H.ready()[0]
 if(j&&H.claim92()>0&&H.claim92()<=1.6){H.pause(j);send={j,end:ms+750}}
 }}
for(let k=0;k<ttl*4;k++){
 ms=250*k+1;tick();sim(.25);
 if(k%4===3){let door=W.door.length;waiting+=door;if(door&&D('cn.some(t=>t.state==="free")')){stalls++;let why=D("mkDoorPlan(mkWorld.door).reason")||"seating"; reasons[why]=(reasons[why]||0)+1;if(D('mkDoorPlan(mkWorld.door).reason==="load"'))blocked++}}
}
ok(C.save());let z=book(),summary=C.summary(),profile=summary.shops[0].profile,profit=(net()-base)*60/ttl
ok(Number.isFinite(profit)&&D('nn')>=start+ttl-.5)
const row={reasons,mode,route,style,layout,seed0,profit,orders,sent,miss,plays,help,tea:median(tea),bbq:median(bbq),drop:median(drop),stalls,blocked,q:waiting/ttl,late:z.late,paid:z.paid,managed:profile.net,level:crew.sold(),manager:!!summary.shops[0].offBonus, time:ttl,rates:crew.spec100?crew.info100():null}
ok(A.importSaveCode(A.exportSaveCode()).ok);if(row.rates)ok.deepEqual(crew.info100().levels,row.rates.levels)
console.log('OUT '+JSON.stringify(row))
}
}catch(e){console.error(e.stack.split('\n').filter(s=>s.length<520).slice(0,10).join('\n'));process.exitCode=1}

