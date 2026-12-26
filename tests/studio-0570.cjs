// Run with node tests/goods-review-0570.cjs in a 0.57 flat build.
// Actual Studio handlers and game state, stub DOM, rendering and audio.
// Test a disposable studio profile only. No production storage or saves.
process.env.SC='story&school=profit&room=studio';
const fs=require('fs'),path=require('path'),file=path.resolve('tests/solo-0180.cjs');
let text=fs.readFileSync(file,'utf8');
text=text.slice(0,text.indexOf("if(mode110==='models420')"));
process.argv=['node',file,'tier470','41'];
new Function('require',text+';('+main.toString()+')();}catch(e){console.error(e.stack?.split("\\n").filter(x=>x.length<500).slice(0,12).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));
function main(){
 const editor=D('mkEditor'),click=id=>node(id).onclick(),coords=()=>JSON.stringify(D('pn.map(a=>[a.type,a.x,a.z,a.rot,a.style240])'));
 const map=node('ml-map'),original=coords(),wallet=cash(),raw=D('Ko()');
 map.createSVGPoint=()=>({matrixTransform(){return this}});
 function move(i,x,z,stop=false){
  const a=D('pn')[i],e={button:0,target:{closest:()=>({dataset:{id:a.id}})},currentTarget:map,pointerId:42,clientX:160+20*a.x,clientY:70+20*a.z};
  map.onpointerdown(e);e.clientX=160+20*x;e.clientY=70+20*z;map.onpointermove(e);if(stop)map.onpointercancel(e);else map.onpointerup(e)
 }
 function clean(){ok.equal(coords(),original);ok.equal(D('Ko()'),raw);ok.equal(cash(),wallet)}
 ok(D('Zi'));for(const [x,z] of [[2.5,0],[0,11.5],[-11.7,-2.8],[0,-10],[2.5,2.5]]){
  move(0,x,z);ok.equal(node('ml-apply').textContent,'返回餐廳',x+','+z+' '+node('ml-status').textContent);clean()
 }
 move(0,-5.5,0,true);ok.equal(node('ml-apply').textContent,'返回餐廳');clean();
 move(0,-5.5,0);ok.equal(node('ml-apply').textContent,'儲存佈置');click('ml-undo');clean();
 click('garden570');click('route570');click('tour570');click('tour570');clean();click('ml-undo');ok.equal(node('ml-apply').textContent,'返回餐廳');clean();
 click('ml-clear');ok(node('ml-apply').disabled);click('ml-apply');ok(D('Zi'));click('ml-cancel');clean();
 editor.open();click('garden570');click('ml-apply');ok(!D('Zi'));ok.equal(D('cn.length'),8);ok.equal(D('pn.length'),20);
 const after=coords(),balance=cash();ok.equal(wallet-balance,87010);
 click('ml-apply');ok.equal(balance,cash());
 const save=A.exportSaveCode();ok(A.importSaveCode(save).ok);ok.equal(coords(),after);ok.equal(balance,cash());
 const map77=D('mkWalkBuild(.39,false,pn)'),p={x:0,z:-3.9};let seats=0;
 for(const t of D('pn.filter(a=>dn[a.type].seat)')){
  for(let i=0;i<D('dn')[t.type].capacity;i++){ok(!map77.seatSide(t,i).screened);seats++}
  const path=map77.plan(p,t.x,t.z,{places:[{t}]});ok(path.length);ok(path.every(a=>Number.isFinite(a.x+a.z)))
 }
 D('business60.close();Vt=false;Dr("overview")');let bills=0,plates=0;const record=W.record;
 W.record=(a,b,g)=>{bills++;plates+=g.billItems.length;return record(a,b,g)};
 A.advance(120);ok(plates>0);ok.equal(coords(),after);ok(!D('mkIssue(pn)||mkBlock77(pn)'));ok(!Object.keys(store).some(k=>k.startsWith('mk.60.main')));
 console.log(JSON.stringify({invalid:5,seats,bills,plates,layout:'garden',elapsed:120}))
}
