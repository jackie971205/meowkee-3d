// Node 24, flattened game. node tests/jar-0660.cjs [fresh|late] [seed].
// Native tick and sales ledger, renderer replaced by the stock test DOM.
// The first sale is played through from zero. Other checks use a documented
// fixture shop, sequential time steps and explicit edge-case saves only.
'use strict';
const fs=require('node:fs'),path=require('node:path'),ok=require('node:assert/strict');
const [test='fresh',id='56']=process.argv.slice(2);
const file=path.resolve('tests',test==='fresh'?'solo-0180.cjs':'economy-0270.cjs');
const local=require('node:module').createRequire(file);
const read=p=>fs.readFileSync(p,'utf8');
let t=1798500000000;
Date.now=()=>t;
const jump=seconds=>t+=1000*seconds;
Object.defineProperty(globalThis,'crypto',{configurable:true,value:undefined});
Object.assign(process.env,{SC:'story',GRADE:'',CHAIN_SAVE:'',GUIDE410:'1',MARKET360:'1',CHOICE520:'2',ROLE:'chef'});
if(test==='fresh'){
 process.argv=['node',file,'opening330',id];
 let source=read('tests/opening-0330.cjs');
 ok(source.includes('if(n()!==prev){const delta'));
 source=source.replace('if(n()!==prev){const delta','if(n()===1)return ('+fresh.toString()+')({W,cash,D,ok,node,jump});if(n()!==prev){const delta');
 const driver={};
 new Function('module','require','jump',source)(driver,local,jump);
 const setup=read(file).replace("require('./opening-0330.cjs')","driver");
 new Function('driver','require',setup)(driver.exports,local);
}else{
 ok.equal(test,'late');
 process.argv=['node',file,'paths311',id,'late','idle','120','mixed'];
 const setup=read(file).split("let ms=0;performance.now=")[0];
 new Function('require','jump',setup+';\n('+late.toString()+')(jump)\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<400).slice(0,18).join("\\n"));process.exitCode=1}')(local,jump);
}
function fresh({W,cash,D,ok,node,jump}){
 const summary=()=>W.summary(),jar=()=>summary().jar562;
 ok(!W.lesson.course330.done);ok.equal(W.lesson.tables310,1);
 const ready=jar(),q=cash();
 const earned=ready.available,firstMinute=Math.min(earned,Math.floor(ready.rate)),coldReload=Math.min(earned-firstMinute,Math.floor(3*ready.rate)),left=earned-firstMinute-coldReload;
 ok(earned>0);ok.equal(earned,ready.capacity);ok.equal(ready.hours,2);ok.equal(ready.last,0);ok.equal(summary().lastAway,0);
 const resume=s=>{W.pause();jump(s);W.resume();ok(W.save())};
 const closeTo=(a,b)=>ok(Math.abs(a-b)<1e-7,a+' vs '+b);
 resume(59);ok.equal(jar().available,earned);closeTo(cash(),q);ok.equal(jar().last,0);
 resume(60);ok.equal(jar().last,firstMinute);ok.equal(jar().available,earned-firstMinute);closeTo(cash(),q+firstMinute);
 ok.equal(summary().lastAway,firstMinute);
 W.resume();closeTo(cash(),q+firstMinute);ok.equal(jar().available,earned-firstMinute);
 resume(-70);closeTo(cash(),q+firstMinute);ok.equal(jar().last,0);
 resume(70);closeTo(cash(),q+firstMinute);ok.equal(jar().last,0);
 const archive=W.exportCode();
 jump(3*60);
 // Non-paused, cold restart while the opening lesson is still active.
 W.start();ok.equal(jar().available,left);ok.equal(jar().last,coldReload);closeTo(cash(),q+firstMinute+coldReload);
 W.start();closeTo(cash(),q+firstMinute+coldReload);ok.equal(jar().available,left);
 resume(12*3600);ok.equal(jar().available,0);closeTo(cash(),q+earned);
 resume(12*3600);ok.equal(summary().lastAway,0);closeTo(cash(),q+earned);
 ok(W.receive(archive).ok);closeTo(cash(),q+firstMinute);ok.equal(jar().last,0);ok.equal(jar().available,earned-firstMinute);
 ok(W.receive(archive).ok);closeTo(cash(),q+firstMinute);ok.equal(summary().lastAway,0);
 W.start();ok.equal(jar().available,earned-firstMinute);closeTo(cash(),q+firstMinute);
 ok.equal(W.lesson.tables310,1);ok(W.save());
 console.log(JSON.stringify({table:1,ready,firstMinute,coldReload,max:earned,short:0,repeat:0,rewind:0,import:0}));
}
function late(jump){
 let ms=0;performance.now=()=>ms;
 const advance=s=>{for(let k=0;k<s*2;k++){ms+=500;sim(.5)}};
 const jar=()=>W.summary().jar562,summary=()=>W.summary();
 const resume=s=>{W.pause();jump(s);W.resume();ok(W.save())};
 const closeTo=(a,b)=>ok(Math.abs(a-b)<1e-5,a+' vs '+b);
 const load=data=>{const done=W.receive(code(data));ok(done.ok,done.why);D('business60.close();Vt=false;Dr("overview")')};
 const price=[[1,60],[6,100],[12,300],[18,1000],[24,2400],[30,5000],[40,15000],[48,27000],[60,60000],[80,150000],[120,450000]];
 ok(Cw.spec100('none'));
 const fixture=parse(W.exportCode());
 const original=JSON.parse(fs.readFileSync('tests/legacy-energy48.json','utf8')).code;
 ok(W.receive(original).ok);ok.equal(Owner110.info(W.owner110).lv,48);
 const legacy=W.jar660();ok.equal(legacy.rateLevel,1);
 const imp=W.exportCode();ok(W.receive(imp).ok);ok.deepEqual(W.jar660(),legacy);
 resume(43200);ok.equal(W.jar660().last,legacy.available);ok.equal(W.jar660().available,0);
 const make=lv=>{
  const o=JSON.parse(JSON.stringify(fixture));
  const s=o.shops[0];
  delete s.jar562;
  s.lesson.tables310=15;s.activeSales=500;s.till=o.cash=1e8;
  o.rest=43200;
  Object.assign(o.owner110,{service:Owner110.marks[lv-1],study:0,extra:0,credit:0});
  return o
 };
 const full=(lv,n)=>{
  load(make(lv));ok.equal(Owner110.info(W.owner110).lv,lv);
  for(let k=1;k<n;k++){
   const before=W.jar660(),cash=D('q');
   ok(W.buyJar660('rate',k));ok(!W.buyJar660('rate',k));
   ok(W.buyJar660('cap',k));ok(!W.buyJar660('cap',k));
   const after=W.jar660();
   ok(after.capacity===after.available&&after.capacity>before.capacity);
   ok.equal(before.nextHours,after.hours);ok.equal(before.nextRate,after.rate);
   closeTo(cash-D('q'),before.rateCost+before.capCost)
  }
  if(n===7){ok(!W.buyJar660('cap',7));ok(!W.buyJar660('rate',7));ok.equal(W.jar660().rateCost+W.jar660().capCost,0)}
  return W.jar660()
 };
 const rows=[];
 for(const [lv,cost] of price){
  for(const tier of [1,7]){
   const info=full(lv,tier),cash=D('q'),sold=shop().activeSales;
   ok.equal(info.hours,tier===1?2:12);ok.equal(info.available,info.capacity);
   resume(43200);
   const total=summary().lastAway;
   closeTo(total,D('q')-cash);ok.equal(shop().activeSales,sold);ok.equal(W.jar660().available,0);ok.equal(W.jar660().last,info.capacity);
   ok(total>=3*cost&&total<=6*cost,lv+' x '+total/cost);
   rows.push({lv,tier,total:+total.toFixed(2),tips:W.jar660().last,items:+(total/cost).toFixed(3)});
   W.start();ok.equal(summary().lastAway,0);closeTo(D('q'),cash+total);ok.equal(W.jar660().available,0);
   resume(-120);resume(120);closeTo(D('q'),cash+total);
  }
 }
 const a=full(48,7),snapshot=parse(W.exportCode());
 const old=parse(W.exportCode());
 old.shops[0].jar562={available:159,through:0};
 load(old);ok.equal(W.jar660().available,159);
 resume(43200);ok.equal(W.jar660().last,159);
 resume(43200);ok.equal(W.jar660().last,0);
 ok(W.buyJar660('cap',1));ok.equal(W.jar660().available,0);
 const small=make(6);small.cash=small.shops[0].till=0;load(small);ok(!W.buyJar660('cap',1));
 const invalid=make(18);
 for(const [available,rateLevel,capLevel] of [[50,0,6],[50,3,8],[50,1.5,1],[2356201,7,7],[-5,2,2],[12361,undefined,undefined]]){
  invalid.shops[0].jar562={available,through:0,rateLevel,capLevel};
  ok(!W.receive(code(invalid)).ok);
 }
 const checkpoints=[];
 for(const minutes of [1,30,120,180,360,600,719,720,900]){
  load(snapshot);const z=W.jar660();resume(minutes*60);
  const tips=W.jar660().last;
  ok.equal(tips,Math.min(z.capacity,Math.floor(Math.round(z.rate*100)*(Math.min(120,minutes)*12+Math.max(0,minutes-120))/1200)));
  checkpoints.push([minutes,tips]);
 }
 console.log(JSON.stringify({legacy,rows,checkpoints}));
}
