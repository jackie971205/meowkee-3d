const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const src=key=>{const dir=fs.existsSync('dist/index.html')?'dist':'.';return fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(x=>x.startsWith(key+'-')&&x.endsWith('.js'))),'utf8')};
const d=src('dispatch'),r=src('restaurant');
function cut(txt,start,end){const i=txt.indexOf(start),j=txt.indexOf(end,i+start.length);assert(i>=0&&j>i,start);return txt.slice(i,j)}
const moduleOf=(txt,id)=>cut(txt,'const '+id+'=(()=>','\n})();')+'\n})();';
const HK=new Function('MKRules',moduleOf(d,'HK130')+'return HK130')({sites:Array.from({length:11},(_,i)=>({name:String(i)}))});
const signoff=new Function('HK130',cut(r,'const MK521=(()=>{','function loadStore(s,i){')+'return signoff})();return MK521')(HK);
const O=new Function(moduleOf(d,'Owner110')+'return Owner110')();
const items=new Function(moduleOf(r,'cabinet660')+'return cabinet660.items(120)')();
const rule=new Function(cut(r,'const invite560=(()=>',' function enabled(){')+'return rule})();return invite560')();
const jar=new Function('world','Owner110','const lastJar562=0,lastAway=0;'+cut(r,'const jarBand660=','function migrateJar562(')+'return {info:jarInfo562,unit:jarUnit660}');
const policies=[
 ['auto',0,0,0],['casual',.37,.10,.02],['semi',.92,.40,.12],['chef',1.12,.50,.46],['active',2.60,.64,.25]
];
const round=n=>Math.round(n*100)/100;
// Paired, seeded minute-resolution model. Not a replay of the rendering, order,
// seating, event or pathfinding systems. Run from a flat, extracted build.
// node tests/routes-0680.cjs ./routes.csv 200 0
const extraArgs=process.argv.slice(2);
const out=extraArgs[0]||'routes.csv',N=+(extraArgs[1]||200),offset=+(extraArgs[2]||0);
assert(Number.isInteger(N)&&N>=1&&Number.isInteger(offset)&&offset>=0);
console.time('catalog');
const loaded=require('node:child_process').execFileSync(process.execPath,[path.join(__dirname,'catalog-0680.cjs')],{encoding:'utf8'});
console.timeEnd("catalog");console.time("sim");
const C=JSON.parse(loaded.split('CAT680 ')[1].split('\n')[0]);
const {food,extra,wage,floor,tables,desk}=C;
assert(C.course&&food.length===14&&food.every(x=>x.tiers.length===25&&x.lv&&Number.isFinite(x.cost))&&tables.every(Number.isFinite));
assert(items.every((x,i)=>!i||items[i-1].lv<=x.lv));
const tuition=new Function(r.match(/const tuition=l=>[^;]+;/)[0]+'return tuition')();
const threshold=new Function(cut(r,'const unlocks=[[4,0]','function state(w){')+'return threshold')();
const office=new Function(cut(d,'const upgrades=[\n  {name:\'冷藏設備\'','const hours=12,away=')+'return upgrades')();
const priceStaff=Array.from({length:61},(_,i)=>i>1?tuition(i):0),xpStaff=priceStaff.map((_,i)=>threshold(i));
const levelData=Array.from({length:121},(_,i)=>{
 const world={owner110:O.fresh()};world.owner110.service=O.marks[Math.max(0,i-1)];
 const j=jar(world,O),unit=j.unit(),jarRates=[];
 for(let rateLevel=1;rateLevel<=7;rateLevel++){
  const cost=[];
  for(let capLevel=1;capLevel<=7;capLevel++)cost.push(j.info({jar562:{rateLevel,capLevel}}));
  jarRates.push(cost)
 }
 return {unit,jarRates,rule:rule(i)}
});
function route(ix,seed,freeze=false){
 let state=Math.imul(seed,0x9e3779b9)>>>0;
 const rand=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
 for(let i=0;i<4;i++)rand();
 const jitter=(mu,spread)=>mu*(1+spread*(2*rand()-1)),rounded=n=>Math.floor(n+rand());
 function binom(n,p){let x=0;for(let k=0;k<n;k++)if(rand()<p)x++;return x}
 const [profile,tap,assist,craft]=policies[ix],skill=jitter(1,.12),pace=jitter(1,.18),spend=jitter(1,.09),patience=jitter(1,.18);
 const make=district130=>({district130,stars130:0,activeSales:0,good130:0,best130:0,certified:false,till:500,profile:{lines:[]},net519:{history:[],streak520:0},raw:{stations:[]}});
 const home=make(0),shops=[home],w=O.fresh();
 const owned=new Uint8Array(items.length),small=new Uint8Array(extra.length),step=new Int8Array(14).fill(-1),sold=new Float64Array(14);
 const phaseBoost=[0,0,0,0],sets=[0,0,0,0],officeLevels=[0,0,0],team=new Uint8Array(8),work=new Float64Array(8);
 const result={profile,seed,skill:round(skill),invitePace:round(pace),ticketFactor:round(spend),waitFactor:round(patience)};
 let cash=500,locked=0,fees=0,earned=0,manual=0,converted=0,revenue=0,bills=0,robot=0,taps=0,lost=0,door=0,fly=0,timer=0;
 let purchases=0,spent=0,awards=0,last=0,gap=0,longestWait=0,wait=0,peak=0,opened=0,buys=0,perm=0;
 let firstBuy=0,homeClock=0,lastLocal=0,localGap=0,maxWaitStart=0,peakWaitStart=0;
 let first=0,mong=0,complete=0,one=0,two=0,lv=1,phase=0,unit=60,slot=0,elapsed=0;
 let rateLevel=0,capLevel=0,staff=0,grades=0,trained=0,seats=3,expanded=0,dishes=1,up=0,basic=0;
 let b=null,visit=0,branchMin=0,branchGross=0,branchBills=0,starTime=0,unlock48=0,plate=18;
 let exhausted=0,overTen=0,firstOverTen=0,sticky=0,overTenRun=0;
 // One pending party per queue entry. Only settled manually promoted groups earn the 15%.
 const queue=[];
 step[0]=0;home.raw.stations.push({unlocked:true});
 function pay(t,cost){
  assert(cost>0&&cost<=cash+.0001);cash-=cost;spent+=cost;purchases++;gap=Math.max(gap,t-last);last=t;
  if(!firstBuy)firstBuy=t;
  else if(homeClock-lastLocal>localGap){localGap=homeClock-lastLocal;maxWaitStart=t}
  lastLocal=homeClock;
 }
 function hire(){
  if(staff%2===0)home.profile.lines.push({wage:16});
  team[staff++]=1;
 }
 // Select the least expensive eligible item in each category, then favor a
 // category according to the current workload. No flat synthetic $61k ceiling.
 let group=-1,key=-1,price=0,score=0,cheapest=Infinity;
 function offer(k,i,p,priority){
  if(p>0&&p<cheapest)cheapest=p;
  if(p>0&&p<=cash-reserve){
   const q=priority*(.4+rand())/Math.pow(p,.17);
   if(q>score){score=q;price=p;group=k;key=i}
  }
 }
 let reserve=0;
 function shop(t){
  let id=-1,low=Infinity;
  score=price=0;group=-1;cheapest=Infinity;
  for(let k=0;k<opened;k++){
   const p=items[k].costs[owned[k]];
   if(p&&p<low){id=k;low=p}
  }
  if(id>=0)offer(0,id,low,1.35);
  id=-1;low=Infinity;
  for(let k=0;k<extra.length;k++)if(!small[k]&&lv>=extra[k].lv&&extra[k].cost<low){low=extra[k].cost;id=k}
  if(id>=0)offer(1,id,low,.96);
  let next=-1,newCost=Infinity;id=-1;low=Infinity;
  for(let k=0;k<14;k++){
   const a=food[k],v=step[k];
   if(v<0){if(lv>=a.lv&&a.cost<newCost){newCost=a.cost;next=k}}
   else if(v<25&&a.tiers[v][1]<=sold[k]&&a.tiers[v][0]<low){low=a.tiers[v][0];id=k}
  }
  if(next>=0)offer(2,next,newCost,dishes<7?4:1.12);
  if(id>=0)offer(3,id,low,1.44);
  const info=levelData[lv].jarRates[rateLevel][capLevel],cap=capLevel<=rateLevel;
  offer(4,+cap,cap?info.capCost:info.rateCost,capLevel<2?.95:.7);
  id=-1;low=Infinity;
  for(let k=0;k<staff;k++){
   const level=team[k]+1;
   if(level<=60&&work[k]>=xpStaff[level]&&priceStaff[level]<low){low=priceStaff[level];id=k}
  }
  if(id>=0)offer(5,id,low,.72);
  if(expanded<floor.length&&lv>=7&&t>=8)offer(6,expanded,floor[expanded],expanded<2?2.45:1.1);
  if(expanded&&seats<tables[expanded-1])offer(7,seats,desk,1.6);
  // Representative mid-star hiring offers. Wages come from the current game,
  // prices for rotating applicants and their personal productivity are estimates.
  if(staff>=2&&staff<8&&lv>=[0,0,14,18,31,40,55,64][staff]&&dishes>staff/2)
   offer(8,staff,[0,0,640,360,1800,720,4200,1380][staff],2.9);
  if(lv>=32)for(let i=0;i<3;i++)if(officeLevels[i]<office[i].prices.length)offer(9,i,office[i].prices[officeLevels[i]],.80);
  if(group<0)return false;
  pay(t,price);
  switch(group){
   case 0:{owned[key]++;buys++;const z=items[key];if(z.phase>=0)phaseBoost[z.phase]+=z.rate;else perm+=z.rate;break}
   case 1:small[key]=1;basic++;if(key>=20&&key<=25)perm+=.25;break;
   case 2:step[key]=0;dishes++;home.raw.stations.push({unlocked:true});break;
   case 3:step[key]++;up++;break;
   case 4:if(key)capLevel++;else rateLevel++;break;
   case 5:team[key]++;grades++;trained=Math.max(trained,team[key]);break;
   case 6:expanded++;break;
   case 7:seats++;break;
   case 8:hire();break;
   case 9:officeLevels[key]++;break
  }
  return true
 }
 // Stable comparative denominator, excluding shops, labor and changing jar prices.
 function budget(){
  let accessible=0,future=0,remaining=0;
  function add(v,open){future+=v;if(open){accessible+=v;remaining++}}
  for(let i=0;i<items.length;i++)for(let k=owned[i];k<items[i].max;k++)add(items[i].costs[k],lv>=items[i].lv);
  for(let i=0;i<14;i++){
   const a=food[i];if(step[i]<0)add(a.cost,lv>=a.lv);
   for(let k=Math.max(0,step[i]);k<25;k++)add(a.tiers[k][0],lv>=a.lv)
  }
  for(let i=0;i<extra.length;i++)if(!small[i])add(extra[i].cost,lv>=extra[i].lv);
  return [accessible,future,remaining]
 }
 for(let t=1;t<=2880;t++){
  // Only one shop is served in the foreground. Each branch visit lasts five
  // minutes per 20 until Mong Kok has three stars. Inactive shops earn a small
  // passive estimate but never receive first-party sales, stamps or XP.
  if(b&&(mong||t%20===1))visit=5;
  const there=b&&visit>0;
  const starting=lv<18&&ix===0,play=starting?.06:assist,act=starting?.12:tap;
  let served,gross,margin,portions;
  if(there){
   branchMin++;visit--;
   served=Math.max(1,rounded(jitter((5.55+play*1.8)*skill,.20)));
   gross=served*jitter(145+lv*.8,.13)*spend;
   margin=gross*.69-230;portions=served*5;branchGross+=gross;branchBills+=served;
   b.activeSales+=gross;b.wins=binom(served,.85);b.good130+=b.wins;
   const i=shops.indexOf(b);signoff(b,i,margin);HK.mark(shops,i);
   if(b.stars130===3){b=null;visit=0}
  }else{
   homeClock++;
   // Approximate 300/300/300/360 second markets. The actual game can shorten
   // the 60-second break after a cleared dining room. Keep 5–30 seconds here.
   const duration=slot===3?360:300,market=[.96,1.15,.87,1.06][slot];
   const a=levelData[lv].rule,known=Math.max(0,Math.min(1,(lv-12)/48));
   const open=(Math.min(duration,elapsed+60)-Math.max(0,elapsed))/60;
   const speed=lv<8?4.2:lv<15?4.65:lv<21?5.5:lv<30?6.95:lv<42?7.2:lv<59?8:9.3;
   const efficiency=(1+Math.min(.06,grades*.0002)+.012*officeLevels[1])*(staff>=4||lv<22?1:.9);
   const capacity=Math.max(1,rounded(jitter((t<=4?4.15:speed)*(.82+.46*play+.4*craft)*skill*market*efficiency,.17)));
   const cap=Math.min(4,2+Math.floor(seats/6));
   const natural=rounded(jitter(60/(22-5*known)*market,.22)*open);
   const potential=bills<6?0:rounded(jitter(act*pace*60*(1-.24*craft),.25)*open);
   timer=a.period?timer+60*open:0;
   const automatic=a.period&&!queue.length?Math.min(Math.floor(timer/a.period),Math.max(0,capacity-natural)):0;
   if(a.period)timer=Math.min(a.period,timer-automatic*a.period);
   const max=Math.max(0,capacity+cap-natural-automatic-queue.length);
   const paid=Math.min(potential,Math.max(0,(max+1)*a.need-1-fly));
   fly+=paid;const calls=Math.min(max,Math.floor(fly/a.need));fly-=calls*a.need;
   manual+=calls;taps+=paid;robot+=automatic;
   const incoming=natural+automatic+calls;door+=incoming;
   for(let k=0;k<incoming;k++)queue.push(Math.floor((k+1)*calls/incoming)>Math.floor(k*calls/incoming));
   const pressure=Math.max(0,queue.length-capacity)/capacity;
   const loss=binom(queue.length,Math.min(.15,pressure*.027*patience));lost+=loss;
   for(let k=0;k<loss;k++)queue.shift();
   served=Math.min(capacity,queue.length);let bonus=0;
   for(let k=0;k<served;k++)if(queue.shift())bonus++;
   converted+=bonus;while(queue.length>cap){queue.pop();lost++}
   if(!staff&&bills+served>=5)hire();if(staff===1&&bills+served>=8)hire();
   if(bills+served>=3&&step[2]<0){step[2]=0;dishes++;home.raw.stations.push({unlocked:true})}
   if(bills+served>=6&&seats===3)seats++;
   const portionsPer=bills<15?1.95:lv<12?2.8:lv<22?4.9:lv<36?5.6:6.0;
   portions=rounded(served*portionsPer);
   let amount=0,plates=0;
   for(let k=0;k<14;k++)if(step[k]>=0){
    const idx=step[k],p=idx===25?food[k].tiers[24][3]:food[k].tiers[idx][2];
    const n=portions/dishes;sold[k]+=n;amount+=p*n;plates+=n;
   }
   if(plates)plate=amount/plates;
   // Counter add-ons, table size, tips and meal mix are fitted proxies, not
   // a copy of the game's item RNG. Staff costs use game wages at this level.
   const per=(plate*portionsPer*1.17+Math.min(14,basic*.62)+10)*[.91,1.06,.87,1.17][slot];
   const ticket=per*jitter(spend,.11)*(1+(served?.15*bonus/served:0)+.31*craft+.09*play+(phaseBoost[slot]+perm)/100+officeLevels[2]*.02);
   gross=ticket*served;
   const [server,cook]=wage[lv-1],wages=Math.floor(staff/2)*server+Math.ceil(staff/2)*cook;
   margin=gross*((lv<18?.77:.714)+.015*officeLevels[0])-wages-seats*1.1;
   for(let k=0;k<staff;k++)work[k]+=portions*(k%2?.64:.82)/Math.ceil(staff/2);
   home.activeSales+=gross;
   const hist=home.net519;HK.close520(hist,margin,1);hist.history.unshift(margin);hist.history.length=Math.min(3,hist.history.length);
   if(!one&&lv>=18&&home.activeSales>=HK.goal&&HK.mark(shops,0))one=t;
   else if(one&&!mong){
    if(phase!==home.stars130){phase=home.stars130;sets.fill(0)}
    sets[slot]+=served;
    while(sets[slot]>=12){
     sets[slot]-=12;
     HK.note520(home,{n:12,slot,cash:ticket*12,level:lv,tiers:up,trained:trained>=6,group:Math.floor(rand()*4),
      fast:binom(12,jitter(.63+.37*play,.22)),fine:binom(12,jitter(.58+.38*craft,.2)),good:binom(12,jitter(.72+.14*play,.19)),
      hand:binom(12,craft),taste:binom(12,jitter(.19+play*.25+craft*.21,.38))});
     if(HK.mark(shops,0)){if(home.stars130===3)mong=t;else two=t;break}
    }
   }
   elapsed+=60;
   if(elapsed>=duration){elapsed-=duration+5+Math.min(25,queue.length*6);slot=(slot+1)%4}
  }
  const passive=(shops.length-1)*Math.min(125,Math.max(0,margin)*.034);
  const net=margin+passive;earned+=net;revenue+=gross;bills+=served;
  const gift=t<=30?Math.min(470,180+served*49):t<=60?265:0;
  awards+=gift;cash+=net+gift;
  w.service=Math.min(O.maxXP,w.service+5*served+2*portions);w.extra=Math.min(O.maxXP,w.extra+served*(3+Math.floor(9*play+craft*10)));
  if(t<=12)w.study+=58;
  lv=O.info(w).lv;unit=levelData[lv].unit;
  if(lv>=48&&!unlock48)unlock48=t;
  while(opened<items.length&&items[opened].lv<=lv)opened++;
  const trading=!freeze||t<=180;
  if(trading&&!there&&one&&!b&&shops.length<5&&t%5===0){
   home.till=cash;
   const x=HK.quote(shops,cash,HK.season[shops.length]);
   if(x.ready&&cash>=x.fee+x.reserve+1500){
    if(x.fee){pay(t,x.fee);fees+=x.fee}
    locked+=x.reserve;cash-=x.reserve;b=make(x.district);shops.push(b);first||=t;
   }else if(x.permitted)starTime=x.fee+x.reserve+1500
  }
  // Only buy at headquarters. Availability gaps include the final tail and
  // are reported separately from intervals between completed purchases.
  reserve=Math.max(Math.min(5000,300+lv*15),starTime);
  if(b)starTime=0;
  if(trading&&!there&&t>=3){
   const attempts=1+binom(2,[.09,.26,.69,.65,.92][ix]);
   let purchased=false;
   for(let k=0;k<attempts;k++){
    if(!shop(t))break;
    purchased=true
   }
   if(!purchased&&cheapest>cash-reserve){
    wait++;if(wait>longestWait){longestWait=wait;peakWaitStart=t-wait+1}
    if(!Number.isFinite(cheapest)&&!exhausted)exhausted=t
   }else wait=0
  }else wait=0;
  if(!complete&&mong&&shops.length===5&&shops.every(s=>s.stars130===3))complete=t;
  if(t>=180){
   peak=Math.max(peak,cash/unit);
   if(cash>=10*unit){overTen++;sticky++;overTenRun=Math.max(overTenRun,sticky);if(sticky===30&&!firstOverTen)firstOverTen=t-29}
   else sticky=0
  }
  if(freeze&&![180,720,2880].includes(t))continue;
  if([10,30,60,180,720,1440,2880].includes(t)){
   const [openCost,allCost,remaining]=budget(),jar=levelData[lv].jarRates[rateLevel][capLevel];
   const snap={lv,bills,sales:Math.round(revenue),net:Math.round(earned),promos:manual,paidFlyer:converted,auto:robot,taps,
    lost,arrivals:door,buys:purchases,skuLevels:buys,skus:opened,mainDishes:dishes,tiers:up,staff,staffLevels:grades,topStaff:trained,seats,
    maxGap:Math.max(gap,t-last),homeGap:Math.max(localGap,homeClock-lastLocal),noBuyAtHome:longestWait,wallet:Math.round(cash),walletUnits:round(cash/unit),
    jarUnits:round(jar.capacity/unit),jarHours:jar.hours,remainingGoods:remaining,openCost,allCost,spend:spent,stars:shops.reduce((a,b)=>a+b.stars130,0)};
   for(const [k,v] of Object.entries(snap))result[k+t]=v
  }
 }
 assert.equal(door,bills-branchBills+lost+queue.length);
 assert(manual>=converted&&Math.abs(500+earned+awards-cash-locked-spent)<.01);
 return {...result,firstStar:one,secondStar:two,branchMin:first,mongMin:mong,seasonMin:complete,lv48Min:unlock48,branches:shops.length-1,
  firstBuy,branchService:branchMin,branchGross:Math.round(branchGross),locked,fees,awards,finalLv:lv,allBuys:purchases,
  maxGapMin:Math.max(gap,2880-last),homeGapEndMin:(homeClock-lastLocal>localGap?2880:maxWaitStart),budgetGapStartMin:peakWaitStart,trailingMin:2880-last,peakUnitsAfter3h:round(peak),remainingUnits:round(cash/unit),lossPct:round(lost*100/door),
  tenUnitMin:overTen,first30minOverTen:firstOverTen,tenUnitRun:overTenRun,noEligibleMin:exhausted}
}
const results=[];
for(let n=offset;n<offset+N;n++)for(let i=0;i<5;i++){
 const row=route(i,680010+n),shadow=route(i,680010+n,true);
 // Paired sensitivity: from identical 3 h state continue operations but decline
 // all further purchases, employee upgrades or new leases. No offline rewards.
 assert.equal(shadow.wallet180,row.wallet180);assert.equal(shadow.spend180,row.spend180);assert.equal(shadow.bills180,row.bills180);
 assert.equal(shadow.spend2880,row.spend180);
 for(const t of [720,2880]){
   row['holdWallet'+t]=shadow['wallet'+t];
   row['holdWalletUnits'+t]=shadow['walletUnits'+t];
   row['holdNet'+t]=shadow['net'+t];
   row['holdLv'+t]=shadow['lv'+t];
   row['holdCoverage'+t]=round(100*shadow['wallet'+t]/row.allCost180);
   row['holdOpenCoverage'+t]=round(100*shadow['wallet'+t]/row.openCost180)
 }
 if(i===4&&n%25===0)console.timeLog('sim','seed offset',n);
 for(const [k,v] of Object.entries(row))assert(typeof v==='string'||Number.isFinite(v),k);
 results.push(row)
}
fs.writeFileSync(out,[Object.keys(results[0]).join(','),...results.map(r=>Object.values(r).join(','))].join('\n')+'\n');
console.log('seed range',offset,offset+N-1,'routes',results.length);
console.timeEnd('sim');
