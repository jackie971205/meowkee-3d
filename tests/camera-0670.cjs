// Routed demo, real Three.js camera and actual controller methods. Node stubs
// only for DOM, audio and WebGL output. This does not test CSS or a device.
// Run from a flat build: node tests/camera-0670.cjs
process.env.SC='story&school=profit&room=studio&counter=16&boss=1&auto=1';
const fs=require('fs'),path=require('path'),file=path.resolve('tests/solo-0180.cjs');
let text=fs.readFileSync(file,'utf8');
text=text.slice(0,text.indexOf("if(mode110==='models420')"));
process.argv=['node',file,'tier470','41'];
new Function('require',text+';('+main.toString()+')();}catch(e){console.error(e.stack?.split("\\n").filter(x=>x.length<500).slice(0,12).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));
function main(){
 const coords=()=>D('pn.map(o=>[o.type,o.x,o.z,o.rot,o.style240])');
 const results=[],btn=k=>node('ml-'+k).onclick(),E=D('mkEditor');
 const bounds=D(`()=>{
  const points=pn.flatMap(a=>{
   const b=Jo(a.type,a.x,a.z,a.rot);
   return [b.fx0,b.fx1].flatMap(x=>[b.fz0,b.fz1].flatMap(z=>[0,1.8].map(y=>new D(x,y,z).project(Xt))))
  });
  return {n:cn.length,active:floor170.engaged,range:te.dist,x:Math.max(...points.map(p=>Math.abs(p.x))),top:Math.max(...points.map(p=>p.y)),bottom:Math.min(...points.map(p=>p.y)),z:Math.max(...points.map(p=>Math.abs(p.z)))}
 }`);
 function camera(n,active){
  ok.equal(F.engaged,active);
  for(const [w,h] of [[320,568],[390,844],[430,932]]){
   innerWidth=w;innerHeight=h;D('zl();Dr("overview")');A.snapCam();
   const data=bounds();
   ok.equal(data.n,n);ok.equal(data.active,active);
   ok(data.range<=100&&data.x<.97&&data.top<.80&&data.bottom>-.58&&data.z<1,JSON.stringify({w,h,data}));
   results.push([n,w,h,active,+data.x.toFixed(4),+data.top.toFixed(4),+data.bottom.toFixed(4)])
  }
 }
 function check(){
  const m=D('mkWalkBuild()'),slots=D('mkSeatSlots');
  ok(m.pass);ok.equal(m.blocked,0);
  for(const t of D('cn'))slots(t.type).forEach((_,i)=>ok(!m.seatSide(t,i).screened,t.type+'/'+i))
 }
 function reload(){
  const prev=coords(),money=cash(),result=A.importSaveCode(A.exportSaveCode());
  ok(result.ok,result.why);ok.equal(cash(),money);ok.deepEqual(coords(),prev)
 }
 ok(D('Zi'));ok.equal(D('He'),6);ok.equal(D('mkLimit462()'),16);
 ok.equal(D('cn.length'),16);ok.equal(D('pn.length'),22);
 ok.deepEqual(D("cn.reduce((a,t)=>{a[t.type]=(a[t.type]||0)+1;return a},{})"),{wood:4,booth:2,table:4,long:4,bar:2});
 ok.equal(D('mkLiveRows().length'),2);
 E.close();D('business60.close();Vt=false;Dr("overview")');
 const original=coords();
 if(F.engaged)F.stop();check();camera(16,false);ok(F.start());camera(16,true);
 F.stop();reload();ok(W.budget('expand','pay',6));
 ok.equal(D('He'),7);ok.equal(D('mkLimit462()'),18);ok.deepEqual(coords(),original);
 ok.equal(W.fund().total,0);
 E.open();btn('add-bar');btn('add-bar');btn('apply');
 ok(!D('Zi'),node('ml-status').textContent);
 ok.equal(D('cn.length'),18);ok.deepEqual(coords().slice(0,original.length),original);
 check();if(F.engaged)F.stop();camera(18,false);ok(F.start());camera(18,true);
 F.stop();reload();check();
 console.log('camera-0670 [tables,w,h,serving,absX,top,bottom]',JSON.stringify(results));
 const record=W.record;let bills=0,plates=0;
 W.record=(a,b,g)=>{bills++;plates+=g.billItems.length;return record(a,b,g)};
 const since=D('nn'),design=coords();
 for(let i=0;i<24;i++){A.advance(5);ok.deepEqual(coords(),design)}
 const elapsed=D('nn')-since;
 ok(bills>0&&plates>0&&elapsed>119);
 console.log('camera-0670 resumed',JSON.stringify({bills,plates,elapsed}));
}
