// Run from flat release tree with node tests/trial-0510.cjs [seed 41..50].
// Optional reference: from the v0.50.0 flat tree, node /path/to/trial-0510.cjs 41 legacy
// Real demo, transactions and orders. Renderer, storage, buttons and clock are fakes.
// Report only change during the shift. Two restored checks and any demonstration
// progress are counted separately. No fabricated guests or forced menu items.
const fs = require('fs');
const src = fs.readFileSync('tests/solo-0180.cjs','utf8').split("if(mode110==='models420'){")[0];
if(!src.includes('try{for(let [,s]')) throw Error('Solo harness bootstrap changed');
process.argv = ['node','trial-0510.cjs','owner',process.argv[2] || '41',process.argv[3] || ''];
process.env.SC = 'story&school=profit&boss=1&street=1&v=0510';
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

function exercise() {
 const legacy=process.argv[4]==='legacy';
 const api=legacy?null:D('street510');
 const summary=()=>api?{...api.summary()}:{i:0,sold:0,good:0,again:0,tier:0};
 if(legacy)ok.equal(D('typeof street510'),'undefined');
 const ledger=()=>D('state490().jobs.reduce((n,x)=>n+x.bills,0)');
 const regulars=()=>D('v.regularVisits||0');
 const advance=()=>{clock+=500;sim(.5)};
 const tap=(id)=>{
  ok((id==='exit'?h:node('tabs490').innerHTML).includes('data-b490="'+id+'"'),id);
  const button={dataset:{b490:id}};
  handlers.click({target:{closest:sel=>sel==='button'?button:null}});
 };
 const streetTap=id=>{
  ok(node('pane490').innerHTML.includes('data-street510="'+id+'"'),id);
  const button={dataset:{street510:id}};
  handlers.click({target:{closest:sel=>sel==='button'?button:null}});
 };
 const assertIsolation=()=>{
  ok(!writeLog.some(k=>/story|MKCHAIN6/.test(k)),'story slot was modified');
  for(const [k,v] of Object.entries(sentinel))ok.equal(store[k],v);
 };
 const isPreview=()=>ok.match(node('pane490').innerHTML,legacy?/meals49/:/stHero51/);
 ok(D('demo450&&live490()&&mapDemo130'));
 ok.equal(D('params260.get("team")'),null);
 ok(boss.open);
 isPreview();
 const initial=summary(), oldLedger=ledger(), oldRegular=regulars();
 const oldPlan=JSON.stringify(D('state490().plans'));
 const oldTime=D('nn'), oldCash=cash();
 ok.equal(initial.i,0);
 if(!legacy){ok.equal(api.sign().i,0);ok.equal(api.sign().name,R[0].name)}
 const canteen=new Set(xs);
 for(let n=0;n<6;n++)advance();
 ok.equal(D('nn'),oldTime);
 ok.deepEqual(summary(),initial);
 tap('page-4');ok.match(node('pane490').innerHTML,/m5hero/);
 tap(legacy?'page-0':'page-6');isPreview();
 tap('exit');ok(!boss.open);ok.equal(cash(),oldCash);
 const observed=new Set(), first={sold:null,good:null,again:null};
 let restored=0,withTea=0,moreThanOne=0,firstTea=null;
 const record=W.record;
 // Rebuild each segment ledger independently from locked orders, settled checks
 // and actual service times. No assumptions about the seed or the guest mix.
 const expected=legacy?null:structuredClone(api.ledger().book[0]);
 const baseline=structuredClone(expected);
 function checkCredit(t,before,p,amount) {
  if(legacy)return;
  if(!p){ok.deepEqual(summary(),before,'a guest with no lock got credit');return}
  ok.equal(p.i,0);ok.equal(p.k,t.terms.house80.shop82.k);
  const x=expected[p.k], lines=t.billItems;
  ok(!t.terms.street510,'settled order is still creditable');
  if(t.items.length===lines.length&&lines.some(y=>y.idx===0)){
   x.sold++;
   const qualifies=[
    p.deal,
    t.waitT+(t.finishDelay||0)<=15+1e-8,
    lines.some(y=>[2,3,8,10].includes(y.idx)),
    lines.some(y=>y.idx===0&&(y.quality>=p.target||(y.hand67===true&&y.grade68>=2)))
   ][p.k];
   if(p.back){ok.equal(x.stamp,2);x.again++;x.stamp=0}
   if(qualifies){
     x.good++;x.stamp=Math.min(x.stamp+1,2);
     if(!p.back&&x.stamp===1&&t.market530&&(t.pair530<0||t.pair530<4&&p.i===0)){
      x.stamp=2;x.extra530=(x.extra530||0)+1
     }
    }
  }
  ok.deepEqual(api.ledger().book[0],expected,'different checks or qualifications');
  // Replaying the accounting hook on a consumed ticket must do nothing.
  api.paid(t,amount);
  ok.deepEqual(api.ledger().book[0],expected,'repeat credit on replay');
 }
 W.record=function(amount,combo,t){
  const before=summary();
  ok(!observed.has(t),'duplicate guest settlement');observed.add(t);
  const lock=t.terms?.street510;
  const credit=record.apply(this,arguments);
  checkCredit(t,before,lock,amount);
  ok(Number.isFinite(credit));
  const lines=t?.billItems?.filter(r=>r.idx===initial.i).length||0;
  if(canteen.has(t)){
   restored++;
   ok.deepEqual(summary(),before,'no retroactive credit to existing guests');
  }else if(lines){
   withTea++;
   if(lines>1)moreThanOne++;
  }
  return credit;
 };
 let prior=initial;
 for(let half=1;half<=360;half++){
  const count=withTea;
  advance();
  if(withTea&&firstTea===null)firstTea=half/2;
  const now=summary();
  const held=xs.map(g=>g.terms?.street510).filter(x=>x?.back).map(x=>x.i*4+x.k);
  ok.equal(new Set(held).size,held.length,'busy invitation used by simultaneous guests');
  ok.equal(now.i,initial.i);
  ok(now.sold-prior.sold<=withTea-count,'signature credit exceeds paying tables');
  ok(now.good-prior.good<=now.sold-prior.sold,'qualified without signature sale');
  ok(now.again-prior.again<=now.sold-prior.sold,'return without signature sale');
  for(const k of ['sold','good','again']){
   ok(Number.isSafeInteger(now[k])&&now[k]>=prior[k],k);
   if(now[k]>initial[k]&&first[k]===null)first[k]=half/2;
  }
  prior=now;
 }
 const final=summary(), bills=ledger()-oldLedger;
 const elapsed=Math.round(D('nn')-oldTime);
 const sold=final.sold-initial.sold, good=final.good-initial.good, again=final.again-initial.again;
 ok.equal(bills,observed.size);
 ok.equal(elapsed,180);
 ok(bills>0 && (legacy||sold>0) && sold<=withTea);
 ok(Number.isFinite(cash()));
 assertIsolation();
 W.record=record;
 const balance=cash();
 ok(regulars()-oldRegular<=bills);
 const common={seed:+process.argv[3],elapsed,bills,restored,withTea,moreThanOne,firstTea,regularVisits:regulars()-oldRegular,net:Math.round((balance-oldCash)*100)/100};
 if(legacy){console.log(JSON.stringify({...common,case:'REFERENCE'}));return}
 node('open490').onclick();
 ok(boss.open);tap('page-6');isPreview();
 ok.equal(api.choose(-2),false);
 ok.equal(api.choose(98),false);
 ok.equal(api.choose(0.5),false);
 ok.deepEqual(summary(),final);
 const off=D('re.find(s=>!mkWorld.onSale(s))');
 if(off){ok.equal(api.choose(off.idx),false);ok.deepEqual(summary(),final)}
 streetTap('list');streetTap('see-1');ok.deepEqual(summary(),final,'preview changed orders');
 streetTap('back');ok.deepEqual(summary(),final);
 streetTap('list');streetTap('remove');
 ok.equal(summary().i,-1);ok.equal(api.sign(),null);
 // A fresh owner may accept the first proposal without touching its card.
 streetTap('use');ok.equal(summary().i,0,'default choice must apply in one tap');
 streetTap('list');streetTap('see-1');streetTap('use');
 ok.equal(summary().i,1);ok.equal(api.sign().name,R[1].name);
 streetTap('list');streetTap('see-0');streetTap('use');
 ok.deepEqual(summary(),final,'switching retains credited progress');
 ok.equal(cash(),balance);
 ok.equal(JSON.stringify(D('state490().plans')),oldPlan);
 tap('exit');ok(!boss.open);
 ok(W.save());assertIsolation();
 const byGroup=expected.map((x,k)=>['sold','good','again'].map(m=>x[m]-baseline[k][m]));
 console.log(JSON.stringify({...common,sold,good,again,byGroup,first,oldTier:initial.tier,newTier:final.tier,case:'PASS'}));
}
