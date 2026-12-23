// BASE0492=/absolute/path/to/flat/0.49.2 node tests/carry-0500.cjs 41
// Synthetic shop in an isolated Node process, never touches a player save.
const fs=require('fs'),path=require('path'),child=require('child_process');
const file=path.resolve('tests/economy-0270.cjs'),raw=fs.readFileSync(file,'utf8');
const stage=process.env.STAGE||'late',n=process.argv[2]||'41';
const mode=process.env.TEST500MODE;
const setup=raw.slice(0,raw.indexOf('let ms=0;performance.now='));
const previous=mode==='make'?null:child.execFileSync(process.execPath,[__filename,n],{cwd:process.env.BASE0492,env:{...process.env,TEST500MODE:'make'},encoding:'utf8',maxBuffer:5000000});
process.argv=['node',file,'paths311',n,stage,'idle','140','mixed'];
new Function('require','previous',setup+';\n('+exercise.toString()+')(previous)\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<380).slice(0,12).join("\\n"));process.exitCode=1}')(require('module').createRequire(file),previous)
function exercise(previous){
 let ms=0;performance.now=()=>ms;
 const advance=n=>{for(let i=0;i<n*2;i++){ms+=500;sim(.5)}};
 const state=()=>D('state490()'),tally=()=>state().jobs.reduce((a,j)=>a+j.bills,0);
 const old=()=>({plans:state().plans,skills:state().skills.ids,jobs:tally(),silent:state().silent});
 if(previous===null){
  ok(D('typeof mates500==="undefined"'));
  const skill=D('skills490');
  ok(skill.action('path-1'));ok(skill.action('auto-1'));
  state().plans.forEach(p=>p.mode=2);state().silent=true;
  advance(125);ok(tally()>=8);ok(W.save());
  console.log(JSON.stringify({snapshot:old(),code:A.exportSaveCode()}));return
 }
 const prior=JSON.parse(previous.trim().split('\n').pop());
 const restore=code=>{const r=A.importSaveCode(code);ok(r.ok,r.why);D('business60.close();Vt=false;Dr("overview")')};
 restore(prior.code);
 const M=D('mates500'),X=D('district500');
 ok.deepEqual(old(),prior.snapshot);ok.deepEqual(M.summary(),{partners:0,highest:0,pairs:0});
 ok(X.action('hang-0'));ok.equal(X.sign().name,'街坊之選');
 const party=M.roster().filter(x=>x.active);
 const c=party.find(x=>!x.floor).key,w=party.find(x=>x.floor).key;
 ok(M.pair(c,w));const c2=party.filter(x=>!x.floor)[1].key;
 ok(!M.pair('c9999','w0'));ok(!M.pair(c,c));
 let seconds=0;for(;seconds<480&&(!M.selected().seconds||M.selected().count<6);seconds+=2)advance(2);
 const m=M.selected();ok(m.count>=6);ok(m.seconds>0);
 const earned=JSON.stringify([M.summary(),M.selected(),M.profile(c),M.profile(w)]);
 ok(W.save());restore(A.exportSaveCode());
 ok.equal(X.sign().name,'街坊之選');ok.equal(JSON.stringify([M.summary(),M.selected(),M.profile(c),M.profile(w)]),earned);
 const now=M.profile(c).xp,oldW=M.profile(w).xp;
 ok(M.pair(c2,w));ok.equal(M.selected().seconds,0);ok(M.pair(c,w));ok.equal(M.selected().count,m.count);
 const service=+w.slice(1),id=+c.slice(1);
 const original=M.profile(c).path;
 ok(M.setPath(c,1-original));ok.equal(M.profile(c).xp,now);
 // Controlled tests after the live trial, not used in counts.
 for(const [x,v] of [[7,0],[8,1],[39,1],[40,2],[159,2],[160,3],[600,4],[1799,4],[1800,5]]){
  M.profile(c).xp=x;ok.equal(M.rank(M.profile(c).xp),v)
 }
 M.profile(w).xp=1800;M.profile(c).path=0;M.profile(w).path=0;
 const b=M.load();b.links[c+'-'+w]=179;b.warm=0;
 M.served(service,id,{});ok.equal(M.selected().level,3);
 ok(Math.abs(M.cookRate(id,0,3,{})-1.20)<1e-8);ok(M.walkRate(service,true)<=1.206);
 M.tick(31);ok.equal(M.selected().seconds,0);ok.equal(M.cookRate(id,0,0,{}),1.1);
 const stub=state();stub.mates500={v:1,books:{c999:{xp:10},w0:{xp:-5,path:9}},links:{'c1-w6':999},c:'c999',w:'w0',warm:100};
 ok.equal(M.selected(),null);ok.equal(M.profile('w0').xp,0);ok.equal(M.summary().pairs,0);
 console.log(JSON.stringify({seed:process.argv[3],stage,oldBills:prior.snapshot.jobs,seconds,duo:m.count,warm:m.seconds,chefXP:now,floorXP:oldW,oldAndNew:true}))
}
