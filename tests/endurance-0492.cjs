// Disposable, real-operation full day. Node DOM and renderer replaced by test doubles.
// STAGE=top node tests/endurance-0492.cjs 45. No extra cash or simulated sales.
const fs=require('fs'),source=require('path').resolve('tests/economy-0270.cjs');
const raw=fs.readFileSync(source,'utf8'),marker=raw.indexOf('let ms=0;performance.now=');
if(marker<0)throw Error('Update economy harness');
process.argv=['node',source,'paths311',String(Number(process.argv[2])||41),process.env.STAGE||'late','idle','1600','mixed'];
new Function('require',raw.slice(0,marker)+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,15).join("\\n"));process.exitCode=1}')(require('module').createRequire(source));
function exercise(){
 const desk=D('desk490'),skills=D('skills490'),boss=D('boss490'),state=()=>D('state490()'),day=()=>D('dayView67().i');
 const scene=()=>D('business60.close();Vt=false;Dr("overview")');
 const act=(a,n)=>{let changed=false;ok(W.do522(()=>{changed=boss.act(a,n)}));ok(changed,a)};
 let ms=0;performance.now=()=>ms;
 const inc=()=>D('q-(v.chefDebt||0)-(v.accrued3||0)')-(shop().dueRent||0);
 const ini=inc(),list=D('strategy490.menu()');
 ok(D('live490()')&&list.length>1);
 const who=Number(process.argv[3])%4;
 ok(skills.action('path-'+who));ok(skills.action('auto-'+who));ok(skills.slots()[0]);
 ok(W.do522(()=>{
  for(let i=0;i<4;i++)Object.assign(state().plans[i],{mode:[1,2,4,3][i],focus:i===2?list[0].i:-1,cooks:i===2?2:0,floor:i===2?2:0,combo:i===2?list.slice(0,2).map(x=>x.i):[-1,-1]});
  state().silent=true
 }));
 scene();
 const start=D('nn'),period=[],seen=new Set();
 let invitations=0,wins=0,uses=0,reloads=0;
 function restore(){
  const b=state(),snap=JSON.stringify([b.plans,b.card,b.earned,b.stamps,b.jobs,b.seed,b.weather,b.seq,b.skills.cool]);
  ok(W.save());const code=A.exportSaveCode();ok(A.importSaveCode(code).ok);
  scene();const a=state();ok.equal(JSON.stringify([a.plans,a.card,a.earned,a.stamps,a.jobs,a.seed,a.weather,a.seq,a.skills.cool]),snap);
  reloads++;
 }
 for(let i=0;i<3200;i++){
  ms+=500;sim(.5);
  if(period[period.length-1]!==day())period.push(day());
  if(!skills.slots()[0].left&&skills.cast(0))uses++;
  const c=state().card;
  if(c?.stage===1){
   ok(!seen.has(c.seq));seen.add(c.seq);invitations++;act('take',c.seq);
   if(invitations===1)restore();
  }else if(c?.stage===3){
   if(wins===0)restore();
   const prev=inc();act('claim',c.seq);wins++;
   ok(Math.abs(inc()-prev-boss.jobs[c.id][6])<.01);ok(!boss.act('claim',c.seq));
   if(wins===1){restore();ok(!boss.act('claim',c.seq))}
  }
  if(i===1454)restore();
  ok(Number.isFinite(inc())&&inc()>-100000);
 }
 const b=state(),bills=b.jobs.map(x=>x.bills);
 const seconds=D('nn')-start;
 console.log(JSON.stringify({stage:process.argv[4],seed:+process.argv[3],who,seconds:+seconds.toFixed(1),period,bills,sets:b.jobs[2].sets,invitations,wins,rewards:b.earned,uses,reloads,net:Math.round(inc()-ini)}));
 ok(new Set(period).size===4);ok(bills.every(x=>x>0));ok(invitations>0&&wins>0&&reloads>=4);ok(uses>3)
}
