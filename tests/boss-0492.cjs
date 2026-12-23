// node tests/boss-0492.cjs 41.  Real runtime on disposable demo data.
const src=require('fs').readFileSync('tests/solo-0180.cjs','utf8').split("if(mode110==='models420'){")[0];
process.argv=['node','boss-0492.cjs','owner',process.argv[2]||'41'];
process.env.SC='story&school=profit&boss=1';
const entry=src.replace('try{for(let [,s]',"node('boss490').showModal=()=>node('boss490').open=true;node('boss490').close=()=>node('boss490').open=false;try{for(let [,s]");
new Function('require',entry+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,15).join("\\n"));process.exitCode=1}')(require)
function exercise(){
 const app=D('desk490'),boss=D('boss490'),api=D('skills490'),state=()=>D('state490()'),s=state(),start=cash();
 const act=app.click,input=(field490,value)=>app.field({dataset:{field490},value:String(value)});
 const step=seconds=>{for(let i=0;i<seconds*2;i++){clock+=500;sim(.5)}};
 console.log('demo',D('demo450'),D('live490()'),D('school110.level()'),start,D('dayView67().i'),node('boss490').open);
 ok(D('live490()')&&D('mapDemo130')&&node('boss490').open);
 const t=D('nn');step(2);ok.equal(D('nn'),t);
 for(let n=0;n<4;n++){act('page-'+n);ok(node('pane490').innerHTML.length>240)}
 act('page-0');act('suggest');ok.equal(s.plans[1].mode,0);act('slot-2');act('expand');input('name','<script>"好味&');
 input('a',0);input('b',0);act('save');ok.equal(s.plans[1].mode,0);
 input('b',2);input('discount',12);act('save');ok.equal(s.plans[1].mode,2);
 ok.equal(s.plans[2].name,'script好味');ok(!node('pane490').innerHTML.includes('<script>'));
 const id=D('dayView67().i');act('slot-'+id);act('mode-4');input('focus',0);input('cooks',2);input('floor',2);act('save');
 console.log('roster',D('shifts490.info()'));
 ok.equal(s.plans[id].mode,4);ok.equal(D('shifts490.info().targetCooks'),2);
 act('page-2');ok(api.action('path-1'));ok(api.action('auto-1'));ok(api.slots()[0]);act('exit');
 ok(api.cast(0));ok(!api.cast(0));step(4);
 console.log('offer',s.card,'elapsed',D('nn')-t);
 ok(s.card);app.open();const seq=s.card.seq,id0=s.card.id;act('take-'+seq);ok.equal(s.card.stage,2);ok(!boss.act('take',seq));
 let saved=s.card.left;step(3);ok.equal(s.card.left,saved);act('exit');
 for(let i=0;i<50&&s.card?.stage===2;i++)step(4);
 const count=s.jobs.reduce((r,x)=>r+x.bills,0);
 console.log('run',count,s.card,cash(),s.jobs[id]);
 ok(count>0);ok.equal(s.card?.stage,3);
 const before=cash();app.open();act('claim-'+seq);ok(!s.card);ok.equal(s.earned,boss.jobs[id0][6]);ok.equal(cash(),before+s.earned);act('claim-'+seq);ok.equal(cash(),before+s.earned);
 act('mute');act('quiet');ok(s.quiet&&s.silent);act('exit');
 s.common=0;s.rare=0;step(4);ok(!s.card);
 app.open();act('quiet');act('exit');step(2);
 if(s.card){ok(s.card.id>=4);ok(!boss.act('take',seq));ok(boss.act('drop',s.card.seq));ok(!s.card)}
 // Controlled edge cases separate from real guest flow, all cards and guard rails.
 for(let i=0;i<8;i++){
  const seq=++s.seq;s.card={id:i,stage:1,left:10,a:0,b:0,seq};
  const old={terms:{},billItems:[{idx:0}]};boss.join(old);ok(boss.act('take',seq));boss.paid(old,20);ok.equal(s.card.a,0);
  for(let j=0;j<12;j++){
   const t={terms:{},billItems:[{idx:0,grade68:3,hand67:true},{idx:2}],waitT:3};boss.join(t);boss.paid(t,50);
  }
  ok.equal(s.card.stage,3);ok(boss.act('claim',seq));ok(!boss.act('claim',seq));
 }
 ok.equal(s.stamps,255);ok(!Object.keys(store).some(k=>/story|MKCHAIN6/.test(k)));
 console.log('PASS',process.argv[3],'cash trials + eight controlled task types');
}
