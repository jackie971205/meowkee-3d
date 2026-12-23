// From release directory, run node tests/strategy-0490.cjs [seed].
// PLAN490=3 node tests/strategy-0490.cjs 41 runs one 240s breakfast sample (modes 0 through 6).
// Use the shipped DOM harness and production clocks, ordering, settlement and
// save code. Inject only strategy choices to isolate this system from the UI.
const fs=require('fs'),path=require('path');
const harness=path.resolve('tests/economy-0270.cjs');
const original=fs.readFileSync(harness,'utf8');
const marker=original.indexOf('let ms=0;performance.now=');
if(marker<0)throw Error('Update the test harness first.');
Object.assign(process.env,{GEAR:'2',DISHES:'14',MACHINE:'none',COOKS:'2'});
process.argv=['node',harness,'fusion441',String(Number(process.argv[2])||41),'late','idle','300','mixed'];
const script=original.slice(0,marker).replace('vm.runInThisContext(s,',`
s=s.replace("var strategy490=(()=>{","var strategy490=(()=>{const live490=()=>!!globalThis.fixture490?.on&&mkHome67(),plan490=(i=dayView67().i)=>globalThis.fixture490.plans[i],effect490=(k,i=-1)=>globalThis.fixture490.mods[k]??1;");
vm.runInThisContext(s,`);
new Function('require',script+'\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,15).join("\\n"));process.exitCode=1}')(require('module').createRequire(harness));
function exercise(){
 const api=D('strategy490');
 const plans=[0,1,2,3].map(mode=>({mode,focus:-1,combo:[-1,-1],discount:8,name:''}));
 const fx=globalThis.fixture490={on:true,plans,mods:{}};
 shop().market67=5;
 const list=api.menu(),p=plans[0];
 ok(list.length>=2);ok(list.every(d=>W.onSale(R[d.i])&&d.name&&d.price>0));
 const main=R[list[0].i],side=R[list[1].i],ids=[main.idx,side.idx];
 const dupe=[ids[0],ids[0]],ordered=()=>[main];
 if(process.env.PLAN490!=null){
  // Short sensitivity probe. Use multiple seeds and service periods for balance decisions.
  const mode=Number(process.env.PLAN490);
  ok(Number.isInteger(mode)&&api.modes[mode]);
  let gross=0,orders=0,dishes=0,bundles=0,wait=0,ms=0,premium=0;
  const income=()=>D('q-(v.chefDebt||0)-(v.accrued3||0)')-(shop().dueRent||0);
  const record=W.record,price=api.price,initial=income();
  Object.assign(plans[0],{mode,combo:mode===4?ids:[-1,-1]});
  performance.now=()=>ms;
  api.price=function(c,q,o,a){const value=price(c,q,o,a);if(value>a)premium++;dishes++;return value};
  W.record=function(a,b,g){
   gross+=a;orders++;if(g?.bundle490)bundles++;wait+=g?.waitT||0;
   return record.apply(this,arguments)
  };
  for(let i=0;i<480;i++){ms+=500;sim(.5)}
  ok(orders>0&&Number.isFinite(income()));
  console.log(JSON.stringify({seed:process.argv[3],mode,gross:Math.round(gross),net:Math.round(income()-initial),
   orders,dishes,bundles,wait:Math.round(100*wait/orders)/100,premium}));
  return
 }
 const bill=(c,rows,price=100)=>{
  const q=api.prepare(c,rows);
  return rows.map(row=>api.price(c,q,row,price));
 };
 const force=cb=>{const rand=Math.random;Math.random=()=>0;try{return cb()}finally{Math.random=rand}};
 const customer=()=>({items:ordered(),terms:{},waitT:8,finishDelay:1});
 const row=(s,quality=20)=>({idx:s.idx,quality});
 const sample=()=>{const a=customer();a.items=force(()=>api.offer(a,a.items));api.lock(a);return a};
 ok.deepEqual(bill(sample(),[row(main)]),[100]);ok.equal(api.delay(10),10);
 p.mode=1;ok.equal(api.patience(40),50);ok.equal(api.patience(80),90);
 ok.deepEqual(bill(sample(),[row(main)]),[98]);
 p.mode=2;ok.equal(api.patience(40),32);ok.equal(api.delay(10),8);
 p.mode=3;const premium=sample();
 ok.deepEqual(bill(premium,[row(main),row(main,19)]),[110,100]);
 premium.waitT=11;ok.deepEqual(bill(premium,[row(main)]),[110]);premium.waitT=12;ok.deepEqual(bill(premium,[row(main)]),[100]);
 p.mode=5;ok.deepEqual(bill(sample(),[row(main)]),[92]);
 p.mode=6;ok.equal(force(()=>api.party(1)),4);ok.equal(force(()=>api.party(6)),6);
 p.mode=0;p.focus=ids[0];
 Object.assign(fx.mods,{weight:1.42,flow:1.1,patience:1.3,price:1.1});
 ok.equal(api.weight(ids[0]),1.8*1.42);ok.equal(api.weight(ids[1]),1.42);
 ok.equal(api.delay(11),10);ok.equal(api.patience(40),52);
 const priced=sample();fx.mods={};ok.deepEqual(bill(priced,[row(main)]),[110]);
 p.mode=4;p.combo=dupe;ok.equal(sample().items.length,1);
 p.combo=ids;p.name='<img onerror="bad">';
 const deal=sample();ok.equal(deal.items.length,2);ok(!api.receipt(deal).includes('<img'));
 ok.equal(force(()=>api.offer({meal60:true},ordered())).length,1);
 const stale=customer();force(()=>api.offer(stale,stale.items));api.lock(stale);
 ok(!stale.terms.strategy490?.b);
 p.mode=5;p.discount=12;
 ok.deepEqual(bill(deal,[row(main)]),[100]);ok(!deal.bundle490);
 ok.deepEqual(bill(deal,[row(main),row(side),row(side)]),[92,92,100]);
 ok.equal(deal.bundle490.saved,16);ok.equal(deal.bundle490.discount,8);
 ok.deepEqual(bill(sample(),[row(main),row(side)]),[80.96,80.96]);
 fx.on=false;
 ok.equal(api.weight(ids[0]),1);ok.equal(api.delay(10),10);ok.equal(sample().items.length,1);
 fx.on=true;shop().market67=320;ok.equal(api.delay(10),10);
 const record=W.record,seen=[],orders=[];let total=0,bundles=0,ms=0,roundTrip=0;
 performance.now=()=>ms;
 W.record=function(a,b,g){
  const m=g?.terms?.strategy490?.mode;
  if(m)seen[m]=(seen[m]||0)+1;
  if(g?.bundle490){
   const pair=g.bundle490;ok(pair.saved>0&&pair.discount===8);
   ok(pair.combo.every(i=>g.billItems.some(o=>o.idx===i)));
   bundles++;
  }
  ok(a>0&&Number.isFinite(a));total+=a;orders.push(a);return record.apply(this,arguments)
 };
 for(const [phase,m] of [[0,4],[1,2],[2,3],[3,6],[0,1],[1,5],[2,0]]){
  shop().market67=phase*360+5;
  Object.assign(plans[phase],{mode:m,focus:ids[0],combo:ids,discount:8,name:'街坊套餐'});
  ok.equal(D('dayView67().i'),phase);
  for(let i=0;i<240;i++){
   ms+=500;sim(.5);
   if(!roundTrip&&D('Xs.some(c=>!!c.terms?.strategy490?.b&&c.state!=="leave")')){
    const save=A.exportSaveCode(),res=A.importSaveCode(save);ok(res.ok,res.why);
    ok(D('Xs.some(c=>!!c.terms?.strategy490?.b)'));roundTrip++;
    D('business60.close();Vt=false;Dr("overview")')
   }
  }
 }
 console.log({seed:process.argv[3],orders:orders.length,total:Math.round(total),bundles,roundTrip,seen});
 ok.equal(roundTrip,1);ok(bundles>0);
 for(let i=1;i<=6;i++)ok(seen[i]>0,'no billed orders for mode '+i);
 ok(W.save());ok(A.importSaveCode(A.exportSaveCode()).ok);
}
