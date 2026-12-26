/* From outside the target flat directory, run e.g.:
 node -r ./base/tests/fixed.cjs hour-0600.cjs ./base ./baseline.json 0 semi 3600
 Empty save file. Seed index 0 hires chef first, 1 hires waiter first.
 Simulation seconds omit time spent with the clock paused in menu screens.
 Main path and assisted inputs use tests/opening-0330, tests/resume-0592 and tests/assist-0560. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dir=path.resolve(process.argv[2]),output=path.resolve(process.argv[3]),ix=+process.argv[4],
 profile=1,role=ix%2?"floor":"chef",seed=5600001+ix,early=[2,3].includes(profile),
 name=['casual','normal','strategy','auto','hand'][profile],skill=[3,2,2,1,0][profile],lag=[6,4,2,3,2][profile];
const record={ix,name,seed,early,role,skill,lag,events:[],gates:[],prompts:[],markets:[],actions:{},panels:[],t30:null};
const mode=process.argv[5],limit=Number(process.argv[6]||3600),policy=require(path.join(dir,'tests/assist-0560.cjs'));
// Match the baseline rotating-task calendar even on a future rerun. fixed.cjs still controls staff RNG and the original check-in clock.
const ActualDate=Date;
globalThis.Date=class extends ActualDate {
 constructor(...args){super(...(args.length?args:[2026,11,24,12,0,0]))}
};
process.chdir(dir);
process.argv=['node','tests/solo-0180.cjs','opening330',String(seed)];
Object.assign(process.env,{GUIDE410:'1',MARKET360:'1',CHOICE520:String(skill),ROLE:role});
if(early)process.env.GROW470='1';
let boot=fs.readFileSync('tests/solo-0180.cjs','utf8').replace("require('./opening-0330.cjs')","driver");
boot=boot.replace('vm.runInThisContext(s,{displayErrors:false})',
 `s=s.replace('function mkHostEvent(type,n){','function mkHostEvent(type,n){globalThis.flow560?.(type,n);').replace('tt(q+180);notice350','globalThis.bonus562?.("start",180);tt(q+180);notice350').replace('tt(q+60);notice350','globalThis.bonus562?.("market",60);tt(q+60);notice350').replace('if(value){tt(q+value);flash360','if(value){globalThis.bonus562?.("cards",value);tt(q+value);flash360').replace('tt(q+amount562);','globalThis.bonus562?.("earned",amount562);tt(q+amount562);').replace("mkHostEvent('left',g.n)","globalThis.left560?.(g.n);mkHostEvent('left',g.n)").replace('g.short220=true;', 'globalThis.short560?.(g);g.short220=true;');vm.runInThisContext(s,{displayErrors:false})`);
let run=fs.readFileSync('tests/opening-0330.cjs','utf8');
run=(()=>{let s=run;const i=s.indexOf("   if(kind==='cook'){"),end=s.indexOf("  if(!spot.hidden){",i);
if(i===-1||end===-1)throw Error('opening driver changed');
s=s.slice(0,i)+`
   if(kind==='cook'){
    const m=node('machine540-'+b.row330.id);
    ok(!m.hidden && m.row330.j===b.row330.j, 'device unavailable '+n());
    if(n()===2||n()===3){
     const pt={...ptr210(135,540),timeStamp:clock()};
     m.onpointerdown(pt);advance(460);m.onpointerup({...pt,timeStamp:clock()});
     if(n()===2)ok(c().held400);
    }else press(m);
    continue
   }
  }
`+s.slice(end);
s=s.replace("const press=b=>{",`const press=b=>{
  if(b?.row330?.kind==='boost'){
   b=node('machine540-'+b.row330.id);ok(!b.hidden&&b.row330.kind==='boost');
  }`);
s=s.replace("b.style.left='170px';b.style.top='490px';", `
    const ss=b.row330.j.station;
    const pp=D('MKSpace460');
    const point=new (D('D'))(ss.x,pp.passY+.10,pp.passZ).project(D('Xt'));
    const x=parseFloat(b.style.left),y=parseFloat(b.style.top),w=parseFloat(b.style.width);
    ok(Math.abs((point.x+1)*innerWidth/2-x)<.52);
    ok(Math.abs((1-point.y)*innerHeight/2-y)<.52);
    ok(!b.hidden&&!node('pass350').hidden,'pass not reachable');
    if(n()>0&&n()<4&&Number.isInteger(c().ops610)){
     ok(node('route591').hidden&&node('end591').hidden,'a successful drag retires the teaching route');
     ok(!node('hint330').textContent.includes('拖'),'no repeated delivery hint');
     ok(w>=44,'later pickups retain a usable touch target');
    }
    if(n()===0||n()<4&&!Number.isInteger(c().ops610)){
     ok(!node('route591').hidden,'tutorial route');
     ok(!node('end591').hidden,'destination');
     ok.equal(parseFloat(node('route591').style.left),x);
     ok.equal(parseFloat(node('route591').style.top),y);
     ok.match(node('hint330').textContent,/出餐|出餐枱/);
     ok(w>=44,'single pickup width');
     const snap=[cash(),n(),b.row330.j.cust.servedCount];
     const e=ptr210(x,y);
     b.onpointerdown(e);ok(handUI.active());b.onpointercancel(e);ok(!handUI.active());
     deliver210(b,true);ok(!handUI.active());ok(!F.job);
     ok.deepEqual(snap,[cash(),n(),b.row330.j.cust.servedCount]);
     console.log('NATIVE PASS',n(),ss.id,x,y,w,node('hint330').textContent);
    }
`);
return s;})();
boot=boot.replace('B.tick(.09);F.render(clock/1000)','B.tick(.09)');
function mod(a,b){assert(run.includes(a),a);run=run.replace(a,b)}
mod("ok.equal(D('mkEdge()'),4);","ok.equal(D('mkEdge()'),D('mkPlot460(0)'));ok(D('mkEdge()')>=4);");
mod("const goal=process.env.MATES500?75:market?65:process.env.FIFTY?50:15;","const goal=160;");
if(early)mod('if(menu<2){',"if(menu<2&&D('He')){");
mod("if(n()<goal)tick(2);","if(n()<goal)tick("+lag+");");
mod("if(!c().done){state();console.log('STUCK'", "ok(c().done);ok(c().used390);ok(n()>=75&&n()===ledger430.length);return finish();if(!c().done){state();console.log('STUCK'");
mod('gates.push(g);','record.gates.push([g,...base()]);gates.push(g);');
mod('prompts520.push([at,n()]);',"record.prompts.push([body.innerHTML.match(/<h2[^>]*>([^<]+)/)?.[1],...base()]);prompts520.push([at,n()]);");
mod("if(f.page){checkGate(f.page);continue}", "if(f.page){checkGate(f.page);continue}\n sample();if([0,3].includes(profile)&&(process.env.IDLE_EARLY==='1'||!D('[0,1,2,3,4,5].some(manual220)'))&&c().used390&&!F.job&&!H.brewing()&&!D('cook220.active'))continue;");
for(const [a,b] of [['deliver210(b);','drop'],['seat210();','lead'],['wipe210();','clean'],['const e=ptr210(145,747);','button'],['playCup();','cup'],['bun();','bun']])mod(a,"tap('"+b+"');"+a);
mod('fit200();ok(c());',probe.toString().slice(probe.toString().indexOf('{')+1,-1)+'\n fit200();ok(c());');
mod('delta<=3&&D(',"delta<=D('cn.length')&&D(");
mod(" sample();if([0,3].includes(profile)"," sample();if(now()>=limit)return end();if(c().used390&&lv()>=(D('typeof duty650')==='function'?18:12)&&!F.job&&!H.brewing())return finish();if(c().used390&&!F.job&&!H.brewing()){if(act560())continue;const s=node('call200');if([...testScene210.wipes.values()].some(b=>!b.hidden)&&D('clear220()')){wipe210();continue}if(!s.hidden){const k=s.dataset.task;if(k==='lead'){seat210();continue}if(['1','4'].includes(k)){press(s);continue}}continue}if([0,3].includes(profile)");
mod("console.log('second hire',hireAt,","record.hire=[D('nn'),n(),cash()];console.log('second hire',hireAt,");
mod("ok(c().done);ok(c().used390);ok(n()>=75&&n()===ledger430.length);return finish();","throw Error('opening stalled at '+n()+' level '+lv()+' time '+now());");

mod('console.log(\'purchase\',i,n(),cash());menu++;', "buy562(bal,'menu-'+i);menu++;");
const driver={};new Function('policy','mode','limit','module','require','record','profile','output','fs','ix',run)(policy,mode,limit,driver,require,record,profile,output,fs,ix);
new Function('driver','require',boot)(driver.exports,require('module').createRequire(path.resolve('tests/solo-0180.cjs')));
function probe(){
 const A=globalThis.__proto3d,app=D('desk490'),crew=D('crew70'),team=D('team3'),lv=()=>D('school110.level()'),now=()=>+D('nn').toFixed(2);
 const base=()=>[now(),+(clock()/1000-1).toFixed(2),lv(),n(),Math.round(cash())],emit=(event,data)=>record.events.push([event,base(),data]);
 const tap=k=>{if(c().used390)record.actions[k]=(record.actions[k]||0)+1};
 const d=node('boss490');d.showModal=()=>d.open=true;d.close=()=>d.open=false;
 const click=key=>{ok((node('tabs490').innerHTML+node('pane490').innerHTML).includes('data-b490="'+key+'"'),key);app.click(key)};
 let lastLv=0,marketLabel='',prev530=0,bought=0,act=0,attempts=0,skillUsed=false;
 const discovery=()=>[0,3,4,2,6,1,5].filter(k=>app.discovered520(k));
 let pages=[],teaPicked=false; const market530=()=>D('typeof market530==="undefined"?null:state490().market530');
 function manage(){
  const money=cash();app.open();ok(d.open);
  const q=node('pane490').innerHTML,nav=node('tabs490').innerHTML;
  record.panels.push({at:base(),tabs:discovery(),words:q.replace(/<[^>]+>/g,'').replace(/\s+/g,'').length,buttons:(q.match(/<button/g)||[]).length,navbar:(nav.match(/<button/g)||[]).length});
  if(q.includes('data-b490="fill"')){
   click('fill');emit('fill',{plans:D('state490().plans.map(x=>x.mode)'),pair:D('mates500.selected()?.active')||false,sign:D('street510.summary().i')});
  }
  if(profile===2&&!act){
   click('custom');click('slot-1');click('mode-5');app.click('save');ok.equal(D('state490().plans[1].mode'),5);act++;emit('manual-lunch',5)
  }
  if(ix>=10&&!teaPicked&&lv()>=15){
   click('slot-2');
   const s=ix===10?2:3;
   if(market530()){click('tea-'+(s-2))}
   else {click('custom');click('mode-4');app.field({dataset:{field490:'a'},value:0});app.field({dataset:{field490:'b'},value:s})}
   app.click('save');ok.deepEqual(D('state490().plans[2].combo'),[0,s]);teaPicked=true;emit('tea-pick',s)
  }
  if(!skillUsed&&app.discovered520(2)&&[2,3,4].includes(profile)){
   click('page-2');const path=({2:2,3:1,4:0})[profile],s=D('skills490');
   s.action('path-'+path);s.action('auto-'+path);
   skillUsed=true;emit('specialise',{path,learned:D('state490().skills.ids.length')});
  }
  app.click('exit');ok(!d.open);ok.equal(cash(),money,'no charges setting plans');
 }

 const flow={new:0,in:0,left:0,oversize:0,short:0},metrics={wait:0,count:0,tips:0,food:0,peak:0};
 globalThis.flow560=(k,n)=>flow[k]=(flow[k]||0)+n;
 globalThis.left560=n=>flow.timedOut=(flow.timedOut||0)+n;
 globalThis.short560=g=>flow.short+=g.party||1;
 const waitList=[],service=[[],[],[],[]];
 const identify=D('()=>dayView67().i');
 const originalRecord=W.record;
 W.record=(a,b,g)=>{const ret=originalRecord(a,b,g);if(g&&!g.short220){const dt=(g.waitT||0)+(g.finishDelay||0);
 waitList.push(dt);service[identify()]?.push(dt);metrics.wait+=dt;metrics.count++;metrics.tips+=(g.earned79?.duty||0)/100;metrics.food+=(g.items||[]).length}return ret};
 record.mode=mode;record.points=[];let snapAt=60,requestAt=0,expanded=false;
 const player=policy({D:mode==='labour'?(exp)=>exp.includes('invite560')?false:D(exp):D,H,F,mode:mode==='invite'?'auto':mode==='labour'?'active':mode});
 function act560(){
  if(mode==='invite'&&now()>=requestAt){
   const ret=D('typeof invite560!=="undefined"&&invite560.call()');requestAt=now()+(ret?55:10);if(ret)player.metrics.invites++;return ret
  }
  return player.step(now())
 }

 const countNew={c:0,fee:0};
 const eco={spend:0,transactions:0,bonus:0,auto:0,claimed:0,maxGap:0,last:0,waitMoney:0,waitingSince:0,current:0,longest:0,added:[],sources:{},claimCount:0};
 let pollAt=0,claimAt=120,nextExtra=185,previous=0,openingCheck=0;
 globalThis.bonus562=(k,v)=>{eco.sources[k]=(eco.sources[k]||0)+v;eco.bonus+=v;if(k==='earned')eco.auto+=v;record.economy.push([now(),k,v])};
 record.economy=[];
 function buy562(before,k){
  const cost=before-cash();
  if(cost<=0)return;
  eco.spend+=cost;eco.transactions++;
  eco.maxGap=Math.max(eco.maxGap,now()-eco.last);eco.last=now();
  record.economy.push([now(),k,-cost])
 }
 const canOpen562=D('x=>school110.allow(stallLevel200(x))');
 const extras562=D('typeof counter562==="undefined"?null:counter562');
 const quote563=D('x=>zr(x)');
 function explore563(){
  const cashNow=cash(),catalog=extras562.list(),goods=catalog.filter(x=>x.open&&!x.owned);
  const nextMain=R.filter(x=>!x.unlocked&&canOpen562(x));
  const all=goods.map(x=>x.cost).concat(nextMain.map(x=>x.openCost));
  const upgrades=R.filter(x=>x.unlocked).map(quote563).filter(t=>t&&(!t.task||t.task.done)&&Number.isFinite(t.cost));
  const room=W.here522(),has=R.filter(x=>x.unlocked).length;
  return {shelf:catalog.filter(z=>z.owned).map(z=>z.id),sold:catalog.map(x=>x.sold),opened:catalog.filter(x=>x.open).length,price:all,
    eligible:all.length,can:all.filter(v=>v<=cashNow).length,cheap:all.length?Math.min(...all):null,upgrades:upgrades.filter(t=>t.cost<=cashNow).length,
    main:nextMain.length,budget:cashNow,meals:has,expansion:D("He"),stars:room.stars130||0,jar:room.jar562?.available||0,
    register:W.lesson.collection563||null}
 }
 let last660=80,buys660=0;function money562(){
  const t=now();
  if(t<previous+.5)return;
  const elapsed=t-previous;previous=t;
  if(!c()?.done)return;
  if(t>=claimAt&&!F.job&&!H.brewing()&&!D('pause400()')){
   claimAt=t+60;const before=cash();
   let paid;
   if(D('typeof festival600!=="undefined"')){
    const receipt=D('festival600.take()');
    paid=receipt.cash;
    if(receipt.count||receipt.gifts?.length||paid)emit('centre',JSON.parse(JSON.stringify(receipt)));
   }else{
    const missions=D("claim410(course330(),'all')");
    const signed=W.canCheckIn()&&W.claimDaily();
    let milestones=0;
    while(D('Ms()?Bf():false')){if(++milestones>200)throw Error('milestone loop')}
    paid=cash()-before;
    if(signed||milestones||missions)emit('legacy',{missions,signed,milestones,paid});
   }
   ok(Math.abs(cash()-before-paid)<.01,'receipt mismatch '+paid+' actual '+(cash()-before));
   if(paid){globalThis.bonus562('claims',paid);eco.claimed+=paid;eco.claimCount++}
  }
  if(extras562&&c().used390&&t>=nextExtra&&!F.job&&!H.brewing()){
   const options=extras562.list().filter(x=>x.open&&!x.owned&&cash()>=x.cost+500);
   // Prefer the first goods in catalog as phase 2. Alternate seeds favour food or fixtures.
   const choice=options.find(x=>ix%2===0?x.price:!x.price)||options[0];
   if(choice){
    const before=cash();
    if(extras562.buy(choice.id)){
      const discount=cash()-before+choice.cost;
      ok(discount>=-.01&&discount<=1000.01);
      if(discount>.01){globalThis.bonus562('collection',Math.round(discount));countNew.c++;countNew.fee+=discount}
      eco.spend+=choice.cost;eco.transactions++;eco.maxGap=Math.max(eco.maxGap,t-eco.last);eco.last=t;
      record.economy.push([t,'extra-'+choice.id,-choice.cost]);eco.added.push(choice.id);nextExtra=t+90}
    else nextExtra=t+10
   }else nextExtra=t+10
  }
  if(t>=last660+45&&!F.job&&!H.brewing()&&!D('pause400()')){
   last660=t;
   const shop=D('cabinet660'),j=W.jar660(),kind=buys660%2===0?'rate':'cap',a=shop.items().filter(x=>x.open&&x.level<x.max&&x.cost+500<cash()).sort((x,y)=>x.cost-y.cost)[0],before=cash();
   if((buys660===2||buys660===5||!a)&&j[kind+'Cost']&&j[kind+'Cost']+500<cash()&&W.buyJar660(kind,j[kind+'Level'])){buy562(before,'jar-'+kind);buys660++}
   else if(a&&shop.buy(a.id,a.level)){buy562(before,'new-'+a.id);buys660++}
  }
  // Price-only wait: next available locked dish by slot order, no artificial cash buffer.
  const item=R.find(x=>!x.unlocked&&canOpen562(x));
  if(item&&cash()+1e-6<item.openCost){eco.waitMoney+=elapsed;eco.current+=elapsed;eco.longest=Math.max(eco.longest,eco.current)}
  else eco.current=0;
 }
 const snapshot=()=>{
  const s=W.here522(),wages=D('(v.wagePaid||0)+(v.chefDebt||0)+(v.accrued3||0)'),sales=s.activeSales||0,food=s.activeFood||0,rent=(s.activeRent||0)+(s.dueRent||0),care=s.activeCare72||0,fee=D('v.autoSalaryPaid||0');
  const net=sales-food-wages-rent-care-fee;
  ok(Number.isFinite(net));ok(metrics.count===ledger430.length);
  return {jar660:W.jar660(),goods660:D('cabinet660.bonus()'),flyers:D('invite560.info()'),staff590:W.book590?JSON.parse(JSON.stringify(W.book590())):null,visits580:W.book580?JSON.parse(JSON.stringify(W.book580())):null,shop:explore563(),economy:{...eco,added:eco.added.slice(),sources:{...eco.sources},maxGap:Math.max(eco.maxGap,now()-eco.last),menu:R.filter(s=>s.unlocked).map(s=>s.idx),gap:cash()-500-eco.bonus+eco.spend-net},t:now(),lv:lv(),bills:n(),cash:cash(),sales,food,rent,wages,care,fee,net,flow:{...flow},metrics:{...metrics},actions:{...player.metrics},rates:D('typeof chefRate560==="function"?[crew70.team().map(p=>[p.xp,p.rank,chefRate560(p)]),$e.map(w=>[mkWorld.here522()?.boss490?.mates500?.books?.["w"+w.idx]?.xp||0,floorRate560(w.idx)])]:null'),staff:[crew.team().length,D('wr()')],levels:[D('tn'),D('Ft')],tables:D('cn.length'),dishes:R.filter(s=>s.unlocked).length};
 };
 function end(){
  ok(n()===ledger430.length);ok(Number.isFinite(cash())&&cash()>=0);
  record.waitList=waitList;record.service=service;record.end=snapshot();record.saved=W.save();record.ledger=ledger430;
  fs.writeFileSync(output+'.tmp',JSON.stringify(record));fs.renameSync(output+'.tmp',output);
  console.log('PASS',mode,record.end.t,record.end.economy);process.exit(0)
 }
 function sample(){
  money562();
  metrics.peak=Math.max(metrics.peak,W.door.length);
  if(now()>=snapAt){record.points.push(snapshot());snapAt+=60;if(!((snapAt-60)%300))console.log('minute',now()/60,'bills',n(),'lv',lv(),'cash',Math.round(cash()),'bonus',eco.bonus,'gap',record.points.at(-1).economy.gap)}

  const l=lv(),period=D('dayView67().label');
  for(const k of Object.keys(c().seen400||{}))if(k.startsWith('tip552')&&!(k in (record.cues??={})))record.cues[k]=base();
  if(l!==lastLv){lastLv=l;emit('level',l)}
  if(period!==marketLabel){if(D('live490()')&&market530())emit('market530',JSON.parse(JSON.stringify(market530())));marketLabel=period;record.markets.push([period,...base()])}
  if(D('live490()')){
   const p=discovery(); if(p.length!==pages.length){emit('tabs',p);pages=p}
   if(profile!==0&&l>=12&&!F.job&&!H.brewing()&&!D('cook220.active')){
    const schedule=profile===1?[12,20]:[12,15,18,20,24];
    if(l>=schedule[attempts]){manage();attempts++}
   }
  }
  if(process.env.LEVEL12_PROBE==='1'&&l>=Number(process.env.TARGET_LEVEL||(D('typeof duty650')==='function'?18:12))&&n()>=50&&!F.job&&!H.brewing()&&!D('cook220.active')){
   ok(c().used390&&c().done);ok(n()===ledger430.length);ok(!D('[0,1,2,3,4,5].some(manual220)'));
   ok(l>=12);ok.deepEqual(discovery().slice(0,2),[0,3]);
   if(profile!==0)ok(record.panels.length && (D('typeof market640')!=='undefined' ? !record.events.some(e=>e[0]==='fill') : record.events.some(e=>e[0]==='fill')))
   ok(W.save());record.auto={at:base(),staff:[crew.team().length,D('wr()')],tables:D('cn.length')};
   record.ledger=ledger430;
   fs.writeFileSync(output+'.tmp',JSON.stringify(record));fs.renameSync(output+'.tmp',output);
   console.log('PASS full auto reached',ix,record.auto);
   process.exit(0)
  }
  if(now()-prev530>=60){prev530=now();emit('minute',{sales:W.here522().activeSales,food:W.here522().activeFood,staff:[crew.team().length,D('wr()')],wait:D("mkWorld.door.length")})}
 }
 function buy(){
  const l=lv(),before=cash();
  // Keep the earlier bulk purchase policy only for cross-version comparison runs.
  const individual=process.env.STAFF640==='1'&&D('typeof market640')!=='undefined';
  if(individual){
   const M=D('market640'),U=D('growth640');
   if(l>=15)for(const role of ['floor','chef']){
    const count=role==='floor'?D('v.serviceCount'):crew.team().length;
    if(count>=2)continue;
    const a=M.list(role).filter(x=>!x.blocked&&!M.targets(x.key).length&&x.cost+500<=cash()).sort((a,b)=>a.cost-b.cost)[0];
    if(a){ok(M.hire(a.key,'',a.cost,a.token).ok);emit('hire640',[a.key,a.cost])}
   }
   for(const p of D('team410()')){
    const k=p.key590,u=U.info(k);
    if(u.ready&&u.cost+900<=cash()){ok(U.up(k,u.level));emit('train640',[k,u.level+1,u.cost])}
   }
  }else{
  if(l>=15&&D('v.serviceCount')<Math.min(2,crew.floorCap())&&cash()>D('zo()')+500)A.upgradeAction("hire");
  if(l>=15&&crew.room()&&crew.team().length<2&&cash()>team.price()+500){const food=R.find(s=>s.unlocked&&!team.at(s.id));if(food)A.hireChef(food,true)}
  }
  if(profile!==0){
   for(const food of R.filter(r=>r.unlocked&&r.step<4&&r.cycle<=1))if(cash()>A.upgradeCost(food)+1100)A.upgradeStation(food,true);
   if(l>=11)for(let r of R.filter(s=>s.unlocked&&s.equip<2))if(cash()>crew.cost(r)+800)crew.gear(r.idx,r.equip);
   if(!individual&&l>=7&&D('Ft<6&&q>ko()+900'))A.upgradeAction('waiterTrain');
   if(!individual&&l>=7&&D('tn<4&&q>Lf()+900'))W.trainKitchen(D('tn'));
  }
  if(before!==cash()){buy562(before,'shop');emit('purchase',before-cash())}
 }

 function finish(){
  emit('auto-ready',true);bought=now()-90;let stall=0;
  while(now()<limit){
   if(respond())continue;
   sample();
   if(now()-bought>=90){
    if(!expanded&&cash()>1600&&D('!He&&mkWorld.fund().ready')&&!F.job){
     const beforeGrowth=cash();D('mkEditor.open()');node('ml-grow462').onclick();const chain=node('mk-chain');
     chain.onclick({target:{closest:()=>({dataset:{mk:'pay:expand:0'}})}});
     ok(!chain.open);ok.equal(D('He'),1);D('mkEditor.open()');node('ml-add-wood').onclick();node('ml-add-wood').onclick();
     ok(!node('ml-apply').disabled);node('ml-apply').onclick();buy562(beforeGrowth,'growth');expanded=true;emit('expand',D('cn.length'));
    }
    const next=R.find(r=>!r.unlocked&&D('school110.allow(stallLevel200(re['+r.idx+']))')&&cash()>r.openCost+950);
    const beforeDish=cash();
    if(next&&D("Js('evo:"+next.idx+"')")){buy562(beforeDish,'menu-'+next.idx);emit('menu',next.idx)}
    buy();bought=now()
   }
   act560();
   const b=now(),dt=Math.min(.5,limit-b);advance(dt*1000);A.advance(dt);
   if(now()===b){if(++stall>4)throw Error('stalled')}else stall=0;
  }
  end()
 }
}
