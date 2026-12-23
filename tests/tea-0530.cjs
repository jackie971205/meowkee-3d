// node tests/tea-0530.cjs 41 [0|1] — seeded isolated tea visit; compare the two actual UI picks.
const fs = require('fs');
const src = fs.readFileSync('tests/solo-0180.cjs','utf8').split("if(mode110==='models420'){")[0];
if(!src.includes('try{for(let [,s]')) throw Error('Solo harness bootstrap changed');
process.argv = ['node','tea-0530.cjs','owner',process.argv[2] || '41',process.argv[3] || ''];
process.env.SC = 'story&school=profit&boss=1&tea=1&v=0530';
const setup = `
 const boss = node('boss490'), handlers={};
 boss.showModal=()=>boss.open=true;
 boss.close=()=>{boss.open=false;handlers.close?.()};
 boss.addEventListener=(name,fn)=>handlers[name]=fn;
 const sentinel={'mk.60.main.story.0':'keep-A','mk.60.main.story.1':'keep-B'};
 Object.assign(store,sentinel);
 const writeLog=[];
 for(const key of ['setItem','removeItem']){
  const call=localStorage[key];
  localStorage[key]=(...a)=>{writeLog.push(a[0]);return call(...a)};
 }
`;
const entry = src.replace('try{for(let [,s]',setup+'try{for(let [,s]');
new Function('require',entry+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<450).slice(0,14).join("\\n"));process.exitCode=1}')(require);

function exercise(){

 const s=W.here522(),op=D('state490()'),a=D('market530'),g=D('street510');
 ok(D('demo450&&live490()&&mapDemo130'));
 const ui=()=>node('pane490').innerHTML;
 ok.equal(op.plans[2].mode,4);ok.equal(g.sign().i,0)
 ok(boss.open&&ui().includes('冰室孖寶'));ok.equal(D('dayView67().i'),2);
 function tap(id){const button={dataset:{b490:id}};handlers.click({target:{closest:sel=>sel==='button'?button:null}})}
 const choices=[...ui().matchAll(/data-b490="tea-(\d+)"/g)].map(x=>+x[1]);
 ok.equal(choices.length,2);
 const old=JSON.stringify(op.plans[2]);
 const card=process.argv[4]==='0'?0:1;tap('tea-'+choices[card]);ok.equal(JSON.stringify(op.plans[2]),old);
 ok(!node('save490').hidden);tap('save');ok.equal(op.plans[2].combo[1],2+card);
 tap('exit');ok(!boss.open);
 const fp=()=>JSON.stringify([op.market530,g.ledger(),D('q')]);
 const prev=W.record;
 let paid=0,paired=0,tea=0,hits=0,seq=0,byGroup=[0,0,0,0];
 W.record=function(amount,combo,t){
   const x=t.terms?.house80?.shop82,eligible=!!x?.market530;
   const margin=prev.apply(this,arguments);
   paid++;if(eligible){
     tea++;
     if(t.market530){hits++;byGroup[x.k]++;if(t.pair530===card)paired++}
     const before=fp();
     a.paid(t,amount,null);
     ok.equal(fp(),before,'duplicate market credit');
     ok(!x.market530);
     seq++
   }
   return margin
 }
 let sec=0;
 for(;sec<175;sec+=.5){clock+=500;sim(.5)}
 ok(!writeLog.some(k=>/story|MKCHAIN6/.test(k)));
 for(const [k,v] of Object.entries(sentinel))ok.equal(store[k],v);
 ok.equal(hits,op.market530.scores[2]);ok.equal(paid,op.jobs[2].bills);ok(seq&&tea);console.log(JSON.stringify({seed:+process.argv[3],card,sec,paid,byGroup,paired,hits,book:op.market530,stats:op.jobs[2],dish:g.summary(),protected:true}))
 ok(op.market530.scores[2]>0);
 const reload=a.restore(JSON.parse(JSON.stringify(op.market530)));
 ok.deepEqual(reload,op.market530)
}
