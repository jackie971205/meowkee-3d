// From a flat game build: VIDEO590=1 node tests/crew-mesh-0590.cjs
// Uses actual 3D builders, mocked DOM / audio / WebGL. The wear lookup is
// controlled below for this test only. No gameplay or GPU frame rate inferred.
process.env.SC='story&school=profit&boss=1&auto=1&counter=18';
const fs=require('fs'),path=require('path'),file=path.resolve('tests/solo-0180.cjs');
let text=fs.readFileSync(file,'utf8');
text=text.slice(0,text.indexOf("if(mode110==='models420')"));
if(process.env.VIDEO590)text=text.replace('createElement:()=>{let n=mock()',`createElement:type=>{if(type==='canvas'){const v=require('@napi-rs/canvas').createCanvas(300,150);v.style={};v.dataset={};v.addEventListener=()=>{};v.setAttribute=()=>{};return v}let n=mock()`);
text=text.replace("vm.runInThisContext(s,{displayErrors:false})","s=s.replace('const look=guild590.look(key);','const look=globalThis.change590?.[key]||0;');vm.runInThisContext(s,{displayErrors:false})");
process.argv=['node',file,'tier470','41'];
new Function('require',text+';('+main.toString()+')();}catch(e){console.error(e.stack?.split("\\n").filter(x=>x.length<500).slice(0,16).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));
function main(){
 const spawn=D('workerModel590'),animate=D('workerPose590'),release=D('workerRelease590'),wear=D('workerWear590');
 const chars=D('team3.cats'),crew=D('$e'),cooks=[...D('chefModels3').values()].filter(c=>c.group.parent),pre=cash(),L=chars.length;
 ok.equal(L,180);
 for(const key of ['c180','c200','w12','c000','w1z','w','__proto__',null,3])ok.equal(spawn(key,0),null);
 const roles=[...chars.map(c=>'c'+c.id),...Array.from({length:12},(_,i)=>'w'+i)];
 const report={n:0,drawCalls:0,maxBatches:0,triangles:0,peakTriangles:0,minY:4,maxY:0,disposed:0,cast:0,motion:0,tex:0};
 const signatures=new Set(),actions=new Set(),seenFaces=new Set(),drawFrames=[];
 function snapshot(actor){
  actor.group.updateMatrixWorld(true);
  let sig=0,g=19,draw=0,tris=0;
  actor.group.traverseVisible(m=>{
   if(!m.isMesh)return;
   const geo=m.geometry,attrs=geo.attributes;
   draw++;tris+=(geo.index?.count||attrs.position.count)/3;
   ok(m.matrixWorld.elements.every(Number.isFinite));
   if(attrs.color){
    // sample across each unique geometry to detect every colourway change
    for(const prop of [attrs.color,attrs.position]){
      const a=prop.array;for(let j=0;j<a.length;j+=79)g=Math.imul(g^Math.round(1024*a[j]),0x01000193)
    }
   }
  });
  report.maxBatches=Math.max(report.maxBatches,draw);report.drawCalls+=draw;
  report.triangles+=tris;report.peakTriangles=Math.max(report.peakTriangles,tris);
  const box=new (D('dr'))().setFromObject(actor.group,true);
  report.minY=Math.min(report.minY,box.min.y);report.maxY=Math.max(report.maxY,box.max.y);
  ok(box.min.y>-.035&&box.max.y<3.1,[actor.worker590.key,box.min.y,box.max.y].join(','));
  return g
 }
 let released=0,expected=0;
 for(const key of roles){
  const looks=new Set();
  for(const look of [0,1,2]){
   const a=spawn(key,look),kit=a.worker590;
   ok.equal(kit.look,look);ok.equal(kit.key,key);ok.equal(a.group.scale.x,1);
   const poses=[];
   for(let k=0;k<12;k++){
    animate(a,k*.43);
    poses.push([a.head.rotation.z,a.head.rotation.x,a.staff420.pawR.position.y].map(x=>x.toFixed(4)).join('/'))
   }
   if(!look)actions.add(poses.join(':'));
   const signature=snapshot(a);
   let face='';
   if(process.env.VIDEO590){
    const im=kit.face.material.map.image,q=im.getContext('2d').getImageData(0,0,im.width,im.height).data;
    let sum=19;for(let i=7;i<q.length;i+=71)sum=Math.imul(sum^q[i],0x01000193);
    face=String(sum);seenFaces.add(face)
   }
   if(!look)signatures.add(signature+':'+face);
   looks.add(signature);
   for(const geo of kit.cloth.map(x=>x.geometry)){geo.addEventListener('dispose',()=>released++);expected++}
   release(a);release(a);
   ok.equal(released,expected);
   report.n++
  }
  ok.equal(looks.size,3,key)
 }
 report.disposed=released;report.cast=signatures.size;report.motion=actions.size;report.tex=seenFaces.size;
 if(process.env.VIDEO590)ok.equal(report.cast,roles.length);
 const actors=[...crew.map(w=>w.char),...cooks];
 ok(cooks.length&&crew.length);ok(actors.length>0);
 const live=actors.map(c=>[c,c.worker590.key,c.group,c.body,c.worker590.face,c.staff420.pawR,c.group.position.toArray()]);
 const before=crew.map(w=>[w.task,w.tray,w.tray.parent,w.char]);
 globalThis.change590={};
 for(const look of [1,2,0,1,2,0]){
  for(const [actor,key]of live)change590[key]=look;
  wear();
  for(const [actor,key,group,body,face,paw,position]of live){
    ok.equal(actor.group,group);ok.equal(actor.body,body);ok.equal(actor.worker590.face,face);ok.equal(actor.staff420.pawR,paw);
    ok.deepEqual(actor.group.position.toArray(),position);ok.equal(actor.worker590.look,look,key)
  }
  for(let j=0;j<crew.length;j++){
    const w=crew[j];ok.equal(w.task,before[j][0]);ok.equal(w.tray,before[j][1]);ok.equal(w.tray.parent,before[j][2]);ok.equal(w.char,before[j][3]);
  }
 }
 for(let k=1;k<=240;k++){
  const t0=process.hrtime.bigint();
  for(let j=0;j<actors.length;j++){
    const a=actors[j];a.staff420.pose(k/30,false,crew[j]);a.group.updateMatrixWorld(true)
  }
  if(k>20)drawFrames.push(Number(process.hrtime.bigint()-t0)*.000001)
 }
 const dom=drawFrames.sort((a,b)=>a-b);
 report.cpuMs={actors:actors.length,samples:dom.length,p50:dom[110],p95:dom[209]};
 report.liveSwaps=actors.length*6;
 report.drawCalls=+(report.drawCalls/report.n).toFixed(2);report.triangles=Math.round(report.triangles/report.n);

 const helper=crew[0],paid=crew[1],held=paid.tray,origNh=D('nh');
 try{
   ok.equal(helper.char.worker590.key,'w0');ok.equal(paid.char.worker590.key,'w1');
   D('nh=()=>1');globalThis.change590.w0=2;wear();
   ok.equal(helper.char.worker590.key,'');ok.equal(helper.char.worker590.look,0);
   ok.equal(paid.char.worker590.key,'w0');ok.equal(paid.char.worker590.look,2);
   ok.equal(held,paid.tray);ok.equal(held.parent,paid.char.body);
   const ref=helper.char.worker590.cloth[0].geometry;
   globalThis.change590.w0=1;wear();
   ok.equal(helper.char.worker590.cloth[0].geometry,ref);
   ok.equal(helper.char.worker590.look,0);
   ok.equal(paid.char.worker590.look,1);
   globalThis.origNh590=origNh;
   D('nh=globalThis.origNh590');wear();
   ok.equal(helper.char.worker590.key,'w0');ok.equal(helper.char.worker590.look,1);
   ok.equal(paid.char.worker590.key,'w1');ok.equal(paid.char.worker590.look,0);
   ok.equal(held.parent,paid.char.body);
   report.rebind=true;
 }finally{globalThis.origNh590=origNh;D('nh=globalThis.origNh590');delete globalThis.origNh590;}
 ok.equal(pre,cash());
 console.log(JSON.stringify(report))
}
