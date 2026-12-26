// Query the exact release build for price lists in a separate, disposable process.
'use strict';
Object.defineProperty(globalThis,'crypto',{configurable:true,value:undefined});
const fs=require('node:fs');
const src=fs.readFileSync('tests/nav-0610.cjs','utf8').split(' const operations=[]')[0];
const body=run.toString().split('function run(){')[1];
new Function('require',src+body)(require);
function run(){
 D('setup180()');lv(120);
 const food=R.map((food,idx)=>{
  const tiers=Array.from({length:25},(_,x)=>{
   const s={...food,step:Math.min(6,x),cycle:Math.max(1,x-5),hidden:0,label:null,unlocked:true,sold:99999};
   D('Ks')(s);const p=D('zr')(s);ok(Number.isFinite(p.cost));
   return [p.cost,p.task?.soldNeed||0,s.price,p.price]
  });
  return {idx,id:food.id,lv:D('stallLevel200')({...food,unlocked:false}),cost:food.openCost,tiers};
 });
 const extra=D('counter562.list()');
 const wage=Array.from({length:120},(_,i)=>{lv(i+1);return [D('floorPay250(0)'),Cw.rate(0,0)]});
 console.log('CAT680 '+JSON.stringify({food,extra,wage,floor:D('mkCosts470'),tables:D('mkCosts470.map((_,i)=>mkFloor470(i+1).tables)'),desk:D('dn.table.price'),course:!!D('course330()')}));
}
