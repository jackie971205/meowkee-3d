// Single-plate contribution before payroll and capital costs. Keep the same
// quote and quality at every equipment level. No combos, boosts, tips or
// temporary maintenance discounts. The fixture must start with 8 items on sale.
module.exports=function margin450({R,D,W,Cw,ok,shop}){
 const lab=D('town80.g.lab'),pay=D('Qs'),upkeep=D('careBill72');
 const lv=D('school110.level()'),rent=W.summary().shops[0].rentRate;
 const menu=R.filter(W.onSale),qualities=[0,50,86,100],rows=[];
 ok(lab.live()&&W.terms521().service72&&Cw.shift.active());
 ok.equal(menu.length,8);
 ok.equal(rent,.02);
 ok(!shop().promo80);
 for(const s of menu){
  const terms={...W.terms521(),house80:{}};
  lab.lock({table:{client82:{k:3,wallet:10000}},items:[s],terms,eatPlan:1});
  const line=terms.house80.shop82.rows[0];
  ok.equal(line.b,s.price);
  for(const quality of qualities){
   const amounts=[];
   for(let equip=0;equip<=3;equip++){
    const o={...s,equip,quality};
    const calc=pay({station:o,quality},{roll:1,noTemp:true});
    const gross=lab.priceLine(o,calc,line,terms.house80,false);
    ok.equal(calc.tipAmt,0);ok.equal(calc.tempMult,1);
    const food=lab.material(terms,o,calc,gross,line).food;
    const care=upkeep({billItems:[{price:line.raw,care72:Cw.shift.rate(o,true)}]});
    ok(equip?care>0:care===0);
    const contribution=+(gross*(1-rent)-food-care).toFixed(4);
    ok(Number.isFinite(contribution));
    const plate={equip,gross,food,care,contribution};
    if(equip){
     const from=amounts.at(-1);
     rows.push({dish:s.idx,name:s.name,price:line.b,quality,from,to:plate,
      delta:+(contribution-from.contribution).toFixed(4)});
    }
    amounts.push(plate);
   }
  }
 }
 ok.equal(rows.length,96);
 const lower=rows.filter(r=>r.delta<0),equal=rows.filter(r=>!r.delta);
 const tea=rows.find(r=>r.dish===0&&r.quality===86&&r.to.equip===3);
 ok(tea);
 if(process.env.BEFORE==='1'){
  if(lv===120){
   ok.equal(tea.from.contribution,29.3254);ok.equal(tea.to.contribution,29.3078);
  }
 }else ok.equal(lower.length,0,JSON.stringify(lower.slice(0,3)));
 const summary={lv,comparisons:rows.length,lower:lower.length,equal:equal.length,
  minimum:Math.min(...rows.map(r=>r.delta)),tea};
 console.log(JSON.stringify(process.env.MARGIN_DETAIL?{...summary,rows}:summary));
 return summary
};
