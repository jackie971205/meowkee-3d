// Isolated v0.59.0 -> v0.59.1 migration. Never uses live saves.
// Run inside v0.59.1, flat games with tests. Set BASE0520 to the old v0.59.0 folder.
// STAGE=late node tests/carry-0591.cjs 41 ; STAGE=top node tests/carry-0591.cjs 42
const file=require('node:path').resolve('tests/carry-0530.cjs');
let raw=require('node:fs').readFileSync(file,'utf8');
const edit=(a,b)=>{if(!raw.includes(a))throw Error('Missing fixture anchor '+a);raw=raw.replace(a,b)};
edit('if(previous===null){',stamp.toString()+'\n if(previous===null){');
edit('console.log(JSON.stringify({snapshot:old(),code:A.exportSaveCode()}));return',prepare.toString()+'\nprepare();return');
edit("const api=D('street510'),sig=",exercise590.toString()+"\nexercise590();return;\n const api=D('street510'),sig=");
new Function('require','__filename',raw)(require('node:module').createRequire(file),__filename);
function stamp(){
 const team=D('team3.data().people').map(({id,xp,rank,post,site,turn71,stars71,ability71})=>[id,xp,rank,post,site,turn71,stars71,ability71]);
 const orders=copy(D("Xs.filter(g=>g.state!=='leave').map(g=>JSON.stringify([g.terms?.guest580,g.party,g.items.map(a=>a.idx),g.billItems.map(o=>[o.idx,o.chef500,o.floor500])])).sort()"));
 return copy({team,posts:[D('v.serviceCount'),D('Ft')],books:M.load().books,links:M.load().links,
  layout:D('Ko()'),level:D('mkRoomStep'),unlocked:D('Ti'),score:D('Ai()'),orders,
  guest:W.book580(),plans:W.lesson.plans572,collection:W.lesson.studio570,light:W.lesson.light570,hide:W.lesson.hide563
 });
}
function prepare(){
 const btn=id=>node(id).onclick();
 const save=name=>{btn('plans572');btn('newPlan572');node('planName572').value=name;btn('savePlan572');ok.equal(W.lesson.plans572?.at(-1)?.name,name);btn('exitPlan572')};
 D('mkEditor.open()');ok(D('Zi'));
 save('舊店');btn('tab-style');btn('ml-light');btn('style570-light1');
 btn('tab-art');btn('ml-add-step570');save('金燈');
 ok(!node('ml-apply').disabled,node('ml-status').textContent);
 btn('ml-apply');ok(!D('Zi'));
 ok(W.lesson.studio570?.bought?.light?.includes(1));ok.equal(W.lesson.plans572.length,2);
 // Seed established proficiency levels only in this old, synthetic source profile.
 const sel=M.selected();
 ok(sel?.active);
 M.profile(sel.c).xp=Math.max(200,M.profile(sel.c).xp);
 M.profile(sel.w).xp=Math.max(30,M.profile(sel.w).xp);
 ok(D('visitors580.set("wish",0)'));
 for(let i=0;i<180&&!D("Xs.some(g=>g.state!=='leave'&&Number.isInteger(g.terms?.guest580))");i++)advance(1);
 ok(D("Xs.some(g=>g.state!=='leave'&&Number.isInteger(g.terms?.guest580))"));
 ok(W.save());console.log(JSON.stringify({snapshot:old(),props:stamp(),guild:copy(D("guild590.book()")),code:A.exportSaveCode()}));
}
function exercise590(){
 const G=D('typeof guild590==="undefined"?null:guild590');
 ok.deepEqual(stamp(),prior.props,'legacy data on import');
 const set=M.selected();ok(set?.active);
 if(!G){
  ok(process.env.VERIFY580,'expected v0.59.1 API');
  console.log(JSON.stringify({stage,pair:set,party:stamp().orders.length,book:W.book580(),crew:M.roster()}));return;
 }
 const now=()=>copy(G.book()),prev=old();
 const {c,w}=set;
 ok(G.xp(c)>=200&&G.xp(w)>=30);ok(G.level(c)>=2&&G.level(w)>=1);
 ok.equal(G.look(c),0);ok.equal(G.look(w),0);
 ok.deepEqual(now(),prior.guild,'prior photos and extra tips');
 const opening=stamp();let reloads=0;
 function cycle(label){
  const a=old(),b=stamp(),book=now(),looks=[G.look(c),G.look(w)],lead=G.book().lead;
  ok(W.save());restore(A.exportSaveCode());reloads++;
  ok.deepEqual(old(),a,label+' accounting');
  ok.deepEqual(stamp(),b,label+' native state');
  ok.deepEqual(now(),book,label+' collection');
  ok.deepEqual([G.look(c),G.look(w)],looks);ok.equal(G.book().lead,lead)
 }
 cycle('migrated');
 ok(G.wear(c,2));ok.equal(G.look(c),2);cycle('chef outfit');
 ok(G.wear(w,1));ok.equal(G.look(w),1);cycle('server outfit');
 if(G.book().lead!==w)ok(G.pick(w));ok.equal(G.book().lead,w);cycle('lead');
 ok.deepEqual(old(),prev);ok.deepEqual(stamp(),opening);
 for(const bad of ['c180','w8','c-2','chef','c02','__proto__','toString','',null,0]){
  const a=now();ok(!G.wear(bad,2));ok.deepEqual(now(),a,'invalid key')
 }
 for(const bad of [-1,3,NaN,{},'1',0.5]){
  const a=now();ok(!G.wear(c,bad));ok.deepEqual(now(),a,'invalid outfit')
 }
 const before=now(),oldCash=D('q'),put=localStorage.setItem,warn=console.warn;let attempts=0;
 try{console.warn=()=>{};localStorage.setItem=()=>{attempts++;throw Error('quota')};ok(!G.wear(c,0))}
 finally{localStorage.setItem=put;console.warn=warn}
 ok(attempts>0);ok.deepEqual(now(),before);ok.equal(G.look(c),2);ok.equal(D('q'),oldCash);cycle('storage rollback');
 const main=W.record;let paid=0,duplicates=0,named=0;
 W.record=function(amount,combo,t){
  const output=main.apply(this,arguments);
  paid++;if(Number.isInteger(t?.terms?.guest580))named++;
  const a=now(),b=old(),g=copy(W.book580());
  ok.equal(main.apply(this,arguments),0);ok.deepEqual(now(),a);ok.deepEqual(old(),b);ok.deepEqual(copy(W.book580()),g);
  duplicates++;return output
 };
 try{advance(95)}finally{W.record=main}
 ok(paid>0&&duplicates===paid);ok(named>0);
 ok.equal(G.look(c),2);ok.equal(G.look(w),1);
 cycle('post bills');
 const after=now(),code=A.exportSaveCode();
 ok(!A.importSaveCode(code.slice(0,-9)).ok);ok.deepEqual(now(),after);
 ok.deepEqual(stamp().plans,prior.props.plans);
 console.log(JSON.stringify({stage,seed:+process.argv[3],tables:D('cn.length'),layouts:stamp().plans.length,reloads,tipsBefore:prior.guild.extra,initialOrders:opening.orders.length,paid,named,duplicates,creator:c,server:w,lead:after.lead,looks:[G.look(c),G.look(w)],rollback:true,pass:true}))
}
