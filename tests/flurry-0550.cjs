// Run from the flattened current build: node tests/flurry-0550.cjs [count=120] [outdir].
// To probe the preceding flat build, cd to its root and run the same absolute script
// with count=6. SEED_OFFSET, JOBS (default 3), and CONTROL=1 are optional.
// Each child loads fresh game state. This is input simulation, not a physical screen
// test. We deliberately put the order/lens handlers under a finger as worst-case
// retargets. It measures the safety boundary, not the incidence of layout overlap.
'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const file=path.resolve('tests/solo-0180.cjs');
if(process.argv[2]==='one'){
 const n=+process.argv[3],size=[[320,568],[390,844],[430,932]][n%3],seed=5520001+n;
 Object.assign(process.env,{WIDTH:String(size[0]),HEIGHT:String(size[1]),SC:'story&school=hire'});
 process.argv=['node',file,'pots540',String(seed),String(n)];
 const stub=fs.readFileSync(file,'utf8').split("if(mode110==='passive440')")[0]
  .replace('try{for(let [,s]',"globalThis.listen540={};globalThis.captures552={};try{for(let [,s]")
  .replace('vm.runInThisContext(s,{displayErrors:false})',String.raw`
   s=s.replace('oi.style.touchAction="none";','oi.style.touchAction="none";oi.addEventListener=(k,f)=>(listen540[k]??=[]).push(f);')
      .replace('window.addEventListener(key,tail380,{capture:true,passive:false})','captures552[key]=tail380');
   vm.runInThisContext(s,{displayErrors:false})`);
 new Function('require',stub+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,16).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));
}else{
 const count=Number(process.argv[2]||120),offset=Number(process.env.SEED_OFFSET||0),workers=Number(process.env.JOBS||3),folder=process.argv[3];
 assert(count>0&&Number.isInteger(count)&&Number.isInteger(workers)&&workers>0);
 if(folder)fs.mkdirSync(folder,{recursive:true});
 let i=0;const all=[];
 async function worker(){
  while(i<count){
   const n=(i++)+offset;
   const row=await new Promise((resolve,reject)=>cp.execFile(process.execPath,[__filename,'one',String(n)],{timeout:120000},(err,stdout,stderr)=>{
    if(err)return reject(new Error('round '+n+': '+stderr.slice(-520)));
    try{resolve(JSON.parse(stdout.trim().split('\n').pop()))}catch(e){reject(e)}
   }));
   all.push(row);
   if(folder)fs.writeFileSync(path.join(folder,'burst-'+row.seed+'.json'),JSON.stringify(row)+'\n');
   if(all.length%20===0)console.log('rounds',all.length)
  }
 }
 Promise.all(Array.from({length:workers},worker)).then(()=>{
  const total=key=>all.reduce((s,r)=>s+r[key],0);
  const failed=all.filter(r=>r.orders||r.zoom||r.other||!r.newOK);
  console.log(JSON.stringify({rounds:all.length,widths:[...new Set(all.map(r=>r.width))].sort(),intervals:[...new Set(all.map(r=>r.interval))].sort((a,b)=>a-b),icons:all.filter(r=>!r.ray).length,rays:all.filter(r=>r.ray).length,empty:all.filter(r=>!r.extra).length,boostTaps:total('boosts'),afterPresses:total('after'),orderOpens:total('orders'),cameraChanges:total('zoom'),other:total('other'),failed:failed.length}));
  if(!process.env.CONTROL)assert.equal(failed.length,0,JSON.stringify(failed.slice(0,2)))
 }).catch(e=>{console.error(e.stack);process.exitCode=1})
}
function exercise(){
 globalThis.HTMLElement=class{};
 const n=Number(process.argv[4]),ray=n%2===1,extra=(Math.floor(n/36)+Math.floor(n/6))%2===1;
 const interval=[65,102,148,196,275,380][Math.floor(n/6)%6];
 const ret={seed:5520001+n,width:innerWidth,height:innerHeight,interval,ray,extra,boosts:0,after:0,orders:0,zoom:0,other:0,newOK:true};
 fit200();ret.width=innerWidth;ret.height=innerHeight;node('upClose').onclick();
 for(let i=0;i<(extra?2:1);i++){
  W.door.splice(0);W.door.push({n:1,share:false,ttl:100,patience:100});tick(2);seat210();
  wait(()=>xs[i].state!=='enter');
  xs[i].items.splice(0,xs[i].items.length,R[2],R[2]);ok(F.add(1,xs[i]));wait(()=>!F.job)
 }
 const money=cash(),b=node('machine540-2'),canvas=D('oi'),book=node('orders400'),ledger=node('more330'),lens=node('frame540');
 ok.equal(b.row330.kind,'cook');ok(!b.hidden);ok(typeof captures552.pointerdown==='function');
 canvas.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight});
 const project=a=>D('(()=>{const s=re['+a+'];const v=new D(s.x,.69,s.z).project(Xt);return [Math.round((v.x+1)*innerWidth/2),Math.round((1-v.y)*innerHeight/2)]})()');
 for(const dlg of [book,node('sheet430')]){
   dlg.showModal=()=>dlg.open=true;dlg.close=()=>{dlg.open=false;dlg.onclose?.()}
 }
 const [x,y]=ray?project(2):[parseFloat(b.style.left),parseFloat(b.style.top)];
 ok(Number.isFinite(x)&&Number.isFinite(y));if(ray)ok.equal(D('By')(x,y,true)?.idx,2);
 const target=ray?canvas:b;
 const send=(el,type,dx=0,dy=0,id=99,detail=1)=>{
  let blocked=false;
  const e={...ptr210(x+dx,y+dy),pointerId:id,detail,type,pointerType:detail?'touch':'',cancelable:true,timeStamp:clock,target:el===canvas?el:{closest:s=>s==='button'?el:null},stopImmediatePropagation(){blocked=true}};
  captures552[type]?.(e);
  if(!blocked){
   if(el===canvas){for(const f of listen540[type]||[])f(e)}
   else el['on'+type]?.(e)
  }
  return blocked
 };
 const press=(el,d=35,dx=0,dy=0,id=99)=>{
  const stopped=send(el,'pointerdown',dx,dy,id);clock+=d;
  const up=send(el,'pointerup',dx,dy,id);send(el,'click',dx,dy,id);
  if(book.open){ret.orders++;book.close()}
  if(F.lens540){ret.zoom++;F.zoom540(-1)}
  return [stopped,up]
 };
 press(target);ok(F.job?.k===2);wait(()=>F.job.step==='cook');const z=F.job.j.snap;
 const feed=ms=>{let left=ms;while(left>0){const d=Math.min(50,left);clock+=d;sim(d/1000);left-=d}F.render(clock/1000)};
 for(let i=0;i<150&&F.job&&!z.cooked;i++){
  const d=Math.min(interval-10,26+n%23);press(target,d);clock-=d;feed(interval);ret.boosts++
 }
 ok(z.cooked);ok(z.tapCount>0);wait(()=>!F.job);ok.equal(cash(),money);
 const produced=jobs.filter(j=>j.snap?.cooked).length;ok.equal(produced,extra?3:2);
 // Only input time advances after completion. Force targets to change under a
 // stationary thumb independently of the browser's layout or the simulation.
 const drift=[0,1,-3,17,-20,7,0,-11];const after=Math.ceil(2450/interval)+6;
 for(let i=0;i<after;i++){
  const dx=drift[(n+i)%drift.length];
  const victim=i%7===5?lens:i%7===6&&extra?target:ledger;
  const [blocked]=press(victim,19,dx,0,401+i);clock+=interval-19;ret.after++;
  if(!blocked&&victim===target)ret.other++
 }
 if(F.job||F.line.length||jobs.filter(j=>j.snap?.cooked).length!==produced)ret.other++;
 // A held rejected press released long after the quiet threshold must not open
 // an order on release, including delayed synthetic Safari-style click dispatch.
 press(ledger,980);ret.after++;
 // Test an idle raw cooker independent of any long streak. This was a zoom trigger.
 clock+=1000;
 const idle=R.find(s=>s.unlocked&&s.idx!==2&&!F.liveRow540(s.idx));
 ok(idle);F.eq540(idle.idx);
 if(F.lens540){ret.zoom++;F.zoom540(-1)}
 if(!process.env.CONTROL){
  // Explicit controls should still work. Distant, keyboard and fresh same-point
  // clicks are separate intentional gestures, unlike the preceding pointer tail.
  F.mark380(ptr210(x,y),{j:jobs.find(j=>j.snap?.cooked)});
  ok(!send(ledger,'click',0,0,0,0));ok(book.open);book.close();
  press(ledger,40,90);ok.equal(ret.orders,1);ret.orders--;
  clock+=700;press(ledger);ok.equal(ret.orders,1);ret.orders--;
  press(lens);ok.equal(ret.zoom,1);ret.zoom--;
  if(extra){tick(3);press(target);ret.newOK=!!F.job}
 }
 console.log(JSON.stringify(ret));
}
