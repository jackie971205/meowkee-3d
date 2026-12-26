'use strict';
// Node, flat build. Force Lv.48, star and till only. Open a branch via the normal transaction.
const fs=require('node:fs');
const src=fs.readFileSync('tests/nav-0610.cjs','utf8').split(' const operations=[]')[0];
const body=run.toString().split('function run(){')[1];
new Function('require',src+body)(require);
function run(){
 D("setup180()");
 const before=!!process.env.BEFORE66;
 lv(48);
 const wage=D('floorPay250(0)'),cook=Cw.rate(0,0);
 if(!before){
  ok(D('mkStationRows()').includes('每份毛利 '));
  for(const [k,v] of [[5,15],[15,21],[18,26],[20,32]]){lv(k);ok.equal(D('floorPay250(0)'),v)}
  lv(48);
 }
 const steps=[0,1,2,3,4,5,6,9,15,24].map(x=>{
  const s={...R[0],step:Math.min(6,x),cycle:Math.max(1,x-5),hidden:0,label:null,unlocked:true,sold:99999};
  D('Ks')(s);const p=D('zr')(s);const r=D('mkPricePreview')(s,p);
  return [x,p.cost,r.gain??r.delta]
 });
 const fees=[],old=[];
 for(const d of [...HK130.season,...HK130.extra]){
  if(d)fees.push(HK130.quote(old,0,d).fee);
  old.push({...shop(),district130:d,stars130:3})
 }
 const manual=D('owner79.empty()');
 for(const k of [25,36,40,55,64,92])ok.equal(D('owner79.line')(manual,{serve70:k},100,0),k);
 const baseBonus=D('owner79.line')(manual,{serve70:MK100.handServe[0]},100,0);
 console.log({wage,cook,fees,steps,baseBonus});
 if(!before){
  ok(wage<=32&&cook<=16&&baseBonus>=30);
  ok(steps[0][1]<=120&&steps.at(-1)[1]>23000&&steps.every(x=>x[2]>0));
  ok(fees[0]===0&&fees[1]<50000&&fees.at(-1)>2000000);
 }
 D('tt(30000);mkWorld.here522().stars130=1');
 const g=W.plan(1);ok(g.ready&&g.first);ok.equal(g.fee,0);ok.equal(g.reserve,5000);
 const bal=D('q')+W.treasury110;
 ok(W.openNext(1,0,'ship',1));ok(!W.openNext(1,0,'ship',1));ok.equal(W.current,1);
 const sum=W.summary();
 ok.equal(sum.cash,g.reserve);ok(sum.shops[0].till>=500);ok(Math.abs(sum.shops[0].till+sum.hq+sum.cash+g.fee-bal)<.01,'capital transfer');
 if(!D('staff270()')){
   const dish=R.find(x=>x.unlocked);
   ok(dish);ok(A.hireChef(dish,true),'no hire');
   if(!D('wr()'))A.upgradeAction("hire");
 }
 ok(D('staff270()'),'Missing staff');D('opening270()');ok(!shop().open270);
 if(!before)ok(D('mkPay62(Ft)===mkDollars(floorPay250())'));
 const afterHire=D('q'), rent=W.policy521().fixed;
 let ms=0,firstSale=null;
 performance.now=()=>ms;
 for(let i=0;i<600;i++){
  ms+=500;A.advance(.5);
  if(shop().activeSales>0&&firstSale===null)firstSale=ms/1000;
 }
 const z={afterHire,rent,firstSale,gross:shop().activeSales,cash:D('q'),hq:W.treasury110,home:W.summary().shops[0].till};
 console.log(JSON.stringify(z));
 ok(z.gross>0&&z.cash>0);ok(W.save());const imported=A.importSaveCode(A.exportSaveCode());ok(imported.ok,imported.why);ok.equal(W.current,1);ok.equal(W.total130(),2);
 // Price and preview an additional branch, verify each contribution and retained balance.
 D('tt(90000);mkWorld.here522().stars130=1');
 const next=W.plan(2);ok(next.permitted&&next.pool?.shares);ok.equal(next.reserve,5000);
 ok.equal(next.fee,before?30000:36000);
 const capital=()=>W.summary().shops.reduce((a,s)=>a+s.till,0)+W.treasury110;
 const initial=capital();
 ok(!W.openNext(2,0,'house',2,[0,1]));ok.equal(initial,capital());
 ok(W.openNext(2,0,'house',2,next.pool.shares));ok.equal(W.current,2);ok.equal(W.total130(),3);
 ok(Math.abs(initial-next.fee-capital())<.01);ok(W.summary().shops.slice(0,2).every(s=>s.till>=3000));
 console.log('pooled',next.pool.shares,initial,capital());
}
