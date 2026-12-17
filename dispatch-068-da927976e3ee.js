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

function teaPlan68(taste){
 const target=[.38,.54,.70][taste],zones=[[.56,.86],[target-.10,target+.10],[.373,.627]];
 return {taste:['茶味濃','經典比例','奶香濃'][taste],zones,milkMs:2000,liftMs:1300,
  hit:(k,x)=>x>=zones[k][0]-1e-6&&x<=zones[k][1]+1e-6,
  aim:t=>.5-.5*Math.cos(Math.max(0,t)*Math.PI/1790)}
}
function teaExtra68(z,price){
 if(!z.hand67)return 0;
 return Math.min(9,Math.round(price*(z.grade68===2?.22:.30)))
}

// All coordinates in the counter's 400 x 292 viewBox. The spout pivots
// about (200,70) so the stream can follow the player's hand exactly.
function counter68(){
 const loop=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 function grad(name,colors,vert=false){
  const cs=colors.split(' ');
  return '<linearGradient id="'+name+'68" '+(vert?'x1="0" y1="0" x2="0" y2="1"':'')+'>'+loop(cs.length,i=>'<stop offset="'+i/(cs.length-1)+'" stop-color="#'+cs[i]+'"/>')+'</linearGradient>'
 }
 const steel='url(#steel68)',pots='url(#tin68)',cup='url(#ivory68)';
 return `<svg viewBox="0 0 400 292" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" width="400" height="292">
 <defs>
 ${grad('steel','484341 978373 f8e8b8 fffdea c1baa3 909692 555b5b 313d40 787977 edd6ad 51463a')}
 ${grad('tin','47483e 9d917e f9eac4 fffff4 e8dfc5 b1b2a5 7c827e 566162 40494a 8a9390 d8c499 55483d')}
 ${grad('ivory','93765a e1cbaa fff8df fffef0 fffbe9 f8e9cb ebd5b4 bd9e7a')}
 ${grad('gold','94602a fadd81 fffab9 df9d35 a46222 f5c561 9f6133')}
 ${grad('wood','e9ac5e 96502c 632d20 411f17',true)}
 ${grad('wall','193931 2e715e 347461 144538 0d2d29',true)}
 ${grad('table','b4693e da9859 fac87b e8a257 b06333',true)}
 ${grad('ruby','6b1616 bb301e e14e2a b92013 8e1a14 581717')}
 ${grad('sock','f2ca89 c5813f a65a25 632711',true)}
 ${grad('latte','733514 ae4f1a dd8934 eba855',true)}
 ${grad('flow','7f2d05 db7522 ffc462 c35a0b 883103')}
 ${grad('milk','c68e46 fce6ac ffffe5 ffeabb d4a266')}
 ${grad('fur','ffcc74 f8a43d dc732a',true)}
 <radialGradient id="sun68" cx=".12" cy=".08" r=".9"><stop stop-color="#fff292" stop-opacity=".6"/><stop offset="1" stop-color="#f5db89" stop-opacity="0"/></radialGradient>
 <radialGradient id="shade68"><stop stop-color="#301708" stop-opacity=".83"/><stop offset="1" stop-color="#401908" stop-opacity="0"/></radialGradient>
 <pattern id="tile68" width="48" height="40" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="45.5" height="37" rx="4" stroke="#092c23" stroke-opacity=".36" stroke-width="2" fill="#ffffff" fill-opacity=".04"/><path d="M3 34V5Q3 3 7 3H43" stroke="#b0ffcd" stroke-opacity=".23" stroke-width="2" fill="none"/><path d="M5 37H42Q45 37 45 34V5" stroke="#0e3020" opacity=".45" stroke-width="2" fill="none"/></pattern>
 <g id="bud68">
 <path d="M-3 2Q-23 -17 -28 -1Q-23 8 -4 6Q-16 9 -13 21Q1 19 1 7Q20 15 26 0Q14 -6 6 3" fill="#18715a"/>
 <path d="M-23 1L-3 5M-3 7L-10 17M9 5L20 2" stroke="#92b258" stroke-width="1.7"/>
 ${loop(6,i=>'<ellipse rx="7.8" ry="10" cy="-8" fill="'+(i%2?'#cf2f27':'#e74335')+'" transform="rotate('+60*i+')"/>')}
 <circle r="10" fill="#a51c22"/><path d="M-8 1Q-2 -14 8 -4Q8 8 -2 6Q-7 0 2 -2" stroke="#ff8670" fill="none" stroke-width="3"/><circle r="2.6" fill="#ffdc5f"/></g>
 <g id="cat68" stroke="#65331b" stroke-width="2.1" stroke-linejoin="round">
 <path d="M-41 1Q-48 -20 -42 -42Q-39 -48 -18 -31Q0 -38 19 -31Q40 -48 43 -41Q48 -19 42 2C55 47 -57 46 -41 1" fill="url(#fur68)"/>
 <path d="M-37 -19L-37 -34L-25 -26M37 -19L37 -34L25 -26" fill="#ed845f" stroke="#ca592c"/>
 <path d="M-16 -30Q-11 -11 -8 -32M-5 -33Q0 -6 5 -33M8 -32Q11 -11 16 -30" fill="#b44e22" stroke="none"/>
 <path d="M-38 10Q-36 1 -18 4Q-8 4 0 -10Q10 4 18 4Q36 0 38 10C34 37 -32 38 -38 10" fill="#fff7d8" stroke="none"/>
 <g fill="#382612" stroke="none" class="eyes68"><ellipse cx="-18" cy="-4" rx="5" ry="6.4"/><ellipse cx="18" cy="-4" rx="5" ry="6.4"/><path d="M-21 -6h3M15 -6h3" stroke="#fffde4" stroke-width="3"/></g>
 <path d="M-9 8Q-6 15 0 7Q6 15 9 8M0 7V3" stroke-linecap="round" fill="none"/><path d="M-3 2H3L0 5Z" fill="#a24032"/>
 <path d="M-30 6l-20 -3M-31 11l-16 3M30 6l20 -3M31 11l16 3" fill="none" stroke-linecap="round" stroke-width="1.6"/>
 <path d="M-29 4h6M23 4h6" stroke="#ed8861" stroke-width="5" stroke-linecap="round"/>
 </g>
 <g id="saucer68">
 <ellipse cx="205" cy="265" rx="134" ry="24" fill="url(#shade68)"/>
 <path d="M89 246Q93 274 201 274Q298 274 311 246" fill="${cup}" stroke="#79502c" stroke-width="1.3"/>
 <ellipse cx="200" cy="246" rx="111" ry="23.5" fill="#fffbe0" stroke="#986432" stroke-width="1.7"/>
 <ellipse cx="200" cy="246" rx="105" ry="20.5" fill="none" stroke="#0b6952" stroke-width="3"/>
 <ellipse cx="200" cy="246" rx="99" ry="17.5" fill="${cup}" stroke="#bd9138" stroke-width="1"/>
 <ellipse cx="200" cy="248" rx="74" ry="14" fill="url(#shade68)"/>
 </g>
 <g id="fizz68">${loop(26,i=>{let a=i*2.399;return '<circle cx="'+(200+Math.cos(a)*(i%3===0?45:51))+'" cy="'+(181+12*Math.sin(a))+'" r="'+(i%4*.46+.55)+'" fill="#ffdaa0" opacity=".81"/>'})}</g>
 <path id="twinkle68" d="M0 -12Q1 -1 9 0Q1 2 0 12Q-1 2 -9 0Q-1 -1 0 -12" fill="#fff7bb"/>
 </defs>
 <path fill="url(#wall68)" d="M0 0H400V292H0Z"/><path fill="url(#tile68)" d="M0 0H400V230H0Z"/>
 <path d="M-28 111L88 0H140L-1 141M0 148L154 0H161L0 159M20 168L192 0H217L43 169" fill="#fff5be" opacity=".12"/>
 <path fill="url(#sun68)" d="M0 0H400V200H0Z"/>
 <path d="M0 160H400V191H0" fill="#09251e" opacity=".56"/>
 <path d="M0 166H400V184H0" fill="url(#wood68)"/><path d="M0 168H400" stroke="#ffce87" stroke-width="2"/>
 <g transform="translate(21 12) rotate(-4 20 42)">
 <rect x="2" y="5" width="41" height="87" rx="4" fill="#052e23" opacity=".32"/>
 <rect x="0" y="0" width="41" height="87" rx="4" fill="#9b241a" stroke="#f9d87a" stroke-width="2"/>
 <rect x="4" y="4" width="33" height="79" rx="2" fill="none" stroke="#f0b24e"/>
 <text x="20.5" y="33" text-anchor="middle" font-size="23" font-family="serif" font-weight="900" fill="#ffeb9b">喵<tspan x="20.5" dy="26">記</tspan></text>
 <path d="M10 71H31M20 66L25 71 20 76 15 71Z" stroke="#dfad4e" fill="#f9cf64"/></g>
 <g opacity=".85" transform="translate(347 118)">
 <ellipse cx="20" cy="45" rx="27" ry="5" fill="#151b11"/><rect x="-1" width="44" height="45" rx="5" fill="#9f3523"/><rect x="3" y="2" width="35" height="40" rx="4" fill="#d66023"/>
 <path d="M0 6H42M0 37H42" stroke="#e9b250" stroke-width="2"/><circle cx="20" cy="21" r="11" fill="#f8cf78"/><path d="M18 28Q10 16 28 13Q27 28 18 28M15 31L23 19" fill="#325d30" stroke="#326744"/>
 <rect x="-3" y="-6" width="47" height="8" rx="3" fill="url(#gold68)"/></g>
 <g transform="translate(57 144) rotate(-9) scale(.81)">
 <use xlink:href="#cat68"/>
 <path d="M-29 -30Q-47 -46 -28 -53Q-20 -70 -5 -61Q10 -75 21 -58Q44 -58 29 -36L27 -24Q-3 -30 -29 -24Z" fill="url(#ivory68)" stroke="#774828" stroke-width="2.4"/>
 <path d="M-29 -30Q-8 -38 27 -31M-9 -44L-8 -35M11 -45L9 -35" stroke="#b68f5d" stroke-width="2" fill="none"/>
 </g>
 <path fill="url(#table68)" d="M0 182H400V292H0Z"/>
 <path stroke="#fff6c8" stroke-width="1.6" d="M0 183H400"/>
 ${loop(30,i=>'<path d="M'+((i*317%511)-130)+' '+(185+i*3.6)+'q75 -2 160 0" fill="none" stroke="'+(i%2?'#93441e':'#fff6b8')+'" stroke-width="'+(.55+i%3*.33)+'" opacity=".29"/>')}
 <path d="M0 216H400M0 267H400" stroke="#a36438" stroke-width="1.3"/><path d="M0 218H400M0 269H400" stroke="#ffed9d" opacity=".65"/>
 ${[37,83].map(x=>'<g transform="translate('+x+' 167)"><path d="M-11 4C-13 -14 13 -15 11 4Q8 13 0 8Q-8 13 -11 4" fill="#fff5d1" stroke="#784329" stroke-width="1.8"/><path d="M-4 8V3M4 8V3" stroke="#d5a56b" stroke-width="2"/></g>').join('')}
 <g transform="translate(325 225) rotate(23)"><ellipse cx="14" cy="2" rx="12" ry="21" fill="#7c411f" opacity=".4"/><path d="M9 4L8 60Q14 68 19 60L16 4" fill="${steel}" stroke="#6a4828"/>
 <ellipse cx="13" cy="-4" rx="12" ry="19" fill="${steel}" stroke="#f5dcaa"/><ellipse cx="13" cy="-5" rx="9" ry="15" fill="${pots}"/><path d="M6 -5Q9 10 13 8" stroke="#ffecba" stroke-width="2" fill="none"/></g>
 <g class="strain68">
 <ellipse cx="207" cy="260" rx="111" ry="20" fill="url(#shade68)"/>
 <path d="M264 199Q322 172 300 223Q292 242 263 237" stroke="#40312a" stroke-width="12" fill="none"/><path d="M264 197Q322 172 300 221Q290 240 263 235" stroke="#b4a590" stroke-width="4" fill="none"/>
 <path d="M130 197L113 183L131 187Q203 181 268 191L273 248C274 270 127 269 127 248Z" fill="${pots}" stroke="#493a2b" stroke-width="2"/>
 <path d="M129 242Q197 262 271 242M134 210Q204 229 268 210" fill="none" stroke="#393326" stroke-width="2" opacity=".56"/>
 <path d="M129 245Q197 265 271 245M134 213Q204 232 268 213" fill="none" stroke="#fff6c8" stroke-width="2"/>
 <ellipse cx="200" cy="191" rx="68" ry="15" fill="#311808" stroke="url(#steel68)" stroke-width="6"/>
 <path d="M143 147Q149 208 200 205Q249 211 257 147Z" fill="url(#sock68)" stroke="#55280d" stroke-width="2"/>
 ${loop(15,i=>'<path d="M'+(150+i*7)+' 154L'+(170+i*4)+' '+(189+(i%4)*3)+'l-4 -32" fill="'+(i%2?'#ffdf9a':'#65220a')+'" opacity=".19"/>')}
 <path d="M144 148L78 202" stroke="#674429" stroke-width="9"/><path d="M144 146L78 200" stroke="#f3ce90" stroke-width="3"/>
 <path d="M118 168L65 212" stroke="#502515" stroke-width="19" stroke-linecap="round"/><path d="M116 166L63 210" stroke="#b85b27" stroke-width="12" stroke-linecap="round"/><path d="M110 167L63 207" stroke="#f4984e" stroke-width="3" stroke-linecap="round"/>
 <ellipse cx="200" cy="149" rx="58" ry="16" fill="#57210c" stroke="#e4bd89" stroke-width="5"/>
 <ellipse cx="200" cy="150" rx="52" ry="11" fill="#782805" stroke="#a95d19" stroke-width="2"/>
 <use xlink:href="#fizz68" transform="translate(16 -2) scale(.92 .84)"/>
 </g>
 <g class="china68">
 <use xlink:href="#saucer68"/>
 <path d="M259 196C332 142 317 226 265 228" fill="none" stroke="#805426" stroke-width="21"/>
 <path d="M259 196C332 142 317 226 265 228" fill="none" stroke="${cup}" stroke-width="18"/>
 <path d="M266 191C318 149 317 210 278 222" fill="none" stroke="#ffffec" stroke-width="4" stroke-linecap="round"/>
 <path d="M157 229V246C157 260 243 260 243 246V229Z" fill="${cup}" stroke="#684529"/>
 <path d="M159 245Q202 260 241 245" fill="none" stroke="#227653" stroke-width="3"/>
 <path d="M126 179C130 240 156 248 200 248C244 248 270 240 274 179Z" fill="${cup}" stroke="#70472a" stroke-width="1.5"/>
 <path d="M130 194Q200 220 270 194" fill="none" stroke="#0c6b58" stroke-width="4"/>
 <path d="M131 199Q200 225 269 199" fill="none" stroke="#bd9137" stroke-width="1.6"/>
 <use xlink:href="#bud68" transform="translate(163 221) scale(.65) rotate(19)"/>
 <use xlink:href="#bud68" transform="translate(237 221) scale(-.65 .65) rotate(19)"/>
 <circle cx="200" cy="224" r="22" fill="#117159" stroke="#d39b47" stroke-width="2.5"/><circle cx="200" cy="224" r="18" fill="none" stroke="#fff4b1"/>
 <use xlink:href="#cat68" transform="translate(200 225) scale(.32)"/>
 <ellipse cx="200" cy="179" rx="74" ry="20" stroke="#896039" stroke-width="1.7" fill="#fffbe3"/>
 <ellipse cx="200" cy="179" rx="71" ry="18" stroke="#237659" stroke-width="2.4" fill="#f7eacb"/>
 <ellipse cx="200" cy="179" rx="66" ry="15.6" fill="url(#ivory68)" stroke="#d6b388" stroke-width="1.4"/>
 <g class="liquid68"><ellipse cx="200" cy="181" rx="61" ry="13.6" fill="#ffedbb"/>
 <g class="mixed68"><ellipse cx="200" cy="181" rx="61" ry="13.6" fill="url(#latte68)"/><use xlink:href="#fizz68"/>
 <path d="M156 181Q180 163 229 175M242 183Q221 195 183 189" fill="none" stroke-linecap="round" stroke-width="2.6" stroke="#ffd48a"/></g></g>
 <path d="M129 182Q140 195 179 196" stroke="#fffdeb" stroke-width="2.8" fill="none"/>
 </g>
 <g class="mist68" stroke="#fff7d3" stroke-linecap="round" fill="none" opacity=".66">
 ${loop(3,i=>'<path d="M'+(167+31*i)+' '+(141-(i%2)*8)+'c-17 -15 17 -24 1 -44" stroke-width="'+(3+i)+'"/>')}
 </g>
 <g class="plume68">
 <path class="pour68" d="M200 70Q196 81 200 148" fill="none" stroke="url(#flow68)" stroke-width="7" stroke-linecap="round"/>
 <path class="shine68" d="M200 70Q196 81 200 148" fill="none" stroke="#ffcf7e" stroke-width="1.9" stroke-linecap="round" stroke-dasharray="10 4 5 6"/>
 <g class="splash68" transform="translate(200 148)"><ellipse rx="21" ry="4.3" fill="none" stroke="#ffde89" stroke-width="1.6"/><ellipse rx="11" ry="2.8" fill="#ffbc56"/>
 ${loop(6,i=>'<ellipse cx="'+((i%2?1:-1)*(8+i*3))+'" cy="'+(-7-(i%3)*6)+'" rx="1.9" ry="3.1" fill="#ffc168" transform="rotate('+(i%2?19:-16)+')"/>')}</g></g>
 <g class="guide68"><path d="M200 74V166" stroke="#ffedab" stroke-width="2" stroke-dasharray="5 4"/><path d="M193 161H207L200 171Z" fill="#ffedab"/>
 <ellipse cx="200" cy="180" rx="8" ry="4" fill="#ae3925" stroke="#fff9dc" stroke-width="2"/></g>
 <g class="aimring68" stroke="#127050" fill="#66f2a9" fill-opacity=".37"><ellipse cx="200" cy="180" rx="14" ry="7" stroke-width="2.4"/><circle cx="200" cy="180" r="3"/></g>
 <g class="kettle68" stroke="#423020" stroke-width="1.8" stroke-linejoin="round">
 <path d="M306 47Q353 30 348 63Q345 90 321 93" stroke="#201e1b" fill="none" stroke-width="14"/>
 <path d="M310 45Q352 30 349 60L344 76" stroke="#6b4c32" fill="none" stroke-width="7"/>
 <path d="M314 42Q352 29 350 56" stroke="#c7894d" fill="none" stroke-width="2.6"/>
 <path d="M254 72C222 88 227 48 193 61L199 72C220 62 214 111 253 103Z" fill="${pots}"/>
 <path d="M248 78C226 87 223 54 201 63" stroke="#fff5cc" stroke-width="4" fill="none"/>
 <path d="M244 96C227 99 221 71 210 70" stroke="#474841" stroke-width="3" fill="none"/>
 <path d="M193 61Q202 61 202 72L198 73Z" fill="#492b16"/>
 <path d="M249 39Q247 50 245 55L235 103C231 126 330 126 326 103L316 49L314 39Z" fill="${pots}"/>
 <path d="M238 92Q282 104 323 88V105Q282 127 236 105Z" fill="#b8722d" stroke="none" opacity=".28"/>
 <path d="M246 56Q280 68 317 56M236 103Q280 121 326 103" stroke="#383831" stroke-width="2.6" fill="none"/>
 <path d="M247 59Q279 72 317 59M236 106Q279 124 326 106" stroke="#fff7d9" stroke-width="2.1" fill="none"/>
 <path d="M254 66L249 97M312 67L317 94" stroke="#fffbdc" stroke-width="3" stroke-linecap="round" opacity=".78"/>
 <rect x="268" y="73" width="28" height="20" rx="5" fill="#155c48" stroke="#a37635"/>
 <path d="M273 80L278 85 282 77 286 85 291 80 289 89H275Z" fill="#ffdb73" stroke="none"/>
 <ellipse cx="281" cy="40" rx="35" ry="10" fill="${steel}"/>
 <path d="M249 39Q261 21 281 23Q300 20 313 39Q284 51 249 39" fill="${pots}"/>
 <ellipse cx="282" cy="26" rx="12" ry="4" fill="#73452a"/><path d="M276 26L272 18Q282 10 292 18L288 26Z" fill="url(#wood68)"/>
 <ellipse cx="282" cy="17" rx="10" ry="3.5" fill="#8c592c"/><path d="M275 16Q279 14 284 16M257 35Q263 28 267 29" stroke="#fff9c8" stroke-linecap="round" fill="none"/>
 </g>
 <g class="can68" transform="translate(200 70) rotate(-52) translate(-5 -5)" stroke="#613718" stroke-width="1.6">
 <path d="M0 0H82V95Q41 111 0 95Z" fill="url(#ruby68)"/>
 <path d="M0 20Q41 33 82 20V74Q41 87 0 74Z" fill="${cup}" stroke="none"/>
 <path d="M0 16Q41 29 82 16M0 78Q41 91 82 78" stroke="#ffd974" fill="none" stroke-width="2"/>
 <circle cx="41" cy="40" r="21" fill="#106859" stroke="#dfad4e" stroke-width="2"/>
 <use xlink:href="#cat68" transform="translate(41 42) scale(.4)"/>
 <text x="41" y="76" font-weight="900" text-anchor="middle" fill="#a82e1d" font-size="16" stroke="none">喵記淡奶</text>
 <path d="M0 2V8Q41 22 82 8V2" fill="${steel}"/><ellipse cx="41" rx="41" ry="9.3" fill="${steel}"/>
 <ellipse cx="41" rx="33" ry="6.2" stroke="#fff6cb" fill="none"/>
 <ellipse cx="9" cy="1.8" rx="6.4" ry="2.9" fill="#552811"/>
 <path d="M0 91Q41 104 82 91V98Q41 112 0 98Z" fill="${steel}"/>
 </g>
 <g class="stars68">${[[115,155,1.35],[132,130,.7],[285,156,.9],[255,115,1.4],[310,130,.55],[160,106,.56]].map(([x,y,s])=>'<use xlink:href="#twinkle68" transform="translate('+x+' '+y+') scale('+s+')"/>').join('')}</g>
 </svg>`
}

function createTea67(api,say){
 let box,art,action,hint,pin,stamp,job,phase,pulls,from,held,finish,idle,raf,ptr,y0,scale,peak,plan,aimAt,zone,score,marks,tools,finishedAt,placed,amount,slide;
 const $=s=>box.querySelector(s),clip=x=>Math.max(0,Math.min(1,x)),now=()=>performance.now();
 const set=(el,v)=>{if(el.textContent!==v)el.textContent=v};
 const move=(el,x,y)=>el.setAttribute('transform','translate('+x+' '+y+')');
 function layout(){
  box=document.createElement('dialog');box.id='tea67';box.setAttribute('aria-labelledby','teaTitle67');
  box.innerHTML=`<header><div><small>旺角總店　✦　茶水檔</small><h2 id="teaTitle67">港式奶茶</h2></div><button type="button" class="back67">交返廚房</button></header>
  <nav aria-label="製作步驟"><span><i>1</i>拉茶</span><span><i>2</i>落奶</span><span><i>3</i>斟茶</span></nav>
  <div class="art67">${counter68()}<b class="flag68"></b></div>
  <section><b aria-live="polite" class="hint67"></b>
  <div class="rail68"><div class="zone68"></div><i></i></div>
  <button type="button" class="go67"></button><small class="stamp67"></small></section>`;
  document.body.append(box);
  art=$('.art67');hint=$('.hint67');action=$('.go67');pin=$('.rail68 i');zone=$('.zone68');stamp=$('.stamp67');score=$('.flag68');
  marks=[1,2,3].map(i=>$('nav span:nth-child('+i+') i'));
  tools={};for(const name of ['kettle','pour','shine','splash','liquid','guide','can','mixed'])tools[name]=$('.'+name+'68');
  $('.back67').onclick=()=>leave();box.oncancel=e=>{e.preventDefault();leave()};
  box.oncontextmenu=e=>e.preventDefault();
  window.addEventListener('blur',()=>{if(job)leave()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&job)leave()});
  for(const el of [art,action]){
   el.onpointerdown=e=>{
    if(!job||ptr!=null||held||e.button!==0||phase>2)return;
    e.preventDefault();e.stopPropagation();
    if(phase===2){tilt();return}
    el.setPointerCapture(e.pointerId);
    ptr=e.pointerId;slide=phase===0&&el===art;
    if(slide){y0=e.clientY;scale=Math.max(55,Math.min(126,art.getBoundingClientRect().height*.44));peak=0}
    start()
   };
   el.onpointermove=e=>{
    if(!slide||ptr!==e.pointerId||!held||phase!==0)return;
    const x=clip((y0-e.clientY)/scale);
    peak=Math.max(peak,x);
    if(peak>=.26&&x<=peak-.18){
     pull(peak);
     if(phase===0){y0=e.clientY;peak=0;from=now()}
     else ptr=null
    }else if(x<.08&&peak<.26)y0=e.clientY;
    else if(peak<.08)y0=Math.max(y0,e.clientY)
   };
   el.onpointerup=e=>{
    if(e.pointerId!==ptr)return;
    ptr=null;
    if(phase===0&&slide){
     if(peak>=.26)pull(peak);
     else if(!pulls.length)set(hint,'向上掃高啲，或者按住下面個掣');
     held=false;slide=false;peak=0
    }else release()
   };
   el.onpointercancel=el.onlostpointercapture=e=>{
    if(ptr!==e.pointerId)return;
    ptr=null;if(phase===1&&held)leave();else held=slide=false
   }
  }
  action.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat&&ptr==null&&!held){slide=false;start()}}};
  action.onkeyup=e=>{if((e.key===' '||e.key==='Enter')&&ptr==null){e.preventDefault();release()}};
  action.onclick=e=>{if(!e.detail&&job&&ptr==null){slide=false;if(held)release();else start()}};
 }
 function arm(){clearTimeout(idle);idle=setTimeout(()=>leave(),19800)}
 function leave(done=false){
  if(!job)return;
  if(!done&&phase<4)api.make(job,'cancel');
  clearTimeout(idle);clearTimeout(finish);cancelAnimationFrame(raf);
  held=slide=false;ptr=job=null;box.close();
  if(!done&&phase<4)say('交返廚房 · 自動繼續')
 }
 function show(n,msg,title,desc,flag){
  phase=n;box.dataset.step=n;box.dataset.hit='';box.dataset.flow=0;
  set(hint,msg);set(action,title);set(stamp,desc);set(score,flag);
  action.disabled=n>2;
  if(n<3){const [a,b]=plan.zones[n];zone.style.left=a*100+'%';zone.style.width=(b-a)*100+'%';pin.style.left='0%'}
  arm()
 }
 function mark(n,good){
  set(marks[n],good?'★':'·');marks[n].dataset.hit=good?'yes':'no'
 }
 function progress(v){
  pin.style.left=100*v+'%';
  const hit=plan.hit(phase,v);
  if(box.dataset.hit!==String(hit))box.dataset.hit=String(hit);
  if(phase===2)return;
  if(held&&(!slide||v>.12))set(hint,hit?(slide?'啱高度！掃返落嚟':'啱啱好！放手'):v>plan.zones[phase][1]?(phase===0?'高咗少少，收壺':'夠奶喇，放手'):phase===0?'再高少少…':'繼續落奶…')
 }
 function pour(x,y,endX,endY){
  const d='M'+x+' '+y+'Q'+(x-5)+' '+(y+8)+' '+endX+' '+endY;
  tools.pour.setAttribute('d',d);tools.shine.setAttribute('d',d);move(tools.splash,endX,endY)
 }
 function tick(){
  if(!job)return;
  if(phase<4&&!api.brewing(job)){leave();return}
  const elapsed=now()-from;
  if(phase===0){
   const x=held?(slide?peak:clip(elapsed/plan.liftMs)):0;
   const d=54-x*62;move(tools.kettle,0,d);pour(200,70+d,200,149);
   progress(x);if(x>=1&&!slide)release()
  }else if(phase===1){
   const x=held?clip(elapsed/plan.milkMs):0;
   progress(x);tools.liquid.style.transform='scale('+(x?(.23+x*.69):0)+')';
   if(x>=1)release()
  }else if(phase===2){
   const x=plan.aim(now()-aimAt),dx=(x-.5)*94;
   progress(x);move(tools.kettle,dx,0);move(tools.guide,dx,0)
  }else if(phase===3){
   const t=clip((now()-placed)/610),dx=94*(amount-.5)*(1-t);
   move(tools.kettle,dx,0);pour(200+dx,70,200+dx*.89,181);
   tools.liquid.style.transform='scale('+(1-(1-tools.level)*(1-t))+')';tools.mixed.style.opacity=clip(t*1.8)
  }else return;
  raf=requestAnimationFrame(tick)
 }
 function start(){
  if(!job||held||phase>2)return;
  if(phase===2){tilt();return}
  if(phase===1){const r=api.make(job,'milk');if(!r)return;from=r.t;box.dataset.flow=1}
  else from=now();
  arm();held=true
 }
 function release(){
  if(!held)return;
  held=false;
  if(phase===0)pull(clip((now()-from)/plan.liftMs));
  else if(phase===1)stopMilk()
 }
 function pull(x){
  const r=api.make(job,'pull',x);
  if(!r){set(hint,'按耐少少，到綠色先放手');return}
  api.chime68(r.hit,pulls.length);pulls.push(r.hit);
  if(pulls.length===2){
   held=slide=false;mark(0,pulls.every(Boolean));
   tools.liquid.style.transform='scale(0)';pour(201,68,200,181);
   show(1,plan.taste+' · 入綠色放手','按住落奶','睇住綠色位置，每杯口味有分別',plan.taste)
  }else{
   set(hint,r.hit?'啱高度！再拉一次':x<.56?'矮咗少少，再拉高啲':'太高喇，今次早啲停');
   set(score,'拉茶　1 / 2');set(action,'再拉一次');arm()
  }
 }
 function stopMilk(){
  const r=api.make(job,'stop');box.dataset.flow=0;
  if(!r){set(hint,'按耐啲，到綠色先放手');return}
  tools.level=.23+r.level*.69;tools.liquid.style.transform='scale('+tools.level+')';
  aimAt=r.t;mark(1,r.hit);api.chime68(r.hit,2);
  show(2,'對準杯心就撳！','斟入杯','等壺嘴移到中間，指針入綠色再撳',r.hit?'奶量啱啱好':r.level<plan.zones[1][0]?'少咗奶':'多咗奶')
 }
 function tilt(){
  const r=api.make(job,'tilt');if(!r)return;
  amount=r.x;placed=r.t;mark(2,r.hit);api.chime68(r.hit,3);
  tools.mixed.style.opacity=0;pour(200+(r.x-.5)*94,70,200,181);
  show(3,'撞緊茶…','出餐中','',r.hit?'正中杯心！':'偏咗少少');
  finish=setTimeout(()=>{
   const result=api.make(job,'finish');if(!result)return leave();
   const {stars,quality,extra,combo,tip}=result;
   const text=['順口奶茶','香濃奶茶','香滑奶茶','金牌奶茶'][stars]+(extra?'　+$'+extra:'');
   tools.liquid.style.transform='scale(1)';tools.mixed.style.opacity=1;
   show(4,text,'已放上出餐口','品質 +'+quality+'　·　'+combo+' 連擊　·　小費 +'+tip+'%', '★'.repeat(stars)+'☆'.repeat(3-stars));
   say(text);finish=setTimeout(()=>leave(true),1250)
  },670)
 }
 return {open(j){
  if(job)return;
  plan=api.make(j,'start');if(!plan)return;
  if(!box)layout();
  job=j;ptr=null;held=slide=false;pulls=[];peak=0;from=now();
  marks.forEach((m,i)=>{set(m,String(i+1));m.dataset.hit=''});
  show(0,'拉到綠色，放手收壺','按住拉茶','亦可以喺畫面上掃到綠色，再掃落嚟','拉茶　0 / 2');
  box.showModal();action.focus({preventScroll:true});tick()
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
