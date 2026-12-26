// Node integration with the real game, pathfinder, layout controller, save
// codec and budgets. DOM, audio and WebGL rendering are stubs. No live storage.
// Run in a flat build: node tests/space-0670.cjs [--editor]
process.env.SC='story&school=profit&room=floor&auto=1';
const fs=require('fs'),path=require('path'),file=path.resolve('tests/solo-0180.cjs');
let text=fs.readFileSync(file,'utf8');
text=text.slice(0,text.indexOf("if(mode110==='models420')"));
const controls=process.argv.includes('--editor');
process.argv=['node',file,'tier470','41'];
new Function('require','controls',text+';('+main.toString()+')();}catch(e){console.error(e.stack?.split("\\n").filter(x=>x.length<500).slice(0,12).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file),controls);
function main(){
 D('business60.close();Vt=false;Dr("overview");tt(990000)');
 const coords=()=>D("JSON.stringify(pn.map(o=>[o.type,o.x,o.z,o.rot,o.style240]))");
 const slots=D('mkSeatSlots'),reset=D('mkResetSeats'),map=D('mkWalkBuild'),issue=D('mkIssue');
 const editor=D('mkEditor'),btn=k=>node('ml-'+k).onclick(),msg=()=>node('ml-status').textContent;
 const amounts={expansions:0,plans:0,seats:0,paths:0,applied:0,saves:0};
 const items=(n,pattern)=>Array.from({length:n},(_,i)=>({id:'N'+i,type:pattern[i%pattern.length],x:0,z:0,rot:i%4}));
 const trials=[];
 function check(p,live=false){
  const m=live?map():map(.39,false,p);
  ok(m.pass);ok.equal(m.blocked,0);
  const door={x:0,z:D('mkEntry460()')};
  for(const t of p){
   if(!D('dn')[t.type]?.seat)continue;
   const path=m.plan(door,t.x,t.z,{places:[{t}]});
   let prev=door;
   ok(path.length);for(const a of path){
    ok(Number.isFinite(a.x+a.z));
    ok(m.free(prev.x,prev.z,a.x,a.z),JSON.stringify([prev,a]));
    prev=a
   }
   amounts.paths++;
   slots(t.type).forEach((_,k)=>{
    const pos=m.seatSide(t,k);
    ok(!pos.screened,[t.type,t.x,t.z,t.rot,k].join('/'));amounts.seats++
   });
  }
 }
 function reload(){
  const before=coords(),money=cash(),result=A.importSaveCode(A.exportSaveCode());
  ok(result.ok,result.why);ok.equal(cash(),money);ok.equal(coords(),before);amounts.saves++
 }
 const mixed=['long','booth','bar','wood','table'];
 let last=0;
 for(let step=0;step<8;step++){
  const before=coords();
  if(step>0){
   const f=W.fund();
   ok(f.ready,JSON.stringify(f));ok(W.budget('expand','pay',step-1));amounts.expansions++;
   ok.equal(coords(),before);ok(!W.budget('expand','pay',step-1))
  }
  const edge=D('mkEdge()'),n=D('mkLimit462()');
  ok(edge>last);last=edge;
  ok.equal(n,4+step*2);ok.equal(D('He'),step);
  ok.equal(D("Et.filter(o=>o.label==='roomRail').length"),2);
  ok.equal(D("Et.find(o=>o.label==='roomGate').z1"),edge+.46+.12);
  ok.equal(D("MKSpace460.benchZ"),-8.7);
  ok.equal(D("mkWalkBuild().pass"),true);
  ok.match(issue(items(n+1,['wood'])),/擴建/);
  const reports=[];
  const patterns=[['wood'],['table'],['booth'],['bar']];
  if([4,8,12,16,18].includes(n))patterns.push(mixed);
  if(n>=12)patterns.push(['long','long','booth','table','bar','wood']);
  if(n>=16)patterns.push(['long']);
  for(const pattern of patterns){
   const request=items(n,pattern),snapshot=JSON.stringify(request);
   const plan=reset(request);
   ok(plan,'layout '+n+' '+pattern);
   ok.equal(JSON.stringify(request),snapshot);
   ok.equal(plan.length,n);ok.equal(issue(plan),'');ok.deepEqual(plan.map(a=>a.id),request.map(a=>a.id));
   check(plan);amounts.plans++;
   reports.push(pattern.join('/'))
  }
  ok.equal(coords(),before);
  if(controls&&[4,8,12,16,18].includes(n)){
   for(const pattern of n>=16?[mixed,['long']]:[mixed]){
    const original=coords();
    editor.open();ok(D('Zi'));btn('clear');
    for(let j=0;j<n;j++){
     btn('add-'+pattern[j%pattern.length]);
     ok(msg().includes('預覽 '+(j+1)+' 張'),n+' @ '+j+': '+msg())
    }
    ok.equal(coords(),original);
    btn('reset');ok(!node('ml-apply').disabled,n+': '+msg());
    btn('apply');ok(!D('Zi'),msg());amounts.applied++;
    ok.equal(D('cn.length'),n);
    check(D('cn'),true);reload();
    ok.deepEqual(D('cn.map(t=>t.type)'),items(n,pattern).map(a=>a.type))
   }
  }
  trials.push([n,edge,reports.length]);
 }
 ok.equal(W.fund().total,0);const max=coords();ok(!W.budget('expand','pay',7));ok.equal(max,coords());
 const stable=D('mkDecode(Ko()).items');
 ok.equal(JSON.stringify(stable),JSON.stringify(D('mkDecode(Ko()).items')));
 const full=items(3,['bar']);ok.match(issue(full,true),/重疊/);
 ok.match(issue([{type:'bar',x:0,z:10.8,rot:0}],true),/門口/);
 const far={type:'bar',x:10.7,z:10.6,rot:1};
 ok(!issue([far]));
 const saved='MKDECOR1.'+Buffer.from(JSON.stringify({v:2,items:[far]})).toString('base64');
 ok.deepEqual(D('mkDecode')(saved).items[0],far);
 const w=D('dn.lino572.w'),cnt=Math.floor(2*last/w),wall=Array.from({length:cnt},(_,k)=>({type:'lino572',id:'panel'+k,x:(k-(cnt-1)/2)*w,z:5.5,rot:0}));
 ok(!issue(wall,true));ok(issue(wall),'gate blocked');ok(!issue(wall.filter(b=>Math.abs(b.x)>w)));
 reload();console.log('space-0670',JSON.stringify({trials,amounts,controls}));
}
