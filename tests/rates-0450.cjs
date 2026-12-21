// Call after fusion441 setup with DISHES=14 GEAR=2 COOKS=4 MACHINE=none.
// BEFORE=1 reproduces the 0.44.1 overcharge. Otherwise require menu-only pricing.
module.exports=({D,W,R,Cw,ok,shop,A})=>{
 const before=process.env.BEFORE==='1',home=shop(),lab=W.lab82;
 ok.equal(home.mode60,'house');ok.equal(W.current,0);ok.equal(R.length,14);
 ok(lab.live());ok.equal(Cw.team().length,4);
 const paused=home.paused,opened=R.map(s=>s.unlocked);
 ok(opened.every(Boolean));ok.equal(R.filter(W.onSale).length,8);
 const rows=[];
 try{
  for(const active of [8,6]){
   const seen=[];
   for(const unlocked of [...new Set([active,8,10,14])]){
    // No time, wages, recipe changes or table events between quotes.
    for(const s of R)s.unlocked=s.idx<unlocked;
    home.paused=R.filter(s=>s.unlocked&&s.idx>=active).map(s=>s.idx);
    const menu=R.filter(W.onSale),terms=W.terms521(),rates=W.rates();
    ok.deepEqual(menu.map(s=>s.idx),Array.from({length:active},(_,i)=>i));
    const count=before?unlocked:active;
    ok.equal(Math.round(rates.base71*10000),800+100*Math.min(7,count-3));
    const ticket={items:menu,table:{client82:{k:1,wallet:1000}},terms:{...terms,house80:{}}};
    lab.lock(ticket);
    const costs=ticket.terms.house80.shop82.rows.map(row=>row.cost);
    ok.deepEqual(costs,menu.map(s=>lab.ingredient(lab.proposal(s),terms,lab.prep())));
    const mix=menu.map(s=>({key:s.id,fraction:1/menu.length}));
    const unit=menu.reduce((sum,s)=>sum+s.price,0)/menu.length;
    const managed=lab.managed(menu,[{unit}],mix,{});
    ok(managed.food>0&&managed.food<.98);
    seen.push({base:rates.base71,food:rates.food,live:terms.base71,costs,managed:managed.food});
    rows.push([active,unlocked,Math.round(rates.base71*100)]);
   }
   if(before){
    const last=seen.at(-1);
    ok(last.live>seen[0].live&&last.managed>seen[0].managed);
    ok(last.costs.every((cost,i)=>cost>seen[0].costs[i]));
   }else for(const quote of seen.slice(1))ok.deepEqual(quote,seen[0]);
  }
 }finally{
  for(const s of R)s.unlocked=opened[s.idx];
  home.paused=paused;
 }
 console.log('PASS rates450',before?'original defect':'menu only','[active, unlocked, base %]',JSON.stringify(rows));
};
