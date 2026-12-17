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

// The platform and rider arrangement are shop-local. A ticket locks all its charges at admission.
const market63=(()=>{
 const brands=[{name:'蕉急送',fee:.12,traffic:1.14},{name:'虎飽飽',fee:.05,traffic:.69}];
 const price=1.14,wage=58;
 function plan(s){return brands[s.platform63===1?1:0]}
 function own(s){return s?.mode60==='ship'&&!!s.fleet63}
 function pay(s){return own(s)?wage:0}
 function saved(far){return far?9:5}
 function crew(spec,s){return own(s)?{...spec,fleet:Math.min(6,spec.fleet+1)}:spec}
 function terms(s,a){
   if(!a.bulk63){a.platform63=s.platform63||0;a.price*=price;a.food/=price}
   a.fleet63=own(s);
   if(a.fleet63)a.fee-=saved(a.far)
 }
 function cut(a,amount){return a.platform63==null?0:Math.round(amount*plan(a).fee*100)/100}
 function validate(s){
   if(s.platform63!=null&&![0,1].includes(s.platform63)||s.fleet63!=null&&typeof s.fleet63!=='boolean'||
     s.lease63!=null&&(!Number.isFinite(s.lease63)||s.lease63<0||s.lease63>60))throw Error('Invalid carrier');
   for(const a of s.ship60?.orders||[]){
     if(a.platform63!=null&&(![0,1].includes(a.platform63)||a.bulk63||s.mode60!=='ship')||
        a.fleet63!=null&&typeof a.fleet63!=='boolean')throw Error('Invalid order terms')
   }
 }
 return {plan,own,pay,price,wage,saved,crew,terms,cut,validate,brands}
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
   const road=ship?courier62.capacity(market63.crew(courier62.make(servers,profile.walk||1,profile.expand62||0),profile),far?.74:0,lines.reduce((n,l)=>n+l.seconds,0)/lines.length,profile.detour62):null;
   const volume=ship?Math.min(arrivals*(far?1.45:1.28)*market63.plan(profile).traffic,Math.min(road.pack,road.ride,road.work)*(far?2.63:1.58),lines.reduce((n,l)=>n+l.capacity,0)*.9):Math.min(arrivals*(room?.fit??1)*party,seats*60/((room?.cycle??47)-10*variety)*party,service,kitchen);
   const efficiency=ship?.91:mixed?1.21:profile.mode60==='fine'?.98:1.08+.04*variety;
   const flow=lines.map(l=>({...l,units:volume*l.weight/market*efficiency}));
   const combo=lines.length>1?1.055:1;
   let gross=flow.reduce((s,l)=>s+l.units*l.unit,0)*(ship?(far?1.115:1.12):combo);
   let freight=ship?flow.reduce((n,l)=>n+l.units,0)*(far?8.15:6.15):0;
   if(ship&&profile.detour62)freight+=flow.reduce((n,l)=>n+l.units,0)*.46;
   if(ship){
     const pieces=flow.reduce((n,l)=>n+l.units,0);
     if(profile.fleet63)freight-=pieces*(far?(.74*market63.saved(true)+.26*market63.saved(false))/2.63:market63.saved(false)/1.58);
     gross*=market63.price;
     freight+=gross*market63.plan(profile).fee
   }
   const foodRate=(profile.food||0)/(ship?market63.price:1);
   const calibration=profile.history61,margin=gross*(1-foodRate)-freight;
   let samples=0;
   if(Number.isInteger(calibration?.n)&&calibration.n>=3&&calibration.n<=12&&Number.isFinite(calibration.margin)&&margin>0){
     samples=calibration.n;
     const trust=Math.min(.86,.14*(samples-1));
     const correction=1+trust*(Math.max(.56,Math.min(1.55,calibration.margin/margin))-1);
     gross*=correction;freight*=correction;
     for(const l of flow)l.units*=correction
   }
   const pay=lines.reduce((s,l)=>s+l.wage,floor)+gross*(profile.management||0);
   const rent=fixed+gross*(profile.rent||0),food=gross*foodRate+freight;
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
 market63.validate(s);if(s.ship60){const b=s.ship60;if(!Array.isArray(b.orders)||b.orders.length>12||![b.seq,b.completed,b.late,b.lost].every(valid)||!Number.isFinite(b.next))throw Error('Bad dispatch');
 for(const a of b.orders)if(a.mult61!=null&&![1.16,1.17,1.19,1.26].includes(a.mult61)||!['cook','pack','ready','ride'].includes(a.state)||![a.id,a.limit,a.ride,a.age,a.price,a.fee,a.food].every(valid)||a.state!=='cook'&&!Number.isFinite(a.remain)||!Array.isArray(a.lines)||!a.lines.length||a.lines.length>3||a.lines.some((p,j)=>p.pos!==j||!Number.isInteger(p.idx)||!s.raw.stations[p.idx]?.unlocked||!valid(p.base)))throw Error('Bad order');courier62.valid(b);
 const m=b.catering63,active=b.orders.filter(o=>o.bulk63);
 if(active.length>1||active.length&&!m)throw Error('Duplicate catering');
 if(m!=null){
   const a=active[0],q=m.queue;
   if(!Number.isSafeInteger(m.turn)||m.turn<1||!Number.isInteger(m.idx)||!s.raw.stations[m.idx]?.unlocked||
      b.completed<15||m.won!=null&&typeof m.won!=='boolean'||
      +!!q + +!!a + +(m.next!=null)!==1||
      m.next!=null&&(!Number.isSafeInteger(m.next)||m.next<0||m.next>b.completed+12))throw Error('Bad catering');
   if((a||q)&&s.mode60!=='ship'||a&&(a.bulk63!==true||a.limit!==55||a.far||a.lines.length!==3||a.lines.some(p=>p.idx!==m.idx)))throw Error('Bad catering ticket');
   if(q&&(!b.orders.length||![q.price,q.food,q.base,q.fee].every(valid)||![1.16,1.19].includes(q.mult)))throw Error('Bad reservation')
 }
 }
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
     if(s.market67!=null&&(!valid(s.market67)||s.market67>=1500)||!valid(s.dayClock??0)||!valid(s.retry??0)||s.door!=null&&(!Array.isArray(s.door)||s.door.length>(i===0&&s.mode60==="house"?48:12)||s.door.some(o=>!Number.isInteger(o.n)||o.n<1||o.n>8||!valid(o.ttl)||o.ttl>90||typeof o.share!=='boolean')))throw Error('Bad arrivals');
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


// These two original mascots are drawn as inline symbols to work offline and at phone sizes.
function mascot63(tiger){
 const face='<circle cx="28" cy="34" r="2.4" fill="#312329"/><circle cx="43" cy="34" r="2.4" fill="#312329"/><path d="M32 39q4 5 8 0" fill="none" stroke="#49262c" stroke-width="2.4" stroke-linecap="round"/>';
 return '<svg viewBox="0 0 64 64" aria-hidden="true" class="icon63" xmlns="http://www.w3.org/2000/svg">'+(tiger?
 '<g stroke="#53233d" stroke-width="2.7" stroke-linejoin="round"><circle cx="16" cy="16" r="9" fill="#ffb74e"/><circle cx="50" cy="16" r="9" fill="#ffb74e"/><path d="M7 37Q8 10 33 10T59 37Q59 55 33 55T7 37Z" fill="#ffb74e"/></g><path fill="#53233d" d="M28 11l4 13 4-13m6 1-2 10 8-7m-31 0 8 7-2-10M8 29l11 4L7 35m2 4 10 1-8 5m46-16-10 4 12 2m-2 4-10 1 8 5"/><ellipse cx="33" cy="42" rx="15" ry="10" fill="#fff4df"/><g transform="translate(-3 -3)">'+face+'</g><path fill="#fff7ee" d="M19 6 27 3 38 6 48 3 45 14H21Z"/><path d="M22 14h23" stroke="#53233d" stroke-width="3"/><path d="M14 54q18 7 37-1l-7 8H22Z" fill="#be2652"/>':
 '<g stroke="#184431" stroke-width="3.1" stroke-linecap="round" fill="none"><path d="M4 24h13M8 32h8M4 40h6"/><path d="M20 18 18 9l7-2 4 10q26 4 19 27l10-1Q42 64 23 47 9 36 20 18Z" stroke-linejoin="round" fill="#ffe567"/></g><path d="M23 19Q13 41 34 48" stroke="#fff8c4" stroke-width="5" stroke-linecap="round" fill="none"/>'+face+'<path d="M15 26Q17 9 32 11 45 12 47 26Z" fill="#177258" stroke="#173c30" stroke-width="2.4"/><path d="M20 24h35v4H20Z" fill="#173c30"/><path d="M29 14q-5 4-5 8" fill="none" stroke="#99eac2" stroke-width="3" stroke-linecap="round"/><g stroke="#173c30" stroke-width="4" fill="#fcfff4"><circle cx="23" cy="53" r="5"/><circle cx="48" cy="53" r="5"/></g>'
 )+'</svg>'
}
function deliveryView63({s,b,view,btn,remaining,crew,menu,dish,bulk,tickets,analysis,goal,freight,food,routeCount}){
 const own=market63.own(s),plan=market63.plan(s),tiger=!!s.platform63,wide=!!s.service60,stop=!!s.pending60;
 const n=b.completed,o=b.orders,road=b.road62,hot=road?.jam,wait=Math.ceil(s.lease63||0);
 const staff=menu.filter(i=>i.hired&&i.on).length,info=b.recent62||[];
 const tabs=[['main','派送'],['policy63','接單設定'],['shop63','店務']];
 const option=(x,name,picked,disabled=false)=>btn(x,(picked?'✓ ':'')+name,disabled,picked?'picked':'');
 const split=(a,c)=>'<div class="split">'+a+c+'</div>';
 const tile=(i,k)=>'<div><b>'+o.filter(a=>a.state===i).length+'</b>'+k+'</div>';
 const next=n<5?'轉平台':n<10?'自家車隊':n<15?'公司團餐':'';
 const money=v=>'$'+(Number.isFinite(v)?Number(v.toFixed(2)):'—');
 const brand=(i,select)=>{
   const f=market63.brands[i],text=select?((i?'單少啲':'單多啲')+' · 抽 '+Math.round(100*f.fee)+'%'):(own?'自家車隊':'平台配送')+' · '+(wide?'跨區大單':'街坊速送');
   return '<span class="logo63 '+(i?'tiger63':'banana63')+'">'+mascot63(i)+'</span><span><b>'+f.name+'</b><small>'+text+'</small></span>'
 };
 let h='<nav class="tabs63">'+tabs.map(([k,t])=>btn('tab63:'+k,t,false,view===k?'chosen63':'')).join('')+'</nav>';
 if(stop)h+='<p class="result60">'+remaining+' · 送完自動轉型。</p>'+btn('cancel','取消轉型');
 if(view==='policy63'){
   h+='<h4>外賣平台</h4>';
   if(n<5)h+=btn('',''+brand(0,true),true,'brand63 active63')+'<p>再送 '+(5-n)+' 單，可以轉平台。</p>';
   else for(let i=0;i<=1;i++){
     const on=+tiger===i;
     h+=btn('platform:'+i,brand(i,true)+'<strong>'+(on?'✓':'')+'</strong>',stop,'brand63'+(on?' active63':''))
   }
   h+='<h4>送去邊？</h4>'+split(option('strategy:0','街坊速送',!wide,stop),option('strategy:1','跨區大單',wide,stop))+
     '<p>'+(wide?'跨區 3 份，限 66 秒。車程 14–20 秒。兼接街坊單。':'每單 1 至 2 份，限 46 秒。車程 6–10 秒。')+'</p>';
   h+='<h4>接幾多？</h4>'+split(option('cap:0','盡量接單',!s.guard61),option('cap:1','優先準時',s.guard61))+
    '<p>'+(s.guard61?'忙唔切會自動停接新單。':'最多同時接 '+crew.max+' 單，遲送會扣錢。')+'</p>';
   if(n>=10){
     const sample=info.filter(r=>typeof r.far==='boolean'),saving=sample.reduce((a,r)=>a+market63.saved(r.far),0)/Math.max(1,sample.length);
     h+='<h4>邊個送？</h4>'+split(option('fleet:0','平台騎手',!own,stop||own&&wait>0),option('fleet:1','自家車隊',own,stop))+
       '<p>自家車隊 $'+market63.wage+'／分'+(crew.fleet-(own?1:0)<6?'，多 1 位騎手（最多 6 位）':'')+'。<br>街坊慳 $'+market63.saved(false)+'，跨區慳 $'+market63.saved(true)+'。'+(own&&wait?'仲有 '+wait+' 秒先轉得。':own?'隨時可轉返平台。':'最少用 1 分鐘。')+'</p>';
     if(sample.length>=5)h+='<p class="result60">照近期訂單，每分鐘送約 '+Math.ceil(market63.wage/saving)+' 單先慳得返人工。</p>'
   }
   h+='<h4>塞車點算？</h4>'+split(option('detour:0','原路慳錢',!s.detour62),option('detour:1','塞車繞路',s.detour62))+
    '<p>街坊多 4 秒，繞路加 $3。<br>跨區多 8 秒，繞路加 $6。出門時計。</p>';
   h+='<details class="rules61"><summary>每單點計錢？</summary><p>平台餐價另加 14%，抽成按實收計。<br>街坊售價 ×'+freight[0].mult+'，運費 $'+freight[0].fee+'。<br>跨區售價 ×'+freight[1].mult+'，運費 $'+freight[1].fee+'。<br>每份包裝 $2。食材按加價前 '+food+'% 計。遲送收 78%，逾時超過 20 秒收 54%。'+(n>=15?'公司團餐免平台費，冇平台加價。':'')+'</p></details>'+
    '<p>轉平台、車隊或地區，只影響新單。</p>'
 }else if(view==='shop63'){
   h+=analysis+'<h4>本店餐牌 · 撳一下停售或復售</h4><div class="list">'+menu.map(r=>btn('list:'+r.idx,r.icon+r.name+(r.on?'':' · 停'),false,r.on?'listed':'')).join('')+'</div>';
   h+=split(btn('stalls','檔口及廚師'),btn('packers','打包組 · '+(crew.desks+crew.dispatchers)+' 人'))+split(btn('ledger','收支明細'),btn('chain','分店及資金'))+split(btn('goals',goal),routeCount>1?btn('change','轉型',stop):btn('plan63','開舖計劃'));
   h+='<details class="rules61"><summary>派送紀錄</summary><p>送達 '+n+'，遲送 '+b.late+'。<br>滿單拒接 '+b.lost+'，主動婉拒 '+(b.held61||0)+'。</p></details>'
 }else{
   h+=btn('tab63:policy63',brand(+tiger,false)+'<strong>更改 ›</strong>',false,'brand63');
   h+='<div class="dock62"><div class="flow62">'+tile('cook','備餐')+tile('pack','打包')+tile('ready','交收')+tile('ride','在途')+'</div><div class="lanes62">打包位 '+o.filter(a=>a.packer62!=null).length+'/'+crew.desks+'　騎手 '+o.filter(a=>a.rider62).length+'/'+crew.fleet+'</div></div>';
   if(!stop&&next)h+='<div class="next63">再送 '+((n<5?5:n<10?10:15)-n)+' 單，解鎖'+next+'</div>';
   if(bulk&&bulk.phase!=='cooldown'){
     const t=bulk,asked=t.phase==='offer',won=t.phase==='result';
     h+='<article class="bid63"><div>'+dish+'<span><strong>公司團餐 · '+t.dish+' × '+t.count+'</strong><small>'+
     (asked?t.limit+' 秒內送到，另賺 $'+t.bonus:won?(t.won?'準時送到，已加 $'+t.bonus:'遲到，冇獎金。'):t.phase==='queued'?'等空位開單，未開始計時。':(t.left?'餘 '+t.left+' 秒':'已逾時')+' · '+(t.done<t.count?'煮好 '+t.done+'/3，長按餐點加速。':'已齊餐，等送達。'))+
     '</small></span></div>'+(asked?split(btn('bid63:skip','今次唔接'),btn('bid63:accept',o.length>=crew.max?'預留下一單':'接單',false,'picked')):'')+'</article>'
   }else if(bulk?.phase==='cooldown')h+='<div class="next63">再送 '+bulk.until+' 單有新團餐</div>';
   if(!stop&&n>=15&&!bulk)h+='<div class="next63">餐牌有熱廚或粉麵，先可接公司團餐。</div>';
   if(hot)h+=btn('tab63:policy63','塞車約 '+Math.ceil(road.left)+' 秒 · '+(s.detour62?'繞路中':'原路送')+' ›',false,'blocked63');
   if(!n&&!stop)h+='<p>撳餐點加快備餐，騎手送到就收錢。</p>';
   if(s.start62&&b.seq<20&&staff<3)h+='<p>新手寬限 · 仲有 '+(20-b.seq)+' 單可多 15 秒。</p>';
   if(!stop&&info.length>=4){
     const avg=k=>info.reduce((sum,t)=>sum+t[k],0)/info.length,pack=avg('delay'),curb=avg('curb');
     const tip=staff<menu.filter(t=>t.on).length?'有檔口未請廚師。':pack>1.5&&pack>=curb?'打包排隊，試吓訓練打包員。':curb>1.5?'等車耐，試揀街坊速送。':info.filter(t=>t.late).length>info.length*.12?'遲送多，試「優先準時」。':'交收暢順。';
     h+='<div class="wait62"><b>'+tip+'</b><small>近 '+info.length+' 單平均等打包 '+pack.toFixed(1)+' 秒，等車 '+curb.toFixed(1)+' 秒</small></div>'
   }
   h+=split(btn('stalls','檔口及廚師'),btn('packers','管理打包組'));
   h+='<details class="rules61"'+(o.length&&o.length<=2?' open':'')+'><summary>訂單 '+o.length+' / '+crew.max+(s.guard61?' · 優先準時':'')+'</summary>'+
    (o.length?tickets:'<p>有單就會自動開始。</p>')+'</details>';
   const last=b.last;
   if(last)h+='<details class="rules61"><summary>上單收 '+money(last.amount)+(last.late?' · 遲送':' · 準時')+'</summary><p>'+
    (last.group63?'公司團餐':last.platform63!=null?market63.plan(last).name:'外賣')+' · 成本 '+money(last.expense)+(last.cut63?'（含抽成 '+money(last.cut63)+'）':'')+
    (last.ride?'<br>全程 '+last.age+' 秒，車程 '+last.ride+' 秒。':'')+'</p></details>'
 }
 return '<div class="desk63">'+h+'</div>'+btn('exit',!b.seq?'開門接單　›':'繼續營業',false,'prime')
}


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
let placard63,logo63;
function mark63(n){
 if(!placard63||logo63===n)return;
 logo63=n;
 const tex=placard63.material.map,c=tex.image.getContext('2d');
 c.fillStyle=n?'#ffb0bc':'#ffe259';c.fillRect(0,0,640,160);
 c.fillStyle=n?'#601831':'#0d483e';c.strokeStyle=c.fillStyle;c.lineWidth=7;c.strokeRect(10,10,620,140);
 c.font="900 79px 'PingFang TC','Microsoft JhengHei',sans-serif";c.textAlign='center';c.textBaseline='middle';
 c.fillText(market63.brands[n].name+' · 取餐',320,82);tex.needsUpdate=true
}
function sign(p,title,w,x,y,z){
 const tag=ai(title,w,w/4,'#0c5846','#fff4c9');
 tag.position.set(x,y,z);tag.rotation.x=-.34;p.add(tag);return tag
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
 placard63=sign(g,'騎 手 取 餐',2.76,0,.516,.965);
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
 clock+=dt;mark63(s.platform63||0);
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


// A shop day is measured in foreground game seconds. Existing saves keep
// dayClock in 0..720 so other locations and the legacy format still use it.
const mkDay67=(()=>{
 const rows=[
  ['breakfast','早餐',0,300,360,600,.44,1.12,.88,.88,[0,2,4],'多單人客，預備奶茶同麵包。'],
  ['lunch','午市',360,300,660,840,.67,.95,.81,.72,[4,5,6,11,12,13],'趕時間，預備粉麵同燒味。'],
  ['tea','下午茶',720,300,900,1020,.36,1.27,1.22,.98,[0,1,2,3,8,9,10],'傾偈坐耐啲，飲品甜品多單。'],
  ['dinner','晚市',1080,360,1080,1380,.57,.81,1.13,.78,[5,6,7,12,13],'多家庭客，預留拼枱同熱飯。']
 ].map(([key,name,start,duration,from,to,pace,cup,eat,second,fav,note])=>({key,name,start,duration,from,to,pace,cup,eat,second,fav,note}));
 const span=1500,cap=48,two=n=>String(n).padStart(2,'0'),timer=n=>Math.floor(n/60)+':'+two(n%60);
 function seconds(s){
  if(Number.isFinite(s.market67)&&s.market67>=0&&s.market67<span)return s.market67;
  const t=(s.dayClock||0)%720,r=rows[Math.floor(t/180)];
  return r.start+t%180*r.duration/180
 }
 function index(t){return Math.min(3,Math.floor(t/360))}
 function step(s,dt){
  const t=seconds(s),i=index(t),after=Math.round((t+dt)*1e6)/1e6%span,k=index(after),b=rows[k];
  s.market67=after;s.dayClock=180*k+Math.min(.99999,(after-b.start)/b.duration)*180;
  return i!==k
 }
 function at(s,fame){
  const t=seconds(s),i=index(t),r=rows[i],next=rows[(i+1)%4],age=t-r.start,rest=age>=r.duration;
  const left=Math.ceil((rest?60:0)+r.duration-age);
  const mins=Math.floor(rest?r.to+age-r.duration:r.from+(r.to-r.from)*age/r.duration);
  const clock=two(Math.floor(mins/60))+':'+two(mins%60);
  const viral=fame>=90&&(i===1||i===3)&&age>=25&&age<85;
  const label=rest?'抖一抖':viral?'爆紅':r.name;
  return {r,next,i,rest,left,clock,age,viral,label}
 }
 function pace(m,fame,n){
  if(m.rest)return 0;
  if(m.viral)return 3.4;
  const peak=m.i===1||m.i===3;
  const surge=m.age<60?1.08:m.left<40?.75:1;
  const target=(peak?4:2)+Math.floor(fame/25);
  const crowd=Math.max(0,n-target);
  return m.r.pace*surge*(1+.42*fame/100)/(1+.24*crowd+.045*crowd*crowd)
 }
 function patience(m,n){
  if(m.viral)return 72;
  return Math.min(58,[31,24,42,38][m.i]+(n>=5?14:n>=3?7:0))
 }
 function info(m){
  return m.rest?'停派新籌 · 清單同升級 · '+timer(m.left)+' 後開'+m.next.name:
    m.viral?'爆紅中 · 留意出餐口同等位時間':m.r.note
 }
 function strip(m,fame){
  return '<aside class="day67"><div><b>'+m.clock+' · '+m.label+'</b><span>'+ (m.rest?'準備中':timer(m.left)+' 後休息')+'</span></div><p>'+info(m)+'</p>'+
  '<div class="timeline67">'+rows.map((r,i)=>'<span class="'+(i===m.i?'now67':'')+'">'+r.name+'<br>'+r.duration/60+' 分</span>').join('')+'</div>'+
  '<small>名氣 '+fame+'／100 · 每市之間有 1 分鐘整理。已派籌照帶位，員工照出糧。<br>下個時段 · '+m.next.name+'　'+m.next.note+'</small></aside>'
 }
 return {cap,rows,timer,at,pace,patience,strip,step}
})();

// Credits follow the dish, including both halves of a paired batch, across saves.
// A single player can work one burner per beat. Holding is slightly less efficient.
function tapRule67(){
 let last=-1e6,owner=null,streak=0;
 function strike(t,s,z,held){
  if(t>=last&&t-last<.098)return null;
  streak=t>=last&&t-last<=.82&&s===owner?streak+1:1;
  owner=s;last=t;
  const burst=streak%5===0;
  const used=Math.min(.215,Math.max(0,Number(z.boost67)||0));
  const power=(.215-used)*(burst?.34:z.tapCount?.139:.24)*(held?.71:1);
  z.boost67=used+power;
  return {power:power*100,streak,burst}
 }
 return {strike,reset(){owner=null;last=-1e6;streak=0}}
}

// One transient recipe screen, linked to the exact order accepted by the kitchen.
function createTea67(api,say){
 let box,art,action,hint,gauge,pin,stamp,job,phase,pulls,from,held,level,finish,idle,raf,ptr,up,y0,due;
 const $=s=>box.querySelector(s);
 function layout(){
  box=document.createElement('dialog');box.id='tea67';box.setAttribute('aria-labelledby','teaTitle67');
  box.innerHTML=`<header><div><small>旺角總店　/　茶水檔</small><h2 id="teaTitle67">港式奶茶</h2></div><button type="button" class="back67">交返廚房</button></header>
   <nav aria-label="製作步驟"><span>① 拉茶</span><span>② 落奶</span><span>③ 斟茶</span></nav>
   <div class="art67"><svg viewBox="0 0 340 246" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
   <defs>
    <linearGradient id="steel67"><stop stop-color="#495852"/><stop offset=".14" stop-color="#b2cdc8"/><stop offset=".27" stop-color="#f9f8ed"/><stop offset=".45" stop-color="#abb9b3"/><stop offset=".67" stop-color="#748680"/><stop offset=".87" stop-color="#c8d1bf"/><stop offset="1" stop-color="#556760"/></linearGradient>
    <linearGradient id="cream67"><stop stop-color="#ded1a6"/><stop offset=".3" stop-color="#fffef2"/><stop offset=".7" stop-color="#fff9e8"/><stop offset="1" stop-color="#c5b48e"/></linearGradient>
    <linearGradient id="silk67" x2="0" y2="1"><stop stop-color="#deaa6a"/><stop offset="1" stop-color="#90401a"/></linearGradient>
    <linearGradient id="teaBrown67" x2=".3" y2="1"><stop stop-color="#8f3d13"/><stop offset="1" stop-color="#e5a45b"/></linearGradient>
    <g id="rose67" stroke="none"><path fill="#28755b" d="M0 0Q-18 -4 -20 7Q-8 10 0 0Q10 -13 18 -6Q17 2 0 0M1 3Q17 1 14 13Q3 15 1 3"/><path d="M0 -7C8 -19 16 -4 8 0C18 10 3 15 0 9C-8 18 -13 5 -9 2C-20 -8 -6 -14 0 -7" fill="#c83c2b"/><circle r="5" fill="#fa8767"/><circle r="2.4" fill="#ffd866"/></g>
   </defs>
   <path d="M0 188H340V246H0" fill="#d39a5e"/><path d="M0 187H340V192H0" fill="#ab6b37"/><path d="M0 194H340M8 218H81M303 202H340M0 236H158M265 232H328" stroke="#eebd80" stroke-width="2"/>
   <g transform="translate(13 12)"><rect width="35" height="92" rx="9" fill="#fff7dd" stroke="#bc5440" stroke-width="2"/><text x="17" y="23" text-anchor="middle" font-size="18" font-weight="900" fill="#bb412b">手<tspan x="17" dy="21">拉</tspan><tspan x="17" dy="21">茶</tspan></text><path d="m17 70 6 7-6 7-6-7z" fill="#ca9536"/></g>
   <ellipse cx="172" cy="222" rx="100" ry="11" fill="#65321c" opacity=".24"/>
   <g class="filter67" stroke="#4e4632" stroke-width="2" stroke-linejoin="round">
    <path d="M209 181Q269 160 251 201Q237 220 205 208" stroke-width="9" fill="none"/>
    <path d="M118 158L101 152L114 176L114 211C116 230 220 229 221 210L221 158Z" fill="url(#steel67)"/>
    <ellipse cx="169" cy="159" rx="52" ry="11" fill="#6a3019" stroke="#ccd5ce" stroke-width="5"/>
    <path d="M120 118Q118 182 169 177Q218 179 218 118Z" fill="url(#silk67)"/>
    <path d="M150 126Q154 162 169 172M201 121Q193 159 180 168" stroke="#edb576" fill="none"/>
    <path d="M120 119L59 134" stroke-width="6"/><path d="M97 124L60 134" stroke-width="12" stroke-linecap="round" stroke="#983f20"/>
    <ellipse cx="169" cy="118" rx="50" ry="12" fill="#61290e" stroke="#e6d8b8" stroke-width="6"/>
    <ellipse cx="168" cy="120" rx="24" ry="4" fill="#ab561d" stroke="#cf7b33"/>
   </g>
   <g class="cup67" stroke="#74502b" stroke-width="1.7">
    <path d="M72 207Q77 227 171 225Q256 225 270 206" fill="#ebd6a9"/><ellipse cx="171" cy="205" rx="99" ry="16" fill="url(#cream67)"/><ellipse cx="171" cy="204" rx="89" ry="12" fill="none" stroke="#1a735b"/>
    <path d="M222 157C289 124 275 194 213 194" fill="none" stroke="#81683f" stroke-width="16"/><path d="M222 157C289 124 275 194 213 194" fill="none" stroke="#fffde8" stroke-width="12"/>
    <path d="M110 139Q110 214 170 211Q229 214 230 139Z" fill="url(#cream67)"/>
    <ellipse cx="170" cy="139" rx="60" ry="15" fill="#e9d8b1" stroke="#fff7dc" stroke-width="5"/>
    <ellipse cx="170" cy="142" rx="48" ry="10" fill="#fffbe7" class="liquid67"/>
    <ellipse cx="170" cy="139" rx="60" ry="15" fill="none" stroke="#145c49" stroke-width="2.6"/>
    <path d="M114 156Q170 173 226 156M141 201Q170 211 199 201" fill="none" stroke="#167359" stroke-width="2"/>
    <use href="#rose67" transform="translate(170 183) scale(1.28)"/><use href="#rose67" transform="translate(131 172) scale(.57)"/><use href="#rose67" transform="translate(208 172) scale(.57)"/>
   </g>
   <g class="flow67" fill="none" stroke-linecap="round"><path d="M163 60Q170 59 169 139" stroke="#9c4414" stroke-width="8"/><path d="M164 58Q169 62 167 135" stroke="#e89641" stroke-width="2"/></g>
   <g class="pot67" fill="url(#steel67)" stroke="#384740" stroke-linejoin="round" stroke-width="2">
    <path d="M275 43Q330 25 314 74Q305 95 276 87" fill="none" stroke-width="10"/><path d="M283 43Q323 31 315 68" stroke="#8a957e" stroke-width="3" fill="none"/>
    <path d="M226 73C191 83 198 32 157 57L164 63Q178 51 185 81Q194 108 227 100Z"/>
    <path d="M216 35L206 96Q207 114 248 114Q294 115 294 97L283 35Z"/>
    <path d="M209 98Q240 109 291 98M213 50Q245 60 284 50" stroke="#eff7e7" fill="none"/>
    <ellipse cx="250" cy="36" rx="36" ry="8"/><path d="M218 35Q249 6 282 35Q249 45 218 35Z"/><rect x="241" y="13" width="18" height="12" rx="6" fill="#343b2e"/>
   </g>
   <g class="can67" transform="rotate(-29 201 69)" stroke="#613c2b" stroke-width="2">
    <path d="M183 32H247V114Q222 123 183 114Z" fill="url(#cream67)"/><path d="M183 41H247V58H183M183 90H247V111H183" fill="#ce3f2b" stroke="none"/>
    <ellipse cx="215" cy="32" rx="32" ry="6" fill="url(#steel67)"/><ellipse cx="189" cy="31" rx="5" ry="2" fill="#422814"/>
    <text x="215" y="82" text-anchor="middle" font-weight="900" fill="#b73324" stroke="none" font-size="20">淡奶</text>
   </g>
   <g class="steam67" stroke="#fffef5" opacity=".88" fill="none" stroke-width="5" stroke-linecap="round"><path d="M167 117q-10 -13 0 -25t0 -27M148 112q-9 -8 0 -18M188 111q-9 -12 0 -21"/></g>
   <g class="arrow67" transform="translate(81 26)" stroke="#14604c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M-10 11 0 0 10 11M0 0V62M-10 51 0 62 10 51"/></g>
   </svg></div>
   <section><div class="milk67" hidden><i></i></div><b aria-live="polite" class="hint67"></b>
   <button type="button" class="go67"></button><small class="stamp67"></small></section>`;
  document.body.append(box);
  art=$('.art67');hint=$('.hint67');action=$('.go67');gauge=$('.milk67');pin=$('.milk67 i');stamp=$('.stamp67');
  $('.back67').onclick=()=>leave();box.oncancel=e=>{e.preventDefault();leave()};
  box.oncontextmenu=e=>e.preventDefault();
  window.addEventListener('blur',()=>{if(job)leave()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&job)leave()});
  for(const el of [art,action]){
   el.onpointerdown=e=>{
    if(!job||ptr!=null||e.button!==0||phase>2)return;
    e.preventDefault();e.stopPropagation();el.setPointerCapture(e.pointerId);
    ptr=e.pointerId;y0=e.clientY;up=false;
    if(phase===1)startMilk()
   };
   el.onpointermove=e=>{
    if(ptr!==e.pointerId||phase!==0||el!==art)return;
    const d=Math.max(26,Math.min(52,art.getBoundingClientRect().height*.19)),y=e.clientY;
    if(!up){
     y0=Math.max(y0,y);if(y0-y>=d){up=true;y0=y}
    }else{
     y0=Math.min(y0,y);if(y-y0>=d){up=false;y0=y;pull();if(phase!==0){ptr=null;return}}
    }
    art.style.setProperty('--lift',Math.min(1,Math.max(0,up?1-(y-y0)/d:(y0-y)/d)))
   };
   el.onpointerup=e=>{
    if(e.pointerId!==ptr)return;
    ptr=null;art.style.setProperty('--lift',0);
    if(phase===0&&el===action)pull();
    else if(phase===1)stopMilk();
    else if(phase===2)tilt()
   };
   el.onpointercancel=el.onlostpointercapture=e=>{
    if(ptr!==e.pointerId)return;
    ptr=null;art.style.setProperty('--lift',0);
    if(phase===1&&held)leave()
   }
  }
  action.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat&&phase===1)startMilk()}};
  action.onkeyup=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();act()}};
  action.onclick=e=>{if(!e.detail)act()};
 }
 function act(){if(!job||ptr!=null)return;if(phase===0)pull();else if(phase===1){if(held)stopMilk();else startMilk()}else if(phase===2)tilt()}
 function arm(){
  clearTimeout(idle);idle=setTimeout(()=>leave(),17800)
 }
 function leave(done=false){
  if(!job)return;
  if(!done)api.make(job,'cancel');
  clearTimeout(idle);clearTimeout(finish);cancelAnimationFrame(raf);
  held=false;ptr=job=null;box.close();
  if(!done)say('交返廚房 · 自動繼續')
 }
 function show(n,msg,title,desc){
  phase=n;box.dataset.step=n;gauge.hidden=n!==1;hint.textContent=msg;
  action.textContent=title;stamp.textContent=desc;action.disabled=n>2;
  arm()
 }
 function pull(){
  if(!api.make(job,'pull'))return;
  ++pulls;
  if(pulls===2)show(1,'按住落奶，入綠色就放手','按住落奶','啱比例有手拉加價，最多 +$9')
  else{
   hint.textContent='拉多一次就夠喇！';action.textContent='再拉一次　1 / 2';
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)art.animate?.([{transform:'translateY(-3px)'},{transform:'translateY(0)'}],{duration:180});
   arm()
  }
 }
 function startMilk(){
  if(held||!api.make(job,'milk'))return;
  held=true;box.dataset.flow=1;from=performance.now();arm();
  function move(){
   if(!held)return;
   level=Math.min(1,(performance.now()-from)/2000);
   pin.style.left=level*100+'%';
   const msg=level<.42?'繼續按住…':level<=.74?'啱啱好！放手':'夠奶喇，放手';
   if(hint.textContent!==msg)hint.textContent=msg;
   if(level<1)raf=requestAnimationFrame(move);else stopMilk()
  }
  move()
 }
 function stopMilk(){
  if(!held)return;
  held=false;cancelAnimationFrame(raf);box.dataset.flow=0;
  if(!api.make(job,'stop')){hint.textContent='按耐啲，入綠色就放手';pin.style.left='0%';return}
  level=Math.min(1,(performance.now()-from)/2000);
  show(2,level<.42?'茶味濃啲':level<=.74?'奶量啱啱好！':'奶味重啲','斟入杯','茶撞奶，斟完就出餐')
 }
 function tilt(){
  if(!api.make(job,'tilt'))return;
  show(3,'撞緊茶…','出餐中','');finish=setTimeout(()=>{
   const result=api.make(job,'finish');if(!result)return leave();
   const text=(result.good?'手拉 +$'+result.extra+' · 品質 +14':'奶茶完成 · 品質 +4');
   show(4,text,'已放上出餐口',result.combo+' 連擊　·　小費 +'+result.tip+'%');
   say(text);finish=setTimeout(()=>leave(true),1000)
  },670)
 }
 return {open(j){
  if(job||!api.make(j,'start'))return;
  if(!box)layout();
  job=j;ptr=null;held=false;pulls=0;box.dataset.flow=0;art.style.setProperty('--lift',0);pin.style.left='0%';
  show(0,'上下掃兩次，拉出茶香','拉一次　0 / 2','喺茶壺上下掃，或者撳掣拉茶');
  box.showModal();action.focus({preventScroll:true})
 }}
}

// UI keeps only transient pointer state. Authoritative orders stay in the restaurant.
function handsView65(layer,point,tags,api){
 const add=(tag,parent,cls)=>{const el=document.createElement(tag);el.className=cls;parent.append(el);return el};
 const dock=add('div',layer,'hands65'),note=add('div',dock,'note65'),meter=add('div',dock,'meter65');
 meter.innerHTML='<b></b><div><i></i></div>';note.setAttribute('role','status');
 const label=meter.querySelector('b'),pin=meter.querySelector('i'),boss=add('button',dock,'owner66'),cup=add('button',dock,'cup65');
 const plates=Array.from({length:3},()=>add('button',dock,'plate65')),rings=[],lit=new Set(),passes=new Map(),ghost=add('div',layer,'float65');
 ghost.hidden=meter.hidden=dock.hidden=true;
 let touch=null,timer,flash='',until=0,bar,asked=false,old='';
 const place=(el,x,y)=>{el.style.left=x+'px';el.style.top=y+'px'};
 function clear(){
  for(const el of lit)el.classList.remove('lit65');lit.clear();
  for(const r of rings)r.hidden=true
 }
 function reset(){
  clearTimeout(timer);clear();touch=null;
  ghost.hidden=meter.hidden=true;api.pause(false)
 }
 boss.type='button';boss.title='老闆頂更 · 自己煮或送餐';boss.onclick=()=>{if(!touch)api.choose()};
 function say(s){flash=s;until=performance.now()+1500}
 const teaRoom=createTea67(api,say);
 function targets(j,highlight){
  const out=[];let n=0;
  if(highlight)clear();
  for(const other of api.matches(j)){
   const tag=tags.get(other.cust),r=tag&&!tag.hidden?tag.getBoundingClientRect():null;
   if(highlight&&tag){tag.classList.add('lit65');lit.add(tag)}
   const ps=other.table.places.map(p=>point(p.t.x,1.1,p.t.z)).filter(p=>!p.off);
   if(highlight)for(const p of ps){
    const ring=rings[n]??(rings[n]=add('div',layer,'target65'));n++;
    ring.textContent='↓';ring.hidden=false;place(ring,p.x,p.y)
   }
   out.push({ps,r,g:other.cust})
  }
  return out
 }
 function hitTest(j,x,y){
  const list=targets(j,false);
  const bubble=list.find(({r})=>r&&x>=r.left-4&&x<=r.right+4&&y>=r.top-4&&y<=r.bottom+4);
  if(bubble)return bubble.g;
  let score=46,best=null;
  for(const {ps,g} of list)for(const p of ps){
   const d=Math.hypot(p.x-x,p.y-y);if(d<score){score=d;best=g}
  }
  return best
 }
 function move(e){if(touch&&touch.id===e.pointerId&&!touch.tea)place(ghost,e.clientX,e.clientY-29)}
 function begin(e,b){
  if(touch||!b.job||e.button!==0||!api.live())return;
  const j=b.job,tea=b===cup;
  if(tea&&j.station.idx===0){e.stopPropagation();return}
  if(tea?api.tea()!==j:!api.ready().includes(j))return;
  e.preventDefault();e.stopPropagation();b.setPointerCapture(e.pointerId);
  touch={id:e.pointerId,j,tea,start:performance.now()};note.hidden=true;
  if(tea){
   meter.hidden=false;meter.classList.toggle('meal66',j.station.idx!==0);
   label.textContent='到綠色就放手';pin.style.left='0%';meter.style.setProperty('--tea65','0%')
  }else{
   api.pause(j);ghost.innerHTML=api.icon(j.station);ghost.hidden=false;
   targets(j,true);move(e)
  }
  timer=setTimeout(()=>{reset();say(tea?'過咗火候 · 自動繼續':'交返樓面送餐')},tea?2010:4200)
 }
 function end(e){
  if(!touch||e.pointerId!==touch.id)return;
  const {j,tea,start}=touch,ms=performance.now()-start;
  const dest=!tea&&hitTest(j,e.clientX,e.clientY);
  reset();
  if(!api.live())return;
  if(tea&&ms<1000)return say('按住，到綠色先放手');
  if(tea&&ms>1580)return say('過咗少少 · 自動繼續');
  if(!tea&&!dest)return say('拖到綠圈或發光餐單');
  const result=tea?api.pour(j):api.send(j,dest);
  if(result)say((tea?(j.station.idx?'啱火候':'好茶'):'送到')+' · '+result.combo+' 連擊 · 小費 +'+result.tip+'%');
  else say('員工已經接手')
 }
 function bind(b){
  b.type='button';b.onpointerdown=e=>begin(e,b);b.onpointermove=move;b.onpointerup=end;
  b.onlostpointercapture=b.onpointercancel=e=>{if(e.pointerId===touch?.id)reset()};
  b.oncontextmenu=e=>e.preventDefault();return b
 }
 [cup,...plates].forEach(bind);
 cup.onclick=e=>{e.stopPropagation();if(!touch&&cup.job?.station.idx===0)teaRoom.open(cup.job)};
 window.addEventListener('blur',reset);document.addEventListener('visibilitychange',reset);
 function set(b,j,title){
  b.hidden=!j;if(!j){b.job=null;return}
  const key=j.station.name+title;
  if(b.dataset.k!==key){b.dataset.k=key;b.innerHTML=api.icon(j.station)+title;b.setAttribute('aria-label',title+' '+j.station.name)}
  b.job=j
 }
 function passButtons(){
  const map=new Map();
  for(const j of api.ready(true))if(!map.has(j.station))map.set(j.station,j);
  for(const [s,b] of passes)if(!map.has(s)){b.hidden=true;b.job=null}
  for(const [s,j] of map){
   let b=passes.get(s);
   if(!b){b=bind(add('button',layer,'pass66'));passes.set(s,b)}
   const p=point(s.x,1.27,-4.35),right=point(s.x+.52,1.27,-4.35),w=Math.abs(p.x-right.x)*2;
   b.hidden=p.off||p.y<65||p.y>innerHeight-68||w<17;
   if(b.hidden)continue;
   place(b,p.x,p.y);b.style.width=Math.min(59,w)+'px';b.style.height=Math.min(40,Math.max(24,w*.63))+'px';
   if(b.job!==j){b.job=j;b.setAttribute('aria-label','出餐口 · 拖送'+s.name)}
  }
 }
 return ()=>{
  if(!api.live()){
   if(touch)reset();dock.hidden=true;flash='';until=0;for(const b of passes.values())b.hidden=true;return
  }
  const now=performance.now();
  if(touch){
   if(touch.tea){
    const ms=now-touch.start;
    pin.style.left=Math.min(99,ms/20)+'%';meter.style.setProperty('--tea65',Math.min(100,ms/16)+'%');
    label.textContent=ms<1000?'到綠色就放手':ms<=1580?'啱啱好！放手':'過咗少少'
   }else if(!api.held(touch.j))reset();
   return
  }
  passButtons();
  const tea=api.tea(),jobs=api.ready().slice(0,innerWidth<340&&tea?1:innerWidth<415&&tea?2:3);
  dock.hidden=false;
  const title=api.label();
  const slot=api.state().post,shown=slot>=0&&!tea?api.station():null;
  const key=title+'-'+(shown?.name||'');
  if(key!==old){old=key;boss.innerHTML=(shown?api.icon(shown):'')+title;boss.setAttribute('aria-pressed',String(title!=='頂更'));boss.setAttribute('aria-label',slot>=0?title+' · '+api.station().name:title)}
  bar??=document.querySelector('.bar');
  const margin=bar?innerHeight-bar.getBoundingClientRect().top:68;
  dock.style.bottom=(margin>15&&margin<180?margin+8:78)+'px';
  const verb=['沖茶','沖鴛鴦','焗包','焗撻','煮麵','煮麵','斬料','焗飯','整甜品','整冰','煎多士','煮麵','煮麵','煮飯'][tea?.station.idx]||'做餐';
  set(cup,tea,tea?.station.idx===0?'親手沖茶':'按住'+verb);
  plates.forEach((b,i)=>set(b,jobs[i],i?'':'拖送'));
  const c=api.streak();
  note.hidden=now>=until&&!c&&(!jobs.length||asked);
  if(!note.hidden)note.textContent=now<until?flash:c?c+' 連擊 · 仲有 '+api.left()+' 秒':'拖餐去綠圈 · 唔拖會自動送';
  if(jobs.length&&now<until)asked=true
 }
}

function ownerPanel66(api,btn){
 const {post,floor,cooked,sent,saved}=api.state(),pay=api.rates();
 const option=(key,name,on)=>btn('owner66:'+key,(on?'✓ ':'')+name,false,on?'listed':'');
 const rate=n=>'$'+(+n.toFixed(1))+'／分';
 const kitchen=post<0?'有奶茶單可以撳「親手沖茶」。冇人手都會慢慢煮。':(post===0?'撳「親手沖茶」，拉茶、落奶、斟茶。':'按住做餐，入綠色放手。')+(pay.cook?'廚師休息時慳 '+rate(pay.cook)+'，嗰份唔加經驗。':'呢檔未請人，自己煮快啲。');
 return '<div class="shift66"><h3>老闆頂更</h3><p>可以兩樣都做。放低電話，員工照樣接手。</p>'+
 '<div class="card66"><span>煮咗 '+cooked+' 份　送咗 '+sent+' 份</span><strong>慳咗 $'+saved.toFixed(1)+'</strong></div>'+
 '<h4>廚房 · 揀一檔</h4><div class="list">'+option('-1','交畀廚房',post===-1)+
 api.list().map(s=>option(s.idx,s.icon+'<span>'+s.name+'<small>'+(s.hired?'有廚師':'未請人')+'</small></span>',s.idx===post)).join('')+'</div><p>'+kitchen+'</p>'+
 '<h4>樓面</h4><div class="list">'+option(floor?'floor':'stay','交畀樓面',!floor)+option(floor?'stay':'floor','自己送餐',floor)+'</div><p>'+
 (floor?'拖餐去綠圈。'+(pay.floor?'每送一份，一位樓面可休息 4 秒，停計 '+rate(pay.floor)+' 人工。':'家人免薪，幫手可以早啲交餐。'):'餐做好，樓面會自動送到。')+
 '</p><footer class="split">'+btn('owner66:auto','全自動')+btn('owner66:go',post>=0||floor?'開工 ›':'返回餐廳',false,'prime')+'</footer></div>'
}
