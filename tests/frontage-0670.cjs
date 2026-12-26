// Routed demo, real Three.js camera and actual controller methods. Node stubs
// only for DOM, audio and WebGL output. This does not test CSS or a device.
// Run from a flat build: node tests/frontage-0670.cjs
process.env.SC='story&school=profit&room=studio&counter=16&boss=1&auto=1';
const fs=require('fs'),path=require('path'),file=path.resolve('tests/solo-0180.cjs');
let text=fs.readFileSync(file,'utf8');
text=text.slice(0,text.indexOf("if(mode110==='models420')"));
process.argv=['node',file,'tier470','41'];
new Function('require',text+';('+main.toString()+')();}catch(e){console.error(e.stack?.split("\\n").filter(x=>x.length<500).slice(0,12).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));
function main(){
 const coords=()=>D('pn.map(o=>[o.type,o.x,o.z,o.rot,o.style240])');
 const probe=D(`(tier)=>{
  mkRoomStep=tier;mkRoomSync();K.updateMatrixWorld(true);
  const edge=mkEdge(),rail=edge+.46,world=new D();
  const result=[];
  function inspect(root){
   let low=Infinity,hi=-Infinity,n=0,inside=0;
   root.traverse(m=>{
    if(!m.isMesh||!m.visible)return;
    const p=m.geometry.attributes.position;
    for(let i=0;i<p.count;i++){
     world.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);
     if(world.y<=.12)continue;
     low=Math.min(low,world.z);hi=Math.max(hi,world.z);n++;
     if(world.z<rail&&Math.abs(world.x)<rail)inside++;
    }
   });
   return {low,hi,n,inside}
  }
  for(const [key,hit,sign] of [['left100','ld100',-1],['right100','rd100',1]]){
   const a=K.userData[key],p=K.userData[hit].position,s=casePlace100();
   const match=a.position.z===p.z&&a.position.x===p.x&&p.x===sign*s.x&&p.z===s.z;
   result.push({key,match,...inspect(a)})
  }
  const map=mkWalkBuild();
  const path=map.plan({x:0,z:mkEntry460()},0,-3.9);
  return {edge,rail,result,curb:inspect(curb670),walkers:kf.map(t=>t.g.getWorldPosition(new D()).z),cars:zf.map(t=>t.g.getWorldPosition(new D()).z),open:map.pass&&path.length>0}
 }`);
 const reports=[];
 for(let i=0;i<=7;i++){
  const info=probe(i);
  for(const r of info.result)ok(r.match&&r.n>100&&r.low>info.rail&&!r.inside,JSON.stringify(info));
  ok(!info.curb.inside,JSON.stringify(info));
  ok(info.walkers.concat(info.cars).every(z=>z>info.rail),JSON.stringify(info));
  ok(info.open);
  reports.push([i,info.edge,+info.result[0].low.toFixed(3),+info.result[1].low.toFixed(3),+Math.min(...info.walkers).toFixed(3)])
 }
 console.log('frontage-0670 [tier,edge,dessertZ,roastZ,walkerZ]',JSON.stringify(reports))
}
