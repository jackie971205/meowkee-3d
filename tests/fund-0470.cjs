// SC=story node tests/solo-0180.cjs fund470 41
// Exercise the live owner, save codec, UI gate and transaction paths without
// waiting for XP. Only owner service, till balance and legacy deposits are seeded.
module.exports=({D,W,A,cash,node,ok})=>{
 const rank=n=>{W.owner110.service=D('Owner110.marks')[n-1];ok.equal(D('school110.level()'),n)};
 const balance=n=>{D('tt')(n);ok.equal(cash(),n)};
 const budget=(action,level)=>W.budget('expand',action,level);
 const chain=node('mk-chain');
 const prices=[800,2400,6500,16000,38000,90000,210000];
 const rules=D('MKRules');
 const save=()=>rules.unpack(Buffer.from(A.exportSaveCode().slice(9),'base64').toString());
 const load=w=>{
  const result=A.importSaveCode('MKCHAIN6.'+Buffer.from(rules.pack(w)).toString('base64'));
  ok(result.ok,result.why)
 };
 ok.equal(W.current,0);ok.equal(D('He'),0);ok(!W.owner110.legacy);
 rank(6);balance(10000);
 ok.equal(D('school110.topics[15][0]'),7);
 ok.equal(D('school110.parts.manage[5]'),7);
 ok.match(D('unlock410(6)'),/擴建/);ok.doesNotMatch(D('unlock410(14)'),/擴建/);
 ok(!W.fund().ready);ok(!budget('pay',0));ok(!budget('add',0));ok.equal(cash(),10000);
 D("mkPage.show('expand')");ok(!chain.open);
 rank(7);D("mkPage.show('expand')");ok(chain.open);chain.close();
 ok(W.fund().ready);ok(!W.budget('branch','pay',0));ok(!budget('pay',1));
 ok.equal(cash(),10000);ok.equal(W.fund().paid,0);
 for(const [i,price] of prices.entries()){
  const f=W.fund();
  ok.equal(f.level,i);ok.equal(f.total,price);ok.equal(f.paid,0);ok(f.reserve>=100);
  balance(f.reserve);ok(!budget('add',i));ok(!budget('pay',i));ok.equal(cash(),f.reserve);
  balance(price+f.reserve-1);
  ok(!W.fund().ready);ok(!budget('pay',i));ok.equal(cash(),price+f.reserve-1);
  ok(budget('add',i));ok.equal(W.fund().paid,price/4);ok(!budget('pay',i));
  ok(budget('take',i));ok(!budget('take',i));ok.equal(cash(),price+f.reserve-1);
  balance(price+f.reserve);
  ok(budget('add',i));ok.equal(W.fund().due,price*.75);ok(W.fund().ready);
  ok(budget('pay',i));ok.equal(cash(),f.reserve);
  ok(!budget('pay',i));ok(!budget('add',i));ok(!budget('take',i));
  ok.equal(W.fund().paid,0);ok.equal(D('He'),i+1);ok.equal(D('school110.level()'),7);
  if(i===1){
   // A valid old save can already contain more than today's lower price.
   const old=save();old.shops[0].expansionFund=10000;load(old);
   ok.equal(W.fund().due,0);ok.equal(W.fund().paid,6500);ok.equal(cash(),f.reserve+3500);
   load(save());ok.equal(cash(),f.reserve+3500);ok(budget('take',2));ok.equal(cash(),f.reserve+10000);
  }
 }
 ok.equal(W.fund().total,0);ok(!W.fund().ready);
 balance(999999);ok(!budget('add',7));ok(!budget('pay',7));ok.equal(cash(),999999);
 load(save());ok.equal(D('He'),7);ok.equal(cash(),999999);ok(!budget('pay',7));
 console.log('PASS fund470 Lv6 locked, Lv7 all 7 prices, reserves, refunds, stale actions, overpayment migration and reload')
}
