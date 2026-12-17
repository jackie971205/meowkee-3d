/* Standalone game rules. Every shop is a serializable record. No DOM or Three.js. */
// Dispatch is a per-shop timeline. A stop belongs to an order from door to delivery.
// Only the active shop advances its orders; no timers or callbacks survive a shop change.
const courier62=(()=>{
 const walkIn=2.1, take=1.3, walkOut=2.25, lead=1.4;
 const seconds=(n,speed)=>(3.4+2.1*n)/speed;
 const make=(n,speed,level)=>{
   const desks=Math.max(1,Math.ceil(n/2)),dispatchers=Math.floor(n/2),pack=seconds(2,speed);
   return {desks,dispatchers,pack,fleet:2+dispatchers,max:Math.min(9,3+n+level),perMin:60*desks/pack,speed}
 };
 function capacity(spec,far,prep,detour){
   const portions=1.58+1.42*far,sec=seconds(portions,spec.speed);
   const street=8+9*far+(detour?0:.24*(4+4*far));
   const trip=street+walkIn+take+walkOut;
   return {pack:60*spec.desks/sec,ride:60*spec.fleet/trip,work:60*spec.max/(trip+sec-lead+prep*1.45)}
 }
 const roll=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));
 function route(b,dt){
   const r=b.road62??={jam:false,left:roll(50,75)};
   if((r.left-=dt)<=0){r.jam=!r.jam;r.left+=r.jam?roll(16,24):roll(46,78)}
   return r
 }
 function plan(a){
   a.base62=a.ride=a.far?roll(14,20):roll(6,10);
   a.limit=a.far?66:46
 }
 function valid(b){
   const slots=new Set(),desks=new Set(),bays=new Set(),ids=new Set();
   const takeSlot=(set,i,n)=>{if(!Number.isInteger(i)||i<0||i>=n||set.has(i))throw Error('Invalid dispatch slot');set.add(i)};
   const sane=n=>Number.isFinite(n)&&n>=0;
   if(b.recent62!=null&&(!Array.isArray(b.recent62)||b.recent62.length>20||b.recent62.some(t=>!t||![t.delay,t.curb,t.extra].every(sane))))throw Error('Invalid dispatch record');
   if(b.road62&&(!sane(b.road62.left)||b.road62.left>80||typeof b.road62.jam!=='boolean'))throw Error('Invalid traffic');
   for(const a of b.orders){
     takeSlot(ids,a.id-1,b.seq);
     if((a.queue62!=null&&!sane(a.queue62))||(a.curb62!=null&&!sane(a.curb62))||
        (a.speed62!=null&&(!sane(a.speed62)||a.speed62<1||a.speed62>20))||
        a.legacy62&&a.base62!=null||a.surcharge62!=null&&a.surcharge62!==(a.traffic62==='bypass'?(a.far?6:3):0))throw Error('Invalid dispatch fee');
     if(a.base62!=null&&(a.ride!==a.base62+(a.traffic62==='jam'?(a.far?8:4):0)||
       a.state==='ride'&&(!['clear','jam','bypass'].includes(a.traffic62)||a.surcharge62==null)||
       a.state!=='ride'&&(a.surcharge62!=null||a.traffic62!=null)))throw Error('Invalid dispatch trip');
     if(a.base62!=null&&(!Number.isInteger(a.base62)||a.base62<(a.far?14:6)||a.base62>(a.far?20:10)))throw Error('Invalid journey');
     if(a.packer62!=null){
       takeSlot(desks,a.packer62,4);if(a.state!=='pack')throw Error('Invalid packer')
     }
     if(a.bay62!=null){
       takeSlot(bays,a.bay62,9);if(a.state!=='ready')throw Error('Invalid pickup')
     }
     const r=a.rider62;
     if(r&&!['in','wait','take','out','road'].includes(r.phase))throw Error('Invalid pickup phase');
     if(a.state==='ready'&&a.bay62==null&&r?.phase!=='out'||!r&&a.base62!=null&&a.state==='ride')throw Error('Missing dispatch');
     if(!r)continue;
     takeSlot(slots,r.slot,6);
     if(!sane(r.left)||!sane(r.total)||r.left>r.total+.0001||r.total>60||
        !({in:['pack','ready'],wait:['pack','ready'],take:['ready'],out:['ready'],road:['ride']}[r.phase]?.includes?.(a.state))||
        a.bay62!=null&&r.slot!==a.bay62||a.state==='ride'&&Math.abs(a.remain-r.left)>.0001)throw Error('Invalid rider')
   }
 }
 const phase=(slot,phase,total)=>({slot,phase,total,left:total});
 const free=(orders,n,prop)=>{let slot=0;while(slot<n&&orders.some(a=>prop==='slot'?a.rider62?.slot===slot:a[prop]===slot))slot++;return slot<n?slot:-1};
 function onTable(a,orders){
   a.state='ready';a.remain=0;delete a.packer62;
   a.bay62=a.rider62?.slot??free(orders,9,'bay62')
 }
 function call(a,orders,slot){
   // Reserve the matching numbered counter. Move an unclaimed parcel to the next spare spot.
   delete a.bay62;
   const other=orders.find(u=>u.bay62===slot);
   if(other)other.bay62=free(orders,9,'bay62');
   a.rider62=phase(slot,'in',walkIn);
   if(a.state==='ready')a.bay62=slot
 }
 function putAway(a,orders){
   // A rider has reserved this spot but the parcel is not ready yet.
   const taken=j=>orders.some(u=>u!==a&&(u.bay62===j||u.rider62?.slot===j));
   if(taken(a.bay62)){let j=0;while(taken(j))j++;a.bay62=j}
 }
 function restore(s){
   if(s.mode60!=='ship')return;
   const orders=s.ship60?.orders||[];
   for(const a of orders)if(a.base62==null){
     a.legacy62=true;
     if(a.state==='ride'&&!a.rider62){
       const slot=free(orders,6,'slot');
       a.rider62=phase(slot,'road',a.ride);a.rider62.left=a.remain
     }
   }
 }
 function depart(s,b,a,r){
   const jam=b.road62.jam&&!a.legacy62;
   a.traffic62=jam?(s.detour62?'bypass':'jam'):'clear';
   a.surcharge62=jam&&s.detour62?(a.far?6:3):0;
   a.ride=(a.base62??a.ride)+(jam&&!s.detour62?(a.far?8:4):0);
   a.state='ride';a.remain=a.ride;a.rider62=phase(r.slot,'road',a.ride)
 }
 function step(s,b,dt,spec,settle){
   const orders=b.orders;
   route(b,dt);
   for(const a of orders){
     a.age+=dt;
     if(a.state==='cook'&&a.lines.every(p=>p.done)){
       a.state='pack';a.remain=seconds(a.lines.length,spec.speed);a.speed62=spec.speed
     }
     if(a.state!=='pack')continue;
     if(a.packer62!=null&&a.packer62>=spec.desks)delete a.packer62;
     if(a.remain>0){
       if(a.packer62==null){
         const position=free(orders,spec.desks,'packer62');
         if(position<0){a.queue62=(a.queue62||0)+dt;continue}
         a.packer62=position
       }
       a.remain=a.remain*(a.speed62||spec.speed)/spec.speed-dt;
       a.speed62=spec.speed;
     }
     if(a.remain<=1e-7){onTable(a,orders);putAway(a,orders)}
   }
   for(const a of orders.slice()){
     const r=a.rider62;if(!r)continue;
     r.left=Math.max(0,r.left-dt);
     if(r.phase==='road'){
       a.remain=r.left;
       if(r.left<=1e-7){orders.splice(orders.indexOf(a),1);settle(s,b,a)}
     }else if(r.left<=1e-7){
       if(r.phase==='in'||r.phase==='wait'){
         if(a.state==='ready')a.rider62=phase(r.slot,'take',take);
         else if(r.phase!=='wait')a.rider62=phase(r.slot,'wait',0)
       }else if(r.phase==='take'){
         delete a.bay62;a.rider62=phase(r.slot,'out',walkOut)
       }else if(r.phase==='out')depart(s,b,a,r)
     }
   }
   for(const stage of ['ready','pack']){
     for(const a of orders){
       if(a.rider62||a.state!==stage||stage==='pack'&&(a.packer62==null||a.remain>(a.id%4===0?2.9:lead)))continue;
       const slot=free(orders,spec.fleet,'slot');
       if(slot>=0){call(a,orders,slot);for(const u of orders)if(u.bay62!=null&&!u.rider62)putAway(u,orders)}
       else if(stage==='ready')a.curb62=(a.curb62||0)+dt
     }
   }
 }
 return {make,seconds,capacity,plan,restore,step,valid}
})();

const MKRules = (() => {
 // The next district always measures the most recently opened restaurant.
 const sites=['旺角','中環','尖沙咀','沙田','元朗','荃灣','將軍澳','銅鑼灣','西貢','海港城'].map((area,i)=>({
   area,name:area+(i?'分店':'總店'),rent:.02+i*.005,price:[650000,1200000,2000000,3200000,5000000,8000000,12000000,16000000,22000000,28000000][i]
 }));
 // [opening cost, cash left, counters, personally served sales, assigned chefs]
 const curve=[null,[30000,5000,3,10000,2],[75000,5000,4,16000,3],[130000,5000,4,22000,3],[220000,5000,4,26000,3],[360000,5000,5,30000,4],[530000,5000,5,40000,4],[780000,5000,6,50000,5],[1100000,5000,6,60000,5],[1550000,5000,7,70000,6]];
const upgrades=[
  {name:'冷藏設備',desc:'食材成本率減 1.5 個百分點',prices:[1800,9600,48000,210000]},
  {name:'出餐通道',desc:'樓面基本步速加 6%',prices:[2600,14500,72000,320000]},
  {name:'店面翻新',desc:'每份餐品基本售價加 2%',prices:[3500,17000,88000,390000]}
 ];
 const hours=4,away=.02,limit=3600*hours,refill=12;
 function rest(budget,seconds){
   const usable=seconds>=60?Math.min(limit,budget,seconds):0;
   return {balance:budget-usable,seconds:usable*away};
 }
 const clone=o=>JSON.parse(JSON.stringify(o));
 const valid=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=1e12;
 const fresh=()=>({expansionFund:0,branchFund:0,fit:[0,0,0],invested:0,
   activeSales:0,activeRent:0,activeFood:0,managedSales:0,managedPay:0,managedRent:0,managedFood:0,
   dueTime:0,fractions:{},scene:[],profile:null,raw:null});
 function costs(i,count,fit,owned){
   // Turnover rent. Empty seats and closed shifts cost nothing.
   return {rent:owned?0:sites[i].rent,food:.08+Math.min(7,Math.max(0,count-3))*.01-.015*(fit?.[0]||0)};
 }
 function quote(shops,cash){
  const n=shops.length,s=shops[n-1];
  if(n>=sites.length)return {complete:true,ready:false,fee:0,reserve:0,remaining:0,deposited:0};
  const [fee,reserve,stalls,sales,chefs]=curve[n],from=sites[n-1],to=sites[n];
  const count=s.raw.stations.filter((r,k)=>r.unlocked&&!s.paused?.includes(k)).length,staff=s.profile.lines.filter(l=>!l.paused).length;
  const deposited=s.branchFund||0,remaining=fee-deposited;
  const ready=(n===1||!!s.certified)&&!shops.some(x=>x.closed)&&(n>1||count>=stalls&&staff>=chefs)&&s.activeSales>=sales&&cash>=remaining+reserve;
  return {index:n,from:from.name,to:to.name,stalls,sales,chefs,staff,fee,reserve,deposited,remaining,count,earned:s.activeSales,ready};
 }
 // A non-staffed counter has no proprietor when the player is in another store.
 // With no profitable shift available the shop rests, never borrowing from the group.
 function forecast(profile){
if(profile?.closed)return {net:0,gross:0,pay:0,rent:0,food:0,lines:[],reason:'已結業'};
const fixed=profile?.fixed||0;if(fixed&&!profile.lines?.length)return {net:-fixed-(profile.floor||0),gross:0,pay:profile.floor||0,rent:fixed,food:0,lines:[],reason:'冇廚師，仍要交租'};
   if(!profile?.lines?.length)return {net:0,gross:0,pay:0,rent:0,food:0,lines:[],reason:'未有廚師當值'};if(profile.lines.some(l=>l.paused))profile={...profile,floor:profile.floor+profile.lines.reduce((n,l)=>n+(l.paused?l.wage:0),0),lines:profile.lines.filter(l=>!l.paused)};if(!profile.lines.length)return {net:profile.branch?-fixed-profile.floor:0,gross:0,pay:profile.floor,rent:fixed,food:0,lines:[],reason:'冇在售當值檔口'};
   const {lines,seats,servers,arrivals,floor}=profile;
   const weight=lines.reduce((s,r)=>s+r.weight,0);
   // An unattended counter loses its demand. Never redirect all diners to the most expensive counter.
   const market=Math.max(weight,profile.marketWeight||0);
   // Managed shops use an averaged service model, never advance live, unpaid tickets.
   const party=profile.dining?.items??(lines.length===1?2:lines.length===2?2.6:lines.length<=4?2.75:3.35);
   // Prepped items can wait for a server. Estimate the three separate queues.
   const variety=Math.min(1,Math.max(0,lines.length-3)/9);
   // Waiters can take two different dishes for one table on a single trip.
   const service=servers*60/(lines.length===1?11.6:8.7)*(profile.walk||1)*(1+.26*variety);
   const kitchen=Math.min(...lines.map(l=>market*l.capacity/l.weight));
   const room=profile.dining;
   const ship=profile.mode60==='ship',far=ship&&profile.service60===1,mixed=profile.mode60==='house'&&profile.service60===1;
   const road=ship?courier62.capacity(courier62.make(servers,profile.walk||1,profile.expand62||0),far?.74:0,lines.reduce((n,l)=>n+l.seconds,0)/lines.length,profile.detour62):null;
   const volume=ship?Math.min(arrivals*(far?1.45:1.28),Math.min(road.pack,road.ride,road.work)*(far?2.63:1.58),lines.reduce((n,l)=>n+l.capacity,0)*.9):Math.min(arrivals*(room?.fit??1)*party,seats*60/((room?.cycle??47)-10*variety)*party,service,kitchen);
   const efficiency=ship?.91:mixed?1.21:profile.mode60==='fine'?.98:1.08+.04*variety;
   const flow=lines.map(l=>({...l,units:volume*l.weight/market*efficiency}));
   const combo=lines.length>1?1.055:1;
   let gross=flow.reduce((s,l)=>s+l.units*l.unit,0)*(ship?(far?1.115:1.12):combo);
   let freight=ship?flow.reduce((n,l)=>n+l.units,0)*(far?8.15:6.15):0;
   if(ship&&profile.detour62)freight+=flow.reduce((n,l)=>n+l.units,0)*.46;
   const calibration=profile.history61,margin=gross*(1-(profile.food||0))-freight;
   let samples=0;
   if(Number.isInteger(calibration?.n)&&calibration.n>=3&&calibration.n<=12&&Number.isFinite(calibration.margin)&&margin>0){
     samples=calibration.n;
     const trust=Math.min(.86,.14*(samples-1));
     const correction=1+trust*(Math.max(.56,Math.min(1.55,calibration.margin/margin))-1);
     gross*=correction;freight*=correction;
     for(const l of flow)l.units*=correction
   }
   const pay=lines.reduce((s,l)=>s+l.wage,floor)+gross*(profile.management||0);
   const rent=fixed+gross*(profile.rent||0),food=gross*(profile.food||0)+freight;
   const net=gross-pay-rent-food;
   return {net:profile.branch?net:Math.max(0,net),gross,pay,rent,food,samples,lines:flow,reason:net<=0&&profile.branch?"代管蝕錢":net<=0?'預計唔夠出糧，暫停代管':''};
 }
 function run(shop,team,seconds){
   if(!(seconds>0)||!shop.profile)return 0;
   const f=forecast(shop.profile);
   if(!f.net||shop.closed)return 0;
   const min=seconds/60;
   for(const r of f.lines){
     const chef=team.people.find(p=>p.id===r.cat&&p.post===r.key&&p.site===shop.raw.P.city);
     if(!chef)throw Error('Roster mismatch');
     const count=(shop.fractions[r.key]||0)+r.units*min;
     const done=Math.floor(count+1e-9);
     shop.fractions[r.key]=Math.max(0,count-done);
     const stall=shop.raw.stations.find(s=>s.id===r.key);
     stall.sold=Math.min(1e7,stall.sold+done);chef.xp=Math.min(1e8,chef.xp+done);
     team.tickets=Math.min(99,team.tickets+Math.floor((team.total+done)/100)-Math.floor(team.total/100));
     team.total=Math.min(1e9,team.total+done);
   }
   shop.managedRent=(shop.managedRent||0)+f.rent*min;shop.managedFood=(shop.managedFood||0)+f.food*min;
   shop.managedPay+=f.pay*min;shop.managedSales+=f.gross*min;
   shop.raw.P.wagePaid+=f.pay*min;shop.raw.P.runEarn+=f.gross*min;
   return f.net*min;
 }
 function hash(a){let n=2166136261;for(let i=0;i<a.length;i++)n=Math.imul(n^a.charCodeAt(i),16777619);return (n>>>0).toString(16)}
 function pack(state){const body=JSON.stringify(state);return JSON.stringify({v:1,sum:hash(body),body})}
 function validate(x){
   if(x?.schema!==4||(!Number.isSafeInteger(x.time)||x.time<0)||!valid(x.cash)||x.cash>1e12||!Number.isSafeInteger(x.rev)||!Array.isArray(x.shops)||
      x.shops.length<1||x.shops.length>sites.length||!Number.isInteger(x.current)||!x.shops[x.current]||!Array.isArray(x.team?.people))throw Error('Bad group');
   if(!valid(x.hq??0))throw Error('Bad treasury');if(!valid(x.rest??limit)||(x.rest??limit)>limit)throw Error('Bad offline allowance');
   const ids=new Set(),posts=new Set();
   for(const p of x.team.people){
     if(!Number.isInteger(p.id)||p.id<0||p.id>=180||ids.has(p.id)||!valid(p.xp)||!Number.isInteger(p.rank)||p.rank<0||p.rank>4)throw Error('Bad ID');
     if(!Number.isInteger(p.craft??0)||(p.craft??0)<0||(p.craft??0)>3||((p.craft||0)>0&&(p.rank!==4||!['taste','pace'].includes(p.focus))))throw Error('Bad craft');
     ids.add(p.id);
     const k=p.site+'/'+p.post;
     if(p.post&&(!Number.isInteger(p.site)||!x.shops[p.site]?.raw?.stations.some(s=>s.unlocked&&s.id===p.post)||posts.has(k)))throw Error('Duplicate assignment');
     posts.add(k);
   }
   for(const [i,s] of x.shops.entries()){
     if(!valid(s?.till??0)||![0,1,2].includes(s?.shopType??0)||![0,1,2].includes(s?.tariff??1)||![0,1,2].includes(s?.grade??1)||![s?.loan??0,s?.grace??0,s?.profile?.fixed??0,s?.arrears??0].every(valid)||s?.closed&&(i===0||x.current===i))throw Error('Bad local finances');if(s.mode60!=null&&!['house','ship','fine'].includes(s.mode60)||s.pending60!=null&&!['house','ship','fine'].includes(s.pending60)||s.service60!=null&&![0,1].includes(s.service60))throw Error('Bad route');
 if(s.ship60){const b=s.ship60;if(!Array.isArray(b.orders)||b.orders.length>12||![b.seq,b.completed,b.late,b.lost].every(valid)||!Number.isFinite(b.next))throw Error('Bad dispatch');
 for(const a of b.orders)if(a.mult61!=null&&![1.16,1.17,1.19,1.26].includes(a.mult61)||!['cook','pack','ready','ride'].includes(a.state)||![a.id,a.limit,a.ride,a.age,a.price,a.fee,a.food].every(valid)||a.state!=='cook'&&!Number.isFinite(a.remain)||!Array.isArray(a.lines)||!a.lines.length||a.lines.length>3||a.lines.some((p,j)=>p.pos!==j||!Number.isInteger(p.idx)||!s.raw.stations[p.idx]?.unlocked||!valid(p.base)))throw Error('Bad order');courier62.valid(b)}
 if(!s?.raw||s.raw.v!==3||s.raw.P.city!==i||![14,17].includes(s.raw.stations?.length)||
       ![s.activeSales,s.managedSales,s.managedPay,s.dueTime].every(valid)||!Array.isArray(s.scene)||s.scene.length>120||
       !s.profile||!Array.isArray(s.profile.lines)||s.profile.lines.length>s.raw.stations.length||
       ![s.profile.seats,s.profile.arrivals,s.profile.servers,s.profile.floor].every(valid))throw Error('Bad shop');
     if(!Array.isArray(s.raw.stations)||s.raw.stations.some((r,index)=>r.id!=='milktea coffee pinebun eggtart noodle cartnoodle siumei porkchop dessert redbean frenchtoast satay wonton curry mango grape jasmine'.split(' ')[index]))throw Error('Bad station ID');
     if(s.freehold!=null&&typeof s.freehold!=='boolean')throw Error('Bad property state');
     if(s.fit!=null&&(!Array.isArray(s.fit)||s.fit.length!==3||s.fit.some(z=>!Number.isInteger(z)||z<0||z>4)))throw Error('Bad shop upgrade');
     if(![s.activeFood??0,s.activeRent??0,s.managedFood??0,s.managedRent??0,s.invested??0,s.profile.food??0,s.profile.rent??0].every(valid))throw Error('Bad expense');
     const fund=s.expansionFund??0,branch=s.branchFund??0;
     if(![fund,branch].every(n=>Number.isSafeInteger(n)&&n>=0)||branch>(i===x.shops.length-1&&curve[x.shops.length]?curve[x.shops.length][0]:0)||fund>([800,3500,10000,24000,60000,180000,500000][s.raw.expansionLv]||0))throw Error('Invalid savings');
     const plan=s.profile.dining;
     if(plan&&(!valid(plan.items)||plan.items>21||!valid(plan.fit)||plan.fit>1||!valid(plan.cycle)||plan.cycle<25))throw Error('Bad layout summary');
     if(!valid(s.dayClock??0)||!valid(s.retry??0)||s.door!=null&&(!Array.isArray(s.door)||s.door.length>12||s.door.some(o=>!Number.isInteger(o.n)||o.n<1||o.n>8||!valid(o.ttl)||o.ttl>90||typeof o.share!=='boolean')))throw Error('Bad arrivals');
     const seen=new Set();
     for(const l of s.profile.lines){
       if(seen.has(l.key)||!x.team.people.some(p=>p.site===i&&p.id===l.cat&&p.post===l.key)||
         ![l.seconds,l.weight,l.capacity,l.unit,l.wage].every(valid)||!l.weight||!l.seconds)throw Error('Bad shift');
       seen.add(l.key)
     }
     if(!valid(s.profile.management??0)||(s.profile.management??0)>.02||!valid(s.profile.walk??1)||!valid(s.profile.marketWeight)||!valid(Math.abs(forecast(s.profile).net)))throw Error('Bad income');
   }
   return x;
 }
 
 function migrate519(x){
   const cap=[0,2000,14000,45000,180000,550000,1600000,4300000,9500000,18000000,0];
   const n=x?.shops?.length;
   if(!Array.isArray(x?.shops)||!n||n>10||!Number.isInteger(x.current)||!x.shops[x.current]||!valid(x.cash)||x.hq!=null)throw Error('Old story');
   const budget=n===1?x.cash:Math.min(x.cash,n*5000);
   const share=n===1?budget:Math.floor(budget*100/n)/100;
   let treasury=x.cash-budget;
   for(const [i,s] of x.shops.entries()){
     const held=s.branchFund??0;
     if(!Number.isSafeInteger(held)||held<0||held>(i===n-1?cap[n]:0)||s.till!=null||!s.profile)throw Error('Old accounts');
     treasury+=held;
     s.branchFund=0;
     s.till=i===x.current?budget-share*(n-1):share;
     s.shopType=!i||s.raw.expansionLv<=3?0:s.raw.expansionLv<=5?1:2;
     s.mode60='house';s.kit60=true;s.grace=i?120:0;s.legacyGrace60=!!i;
     s.profile.kitchen=0;
   }
   x.hq=treasury;x.cash=x.shops[x.current].till;
   return x;
 }
function unpack(code,old=false){const {v,sum,body}=JSON.parse(code);if(v!==1||hash(body)!==sum)throw Error('Damaged save');const data=JSON.parse(body);return validate(old?migrate519(data):data)}
 function readSlots(store,key,old=false){
   let best=null;
   for(let n=0;n<2;n++){try{const s=unpack(store.getItem(key+n),old);if(!best||s.rev>best.rev)best=s}catch{}}
   return best;
 }
 // Never combine the cash or revision numbers of two separate restaurants.
 function readStory(store,base){
   return readSlots(store,base+'story.')||readSlots(store,base+'guide.');
 }
 function writeSlot(store,key,s){
   const file=key+(s.rev%2),value=pack(validate(s));
   store.setItem(file,value);
   if(store.getItem(file)!==value)throw Error('Could not verify checkpoint');
   return value;
 }
 return {clone,sites,curve,upgrades,costs,limit,rest,refill,quote,forecast,run,fresh,hours,away,pack,unpack,validate,readSlots,readStory,writeSlot};
})();



function makeScene62(Se,I,W,J,ii,Ha,Si,ai,mkReleaseMesh,mkEdge,K,$e){
// Delivery set and ice room. Order state owns the handoff clock.
const routesArt60=(()=>{
const pine=0x115747,mint=0x228a72,saffron=0xf4aa3d,red=0xc64931,ivory=0xffefce,
 cocoa=0x523325,ink=0x25363e,paper=0xdba162,brass=0xdbac58,wine=0x76233a,plum=0x431d30;
const sub=(g,x=0,y=0,z=0)=>{const p=new Se;g.add(p);p.position.set(x,y,z);return p};
const box=(p,w,h,d,x,y,z,c,o)=>I(p,w,h,d,x,y,z,c,{cast:false,rough:.55,...o});
const disc=(p,r,h,x,y,z,c,o)=>W(p,r,h,x,y,z,c,{cast:false,rough:.52,...o});
const lamp=(p,x,y,z,c)=>J(p,.126,x,y,z,c,{sy:1.24,emissive:c,ei:.65,cast:false});
function paw(p,x,y,z,c){
 disc(p,.065,.012,x,y,z,c,{rx:Math.PI/2});
 for(let j=-1;j<=1;j++)disc(p,.027,.012,x+.068*j,y+.114-.035*Math.abs(j),z,c,{rx:Math.PI/2});
}
function parcel(p,x,y,z,color){
 const a=sub(p,x,y,z);
 box(a,.465,.443,.353,0,.222,0,paper);
 box(a,.467,.11,.36,0,.063,0,color);
 box(a,.48,.044,.375,0,.442,0,ivory);
 for(const side of [-1,1]){
  box(a,.027,.135,.035,.123*side,.51,0,cocoa);
  box(a,.056,.15,.373,.157*side,.383,0,color)
 }
 box(a,.27,.034,.033,0,.57,0,cocoa);
 paw(a,0,.216,.182,pine);return a
}
function sign(p,title,w,x,y,z){
 const tag=ai(title,w,w/4,'#0c5846','#fff4c9');
 tag.position.set(x,y,z);tag.rotation.x=-.34;p.add(tag)
}
// The first three spots are central in portrait. Further bays open side to side.
const spots=[-.62,.62,-1.86,1.86,-3.1,3.1,-2.48,0,2.48];
const hues=[red,mint,0x345e93,0xa23866,0x0e7996,0xcb5b21];
const mix=(a,b,x)=>a+(b-a)*x;
const unit=x=>Math.min(1,Math.max(0,x));
const ease=x=>(x=unit(x),x*x*(3-2*x));
function counter(g){
 const rig=sub(g);
 // Two brass rails, jade beadboard, a marble top, a row of matching trays.
 box(rig,7.38,.14,1.55,0,.154,0,cocoa);
 box(rig,7.47,.6,1.59,0,.5,0,pine);
 for(let n=-22;n<=22;n++)box(rig,.084,.51,.074,n*.163,.495,.795,mint);
 box(rig,7.55,.046,1.68,0,.23,0,brass);
 box(rig,7.65,.078,1.75,0,.808,0,brass);
 box(rig,7.72,.113,1.81,0,.9,0,ivory);
 sign(rig,'騎 手 取 餐',2.14,0,.516,.965);
 for(const side of [-1,1]){
  box(rig,.049,.54,.07,side*3.52,.51,.842,brass);
  for(let i=0;i<3;i++)box(rig,.12,.12,.055,side*(2.13+.27*i),.52,.865,ivory,{rz:Math.PI/4})
 }
 for(let i=0;i<6;i++){
  const x=spots[i];
  box(rig,1.073,.025,.652,x,.979,.504,hues[i]);
  box(rig,.974,.015,.555,x,.996,.497,0xffe6ad);
  box(rig,1.063,.054,.064,x,1.007,.81,hues[i]);
  // A small floor marker matching the rider's helmet.
  disc(rig,.41,.011,x,.081,1.69,hues[i]);
  disc(rig,.33,.012,x,.09,1.69,ivory)
 }
 box(rig,7.51,.012,.034,0,.969,.105,brass);
 for(let j=0;j<2;j++){
  const d=j?1:-1;
  for(let i=0;i<2;i++){
   const z=2.57+i*.47;
   for(const r of [-1,1])box(rig,.094,.011,.343,.56*d+.106*r,.082,z,mint,{ry:-r*d*.72});
  }
 }
 ii(rig);
 // Space at the wings is given to additional staff as the crew grows.
 const stock=sub(g);
 for(let j=0;j<4;j++){
  box(stock,.735,.079,.51,-3.31+.01*j,1.003+.094*j,-.38,j%2?red:pine);
  box(stock,.755,.029,.54,-3.31+.01*j,1.048+.094*j,-.38,ivory)
 }
 for(let i=0;i<2;i++){
  const x=3.13+i*.365;
  disc(stock,.147,.351,x,1.147,-.43,paper);
  disc(stock,.161,.046,x,1.338,-.43,pine);
  disc(stock,.031,.206,x,1.459,-.43,red,{rz:i?.16:-.17})
 }
 return ii(stock)
}
function scooterFrame(){
 const frame=new Se();
  // The wheels lie in the local YZ plane, pointing towards the exit.
 for(const sign of [-1,1]){
  const z=sign*.562;
  disc(frame,.254,.162,0,.253,z,ink,{rz:Math.PI/2});
  disc(frame,.169,.17,0,.253,z,ivory,{rz:Math.PI/2});
  disc(frame,.091,.196,0,.253,z,brass,{rz:Math.PI/2});
  box(frame,.72,.16,.54,0,.56,z,red)
 }
 box(frame,.586,.132,1,0,.33,0,pine);
 box(frame,.72,.38,.915,0,.6,-.246,red);
 box(frame,.69,.113,.69,0,.842,-.122,ink);
 box(frame,.71,.18,.67,0,.838,-.716,pine);
 box(frame,.75,.611,.67,0,1.197,-.716,saffron);
 box(frame,.78,.087,.711,0,1.53,-.716,pine);
 box(frame,.623,.6,.19,0,.735,.55,red,{rx:-.2});
 box(frame,.14,.6,.122,0,1.05,.458,ink,{rx:-.24});
 box(frame,.95,.083,.1,0,1.292,.4,ink);
 disc(frame,.183,.164,0,1.26,.488,red,{rx:Math.PI/2});
 disc(frame,.138,.04,0,1.26,.59,ivory,{rx:Math.PI/2,emissive:ivory,ei:.5});
 for(const d of [-1,1])J(frame,.065,.34*d,1.26,.5,saffron);
 ii(frame);

 return frame
}
// Clone the skeleton while sharing its static geometries, face texture and materials.
function twin(cat){
 const copy={...cat},group=cat.group.clone(),refs=new Map();
 function pair(a,b){refs.set(a,b);for(let i=0;i<a.children.length;i++)pair(a.children[i],b.children[i])}
 pair(cat.group,group);
 for(const k in cat)if(refs.has(cat[k]))copy[k]=refs.get(cat[k]);
 return copy
}
function bench(g,n){
 const cat=twin($e[n].char),desk=sub(g),deskHand=n%2===0;
 g.add(cat.group);cat.group.visible=true;
 desk.position.set(0,.965,-.57);
 if(deskHand){
  box(desk,.72,.018,.5,0,.017,0,mint);
  box(desk,.49,.07,.36,0,.06,0,ivory);
  box(desk,.141,.011,.374,0,.101,0,red)
 }else{
  box(desk,.49,.054,.32,0,.034,0,cocoa);
  box(desk,.55,.363,.076,0,.203,-.01,ink,{rx:-.19});
  box(desk,.301,.069,.015,0,.239,.023,brass,{rx:-.19})
 }
 ii(desk);
 return {cat,desk}
}
function dispatch(){
 const g=new Se,stock=counter(g);
 const bags=spots.map((x,i)=>{
  const p=parcel(g,0,0,0,hues[i%6]);
  box(p,.21,.106,.02,0,.357,.193,ivory);
  box(p,.154,.022,.02,0,.36,.21,cocoa);
  ii(p);p.scale.setScalar(1.16);p.visible=false;return p
 });
 const origins=[Ha({fur:0xffebc8,spot:true,outfit:red,apron:ivory,tail:false}),
  Ha({fur:0xf2a659,stripes:true,outfit:pine,apron:ivory,tail:false})];
 const frame=scooterFrame();
 return {g,stock,bags,team:[],riders:[],frame,origins}
}
function newRider(d,i){
 const cat=twin(d.origins[i%2]),c=hues[i],helmet=sub(cat.head),caseBox=sub(cat.body);
 cat.phase=i*1.72;
 // Reflective courier helmet and insulated carrier, legible from both directions.
 J(helmet,.734,0,.244,-.043,saffron,{sy:.8,cast:false});
 disc(helmet,.74,.12,0,.275,-.04,c);
 box(helmet,.86,.072,.335,0,.235,.576,c);
 box(helmet,.34,.116,.032,0,.272,-.774,ivory);
 ii(helmet);
 box(caseBox,.891,.8,.5,0,.724,-.577,c);
 box(caseBox,.918,.114,.526,0,1.098,-.579,saffron);
 box(caseBox,.919,.089,.528,0,.429,-.58,ivory);
 paw(caseBox,0,.734,-.834,ivory);
 ii(caseBox);d.g.add(cat.group);
 const scooter=sub(d.g);scooter.add(d.frame.clone());scooter.scale.setScalar(.84);
 return {cat,scooter}
}
function crew(d,orders){
 const count=$e.length,size=count>6?.598:count>4?.68:.77,pitch=Math.min(1.42,7.63/count);
 d.stock.visible=count<=4;
 while(d.team.length<count)d.team.push(bench(d.g,d.team.length));
 for(let i=0;i<d.team.length;i++){
  const {cat,desk}=d.team[i];
  cat.group.visible=desk.visible=i<count;
  if(i>=count)continue;
  const x=(i-(count-1)/2)*pitch;
  desk.position.x=x;cat.group.position.set(x,.96-size*.91,-1.21);
  cat.group.scale.setScalar(size);
  const packing=i%2===0;
  const working=orders.some(a=>packing?a.state==='pack'&&a.packer62===i/2:a.rider62?.slot%Math.max(1,count>>1)===(i>>1)&&a.rider62.phase!=='road');
  Si(cat,clock,working?'cook':'idle');
  if(working){
   cat.head.position.y=1.62;cat.head.rotation.y=.06*Math.sin(clock*3);
   cat.head.rotation.x=.17+Math.sin(clock*7)*.048;
   if(!packing)cat.armR.rotation.x=-2.1+.25*Math.sin(5*clock)
  }
 }
}
// Stagger riders approaching together without delaying the order. Each one keeps
// the same place from the door through the turn onto the street.
const paths=new WeakMap(),transfer=new WeakMap();
function path(a,orders,phase){
 let p=paths.get(a);if(p)return p;
 const r=a.rider62,enter=phase==='in';
 let ahead=0;
 for(const u of orders){
  const b=u.rider62;
  if(a===u||!b)continue;
  if(enter&&b.phase==='in'||!enter&&b.phase==='out'){
   const gap=r.left-b.left;
   if(gap<.73&&(gap>0||gap===0&&u.id<a.id))ahead++
  }
 }
 p={rank:Math.min(ahead,2)};paths.set(a,p);return p
}
function courier(d,a,orders){
 const r=a.rider62;if(!r||r.slot<0||r.slot>=6)return;
 const i=r.slot,phase=r.phase,bay=spots[i],progress=unit(1-r.left/Math.max(.001,r.total));
 const road=phase==='road',elapsed=r.total-r.left;
 if(road&&(a.legacy62||elapsed>=2.4))return;
 const {cat,scooter}=d.riders[i]??=newRider(d,i);
 const {rank}=path(a,orders,phase);
 const rail=mkEdge()+.46,gate=rail+1.56,stand=1.66,parkX=1.39+1.21*rank,parkZ=rail+2.96-.271*rank;
 const pickup=phase==='take',incoming=phase==='in',out=phase==='out';
 let x=bay,z=stand,y=.103,yaw=Math.PI,walk=incoming||out,seat=0;
 scooter.visible=out||road;
 if(incoming){
  // Keep left through the gate, fan out only once clear of the posts.
  z=mix(rail+1.98,stand,progress)+1.16*rank*(1-ease((progress-.54)/.46));
  const t=unit((rail-.48-z)/(rail-.48-stand));
  x=mix(-.52,bay,ease(t));
  yaw=Math.PI-Math.atan((bay+.52)*6*t*(1-t)/(rail-.48-stand))
 }else if(out||road){
  // Leave using the opposite half of the gate and board the waiting scooter.
  const t=road?1:progress,lag=.096*rank,exit=unit((t-.084-lag)/(.828-lag));
  z=mix(stand,parkZ,exit);
  const lane=unit((z-stand)/(rail-.47-stand)),turn=ease((z-gate)/(parkZ-gate));
  x=mix(bay,.52,ease(lane))+(parkX-.52)*turn;
  const heading=Math.atan((.52-bay)*6*lane*(1-lane)/(rail-.47-stand));
  yaw=mix(Math.PI,heading,ease(t/.121))+.94*turn;
  seat=ease((t-.828)/.172);y+=.706*seat;
  if(road){
   const travel=elapsed*elapsed*2.33;
   x+=travel*.86;z+=travel*.51;
   yaw=.94+.09*ease(elapsed)
  }
  scooter.position.set(road?x:parkX,.103,road?z:parkZ);
  scooter.rotation.y=road?yaw:.94;
  if(seat>.5)walk=false
 }
 const actor=cat.group;actor.visible=true;actor.position.set(x,y,z);actor.rotation.y=yaw;actor.scale.setScalar(.673-seat*.136);
 actor.children.forEach(o=>{if(o.isMesh&&o.material.transparent)o.visible=seat<.5});
 Si(cat,clock,walk?'walk':seat>.5?'sit':'idle',1.28);
 if(walk||seat>.5)cat.head.rotation.x=0;
 if(seat>.5){
  cat.body.rotation.set(.12,0,0);cat.armL.rotation.x=cat.armR.rotation.x=-1.42
 }
 if(pickup){
  const lean=Math.sin(progress*Math.PI);
  cat.head.rotation.x=.255*lean;cat.body.rotation.x=.215*lean;
  cat.armL.rotation.x=-1.31*lean;
  cat.armR.rotation.x=-2.04*ease(progress/.45)
 }
 const bag=d.bags[i];
 if(pickup&&progress>=.5||out&&seat<1){
  // The same parcel rises from its tray, swings in the rider's paw, then goes into the carrier.
  const grab=pickup?ease((progress-.5)/.5):1;
  const swing=walk?.058*Math.sin(clock*11+cat.phase):0;
  const side=.458,forward=.375+swing;
  const hx=x+side*Math.cos(yaw)+forward*Math.sin(yaw),hz=z+forward*Math.cos(yaw)-side*Math.sin(yaw);
  bag.visible=true;
  bag.position.set(mix(bay,hx,grab),mix(1.004,.313+swing*.6,ease((grab-.51)/.49))+.11*Math.sin(grab*Math.PI)+seat*.82,mix(.504,hz,grab));
  bag.rotation.y=yaw-Math.PI;bag.scale.setScalar(1.16-.22*grab-.81*seat);
  cat.armR.rotation.x=mix(-2.04,-1.28,grab)
 }
}
function salon(r){
 const p=new Se;
 // Decorations rest on the railing and under the tables, leaving all floor routes clear.
 const d=r+1.8,mid=r-.98-d/2;
 box(p,1.82,.007,d,0,.073,mid,wine);
 for(const side of [-1,1]){
  for(const border of [.76,.849])box(p,.027,.009,d,border*side,.08,mid,brass);
  const x=side*r;
  box(p,.318,.05,r+1.51,x,.952,(r-1.56)/2,plum);
  box(p,.326,.028,r+1.51,x,.987,(r-1.56)/2,brass);
  for(let j=0;j<4;j++){
   const z=-.86+(r+.36)*j/3;
   disc(p,.149,.075,x,1.04,z,plum);
   disc(p,.038,.435,x,1.269,z,brass);
   for(const dy of [0,.347])disc(p,.195,.052,x,1.475+dy,z,brass);
   lamp(p,x,1.65,z,0xffd691);
   for(const a of [-1,1])box(p,.026,.355,.027,x+.137*a,1.65,z,plum);
   J(p,.066,x,1.906,z,brass,{sy:1.33})
  }
  const w=r-1.84;
  box(p,w,.06,.315,side*(r+1.38)/2,.58,r,plum);
  box(p,w,.018,.33,side*(r+1.38)/2,.626,r,brass);
 }
 for(let z=r-1.53;z> -2.31;z-=.78){
  box(p,.366,.009,.366,0,.078,z,brass,{ry:Math.PI/4});
  box(p,.304,.009,.304,0,.083,z,plum,{ry:Math.PI/4});
  box(p,.122,.009,.122,0,.09,z,brass,{ry:Math.PI/4})
 }
 return ii(p)
}

let depot,fine,active,lastKey='',lastShop,clock=0;
function sync(s){
 const mode=s?.mode60,rail=mkEdge()+.46,key=mode+':'+rail;
 if(lastKey===key&&lastShop===s)return;
 if(active)K.remove(active);
 active=null;
 if(mode==='ship'){
  depot??=dispatch();active=depot.g
 }else if(mode==='fine'){
  if(fine?.userData.rail60!==rail){
   if(fine)mkReleaseMesh(fine);
   fine=salon(rail);fine.userData.rail60=rail
  }
  active=fine
 }
 if(active)K.add(active);
 lastShop=s;lastKey=key;
 if(mode==='ship')tick(s,0)
}
function tick(s,dt){
 if(lastShop!==s||lastKey!==s.mode60+':'+(mkEdge()+.46))sync(s);
 if(!depot||active!==depot.g)return;
 clock+=dt;
 const orders=s.ship60?.orders||[];
 crew(depot,orders);
 for(const p of depot.bags)p.visible=false;
 for(const rider of depot.riders)if(rider)rider.cat.group.visible=rider.scooter.visible=false;
 for(const order of orders){
  const k=order.bay62;
  if(order.packer62!=null&&order.state==='pack'){
   const desk=depot.team[order.packer62*2]?.desk;
   if(desk){
    let t=transfer.get(order);
    if(!t){t={};transfer.set(order,t)}
    t.start=clock;t.x=desk.position.x
   }
  }
  if(order.state==='ready'&&Number.isInteger(k)&&depot.bags[k]){
   const p=depot.bags[k],src=transfer.get(order);
   const t=src?ease((clock-src.start)/.395):1;
   // Place a completed parcel on the counter, never during prep.
   p.visible=true;p.position.set(mix(src?.x??spots[k],spots[k],t),1.004+.13*Math.sin(t*Math.PI),mix(-.47,k<6?.504:-.14,t));
   p.rotation.y=0;p.scale.setScalar(1.16)
  }
  courier(depot,order,orders)
 }
}
return {sync,tick}
})();


return routesArt60
}
