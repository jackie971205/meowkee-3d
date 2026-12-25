// Node synthetic pointer dispatch, real camera, ticket, grading and shift rules.
// This suite does not render the 3D scene or the CSS.
const fs=require('fs');
const run=fs.readFileSync('tests/solo-0180.cjs','utf8').split('const tea=()=>F.job?.j')[0]
 .replace('try{for(let [,s]',"globalThis.listen540={};try{for(let [,s]")
 .replace("vm.runInThisContext(s,{displayErrors:false})",String.raw`s=s.replace('oi.style.touchAction="none";','oi.style.touchAction="none";oi.addEventListener=(k,f)=>(listen540[k]??=[]).push(f);');
 vm.runInThisContext(s,{displayErrors:false})`);
process.env.SC='story&school=profit&boss=1&v=0591';process.env.AUTOSERVICE='1';
new Function('require',run+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,16).join("\\n"));process.exitCode=1}')(require);
function exercise(){
 globalThis.HTMLElement=class{};
 const event=(t,p)=>listen540[t].forEach(f=>f(p));
 const project=(a)=>D('(()=>{const s=re['+a+'];const v=new D(s.x,.69,s.z).project(Xt);return [Math.round((v.x+1)*innerWidth/2),Math.round((1-v.y)*innerHeight/2)]})()');
 const advance=()=>{tick(2);D('(()=>{const [x,y,z]=[te.tTarget.x,te.tTarget.y,te.tTarget.z];Xt.aspect=innerWidth/innerHeight;Xt.fov=te.tFov;Xt.updateProjectionMatrix();Xt.position.set(x,y+Math.cos(te.tPol)*te.tDist,z+Math.sin(te.tPol)*te.tDist);Xt.lookAt(x,y,z);Xt.updateMatrixWorld();K.updateMatrixWorld(true)})()');tick(2)};
 const layout=[];
 node('boss490').open=false;D('oi').getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight});
 tick(4);
 ok(F.engaged);ok.equal(R.filter(x=>x.unlocked).length,14);
 // Force concurrent ready plates in all 14 slots for a reprojection test.
 fit200();
 let j;
 wait(()=>!!(j=jobs.find(x=>x.station&&x.snap&&!x.snap.cooked&&x.cust?.table)),500);
 const sample=R.map(station=>({...j,station,readyAt:D('nn'),snap:{...j.snap,cooked:true}}));
 jobs.push(...sample);
 const draw=()=>{clock+=200;D('nn+=.15');F.render(clock/1000)};
 const snap=()=>{D('(()=>{const [x,y,z]=[te.tTarget.x,te.tTarget.y,te.tTarget.z];Xt.aspect=innerWidth/innerHeight;Xt.fov=te.tFov;Xt.updateProjectionMatrix();Xt.position.set(x,y+Math.cos(te.tPol)*te.tDist,z+Math.sin(te.tPol)*te.tDist);Xt.lookAt(x,y,z);Xt.updateMatrixWorld()})()');draw()};
 const ready=()=>[...testRail330.values()].filter(b=>b.row330?.kind==='send'&&!b.hidden&&!node('pass350').hidden);
 const audit=()=>{
   const plates=ready().sort((a,b)=>point210(a)[0]-point210(b)[0]);
   let right=-500;
   for(const b of plates){
     const [x,y]=point210(b),width=parseFloat(b.style.width);
     ok(x-width/2>=right-.01,'overlap');right=x+width/2;
     const s=b.row330.j.station,p=D('MKSpace460');
     const pt=new (D('D'))(s.x,p.passY+.10,p.passZ).project(D('Xt'));
     ok(Math.abs((pt.x+1)*innerWidth/2-x)<.52&&Math.abs((1-pt.y)*innerHeight/2-y)<.52);
   }
   return plates
 };
 for(const [w,h] of [[320,568],[390,844],[430,932],[960,525],[2048,1120]]){
  process.env.WIDTH=w;process.env.HEIGHT=h;fit200();draw();
  const overview=audit();ok.equal(overview.length,14);
  console.log(w,h,'ready',H.ready().length,'overview',overview.length,'rail',testRail330.size);
  const seen=new Set(),before=cash();
  ok(F.zoom540(0));snap();
  let smallest=100;
  for(const p of F.lens540.entries){
   F.zoom540(null,p[0]);snap();
   for(const b of audit().filter(x=>p.includes(x.row330.j.station.x))){
    const id=b.row330.id;
    const e=ptr210(...point210(b));
    smallest=Math.min(smallest,parseFloat(b.style.width));
    b.onpointerdown(e);ok(handUI.active());ok(!F.lens540);
    fit200();draw();testLabels();ok(handUI.rings.some(r=>!r.hidden));
    b.onpointercancel(e);draw();ok(!handUI.active());seen.add(id);
    F.zoom540(null,p[0]);snap();
   }
  }
  ok.equal(seen.size,14);ok(smallest>=44);ok.equal(cash(),before);ok(F.zoom540(-1));
  layout.push({w,h,overview:overview.length,zoom:seen.size,smallest})
 }
 console.log(JSON.stringify(layout))
}
