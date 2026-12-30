// Metres in world space. The dining editor and the save format keep the original
// grid. Both renderers, the touch overlays and the routing code use these anchors.
const MKSpace460=Object.freeze({
  floorY:.062, benchY:.382, passY:.78,
  pitch:1.30, gap:.78, benchZ:-8.70, cookZ:-9.70, passZ:-5.10,
  pickupZ:-3.90, gridZ:-4.035, doorZ:-3.91, handoffZ:-6.25, stoveZ:-7.51,
  roomX:14.25, rearShift:2.85, passShift:.75, wallEnd:13.25
});
function back460(z){return z-MKSpace460.rearShift}
function guestGate460(edge){return Math.max(9.35,edge+1.88)}

// Restaurant proceeds and one-off HQ grants use separate ledgers.
const Pilot120=(()=>{
 const fresh=()=>({pot:0,paid:0,round:0,run:-1,total:0,hits:0,last:0,sprint:0,turns:0,score:0,best:0,failed:0,grants:0});
 const valid=p=>p==null||Object.entries(fresh()).every(([k])=>Number.isSafeInteger(p[k])&&p[k]>=(k==='run'?-1:0)&&p[k]<=({sprint:1,score:20,best:20,turns:19,pot:36000,round:9,run:1,total:90,hits:90,last:90,failed:100000,grants:21600}[k]??1e14))&&p.score<=p.turns&&(!p.sprint||p.round===9)&&p.hits<=p.total&&p.grants===earned(p.round)&&!(p.round===9&&p.run!==-1);
 const earned=r=>Math.min(3,r)*1800+Math.max(0,Math.min(r-3,3))*2400+Math.max(0,r-6)*3000;
 const stages=['上班族快餐','茶記雙拼','商廈午宴'];
 function mission(p){
   if(p.round>=9)return null;
   const g=Math.floor(p.round/3),i=p.round%3;
   const limit=[60,80,90][g],reward=earned(p.round+1)-earned(p.round);
   const sec=[19,15,12][i],price=[60,80,100][i];
   const goals=[
    [[36,40,42][i],sec+' 秒內齊餐','精簡慢菜，先清出餐口。'],
    [[38,44,49][i],'同一枱有最少兩款餐','解鎖飲品同主食。'],
    [[38,42,45][i],'每枱扣成本剩 $'+price,'睇定價同食材，已扣食材、租金同雜費。']
   ];
   const hand=[
    [10+3*i,'親手送到枱','預留下一份餐，拖去綠圈。'],
    [4+i,'沖茶或斬料 ≥2★','奶茶或叉燒飯做到 2 星或以上，埋單先計。'],
    [10+2*i,'有幫手兼兩款餐','同一枱有最少兩款餐，連撳 3 下或拖餐。']
   ];
   return {g,i,sec,price,name:stages[g],limit,reward,paths:[goals[g],hand[g]]}
 }
 const state=w=>w.pilot120??=fresh();
 const available=w=>w.current===0&&(w.shops.length===1||(w.pilot120?.round??0)<9||w.pilot120?.sprint===1)&&w.shops[0].mode60==='house'&&Owner110.info(w.owner110).lv>=35;
 function choose(w,route){
   if(!available(w)||![-1,0,1].includes(route))return false;
   const p=state(w);if(p.round>=9||p.run===route)return false;
   p.run=route;p.total=p.hits=p.last=0;return true
 }
 // A settled order builds a limited tip allowance for later orders.
 // Amounts in cents. No grants for idle timers, clicks alone or unsold stock.
 function tip(w,items){
   if(w.current!==0||w.shops[0].mode60!=='house'||Owner110.info(w.owner110).lv<5)return 0;
   const p=state(w);let cost=0,capacity=0;
   for(const o of items){
    const base=Number.isFinite(o.price)?Math.min(999,Math.max(0,o.price)):0;
    cost+=base;
    if(o.hand67||o.chef70>0||o.serve70>0||o.tapped78===true)capacity+=base*(o.hand67?160:115);
   }
   const spend=Math.min(p.pot,Math.round(capacity));
   p.paid+=spend;p.pot=Math.min(36000,p.pot-spend+Math.round(cost*11));
   return spend
 }
 function start(w){
   const p=state(w);
   if(!available(w)||p.round!==9||p.sprint||w.shops.length!==1)return false;
   p.sprint=1;p.turns=p.score=0;return true
 }
 function settle(w,t,net){
   if(!w.pilot120||(!w.pilot120.sprint&&w.pilot120.run<0)||!t?.billItems?.length||t.ship||!Number.isFinite(t.waitT)||!available(w))return '';
   const p=state(w);
   if(p.sprint){
     if(t.billItems.some(o=>o.serve70>0))p.score++;
     if(++p.turns<20)return '';
     const n=p.score;
     p.best=Math.max(p.best,n);p.sprint=p.turns=p.score=0;
     if(n>=5)p.pot=36000;
     return '加場送到 '+n+' 枱 · '+(n>=5?'打賞池已補滿':'可以再試')
   }
   const m=mission(p);if(!m)return '';
   const items=t.billItems,pair=new Set(items.map(o=>o.idx)).size>=2;
   const hit=p.run===0?[t.waitT+(t.finishDelay||0)<=m.sec,pair,net>=m.price][m.g]:
     [items.some(o=>o.serve70>0),items.some(o=>[0,6].includes(o.idx)&&o.hand67&&o.grade68>=2),pair&&items.some(o=>o.hand67||o.serve70>0||o.chef70>0||o.tapped78)][m.g];
   p.total++;if(hit)p.hits++;
   const target=m.paths[p.run][0];
   if(p.hits>=target){
     p.grants+=m.reward;w.hq+=m.reward;
     p.round++;p.total=p.hits=p.last=0;
     if(p.round%3===0)p.run=-1;
     else return '總部 +$'+m.reward+' · 下一關 '+mission(p).paths[p.run][1];
     return m.name+' 達標 · 總部 +$'+m.reward
   }
   if(p.total>=m.limit){
     p.last=p.hits;p.failed++;p.total=p.hits=0;p.run=-1;
     return '試業 '+p.last+'/'+target+' 枱 · 撳阿喵免費再試'
   }
   return ''
 }
 return {start,fresh,valid,earned,state,available,choose,mission,tip,settle}
})();
// One owner across all shops. Only completed service earns repeatable XP.
// Training credit is awarded once, separate from the capped hands-on bonus.
const Owner110=(()=>{
 const oldMarks=[0,5,14,34,78,130,194,270,360,465,590,738,910,1100,1320,1565,1830,2120,2450,2830,3250,3710,4210,4750,5340,5980,6670,7410,8200,9040,9940,10900,11920,13000,14150,15360,16650,18000,19400,20900,23000,25400,28100,31100,34400,38000,42000,46500,51500,57000];
 const marks=[0,5,22,63,145,249,390,548,740,960,1130,1310,1500,1710,1930,2170,2420,2690,2980,3290,3620,3970,4350,4760,5200,5680,6200,6760,7380,8050,8770,9550,10350,11200,12100,13700,15400,17200,19000,20900,23000,25400,28100,31100,34400,38000,42000,46500,51500,57000];
 // Preserve all 50 earlier thresholds. Career XP is shared between shops.
 for(let i=0;i<70;i++)marks.push(marks.at(-1)+5600+i*60);
 const maxXP=marks.at(-1);
 const level=x=>{let a=0,b=marks.length;while(a<b){const m=(a+b)>>1;if(marks[m]<=x)a=m+1;else b=m}return a};
 const fresh=()=>({v120:1,keepPoints260:0,keptPaths260:0,part260:0,service:0,extra:0,study:0,credit:0,read:[],muted:false,legacy:false,recipes:0,chapter:0});
 const valid=a=>a==null||[['keepPoints260',45],['keptPaths260',7],['part260',3],['honour270',145],['district270',7]].every(([k,cap])=>a[k]==null||Number.isInteger(a[k])&&a[k]>=0&&a[k]<=cap)&&['service','extra','study','credit','recipes','chapter'].every(k=>Number.isSafeInteger(a[k])&&a[k]>=0&&a[k]<=1e9)&&Array.isArray(a.read)&&a.read.length<=100&&new Set(a.read).size===a.read.length&&a.read.every(x=>Number.isInteger(x)&&x>=0&&x<100)&&typeof a.muted==='boolean'&&typeof a.legacy==='boolean'&&(a.chosen121==null||typeof a.chosen121==='boolean')&&(a.style121==null||Number.isInteger(a.style121)&&a.style121>=0&&a.style121<11);
 const xp=z=>Math.min(maxXP,Math.max(z.credit,z.service+Math.min(z.extra,Math.floor(z.service*.4))+z.study));
 const info=z=>{const x=xp(z),lv=level(x);return {xp:x,lv,need:lv===marks.length?0:marks[lv]-x,frac:lv===marks.length?1:(x-marks[lv-1])/(marks[lv]-marks[lv-1])}};
 function resume(w){
  if(w.owner110){
   const z=w.owner110;
   if(z.v120!==1){
    const x=xp(z),k=oldMarks.filter(n=>n<=x).length-1;
    if(k>=0&&k<49){const f=(x-oldMarks[k])/(oldMarks[k+1]-oldMarks[k]);const bump=Math.max(0, Math.round(marks[k]+f*(marks[k+1]-marks[k]))-x);z.study+=bump;if(z.credit>=x)z.credit+=bump}
    z.v120=1
   }
   return z
  }
  const z=w.owner110=fresh(),s=w.shops[0];
  const sold=s.raw?.stations?.reduce((n,t)=>n+(t.sold||0),0)||0;
  z.legacy=!!(w.shops.length>1||sold||s.activeSales||s.lesson?.skip||s.lesson?.done||s.kit60);
  z.service=Math.min(57000,Math.round(sold*4.1));
  z.credit=w.shops.length>2?57000:w.shops.length>1?25400:z.legacy?10:0;
  z.chapter=s.guide90?.step||0;
  delete z.keepPoints260;Career260.migrate(w);
  return z
 }
 function check(w){
  const z=resume(w),s=w.shops[0];
  // Map access comes from the district record. Never replace owner XP or previous level credits.
  const step=s.guide90?.step||0;
  if(step>z.chapter){for(let i=z.chapter;i<step;i++)z.study+=[12,35,100,250,100,350,100,150,500][i]||0;z.chapter=step}
 }
 function paid(w,t){
   const z=resume(w);
   z.service=Math.min(maxXP,z.service+5+2*Math.min(24,t?.items?.length||0));
   if(t?.earned79?.express>0)z.extra=Math.min(maxXP,z.extra+50)
 }
 return {marks,maxXP,info,fresh,valid,paid,check,resume}
})();

// 0.10.0 Mong Kok. Benefit budgets are measured in effective seconds,
// cents or guest groups. Keep prices, cash settlement and elapsed time separate.
// One global ledger. Each branch is three independent lanes and a mastery stamp.
// v[] is a derived compatibility view for the pre-existing story and specials.
const Paths270=(()=>{
 const fees=[0,5,15,30],keys=['hand','finance','ops','mixed'];
 const copy=m=>m.map(r=>r.slice()),blank=()=>Array.from({length:3},()=>[0,0,0,0]);
 const shape=r=>Array.isArray(r)&&r.length===4&&r.every((a,i)=>Number.isInteger(a)&&a>=0&&a<=(i===3?1:3))&&(!r[3]||r.slice(0,3).every(n=>n===3));
 const legal=m=>Array.isArray(m)&&m.length===3&&m.every(shape);
 const units=r=>fees[r[0]]+fees[r[1]]+fees[r[2]]+10*r[3],cost=m=>m.reduce((a,r)=>a+units(r),0);
 const tiers=(m,old=false)=>m.map(r=>[5,10,25,old?45:75,100].filter(t=>units(r)>=t).length);
 const old=v=>v.map(n=>[[0,0,0,0],[1,0,0,0],[1,1,0,0],[2,1,1,0],[2,2,2,0],[3,3,3,1]][n].slice());
 const channel=(z,i,k)=>{
   if(z?.art790)return z.v[i];
   const r=z?.grid270?.[i];
   if(!r)return z?.v[i]||0;
   return r[3]?5:r[k]===3?4:r[k]===2?3:r[k]?z.v[i]>=2?2:1:0
 };
 const count=lv=>lv<10?0:lv<=105?5+Math.floor((lv-10)*75/95):80+Math.min(15,lv-105);
 const stars=z=>Math.min(7,z?.district270||0);
 const points=z=>Math.max(count(Owner110.info(z).lv)+5*Math.max(0,stars(z)-1),z.keepPoints260||0,z.honour270||0);
 const master=(z,i)=>!!((z.keptPaths260||0)&(1<<i))||Owner110.info(z).lv>=105&&stars(z)>=5;
 const accepts=(z,m)=>legal(m)&&cost(m)<=points(z)&&m.every((r,i)=>!r[3]||master(z,i));
 function sync(w){
   const z=w.owner110;if(!z)return;
   z.district270=Math.min(7,w.shops.filter(s=>s.stars130>0).length)
 }
 function migrate(w){
  sync(w);
  const z=w.owner110,t=w.shops[0]?.talent100;
  if(!t)return;
  if(!t.version280){
      const s=w.shops[0];
      if(t.v[2]===4){
        const keep=s.keep250||[0,0];
        s.keep250=[keep[0],Math.max(keep[1],Math.min(5,s.raw.P.serviceCount||s.raw.serviceCount||0,s.crew70?.front??6))]
      }
    }
  if(t.grid270){
    if(!t.version280){
      t.v=tiers(t.grid270);t.slots=t.slots270.map(m=>m&&tiers(m));t.version280=1
    }
    return
  }
  const fromLegacy=v=>{
    const m=old(v);
    if(v[0]===2)m[0]=[2,1,0,0];
    if(v[0]===4)m[0]=[3,2,2,0];
    return m
  };
  t.grid270=fromLegacy(t.v);t.slots270=t.slots.map(v=>v&&fromLegacy(v));
  t.v=tiers(t.grid270);t.slots=t.slots270.map(m=>m&&tiers(m));t.version280=1;
  for(const m of [t.grid270,...t.slots270]){
   if(!m)continue;
   z.honour270=Math.max(z.honour270||0,cost(m));
   m.forEach((r,i)=>{if(r[3])z.keptPaths260=(z.keptPaths260||0)|(1<<i)})
  }
 }
 function check(z,t){
  if(!t?.grid270)return false;
  if(t.art790!=null)return Tree790.valid(z,t)
  const same=(m,v)=>accepts(z,m)&&Array.isArray(v)&&v.length===3&&(tiers(m).every((n,i)=>v[i]===n)||(!t.version280&&tiers(m,true).every((n,i)=>v[i]===n)));
  return same(t.grid270,t.v)&&Array.isArray(t.slots270)&&t.slots270.length===3&&t.slots270.every((m,i)=>m===null?t.slots[i]===null:same(m,t.slots[i]))
 }
 function inc(m,i,j){
   if(!Number.isInteger(i)||!Number.isInteger(j)||!m[i]||j<0||j>3)return null;
   const next=copy(m);next[i][j]++;return legal(next)?next:null
 }
 function preset(z,k,i=0,src=blank()){
  if(k==='none')return blank();
  const first=['pair','plus','add'].includes(k)?i:keys.indexOf(k);
  if(![0,1,2,3].includes(first))return null;
  let m=k==='plus'||k==='add'?copy(src):blank();
  const visit=p=>{
    const r=m[p],min=Math.min(...r.slice(0,3));
    const j=min===3?3:r.indexOf(min),q=inc(m,p,j);
    if(!q||!accepts(z,q))return false;
    m=q;return true
  };
  if(first===3){for(let a=0;a<10;a++)for(const p of [0,2,1])visit(p)}
  else{
   for(let a=0;a<10;a++)if(!visit(first)||k==='add')break;
   if(k==='pair')for(let a=0;a<10;a++)if(!visit(first===2?0:2))break
  }
  return m
 }
 return {keys,copy,blank,check,migrate,points,count,units,cost,tiers,channel,accepts,master,stars,inc,sync,preset}
})();


// One owner, one pool. The 270 grid is a projection for old job, branch and
// challenge code. It is never added to the pool, nor are stored outfits.
const Tree790=(()=>{
 const sum=p=>p[0]+p[1]+p[2],indices=[0,2,1],slots=[0,1,2],milestones=[5,10,25,75,100];
 // Front-load small returns, preserve the hard endpoint at 100.
 const gain=n=>n+n*(100-n)/250;
 const levelPoints=l=>l<10?0:l-3+Math.floor((l-10)/55);
 function budget(o){
   const l=Owner110.info(o).lv;
   return Math.max(levelPoints(l)+5*Math.max(0,Paths270.stars(o)-1),Paths270.points(o)+(l>=10?Math.floor(l/5):0))
 }
 function rank(n){return n>=100?5:n>=75?4:n>=25?3:n>=10?2:n>=5?1:0}
 const grid=p=>indices.map(i=>[[0,0,0,0],[1,0,0,0],[1,1,0,0],[2,1,1,0],[3,3,2,0],[3,3,3,1]][rank(p[i])]);
 function project(t){
   const a=t.art790;
   t.version280=1;t.grid270=grid(a.p);t.v=Paths270.tiers(t.grid270);
   t.slots270=a.sets.map(x=>x?grid(x.p):null);t.slots=t.slots270.map(m=>m?Paths270.tiers(m):null);
   // v0.79.3: prep belongs to the owner, not the equipped build.
   if(t.v[0]<5)t.fire=0
 }
 const triple=a=>Array.isArray(a)&&a.length===3;
 const legal=(p,max)=>triple(p)&&p.every(n=>Number.isInteger(n)&&n>=0&&n<=100)&&sum(p)<=max;
 function valid(o,t){
   const b=t.art790,m=budget(o),pair=(a,p)=>Array.isArray(a)&&a.length===2&&a.every(p);
   const validPlan=x=>legal(x?.p,m)&&pair(x.slots,k=>k===-1||slots.includes(k)&&x.p[k]>=5)&&
      (x.slots[0]===-1||x.slots[0]!==x.slots[1]);
   const same=(x,g,v)=>x===null?g===null&&v===null:validPlan(x)&&triple(v)&&triple(g)&&indices.every((k,i)=>v[i]===rank(x.p[k])&&Array.isArray(g[i])&&g[i].length===4&&g[i].every((n,j)=>grid(x.p)[i][j]===n));
   return b?.v===1&&(b.guide791==null||[0,1,2,3].includes(b.guide791))&&
    (b.timed791==null||pair(b.timed791,(v,i)=>typeof v==='boolean'&&(!v||b.dur[i]>0)))&&validPlan(b)&&same(b,t.grid270,t.v)&&triple(b.sets)&&triple(t.slots270)&&b.sets.every((x,i)=>same(x,t.slots270[i],t.slots[i]))&&
    pair(b.cool,n=>Number.isFinite(n)&&n>=0&&n<=300)&&pair(b.dur,(n,i)=>Number.isFinite(n)&&n>=0&&n<=32&&n<=b.cool[i]&&(!n||b.slots[i]>=0&&b.slots[i]===b.used?.[i]))&&
    pair(b.used,i=>i===-1||slots.includes(i))
 }
 function install(o,s){
   const t=s.talent100;
   if(!t)return;
   // The first conversion happens before allocating or projecting any new plan.
   // Saved presets cannot confer benefits, and a zero carry-over is final too.
   if(t.keep793==null)t.keep793={
     rank:Math.max(t.auto===true?5:0,Math.min(5,Math.max(0,t.v?.[2]||0))),
     pair:(t.v?.[0]||0)>=3
   };
   const fresh=Owner110.info(o).lv<10&&!o.legacy&&!o.chosen121;
   if(t.art790){
     const a=t.art790;
     a.guide791??=fresh&&!sum(a.p)?0:3;
     a.timed791??=[false,false];
     return a
   }
   const src=s.boss490?.skills||{},max=budget(o),lv=Owner110.info(o).lv;
   const route=id=>[1,7].includes(id)?0:[13,19,37].includes(id)?1:[25,31,43].includes(id)?2:-1;
   const pair=f=>[f(0),f(1)],clock=(n,c)=>Number.isFinite(n)?Math.max(0,Math.min(n,c)):0;
   function merge(g,old){
     const p=g?indices.map(i=>Paths270.units(g[i])):[0,0,0],slots=[-1,-1];
     const ids=Array.isArray(old?.ids)?[...new Set(old.ids.filter(n=>Number.isInteger(n)&&n>=0&&n<48))].slice(0,Math.min(24,Math.floor(lv/5))):[];
     for(const id of ids){
       const k=id<12?0:id<24||id===36||id===37||id===46?1:2;
       if(p[k]<100&&sum(p)<max)p[k]++
     }
     for(let i=0;i<2;i++){
       const id=old?.slots?.[i],k=route(id);
       if(k<0||slots.includes(k)||!ids.includes(id))continue;
       if(p[k]<5&&sum(p)+5-p[k]<=max)p[k]=5;
       if(p[k]>=5)slots[i]=k
     }
     for(const k of [0,1,2])if(p[k]>=5&&slots.includes(-1)&&!slots.includes(k))slots[slots.indexOf(-1)]=k;
     return {p,slots}
   }
   const b=merge(t.grid270,src);
   b.v=1;b.sets=[0,1,2].map(i=>(t.slots270[i]||src.sets?.[i])?merge(t.slots270[i],src.sets?.[i]):null);
   b.cool=pair(i=>clock(src.cool?.[i],165));b.dur=[0,0];b.used=pair(i=>route(src.used?.[i]??src.slots?.[i]));
   for(let i=0;i<2;i++){
     const k=b.used[i],d=b.slots.indexOf(k);if(k<0||d<0)continue;
     b.cool[d]=Math.max(b.cool[d],clock(src.cool?.[i],165));
     if(route(src.slots?.[i])===k)b.dur[d]=Math.max(b.dur[d],Math.min(clock(src.dur?.[i],32),clock(src.cool?.[i],165)))
   }
   for(let i=0;i<2;i++)if(b.dur[i])b.used[i]=b.slots[i];
   if(t.cool>0){const i=Math.max(0,b.slots.indexOf(0));b.cool[i]=Math.max(t.cool,b.cool[i])}
   b.converted=!!(sum(b.p)||b.sets.some(Boolean)||src.ids?.length);
   b.guide791=fresh&&!b.converted?0:3;b.timed791=[false,false];t.art790=b;project(t);
   if(s.boss490?.skills)s.boss490.skills={};
   return b
 }
 return {budget,levelPoints,valid,legal,install,project,rank,sum,milestones,gain}
})();

const MK100=(()=>{
 const caps=[0,1,4,9,18,30], milestones=[[5,1],[20,2],[40,4],[75,6],[120,9],[180,12],[250,15],[340,18],[450,21],[600,24],[800,27],[1050,30],[1500,33],[2200,36],[3300,39],[5000,42],[8000,45]];
 const points=n=>milestones.reduce((v,[s,p])=>n>=s?p:v,0);
 const cost=v=>v.reduce((a,x)=>a+caps[x],0);
 const valid=v=>Array.isArray(v)&&v.length===3&&v.every(x=>Number.isInteger(x)&&x>=0&&x<=5)&&cost(v)<=45;
 const wageCut=[0,.03,.05,.065,.08,.12],foodCut=[0,.008,.018,.037,.048,.10];
 const ownerSteps793=[18,32,48,76,103],recipeCuts793=[0,.8,1.8,3,4,5.5];
 const recipe793=n=>recipeCuts793[Tree790.rank(n)];
 function ownerRank793(lv,old=0){
   return Math.max(old,lv<18?0:lv<32?1:lv<48?2:lv<76?3:lv<103?4:5)
 }
 const handServe=[32,39,48,60,74,97],handCook=[45,55,65,76,91,145];
 // Each of the final 25 points earns part of the old mastery increase.
 function bonus793(n,delivery=false){
   const a=delivery?handServe:handCook;
   if(!Number.isInteger(n)||n<0||n>100)return a[0];
   return n<=75?a[Tree790.rank(n)]:a[4]+Math.round((a[5]-a[4])*(n-75)/25)
 }
 // Keep all legacy tier values valid, including old prepared goods and sold dishes.
 const validBonus793=[false,true].map(delivery=>new Set(Array.from({length:101},(_,n)=>bonus793(n,delivery))));
 const earned793=(value,delivery=false)=>validBonus793[+delivery].has(value);
 // Same basic cover for all builds. At mastery a short session earns
 // 14/12 × 2.7/2 = 1.575 times the ordinary allowance. Do not truncate
 // legacy banks here – only the portion used on each return is debited.
 const capHours=[4,4.25,4.5,5,5.5,6],extra=[0,.001,.002,.0035,.005,.007],refills=[12,12.2,12.5,13,13.5,14];
 const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
 function supplement(levels,b,id){
   const v=levels.slice(),main=v.indexOf(5);
   if(main<0||![0,1,2].includes(id)||v[id]>=3)return null;
   const other=3-main-id;
   v[id]=3;
   if(cost(v)>b)return null;
   while(v[other]<2&&cost(v)+caps[v[other]+1]-caps[v[other]]<=b)v[other]++;
   return v
 }
 function preset(k,b){
  let v=[0,0,0],i=['hand','finance','ops'].indexOf(k);
  if(i>=0){while(v[i]<5&&caps[v[i]+1]<=b)v[i]++;return v}
  if(k==='mixed'){for(let j=0;j<5;j++)for(let i of [0,2,1]){v[i]++;if(cost(v)>b)v[i]--}return v}
  if(k==='none')return v;
  return null
 }
 // These are the optional all-round setups. A single path still works as before.
 function paired125(id,budget){
   if(![0,1,2].includes(id)||budget<39)return null;
   const v=[0,0,0];v[id]=5;
   return supplement(v,budget,id===2?0:2)
 }
 function check(a){
  if(a==null)return true;
  if(a.keep793!=null&&(!Number.isInteger(a.keep793.rank)||a.keep793.rank<0||a.keep793.rank>5||typeof a.keep793.pair!=='boolean'))return false;
  return (a.grid270?Array.isArray(a.v):valid(a.v))&&Array.isArray(a.slots)&&a.slots.length===3&&a.slots.every(s=>s===null||(a.grid270?Array.isArray(s):valid(s)))&&
  Number.isFinite(a.bank)&&a.bank>=0&&a.bank<=36000.001&&Number.isFinite(a.credit)&&a.credit>=0&&a.credit<=a.bank*.05+.001&&
  Number.isFinite(a.cool)&&a.cool>=0&&a.cool<=300&&Number.isFinite(a.fire)&&a.fire>=0&&a.fire<=30&&typeof a.auto==='boolean'
 }
 // A player earns the premium at the rate actually equipped while playing.
 // Changing a build never converts existing time into higher-value credit.
 function tick(a,dt){
  if(!a)return;
  a.cool=Math.max(0,a.cool-dt);a.fire=Math.max(0,a.fire-dt);
  const n=a.v[1],limit=capHours[Paths270.channel(a,1,1)]*3600;
  if(n&&a.bank<limit){
   const add=Math.min(limit-a.bank,dt*refills[Paths270.channel(a,1,2)]);
   a.bank+=add;a.credit=Math.min(a.bank*.05,a.credit+add*extra[Paths270.channel(a,1,0)])
  }
 }
 function rest(a,b,seconds,consume=false){
  const rank=a?.v[1]||0,eligible=rank?Math.min(a.bank,capHours[Paths270.channel(a,1,1)]*3600):0;
  const t=seconds>=60?Math.min(seconds,Math.max(eligible,b)):0;
  const used=Math.min(b,t),premium=Math.min(eligible,t);
  const paid=premium?Math.min(a.credit/a.bank,extra[Paths270.channel(a,1,0)])*premium:0;
  if(consume&&premium){a.credit*=1-premium/a.bank;a.bank-=premium;if(a.bank<.001)a.credit=a.bank=0}
  return {balance:b-used,seconds:.02*t+paid,base:.02*used,elapsed:t}
 }
 // Concave return on the combined speed of chef, tier, equipment and training.
 // Temperature and recipe time still matter, even with legendary employees.
 function cook(s,raw,op,employed){
  if(!employed)return raw;
  const speed=s.cycleSec/Math.max(.01,raw),surplus=Math.max(0,speed-1.45);
  const rate=Math.min(1.45,speed)+surplus/(1+.68*surplus);
  return s.cycleSec/(rate*(1+[0,.022,.032,.055,.075,.10][op]))
 }
 function walk(level,fit,reno,op){
  const total=.08*level+.06*fit+.05*reno;
  return 3.1*(1+total/(1+1.25*total))*(1+[0,.018,.026,.045,.068,.09][op])
 }
 const handLimit=level=>[1,2,2,3,4,5][level]||1;
 const portion=(idx,stars,equip,level,fire)=>stars<2?0:Math.min(5,handLimit(level)+Number(!!fire));
 function staff250(lv,n){
  const base=+(lv>=10)+ +(lv>=16)+ +(lv>=26),op=lv>=12?n:0;
  const cooks=base+Math.max(+(lv>=35),Math.ceil(op/2)),floor=base+Math.max(+(lv>=35),Math.floor((op===4?3:op)/2));
  function tip(type,cap){
    if(lv<10)return '完成開張教學可請人';
    if(lv<12)return 'Lv.12 增加名額';
    for(const k of [16,18,26,32,35,48,76,103])if(k>lv){
      const step=ownerRank793(k,n),base=1+ +(k>=16)+ +(k>=26);
      const proposed=base+Math.max(+(k>=35),type?Math.floor((step===4?3:step)/2):Math.ceil(step/2));
      if(proposed>cap)return 'Lv.'+k+' 增加名額'
    }
    return '已經開齊更位'
  }
  return {cooks,floor,kitchenHint:tip(0,cooks),floorHint:tip(1,floor)}
 }
 const sale=x=>{let d=Math.max(0,x-1);return Math.min(1,x)+.42*d/(1+.78*d)};
 const maxBatch=(v)=>v>=4?4:3;
 const demand=(raw)=>raw<1.6?raw:1.6+(raw-1.6)/(1+.65*(raw-1.6));
 // A paired appliance is still a single attachment. Never stack the two bonuses.
 const aux441=(grade,active,fused)=>active?(fused&&grade>=2?1.20:1.10):1;
 return {ownerSteps793,ownerRank793,recipe793,recipeCuts793,bonus793,earned793,aux441,staff250,handLimit,paired125,supplement,wageCut,foodCut,handServe,handCook,caps,milestones,points,cost,valid,check,preset,capHours,extra,refills,tick,rest,cook,walk,portion,sale,maxBatch,demand}
})();

// One owner record, shared by all districts. Points are a budget, not a payment on level-up.
const Career260=(()=>{
 const steps=[10,12,15,18,21,24,27,30,32,35,38,41,44,47,49,51,53,55,59,63,67,71,75,79,83,87,91,95,100,101,103,105,107,109,110,111,112,113,114,115,116,117,118,119,120];
 const ranks=[0,...MK100.caps.slice(1).map(cost=>steps[cost-1])];
 const count=Paths270.count;
 const points=Paths270.points;
 const ceiling=(z,i)=>Paths270.master(z,i)?5:4;
 const accepts=(z,v)=>MK100.valid(v)&&MK100.cost(v)<=Math.max(z.keepPoints260||0,steps.filter(n=>n<=Owner110.info(z).lv).length)&&v.every((n,i)=>n<5||Owner110.info(z).lv>=101||((z.keptPaths260||0)&(1<<i)));
 function migrate(w){
  const z=w.owner110;
  if(!z||z.keepPoints260!=null)return;
  const shop=w.shops[0],old=shop?.talent100,sold=shop?.raw?.stations?.reduce((n,s)=>n+(s.sold||0),0)||0;
  z.keepPoints260=MK100.points(sold);z.keptPaths260=0;
  for(const v of [old?.v,...(old?.slots||[])]){
   if(!v||!MK100.valid(v)||MK100.cost(v)>z.keepPoints260)continue;
   v.forEach((n,i)=>{if(n===5)z.keptPaths260|=1<<i})
  }
  // Preserve actual level credits without requiring old owners to re-earn them.
  z.study+=Math.max(0,z.credit-z.service-Math.min(z.extra,Math.floor(z.service*.4))-z.study)
 }
 function awardOffline(z,units){
  const n=(z.part260||0)+units;
  z.part260=n%4;
  z.service=Math.min(Owner110.maxXP,z.service+Math.floor(n/4))
 }
 const chain=(v=[0,0,0])=>({tap:4*v[0],wages:v[2],rest:v[1]});
 function preset(z,k,b){
  const v=MK100.preset(k,b);
  return v?.map((n,i)=>Math.min(n,ceiling(z,i)))||null
 }
 function road(z,v){
  const lv=Owner110.info(z).lv,b=Tree790.budget(z),n=Paths270.stars(z),demo=typeof location!=='undefined'&&new URLSearchParams(location.search).get('school')==='career';
  let next=lv+1;
  while(next<=120&&Tree790.levelPoints(next)+5*Math.max(0,n-1)<=b)next++;
  const earn=[next<=120?'Lv.'+next+' 有新點數':'',n<7?'第 '+Math.max(2,n+1)+' 區攞一星 +5 點':''].filter(Boolean).join(' · ');
  const stages=demo?'<div class="stage260">'+[10,35,55,100,105,120].map(i=>'<a href="?play=story&amp;school=career&amp;stage='+i+'&amp;v=0270"'+(lv===i?' aria-current="page"':'')+'>Lv.'+i+'</a>').join('')+'</div>':'';
  return '<section class="route260"><div class="title260"><b>老闆 Lv.'+lv+' · '+b+' 點</b><small>一星地區 '+n+' / 7</small></div>'+stages+
   (earn?'<p>'+earn+'</p>':'')+
   '<details><summary>點樣精通一派？</summary><p>每派 5 點開主動技，100 點精通。Lv.120 基本 119 點，地區另加最多 30 點。可以混搭，隨時免費重配。</p>'+
   '<p>完成埋單升級，有盈利嘅離線店每賣 4 份加 1 經驗。分店共用廚師速度、步速同連撳加速。手作同更位喺旺角使用。</p>'+
   (z.honour270?'<p>舊技能同收藏已轉入，保留最少 '+z.honour270+' 點。新獎勵超過呢個數先會再加。</p>':'')+
   (demo?'<p>試配會模擬已攞星地區，切換等級會重設配點。唔影響主線。</p>':'')+'</details></section>'
 }

 return {road,steps,ranks,count,points,ceiling,accepts,migrate,awardOffline,chain,preset}
})();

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
     r.left=Math.max(0,r.left-dt*(r.phase==='road'&&s.biz280?.focus===4?1.18:1));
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

// Stable identity for a location. The store index continues to own its money, crew, room and queue.
// District businesses. A contract sponsors eligible paid meals, never sells them twice.
// Remote shops use their existing production forecast. All income outside meal sales
// is booked once in the treasury ledger, not multiplied by menu or owner bonuses.
const Venture280=(()=>{
 const day=1500;
 // label, capital, partner, daily quota, bid in thousands, net prize in thousands, colours
 const catalog=[
  ['街坊外賣窗',80000,'花園街街坊會',32,12,3,'#126652','奶茶同包點加開自取單，唔佔枱。','準時自取單'],
  ['深夜茶餐廳',180000,'夜更司機會',48,16,5,'#3d457b','晚市後繼續接客 60 秒，夜更加開自取。','晚市及宵夜售出份數'],
  ['中央廚房',450000,'分店備料隊',50,23,7,'#865024','三份一批送往其他分店，交貨減低分店食材費。','準時送出備料份數'],
  ['旗艦宴會廳',1200000,'街坊聯歡會',80,32,10,'#9e3433','預訂三人宴席餐盒，同店內大枱一齊供餐。','三人以上埋單份數或宴會餐盒'],
  ['專屬車隊',120000,'德輔道速遞',36,14,4,'#155b72','外賣騎手路上快 18%，堂食店另開速遞單。','準時送達單數'],
  ['商廈團購部',250000,'交易廣場午餐會',72,18,6,'#983e36','商廈加開三份團餐，可選主打餐品。','準時送達嘅三份團餐份數'],
  ['跨區配送站',600000,'港島聯運社',42,22,7,'#374c81','加開跨區三份訂單，路程較遠，準時先計。','準時送往跨區嘅份數'],
  ['企業餐飲部',1500000,'中環銀行職員會',90,28,11,'#5f3b61','成批預訂公司餐，挑戰三日銀行合約。','準時送達嘅企業餐份數']
 ].map(([name,cost,partner,goal,bid,profit,color,desc,unit],id)=>({id,d:id<4?0:1,name,cost,partner,goal,bid:bid*1000,profit:profit*1000,color,desc,unit}));
 const which=s=>s?.biz280?.focus??-1;
 const state=()=>({focus:-1,owned:0,serial:0,wins:0,fees:0,paid:0,cool:0,eta:6,mode:0,stock:0,used:0});
 const span=(demo)=>demo?90:day;
 function terms(id,hard,demo=false){
   const c=catalog[id],bank=id===7&&hard;
   const days=hard?3:1;
   const fee=bank?80000:c.bid*days;
   const profit=bank?70000:c.profit*(hard?5:1);
   const units=hard?[60,160,150,180,150,99,110,120][id]:c.goal;
   return {fee,profit,days,goal:demo?(hard?[4,8,6,9,7,6,6,6]:[2,3,3,3,2,3,3,3])[id]:units,refund:fee*.75,period:span(demo)}
 }
 function validate(w){
   const nat=(x,max)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
   const num=(x,max)=>Number.isFinite(x)&&x>=0&&x<=max;
   w.shops.forEach((s,i)=>{
    const z=s.biz280;if(z==null)return;
    const d=s.district130??i,side=d===0?15:240;
    if(d>1||!nat(z.owned,255)||(z.owned&~side)||!(z.focus===-1||nat(z.focus,7)&&(z.owned&(1<<z.focus)))||
       !nat(z.serial,1e9)||!nat(z.wins,z.serial)||!nat(z.fees,1e14)||!nat(z.paid,1e14)||!num(z.cool,day)||!num(z.eta,60)||!nat(z.mode,1)||!num(z.stock,240)||!num(z.used,1e14))throw Error('Bad venture');
    for(const [a,closed] of [[z.job,false],[z.last,true]]){
     if(!a)continue;
     if(!nat(a.id,7)||!(z.owned&(1<<a.id))||!nat(a.hard,1)||!nat(a.seq,z.serial)||!a.seq)throw Error('Bad contract');
     const t=terms(a.id,a.hard);
     if(closed&&!nat(a.amount,a.won?t.fee+t.profit:t.refund))throw Error('Bad receipt');
     if(!nat(a.round,t.days-1)||!num(a.left,t.period)||!num(a.n,t.goal+.0001)||!num(a.remote,a.n+.0001)||!num(a.direct,a.n+.0001)||
        Math.abs(a.n-a.remote-a.direct)>.001||(closed?typeof a.won!=='boolean'||a.seq>=z.serial&&z.job:a.seq!==z.serial||z.focus!==a.id||s.closed||z.cool>0))throw Error('Invalid contract record')
    }
   })
 }
 function settle(w,s,won,demo){
  const z=s.biz280,a=z?.job;if(!a)return;
  const t=terms(a.id,a.hard,demo),v=won?t.fee+t.profit:t.refund;
  const deposit=Math.min(v,Math.max(0,Math.floor(1e12-w.hq)));
  w.hq+=deposit;z.paid+=deposit;
  z.wins+=Number(won);z.last={...a,won,amount:deposit};
  z.cool=won?a.left:Math.max(a.left,Math.min(t.period,180));
  delete z.job;
  return catalog[a.id].name+(won?' · 達標，總部入帳 $':' · 未達標，退回 $')+deposit.toLocaleString('en-US')
 }
 function add(a,n,t,remote){
  const k=Math.min(Math.max(0,t.goal-a.n),Math.max(0,n));
  a.n+=k;a[remote?'remote':'direct']+=k;
  if(Math.abs(a.n-Math.round(a.n))<1e-8)a.n=Math.round(a.n);
  if(remote&&Math.abs(a.remote-Math.round(a.remote))<1e-8)a.remote=Math.round(a.remote)
 }
 // Count the actual receipts for each district, not raw clicks, cooking or queued work.
 function ticket(w,s,p,demo){
  const z=s.biz280;if(!z||!p)return;
  const id=z.focus,ontime=p.ship&&p.ontime,local=p.biz280===id;
  const portions=p.items?.length||p.billItems?.length||0;
  if(id===2&&local&&ontime)z.stock=Math.min(240,z.stock+portions);
  if(!z.job||!portions)return;
  let n=0;
  if(id===0)n=local&&ontime?1:0;
  if(id===1)n=mkDay67.seconds(s)>=1080?portions:0;
  if(id===2)n=local&&ontime?portions:0;
  if(id===3)n=(local&&ontime||!p.ship&&p.party>=3)?portions:0;
  if(id===4)n=ontime?1:0;
  if(id===5)n=ontime&&portions>=3?portions:0;
  if(id===6)n=ontime&&p.terms?.far61?portions:0;
  if(id===7)n=local&&ontime?portions:0;
  const t=terms(id,z.job.hard,demo);
  add(z.job,n,t,false);
  if(z.job.n>=t.goal-1e-7&&z.job.round===t.days-1)return settle(w,s,true,demo)
 }
 function tick(w,s,dt,profile,demo=false){
  const z=s.biz280;
  if(!z||!(dt>0)||!Number.isFinite(dt))return;
  if(!z.job){z.cool=Math.max(0,z.cool-dt);return}
  const a=z.job,id=a.id,t=terms(id,a.hard,demo);
  if(s.closed)return settle(w,s,false,demo);
  let rate=0;
  if(profile&&profile.net>0&&s.profile.servers&&s.profile.lines.length){
   // Count only a fraction of meals the staffed shop really produced. Per-venue
   // caps keep a large kitchen from filling a whole contract at the instant of a switch.
   const volume=profile.lines.reduce((sum,l)=>sum+l.units,0);
   rate=Math.min([2.5,5,4.5,6,4,5.7,3,6][id],volume*[.12,.2,.17,.23,.34,.3,.2,.36][id])/60;
   if(!z.mode&&id!==4)rate=Math.min(rate,[1/29,1,3/34,1,1,3/36,3/38,3/32][id]);
   if(!id&&!s.raw.stations.some((p,i)=>i<3&&p.unlocked&&!s.paused?.includes(i)))rate=0
  }
  while(dt>1e-8&&z.job){
   const step=Math.min(dt,a.left);
   if(rate)add(a,rate*step,t,true);
   a.left=Math.max(0,a.left-step);dt-=step;
   const hit=a.n>=t.goal-1e-7;
   if(hit&&a.n<t.goal)add(a,t.goal-a.n,t,true);
   if(hit&&a.round===t.days-1||a.left<=1e-7&&!hit){
     const msg=settle(w,s,hit,demo);z.cool=Math.max(0,z.cool-dt);return msg
   }
   if(a.left<=1e-7){a.round++;a.left=t.period;a.n=a.remote=a.direct=0}
  }
 }
 const behind=(a,t)=>a.id!==1&&a.n<t.goal&&a.left<t.period*.67&&a.n+.01<t.goal*(1-a.left/t.period)*.99;
 return {catalog,state,which,terms,ticket,tick,settle,validate,behind}
})();

const HK130=(()=>{
 // One paid party belongs to just one 12-table review. Each meal keeps its own press book.
 const clean520=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max?n:0;
 const bits520=x=>(x&1)+((x>>1)&1)+((x>>2)&1)+((x>>3)&1);
 const masks530=b=>bits520(b)+((b>>4)&1);
 // Guest volume differs by service. Lighter tea/dinner rooms need fewer recommendations.
 const targets530=[[196,178,139,130],[229,199,159,156]];
 function show530(z,i){
   const b=z.sets[i],hard=z.phase===2,cap=targets530[+hard][i],r=b.ribbon;
   const cut=Math.ceil(cap*[.15,.4,.7,1,1][r]),bonus=[0,3,1,4][(r+i)%4];
   return {cap,cut,bonus,score:b.score,ribbon:r,now:b.n,mask:b.last,award:b.award,points:b.points}
 }
 function book520(s){
   const a=s.review520||{},num=clean520,phase=s.stars130>=2?2:s.stars130===1?1:0;
   const z=a.phase===phase?a:{};
   return {v:2,phase,level:num(a.level,120),tiers:num(a.tiers,350),group:num(z.group,15),loyal:num(z.loyal,15),
    trained:a.trained===true,duo:a.duo===true,
    house:Array.from({length:14},(_,i)=>num(a.house?.[i],255)),
    sets:Array.from({length:4},(_,i)=>{
     const b=z.sets?.[i],n=num(b?.n,11),wins=num(b?.wins,2),route=num(b?.route,4),old=z.v===1;
     const cap=targets530[+(phase===2)][i],scale=Math.min(1,Math.max(num(a.level,120)/(phase===2?80:56),num(a.tiers,350)/(phase===2?342:150)));
     // Credit old milestones once, relative to old depth. Never infer an unplayed finale.
     const legacy=old&&wins?Math.floor((cap-1)*scale*Math.min(1,wins/phase)):0;
     const score=old?legacy:num(b?.score,cap),ribbon=old?[.15,.4,.7].filter(q=>score>=Math.ceil(q*cap)).length:Math.min(num(b?.ribbon,4),[.15,.4,.7,1].filter(q=>score>=Math.ceil(q*cap)).length);
     return {n,fast:num(b?.fast,n),hand:num(b?.hand,n),fine:num(b?.fine,n),good:num(b?.good,n),taste:num(b?.taste,n),
     wins,best:num(b?.best,12),route,score,ribbon,last:num(b?.last,31),award:num(b?.award,31)||(old&&route?1<<(route-1):0),points:num(b?.points,4),routes:Array.from({length:5},(_,j)=>num(b?.routes?.[j],9999))}
    })}
 }
 // Independent conditions, including overlap and a balanced route. Final tasting needs a higher standard.
 function paths530(b,hard,test){
   const k=(hard?9:7)+Number(test),h=(hard?4:2)+Number(test),a=k-1;
   return +(b.fast>=k)|((b.fine>=k)<<1)|((b.hand>=h)<<2)|((b.good>=a)<<3)|
    (((b.fast>=k-3&&b.fine>=k-3&&b.good>=a-2)||(b.taste>=3&&b.good>=a-1))<<4)
 }
 function note520(s,a){
   if(!Number.isInteger(a.slot)||a.slot<0||a.slot>3||!Number.isFinite(a.cash)||a.cash<=0||!Number.isSafeInteger(a.n)||a.n<1||a.n>5000)return;
   const z=book520(s),j=a.slot;
   z.level=Math.max(z.level,clean520(a.level,120));z.tiers=Math.max(z.tiers,clean520(a.tiers,350));
   z.trained||=!!a.trained;z.duo||=!!a.duo;
   const guest=Number.isInteger(a.group)&&a.group>=0&&a.group<=3;
   if(guest&&a.good>0){
    if(z.phase)z.group|=1<<a.group;
    if(a.back){
     if(z.phase)z.loyal|=1<<a.group;
     if(a.mature&&Number.isInteger(a.dish)&&a.dish>=0&&a.dish<14)z.house[a.dish]|=(1<<j)|(16<<a.group)
    }
   }
   s.review520=z;
   if(!z.phase||s.stars130>=3)return;
   const hard=z.phase===2,b=z.sets[j];
   for(let k=0;k<a.n&&b.ribbon<4;k++){
    b.n++;
    for(const id of ['fast','hand','fine','good','taste'])if(Math.floor((k+1)*(a[id]||0)/a.n)>Math.floor(k*(a[id]||0)/a.n))b[id]++;
    if(b.n!==12)continue;
    const line=show530(z,j),ways=paths530(b,hard,false),high=paths530(b,hard,true);
    b.best=Math.max(b.best,b.fast,b.fine,b.hand,b.good);
    const paid=progress(s).streak>=3;b.last=ways;b.points=0;
    if(ways&&paid){
      const extra=!!(high&(1<<line.bonus))||b.hand>=(hard?4:2);
      const gain=1+Number(extra)+Number(b.taste>=4);
      const end=b.score+gain>=line.cut;
      b.score=Math.min(b.score+gain,line.cut);
      if(end&&high)b.ribbon++;
      b.points=gain;
      b.wins=Math.min(2,1+b.wins);
      b.award|=ways;
      for(let i=0;i<5;i++)if(ways&(1<<i))b.routes[i]=Math.min(9999,b.routes[i]+1);
    }
    b.n=b.fast=b.fine=b.hand=b.good=b.taste=0
   }
 }
 function review520(s){
   const z=book520(s),hard=z.phase===2,days=4,need=hard?4:3,count=z.sets.filter(b=>b.ribbon===4).length;
   const people=bits520(z.group),fans=bits520(z.loyal),master=z.house.some(n=>(n&15)===15&&bits520(n>>4)>=3);
   const lv=hard?59:40,depth=hard?200:75;
   const ready=z.level>=lv||z.tiers>=depth||master;
   const team=z.trained||z.duo||z.sets.some(b=>b.award&4);
   const guests=people>=(hard?3:2)||fans>=(hard?2:1);
   const total=z.sets.reduce((a,b)=>a+b.ribbon,0);
   const styles=Array.from({length:5},(_,i)=>z.sets.reduce((a,b)=>a+b.routes[i],0));
   const best=Math.max(...styles),title=best&&styles.filter(n=>n===best).length===1?styles.indexOf(best):4;
   return {...z,master,lv,depth,people,fans,guests,team,ready,count,days,need,total,title,styles,
     pages:z.sets.map((_,i)=>show530(z,i)),
     pass:!!z.phase&&count>=need&&team&&guests&&ready&&progress(s).streak>=(hard?6:4)}
 }

 // Persist a capped winning streak independently of the three-entry profit panel.
 function close520(book,net,minutes){
   book.streak520=minutes===1&&net>0?Math.min(6,1+progress({net519:book}).streak):0
 }

 const season=[0,1,2,10,7],extra=[3,4,5,6,8,9],goal=135000;
 const id=(s,i)=>s?.district130??i;
 const index=(shops,d)=>shops.findIndex((s,i)=>id(s,i)===d);
 const approved=s=>!!s?.stars130;
 const modes=d=>d===0?['house']:d===1?['ship','house']:d===2?['fine','house','ship']:['house','ship','fine'];
 const need=d=>d===0?goal:d===10?22000:d===7?26000:16000;
 function progress(s){
   const count=s.raw?.stations?.filter((r,k)=>r.unlocked&&!s.paused?.includes(k)).length||0;
   const staff=s.profile?.lines?.filter(l=>!l.paused).length||0;
   let streak=0;
   for(const v of Array.isArray(s.net519?.history)?s.net519.history:[]){if(!(v>0))break;streak++}
   if(streak===3)streak=Math.max(3,clean520(s.net519?.streak520,6));return {count,staff,streak,earned:s.activeSales||0}
 }
 // Award only on service or a checkpoint. No currency or rewards on load, replay or re-opening.
 function mark(shops,i){
   const s=shops[i],d=id(s,i),before=s.stars130||0,step=s.guide90?.step||0;
   let stars=before;
   if(!i){
     if(!stars){
       const r=progress(s);
       if(shops.length>1||step>=6||r.count>=4&&r.staff>=2&&r.earned>=goal&&(r.streak>=3||s.legacyPass130))stars=1
     }
     if(before>0&&before<3&&s.review520&&review520(s).pass)stars=before+1
   }else{
     if(s.certified&&s.activeSales>=need(d)||s.legacyPass130)stars=Math.max(stars,1);
     if(stars&&s.activeSales>=45000&&s.good130>=75)stars=Math.max(stars,2);
     if(stars>=2&&s.activeSales>=90000&&s.good130>=180&&s.best130>=5)stars=3
   }
   if(stars>before){
     if(!i&&before){
       const x=review520(s);
       s.press530={...(before===2&&s.press530||{}),[stars]:{title:x.title,routes:x.styles,meals:x.sets.map(b=>b.award)}}
     }
     s.stars130=stars;
   }
   return stars>before
 }
 function restore(w){
   w.shops.forEach((s,i)=>{
     if(s.district130==null){
       s.district130=i;
       // Preserve access earned under the old linear campaign, including districts before the last.
       if(!i&&s.activeSales>=150000&&w.hq+(s.branchFund||0)+Math.max(0,s.till-500)>=100000||
         i&&(i<w.shops.length-1||s.certified&&s.activeSales>=16000))s.legacyPass130=true
     }
     // This counter belongs to the shop. Moving staff, reloading and reopening do not refill it.
     if(i&&s.starterHires130==null)s.starterHires130=Math.min(3,w.team.people.filter(p=>p.site===i).length);
     mark(w.shops,i)
   })
 }
 function validate(shops){
   const seen=new Set();
   shops.forEach((s,i)=>{
     const d=id(s,i);
     if(![...season,...extra].includes(d)||seen.has(d)||(!i)!==(!d))throw Error('Invalid district');
     seen.add(d);
     for(const [k,limit] of [['starterHires130',3],['stars130',3],['good130',1e12],['best130',5],['streak130',5],['seen130',3]]){
       if(s[k]!=null&&(!Number.isSafeInteger(s[k])||s[k]>limit||s[k]<0))throw Error('Invalid district record')
     }
     if(s.legacyPass130!=null&&typeof s.legacyPass130!=='boolean')throw Error('Invalid district migration')
   })
 }
 function permit(shops,d){
   const done=k=>approved(shops[index(shops,k)]);
   if(index(shops,d)!==-1)return false;
   if(d===1||d===2)return done(0);
   if(d===10)return done(1)||done(2);
   if(d===7)return [0,1,2,10].every(done);
   if(!extra.includes(d))return false;
   const prior=extra.filter(k=>index(shops,k)!==-1);
   return extra[prior.length]===d&&(prior.length?done(prior.at(-1)):done(7))
 }
 // A group opening is optional and limited to a basic lease. No money moves on preview.
 function contributions(shops,short){
   const capacity=shops.map(s=>{
     if(!s.stars130||s.closed||s.loan||s.arrears||s.raw?.P?.chefDebt)return 0;
     const p=s.profile,minutes=(p?.floor||0)+(p?.fixed||0)+(p?.management||0)+(p?.lines||[]).reduce((v,l)=>v+l.wage,0);
     return Math.max(0,Math.floor(s.till-Math.max(3000,Math.ceil(minutes*3))))
   });
   const available=capacity.reduce((x,y)=>x+y,0);
   if(available<short)return {capacity,available,short};
   let left=short,sum=available;
   const shares=capacity.map(a=>{
     const v=sum?Math.min(a,Math.round(left*a/sum)):0;
     sum-=a;left-=v;return v
   });
   return {capacity,available,short,shares}
 }
 // Once displayed the players' split is frozen. Recheck every store after settling any pending sales.
 function accepts(g,x){
   const p=g.pool;
   return !!p?.shares&&Array.isArray(x)&&x.length===p.capacity.length&&
     p.capacity.every((cap,i)=>Number.isSafeInteger(x[i])&&x[i]>=0&&x[i]<=cap)&&x.reduce((n,v)=>n+v,0)===p.short
 }
 function quote(shops,cash,requested){
   const n=shops.length,home=shops[0],all=[...season,...extra],sites=MKRules.sites;
   const possible=all.filter(d=>permit(shops,d)),missing=all.filter(d=>index(shops,d)===-1);
   const d=requested??possible[0]??missing[0];
   if(!missing.length||!missing.includes(d))return {complete:!missing.length,possible,...progress(home),ready:false,fee:0,reserve:0,remaining:0,deposited:0};
   const first=n===1,bonus=extra.includes(d),last=shops.at(-1);
   const fee=bonus?[260000,420000,680000,1050000,1600000,2400000][extra.indexOf(d)]:first?0:d===7?100000:d===10?60000:36000;
   const reserve=5000,deposited=last.branchFund||0,remaining=Math.max(0,fee-deposited),refund=Math.max(0,deposited-fee);
   const available=cash+refund,topup=first?Math.max(0,remaining+reserve-available):0;
   const permitted=possible.includes(d),closed=shops.some(x=>x.closed);
   const ready=permitted&&!closed&&available+topup+1e-8>=remaining+reserve&&(!topup||home.till>=500+topup);
   const pool=!first&&permitted&&!ready&&!closed?contributions(shops,Math.ceil(remaining+reserve-available-1e-8)):null;
   return {index:n,district:d,possible,permitted,closed,topup,refund,first,pool,from:sites[id(last,n-1)].name,to:sites[d].name,
     stalls:4,chefs:2,sales:goal,...progress(home),fee,reserve,deposited,remaining,ready}
 }
 return {id,index,season,extra,modes,need,goal,progress,close520,note520,review520,mark,restore,validate,permit,quote,accepts}
})();

const MKRules = (() => {
 // Old numeric identifiers remain stable, even with a different visit order.
 const sites=['旺角','中環','尖沙咀','沙田','元朗','荃灣','將軍澳','銅鑼灣','西貢','海港城','深水埗'].map((area,i)=>({
   area,name:area+(i?'分店':'總店'),rent:.02+i*.005,price:[650000,1200000,2000000,3200000,5000000,8000000,12000000,16000000,22000000,28000000,2300000][i]
 }));
 // [opening cost, cash left, counters, personally served sales, assigned chefs]
 const curve=[null,[95000,5000,4,150000,2],[150000,5000,4,16000,3],[230000,5000,4,22000,3],[335000,5000,4,26000,3],[460000,5000,5,30000,4],[640000,5000,5,40000,4],[850000,5000,6,50000,5],[1150000,5000,6,60000,5],[1550000,5000,7,70000,6],[1550000,5000,7,70000,6]];
const upgrades=[
  {name:'冷藏設備',desc:'食材成本率減 1.5 個百分點',prices:[1800,9600,48000,210000]},
  {name:'出餐通道',desc:'樓面基本步速加 6%',prices:[2600,14500,72000,320000]},
  {name:'店面翻新',desc:'每份餐品基本售價加 2%',prices:[3500,17000,88000,390000]}
 ];
 const hours=12,away=.02,limit=3600*hours,refill=12;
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
 const quote=HK130.quote;
 // A non-staffed counter has no proprietor when the player is in another store.
 // With no profitable shift available the shop rests, never borrowing from the group.
 function forecast(profile){
if(profile?.opening270)return {net:0,gross:0,pay:0,rent:0,food:0,lines:[],reason:'籌備中，請齊人先開市'};
if(profile?.closed)return {net:0,gross:0,pay:0,rent:0,food:0,lines:[],reason:'已結業'};
const fixed=profile?.fixed||0;
   if(profile?.branch&&(!profile.servers||!profile.lines?.length)){
     const pay=(profile.floor||0)+(profile.lines||[]).reduce((n,l)=>n+l.wage,0);
     return {net:-fixed-pay,gross:0,pay,rent:fixed,food:0,lines:[],reason:'缺員停接新單，租金同車隊費照計'}
   }
   if(profile?.staffOnly180&&!profile.servers)return {net:0,gross:0,pay:0,rent:0,food:0,lines:[],reason:'未有樓面當值'};
   if(fixed&&!profile.lines?.length)return {net:-fixed-(profile.floor||0),gross:0,pay:profile.floor||0,rent:fixed,food:0,lines:[],reason:'冇廚師，仍要交租'};
   if(!profile?.lines?.length)return {net:0,gross:0,pay:0,rent:0,food:0,lines:[],reason:'未有廚師當值'};if(profile.lines.some(l=>l.paused))profile={...profile,floor:profile.floor+profile.lines.reduce((n,l)=>n+(l.paused?l.wage:0),0),lines:profile.lines.filter(l=>!l.paused)};if(!profile.lines.length)return {net:profile.branch?-fixed-profile.floor:0,gross:0,pay:profile.floor,rent:fixed,food:0,lines:[],reason:'冇在售當值餐品'};
   const {lines,seats,servers,arrivals,floor}=profile;
   const weight=lines.reduce((s,r)=>s+r.weight,0);
   // An unattended counter loses its demand. Never redirect all diners to the most expensive counter.
   const market=Math.max(weight,profile.marketWeight||0);
   // Managed shops use an averaged service model, never advance live, unpaid tickets.
   const party=profile.dining?.items??(lines.length===1?2:lines.length===2?2.6:lines.length<=4?2.75:3.35);
   // Prepped items can wait for a server. Estimate the three separate queues.
   const variety=Math.min(1,Math.max(0,lines.length-3)/9);
   // Waiters can take two different dishes for one table on a single trip.
   const service=servers*60/(profile.mix70?(profile.branch?5.15:6.6):lines.length===1?11.6:8.7)*(profile.walk||1)*(1+.26*variety);
   const kitchen=Math.min(...lines.map(l=>market*l.capacity/l.weight));
   const room=profile.dining;
   const ship=profile.mode60==='ship',far=ship&&profile.service60===1,mixed=profile.mode60==='house'&&profile.service60===1;
   const road=ship?courier62.capacity(market63.crew(courier62.make(servers,profile.walk||1,profile.expand62||0),profile),far?.74:0,lines.reduce((n,l)=>n+l.seconds,0)/lines.length,profile.detour62):null;
   const volume=ship?Math.min(arrivals*(far?1.45:1.28)*market63.plan(profile).traffic,Math.min(road.pack,road.ride,road.work)*(far?2.63:1.58),lines.reduce((n,l)=>n+l.capacity,0)*.9):Math.min(arrivals*(room?.fit??1)*party,seats*60/((room?.cycle??47)-10*variety)*party,service,kitchen);
   const efficiency=ship?(profile.mix70&&lines.length===1?1.19:1.01):mixed?1.21:profile.mode60==='fine'?.98:1.08+.04*variety;
   const allowance=profile.ready82?Math.min(1,Math.max(0,profile.budget82??1))*(.93-.09*Math.min(1,Math.max(0,lines.length-2)/4)):1;const flow=lines.map(l=>({...l,units:volume*l.weight/market*efficiency*allowance}));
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
   if(profile.care72>0&&profile.care72<1e9)freight+=profile.care72*flow.reduce((n,l)=>n+l.units,0);
   const foodRate=(profile.food||0)/(ship?market63.price:1);
   const calibration=profile.history61,margin=gross*(1-foodRate)-freight;
   let samples=0;
   if(Number.isInteger(calibration?.n)&&calibration.n>=3&&calibration.n<=12&&Number.isFinite(calibration.margin)&&margin>0){
     samples=calibration.n;
     const trust=Math.min(profile.ready82?.52:.86,.20*(samples-1));
     const correction=1+trust*(Math.max(.56,Math.min(profile.branch?1.95:1.70,calibration.margin/margin))-1);
     gross*=correction;freight*=correction;
     for(const l of flow)l.units*=correction
   }
   const pay=lines.reduce((s,l)=>s+l.wage,floor)+gross*(profile.management||0);
   const rent=fixed+gross*(profile.rent||0),food=gross*foodRate+freight;
   const net=gross-pay-rent-food;
   return {net:profile.branch?net:Math.max(0,net),gross,pay,rent,food,samples,lines:flow,reason:net<=0&&profile.branch?"代管蝕錢":net<=0?'預計未能收支平衡，暫停代管':''};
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
     if(!shop.profile.mix70)stall.sold=Math.min(1e7,stall.sold+done);chef.xp=Math.min(1e8,chef.xp+done);
     team.tickets=Math.min(99,team.tickets+Math.floor((team.total+done)/100)-Math.floor(team.total/100));
     team.total=Math.min(1e9,team.total+done);
   }
   if(shop.profile.mix70){
     const units=f.lines.reduce((n,l)=>n+l.units,0)*min;
     for(const r of shop.profile.mix70){
       const key='pool-'+r.key,amount=(shop.fractions[key]||0)+units*r.fraction;
       const stall=shop.raw.stations.find(s=>s.id===r.key);
       const done=Math.floor(amount+1e-9);shop.fractions[key]=Math.max(0,amount-done);
       stall.sold=Math.min(1e7,(stall.sold||0)+done)
     }
   }
   shop.managedRent=(shop.managedRent||0)+f.rent*min;shop.managedFood=(shop.managedFood||0)+f.food*min;
   shop.managedPay+=f.pay*min;shop.managedSales+=f.gross*min;
   shop.raw.P.wagePaid+=f.pay*min;shop.raw.P.runEarn+=f.gross*min;
   return f.net*min;
 }
 function hash(a){let n=2166136261;for(let i=0;i<a.length;i++)n=Math.imul(n^a.charCodeAt(i),16777619);return (n>>>0).toString(16)}
 function pack(state){const body=JSON.stringify(state);return JSON.stringify({v:1,sum:hash(body),body})}
 // Layout belongs to the shop, not to an employee, a dish mesh or an order.
 // Pre-0.44 saves omit it. A just-unlocked primary may still await assignment
 // or expansion when a checkpoint is taken. Reconcile when entering the shop.
 function validateKitchen440(s,i){
  const k=s.kitchen440;
  if(k===undefined)return;
  if(i!==0||!k||!Number.isInteger(k.size)||k.size<4||k.size>14||k.size%2||
     !Array.isArray(k.slots)||k.slots.length!==14||!Array.isArray(k.extras)||k.extras.length!==14)
   throw Error('Invalid kitchen layout');
  const occupied=new Set();
  if(k.rot570!==undefined&&(!Array.isArray(k.rot570)||k.rot570.length!==28||!k.rot570.every(x=>Number.isInteger(x)&&x>=0&&x<4)))throw Error('Invalid kitchen rotation');
  if(k.park570!==undefined&&(!Array.isArray(k.park570)||k.park570.length!==14||!k.park570.every((x,i)=>Number.isInteger(x)&&Math.abs(x)<=k.size/2&&(!x||
    (s.raw.stations[i].unlocked&&!k.slots[i]&&s.paused?.includes(i)&&(!k.extras[i]||k.extras[i]===8||k.extras[i]===9))))||
    !s.raw.stations.some((st,i)=>st.unlocked&&!k.park570[i]&&!s.paused?.includes(i))))throw Error('Invalid stored primary');
  function use(pos){
   if(!Number.isInteger(pos)||Math.abs(pos)>7||occupied.has(pos))throw Error('Invalid kitchen slot');
   if(pos!==0)occupied.add(pos)
  }
  for(let n=0;n<14;n++){
   const slot=k.slots[n],extra=k.extras[n];
   use(slot);
   if(slot&&(!s.raw.stations[n].unlocked||Math.abs(slot)>k.size/2)||
      extra&&!(s.raw.stations[n].equip>=1))throw Error('Invalid kitchen device');
   if(extra===9){
    const grade=s.raw.stations[n].equip;
    if((!slot&&!k.park570?.[n])||k.size<10||!Number.isInteger(grade)||grade<1||grade>3)throw Error('Invalid kitchen fusion');
    continue
   }
   if(extra===8)continue; // Purchased and stored. Does not occupy a bench.
   use(extra);
   if(extra&&(!s.raw.stations[n].unlocked||!slot||Math.abs(slot)>k.size/2||Math.abs(extra)>k.size/2))
    throw Error('Invalid kitchen attachment')
  }
 }
 function validate(x){if(!Pilot120.valid(x?.pilot120)||!Owner110.valid(x?.owner110))throw Error('Invalid owner');
   if(x?.schema!==4||(!Number.isSafeInteger(x.time)||x.time<0)||!valid(x.cash)||x.cash>1e12||!Number.isSafeInteger(x.rev)||!Array.isArray(x.shops)||
      x.shops.length<1||x.shops.length>sites.length||!Number.isInteger(x.current)||!x.shops[x.current]||!Array.isArray(x.team?.people))throw Error('Bad group');
   const jar562=x.shops[0]?.jar562;
   if(jar562!=null&&(!Number.isSafeInteger(jar562.available)||jar562.available<0||jar562.available>(jar562.rateLevel===undefined&&jar562.capLevel===undefined?12360:2356200)||
     (jar562.rateLevel!==undefined||jar562.capLevel!==undefined)&&![jar562.rateLevel,jar562.capLevel].every(n=>Number.isInteger(n)&&n>=1&&n<=7)||
     !Number.isSafeInteger(jar562.through)||jar562.through<0))throw Error('Bad tip jar');
   if(!valid(x.hq??0))throw Error('Bad treasury');if(!valid(x.rest??limit)||(x.rest??limit)>limit)throw Error('Bad offline allowance');
   HK130.validate(x.shops);
   Venture280.validate(x);
   const ids=new Set(),posts=new Set();
   for(const p of x.team.people){
     if(p.stars71!=null&&![1,2,3,4,5].includes(p.stars71)||p.ability71!=null&&![0,1,2,3].includes(p.ability71))throw Error('Invalid chef ability');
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
     validateKitchen440(s,i);validateFresh74(s,i);checkGroup78(s,i);verify81(s,i);verify82(s,i);verify90(s,i,x.owner110);if(!house80.okDeal(s.promo80,i)||s.scene?.some(r=>{const h=r.terms?.house80;return h&&(i!==0||![0,1,2].includes(h.p)||house80.rates[h.p]!==r.terms.price||!house80.okDeal(h.deal,i))}))throw Error('Invalid menu');if(!Array.isArray(s.raw.stations)||s.raw.stations.some((r,index)=>r.id!=='milktea coffee pinebun eggtart noodle cartnoodle siumei porkchop dessert redbean frenchtoast satay wonton curry mango grape jasmine'.split(' ')[index]))throw Error('Bad station ID');
     // Accept historic tickets without stamps. New tickets must have a complete, affordable build.
     if(!i){
       const pt=n=>Number.isInteger(n)&&n>=0&&n<=100;
       const bad=z=>z!=null&&(!pt(z.p)||![0,1,2].includes(z.power)||z.power>0&&z.p<5);
       const budget=x.owner110?Tree790.budget(x.owner110):0;
       for(const row of s.scene){
         if(row.shop793!=null||row.kitchen793!=null||row.service793!=null){
           const p=[row.kitchen793,row.service793,row.shop793];
           if(!Tree790.legal(p,budget))throw Error('Invalid guest talent snapshot')
         }
         if(row.tea793!=null&&![0,5,8].includes(row.tea793)||bad(row.floor793)||row.bills?.some(o=>bad(o.cook793))||row.pending?.some(o=>bad(o.snap?.cook793)))throw Error('Invalid service snapshot')
       }
       if(s.prep92&&Object.values(s.prep92).some(a=>bad(a?.cook793)))throw Error('Invalid preparation snapshot')
     }
     if(s.freehold!=null&&typeof s.freehold!=='boolean')throw Error('Bad property state');
     if(s.fit!=null&&(!Array.isArray(s.fit)||s.fit.length!==3||s.fit.some(z=>!Number.isInteger(z)||z<0||z>4)))throw Error('Bad shop upgrade');
     if(![s.activeFood??0,s.activeRent??0,s.managedFood??0,s.managedRent??0,s.invested??0,s.profile.food??0,s.profile.rent??0].every(valid))throw Error('Bad expense');
     const fund=s.expansionFund??0,branch=s.branchFund??0;
     if(![fund,branch].every(n=>Number.isSafeInteger(n)&&n>=0)||branch>(i===x.shops.length-1&&curve[x.shops.length]?curve[x.shops.length][0]:0)||fund>([800,3500,10000,24000,60000,180000,500000][s.raw.expansionLv]||0))throw Error('Invalid savings');
     const mix=s.profile.mix70;
     if(s.profile.ops270!=null&&(!Array.isArray(s.profile.ops270)||s.profile.ops270.length!==3||!s.profile.ops270.every(n=>Number.isInteger(n)&&n>=0&&n<=5)))throw Error("Invalid branch skills");
     if(s.open270!=null&&(typeof s.open270!=="boolean"||i===0&&s.open270))throw Error("Invalid opening status");
     if(mix!=null&&(!Array.isArray(mix)||mix.length>14||new Set(mix.map(r=>r.key)).size!==mix.length||
       mix.some(r=>!valid(r.fraction)||!s.raw.stations.some(t=>t.unlocked&&t.id===r.key))||
       Math.abs(1-mix.reduce((n,r)=>n+r.fraction,0))>1e-5))throw Error('Invalid kitchen mix');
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
     if(sample.length>=5)h+='<p class="result60">照近期訂單，每分鐘送約 '+Math.ceil(market63.wage/saving)+' 單先慳得返車隊費。</p>'
   }
   h+='<h4>塞車點算？</h4>'+split(option('detour:0','原路慳錢',!s.detour62),option('detour:1','塞車繞路',s.detour62))+
    '<p>街坊多 4 秒，繞路加 $3。<br>跨區多 8 秒，繞路加 $6。出門時計。</p>';
   h+='<details class="rules61"><summary>每單點計錢？</summary><p>平台餐價另加 14%，抽成按實收計。<br>街坊售價 ×'+freight[0].mult+'，運費 $'+freight[0].fee+'。<br>跨區售價 ×'+freight[1].mult+'，運費 $'+freight[1].fee+'。<br>每份包裝 $2。食材按加價前 '+food+'% 計。遲送收 78%，逾時超過 20 秒收 54%。'+(n>=15?'公司團餐免平台費，冇平台加價。':'')+'</p></details>'+
    '<p>轉平台、車隊或地區，只影響新單。</p>'
 }else if(view==='shop63'){
   h+=analysis+'<p>'+menu.length+' 款餐品供應中</p>';
   h+=split(btn('stalls','餐品及廚師'),btn('packers','打包組 · '+(crew.desks+crew.dispatchers)+' 人'))+split(btn('ledger','收支明細'),btn('chain','分店及資金'))+split(btn('goals',goal),routeCount>1?btn('change','轉型',stop):btn('plan63','開舖計劃'));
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
     const tip=staff<menu.filter(t=>t.on).length?'有餐品未請廚師。':pack>1.5&&pack>=curb?'打包排隊，試吓訓練打包員。':curb>1.5?'等車耐，試揀街坊速送。':info.filter(t=>t.late).length>info.length*.12?'遲送多，試「優先準時」。':'交收暢順。';
     h+='<div class="wait62"><b>'+tip+'</b><small>近 '+info.length+' 單平均等打包 '+pack.toFixed(1)+' 秒，等車 '+curb.toFixed(1)+' 秒</small></div>'
   }
   h+=split(btn('stalls','餐品及廚師'),btn('packers','管理打包組'));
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
 c.fillText(mkText300(market63.brands[n].name+' · 取餐'),320,82);tex.needsUpdate=true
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
  if(s.biz280?.focus===1&&i===3&&rest)return {r,next,i,rest:false,left,clock,age,viral:false,label:'宵夜'};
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
  return m.rest?'暫停入場 · 可預約一組 · '+timer(m.left)+' 後開'+m.next.name:
    m.viral?'爆紅中 · 留意出餐口同等位時間':m.r.note
 }
 function strip(m,fame){
  return '<aside class="day67"><div><b>'+m.clock+' · '+m.label+'</b><span>'+ (m.rest?'準備中':timer(m.left)+' 後休息')+'</span></div><p>'+info(m)+'</p>'+
  '<div class="timeline67">'+rows.map((r,i)=>'<span class="'+(i===m.i?'now67':'')+'">'+r.name+'<br>'+r.duration/60+' 分</span>').join('')+'</div>'+
  '<small>名氣 '+fame+'／100 · 每市之間有 1 分鐘整理。已派籌照帶位，員工繼續做手上嘅單。<br>下個時段 · '+m.next.name+'　'+m.next.note+'</small></aside>'
 }
 return {cap,rows,seconds,timer,at,pace,patience,strip,step}
})();

// Credits follow the dish, including both halves of a paired batch, across saves.
// A single player can work one burner per beat. Holding is slightly less efficient.
function tapRule67(){
 let last=-1e6,owner=null,streak=0;
 let lastPhysical740=null;
 function strike(t,s,z,held,trained=false,at740=null){
  const touch=!held&&Number.isFinite(at740);
  if(t>=last&&t-last<.098&&!(touch&&lastPhysical740!=null&&at740-lastPhysical740>=55))return null;
  lastPhysical740=touch?at740:null;
  streak=t>=last&&t-last<=.82&&s===owner?streak+1:1;
  owner=s;last=t;
  const burst=streak%5===0;
  const ceiling=trained?.46:.32;const used=Math.min(ceiling,Math.max(0,Number(z.boost67)||0));
  const power=(ceiling-used)*(burst?.47:z.tapCount?.20:.31)*(held?.71:1);
  z.boost67=used+power;
  return {power:power*100,streak,burst}
 }
 return {strike,reset(){owner=null;last=-1e6;streak=0;lastPhysical740=null}}
}

function teaPlan68(taste,ease=1){
 const target=[.38,.54,.70][taste],zones=[[.59,.83],[target-.085,target+.085],[.39,.61]];
 for(const pair of zones){const mid=(pair[0]+pair[1])/2,w=(pair[1]-mid)*ease;pair[0]=mid-w;pair[1]=mid+w}
 return {taste:['茶味濃','經典比例','奶香濃'][taste],zones,milkMs:2000,liftMs:1300,
  hit:(k,x)=>x>=zones[k][0]-1e-6&&x<=zones[k][1]+1e-6,
  aim:t=>.5-.5*Math.cos(Math.max(0,t)*Math.PI/[1650,1790,1930][taste])}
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

// Display stars are shared. Roast grades in prep92 and grade68 remain on their original 0..4 scale.
const Marks311=(()=>{
 const limits=[18.5,18,22,19,23,18,30,21,21,18,20,22,20,23];
 function grade(idx,hits,seconds,guidedBun=false){
  const n=hits.filter(Boolean).length,limit=limits[idx],late=!(guidedBun&&idx===2)&&seconds>limit;
  const raw=Math.min(late?2:hits.length,Math.max(idx===6?0:1,n));
  return {hits:n,limit,late,seconds,raw,stars:idx===6?[1,1,2,2,3][raw]:raw}
 }
 function line(a){return '★'.repeat(a.stars)+'☆'.repeat(3-a.stars)}
 function reason(a,weak){
  return [weak.length?'再練：'+weak.join('、'):'',a.late?'超時 '+(Math.max(.1,Math.ceil((a.seconds-a.limit)*10-1e-7)/10)).toFixed(1)+' 秒':''].filter(Boolean).join(' · ')
 }
 function label(idx,elapsed){
  const left=limits[idx]-elapsed;
  return left<0?'最多兩星':'三星 '+Math.min(limits[idx],Math.ceil(left))+' 秒'
 }
 return {grade,line,reason,label}
})();
function createTea67(api,say){
 let box,art,action,hint,pin,stamp,job,phase,pulls,from,held,finish,idle,raf,ptr,y0,scale,peak,plan,aimAt,zone,score,marks,tools,finishedAt,placed,amount,slide;
 const $=s=>box.querySelector(s),clip=x=>Math.max(0,Math.min(1,x)),now=()=>performance.now();
 const set=(el,v)=>{if(el.textContent!==mkText300(v))el.textContent=v};
 const move=(el,x,y)=>el.setAttribute('transform','translate('+x+' '+y+')');
 function layout(){
  box=document.createElement('dialog');box.id='tea67';box.setAttribute('aria-labelledby','teaTitle67');
  box.innerHTML=`<header><div><small class="live77">旺角 · 營業中</small><h2 id="teaTitle67">港式奶茶</h2></div><button type="button" class="back67" aria-label="返回">交返廚房</button></header>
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
    ptr=null;if(phase>0&&held)leave();else held=slide=false
   }
  }
  action.onkeydown=e=>{if(phase===4)return;if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat&&ptr==null&&!held){slide=false;start()}}};
  action.onkeyup=e=>{if(phase===4)return;if((e.key===' '||e.key==='Enter')&&ptr==null){e.preventDefault();release()}};
  action.onclick=e=>{
   if(job?.practice200&&phase===4){const prev=job;leave(true);openTea311(prev);return}
   if(!e.detail&&job&&ptr==null){slide=false;if(held)release();else start()}};
 }
 function arm(){clearTimeout(idle);if(!box.coach310?.guided&&!job?.practice200&&!api.soloCup(job))idle=setTimeout(()=>leave(),19800)}
 function leave(done=false){
  if(!job)return;
  const practice=job.practice200;if(!done&&phase<4)api.make(job,'cancel');
  clearTimeout(idle);clearTimeout(finish);cancelAnimationFrame(raf);
  held=slide=false;ptr=job=null;box.close();
  if(!done&&phase<4&&!practice)say(api.soloKitchen()?'未沖好 · 張單仲喺度':'交返廚房 · 自動繼續')
 }
 function show(n,msg,title,desc,flag){
  if(n<3)box.coach310?.step(n);else if(n===4)box.coach310?.done();else box.coach310?.step(3);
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
  if(phase===2){if(held)set(hint,hit?'放手！':'對準杯心就放手！');return}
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
  if(phase<3)set($('.live77'),box.coach310?.guided?'教學 · 不限時':Marks311.label(0,box.started310==null?0:(now()-box.started310)/1000));
  if(phase===0){
   const x=held?(slide?peak:clip(elapsed/plan.liftMs)):0;
   const d=54-x*62;move(tools.kettle,0,d);pour(200,70+d,200,149);
   progress(x);if(x>=1&&!slide)release()
  }else if(phase===1){
   const x=held?clip(elapsed/plan.milkMs):0;
   progress(x);tools.liquid.style.transform='scale('+(x?(.23+x*.69):0)+')';
   if(x>=1)release()
  }else if(phase===2){
   const x=held?plan.aim(now()-aimAt):0,dx=(x-.5)*94;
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
  if(box.started310==null){box.started310=now();api.make(job,'begin311',!!box.coach310?.guided)}
  
  if(phase===2){const r=api.make(job,'aim');if(!r)return;aimAt=r.t;set(hint,'對準杯心就放手！')}
  else if(phase===1){const r=api.make(job,'milk');if(!r)return;from=r.t;box.dataset.flow=1}
  else from=now();
  arm();held=true
 }
 function release(){
  if(!held)return;
  held=false;
  if(phase===0)pull(clip((now()-from)/plan.liftMs));
  else if(phase===1)stopMilk();else if(phase===2)tilt()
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
   set(hint,r.hit?'啱高度！再拉一次':x<plan.zones[0][0]?'矮咗少少，再拉高啲':'太高喇，今次早啲停');
   set(score,'拉茶　1 / 2');set(action,'按住再拉一次');arm()
  }
 }
 function stopMilk(){
  const r=api.make(job,'stop');box.dataset.flow=0;
  if(!r){set(hint,'按耐啲，到綠色先放手');return}
  tools.level=.23+r.level*.69;tools.liquid.style.transform='scale('+tools.level+')';
  aimAt=r.t;mark(1,r.hit);api.chime68(r.hit,2);
  show(2,'按住移壺，對準杯心放手','按住斟茶','太快放手可以再試，等壺嘴返到中間都得',r.hit?'奶量啱啱好':r.level<plan.zones[1][0]?'少咗奶':'多咗奶')
 }
 function tilt(){
  const r=api.make(job,'tilt');if(!r){set(hint,'按耐啲，對準杯心先放手');return}
  amount=r.x;placed=r.t;mark(2,r.hit);api.chime68(r.hit,3);
  tools.mixed.style.opacity=0;pour(200+(r.x-.5)*94,70,200,181);
  show(3,'撞緊茶…','出餐中','',r.hit?'正中杯心！':'偏咗少少');
  finish=setTimeout(()=>{
   const result=api.make(job,'finish');if(!result)return leave();
   const {stars,quality,combo,tip,bonus}=result,extra=result.rush?0:result.extra;
   const weak=['拉茶','奶量','杯心'].filter((v,i)=>marks[i].dataset.hit==='no');
   const reason=Marks311.reason(result.report311,weak);
   set($('.live77'),result.report311.seconds.toFixed(1)+' 秒 · '+result.report311.hits+'/3');
   const text=['順口奶茶','香濃奶茶','香滑奶茶','金牌奶茶'][stars]+(extra?'　+$'+extra:'');
   tools.liquid.style.transform='scale(1)';tools.mixed.style.opacity=1;
   if(result.practice200){
    show(4,text,'再沖一杯',reason||'練習不計收入',Marks311.line(result.report311));
    action.disabled=false;set($('.back67'),'離開練習');return
   }
   if(result.prepared){
    const msg=result.count?'沖好 '+result.count+' 杯 · 賣出先收錢':'未夠 2★ · 今次冇備貨';
    show(4,msg,result.count?'全批手作約 +$'+result.extra:'廚房照常出餐',reason||result.pair||'等同款單 · 唔使等客先沖',Marks311.line(result.report311));
    say(reason||result.pair||msg);finish=setTimeout(()=>leave(true),1550);return
   }
   show(4,text,result.count+' 份完成'+(result.rush?' · 團購 '+result.rushCount+' 份':' · 已出餐'),reason||(result.rush?result.msg79:(bonus?'手作 +'+bonus+'%　':'')+'品質 +'+quality+'　·　'+combo+' 連擊　·　小費 +'+tip+'%'),Marks311.line(result.report311));
   say(reason||result.pair||text);finish=setTimeout(()=>leave(true),1250)
  },670)
 }
 function openTea311(j){
  if(job)return;
  plan=api.make(j,'start');if(!plan)return;
  if(!box)layout();
  set($('.back67'),j.practice200?'離開練習':api.soloKitchen()?'稍後再沖':'交返廚房');
  box.dataset.first180=api.soloCup(j)?'1':'0';box.dataset.practice200=j.practice200?'1':'0';set($('.live77'),j.practice200?'練習 · 唔計收入':api.soloCup(j)?'開張教學 · 唔限時 · 唔使滿星':!j.prep92&&api.portions250?'2★ 同做 ×'+api.portions250(j):'旺角 · 營業中');
  job=j;ptr=null;held=slide=false;pulls=[];peak=0;from=now();
  CraftCoach310.bind(box,art,0)?.start(0);box.started310=null;
  marks.forEach((m,i)=>{set(m,String(i+1));m.dataset.hit=''});
  show(0,api.soloCup(j)?'按住下方按鈕，入綠色就放手':'拉到綠色，放手收壺','按住拉茶',j.practice200?'練習唔用食材，隨時可以離開。':api.soloCup(j)?'拉茶兩次，再落奶、斟茶。唔中都可以出餐。':j.prep92?'廚房照煮 · 2★ 備 '+api.portion100(0,2)+' 杯，3★ 備 '+api.portion100(0,3)+' 杯':'亦可以喺畫面上掃到綠色，再掃落嚟','拉茶　0 / 2');
  box.showModal();action.focus({preventScroll:true});tick()
 }
 return {cancel:()=>leave(),open:openTea311}
}

// UI keeps only transient pointer state. Authoritative orders stay in the restaurant.
function handsView65(layer,point,tags,api){
 const add=(tag,parent,cls)=>{const el=document.createElement(tag);el.className=cls;parent.append(el);return el};
 const dock=add('div',layer,'hands65'),note=add('div',dock,'note65'),meter=add('div',dock,'meter65');
 meter.innerHTML='<b></b><div><i></i></div>';note.setAttribute('role','status');
 const label=meter.querySelector('b'),pin=meter.querySelector('i'),work170=add('button',dock,'play170'),boss=add('button',dock,'owner66'),cup=add('button',dock,'cup65'),cut=add('button',dock,'bbq69');
 const action124=add('button',dock,'now124');action124.type='button';action124.hidden=true;
 action124.onclick=e=>{e.stopPropagation();if(!touch){const a=api.special126();if(a&&a.k!==1)api.open126();else api.open124()}};
 const hold92=add('button',dock,'take92');
 hold92.type='button';hold92.onclick=e=>{e.stopPropagation();if(touch||!api.live())return;
  const on=!api.claim92();api.reserve92(on);say(on?'下一碟留 3 秒，拖去綠圈':'已交返樓面')
 };
 const plates=Array.from({length:3},()=>add('button',dock,'plate65')),rings=[],lit=new Set(),passes=new Map(),ghost=add('div',layer,'float65');
 ghost.hidden=meter.hidden=dock.hidden=true;
 let touch=null,timer,flash='',until=0,bar,asked=false,old='';
 const dropSites=new Map();
 const place=(el,x,y)=>{if(el.style.left!==x+'px')el.style.left=x+'px';if(el.style.top!==y+'px')el.style.top=y+'px'};
 function clear(){
  for(const el of lit)el.classList.remove('lit65');lit.clear();
  for(const r of rings)if(!r.hidden){r.hidden=true;r.over792=false;r.classList.remove('over210')}dropSites.clear()
 }
 function reset(){
  clearTimeout(timer);clear();
  if(touch?.pick){
   touch.button.classList.remove('picked123');
   layer.classList.remove('picking123');note.hidden=true
  }
  touch=null;
  ghost.hidden=meter.hidden=true;api.pause(false)
 }
 work170.type='button';work170.hidden=true;
 boss.type='button';boss.title='老闆頂更 · 調更、設備同技能';boss.onclick=()=>{if(!touch)api.choose()};
 function say(s){flash=s;until=performance.now()+1500}
 let groupUI;const teaRoom=createTea67(api,say),roastRoom=createRoast69(api,say);api.onShift160=()=>api.active160();api.closeCup180=j=>(j.station.idx===0?teaRoom:roastRoom).cancel();api.play160=(n,j)=>(n===0?teaRoom:roastRoom).open(j);
 cut.type='button';cut.onclick=e=>{e.stopPropagation();if(!touch&&cut.job)roastRoom.open(cut.job)};
 function targets(j,highlight){
  const out=[];let n=0;
  if(highlight){for(const el of lit)el.classList.remove('lit65');lit.clear();dropSites.clear()}
  const occupied=new Set(),floor=api.onFloor170();
  const options=floor?api.floorTargets792(j):api.matches(j).map(job=>({job,double:highlight&&api.paired122(j,job.cust)}));
  for(const {job:other,double} of options){
   const tag=tags.get(other.cust),r=tag&&!tag.hidden&&!api.guide190()&&!floor?tag.getBoundingClientRect():null;
   if(highlight&&tag&&r){tag.classList.add('lit65');lit.add(tag);dropSites.set(tag,other.cust)}
   const ps=[];
   for(const spot of other.table.places){
    // Two parties at a shared table only need one drop zone. The dragged
    // ticket takes priority there, matching the authoritative hit order.
    if(occupied.has(spot.t))continue;
    occupied.add(spot.t);
    const p=point(spot.t.x,1.1,spot.t.z);if(p.off||!Number.isFinite(p.x+p.y))continue;
    ps.push(p);
    if(!highlight)continue;
    const ring=rings[n]??(rings[n]=add('div',layer,'target65'));n++;
    if(ring.floor792!==floor){ring.floor792=floor;ring.classList.toggle('floor792',floor)}
    dropSites.set(ring,other.cust);
    if(ring.double792!==double){ring.double792=double;ring.textContent=double?'×2':'';ring.classList.toggle('two122',double)}
    if(ring.hidden)ring.hidden=false;
    place(ring,Math.round(p.x),Math.round(p.y))
   }
   if(ps.length||r)out.push({ps,r,g:other.cust,job:other})
  }
  if(highlight){
   for(let i=n;i<rings.length;i++)if(!rings[i].hidden){rings[i].hidden=true;rings[i].over792=false;rings[i].classList.remove('over210')}
   touch.targets792=out;
   if(!floor)api.focusTray792(j,out,null)
  }
  return out
 }
 function hitTest(j,x,y){
  // The plate is drawn above the finger. Prefer a direct hit, then its centre.
  const list=targets(j,false);
  return api.onFloor170()?api.hit210(list,x,y):hit(list,x,y)||hit(list,x,y-29)
 }
 function hit(list,x,y){
  const bubble=list.find(({r})=>r&&x>=r.left-4&&x<=r.right+4&&y>=r.top-4&&y<=r.bottom+4);
  if(bubble)return bubble.g;
  let score=46,best=null;
  for(const {ps,g} of list)for(const p of ps){
   const d=Math.hypot(p.x-x,p.y-y);if(d<score){score=d;best=g}
  }
  return best
 }
 function releaseLater(ms){
  clearTimeout(timer);
  timer=setTimeout(()=>{const tea=touch?.tea;reset();say(tea?'過咗火候 · 自動繼續':api.noRunner()?'再拖餐去客枱':'交返樓面送餐')},ms)
 }
 function move(e){
  if(!touch||touch.id!==e.pointerId||touch.tea)return;
  if(e!==touch.last591)touch.last591={clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId};
  place(ghost,e.clientX,e.clientY-29);
  if(api.onFloor170()){
   const rows=touch.targets792||[];
   const to=Math.hypot(e.clientX-touch.x,e.clientY-touch.y)>=16&&api.hit210(rows,e.clientX,e.clientY);
   api.focusTray792(touch.j,rows,to);
   for(const ring of rings)if(!ring.hidden){
    const over=!!to&&dropSites.get(ring)===to;
    if(ring.over792!==over){ring.over792=over;ring.classList.toggle('over210',over)}
   }
  }
  if(Math.hypot(e.clientX-touch.x,e.clientY-touch.y)>11){
   touch.moved=true;
   // A steady drag on a slow device is still input. Keep a hard upper limit.
   const age=performance.now()-touch.start;
   if(e!==touch.last591&&age-touch.renewed>850&&age<7800){touch.renewed=age;releaseLater(4200)}
  }
 }
 function selectTray(){
  const t=touch;
  t.id=null;t.pick=true;ghost.hidden=true;t.button.classList.add('picked123');
  layer.classList.add('picking123');
  note.textContent=api.paired122(t.j,t.j.cust)?'撳 ×2 綠圈送兩份 · 再撳碟餐取消':'撳綠圈送餐 · 再撳碟餐取消';
  note.hidden=false;releaseLater(5000)
 }
 const destination=el=>el?.closest?.('.target65, .mk-order');
 function outside(e){
  if(!touch?.pick)return;
  const target=destination(e.target);
  if(target&&dropSites.has(target))return;
  const same=touch.button.contains(e.target);
  reset();
  if(same){e.preventDefault();e.stopPropagation();say('交返樓面送餐')}
 }
 function chooseSite(e){
  if(!touch?.pick)return;
  const el=destination(e.target),to=dropSites.get(el);
  if(!to)return;
  // Swallow the normal inspect-order click only when a meal was selected.
  e.preventDefault();e.stopPropagation();
  const {j}=touch;
  const valid=api.matches(j).some(k=>k.cust===to);
  reset();
  if(!api.live())return;
  if(!valid)return say('呢枱已經上咗餐 · 交返樓面');
  feedback(api.send(j,to),j,false)
 }
 document.addEventListener('pointerdown',outside,true);
 layer.addEventListener('click',chooseSite,true);
 function begin(e,b,j=b.job){
  if(touch||!j||e.button!==0||e.isPrimary===false||!api.live())return;
  const tea=b===cup;
  if(tea&&j.station.idx===0){e.stopPropagation();return}
  if(tea?api.tea()!==j:!api.ready().includes(j))return;
  e.preventDefault();e.stopPropagation();try{b.setPointerCapture(e.pointerId)}catch{return}
  touch={id:e.pointerId,j,tea,start:performance.now(),button:b,x:e.clientX,y:e.clientY,renewed:0};note.hidden=true;action124.hidden=true;
  if(tea){
   meter.hidden=false;meter.classList.toggle('meal66',j.station.idx!==0);
   label.textContent='到綠色就放手';pin.style.left='0%';meter.style.setProperty('--tea65','0%')
  }else{
   api.pause(j);ghost.innerHTML=api.icon(j.station);ghost.hidden=false;
   targets(j,true);move(e)
  }
  releaseLater(tea?2010:4200)
 }
 function end(e){
  if(!touch||e.pointerId!==touch.id)return;
  const {j,tea,start}=touch,ms=performance.now()-start;
  if(!tea&&!touch.moved&&(!api.onFloor170()&&plates.includes(touch.button))&&Math.hypot(e.clientX-touch.x,e.clientY-touch.y)<=11&&api.live()&&api.held(j))return selectTray();
  if(!tea&&Math.hypot(e.clientX-touch.x,e.clientY-touch.y)<16){
   reset();if(api.onFloor170())api.miss200?.();
   return say('按住出餐枱嘅餐，拖去客枱綠圈')
  }
  const dest=!tea&&hitTest(j,e.clientX,e.clientY);
  reset();
  if(!api.live())return;
  if(tea&&ms<1000)return say('按住，到綠色先放手');
  if(tea&&ms>1580)return say('過咗少少 · 自動繼續');
  if(!tea&&!dest){
   if(api.onFloor170())api.miss200?.();
   return say(api.onFloor170()?'放喺客枱綠圈入面':'拖到綠圈或發光餐單')
  }
  feedback(tea?api.pour(j):api.send(j,dest),j,tea)
 }
 function feedback(result,j,tea){
  if(result?.scheduled190)return;
  if(result?.serveCents122>0)say((result.double?'雙送':'親送')+' +$'+Number((result.serveCents122/100).toFixed(2))+' · 埋單收 · '+result.combo+' 連擊');
  else if(result)say(j.rush78?'團購 · '+result.count+' 份同煮':(tea?(result.count+' 份同煮') :result.double?'送到兩份':'送到')+' · '+result.combo+' 連擊 · 加成 +'+result.bonus+'%');
  else say('員工已經接手')
 }
 function bind(b){
  b.type='button';b.onpointerdown=e=>begin(e,b);b.onpointermove=move;b.onpointerup=end;
  b.onlostpointercapture=b.onpointercancel=e=>{if(e.pointerId===touch?.id)reset()};
  b.oncontextmenu=e=>e.preventDefault();return b
 }
 api.tray200={
  dragging:()=>!!touch,
  begin(e,b,j){if(!e||e.pointerId==null||!j||touch)return false;begin(e,b,j);return touch?.button===b},
  move,end,cancel(e){if(touch?.id===e.pointerId)reset()}
 };
 [cup,...plates].forEach(bind);
 cup.onclick=e=>{e.stopPropagation();if(!touch&&cup.job?.station.idx===0)teaRoom.open(cup.job)};
 window.addEventListener('blur',reset);document.addEventListener('visibilitychange',reset);
 function set(b,j,title){
  b.hidden=!j;if(!j){b.job=null;return}
  if(b===cup||b===cut){
 const stock=j.prep92&&api.stocked92(j.station.idx);
 b.disabled=!!stock;
 if(j.prep92)title=stock?'備好 '+stock+(j.station.idx?' 份':' 杯'):(j.station.idx?'斬料':'沖茶');
 else{const n=api.portions(j);if(n>1)title+=' ×'+n}
 }
 const key=j.station.name+title;
  if(b.dataset.k!==key){b.dataset.k=key;b.innerHTML=api.icon(j.station)+title;b.setAttribute('aria-label',(b.disabled?'':j.prep92?'親手':'')+title+' '+j.station.name)}
  b.job=j
 }
 function passButtons(){
  const map=new Map();
  for(const j of api.ready(true))if(!map.has(j.station))map.set(j.station,j);
  for(const [s,b] of passes)if(!map.has(s)){b.hidden=true;b.job=null}
  for(const [s,j] of map){
   let b=passes.get(s);
   if(!b){b=bind(add('button',layer,'pass66'));passes.set(s,b)}
   const p=point(s.x,MKSpace460.passY+.05,MKSpace460.passZ),right=point(s.x+.52,MKSpace460.passY+.05,MKSpace460.passZ),w=Math.abs(p.x-right.x)*2;
   const lesson=api.guide190();
   b.hidden=p.off||p.y<65||p.y>innerHeight-68||!lesson&&!api.onFloor170()&&w<17;
   if(b.hidden)continue;
   place(b,p.x,p.y);b.style.width=Math.min(59,Math.max(lesson?48:api.onFloor170()?Math.min(38,Math.max(28,w)):0,w))+'px';b.style.height=(lesson?44:Math.min(40,Math.max(api.onFloor170()?32:24,w*.63)))+'px';
   if(b.job!==j){b.job=j;b.setAttribute('aria-label','出餐口 · 拖送'+s.name)}
  }
 }
 return ()=>{
  const scene190=api.onFloor170();
  if(!api.live()||api.onShift160()){
   if(touch)reset();dock.hidden=true;flash='';until=0;for(const b of passes.values())b.hidden=true;return
  }
  const now=performance.now();
  if(touch){
   if(touch.tea){const ui=dock.querySelector('.group78');if(ui)ui.hidden=true;
    const ms=now-touch.start;
    pin.style.left=Math.min(99,ms/20)+'%';meter.style.setProperty('--tea65',Math.min(100,ms/16)+'%');
    label.textContent=ms<1000?'到綠色就放手':ms<=1580?'啱啱好！放手':'過咗少少'
   }else if(!api.held(touch.j)||!api.ready().includes(touch.j))reset();
   else if(scene190&&!touch.tea&&!touch.pick){
    targets(touch.j,true);
    if(touch.last591)move(touch.last591)
   }
   return
  }
  if(!scene190||api.guide190()||api.desk190()==='tools')passButtons();
  else if(passes.size)for(const b of passes.values())if(!b.hidden)b.hidden=true;
  if(api.guide190()){dock.hidden=true;flash='';until=0;return}
  if(scene190&&api.desk190()!=='tools'){if(!dock.hidden)dock.hidden=true;return}
  const arc=api.special126(),task126=arc&&arc.k!==1?arc:null,target126=task126?.k===0?task126.seq[task126.hits]:-1;
  const slot92=target126===0?-1:api.state().post;
  const tea=slot92<1||slot92===6?api.offer92(0):api.tea(),bb=api.offer92(6),grab=api.claim92();
  const holdLabel=api.waitingPair122()?(grab>0?'留 '+Math.ceil(grab)+'秒':'等雙送'):grab>0?'留 '+Math.ceil(grab)+'秒':grab<0?'等出餐':'留餐自送';
  hold92.hidden=api.noRunner();if(hold92.textContent!==mkText300(holdLabel)){hold92.textContent=holdLabel;hold92.setAttribute('aria-pressed',String(!!grab));hold92.title=grab?'取消留餐':'留下一份俾我拖送，3 秒後交返樓面'}
  hold92.classList.toggle('go92',grab>0);
  const ready121=api.ready(),jobs=api.dock122(ready121).slice(0,innerWidth<460?1:innerWidth<620?2:3);
  const handsBusy190=scene190&&api.busy190();
  set(cut,handsBusy190?null:bb,'斬料');
  dock.hidden=false;
  const title=api.label();boss.classList.toggle("mark70",api.unspent()>0);
  const slot=api.state().post,shown=slot>=0&&!tea&&!bb?api.station():null;
  const key=title+'-'+(shown?.name||'');
  if(key!==old){old=key;boss.innerHTML=(shown?api.icon(shown):'')+title;boss.setAttribute('aria-pressed',String(title!=='頂更'));boss.setAttribute('aria-label',slot>=0?title+' · '+api.station().name:title)}
  bar??=document.querySelector('.bar');
  const margin=bar?innerHeight-bar.getBoundingClientRect().top:68;
  dock.style.bottom=(margin>15&&margin<180?margin+8:78)+'px';
  const verb=['沖茶','沖鴛鴦','焗包','焗撻','煮麵','煮麵','斬料','焗飯','整甜品','整冰','煎多士','煮麵','煮麵','煮飯'][tea?.station.idx]||'做餐';
  set(cup,handsBusy190?null:tea,tea?.station.idx===0?'親手沖茶':'按住'+verb);
  plates.forEach((b,i)=>{
    const pair=jobs[i]&&api.canPair121()&&ready121.some(j=>j!==jobs[i]&&j.cust===jobs[i].cust);
    b.classList.toggle('two122',!!pair);
    set(b,jobs[i],i===0&&api.signature124()?(pair?'親送 ×2':'親送'):pair?'一拖兩份':i?'':'拖送')
  });
  const c=api.streak(),duo=api.cup73?.()||api.duo()||(!c&&api.tip71());
  note.hidden=now>=until&&!duo&&!c&&(!jobs.length||asked);
  if(!note.hidden)note.textContent=now<until?flash:duo?duo:c?c+' 連擊 · 仲有 '+api.left()+' 秒':'由出餐口拖去客枱綠圈';
  if(grab&&(now>=until||grab>0)){note.hidden=false;note.textContent=grab>0?'拖餐點去客枱綠圈':'等下一碟 · 再撳可取消'}
  if(api.trayWait160()>0&&now>=until&&!grab){note.hidden=false;note.textContent='交還托盤 · '+Math.ceil(api.trayWait160())+' 秒後再送'}
  const earned=api.notice122();
  if(earned&&now>=until&&!grab){note.hidden=false;note.textContent=earned}
  if(api.waitingPair122()&&now>=until){
    note.hidden=false;note.textContent=grab>0?'同枱兩份！拖餐去 ×2':'等同枱兩份 · 樓面照常送餐'
  }
  if(jobs.length&&now<until)asked=true;groupUI??=api.rush()?.ui(dock,add,teaRoom,roastRoom,cup,cut);
  const shift124=api.board124(),busy124=groupUI?.(now<until||!!shift124||!!task126);
  cup.classList.toggle('glow126',target126===0&&!api.signature124()&&!!tea&&!cup.disabled);
  cut.classList.toggle('glow126',target126===6&&!api.signature124()&&!!bb&&!cut.disabled);
  plates[0]?.classList.toggle('glow126',target126!==-1&&api.signature124());
  if(task126&&!busy124&&now>=until){
   const a=task126,sec=Math.ceil((a.k===0?a.limit:180)-a.t);
   let text='';
   if(!a.k){
    const food=target126?'燒味':'奶茶';
    const action=api.signature124()?'拖「親送」去客枱綠圈':api.stocked92(target126)?food+'已備好，等客落單':target126?'斬料 2★ 再親送':'沖茶 2★ 再親送';
    text=a.hits+'/3 · '+action+' · '+sec+'秒 ›'
   }else{
    const n=3-a.calls;
    const tally=(num,goal)=>num>=goal?'✓':num+'/'+goal;
    text='準時 '+tally(a.hits,api.goal126())+' · 加急 '+tally(a.rescued,api.need126())+' · '+(n?'撳橙單 ×'+n:'已接 '+a.tickets.length+'/8')+' ›'
   }
   action124.hidden=false;note.hidden=true;
   if(action124.textContent!==mkText300(text))action124.textContent=text;
   return
  }
  if(busy124)note.hidden=true;
  action124.hidden=!!busy124||!shift124||now<until||!!grab||!!earned;
  if(!action124.hidden){
   note.hidden=true;
   const a=shift124,n=MK124.score(a),left=12-a.done;
   let label='親製親送 '+n+' · 餘 '+left+' 枱 ›';
   if(a.k===2){
    const {queue,pass}=api.load124();
    const min=MK124.both(a.grade),other=1-a.dir;
    const hint=min&&a.by[a.dir]>=min&&a.by[other]<min&&a.swaps<2?' · 轉'+(other?'樓面':'廚房'):' · 餘 '+left+' 枱';
    label=MK124.shifts[a.dir]+' '+n+' · 等煮 '+queue+' 待取 '+pass+hint+' ›'
   }
   if(action124.textContent!==mkText300(label))action124.textContent=label
  }
  if(grab>0&&api.signature124()&&!busy124){note.hidden=false;note.textContent='自己整嗰份！拖餐點去客枱綠圈'}
 }
}

function ownerPanel66(api,btn){
 const {post,floor,cooked,sent,saved}=api.state(),pay=api.rates();
 const option=(key,name,on)=>btn('owner66:'+key,(on?'✓ ':'')+name,false,on?'listed':'');
 const rate=n=>'$'+(+n.toFixed(1))+'／分';
 const kitchen=post<0?'有廚師就可提早沖茶或斬料，2★ 起備餐。冇廚師就直接做張單。':(post===0?'撳「沖茶」，拉茶、落奶、斟茶。':post===6?'撳「斬料」，斬、裝、擺、淋。':'按住做餐，入綠色放手。')+(pay.cook?'頂更時慳 '+rate(pay.cook)+'，嗰份唔加經驗。':'呢檔未請人，自己煮快啲。');
 return '<div class="shift66"><h3>老闆頂更</h3><p>可以兩樣都做。放低電話，員工照樣接手。90 秒內做到 2★ 奶茶同 燒味 3/4 步，之後 8 份加價 20%，八檔起計 12 份。</p>'+
 '<div class="card66"><span>煮咗 '+cooked+' 份　送咗 '+sent+' 份</span><strong>慳咗 $'+saved.toFixed(1)+'</strong></div>'+
 '<h4>廚房 · 揀一檔</h4><div class="list">'+option('-1','交畀廚房',post===-1)+
 api.list().map(s=>option(s.idx,s.icon+'<span>'+s.name+'<small>'+(s.hired?'有廚師':'未請人')+'</small></span>',s.idx===post)).join('')+'</div><p>'+kitchen+'</p>'+
 '<h4>樓面</h4><div class="list">'+option(floor?'floor':'stay','交畀樓面',!floor)+option(floor?'stay':'floor','自己送餐',floor)+'</div><p>'+
 (floor?'拖餐去綠圈。'+'親送加成埋單時計。':api.noRunner?.()?'未有樓面，返全店撳「送餐」。':'想試送餐就撳「留餐自送」，見到餐點就拖去綠圈。')+
 '</p><footer class="split">'+btn('owner66:auto','全自動')+btn('owner66:go',post>=0||floor?'開工 ›':'返回餐廳',false,'prime')+'</footer></div>'
}

// A scoring pass is attached to one real order. Practice uses the same gestures
// and scoring, with no access to the restaurant, timers, or cash.
function roastModel69(name,seed,ease=1){
 const kind=/燒鵝/.test(name)?1:/燒肉/.test(name)?2:/拼|三寶/.test(name)?3:0;
 const cuts=[109+seed%19,193+Math.floor(seed/19)%17,274+Math.floor(seed/47)%17];
 const scoops=1+Math.floor(seed/3)%3;
 const riceTargets=[[],[[282,176]],[[253,179],[305,174]],[[246,183],[310,185],[277,148]]][scoops];
 const slots=[[109,192],[170,205],[230,207],[289,192]],tray=[[60,53],[153,53],[247,53],[340,53]];
 const reverse=!!(seed%2),line=reverse?[...slots].reverse():slots;
 const state={name,kind,cuts,scoops,riceTargets,slots,tray,line,reverse,step:0,carved:[],rice:[],placed:[],stars:[],sauce:[],misses:0};
 const distance=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
 function nearest(pts,to,used){
  return pts.map((p,i)=>[i,distance(p,to)]).filter(([i])=>!used.includes(i)).sort((a,b)=>a[1]-b[1])[0]
 }
 function target(p){
  if(state.step===1)return distance(p,[91,169])<=87?0:-1;
  if(state.step!==2)return -1;
  const n=nearest(tray,p,state.placed.map(s=>s.from));return n&&n[1]<=49?n[0]:-1
 }
 function next(part,accurate,end){
  if(!accurate)state.misses++;
  const score=state.misses===0;
  if(end){state.stars.push(score);state.step++;state.misses=0}
  return {part,accurate,end,score}
 }
 function play(act,v){
  const p=state.step;
  const valid=a=>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite);
  if(p===0&&act==='cut'&&valid(v)){
   const [i,d]=nearest(cuts.map(x=>[x,161]),[v[0],161],state.carved);
   if(d>44||v[1]<68||v[1]>250)return false;
   state.carved.push(i);return next(i,d<=12*ease,state.carved.length===3)
  }
  if((p===1||p===2)&&act==='drop'&&valid(v?.to)&&valid(v?.from)){
   const src=target(v.from);if(src<0)return false;
   const [i,d]=nearest(p===1?riceTargets:slots,v.to,p===1?state.rice:state.placed.map(s=>s.to));
   if(d>(p===1?73:61))return false;
   if(p===1)state.rice.push(i);else state.placed.push({from:src,to:i});
   return next(i,d<=(p===1?25:23)*ease,p===1?state.rice.length===scoops:state.placed.length===4)
  }
  if(p===3&&act==='sauce'&&Array.isArray(v)&&v.length>=2&&v.length<=400&&v.every(valid)){
   let count=0,length=0,covered=new Set(),back=0;
   for(let k=1;k<v.length;k++){
    const a=v[k-1],b=v[k],len=distance(a,b);if(len>510)return false;
    length+=len;back+=Math.max(0,(reverse?1:-1)*(b[0]-a[0]));
    for(let i=0;i<=Math.ceil(len/5);i++){
     const t=i/Math.max(1,Math.ceil(len/5)),q=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
     for(let j=0;j<4;j++)if(distance(q,line[j])<=19){covered.add(j);if(j===count)count++}
    }
   }
   if(covered.size<2||length<62)return false;
   state.sauce=v;return next(count,count===4&&length<330&&back<44,true)
  }
  return false
 }
 function result(price){
  if(state.step!==4)return false;
  const stars=state.stars.filter(Boolean).length;
  return {stars,quality:[4,6,9,13,17][stars],extra:roastPrice69(stars,price)}
 }
 return {state,play,result,target}
}
function roastPrice69(stars,price){
 return Math.min(40,Math.round(price*([0,0,.10,.20,.30][stars]||0)))
}
// Only the foreground Mong Kok shop can earn and redeem a pair.
// No offline multiplier. Count actual dishes, including those served by staff.
const pair69={
 read(s){
  const d=s?.duo69;
  if(!d||![0,6,-1].includes(d.want)||!Number.isFinite(d.left)||d.left>90||d.left<0||!Number.isInteger(d.n)||d.n<0||d.n>12)return null;
  return d
 },
 step(s,t){const d=this.read(s);if(d?.left>0&&(d.left=Math.max(0,d.left-t))<=0)d.want=-1},
 stamp(s,idx,active=4,star=false){
  const d=this.read(s)||{want:-1,n:0,left:0};s.duo69=d;
  if(d.n&&d.double)return '';
  if(d.want===idx&&d.left>0){
   d.n=active>=8?12:8;d.double=true;d.star=!!star;d.left=0;d.want=-1;return '招牌拍檔 · 之後 '+d.n+' 份加價 '+(d.star?30:20)+'%'
  }
  d.n=Math.min(8,Math.max(4,active));d.double=false
  if(!d.left){d.want=idx===0?6:0;d.left=90}
  return this.label(s)
 },
 label(s){
  const d=this.read(s);
  if(!d)return '';
  if(d.n&&d.double)return '招牌 +'+(d.star?30:20)+'% · 餘 '+d.n+' 份';
  return (d.n?'示範 +10% ×'+d.n+'  ':'')+(d.left?'拍檔挑戰 · '+(d.want?'燒味 3/4 步':'奶茶 2★')+' · '+Math.ceil(d.left)+'秒':'')
 },
 extra(s,subtotal){
  const d=this.read(s);if(!d?.n||!(subtotal>0))return 0;
  d.n--;return Math.round(subtotal*(d.double?d.star?30:20:10))/100
 }
};

// One 400 x 320 work surface. Input coordinates map to the art rather than
// to the page, so the cooking tools still track a finger after rotation.
function roastArt69(){
 const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 let seed=69;
 const roll=m=>Math.floor(m*(seed=Math.imul(48271,seed)>>>0)/4294967296);
 const grad=(name,str,x=0,y=1)=>{
  const a=str.split(' ');return '<linearGradient id="'+name+'69" x1="0" y1="0" x2="'+x+'" y2="'+y+'">'+each(a.length,i=>'<stop offset="'+i/(a.length-1)+'" stop-color="#'+a[i]+'"/>')+'</linearGradient>'
 };
 const use=(id,x,y,d=1,rot=0)=>'<use href="#'+id+'69" transform="translate('+x+' '+y+') rotate('+rot+') scale('+d+')"/>';
 const grain=(x,y,rot)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="4.2" ry="1.95" transform="rotate('+rot+' '+x+' '+y+')" fill="#'+['fffef3','fff4cf','f9e6bc','fffbee','fffcde'][roll(5)]+'" stroke="#d19c62" stroke-opacity=".52" stroke-width=".65"/>';
 const grains=(n,rx,ry)=>each(n,i=>{let a=roll(628)*.01,r=Math.sqrt(roll(1000)*.001);return grain(Math.round(rx*r*Math.cos(a)),Math.round(ry*r*Math.sin(a)),roll(180))});
 function crust(n,w,h){return each(n,i=>'<ellipse cx="'+roll(w)+'" cy="'+roll(h)+'" rx="'+(1+roll(5))+'" ry="'+(.45+roll(17)*.1)+'" fill="#'+['651106','ffc041','fff2ad','4b0f0a','fc7030'][i%5]+'" opacity="'+(.15+roll(60)*.01)+'"/>')}
 const log='M47 164Q50 127 78 126C96 107 117 128 133 115Q142 109 167 115C192 120 211 98 244 113C269 121 294 105 321 126Q351 129 353 158Q360 176 338 195C325 217 282 197 263 207C249 215 223 203 210 209C176 218 159 206 132 215C116 219 107 207 91 209Q42 208 47 164Z';
 const slice='M-30 -27C-25 -46 0 -39 16 -32Q36 -24 32 5L29 30C19 48 -17 41 -29 27Q-37 16 -30 -27Z';
 const face='M-28 -24C-24 -38 -6 -36 14 -29Q34 -25 27 6L24 25C12 39 -17 31 -26 22Q-35 17 -28 -24Z';
 const cuts=['M-26 5Q-12 0 -4 -16T24 -21','M-28 -5Q-14 -15 -6 -5C6 3 12 8 27 -1','M-25 16Q-10 10 6 14L24 18'];
 const sliceDef=each(3,i=>`<g id="slice${i}69">
 <path d="${slice}" transform="translate(1 5)" fill="#601909" stroke="#461405" stroke-width="2.2"/>
 <path d="${slice}" fill="url(#skin${i}69)" stroke="#7a2109" stroke-width="2"/>
 <path d="${face}" fill="url(#meat${i}69)" stroke="${['#ef5421','#99290e','#b6581c'][i]}" stroke-width="3"/>
 <g clip-path="url(#edge69)">
 <path d="M-29 -25Q-6 -33 12 -26L29 -16M-32 16Q-14 30 5 27T26 24" stroke-width="5" stroke="#ffdba6" fill="none" opacity=".82"/>
 <path d="${cuts[i]}" fill="none" stroke="#fff0cb" stroke-width="${i===2?10:4.4}" opacity=".93"/>
 <path d="${cuts[i]}" fill="none" stroke="#f68e54" stroke-width="1.3"/>
 ${each(18,k=>'<path d="M'+(-31+roll(42))+' '+(roll(64)-32)+'q8 2 15 -3" fill="none" stroke="'+(k%2?'#8b2709':'#fff4ca')+'" opacity=".24" stroke-width="1.3"/>')}
 </g>
 <path d="M-26 -31Q-20 -40 -4 -36M30 -6L28 9M-30 7L-29 16" stroke="#ffbb4d" stroke-width="2.2" stroke-linecap="round" fill="none"/>
 <path d="M-24 -32l5 -3M-14 -36l4 1M20 31l-7 3" stroke="#fff4a1" stroke-width="2.2" stroke-linecap="round"/>
 ${i===2?'<path d="M-26 -21Q-17 -3 24 4L28 -18Q-9 -37 -26 -21" fill="url(#skin269)"/><g transform="translate(-16 -20)">'+crust(19,36,12)+'</g>':''}
 </g>`);
 const defs=`<defs>
 ${grad('walnut','713321 ab5930 c67b48 a04b2c 712d1b')}
 ${grad('block','ffd590 f3b266 e29a55 d8884a',.2)}
 ${grad('edgeB','64250e b75b2a e89047 b4562a 803818 4a2416',1,0)}
 ${grad('skin0','641607 a72b09 f57016 d33c12 951b09 4a0d09 280b08')}
 ${grad('skin1','421607 a0440c ef9829 ab520d 6a2208 38170e 220f06')}
 ${grad('skin2','8b380e f3a438 ffc250 d76f14 9f440f 6f2409')}
 ${grad('meat0','fa8354 ffa17a ffcc98 ff996a e96938',.4)}
 ${grad('meat1','a75735 c27a4e f4c18b c37d58 94402c',.4)}
 ${grad('meat2','eca256 ffe4b5 f7b371 ffdfaf d37d36',.4)}
 ${grad('shine','ff8d18 ffc433 fff5a0 f1831a',.3)}
 ${grad('china','99846d f7e6c4 fffef1 ffecc7 d2ba94 a47c55',1,0)}
 ${grad('blade','45433e 9da7a3 dbe2de fffceb b7c4c3 748285',.7)}
 ${grad('red','6b1310 c4321f ee5832 bf2519 981c0f 490c0a',1,0)}
 ${grad('brass','864014 eca447 fff0a0 ce7624 994c18',1,0)}
 ${grad('bowl','0a302c 196350 258976 074740 10392c',1,0)}
 ${grad('leaf','246729 6f9f24 538b17 134a21',.48)}
 ${grad('stem','bedc62 f3f3b4 fff5c7 98c253',1,0)}
 ${grad('rice','fff9d7 fff9de f2daaa c18b52',.14)}
 <radialGradient id="shadow69"><stop stop-color="#341707" stop-opacity=".88"/><stop offset="1" stop-color="#390e00" stop-opacity="0"/></radialGradient>
 <radialGradient id="glow69" cx=".29" cy="0" r=".96"><stop stop-color="#ffda77" stop-opacity=".62"/><stop offset=".83" stop-color="#ffc567" stop-opacity="0"/></radialGradient>
 <pattern width="84" height="45" id="wood69" patternUnits="userSpaceOnUse">
 <path d="M0 2H84M0 17Q17 16 33 20T84 23M0 33Q45 28 84 33" fill="none" stroke="#ffa665" stroke-width="1" opacity=".44"/>
 <path d="M0 0H84M0 9Q38 6 52 10T84 9M0 27Q61 29 84 26M0 35L47 34" stroke="#5f2113" stroke-width="1.6" fill="none" opacity=".39"/></pattern>
 <clipPath id="log69"><path d="${log}"/></clipPath>
 <clipPath id="edge69"><path d="${face}"/></clipPath>
 <linearGradient id="syrupFill69" x2="0" y2="1"><stop stop-color="#822608"/><stop offset=".28" stop-color="#bd460b"/><stop offset=".55" stop-color="#6c1509"/><stop offset=".92" stop-color="#a53501"/><stop offset="1" stop-color="#641305"/></linearGradient>
 <clipPath id="plate69"><ellipse cx="200" cy="203" rx="141" ry="77"/></clipPath>
 <g id="chive69"><path d="M-5 -2L2 -6 5 0 -3 3Z" fill="#388022" stroke="#195417" stroke-width=".65"/><path d="M-4 -1L2 -4" stroke="#a9d952" stroke-width="1.7"/></g>
 <g id="stamp69"><circle r="15" fill="#115545" stroke="#d7a75b" stroke-width="2"/><path d="M-9 -8L-4 -5Q0 -7 4 -5L9 -8V3Q8 9 0 9Q-8 9 -9 3Z" fill="#ffe49a"/><path d="M-5 -1v2M5 -1v2M-2 4L0 3 2 4" fill="none" stroke="#4e2f1d" stroke-linecap="round" stroke-width="1.7"/></g>
 <g id="ladle69"><path d="M-5 5L-4 -72Q1 -85 7 -72L6 5" stroke="#713615" stroke-width="2" fill="url(#brass69)"/><ellipse rx="26" ry="24" fill="url(#blade69)" stroke="#513a25" stroke-width="2"/><ellipse rx="22" ry="18" fill="#74200a" stroke="#dc6a27" stroke-width="2"/><path d="M-16 -7Q-5 -19 13 -11" fill="none" stroke="#ffba63" stroke-width="2" stroke-linecap="round"/></g>
 <g id="knife69" stroke="#453427" stroke-width="1.8"><path d="M-4 -128L-7 -69L7 -65L6 -129Q1 -135 -4 -128" fill="url(#walnut69)"/><path d="M-5 -83H6V-70H-6Z" fill="url(#brass69)"/>
 <path d="M-32 -71H5Q11 -50 3 42L-35 38Z" fill="url(#blade69)"/><path d="M-1 -69Q6 -20 -1 40L3 41Q10 -34 5 -69" fill="#fff9df" stroke="none"/><circle cx="-25" cy="28" r="3" fill="#553522"/>${use('stamp',-16,-38,.61)}</g>
 <g id="mound69"><path d="M-45 10Q-45 -27 -12 -30Q28 -38 42 -4Q51 20 17 28Q-39 36 -45 10Z" fill="url(#rice69)" stroke="#d3a364" stroke-width="2"/>${grains(117,42,28)}</g>
 <g id="paddle69"><path d="M-6 18L-7 91Q0 103 7 91L6 14" fill="url(#walnut69)" stroke="#561f0c" stroke-width="2"/><ellipse rx="32" ry="38" fill="url(#block69)" stroke="#854521" stroke-width="2"/>${use('mound',0,-5,.8)}</g>
 <g id="bok69">
 <path d="M-11 -14C-38 -20 -30 -35 -21 -38C-25 -52 -8 -55 -4 -49C0 -61 28 -53 25 -39C38 -33 27 -14 11 -11L0 4Z" fill="url(#leaf69)" stroke="#23501b" stroke-width="2"/>
 <path d="M0 4Q-4 -19 -19 -33M0 3L4 -43M-1 -1Q2 -24 23 -32" fill="none" stroke="#beda4b" stroke-width="2.3"/>
 <path d="M-12 -13Q-5 4 -14 25Q-2 39 14 25Q6 4 11 -14Q0 1 -12 -13" stroke="#67982b" stroke-width="1.4" fill="url(#stem69)"/>
 <path d="M-5 24L-2 8" stroke="#fffade" stroke-width="3"/></g>
 ${sliceDef}
 <g id="platter69">
 <ellipse cx="207" cy="230" rx="194" ry="99" fill="url(#shadow69)"/>
 <path d="M27 201Q39 311 200 313Q364 310 373 201Z" fill="url(#china69)" stroke="#71391b" stroke-width="2"/>
 <ellipse cx="200" cy="202" rx="173" ry="99" fill="#fffce8" stroke="#a0693b" stroke-width="1.8"/>
 <ellipse cx="200" cy="202" rx="165" ry="93" stroke="#156350" stroke-width="5" fill="none"/>
 <ellipse cx="200" cy="202" rx="158" ry="87" stroke="#c58931" stroke-width="2" fill="url(#china69)"/>
 <ellipse cx="200" cy="202" rx="147" ry="80" fill="#fff6df" stroke="#15715c" stroke-width="1.7"/>
 ${use('stamp',200,289,.8)}
 ${each(24,i=>{let a=i*Math.PI/12;return use('chive',Math.round(200+153*Math.cos(a)),Math.round(201+84*Math.sin(a)),.55,i*15)})}
 </g>
 <g id="bed69"><ellipse cx="200" cy="215" rx="131" ry="65" fill="#c39b65"/><ellipse cx="200" cy="206" rx="130" ry="65" fill="url(#rice69)"/>${each(6,i=>use('mound',131+68*(i%3),185+Math.floor(i/3)*38,1.19,i*8-22))}
 ${use('bok',114,163,.85,-45)}${use('bok',153,154,.8,-23)}${use('bok',196,153,.78,17)}
 ${each(12,i=>use('chive',130+roll(139),234+roll(26),.48,roll(150)))}
 </g>
 </defs>`;
 const surface=`<rect width="400" height="320" fill="url(#walnut69)"/><rect width="400" height="320" fill="url(#wood69)"/><rect width="400" height="320" fill="url(#glow69)"/>
 <path d="M0 0H400V11Q390 30 375 12Q362 31 350 12Q337 31 325 12Q312 31 300 12Q287 31 275 12Q262 31 250 12Q237 31 225 12Q212 31 200 12Q187 31 175 12Q162 31 150 12Q138 31 125 12Q112 31 100 12Q87 31 75 12Q62 31 50 12Q37 31 25 12Q12 31 0 12Z" fill="#81221a" stroke="#f3bc5d" stroke-width="2"/>
 ${each(11,i=>use('chive',i%2?roll(28):373+roll(25),55+roll(253),.62,roll(170)))}
 <g transform="translate(380 303) rotate(-28)"><rect x="-38" y="-25" width="96" height="64" rx="6" fill="#faf1d3"/>${each(8,i=>'<path d="M'+(-34+i*9)+' -24v56" stroke="#bc4637" stroke-width="4" opacity=".56"/>')}<path d="M-38 -19H42M-38 -10H42" stroke="#c13327" stroke-width="4" opacity=".54"/></g>`;
 const base=surface+`<ellipse cx="206" cy="196" rx="218" ry="148" fill="url(#shadow69)"/>
 <path d="M16 145V176A184 126 0 0 0 384 176V145" fill="url(#edgeB69)" stroke="#6e3316" stroke-width="2"/>
 <path d="M16 155A184 130 0 0 0 384 155" fill="none" stroke="#713419" stroke-width="3"/>
 <ellipse cx="200" cy="150" rx="184" ry="126" fill="url(#block69)" stroke="#783317" stroke-width="2.4"/>
 ${each(14,i=>'<ellipse cx="200" cy="150" rx="'+(174-i*9)+'" ry="'+(119-i*6)+'" fill="none" stroke="#b76a2d" stroke-width="'+(.6+roll(14)/10)+'" opacity=".36"/>')}
 ${each(47,i=>'<path d="M'+(94+roll(203))+' '+(140+roll(60))+'l'+(roll(40)-20)+' '+(roll(150)-75)+'" stroke="#994620" opacity=".34" stroke-width=".97"/>')}
 <ellipse cx="200" cy="149" rx="181" ry="123" stroke="#ffe6a1" stroke-width="3" fill="none"/>
 <g transform="translate(202 253)"><rect x="-41" y="-14" rx="6" width="82" height="24" fill="#8c4017" stroke="#fdc072"/><text y="3.8" fill="#ffd591" text-anchor="middle" font-size="13" letter-spacing="3" font-weight="bold">喵記燒味</text></g>`;
 const glaze=crust(148,295,106);
 function drawLog(s){
  const kind=s.kind%3;
  const pts=[15,...s.cuts,389],offsets=pts.map((p,i)=>s.carved.filter(j=>j<i).length*9-s.carved.length*4.5);
  const piece=`<path d="${log}" fill="url(#skin${kind}69)" stroke="#65190a" stroke-width="3"/>
  <g clip-path="url(#log69)">
   <path d="M45 143Q127 153 148 130T224 126Q296 147 358 121V163Q251 141 195 155Q80 167 40 150Z" fill="#ffbf49" opacity=".3"/>
   <path d="M50 174Q97 191 142 171T210 166Q287 173 345 159L369 217H31Z" fill="#681007" opacity=".34"/>
   <path d="M47 190Q86 218 110 191C149 161 163 213 194 192S241 188 262 183T353 172" fill="none" stroke="#f96314" stroke-width="6" opacity=".65"/>
   <g transform="translate(56 112)">${glaze}</g>
   ${each(9,i=>'<path d="M'+(62+i*32)+' '+(113+(i%3)*5)+'l-8 23 4 16 -10 17" stroke="#62190d" fill="none" stroke-width="'+(i%3+2)+'" opacity=".39"/>')}
   <path d="M79 139L91 134M106 134Q118 135 139 124M149 122L160 124M194 123L216 118M222 119Q239 122 257 122M274 123Q298 119 314 133M330 139L335 145M72 163L90 159M186 145L197 140M255 140L269 139" stroke="url(#shine69)" stroke-width="5.1" stroke-linecap="round" fill="none"/>
   <path d="M85 136L94 133M136 125L143 122M221 119L230 120M286 122L295 123M162 191L172 193" stroke="#ffefba" stroke-width="3.7" stroke-linecap="round"/>
  </g>`;
  return base+'<ellipse cx="204" cy="189" rx="192" ry="50" fill="url(#shadow69)"/><defs><g id="slab69">'+piece+'</g></defs>'+each(4,i=>{
   let edge=(i===0||s.carved.includes(i-1))?`<g transform="translate(${i?pts[i]:65} ${i?164:168}) scale(.51 ${i?1.11:.92})">${use('slice'+kind,0,0)}</g>`:'';
   return `<g transform="translate(${offsets[i]} 0)"><clipPath id="c${i}69"><rect x="${pts[i]}" y="75" width="${pts[i+1]-pts[i]+.45}" height="172"/></clipPath><g clip-path="url(#c${i}69)"><use href="#slab69"/></g>${edge}</g>`
  })+s.cuts.map((x,i)=>s.carved.includes(i)?'':`<g transform="translate(${x} 0)">
  <path d="M0 98V222" stroke="#68220e" stroke-width="6" fill="none" opacity=".55"/>
  <path d="M0 98V222" stroke="#fffae3" stroke-dasharray="8 5" stroke-width="3.2" fill="none"/>
  <g class="breathe69"><path d="M-8 87H8L0 100Z" fill="#8e2414" stroke="#fff6cc"/><circle cy="74" r="15" fill="#9d3017" stroke="#fff8d8" stroke-width="2.4"/><text font-weight="900" y="80" text-anchor="middle" fill="#fff8d4" font-size="17">${i+1}</text></g></g>`).join('')+
  s.carved.map(i=>grade(s.cuts[i],75,'✓')).join('')
 }
 function grade(x,y,n){return '<g transform="translate('+x+' '+y+')"><circle r="13" fill="#73401f" stroke="#ffeabc" stroke-width="2"/><text fill="white" font-size="15" font-weight="800" y="5" text-anchor="middle">'+n+'</text></g>'}
 const riceBase=surface+`
 <ellipse cx="94" cy="208" rx="99" ry="88" fill="url(#shadow69)"/>
 <path d="M12 154Q17 253 91 254T170 154Z" fill="url(#bowl69)" stroke="#522611" stroke-width="2"/>
 <path d="M22 196Q97 256 160 195" fill="none" stroke="#eabe5b" stroke-width="3"/>
 <ellipse cx="91" cy="155" rx="82" ry="65" fill="#132d25" stroke="url(#brass69)" stroke-width="6"/>
 <ellipse cx="91" cy="158" rx="76" ry="57" fill="url(#rice69)"/><g transform="translate(91 158)">${grains(316,73,54)}</g>
 ${use('stamp',91,234,.89)}
 <g transform="translate(150 5) scale(.64 .82)">${use('platter',0,0)}</g>
 <path d="M140 114Q187 66 224 114M206 111L226 116L221 98" fill="none" stroke="#6e3317" stroke-width="8" stroke-linecap="round"/>
 <path d="M140 114Q187 66 224 114M206 111L226 116L221 98" fill="none" stroke="#ffedad" stroke-width="4" stroke-linecap="round"/>`;
 function rice(s){
  return riceBase+s.riceTargets.map(([x,y],i)=>s.rice.includes(i)?use('mound',x,y,s.scoops===1?1.42:1.05):`<g transform="translate(${x} ${y})">
  <ellipse rx="27" ry="23" fill="#efb661" fill-opacity=".32" stroke="#995329" stroke-dasharray="5 3" stroke-width="2.3"/>${grade(0,0,i+1)}</g>`).join('')+`<g class="breathe69">${use('paddle',82,157,.96,36)}</g>`
 }
 const board=surface+`<rect x="12" y="11" width="376" height="95" rx="19" fill="#53200e" stroke="#562311" stroke-width="3"/>
 <rect x="12" y="7" width="376" height="92" rx="16" fill="url(#block69)" stroke="#fdc984" stroke-width="2"/><rect x="19" y="12" width="362" height="80" rx="13" fill="none" stroke="#bb612b" stroke-width="2"/>
 ${each(3,i=>'<path d="M'+(106+i*94)+' 20v64" stroke="#ac6336" stroke-width="2" stroke-dasharray="8 4"/>')}`;
 const spread=use('platter',0,0)+use('bed',0,0);
 function piece(s,i){return 'slice'+(s.kind===3?[0,1,0,2][i]:s.kind)}
 function tray(s){
  return board+s.tray.map(([x,y],i)=>s.placed.some(p=>p.from===i)?grade(x,y,'✓'):`<g class="pick${i}"><ellipse cx="${x+3}" cy="${y+8}" rx="45" ry="39" fill="url(#shadow69)"/>${use(piece(s,i),x,y,.92,-18+i*4)}</g>`).join('')+spread
 }
 const sauceBase=surface+`<g transform="translate(72 56)">${use('ladle',0,0,.86,78)}</g>
 <g transform="translate(248 56)"><rect x="-83" y="-19" width="166" height="38" rx="19" fill="#552212" stroke="#ffc56b" stroke-width="2"/><text y="6.5" fill="#fff4c5" font-size="17" text-anchor="middle" font-weight="900" letter-spacing="2">秘製甜豉油</text></g>`+spread;
 // Let the sauce settle over the slices under the actual stroke, including a fast flick with only two sampled points.
 function jus(s,i){
  const [x,y]=s.slots[i];
  let dist=1e6,ox=0,oy=0;
  for(let k=1;k<s.sauce.length;k++){
   const [a,b]=s.sauce[k-1],dx=s.sauce[k][0]-a,dy=s.sauce[k][1]-b;
   const f=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1)));
   const u=a+dx*f-x,v=b+dy*f-y,m=Math.hypot(u,v);
   if(m<dist){dist=m;ox=u;oy=v}
  }
  if(dist>36)return '';
  const sx=[1.04,-1.1,1.08,-1.14][i],sy=[1,.84,1.06,.92][i];
  return `<g clip-path="url(#edge69)"><g transform="translate(${ox*.53+[-4,6,-7,4][i]} ${oy*.57+[-4,3,-1,3][i]}) rotate(${[9,-6,1,13][i]}) scale(${sx} ${sy})">
   <path d="M-38 -7 Q-30 -13 -23 -10 C-17 -7 -10 -16 3 -11 C14 -6 23 -16 35 -8 L36 7 C19 0 22 11 11 8 Q7 6 3 11 Q-6 16 -14 7 Q-17 4 -32 8Z" fill="#d6520c" opacity=".4"/>
   <path d="M-40 -7 C-23 -3 -19 -12 -7 -9 Q-2 -8 3 -6 C11 -2 21 -14 38 -6 L38 1 Q29 -2 25 3 C21 9 16 0 10 4 Q5 7 5 14 C5 22 -4 20 -3 14 Q-2 6 -8 6 Q-17 1 -23 5 Q-31 9 -40 4Z" fill="url(#syrupFill69)" opacity=".9"/>
   <path d="M-24 -5 Q-14 -10 -5 -6 M-1 -4 l4 1 M12 -5 Q16 -7 23 -7 M-.6 12 q-2 4 1 4" stroke="#ffd77a" stroke-width="1.9" stroke-linecap="round" fill="none"/>
   <ellipse cx="-17" cy="11" rx="3.5" ry="2.2" fill="#a13b0b"/><ellipse cx="-18" cy="10" rx="1.6" ry=".7" fill="#ffe584"/>
  </g></g>`
 }
 function plate(s){
  return s.slots.map(([x,y],i)=>{
   const pos=s.placed.find(k=>k.to===i);
   return pos?`<g transform="translate(${x} ${y}) rotate(${-26+i*4})"><ellipse cx="0" cy="11" rx="42" ry="51" fill="url(#shadow69)"/>${use(piece(s,pos.from),0,0,1.06)}${s.step===4?jus(s,i):''}</g>`:`<g transform="translate(${x} ${y})"><path transform="rotate(-21)" d="${face}" stroke="#9e4725" stroke-width="2" fill="#ffd898" fill-opacity=".71" stroke-dasharray="5 4"/>${grade(0,0,'＋')}</g>`
  }).join('')
 }
 function sauce(s){
  const x=s.reverse?300:100,d=s.reverse?-1:1;
  return sauceBase+plate(s)+`<g class="trail69">
  <path d="M${x} 154q${99*d} 28 ${200*d} 0m${-19*d} -9l${19*d} 9 l${-12*d} 15" fill="none" stroke="#41230b" stroke-width="7" stroke-linecap="round"/><path d="M${x} 154q${99*d} 28 ${200*d} 0m${-19*d} -9l${19*d} 9 ${-12*d} 15" fill="none" stroke="#fff3ae" stroke-width="4" stroke-linecap="round"/>
  <polyline points="${s.line.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#fff5c9" stroke-width="3.2" stroke-dasharray="6 5"/>${s.line.map(([a,b],i)=>grade(a,b,i+1)).join('')}</g>`
 }
 const garnish=each(23,i=>use('chive',111+roll(177),175+roll(57),.54+roll(34)/100,roll(160)));
 function path(ps){return ps.map(([x,y],i)=>(i?'L':'M')+Math.round(x)+' '+Math.round(y)).join('')}
 function drizzle(pts){return '<g clip-path="url(#plate69)" stroke-linecap="round" stroke-linejoin="round" fill="none"><path class="syrup69" d="'+path(pts)+'" stroke="#6b1d06" stroke-width="10" opacity=".89"/><path class="glaze69" d="'+path(pts)+'" stroke="#ffb34a" stroke-width="2.3" stroke-dasharray="10 4 6 3" transform="translate(0 -2)"/></g>'}
 function draw(s){
  if(s.step===0)return drawLog(s);
  if(s.step===1)return rice(s);
  if(s.step===2)return tray(s)+plate(s);
  if(s.step===3)return sauce(s)+drizzle([]);
  return surface+'<g transform="translate(-13 -54) scale(1.065)">'+spread+plate(s)+garnish+'</g>'+
   `<g class="steam69" stroke="white" stroke-width="4" fill="none" stroke-linecap="round" opacity=".65"><path d="M152 93q-12 -14 0 -27t0 -25M202 85q11 -10 0 -24t0 -28M254 87q-11 -11 0 -23t0 -20"/></g>`
 }
 return {defs,draw,use,piece,path}
}

// The counter handles gestures only. The shop owns the ticket and payout.
function practiceRoast69(){
 let desk;
 return ()=>{desk??=createRoast69(null,()=>{});desk.open()}
}
function createRoast69(api,say){
 let art,box,board,scene,hand,trace,hint,help,marks,exit,replay,service,model,s,job,ptr,select,path,timeout,raf,fade,tries=0,ctx;
 const practice=!api,$=q=>box.querySelector(q);
 const names=['斬料','裝飯','擺碟','淋汁'];
 function sound(hit,phase){
  if(api)api.chime68(hit,phase);
  if(!ctx||ctx.state!=='running')return;
  const t=ctx.currentTime;
  function tap(v,f,z,d,delay){
   const osc=ctx.createOscillator(),amp=ctx.createGain(),at=t+delay;
   osc.frequency.setValueAtTime(f,at);osc.frequency.exponentialRampToValueAtTime(z,at+d);
   amp.gain.setValueAtTime(v,at);amp.gain.exponentialRampToValueAtTime(.0001,at+d);
   osc.connect(amp).connect(ctx.destination);osc.start(at);osc.stop(at+d)
  }
  if(phase===0){tap(.24,320,75,.12,0);tap(.1,1750,500,.052,.008)}
  else if(practice){tap(.12,hit?520:240,hit?610:170,.18,0);if(hit)tap(.075,780,800,.18,.06)}
 }
 function build(){
  art=roastArt69();
  box=document.createElement('dialog');box.id='roast69';box.setAttribute('aria-labelledby','title69');
  box.innerHTML=`<header><div><small class="live77">${practice?'燒味練習　·　不存檔':'旺角總店　·　明爐燒味'}</small><h2 id="title69"></h2></div><button class="exit69" aria-label="返回"></button></header>
  <nav>${names.map((n,i)=>'<span><i>'+(i+1)+'</i>'+n+'</span>').join('')}</nav>
  <div class="frame69"><svg class="board69" role="img" viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg">${art.defs}<g class="scene69"></g><g class="hand69"></g><g class="hit69"></g></svg></div>
  <footer><strong class="hint69" aria-live="polite"></strong><div class="help69"></div><button class="again69" hidden>再斬一碟</button></footer>`;
  document.body.append(box);
  board=$('.board69');scene=$('.scene69');hand=$('.hand69');trace=$('.hit69');hint=$('.hint69');help=$('.help69');
  exit=$('.exit69');replay=$('.again69');exit.onclick=()=>leave();replay.onclick=()=>{if(practice||job?.practice200){cancelAnimationFrame(raf);clearTimeout(fade);start(job)}};
  marks=names.map((_,i)=>$('nav span:nth-child('+(i+1)+')'));
  box.oncancel=e=>{e.preventDefault();if(!document.body.classList.contains('tutor330'))leave()};box.oncontextmenu=e=>e.preventDefault();
  board.onpointerdown=begin;board.onpointermove=move;board.onpointerup=end;
  board.onpointercancel=board.onlostpointercapture=e=>{if(ptr?.id===e.pointerId)reset()};
  window.addEventListener('blur',()=>{if(job)leave();else if(ptr)reset()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&job)leave()})
 }
 function start(j){
  let r;
  if(practice){
   model=roastModel69('蜜汁叉燒飯',tries++?Math.floor(Math.random()*65536):364);r=model;
   service=(a,v)=>{const z=model.play(a,v);return z&&s.step===4?{...z,...model.result(0)}:z}
  }else{
   r=api.bbq(j,'start');if(!r){say('廚房已經接手');return}
   job=j;service=(a,v)=>api.bbq(j,a,v)
  }
  if(!box)build();
  CraftCoach310.bind(box,$('.frame69'),6)?.start(6);box.started310=null;
  $('.again69').textContent='再斬一碟';
  model=r;s=r.state;select=ptr=null;path=[];replay.hidden=true;
  $('#title69').textContent=s.name;
  if(!practice)box.querySelector('.live77').textContent=j.practice200?'燒味練習 · 唔計收入':j.prep92?'廚房照煮　·　2★ 起備餐':api.portions250?'2★ 同做 ×'+api.portions250(j):'旺角總店　·　明爐燒味';
  exit.textContent=practice?'返回主選單':j.practice200?'離開練習':'交返廚房';
  render();
  if(!box.open)box.showModal();
  guard()
 }
 function guard(){
  if(!s||s.step===4||!box.open)return;
  const text=box.coach310?.guided?'教學 · 不限時':Marks311.label(6,box.started310==null?0:(performance.now()-box.started310)/1000);
  if($('.live77').textContent!==mkText300(text))$('.live77').textContent=text;
  if(job&&!api.brewing(job)){say('已交返廚房');return leave()}
  raf=requestAnimationFrame(guard)
 }
 function leave(){
  clearTimeout(timeout);clearTimeout(fade);cancelAnimationFrame(raf);
  if(job&&s.step<4)api.bbq(job,'cancel');
  job=ptr=select=s=null;if(box.open)box.close()
 }
 function render(r){
  const p=s.step;
  if(p===4)box.coach310?.done();
  else {
   let path;
   if(p===0){const x=s.cuts.find((_,i)=>!s.carved.includes(i));path=x+' 90 '+x+' 210'}
   if(p===1)path='91 169 '+s.riceTargets.find((_,i)=>!s.rice.includes(i)).join(' ');
   if(p===2)path=s.tray.find((_,i)=>!s.placed.some(k=>k.from===i)).join(' ')+' '+s.slots.find((_,i)=>!s.placed.some(k=>k.to===i)).join(' ');
   if(p===3)path=s.line.flat().join(' ');
   box.coach310?.step(p,path)
  }
  box.dataset.step=p;scene.innerHTML=art.draw(s);hand.innerHTML=trace.innerHTML='';
  marks.forEach((m,i)=>{m.dataset.mode=i<p?(s.stars[i]?'gold':'done'):i===p?'now':'';m.querySelector('i').textContent=i<p?(s.stars[i]?'✓':'·'):i+1});
  if(p===4){
   const report=r.report311||Marks311.grade(6,s.stars,(performance.now()-box.started310)/1000);
   const mark=Marks311.line(report),extra=r.rush?0:r.extra,practiceOnly=practice||r.practice200;
   const grade=['上碟喇','新手斬料','斬得幾好','燒味好手','金刀師傅'][report.raw];
   $('.live77').textContent=report.seconds.toFixed(1)+' 秒 · '+report.hits+'/4';
   const weak=names.filter((_,i)=>!s.stars[i]),reason=Marks311.reason(report,weak);
   const title=r.prepared?(r.count?'備好 '+r.count+' 份':'未夠 2★ · 冇備貨'):grade;
   hint.textContent=mark+'　'+title+(extra?'　'+(r.prepared?'約 ':'')+'+$'+extra:'');
   help.textContent=reason||(practiceOnly?'四步全中 · 三星！':r.rush?r.msg79:r.prepared?'賣出先收錢':r.pair||r.count+' 份 · 品質 +'+r.quality);
   exit.textContent=practice?'返回主選單':r.practice200?'離開練習':'返回餐廳';
   if(practiceOnly)replay.hidden=false;
   else{say(reason||r.pair||title);timeout=setTimeout(leave,1550)}
  }else{
   hint.textContent=['撳虛線斬三刀　'+s.carved.length+' / 3','拖飯勺去碟上圓圈　'+s.rice.length+' / '+s.scoops,'拖燒味去飯面　'+s.placed.length+' / 4','跟 1 → 4 一筆淋汁'][p];
   help.textContent=['刀口愈貼虛線愈好，向下掃都可以','今次要 '+s.scoops+' 勺飯，對準圓心放低','每格放一件，對準十字就靚','由'+(s.reverse?'右向左':'左向右')+'掃過四件肉，唔好回頭'][p]
  }
  board.setAttribute('aria-label',hint.textContent)
 }
 function pos(e){
  const r=board.getBoundingClientRect(),k=Math.min(r.width/400,r.height/320);
  return [Math.max(0,Math.min(400,(e.clientX-r.left-r.width/2)/k+200)),Math.max(0,Math.min(320,(e.clientY-r.top-r.height/2)/k+160))]
 }
 function selectAt(v){
  const i=model.target(v);
  if(i<0)return false;
  select={v,i};const rice=s.step===1;
  hand.innerHTML=art.use(rice?'paddle':art.piece(s,i),0,0,rice?.96:1.04,rice?32:-18);
  const el=$(rice?'.breathe69':'.pick'+i);if(el)el.style.opacity='.25';
  return true
 }
 function paint(v){
  const [x,y]=v;
  if(s.step===0){
   const a=ptr.last,b=ptr.start;
   if((a[1]-161)*(y-161)<=0&&a[1]!==y)ptr.cut=[a[0]+(x-a[0])*(161-a[1])/(y-a[1]),161];
   ptr.last=v;hand.setAttribute('transform','translate('+x+' '+Math.min(165,y-4)+')')
  }else if(s.step===3){
   const last=path.at(-1);if(!last||Math.hypot(x-last[0],y-last[1])>=1.6){
    if(path.length>=398)path=path.filter((_,i)=>i%2===0);
    path.push(v);const d=art.path(path);
    $('.syrup69').setAttribute('d',d);$('.glaze69').setAttribute('d',d)
   }
   hand.setAttribute('transform','translate('+x+' '+(y-16)+')')
  }else if(select)hand.setAttribute('transform','translate('+x+' '+y+')')
 }
 function begin(e){
  if(!s||ptr||s.step===4||e.button!==0||e.isPrimary===false)return;
  if(box.started310==null){box.started310=performance.now();if(job)api.bbq(job,'begin311',!!box.coach310?.guided)}
  e.preventDefault();e.stopPropagation();
  if(practice&&!ctx)try{ctx=new (window.AudioContext||window.webkitAudioContext)()}catch{}
  const v=pos(e);
  if(s.step===1||s.step===2){
   if(select&&model.target(v)>=0)reset();
   if(!select&&!selectAt(v)){help.textContent=s.step===1?'由左邊飯勺拖去右邊':'由上面一件肉拖落飯面';return}
  }
  ptr={id:e.pointerId,start:v,last:v};
  board.setPointerCapture(e.pointerId);
  if(s.step===0)hand.innerHTML=art.use('knife',0,0);
  if(s.step===3){path=[];hand.innerHTML=art.use('ladle',0,0,.73,38);$('.trail69').style.opacity='.64'}
  paint(v)
 }
 function move(e){if(ptr&&ptr.id===e.pointerId)paint(pos(e))}
 function reset(){ptr=select=null;path=[];if(s&&s.step<4)render()}
 function end(e){
  if(!ptr||ptr.id!==e.pointerId||!s)return;
  const p=s.step,v=pos(e);paint(v);
  const hold=ptr;ptr=null;
  if(select&&model.target(v)===select.i&&Math.hypot(v[0]-select.v[0],v[1]-select.v[1])<36){
   help.textContent=p===1?'再撳碟上圓圈':'再撳飯面十字';return
  }
  const q=p===0?hold.cut||v:v;
  const r=p===0?service('cut',q):p===3?service('sauce',path):service('drop',{from:select.v,to:v});
  select=null;path=[];
  if(!r){render();help.textContent=['落刀位置偏咗，再撳白色虛線','將飯放喺碟上圓圈','對正未擺肉嘅十字','按住第一點，掃過四點先放手'][p];return}
  render(r);sound(r.accurate,p);
  if(!r.end){
   const [x,y]=q;
   trace.innerHTML='<g class="smack69">'+(p===0?art.use('knife',x,164):'')+'<circle cx="'+x+'" cy="'+y+'" r="21" fill="none" stroke="#fff2b0" stroke-width="3"/></g>';
   clearTimeout(fade);fade=setTimeout(()=>trace.innerHTML='',320);
   help.textContent=r.accurate?['靚刀法！','份量啱啱好！','擺得靚！'][p]:['偏咗少少，下一刀貼住虛線','下一勺對準圓心','下一件對準十字'][p]
  }
 }
 return {cancel:()=>leave(),open(j){if(!box?.open)start(j)}}
}

/* Mong Kok. A post is a preference and payroll key, never a lock on a stove.
   Runtime assignments live on the actual tickets. No parallel order or money ledger. */
function createKitchen70(g){
 const {team:T,stations:st,hands:H}=g;
 const shop=()=>g.world().here522(),local=()=>H.local(),enabled=()=>local()&&!g.lesson();
 const team=()=>T.data().people.filter(p=>p.site===g.world().current&&p.post);
 const open=()=>st.filter(s=>s.unlocked);
 const sold=()=>st.reduce((n,s)=>n+(s.sold||0),0);
 const marks=[10,40,100,200,400,800],earned=()=>marks.filter(n=>sold()>=n).length;
 const empty=()=>({path:[0,0,0],pick:-1,floor:0});
 let record=null,venue=null,free=empty();
 const clean=n=>Number.isInteger(n)&&n>=0&&n<=3?n:0;
 function data(){
  if(!local())return free;
  const s=shop();if(venue===s&&record===s.crew70&&record)return record;
  const d=s.crew70||{},x=empty();
  x.path=x.path.map((n,i)=>clean(d.path?.[i]));
  if(x.path.reduce((a,b)=>a+b)>6)x.path=[0,0,0];
  if(Number.isInteger(d.pick)&&st[d.pick]?.unlocked)x.pick=d.pick;
  x.front=Number.isInteger(d.front)&&d.front>=0&&d.front<=6?d.front:6;
  x.floor=Number.isInteger(d.floor)&&d.floor>=0&&d.floor<=4?d.floor:0;
  venue=s;return record=s.crew70=x
 }
 // The old six points become a free suggested build, with all surplus refundable.
 function tree100(){
  if(!local())return null;
  const s=shop();if(!s.talent100){
   const old=data().path,k=old[2]>Math.max(old[0],old[1])?'ops':old[0]&&old[2]?'mixed':old[0]||old[1]?'hand':'none';
   const m=Paths270.preset(g.world().owner110,k);
   s.talent100={v:Paths270.tiers(m),grid270:m,slots270:[null,null,null],slots:[null,null,null],bank:0,credit:0,fire:0,cool:0,auto:false}
  }
  if(!s.talent100.art790||s.talent100.keep793==null)Tree790.install(g.world().owner110,s);
  return s.talent100
 }
 const lv100=i=>g.world()?.current?g.world().branchLevels260()[i]||0:tree100()?.v[i]||0;
 const lane270=(i,j)=>g.world()?.current?g.world().branchLane270(i,j):Paths270.channel(tree100(),i,j);
 const budget100=()=>Tree790.budget(g.world().owner110),free100=()=>budget100()-Tree790.sum(tree100()?.art790?.p||[0,0,0]);
 function spec100(k,idx){
   // Compatibility for the existing independent trial scenarios.
   if(!enabled())return false;
   const api=g.skills490?.();if(!api)return false;
   if(k==='none')return api.allocate([0,0,0]);
   if(k==='mixed'){const n=Math.floor(budget100()/3);return api.allocate([n,n,n])}
   if(['hand','finance','ops'].includes(k)){const p=[0,0,0];p[['hand','ops','finance'].indexOf(k)]=Math.min(100,budget100());return api.allocate(p)}
   return false
 }
 // v0.79.3. The owner carries earned capacity and tuition into any talent plan.
 // No payment, staff reassignment, XP award or save write on a tooltip read.
 function ownerTrack793(){
   const w=g.world();if(!w)return null;
   return w.current?w.read731?.()[0]?.talent100:w.here522()?.talent100
 }
 function ownerLevel793(){const o=g.world()?.owner110;return o?Owner110.info(o).lv:0}
 function rank793(){
   return MK100.ownerRank793(ownerLevel793(),ownerTrack793()?.keep793?.rank||0)
 }
 function growth793(){
   const t=ownerTrack793(),lv=ownerLevel793(),rank=MK100.ownerRank793(lv,t?.keep793?.rank||0);
   return {rank,lv,next:MK100.ownerSteps793[rank]||0,discount:MK100.wageCut[rank]*100,
     extra:lv>=15?rank:0,pair:lv>=10||!!t?.keep793?.pair,
     prep:rank>=5,care:rank>=3,recipe:MK100.recipeCuts793[t?.v?.[1]||0]}
 }
 function plan100(on){if(!enabled()||rank793()<5)return false;return g.world().do522(()=>{tree100().auto=!!on})}
 function fire100(){const z=tree100();if(!enabled()||lv100(0)<5||z.cool>0)return false;return g.world().do522(()=>{z.fire=30;z.cool=300})}
 const info100=()=>({levels:tree100()?.v.slice(),points:budget100(),free:free100()});
 const skill=i=>i===0?[0,1,2,2,3,3][lv100(0)]:i===1?(ownerLevel793()>=10||ownerTrack793()?.keep793?.pair?2:0):[0,1,1,2,2,3][rank793()];

 const levels=[[40,2],[200,4],[450,6],[900,8]];
 function limits(){
  const op=rank793();
  const lv=g.level250?.();
  if(lv!=null&&local()){
   const limit=g.cap310?.(lv,op);
   if(limit){
    // Preserve the existing kitchen slot on imported rosters.
    // Only reserve a seat for an existing chef. Do not hire or activate anyone.
    const keepCook=limit.total>=2&&team().length?1:0;
    const cooks=Math.min(6,Math.max(keepCook,limit.total-Math.min(g.paid(),dutyLimit())));
    const floor=Math.min(5,Math.max(0,limit.total-team().length));
    return {total:limit.total,cooks,floor,kitchenHint:limit.next,floorHint:limit.next}
   }
   const cap=MK100.staff250(lv,op),keep=shop().keep250||[];
   if(lv<12){
    if(g.paid())cap.cooks=0;
    if(team().length)cap.floor=0;
   }
   cap.cooks=Math.max(cap.cooks,Math.min(6,keep[0]||0));
   cap.floor=Math.max(cap.floor,Math.min(6,keep[1]||0));
   return cap
  }
  const n=sold(),count=open().length,d=data(),more=+(n>=800||d.path[2]===3);
  let cooks=1;
  for(const [sales,types] of levels)if(n>=sales&&count>=types)cooks++;
  const floor=Math.max(d.floor,n>=500?4:n>=200?3:n>=80||g.tables()>=5?2:1);
  d.floor=floor;
  const next=levels[cooks-1];
  return {cooks:cooks+more,floor:floor+more,
   kitchenHint:next?[n<next[0]?'再送 '+(next[0]-n)+' 份':'',count<next[1]?'開到 '+next[1]+' 檔':''].filter(Boolean).join('、'):'已解鎖全部基本更位',
   floorHint:['','擺到 5 張枱或再送 '+(80-n)+' 份','再送 '+(200-n)+' 份','再送 '+(500-n)+' 份','已解鎖全部基本更位'][floor]}
 }
 const floorCap=()=>limits().floor;
 const dutyLimit=()=>data().front??6;
 function floorDuty(n){
  if(!enabled()||g.lock490?.()||!Number.isInteger(n)||n<0||n>floorCap()||n>g.paid()||Math.abs(n-g.staffed())!==1)return false;
  return g.world().do522(()=>{data().front=n;g.floorSync();g.changed()})
 }
 function addFloor(){data().front=Math.min(6,dutyLimit()+1)}

 const payFactor=()=>1-MK100.wageCut[rank793()];
 const rate=(id,rank=T.person(id)?.rank||0)=>0;
 function room(){return team().length<limits().cooks}
 function arrange(){
  if(!local())return;
  const cap=limits(),staff=team();
  const keep=staff.sort((a,b)=>T.level(b)-T.level(a)||b.xp-a.xp||a.id-b.id);
  const excess=keep.slice(cap.cooks);
  for(const p of excess)T.move(p.id,null);
  if(excess.length)g.tell(excess.length+' 位廚師轉後備，保留等級同經驗');
  g.floorSync()
 }
 function arrive(){
  record=venue=null;
  if(!local())return;
  if(g.level250?.()!=null&&!shop().keep250)shop().keep250=[team().length,Math.min(g.paid(),dutyLimit())];
  if(data().path.reduce((a,b)=>a+b)>earned())data().path=[0,0,0];arrange();syncJobs()
 }
 const line=s=>g.jobs().filter(j=>j.type==='serve'&&j.station===s&&!j.snap?.cooked);
 const count=s=>line(s).length;
 const taskFor=p=>g.jobs().find(j=>j.snap&&!j.snap.cooked&&j.snap.cat===p.id&&j.snap.crew70==='staff');
 function here(p){return (taskFor(p)?.station)||null}
 function at(s){
  const j=line(s).find(j=>j.snap?.crew70==='staff'&&j.snap.cat!=null);
  return j?T.person(j.snap.cat):null
 }
 const market74=provision74(g,enabled,sold,team);const cup73=neighbourhood73(g,enabled,sold),shift=createShift72(g,enabled,sold,skill,cup73);
 const ticketSpeed=j=>j.cust?.terms?.house80?.shop82?.rows.find(a=>a.i===j.station.idx)?.speed??g.world().lab82.pace(j.station);
 function pace(s,p,load=1,managed=false){
  const f=p?T.effects(s.id,p,load).speed:1;
  const adjusted=g.seconds(s,f,!!p)/(p?T.market71.grade(p.id).speed:1)/(1+.12*(s.equip||0))/(p?1.49:team().length?1.41:1.72);
  // One parallel appliance, applied once after staff diminishing returns.
  // Assign still enforces the minimum batch time and the independent batch cap.
  const seconds=MK100.cook(s,adjusted,g.world()?.current?lane270(2,0):rank793(),!!p)
    /MK100.aux441(s.equip,s.extra440,s.fused441);
  return (g.world()?.lab82?.pace(s,managed)??1)*variety732(open().filter(g.world().onSale).length)*(managed?1:shift.time(s,p)/(p&&load>=3?1+cup73.buff(0)/100:1))*seconds
    /(p&&!managed?(g.chefRate560?.(p)??1):1)
 }
 function estimate(s,equip){
  let p=at(s)||T.at(s.id);
  if(!p||g.off490?.(p.id))p=team().filter(a=>!g.off490?.(a.id)).sort((a,b)=>pace(s,a,count(s))-pace(s,b,count(s)))[0];
  return pace(equip==null?s:{...s,equip},p,count(s),false)
 }
 const names={茶水:'雙口茶爐',烘焙:'分層焗爐',粉麵:'多格麵爐',熱廚:'雙頭爐',甜品:'冷凍工作枱'};
 const machine=s=>s.id==='siumei'?'燒味斬料枱':names[mkFoodType(s)]||'備餐枱';
 const cost=s=>[380,1550,5200][s.equip||0];
 function gear(i,expected){
  if(shared733())return !!st[i]?.unlocked&&st[i].equip===expected&&window.MK733.up(zone734(st[i])).ok;
  if(!g.world().unlocked110(11))return false;
  const s=st[i];if(!enabled()||!s?.unlocked||s.equip!==expected||expected>=3||g.cash()<cost(s))return false;
  const fee=cost(s);
  return g.world().do522(()=>{g.spend(fee);s.equip++;g.changed()})
 }
 function train(i,lv){return lv===lv100(i)&&spec100('add',i)}
 function clear(){return spec100('none')}
 function prefer(i){
  if(!enabled()||i!==-1&&(!st[i]?.unlocked||!g.world().onSale(st[i])))return false;
  return g.world().do522(()=>{data().pick=i})
 }
 function setShift(id,was){
  const p=T.person(id);
  if(!enabled()||!p||p.post&&p.site!==0||!!p.post!==was)return false;
  const to=was?null:open().filter(s=>!T.at(s.id)).sort((a,b)=>+T.match(id,b.id)-T.match(id,a.id))[0]?.id;
  if(!was&&(!to||!room()))return false;
  return g.world().do522(()=>{if(!T.move(id,to))throw Error('shift changed');syncJobs();g.changed()})
 }
 let batchNo=0;
 // Jobs detached from a shift keep all paid ingredients and earned progress.
 function release(z){
  z.cat=null;z.paired=false;delete z.pairId;z.walk70=0;z.crew70='waiting'
 }
 function syncJobs(){
  const used=new Map(),spots=new Map();
  for(const j of g.jobs()){
   const z=j.snap;if(!z||z.cooked||j.type!=='serve')continue;
   if(H.held160(j)||z.crew70==='hand'&&H.brewing(j))continue;
   if(z.crew70==='owner'&&H.owns(j))continue;
   const p=T.person(z.cat),k=p?.id??-1;
   if(z.crew70==='waiting')continue;
   if((g.world().current||H.strict180())&&(z.crew70==='helper'||z.crew70==='steam'&&!team().length)){release(z);continue}
   if(z.crew70==='steam'){batchNo=Math.max(batchNo,z.pairId||0);continue}
   if(!['staff','helper'].includes(z.crew70)||z.crew70==='helper'&&team().length&&!z.cover72||
      z.crew70==='staff'&&(!p?.post||p.site!==g.world().current)||used.has(k)&&used.get(k)!==j.station||
      !z.pairId&&spots.has(j.station)&&spots.get(j.station)!==k)release(z);
   else{used.set(k,j.station);spots.set(j.station,k);batchNo=Math.max(batchNo,z.pairId||0)}
  }
 }
 const waiting=j=>!j.snap||j.snap.crew70==='waiting';
 const timeOf=j=>Number.isFinite(j.placed)?j.placed:g.time();
 function begin(j,kind){
  if(!enabled()||!j||!g.jobs().includes(j)||j.snap?.cooked)return false;
  const slots=slots733()?.[zone734(j.station)];
  const related=g.jobs().find(o=>o!==j&&o.station===j.station&&!o.snap?.cooked&&o.snap?.crew70===kind);
  const bay=related?.snap?.bay733??(!waiting(j)?j.snap?.bay733:undefined)??slots?.indexOf(null)??0;
  if(bay<0)return false;
  if(!j.snap)g.start(j,j.station,pace(j.station,null));j.snap.bay733=bay;
  const z=j.snap;
  z.relay70=z.crew70==='staff'?z.cat:null;release(z);z.crew70=kind;
  z.rate=Math.max(z.rate||0,10);
  return true
 }
 function take(j){
  if(!enabled()||!waiting(j)||H.working()||H.brewing())return false;
  return begin(j,'owner')
 }
 const points=(p,s,list)=>{
  const oldest=Math.max(0,g.time()-timeOf(list[0]));
  // A hard age threshold beats volume, preference and distance.
  if(oldest>=13*(g.skills490?.()?.effect('age')??1))return 5000+oldest;
  return (MK126.marked(shop(),list[0])?36:0)+oldest*1.55+Math.min(5,list.length)*2.45+
    (data().pick===s.idx?6:0)+(p?.post===s.id?1.4:0)+
    (p&&T.match(p.id,s.id)?2.8:0)+(p?Math.min(2,T.effects(s.id,p,list.length).speed-1):0)-
    Math.min(2,Math.abs((p?g.x(p):s.x)-s.x)*.22)
 };
 

 const shared733=()=>!g.world().current&&window.MK733;
 const zone734=s=>window.MK733.family(s);
 const cap734=s=>shared733()?window.MK733.caps[zone734(s)]:4;
 function available733(){
  if(!shared733())return ()=>true;
  const a=window.MK733.seats().map(n=>(1<<n)-1);
  for(const j of g.jobs()){
   if(j.type!=='serve'||waiting(j)||j.snap.cooked)continue;
   a[zone734(j.station)]&=~(1<<(j.snap.bay733||0))
  }
  return j=>!waiting(j)||a[zone734(j.station)]!==0
 }
 function slots733(){
  if(!shared733())return null;
  const a=window.MK733.seats().map(n=>Array(n).fill(null)),assigned=new Map();
  for(const j of g.jobs()){
   const z=j.snap;if(j.type!=='serve'||!z||z.cooked||waiting(j))continue;
   const bins=a[zone734(j.station)],id=z.pairId??(z.crew70+':'+j.station.idx);
   if(!assigned.has(id)){
    const old=z.bay733,slot=Number.isInteger(old)&&bins[old]===null?old:bins.indexOf(null);
    if(slot<0){assigned.set(id,0);continue} // existing in-flight tickets finish before adding work
    assigned.set(id,slot);bins[slot]=id
   }
   z.bay733=assigned.get(id)
  }
  return a
 }
  function batch(p,s,head,extra,space){
  if(!p)return 1;
  const rhythm=p.rank>=4?2:p.rank>=2?3:0;
  if(rhythm)p.batches=Math.min(rhythm,(p.batches||0)+1);
  let max=1+s.equip+Number(!!s.extra440);
  if(extra>max-1&&space>max&&(rhythm&&p.batches===rhythm||T.cats[p.id].skill===0&&Math.random()<T.market71.value(p)/100)){
   if(rhythm)p.batches=0;
   max++
  }
  return Math.min((shared733()?cap734(s):MK100.maxBatch(rank793())),max,extra+1,space,cap734(s))
 }

 // Use the whole on-duty kitchen for the recipe. The cook still owns time, XP and statistics.
 function signature733(s){
  let max=0,special=0,stars=0;
  for(const h of team()){
   if(g.off490?.(h.id))continue;
   const trained=g.world().training640?.()?.levels?.['c'+h.id]||1;
   const q=T.effects(s.id,h,1,Math.max(1+5*(h.rank||0),trained)).quality;
   max=Math.max(max,q);
   if(T.match(h.id,s.id)){
    special=Math.max(special,q);
    stars=Math.max(stars,(h.stars71||2)-3)
   }
  }
  const base=Math.min(75+Math.min(6,s.step||0),Math.round(max*.85));
  const match=Math.min(9,Math.round(special*10/19)/10);
  return {base,match,stars,quality:base+match+stars}
 }
 function assign(p,s,list,space,depth563,kinds732){
  const lead=list[0],menu=lead.snap?.menu??s.price;
  const others=list.slice(1).filter(j=>ticketSpeed(j)===ticketSpeed(lead)&&(j.snap?.menu??s.price)===menu&&!j.snap?.progress&&!j.snap?.tapCount&&!j.snap?.brew65);
  const size=lead.snap?1:batch(p,s,lead,others.length,space);
  const bay733=arguments[6]||0,id=++batchNo,walk=p?Math.min(1.7,Math.abs(g.x(p)-(window.MK733?.bayX?.(s,bay733)??s.cookX))/6.5/(g.skills490?.()?.effect('travel')??1)):0;
  const redo=p&&p.stars71===1&&!lead.snap&&(p.turn71=((p.turn71||0)+1)%10)===0;
   // Busy prep only for fragmented batches of new dine-in tickets. The
   // menu is never sufficient on its own. Preserve walking, minimums,
   // manual turns, ticket prices, batch caps and independent rework.
   const rush732=p&&!lead.snap&&!lead.ship&&!lead.rush78&&!lead.keep78&&!lead.cust?.terms?.visit90&&
    g.world().current===0&&kinds732>1&&depth563>2&&size<4?
    Math.max(0,Math.min(1,(open().filter(g.world().onSale).length-6)/7,(kinds732-1)/3,(depth563-2)/4)):0;
   const prep732=1-rush732*(size===1?.39:size===2?.24:.10);
   const dt=Math.max(1.65,s.cycleSec*.18,prep732*pace(s,p,list.length)*(g.kitchenCatch563?.(lead,p,depth563)??1)*ticketSpeed(lead)/g.world().lab82.pace(s)*(.96+Math.random()*.08)*g.tempo())+(redo?1.5:0);
   if(redo)g.rework71(s);
  const group=[lead,...others.slice(0,size-1)];
  for(const j of group){
   if(!j.snap)g.start(j,s,dt,size>1);
   const z=j.snap;
   z.walk70=walk;z.cookDur=dt;z.cat=p?.id??null;z.crew70=p?'staff':'helper';z.cover72=!p&&team().length>0;
   const shared=p&&shared733()&&!j.ship&&!j.rush78&&!j.keep78&&!j.cust?.terms?.visit90;
   z.rate=shared?signature733(s).quality:p?T.effects(s.id,p,list.length).quality:0;
   z.signature733=!!shared;
   z.paired=size>1;z.pairId=id;z.bay733=bay733;
  }
  if(size>1)g.batch(s,size)
 }
 function kitchen(dt){
  syncJobs();
  const jobs=g.jobs().filter(j=>j.type==='serve'&&!H.held160(j)&&!H.booked190(j));
  const roster=team().filter(p=>!g.off490?.(p.id)),busy=new Map(),blocks=new Set(),wait=new Map(),depth=new Map();
  shift.tick(dt);
  const pace124=MK124.focus(shop(),0),express=MK126.get(shop(),2),depth490=jobs.reduce((n,j)=>n+(!j.snap?.cooked?1:0),0);
  if(pace124!==1||express)g.manual74();
  for(const j of jobs){
   const s=j.station,z=j.snap;
   if(z&&!z.cooked&&!waiting(j)&&z.crew70!=='hand'){
    const travel=Math.min(dt,z.walk70||0);z.walk70=Math.max(0,(z.walk70||0)-travel);
    z.fast126=!!express&&MK126.marked(shop(),j);
    z.progress=Math.min(1,z.progress+(dt-travel)/z.cookDur*(z.fast126?1.42:1)*(!j.rush78&&z.cat!=null&&(z.crew70==='staff'||z.crew70==='steam')?pace124*(g.skills490?.()?.effect('chef',depth490,j)??1)*(j.cust?.terms?.visit90||z.crew70==='steam'&&!roster.some(p=>p.id===z.cat)?1:(g.mates500?.()?.cookRate(z.cat,s.idx,depth490,z)??1)):1));
    if(z.progress>=1-1e-9)g.done(j,s);
    else if(['staff','helper'].includes(z.crew70)&&z.progress>=.4&&
      (['茶水','烘焙'].includes(mkFoodType(s))||s.equip>=3||
       (roster.length===1&&depth490>=3&&z.progress>=.70&&z.crew70==='staff'&&
        !j.ship&&!j.rush78&&!j.cust?.terms?.visit90&&j.type==='serve'&&
        g.world().current===0&&g.canRest563()&&jobs.some(o=>o.type==='serve'&&o.station!==s&&waiting(o)&&!o.ship&&
          !o.rush78&&!o.keep78&&g.time()-timeOf(o)>=7))))z.crew70='steam'
   }
   if(waiting(j)){
    if(j.keep78||g.world().current&&!g.canStart270(j))continue;
    if(!wait.has(s))wait.set(s,[]);
    wait.get(s).push(j);continue
   }
   depth.set(s,(depth.get(s)||0)+1);
   if(!z.cooked&&z.crew70==='steam')blocks.add(s);
   if(!z.cooked&&(z.crew70==='staff'||z.crew70==='helper')){
    busy.set(z.cat,s);blocks.add(s)
   }
  }
  
 const bins733=wait.size&&slots733();
 const room734=s=>!bins733||bins733[zone734(s)].includes(null);
  for(const [s,list] of wait){
   list.sort((a,b)=>(express?Number(MK126.marked(shop(),b))-Number(MK126.marked(shop(),a)):0)||timeOf(a)-timeOf(b));
   if(!s.unlocked||depth.get(s)>=4){wait.delete(s);continue}
   if(!blocks.has(s))continue;
   
   const work734=jobs.filter(j=>j.station===s&&!j.snap?.cooked&&j.snap?.crew70==='staff').sort((a,b)=>a.snap.progress-b.snap.progress);
   const group=work734.filter(j=>j.snap.pairId===work734[0].snap.pairId);
   const z=group[0]?.snap;
   if(s.equip>0&&z&&!g.leaving490?.(z.cat)&&z.progress<.34&&!z.tapCount&&z.menu===s.price){
    const add=list.filter(j=>!j.snap&&ticketSpeed(group[0])===ticketSpeed(j)).slice(0,Math.max(0,Math.min(4-depth.get(s),Math.min((shared733()?cap734(s):MK100.maxBatch(rank793())),s.equip+1+Number(!!s.extra440),cap734(s))-group.length)));
    if(add.length){
     group.forEach(j=>j.snap.paired=true);
     for(const j of add){
      g.start(j,s,z.cookDur,true);
      Object.assign(j.snap,{cat:z.cat,crew70:'staff',walk70:z.walk70,progress:z.progress,rate:z.rate,pairId:z.pairId,bay733:z.bay733,signature733:z.signature733});
     }
     g.batch(s,group.length+add.length)
    }
   }
   
   const rest734=list.filter(j=>waiting(j));
   if(!rest734.length||!room734(s)||!bins733)wait.delete(s);
   else {
     const newDepth734=(depth.get(s)||0)+list.length-rest734.length;
     depth.set(s,newDepth734);
     if(newDepth734>=4)wait.delete(s);else wait.set(s,rest734);
   }
  }
  const duty=roster.filter(p=>!g.leaving490?.(p.id));
  const free=(duty.length||g.world().current||H.strict180()?duty:[null]).filter(p=>!busy.has(p?.id??null));
  while(free.length&&wait.size){
   let best=-Infinity,idx,s;
   for(let i=0;i<free.length;i++)for(const [key,list] of wait){
    if(!room734(key))continue;const score=points(free[i],key,list);
    if(score>best){best=score;idx=i;s=key}
   }
   if(!s)break;
   if(free.length>1&&enabled()){
    // Preserve specialists for other queues when this dish has no match.
    const fit=p=>T.match(p.id,s.id)?2:[...wait.keys()].some(k=>T.match(p.id,k.id))?0:1;
    let rank=fit(free[idx]);
    for(let i=0;i<free.length;i++){
     const value=fit(free[i]);
     if(value>rank||value===rank&&points(free[i],s,wait.get(s))>points(free[idx],s,wait.get(s))){
      idx=i;rank=value
     }
    }
   }
   const p=free.splice(idx,1)[0];
   const queue=wait.get(s),slot=bins733?bins733[zone734(s)].indexOf(null):0;
   assign(p,s,queue,4-(depth.get(s)||0),depth490,wait.size,slot);
   if(bins733)bins733[zone734(s)][slot]=batchNo;
   const pending=queue.filter(waiting),count=(depth.get(s)||0)+queue.length-pending.length;
   if(bins733&&pending.length&&count<4&&room734(s)){depth.set(s,count);wait.set(s,pending)}
   else wait.delete(s);
   busy.set(p?.id??null,s)
  }
  for(const s of st){
   if(!s.unlocked)continue;
   const active=jobs.filter(j=>j.station===s&&!waiting(j)&&!j.snap.cooked);
   s.busy=active.length;s.bar.visible=!!active.length;
   if(active.length){
    const value=Math.max(...active.map(j=>j.snap.progress));
    s.barFill.scale.x=Math.max(.001,.84*value);s.barFill.position.x=-.42+s.barFill.scale.x/2
   }
  }
  
  const occupied=new Set(busy.values());
  for(const p of [...roster].sort((a,b)=>+busy.has(b.id)-+busy.has(a.id))){
   let dest=busy.get(p.id);
   if(!dest){
    const options=open().filter(s=>!occupied.has(s));
    dest=options.find(s=>s.id===p.post)||options.sort((a,b)=>
      (enabled()?Number(T.match(p.id,b.id))-Number(T.match(p.id,a.id)):0)||
      Math.abs(a.x-g.x(p))-Math.abs(b.x-g.x(p)))[0];
    if(dest)occupied.add(dest)
   }
   if(dest)g.walk(p,dest,dt,busy.has(p.id))
  }
  if(!g.world().current&&g.servers()!==(H.strict180()?0:1)+(g.staffed?.()??Math.min(g.paid(),floorCap(),dutyLimit())))g.floorSync();
  g.gold()
 }
 function desk(){
  const cap=limits();
  return {count:team().length,cap:cap.cooks,next:cap.kitchenHint,room:room()}
 }
 return {growth793,rank793,available733,signature733,tree100,lane270,lv100,spec100,plan100,info100,free100,fire100,market74,cup73,shift,local,enabled,team,sold,data,skill,limits,room,arrive,desk,rate,payFactor,
  dutyLimit,floorDuty,addFloor,floorCap,arrange,here,at,pace,estimate,machine,cost,gear,train,clear,prefer,setShift,
  syncJobs,kitchen,begin,take,waiting,marks,earned,g,taskFor,count}
}

// Forecast shared production without inventing an extra cook for each item.
// Each payroll line remains attached to one person. Sales mix is independent.
function mix70(P,rows,lines){
 if(!lines.length||!rows.length)return;
 const offers=rows.map(s=>{
  let t=0,u=0,w=0;
  for(const l of lines){
   const p=P.g.team.person(l.cat),fx=P.g.team.effects(s.id,p);
   const price=P.g.price(s)*(1+fx.quality/100);
   t+=P.pace(s,p,1,true);u+=price;w+=Math.sqrt(price)*fx.draw
  }
  return {key:s.id,sec:t/lines.length,unit:u/lines.length,weight:w/lines.length*P.g.special(s),equipment:Math.min(s.equip+Number(!!s.extra440),MK100.maxBatch(P.rank793())-1)}
 });
 const total=offers.reduce((a,r)=>a+r.weight,0);
 let unit=0,work=0;
 for(const r of offers){
  const pct=r.weight/total;
  unit+=pct*r.unit;
  work+=pct*(r.sec+.48)/(1+Math.min(.64,r.equipment*(.11+pct*.36)))
 }
 for(const l of lines)Object.assign(l,{paused:false,seconds:work,unit,capacity:60/work,weight:1,vacantWeight:0});
 return offers.map(r=>({key:r.key,fraction:r.weight/total}))
}

// 0.12.1. One price list and one current build. Previews operate on copies.
// 0.12.4. Optional Mong Kok specialities. A single live shift runs on actual
// paid dining tickets. The separate reservation settles once, during absence.
// Optional fifth-rank jobs. Runs are local to Mong Kok. No extra food, sales,
// payroll or XP is created by serving an order or earning a sign.
const MK126=(()=>{
 const titles=['茶餐接力','商廈長約','八枱快線'], signs=['巧手茶記','商廈茶座','飛快茶室'];
 const ends=[600,2400,6000],cuts=[.09,.12,.15];
 const num=(v,max=1e12)=>Number.isFinite(v)&&v>=0&&v<=max;
 const int=(n,max)=>Number.isSafeInteger(n)&&num(n,max);
 const data=s=>s?.masters124?.arc126;
 const room=P=>P.g.world().here522();
 const game=s=>data(s)?.run;
 const get=(s,k)=>s?.mode60==='house'&&game(s)?.k===k&&s.talent100?.v[k]===5?game(s):null;
 function openData(m){
  return m.arc126??={serial:0,wins:[0,0,0],sign:-1,run:null,results:[null,null,null]}
 }
 function valid(m,s){
  const b=m.arc126;if(b==null)return true;
  const a=b.run;
  if(!int(b.serial)||!Array.isArray(b.wins)||b.wins.length!==3||!b.wins.every(x=>int(x))||
     !(b.sign===-1||int(b.sign,2)&&b.wins[b.sign]>0)||!Array.isArray(b.results)||b.results.length!==3||
     !b.results.every((r,k)=>r===null||typeof r.ok==='boolean'&&num(r.time,6000.001)&&int(r.hits,k===2?8:3)&&int(r.rescued,3)&&int(r.reward,1e14)&&(r.tables==null||int(r.tables,8))))return false;
  if(a===null)return true;
  if(!a||!int(a.k,2)||a.id!==b.serial||!a.id||s.talent100?.v?.[a.k]!==5||m.a||m.book||!num(a.t,6000)||!int(a.hits,8))return false;
  if(a.k===1)return a.t<6000&&a.hits===ends.filter(n=>n<=a.t).length&&int(a.reward,1e14)&&num(a.due,1e14);
  if(a.k===0)return Array.isArray(a.seq)&&a.seq.length===3&&a.seq.every(x=>x===0||x===6)&&a.hits<3&&[45,60,75].includes(a.limit)&&a.t<a.limit;
  return num(a.limit,18)&&a.limit>=6&&a.t<180&&int(a.calls,3)&&int(a.rescued,a.calls)&&a.rescued<=a.hits&&
   Array.isArray(a.tickets)&&a.tickets.length<=8&&a.tickets.every(r=>r&&num(r.end,200)&&typeof r.call==='boolean'&&int(r.result,2))&&
   a.calls===a.tickets.filter(r=>r.call).length&&a.hits===a.tickets.filter(r=>r.result===1).length&&
   a.rescued===a.tickets.filter(r=>r.call&&r.result===1).length
 }
 function choices(P){
  return [0,6].filter(i=>P.g.stations[i]?.unlocked&&P.g.world().unlocked110(i?12:5)&&P.g.world().onSale(P.g.stations[i]))
 }
 const seq=(menu,first)=>[first,menu.includes(6-first)?6-first:first,first];
 const tier=(s,k)=>Math.min(2,data(s)?.wins[k]||0);
 const limit=(P,k)=>k===0?75-15*tier(room(P),0):Math.min(14,Math.max(8,5+P.g.hands.tables126()*.75))-.5*tier(room(P),2);
 function begin(P,k,first=0){
  if(!int(k,2)||!P.enabled()||!P.g.world().unlocked110(10)||P.g.hands.brewing()||P.lv100(k)!==5)return false;
  const s=room(P),m=s.masters124;
  if(s.mode60!=='house'||m?.a||m?.book||game(s)||k===2&&!P.team().length||k===1&&P.g.world().preview124()[0]<=0)return false;
  const options=k===0?choices(P):[];
  if(k===0&&!options.includes(first))return false;
  const extra=k===0?{seq:seq(options,first),limit:limit(P,k)}:k===2?{tickets:[],calls:0,rescued:0,limit:limit(P,k)}:{due:0,reward:0};
  return P.g.world().do522(()=>{
   const b=openData(MK124.store126(P));
   b.run={k,id:++b.serial,t:0,hits:0,...extra}
  })
 }
 function finish(s,ok){
  const b=data(s),a=b.run,k=a.k;
  b.results[k]={ok,time:a.t,hits:a.hits,rescued:a.rescued||0,reward:a.reward||0};
  if(k===2)b.results[k].tables=a.tickets.length;
  b.run=null;
  const first=ok&&!b.wins[k];
  if(ok){
   if(!b.wins.some(Boolean))b.sign=k;
   b.wins[k]++
  }
  const result=ok?(first?'解鎖「'+signs[k]+'」招牌':b.wins[k]<=3?signs[k]+' '+('★'.repeat(b.wins[k])):'完成！'):
    k===2?(missed(s,a)||'未接夠 8 枱'):k===1?'已取消':'親送 '+a.hits+'/3 · 下次再試';
  return titles[k]+' · '+result
 }
 function stop(P,k){
  const s=room(P);
  return !!get(s,k)&&!P.g.hands.brewing()&&P.g.world().do522(()=>{finish(s,false)})
 }
 function wear(P,k){
  const b=data(room(P));
  if(!P.enabled()||!int(k,2)||!b?.wins[k])return false;
  return P.g.world().do522(()=>{b.sign=b.sign===k?-1:k})
 }
 function opening(s,t){
  const a=get(s,2);
  if(!a||!t.terms||t.ship||t.terms.visit90?.id>=15||a.tickets.length>=8||t.terms.express126?.id===a.id)return;
  const i=a.tickets.length;
  t.terms.express126={id:a.id,i};
  a.tickets.push({end:a.t+a.limit+Math.min(3,Math.max(0,t.items.length-4)*.5),call:false,result:0})
 }
 function ticket(a,t){
  const key=t?.terms?.express126;
  if(!a||!key||key.id!==a.id||!int(key.i,7))return;
  const r=a.tickets[key.i];return r&&!r.result?r:null
 }
 function rush(s,t){return !!ticket(get(s,2),t)?.call}
 function call(s,t){
  const a=get(s,2),r=ticket(a,t);
  if(!r||r.call||r.end<=a.t||r.end-a.t>5.000001||a.calls>=3||t.servedCount>=t.items.length)return false;
  ++a.calls;r.call=true;return true
 }
 const marked=(s,j)=>!!j&&!j.ship&&!j.rush78&&rush(s,j.cust);
 const goal=s=>5+tier(s,2),needCalls=s=>tier(s,2)?2:1;
 function missed(s,a){
  const h=goal(s)-a.hits,n=needCalls(s)-a.rescued;
  const gap=[h>0?'差 '+h+' 枱準時':'',n>0?'差 '+n+' 枱加急兼準時':''].filter(Boolean);
  if(a.tickets?.length<8&&a.t>=180)gap.unshift('未接夠 8 枱');
  return gap.join(' · ')
 }
 function serviceEnd(s,a){
  if(a.tickets.length===8&&a.tickets.every(r=>r.result))return finish(s,a.hits>=goal(s)&&a.rescued>=needCalls(s));
  return ''
 }
 function served(s,t,o){
  let a=get(s,0);
  if(a&&o?.idx===a.seq[a.hits]&&o.hand67&&o.grade68>=2&&o.serve70>0&&!t.ship){
   if(++a.hits===3)return finish(s,true);
   return '接力 '+a.hits+'/3 · 下一份'+(a.seq[a.hits]?'燒味飯':'奶茶')
  }
  a=get(s,2);const r=ticket(a,t);
  if(!r||t.servedCount!==t.items.length)return '';
  r.result=a.t<=r.end+1e-6?1:2;
  if(r.result===1){a.hits++;if(r.call)a.rescued++}
  return serviceEnd(s,a)
 }
 function tick(s,dt){
  const a=game(s);if(!a||a.k===1)return '';
  a.t=Math.min(180,a.t+dt);
  if(a.k===0)return a.t>=a.limit?finish(s,false):'';
  for(const r of a.tickets)if(!r.result&&a.t>r.end+1e-6)r.result=2;
  return serviceEnd(s,a)||(a.t>=180?finish(s,false):'')
 }
 // Consume only the part of the *actual* premium allowance used in this
 // absence. Carry uncompleted segments forward, pay on crossing each boundary.
 function offline(s,paidTime,rate,net,manager){
  const a=get(s,1);
  if(!a||!num(paidTime,36000.01)||!paidTime||!num(rate,.028001)||!rate||!num(net,1e10)||!net)return null;
  let left=paidTime,amount=0,close='';
  while(left>0&&a.hits<3){
   const until=ends[a.hits],use=Math.min(left,until-a.t);
   a.due+=use/60*rate*net*cuts[a.hits]*(manager?1.4:1)*100;
   a.t+=use;left-=use;
   if(a.t+1e-7<until)break;
   a.t=until;a.hits++;amount+=Math.round(a.due);a.due=0
  }
  if(amount){a.reward+=amount;s.managedSales+=amount/100;s.raw.P.runEarn+=amount/100}
  if(a.hits===3)close=finish(s,true);
  return {value:amount/100,note:(close||'商廈長約 '+a.hits+'/3 · 已送 '+Math.floor(a.t/60)+' 分鐘')+(amount?' +$'+Number((amount/100).toFixed(2)):'')}
 }
 return {data,get,game,begin,valid,opening,ticket,rush,marked,call,served,tick,offline,stop,wear,finish,titles,signs,goal,needCalls,missed,choices,limit,seq,ends,cuts}
})();

const MK124=(()=>{
 const names=['即沖即送','離線預約','當更調度'], titles=['巧手茶王','商廈紅人','金牌領班'];
 const shifts=['幫廚房','幫樓面'], jobs=['','街坊茶會','公司到會'],minutes=[0,10,120];
 const stages=['未得章','銅章','銀章','金章'];
 const colors=['#af4b27','#57438c','#0b6959'];
 const threshold=[19,13,9,7],quota=[5,6,7,8];
 const fresh=()=>({id:0,wins:[0,0,0],best:[0,0,0],wear:-1,a:null,book:0,receipt:null,results:[null,null]});
 const from=s=>s?.masters124;
 const get=P=>from(P.g.world().here522())||fresh();
 const store=P=>P.g.world().here522().masters124??=fresh();
 const stamp=(m,k)=>k===1?[1,3,6].filter(n=>m.wins[k]>=n).length:Math.min(3,m.wins[k]);
 const active=(s,k)=>s?.mode60==='house'&&s.talent100?.v[k]>=3&&from(s)?.a?.k===k?from(s).a:null;
 const need=(k,r)=>k===0?[1,2,3,4][r]:quota[r];
 const both=grade=>Math.min(2,grade);
 const passed=a=>a.hits>=need(a.k,a.grade)&&(a.k===0||a.by.every(n=>n>=both(a.grade)));
 function score(a){
  const target=need(a.k,a.grade);
  if(a.hits<target)return a.hits+'/'+target;
  return passed(a)?'已達標':'欠'+(a.by[0]<both(a.grade)?'廚房':'樓面')
 }
 function plated(s,t){
  const a=active(s,2);
  if(a&&t.terms?.shift124===from(s).id)t.terms.support124=a.dir
 }
 const focus=(s,i)=>{const a=active(s,2);return !a?1:a.dir===i?1.18:.89};
 const int=(v,n=1e12)=>Number.isSafeInteger(v)&&v>=0&&v<=n;
 const triple=x=>Array.isArray(x)&&x.length===3&&x.every(y=>int(y));
 function valid(m,s,i){
  if(m==null)return true;
  const a=m.a,r=m.receipt,z=s.talent100;
  const result=x=>int(x.hits,12)&&int(x.grade,3)&&Array.isArray(x.by)&&x.by.length===2&&
    x.by.every(n=>int(n,12))&&x.by[0]+x.by[1]===(x.k===2?x.hits:0)&&int(x.timeDs)&&int(x.slowestDs,x.timeDs)&&int(x.dir,1)&&int(x.swaps,2);
  return !i&&!!z&&Array.isArray(z.v)&&MK126.valid(m,s)&&int(m.id)&&triple(m.wins)&&triple(m.best)&&
   (m.wear===-1||int(m.wear,2)&&m.wins[m.wear]>0)&&int(m.book,2)&&(!m.book||z.v[1]>=3)&&
   (a===null||result(a)&&[0,2].includes(a.k)&&z.v[a.k]>=3&&m.id>0&&int(a.done,11)&&a.done>=a.hits&&a.grade===stamp(m,a.k))&&
   Array.isArray(m.results)&&m.results.length===2&&m.results.every(x=>x===null||result(x)&&x.done===12)&&
   (r===null||[1,2].includes(r.kind)&&int(r.bonus,1e14)&&int(r.elapsed,600)&&int(r.reason,3))
 }
 function can(P,k){
  return [0,1,2].includes(k)&&P.enabled()&&P.g.world().unlocked110(10)&&P.lv100(k)>=3&&!P.g.hands.brewing()
 }
 function start(P,k,dir){
  if(!can(P,k)||![0,2].includes(k)||!int(dir,1)||get(P).a||get(P).arc126?.run||k===2&&!P.team().length)return false;
  if(k===0&&!P.g.stations.some(s=>(s.idx===0||s.idx===6&&P.g.world().unlocked110(12))&&s.unlocked&&P.g.world().onSale(s)))return false;
  return P.g.world().do522(()=>{
   const m=store(P);m.id++;m.a={k,dir,by:[0,0],grade:stamp(m,k),hits:0,timeDs:0,slowestDs:0,swaps:0,done:0}
  })
 }
 function swap(P){
  const a=get(P).a;
  if(!can(P,2)||a?.k!==2||a.swaps>=2)return false;
  return P.g.world().do522(()=>{a.dir=1-a.dir;a.swaps++})
 }
 function stop(P,k){
  return can(P,k)&&get(P).a?.k===k&&P.g.world().do522(()=>{store(P).a=null})
 }
 function book(P,n){
  if(!can(P,1)||!int(n,2)||get(P).book===n||n&&(get(P).book||get(P).arc126?.run))return false;
  return P.g.world().do522(()=>{store(P).book=n})
 }
 function wear(P,k){
  if(!P.enabled()||!int(k,2)||!get(P).wins[k])return false;
  return P.g.world().do522(()=>{const m=store(P);m.wear=m.wear===k?-1:k})
 }
 function adapt(s,v){
  const m=from(s);if(!m)return;
  if(m.arc126?.run&&v[m.arc126.run.k]<5)MK126.finish(s,false);
  if(m.a&&v[m.a.k]<3)m.a=null;
  if(v[1]<3)m.book=0
 }
 function opening(s,t){
  MK126.opening(s,t);
  const m=from(s);
  if(m?.a&&t.terms&&!t.ship)t.terms.shift124=m.id
 }
 function signature(o){return !!o&&[0,6].includes(o.idx)&&o.hand67===true&&o.grade68>=2}
 function reserve(s,j){
  const a=MK126.get(s,0);
  return (a?j.station.idx===a.seq[a.hits]:active(s,0)&&j.cust?.terms?.shift124===from(s).id)&&!j.rush78&&!j.ship&&
   !j.snap?.offered124&&signature({idx:j.station.idx,hand67:j.snap?.hand67,grade68:j.snap?.grade68})
 }
 function paid(s,t){
  const m=from(s),a=m?.a;
  if(!a||t?.terms?.shift124!==m.id||t.ship||!t.billItems?.length||!Number.isFinite(t.waitT)||!active(s,a.k))return '';
  const secs=Math.max(0,t.waitT+(t.finishDelay||0));
  const hit=a.k===0?t.billItems.some(o=>signature(o)&&o.serve70>0):secs<=threshold[a.grade]+1e-6;
  a.done++;
  if(hit){
   a.hits++;
   if(a.k===2)a.by[t.terms.support124===1?1:0]++
  }
  if(a.k===2){
   const ds=Math.round(10*secs);
   a.timeDs+=ds;a.slowestDs=Math.max(a.slowestDs,ds)
  }
  if(a.done<12)return '';
  const k=a.k,win=passed(a);
  m.best[k]=Math.max(m.best[k],a.hits);if(win)m.wins[k]++;
  m.results[k/2]=a;m.a=null;
  return names[k]+' '+a.hits+'/12 枱 · '+(win?(stamp(m,k)>a.grade?stages[stamp(m,k)]+'到手！':'達標！'):k===2&&a.hits>=need(k,a.grade)?'兩邊都要達標，再試！':'未達標，可再試')
 }
 // Quote only premium minutes already earned. Do not sell more food, mint
 // XP, alter base credit or upgrade the value of time saved at a lower tier.
 function quote(z,kind,sec,net,manager){
  const n=z?.v[1]||0,target=minutes[kind]*60;
  const eligible=n>=3?Math.min(z.bank,MK100.capHours[Paths270.channel(z,1,1)]*3600):0;
  const rate=eligible?Math.min(z.credit/z.bank,MK100.extra[Paths270.channel(z,1,0)]):0;
  const reason=sec<target?1:eligible+.001<target||!rate?2:!(net>0)?3:0;
  const bonus=reason?0:Math.round(net*minutes[kind]*rate*(kind===1?.5:.1)*(manager?1.4:1)*100);
  return {kind,reason,elapsed:Math.min(600,Math.floor(sec/60)),bonus}
 }
 function redeem(s,r){
  const m=from(s);
  if(!m?.book||m.book!==r.kind)return 0;
  m.book=0;m.receipt=r;
  if(!r.bonus)return 0;
  m.wins[1]+=r.kind;m.best[1]=Math.max(m.best[1],r.bonus);
  // Shop revenue only. The ordinary net, chefs and delivered-food ledger
  // have already been settled by the existing offline path.
  const amount=r.bonus/100;s.managedSales+=amount;s.raw.P.runEarn+=amount;
  return amount
 }
 function notice(s){
  const m=from(s),r=m?.receipt;
  if(!r)return '';
  return jobs[r.kind]+(r.bonus?' +$'+Number((r.bonus/100).toFixed(2)):['未成單','提早返舖','額度不足','未有盈利'][r.reason])
 }
 return {store126:store,names,titles,colors,shifts,jobs,minutes,stages,threshold,stamp,active,need,from,get,valid,start,stop,swap,book,wear,adapt,opening,paid,reserve,quote,redeem,notice,focus,plated,both,passed,score}
})();

const Paths121=(()=>{
 const keys=['hand','finance','ops','mixed'],titles=['廚神派','經營派','樓面派','混合'];
 const labels=['我想親手做','我成日會離開遊戲','我想交俾員工','平均分配'];
 
 const rank=n=>n?'第 '+n+' 階':'未學';
 const icons=[
 '<path d="M6 22v-5C0 15 2 6 9 8c2-7 12-7 14 0 7-2 9 7 3 9v5z" fill="#fffaf1"/><path d="M6 22h20v5H6z" fill="#ffc971"/><path d="M13 18v-5m6 5v-5"/>',
 '<path d="M21 5a11.6 11.6 0 1 0 6 17A12 12 0 0 1 21 5Z" fill="#ffcf64"/><path d="M25 6v7m-3.5-3.5h7M15 21v4m-2-2h4"/>',
 '<path d="M4 24h24v3H4z" fill="#fff5d3"/><path d="M6 21a10 10 0 0 1 20 0z" fill="#ffcb64"/><path d="M14 7h4m-2 0v4M11 17l2-2"/>',
 '<path d="M5 9h22M5 16h22M5 23h22"/><g fill="#fcd276"><circle cx="12" cy="9" r="3"/><circle cx="21" cy="16" r="3"/><circle cx="10" cy="23" r="3"/></g>'
 ];
 const icon=i=>'<i class="ico121 c'+i+'"><svg viewBox="0 0 32 32" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">'+icons[i]+'</svg></i>';
 const wrap=h=>'<div class="skills121">'+h+'</div>';
 const first=P=>{
  const z=P.tree100(),o=P.g.world().owner110;
  return !!z&&!o.chosen121&&!o.legacy&&!o.muted&&!z.v.some(Boolean)&&!z.slots.some(Boolean)&&P.info100().points>0
 };
 const price=n=>n<5?MK100.caps[n+1]-MK100.caps[n]:Infinity;
 const ready=P=>P.enabled()?P.free100():0;
 function earn(P,need){
   const {points,free}=P.info100(),next=Career260.steps[points+need-free-1];
   if(next)return '老闆 Lv.'+next+' 就夠點';
   return '可以免費重配'
 }
 const pct=n=>Number((100*n).toFixed(2))+'%';
 // All speed previews are relative to the same worker with no skill equipped.
 function figures(i,n){
  if(i===0)return [
    ['親手送餐','+'+MK100.handServe[n]+'%'],
    ['連撳加速上限',(n?46:32)+'%'],
    ['手作達標加成','+'+MK100.handCook[n]+'%'],
    ['手作兩星 · 同款上限',MK100.handLimit(n)+' 份'],
    ['同枱一次拖送',n>=3?'2 份':'1 份'],
    ['招牌拍檔',n>=4?'+30%':'+20%'],
    ['手作判定放寬','+'+n*4+'%'],
    ['連擊有效時間',(10+2*n)+' 秒'],
    ['廚神爆發',n===5?'可開啟':'未開放']
  ];
  if(i===1)return [
    ['代管時間上限',MK100.capHours[n]+' 小時'],
    ['代管最高收益率',pct(.02+MK100.extra[n])],
    ['每分鐘儲代管',MK100.refills[n]+' 分鐘']
  ];
  const cook=MK100.cook({cycleSec:10},10,n,true);
  return [
    ['廚師速度','+'+pct(10/cook-1)],
    ['樓面步速','+'+pct(MK100.walk(0,0,0,n)/3.1-1)],
    ['例如原本煮 10 秒',Number(cook.toFixed(2))+' 秒'],
    ['全員培養費折扣',pct(MK100.wageCut[n])],
    ['研發餐食材減幅',pct(MK100.foodCut[n])],
    ['轉市保養',n>=3?'可預約':'未開放'],
    ['旺角每批上限','一般 2 份 · 烘焙 3 份'],
    ['分市備料',n>=5?'可開啟':'未開放'],
    ['額外廚師位','+'+Math.ceil(n/2)],
    ['額外樓面位','+'+Math.floor((n===4?3:n)/2)]
  ]
 }
 const note=[
  '手作達兩星，同款同價嘅等煮單可一齊出，最多 5 份。得一張單就做一份。連撳加速另計。',
  '旺角基本代管 2%，受集團上限同小費罌時限限制。開舖同離開時都要用經營派，先有額外代管。收益按代管估算，舊額度唔會調高，虧損時無收入。',
  '旺角新店跟老闆等級增加共用名額，同款同價先可合煮，批量按區內設備等級計。首次買斷，後備可免費召回。'
 ];
 const short=(i,n)=>i===0?'奶茶連按最快 '+[4,3.5,3.25,3,2.75,2.5][n]+' 秒 · 手作最多 '+MK100.handLimit(n)+' 份 · 親送 +'+MK100.handServe[n]+'%':i===1?'代管上限 '+MK100.capHours[n]+' 小時 · '+pct(.02+MK100.extra[n]):'Lv.15 起 · 廚師位 +'+Math.ceil(n/2)+' · 樓面位 +'+Math.floor((n===4?3:n)/2);
 const line=(i,n)=>{const j=[[3,3,4,3,3],[0,0,0,0,0],[8,9,8,5,8]][i][n],a=figures(i,n)[j],b=figures(i,n+1)[j];return a[0]+' '+a[1]+' → '+b[1]};
 const combo=v=>[0,2,1].map(i=>titles[i]+' '+v[i]).join(' · ');
 const eq=(v,w)=>v.join()===w.join();
 function offline122(P,n){
  const z=P.tree100(),bank=Math.min(z.bank,MK100.capHours[Paths270.channel(z,1,1)]*3600);
  const rest=MK100.rest({...z,v:[0,n,0]},P.g.world().base122,P.g.world().jar660().hours*3600);
  const minutes=Math.max(0,Math.floor(rest.elapsed/60)),hours=Math.floor(minutes/60);
  const clock=hours?hours+' 小時'+(minutes%60?' '+minutes%60+' 分鐘':''):minutes+' 分鐘';
  const fill=n?Math.ceil((MK100.capHours[Paths270.channel(z,1,1)]*3600-bank)/MK100.refills[Paths270.channel(z,1,2)]/60):0;
  return {clock,fill,minutes,bank:n?Math.floor(bank/60):0,rate:rest.elapsed?pct(rest.seconds/rest.elapsed):'—'}
 }
 function wage122(P,n){return P.g.wages122()/P.payFactor()*(1-MK100.wageCut[n])}
 // All projections use the store as it stands. Never apply a build to quote it.
 function example122(P,from,to,i){
  const {stations,world,money}=P.g,st=stations.filter(s=>s.unlocked&&world().onSale(s));
  const box=(label,desc)=>'<div class="example122"><b>'+label+'</b><small>'+desc+'</small></div>';
  if(i===0&&st.length){
   const s=st[0],old=from[0],n=to[0];
   const earn=(rates,index)=>money(Math.round(s.price*rates[index])/100);
   if(n===5&&old!==5){
    const detail=(title,rates)=>title+'　'+earn(rates,old)+' → '+earn(rates,n);
    return box(s.name+' · 每份加收',detail('親手送',MK100.handServe)+'<br>'+detail('手作達標',MK100.handCook)+'<br>同一份親製再親送，兩樣都收。')
   }
   for(const [name,rates] of [['親送',MK100.handServe],['手作達標',MK100.handCook]]){
    if(rates[old]!==rates[n])return box(s.name+' · '+name+'一份', '按原價 '+money(s.price)+' 計，加收 '+earn(rates,old)+' → '+earn(rates,n)+'。埋單先收到。')
   }
   if(n===3)return box('同枱拖送','兩份煮好，拖餐到 ×2 綠圈。');
   
  }
  if(i===2){
   const old=from[2],n=to[2];
   const s=P.team().length&&st.sort((a,b)=>P.count(b)-P.count(a))[0];
   let text='';
   if(s)text=s.name+'約 '+P.estimate(s,null,old).toFixed(2)+' → '+P.estimate(s,null,n).toFixed(2)+' 秒，未計排隊。';
   if(old!==n)text+=(text?'<br>':'')+'全員培養費折扣 '+pct(MK100.wageCut[old])+' → '+pct(MK100.wageCut[n])+'。';
   const chain=world(),lab=chain.lab82;
   if(s&&lab?.live()&&old!==n){
    const a=lab.proposal(s),t=chain.terms521(),p=lab.prep(),cost=lv=>money(lab.ingredient(a,t,p,lv));
    text+='<br>同一份餐食材 '+cost(old)+' → '+cost(n)+'。'
   }
   return box('按而家當值人手估算',text||'暫時未有員工當值。請人之後先會有加成。')
  }
  if(i===1){
   const o=offline122(P,to[1]);
   return box('套用後即刻離線 · 可代管 '+o.clock,(o.fill?'再營業約 '+o.fill+' 分鐘儲滿離線額度。':'已儲滿離線額度。')+'舊額度唔會補差價。')
  }
  return ''
 }
 function impact122(P,v){
  const s=P.g.world().here522(),extra=owner79.impact122(s),money=P.g.money;
  const top=owner79.summary125(s,money,s.lab82?'今日':'開舖至今'),income=P.g.world().finance125;
  if(!v.some(Boolean)&&!extra&&!top&&!income)return '';
  const leaf=(i,label,value)=>'<div>'+icon(i)+'<span>'+label+'</span><b>'+value+'</b></div>';
  
  const o=offline122(P,v[1]);
  let h='';
  if(v[0]||extra)h+=leaf(0,(s.lab82?'今日':'開舖至今')+'廚神加收','+'+money(extra/100));
  if(v[2])h+=leaf(2,'全員培養費折扣',pct(MK100.wageCut[v[2]]));
  if(v[2]===5&&!top)h+=leaf(2,'研發餐食材費',s.lab82?'新單慳 '+pct(MK100.foodCut[5]):'開研發後生效');
  if(v[1])h+=leaf(1,'而家離線可代管',o.clock);
  if(income)h+=leaf(1,'上次離線 · 額外收入','+'+money(income/100));
  const hint=extra?'廚神加收已包喺埋單收入，淨計更新後手作同親送超過基本加成嘅部分。':v[0]?'手作或親送，客人埋單後先有紀錄。':'';
  return '<details class="impact122"><summary>技能幫咗幾多？'+(top?'<em>有第 5 階明細</em>':'')+'</summary>'+h+'<small>'+hint+(v[2]?'員工升級價已計培養費折扣。':'')+
   (v[1]?'離線已儲 '+o.bank+' 分鐘。用盡全部額度，平均代管率約 '+o.rate+'。':'')+(income?'同基本代管比，已包括預約收入同扣除還款。':'')+'</small>'+top+'<button type="button" class="outline121" data-route="path121:income">睇收支明細 ›</button></details>'
 }

 function diff(i,n,to,compact,staffed){
   const prev=figures(i,n),rows=figures(i,to),less=to<n;
   const ranked=[[3,0,2,4,8,1,5,6,7],[0,1,2],[8,9,0,1,4,3,6,7,5,2]][i].filter(j=>prev[j][1]!==rows[j][1]&&!(i===2&&j===2&&staffed));
   const top=compact?3:ranked.length;
   const table=ids=>'<div class="cmp121"><aside><b>'+titles[i]+'</b><span>目前<br>'+rank(n)+'</span><span>套用後<br>'+rank(to)+'</span></aside>'+
     ids.map(j=>'<div'+(less?' class="down121"':'')+'><span>'+rows[j][0]+'</span><s>'+prev[j][1]+'</s><b>'+rows[j][1]+'</b></div>').join('')+'</div>';
   return table(ranked.slice(0,top))+(ranked.length>top?'<details class="more121"><summary>另外 '+(ranked.length-top)+' 項變化</summary>'+table(ranked.slice(top))+'</details>':'')
 }
 const supplement=(P,id)=>MK100.supplement(P.tree100().v,P.info100().points,id);
 function options124(P,tap){
   const links=[];
   for(const i of [0,2,1]){
    const next=supplement(P,i);
    if(next)links.push(tap('plus:'+i,titles[i]+' · '+MK124.names[i]+' ›','practice122'))
   }
   if(!links.length)return '';
   return '<div class="spare124"><strong>保留'+titles[P.tree100().v.indexOf(5)]+'第 5 階</strong><small>用餘下點數多學一種玩法，撳入去先睇效果。</small>'+links.join('')+'</div>'
 }
 function target(P,act,id){
   if(act==='plus')return supplement(P,id);
   const z=P.tree100(),b=P.info100().points;
   if(act==='up'&&id>=0&&id<3){const v=z.v.slice();if(v[id]>=5)return null;v[id]++;return v}
   if(act==='pair')return Career260.ceiling(P.g.world().owner110,id)===5?MK100.paired125(id,b):null;
   if(act==='pick'&&keys[id])return Career260.preset(P.g.world().owner110,keys[id],b);
   if(act==='slot'&&z.slots[id])return z.slots[id].slice();
   return null
 }
 // A game can be played without entering the speciality pages. Expose only
 // learned paths and previously earned nameplates in the main skills sheet.
 function line124(P,k){
  const m=MK124.get(P),r=MK124.stamp(m,k),a=k===m.a?.k?m.a:null;
  if(P.lv100(k)<3)return MK124.stages[r]+' · 換名牌';
  if(a)return '今更 · '+MK124.score(a);
  if(k===1&&m.book)return '已約'+MK124.jobs[m.book];
  if(k===1&&m.receipt)return m.receipt.bonus?'已入帳 '+P.g.money(m.receipt.bonus/100):'查看結果';
  if(k!==1&&m.results[k/2])return MK124.stages[r]+' · 上次 '+m.results[k/2].hits+'/12';
  return ['親製再送餐','揀離線生意','調配人手'][k]
 }
 function badges124(P,tap,only=-1){
  const m=MK124.get(P),paths=[0,2,1].filter(k=>(P.lv100(k)>=3||m.wins[k])&&(only<0||only===k));
  if(!paths.length)return '';
  return '<div class="strip124">'+paths.map(k=>tap('master:'+k,icon(k)+'<span><b>'+MK124.names[k]+'</b><small>'+line124(P,k)+'</small></span><i>›</i>','pick124 hue'+k)).join('')+'</div>'
 }
 function confirm124(P,v){
  let change='';
  if(P.limits&&P.lv100(2)!==v[2]){
   const a=P.limits(),b=P.limits(v[2]);
   change='<p class="warn121">當值上限　廚師 '+a.cooks+' → '+b.cooks+'　樓面 '+a.floor+' → '+b.floor+'。'+(v[2]<P.lv100(2)?'超額轉後備，等級保留。':'Lv.15 起生效，請人另收費。')+'</p>';
  }
  return change+otherWarnings250(P,v)
 }
 function otherWarnings250(P,v){
  const m=MK124.get(P),a=m.arc126?.run,stop=[m.a&&v[m.a.k]<3&&MK124.names[m.a.k],m.book&&v[1]<3&&MK124.jobs[m.book]].filter(Boolean);
  if(a&&v[a.k]<5)return '<p class="warn121">離開第 5 階會結束「'+MK126.titles[a.k]+'」。'+(a.k===1?'未交嗰批會取消。':'')+'已得招牌同已入帳收入保留。</p>';
  return stop.length?'<p class="warn121">低過第 3 階，會取消「'+stop.join('」同「')+'」。已得店章保留。</p>':''
 }
 function master124(P,k,act,tap,back){
  const m=MK124.get(P),M=MK124,r=M.stamp(m,k),a=m.a,live=a?.k===k,level=P.lv100(k),earned=!!r;
  const money=P.g.money;
  const pill=(s,v)=>'<div class="row124"><span>'+s+'</span><b>'+v+'</b></div>';
  const gold=(key,t,off=false)=>tap(key,t,'sun121',off);
  const bar=(n,max)=>'<progress aria-label="已埋單枱數" value="'+n+'" max="'+max+'"></progress>';
  const hero=(t,caption)=>'<div class="hero124 hue'+k+'">'+icon(k)+'<div><small>'+titles[k]+'　／　'+M.names[k]+'</small><b>'+t+'</b><span>'+caption+'</span></div></div>';
  const medal='<div class="medal124 rank'+r+'"><div class="seal124">'+icon(k)+'</div><div><b>'+M.titles[k]+' · '+M.stages[r]+'</b><small>'+
   (k===1?(r===3?'已集齊 6 印':m.wins[k]+' / 6 印　·　1、3、6 印升章'):(earned?'最佳 '+m.best[k]+'/12 枱　·　'+m.wins[k]+' 次達標':'達標就可以換阿喵名牌'))+'</small></div>'+
   (earned?tap('wear:'+k,m.wear===k?'用返原本':'用名牌','wear124'):'')+'</div>';
  if(m.arc126?.run){
   const k126=m.arc126.run.k;
   return hero('另一項挑戰進行中','完成或結束後就可以再開更。')+gold('arc:'+k126,'查看'+MK126.titles[k126])+medal+back
  }
  if(level<3)return hero('第 3 階開放','已得名牌可以繼續用。')+medal+back;
  if(act==='end'&&live)return hero('結束今更？','今更嘅成績會清空，員工照常做嘢。')+gold('endYes:'+k,'結束今更')+tap('master:'+k,'繼續挑戰','text121');
  let h='';
  if(k===1){
   const z=P.tree100(),n=m.book,[net,mgr]=P.g.world().preview124(),bank=Math.floor(Math.min(z.bank,MK100.capHours[Paths270.channel(z,1,1)]*3600)/60);
   h+=hero(n?'已接'+M.jobs[n]:'今次離開幾耐？','預約可用 '+bank+' 分鐘 · 唔計基本離線額度');
   const booking=id=>{
    const mins=M.minutes[id],time=id===1?'10 分鐘':'2 小時',amt=M.quote(z,id,mins*60,net,mgr);
    const more=Math.max(0,Math.ceil((mins*60-z.bank)/MK100.refills[Paths270.channel(z,1,2)]/60));
    const forecast={...z};
    MK100.tick(forecast,more*60);
    const est=money(M.quote(forecast,id,mins*60,net,mgr).bonus/100);
    const hint=net<=0?'代管未有盈利':amt.reason?'再開舖約 '+more+' 分鐘儲夠額度':'達標另收約 '+money(amt.bonus/100);
    const txt='<span><b>'+M.jobs[id]+' · '+time+'</b><small>'+hint+'</small></span><strong>'+id+' 印'+(n?'':' ›')+'</strong>';
    return (n?'<div class="booking124 signed124">'+txt+'</div>':tap('book:'+id,txt,'booking124',net<=0))+
     (net>0&&amt.reason?'<div class="preview124">儲夠額度後，預計另收約 '+est+'</div>':'')
   };
   h+='<p>離線前儲夠同樣長嘅額度。早返、額度唔夠或冇盈利都冇獎金，照常結算離線收入。</p>';
   if(n)h+=booking(n)+gold('resume','返餐廳')+tap('book:0','取消預約','text121');
   else h+=booking(1)+booking(2);
   if(m.receipt)h+='<div class="slip124">'+pill('上次預約',M.notice(P.g.world().here522()))+pill('離線時間',m.receipt.elapsed===600?'10 小時以上':m.receipt.elapsed+' 分鐘')+'</div>';
   h+='<details><summary>獎金點計？</summary><small>下次離線滿 1 分鐘就會結算預約。茶會按首 10 分鐘離線額外收入加 50%，到會按首 2 小時加 10%。只限旺角，按已儲額度嘅實際比率計。唔會重複派錢。</small></details>'
  }else{
   const goal=M.need(k,r),last=m.results[k/2],dir=a?.dir;
   const target=k?goal+' 枱要喺 '+M.threshold[r]+' 秒內齊餐':'親製兼親送 '+goal+' 枱';
   h+=hero(live?(M.passed(a)?'已達標 · '+a.hits+' 枱':a.hits>=goal?M.score(a)+'準時枱數':a.hits+'/'+goal+' 枱達標'):target,live?'已埋單 '+a.done+'/12 枱 · '+(k?M.threshold[r]+' 秒內齊餐':'同一份餐要親手送'):'只計開更後嘅新客 · 首 12 枱埋單計分');
   if(live)h+=bar(a.done,12);
   if(k&&M.both(r)){
    h+='<div class="target124">兩邊各要最少 '+M.both(r)+' 枱準時'+(live?'　廚房 '+a.by[0]+' · 樓面 '+a.by[1]:'')+
    '<small>送齊最後一碟時，睇你幫緊邊一邊。</small></div>'
   }
   if(k&&live&&a.done)h+=pill('平均齊餐 '+(a.timeDs/a.done/10).toFixed(1)+' 秒','最慢 '+(a.slowestDs/10).toFixed(1)+' 秒');
   if(k===0){
    const choices=P.g.stations.filter(s=>(s.idx===0||s.idx===6&&P.g.world().unlocked110(12))&&s.unlocked&&P.g.world().onSale(s));
    h+='<p>沖奶茶或做燒味飯攞 2★，再親手送同一份餐。每枱計一次。</p>';
    if(!choices.length)h+='<p class="warn121">先喺餐牌供應奶茶或燒味飯。</p>';
    else h+='<div class="dish124">'+choices.map(s=>'<div>'+P.g.icon(s)+'<span>'+s.name+'</span></div>').join('')+'</div>';
    h+='<small class="note124">新客嘅 2★ 手作會留 4 秒。拖「親送」去客枱綠圈。</small>';
    if(!a)h+=gold('shift:0','開更 · 親製親送',!choices.length)
   }else{
    const {queue,pass}=P.g.hands.load124();
    h+='<div class="queue124"><div>廚房等煮<b>'+queue+' 份</b></div><div>出餐口待取<b>'+pass+' 份</b></div></div>';
    if(live&&M.passed(a))h+='<p>目標完成！等第 12 枱埋單就會結算，唔使再調人。</p>';
    else if(live&&a.swaps===2)h+='<p>已調兩次，今更會繼續'+M.shifts[dir]+'。仲有 '+(12-a.done)+' 枱結算。</p>';
    else h+='<p>'+(live?'而家'+M.shifts[dir]+'，仲可以調 '+(2-a.swaps)+' 次。':'揀一邊幫手，開更後可再調 2 次。')+'等煮多就幫廚房，待取多就幫樓面。返餐廳撳進度掣再調人。</p>';
    const choose=i=>tap((live?'swap:':'shift:')+(i+1),'<b>'+M.shifts[i]+'</b><small>'+(i?'送餐步速 +18%<br>烹調速度 −11%':'烹調速度 +18%<br>送餐步速 −11%')+'</small><strong>'+(live?dir===i?'當值中':a.swaps===2?'已調兩次':'調去呢邊':'開更 ›')+'</strong>','shift124'+(live&&dir===i?' on124':''),live&&(dir===i||a.swaps===2)||!P.team().length);
    if(!a||live)h+='<div class="two124">'+choose(0)+choose(1)+'</div>';
    if(!P.team().length)h+='<p class="warn121">要有廚師當值先可以調人。</p>'
   }
   if(live)h+=gold('resume','繼續營業')+tap('end:'+k,'提早結束','text121');
   if(a&&!live)h+=tap('master:'+a.k,'先完成「'+M.names[a.k]+'」 ›');
   if(last&&!live){
    const ok=M.passed(last);
    h+='<div class="slip124">'+pill('上次 · '+(ok?'達標':'再試一次'),last.hits+' / 12 枱')+
      (k?pill('幫廚房準時 '+last.by[0]+' 枱','幫樓面準時 '+last.by[1]+' 枱')+pill('平均齊餐 '+(last.timeDs/120).toFixed(1)+' 秒','最慢 '+(last.slowestDs/10).toFixed(1)+' 秒'):'')+'</div>'
   }
  }
  return h+medal+back
 }

 // A compact opt-in card, shared by the shift and skills pages.
 function shopCard126(P,tap){
  if(!P.enabled()||!P.g.world().unlocked110(10))return '';
  const s=P.g.world().here522(),d=MK126.data(s),k=P.tree100()?.v.indexOf(5)??-1,a=d?.run;
  if(k<0&&!d?.wins.some(Boolean))return '';
  const past=k>=0&&d?.results[k];
  const n=k<0?d.wins.findIndex(Boolean):k;
  const subtitle=k<0?'已解鎖嘅招牌可以隨時換':a?a.k===0?'下一份'+(a.seq[a.hits]?'燒味飯':'奶茶')+' · '+a.hits+'/3':a.k===2?'準時 '+a.hits+'/8 · 救到 '+a.rescued+' 枱':'已交 '+a.hits+'/3 批 · '+Math.floor(a.t/60)+' 分鐘':past?.ok?'已贏招牌 · 睇上次成績':['跟次序做 3 份，再親手送','分幾次離線，逐批收錢','有 3 次加急，揀邊枱要幫手'][n];
  return tap('arc:'+n,icon(n)+'<span><small>'+(k<0?'招牌收藏':a?'進行中':'第 5 階 · 贏店舖招牌')+'</small><b>'+(k<0?'換招牌':MK126.titles[k])+'</b><small>'+subtitle+'</small></span><em>›</em>','arc126 tone126'+n)
 }
 function studio126(P,k,act,tap,back){
  const M=MK126,s=P.g.world().here522(),d=M.data(s),m=MK124.get(P),a=M.get(s,k),r=d?.results[k],won=d?.wins[k]||0;
  const money=P.g.money,root=P.lv100(k)===5,blocked=m.a||m.book||(!a&&d?.run);
  const yes=(code,str,off=false)=>tap(code,str,'sun121',off);
  const clock=x=>Math.max(0,Math.ceil(x))+' 秒';
  const rail=(title,txt)=>'<div class="row124"><span>'+title+'</span><b>'+txt+'</b></div>';
  const stopped=k===1?'未交嗰批嘅進度會清空，已收嘅錢保留。':'今次挑戰進度會清空，已賺嘅餐錢保留。';
  const label='<div class="awning126 tone126'+k+'">'+icon(k)+'<span><small>'+titles[k]+' · 第 5 階</small><b>'+M.titles[k]+'</b></span><strong>'+(a?k===1?a.hits+'/3 批':clock((a.limit&&k===0?a.limit:180)-a.t):won?'完成 '+won+' 次':'未完成')+'</strong></div>';
  if(act==='quitArc'&&a)return label+'<p>'+stopped+'</p>'+yes('endArc:'+k,k===1?'確認取消長約':'確認結束挑戰')+tap('arc:'+k,'繼續挑戰','text121');
  const mark=i=>{
   const used=d?.sign===i,num=d?.wins[i]||0;
   const stars=[1,2,3].map(j=>j<=num?'★':'☆').join(' ');
   return '<div class="collect126"><div class="sign126 tone126'+i+'"><b>'+M.signs[i]+'</b><span>'+stars+'</span></div>'+
    (num?tap('sign:'+i,used?'換回原裝':'掛上招牌','wear124'):'<span>首次完成<br>解鎖招牌</span>')+'</div>'
  };
  let h=root?label:'<div class="cap121"><b>旺角招牌收藏</b></div>';
  if(!root)h+='<p>再配到第 5 階，就可以繼續挑戰。</p>';
  else if(blocked){
   const x=m.a?.k??(m.book?1:d.run.k);
   h+='<p>先完成或結束進行中嘅活動。</p>'+tap((d?.run?'arc:':'master:')+x,'查看'+(d?.run?M.titles[x]:MK124.names[x])+' ›')
  }else if(k===0){
   const menu=M.choices(P),list=a?.seq||M.seq(menu,menu[0]),n=a?.hits||0;
   const dish=i=>i?'燒味飯':'奶茶';
   h+='<p>'+(a?'下一份做'+dish(list[n])+'。':M.limit(P,0)+' 秒內，按次序做出 3 份餐。')+'每份至少 2★，再親手送出去。</p>';
   if(menu.length){
    h+='<div class="sequence126">'+list.map((i,j)=>'<div class="'+(j<n?'done':j===n?'next':'')+'">'+P.g.icon(P.g.stations[i])+'<b>'+(j<n?'✓ ':j+1+' · ')+dish(i)+'</b></div>').join('')+'</div>';
    h+='<small class="note124">可以提早備餐。見到「親送」，拖餐點去客枱綠圈。樓面會留 4 秒。</small>';
    if(!a){
     h+=yes('runArc:'+menu[0],'開始 · 先做'+dish(menu[0]));
     if(menu.length===2)h+=tap('runArc:6','開始 · 燒味飯 → 奶茶 → 燒味飯','outline121')
    }
   }else h+='<p>餐牌要有奶茶或燒味飯先可以接力。</p>';
   if(a&&list.some(i=>!menu.includes(i)))h+='<p class="warn121">請揀供應中嘅餐品。</p>'
  }else if(k===2){
   const score=(n,t)=>n>=t?'✓ '+n+' 枱':n+' / '+t+' 枱';
   const goal=M.goal(s),secs=a?a.limit:M.limit(P,2);
   h+='<div class="race126"><div>準時齊餐<b>'+score(a?.hits||0,goal)+'</b></div><div>加急兼準時<b>'+score(a?.rescued||0,M.needCalls(s))+'</b></div></div>';
   if(!a&&!won)h+='<small class="note124">第一次只需加急成功 1 枱，第二粒星起要 2 枱。</small>';
   h+='<p>3 分鐘內接 8 枱新客。剩 5 秒餐單會變橙色，撳一下，廚房同樓面就會優先趕嗰枱。街坊宴另計。</p>';
   h+='<div class="service126">'+Array.from({length:8},(_,i)=>{
    const t=a?.tickets[i],sec=t?Math.max(0,Math.ceil(t.end-a.t)):0;
    return '<span class="'+(!t?'':t.result===1?'ok':t.result===2?'lost':t.call?'call':sec<=5?'warn':'live')+'">'+(!t?'·':t.result===1?(t.call?'★':'✓'):t.result===2?'×':sec)+'</span>'
   }).join('')+'</div>';
   h+=rail('剩餘加急',3-(a?.calls||0)+' 次')+'<small class="note124">每枱 '+secs+' 秒，大單加時最多 3 秒。加急嗰枱煮餐同行路快 42%。星號代表加急成功。</small>';
   if(!a)h+=yes('runArc:2',P.team().length?'開始 · 接待 8 枱':'請一位廚師先可以開始',!P.team().length)
  }else{
   const z=P.tree100(),[net,manager]=P.g.world().preview124(),rate=z.bank?Math.min(z.credit/z.bank,MK100.extra[Paths270.channel(z,1,0)]):0;
   h+='<p>可以分幾次離線。每交一批就收一次獎金，提早返嚟會保留進度。</p>';
   h+='<div class="ledger126">'+M.ends.map((end,i)=>{
    const start=i?M.ends[i-1]:0,mins=(end-start)/60,n=Math.min(end-start,Math.max(0,(a?.t||0)-start));
    const rest=end-start-n,done=i<(a?.hits||0);
    const est=(a?.hits===i?a.due/100:0)+Math.max(0,net)*rate*rest/60*M.cuts[i]*(manager?1.4:1);
    return '<div><b>'+['朝早茶會','午市飯盒','夜更到會'][i]+'</b><span>'+(done?'✓ 已交':Math.floor(n/60)+' / '+mins+' 分')+'</span><em>'+(done?'已入帳':net>0&&rate&&z.bank>=end-(a?.t||0)?'約 +'+money(est):'額外收入 +'+Math.round(M.cuts[i]*100)+'%')+'</em></div>'
   }).join('')+'</div>';
   h+=rail('可用離線額度',Math.floor(z.bank/60)+' 分鐘');
   if(a)h+=rail('長約累計獎金',money(a.reward/100));
   h+='<small class="note124">每次離線至少 1 分鐘。只計有額度同有盈利嘅時間，開舖可以再儲。三批分別加離線額外收入嘅 9%、12%、15%，未扣還款。</small>';
   if(!a)h+=yes('runArc:1',net>0?'接長約 · 合共 100 分鐘':'代管有盈利先可以接約',net<=0);
  }
  if(a)h+=yes('resume',k===1?'返餐廳 · 下次離線繼續':'繼續營業')+tap('quitArc:'+k,k===1?'取消長約':'提早結束','text121');
  if(r&&!a&&root)h+='<div class="slip124">'+rail(r.ok?'上次完成':'上次未完成',k===2?'準時 '+r.hits+' 枱 · 加急 '+r.rescued+' 枱':k===1?r.hits+' 批 · '+money(r.reward/100):r.hits+'/3 份 · '+clock(r.time))+'</div>';
  if(k===2&&r&&!r.ok&&!a&&root&&r.tables!=null){
   const gap=r.tables<8&&r.time>=180?'未接夠 8 枱':M.missed(s,r);
   if(gap)h+='<small class="note124">'+gap+'</small>'
  }
  if(root)h+=mark(k);
  for(const i of [0,2,1])if((!root||i!==k)&&d?.wins[i])h+=mark(i);
  h+='<small class="note124">每完成一次，招牌多一粒星，最多三星。只改旺角外觀，唔會加價。</small>';
  return h+back
 }

 function panel(P,btn,page,pane){
  const z=P.tree100(),v=z.v,{points,free}=P.info100();
  const act=pane?.act||(first(P)?'start':'tree'),i=pane?.i;
  const tap=(k,t,cl='outline121',off=false)=>btn('path121:'+k,t,off,cl);
  const back=tap('tree','返回天賦','text121');
  const gold=(k,t,off=false)=>tap(k,t,'sun121',off);
  const head=(s,tag)=>'<div class="cap121"><b>'+s+'</b><small>'+tag+'</small></div>';
  if((act==='arc'||act==='quitArc')&&[0,1,2].includes(i))return wrap(studio126(P,i,act,tap,back));
  if((act==='master'||act==='end')&&[0,1,2].includes(i))return wrap(master124(P,i,act,tap,back));
  if(page==='reset70')return wrap(head('退回全部技能點？','共 '+points+' 點')+confirm124(P,[0,0,0])+'<p>清空三條線，保留收藏同已儲離線額度。爆發會結束，分市備料會關閉。</p>'+btn('reset70','確認退回',false, 'sun121')+back);
  const owner=P.g.world().owner110,m=z.grid270,spent=Paths270.units,priceOf=Paths270.cost;
  const nums=(map,k)=>{
   const val=Paths270.tiers(map),rank=j=>Paths270.channel({grid270:map,v:val},k,j);
   if(k===0)return ['同款最多 '+MK100.handLimit(rank(0))+' 份','手作 +'+MK100.handCook[rank(1)]+'%','親送 +'+MK100.handServe[rank(2)]+'%'];
   if(k===1)return ['代管率最高 '+pct(.02+MK100.extra[rank(0)]),'最多 '+MK100.capHours[rank(1)]+' 小時','每分鐘儲 '+MK100.refills[rank(2)]+' 分鐘'];
   return ['廚師速度 +'+pct(10/MK100.cook({cycleSec:10},10,rank(0),true)-1),'樓面步速 +'+pct(MK100.walk(0,0,0,rank(1))/3.1-1),'全員培養費 −'+pct(MK100.wageCut[rank(2)])+' · 研發食材 −'+pct(MK100.foodCut[rank(2)])]
  };
  const rows=[['一鍋多份','手作賞','飛快送餐','廚神爆發'],['代管分紅','延長營業','加快儲時','通宵合約'],['廚房分工','樓面快步','精打細算','分市備料']];
  const intros=['親自煮同送，手作達兩星可一次整多份。','請齊人再離開，照樣有收入。','提升員工效率，逐步加開當值名額。','手作、員工同代管一齊升。'];
  const overview=map=>[0,2,1].map(k=>titles[k].slice(0,2)+' '+spent(map[k])).join('　');
  const card=(k,action,top,sub,tag)=>tap(action,icon(k)+'<span><b>'+top+'</b><small>'+sub+'</small></span><em>'+tag+'</em>','card121');
  const branch=k=>tap('branch270:'+k,'返回'+titles[k],'text121');
  const pack=k=>Paths270.preset(owner,keys[k]);
  const intro=act==='start'||act==='suggest';
  if(intro){
   let h=head('想點打理間舖？',points+' 點')+'<p>揀一個方向睇效果。確認先配點，隨時免費重配。</p>';
   for(const k of (points<10?[0,2,1]:[0,2,1,3]))h+=card(k,'preset270:'+k,labels[k],intros[k],'預覽 ›');
   return wrap(h+back+(act==='start'?tap('later','遲啲先揀','text121'):''))
  }
  if(act==='slots'||act==='write'){
   let h=head('我嘅配搭','共 3 格');
   if(act==='write')return wrap(h+'<p>用 '+overview(m)+' 取代收藏 '+(i+1)+'？</p>'+gold('writeOK:'+i,'確認更新')+tap('slots','取消'));
   z.slots270.forEach((s,j)=>{h+='<div class="sl121"><b>收藏 '+(j+1)+'</b>　'+(s?overview(s):'未使用')+'<div class="split">'+tap('write:'+j,s?'更新':'儲存')+tap('load270:'+j,'預覽套用','outline121',!s)+'</div></div>'});
   return wrap(h+back)
  }
  if(act==='preset270'||act==='load270'||act==='node270'){
   const node=act==='node270',k=Math.floor(i/4),j=i%4;
   const a=node?Paths270.inc(m,k,j):act==='load270'?z.slots270[i]:pack(i);
   if(!a)return wrap(head('請再揀一次','')+back);
   const to=Paths270.tiers(a),left=points-priceOf(a),same=JSON.stringify(a)===JSON.stringify(m);
   let h=head(node?rows[k][j]:act==='load270'?'收藏 '+(i+1):titles[i],node?'用 '+(free-left)+' 點':'預覽重配');
   for(const p of [0,2,1]){
    if(JSON.stringify(a[p])===JSON.stringify(m[p]))continue;
    const x=nums(m,p),y=nums(a,p);
    h+='<section class="diff270"><b>'+titles[p]+'　'+spent(m[p])+' → '+spent(a[p])+' 點</b>';
    x.forEach((v,j)=>{if(v!==y[j])h+='<div>'+v+' → <strong>'+y[j]+'</strong></div>'});
    if(v[p]<3&&to[p]>=3)h+='<div>解鎖 '+MK124.names[p]+'</div>';
    if(v[p]<5&&to[p]===5)h+='<div>精通 · '+rows[p][3]+'</div>';
    h+='</section>'
   }
   h+=confirm124(P,to);
   const invalid=!Paths270.accepts(owner,a);
   return wrap(h+gold('apply'+act+':'+i,same?'已套用':left<0?'仲差 '+(-left)+' 點':invalid?'Lv.105 同 5 區一星先可精通':(node?'確認學習':'確認重配')+' · 餘 '+left+' 點',invalid||same)+(node?branch(k):back))
  }
  if(act==='branch270'&&[0,1,2].includes(i)){
   const r=m[i],x=nums(m,i);
   let h=head(titles[i]+' · '+spent(r)+' / 100','可用 '+free+' 點')+'<p>'+intros[i]+'</p>';
   for(let j=0;j<4;j++){
    const a=Paths270.inc(m,i,j),n=r[j],fee=[5,10,15][n];
    const sub=j===3?(r[3]?'已精通':!a?'上面三項升滿先開放':!Paths270.master(owner,i)?'需要 Lv.105 同 5 區一星':'解鎖專屬玩法'):x[j];
    h+=tap('node270:'+(4*i+j),'<span><b>'+rows[i][j]+(j===3?'':'　'+n+' / 3')+'</b><small>'+sub+'</small></span><em>'+(a?(j===3?10:fee)+' 點 ›':j===3&&!n?'未開放':'已滿')+'</em>','card121 node270',!a)
   }
   if(i===2){const c=P.limits();h+='<p>旺角當值上限　廚師 '+c.cooks+' 位 · 樓面 '+c.floor+' 位</p><p>烘焙最多同煮 3 份，其他區最多 2 份。人手夠就唔使請滿。</p>'}
   if(i===1){const t=offline122(P,v[1]);h+='<p>依家離開，最多計 '+t.clock+'，平均按代管淨額嘅 '+t.rate+' 結算。</p><p>基本每開舖 1 分鐘儲 12 分鐘，受小費罌時限同集團上限限制。基本同技能時間取較長嗰個，唔相加。轉派唔會令舊額度升值。</p>'}
   if(i===0&&v[0]>=3)h+=tap('try:0','試一拖兩份 · 同枱留餐 3 秒','practice122');
   h+='<p>呢派累計 25 點解鎖「'+MK124.names[i]+'」，100 點精通。三項可以分開升，逐級用 5、10、15 點。精通再用 10 點。</p>';
   return wrap(h+back)
  }
  let h=head('老闆技能','可用 '+free+' / '+points+' 點')+Career260.road(owner,v);
  h+='<div class="split">'+tap('suggest','一鍵配搭')+tap('slots','我嘅收藏')+'</div>';
  for(const k of [0,2,1]){
   const cap=P.limits(),desc=k===2?'廚師 '+cap.cooks+' 位 · 樓面 '+cap.floor+' 位':nums(m,k).slice(0,2).join(' · ');
   h+=card(k,'branch270:'+k,titles[k]+'　'+spent(m[k])+' / 100',desc,v[k]===5?'精通 ›':'配點 ›')
  }
  if(v[0]===5)h+=btn('fire100',z.fire>0?'爆發中 · '+Math.ceil(z.fire)+' 秒':z.cool>0?'冷卻 '+Math.ceil(z.cool)+' 秒':'開爆發 · 30 秒放寬判定 15%',z.cool>0,'sun121');
  if(v[2]===5)h+=btn('plan100','分市備料 · '+(z.auto?'已開啟':'已關閉'),false,'outline121');
  h+=shopCard126(P,tap)+badges124(P,tap);
  return wrap(h+tap('income','睇我賺多咗幾多 ›','text121')+btn('sheet70:reset70','免費退回已用點數',points===free,'text121'))
 }

 return {ready,first,keys,target,panel,figures,earn,offline122,shopCard126}
})();

function bossSheet70(P,btn,page,certId=-1,pane=null){
 const panel=paper72(P,btn);
 const {g}=P, {team:T,stations:all,money,icon,hands:H}=g;
 const list=all.filter(s=>s.unlocked),ready=Paths121.ready(P),cap=P.limits();
 const tab=page==='reset70'?'skills70':page;
 const names=[['owner66','頂更'],['roster70','人手'],['gear70','設備'],['skills70','天賦'+(ready?'·'+ready:'')],['book72','手藝']];
 const pick=P.data().pick;
 const nav='<nav class="nav70">'+names.map(([id,t])=>btn('sheet70:'+id,t,false,tab===id?'picked':'')).join('')+'</nav>';
 const info=(title,sub,side)=>'<div class="info70"><div><b>'+title+'</b><small>'+sub+'</small></div>'+side+'</div>';
 let body='';
 if(page==='owner66'){
  const {post,floor,cooked,sent,saved}=H.state();
  const part=post>=0?all[post]:null;
  const fast126=Paths121.shopCard126(P,(key,txt,cls)=>btn('special126:'+key.split(':')[1],txt,false,cls));
  body=(fast126?'<div class="skills121">'+fast126+'</div>':'')+P.cup73.link(btn)+P.market74.link(btn)+info('老闆頂更','隨時接手一張單，員工繼續做其他餐。','<b>'+cooked+' 煮 · '+sent+' 送</b>')+
  '<h4>廚房 · 揀想親手做嘅餐</h4><div class="dishes70">'+list.map(s=>btn('owner66:'+s.idx,icon(s)+'<span>'+s.name+'<small>'+(P.count(s)?'未完成 '+P.count(s)+' 份':'等單中')+'</small></span>',false,post===s.idx?'picked':'')).join('')+'</div>'+
  '<p>'+(part?part.idx===0?'有單撳「親手沖茶」，拉茶、落奶、斟茶。':part.idx===6?'有單撳「斬料」，斬、裝、擺、淋。':'有單按住做餐，入綠色放手。':'有單就可以沖奶茶、斬燒味。撳等煮嘅餐品可幫手開工。')+
  '手作達標按餐牌原價 +'+MK100.bonus793(P.tree100()?.art790?.p?.[0]||0)+'%。</p>'+
  (part?btn('owner66:-1','取消指定餐品',false,'plain70'):'')+
  '<h4>樓面 · 拖成品去客人張單</h4><div class="split">'+btn('owner66:stay','交畀樓面',!g.staffed(),!floor?'picked':'')+btn('owner66:floor','自己送餐',false,floor?'picked':'')+'</div>'+
  '<p>親手送餐按原價 +'+MK100.bonus793(P.tree100()?.art790?.p?.[0]||0,true)+'%'+(P.skill(1)>=2?'，同一張單可一拖兩份':'')+'。'+(!g.staffed()?'未有樓面，返全店拖餐去客枱。':floor?'預留下一份 3 秒，冇拖就交返樓面。':'撳「留餐自送」，下一碟會留 3 秒。')+'</p>'+
  mkCost71.note(P)+'<div class="split">'+btn('owner66:auto','全自動',!g.staffed()||!P.team().length)+btn('owner66:go',post>=0||floor?'開工 ›':'返回餐廳',false,'picked')+'</div>'
 }else if(page==='book72'){body=panel.album(certId)
 }else if(page==='roster70'){
  const active=P.team(),bench=T.data().people.filter(p=>!p.post);
  body=info('全店共用廚房','廚師會按等候時間、積單、專長同路程轉檔。','<b>'+active.length+' / '+cap.cooks+' 位</b>')+
   '<p>首次買斷 · 後備免費召回<br>下一個廚師位 · '+cap.kitchenHint+'</p>';
  const row=(p,on)=>{
   const s=P.here(p),c=T.cats[p.id],n=s?g.jobs().filter(j=>j.station===s&&j.snap?.cat===p.id&&j.snap.crew70==='staff'&&!j.snap.cooked).length:0;
   const sub=on?(g.off490?.(p.id)?'本市休班':s?'煮緊 '+s.name+(n>1?' ×'+n:''):'等單中')+' · 優先 '+all.find(t=>t.id===p.post).name:'後備 · 免費召回';
   const locked=!on&&(!P.room()||active.length===list.length);
   return '<div class="entry70">'+(s?icon(s):'<i>'+c.name.slice(0,1)+'</i>')+'<div><b><span class="rank71 r'+p.stars71+'">★ '+p.stars71+'</span> '+c.name+' Lv.'+T.level(p)+'</b><small>'+sub+'</small></div>'+btn('duty70:'+p.id+':'+(+on),on?'休班':locked?'已滿':'上班',locked,on?'plain70':'picked')+'</div>'
  };
  body+=panel.top()+active.map(p=>row(p,true)).join('')+
    (!active.length?'<p>未有廚師當值。請人之前，撳餐品快煮或者揀手作。</p>':'')+
    (bench.length?'<details><summary>後備 · '+bench.length+' 位</summary>'+bench.map(p=>row(p,false)).join('')+'</details>':'')+
    btn('desk70:chefs','員工 · 請人同晉升 ›',false,'cta70')+
    info('樓面 '+g.servers()+' 人','當值 '+g.staffed()+' / '+cap.floor+(g.spare()?' · 後備 '+g.spare():'')+'<br>下一個位 · '+cap.floorHint,btn('desk70:floor','請人 ›'))+
    (g.lock490?.()?'<p>本市有樓面人數上限。更改手動更表前，請先將本市設為全員。</p>':g.paid()?'<div class="split">'+btn('front70:'+(g.staffed()-1),'休班一位',!g.staffed())+btn('front70:'+(g.staffed()+1),'上班一位',!g.spare()||g.staffed()>=cap.floor)+'</div>':'')+
    '<h4>急單優先</h4><p>揀一檔優先支援。等滿 13 秒，一律先做最舊嗰單。</p><div class="dishes70">'+
    btn('favor70:-1','全自動',false,pick===-1?'picked':'')+list.filter(s=>g.world().onSale(s)).map(s=>btn('favor70:'+s.idx,icon(s)+s.name,false,pick===s.idx?'picked':'')).join('')+'</div>'
 }else if(page==='gear70'){
  body=info('設備保養','同區共用設備等級，每款餐品按供應份數獨立保養。','<b>'+list.length+' 款</b>')+
   '<details class="rules72"><summary>已包自動保養 · 點樣慳一半？</summary><p>首 200 份免收。之後每份按餐牌原價收 1%／1.5%／2%（設備一至三級），埋單先扣。每用 80 份自動換件，唔使停爐。</p><p>用滿 40 份可自己保養，8 秒內開嘅新批次需時多 35%，之後 80 份保養費半價。適合喺轉市做。</p></details>'+panel.maintenance();
  for(const s of list){
   const zone=window.MK733?.cards?.().find(z=>z.ids.includes(s.idx));
   body+='<article class="oven70"><div class="entry70">'+icon(s)+'<div><b>'+s.name+'</b><small>'+(zone?.name||P.machine(s))+' · Lv.'+s.equip+'</small></div></div>'+panel.gear(s)+'</article>'
  }
 }else{
  body=Paths121.panel(P,btn,page,pane)
 }
 return '<div class="boss70">'+nav+body+(page==='owner66'||page==='reset70'||(page==='skills70'&&(pane||Paths121.first(P)))?'':btn('exit','返回餐廳',false,'prime'))+'</div>'
}
function staffLink70(P){
 const d=P.desk(),n=Paths121.ready(P);
 return '<div class="bossLink70"><div><b>旺角 · 全店共用人手</b><span>廚師 '+d.count+'/'+d.cap+' · 當值樓面 '+P.g.staffed()+'/'+P.floorCap()+'</span></div>'+
 [['roster70','調更'],['gear70','廚房設備'],['skills70','天賦'+(n?' · '+n:'')]].map(([k,t])=>'<button data-upaction="'+k+'">'+t+' ›</button>').join('')+'</div>'
}

// HK diner ingredient bands. Only the portion of the menu price above $32
// uses the premium factor. No premium is charged against variable tips.
const mkCost71=(()=>{
 const cents=x=>Math.round((x+1e-9)*100)/100;
 const part=price=>price>32?Math.min(.45,.52*(1-32/price))+.16*Math.max(0,1-280/price):0;
 function mix(menu,rate,price,bulk71){
  let total=0,extra=0;
  for(const dish of menu){
   const w=dish.price*Math.sqrt(dish.price);
   extra+=w*part(dish.price); total+=w;
  }
  return {food:rate+(total?extra/total/price*(bulk71?.88:1):0),base71:rate,bulk71}
 }
 function cost(terms,menu){return (terms.base71||0)+part(menu)/terms.price*(terms.bulk71?.88:1)}
 function line71(terms,item,calc,amount){
  if(!Number.isFinite(terms?.base71))return null;
  // Normal price, combo, seating and quality are taxable. Extra tips and
  // manual bonuses never cost additional raw ingredients.
  const basis=calc?.total>0?cents(amount*(calc.total-calc.tipAmt)/calc.total):amount;
  return {food:cents(basis*cost(terms,item.price)),bonus:terms.host71===true?cents(basis*(terms.lead72?.30:.25)):0}
 }
 function check(t){
  return t?.base71==null||Number.isFinite(t.base71)&&t.base71>=.025&&t.base71<.26&&t.base71<=t.food+1e-6
 }
 function wait(s){return Number.isFinite(s?.rest71)?Math.max(0,Math.min(15,s.rest71)):0}
 function step(s,dt){if(s.rest71)s.rest71=Math.max(0,wait(s)-dt)}
 function mark(P,j){
  if(!P?.enabled()||P.sold()<200||!j?.cust?.terms||!Number.isFinite(j.cust.terms.base71)||j.cust.terms.host71)return false;
  const shop=P.g.world().here522();if(wait(shop)>1e-6)return false;
  j.cust.terms.host71=true;j.cust.terms.lead72=P.shift.perk()===2;shop.rest71=15-P.cup73.buff(2);P.g.cheer71(j);return true
 }
 function hint(P){
  if(P.sold()<200)return '';
  const n=wait(P.g.world().here522());
  return n>0?'全枱小費 · '+Math.ceil(n)+' 秒':'幫手賺全枱小費 +'+(P.shift.perk()===2?30:25)+'%'
 }
 function note(P){
  const n=200-P.sold();
  return '<div class="tip71"><b>'+(n>0?'再送 '+n+' 份解鎖全枱小費':hint(P))+'</b><small>親手送餐、手作達標、撳金色秒數或同一份連撳 3 次，成張單餐費多 '+(P.shift.perk()===2?30:25)+'% 小費。每 '+(15-P.cup73.buff(2))+' 秒一次，每枱單最多一次。</small></div>'
 }
 return {mix,cost,line71,check,wait,step,mark,hint,note}
})();

// v0.61 keeps the equipment ledger and team awards in their original save slot.
// Old rest queues and temporary rush clocks are dropped on load. Jobs keep their
// quoted progress and cost. No fee, reassignment or catch-up reward is applied.
function createShift72(g,enabled,sold,skill,cup73){
 const T=g.team,shop=()=>g.world().here522(),gate=200,period=80;
 const cap=(v,max)=>Number.isFinite(v)?Math.min(max,Math.max(0,v)):0;
 let source,mem;
 function data(){
  const s=shop();if(mem&&s.shift72===mem&&source===s)return mem;
  const a=s.shift72||{},x={tools:{},badges:[],lead:-1,won:[],pause:a.pause===true,scheduled:a.scheduled!==false};
  for(const t of g.stations){
   const z=a.tools?.[t.idx];
   if(z)x.tools[t.idx]={count:Math.floor(cap(z.count,period-1)),saving:Math.floor(cap(z.saving,period)),tune:cap(z.tune,8)}
  }
  if(Array.isArray(a.badges))x.badges=[...new Set(a.badges.filter(i=>Number.isInteger(i)&&T.person(i)))];
  if(x.badges.includes(a.lead))x.lead=a.lead;
  if(Array.isArray(a.won))x.won=[...new Set(a.won.filter(n=>Number.isInteger(n)&&n>=0&&n<awards.length))];
  source=s;return mem=s.shift72=x
 }
 const active=()=>enabled()&&sold()>=gate;
 const tool=s=>data().tools[s.idx]??={count:0,saving:0,tune:0};
 const badge=p=>T.cats[p.id].skill%3;
 const titles=['帶隊','慳料','招呼'];
 const effects=['當值廚師煮食、樓面步速 +2%','保養費減 30%','全枱小費由 25% 升到 30%'];
 function captain(){
  const d=data(),p=d.lead<0?null:T.person(d.lead);
  return p&&p.post&&p.site===0&&!g.leaving490?.(p.id)?p:null
 }
 const perk=()=>{const p=captain();return p?badge(p):-1};
 const leader=p=>p?.site===0&&p.post&&p.xp>=180&&p.rank>=2&&p.ability71>=1;
 const charge=18000;
 const book=()=>{
  const list=Array.from({length:12},(_,i)=>({id:i,lv:0,count:0}));
  for(const p of T.data().people){
   const row=list[T.cats[p.id].skill];
   if(!row)continue;
   row.count++;
   if(!row.p||p.ability71+1>row.lv||p.ability71+1===row.lv&&p.xp>row.p.xp){row.lv=p.ability71+1;row.p=p}
  }
  return list
 };
 const awards=[[1,3,1],[1,6,2],[2,6,3],[1,12,4],[3,9,6],[4,12,10]];
 const progress=(a,rows)=>rows.filter(r=>r.lv>=a[0]).length;
 // Preserve paid investments that previously reduced fatigue.
 const leadRate=()=>perk()===0?1.02:1;
 function tick(dt){
  if(!active())return;
  const d=data(),pause=mkDay67.at(shop(),0).rest;
  for(const t of Object.values(d.tools))t.tune=Math.max(0,t.tune-dt);
  if(pause&&!d.pause&&d.scheduled&&skill(2)>=2)for(const s of ready())service(s);
  d.pause=pause
 }
 function time(s,p){
  if(!active())return 1;
  return (tool(s).tune>0?1.35:1)/(p?leadRate():1)
 }
 function run(w,dt){
  if(!active()||w.idx<g.servers()-g.staffed())return dt;
  return dt*leadRate()*(1+cup73.buff(w.tray?.visible?1:3)/100)
 }
 // Charge on paid servings only. One immutable quote per plate survives a relay, drag or save.
 function rate(s,managed=false){
  if(!s.equip||!active())return 0;
  return (.005+.005*s.equip)*(perk()===1?.7:1)*(!managed&&tool(s).saving>0?.5:1)
 }
 function done(z,s){
  if(!s.equip||!active()||z.care72!=null)return;
  const t=tool(s);
  z.care72=rate(s);
  if(t.saving)t.saving--;
  t.count=(t.count+1)%period
 }
 function forecast(rows){
  if(!active())return 0;
  let cost=0,total=0;
  for(const s of rows){
   const weight=Math.sqrt(s.price);
   cost+=weight*s.price*rate(s,true);total+=weight
  }
  return total?cost/total:0
 }
 const ready=()=>g.stations.filter(s=>s.unlocked&&s.equip&&tool(s).count>=40&&!tool(s).tune);
 function service(s){
  const t=tool(s);t.count=0;t.saving=period;t.tune=8
 }
 function action(k,x,show){
  const d=data(),who=Number(x),p=T.person(who);
  const apply=(tab,allow,fn,msg)=>{
   const ok=allow&&g.world().do522(()=>{fn();g.changed()});
   return show(tab,ok?msg:'狀態有變，請再睇一次')
  };
  if(k==='schedule72')return apply('gear70',active()&&skill(2)>=2&&Number(d.scheduled)===who,()=>{d.scheduled=!d.scheduled},'轉市保養設定已更新');
  if(k==='together72'){
   const list=ready();return apply('gear70',active()&&list.length,()=>list.forEach(service),list.length+' 檔保養中 · 8 秒內新批次需時多 35%')
  }
  if(k==='tune72'){
   const s=g.stations[who],t=s&&tool(s);
   return apply('gear70',active()&&s?.unlocked&&s.equip&&t.count>=40&&!t.tune,()=>service(s),'保養中 · 8 秒內開嘅新批次需時多 35%')
  }
  if(k==='stamp72'){
   const a=awards[who],b=T.data();
   return apply('book72',a&&!d.won.includes(who)&&progress(a,book())>=a[1]&&b.tickets+a[2]<=99,()=>{d.won.push(who);b.tickets+=a[2]},'已領招聘換人券，可喺招聘頁使用')
  }
  if(k==='cert72')return show('book72','',who);
  if(k==='capt72'||k==='teach72'){
   const trained=d.badges.includes(who),buy=k==='teach72';
   const allow=active()&&sold()>=400&&leader(p)&&d.lead!==who&&(buy?!trained&&g.cash()>=charge:trained);
   return apply('book72',allow,()=>{if(buy){g.spend(charge);d.badges.push(who)}d.lead=who},'已委任 '+(p?T.cats[who].name:'')+' · 當值期間生效')
  }
  return show('book72')
 }
 return {ready,data,active,gate,time,run,tick,action,done,rate,forecast,tool,period,book,awards,progress,captain,leader,perk,badge,titles,effects,charge}
}
function careBill72(ticket){
 let total=0;
 for(const i of ticket?.billItems||[])if(Number.isFinite(i.care72)&&i.care72>0&&i.care72<=.03001&&Number.isFinite(i.price)&&i.price>0)total+=Math.round((i.price*i.care72+1e-9)*100);
 return total/100
}


function paper72(P,btn){
 const R=P.shift,{g}=P,{team:T,money}=g,d=R.data(),live=R.active(),sold=P.sold();
 const portrait=p=>T.portrait72?.(T.cats[p.id])||'';
 const progress=(level,name,accent='')=>'<span class="track72 '+accent+'" role="progressbar" aria-label="'+name+'" aria-valuenow="'+Math.round(level)+'" aria-valuemin="0" aria-valuemax="100"><i data-pct130="'+Math.round(level)+'"></i></span>';
 function top(){
  const on=live&&R.captain();
  return on?'<p>領班 '+T.cats[on.id].name+' · '+R.effects[R.perk()]+'</p>':''
 }
 function gear(s){
  if(!live)return '<small>送滿 200 份先計保養費</small>';
  const quote=n=>money(Math.round((s.price*R.rate({...s,equip:n})+1e-9)*100)/100);
  const next=s.equip<3?' → '+quote(s.equip+1):'';
  if(!s.equip)return '<small>保養費／份　$0'+next+'</small>';
  const t=R.tool(s),can=t.count>=40&&!t.tune,fee=quote(s.equip);
  return '<div class="repair72"><div><b>'+(t.tune?'調校中 · '+Math.ceil(t.tune)+' 秒':t.saving?'半價保養 · 餘 '+t.saving+' 份':'自動保養 · '+t.count+' / 80 份')+'</b><small>保養費／份　'+fee+next+(R.perk()===1?' · 已減 30%':'')+'</small>'+
   progress(100*t.count/R.period,'使用進度',can?'gold':'')+'</div>'+
   (can?btn('tune72:'+s.idx,'自己保養',false,'tea72'):'')+'</div>'
 }
 function maintenance(){
   if(!live)return '';
   const n=R.ready().length;
   return (n>1?btn('together72','一鍵保養 '+n+' 檔 · 8 秒內需時多 35%',false,'cta70'):'')+
    (P.skill(2)>=2?'<div class="power72"><div><b>轉市保養 · '+(d.scheduled?'已開':'已關')+'</b><small>轉市時自動保養用滿 40 份嘅設備</small></div>'+btn('schedule72:'+(+d.scheduled),d.scheduled?'關閉':'開啟',false,'tea72')+'</div>':'<p>老闆 Lv.48 開放轉市自動半價保養。</p>')
 }
 function album(request){
  const rows=R.book(),total=rows.filter(a=>a.p).length,who=T.person(request),lead=R.captain();
  const tip='<small>當值、後備同分店都計 · 每款取最高技能等級</small>';
  let html='<div class="cover72"><div><small>旺角總店　/　手藝與領班</small><strong>'+total+'<span> / 12 款手藝</span></strong></div><div class="seal72">喵記<br>名廚</div></div>';
  if(who&&R.leader(who)&&!d.badges.includes(who.id)&&sold>=400){
   return html+'<article class="confirm72">'+portrait(who)+'<b>委任 '+T.cats[who.id].name+' 做領班？</b><p>'+R.effects[R.badge(who)]+'。培訓費 '+money(R.charge)+'，學過可免費再任。一次只限一位當值領班。</p><div class="split">'+btn('sheet70:book72','取消')+btn('teach72:'+who.id,'培訓並上任',g.cash()<R.charge,'picked')+'</div></article>'
  }
  let next=false;
  const wins=R.awards.map(([level,num,count],i)=>{
   const n=R.progress(R.awards[i],rows),done=d.won.includes(i),max=T.data().tickets+count>99;
   if(done||n<num&&next)return '';
   if(n<num)next=true;
   return '<div class="reward72"><span>集齊 '+num+' 款 Lv.'+level+' 手藝<small>'+Math.min(n,num)+' / '+num+' · 換人券 × '+count+'</small></span>'+btn('stamp72:'+i,n<num?'收集中':max?'先用券':'領取',n<num||max,'tea72')+'</div>'
  }).join('');
  html+=wins||'<p>全套手藝獎勵已領取！</p>';
  html+='<h4>當值領班 · '+(lead?T.cats[lead.id].name:'未委任')+'</h4>';
  if(sold<400)html+='<p>旺角再送 '+(400-sold)+' 份開放領班。揀一位 Lv.10、做滿 180 份、技能 Lv.2 嘅廚師培訓。</p>';
  else {
   html+='<p>每位培訓 $18,000 · 免費換任。同一時間得一位，休班後加成暫停。</p>';
   const active=P.team();
   html+=active.map(p=>{
    const cert=d.badges.includes(p.id),is=lead===p,k=R.badge(p),can=R.leader(p),lack=g.cash()<R.charge;
    const gap=[p.rank<2?'要 Lv.10':'',p.xp<180?'欠 '+(180-p.xp)+' 份':'',!p.ability71?'技能要 Lv.2':''].filter(Boolean).join(' · ');
    return '<div class="cap72">'+portrait(p)+'<div><b>'+T.cats[p.id].name+' · '+R.titles[k]+'</b><small>'+R.effects[k]+'</small>'+(!can?'<small>'+gap+'</small>':'')+'</div>'+
     btn((cert?'capt72:':'cert72:')+p.id,is?'當值':cert?'上任':!can?'未達標':lack?'未夠錢':'培訓',is||!can||!cert&&lack,'tea72')+'</div>'
   }).join('')||'<p>先安排一位廚師當值。</p>'
  }
  html+='<h4>手藝印花</h4>'+tip+'<div class="album72">'+rows.map(r=>{
   const p=r.p,t=T.market71.label(r.id);
   return '<div class="stamp72 '+(!p?'empty':r.lv===4?'master':'')+'">'+(p?portrait(p):'<i>?</i>')+'<b>'+t+'</b><span>'+(p?'Lv.'+r.lv+' · '+T.cats[p.id].name:'未收集')+'</span></div>'
  }).join('')+'</div>';
  return html+btn('desk70:chefs','去廚師名單同招聘 ›',false,'cta70')
 }
 return {top,gear,maintenance,album}
}


// Mong Kok 60s neighbourhood cup. The clock follows the open store only.
// No separate order generator, currency or synthetic tickets.
function neighbourhood73(g,enabled,sold){
 const shop=()=>g.world().here522(),available=()=>enabled()&&g.world().unlocked110(8);
 const rounds=[
  ['早晨快線','煮好 1 分，4 秒內共 2 分','由落單起計。親手沖茶或斬料達 2 星，改計 6 分，唔限 4 秒。',14,136,'備料枱','同檔等煮至少 3 份，新批次廚師快 ',8,0],
  ['午市飛單','送到 1 分，2.4 秒內共 2 分','由煮好計到上枱。出餐口有餐就拖去客人張單。',24,144,'輕身托盤','當值樓面捧餐行快 ',7,4],
  ['茶記孖寶','同枱一杯飲品配一件茶點，每對 1 分','飲品配包、撻、甜品或多士。兩樣上齊先計，每件只配一次。',5,23,'熟客茶卡','全枱小費冷卻縮短 ',2,2],
  ['一家齊齊食','齊餐 1 分，9 秒內共 2 分','由落單計，最後一份上枱先計分。優先留意差一份嘅枱。',5,36,'輕便工作鞋','樓面空手步速 +',1,6]
 ];
 const cost=[24000,66000],name=['未得牌','銀牌','金牌'],cup=()=>mkDay67.at(shop(),0);
 const num=(n,max=9999)=>Number.isFinite(n)?Math.max(0,Math.min(n,max)):0;
 const int=(n,max)=>Math.floor(num(n,max));
 const medal=(i,v)=>+(v>=rounds[i][3]) + +(v>=rounds[i][4]);
 const target=(i,v)=>v<rounds[i][3]?rounds[i][3]:rounds[i][4];
 let current,cache;
 function data(){
  const s=shop();
  if(current===s&&cache&&cache===s.cup73)return cache;
  const a=s.cup73||{},i=cup().i;
  const scale=j=>a.v===2||j===2?1:2;
  const best=rounds.map((r,j)=>int(int(a.best?.[j])*scale(j)));
  const own=best.map((v,j)=>int(a.own?.[j],medal(j,v)));
  const x={v:2,best,own,market:i,run:null};
  const b=a.run;
  if(a.market===i&&b&&typeof b==='object'&&Number.isFinite(b.left)){
   x.run={score:int(b.score),extra:int(b.extra),miss:int(b.miss),left:num(b.left,60),hot:num(b.hot,12),used:!!b.used,old:int(b.old)};
   if(scale(i)===2){
    const r=x.run;
    r.score=int(r.score*2+r.miss);r.extra=int(r.extra*2);r.old=int(r.old*2);
    if(!r.left)best[i]=Math.max(best[i],r.score)
   }
   if(!x.run.used)x.run.hot=0;
  }
  current=s;return cache=s.cup73=x
 }
 function buff(i){return enabled()?(shop().cup73?data().own[i]*rounds[i][7]:0):0}
 function live(){return enabled()&&shop().cup73&&data().run?.left>0?data().run:null}
 const drink=i=>[0,1,9].includes(i),snack=i=>[2,3,8,10].includes(i);
 function reason(m){
  if(!available())return '老闆 Lv.8 開放';
  if(data().run)return '每市一次 · 下市再挑戰';
  if(m.rest||m.r.duration-m.age<60)return '等'+m.next.name+'再玩';
  if(m.i===2){
   const list=g.stations.filter(g.world().onSale);
   if(!list.some(s=>drink(s.idx))||!list.some(s=>snack(s.idx)))return '餐牌需要有飲品同茶點';
  }
  return ''
 }
 function begin(i){
  const m=cup();
  if(i!==m.i||reason(m))return false;
  return g.world().do522(()=>{const d=data();d.run={left:60,hot:0,used:false,score:0,extra:0,miss:0,old:d.best[i]}})
 }
 function fire(){
  const r=live();if(!r||r.used)return false;
  r.used=true;r.hot=Math.min(12,r.left);
  g.tell('雙倍計分 · '+Math.ceil(r.hot)+' 秒');return true
 }
 function step(dt){
  if(!shop().cup73)return;
  const d=data(),i=Math.min(3,Math.floor(shop().market67/360));
  if(d.market!==i){d.market=i;d.run=null;return}
  const r=d.run;if(!r||r.left<=0)return;
  r.hot=Math.max(0,r.hot-dt);r.left=Math.max(0,r.left-dt);
  if(r.left<1e-6){
   r.left=r.hot=0;const i=d.market;
   d.best[i]=Math.max(d.best[i],r.score);
   g.tell(rounds[i][0]+' · '+r.score+' 分 · '+result(i,r))
  }
 }
 function result(i,r){
  const k=medal(i,r.score);
  return k?name[k]+(k>medal(i,r.old)?'！解鎖'+rounds[i][5]:r.score>r.old?' · 新紀錄':''):'差 '+(rounds[i][3]-r.score)+' 分攞銀牌'
 }
 function score(r,ok,points=ok?2:1){
  if(!ok)r.miss++;
  r.score+=points;
  if(r.hot>1e-6){r.score+=points;r.extra+=points}
 }
 function ready(j){
  const r=live();if(r&&data().market===0&&j.table&&!j.cust?.ship&&!j.partial&&Number.isFinite(j.placed)){
   if(j.snap?.hand67&&j.snap.grade68>=2){score(r,true,6)}
   else score(r,j.readyAt-j.placed<=4.00001)
  }
 }
 function served(j,t){
  const r=live();if(!r||!j.table||j.cust?.ship)return;
  const i=data().market,c=j.cust;
  if(i===1)score(r,t-j.readyAt<=2.40001);
  if(i===2){
   const idx=j.station.idx;if(!drink(idx)&&!snack(idx))return;
   const diff=(c.billItems||[]).reduce((v,b)=>v+Number(drink(b.idx))-Number(snack(b.idx)),0);
   if(drink(idx)?diff<0:diff>0)score(r,true,1)
  }
  if(i===3&&c.servedCount+1===c.items.length)score(r,t-(c.start73??j.placed)<=9.00001)
 }
 function buy(i,lv){
  if(!available()||!Number.isInteger(i)||!rounds[i]||![0,1].includes(lv))return false;
  const d=data();if(d.own[i]!==lv||medal(i,d.best[i])<=lv||g.cash()<cost[lv])return false;
  return g.world().do522(()=>{g.spend(cost[lv]);d.own[i]++;g.changed()})
 }
 function pill(){
  if(!available())return '';
  const d=data(),r=d.run,i=d.market;
  if(!r)return '街坊盃 · 路線';
  if(!r.left)return '街坊盃 '+r.score+'分 · '+(r.score>=rounds[i][3]?name[medal(i,r.score)]:'賽果');
  return r.score+(r.score<rounds[i][4]?'/'+target(i,r.score):'分')+' · '+Math.ceil(r.left)+'秒'+(r.used?r.hot>1e-6?' ×2':'':' · 撳×2')
 }
 function note(){
  const r=live();if(!r)return '';
  return ['4 秒快煮／手作 2 星','2.4 秒送到','飲品配茶點','9 秒齊餐'][data().market]+(r.hot>1e-6?' · 雙倍 '+Math.ceil(r.hot)+' 秒':r.used?' · 加油！':' · 撳左上分數開雙倍')
 }
 const effect=(i,lv)=>rounds[i][6]+lv*rounds[i][7]+(i===2?' 秒':'%');
 const price=lv=>'$'+cost[lv].toLocaleString('en-US');
 function link(btn){
  if(!available())return '';
  const d=data(),r=d.run,i=d.market;
  return btn('cup73','<span>旺角街坊盃</span><b>'+(r?r.left?'仲有 '+Math.ceil(r.left)+' 秒':r.score+' 分 · 睇賽果':rounds[i][0])+' ›</b>',false,'link73')
 }
 function view(btn,confirm=-1){
  const d=data(),m=cup(),i=m.i,r=d.run,a=rounds[i],v=r?.score||0,block=reason(m);
  const line=(k,z)=>'<span class="'+(v>=z?'hit':'')+'">'+k+' '+z+' 分</span>';
  const pic=k=>g.icon(g.stations[rounds[k][8]]);
  const head='<div class="poster73 p'+i+'"><div class="cover73">'+pic(i)+'<div><small>旺角街坊盃　／　'+m.r.name+'</small><h3>'+a[0]+'</h3></div></div>';
  if(Number.isInteger(confirm)&&rounds[confirm]){
   const k=confirm,lv=d.own[k];if(lv<2&&medal(k,d.best[k])>lv)return '<div class="cup73"><div class="poster73 p'+k+'"><div class="cover73">'+pic(k)+'<h3>永久投資 · 旺角堂食</h3></div><b>'+mkDay67.rows[k].name+' · 最佳 '+d.best[k]+' 分</b></div><h3>'+rounds[k][5]+' Lv.'+(lv+1)+'</h3><p>'+effect(k,lv+1)+'。只限親自開住旺角店時生效。</p>'+btn('install73:'+k+':'+lv,'確認支付 '+price(lv),g.cash()<cost[lv],'prime')+btn('cup73','取消')+'</div>'
  }
  const msg=r?r.left?'餘下 '+Math.ceil(r.left)+' 秒':result(i,r):'每市一場 · 60 秒';
  const report=r?'<div class="score73"><strong>'+v+' 分</strong> '+msg+'</div><progress max="'+a[4]+'" value="'+v+'"></progress><small>基本分 '+(v-r.extra)+'　雙倍加分 '+r.extra+(i===2?'':'　超時 '+r.miss)+'</small>':'<small>'+msg+'　最佳 '+d.best[i]+' 分</small>';
  let h='<div class="cup73">'+head+'<b>'+a[1]+'</b><p>'+a[2]+'</p>'+report+'<div class="marks73">'+line('銀',a[3])+line('金',a[4])+'</div></div>';
  if(!r)h+=btn('start73:'+i,block||'開始挑戰 · 免費',!!block,'prime');
  else if(r.left)h+=btn('exit','繼續挑戰','', 'prime');
  if(r&&!r.left){
   const gap=a[4]-v;
   h+='<p>'+(gap>0&&v>=a[3]?'差 '+gap+' 分攞金牌。':'')+(r.used?'':'今場未用雙倍，試吓趁旺場開。')+'下市可以再挑戰。</p>'
  }else h+='<p>'+(r?.used?'已用雙倍計分。':'撳左上分數，12 秒內雙倍計分。每場一次。')+'失手唔扣錢，唔玩照常營業。</p>';
  h+='<h4>街坊盃投資　'+d.own.reduce((x,y)=>x+y,0)+' / 8</h4><small>銀牌可買首級 $24,000，金牌可再升級 $66,000。只喺旺角現場生效，可同時使用。</small>';
  return h+rounds.map((b,k)=>{
   const lv=d.own[k],best=d.best[k],rank=medal(k,best),locked=lv>=rank;
   const action=lv===2?'已滿級':locked?'要'+name[lv+1]:price(lv)+' ›';
   return '<article class="card73">'+pic(k)+'<div><small>'+mkDay67.rows[k].name+' · 最佳 '+best+' 分　'+name[rank]+'</small><b>'+b[5]+(lv?' Lv.'+lv:'')+'</b><span>'+(lv?effect(k,lv)+(lv===1?' → '+(b[7]*2)+(k===2?' 秒':'%'):''):effect(k,1)+' → '+(b[7]*2)+(k===2?' 秒':'%'))+'</span></div>'+btn('plan73:'+k,action,locked||g.cash()<cost[lv],'tea72')+'</article>'
  }).join('')+btn('back','經營路線')+btn('exit','返回餐廳',false,'prime')+'</div>'
 }
 return {step,available,data,live,ready,served,begin,fire,buy,pill,note,link,view,buff,rounds}
}

// Fresh extras are optional. Only matching new dine-in tickets reserve a kit.
// Quotes attach to the party rather than the cook or runner carrying a plate.
function provision74(g,enabled,sold,team){
 const A=g.stations,T=g.team,W=g.world,shop=()=>W().here522(),day=()=>mkDay67.at(shop(),0);
 const available=()=>enabled()&&sold()>=300;
 const kinds=['街坊餐','即製餐'],titles=['早晨','午市','茶點','晚市'];
 const base=[[2,4,3,10],[4,6,5,11],[3,2,8,10],[6,7,13,12]];
 const cups=[0,1,9],names=['濃茶膽','鮮磨豆','牛油','鮮蛋','上湯','滷水','蜜汁','焗汁','椰奶','紅豆','楓糖','沙嗲醬','鮮蝦','咖喱膽'];
 const posted=()=>shop().market74;
 const slot=m=>(m.i+Number(m.rest))%4;
 const num=n=>Number.isSafeInteger(n)&&n>=0;
 const signed=n=>(n<0?'−':n>0?'+':'')+g.money(Math.abs(n));
 const shift=()=>{const m=day(),z=posted();return {i:slot(m),m,n:((z?.day||0)+Number(m.i===3&&m.rest))%120}};
 const active=()=>enabled()?posted()?.now:null;
 const stocked=p=>p&&p.left>0&&[p.a,p.b].every(i=>W().onSale(A[i]));
 const matches=(p,s)=>T.match(p.id,s.id);
 function pair(a,b){
  const list=team();let best=null;
  for(const p of list)for(const q of list){
   if(p===q||!matches(p,A[a])||!matches(q,A[b]))continue;
   const x=T.cats[p.id],y=T.cats[q.id],extra=x.skill!==y.skill?6:3;
   if(!best||extra>best.extra)best={extra,text:x.name+'「'+T.market71.label(x.skill)+'」＋'+y.name+'「'+T.market71.label(y.skill)+'」'}
  }
  return best||{extra:0,text:'當值配搭 · '+mkFoodType(A[a])+'＋'+mkFoodType(A[b])}
 }
 function offers(){
  if(!available())return [];
  const {i,n}=shift(),on=k=>A[k]&&W().onSale(A[k]);
  const d=cups.filter(on),food=[...new Set([...base[i],...A.slice(0,14).map(t=>t.idx)])].filter(k=>!cups.includes(k)&&on(k));
  if(!d.length||!food.length)return [];
  return [0,1].map(k=>{
   const a=d[(n+i+k)%d.length],b=food[(n+k)%Math.min(food.length,4)],match=pair(a,b);
   const price=A[a].price+A[b].price;
   const lot=size=>Math.max(1,Math.round(price*(k?.26:.16)*size*(size===24?.85:1)));
   const plus=Math.max(1,Math.round(price*((k?48:26)+match.extra)/100)),late=k?Math.round(price*.07):plus;
   return {a,b,i,n,k,match,plus,late,lot}
  })
 }
 function key(o,size){return [o.n,o.i,o.k,o.a,o.b,size,o.lot(size),o.plus,o.late].join('-')}
 function okTime(m){return m.rest||m.r.duration-m.age>=30}
 function order(q){
  if(!available()||active()||!okTime(day()))return false;
  for(const o of offers())for(const size of [6,24])if(q===key(o,size)){
   const cost=o.lot(size);
   if(cost>g.cash())return false;
   return W().do522(()=>{
    const z=posted()||init(),{a,b,i,k,plus,late}=o;
    g.spend(cost);
    const h=shop(),ledger=W().netBook.open;
    h.activeFood=(h.activeFood||0)+cost;
    W().lab82.spend(h,'food',cost);ledger.food+=cost;ledger.lot74=(ledger.lot74||0)+cost;
    g.manual74();
    z.now={id:++z.seq,a,b,i,k,plus,late,cost,size,left:size,paid:0,quick:0,revenue:0,extra:o.match.extra,ad:false};
    g.changed()
   })
  }
  return false
 }
 function init(){
  const m=day();return shop().market74={day:0,seq:0,prior:null,now:null,phase:m.i*2+Number(m.rest)}
 }
 function tick(){
  if(!available())return;
  const z=posted()||init(),m=day(),phase=m.i*2+Number(m.rest);
  if(phase===z.phase)return;
  if(phase<z.phase)z.day=(z.day+1)%120;
  z.phase=phase;if(m.rest)z.draws={};
  const p=z.now;
  if(p&&p.i!==slot(m)){
   z.prior=p;z.now=null;
   g.tell(titles[p.i]+'特餐 · 接咗 '+(p.size-p.left)+' 份'+(p.left?' · 剩 '+p.left+' 份報耗':' · 沽清'))
  }
 }
 function advertise(id){
  const p=active();
  if(!p||id!==p.id||!stocked(p))return false;
  return W().do522(()=>{p.ad=!p.ad})
 }
 function reserve(c){
  if(!available())return;
  const z=posted()||init(),p=z.now;
  if(!c.ship&&!day().rest){
   const set=new Set(c.items.map(s=>s.idx));
   const draws=z.draws??={};
   for(const a of set)if(cups.includes(a))for(const b of set)if(!cups.includes(b)){
    const key=a*20+b;
    draws[key]=Math.min(9999,(draws[key]||0)+1)
   }
  }
  if(!stocked(p)||day().rest||c.terms?.set74||!c.terms||c.terms.f60||c.ship)return;
  const items=c.items,has=k=>items.includes(A[k]);
  if(!has(p.a)||!has(p.b)){
   if(!p.ad)return;
   const x=items.findIndex(s=>cups.includes(s.idx)),y=items.findIndex(s=>!cups.includes(s.idx));
   if(x<0||y<0||Math.random()>=.4||!g.world().lab82.fits(c,p.a,p.b,x,y))return;
   items[x]=A[p.a];items[y]=A[p.b];c.station=items[0]
  }
  p.left--;const {a,b,k,id,plus,late}=p;
  c.terms.set74={a,b,k,id,plus,late};
  if(!p.left)g.tell('今市特餐已訂晒 · 照常接普通單')
 }
 function deliver(j,t){
  const c=j.cust,r=c?.terms?.set74;
  if(!r||r.fast!=null||!j.table)return;
  const ix=j.station.idx;
  if(ix!==r.a&&ix!==r.b)return;
  if(!c.billItems?.some(x=>x.idx===(ix===r.a?r.b:r.a)))return;
  r.fast=t-(c.start73??j.placed)<=12.00001
 }
 function bill(c){
  const r=c.terms?.set74;
  if(!r||!enabled()||r.done||!c.billItems?.some(o=>o.idx===r.a)||!c.billItems.some(o=>o.idx===r.b))return 0;
  const z=posted(),p=[z?.now,z?.prior].find(o=>o?.id===r.id);
  const add=r.k&&!r.fast?r.late:r.plus;
  if(!num(add)||add>1e9)return 0;
  r.done=true;
  if(p){p.paid++;p.revenue+=add;if(r.fast)p.quick++}
  const l=W().netBook.open;l.add74=(l.add74||0)+add;
  return add
 }
 function detail(c){
  const r=c.terms?.set74;if(!r)return '';
  return '<p>今日特餐 · '+kinds[r.k]+'　'+A[r.a].name+' ＋ '+A[r.b].name+'<br>'+(r.k&&r.fast==null?'12 秒內配齊 +'+g.money(r.plus)+'，超時 +'+g.money(r.late):'埋單加收 '+g.money(r.k&&!r.fast?r.late:r.plus))+'</p>'
 }
 function label(c,t){
  const r=c.terms?.set74;
  if(!r||!r.k)return '';
  if(r.fast!=null)return r.fast?'準時':'逾時';
  const left=12-(t-(c.start73??t));
  return left>0?Math.ceil(left)+'秒':'逾時'
 }
 function title(){
  const p=active();return p?(p.left?'特餐剩 '+p.left:'特餐售罄'):'今日特餐'
 }
 function link(btn){
  if(!available())return '';
  const p=active(),{i}=shift();
  return btn('pantry74','<span>'+titles[i]+' · '+title()+'</span><b>'+(p?!p.left?'睇收支':p.ad?'推介中':'睇收支':'入貨')+' ›</b>',false,'fresh74')
 }
 function plate(p){return '<div class="pair74">'+g.icon(A[p.a])+g.icon(A[p.b])+'</div>'}
 const dishes=p=>A[p.a].name+' ＋ '+A[p.b].name;
 function view(btn,quote){
  const {m,i,n}=shift(),p=active(),old=posted()?.prior,clock=m.rest?m.next.name+'前 · 可以預訂':m.r.name+' · 餘 '+mkDay67.timer(m.left);
  const card=o=>'<div class="ticket74">'+plate(o)+'<div><small>'+kinds[o.k]+'　'+names[o.a]+'／'+names[o.b]+'</small><b>'+dishes(o)+'</b></div></div>';
  const draw=o=>m.rest?'下市先開始收單':'今市已有 '+(posted()?.draws?.[o.a*20+o.b]||0)+' 張單叫齊兩款';
  const rule=o=>o.k?'12 秒內上齊兩樣 +'+g.money(o.plus)+'，超時 +'+g.money(o.late):'配齊兩樣加收 '+g.money(o.plus)+'，不限時';
  const receipt=(o,past)=>'<div class="bill74"><b>'+titles[o.i]+kinds[o.k]+'　'+(past?'上批':'今批')+'</b><p>'+dishes(o)+'</p><div><span>已收 '+o.paid+' 份</span><span>未埋單 '+(o.size-o.left-o.paid)+'</span><span>'+(past?'報耗 ':'餘貨 ')+o.left+'</span></div>'+(o.k?'<small>準時 '+o.quick+' 份 · 超時 '+(o.paid-o.quick)+' 份</small>':'')+'<p>加收 '+g.money(o.revenue)+' − 入貨 '+g.money(o.cost)+'</p><b>特餐差額 '+signed(o.revenue-o.cost)+'</b><small>未扣租金同管家抽成，普通餐照常計。</small></div>';
  let h='<div class="freshView74"><div class="banner74"><small>旺角鮮貨檔　／　今日特餐</small><h3>'+clock+'</h3></div>';
  if(!p){
   const opts=offers(),f=g.scan74();
   if(f.n>=4&&!m.rest){
    const slow=f.k.avg+f.f.avg>=10;
    h+='<div class="pace74'+(slow?' caution':'')+'"><b>近 60 秒 · 平均每份 '+(f.k.avg+f.f.avg).toFixed(1)+' 秒上枱</b><br>廚房 '+f.k.avg.toFixed(1)+' 秒 ＋ 樓面 '+f.f.avg.toFixed(1)+' 秒'+(slow?'<br>即製餐要 12 秒齊兩樣，建議先試 6 份街坊餐。':'')+'</div>'
   }
   for(const o of opts)for(const size of [6,24])if(quote===key(o,size)){
    const cost=o.lot(size),need=Math.ceil(cost/o.plus);
    return h+card(o)+'<small>'+draw(o)+'</small><p>'+rule(o)+'</p><div class="bill74"><b>入 '+size+' 份 · '+g.money(cost)+'</b><p>賣出 '+need+' 份'+(o.k?'準時餐':'')+'可抵入貨費。全賣出'+(o.k?'兼準時':'')+'，差額最高 '+g.money(size*o.plus-cost)+'，未扣租同抽成。</p><b>一份都賣唔出會蝕 '+g.money(cost)+'</b></div><p>即扣貨款，今市只入一次。收市剩貨報耗，已接單會留貨。'+(m.rest?'下個市開餐先用。':'')+'</p>'+btn('buy74:'+quote,'確認入貨 · '+g.money(cost),g.cash()<cost,'prime')+btn('pantry74','再揀過')+'</div>'
   }
   h+='<p>每市揀一款，入 24 份八五折。即扣貨款，剩貨收市報耗。唔入貨照賣普通餐。</p>';
   if(!opts.length)h+='<p>餐牌要有一款飲品同一款食物先可以配餐。</p>';
   else if(!okTime(m))h+='<p>就嚟收市，轉市先再入貨。</p>';
   h+=opts.map(o=>'<section class="lot74">'+card(o)+'<small>'+draw(o)+'</small><b>'+rule(o)+'</b><small>'+o.match.text+(o.match.extra?' · 已計 +'+o.match.extra+'%':'')+'</small><div class="split">'+[6,24].map(size=>btn('quote74:'+key(o,size),size+' 份 · '+g.money(o.lot(size)),!okTime(m)||g.cash()<o.lot(size))).join('')+'</div></section>').join('');
   h+='<details><summary>廚師配搭同入貨價</summary><p>兩位當值廚師分別擅長餐中嘅飲品同食物，按兩款原價加 3%，技能唔同改為加 6%。入貨時鎖定，已包喺準時加價內。入 24 份有八五折。</p></details>'
  }else{
   h+=card(p)+'<b>'+rule(p)+'</b>'+receipt(p,false);
   if(p.left){
    if(!stocked(p))h+='<p>請揀供應中嘅餐品。</p>';
    else h+='<p>每張新單最多預留一份。推介後，其他有飲有食嘅單有四成機會轉叫特餐，可能令熱門餐品積單。</p>'+btn('ad74:'+p.id,p.ad?'停止推介':'向客人推介',false,p.ad?'picked':'')
   }
  }
  if(old)h+=receipt(old,true);
  return h+btn('exit','返回餐廳',false,'prime')+'</div>'
 }
 return {available,active,tick,offers,order,key,advertise,reserve,deliver,bill,detail,label,view,link,title}
}
function validateFresh74(s,i){
 const z=s.market74,integer=(n,max=1e12)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
 const valid=r=>r&&integer(r.id)&&r.id>0&&[0,1,9].includes(r.a)&&integer(r.b,13)&&![0,1,9].includes(r.b)&&
  integer(r.k,1)&&integer(r.plus,1e9)&&integer(r.late,r.plus)&&r.plus>0;
 if(z!=null){
  if(i||!integer(z.phase,7)||!integer(z.seq)||!integer(z.day,119)||z.draws!=null&&
    (typeof z.draws!=='object'||Object.entries(z.draws).some(([k,v])=>!integer(+k,193)||!integer(v,9999))))throw Error('Bad market');
  for(const p of [z.now,z.prior])if(p!=null&&(!valid(p)||!integer(p.i,3)||![6,24].includes(p.size)||!integer(p.left,p.size)||
    !integer(p.paid,p.size-p.left)||!integer(p.quick,p.paid)||!integer(p.cost)||!integer(p.revenue,p.paid*p.plus)||p.id>z.seq||typeof p.ad!=='boolean'))throw Error('Bad stock')
 }
 for(const c of s.scene){
  const r=c.terms?.set74;
  if(r&&(!z||!valid(r)||r.id>z.seq||!c.items?.includes(r.a)||!c.items.includes(r.b)||r.fast!=null&&typeof r.fast!=='boolean'))throw Error('Bad special')
 }
}

// The room is a read-only observer. Lifetimes use restaurant seconds, including pauses.
// Never put transient meshes in the shop's saved orders or in the walk grid.
function stage75({K,Se,D,I,J,W,Ve,Xe,ii,bi,ht,zn,Yn,ti,js,Si,view,release,rig}) {
 const {sin,cos,PI,min,max}=Math,clamp=t=>max(0,min(1,t)),ease=t=>t*t*(3-2*t),tau=PI*2;
 const jade=0x115347,ink=0x082f2c,brass=0xd69841,cream=0xffedbb,ivory=0xfff6dc,red=0xb83821,wood=0x773821;
 const still={cast:false},glaze={cast:false,metal:.17,rough:.29};
 function group(p,x=0,y=0,z=0){const m=new Se();m.position.set(x,y,z);p.add(m);return m}
 const layer=group(K),tmp=new D(),target=new D(),palette=new Map(),pools=new Map();
 layer.name='service75';
 function paint(id,w,h,draw,lit=false,alpha=false){
  if(!palette.has(id)){
   const map=bi(w,h,draw);
   palette.set(id,lit?new ti({map,roughness:.76}):new Yn({map,toneMapped:false,transparent:alpha,depthWrite:!alpha}))
  }
  return palette.get(id)
 }
 function panel(p,m,w,h,x,y,z,angle=-PI/2){
  const o=new ht(new zn(w,h),m);o.position.set(x,y,z);o.rotation.x=angle;o.receiveShadow=true;p.add(o);return o
 }
 function bar(p,w,h,d,x,y,z,c){return I(p,w,h,d,x,y,z,c,still)}
 function circ(c,x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
 function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
 function edge(c,x,y,w,h,col,l){c.lineWidth=l;c.strokeStyle=col;c.strokeRect(x,y,w,h)}
 function type(c,t,x,y,n,col,w){c.fillStyle=col;c.font='900 '+n+'px "PingFang HK","Microsoft JhengHei",sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillText(mkText300(t),x,y,w)}
 function oval(c,x,y,w,h,col,a=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fill()}
 function paw(c,x,y,r,col){
  oval(c,x,y+r*.23,r*.64,r*.49,col);
  for(let i=0;i<4;i++){const a=(i-1.5)*.74;oval(c,x+sin(a)*r*.84,y-cos(a)*r*.71,r*.21,r*.27,col,a*.47)}
 }
 function shade(g,x,y,z,w,h){
  const m=paint('occlusion',96,96,c=>{
   const a=c.createRadialGradient(48,48,3,48,48,48);
   a.addColorStop(0,'#3614087a');a.addColorStop(.48,'#36140848');a.addColorStop(1,'#36140800');rect(c,0,0,96,96,a)
  },false,true);
  return panel(g,m,w,h,x,y,z)
 }
 // Room-scale surface materials are owned by finish570.
 function print(c,b){
  const ink=b?'#8c2720':'#124c40',paper='#ffe6ac',dark='#572514';
  rect(c,0,0,500,400,ink);rect(c,10,10,480,380,paper);edge(c,21,21,458,358,ink,4);
  rect(c,31,33,438,84,ink);type(c,b?'即 焗 菠 蘿 油':'香 滑 奶 茶',250,78,57,paper,395);
  for(let i=0;i<24;i++){c.save();c.translate(250,241);c.rotate(i*PI/12);c.beginPath();c.moveTo(0,0);c.lineTo(-12,108);c.lineTo(12,108);c.fillStyle='#f3c87d';c.fill();c.restore()}
  oval(c,244,313,159,28,'#a65b32');oval(c,244,295,163,37,ink);oval(c,244,290,156,33,'#fffae5');
  if(b){
   oval(c,253,259,118,49,dark);oval(c,252,253,116,45,'#ca6516');
   rect(c,142,241,222,24,'#693018');rect(c,165,243,179,20,'#ffdf50');
   oval(c,250,221,121,55,dark);oval(c,250,216,118,55,'#ffad28');
   for(let j=-1;j<=1;j++)for(let k=-2;k<=2;k++){
    c.save();c.translate(250+40*k+j*7,214+27*j+.0018*(40*k)**2);c.rotate(.66);rect(c,-13,-13,26,26,'#ce6017');rect(c,-14,-15,24,24,'#ffe085');c.restore()
   }
  }else{
   oval(c,338,231,54,42,ink);oval(c,340,231,42,30,'#fffcf2');oval(c,340,231,29,20,paper);
   for(const [dx,col] of [[0,ink],[7,'#fffbdb']]){
    c.beginPath();c.moveTo(131+dx,200);c.lineTo(152+dx,274);c.quadraticCurveTo(226,339-dx*2,305-dx,274);c.lineTo(330-dx,200);c.fillStyle=col;c.fill()
   }
   oval(c,230,201,100,33,ink);oval(c,230,200,94,28,'#fff8db');oval(c,230,201,84,23,'#7a3512');oval(c,230,205,79,18,'#cc7527');
   oval(c,190,198,26,5,'#ffe0a6',-.07);paw(c,230,263,25,ink)
  }
  for(const i of [0,1]){circ(c,i?421:79,211,32,ink);type(c,i?'記':'喵',i?421:79,212,39,paper,49)}
  type(c,b?'PINEAPPLE   BUN':'HONG   KONG   MILK   TEA',250,356,21,ink,370)
 }
 function planter(g,x,z){
  shade(g,x,.079,z,1.7,1.14);
  Xe(g,[[.02,.07],[.25,.07],[.37,.67],[.39,.72],[.32,.73],[.02,.68]],x,0,z,0x93402d,still);
  for(const y of [.15,.51,.64])W(g,y<.2?.277:.37,.03,x,y,z,y===.51?cream:brass,still);
  W(g,.327,.04,x,.725,z,wood,still);
  for(let i=0;i<13;i++){
   const t=i*2.4,dx=sin(t),dz=cos(t),r=.14+i%4*.068;
   const m=J(g,.17,x+dx*r,.99+i%3*.17,z+dz*r,[0x206746,0x569541,0x1b5440,0x87af51][i%4],{sy:2.75,cast:false});
   m.scale.z=.077;m.rotation.order='YXZ';m.rotation.y=t;m.rotation.x=.38+(i%4)*.21
  }
 }
 let room,decor,drawer,slip,lamp,screen,tillAt=-100,bellAt=-100;
 // Working wall clock, order clip rail, milk tins and the enamel-faced till.
 function fixtures(g){
  const plum=0x912520;
  for(const side of [-1,1]){
   const x=side*2.17;
   bar(g,2.96,.076,.071,x,2.257,-8.63,wood);
   bar(g,2.98,.024,.026,x,2.26,-8.579,brass);
   for(const j of [-1,1])bar(g,.067,.176,.285,x+j*1.39,2.25,-8.772,brass)
  }
  for(let i=0;i<4;i++){
   const x=1.65+i*.345;
   const tone=[0xd53b1b,jade,0xcd371d,0x2a5f63][i];
   W(g,.146,.41,x,1.22,-8.44,ivory,still);
   for(const y of [1.065,1.34,1.42])W(g,.15,.046,x,y,-8.44,y===1.42?brass:tone,still);
   bar(g,.119,.12,.015,x,1.217,-8.29,tone)
  }
  for(const side of [-1,1]){
   const x=side*3.98;
   bar(g,.49,.13,.61,x,2.383,-8.51,wood);
   W(g,.032,.41,x,2.17,-8.293,brass,still);
   Xe(g,[[.02,0],[.262,.004],[.21,.13],[.071,.188],[.045,.229]],x,1.89,-8.29,jade,glaze);
   J(g,.144,x,1.88,-8.29,0xffca66,{sy:.67,emissive:0xffce68,ei:1,cast:false});
   Ve(g,.248,.02,x,1.9,-8.29,brass,{rx:PI/2,cast:false});
  }
  panel(g,paint('dial',256,256,c=>{
   const rim=c.createLinearGradient(0,0,36,256);
   for(const [t,k] of [[0,'#ffe298'],[.18,'#bf6b2a'],[.53,'#8c3d18'],[.81,'#5a2618'],[1,'#eeab59']])rim.addColorStop(t,k);
   circ(c,128,128,127,'#422016');circ(c,128,128,125,rim);circ(c,128,128,119,'#872819');
   circ(c,128,128,113,'#e07842');circ(c,128,128,110,'#ffda90');circ(c,128,128,107,'#814127');
   const face=c.createRadialGradient(116,109,32,128,128,108);
   face.addColorStop(0,'#fff7d5');face.addColorStop(.93,'#ffe5af');face.addColorStop(1,'#bf844c');circ(c,128,128,105,face);
   for(let i=0;i<60;i++){
    c.save();c.translate(128,128);c.rotate(i*PI/30);rect(c,i%5?-1:-2.5,-100,i%5?2:5,i%5?6:10,i%15?'#42352a':'#b02722');c.restore()
   }
   for(let i=1;i<=12;i++)type(c,i,128+sin(i*PI/6)*74,128-cos(i*PI/6)*74,i%3?25:31,i%3?'#312916':'#9b2c1d',42);
   type(c,'喵 記',128,89,18,'#8a3522',60);paw(c,128,168,13,'#c14d2c');
   oval(c,89,74,54,14,'#fffbe641',-.53);oval(c,60,55,33,4,'#fffbe662',-.63)
  },false,true),1.06,1.06,0,3.33,-8.61,-.21);
 }
 function shifts(v,t,quiet){
  if(v.theme||v.ship)return;
  const [h,m]=v.clock.split(':').map(Number);
  if(Number.isFinite(h+m)){
   const dial=borrow('minute',o=>bar(o,.039,.367,.024,0,.158,0,ink));
   const hour=borrow('hour',o=>{
    bar(o,.05,.285,.025,0,.103,0,wood);J(o,.048,0,0,0,red,still)
   });
   for(const o of [dial,hour]){
    o.position.set(0,3.33,back460(o===hour?-8.552:-8.582));o.rotation.x=-.21;
    o.rotation.z=-tau*(o===hour?(h+m/60)/12:m/60)
   }
  }
  let i=0;
  for(const g of v.guests){
   if(g.state==='enter'||g.state==='leave'||!g.bubble)continue;
   const bill=borrow('docket',o=>{
    bar(o,.32,.452,.015,0,-.192,0,ivory);bar(o,.127,.101,.036,0,0,.018,brass);
    for(let j=0;j<4;j++)bar(o,j%2?.151:.242,.026,.014,j%2?-.045:0,-.09-j*.086,.014,j?ink:red)
   });
   bill.position.set((i%2?1:-1)*(.935+Math.floor(i/2)*.473),2.246,back460(-8.548));
   bill.rotation.x=-.14+(quiet?0:.05*sin(t*2+i));bill.rotation.z=.075*sin(g.char.phase);
   if(++i===12)break
  }
 }
 // A returned place setting uses an empty porcelain dish until the staff clears it.
 function dirty(v,t,quiet){
  if(v.ship)return;
  for(const table of v.tables)for(const a of table.book||[]){
   if(a.state!=='dirty'||!a.dirty||a.places[0].t!==table)continue;
   const w=v.staff.find(k=>k.state==='clearing'&&k.task?.table===a);
   const progress=w&&!quiet?ease(clamp((.7-w.timer)*3.1)):0;
   let i=0;
   for(const d of a.dirty.children){
    if(d.meal710){
     return711(d);
     if(!w){d.visible=true;continue}
    }
    d.visible=false;
    if(w?.user696||!d.children.length||i>=4)continue;
    const m=borrow('empty',o=>{
     W(o,.172,.027,0,.014,0,ivory,still);
     Ve(o,.15,.009,0,.032,0,jade,{rx:PI/2,cast:false});
     for(let j=0;j<3;j++)J(o,.021,.065*sin(j*3),.04,.081*cos(j*2),brass,{sy:.29,cast:false})
    });
    m.position.copy(d.position);m.position.y=max(m.position.y,1.094);
    if(w){
     const p=w.char.group.position;
     m.position.x+=progress*((p.x+a.x)*.5-m.position.x);
     m.position.z+=progress*((p.z+a.z)*.5-m.position.z);
     m.position.y+=progress*(.104+.048*i)+.092*sin(progress*PI)
    }
    i++
   }
  }
 }


 // Keep the level art on the existing static layer. No tables, seats or navigation nodes change.
 let shell80='',previous80=-1,celebrate80=-100;
 function sign126(c,kind,rank){
  const bg=['#69252a','#203254','#064537'][kind],ink=['#ffa780','#b7d6ff','#87ffda'][kind],gold='#ffe3a4';
  c.save();rect(c,0,0,1024,192,bg);edge(c,8,8,1008,176,gold,8);edge(c,21,21,982,150,ink,2);
  for(let x=175;x<=846;x+=24)for(const y of [34,158])circ(c,x,y,3.8,gold);
  const glow=rank===3?17:rank===2?9:3;c.shadowBlur=glow;c.shadowColor=ink;
  for(const x of [98,926]){
   circ(c,x,96,56,ink);circ(c,x,96,51,bg);circ(c,x,96,44,gold);circ(c,x,96,42,bg);
   if(kind===0){
    circ(c,x+24,95,12,gold);circ(c,x+24,95,7,bg);oval(c,x,98,26,20,gold);
    rect(c,x-26,84,52,14,gold);oval(c,x,85,26,7,'#fff5df');oval(c,x,86,22,5,'#bc5f29');
    oval(c,x,121,29,3,ink);for(const i of [-8,6])oval(c,x+i,69,2,7,ink,.28)
   }else if(kind===1){
    for(let i=0;i<3;i++){const tx=x-27+i*19,ty=[89,67,79][i];rect(c,tx,ty,16,119-ty,ink);
     for(let u=ty+5;u<115;u+=9){rect(c,tx+3,u,4,5,bg);rect(c,tx+10,u,3,5,bg)}}
    rect(c,x-30,120,60,4,gold)
   }else{
    circ(c,x,73,6,ink);circ(c,x,105,27,gold);rect(c,x-30,106,60,26,bg);
    rect(c,x-33,108,66,5,ink);rect(c,x-27,116,54,5,gold)
   }
  }
  type(c,'喵 記',276,95,67,gold,166);
  type(c,MK126.signs[kind].split('').join(' '),570,98,79,'#fff4d6',350);
  for(let i=0;i<3;i++)type(c,i<rank?'★':'☆',808,55+41*i,35,i<rank?gold:ink,39);
  c.restore()
 }

 // Enamel specials card. One shared canvas for every name, evolution and stamp rank.
 let specialBoard510,face510,stamp510;
 function updateSpecial510(v){
  const b=v.hall&&v.local&&!v.ship&&v.special510;
  if(!b){if(specialBoard510)specialBoard510.visible=false;return}
  if(!specialBoard510){
   const m=specialBoard510=group(layer,3.10,3.31,back460(-8.205));
   m.name='special510';
   const frame=group(m);frame.rotation.x=-.24;
   for(const x of [-1.56,1.56]){
    bar(m,.067,.067,.91,x,.74,-.62,brass);
    bar(m,.079,.17,.09,x,.695,-.166,brass)
   }
   bar(frame,4.23,1.42,.108,0,0,0,wood);
   bar(frame,4.18,1.37,.046,0,0,.053,brass);
   face510=paint('special510',630,200,()=>{});
   panel(frame,face510,4.12,1.31,0,0,.078,0);ii(m)
  }
  specialBoard510.visible=true;
  const key=b.i+'|'+b.tier+'|'+b.name;
  if(stamp510===key)return;
  const c=face510.map.image.getContext('2d'),ink='#143f38',iv='#fff4d0',chili='#ae301f',honey='#f6ae36',black='#622e19';
  c.save();rect(c,0,0,630,200,iv);edge(c,6,6,618,188,ink,6);
  rect(c,537,9,84,182,chili);
  type(c,'招',579,61,63,iv,70);type(c,'牌',579,140,63,iv,70);
  // The left seal shows the dish family, even at a distant dining zoom.
  circ(c,100,100,81,ink);circ(c,100,100,75,'#fee496');
  oval(c,100,138,57,13,black);oval(c,100,133,57,13,'#fffdf3');
  if([0,1,9].includes(b.i)){
   circ(c,141,98,24,ink);circ(c,141,98,16,iv);circ(c,141,98,11,'#fee496');
   oval(c,93,102,44,34,ink);rect(c,49,77,88,25,ink);
   oval(c,93,100,39,31,iv);rect(c,54,77,78,23,iv);
   oval(c,93,77,44,14,ink);oval(c,93,77,40,11,iv);
   oval(c,93,78,35,8,b.i===0?'#c66b28':b.i===1?black:'#93242b');
   paw(c,93,108,16,chili);
   for(const x of [81,103])oval(c,x,51,4,11,'#fff9e0',.35)
  }else if([2,3,10].includes(b.i)){
   oval(c,100,115,50,21,black);oval(c,100,111,48,19,'#bf6021');
   rect(c,59,99,82,12,'#fff080');oval(c,100,90,53,34,black);oval(c,100,88,50,32,honey);
   if(b.i===3){oval(c,100,84,39,23,'#ffef76');oval(c,87,77,12,4,iv,-.3)}
   else if(b.i===10){rect(c,74,75,53,25,'#a24c1b');rect(c,87,68,27,18,iv)}
   else for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)oval(c,100+25*x,88+18*y,11,7,'#ffed8d',-.41)
  }else{
   oval(c,100,100,54,37,ink);oval(c,100,87,54,20,iv);
   oval(c,100,87,48,16,b.i===8||b.i===13?honey:'#b65b24');
   for(let i=0;i<5;i++)oval(c,65+16*i,89-10*sin(i),11,7,i%2?'#ffd869':iv,.4);
   for(const x of [100,112,124])oval(c,x,72,5,10,'#40763a',.56);
   paw(c,100,119,13,iv)
  }
  c.translate(359,84);c.rotate(-.035);c.fillStyle=ink;c.textBaseline='middle';c.textAlign='center';
  c.font='900 101px "Kaiti TC","KaiTi","PingFang HK","Microsoft JhengHei",sans-serif';
  c.fillText(mkText300(b.name),0,0,326);c.restore();
  for(const x of [201,437])rect(c,x,152,80,5,chili);
  for(let i=0;i<3;i++)paw(c,310+49*i,155,18,i<b.tier?chili:'#d6bd8d');
  face510.map.needsUpdate=true;stamp510=key
 }

 function sign500(c,b){
  c.save();
  const gold='#f8c76e';
  rect(c,0,0,1024,192,b.color);edge(c,6,6,1012,180,gold,7);
  edge(c,19,19,986,154,b.ink,2);
  for(const x of [100,924]){
   circ(c,x,96,54,gold);circ(c,x,96,48,b.color);paw(c,x,94,32,b.ink);
  }
  type(c,'喵 記',298,101,70,gold,180);
  rect(c,423,42,4,108,gold);
  type(c,b.name.split('').join(' '),657,101,88,b.ink,405);c.restore()
 }
 function enamel80(c,k){
  const neon=k===4,face=neon?'#102d39':k===3?'#8b3025':'#115243',line=neon?'#51ffe7':'#ffcf7b';
  rect(c,0,0,1024,192,face);edge(c,7,7,1010,178,'#d8984a',9);
  c.save();c.shadowColor=neon?'#27ffd7':'#331600';c.shadowBlur=neon?16:3;
  edge(c,23,22,978,148,line,4);
  for(const x of [104,920]){
   circ(c,x,96,56,line);circ(c,x,96,51,face);paw(c,x,94,38,line)
  }
  for(let x=186;x<=848;x+=36){circ(c,x,37,3,line);circ(c,x,155,3,line)}
  if(neon){c.shadowBlur=19;c.shadowColor='#ff376e'}
  type(c,'喵 記   ·   旺 角 總 店',512,100,91,neon?'#ffafbd':'#fff2c8',658);
  c.restore()
 }
 function lantern80(g,x,y,z,k){
  const light=k===4?0xffac82:0xf0542e;
  const o={emissive:light,ei:.42,cast:false};
  W(g,.029,.42,x,y+.49,z,wood,still);
  J(g,.268,x,y,z,light,{sy:1.28,...o});
  for(const a of [-1,1])W(g,.137,.081,x,y+a*.306,z,brass,glaze);
  for(const a of [-1,0,1])Ve(g,a?.247:.267,.012,x,y+.138*a,z,0xffbb66,{rx:PI/2,cast:false});
  W(g,.027,.17,x,y-.425,z,brass,still);W(g,.05,.18,x,y-.582,z,red,still)
 }
 // The metal edging and one to three lamps are readable from the overview.
 // A second appliance shares the menu, staff and pass of the primary unit.
 function machine80(g,s,aux=false){
  const base=aux?s.auxX440:s.x,lv=s.equip||0,twin=!!s.fused441&&!aux;
  const y=MKSpace460.benchY,z=MKSpace460.benchZ,gold=0xffbf3c;
  const trim=twin||lv===3?gold:lv===2?0xcbded9:0xc88b5a;
  if(aux){
   bar(g,.278,.033,.226,base+.342,y+.117,z+.478,red);
   bar(g,.204,.016,.063,base+.342,y+.142,z+.478,ivory);
   bar(g,.063,.016,.176,base+.342,y+.142,z+.478,ivory)
  }
  if(!lv)return;
  // A single control panel per machine. Keep the work surface, handles and
  // front dish clear. Grade lights face the dining room, not the chef.
  bar(g,1.122,.196,.086,base,y-.074,z+.709,trim);
  bar(g,1.035,.139,.033,base,y-.073,z+.76,ink);
  for(let j=0;j<lv;j++){
   const x=base+(j-(lv-1)*.5)*.177;
   I(g,.122,.068,.038,x,y-.069,z+.784,0xffef98,{emissive:0xffb73f,ei:.8,cast:false})
  }
  for(const d of [-1,1]){
   W(g,.064,.036,base+d*.408,y-.071,z+.79,red,{rx:PI/2,cast:false});
   if(lv>=2)bar(g,.041,.05,1.256,base+d*.559,y+.107,z-.009,trim)
  }
  if(lv===3)bar(g,1.13,.05,.042,base,y+.107,z+.606,trim);
  // The paired brass-rimmed heads are separate from the three level marks.
  const x=base-.244;
  bar(g,.555,.036,.246,x,y+.118,z+.468,twin?gold:ink);
  for(const sign of twin?[-1,1]:[0]){
   const u=x+sign*.132;
   W(g,.107,.047,u,y+.149,z+.465,twin?brass:trim,glaze);
   W(g,.079,.035,u,y+.179,z+.465,twin?red:ink,still);
   bar(g,.023,.011,.084,u,y+.199,z+.466,ivory)
  }
 }
 // Awards are fixed to the facade and rails, outside the usable floor.
 let previous90=-1;
 function honor90(g,v){
  const k=v.honor90,r=v.edge+.46;
  if(previous90>0&&k>previous90&&v.local)celebrate80=v.time;
  previous90=k;
  if(!k||!v.local||v.ship)return;
  const custom=signs90[v.sign90-1],gold=custom?custom[5]:0xffcd68,garnet=0x9f3226,light={emissive:0xffbc51,ei:.32,cast:false};
  const stars=k>=9?3:k>=8?2:k>=6?1:0;
  function star(c,x,y,r,color){
   c.beginPath();
   for(let j=0;j<10;j++){
    const a=j*PI/5,b=r*(j%2?.48:1);c.lineTo(x+sin(a)*b,y-cos(a)*b)
   }
   c.closePath();c.fillStyle=color;c.fill()
  }
  function cup90(x,z){
   // A raised hardwood stand keeps the whole cup above the host's nameplate at the default zoom.
   const pedestal=group(g,x,.61,z);
   bar(pedestal,.784,.105,.506,0,.036,0,ink);
   bar(pedestal,.674,.50,.418,0,.321,0,wood);
   for(const y of [.13,.526])bar(pedestal,.697,.034,.44,0,y,0,brass);
   bar(pedestal,.79,.076,.543,0,.594,0,jade);
   bar(pedestal,.811,.046,.556,0,.652,0,gold);
   const tile=paint('cupPlinth91',236,132,c=>{
    rect(c,0,0,236,132,'#883521');edge(c,5,5,226,122,'#f1bb62',7);paw(c,118,66,54,'#ffe5a0');
    for(const x of [42,194])star(c,x,67,21,'#ffba49')
   });
   panel(pedestal,tile,.584,.305,0,.328,.213,0);
   const a=group(pedestal,0,.679,0);
   bar(a,.71,.11,.49,0,.05,0,ink);bar(a,.65,.06,.445,0,.119,0,brass);
   W(a,.21,.073,0,.18,0,wood,glaze);W(a,.068,.26,0,.31,0,gold,glaze);
   Xe(a,[[.025,0],[.15,.048],[.21,.12],[.26,.22],[.28,.42],[.256,.42],[.20,.19],[.1,.11],[.02,.095]],0,.39,0,gold,glaze);
   Ve(a,.27,.027,0,.812,0,0xffe2a1,{...glaze,rx:PI/2});
   for(const sign of [-1,1])Ve(a,.124,.027,.276*sign,.634,0,brass,glaze);
   J(a,.112,0,.63,.236,garnet,{sz:.32,cast:false});
   J(a,.053,0,.637,.269,cream,{sz:.4,cast:false})
  }

  if(k>=9&&v.memory91){
   const gallery=v.poster91-1,h=hosts91[gallery];
   if(h){
    const sx=-2.08,sy=3.22;
    const enamel=paint('album91_'+gallery,480,246,c=>{
     rect(c,0,0,480,246,h.color);edge(c,8,8,464,230,'#f8bc62',6);edge(c,17,17,446,212,'#ffeb9a',2);
     const fur='#'+h.fur.toString(16).padStart(6,'0');
     circ(c,120,123,87,'#ffedbb');
     for(const d of [-1,1])oval(c,120+d*49,90,21,36,fur,-d*.27);
     oval(c,120,134,69,54,fur);oval(c,120,158,43,26,'#fff6df');
     for(const d of [-1,1]){
      if(gallery===1||gallery===3){circ(c,120+d*30,128,23,'#422e28');circ(c,120+d*30,128,18,fur)}
      oval(c,120+d*30,126,6,9,'#44281f');oval(c,120+d*50,145,12,6,'#f4a17b')
     }
     oval(c,120,145,9,6,'#54332a');
     for(let s=0;s<5;s++)oval(c,166+sin(s*tau/5)*14,83+cos(s*tau/5)*14,8,15,'#fbede2',-s*tau/5);
     circ(c,166,83,9,'#ffb436');
     type(c,'旺 角 街 坊 宴',329,75,31,'#fff6c2',209);rect(c,231,103,197,3,'#ffce83');
     type(c,h.name,329,158,77,'#fff6de',196)
    });
    bar(g,2.10,1.1,.12,sx,sy,back460(-8.67),brass);panel(g,enamel,2.04,1.045,sx,sy,back460(-8.6),0);
   }
   const mark=v.memory91>=26?4:v.memory91>=18?3:v.memory91>=12?2:v.memory91>=6?1:0;
   if(mark){
    const garland=paint('garland91'+mark,512,202,c=>{
     rect(c,0,0,512,202,'#822e20');edge(c,8,8,496,186,'#ffd389',6);edge(c,18,18,476,166,'#f79b54',3);
     type(c,['','六封心意','十二段情','街坊滿座','八方滿座'][mark],256,86,70,'#fff1cc',354);
     for(let i=0;i<mark;i++)star(c,256+(i-(mark-1)/2)*62,151,25,'#ffdf84');
     for(const x of [54,458])paw(c,x,145,24,'#f6bc68')
    });
    const hook=specialBoard510?.visible?-4.24:2.08;
    bar(g,2.10,.86,.12,hook,3.22,back460(-8.67),brass);panel(g,garland,2.04,.81,hook,3.22,back460(-8.6),0);
   }
   if(mark>=3)for(const d of [-1,1]){
    const x=d*(r-.66),z=r+.04;
    const bouquet=paint('flowers91'+d,300,232,c=>{
     rect(c,0,0,300,232,'#8f2722');edge(c,5,5,290,222,'#ffda7f',7);
     for(let i=0;i<12;i++){
       const x=26+(i%6)*49,y=i>=6?200:32;
       for(let j=0;j<6;j++)oval(c,x+sin(j*PI/3)*12,y+cos(j*PI/3)*12,9,10,['#ffae34','#ffdee3','#ee6d58'][i%3]);
       circ(c,x,y,8,'#ffeaa1')
     }
     rect(c,12,59,276,114,'#124e46');edge(c,16,63,268,106,'#ffda7f',3);
     type(c,d<0?'一味人情':'滿堂知己',150,121,62,'#fff4c3',244)
    });
    for(const a of [-1,1])bar(g,.061,.95,.05,x+a*.352,1.66,z,wood);
    bar(g,1.37,1.069,.099,x,2.146,z,brass);panel(g,bouquet,1.33,1.032,x,2.146,z+.056,0);
    for(let j=-2;j<=2;j++)J(g,.082,x+.273*j,2.727-.016*j*j,z,cream,light)
   }
  }
  const x0=r-.54;
  for(const sign of [-1,1]){
   const x=x0*sign;
   bar(g,.86,.12,.42,x,.568,r,wood);
   if(k>=2){
    W(g,.048,.84,x,.995,r,brass,still);
    W(g,.173,.056,x,1.04,r,brass,glaze);
    J(g,.217,x,1.288,r,k>=7?gold:0xed472f,{...light,sy:1.21});
    for(const a of [-1,1])Ve(g,.188,.014,x,1.288+.127*a,r,cream,{rx:PI/2,cast:false});
    W(g,.12,.075,x,1.528,r,brass,glaze);J(g,.061,x,1.605,r,cream,light)
   }
   if(k>=5){
    bar(g,r-1.65,.29,.023,sign*(r+1.39)/2,.291,r+.173,jade);
    for(const a of [-1,1])bar(g,r-1.65,.026,.027,sign*(r+1.39)/2,.291+.135*a,r+.185,gold);
    const count=r>6?7:4;
    for(let i=0;i<count;i++)I(g,.123,.123,.028,sign*(1.64+(r-1.9)*(i+.5)/count),.291,r+.192,gold,{rz:PI/4,cast:false});
   }
   if(k>=7)for(const z of [-3.54,1.03]){const xx=sign*(r+.05);
    W(g,.083,1.04,xx,1.20,z,wood,still);
    for(let a=0;a<6;a++)J(g,.127,xx+.128*sin(a*PI/3),1.78+.128*cos(a*PI/3),z,gold,{...light,sz:.54});
    J(g,.108,xx,1.78,z+.085,garnet,glaze);
   }
  }
  if(k>=3)cup90(-x0+.92,r);
  if(k>=9)cup90(x0-.92,r);
  const sign=paint('first90'+(k>=9),384,118,c=>{
   rect(c,0,0,384,118,k>=9?'#812d20':'#15483c');edge(c,7,7,370,104,'#ffdc91',5);edge(c,15,15,354,88,'#e39e45',2);
   for(const x of [46,338])paw(c,x,59,17,'#f4bf6e');
   type(c,k>=9?'傳 奇 茶 記':'開 業 大 吉',192,62,49,'#ffe7a8',233)
  });
  // The street camera sees the roof. At a dining zoom the fascia is the persistent landmark.
  const width=Math.min(2.33,v.half-2.07),x=1.86+width/2;
  if(width>1.1&&k<9)panel(g,sign,width,.42,-x,.372,MKSpace460.passZ+.606,0);
  if(k<4)return;
  const theme=custom?custom[3]:k===11?'#6f271d':k>=10?'#1d3961':k>=9?'#7e2020':'#0e473a';
  const label=custom?custom[1]:k===11?'金冠名店':k>=10?'香江六味':k>=9?'傳奇茶記':'喵其林';
  const crest=paint('honor90'+k+'_'+v.sign90,960,172,c=>{
    rect(c,0,0,960,172,theme);edge(c,8,8,944,156,'#ffe094',5);edge(c,18,18,924,136,'#c89955',2);
    for(const f of [-1,1]){
     const x=480+f*374;
     paw(c,x,89,37,'#f8d68d');
     for(let j=0;j<4;j++)oval(c,x-f*(52+j*13),118-j*16,5,13,'#ffd484',f*.65)
    }
    c.shadowBlur=14;c.shadowColor='#fd8';
    type(c,stars?label:'喵 其 林 推 介',stars?338:480,91,75,custom?custom[4]:'#fff1bd',stars?257:510);
    for(let i=0;i<stars;i++)star(c,620+(i-(stars-1)/2)*83,86,44,'#ffd257');
    c.shadowBlur=0
  });
  if(width>1.1){
    const badge=paint('badge90'+stars,480,132,c=>{
     rect(c,0,0,480,132,'#812e22');edge(c,7,7,466,118,'#ffdb8d',5);edge(c,15,15,450,102,'#c08441',2);
     if(!stars)type(c,'喵其林推介',240,70,69,'#ffedb2',380);
     else{
       type(c,'喵其林',135,70,63,'#fff1b9',172);
       for(let j=0;j<stars;j++)star(c,340+69*(j-(stars-1)/2),65,34,'#ffda77')
     }
    });
    panel(g,badge,width,.42,x,.372,MKSpace460.passZ+.606,0);
    if(k>=9){
      const display=paint('signSmall90'+k+'_'+v.sign90,480,132,c=>{
       rect(c,0,0,480,132,theme);edge(c,7,7,466,118,'#ffdb8d',5);edge(c,15,15,450,102,'#cc8744',2);
       for(const j of [58,422])paw(c,j,67,26,'#f7cc73');
       type(c,label,240,69,70,custom?custom[4]:'#fff1bd',274)
      });
      panel(g,display,width,.42,-x,.372,MKSpace460.passZ+.606,0)
    }
  }
  bar(g,5.16,.965,.18,0,6.47,back460(-9.12),wood);
  panel(g,crest,5.11,.916,0,6.47,back460(-9.012),0);
  for(const sign of [-1,1]){
   bar(g,5.22,.054,.22,0,6.47+sign*.47,back460(-9.08),gold);
   for(let n=0;n<4;n++)J(g,.067,sign*(2.75+.304*n),6.32-n*.069,back460(-9.08),gold,light);
   if(k>=9){
    bar(g,1.34,.134,.187,sign*3.21,6.057,back460(-9.08),brass);
    for(let i=0;i<4;i++)I(g,.32,.11,.17,sign*(2.72+i*.292),6.13+i*.102,back460(-9.08),gold,{rz:sign*.33,cast:false})
   }
  }
  if(k>=11){
    for(let j=-2;j<=2;j++){
     const h=j===0?.62:Math.abs(j)===2?.47:.31;
     I(g,.31,h,.17,.279*j,6.94+h/2,back460(-9.03),gold,{rz:-j*.23,cast:false});
     J(g,.094,.315*j,6.95+h,back460(-9.025),j?cream:0xff4433,glaze)
    }
  }
 }

 function improve80(g,v){
  const k=v.stars80,r=v.edge+.46;
  const earned=v.local&&!v.ship&&v.sign500;
  const custom=!!earned||v.local&&!v.ship&&v.art126>=0;
  v.big80.visible=!custom&&(!v.local||!!v.theme||k<2);
  if(custom){
   bar(g,10.83,1.84,.135,0,5.07,back460(-9.19),wood);
   panel(g,earned?paint('plate500-'+earned.name,1024,192,c=>sign500(c,earned)):paint('career126-'+v.art126+'-'+v.stars126,1024,192,c=>sign126(c,v.art126,v.stars126)),10.76,1.79,0,5.07,back460(-9.11),0)
  }
  const hardware=g;
  for(const s of v.stations)if(v.local&&s.unlocked&&!s.parked570&&!s.work733){
   if(s.equip>0)machine80(hardware,s);
   if(s.auxX440)machine80(hardware,s,true)
  }
  if(!v.local||!k||v.theme||v.ship)return;
  const color=k===4?0x0d524e:k===3?0x922c21:0x296454;
  if(!v.floor)panel(g,v.floor572(k,2*r-.12,r+4.48),2*r-.12,r+4.48,0,.065,(r-4.70)/2);
  panel(g,paint('welcome80',480,144,c=>{
    rect(c,0,0,480,144,'#912921');edge(c,7,7,466,130,'#edb75b',6);edge(c,16,16,448,112,'#f6d797',2);
    type(c,'歡 迎 光 臨',240,75,62,'#ffdf99',302);for(const x of [54,426])paw(c,x,72,25,'#ffce70')
  },true),2.19,.78,0,.086,r-.55);
  if(k>=2){
   if(!custom)bar(g,10.83,1.84,.135,0,5.07,back460(-9.19),wood);
   if(!custom)panel(g,paint('sign80'+k,1024,192,c=>enamel80(c,k)),10.76,1.79,0,5.07,back460(-9.11),0);
   for(const a of [-1,1]){
    bar(g,10.89,.084,.166,0,5.07+.92*a,back460(-9.12),brass);
    bar(g,.095,1.82,.13,5.38*a,5.07,back460(-9.094),brass);
    for(let j=0;j<3;j++){
     const z=-1.36+(j+.2)*(r+1.26)/3,x=a*r;
     W(g,.067,.43,x,1.1,z,wood,still);
     J(g,.155,x,1.367,z,0xffdb8c,{emissive:0xffbd5c,ei:.59,cast:false});
     W(g,.164,.044,x,1.488,z,color,still)
    }
   }
  }
  if(k>=3)for(const a of [-1,1]){
   const width=r-1.64;
   bar(g,width,.35,.023,a*(1.5+width/2),.259,r+.129,color);
   for(let j=0;j<7;j++){
    const x=a*(1.5+width*(j+.5)/7);
    I(g,.127,.127,.023,x,.268,r+.147,brass,{rz:PI/4,cast:false})
   }
   bar(g,width,.042,.31,a*(1.5+width/2),.573,r,brass);
   bar(g,.082,1.53,.09,a*(r+.17),1.75,-.8,wood);
   bar(g,.65,.078,.086,a*(r+.443),2.5,-.8,brass);
   lantern80(g,a*(r+.669),1.81,-.8,k);
   for(let j=0;j<3;j++)lantern80(g,a*(5.93+j*.677),4.33+.16*j,back460(-8.87),k)
  }
  if(k===4){
   const glow={cast:false,emissive:0x39e7bf,ei:.75};
   for(const a of [-1,1]){
    I(g,.044,.051,r+1.58,a*r,.97,(r-1.58)/2,0x71ffe0,glow);
    I(g,r-1.55,.05,.043,a*(.75+r*.5),.485,r+.163,0x6cffe2,glow);
    W(g,.056,.93,a*1.416,1.197,r,brass,glaze);
    J(g,.18,a*1.416,1.71,r,0xffd986,{ei:.7,emissive:0xffd986,cast:false});
    W(g,.193,.047,a*1.416,1.85,r,color,still);
    W(g,.069,.081,a*1.416,1.91,r,brass,still)
   }
  }
 }

 function dress(v){
  updateSpecial510(v);
  const code=Number(!!v.floor)+':'+ +(!!specialBoard510?.visible&&v.honor90>=9&&v.memory91>=6)+':'+(v.sign500?.name||'')+':'+v.art126+':'+v.stars126+':'+v.poster91+':'+v.memory91+':'+v.sign90+':'+v.honor90+':'+v.stars80+':'+v.stations.map(s=>s.unlocked&&!s.parked570&&!s.work733&&(s.equip||s.auxX440)?[s.equip||0,s.x,s.auxX440||0,+!!s.fused441].join(','):'').join('|');
  if(room===v.hall&&code===shell80)return;
  if(room===v.hall&&v.local&&v.stars80===previous80+1&&previous80>=0){v.unlock80(v.stars80);celebrate80=v.time}
  previous80=v.stars80;shell80=code;
  if(decor){layer.remove(decor);release(decor)}
  room=v.hall;if(!room)return;
  decor=group(layer);const g=group(decor),r=v.edge+.46,half=v.half;
  improve80(g,v);honor90(g,v);if(!v.stars80&&!v.theme&&!v.floor&&!v.ship&&v.local){
   panel(g,v.floor572(0,2*r-.12,r+4.48),2*r-.12,r+4.48,0,.065,(r-4.70)/2);
  }
  if(!v.theme&&!v.ship){
   // Framed prints, striped valances and brass picture rails on the two blank shutters.
   fixtures(group(g,0,0,-MKSpace460.rearShift));const span=MKSpace460.wallEnd-.04-half;
   if(span>1.73)for(const d of [-1,1]){
    const size=min(2.22,span-.33),x=d*(half+min(span*.5,1.93));
    bar(g,size+.18,1.94,.09,x,1.42,-4.918-MKSpace460.passShift,wood);
    bar(g,size+.09,1.85,.105,x,1.42,-4.893-MKSpace460.passShift,brass);
    panel(g,paint('poster'+d,500,400,c=>print(c,d===1)),size,1.76,x,1.42,-4.829-MKSpace460.passShift,0);
    const middle=d*(half+span*.5),count=Math.floor(span/.42);
    for(let i=0;i<count;i++){
     let X=middle+(i-(count-1)*.5)*span/count;
     I(g,span/count+.003,.07,.53,X,2.64,-4.805-MKSpace460.passShift,i%2?cream:red,{rx:.39,cast:false});
     bar(g,span/count,.15,.05,X,2.5,-4.567-MKSpace460.passShift,i%2?cream:red)
    }
    bar(g,span,.05,.09,middle,2.42,-4.55-MKSpace460.passShift,brass);
    for(const side of [-1,1])if(span>4.2){
     const sx=x+side*(size*.5+.43);
     for(let j=0;j<3;j++)bar(g,.044,1.86,.085,sx+j*.115,1.35,-4.955-MKSpace460.passShift,j===1?brass:wood)
    }
    bar(g,span,.18,.28,middle,.16,-4.94-MKSpace460.passShift,wood);
    bar(g,span,.034,.29,middle,.26,-4.935-MKSpace460.passShift,brass)
   }
   for(const sign of [-1,1])planter(g,sign*(r+.76),-1.31);
   // Every rail, tile and reflection stops at the open centre aisle.
   const {passY,passZ,gap}=MKSpace460;
   for(const side of [-1,1]){
    for(let x=2.91;x<half-.23;x+=.43){
     I(g,.119,.119,.035,x*side,.364,passZ+.546,brass,{rz:PI/4,cast:false});
     I(g,.071,.071,.041,x*side,.364,passZ+.55,jade,{rz:PI/4,cast:false})
    }
    for(const y of [.183,.559])bar(g,half-gap-.05,.018,.027,side*(gap+half)/2,y,passZ+.543,brass);
    for(let x=gap+.16;x<half-.07;x+=.36)bar(g,.09,.007,.09,side*x,passY+.003,passZ+.425,0x398071)
   }
  }
  ii(g);
 }
 // Furniture additions follow the original furniture group during layout edits.
 function table(g){
  const parts=group(g);
  for(const side of [-1,1]){
   bar(parts,1.69,.023,.026,0,.966,side*.681,brass);
   bar(parts,.018,.022,1.36,side*.84,.966,0,brass);
   bar(parts,.93,.004,.463,0,1.047,side*.351,side>0?jade:0x993e2a);
   bar(parts,.9,.005,.426,0,1.05,side*.351,0xf4dcb0);
   for(const t of [-1,1])bar(parts,.009,.005,.424,.413*t,1.054,side*.351,brass)
  }
  W(parts,.108,.26,.625,1.173,.39,ink,still);
  W(parts,.111,.035,.625,1.29,.39,brass,still);
  for(let a=-2;a<=2;a++)W(parts,.014,.34,.625+a*.031,1.397,.39+.028*(a%2),a%2?wood:red,{rz:-.13*a,cast:false});
  bar(parts,.4,.022,.245,-.52,1.201,-.39,brass);
  bar(parts,.18,.06,.007,-.52,1.15,-.265,cream);
  shade(parts,0,.075,0,2.84,2.44);
  for(const z of [-1.22,1.22])shade(parts,0,.075,z,1.31,1.16);
  ii(parts)
 }
 function tray(g){
  if(g.userData.lacquer75)return;g.userData.lacquer75=true;
  const p=group(g);
  W(p,.491,.047,0,.022,0,jade,glaze);
  Ve(p,.466,.026,0,.057,0,brass,{rx:PI/2,cast:false});
  W(p,.424,.011,0,.05,0,0x89351d,still);
  for(const x of [-.46,.46])bar(p,.084,.065,.18,x,.08,0,ink);
  ii(p)
 }
 // Only the visible props are drawn. The same prop is reused between diners.
 function borrow(id,make){
  let pool=pools.get(id);if(!pool)pools.set(id,pool={arr:[],n:0});
  let o=pool.arr[pool.n++];
  if(!o){o=group(layer);o.name=id;make(o);ii(o);pool.arr.push(o)}
  o.visible=true;o.rotation.set(0,0,0);o.scale.setScalar(1);return o
 }
 function sparkle(x,y,z,size){
  const o=borrow('glint',a=>{
    for(let i=0;i<2;i++)I(a,i?.32:.064,i?.064:.43,.05,0,0,0,0xffe18a,{cast:false,emissive:0xffdb5f,ei:.77});
    J(a,.068,0,0,0,ivory,still)
  });o.position.set(x,y,z);o.rotation.x=-.67;o.scale.setScalar(size)
 }
 function worktop(s,t,cook){
  const x=arguments[3]??s.x,z=s.z-.535,k=s.idx,category=mkFoodType(s),tea=category==='茶水',noodle=category==='粉麵',chop=s.id==='siumei';
  const cold=category==='甜品',bake=category==='烘焙'&&s.id!=='frenchtoast'||s.id==='porkchop';
  const a=t*6.45+k,beat=.5+.5*sin(a),h=MKSpace460.benchY+.112;
  const board=borrow(chop?'meat':tea?'saucer':noodle?'pot':cold?'sundae461':bake?'baking461':'pan',o=>{
   if(cold){
    W(o,.154,.207,0,.108,0,0x70dcd6,glaze);
    J(o,.142,0,.213,0,ivory,{sy:.57,cast:false});
    for(let j=0;j<3;j++)J(o,.042,.087*sin(j*2),.28,.087*cos(j*2),j?0xffae18:0x9c1b42,still)
   }else if(bake){
    bar(o,.55,.048,.358,0,.024,0,0x596565);
    for(const d of [-1,1])J(o,.129,.13*d,.067,0,0xf0a040,{sy:.67,cast:false})
   }else if(chop){
    W(o,.323,.064,0,.032,0,0xe8ac5d,still);bar(o,.45,.08,.197,0,.108,0,0x962811);
    for(let i=0;i<3;i++)bar(o,.055,.013,.197,-.169+i*.075,.152,0,0xff9760)
   }else{
    W(o,tea?.166:.306,tea?.21:.153,0,.109,0,tea?cream:ink,glaze);
    W(o,tea?.149:.27,.018,0,tea?.218:.186,0,tea?0xb75c23:noodle?0xf0a52c:0xfbe0a4,still);
    if(!tea)for(let i=0;i<4;i++)J(o,.065,.143*sin(i*1.6),.21,.129*cos(i*1.6),i===1?red:0xffe082,{sy:.5,cast:false});
    Ve(o,.098,.026,-(tea?.17:.3),.135,0,tea?ivory:wood,still)
   }
  });
  const kitten=cook?.staff420;
  board.scale.setScalar(.69);board.position.set(x-.085,h,z);
  if(kitten){
   board.scale.setScalar(.622);
   board.position.set(x-.072,h,z)
  }
  const tool=borrow(chop?'knife':tea?'kettle':bake?'peel461':'ladle',o=>{
   if(bake){
    bar(o,.216,.026,.273,-.056,0,0,0xced4d2);
    W(o,.031,.401,.131,.16,0,wood,{rz:-.7,cast:false})
   }else if(chop){
    bar(o,.264,.22,.026,-.128,0,0,0xb7c8c2);bar(o,.266,.049,.029,-.128,-.104,0,ivory);
    bar(o,.207,.068,.066,.08,.064,0,wood)
   }else if(tea){
    Xe(o,[[.01,0],[.17,0],[.172,.043],[.142,.251],[.1,.284],[.01,.29]],0,0,0,0xaec0bf,glaze);
    W(o,.13,.028,0,.26,0,jade,still);J(o,.044,0,.314,0,brass,still);
    W(o,.042,.24,-.19,.174,0,0xcbd7ce,{rz:.92,cast:false});Ve(o,.09,.026,.18,.15,0,wood,still)
   }else{
    J(o,.117,0,0,0,0xbec4bf,{sy:.48,cast:false});
    W(o,.027,.444,.131,.16,0,wood,{rz:-.7,cast:false})
   }
  });
  if(kitten){
   // Measure the grip in the tool's own frame. Both paws follow their
   // physical handles rather than imitating the action at a distance.
   tool.scale.setScalar(.622);
   if(tea){
    const tilt=clamp((beat-.21)*1.75)*.696;
    tool.rotation.set(0,.462,tilt,'YXZ');
    tool.position.set(x+.145,h+.154+.031*beat,z-.097);
    kitten.cookTo(tool,.251,.15,0,board);
    if(tilt>.334){
      tool.localToWorld(tmp.set(-.287,.245,0));
     const pour=borrow('pour420',o=>W(o,.014,1,0,.5,0,0xcf772b,still));
     target.copy(board.position);target.y+=.136;
     pour.position.copy(target);tmp.sub(target);
     pour.scale.y=max(.001,tmp.length());pour.quaternion.setFromUnitVectors(target.set(0,1,0),tmp.normalize())
    }
   }else if(chop){
    tool.position.set(x+.036,h+.166+.116*beat,z-.041);
    tool.rotation.set(0,.464,-beat*.33,'YXZ');
    kitten.cookTo(tool,.157,.064,0,board)
   }else{
    tool.rotation.y=.82+.225*sin(a);
    tool.position.set(x-.046+.073*sin(a),h+(bake?.05:cold?.191:.119)+.042*beat,z-.043+.053*cos(a));
    kitten.cookTo(tool,.243,.285,0,board)
   }
  }else if(chop){tool.scale.setScalar(.72);tool.position.set(x+.03,h+.17+.161*beat,z);tool.rotation.z=-beat*.39}
  else if(tea){
   const tilt=clamp((beat-.25)*1.7),top=h+.414+.184*beat;
   tool.position.set(x+.235,top,z);tool.rotation.z=tilt*.88;
   if(tilt>.43){const height=top-h-.222+.236*cos(tilt*.88)-.284*sin(tilt*.88);
    const pour=borrow('pour',o=>W(o,.019,1,0,.5,0,0xdd7923,still));pour.position.set(x-.103,h+.22,z);pour.scale.y=max(.001,height)
   }
  } else {
   tool.position.set(x-.074+.12*sin(a),h+.24+.055*beat,z+.121*cos(a));tool.rotation.y=sin(a)*.59
  }
 }
 function steam(x,y,z,t,seed){
  const v=(t*1.07+seed)%1;
  const puff=borrow('steam',o=>{
    J(o,.08,0,0,0,0xfff6d9,{sy:1.44,opacity:.47,cast:false});
    J(o,.067,-.075,.116,0,0xfff6d9,{sy:1.33,opacity:.31,cast:false})
  });puff.position.set(x+.077*sin(7*v+seed*4),y+v*.53,z);puff.scale.setScalar(sin(PI*v));if(y===MKSpace460.benchY+.577)puff.visible=false
 }
 function register(till){
  const frame=group(till);
  for(const sign of [-1,1]){
   bar(frame,.044,.505,.673,sign*.431,.548,-.04,red);
   bar(frame,.043,.046,.64,sign*.443,.77,-.04,brass);
   bar(frame,.05,.388,.034,sign*.398,.592,.3,brass)
  }
  bar(frame,.8,.07,.116,0,.773,.259,red);
  bar(frame,.846,.048,.471,0,.819,-.031,jade);ii(frame);
  drawer=group(till,0,.17,.402);
  bar(drawer,.79,.076,.42,0,-.043,-.223,wood);
  bar(drawer,.84,.21,.073,0,0,.016,0x134c41);
  bar(drawer,.35,.044,.071,0,.012,.079,brass);
  for(let i=-1;i<2;i++){
   bar(drawer,.226,.092,.226,i*.25,.035,-.215,ink);
   if(i<1)bar(drawer,.173,.026,.182,i*.25,.087,-.215,i?0xaed798:0xf8b08a);
   else for(let j=0;j<2;j++)W(drawer,.062,.053,.25,.091,-.14-j*.13,brass,glaze)
  }
  ii(drawer);
  slip=group(till,.512,1.016,-.18);
  bar(slip,.338,.58,.021,0,.297,0,ivory);
  for(let j=0;j<5;j++)bar(slip,j===0?.25:.19,.026,.004,.021*(j%2),.501-j*.089,.013,j===0?red:ink);
  ii(slip);slip.rotation.x=.36;
  lamp=group(till,0,1.064,-.174);
  bar(lamp,.566,.292,.028,0,0,0,jade);
  screen=paint('led',256,124,()=>{});
  panel(lamp,screen,.68,.324,0,0,.033,0);
  lamp.rotation.x=-.22;ii(lamp)
 }
 const charges=[],drops=[],lastDone=new WeakMap(),picked=new WeakMap(),extra=new WeakMap();
 function paid(g,t,value){
  if(charges.length>=6)charges.shift();
  const s=g.char.group.position;
  charges.push({x:s.x*.59+g.table.x*.41,z:s.z*.59+g.table.z*.41,t,value})
 }
 function cash(v,t,quiet){
  if(!drawer)register(v.till);
  const dest=v.till.visible?v.till.position:null;
  const x=dest?dest.x:3.05,z=dest?dest.z+.4:v.edge+1.12,y=dest?dest.y+.49:1.52;
  for(let i=0;i<charges.length;i++){
   const a=charges[i],dt=t-a.t;
   if(dt>=.53&&!a.arrived){
    a.arrived=true;tillAt=t;
    const c=screen.map.image.getContext('2d');
    rect(c,0,0,256,124,'#113429');edge(c,3,3,250,118,'#b88b42',6);
    type(c,'$'+Number(a.value.toFixed(2)),128,66,74,'#fff293',228);screen.map.needsUpdate=true
   }
   if(dt>.95){charges.splice(i--,1);continue}
   if(quiet)continue;
   for(let j=0;j<(v.eco?1:3);j++){
    const u=(dt-j*.081)/.602;if(u<0||u>1)continue;
    const m=borrow('coin',o=>{
      W(o,.152,.057,0,0,0,0xf7a622,glaze);
      for(const d of [-1,1]){
       Ve(o,.126,.015,0,.034*d,0,0xffeb81,{rx:PI/2,cast:false});
       bar(o,.09,.012,.091,0,.035*d,0,0xffea6e)
      }
    });
    const easeIn=u*u*(2-u),lift=sin(PI*u);
    m.position.set(a.x+(x-a.x)*easeIn+(j-1)*.21*lift,1.26+(y-1.26)*u+1.6*lift,a.z+(z-a.z)*easeIn);
    m.rotation.x=.83+u*tau;m.rotation.z=.35*sin(u*tau);m.scale.setScalar(.64+lift*.56);
   }
  }
  const u=clamp((t-tillAt)/1.15);
  const open=ease(clamp(u*5))*ease(clamp((1-u)*3));
  drawer.position.z=.402+(quiet?0:open*.424);
  slip.visible=u<1;slip.scale.y=max(.002,open);lamp.visible=u<.67;
  if(!quiet&&u<1)for(const d of [-1,1])sparkle(x+d*(.19+.37*u),y+.19+u*.72,z,.84*sin(u*PI));
  const b=clamp((t-bellAt)/.37);
  v.bell.rotation.z=quiet?0:.25*sin(b*tau*1.6)*(1-b)
 }
 function serve(w,m,t){
  if(!m.parent)return;
  const from=w.char?w.tray.getWorldPosition(tmp):tmp.set(w.task.station.x,MKSpace460.passY+.07,MKSpace460.passZ);
  if(drops.length>45)drops.shift();
  drops.push({m,w,t,from:from.clone(),to:m.position.clone(),length:w.char?.28:.38})
 }
 function landing(t,quiet){
  for(let i=drops.length-1;i>=0;i--){
   const {w,m,t:start,from,to,length}=drops[i],u=quiet?1:clamp((t-start)/length);
   if(m.parent!==K||u===1){
    if(m.parent===K)m.position.copy(to);
    drops.splice(i,1);continue
   }
   m.position.lerpVectors(from,to,ease(u));m.position.y+=.29*sin(u*PI);
   if(w.char&&!w.tray.visible&&w.state!=='clearing'){
    w.char.armR.rotation.x=-1.66*(1-u);w.char.body.rotation.x=.19*sin(PI*u)
   }
  }
 }
 function finish(s,t){lastDone.set(s,t);bellAt=t}
 function chef(c,idx,t){
  const a=sin(t*6.45+idx);
  c.armR.rotation.x=-1.54-.57*a;c.armL.rotation.x=-1.09+.166*a;
  c.body.position.y=.16+.036*sin(t*6.45+idx);c.body.rotation.x=.062+.058*a;c.head.rotation.y=.189*sin(t*2.8+idx);
  c.head.rotation.x=.112+.087*a
 }
 function kitchen(v,t,quiet){
  for(const c of v.cooks)if(c.group.visible&&c.staff420)c.staff420.pose(t,quiet);
  for(const s of v.stations){
   if(!s.unlocked)continue;
   const dt=t-(lastDone.get(s)??-10);
   for(let i=0;i<s.shown;i++){
    const m=s.staged[i];if(!m)continue;
    if(i===s.shown-1&&dt<.42&&!quiet){
     const u=ease(clamp(dt/.42));
     if(!m.userData.goal75)m.userData.goal75=m.position.clone();
     const goal=m.userData.goal75;
     m.position.set(s.x+(goal.x-s.x)*u,goal.y+.14*(1-u)+.24*sin(u*PI),goal.z-(1-u)*.82)
    }else if(m.userData.goal75){m.position.copy(m.userData.goal75);delete m.userData.goal75}
   }
   if(dt<.54&&!quiet)sparkle(s.x+.26,MKSpace460.passY+.53+dt,MKSpace460.passZ,sin(dt/.54*PI));
   if(!quiet&&s.shown&&!v.eco)steam(s.x,MKSpace460.passY+.29,MKSpace460.passZ,t,s.idx*.313);
   if(!s.busy||quiet)continue;
   const hot=mkFoodType(s)!=='甜品'&&s.id!=='siumei';
   const heat=(x,seed)=>{
    const light=borrow(hot?'burner461':'cool461',o=>{
     const c=hot?0xff8825:0x3ee4fb;
     I(o,.49,.039,.055,0,0,0,c,{emissive:c,ei:1.1,cast:false})
    });
    light.position.set(x,MKSpace460.benchY+.127,s.z+.338);
    light.scale.x=.89+.11*sin(8*t+seed);if(!s.work733&&x!==s.x&&s.busy<2)light.visible=false;
    if(hot&&!v.eco)steam(x-.17,MKSpace460.benchY+.577,s.z-.21,t,seed)
   };
   if(s.figures733){
    for(const x of s.figures733){
     heat(x,s.idx*.22+x*.049);
     const c=v.cooks.find(c=>c.group.visible&&Math.abs(c.group.position.x-x)<.14&&c.group.userData.mode70==='cook');
     if(c&&!c.group.userData.wok696){if(!c.staff420)chef(c,s.idx,t);worktop(s,t,c,x)}
    }
    continue
   }
   heat(s.x,s.idx*.22);
   if(s.auxKit440?.visible)heat(s.auxX440,s.idx*.22+.46);
   const cook=v.cooks.find(c=>c.group.visible&&Math.abs(c.group.position.x-s.x)<.14&&c.group.userData.mode70!=='walk');
   if(cook&&!cook.group.userData.wok696){if(!cook.staff420)chef(cook,s.idx,t);worktop(s,t,cook)}
  }
 }
 function runner(w,t,quiet){
  const c=w.char,r=w.tray,phase=t*10+c.phase;
  if(!c.group.visible)return;
  if(c.staff420)c.body.rotation.set(0,0,0);
  if(r.visible&&w.food){
   tray(r);
   // Keep the tray level as the runner walks. Dishes slide out from their own bays.
   c.armR.rotation.z=-.16;c.armL.rotation.z=.16;c.armR.scale.y=1;
   c.armR.rotation.x=c.armL.rotation.x=-1.38;
   c.body.rotation.z=0;c.body.rotation.x=0;c.head.rotation.x=-.1;
   r.position.set(.04,.99+.026*sin(phase),.775);r.scale.setScalar(1.15);
   r.updateWorldMatrix(true,false);
   const d=quiet?1:clamp((t-(picked.get(w)??-1))/.27);
   const both=w.task?.side&&w.food.children.length===2;
   // Player can take one dish while the other is still in flight.
   if(!both&&w.food.children.length===2&&w.food.children.some(m=>!m.visible)){
    w.food.position.set(0,0,0);for(const m of w.food.children)if(m.visible)m.position.set(0,.066,0);return
   }
   for(let i=0;i<(both?2:1);i++){
    const m=both?w.food.children[i]:w.food,goal=both?i?.21:-.21:0;
    const s=(i?w.task.side:w.task)?.station;
    if(d<1&&s){
     r.worldToLocal(tmp.set(s.x,MKSpace460.passY+.03,MKSpace460.passZ));
     m.position.lerpVectors(tmp,target.set(goal,.066,0),ease(d));m.position.y+=.39*sin(d*PI)
    }else m.position.set(goal,.066,0)
   }
  }else if(w.state==='clearing'&&w.task?.table){
   const a=w.task.table;
   face(c,a);c.armR.rotation.x=-1.91;c.armL.rotation.x=-1.1;c.body.rotation.x=.19;
   if(w.user696)return;const cloth=borrow('cloth',o=>{
    bar(o,.333,.061,.185,0,0,0,ivory);
    for(const x of [-.112,.112])bar(o,.021,.008,.188,x,.033,0,red)
   });
   cloth.position.set(a.x+.39*sin(quiet?0:t*17),1.142,a.z+.16*cos(quiet?0:t*17));
   if(c.staff420){
    c.staff420.pose(t,quiet,w);
    // A short cleaning wand bridges from the paw to the near table edge.
    c.staff420.pawR.getWorldPosition(tmp);
    const pos=c.group.position,yaw=c.group.rotation.y,travel=quiet?0:.22*sin(t*17);
    const dist=max(.23,Math.hypot(a.x-pos.x,a.z-pos.z)-.407);
    cloth.position.set(pos.x+dist*sin(yaw)+travel*cos(yaw),a.type==='large'?1.157:1.126,pos.z+dist*cos(yaw)-travel*sin(yaw));
    cloth.rotation.y=yaw;
    const wand=borrow('wand420',o=>W(o,.018,1,0,.5,0,0xbf7c43,still));
    wand.position.copy(tmp);tmp.subVectors(cloth.position,wand.position);
    wand.scale.y=max(.001,tmp.length());wand.quaternion.setFromUnitVectors(target.set(0,1,0),tmp.normalize())
   }
   if(!quiet)sparkle(a.x-.39,1.224+.1*sin(t*10),a.z+.07,.62);
   
  }
 }
 function face(c,a){
  const p=c.group.position;c.group.rotation.y=Math.atan2(a.x-p.x,a.z-p.z)
 }
 // Paws, tableware and bites all share a single contact point. A pooled tool
 // moves from the actual dish to the mouth, and both sleeves solve toward it.
 const up420=new D(0,1,0),axis420=new D(),joint420=new D(),shoulder420=new D();
 const left420=new D(),right420=new D(),lips420=new D(),bite420=new D(),dir420=new D();
 function segment420(node,a,b){
  axis420.subVectors(b,a);
  node.position.copy(a);node.scale.y=max(.001,axis420.length());
  node.quaternion.setFromUnitVectors(up420,axis420.normalize())
 }
 function arm420(c,side,hand){
  // Convert from the contact point in the room to this cat's local coordinates.
  const d=side==='L'?-1:1,seat=c.dine420,s=c.group.scale.x,dx=hand.x-seat.x,dz=hand.z-seat.z;
  const co=cos(seat.yaw),si=sin(seat.yaw);
  hand.set((co*dx-si*dz)/s,(hand.y-c.group.position.y)/s,(si*dx+co*dz)/s);
  shoulder420.set(.398*d,1.009,.057);
  const h=joint420.lerpVectors(shoulder420,hand,.48);
  // The elbows bend outward so a paw can reach the mouth without the wrist
  // passing through the tunic or the rim of the table.
  const fold=clamp(1-hand.distanceTo(shoulder420)/1.13);
  h.x+=d*(.084+.204*fold);h.y-=.074+.234*fold;
  h.z=max(.19,h.z);if(hand.z>.68)h.y=max(h.y,1.018);
  segment420(c['upper'+side],shoulder420,h);
  segment420(c['fore'+side],h,hand);
  c['paw'+side].position.copy(hand)
 }
 function tool420(id){
  return borrow(id,o=>{
   if(id==='bamboo420'){
    for(const d of [-1,1]){
     W(o,.0105,.321,d*.021,.16,0,0x82391c,{rz:-d*.079,cast:false});
     W(o,.012,.057,d*.0315,.285,0,red,{rz:-d*.079,cast:false});
     W(o,.012,.012,d*.028,.253,0,brass,{rz:-d*.079,cast:false})
    }
   }else{
    const steel=0xb6cdd4;
    bar(o,.023,.228,.019,0,.167,0,steel);
    bar(o,.035,.078,.021,0,.262,0,jade);
    if(id==='fork420'){
     bar(o,.073,.029,.015,0,.06,0,steel);
     for(const x of [-.031,0,.031])bar(o,.012,.061,.014,x,.025,0,steel)
    }else{
     const spoon=J(o,.049,0,.019,0,steel,{sy:1.45,cast:false});
     spoon.scale.z=.03
    }
   }
  })
 }
 // Each served plate keeps its own visual timeline. Never advance a party timer
 // or persist presentation fields. An unfinished order may receive more dishes.
 function portion711(m,g,t,j,quiet){
  const u=m.meal710;
  if(!u||u.level===6||!m.parent||!m.visible||drops.some(d=>d.m===m))return;
  const full=g.servedCount>=g.items.length,plan=max(.3,g.eatPlan||4);
  const lead=j%Math.max(1,g.party)===0&&g.hands696;
  const left=Math.max(0,g.timer||0);
  if(u.start711==null){
   const eaten=u.restored711&&full?clamp(1-left/plan):0;
   u.start711=t-plan*eaten;
   u.span711=max(.3,plan);
   u.goal711=eaten;
   u.next711=t;
   if(eaten>0)u.level=Math.min(5,Math.floor(6*eaten))
  }
  const elapsed=max(0,t-u.start711);
  if(full){
   const grace=lead?Math.min(.93,left*.72):.06;
   u.span711=Math.min(u.span711,elapsed+max(.1,left-grace));
  }
  const fraction=clamp(elapsed/u.span711);
  u.ratio711=fraction;
  // The clock is a fallback for reduced motion, missed poses and late servings.
  // A temporarily unattended last course must still reach the empty state.
  if(quiet||fraction>.82||elapsed>(u.last711??u.start711)-u.start711+2.65){
   u.goal711=max(u.goal711,Math.min(1,fraction+(fraction>.94?.07:0)))
  }
  if(full&&(left<=.12||(lead&&left<=.93&&elapsed>.46)))u.goal711=1;
  if(u.goal711>0&&t>=u.next711){
   const goal=Math.min(6,Math.floor(6*u.goal711+.00001));
   if(goal>u.level){
    u.level=full&&left<=.06?6:Math.min(goal,u.level+(m.cup420?1:2));
    u.next711=t+(m.cup420?.092:.108)*Math.min(1,u.span711*.56);
   }
  }
 }
 function contact711(m,phase,beat,cycle,turns,t){
  const u=m.meal710;
  if(!u||u.level>=6||u.start711==null)return;
  const sip=!!m.cup420,begin=sip?.395:.205;
  if(phase<begin||phase>.81)return;
  u.last711=t;u.beat711=beat;
  const span=Math.max(.12,u.span711),perTurn=Math.min(1,cycle*turns/span);
  // Sip while the cup touches the muzzle. A forkful leaves the plate at pickup.
  const gulp=sip?ease(clamp((phase-.395)/.29)):ease(clamp((phase-.205)/.27));
  const progress=u.ratio711??0;
  let goal=Math.min(1,progress+perTurn*(.24+.32*gulp));
  if(progress+perTurn*.78>=.985&&phase>.51)goal=1;
  u.goal711=Math.max(u.goal711,goal);
 }
 function return711(m){
  const u=m?.meal710;
  if(!u)return;
  u.level=6;m.hot700=0;
  if(m.cup420){m.cup420.position.set(0,0,0);m.cup420.rotation.x=0}
 }

 function guest(c,g,t,index,quiet,batched782){
  const a=g.table,seat=c.dine420;
  if(!seat||!c.lap420){if(index)Si(c,t,'sit');return}
  const root=c.group,p=root.position,s=root.scale.x,yaw=seat.yaw,si=sin(yaw),co=cos(yaw);
  const point=(v,x,y,z)=>v.set(p.x+co*x+si*z,y,p.z+co*z-si*x);
  // Only seated guests use the bent knees and dining sleeves. Their working
  // group stays on the seat even while the simulation switches to 'eat'.
  p.set(seat.x,seat.height-.275*s,seat.z);root.rotation.y=yaw;
  c.armL.visible=c.armR.visible=c.bag420.visible=c.shade420.visible=false;
  c.lap420.visible=true;
  c.body.rotation.set(0,0,0);c.body.position.y=0;
  c.legL.position.y=c.legR.position.y=.515;
  c.legL.rotation.x=c.legR.rotation.x=-1.45;
  c.shinL.rotation.x=c.shinR.rotation.x=1.41;
  const beat=quiet?0:t*2.7+c.phase;
  c.tail.position.set(-.235,.493,-.124);c.tail.rotation.set(.52,.61+.09*sin(beat),.83);
  const eating=g.state==='eat'&&g.servedCount>index,done=eating&&g.timer<=0&&g.servedCount>=g.items.length;
  const active=eating&&!quiet&&!done&&!(g.hands696&&index===0&&g.timer<=.93&&g.servedCount===g.items.length);
  const turns=max(1,Math.ceil(((g.billItems?.length||0)-index)/g.party));
  if(active&&seat.served==null){
   const m=a.foods?.[index];
   if(m?.parent&&!drops.some(d=>d.m===m)){
    seat.served=t;seat.cycle=max(.72,min(2.17,g.timer>0?g.timer*.96:2))
   }
  }
  const age=seat.served==null?0:max(0,t-seat.served)/seat.cycle;
  const slot=index+g.party*(Math.floor(age)%turns),plate=a.foods?.[slot];
  const item=g.billItems?.[slot],dish=item?.idx;
  const beat711=Math.floor(age),u711=plate?.meal710;
  const holding=active&&seat.served!=null&&plate?.parent&&(!u711||u711.level<6||u711.beat711===beat711)&&!drops.some(d=>d.m===plate);
  const phase=!index&&g.hands696&&g.servedCount===g.items.length&&g.timer<1.55&&seat.cycle?age%1+(1-age%1)*ease(clamp((1.55-g.timer)/.62)):age%1;
  const rise=holding?ease(clamp((phase-.14)/.271))*ease(clamp((.902-phase)/.287)):0;
  const take=holding?ease(clamp(phase/.14))*ease(clamp((1-phase)/.098)):0;
  const drink=!!plate?.cup420,chew=holding&&!drink?sin(phase*PI*10)*ease(clamp((phase-.51)*6)):0;
  const wave=!quiet&&!index&&!eating&&g.waitT<1.33;
  c.head.rotation.set(holding?.167-rise*(drink?.277:.187):wave?-.265:-.084,
    holding?.046*sin(beat):.22*sin(beat*.41),holding?.035*sin(beat):.07*sin(beat*.69));
  c.head.position.set(0,1.724+.013*sin(beat)+.021*chew,holding?.072+.046*rise:.034);
  c.face420.material=c.faces420[+(holding&&phase>.41&&phase<.75)];
  point(left420,-.199,1.118,.301);
  point(right420,.205,1.118,.292);
  if(wave)point(right420,.314+.049*sin(beat*5),1.32+.054*cos(beat*5),.139);
  if(done&&!index)point(right420,.284,1.225+.026*sin(beat),.221);
  // A brief greeting in each regular's own style. Eating and utensil IK
  // always win; a diner cannot wave a plate out of somebody else's hands.
  if(c.move580!==undefined&&!quiet&&!holding&&!eating&&!done&&!index){
   const q=t*2.9+c.phase,u=Math.max(0,Math.sin(q*.69)),smile=Math.sin(q*2.15),hi=wave?1:u*u*.75;
   switch(c.move580){
    case 0: // Quiet nod
     c.head.rotation.x+=.223*hi;
     break;
    case 1: // Excited wave
     point(right420,.233+.062*smile,1.117+hi*.283,.32-.174*hi);
     c.head.rotation.z+=.123*hi;
     break;
    case 2: // Cap salute
     point(right420,.236+.041*hi,1.12+.242*hi,.297-.169*hi);
     c.head.rotation.z-=.153*hi;
     break;
    case 3: // Adjust reading glasses
     point(right420,.198,1.12+hi*.19,.31-.073*hi);
     c.head.rotation.y+=.197*hi;
     break;
    case 4: // Cheer
     point(left420,-.199-.062*hi,1.118+hi*(.226+.037*smile),.311-.118*hi);
     point(right420,.199+.062*hi,1.118+hi*(.226-.037*smile),.311-.118*hi);
     c.head.position.y+=.039*hi*smile;
     break;
    case 5: // Looking around
     c.head.rotation.y+=.304*Math.sin(q*.419);
     c.head.rotation.z+=.103*hi;
     break;
    case 6: // A soft left-handed greeting
     point(left420,-.217+.04*smile,1.121+hi*.229,.302-.11*hi);
     point(right420,.206,1.117,.294);
     c.head.rotation.z-=.13*hi;
     break;
    case 7: // Lean in to examine the menu
     c.head.rotation.x+=.189*hi;c.head.position.z+=.072*hi;
     point(left420,-.184,1.118+.05*hi,.341);
     break
   }
  }

  // A familiar regular answers a server's nod. Tableware IK takes priority.
  if(!index&&!quiet&&!holding&&Number.isFinite(g.reunion640)){
   const u=t-g.reunion640;
   if(u>=0&&u<.45){
    const lift=sin(PI*u/.45);
    c.head.rotation.x+=.17*lift;
    c.head.rotation.z+=.117*lift
   }
  }
  if(holding){
   contact711(plate,phase,beat711,seat.cycle,turns,t);
   // UV mouth centre of the rounded cheek mesh, transformed by the nod.
   if(!batched782||!g.lips696)c.head.localToWorld(lips420.set(0,-.106,.583));g.lips696?.(c,index,rise,dish,lips420,phase,t);
   const r=plate.scale.x;
   if(drink){
    // Lift the actual cup from its saucer. Its near lip (or straw tip)
    // follows the muzzle instead of conjuring a second cup in mid air.
    const cup=plate.cup420,straw=!!plate.straw710||dish===9;
    cup.rotation.x=straw?-.106*rise:-.50*rise;
    const rim=dir420.set(straw?.192:0,straw?(plate.straw710||1.034):.505,straw?-.156:-.283).applyQuaternion(cup.quaternion);
    plate.worldToLocal(bite420.copy(lips420));
    cup.position.copy(bite420).sub(rim).multiplyScalar(rise);
    cup.position.y+=.065*sin(PI*rise)/r;
    cup.localToWorld(bite420.set(straw?.23:.366,straw?.41:.31,0));
    right420.lerp(bite420,take);
    cup.localToWorld(bite420.set(straw?-.226:-.269,straw?.35:.281,0));
    left420.lerp(bite420,take)
   }else{
    const bread=dish===2||dish===3,toast=dish===10,noodles=[4,5,11,12].includes(dish);
    const kind=noodles?'bamboo420':toast?'fork420':'spoon420';
    const y=dish===2?.538:dish===3?.291:toast?.399:noodles||dish===8?.52:.356;
    const eaten=Math.floor((u711?.level||0)/2),depth=noodles||dish===8?.093:bread?0:.038;
    bite420.copy(plate.position);bite420.y+=r*Math.max(.13,y-depth*eaten);
    if(eaten&&bread){bite420.x+=si*.09*eaten*r;bite420.z+=co*.09*eaten*r}
    bite420.lerp(lips420,rise);bite420.y+=.058*sin(PI*rise);
    if(bread){
     right420.lerp(dir420.copy(bite420).add(axis420.set(.076*co,.01,-.076*si)),take);
     left420.lerp(dir420.copy(bite420).add(axis420.set(-.076*co,.01,.076*si)),take)
    }else{
     const tool=tool420(kind);
     // At rest both tips sit on the near edge of the dish. Align the
     // long handle to the grip throughout the return stroke as well.
     dir420.set(.62*co+si*(rise-.653),.719-.621*rise,-.62*si+co*(rise-.653)).normalize();
     tool.position.copy(bite420);tool.quaternion.setFromUnitVectors(up420,dir420);

     // When reaching or withdrawing, keep a full-length utensil in the paw.
     right420.lerp(axis420.copy(bite420).addScaledVector(dir420,.193),take);
     // Keep tips above the worktop as the wrist moves by the rim.
     right420.y=max(right420.y,1.068+.193*dir420.y);
     tool.position.copy(right420).addScaledVector(dir420,-.193)
    }
    const piece=rise>.005&&phase<.578;
    if(piece){
     const token=borrow('bite420-'+(bread?'roll':noodles?'noodle':toast?'toast':'rice'),o=>{
      if(noodles){
       for(const x of [-.021,0,.021])W(o,.008,.09,x,-.031,0,0xffcd5d,{rz:-x*6,cast:false});
       J(o,.03,0,.004,0,0xeb9d3a,still)
      }else if(bread||toast){
       bar(o,bread?.117:.072,.051,.074,0,0,0,0xb95e19);
       bar(o,bread?.119:.075,.019,.077,0,.007,0,0xffdf7b);
       bar(o,bread?.106:.066,.033,.073,0,.034,0,0xf2a338)
      }else{
       J(o,.039,0,.009,0,ivory,still);J(o,.026,.008,.031,.016,0xac4725,still)
      }
     });
     token.position.copy(bite420);token.rotation.y=yaw;
     token.scale.setScalar(ease(clamp(rise*5))*ease(clamp((.578-phase)*8)))
    }
   }
  }
  g.hands696?.(c,index,left420,right420,holding,phase,dish,t,rise,arm420);
  // Modern diners resolve their own wrists from these same world-space
  // targets. Do not run the discarded second pair of legacy forearms.
  if(!batched782||!g.hands696){arm420(c,'L',left420);arm420(c,'R',right420)}
 }

 function diners(v,t,quiet){
  for(const g of v.guests){
   if(g.state==='enter'||g.state==='leave'||g.sitMove)continue;
   let slot711=0;
   for(const m of g.table.foods||[]){
    m.visible=true;
    if(g.state==='eat'&&slot711<g.servedCount)portion711(m,g,t,slot711,quiet);
    else if(g.state==='pay')return711(m);
    slot711++;
    if(m.cup420){m.cup420.position.set(0,0,0);m.cup420.rotation.x=0}
   }
   guest(g.char,g,t,0,quiet,v.gpu782);
   const members=extra.get(g.table.extras);
   if(members)members.forEach((c,i)=>guest(c,g,t,i+1,quiet,v.gpu782))
  }
 }
 // A single lighting rig follows the existing shop clock. No lights or timers per table.
 const {key,fill,oven,pendant,ambient,glow}=rig;
 const faceSets=new WeakMap(),expressions=new WeakMap();
 function emote(c,t,mood,quiet){
  if(!c?.group.visible)return;
  let f=faceSets.get(c);
  if(!f){
   const mesh=c.head.children.find(m=>m.material?.map?.image?.width===512&&m.material.transparent);
   if(!mesh)return;
   f={mesh,base:mesh.material.map};faceSets.set(c,f)
  }
  const beat=(t+c.phase*1.85)%(3.68+.13*c.phase);
  if(!quiet&&(beat<.124||(c.phase<1.2&&beat>.245&&beat<.353)))mood='blink';
  if(!mood){f.mesh.material.map=f.base;return}
  let variants=expressions.get(f.base);
  if(!variants)expressions.set(f.base,variants={});
  if(!variants[mood]){
   variants[mood]=bi(256,224,ctx=>{
    ctx.scale(.5,.5);ctx.drawImage(f.base.image,0,0,512,448);
    ctx.lineWidth=15;ctx.lineCap='round';ctx.strokeStyle='#532e2b';
    for(const d of [-1,1]){
     const x=256+d*114;
     ctx.clearRect(x-71,122,142,152);
     ctx.beginPath();
     if(mood==='happy'){
      ctx.moveTo(x-43,221);ctx.quadraticCurveTo(x,157,x+43,221);
      ctx.stroke();oval(ctx,x,282,52,18,'#ff6b7663',d*.12)
     }else if(mood==='tired'){
      ctx.moveTo(x-42,208-d*10);ctx.lineTo(x+42,208+d*10);ctx.stroke();
      if(d>0){oval(ctx,430,232,16,28,'#3985af',-.23);oval(ctx,428,226,7,10,'#bcf5ff')}
     }else{
      ctx.moveTo(x-39,203);ctx.quadraticCurveTo(x,222,x+39,203);ctx.stroke()
     }
    }
    if(mood==='happy'){
     ctx.clearRect(199,307,114,55);oval(ctx,256,331,31,25,'#722d3a');oval(ctx,256,343,21,11,'#ff8291')
    }
   })
  }
  f.mesh.material.map=variants[mood]
 }
 function pose(v,t,quiet){
  for(const c of v.cooks)if(c.group.visible){
   emote(c,t,null,quiet);
   if(!quiet){
    const busy=c.group.userData.mode70==='cook';
    c.head.rotation.z=sin(t*(busy?5.5:1.6)+c.phase)*(busy?.054:.04);
    if(busy)c.head.rotation.x=-.016+.127*sin(t*4+c.phase)
   }
  }
  for(const w of v.staff){
   const c=w.char;
   emote(c,t,w.tray.visible?'happy':null,quiet);
   if(!quiet)c.head.rotation.z=.047*sin(t*3.65+c.phase)
  }
  for(const g of v.guests){
   const seated=g.state!=='leave'&&g.state!=='enter'&&!g.sitMove;
   const feel=(c,i)=>{
    const beat=3.65*t+c.phase;
    let mood;
    if(seated&&g.state==='eat'&&g.servedCount>i){
     if(g.timer<.81&&g.servedCount===g.items.length||(!quiet&&sin(beat)>.56))mood='happy'
    }else if(seated&&g.waitT>25&&(quiet||sin(beat*.41)>.13))mood='tired';
    if(!i&&!quiet&&seated&&Number.isFinite(g.reunion640)&&t-g.reunion640<1.1)mood='happy';
    emote(c,t,mood,quiet);
    if(!quiet&&!(seated&&c.dine420)){
     c.head.rotation.z=seated?sin(beat*.43)*(mood==='happy'?.118:.056):c.move580===6?.081*sin(beat*.58):c.move580===5?.094*sin(beat*.82):0;
     if(seated&&mood==='happy')c.head.position.y=1.62+.043*cos(beat*2);
     else if(seated)c.head.position.y=1.62;
     if(seated&&g.state!=='eat')c.head.rotation.y=.32*sin(beat*.34)
    }
   };
   feel(g.char,0);const companions=extra.get(g.table?.extras);
   if(companions)companions.forEach((c,i)=>feel(c,i+1))
  }
  if(v.boss)emote(v.boss,t,!quiet&&sin(t*1.64)>.72?'happy':null,quiet)
 }
 // Light, fill, key, counter light, rim, key colour, sky, reflection, artificial lights.
 const states=[
  [1.31,.81,1.47,16,39,0xffd6b1,0xffefe7,0x99cbff,.11],
  [1.48,.84,1.91,11,34,0xfff7ee,0xe6f9ff,0xc8efff,.03],
  [1.09,.78,1.87,20,46,0xffb361,0xffdbba,0xc6bdff,.29],
  [.81,.86,.50,38,82,0xffc78f,0x999be4,0x81c7ff,1]
 ];
 let lastRoom,lights,gradient,beams,lane,haloMat,shineMat,nightSky;
 const colour=key.color.clone();
 // Warm milk tea, mint, cherry soda, harbour neon. Mix after time-of-day
 // interpolation and start from the original colours every frame.
 const lamps570=[
  null,
  [0xffac47,0xffe9c2,0xffcd98,0xffb259,0xff8b3c,.59,1.03],
  [0xeefffa,0xafffe9,0x8ac5ff,0x80fff6,0xefefa9,.61,1.06],
  [0xffb3be,0xffdbd4,0xa984ff,0xff7eab,0xffb558,.58,1.04],
  [0x89c5ff,0xa5bcff,0xcf64ff,0x55fffc,0xff5fa9,.72,1.03]
 ];
 const counter570=pendant.color.clone(),stove570=oven.color.clone();
 function lightMap(kind){
  const m=paint('soft'+kind,128,128,(ctx,w,h)=>{
   const g=ctx.createRadialGradient(64,64,0,64,64,64);
   g.addColorStop(0,kind?'#fff9c3ef':'#ffdf9cce');g.addColorStop(.25,'#ffce7790');g.addColorStop(.6,'#ffad4941');g.addColorStop(1,'#ffaf4100');rect(ctx,0,0,w,h,g)
  },false,true);m.blending=glow;return m
 }
 function setupLights(v){
  if(lights){layer.remove(lights);release(lights)}
  lastRoom=v.hall;lights=group(layer);const fx=group(lights);
  haloMat=lightMap(1);shineMat=lightMap(0);
  const r=v.edge+.46;
  const marble=paint('lintel',256,64,(c,w,h)=>{
   const g=c.createLinearGradient(0,0,0,64);g.addColorStop(0,'#fffad2d6');g.addColorStop(.26,'#ffbe577a');g.addColorStop(1,'#ffc45e00');rect(c,0,0,w,h,g)
  },false,true);
  marble.blending=glow;gradient=marble;
  for(const side of [-1,1])panel(fx,marble,v.half-MKSpace460.gap,.43,
   side*(v.half+MKSpace460.gap)/2,.412,MKSpace460.passZ+.57,0);
  for(const d of [-1,1]){
   panel(fx,shineMat,3.65,2.42,d*(v.half*.54),.089,MKSpace460.passZ+1.34);
   panel(fx,haloMat,1.75,1.75,d*r,1.65,r+.25,-.52);
   panel(fx,shineMat,2.6,2.4,d*r,.093,r-.14);
   if(!v.theme&&!v.ship)panel(fx,haloMat,1.92,1.88,d*3.98,1.87,back460(-8.085),-.41);
   for(const x of [5.6,11])panel(fx,haloMat,2.25,2.25,d*x,3.17,back460(-8.61),-.4)
  }
  ii(fx);
  const glass=paint('morning',768,512,(c,w,h)=>{
   const g=c.createLinearGradient(0,0,w,0);
   g.addColorStop(0,'#fff9bc00');g.addColorStop(.14,'#ffecb593');g.addColorStop(.57,'#ffe09886');g.addColorStop(1,'#ffc99500');
   c.save();c.translate(-125,0);c.transform(1,0,.51,1,0,0);
   for(let i=-1;i<7;i++){
    for(let j=0;j<2;j++)rect(c,i*171,j*285,152,262,g)
   }c.restore();
   c.globalCompositeOperation='destination-in';const mask=c.createLinearGradient(0,0,0,h);
   mask.addColorStop(0,'#0000');mask.addColorStop(.3,'#000');mask.addColorStop(.86,'#000');mask.addColorStop(1,'#0000');
   rect(c,0,0,w,h,mask);c.globalCompositeOperation='source-over'
  },false,true);
  glass.blending=glow;
  beams=panel(lights,glass,r*1.93,r+4.1,0,.073,(r-4.45)/2);
  beams.visible=!v.ship;
  // Soft edge falloff keeps the table area brighter than the pavement.
  const fall=paint('fall',256,256,(c,w,h)=>{
   const sh=c.createRadialGradient(128,128,46,128,128,126);
   sh.addColorStop(0,'#15294a00');sh.addColorStop(.75,'#1820462a');sh.addColorStop(1,'#101d43a0');rect(c,0,0,w,h,sh)
  },false,true);
  lane=panel(lights,fall,28,24,0,.056,.68);
  lane.visible=!v.ship;
 }
 function stageLight(v){
  if(!v.hall)return;
  if(lastRoom!==v.hall)setupLights(v);
  const i=v.period%4,next=(i+1)%4,u=ease(clamp(v.transition)),a=states[i],b=states[next];
  const at=k=>a[k]+(b[k]-a[k])*u;
  const tint=(obj,k)=>obj.color.setHex(a[k]).lerp(colour.setHex(b[k]),u);
  const level=at(8);
  ambient.intensity=at(0);fill.intensity=at(1);key.intensity=at(2);pendant.intensity=at(3);oven.intensity=at(4);
  tint(key,5);tint(ambient,6);tint(fill,7);
  ambient.groundColor.setHex(0xb8d8c8).lerp(colour.setHex(0x9f89a9),level);
  const dusk=[.84,.08,1,0],warm=dusk[i]+(dusk[next]-dusk[i])*u;
  beams.material.opacity=v.eco||v.hall.morning700?0:Math.max(.0,.31*warm);
  beams.scale.x=i>=2?-1:1;
  haloMat.opacity=.077+level*.56;shineMat.opacity=.04+level*.38;
  gradient.opacity=.077+level*.395;lane.material.opacity=level*.71;
  pendant.color.copy(counter570);oven.color.copy(stove570);
  gradient.color.setHex(0xffffff);haloMat.color.setHex(0xffffff);shineMat.color.setHex(0xffffff);
  const design570=!v.ship&&lamps570[v.light570];
  if(design570){
   const [sun,sky,rim,hue,fire,mix,energy]=design570;
   key.color.lerp(colour.setHex(sun),mix);
   fill.color.lerp(colour.setHex(rim),mix);
   ambient.color.lerp(colour.setHex(sky),mix);
   ambient.groundColor.lerp(colour.setHex(rim),mix*.55);
   key.intensity*=energy;ambient.intensity*=energy;
   pendant.color.setHex(hue);oven.color.setHex(fire);
   haloMat.color.setHex(hue);shineMat.color.setHex(hue);gradient.color.setHex(fire)
  }
  const m=v.window;
  if(m){
   // The base panorama is authored separately for each branch and theme.
   m.color.setHex(0xffffff).lerp(colour.setHex(v.theme?0xa7acf3:0x817ab5),level*.84)
  }
 }
 // Frame the seated side of a real order. The target stays put while that guest leaves.
 let focus;
 function portrait(){
  const v=view(),available=v.guests.filter(o=>o.state==='eat'||o.state==='order'||o.state==='wait');
  const choices=available.sort((a,b)=>Number(b.state==='eat')-Number(a.state==='eat'));
  const g=choices[(choices.indexOf(focus)+1)%choices.length];focus=g;
  const a=g?.table || v.tables[0];
  if(!a||v.ship)return [.12,1.23,15,0,1.28,-3.5,42];
  const dx=a.seat.x-a.x,dz=a.seat.z-a.z;
  const direction=dx>0?-1:1;
  const az=direction*(Math.abs(dx)>.47?.84:(dz>0?2.62:.52));
  return [az,1.198,4.38,a.x+dx*.79,1.315,a.z+dz*.79,42]
 }
 // Paint an illuminated street in the plane of the existing Mong Kok windows.
 function oldStreet(c,w,h){
  const wash=c.createLinearGradient(0,0,0,h);
  for(const [y,k] of [[0,'#142147'],[.41,'#483573'],[.69,'#be5761'],[1,'#f9a352']])wash.addColorStop(y,k);
  rect(c,0,0,w,h,wash);
  for(let i=1;i<77;i++)circ(c,(301*i)%w,17+(431*i)%88,i%3?.83:1.6,'#ffeabe');
  circ(c,853,64,27,'#ffe9b4');circ(c,843,58,26,'#3b3268');
  for(let i=0;i<46;i++){
   const y=93+sin(i*.6)*21+(i*83)%71;
   rect(c,29*i,y,27,230,'#34335b');
   for(let j=0;j<6;j++)rect(c,29*i+5,y+j*10+7,15,2,(i*17+j)%3?'#ab7885':'#ffe497')
  }
  for(let i=0;i<16;i++){
   const x=i*82,y=99+((i+11)*121%89),tint=['#16253e','#26324f','#282943'][i%3];
   rect(c,x,y,81,254,tint);rect(c,x-3,y,87,5,'#8984a1');
   rect(c,x+7,y-11,34,11,tint);rect(c,x+9,y-9,3,9,'#807793');
   for(let j=0;j<7;j++)for(let k=0;k<4;k++){
    const X=x+8+17*k,Y=y+14+j*25;
    rect(c,X,Y,12,14,['#fdb753','#63c8bb','#313f62','#424266','#ffe8a8'][(i+7*j+k*3)%5]);
    rect(c,X+6,Y,1,14,tint);rect(c,X-1,Y+14,14,3,'#666284')
   }
   if(i%2){
    c.save();const col=i%4===1?'#ff5464':'#68ffe2';
    c.shadowColor=col;c.shadowBlur=12;
    rect(c,x-7,y+18,32,79,'#211c3b');edge(c,x-7,y+18,32,79,col,3);
    const title=['冰室','茶莊','餅家','戲院'][i>>1&3];
    type(c,title[0],x+9,y+43,22,col,27);type(c,title[1],x+9,y+72,22,col,27);c.restore()
   }
  }
 }
 function streetGlow(v,level){
  if(!nightSky)nightSky=panel(layer,paint('mongKokNight',1280,320,oldStreet,false,true),34.8,6.35,0,6.81,back460(-9.374),0);
  nightSky.visible=v.local&&!v.theme&&level>.31;
  nightSky.material.opacity=clamp((level-.31)/.69)
 }

 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function tick(){
  const v=view(),t=v.time,quiet=reduced.matches;
  for(const p of pools.values())p.n=0;
  dress(v);
  if(!quiet&&v.local&&t>=celebrate80&&t-celebrate80<1.55)for(let j=-3;j<=3;j++)sparkle(j,MKSpace460.passY+.24+(t-celebrate80)*.68,MKSpace460.passZ+.38,sin(PI*(t-celebrate80)/1.55));
  shifts(v,t,quiet);dirty(v,t,quiet);cash(v,t,quiet);kitchen(v,t,quiet);
  if(!v.ship){
   for(const w of v.staff)runner(w,t,quiet);
   diners(v,t,quiet)
  }
  landing(t,quiet);stageLight(v);if(!v.gpu782)pose(v,t,quiet);
  for(const w of v.staff)if(w.char.group.visible&&w.char.staff420&&w.state!=='clearing')w.char.staff420.pose(t,quiet,w);
  for(const p of pools.values())for(let i=p.n;i<p.arr.length;i++)p.arr[i].visible=false
 }
 function reset(){
  charges.length=drops.length=0;tillAt=bellAt=-100;
  for(const s of view().stations)lastDone.delete(s);
  for(const p of pools.values())for(const a of p.arr)a.visible=false
 }
 return {tick,paid,serve,finish,table,tray,reset,portrait,
  refresh570(){const v=view();dress(v);stageLight(v)},
  pick:(w,t)=>picked.set(w,t),
  friend(g,c){let a=extra.get(g);if(!a)extra.set(g,a=[]);a.push(c)}
 }
}

function walk77({dn,pn,cn,Et,mkEdge,mkFurnPos,mkSeatSlots,mkJoins,mkJoining,mkSeatPoint},pad=.39,preview=false,draft=null){
// The dining set includes its chairs. Reserve their physical extents once,
// then fit a walking cat around them. Reaching a seat uses a separate check.
pad=Math.min(pad,.285);
const furniture=draft?draft.map(o=>({...o,table:dn[o.type].seat?o:null})):pn;
const tables=draft?draft.filter(o=>dn[o.type].seat):cn;
const enclosed=new Set();
const W=273,H=157,N=W*H,midX=136,origin=MKSpace460.gridZ,blocks=[],solid=new Uint8Array(N),queue=new Int32Array(N);
const X=i=>(i%W-midX)/8,Z=i=>Math.floor(i/W)/8+origin;
const pos=(x,z)=>Math.round((z-origin)*8)*W+midX+Math.round(x*8);
const pt=i=>({x:X(i),z:Z(i)});
function box(x,y,z,t,owner,slot){
const a=x-pad,b=y+pad,c=z-pad,d=t+pad;
blocks.push([a,b,c,d,owner,slot]);
const l=Math.max(0,Math.ceil(a*8+midX)),r=Math.min(W-1,Math.floor(b*8+midX));
for(let j=Math.max(0,Math.ceil((c-origin)*8));j<H&&j/8+origin<=d;j++)
if(l<=r)solid.fill(1,j*W+l,j*W+r+1);
}
for(const b of Et)if(!b.decorId&&b.z1>origin-pad)box(b.x0,b.x1,b.z0,b.z1);
const rail=mkEdge()+.46;
// No public shortcuts behind the dining walls. Service doors are separate destinations.
for(const k of [-1,1]){
 const span=(l,r,a,b)=>box(k>0?l:-r,k>0?r:-l,a,b);
 span(rail,17.1,-1.68,1.45);
 span(MKSpace460.roomX-2.22,17.1,.12,6.78)
}
box(1.68,3.40,rail+.19,rail+1.13);

for(const o of furniture){
const rect=(w,h,u=0,v=0,slot=-1)=>{
const p=mkFurnPos(o.x,o.z,o.rot,[u,v]);
if(o.rot%2)[w,h]=[h,w];
box(p.x-w,p.x+w,p.z-h,p.z+h,o.table,slot);
};
if(o.type==='wood'||o.type==='table'){
if(o.type==='wood')rect(.84,.69);
else rect(.80,.80);
for(const [i,[x,z]] of mkSeatSlots(o.type).entries())rect(.36,o.type==='wood'?.287:.337,x,Math.sign(z)*(o.type==='wood'?1.013:.964),i);
for(const b of furniture)if(b!==o&&mkJoins(o,b)&&(o.rot%2?o.z<b.z:o.x<b.x)&&
o.table.book?.some(a=>a.extras&&(preview||!mkJoining.has(a.extras))&&a.places.some(({t})=>t===b.table))){
const x=(o.x+b.x)/2,z=(o.z+b.z)/2,u=o.rot%2?.67:.52,v=o.rot%2?.52:.67;
box(x-u,x+u,z-v,z+v);
}
}else if(o.type==='snug572'||o.type==='view572'){
 if(o.type==='snug572')rect(.755,.6);else rect(1.18,.596,0,-.418);
 for(const [i,[x,z]] of mkSeatSlots(o.type).entries()){
  if(o.type==='snug572')rect(.776,.386,x,z,i);
  else rect(.364,.364,x,z,i)
 }
}else if(o.type==='booth'){
rect(1.18,.62);
for(const [i,[x,z]] of mkSeatSlots(o.type).entries())rect(.659,.341,Math.sign(x)*.659,Math.sign(z)*1.006,i);
}else if(o.type==='large'||o.type==='long'){
if(o.type==='large')rect(1.14,1.14);else rect(2.23,.75);
for(const [i,[x,z]] of mkSeatSlots(o.type).entries()){
if(o.type==='large')rect(.367,.367,x,z,i);
else rect(.354,.323,x,z*.938,i);
}
}else if(o.type==='bar')rect(.646,.53,0,-.32),rect(.335,.33,0,.634,0);
else if(o.type==='chair')rect(.44,.461);
else if(o.type==='counter')rect(1.4,.60,0,.02),rect(1.08,.32,0,.82);
else rect(dn[o.type].w/2,dn[o.type].d/2);
}
function free(x,z,y,t,chair,slot){
const dx=y-x,dz=t-z;
for(let [a,b,c,d,owner,k] of blocks){


if(chair&&k>=0&&owner!==chair){const e=Math.max(0,pad-.27);a+=e;b-=e;c+=e;d-=e}
if(chair&&owner===chair&&k===-1){a+=pad-.04;b-=pad-.04;c+=pad-.04;d-=pad-.04}
if(x<a&&y<a||x>b&&y>b||z<c&&t<c||z>d&&t>d)continue;
if(chair&&owner===chair&&k>=0&&(slot===k||chair.type==='booth'&&Math.floor(k/2)===Math.floor(slot/2)))continue;
if(!dx||!dz)return false;
if(Math.max(((dx>0?a:b)-x)/dx,((dz>0?c:d)-z)/dz)<=Math.min(((dx>0?b:a)-x)/dx,((dz>0?d:c)-z)/dz))return false;
}
return true;
}


const steps=[1,-1,W,-W,W+1,W-1,-W+1,-W-1];
const adj782=new Uint8Array(N);
function edges782(i){
 const x=i%W;
 const r=x<W-1&&!solid[i+1],l=x>0&&!solid[i-1],d=i+W<N&&!solid[i+W],u=i>=W&&!solid[i-W];
 return (r?1:0)|(l?2:0)|(d?4:0)|(u?8:0)|(d&&r&&!solid[i+W+1]?16:0)|
 (d&&l&&!solid[i+W-1]?32:0)|(u&&r&&!solid[i-W+1]?64:0)|(u&&l&&!solid[i-W-1]?128:0)
}
function flood(list){
const next=new Int32Array(N).fill(-1),cost=new Float32Array(N);
let n=0;
for(const i of list)if(next[i]===-1&&!solid[i]){next[i]=i;queue[n++]=i}
for(let k=0;k<n;k++){
const i=queue[k],base=cost[i];
let mask=adj782[i]||(adj782[i]=edges782(i));
while(mask){
const idx=31-Math.clz32(mask&-mask),j=i+steps[idx];mask&=mask-1;
const d=base+(idx>3?1.414214:1);
if(next[j]!==-1&&cost[j]<=d+.0001)continue;
if(next[j]===-1)queue[n++]=j;
next[j]=i;cost[j]=d;
}
}
return {next,cost,n};
}
const street=pos(0,guestGate460(mkEdge())),home=flood([street]),nodes=queue.slice(0,home.n);
function nearest(x,z){
const i=pos(x,z);
if(home.next[i]>=0&&Math.abs(X(i)-x)<.07&&free(x,z,X(i),Z(i)))return i;
const connected=free(x,z,x,z);let best=Infinity,at=street;
for(let k=0;k<nodes.length;k++){
const j=nodes[k],d=(X(j)-x)**2+(Z(j)-z)**2;
if(d<best&&(!connected||d>1||free(x,z,X(j),Z(j)))){best=d;at=j}
}
return at;
}
const sides=new Map(),seats=new Map(),fields=new Map();
let blocked=0;
for(const t of tables){
const ends=new Set(),fallback=new Set();
for(const [a,b,c,d,owner,k] of blocks){
if(owner!==t)continue;

function spot(x,z){
const i=pos(x,z);if(!(home.next[i]>=0))return;
fallback.add(i);
if(k===-1)ends.add(i);
}
for(let x=a+.055;x<b;x+=.21){spot(x,c-.075);spot(x,d+.075)}
for(let z=c+.055;z<d;z+=.21){spot(a-.075,z);spot(b+.075,z)}
}

const reach={snug572:1.94,view572:2.01,wood:1.94,table:2.04,bar:1.72,long:2.7,large:2.50,booth:2.13}[t.type];
for(const i of fallback)if(Math.hypot(X(i)-t.x,Z(i)-t.z)<=reach)ends.add(i);
if(!ends.size)for(const i of fallback)ends.add(i);
if(!ends.size){blocked++;enclosed.add(t);ends.add(nearest(t.x,t.z))}
sides.set(t,[...ends]);
}
function seatSide(t,k){
const key=tables.indexOf(t)*10+k;
if(seats.has(key))return seats.get(key);
const s=mkSeatPoint(t.type,t.x,t.z,t.rot,k);
let dest=-1,best=Infinity,screened=true;
const center=pos(s.x,s.z);
for(let v=-11;v<=11;v++)for(let u=-11;u<=11;u++){
const i=center+v*W+u;if(!(home.next[i]>=0))continue;
const x=X(i),z=Z(i),dx=x-s.x,dz=z-s.z,d=Math.hypot(dx,dz);
if(d>1.42)continue;

const angle=t.type==='large'?Math.atan2(s.x-t.x,s.z-t.z):t.rot*Math.PI/2;
const rear=Math.abs(dx*Math.sin(angle)+dz*Math.cos(angle));
const score=d+rear*.74+home.cost[i]*.015;
if(score<best&&free(x,z,s.x,s.z,t,k)){best=score;dest=i;screened=false}
}
if(dest<0)dest=nearest(s.x,s.z);
const result={...pt(dest),screened,i:dest,cost:home.cost[dest]*.125};seats.set(key,result);return result;
}
function field(x,z,table){
const goals=table?.places?table.places.flatMap(({t})=>sides.get(t)||[]):[];
if(!goals.length)goals.push(nearest(x,z));
const key=goals.join(',');
let f=fields.get(key);
if(!f){
f=goals.length===1&&goals[0]===street?home:flood(goals);
if(fields.size>38)fields.delete(fields.keys().next().value);
fields.set(key,f);
}
return f;
}
function plan(p,x,z,table){
const direct=!table?.places&&nearest(x,z);
if(direct!==false&&free(p.x,p.z,X(direct),Z(direct)))return [pt(direct)];
const start=nearest(p.x,p.z);
const {next}=field(x,z,table);
const points=[start];
let i=start;
while(next[i]>=0&&i!==next[i]&&points.length<N){i=next[i];points.push(i)}
const path=[];
let last=p;
for(let j=0;j<points.length;){
let a=points.length-1;
while(a>j&&!free(last.x,last.z,X(points[a]),Z(points[a])))a--;
last=pt(points[a]);path.push(last);j=a+1;
}
return path;
}
function cost(p,x,z,table){
return field(x,z,table).cost[nearest(p.x,p.z)]/8;
}
function safe(p){
const i=nearest(p.x,p.z);
return Math.hypot(X(i)-p.x,Z(i)-p.z)<=.14&&free(p.x,p.z,X(i),Z(i));
}
// Flood must reach the actual service strip, never a nearest tile on the other side.
const pass=[-7,-3,0,3,7].every(bay=>home.next[pos(bay*MKSpace460.pitch,MKSpace460.doorZ)]>=0);
return {plan,cost,nearest,X,Z,safe,pad,blocked,enclosed,free,seatSide,pass};
}



// Facilities use their own doorway paths. Only an idle, empty-handed runner can sign for stock.
function createRooms77(g){
const {K,I,J,Se,W,Ha,Si,de,tt,X,Dr,go,walk}=g;
const panel=de('rooms77'),action=de('facility77'),blocked=de('obstruct77');
const fee=4800,gate=-MKSpace460.roomX,bay=MKSpace460.roomX;
let covers,standby;
let currentShop,lastMap,carrier,hold=false,waiting=[],active=[null,null],away=[],truck=null,delivery,door,water,sign,light,working=0;
const activeShop=()=>g.here()&&g.here().mode60!=='ship';
function data(){
 const s=g.here();return s.rooms77??={units:1,due:65,cool:0,total:0,visits:0,press:0,stock:false}
}
function reset(){
 for(const who of [...waiting,...active,...away,truck])if(who)release(who);
 waiting=[];active=[null,null];away=[];carrier=truck=null;
 for(const w of g.staff())if(w.trip77){
  w.path=[];w.task=null;w.cb=null;w.state='idle';delete w.trip77
 }
 currentShop=null;lastMap=null;working=0;hold=false;blocked.hidden=true;
 if(delivery)delivery.visible=false
}
function restore(){
 if(!activeShop())return;
 currentShop=g.here();let s=g.here(),a=data();
 if(!a||typeof a!=='object'||Array.isArray(a)){delete s.rooms77;a=data()}
 a.units=a.units===2?2:1;
 for(const [k,n,max] of [['due',65,180],['cool',0,60],['total',0,1e8],['visits',0,1e8],['press',0,4]]){
 if(!Number.isFinite(a[k])||a[k]<0||a[k]>max)a[k]=n
 }
 a.stock=a.stock===true;
 if(g.clean()<=55)g.R0();
 if(Array.isArray(a.queue)){
  for(const id of a.queue.slice(0,8))if(Number.isInteger(id)&&id>=-1&&id<100)join(actor(id),true)
 }
 if(a.stock)drop(true);
}
function obstructed(){
 if(!activeShop()){blocked.hidden=true;lastMap=null;return false}
 const m=g.map();
 if(lastMap!==m){lastMap=m;
  hold=!m.pass||m.blocked>0;
  blocked.hidden=!hold;
  if(hold)blocked.textContent=(!m.pass?'去唔到出餐口':m.blocked+' 張枱送唔到餐')+' · 暫停營業，撳此移位'
 }
 return hold
}
blocked.onclick=()=>{Dr('overview');g.seat()};
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
function status(box){
 if(box.dataset.first180==='1'||box.dataset.practice200==='1')return;
 const tally=g.jobs().filter(j=>j.type==='serve'&&j.snap?.cooked).length;
 const label=box.querySelector('.live77');
 const urgent=g.here()?.group78;const text=urgent?.stage==='run'?'團購剩 '+Math.max(0,Math.ceil(urgent.left))+' 秒 · 待取 '+tally:g.clock()+' · '+g.guests().filter(p=>p.state!=='leave').length+ ' 枱 · 待取 '+tally;
 if(label&&label.textContent!==mkText300(text))label.textContent=text
}
function hud(name){
 if(name!=='toilet'&&name!=='stock77')return;
 const s=data(),wc=name==='toilet',pending=waiting.length;
 const text=wc?'洗手間　'+active.filter(Boolean).length+' / '+s.units+' 使用中 · '+pending+' 等候':
 '倉庫　'+(carrier?'樓面點貨中':s.stock?'等樓面簽收':truck&&!truck.leaving&&!truck.waiting?'送貨到店':s.cool>0?'鮮貨 '+Math.ceil(s.cool)+' 秒':Math.ceil(s.due)+' 秒後到貨');
 const detail=wc?'清潔度 '+Math.ceil(g.clean())+'% · '+(s.units===1?'擴建 $4,800，可同時接待兩位':'已擴建 · 樓面自動清潔'):
 '已收 '+s.total+' 批 · 簽收後 60 秒，新堂食單食材成本率最多減 2 個百分點';
 const a=panel.querySelector('b'),b=panel.querySelector('small');
 if(a.textContent!==mkText300(text))a.textContent=text;
 if(b.textContent!==mkText300(detail))b.textContent=detail;
 action.hidden=!wc||s.units===2;
 if(wc&&s.units===1){
  const can=g.cash()>=fee;
  const msg=can?'擴建 $4,800':'欠 $'+Math.ceil(fee-g.cash()).toLocaleString('en-US');
  if(action.textContent!==mkText300(msg))action.textContent=msg;
  action.disabled=!can
 }
}
function view(name){
 const on=name==='toilet'||name==='stock77';
 document.body.classList.toggle('rooms77',on);panel.hidden=!on;
 if(on)hud(name)
}
function buy(){
 const s=data();if(g.mode()!=='toilet'||!activeShop()||s.units!==1||g.cash()<fee||g.guide()||g.world().sleeping)return false;
 const ok=g.world().do522(()=>{tt(g.cash()-fee);s.units=2});
 if(ok){hud('toilet');X('第二格洗手間開放 · 可同時接待兩位')}
 return !!ok
}
action.onclick=buy;
function release(a){
 const root=a.char.group;
 K.remove(root);root.traverse(m=>{if(m.isMesh&&!g.js.has(m.geometry))m.geometry.dispose()})
}
function actor(id,driver=false){
 const c=Ha(driver?{outfit:0xde672b,hat:'cap',hatColor:0xe88224,scale:.56,fur:0xffcc98}:
 {guest400:Math.abs(id)%6,scale:.395});
 K.add(c.group);c.group.position.set(driver?16.8:0,0,driver?9.86:g.pavement());
 return {char:c,speed:2.35,path:[],id}
}
function route(a,coords,cb){
 a.path=coords.map(([x,z])=>({x,z}));a.cb=cb
}
function queueSave(){
 const s=data();s.queue=[...active.filter(a=>a&&!a.washed),...waiting].map(a=>a.id)
}
function join(a,restored=false){
 if(waiting.length>=6){release(a);return}
 const i=waiting.length;
 a.state='queue';waiting.push(a);
 if(restored)a.char.group.position.set(gate,.01,7.53+i*.78);
 else route(a,[[0,g.pavement()],[gate,g.pavement()],[gate,7.53+i*.78]],null)
}
function arrive(n){
 if(!activeShop()||g.guide()||waiting.length>=6)return false;
 const s=data();
 if(n){
  if(waiting.length>=3)return false;
  const count=Math.max(1,Math.min(8,n.party||1));
  const drinks=n.items?.filter(i=>[0,1,9].includes(i.idx)).length||0;
  const prob=drinks>=count*2?.12:n.eatPlan>=15?.15:g.breakfast()?.05:.08;
  s.draw78=(Math.imul(1664525,Number.isSafeInteger(s.draw78)?s.draw78:Math.floor(Math.random()*4294967296))+1013904223)>>>0;
  if(s.draw78/4294967296>=Math.min(.22,1-Math.pow(1-prob,count)))return false
 }
 join(n?{char:n.char,id:n.look??0,speed:2.45}:actor(-1));queueSave();return true
}
function depart(a,slot){
 a.washed=true;const s=data();s.visits++;
 g.Kl(Math.max(0,g.clean()-(s.units===1?14:8)));
 if(g.clean()<=55)g.R0();
 route(a,[[gate+.23,5.79],[gate+.23,7.18],[gate+.68,7.61]],()=>{
  active[slot]=null;away.push(a);route(a,[[gate+.68,10.3],[-17.5,10.3]],()=>{release(a);away.splice(away.indexOf(a),1)})
 });
 queueSave()
}
function publicStep(dt,t){
 const s=data();
 for(const [i,a] of waiting.entries()){
  const p=a.char.group.position;
  if(!a.path.length&&Math.abs(p.z-7.53-i*.78)>.05)route(a,[[gate,7.53+i*.78]],null);
  if(!walk(a,dt,t,'walk')){Si(a.char,t,'idle');a.char.group.rotation.y=Math.PI;
   if(!quiet.matches)a.char.head.rotation.z=Math.sin(t*2+i)*.08
  }
 }
 for(let i=0;i<2;i++){
  const a=active[i],z=i?3.65:1.55;
  if(a){
   if(walk(a,dt,t,'walk'))continue;
   a.seconds-=dt;
   if(a.stage==='inside'){
    if(a.seconds<=0){a.char.group.visible=true;a.stage='walk';
     route(a,[[gate,z],[gate+.5,z+.15]],()=>{a.stage='wash';a.seconds=2.2})
    }
   }else if(a.stage==='wash'){
    Si(a.char,t,'cook');a.char.group.rotation.y=Math.PI/2;
    if(!quiet.matches){a.char.armL.rotation.x=-1.3+.12*Math.sin(14*t);a.char.armR.rotation.x=-1.3-.12*Math.sin(14*t)}
    if(a.seconds<=0){a.stage='out';depart(a,i)}
   }
  }else if(i<s.units&&waiting.length&&!waiting[0].path.length){
   const p=active[i]=waiting.shift();
   p.stage='walk';route(p,[[gate-.08,6],[gate-.08,z],[gate-.51,z]],()=>{
    p.char.group.rotation.y=-Math.PI/2;p.char.group.visible=false;p.stage='inside';p.seconds=8+(s.visits%3)
   })
  }
 }
 for(const a of [...away])walk(a,dt,t,'walk')
}
function box(parent,x,y,z){
 const o=new Se();parent.add(o);o.position.set(x,y,z);
 I(o,.77,.56,.52,0,0,0,0xd79045);I(o,.15,.57,.53,0,0,0,0xffce75);
 I(o,.33,.2,.014,-.13,0,.267,0xfff5cc);
 for(let i=0;i<4;i++)I(o,.025,.1,.015,-.24+.047*i,0,.28,0x75361b);
 g.ii(o);return o
}
function art(){
 if(delivery)return;
 delivery=box(K,bay-.72,.375,6.05);
 delivery.visible=false;covers=[];door=[];light=[];water=[];
 for(let i=0;i<2;i++){
 const z=i?3.65:1.55;
 const hood=covers[i]=new Se();g.at.add(hood);
 I(hood,1.52,.10,1.88,-1.29,1.65,z-3.4,0x266b64);
 I(hood,1.53,.066,1.9,-1.29,1.72,z-3.4,0xf6c65c);
 const plaque=g.ai('使用中',1.46,.6,'#23655a','#fff4cc');
 plaque.position.set(-1.29,1.772,z-3.4);plaque.rotation.x=-Math.PI/2;hood.add(plaque);
 if(i){
  standby=g.ai('待擴建',1.46,.6,'#87572a','#fff4cc');
  standby.position.copy(plaque.position);standby.rotation.x=-Math.PI/2;hood.add(standby)
 }
 hood.userData.label=plaque;
 door[i]=I(g.at,.075,1.58,1.51,-.54,.86,z-3.4,0x257d72);
 sign=I(g.at,.087,.095,1.51,-.54,1.62,z-3.4,0xf6c65c);
 light[i]=I(g.at,.12,.16,.27,-.5,1.32,z-3.4,0x8bdf77);
 water[i]=I(g.at,.055,.37,.06,1.34,1.1,z-3.23,0x70cee8)
 }
}
function drop(restore=false){
 art();
 if(restore){delivery.visible=true;return}
 truck=actor(1,true);
 truck.parcel=box(truck.char.group,0,.9,.75);
 route(truck,[[bay,9.86],[bay,7.18],[bay,6.1]],()=>{
  truck.parcel.visible=false;delivery.visible=true;data().stock=true;
  route(truck,[[bay+.74,5.90]],()=>{truck.waiting=true;truck.char.group.rotation.y=-1.5})
 })
}
function start(w,type){
 const clean=type==='clean',x=clean?gate:bay;
 if(!clean){carrier=w;w.task={type:'receive77'}}
 w.trip77={type,x,stage:'approach'};
 go(w,[[x,7.52]],()=>{
  const trip=w.trip77;if(!trip)return;trip.stage='enter';
  route(w,[[x,6.84],[x,clean?5.1:6]],()=>{
   trip.stage='work';trip.left=clean?2.4:1.6
  })
 })
}
function worker(w,dt,t){
 const a=w.trip77;if(!a||a.stage==='approach')return false;
 if(walk(w,dt,t,'walk'))return true;
 const clean=a.type==='clean';
 Si(w.char,t,'cook');w.char.group.rotation.y=clean?-1.5:-1.1;
 a.left-=dt;
 if(a.left<=0){
  if(clean){g.Kl(100);g.Un('洗手間已清潔',gate,2,5.2,'#14532d')}
  else{
   const s=data();
   if(s.stock){s.stock=false;s.cool=60;s.due=155;s.total++;delivery.visible=false;g.Un('簽收鮮貨',bay,2,5.8,'#14532d')}
  }
  a.stage='back';route(w,[[a.x,6.86],[a.x,7.52]],()=>{
   if(carrier===w)carrier=null;
   w.task=null;w.state='idle';w.walkMap=null;delete w.trip77
  })
 }
 return true
}
function tick(dt,t){
 if(activeShop()&&currentShop!==g.here()){reset();restore()}
 const s=data();
 if(!activeShop()){if(truck||waiting.length||active.some(Boolean)||carrier)reset();if(delivery)delivery.visible=false;return}
 if(g.guide())return;
 art();
 if(carrier&&!g.staff().includes(carrier))carrier=null;
 if(s.cool>0)s.cool=Math.max(0,s.cool-dt);
 if(!s.stock&&!truck){s.due=Math.max(0,s.due-dt);if(s.due===0)drop()}
 if(truck&&truck.waiting&&!s.stock&&!carrier){
  truck.waiting=false;truck.leaving=true;route(truck,[[bay+.28,6.38],[bay+.28,7.44],[bay,9.86],[16.9,9.86]],()=>{release(truck);truck=null})
 }
 if(truck&&!walk(truck,dt,t,'walk'))Si(truck.char,t,carrier?'cook':'idle');
 if(s.stock&&!carrier&&(!truck||truck.waiting)&&g.stock390?.()!==false){
  const free=g.staff().filter(w=>w.state==='idle'&&!w.task&&!w.tray.visible&&g.who(w));
  const urgent=g.jobs().some(j=>j.type==='serve'&&j.snap?.cooked||j.type==='clear');
  working+=dt;
  if(free.length&&!urgent){
   let w=free.at(-1);start(w,'receive77');working=0
  }
 }
 publicStep(dt,t);
 for(let i=0;i<2;i++){
  const closed=i>=s.units;
  door[i].visible=covers[i].visible=closed||!!active[i];
  covers[i].userData.label.visible=!closed;
  if(i)standby.visible=closed;
  light[i].visible=!!active[i];
  water[i].visible=active[i]?.stage==='wash'
 }
 hud(g.mode())
}
return {tick,reset,restore,start,worker,view,buy,arrive,obstructed,status,stats:()=>({waiting:waiting.length,busy:active.filter(Boolean).length,carrier:!!carrier})}
}


function demand80(mkDistrict,city,mkHome67,dayView67){return (()=>{
const names={breakfast:'早餐',lunch:'午餐',tea:'下午茶',dinner:'晚餐'};
const keys=Object.keys(names);

const odds={
breakfast:[600,280,70,30,10,10,0,0],
lunch:[420,310,130,90,20,20,5,5],
tea:[350,390,130,80,20,20,5,5],
dinner:[180,300,180,190,60,50,20,20]
};
const drinks=new Set(['milktea','coffee','redbean']);
const sides=new Set(['pinebun','eggtart','dessert','frenchtoast']);
const share=[0,0,.20,.60,1.20,1.80,2.40,3.08,4];
function period(seconds=0){return keys[Math.floor(Math.max(0,seconds)/180)%4]}
function sample(key){const a=mkDistrict.peak(city(),key);if(a){let n=100*Math.random();return 1+a[3].findIndex(w=>(n-=w)<0)}
let roll=Math.random()*1000,size=1;
for(const value of odds[key]||odds.breakfast){if(roll<value)return size;roll-=value;size++}
return 8;
}
function order(party,unlocked,rush,special,weight,key,type,load){const market=mkHome67()?dayView67().r:null;const area=mkDistrict.peak(city(),key);
if(!unlocked.length)return [];
const n=Math.max(1,Math.min(8,Math.floor(party)||1)),items=[];
const cups=[],light=[],mains=[],weights=new Map(),queued=new Map();
for(const s of unlocked){
(drinks.has(s.id)?cups:sides.has(s.id)?light:mains).push(s);
queued.set(s,load?.(s)||0);
weights.set(s,(market?.fav.includes(s.idx)?1.65:area?.[4].includes(s.idx)?1.9:1)*(Number(weight?.(s))||1)*(special>=0&&s.idx===special?2.2:1));
}
function add(pool){

const mass=pool.map(s=>weights.get(s)*(items.includes(s)?.55:1)/(load?1+Math.max(0,queued.get(s)-1)*.65:1));
let roll=Math.random()*mass.reduce((sum,w)=>sum+w,0);
for(let i=0;i<pool.length;i++)if((roll-=mass[i])<0){const s=pool[i];queued.set(s,queued.get(s)+1);return items.push(s)}
items.push(pool[0]);
}
if(!mains.length&&!light.length){
for(let i=0;i<n;i++)add(cups);
return items;
}
const kid=n>=3&&Math.random()<(key==='dinner'?.35:.12);
const snacks=area?.[5]??{breakfast:.55,lunch:.12,tea:.78,dinner:.11}[key]??.25;
const drinkChance=Math.min(1,(!mains.length&&light.length>=2?2.04:2.4)*cups.length/unlocked.length);
for(let i=0;i<n;i++){
const child=kid&&i===n-1;if(area&&cups.length&&Math.random()<area[6]){add(!mains.length||light.length&&Math.random()<snacks?light:mains);add(cups);continue;}

if(!mains.length&&cups.length&&Math.random()<(light.length===1?.50:.35)){
add(Math.random()<(light.length===1?.72:.55)?cups:light);continue;
}


let bias=0;
if(load&&light.length&&mains.length){
const lag=Math.min(...mains.map(s=>queued.get(s)))-Math.min(...light.map(s=>queued.get(s)));
bias=Math.min(.78,Math.max(0,lag-1)*.24);
}
add(!mains.length||light.length&&(child||Math.random()<snacks+bias*(1-snacks))?light:mains);
if(Math.random()<(child?.55:(market?.second??.98))){
const side=light.filter(s=>s!==items[items.length-1]);
if(cups.length&&(!side.length||Math.random()<drinkChance*(market?.cup??1)))add(cups);
else if(side.length)add(side);
}
}


if(n>1&&light.length){
const slots=Math.ceil(n/2)+1;
const factor={breakfast:.84,lunch:.70,tea:1.22,dinner:1.24}[key]??1;
const chance=(share[n]*factor*(mains.length?1:.76)+((type==='booth'||type==='snug572')?.16:0)+(rush?.12:0))/slots;
for(let i=0;i<slots;i++)if(Math.random()<chance)add(light);
}
return items;
}

function profile(max,menu,capacity){
let fit=0,total=0;
for(const mix of Object.keys(odds).map(k=>{const i=city(),r=mkDistrict.peak(i,k);return odds[k].map((w,j)=>(r?(r[3][j]||0)*10:w)*mkDistrict.pace(i,k)/mkDistrict.average(i))}))for(let i=0;i<max;i++){
fit+=mix[i]/4000;total+=mix[i]*(i+1)/4000;
}
const size=total/(fit||1);
const bakery=menu.filter(s=>sides.has(s.id)).length;
const only=menu.every(s=>drinks.has(s.id));
const lite=menu.every(s=>drinks.has(s.id)||sides.has(s.id));
const items=only?size:size*(lite?bakery===1?1.5:1.65:1.98)+(bakery?Math.max(0,size-1)*.25:0);
return {fit:Math.min(1,fit),items,cycle:Math.max(28,33+items*4-Math.min(5,capacity))};
}
return {names,period,sample,order,profile};
})();}


// Mong Kok group orders share real stove slots. Only packed orders settle, never dining bills.
function groupOrders78(g){
 const {p,w,st,h,jobs}=g,here=()=>w.here522(),live=()=>p.enabled()&&!w.sleeping&&w.unlocked110(28);
 let open=false,seen,detailKey,heldPack=null,receipt=null,spent=0;
 const packingTime=1.5,delay=5;
 const cancel=()=>{heldPack=null;spent=0};
 const cost=a=>Math.round(a.lines.reduce((n,l)=>n+l.price*.34,0)*100)/100;
 const complete=a=>a.lines.every(l=>l.done);
 const possible=a=>a?.stage==='run'&&a.fast&&a.left>0&&hands(a)<2&&a.lines.some(l=>l.done&&!l.help);
 function startPack(seq){
  const a=here()?.group78;
  if(!live()||!h.live()||h.brewing()||a?.seq!==seq||!possible(a)||heldPack)return false;
  heldPack=a;spent=0;a.packMode79=true;
  for(const j of jobs())if(j.rush78)j.keep78=false;
  return true
 }
 function pack(a,dt){
  if(!heldPack)return;
  if(heldPack!==a||!possible(a)||!h.live()||h.brewing())return cancel();
  spent+=dt;
  if(spent+1e-7<packingTime)return;
  const l=a.lines.find(l=>l.done&&!l.help);
  l.help=l.pack79=true;spent=Math.max(0,spent-packingTime);
  if(!possible(a))cancel()
 }
 function status(){
  const a=here()?.group78;
  if(!a||a.stage!=='run'||a.left<0)return '已超時 · 團購冇收費';
  if(!a.fast)return '普通團購 · 齊餐自動交貨';
  const n=hands(a)+jobs().filter(j=>j.rush78&&j.snap?.handCook70&&!a.lines[j.slot78].done).length;
  return n>=2?'幫手 2/2 · 齊餐有加急價':'幫手 '+n+'/2 · 仲可以打包'
 }
 function notify(text,won){
  receipt={text,won,ms:5200};seen=null
 }
 const markets=['花墟花店','彌敦道寫字樓','波鞋街街坊','旺角夜班車隊'];
 const state=()=>here().group78??={seq:0,left:8,stage:'idle',wins:0,miss:0};
 function build(a){
  const rows=st.filter(s=>s.unlocked&&w.onSale(s));
  if(rows.length<2)return;
  const phase=g.day().i;
  const main=rows.find(s=>s.idx===((a.seq%2||phase===1||phase===3)?6:0))||rows.find(s=>s.idx===0)||rows[0];
  const rest=rows.filter(s=>s!==main),side=rest[(phase+a.seq)%rest.length];
  const n=p.sold()<200?2:p.sold()<600?3:4;
  const lines=[];
  for(const dish of [main,side])for(let k=0;k<n+(dish===main?1:0);k++)
    lines.push({idx:dish.idx,price:dish.price,done:false});
  Object.assign(a,{seq:(a.seq+1)%1000000,stage:'offer',left:46,phase,lines,fast:false});
  open=false
 }
 function price(a,fast){
  const base=a.lines.reduce((n,x)=>n+x.price,0);
  return Math.round(base*(fast?2.15:1.55));
 }
 const fullTime=a=>a.lines.length===5?65:55;
 const shortTime=a=>a.lines.length===5?36:24;
 function reserved(a,i){
  return a.fast&&!a.packMode79&&a.left>shortTime(a)-8&&i<2&&[0,6].includes(a.lines[0].idx)
 }
 function enqueue(a){
  for(const [i,l] of a.lines.entries())if(!l.done){
   const s=st[l.idx];
   const z=l.snap?{...l.snap}:null;
   if(z?.crew70==='hand'){z.crew70='waiting';z.cat=null}
   const j=g.order({type:'serve',rush78:true,slot78:i,station:s,cust:{items:[s],party:1,terms:{service72:!!p.shift.active()}},snap:z},l.clock);
   j.keep78=reserved(a,i);jobs().push(j)
  }
  g.dirty()
 }
 function capture(s){
  const a=s.group78;if(a?.stage!=='run')return;
  for(const j of jobs())if(j.rush78){
   const l=a.lines[j.slot78];l.snap=j.snap?{...j.snap}:null;l.clock=g.snapshot(j)
  }
 }
 function restore(s){
  open=false;seen=detailKey=receipt=null;cancel();
  if(!h.local())return;
  const a=s.group78;
  if(a?.stage==='run')enqueue(a)
 }
 function choose(seq,kind){
  if(!live()||!h.live()||h.brewing()||!['pass','fast','normal'].includes(kind))return false;
  const a=state();if(a.stage!=='offer'||a.seq!==seq||a.left<=0)return false;
  if(kind!=='pass'&&!a.lines.every(l=>w.onSale(st[l.idx])))return false;
  const ok=w.do522(()=>{
   if(kind==='pass')return rest(a);
   a.stage='run';a.fast=kind==='fast';a.left=a.fast?shortTime(a):fullTime(a);
   a.cost=cost(a);delete a.grace79;
   enqueue(a)
  });
  open=false;
  if(ok&&kind==='normal')g.tell('團購開工 · 齊餐自動交貨');
  return ok
 }
 function rest(a){cancel();delete a.grace79;a.stage='idle';delete a.packMode79;a.left=152;delete a.lines;open=false}
 const hands=a=>a.lines.filter(x=>x.help).length;
 function settle(a){
  const won=complete(a)&&a.left>=-1e-7,fast=a.fast&&hands(a)>=2;
  if(won){
   const amount=price(a,fast),items=a.lines.map(l=>st[l.idx]);
   const billItems=a.lines.map(l=>({price:l.price,care72:l.care||0}));
   const ticket={items,billItems,earned79:{express:(amount-price(a,false))*100},terms:{foodTotal:a.cost,service72:true}};
   const net=g.pay(amount,ticket,a.lines);
   a.wins++;a.last=Math.round(net);
   w.netBook.group79={gross:amount,net:Math.round(net*100),count:a.lines.length,fast:!!fast,short:!!a.fast};
   notify((fast?'加急達標':a.fast?'幫手 '+hands(a)+'/2 · 按普通價':'團購完成')+' · 入帳 '+g.money(net),true)
  }else{
   a.miss++;notify('團購超時 · 齊咗 '+a.lines.filter(l=>l.done).length+'/'+a.lines.length+' 份 · 冇收費',false)
  }
  rest(a);g.dirty()
 }
 function step(dt){
  if(!live())return;if(!here().group78&&p.sold()<60)return;
  const a=state();
  // Only previously cooked items may be packed. A finished order is never lost while waiting for packing.
  if(a.stage==='run'&&a.left>0)pack(a,Math.min(a.left,dt));
  if(a.stage==='run'&&complete(a)){
   a.left=Math.max(0,a.left-dt);
   if(a.left<=1e-7||!a.fast||hands(a)>=2)settle(a);
   return
  }
  a.left-=dt;
  if(a.stage==='idle'){
   if(a.left<=0&&!g.day().rest&&!h.brewing())build(a);
   if(a.stage==='idle'&&a.left<0)a.left=2;
   return
  }
  if(a.stage==='offer'){
   if(a.left<=0||a.lines.some(l=>!w.onSale(st[l.idx])))rest(a);
   return
  }
  const q=jobs(),expired=a.left< -1e-7;
  let held=false;
  for(let i=q.length-1;i>=0;i--){
   const j=q[i];if(!j.rush78)continue;
   const l=a.lines[j.slot78],z=j.snap;
   j.keep78=reserved(a,j.slot78);
   if(z?.cooked){
    l.done=true;l.help=!!(z.handCook70||z.tapped78);l.care=z.care72||0;delete l.snap;delete l.clock;
   }else if(!expired)continue;
   else if(h.brewing(j)){held=true;continue}
   q.splice(i,1);g.dirty()
  }
  if(held){a.left=-1;return}
  if(!expired&&complete(a)&&a.fast&&hands(a)<2&&a.left>1e-7){
   a.left=Math.min(delay,a.left);a.grace79=true;return
  }
  if(expired||complete(a))settle(a)
 }
 function ui(dock,add,tea,roast,cup,cut){
  const wrap=add('div',dock,'group78'),pill=add('button',wrap,'call78'),card=add('div',wrap,'slip78');
  const join=add('button',wrap,'join78');
  const bag=add('button',wrap,'bag79'),notice=add('div',wrap,'paid79');
  let id79,shownAt=0;
  notice.setAttribute('role','status');notice.hidden=bag.hidden=true;bag.type='button';
  const release=()=>{cancel();id79=null};
  bag.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary||!startPack(here()?.group78?.seq))return;
   e.preventDefault();id79=e.pointerId;bag.setPointerCapture?.(e.pointerId)
  };
  bag.onpointercancel=bag.onpointerup=bag.onlostpointercapture=e=>{if(e.pointerId===id79)release()};
  bag.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)startPack(here()?.group78?.seq)}};
  bag.onkeyup=e=>{if(e.key===' '||e.key==='Enter')release()};
  bag.onblur=release;
  if(typeof window.addEventListener==='function')window.addEventListener('blur',release);
  join.type='button';join.hidden=wrap.hidden=card.hidden=true;
  function task(a){
   if(!a||a.stage!=='run'||!a.fast)return null;
   const drink=a.lines[0].idx===0;
   const j=drink?h.drink():h.roast();
   return j?.rush78?j:null
  }
  join.onclick=()=>{
   const j=task(here()?.group78);
   if(j){open=false;seen=null;(j.station.idx===0?tea:roast).open(j)}
  };
  const title=add('strong',card,'title78'),summary=add('div',card,'items78'),info=add('small',card,'rules78');
  const buttons=add('div',card,'choices78'),pass=add('button',buttons,'pass78'),normal=add('button',buttons,'normal78'),fast=add('button',buttons,'fast78');
  for(const b of [pill,pass,normal,fast])b.type='button';
  pass.textContent='略過';
  pill.onclick=()=>{release();open=!open;seen=null;refresh()};
  function refresh(flash){
   const a=here()?.group78,now=performance.now();
   const paid=receipt&&a?.stage==='idle'&&live()&&!h.brewing();
   if(paid&&!document.querySelector('dialog[open]')){
    receipt.ms-=Math.min(80,Math.max(0,now-shownAt));shownAt=now;
    if(receipt.ms<=0)receipt=null
   }
   wrap.hidden=!live()||!a||a.stage==='idle'&&!receipt||h.brewing();
   if(wrap.hidden){card.hidden=true;seen=null;dock.classList.remove('call79');return false}
   dock.classList.toggle('call79',!!flash&&!open);
   notice.hidden=!(paid&&receipt);pill.hidden=!notice.hidden;
   if(!notice.hidden){
    card.hidden=join.hidden=bag.hidden=true;
    if(notice.textContent!==mkText300(receipt.text))notice.textContent=receipt.text;
    notice.classList.toggle('fail79',!receipt.won);return !flash
   }
   const is=a.stage==='run',n=a.lines.filter(l=>l.done).length,left=Math.max(0,Math.ceil(a.left)),help=Math.min(2,hands(a));
   const own=is&&a.fast&&help<2&&[0,6].includes(a.lines[0].idx)?task(a):null;
   const keep=is&&a.fast&&!a.packMode79?Math.max(0,Math.ceil(a.left-shortTime(a)+8)):0;
   const canBag=possible(a)&&(!own||keep<=4||a.packMode79)&&
    (a.grace79||a.packMode79||a.lines.filter(l=>l.done&&!l.help).length>=2-help);
   bag.hidden=!canBag||open;
   if(!bag.hidden){
    const fill=heldPack?Math.min(100,Math.floor(100*spent/packingTime)):0;
    if(bag.dataset.fill!==String(fill)){bag.dataset.fill=String(fill);bag.style.setProperty('--progress79',fill+'%')}
    const label=heldPack?'打包 '+(Math.ceil((packingTime-spent)*10)/10).toFixed(1)+'秒':'按住打包';
    if(bag.textContent!==mkText300(label))bag.textContent=label
   }
   join.hidden=!own||open||!!canBag;
   if(!join.hidden){
    if(cup.job===own)cup.hidden=true;
    if(cut.job===own)cut.hidden=true;
    const desc=(own.station.idx===0?'沖茶':'斬料')+' ×'+h.portions(own)+(keep>4?' · '+(keep-4)+'秒':'');
    if(desc!==join.textContent)join.textContent=desc
   }
   const id=[a.seq,is,open,left,n,help].join('.');
   if(id===seen)return open||!flash;seen=id;
   pill.textContent=is?(a.grace79?'齊餐':(a.fast?'加急 ':'普通 ')+n+'/'+a.lines.length)+(a.fast?' · 幫手 '+help+'/2':'')+' · '+left+'秒 '+(open?'⌄':'⌃'):'街坊團購 · '+left+'秒內接單 '+(open?'收起':'›');
   pill.classList.toggle('hot78',is&&left<=10);pill.setAttribute('aria-expanded',String(open));
   card.hidden=!open;if(!open)return !flash;const next=[a.seq,is,n,help].join('.');if(next===detailKey)return true;detailKey=next;
   title.textContent=markets[a.phase]+' · '+(is?(a.fast?'加急':'普通')+'單':'自取團購');
   summary.replaceChildren();
   for(const k of new Set(a.lines.map(l=>l.idx))){
    const row=add('div',summary,''),list=a.lines.filter(l=>l.idx===k),s=st[k];
    row.innerHTML=g.icon(s);
    const label=add('span',row,'');label.textContent=s.name;
    add('b',row,'').textContent=(is?list.filter(l=>l.done).length+' / ':'× ')+list.length
   }
   const plus=g.money(price(a,true)-price(a,false));
   const total=g.money(price(a,is&&a.fast&&help>=2));
   info.textContent=!is?'食材 '+g.money(cost(a))+'，另扣租金等。普通單全自動，逾時未齊冇收入。':a.grace79?'已齊餐，收起張單後按住打包。時間到照收普通價。':'齊餐收 '+total+'（未扣成本）。'+(a.fast&&help<2?'幫夠兩份先有加急價。':'自動交貨，逾時未齊冇收入。');
   if(!is||a.fast&&help<2){
    const hint=add('span',info,'plus79');
    hint.textContent='加急多收 '+plus+' · 幫 2 份\n手作 2 星、同一份撳 3 次，或者按住打包 1.5 秒。每份只計一次。'
   }
   buttons.hidden=is;
   if(!is){
    normal.textContent='普通 '+fullTime(a)+'秒\n'+g.money(price(a,false));
    fast.textContent='加急 '+shortTime(a)+'秒\n'+g.money(price(a,true));
    const seq=a.seq;
    for(const [b,k] of [[pass,'pass'],[normal,'normal'],[fast,'fast']])b.onclick=()=>{choose(seq,k);refresh()}
   }
   return true
  }
  return refresh
 }
 return {step,restore,choose,capture,ui,startPack,cancel,status}
}
function checkGroup78(s,i){
 const a=s.group78;if(a==null)return;
 const safe=(x,l,h)=>Number.isFinite(x)&&x>=l&&x<=h;
 if(i!==0||!['idle','offer','run'].includes(a.stage)||!safe(a.left,-2,152)||![a.seq,a.wins,a.miss].every(k=>Number.isSafeInteger(k)&&k>=0))throw Error('Invalid group order');
 if(a.stage==='idle')return;
 if(![0,1,2,3].includes(a.phase)||typeof a.fast!=='boolean'||!Array.isArray(a.lines)||![5,7,9].includes(a.lines.length)||a.stage==='run'&&!safe(a.cost,0,1e9))throw Error('Invalid quote');
 for(const l of a.lines){
  if(!Number.isInteger(l.idx)||!s.raw.stations[l.idx]?.unlocked||!safe(l.price,1,1e6)||typeof l.done!=='boolean')throw Error('Invalid serving');
  if(l.snap&&(!safe(l.snap.progress,0,1)||!safe(l.snap.cookDur,.001,1e5)||!safe(l.snap.menu,1,1e6)||!safe(l.snap.rate,0,1e5)))throw Error('Invalid stove')
 }
}


// Store only the extra receipts actually charged, in cents. Never credit a second time.
const owner79=(()=>{
 const labels={kitchen:'連撳及手作',floor:'親手送餐',tips:'連擊及全枱小費',duo:'示範及招牌拍檔',express:'團購加急差價',street:'街坊打賞',duty:'老闆服務小費'};
 const keys=Object.keys(labels),empty=()=>Object.fromEntries(keys.map(k=>[k,0]));
 const read=(r,k)=>Number.isSafeInteger(r?.[k])&&r[k]>=0&&r[k]<1e14?r[k]:0;
 function line(a,o,price,extra,detail){
  const cook=MK100.earned793(o.chef70)||[15,30,80].includes(o.chef70)?o.chef70:o.tapped78===true?14:0;
  const serve=MK100.earned793(o.serve70,true)||[15,25,30,36,40,45,55,64,92].includes(o.serve70)?o.serve70:0;
  const both=Math.round(price*(cook+serve)),floor=Math.round(price*serve);
  a.kitchen+=both-floor;a.floor+=floor;a.duo+=Math.round(extra*100);
  if(detail){
   const standardCook=Math.min(cook,45),standardServe=Math.min(serve,MK100.handServe[0]);
   const above=both-Math.round(price*(standardCook+standardServe));
   detail.skill122=(detail.skill122||0)+Math.max(0,above);
   // Attribute the marginal revenue only once when the same dish was cooked and delivered by hand.
   const delta=both-Math.round(price*(Math.min(cook,MK100.handCook[4])+Math.min(serve,MK100.handServe[4])));
   if(delta>0){add92(detail,'master125',delta);add92(detail,'servings125',1)}
  }
  return both/100
 }
 function record(o,x){
  o.earned79=Object.fromEntries(keys.map(k=>[k,read(o.earned79,k)+read(x,k)]))
 }
 function last(t,money){
  if(!t||![5,7,9].includes(t.count)||!Number.isSafeInteger(t.gross)||t.gross<=0||t.gross>2e7||!Number.isSafeInteger(t.net)||t.net<0||t.net>t.gross*100)return '';
  return '<aside><strong>上次團購 · '+(t.fast?'加急':t.short?'轉普通價':'普通')+' '+t.count+' 份</strong><b>入帳 '+money(t.net/100)+'</b><small>報價 '+money(t.gross)+'，已扣成本及還款 '+money(t.gross-t.net/100)+'。</small></aside>'
 }
 function panel(b,money){
  const now=b.open.earned79,prev=b.last79;
  const n=k=>read(now,k),p=k=>read(prev,k),sum=f=>keys.reduce((s,k)=>s+f(k),0);
  const row=(l,a,x)=>'<div><span>'+l+'</span><b>'+(b.history.length?money(a/100):'—')+'</b><b>'+money(x/100)+'</b></div>';
  return '<article class="earn79"><h3>親手多賺幾多？</h3><div class="head79"><span>額外收款</span><span>上分鐘</span><span>今分鐘</span></div>'+
   keys.map(k=>row(labels[k],p(k),n(k))).join('')+row('合計',sum(p),sum(n))+
   '<p>'+(sum(p)+sum(n)?'已計入餐品收款，未扣租金及抽成。':'同一份撳 3 次，或者拖餐到客枱。埋單先入帳。')+'只計直接加收，唔計快咗多接嘅單。</p>'+last(b.group79,money)+'</article>'
 }
 // Completed play and extra receipts are two independent events. A check
 // can settle on a different day to the batch which supplied it.
 const reports125=['master125','servings125','supply125','foodCount125'];
 const fields92=[...keys,...reports125,'tea','bbq','cups','cuts','drops','teaMs','bbqMs'];
 const valid92=a=>a==null||typeof a==='object'&&!Array.isArray(a)&&Object.keys(a).every(k=>fields92.includes(k)&&read(a,k)===a[k]);
 const dayOf122=s=>s.lab82?.day||s;
 function take92(store){const day=dayOf122(store);return day.work92??={}}
 function impact122(s){
  const d=dayOf122(s);
  return Math.min(read(d,'skill122'),read(d.work92,'kitchen')+read(d.work92,'floor'))
 }
 function add92(a,k,v){if(v>=0&&Number.isFinite(v))a[k]=Math.min(1e14-1,read(a,k)+Math.round(v))}
 function done92(s,i,ms){
  const a=take92(s);
  add92(a,i?'cuts':'cups',1);add92(a,i?'bbqMs':'teaMs',Math.max(0,ms))
 }
 function pay92(s,t){
  const a=take92(s),x=t.earned79;
  for(const k of keys)add92(a,k,read(x,k));
  for(const k of ['tea','bbq','drops'])add92(a,k,read(t.detail92,k));
  const plus=Math.min(read(t.detail92,'skill122'),read(x,'kitchen')+read(x,'floor'));
  if(plus)add92(dayOf122(s),'skill122',plus);
  for(const k of reports125){
   const value=read(t.detail92,k);
   if(value)add92(a,k,k==='master125'?Math.min(value,plus):value)
  }
 }
 function summary125(s,money,label='今日'){
  const day=dayOf122(s),a=day.work92,chef=Math.min(read(a,'master125'),impact122(day)),supply=read(a,'supply125');
  if(!chef&&!supply)return '';
  const row=(name,amount)=>'<div><span>'+name+'</span><b>'+amount+'</b></div>';
  return '<aside class="rank125"><strong>'+label+'高階收益 · 同 75 點比</strong>'+
    (chef?row('親製或親送 '+read(a,'servings125')+' 份','多收 '+money(chef/100)):'')+
    (supply?row('研發餐 '+read(a,'foodCount125')+' 份','慳 '+money(supply/100)):'')+
    '<small>按埋單計。'+(chef?'加收已計入營業額，未扣租金。':'')+(supply?'食材費已扣減。':'')+'</small></aside>'
 }
 function day92(day,money,label='今日'){
  const skill=day?impact122(day):0;
  const a=day?.work92,val=k=>read(a,k),total=keys.reduce((v,k)=>v+val(k),0);
  const sec=Math.round((val('teaMs')+val('bbqMs'))/1000),clock=Math.floor(sec/60)+' 分 '+sec%60+' 秒';
  const row=(name,v)=>'<div><span>'+name+'</span><b>+'+money(v/100)+'</b></div>';
  return '<details class="manual92"><summary><b>'+label+'親手多收　+'+money(total/100)+'</b><span>小遊戲 '+(val('cups')+val('cuts'))+' 次 · '+clock+' · 親送 '+val('drops')+' 份</span>'+(skill?'<em class="extra122">當中廚神加成　+'+money(skill/100)+'</em>':'')+'</summary>'+
   row('沖茶 · '+val('cups')+' 次',val('tea'))+row('斬料 · '+val('cuts')+' 次',val('bbq'))+
   row('連撳及其他手作',Math.max(0,val('kitchen')-val('tea')-val('bbq')))+
   keys.slice(1).map(k=>row(labels[k],val(k))).join('')+
   (skill?'<small>廚神加成只計手作同親送高過基本嘅部分，已包喺上面嘅收入。由更新後埋單開始記錄。</small>':'')+
   '<small>小遊戲按完成時間計。送餐同加收按埋單日計，已包喺營業額，未扣租金及抽成。唔計加快出餐多接嘅單。</small></details>'+summary125(day||{},money,label)
 }
 return {summary125,empty,line,record,panel,day92,pay92,done92,valid92,impact122}
})();


// Each guest keeps the offer made on seating. Seasonal deals only apply to the live shop.
const house80=(()=>{
 const names=['舊單','堂食','舊單'],rates=[.88,1,1.18],eats=[1,1,1];
 const stages=[
  [0,'街坊茶檔','木地板、傳統招牌'],
  [60,'旺角小館','綠白花磚、銅邊門墊'],
  [250,'人氣茶記','搪瓷招牌、雙邊壁燈'],
  [800,'金牌冰室','紅玉花磚、燈籠及金邊門欄'],
  [2000,'霓虹名店','霓虹大招牌、翡翠拼花地台同門燈']
 ];
 const level=n=>stages.filter(a=>n>=a[0]).length-1;
 const mood=()=>1;
 const factor=d=>d===1?.88:d===2?1.15:1;
 const limit=g=>g.party>=3?12:9;
 const hot=(m,id)=>m.r.fav.includes(id);
 const okDeal=(t,i)=>!t||i===0&&Number.isInteger(t.id)&&t.id>=0&&t.id<14&&[1,2].includes(t.kind)&&[0,1,2,3].includes(t.phase);
 function bind(g){
  g.lab=studio82(g);const board=market81(g),{w,st,day}=g,current=()=>w.here522();g.story=journey90(g,board);
  // Legacy offers are settled by rate() below, never attached to a new order.
  function order(c){
   if(!g.live())return;
   c.terms.house80={p:1,phase:day().i};board.terms(c)
  }
  return {g,order,board,deal:()=>null,set:()=>false,rate:()=>1,
   traffic:board.field,weight:board.adjust,
   stage:()=>level(g.sold()),
   expire(){delete current().promo80}
  }
 }
 const elapsed=g=>Math.max(0,(g.waitT||0)+(g.finishDelay||0));
 const late=g=>g.terms?.house80?.p===2&&elapsed(g)>limit(g)+1e-6;
 function rate(c,i){
  const h=c.terms?.house80,d=h?.deal;
  return (late(c)?1:c.terms?.price??1)*factor(d&&d.id===i?d.kind:0)
 }
 function record(s,c,net){
  const h=c?.terms?.house80;if(!h||!Number.isFinite(net))return;
  paid81(s,c);const hist=recent(s);
  const mark=h.deal?.id;
  hist.unshift({p:h.p,t:Math.min(999,Math.round(elapsed(c)*10)/10),n:c.party,
    v:Math.round(net*100),bad:+late(c),id:mark??-1,d:h.deal?.kind??0,count:c.items.filter(r=>r.idx===mark).length});
  s.recent80=hist.slice(0,12)
 }
 const recent=s=>Array.isArray(s?.recent80)?s.recent80.slice(0,12).filter(r=>r&&[r.t,r.n,r.v,r.p,r.bad,r.id,r.d,r.count].every(Number.isFinite)&&Math.abs(r.v)<1e12&&r.t>=0&&r.t<=999&&[0,1,2].includes(r.p)):[];
 function detail(c){return ''}
 return {limit,names,rates,eats,stages,level,mood,factor,bind,okDeal,hot,record,recent,elapsed,late,rate,detail}
})();


// Reuse the management sheet and game clock. No extra overlays during service.
function facade80(level){
 const jade=['#76412d','#205b50','#135446','#923926','#103a40'][level],gold=level===4?'#6ffff3':'#ffda82';
 let s='<svg viewBox="0 0 180 126" aria-hidden="true"><path fill="#001c1a" opacity=".4" d="M2 111 85 97l91 9-80 18z"/><path fill="#f3c386" d="M12 34h156v77H12z"/><path fill="'+jade+'" d="M8 33h164v10H8zM8 97h164v14H8z"/>';
 s+='<rect x="19" y="49" width="142" height="45" fill="#694132"/>';
 for(let j=0;j<6;j++){
  const x=22+j*23;
  s+='<rect x="'+x+'" y="52" width="20" height="39" fill="'+(level>=2?'#ffdfa0':'#b1d6bf')+'"/><path fill="#fff9ca" opacity=".5" d="M'+x+' 73l20-14v7l-20 14z"/>';
  if((j===1||j===4)&&level>=1)s+='<path fill="#894429" d="M'+(x+3)+' 52h2v17h-2z"/><path fill="#d34128" d="M'+(x-4)+' 73l4-7h10l4 7z"/>';
 }
 s+='<path fill="'+jade+'" d="M65 49h50v62H65z"/><path fill="#f9cd86" d="M69 53h19v43H69zm23 0h19v43H92z"/><path fill="#945036" d="M59 112h62v5H59z"/>';
 if(level>=1)for(let j=0;j<12;j++)s+='<path fill="'+(j%2?'#ffeed0':level>=3?'#c4392f':'#278675')+'" d="M'+(12+j*13)+' 35h13l'+((j-5)*.8)+' 15q-6 8-14 0z"/>';
 s+='<rect x="11" y="5" width="158" height="32" rx="4" fill="'+jade+'" stroke="'+gold+'" stroke-width="2"/><text font-size="18" fill="'+(level===4?'#ffafbd':'#fff9ca')+'" font-weight="900" x="90" y="28" text-anchor="middle">喵 記 茶 餐 廳</text>';
 for(const x of [14,166]){
  if(level>=2)s+='<circle cx="'+x+'" cy="69" r="7" fill="#ffe581"/>';
  if(level>=3)s+='<rect x="'+(x-8)+'" y="53" width="16" height="27" rx="8" fill="#ec5334" stroke="'+gold+'"/><path stroke="'+gold+'" stroke-width="2" d="M'+x+' 79v9"/>';
  if(level>=4)s+='<path stroke="#ff9989" stroke-width="3" d="M'+x+' 9v23M'+(x===14?24:125)+' 103h31"/>'
 }
 return s+'</svg>'
}
function counter80(town,btn,view){
 const {g}=town,m=g.day(),lvl=town.stage(),stage=house80.stages[lvl],next=house80.stages[lvl+1],n=g.sold();
 const title='<div class="front80"><div><small>旺角總店　·　'+m.label+'</small><strong>'+stage[1]+'</strong><small>'+(next?'再送 '+(next[0]-n)+' 份升級外觀':'已送 '+n+' 份')+'</small></div>'+facade80(lvl)+'</div>';
 return '<div class="trade80">'+title+town.board.panel(btn)+'</div>'
}

// A market is a rotating customer preference, never an inventory limit.
function market81(g){
 const {st,w,day,icon,money}=g, shop=()=>w.here522();
 const cap=()=>st.length;
 const ids=()=>st.filter(r=>r.unlocked).map(r=>r.idx),selling=()=>st.filter(w.onSale).map(r=>r.idx);
 const family=i=>[0,1,9].includes(i)?0:[2,3,8,10].includes(i)?1:2;
 const labels=['飲品','茶點','主食'];
 // Demand is sampled against a day's fixed wishlist, never just the dishes on sale.
 const days=[
  ['茶記探店','街坊分享茶記攻略，下午茶特別旺。',2,[0,2,5,6,3,4,10,1],1.20,'探店'],
  ['紅雨到港','街上人少，午市想食碗熱湯麵。',1,[12,4,0,11,5,1,2],.84,'紅雨'],
  ['通宵追波','球迷趕住開波前食飯，晚市特別旺。',3,[7,9,6,4,1,3,2],1.26,'睇波'],
  ['花墟早市','花墟開市，買完花食個快早餐。',0,[1,10,11,0,2,4,3],1.30,'花墟'],
  ['學校假期','放假約埋同學，下午茶想食甜嘢。',2,[8,3,9,2,1,0,10],1.24,'放假'],
  ['旺角趕工','寫字樓趕交貨，午市要快靚正。',1,[13,6,1,4,5,0,2],1.22,'趕工'],
  ['街坊夜墟','夜墟開檔，晚餐鍾意地道小食。',3,[5,10,9,6,3,4,0],1.18,'夜墟'],
  ['冰室懷舊日','老街坊飲早茶，早餐想食經典配搭。',0,[0,3,4,2,1,6],1.19,'懷舊']
 ];
 const current=()=>shop()?.board81;
 const active=()=>g.live()&&!!current();
 const event=(z=current())=>days[z.key];
 const roll=(x)=>(Math.imul(x,1664525)+1013904223)>>>0;
 function next(z){
  const seed=roll(z.seed),seen=z.seen??(1<<z.key),mask=seen===255?1<<z.key:seen;
  const opts=days.map((_,i)=>i).filter(i=>!(mask&(1<<i))),key=opts[(seed>>>8)%opts.length];
  return {key,seed,seen:(seen===255?0:seen)|(1<<key)}
 }
 function pick(key,prev=[]){
  const ranking=days[key][3],all=ids();
  const p=[...new Set([...ranking,...all])].filter(i=>all.includes(i)).slice(0,3);
  if(p.every(i=>prev.includes(i))&&all.length>3)p[2]=all.find(i=>!p.includes(i));
  return p
 }
 const fresh=(key,seed,num,prev)=>({key,seed,seen:1<<key,num,wish:pick(key,prev?.wish),auto:false,ask:0,got:0,paid:0,units:Array(st.length).fill(0)});
 
 // Compatibility for old callers. There is no user-editable listing.
 const proposal=(pool=ids())=>selling().filter(i=>pool.includes(i)),set=()=>false,toggle=()=>false;
 function prepare(newId=-1){
  if(!g.live())return;
  const s=shop(),u=ids();
  s.paused=u.filter(i=>s.kitchen440?.park570?.[i]);s.tariff=1;s.grade=1;delete s.promo80;
  if(u.length>=4&&!s.board81){
   s.board81=fresh(0,266203,1);
   if(u.length===4&&newId>=0&&!s.board81.wish.includes(newId))s.board81.wish[2]=newId
  }
  const z=current();
  if(!z)return;
  z.auto=false;delete z.migrated;g.lab.init()
 }
 function step(wrapped){
  if(!g.live())return;
  if(!current()){if(ids().length>=4)prepare();return}
  const s=shop(),z=current();
  if(wrapped){
   const {key,seed,seen}=next(z),d=s.board81=fresh(key,seed,z.num+1,z);d.seen=seen;const summary=g.lab.wrap(d);
   d.last={key:z.key,got:z.got,ask:z.ask,paid:z.paid};
   g.tell(summary+days[key][0])
  }
 }
 function stats(menu=selling(),m=day()){
  const z=current(),hot=z.wish.filter(i=>menu.includes(i)).length,ev=event(z);
  const types=new Set(menu.map(family)),all=new Set(ids().map(family));
  const phase=m.rest&&m.i!==3?m.i+1:m.i;
  const rush=phase===ev[2],crowd=rush?ev[4]:1;
  // Full menus never reduce traffic or impose a prep penalty.
  const choice=1;
  return {hot,types,rush,quick:false,flow:crowd*g.lab.match(menu),choice,extra:0,odds:rush?.48:.25}
 }
 function order(c,list){
  if(!active()||day().rest||list.length>=21)return list;
  const z=current(),a=stats();
  if(Math.random()>=a.odds)return list;
  const i=z.wish[Math.floor(Math.random()*3)];
  z.ask++;
  if(!w.onSale(st[i]))return list;
  z.got++;c.add81=i;return [...list,st[i]]
 }
 function terms(c){
  if(!active())return;
  const h=c.terms.house80;
  h.day81=current().num;
  g.lab.lock(c);if(c.add81!=null)h.add81=c.add81
 }
 const field=()=>active()?stats().flow:1;
 function preview(){
  if(!active())return '';
  const z=current(),ev=event(z),a=stats();
  return g.lab.msg()||ev[0]
 }
 const adjust=i=>active()&&current().wish.includes(i)?2:1;
 const begin=()=>{},handle=()=>'',note=()=>'';
 function panel(btn){
  const m=day(),menu=selling(),z=current();
  const tab=z&&g.lab.live()?g.lab.tabs(btn,0):'';
  const hot=z?z.wish.filter(i=>menu.includes(i)):[];
  const dishes=hot.map(i=>'<span>'+icon(st[i])+'<b>'+st[i].name+'</b></span>').join('');
  return '<div class="page81 studio82">'+tab+'<div class="paper82"><div class="profit82"><small>'+(z?'第 '+z.num+' 日　·　'+event()[0]:'旺角')+'</small><strong>'+m.label+'</strong><span>'+m.r.note+'</span></div>'+
   (dishes?'<div class="hot610">'+dishes+'</div>':'')+'<p>'+menu.length+' 款供應中　·　轉市照賣</p></div>'+
   btn('stalls','餐品升級',false,'prime')+'</div>'
 }
 return {cap,prepare,step,proposal,set,toggle,active,stats,order,terms,field,preview,adjust,handle,panel,note,selling,begin}
}
function paid81(s,c){
 const z=s.board81,h=c.terms?.house80;
 if(!z||!h)return;
 if(h.add81!=null){
  const d=h.day81===z.num?z:h.day81===z.num-1?z.last:null;
  if(d&&d.paid<d.got)d.paid++
 }
 for(const r of c.items)if(Number.isInteger(z.units[r.idx]))z.units[r.idx]++
}
function verify81(s,i){
 const z=s.board81;
 if(!z)return;
 if(s.scene?.some(r=>{const h=r.terms?.house80;return h?.add81!=null&&(!Number.isInteger(h.add81)||!stIndex81(h.add81)||!r.items.includes(h.add81))}))throw Error('Invalid request');
 function stIndex81(k){return k>=0&&k<14}
 const n=(a,b=1e9)=>Number.isSafeInteger(a)&&a>=0&&a<=b;
 const counters=d=>n(d.key,7)&&n(d.ask)&&n(d.got,d.ask)&&n(d.paid,d.got);
 if(i!==0||!counters(z)||!n(z.num)||!z.num||!n(z.seed,4294967295)||!n(z.seen,255)||!(z.seen&(1<<z.key))||typeof z.auto!=='boolean'||!Array.isArray(z.wish)||z.wish.length!==3||
  new Set(z.wish).size!==3||z.wish.some(x=>!n(x,13)||!s.raw.stations[x]?.unlocked)||!Array.isArray(z.units)||z.units.length!==14||z.units.some(k=>!n(k))||z.last&&!counters(z.last))throw Error('Invalid market');
}

const helpTopics82=[['新手','老闆等級點升？','每枱埋單同每份餐都會賺經驗。親手沖茶、送餐、研發同挑戰都會加快進度。撳右上阿喵睇下一項解鎖。'],
['新手','我想再學一次','右上選單揀「玩法」，撳餐品入面嘅餐名可以練手作。'],['經營','旺角挑戰同獎盃喺邊度？','完成或跳過教學後，開「選單」再撳「挑戰」。有結果時同一個掣會寫「評語」。頭兩關照常做生意就有進度，第三關開始要親自接街坊約單。所有獎盃同招牌都喺「獎盃」入面。','目標 挑戰 過關 獎牌 外觀'],
['經營','喵其林點攞星？','邀請前先揀配方。同一配方做滿 30 點就係招牌。神秘食客會自己入座，試完睇「評語」入面邊一項失分最多。唔合格可以再約，之前攞到嘅星會保留。','評審 試食 三星 推介 分數 研發'],
['秘笈','三星之後，街坊宴點玩？','撳「巡迴」入去揀「街坊宴」。每次三枱，兩枱達標就過關。合照要一齊上，趕時間要落單後快手上齊，趁熱食就要出爐即送。留意枱面「宴」字，可以撳一下優先送。完成 18 關再挑戰街坊聯席。','宴會 上菜 等齊 出餐 金章 成績 後期 紀念牌'],
['經營','總部同分店點分錢？','左上係本店現金，請人、升級同租金由本店支付。總部負責開店同買舖，每間分店可以申請一次 $1,500 周轉。喺分店領取里程碑、簽到同通行證獎金會入總部。'],['經營','點解分店會蝕錢？','親自經營頭 90 秒免固定租。轉店後代管照交租，離線唔會倒扣。旺角受保護，分店結業仍保留員工同佈置，可以喺「分店」重開。'],
['新手','點樣重溫六枱教學？','返主選單揀「由零試玩」。你會由第一杯奶茶開始，試玩唔會改動正式進度。','教學 回顧 重玩 重新'],
['新手','點樣開門同落單？','拖客人入空枱，拍檔會落單。見到奶茶機發光就撳，跟住提示試吓手作。冇樓面時自己撳「落單」。'],
['新手','枱上嘅圖案同數字點睇？','奶茶 ×2 係兩杯，1/2 代表已送到一杯。剔號表示嗰款已上齊。撳枱上圖案查單，街坊宴撳「宴」就會叫樓面優先送。頂部時段有「即時餐單」。','客人 點餐 訂單 叫餐'],
['新手','點樣加速沖奶茶？','撳發光設備快煮，再逐下撳先會加速。完成後可以停手，下一單隔半秒再撳。Lv.8 可以一批煮三份。','點擊 連撳 手動 時間 倒數 秒數'],
['新手','旺角幾時轉市？','撳頂部餐市圖示睇時間。轉市可預約一組客。早餐、午市、下午茶各 5 分鐘，晚市 6 分鐘。轉場最多 1 分鐘。旺角新店清場後約 5 秒就轉市。名氣達 90，午市同晚市有短暫爆紅，最多等 48 組。','時間 排隊 等位 時鐘'],
['新手','客人等幾耐會走？','旺角頭四枱有保護。之後等位睇人數同餐市，最多 90 秒。等餐每上一份就再計時，超時只收已送嘅餐費。埋單太慢會冇小費。失誤輕扣名氣，客流短暫減少，期間唔會連扣。約客挑戰另計。','耐性 倒數 投訴 罰'],
['新手','樓面幾時識自動執枱？','新店有拍檔幫樓面，自動落單同送餐。老闆升級後自動加分工。Lv.6 收錢，10 抹枱，18 帶位，26 同枱兩份一齊送。冇樓面當值要自己做。','職責 自動化 招聘 買斷'],
['新手','點拎獎同加配小食？','教學後，旺角主線、每日同首五個里程碑結帳派錢。每週獎同集印喺活動中心一鍵領取。買咗自動配一款。撳主推會優先配搭，睇餐市、餐單、人數同預算。招客時小食飲品可配四份，分享菜每枱一碟。加配、設施同裝飾一齊計收藏獎。','小食 雞蛋仔 咖喱魚蛋 雙皮奶 任務 獎勵 收藏 裝飾 分享菜 主推'],
['新手','點賺四枱獎金？','完成六枱教學獲 $180。每四枱結一次，頭三輪每輪 $65，之後 $30。做到畫面目標再加 $40。頭 24 輪賣到三款加 $45，四款或以上加 $85，之後分別加 $35、$65，唔會重複計。三星手作另加每枱 $12。','快煮 獎金 多款 三星'],
['新手','點玩每款餐品嘅小遊戲？','長按有單嘅發光設備約半秒，主角行緊都玩得。撳「示範」睇步驟，撳「？」睇當前一步。練習可以入「餐品」撳餐名。','練習 手動 小遊戲'],
['新手','菠蘿油點攞三星？','左右鋸三下，或者輪流撳左、右、左。對準綠色切牛油，再拖入包心綠圈。第一份教學不限時，之後由開包完成起計 22 秒。','切牛油 超時 厚薄'],
['新手','店長點樣煮餐？','拖客入座，落單後直接撳廚房設備。想放大廚房，撳右上角嘅放大掣。'],
['新手','點送餐、收錢、執枱？','拍檔會送餐。想幫手，可以拖食物去客枱綠圈。客人叫埋單就撳「收錢」，再按住抹布左右掃。','滑動 抹枱 拖拉'],
['新手','店長點賺小費？','12 秒內完成下一份工作就連擊。每枱每種服務只獎一次，跟單埋單時入帳。執枱可以續連擊同騰位。加速可以連撳或按住，冇單唔會跳去其他畫面。'],
['新手','請咗人，點樣幫手？','廚師煮緊可以連撳設備加速，有手作嘅單份餐可以長按接手。想自己送，趁樓面未接單拖去客枱綠圈。','頂替 廚師 樓面 頂更 自動 加成'],
['新手','旺角點沖茶同送餐？','拉茶兩次，在綠區放手。加奶到綠區，壺嘴對準杯心再放手。由第一次按住起計，18.5 秒內三步全中得三星。兩星加價 22%，三星 30%，最多 $9。練習不計收入。沒請樓面時，拖餐到客枱。請了樓面可選「手作 → 留餐自送」，3 秒內沒接手就交給樓面。','親自 沖茶 拖拉 送餐'],
['新手','招牌拍檔點玩？','先沖奶茶 2★ 或斬燒味 3/4 步，90 秒內再做另一款達標，之後 8 份餐加價 20%。開齊 8 檔就有 12 份。錯過唔扣錢。','拍檔 手作 示範'],
['新手','連擊有咩用？','沖啱茶或送啱餐，10 秒內再成功就連擊。小費由該份餐價 2% 升到 6%，同一份最多 9%，埋單先收。老闆 Lv.18 請齊廚師同樓面，就可以交畀員工帶位煮食。','連擊 小費'],
['新手','請咗廚師，我仲可以做咩？','等廚師自己煮到倒數變金色，撳金色秒數或餐品就即刻出餐，嗰份品質加 15 點。之前已經撳過加速，嗰份就唔會變金色。錯過唔扣錢。旺角堂食每次完美出餐後，隔 7 秒先會再有金色機會。','金色 完美 出餐 加速'],
['新手','點解送咗餐，現金仲未加？','客人食完先埋單，等餐超時只收已送到嘅餐費。收款會扣食材費同租金。入「經營」揀「財務」睇今分鐘嘅實際收支。','收錢 收入 結帳 賺錢'],
['新手','點請第一位廚師？','新店拍檔幫手做樓面，你負責煮餐。做滿 6 枱，擺好木枱，收 $180 去「招聘」。揀廚師睇專長，確認先扣錢。白雪入職費 $120，有需要會補差額。','招募 員工 請人 人手'],
['新手','點開菠蘿油檔同升級餐品？','賣三杯奶茶，收錢、抹枱，再撳「免費加入餐牌」。完成開張教學後，撳「餐品」揀菜式升級。','解鎖 隱藏款'],
['新手','兩杯奶茶有冇套餐加成？','冇。同一組客叫兩款或以上先加 8%，例如奶茶加菠蘿油。搭枱嘅客分開落單，唔會夾埋計。','組合 套餐 8%'],
['新手','點擺枱，點解確認唔到？','入「商店」→「裝修」→「自由裝修」，揀傢俬再拖去綠框位置。避開入口同其他傢俬，要留夠座位畀店內客人。確認先扣錢，取消會還原。','裝修 搬位 木枱 座位'],
['新手','邊度睇出餐速度？','「訂單」可以睇每款仲有幾多份待煮、製作中、待送同配送中。Lv.9 起喺「經營」揀「出餐分析」。','餐牌 進度'],
['新手','做完教學，下一步做咩？','廚師會自動煮餐，長按設備可以親手做。去「餐品」睇新菜，或者跟店長小紙條做下一個目標。','任務 目標 獎勵'],
['出餐','待送同配送中有咩分別？','待送係已煮好。樓面行緊去攞嘅餐都計待送，放上托盤先計配送中。有「取餐」掣就可以自己送。','傳菜 送餐 托盤'],
['出餐','廚房慢，應該加速邊一檔？','先幫紅色「慢」嗰檔。排隊滿 6 秒，或者落單後 14 秒都未整好就會提示。若果經常係同一檔慢，睇吓有冇廚師當值。','排隊 積單 卡住'],
['出餐','出餐口塞滿，點解再撳都冇用？','煮好嘅餐未攞走，新一份就可能要等。入「招聘」請樓面，或入「員工」培養。偶爾有一兩份待取，可以先等樓面行過去。','待取 樓面慢 送餐 塞單'],
['出餐','有空枱，點解門口仲有人等？','大組客要夠位先入得，卡位唔搭枱。店內未上嘅餐太多，亦會暫緩入座。先睇有冇積單，再決定要唔要加大枱。','等位 門口 候位 入座'],
['出餐','展示櫃點樣幫手加速？','撳下面「今日甜品」或者「明爐燒味」轉櫃。有單煮緊時，連撳玻璃櫃就可以加速。顯示「等單」就等客人落單，唔使不停撳。','試玩 展櫃'],
['秘笈','兩檔同時忙，點撳最抵？','旺角同一檔每 5 下有爆發。想即刻出餐就留返金色秒數，唔好先撳。','連撳 加速 免費'],
['秘笈','幾時撳「巡店」最抵？','見到有幾份餐排緊隊就撳。之後 20 秒內開始整嘅餐，製作時間縮短 20%。已經煮緊嗰份可以用手撳加速。由撳巡店起計，60 秒後先可以再用。','老闆 加速 冷卻'],
['秘笈','點幫奶茶檔揀廚師？','搵有茶水專長嘅廚師。專長配啱餐品，製作速度加 8%。有啲技能仲要配對先發動，入「招聘」撳廚師卡睇詳情。','配對 招聘'],
['秘笈','點樣減少等餐時間？','等煮多，去「共用廚房」睇使用中嘅工作位。仍有空位就先幫手煮或者調人。工作位成日全滿、又有廚師得閒先加位。煮好等送就幫手送餐。','繁忙支援 塞單 倒數 候餐 人手'],
['秘笈','點樣一轉送兩份餐？','老闆 Lv.10 可以手拖同枱兩份。旺角新店 Lv.26 起，樓面亦會用雙份托盤。廚師合煮同樓面送餐分開計。','訓練 雙份 出餐 升級'],
['秘笈','點擺先至唔使兜路？','喺枱凳外面留一格闊嘅通道，由入口通去出餐口。橙框代表樓面行唔到枱邊，試吓轉枱方向或者搬走隔籬件傢俬。木枱拼埋後，中間唔可以當通道。','卡位 佈置 行路 穿枱 通道 樓面'],
['秘笈','點用兩張木枱接四位客？','去「佈置」將兩張木枱轉到同一方向，再並排擺到出現綠線。兩張都空置就可以拼枱，晚市接家庭客特別有用。','拼枱 搭枱 併枱 餐桌'],
['秘笈','想儲錢開分店，管家成日使晒？','喺「分店」撳「資金調動」上繳總部。上繳後唔可以撤回，管家亦用唔到。「經營」→「自動管家」亦可以開啟現金儲備。','自動購買 預算 周轉'],
['經營','客流、名氣、口碑有咩分別？','名氣係幾多人識你，滿分令來客頻率加 80%。口碑係客人對你嘅評價，影響來客頻率同餐價。客流就係實際有幾多人嚟。撳門口「接待」睇本店最近一分鐘到店、帶位同等唔切離開嘅人數。','接待處 排隊 推廣 人氣 人流 到店'],
['經營','接待處啲數點計？','門口即時顯示有幾組等位，撳入去可以睇每組有幾多人、等咗幾耐。到店包括即刻坐唔落嘅大組客，帶位同離開就按發生時間計，所以三個數未必相加啱啱好。只計親自經營時間，重開遊戲重新統計。','門口 等位 客流 流失'],
['經營','外賣店點請人？','喺「經營」→「員工訓練」睇下一位人手。打包員可以同時處理多一張單，調度員可以多派一位騎手。訓練會縮短打包時間，車隊另外計費。備餐慢就去「餐品」請廚師。','打包 配送 騎手 車隊 樓面 調度'],
['經營','店舖投資升級啲咩？','撳「經營」→「店舖投資」，或者「分店」→「店舖投資」。每間店獨立升級，可以慳食材、加快樓面送餐或者提高餐價。先睇下一級效果同價錢，再決定投資邊項。','投資 擴建 廚房 樓面'],
['經營','廚師頭上嘅箭嘴有咩用？','分店廚師儲夠經驗後，撳箭嘴睇晉升費同能力變化。旺角可以入「員工」比較同升級。','訓練 升級 晉升'],
['經營','點買同點用加速券？','「餐品」→「商店」→「加速券」用 8 張刷新券換 1 張，每日限換一次。廚師每煮 100 份賺 1 張刷新券。撳「用 1 張」先開始計時，本店 20 分鐘餐費雙倍，唔會煮快啲，亦唔同繁忙時段疊加。','加速卷 收入 雙倍 兌換'],
['經營','免費通行證有咩獎勵？','「餐品」→「商店」→「通行證」各店共用。首五級合共 $5,900、6 張刷新券同 1 張加速券。200 分後每多 400 分有 3 張刷新券。','獎品 領獎 積分 通行証'],
['經營','點試主題同服裝？','撳「餐品」→「商店」→「主題」或者「服裝」，可以先預覽再買。買一次所有分店共用。同時用一款主題同一套衫，換裝後新開工嘅餐先有相應加成。','商店 試身 外觀 換衫'],
['經營','熟客有咩用？','「餐品」→「收藏」→「熟客」睇佢鍾意食咩。好感升級會提高嗰檔收小費嘅機會。Lv.3 起同單叫啱老友套餐會額外加好感。Lv.5 起熟客首份餐 15 秒內上枱可以加 0.1 口碑。','老友 回頭客 請食'],
['秘笈','卡位、大圓枱同長枱點樣加錢？','圓枱每位最平。親自經營時，卡位同組 2–4 人埋單 +8%，大圓枱 5–6 人 +5%，長枱 7–8 人 +6%。按入座時嘅枱款計，搭枱分單計，套餐加成之後再計。分店託管估算唔包枱位加成。','座位 佈置 枱位 搭枱 加成'],
['經營','淨額點計？點解未有數？','左上角顯示本店最近 3 個完整分鐘嘅平均淨額，每分鐘更新。未夠 3 分鐘就用已完成嘅 1 或 2 分鐘。收款扣食材、租金、管家抽成同車隊費，唔計購物、獎勵或代管。新店同舊版升級後先統計 1 分鐘。撳「淨額」可以即刻睇今分鐘收支。','平均 入帳 收支明細 統計 收入 賺錢'],
['經營','點解生意好，現金反而少咗？','去「分店」→「收支明細」對數。招聘同升級屬一次開支，外賣店車隊按分鐘收費。開咗自動管家會抽成同買嘢，可以去「經營」→「自動管家」睇最近五筆開支，或者暫停。','招聘 虧損 淨額 扣錢'],
['經營','訓練同晉升有咩唔同？','入「員工」睇個人升級費同工作量。老闆 Lv.18、32、48、76、103 提升全員培養費折扣，與個人折扣一齊計入報價。調更唔使錢，後備保留等級。','人手 升職 後備 專精'],
['經營','外賣同挑戰點解仲未計數？','去「餐品」→「日常」→「外賣挑戰」睇指定餐品。客人埋單先計，唔使自己送外賣。同一張單有兩份啱嘅餐就計兩份。','訂單 獎金'],
['經營','洗手間點擴建？','視角 → 洗手間。早餐較少，多飲品、逗留耐嘅客較常去。每組最多一位，繁忙時會排隊。用 $4,800 開第二格，樓面會自動清潔。','廁所 排隊 設施'],
['經營','點解樓面入倉庫？','視角 → 倉庫。樓面放低餐盤先會簽收鮮貨，之後 60 秒新堂食單食材成本率最多減 2 個百分點。','收貨 送貨 倉庫'],
['經營','點樣解鎖香港地圖？','旺角在售 4 檔、2 位當值廚師、親營累收 $135,000，連續 3 分鐘有盈利就有地區一星。地圖揀中環或尖沙咀，第一間細舖只要 $5,000 周轉金。','解鎖 擴張 其他區'],
['經營','小費罌點儲？','旺角堂食上齊收錢一次就補滿。離開滿 1 分鐘自動收小費，唔使請人。首兩小時後每小時再賺 5 分鐘小費。升級速度同容量，最多儲 12 小時。去財務睇餘額。','離線 代管 小費'],
['經營','離線點解冇收入？','代管要有當值廚師，扣晒成本後有盈利先會賺錢。離開滿 1 分鐘，基本按代管淨額 2% 起計，受集團上限同小費罌時限限制。','離開 自動 賺錢'],
['存檔','換手機點樣保留間舖？','遊戲每 15 秒自動儲存，進度跟瀏覽器。換機或者清資料前，去「分店」→「存檔與私隱」匯出備份。喺新機同一頁貼上完整存檔碼，確認前先備份現有進度。','備份 匯入 還原 換機'],
['經營','每分鐘做幾多單先夠？','入店撳左上角路線。近 3 分鐘按平均每單收入扣食材、包裝、運費同抽成，再計要接幾多單先夠交足租同車隊費。未有完整一分鐘數據，要等結算。','打和 淨額 成本 收支'],
['經營','外賣點解會自動拒單？','盡量接單會接到滿額。優先準時會估算現有工序，當廚房或者打包太忙，就先婉拒新單。午市跨區運費平 $5，其他時間街坊運費平 $2，跟接單時段收費。','速送 準時 跨區 運費'],
['經營','點樣改做外賣或者高級冰室？','第 2 間起可揀外賣，第 3 間起可揀冰室。開舖前揀，之後可撳左上角路線 → 轉型。首次免費，再轉 $350。等本店清單先轉。','轉型 定位'],
['經營','外賣點樣賺錢？','廚房完成後自動包裝、派車，送達先入帳。做街坊單路程短，跨區單量大。撳「派送」睇限時。遲送會減收，運費照扣。','配送 包裝'],
['經營','外賣平台同車隊點揀？','純外賣店送滿 5 單，撳「派送」→「接單設定」。蕉急送單多，抽 12%。虎飽飽單少，抽 5%。滿 10 單可請車隊，每分鐘 $58。','接單 騎手 車隊 平台'],
['經營','點樣接公司團餐？','送滿 15 單，保持熱廚或粉麵在售。撳「派送」接單，長按指定餐點。55 秒內送到多賺 $50。唔接唔扣錢。','外賣 獎金 團餐'],
['經營','冰室點樣做得好？','下午茶要有茶水同包點或甜品，晚宴要有茶水同主菜。留空位或者用卡位，睇住貴賓枱嘅星號，準時先有好評。','貴賓 高級'],
['經營','點幫廚？','喺廚師煮緊嘅餐旁邊連按黃掣加速。相同餐品會合併顯示，撳「全部訂單」睇齊各枱。長按發光餐品或撳「小遊戲」可以接手單份餐。','加速 廚師 排單'],
['存檔','三條路線會分開存檔嗎？','同一條主線，每間舖可以唔同定位。首次開啟會嘗試讀取同一瀏覽器嘅舊版正式存檔。','模式 重設']
];


// 0.8.2 • Mong Kok. Price, recipe & kitchen plan are fixed when guests sit.
// Prepared ingredients are charged on the receipt. The daybook only observes money.
function studio82(g) {
 const {st,w,day,money,icon}=g,shop=()=>w.here522(),state=()=>shop()?.lab82;
 const family=i=>[0,1,9].includes(i)?0:[2,3,8,10].includes(i)?1:2;
 const names=['奶茶','鴛鴦','菠蘿油','蛋撻','餐蛋麵','車仔麵','燒味飯','豬扒飯','楊枝甘露','紅豆冰','西多士','沙嗲麵','雲吞麵','咖喱飯'];
 const recipes=[
 ['冰鎮大杯奶茶','絲襪奶茶','錫蘭手拉奶茶'],
 ['醒神凍鴛鴦','茶走鴛鴦','炭焙手沖鴛鴦'],
 ['迷你菠蘿油','厚切菠蘿油','海鹽牛油菠蘿包'],
 ['一口蛋撻','牛油皮蛋撻','千層酥皮蛋撻'],
 ['快熟餐蛋麵','雙蛋餐肉麵','香煎厚切餐蛋麵'],
 ['兩餸車仔麵','街邊車仔麵','柱侯牛腩車仔麵'],
 ['叉燒快飯','蜜汁叉燒飯','炭火脆皮燒腩飯'],
 ['茄汁豬扒飯','芝士焗豬扒飯','厚切黑豚焗飯'],
 ['芒果西米杯','足料楊枝甘露','鮮拆柚肉楊枝甘露'],
 ['紅豆沙冰','花奶紅豆冰','椰皇雪糕紅豆冰'],
 ['迷你多士角','花生醬西多士','流心奶黃西多士'],
 ['沙嗲肉片麵','沙嗲牛肉麵','手炒沙嗲牛柳麵'],
 ['細蓉','竹昇雲吞麵','全蝦金絲雲吞麵'],
 ['咖喱撈飯','港式咖喱牛腩飯','香料慢燉咖喱飯']];
 const paths=['快手','經典','匠心'],unlock=[5,0,18],master=30;
 const guests=['學生','上班族','街坊','食家'];
 const events=['茶記探店','紅雨到港','通宵追波','花墟早市','學校假期','旺角趕工','街坊夜墟','冰室懷舊日'];
 const audience=[[17,13,24,46],[13,38,39,10],[19,47,25,9],[14,48,31,7],[60,7,21,12],[8,68,16,8],[22,10,36,32],[9,12,60,19]];
 const zero=()=>Array(14).fill(0),clamp=(v,l,h)=>Math.min(h,Math.max(l,v)),round=v=>Math.round(v*100)/100;
 const fresh=(z,part=false)=>({num:z.num,event:z.key,part,seconds:0,invest:0,gross:0,food:0,wage:0,rent:0,care:0,fee:0,debt:0,paid:0,late:0,priceLost:0,swap:0,left:0,asked:0,heads:[0,0,0,0],units:zero()});
 const net=d=>d.gross-d.food-d.wage-d.rent-d.care-d.fee-d.debt;
 const live=()=>g.live()&&!!shop().board81&&!!state();
 function init(){
  const s=shop(),z=s.board81;
  if(!z||!g.live()||s.lab82)return;
  s.lab82={path:zero().fill(1),price:zero(),xp:Array(42).fill(0),plan:0,pool:0,day:fresh(z,(s.market67||0)>1),history:[]};if(s.work92){s.lab82.day.work92=s.work92;delete s.work92}
  if(s.skill122){s.lab82.day.skill122=s.skill122;delete s.skill122}
 }
 const event=()=>shop().board81.key;
 const segment=()=>audience[event()].indexOf(Math.max(...audience[event()]));
 const prep=()=>(shop().talent100?.auto&&g.gear().rank793()>=5?([1,3].includes(day().i)&&!day().rest?1:2):[2,3,5].includes(event())?1:2);
 const isStar=(i,j)=>state().xp[i*3+j]>=master;
 const guide=(s,j)=>Math.max(1,Math.round(s.price*[.82,1,1.24][j]));
 const serving=(s,j,plan)=>[.76,1,1.26][j]*(plan===1?.80:1)*(isStar(s.idx,j)?.94:1);
 function proposal(s,j=state().path[s.idx],custom=state().price[s.idx],plan=prep(),managed=false){
   const ref=guide(s,j),base=custom||ref;
   const star=isStar(s.idx,j),speed=serving(s,j,plan);
   const sticker=Math.max(1,Math.round(base));
   const rel=sticker/ref;
   const value=ref*(star?1.09:1);
   return {i:s.idx,j,ref,base,sticker,star,speed,ratio:sticker/value,rel}
 }
 const board=()=>st.filter(w.onSale);
 const price=(s)=>live()?proposal(s).base:s.price;
 const sticky=(s)=>live()?proposal(s).sticker:s.price;
 const pace=(s,managed=false)=>live()?serving(s,state().path[s.idx],managed?2:prep()):1;
 // An absolute price ceiling per category and a separate wallet for the party.
 const index=()=>1+.83*Math.min(1,Math.sqrt(g.sold()/2000));
 function wallet(k,n){return Math.round([64,114,122,215][k]*index()*n)}
 function ceiling(k,a){
   const fam=family(a.i),limit=[[32,42,71],[58,72,124],[56,67,111],[90,109,161]][k][fam];
   return Math.round(Math.min(limit*index(),a.ref*[1.055,1.23,1.16,1.36][k])*(a.star?1.09:1)*affinity(k,a.j));
 }
 function affinity(k,j){return [[1.1,.98,.8],[1.12,1,.9],[.98,1.12,.92],[.74,1,1.25]][k][j]}
 function chance(k,a){
   const margin=ceiling(k,a)/a.sticker;
   if(margin<1)return 0;
   return clamp(.44+(margin-1)*2.5,.44,1);
 }
 function match(menu){
   if(!live())return 1;
   const k=segment(),j=[0,0,1,2][k],z=state();
   let score=0;
   for(const i of shop().board81.wish)if(menu.includes(i)&&z.path[i]===j){
     const a=proposal(st[i]);if(a.sticker<=ceiling(k,a))score+=j===2?.13:j===0?.09:.05
   }
   return 1+score
 }
 function arrival(n){
   if(!live())return null;
   const d=state().day,p=audience[event()].slice();
   // Students, office workers, neighbours and food lovers. Keep day events
   // influential while making lunch queues and family evenings distinct.
   const habit=[[6,41,10,0],[0,49,8,3],[37,0,24,3],[0,0,22,37]][day().i];
   for(let i=0;i<p.length;i++)p[i]+=habit[i];
   if(n>=4)p[2]+=16;
   const attraction=match(board().map(s=>s.idx));if(attraction>1)p[segment()]+=Math.round((attraction-1)*130);
   let r=Math.random()*p.reduce((a,b)=>a+b),k=0;
   while(k<3&&(r-=p[k])>=0)k++;
   return {k,wallet:wallet(k,n)}
 }
 function candidates(k,budget){
   return board().map(s=>proposal(s)).filter(a=>a.sticker<=budget&&a.sticker<=ceiling(k,a))
 }
 function accept(x){
   if(!live()||!x)return true;
   const {k,wallet:budget}=x;
   const all=candidates(k,budget);
   // No seats occupied by a guest who cannot afford anything.
   const d=state().day;d.asked++;
   if(!all.length){d.priceLost++;return false}
   const appeal=all.reduce((v,a)=>v+chance(k,a),0)/board().length;
   if(Math.random()>.34+.66*appeal){d.priceLost++;return false}
   return true
 }
 function appetite(k,a){
   const fam=family(a.i);
   return chance(k,a)*[[1.1,1.7,.78],[1.1,.67,1.42],[1,1.16,1.06],[1,1,1.1]][k][fam]*
    Math.pow(affinity(k,a.j),4)*(a.star?1.22:1)/Math.pow(a.ratio,1.8)
 }
 function preferred(s,x){
   return x&&live()?appetite(x.k,proposal(s)):1
 }
 function order(c,raw){
   const x=c.table.client82;
   if(!live()||!x)return raw;
   const all=candidates(x.k,x.wallet),bag=[],d=state().day;
   let left=x.wallet,changed=false,add=c.add81;
   const take=a=>{bag.push(st[a.i]);left-=a.sticker};
   const offers=add==null?raw:raw.slice(0,-1);
   for(const s of offers){
     const exact=all.find(a=>a.i===s.idx&&a.sticker<=left);
     if(exact){take(exact);continue}
     changed=true;
     const next=all.filter(a=>a.sticker<=left&&family(a.i)===family(s.idx)).sort((a,b)=>appetite(x.k,b)-appetite(x.k,a))[0];
     if(next)take(next)
   }
   if(!bag.length&&all.length)take(all.sort((a,b)=>appetite(x.k,b)-appetite(x.k,a))[0]);
   if(changed){c.meal60=false;d.swap++}
   if(add!=null){
     const a=all.find(a=>a.i===add&&a.sticker<=left);
     if(a)take(a);
     else{shop().board81.got--;delete c.add81;if(!changed)d.swap++}
   }
   return bag.length?bag:raw
 }
 function fits(c,a,b,x,y){
   const u=c.table?.client82;
   if(!live()||!u)return true;
   if(c.add81!=null&&Math.max(x,y)===c.items.length-1)return false;
   const lines=c.items.map((r,i)=>proposal(st[i===x?a:i===y?b:r.idx]));
   return lines.every(o=>o.sticker<=ceiling(u.k,o))&&lines.reduce((n,o)=>n+o.sticker,0)<=u.wallet
 }
 function lock(c){
   const x=c.table?.client82;if(!x||!live())return;
   const t=c.terms,h=t.house80;
   const rows=[...new Set(c.items)].map(s=>{
     const a=proposal(s),plan=prep(),op=g.gear().lv100(1),f=ingredient(a,t,plan,op);
     // Compare the same recipe and prep plan. Keep the quote fixed through respecs.
     const saved=op===5?Math.round((ingredient(a,t,plan,4)-f)*100):0;
     return {i:s.idx,j:a.j,ref:a.ref,b:a.sticker,raw:s.price,cost:f,speed:a.speed,...(saved>0?{saved125:saved}:{})}
   });
   if(x.cap&&c.terms.visit90)rows.forEach((row,i)=>row.b=Math.min(row.b,x.cap[i]));h.shop82={k:x.k,wallet:x.wallet,rows};
   c.eatPlan*=[.94,.82,1.06,1.13][x.k]
 }
 // Costs use the recipe's reference price. Charging less never makes ingredients cheaper.
 function ingredient(a,t,plan,op=g.gear().lv100(1)){
   const raw=(t.base71??.09)*t.price;
   const rich=Math.min(.37,.46*Math.max(0,1-26/a.ref))+.055*Math.max(0,1-45/a.ref);
   return round(a.ref*(raw+([0,2,3].includes(a.i)?0.22:.245)+rich+[.025,0,.02][a.j]+(plan===1?.065:0))*(1-MK100.recipeCuts793[op]/100))
 }
 function daily(s,c,gross,food,rent,fee,care,debt){
   const z=s.lab82;
   if(!z||s.mode60!=='house')return;
   const d=z.day;
   adjust(z,.40*(gross-food-rent-fee-care-debt));
   d.gross+=gross;d.rent+=rent;d.fee+=fee;d.food+=food;d.care+=care;d.debt+=debt;
   const x=c?.terms?.house80?.shop82;
   if(!x){
     // Cash can cross the fourth-stall unlock. Old dining checks have no cohort.
     if(!c?.terms?.house80||!Number.isInteger(c.party)||!Array.isArray(c.items))return;
     d.paid++;d.unclassified=(d.unclassified||0)+c.party;d.late+=+house80.late(c);
     for(const r of c.items)if(Number.isInteger(d.units[r.idx]))d.units[r.idx]++;
     return
   }
   d.paid++;d.heads[x.k]+=c.party;d.late+=+house80.late(c);
   for(const o of c.billItems){
     const a=x.rows.find(y=>y.i===o.idx);if(!a)continue;
     d.units[a.i]++;
     const key=a.i*3+a.j,old=z.xp[key];
     z.xp[key]=Math.min(master,old+(o.hand67?3:1));
     if(old<master&&z.xp[key]===master)g.tell('新招牌 · '+recipes[a.i][a.j]+'　出餐快 6%')
   }
 }
 function wrap(next){
   const z=state();if(!z)return '';
   const d=z.day;z.history=[d,...z.history.slice(0,6)];z.plan=0;z.day=fresh(next);
   return '收市 '+signed(net(d))+' · '
 }
 function time(dt){if(live())state().day.seconds+=dt}
 function lost(n){if(live())state().day.left+=n}
 function adjust(z,n){
   if(g.protect82?.())z.pool=clamp((z.pool||0)+n,-25000,150000)
 }
 function allowance(){return live()&&g.protect82?.()?Math.max(0,Math.floor(state().pool||0)):null}
 function spend(s,k,n){
   if(!s?.lab82||s.mode60!=='house')return;
   const z=s.lab82;z.day[k]=(z.day[k]||0)+n;
   adjust(z,k==='invest'?-n:-n*.40)
 }
 function set(i,j,v){if(!w.unlocked110(20)||v&&!w.unlocked110(22))return false;
   if(!live()||!st[i]?.unlocked||!Number.isInteger(i)||!Number.isInteger(j)||j<0||j>2||st[i].sold<unlock[j]||!Number.isInteger(v)||v<0||v>999)return false;
   return w.do522(()=>{const z=w.owner110;if(j!==1&&state().path[i]!==j&&!(z.recipes&(1<<i))){z.recipes|=1<<i;z.study+=100}state().path[i]=j;state().price[i]=v;g.refresh()})
 }
 function plan(){return false}
 function receipt(c){
   const x=c.terms?.house80?.shop82;if(!x)return '';
   const a=c.items.reduce((s,r)=>s+x.rows.find(v=>v.i===r.idx).b,0);
   return '<p>'+guests[x.k]+' · 餐牌合計 '+money(a)+' ／ 預算 '+money(x.wallet)+'</p><p>'+x.rows.map(y=>recipes[y.i][y.j]+' '+money(y.b)+' × '+c.items.filter(s=>s.idx===y.i).length).join('　')+'</p>'
 }
 const signed=n=>(n<0?'−':'')+money(Math.abs(n));

 // Store multipliers are loyalty bonuses, never part of the menu budget.
 const perk=MK100.sale;
 function priceLine(o,c,line,h,late){
   // Recover the pre-tip base. Limited-time boosts remain independent.
   const bonus=perk((c.otherMult/(c.tempMult||1))*(1+c.quality/100)+c.patrolAmt/Math.max(1,o.price));
   const tag=late?Math.max(1,Math.round(line.b/1.18)):line.b;
   const sub=round(tag*bonus*(c.tempMult||1));
   const tips=c.tipAmt>0?round(sub*c.tipRate):0;
   c.total=round(sub+tips);c.tipAmt=tips;
   c.qualityAmt=round(Math.max(0,sub-tag));
   return c.total
 }
 function material(t,o,c,l,a){
   const sub=c.total>0?l*(1-c.tipAmt/c.total):l;
   return {food:a.cost,bonus:t.host71?round(Math.max(0,sub)*(t.lead72?.30:.25)):0}
 }
 function estimated(s,x){
   if(!live())return x;
   const q=proposal(s);
   return q.sticker*perk(x/Math.max(.01,s.price))
 }
 function managed(rows,lines,mix,dining){
   if(!live()||!mix?.length||!lines.length)return null;
   const policy=w.policy521(),t=w.terms521();
   let amount=0,work=0,cost=0,market=0,total=0;
   for(const r of rows){
     const a=proposal(r,undefined,undefined,2,true);
     const priority=mix.find(l=>l.key===r.id)?.fraction||0;
     let audienceScore=0;
     for(let k=0;k<4;k++)audienceScore+=chance(k,a)/4;
     const share=priority*audienceScore;
     mix.find(l=>l.key===r.id).fraction=share;
     amount+=share*a.sticker;work+=share*r.price*policy.price;
     cost+=share*ingredient(a,t,2);total+=share;market+=priority*audienceScore
   }
   const ref=work/Math.max(.00001,total);
   const sale=amount/Math.max(.00001,total);
   if(total<.0001||!ref||!sale){for(const m of mix)m.fraction=1/mix.length;for(const l of lines)l.unit=1;return {food:.9,reach:0}}
   for(const m of mix)m.fraction/=total;
   const unit=sale*perk(lines[0].unit/ref);
   for(const l of lines)l.unit=unit;
   const variety=new Set(rows.map(r=>family(r.idx))).size;
   const reach=Math.pow(.67,Math.max(0,3-variety))*market;
   return {food:Math.min(.98,cost/total/unit),reach}
 }

 // All tools stay in the existing restaurant sheet. Only applying a change commits it.
 
 let pick=0,j=1,quote=0,page=-1;
 function tabs(btn,on,dirty=false){
   const buttons=[['open81','今日市況'],['lab82:book','研發定價'],['lab82:report','每日結算']];
   return '<div class="nav82">'+buttons.map(([k,label],i)=>btn(k,label,i===on||dirty,i===on?'on82':'')).join('')+'</div>'
 }
 const strategy=()=>'';
 function hint(d){
   if(d.asked>4&&d.priceLost/d.asked>.30)return '太多客嫌貴。試吓調低一款飲品同主食嘅價錢。';
   
   if(d.left>8)return '有客等唔切。可以幫手送餐，或者升級廚房設備。';
   if(d.swap>5&&d.swap>d.paid*.38)return '唔少客人要轉款或減單。平價茶點可以幫佢哋配餐。';
   if(d.gross&&net(d)<0)return '試吓恢復建議價，再檢查保養同入貨支出。';
   return d.paid?'升級熱賣餐品，每份賺多啲。':'等第一枱客埋單，就會開始見到收入。'
 }
 function msg(){
   if(!live())return '';
   const d=state().day;
   if(d.asked>=5&&d.priceLost/d.asked>.42)return '餐牌 · 客嫌貴';
   return ''
 }
 function change(code,x){
   const z=state();if(!live())return ['main',''];
   if(code==='report'||code==='page'){
     page=code==='report'?(z.history.length?0:-1):x;
     return ['report82','']
   }
   if(code==='plan'){
     return ['menu81',plan(x)?'':'未能儲存，請再試。']
   }
   if(code==='save'){
     if(!Number.isInteger(quote)||quote<0||quote>999)return ['lab82','請輸入 $1 至 $999 嘅整數。'];
     const name=recipes[pick][j];
     return ['lab82',set(pick,j,quote)?name+' 已儲存 · 新客用新價':'儲存失敗，請檢查配方條件。']
   }
   if(code==='recipe'&&x!==j&&unlock[x]<=st[pick].sold){j=x;quote=0}
   else if(code==='dish'||code==='book'){
     pick=code==='dish'?x:board()[0].idx;
     j=z.path[pick];quote=z.price[pick]
   }else if(code==='suggest')quote=0;
   else if(code==='less'||code==='more'){
     const base=Number.isFinite(quote)&&quote>0?quote:guide(st[pick],j);
     quote=clamp(Math.round(base)+(code==='less'?-1:1),1,999)
   }
   return ['lab82','']
 }
 function typed(input){
   if(!live())return;
   quote=/^[1-9][0-9]{0,2}$/.test(input.value)?+input.value:-1;
   const box=input.closest('.page81');
   box.querySelector('.preview82').innerHTML=preview();
   box.querySelector('[data-route="lab82:save"]').disabled=quote<0
 }
 function preview(){
   if(quote<0)return '<b class="alert82">入 $1 至 $999 整數</b>';
   const s=st[pick],a=proposal(s,j,quote),k=segment(),m=ceiling(k,a),z=state();
   const prepCost=ingredient(a,w.terms521(),prep()),sec=g.gear().estimate(s)*a.speed/pace(s);
   const affordable=guests.filter((_,i)=>ceiling(i,a)>=a.sticker&&wallet(i,1)>=a.sticker);
   const no=!affordable.length||a.sticker>m||a.sticker> wallet(k,1);
   let tip=!affordable.length?'呢個價，單人客都買唔起':no?'多數'+guests[k]+'嫌貴':a.sticker<prepCost?'低過食材成本':a.sticker>m*.91?'接近'+guests[k]+'預算':guests[k]+'負擔到';
   return '<div><span>客人見到 <b>'+money(a.sticker)+'</b></span><span>食材 '+money(prepCost)+'</span><span>約 '+sec.toFixed(1)+' 秒</span></div>'+
    '<small class="'+(no||a.sticker<prepCost?'alert82':'')+'">'+tip+' · '+guests[k]+'單人最多 '+money(Math.min(m,wallet(k,1)))+'</small>'
 }
 function labView(btn){
   const z=state(),s=st[pick],points=z.xp[pick*3+j],a=proposal(s,j,Math.max(0,quote));
   const on=w.onSale(s),old=proposal(s);
   const options=st.filter(x=>x.unlocked).sort((u,v)=>Number(w.onSale(v))-Number(w.onSale(u))||u.idx-v.idx);
   return '<div class="page81 studio82">'+tabs(btn,1)+
   '<div class="hero82">'+icon(s)+'<div><small>'+names[pick]+'　·　'+(on?'供應中':'暫停供應')+'　·　已送 '+s.sold+' 份</small><strong>'+recipes[pick][j]+'</strong><small>現用 '+paths[old.j]+'　'+money(old.sticker)+'　'+(z.price[pick]?'自訂價':'跟建議價')+'</small></div></div>'+
   '<div class="row82"><b>揀配方</b><small>轉配方會先用建議價</small></div><div class="routes82">'+paths.map((name,i)=>{
    const left=unlock[i]-s.sold;
    const t=left>0?'再送 '+left+' 份':['快 24%','正常速度','慢 26%'][i];
    return btn('lab82:recipe:'+i,'<b>'+name+'</b><small>'+t+'</small><small>'+money(guide(s,i))+' 建議</small>',left>0,j===i?'chosen82':'')
   }).join('')+'</div><div class="progress82"><div><span>'+['學生、上班族鍾意','街坊鍾意','食家願意畀多啲'][j]+'</span><b>'+(a.star?'★ 招牌菜':'招牌進度 '+points+' / '+master)+'</b></div><progress max="30" value="'+points+'"></progress><small>'+(a.star?'出餐再快 6% · 客人願意畀多 9%':'埋單每份 1 點，親手做 3 點。滿 30 點變招牌。')+'</small></div>'+
   '<div class="row82"><b>每份底價</b></div>'+
   '<div class="price82">'+btn('lab82:less','−')+'<label>$ <input aria-label="每份底價" inputmode="numeric" type="text" maxlength="3" value="'+(quote<0?'':a.base)+'"></label>'+btn('lab82:more','＋')+btn('lab82:suggest','用建議價')+'</div>'+
   '<div class="preview82">'+preview()+'</div>'+
   '<small class="note82">自訂價餐品由你升級，管家會略過。</small>'+
   '<div class="row82"><b>換餐品</b><small>揀另一款會放棄未儲存改動</small></div><div class="shelf82">'+options.map(r=>{
     const i=r.idx,star=isStar(i,z.path[i]);return btn('lab82:dish:'+i,icon(r)+'<span>'+(star?'★ ':'')+names[i]+'</span><small>'+(w.onSale(r)?money(sticky(r)):'暫停供應')+'</small>',pick===i,pick===i?'chosen82':'')
   }).join('')+'</div><div class="save81"><div>'+btn('open81','今日市況')+btn('lab82:save','儲存配方同底價',quote<0,'prime')+'</div></div></div>'
 }
 function report(btn){
   const z=state(),d=z.history[page]??z.day,now=d===z.day,v=net(d);
   const top=d.units.indexOf(Math.max(...d.units)),people=d.heads.reduce((a,b)=>a+b,d.unclassified||0);
   const advice=hint(d),ratio=d.gross?Math.round(v/d.gross*100):null;
   const line=(k,n)=>'<div><span>'+k+'</span><b>'+signed(n)+'</b></div>';
   return '<div class="page81 studio82">'+tabs(btn,2)+
   '<div class="paper82"><div class="when82">'+btn('lab82:page:'+(page+1),'‹ 上日',page>=z.history.length-1)+'<b>第 '+d.num+' 日 · '+(now?'營業中':'已收市')+'</b>'+btn('lab82:page:'+(page-1),page===0?'今日 ›':'下日 ›',now)+'</div>'+
   '<div class="profit82"><small>'+events[d.event]+'　·　'+(d.part?'部分時段':'旺角總店')+'</small><strong>'+(v<0?'淨虧損 ':'淨賺 ')+money(Math.abs(v))+'</strong><span>'+people+' 人埋單　'+(ratio==null?'未有收入':'淨利率 '+ratio+'%')+'</span></div>'+
   (now||d.work92?owner79.day92(d,money,now?'今日':'當日'):'')+'<div class="receipt82">'+line('營業額',d.gross)+line('食材及特餐入貨',-d.food)+(d.wage?line('舊合約支出',-d.wage):'')+line('租金及保養',-d.rent-d.care)+(d.fee?line('管家抽成',-d.fee):'')+(d.debt?line('還款',-d.debt):'')+line('營業淨額',v)+'</div>'+(d.invest?'<small class="note82">另計管家投資　−'+money(d.invest)+'　投資後 '+signed(v-d.invest)+'</small>':'')+
   '<div class="take82"><b>'+(d.units[top]?'最暢銷 · '+names[top]+'　'+d.units[top]+' 份':'等候第一張堂食單埋單')+'</b><div>睇餐牌 '+d.asked+' 組　嫌貴離開 '+d.priceLost+' 組</div><div>轉款或減單 '+d.swap+' 組</div><div>等位離開 '+d.left+' 人</div></div>'+
   '<p>'+advice+'</p></div><div class="types82">'+guests.map((n,i)=>'<span>'+n+'<b>'+d.heads[i]+' 人</b></span>').join('')+'</div>'+
   (d.unclassified?'<small class="note82">另有 '+d.unclassified+' 位舊單客人，已計入總人數，未分客群。</small>':'')+
   '<small class="note82">每個遊戲日約 25 分鐘，保留最近 7 日。按實收實付記帳，唔會再扣錢。唔計裝修、升級、額外獎勵及離線代管。人數只計堂食。</small>'+
   '<div class="save81"><div>'+btn('open81','今日市況')+btn('exit','繼續營業',false,'prime')+'</div></div></div>'
 }
 return {family90:family,name90:i=>names[i],recipe90:i=>recipes[i][state().path[i]],limit90:(k,i)=>ceiling(k,proposal(st[i])),wallet90:wallet,guest90(k,n,ids){const amount=wallet(k,n),offers=candidates(k,amount);return ids.every(i=>offers.some(a=>a.i===i))&&ids.reduce((v,i)=>v+sticky(st[i]),0)<=amount?{k,wallet:amount}:null},allowance,match,msg,tabs,change,typed,labView,report,strategy,ingredient,prep,init,live,pace,lock,order,preferred,price,sticky,proposal,plan,set,priceLine,material,estimated,managed,wrap,arrival,accept,fits,daily,spend,receipt,lost,time,net}
}

function verify82(s,i){
 const z=s.lab82;
 const n=(x,u=1e12)=>Number.isFinite(x)&&x>=0&&x<=u;
 const int=(x,u)=>Number.isInteger(x)&&n(x,u);
 const arr=(a,len,u)=>Array.isArray(a)&&a.length===len&&a.every(x=>int(x,u));
 const validDay=d=>d&&int(d.skill122??0,1e14)&&owner79.valid92(d.work92)&&int(d.num,1e9)&&int(d.event,7)&&typeof d.part==='boolean'&&n(d.invest??0)&&int(d.unclassified??0,1e9)&&arr(d.units,14,1e9)&&arr(d.heads,4,1e9)&&
  ['seconds','gross','food','wage','rent','care','fee','debt','paid','late','priceLost','swap','left','asked'].every(k=>n(d[k]));
 if(z&&(i!==0||!s.board81||!arr(z.path,14,2)||!arr(z.price,14,999)||!arr(z.xp,42,30)||!int(z.plan,2)||!n((z.pool??0)+25000,175000)||
   !validDay(z.day)||z.day.num!==s.board81.num||z.day.event!==s.board81.key||
   !Array.isArray(z.history)||z.history.length>7||!z.history.every(validDay)))throw Error('Invalid daily books');
 for(const r of s.scene||[]){
   const x=r.terms?.house80?.shop82;
   if(x==null)continue;
   if(!z||!int(x.k,3)||!int(x.wallet,5000)||!Array.isArray(x.rows)||x.rows.length>14||
     x.rows.some(a=>!a||!int(a.i,13)||!int(a.j,2)||!int(a.b,1500)||!a.b||!int(a.raw,1e6)||!a.raw||!int(a.ref,2e6)||!n(a.cost,2e6)||!n(a.speed,2)||a.speed<.4)||
     new Set(x.rows.map(a=>a.i)).size!==x.rows.length||!r.items.every(k=>x.rows.some(a=>a.i===k))||
     r.items.reduce((v,k)=>v+x.rows.find(a=>a.i===k).b,0)>x.wallet)throw Error('Invalid order price')
 }
}

function variety732(n){return 1-.0075*Math.min(8,Math.max(0,n-6))}
function reference82(i,p,c=1){
 const first=[18,61,20,22,42,50,58,88,64,92,67,71,75,80][i];
 const last=[45,141,62,65,118,128,134,187,148,196,155,162,170,178][i];
 const low=[18,20,20,22,42,50,58,68,36,32,35,56,54,59][i];
 const top=[39,44,44,46,77,83,89,102,65,55,59,92,90,101][i];
 const t=(p-first)/(last-first);
 const tag=low+t*(top-low)+([0,2,3].includes(i)&&c===1&&p>first?1*(1-t):0);
 return Math.round(tag*(c<=1?1:c===2?1.12:c===3?1.22:1.30+.0535*(Math.min(c,20)-4)))
}


// Mong Kok. Visitors occupy real places in the queue. No bonus sales, synthetic bills or wall-clock timers.
const quests90=[
 {name:'第一批熟客',who:'阿喵',gift:'開張銅牌',scene:'出餐檯掛上開張牌'},
 {name:'街坊都有得揀',who:'雲姨',gift:'街坊之選',scene:'門口亮起紅燈籠'},
 {name:'放學鐘聲',who:'阿晴',desc:'飲品 ＋ 茶點',k:0,n:6,need:4,sec:22,a:0,b:1,gift:'放學茶聚',scene:'門邊擺上第一隻金盃'},
 {name:'喵其林推介',who:'神秘食客',desc:'1 款招牌 ＋ 另 1 款',n:1,score:65,stars:1,gift:'喵其林推介',scene:'招牌加上推介金章'},
 {name:'的士交更',who:'強叔',desc:'快手主食 ＋ 飲品',k:1,n:7,need:5,sec:10,a:2,b:0,j:0,gift:'飛車快餐',scene:'大門添上翡翠金邊'},
 {name:'喵其林一星',who:'神秘食客',desc:'兩款招牌，試食兩次',n:2,score:77,stars:2,gift:'喵其林一星',scene:'第一粒星亮燈'},
 {name:'花墟採訪',who:'記者阿芷',desc:'匠心茶點 ＋ 飲品',k:3,n:7,need:5,sec:8,a:1,b:0,j:2,q:25,gift:'封面名店',scene:'門外亮起金色花燈'},
 {name:'喵其林二星',who:'神秘食客',desc:'招牌飲品、茶點、主食各一',n:3,score:86,stars:3,families:1,gift:'喵其林二星',scene:'招牌亮起第二粒星'},
 {name:'喵其林三星',who:'神秘食客',desc:'快手、經典、匠心招牌各一',n:3,score:93,min:84,stars:3,paths:1,gift:'喵其林三星',scene:'三星冠冕與兩座金盃'},
 {name:'太子早班車',who:'強叔',k:1,n:7,need:6,sec:4,a:0,b:2,j:0},
 {name:'油麻地戲迷',who:'阿晴',k:0,n:8,need:6,sec:4.5,a:1,b:0,j:1},
 {name:'尖沙咀雙拼',who:'阿芷',k:3,n:6,need:5,sec:5.5,a:2,b:2,j:2,q:50},
 {name:'深水埗街坊宴',who:'雲姨',k:2,n:8,need:7,sec:4.5,a:2,b:1,j:1,q:45},
 {name:'佐敦茶走會',who:'明哥',k:3,n:7,need:6,sec:3.5,a:0,b:0,j:2,q:60},
 {name:'旺角壓軸試味',who:'神秘食客',desc:'三類招牌，各用一種手藝',n:3,score:95,min:91,stars:3,paths:1,families:1}
];
const signs90=[
 ['茶記探店','翡翠茶樓',9,'#075448','#94fbd4',0x33dcac],
 ['紅雨到港','雨夜霓虹',11,'#292953','#a8daff',0x65bcff],
 ['通宵追波','球迷夜場',12,'#183f32','#bfee5c',0xbeed58],
 ['花墟早市','花墟晨光',13,'#752c48','#ffc4d5',0xff92b5],
 ['學校假期','雪糕小屋',10,'#355282','#fff5be',0xffe294],
 ['旺角趕工','彌敦快線',9,'#742a19','#ffbd73',0xffab5e],
 ['街坊夜墟','西洋菜街',12,'#41255d','#eed0ff',0xda87ff],
 ['冰室懷舊日','老派冰室',10,'#44332a','#fff4ba',0xffde93]
];

/* Letters are played through the Mong Kok dining room, including normal seats, wages and the till. */
const hosts91=[
 {name:'阿晴',color:'#955474',fur:0xf9bb80,coat:0x9e5270,lines:[
  ['畢業相',0,1,0],
  ['第一份糧',1,2,2],
  ['開學鐘聲',2,0,1]]},
 {name:'強叔',color:'#a13d2c',fur:0xcda07e,coat:0xb42f2a,lines:[
  ['尾班車',2,0,1],
  ['的士大合照',1,0,0],
  ['交低車匙',2,1,2]]},
 {name:'雲姨',color:'#277762',fur:0xffdfba,coat:0x198572,lines:[
  ['花墟散市',0,1,2],
  ['趕去送花',2,0,1],
  ['老街坊重聚',2,1,0]]},
 {name:'阿芷',color:'#48578a',fur:0xdecab8,coat:0x48578a,lines:[
  ['封面相',1,0,0],
  ['截稿之前',0,2,1],
  ['幕後嗰餐',1,2,2]]},
 {name:'明哥',color:'#966029',fur:0xdf9261,coat:0xd98c2d,lines:[
  ['半場休息',2,1,1],
  ['落雨收操',1,0,2],
  ['銀盃慶功',2,0,0]]},
 {name:'阿米',color:'#24556b',fur:0xebb989,coat:0x23648b,lines:[
  ['試菜夜',2,0,2],
  ['師徒同枱',2,1,0],
  ['開檔前一餐',0,1,1]]}
];
const modes91=['齊菜合照','趕時間','趁熱食'];
for(let round=0;round<3;round++)for(const [host,h] of hosts91.entries()){
 const [name,a,b,mode]=h.lines[round];
 quests90.push({name,who:h.name,a,b,host,round,mode,k:3,n:3,need:2,feast:true});
}

const duets91=[
 [0,17,'畢業鐘聲'],[5,16,'師傅睇波'],[11,4,'球場開飯'],[2,7,'花墟夜班'],
 [14,13,'老友餞行'],[9,16,'報館決賽'],[3,10,'球隊合照'],[6,11,'師徒謝師宴']
];
for(const [i,[a,b,name]] of duets91.entries()){
 const first=quests90[15+a],other=quests90[15+b];
 quests90.push({...first,name,round:2,n:4,need:3,team:i,duet:{...other,round:2}})
}
const side91=(q,index)=>index%2&&q.duet?q.duet:q;
const isHeld91=(r,i)=>!!r.hold!==(!!quests90[r.id].duet&&i%2===1);
const fresh91=()=>({at:-1,win:0,gold:0,best:Array(18).fill(0),size:2,hold:0,poster:0});
const total91=n=>n.toString(2).split('1').length-1;
const validSize91=n=>[2,4,6,8].includes(n);
const times91=[[[10,13,19,22],[43,48,54,63],[20,24,27,32]],[[5,7,13,16],[32,35,40,46],[14,17,21,24]],[[2,3,10,12],[25,26,31,35],[10,12,15,18]]];
const target91=(q,n)=>times91[q.round][q.mode][n/2-1];
function verify91(z,int,fail){
 const f=z.f91;
 if(!f)return;
 if((f.win>>6&f.win)!==f.win>>6||!Number.isInteger(f.at)||z.step!==9||!int(f.at+1,26)||!int(f.pairs??0,255)||!int(f.duetGold??0,255)||(f.duetGold&f.pairs)!==(f.duetGold||0)||(f.at>=18||f.pairs)&&f.win!==262143||!int(f.win,262143)||!int(f.gold,262143)||(f.gold&f.win)!==f.gold||
  !validSize91(f.size)||!int(f.hold,1)||!int(f.poster,6)||f.poster&&!(f.win&(1<<(f.poster-1)))||
  !Array.isArray(f.best)||f.best.length!==18||f.best.some((v,i)=>v===0?(f.win>>i&1):!validSize91(v)||!(f.win>>i&1)))fail()
}

function verify90(s,i,owner260){
 if(!MK124.valid(s.masters124,s,i))throw Error('Invalid shop speciality');
 if(!MK100.check(s.talent100)||s.talent100&&(i||(s.talent100.grid270?!owner260||!Paths270.check(owner260,s.talent100):owner260?.keepPoints260!=null?!Career260.accepts(owner260,s.talent100.v):MK100.cost(s.talent100.v)>MK100.points(s.raw.stations.reduce((n,r)=>n+(r.sold||0),0)))||s.talent100.auto&&(s.talent100.keep793==null?s.talent100.v[2]<5:!owner260||MK100.ownerRank793(Owner110.info(owner260).lv,s.talent100.keep793.rank)<5)||s.talent100.fire&&s.talent100.v[0]<5))throw Error("Invalid owner build");
 if(!owner79.valid92(s.work92)||s.skill122!=null&&(!Number.isSafeInteger(s.skill122)||s.skill122<0||s.skill122>=1e14))throw Error('Invalid initial activity');
 if(s.prep92!=null){
  if(i||typeof s.prep92!=='object'||Array.isArray(s.prep92))throw Error('Invalid preparation');
  for(const [idx,a] of Object.entries(s.prep92)){
   const roast=idx==='6';
   if(!roast&&idx!=='0'||!a||!Number.isInteger(a.stars)||a.stars<2||a.stars>(roast?4:3)||
      a.quality!==(roast?[4,6,9,13,17]:[4,7,11,14])[a.stars]||!MK100.earned793(a.bonus)&&a.bonus!==80||
      !Number.isInteger(a.tip)||a.tip<2||a.tip>6||!Number.isInteger(a.n)||a.n<=0||a.n>5)throw Error('Invalid preparation batch')
  }
 }
 const z=s.guide90,fail=()=>{throw Error('Invalid Mong Kok chapter')};
 const int=(v,m=1e9)=>Number.isInteger(v)&&v>=0&&v<=m,arr=(a,n,m)=>Array.isArray(a)&&a.length===n&&a.every(x=>int(x,m)),num=(v,m)=>Number.isFinite(v)&&v>=0&&v<=m;
 if(z){
  verify91(z,int,fail);
  if(i||!int(z.step,9)||!int(z.seq)||!int(z.seals,63)||!int(z.signs??0,255)||!int(z.sign??0,8)||(z.sign&&!(z.signs&(1<<(z.sign-1))))||!int(z.gold,63)||!int(z.wins)||!arr(z.best,15,100)||!int(z.pick,5)||!int(z.unread,1)||(z.gold&z.seals)!==z.gold)fail();
  for(const r of [z.run,z.last]){
   if(!r)continue;
   if(!int(r.id,quests90.length-1)||r.id<2||!int(r.seq,z.seq))fail();
   const q=quests90[r.id];
   if(r.path!=null&&!arr(r.path,r.menu.length,2))fail();
   if(q.feast&&(!z.f91||q.duet&&z.f91.win!==262143||!validSize91(r.size)||!int(r.hold,1)||r===z.run&&z.f91.at!==r.id-15))fail();
   if(r===z.run&&!q.feast&&z.f91?.at>=0)fail();
   if(!Array.isArray(r.rows)||r.rows.some(a=>!a||!int(a.span??0,9999)||!int(a.cold??0,9999)||!(r.mask&(1<<a.index)))||new Set(r.rows.map(a=>a.index)).size!==r.rows.length)fail();
   if(r.daily!=null&&(!int(r.daily,7)||signs90[r.daily][2]!==r.id||z.seals!==63))fail();
   if((r.student!=null&&(q.k!==0||!arr(r.student,2,1500)||r.student.some(x=>!x)))||!arr(r.menu,Math.max(2,q.stars||0),13)||new Set(r.menu).size!==r.menu.length||!num(r.t,361)||!num(r.next,500)||!int(r.issued,q.n)||!int(r.mask,(1<<r.issued)-1)||!int(r.hit,r.issued)||!int(r.done,r.issued)||r.done!==r.mask.toString(2).split('1').length-1||
     !Array.isArray(r.rows)||r.rows.length!==r.done||r.rows.some(a=>!a||!arr(a.m,6,30)||!int(a.v,100)||!int(a.reason,5)||!int(a.t,9999)||!int(a.wait,9999)||!int(a.q,9999)||!int(a.index,q.n-1))||
     (r===z.run&&(!s.lab82||Math.min(r.id,9)!==z.step||r.done===q.n))||
     (r===z.last&&(!int(r.score,100)||!int(r.pass,1)||!int(r.perfect,1)||r.done!==q.n)))fail()
  }
 }
 function note(o,seated){
  if(!o)return;
  if(!z||!int(o.id,quests90.length-1)||o.id<2||!int(o.cool??0,9999)||!int(o.call??0,1)||!int(o.seq,z.seq)||!int(o.index,quests90[o.id].n-1))fail();
  if(seated){
   const n=o.ids?.length;
   if((quests90[o.id].feast?!validSize91(n):n!==2)||!int(o.grade,2)||!arr(o.gear,n,3)||!arr(o.ids,n,13)||o.ids[0]===o.ids[1]||o.ids.some((v,i)=>v!==o.ids[i%2])||!int(o.wait,9999)||!int(o.star,2))fail()
  }
 }
 for(const a of s.door||[])note(a.note90,false);
 for(const a of s.scene||[])note(a.terms?.visit90,true)
}
function journey90(g,board){
 const {lab,w,st,day}=g,shop=()=>w.here522(),data=()=>shop()?.guide90;
 const tasks=quests90,chapters=['阿喵開舖','街坊生意','旺角爭霸','全港聞名','傳奇茶記'];
 const chapter=[0,1,2,2,3,3,4,4,4,4],paths=['快手','經典','匠心'],families=['飲品','茶點','主食'];
 const opened=()=>st.filter(s=>s.unlocked).length;
 const clamp=(x,m=100)=>Math.min(m,Math.max(0,Math.round(x)||0)),mean=a=>a.reduce((t,x)=>t+x,0)/Math.max(1,a.length);
 const current=z=>z.step<9?z.step:z.f91?.at>=0?15+z.f91.at:9+z.pick;
 const state=()=>shop().guide90??={step:0,seq:0,seals:0,gold:0,wins:0,pick:0,best:Array(15).fill(0),unread:0};
 const rank=()=>{const z=data();return z?z.step+Number(z.seals===63)+Number(z.gold===63):0};
 const pop=(n)=>n.toString(2).split('1').length-1;
 const viewers=()=>g.view90();
 // Optional rotating encore. Only the first unlock of a style changes the facade.
 function encore(z){
   if(z.seals!==63||!lab.live())return;
   const d=shop().board81,key=d.key,info=signs90[key],id=info[2],q=tasks[id];
   if((z.signs||0)&(1<<key))return;
   const options=st.filter(s=>s.unlocked&&lab.family90(s.idx)===q.a).map(s=>s.idx);
   const i=d.wish.find(j=>options.includes(j))??options[d.num%options.length];
   if(i!=null)return {key,info,id,q,i}
 }
 const included=(bonus,ids)=>!!bonus&&ids[0]===bonus.i&&pathOf(bonus.i).star;
 const first=()=>g.sold()>=8,second=()=>opened()>=4&&(viewers().regular>=3||g.sold()>=40);
 let refresh=0;
 function tick(dt){
  if(!g.live())return;
  const fresh=!data(),z=state();
  if((refresh-=dt)<=0||fresh){
    refresh=.45;
    const before=z.step;
    if(z.step===0&&first())z.step=1;
    if(z.step===1&&second())z.step=2;
    if(before!==z.step){z.unread=1;if(!fresh||before)g.tell('獲得「'+tasks[z.step-1].gift+'」 · 入挑戰睇進度')}
    paint()
  }
  const r=z.run;if(!r||day().rest)return;
  r.t+=dt;
  if(r.t>=240){
   r.t=240;r.issued=tasks[r.id].n;
   for(let i=0;i<r.issued;i++)miss({id:r.id,seq:r.seq,index:i},4)
  }
 }
 const pathOf=i=>lab.proposal(st[i]);

 const fair=()=>data().f91??=fresh91();
 const cap91=()=>g.capacity91();
 const groupSize=()=>Math.min(fair().size,Math.max(2,cap91()));
 // Only the next letter from each guest is offered, so a later chapter cannot be skipped.
 function letter(f,h){
  for(let j=h;j<18;j+=6)if(!(f.win>>j&1))return j;
  for(let j=h;j<18;j+=6)if(!(f.gold>>j&1))return j;
  return h+6*((shop().board81?.num||0)%3)
 }
 function pickNext(f,after){
  const pool=hosts91.map((_,i)=>letter(f,(after+1+i)%6));
  return pool.find(i=>!(f.win>>i&1))??pool.find(i=>!(f.gold>>i&1))??pool[0]
 }
 function award91(z,r,perfect){
  const f=fair(),i=r.id-15,bit=1<<i;
  if(tasks[r.id].duet){
   const index=i-18;
   f.pairs=(f.pairs||0)|(1<<index);if(perfect)f.duetGold=(f.duetGold||0)|(1<<index);
   f.at=pickDuo91(f,index);
   return (perfect?'聯席金章':'聯席成功')+' · '+tasks[r.id].name+'　'+total91(f.pairs)+'/8'
  }
  f.win|=bit;if(perfect)f.gold|=bit;
  f.best[i]=Math.max(f.best[i],r.size);f.poster=tasks[r.id].host+1;
  f.at=pickNext(f,i);return (perfect?'金章':'成功接待')+' · '+tasks[r.id].name+'　'+total91(f.win)+'/18'
 }
 const tableRun=(c)=>{
  const o=c?.terms?.visit90;
  return o?.id>=15?active(o):null
 };
 function delivered(job,now){
  const c=job.cust,r=tableRun(c);if(!r)return;
  const o=c.terms.visit90;
  o.cool=Math.max(o.cool||0,clamp(10*(now-(job.readyAt??now)),9999))
 }
 // Never hold ordinary dishes or seize a server. A held table is released together or
 // when its oldest dish hits the limit. Reloaded plates retain their actual age.
 function holding(job,now){
  const c=job.cust,r=tableRun(c);
  if(!r||!isHeld91(r,c.terms.visit90.index)||c.terms.visit90.call||c.servedCount)return false;
  const line=g.line();
  let pending=false;
  for(const j of line)if(j.cust===c){
    if(!j.snap?.cooked)pending=true;
    else if(now-(j.readyAt??now)>=3)return false
  }
  return pending
 }
 const called=j=>!!(j.cust?.terms?.visit90?.call&&j.snap?.cooked&&tableRun(j.cust));
 function call(c){
  const r=tableRun(c);
  if(!r||c.servedCount>=c.items.length)return false;
  const o=c.terms.visit90;if(o.call)return false;
  o.call=1;g.refresh();g.tell('已通知樓面先送呢枱，未煮好嘅照常等');return true
 }
 function badge(c){
  const r=tableRun(c);if(!r)return '';
  if(c.terms.visit90.call)return '已優先';
  if(isHeld91(r,c.terms.visit90.index)){
   let ready=c.items.length;for(const j of g.line())if(j.cust===c&&!j.snap?.cooked)ready--;
   if(ready&&ready<c.items.length&&!c.servedCount)return '備好 '+ready+'/'+c.items.length
  }
  return '撳我先送'
 }

 function matches(q,ids){
  const p=ids.map(pathOf),f=ids.map(lab.family90);
  if(q.feast)return f[0]===q.a&&f[1]===q.b;
  if(q.score)return p.filter(x=>x.star).length>=q.stars&&(!q.families||new Set(f).size===3)&&(!q.paths||new Set(p.map(x=>x.j)).size===3);
  return f[0]===q.a&&f[1]===q.b&&(q.j==null||p[0].j===q.j)
 }
 const pairs=(q,ids)=>q.stars===3?[[ids[0],ids[1]],[ids[1],ids[2]],[ids[2],ids[0]]]:[ids.slice(0,2)];
 const can=(q,ids)=>q.feast?!!lab.guest90(q.k,groupSize(),Array.from({length:groupSize()},(_,j)=>ids[j%2])):pairs(q,ids).every(a=>lab.guest90(q.k??3,q.score?1:2,a));
 function choices(q){
  if(!lab.live())return [];
  const menu=board.selling(),out=[];
  for(const a of menu)for(const b of menu){
   if(a===b||(q.score&&a>b))continue;
   for(const c of q.stars===3?menu:[-1]){
    if(c>=0&&c<=b)continue;
    const ids=c>=0?[a,b,c]:[a,b];if(!matches(q,ids))continue;
    out.push({ids,ok:can(q,ids),fee:ids.reduce((v,i)=>v+pathOf(i).sticker,0),stars:ids.filter(i=>pathOf(i).star).length})
   }
  }
  const bonus=encore(data()),pick=a=>bonus?.q===q&&included(bonus,a.ids)?1:0;
  return out.sort((x,y)=>y.ok-x.ok||pick(y)-pick(x)||y.stars-x.stars||x.fee-y.fee)
 }
 // The preview is the maximum offered solely to this group, even if the shop changes its prices later.
 function student(ids){
  return ids.map(i=>Math.min(pathOf(i).sticker,lab.limit90(0,i)))
 }
 const active=o=>{
  const r=data()?.run;
  return o&&r&&r.seq===o.seq&&r.id===o.id&&o.index<r.issued&&!(r.mask&(1<<o.index))?r:null
 };
 function next(){
  if(!g.live())return null;
  const r=data()?.run;if(!r||r.t<r.next||r.issued>=tasks[r.id].n)return null;
  return {n:r.size||(tasks[r.id].score?1:2),seq:r.seq,id:r.id,index:r.issued}
 }
 function issue(entry,{id,index,seq}){
  const r=data().run;
  entry.note90={id,index,seq};r.issued++;
  r.next=r.t+(tasks[id].duet?(index%2===0?1:14+r.size*1.6):tasks[id].score?14+(seq+index*5)%9:tasks[id].feast?10+r.size*1.5:id>8?5:8)
 }
 function seat(entry,wait){
  const o=entry.note90,r=active(o);if(!r)return null;
  const q=tasks[r.id],a=pairs(q,r.menu),pairIds=a[o.index%a.length];
  const ids=q.feast?Array.from({length:r.size},(_,i)=>pairIds[i%2]):pairIds;
  let client;
  if(lab.live()&&matches(q,r.menu)&&(!r.path||r.menu.every((v,i)=>pathOf(v).j===r.path[i]))){
   if(r.student&&ids.every(i=>w.onSale(st[i]))){
    const cap=student(ids).map((v,j)=>Math.min(v,r.student[j])),wallet=lab.wallet90(0,entry.n);
    if(cap[0]+cap[1]<=wallet)client={wallet,k:0,cap}
   }else client=lab.guest90(q.k??3,entry.n,ids)
  }
  if(lab.live()){shop().lab82.day.asked++;if(!client)shop().lab82.day.priceLost++}
  if(!client){miss(o,3);return {client:null}}
  return {...o,client,ids,grade:shop().grade??1,gear:ids.map(i=>st[i].equip||0),wait:clamp(wait,9999),star:pairIds.filter(i=>pathOf(i).star).length}
 }
 const empty=()=>[0,0,0,0,0,0];
 function miss(o,reason=2){
  const r=active(o);if(!r)return;
  record(r,{index:o.index,t:0,wait:0,q:0,m:empty(),v:0,reason});
 }
 function paid(c){
  const o=c?.terms?.visit90,r=active(o);if(!r)return;
  const a=side91(tasks[r.id],o.index),items=c.billItems||[],rows=c.terms.house80?.shop82?.rows||[];
  if(o.ids.some((i,k)=>items.filter(x=>x.idx===i).length<1+Math.floor(k/2)||!rows.some(x=>x.i===i)))return miss(o,4);
  const t=clamp(10*house80.elapsed(c),9999),wait=o.wait,qu=clamp(mean(items.map(b=>b.quality||0)),9999);
  let m=empty(),v=0,reason=0;
  const span=clamp((c.finishDelay||0)*10,9999),cold=o.cool||0;
  if(a.feast){
    const measure=[span,t,cold][a.mode];
    reason=measure>target91(a,r.size)?1:0;
    v=reason?0:100
  }else if(a.score){
    const level=mean(o.gear),rate=mean(rows.map(b=>b.b/Math.max(1,b.ref)));
    const env=viewers();
    m=[clamp(10+Math.min(12,qu*.34)+level*1.33+2*o.grade,30),10+o.star*5,
       clamp(20-Math.max(0,t/10-6)*.97-Math.min(10,Math.max(0,wait-4)*.27)+Math.min(3,Math.max(0,4-t/10)*1.6),20),
       clamp(6+house80.level(g.sold())+Math.min(2,Math.floor(data().step/3))+env.design,15),
       clamp(10-Math.max(0,rate-.94)*28,10),clamp(env.clean/20,5)];
    v=m.reduce((s,x)=>s+x,0)
  }else{
    reason=t>a.sec*10?1:qu<(a.q||0)?5:0;
    v=reason?0:100
  }
  record(r,{index:o.index,t,wait,q:qu,m,v,reason,span,cold})
 }
 function record(r,row){
  r.rows.push(row);r.done++;r.hit+=Number(!row.reason);r.mask|=1<<row.index;
  const q=tasks[r.id],z=data();
  if(r.done===q.n){
   const score=clamp(mean(r.rows.map(a=>a.v))),lowest=Math.min(...r.rows.map(a=>a.v));
   const pass=!!(q.score?score>=q.score&&lowest>=(q.min||1):r.hit>=q.need),perfect=pass&&(q.score?lowest>=q.score:r.hit===q.n);
   if(!q.feast)z.best[r.id]=Math.max(z.best[r.id],score);
   z.last={...r,score,pass:+pass,perfect:+perfect};z.unread=1;delete z.run;
   let tip='再試一次 · 入挑戰睇評語';
   if(pass){
    if(r.id<9){z.step++;tip='獲得「'+q.gift+'」 · '+q.scene}
    else if(q.feast)tip=award91(z,r,perfect);
    else{
     const bit=1<<(r.id-9);z.seals|=bit;if(perfect)z.gold|=bit;
     z.wins++;z.pick=(r.id-8)%6;
     if(r.daily!=null){
      z.signs=(z.signs||0)|(1<<r.daily);z.sign=r.daily+1
     }
     tip=(perfect?'金印！':'過關！')+' · 巡迴 '+pop(z.seals)+'/6　金印 '+pop(z.gold)+'/6'
    }
   }
   if(pass&&r.daily!=null)tip='新招牌亮燈 · '+signs90[r.daily][1];page=2;g.tell(tip)
  }
  paint()
 }
 function look(o,normal){
   const q=side91(tasks[o.id],o.index);
   if(q.score)return normal;
   if(q.feast){
    const h=hosts91[q.host];return {fur:h.fur,outfit:h.coat,apron:0xffedb7,pants:0x2c3634,glasses:q.host===1||q.host===3,collar:0x962a1e,mouth:'cat'}
   }
   return {fur:[0xf2bf83,0xf0e5c6,0xe19d6a][o.index%3],outfit:0x1c7868,apron:0xffd48c,pants:0x40302d,glasses:false,collar:0x993732,mouth:'cat'}
 }
 function receipt(c){const o=c?.terms?.visit90;return !o||tasks[o.id].score?'':tasks[o.id].feast?'<p>街坊宴 · '+tasks[o.id].name+' · '+modes91[side91(tasks[o.id],o.index).mode]+'</p>':'<p>街坊約單 · '+tasks[o.id].name+' · '+tasks[o.id].sec+' 秒內上齊</p>'}

 let page=0,pair=0,button,asked=false;
 function act(x,y){
  if(!g.live())return '';
  const z=state(),id=current(z),q=tasks[id];
  if(x==='page'){page=y===2&&z.last?2:y===1?1:0;asked=false;z.unread=0;return ''}
  if(x==='sign'&&Number.isInteger(y)&&y>=0&&y<=8&&(!y||((z.signs||0)&(1<<(y-1))))){
   return w.do522(()=>{z.sign=y})?'招牌已更換':'儲存失敗'
  }
  if(z.step===9&&!z.run){
   if(['letters','rounds','swap','retry','size','hold','host','pin','duo','solo'].includes(x)){
    const f=fair();page=0;if(x!=='hold')pair=0;
    if(x==='letters'&&f.at<0)f.at=f.win===262143?pickDuo91(f):pickNext(f,5);
    if(x==='duo'&&f.win===262143)f.at=Number.isInteger(y)&&y>=0&&y<8?18+y:pickDuo91(f);
    if(x==='solo')f.at=pickNext(f,5);
    if(x==='rounds')f.at=-1;
    if(x==='retry'&&z.last?.id>=15)f.at=z.last.id-15;
    if(x==='swap'&&f.at>=0)f.at=f.at>=18?18+(f.at-17)%8:letter(f,(f.at+1)%6);
    if(x==='size'&&validSize91(y)&&y<=cap91())f.size=y;
    if(x==='hold'&&[0,1].includes(y))f.hold=y;
    if(x==='host'&&Number.isInteger(y)&&y>=0&&y<18&&(y<6||(f.win>>(y-6)&1)))f.at=y;
    if(x==='pin'&&Number.isInteger(y)&&y>=0&&y<=6&&(!y||f.win>>(y-1)&1)){
     page=1;return w.do522(()=>{f.poster=y})?'店內紀念牌已更新':'未能儲存'
    }
    return ''
   }
  }
  if(x==='other'){pair++;return ''}
  if(x==='keep'){asked=false;return ''}
  if(x==='ask'){asked=true;return ''}
  if(x==='stop'&&z.run&&asked){asked=false;return w.do522(()=>{delete z.run})?'已取消。入座嘅客人會繼續食飯。':'未能取消'}
  if(x==='pick'&&z.step===9&&!z.run&&Number.isInteger(y)&&y>=0&&y<=5){
   pair=0;page=0;z.pick=y;return ''
  }
  if((x==='start'||x==='student')&&!z.run&&id>=2){if(q.score&&!w.unlocked110(35))return '喵其林評審喺老闆 Lv.35 開放';
   const list=choices(q),a=list[pair%list.length];
   const offer=x==='student'&&q.k===0&&a&&!a.ok?student(a.ids):null;
   if(!a||!a.ok&&!offer)return '餐牌有變，請再揀一次。';
   if(g.block91())return g.block91();
   if((q.feast?cap91():viewers().seat)<(q.score?1:2))return '先擺返一張合適嘅枱。';
   const bonus=encore(z);
   const saved=w.do522(()=>{
    z.run={id,seq:++z.seq,menu:a.ids.slice(),path:a.ids.map(i=>pathOf(i).j),...(q.feast?{size:groupSize(),hold:fair().hold}:{}),...(offer?{student:offer}:{}),t:0,next:q.score?6+(z.seq*7)%12:1,issued:0,mask:0,done:0,hit:0,rows:[]};
    if(id===bonus?.id&&included(bonus,a.ids))z.run.daily=bonus.key;
    z.unread=0
   });
   if(!saved)return '未能儲存，請再試。';
   pair=0;asked=false;paint();return 'resume'
  }
  return ''
 }
 
 const cup=(n=0)=>{
  const frame=core=>'<svg viewBox="0 0 70 65" aria-hidden="true">'+core+'</svg>';
  if(n===1||n===2){
   const red=n===2?'#ba4025':'#aa5828',pale=n===2?'#fff1b3':'#ffe0af';
   return frame('<path d="M19 24 13 62l14-6 8 6 8-6 14 6-6-38" fill="'+red+'"/><circle cx="35" cy="26" r="24" fill="#b66c23"/><circle cx="35" cy="26" r="21" fill="'+pale+'"/><circle cx="35" cy="26" r="17" fill="'+red+'"/>'+(n===2?
    '<path d="M26 31c0-7 8-10 9-10s9 3 9 10c0 7-6 3-9 3s-9 4-9-3" fill="#fff1ca"/>'+[24,31,39,46].map((x,j)=>'<ellipse cx="'+x+'" cy="'+(j===1||j===2?16:21)+'" rx="3" ry="4" fill="#ffefbc"/>').join(''):
    '<g stroke="#fff6d3" stroke-width="3" fill="none"><path d="M40 23q13-1 4 7H40M23 35h24M29 20q-3-4 1-7M36 20q-3-4 1-7"/></g><path d="M23 22h19c0 14-19 14-19 0" fill="#fff6d3"/>'))
  }
  if([4,6,8,9].includes(n)){
   const count=n===9?3:n===8?2:1;
   return frame('<path fill="#723722" d="M8 50h54v10H8Z"/><rect x="5" y="4" rx="12" width="60" height="49" fill="#e6a341"/><rect x="9" y="8" rx="9" width="52" height="40" fill="'+(n===4?'#1c6053':'#a22b24')+'"/><path d="M18 28h34M23 19l6 2 6-8 6 8 6-2-2 6H25Z" stroke="#ffebae" stroke-width="2" fill="#ffcc5c"/>'+Array.from({length:count},(_,j)=>'<path transform="translate('+(35+15*(j-(count-1)/2))+' 38)" fill="#ffe295" d="m0-7 2 5 6 1-4 4 1 5-5-3-5 3 1-5-4-4 6-1Z"/>').join('')+'<path stroke="#ffde89" stroke-width="3" d="M20 56h30"/>')
  }

  const [a,b]=n<0?['#e8decb','#a99c86']:n>=9?['#fff4a4','#ffa326']:n>=6?['#ffdf81','#ed8d37']:n>=3?['#e1fbf7','#78bebb']:['#ffdda7','#dd874b'];
  return '<svg viewBox="0 0 70 65" aria-hidden="true"><path d="M20 15H7C7 31 17 34 24 34M50 15h13C63 31 53 34 46 34" stroke="'+b+'" fill="none" stroke-width="5"/><path d="M17 9h36c0 20-7 29-15 32v8h8l3 5H21l3-5h8v-8C24 38 17 29 17 9" fill="'+b+'"/><path d="M17 10h23v22l-6 8C24 35 18 26 17 10" fill="'+a+'"/><rect x="14" y="6" width="42" height="6" rx="3" fill="'+a+'"/><path d="m35 15 3 7 8 1-6 5 2 7-7-4-7 4 2-7-6-5 8-1Z" fill="'+(n<0?'#948771':'#874320')+'"/><rect x="17" y="53" width="36" height="9" rx="3" fill="'+(n<0?'#b2a891':'#512f26')+'"/><path stroke="'+a+'" stroke-width="3" d="M26 57h18"/></svg>'
 };
 const starCount=k=>k>=9?3:k>=8?2:k>=6?1:0;
 function paint(){
  if(!button)return;
  const z=data();
  if(!g.live()||!z){if(!button.hidden)button.hidden=true;return}
  button.hidden=false;
  const r=z.run,title=r?r.done+'/'+tasks[r.id].n:z.unread&&z.last?'評語':z.step===9?(z.f91?.at>=0?'街坊宴':'巡迴'):'挑戰';
  const code=title+'/'+z.unread+'/'+z.step;
  if(code===button.dataset.stamp)return;
  button.dataset.stamp=code;button.innerHTML=cup(z.step)+'<span>'+title+'</span>'+(z.unread?'<i></i>':'');
  button.setAttribute('aria-label','旺角挑戰 · '+(r?tasks[r.id].name+' '+title:title))
 }
 function mount(open){
  button=document.createElement('button');button.id='road90';button.type='button';button.hidden=true;
  button.onclick=()=>{if(!g.live())return;const z=state();act('page',z.unread&&z.last?2:0);pair=0;paint();open()};
  document.body.append(button)
 }
 const heading=(z,id)=>{
  const c=chapter[Math.min(9,id)],k=starCount(z.step),post=id>=9;
  return '<div class="cover90"><div><small>'+(post?'三星特別篇 · '+pop(z.seals)+'/6 站':'第'+('一二三四五'[c])+'章　'+chapters[c])+'</small><strong>'+tasks[id].name+'</strong><div class="steps90">'+Array.from({length:post?6:5},(_,i)=>'<i class="'+(post?(z.seals>>i&1?'won':i===id-9?'now':''):i<c||z.step===9?'won':i===c?'now':'')+'"></i>').join('')+'</div></div><div>'+facade80(Math.min(4,c))+(k?'<em>'+'★'.repeat(k)+'</em>':'')+'</div></div>'
 };
 const describe=q=>q.desc||paths[q.j]+families[q.a]+' ＋ '+families[q.b];
 const threshold=q=>q.score?(q.n>1?q.n+' 次平均 ':'試食 ')+q.score+' 分'+(q.min?' · 每次最少 '+q.min+' 分':''):q.n+' 枱有 '+q.need+' 枱喺 '+q.sec+' 秒內上齊'+(q.q?'，平均品質達 '+q.q:'');
 const parts=['出品','招牌','服務','環境','抵食','清潔'],maxima=[30,20,20,15,10,5];
 const tips=['升廚房設備同食材，或者親手做招牌菜。','同一配方每份 1 點，親手製作 3 點。儲夠 30 點變招牌。','等位耐就加座位，或等人潮散啲。4 秒內上齊可以補分，試吓幫手送餐。','換地板、牆身，加盆栽或特色傢俬。','價錢接近建議價九四折就有滿分，留意食材成本。','清潔洗手間，保持店內衛生。'];
 const failures=['達標','上菜慢','等位離開','轉餐牌或超預算','未及埋單','品質未達標'];
 const help=['','見到「約」字幫手送餐。','多擺雙人枱，或者等少啲人排隊再邀請。','試食期間保留指定配方同價錢。','留意有冇開齊檔同足夠座位，忙完再約。','升廚師品質或親手製作，再挑戰。'];

 
 const principle91=['第一碟到最後一碟','落單到上齊','每碟出爐到上枱'];
 const hint91=['先等齊再一次過送。見到「備好」先忍手，唔好提早拖送。','揀快手菜配即送，排單長就連撳餐品幫手。','揀即送，撳「宴」優先送餐，亦可以自己拖餐點。'];
 const caption91=(q,n)=>principle91[q.mode]+' ≤ '+(target91(q,n)/10).toFixed(1)+' 秒';
 function face91(i){
  const h=hosts91[i],fur='#'+h.fur.toString(16).padStart(6,'0');
  const acc=[
   '<path d="m39 20 9-8 15 1-6 8 1 10-12-5Z" fill="#dc4458"/><circle cx="50" cy="19" r="4" fill="#ffe6a6"/>',
   '<path d="M9 23Q11 5 32 4t22 18H9" fill="#51453c"/><rect x="5" y="18" width="49" height="7" rx="3" fill="#73523c"/><path d="M20 16h19" stroke="#ffcf78" stroke-width="3"/>',
   '<g transform="translate(49 18)">'+[0,60,120,180,240,300].map(d=>'<ellipse rx="4" ry="7" cy="-6" fill="#fff1da" transform="rotate('+d+')"/>').join('')+'<circle r="5" fill="#eaa221"/></g>',
   '<path d="M8 21Q9 10 31 7L33 3h4l1 4Q54 7 56 20L37 17Z" fill="#334066"/><path d="M6 21Q27 16 55 20" fill="none" stroke="#272c40" stroke-width="4"/>',
   '<path d="M9 22Q32 14 55 22l1 7Q32 23 8 29Z" fill="#d63f31"/><path d="M10 26Q30 20 54 26" fill="none" stroke="#fff4d1" stroke-width="2"/>',
   '<path d="M18 23v-6C3 15 11 3 21 8 24-2 41 0 42 8 55 2 59 17 47 18v5Z" fill="#fff" stroke="#dcdcce"/><path d="M21 17H45" stroke="#e5d4b9" stroke-width="2"/>'
  ][i];
  return '<svg aria-hidden="true" viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill="#ffedbb"/><path d="M7 33 8 9 23 19Q32 15 41 19L56 9 57 33Q63 55 32 56 1 55 7 33" fill="'+fur+'" stroke="#703518" stroke-width="1.5"/><ellipse fill="#fff5e0" cx="32" cy="45" rx="15" ry="9"/><path stroke="#efa088" stroke-width="4" stroke-linecap="round" d="M11 41h6m30 0h6"/><g fill="#452e24"><ellipse cx="21" cy="35" rx="2.5" ry="3.2"/><ellipse cx="43" cy="35" rx="2.5" ry="3.2"/><path d="M28 39h8l-4 4Z"/></g><path d="M26 44q3 4 6-1 3 5 6 1" fill="none" stroke="#452e24" stroke-width="1.6" stroke-linecap="round"/>'+(i===1||i===3?'<g fill="none" stroke="#3f3230" stroke-width="1.8"><circle cx="21" cy="35" r="8"/><circle cx="43" cy="35" r="8"/><path d="M29 35h6"/></g>':'')+acc+'</svg>'
 }
 function card91(q,sub){
  return '<div class="post91" data-host130="'+q.host+'">'+face91(q.host)+'<div><small>'+q.who+'　'+sub+'</small><strong>'+q.name+' · '+modes91[q.mode]+'</strong></div></div>'
 }

 function duoCard91(q,n){
  return '<div class="duo91"><strong>'+q.name+' · 兩班街坊一齊嚟</strong>'+[q,q.duet].map(k=>'<div>'+face91(k.host)+'<span><b>'+k.who+' · '+modes91[k.mode]+'</b>'+caption91(k,n)+'</span></div>').join('')+'</div>'
 }
 function duoReview91(z,btn,l,q,f,rows){
  let html=duoCard91(q,l.size)+'<div class="line90"><strong>'+(l.perfect?'金章到手':l.pass?'聯席成功':'再試一次')+' · '+l.hit+' / 4 枱達標</strong>';
  for(const a of rows){
   const guest=side91(q,a.index),n=[a.span,a.t,a.cold][guest.mode];
   html+='<div><b>'+guest.who+'</b><small>'+(a.reason>1?failures[a.reason]:((n||0)/10).toFixed(1)+' 秒')+'</small><em'+(a.reason?' class="failed130"':'')+'>'+(a.reason?'未達標':'✓ 達標')+'</em></div>'
  }
  html+='</div>';
  const pairs=f.pairs||0,stars=f.duetGold||0;
  if(!l.perfect)html+='<p class="clue90">'+(rows.some(a=>a.reason===2)?'留兩張相近嘅枱，或者減少每枱人數。':rows.some(a=>a.reason>=3)?'保留指定配方，留意客人預算。':'等影相嗰班齊菜先送，另一班可撳枱名優先起菜。')+'</p>';
  if(pairs===255)html+='<p class="quote90">八場達標，「八方滿座」已掛上牆。</p>';
  html+='<p class="small90">聯席 '+total91(pairs)+'/8 · 金章 '+total91(stars)+'/8 · 全部場次可以再玩</p>';
  if(z.run)return html+btn('road90:page:0','睇進度',false,'start90');
  return html+btn(l.pass?'road90:page:0':'road90:retry',l.pass?'下一場 · '+tasks[current(z)].name:'試多次',false,'start90')+btn('road90:page:1','去獎盃櫃揀場次',false,'text90')
 }
 function pickDuo91(f,after=-1){
  const pool=duets91.map((_,j)=>(j+after+1)%8);
  return 18+(pool.find(i=>!(f.pairs>>i&1))??pool.find(i=>!(f.duetGold>>i&1))??pool[0])
 }
 function menu91(z,btn,q){
  const f=fair(),r=z.run,limit=cap91(),n=r?r.size:groupSize(),list=r?[]:choices(q),a=list[pair%list.length],ids=r?.menu||a?.ids,hold=r?r.hold:f.hold;
  let html=q.duet?duoCard91(q,n):card91(q,'第 '+(q.round+1)+' 關 / 3');
  html+=q.duet?'<p class="small90">每枱 '+n+' 人 · 4 枱有 3 枱達標就過關</p>':'<div class="goal90">每枱 '+n+' 人 · 3 枱有 2 枱達標就過關<strong>'+caption91(q,n)+'</strong></div>';
  if(ids)html+=menuIcons(ids,null,n/2);
  if(r){
   html+='<div class="progress90"><b>'+r.hit+' 枱達標 · '+r.done+' / '+q.n+' 枱埋單</b><i><u data-pct130="'+Math.round(100*r.done/q.n)+'"></u></i>'+(day().rest?'轉市休息，開市繼續。':(q.duet?((hold?q:q.duet).who+'等齊先送'):hold?'等齊先送':'做好即送')+' · 餘下 '+Math.ceil(240-r.t)+' 秒')+'</div><p class="small90">撳枱上「宴」即叫樓面優先送。未煮好嘅照常等。</p>';
   return html+buttons91(btn)
  }
  const blocked=g.block91();
  if(blocked||limit<2)return html+'<p class="clue90">'+(blocked||'先擺一張雙人枱，再返嚟開席。')+'</p>'+btn('exit','返回餐廳佈置',false,'start90');
  if(!a||!a.ok){
   html+='<p class="clue90">'+(!a?clue(q):'每枱預算 $'+lab.wallet90(q.k,n)+'，試吓換個配搭或調低餐價。')+'</p>'+btn(a?'lab82:book':'road90:stalls',a?'去研發定價':'去餐品',false,'start90');
  }else{
   if(q.duet)html+='<p class="small90">邊班等齊先送？另一班做好即送。</p>';
   html+='<div class="pick91">'+[0,1].map(j=>btn('road90:hold:'+j,(j===hold?'✓ ':'')+(q.duet?(j?q:q.duet).who:['做好即送','等齊先送'][j]),false,j===hold?'on91':'')).join('')+'</div>';
   html+='<p class="small90">'+(q.duet||hold?'最多等 3 秒。撳「宴」可提早叫樓面送餐。':'樓面自動送餐。撳「宴」可以優先送呢枱。')+'</p>';
   html+=btn('road90:start',q.duet?'聯席開飯':'開席 · '+q.who+'請客',false,'start90')
  }
  html+='<div class="pair90">'+btn('road90:swap',q.duet?'換一場':'換位街坊',false,'text90')+(list.length>1?btn('road90:other','換個配搭 '+(pair%list.length+1)+'/'+list.length,false,'text90'):btn('road90:stalls','去餐品',false,'text90'))+'</div>';
  html+='<details class="options91"><summary>每枱 '+n+' 人 · 改人數同配搭</summary><div class="pick91">'+[2,4,6,8].map(j=>btn('road90:size:'+j,j+' 人',j>limit,j===n?'on91':'')).join('')+'</div><p>大枱要留位，亦可拼木枱。'+(q.duet?'兩班街坊都會用呢個人數。':'獎盃櫃會記低最多招待幾多人。')+'</p><div class="pair90">'+btn('road90:stalls','去餐品')+btn('lab82:book','研發定價')+'</div></details>';
  if(f.win===262143)html+=btn(q.duet?'road90:solo':'road90:duo',q.duet?'重溫街坊宴':'挑戰聯席 · 兩班一齊嚟');
  html+=q.duet?'<p class="small90">聯席 '+total91(f.pairs||0)+'/8 · 4 枱全中有金章</p>':'<p class="small90">已收 '+total91(f.win)+' / 18 關 · 全部 3 枱達標有金章</p>';
  return html
 }
 function buttons91(btn){
  return btn('exit','繼續營業',false,'start90')+(asked?'<p>取消後今次唔計分，保留所有獎盃。</p><div class="pair90">'+btn('road90:keep','留低訂單')+btn('road90:stop','確定取消')+'</div>':btn('road90:ask','取消今次邀請',false,'text90'))
 }
 function reply91(z,btn){
  const l=z.last,q=tasks[l.id],f=fair(),rows=l.rows.slice().sort((a,b)=>a.index-b.index);
  if(q.duet)return duoReview91(z,btn,l,q,f,rows);
  const problem=rows.find(t=>t.reason>1)?.reason;
  let tip=problem===2?'有街坊等位等到走。試吓揀細枱或留多張大枱。':problem?help[problem]:hint91[q.mode];
  const pass=l.pass;
  let html=card91(q,(l.perfect?'金章':pass?'成功接待':'再試一次')+' · '+l.hit+' / 3 枱');
  
  html+='<div class="line90"><strong>'+caption91(q,l.size)+'</strong>'+rows.map(t=>'<div><b>第 '+(t.index+1)+' 枱</b><small>'+(t.reason>1?failures[t.reason]:(([t.span,t.t,t.cold][q.mode]||0)/10).toFixed(1)+' 秒')+'</small><em'+(t.reason?' class="failed130"':'')+'>'+(t.reason?'未達標':'✓ 達標')+'</em></div>').join('')+'</div>';
  if(!l.perfect)html+='<p class="clue90">'+tip+'</p>';
  if(pass)html+='<p class="small90">紀念牌已掛上 · 成績 '+total91(f.win)+'/18 · 金章 '+total91(f.gold)+'/18</p>';
  if(z.run)return html+btn('road90:page:0','睇進度',false,'start90');
  if(pass&&total91(f.win)===18)return html+'<p class="quote90">已獲得花牌，解鎖街坊聯席。</p>'+btn('road90:duo','挑戰街坊聯席',false,'start90')+btn('road90:retry','再玩一次',false,'text90');
  html+=btn(pass?'road90:page:0':'road90:retry',pass?'下一封 · '+tasks[current(z)].name:'調整再試',false,'start90');
  return html+'<div class="pair90">'+btn('road90:page:1','睇成績')+btn(pass?'road90:retry':'road90:swap',pass?'再玩一次':'換位街坊')+'</div>'
 }
 function album91(z,btn){
  const f=fair();
  let html='<details class="album91"><summary>街坊宴 '+total91(f.win)+'/18　金章 '+total91(f.gold)+'/18</summary><p>每位街坊有三關，過關解鎖下一關同紀念牌。</p>';
  if(f.win===262143)html='<details class="album91"><summary>街坊聯席 '+total91(f.pairs||0)+'/8 · 金章 '+total91(f.duetGold||0)+'/8</summary>'+duets91.map((a,i)=>btn('road90:duo:'+i,'<b>'+a[2]+'</b><span>'+(f.duetGold>>i&1?'金章':f.pairs>>i&1?'已過關':'赴約 ›')+'</span>',!!z.run,'line91')).join('')+'</details>'+html;
  for(const [i,h] of hosts91.entries()){
    html+='<div class="entry91">'+face91(i)+'<b>'+h.name+'</b>'+((f.win>>i&1)?btn('road90:pin:'+(i+1),f.poster===i+1?'展示中':'掛紀念牌',!!z.run||f.poster===i+1):'')+'</div>';
    for(let k=i;k<18;k+=6){
     const got=f.win>>k&1,open=k<6||f.win>>(k-6)&1;
     const q=tasks[15+k];
     html+=btn('road90:host:'+k,'<b>'+q.name+'</b><span>'+(got?(f.gold>>k&1?'金章':'已達標')+' · '+f.best[k]+' 人':open?'赴約 ›':'未解鎖')+'</span>',!!z.run||!open,'line91');
     
    }
  }
  return html+(f.poster?btn('road90:pin:0','收起紀念牌',!!z.run):'')+'</details>'
 }

 function result(z,btn){
  if(tasks[z.last.id]?.feast)return reply91(z,btn);
  const l=z.last,q=tasks[l.id],rows=l.rows.slice().sort((x,y)=>x.index-y.index);
  let tip='',html='<div class="award90 '+(l.pass?'':'again')+'">'+cup(l.pass?l.id+1:-1)+'<div><small>'+q.name+'</small><strong>'+(l.pass?l.id<9?'獲得「'+q.gift+'」':l.perfect?'金印到手！':'收集到印章！':'今次未達標')+'</strong><span>'+(q.score?l.score+' 分':l.hit+' / '+q.n+' 枱達標')+'</span></div></div>';
  if(l.pass&&l.daily!=null)html+='<p class="quote90">限定招牌「'+signs90[l.daily][1]+'」亮燈喇！喺獎盃櫃可以隨時轉款。</p>';
  if(q.score)html+='<p class="small90">試食餐單　'+l.menu.map((i,j)=>(l.path?paths[l.path[j]]+' ':'')+lab.name90(i)).join('、')+'</p>';
  const reasons=rows.map(a=>a.reason).filter(Boolean);
  if(reasons.length)tip=help[reasons.sort((x,y)=>reasons.filter(t=>t===y).length-reasons.filter(t=>t===x).length)[0]];
  if(q.score){
   const averages=maxima.map((m,i)=>mean(rows.map(a=>a.m[i]))),loss=maxima.map((m,i)=>m-averages[i]),worst=loss.indexOf(Math.max(...loss));
   html+='<div class="scores90">'+averages.map((n,i)=>'<div><span>'+parts[i]+'</span><b>'+Number(n.toFixed(1))+'<small> / '+maxima[i]+'</small></b><i><u data-pct130="'+Math.round(clamp(n/maxima[i]*100))+'"></u></i></div>').join('')+'</div>';
   if(!tip&&loss[worst]>.01)tip=parts[worst]+'失分最多。'+tips[worst]
  }
  html+='<div class="goal90">'+threshold(q)+'</div>';
  if(tip)html+='<p class="clue90">'+tip+'</p>';
  if(l.pass&&q.scene)html+='<p class="clue90">店舖變化　'+q.scene+'</p>';
  const items=rows.map((a,i)=>'<div><span>'+(i+1)+'</span><span>'+(a.reason>=2&&a.reason<=4?'—':a.wait+' 秒')+'</span><span>'+(a.t?a.t/10+' 秒':'—')+'</span><span>'+a.q+'</span><b>'+(q.score&&!a.reason?a.v+' 分':failures[a.reason])+'</b></div>').join('');
  html+='<details class="visits90" '+(q.score?'open':'')+'><summary>逐枱睇 · 最佳紀錄 '+(q.score?z.best[l.id]+' 分':Math.round(z.best[l.id]*q.n/100)+' 枱')+'</summary><div><span>枱</span><span>等位</span><span>上齊</span><span>品質</span><span>結果</span></div>'+items+'</details>';
  if(!z.run&&l.id===8&&l.pass)return html+'<p class="quote90">街坊宴換紀念牌，香港巡迴換招牌。</p>'+btn('road90:letters','街坊宴',false,'start90')+btn('road90:rounds','去香港巡迴');
  return html+btn('road90:page:0',z.run?'睇進度':l.pass?'下一站 · '+tasks[current(z)].name:'調整再試',false,'start90')
 }
 function shelf(z,btn){
  let html='<div class="title90"><b>旺角榮譽櫃</b><span>'+z.step+' / 9</span></div>';
  if(z.step===9)html+=album91(z,btn);
  for(let i=0;i<5;i++){
   html+='<div class="line90"><strong>'+('一二三四五'[i])+'　'+chapters[i]+'</strong>';
   for(let j=0;j<9;j++)if(chapter[j]===i){
    const q=tasks[j],won=z.step>j;
    html+='<div class="'+(won?'own90':'lock90')+'">'+cup(won?j+1:-1)+'<div><b>'+q.gift+'</b><small>'+(won?q.scene:z.step===j?'進行中 · '+q.name:'未解鎖')+'</small></div><em>'+(won?(q.score?z.best[j]+'分':'✓'):'')+'</em></div>'
   }
   html+='</div>'
  }
  html+='<div class="line90"><strong>香港賞味巡迴　'+pop(z.seals)+'/6</strong><p>三星後可以挑戰街坊宴同巡迴。六站蓋印換招牌，六個金印再加金冠。</p></div>';
  if(z.seals===63){
   html+='<div class="line90"><strong>市況限定招牌　'+pop(z.signs||0)+'/8</strong><p>遊戲每一日換市況，喺巡迴用指定招牌菜過關就有新款。</p>';
   if(z.signs)html+='<div class="signs90">'+btn('road90:sign:0','原裝招牌',!z.sign)+signs90.map(([name,title,id,bg,fg],i)=>(z.signs>>i)&1?btn('road90:sign:'+(i+1),'<b data-award130="'+i+'">'+title+(z.sign===i+1?' ✓':'')+'</b>',z.sign===i+1):'').join('')+'</div>';
   html+='</div>'
  }
  return html+btn('road90:page:0','返回挑戰',false,'start90')
 }
 function tour(z,btn){
  const bonus=encore(z);
  let add='';
  if(bonus){
    const {info,id,q,i}=bonus;
    const active=id===current(z);
    add='<div class="bonus90"><b>'+info[0]+' · 贏「'+info[1]+'」招牌</b>'+(active?'今次用 ★ '+paths[q.j]+lab.name90(i)+' 過關，招牌就會亮燈。':btn('road90:pick:'+(id-9),'去 '+q.name+'　›'))+'</div>'
  }
  return add+'<details class="tour90"><summary>轉站 · '+pop(z.seals)+'/6 印　'+pop(z.gold)+'/6 金印</summary><p>每枱達標，或壓軸每次都達 '+tasks[14].score+' 分就有金印。</p>'+tasks.slice(9,15).map((q,i)=>btn('road90:pick:'+i,q.name+'　'+((z.gold>>i)&1?'金印':(z.seals>>i)&1?'已過關':i===z.pick?'本次':'去挑戰'),i===z.pick,i===z.pick?'on90':'')).join('')+'</details>'
 }
 function menuIcons(ids,offer,qty=1){
  return '<div class="tray90">'+ids.map((i,j)=>{const p=pathOf(i);return '<div>'+g.icon(st[i])+'<b>'+lab.recipe90(i)+(qty>1?' ×'+qty:'')+'</b><small>'+(p.star?'★ ':'')+paths[p.j]+' $'+(offer?offer[j]:p.sticker)+'</small></div>'}).join('')+'</div>'
 }
 function clue(q){
  const ids=board.selling(),p=ids.map(pathOf);
  if(q.score){
   const stars=p.filter(x=>x.star);
   const list=q.paths?paths.filter((s,j)=>!stars.some(a=>a.j===j)):q.families?families.filter((s,j)=>!stars.some(a=>lab.family90(a.i)===j)):[];
   const fav=p.filter(a=>!a.star).map(a=>[a.i,shop().lab82.xp[a.i*3+a.j]]).sort((x,y)=>y[1]-x[1])[0];
   return (list.length?'仲差「'+list.join('、')+'」招牌。':stars.length<q.stars?'再練 '+(q.stars-stars.length)+' 款招牌。':'解鎖餐品，湊齊指定組合。')+tips[1]+(fav?' '+lab.recipe90(fav[0])+' '+fav[1]+'/30。':'')
  }
  const missing=[q.a,q.b].find(j=>ids.filter(i=>lab.family90(i)===j).length<(q.a===q.b?2:1));
  if(missing!=null)return '去餐品解鎖'+(q.a===q.b?'多一款':'')+families[missing]+'。';
  return '喺「研發定價」將一款'+families[q.a]+'轉做'+paths[q.j]+'。呢個檔賣滿 '+[5,0,18][q.j]+' 份就可以轉。'
 }
 function panel(btn){
  const z=state(),r=z.run,id=current(z),q=tasks[id];
  const nav='<div class="links90">'+['挑戰','獎盃','評語'].map((v,i)=>btn('road90:page:'+i,v,i===2&&!z.last,i===page?'on90':'')).join('')+'</div>';
  let html='<div class="journey90">'+nav;
  if(page===1)return html+shelf(z,btn)+'</div>';
  if(page===2&&z.last)return html+result(z,btn)+'</div>';
  if(id>=9&&!r)html+='<div class="pick91">'+btn('road90:rounds','香港巡迴',false,!q.feast?'on91':'')+btn('road90:letters','街坊宴 · '+total91(z.f91?.win||0)+'/18',false,q.feast?'on91':'')+'</div>';
  if(q.feast)return html+menu91(z,btn,q)+'</div>';
  html+=heading(z,id);
  if(!r&&id>=9&&id<15)html+=tour(z,btn);

  if(id<2){
   const one=id===0,need=opened()<4,left=one?8:need?4:40;
   const have=one?g.sold():need?opened():g.sold();
   html+='<div class="goal90">'+(one?'送出第一批餐點':need?'開第 4 個餐品':'送出 40 份餐點或招待 3 次熟客')+'<strong>'+Math.min(left,have)+' / '+left+(need&&!one?' 檔':' 份')+'</strong><i><u data-pct130="'+Math.round(clamp(100*have/left))+'"></u></i>'+(one||need?'':'<small>熟客已到訪 '+viewers().regular+' 次</small>')+'</div>';
   html+=btn(!one&&need?'road90:stalls':'exit',!one&&need?'去餐品':'返回餐廳',false,'start90')
  }else{
   html+='<div class="goal90">'+describe(q)+'<strong>'+threshold(q)+'</strong></div>';
   if(r){
    const stuck=r.issued-r.done;
    html+=menuIcons(r.menu,r.student)+'<p class="small90">試食期間保留餐品同配方，改餐牌可能會失約。</p>'+(r.student?'<p class="small90">只限今次約單嘅學生價</p>':'')+'<div class="progress90"><b>'+r.done+' / '+q.n+' 枱已埋單</b><i><u data-pct130="'+Math.round(clamp(100*r.done/q.n))+'"></u></i>'+(day().rest?'轉市休息，開市繼續。':stuck?'仲有 '+stuck+' 枱等位或用餐中。':'等緊下批客人到訪。')+'<br>餘下 '+Math.ceil(240-r.t)+' 秒營業時間</div>';
    html+=buttons91(btn)
   }else{
    if(!lab.live())return html+'<p class="clue90">先開齊 4 個餐品，解鎖餐牌。</p>'+btn('road90:stalls','去餐品')+'</div>';const list=choices(q),a=list[pair%list.length],seatOK=viewers().seat>=(q.score?1:2);
    html+=a?menuIcons(a.ids):'';
    const bonus=encore(z);
    if(a&&bonus?.id===id)html+='<p class="small90">'+(included(bonus,a.ids)?'✓ 呢個配搭可以贏限定招牌':'呢個配搭只計一般巡迴')+'</p>';
    const blocked=g.block91();
    if(blocked)html+='<p class="clue90">'+blocked+'</p>'+btn('exit','返回餐廳佈置');
    else if(!seatOK)html+='<p class="clue90">請先擺一張'+(q.score?'餐枱':'雙人枱')+'。</p>';
    else if(!a)html+='<p class="clue90">'+clue(q)+'</p>';
    else if(!a.ok){
      const k=q.k??3,cap=lab.wallet90(k,q.score?1:2);
      const high=a.ids.filter(i=>pathOf(i).sticker>lab.limit90(k,i));
      html+='<p class="clue90">'+(high.length?high.map(i=>lab.recipe90(i)+' 最多收 $'+lab.limit90(k,i)).join('，')+'。':'每枱預算 $'+cap+'，請調低組合總價。')+'</p>';
      if(q.k===0){
       const offer=student(a.ids);
       html+='<p class="small90">只限今次 '+q.n+' 枱，每枱 $'+offer[0]+' ＋ $'+offer[1]+'。食材成本照計，原餐牌不變。</p>'+btn('road90:student','用學生價接單 · 每枱 $'+(offer[0]+offer[1]),false,'start90')
      }else if(high.length)html+=btn('lab82:dish:'+high[0],'調整「'+lab.recipe90(high[0])+'」')
    }else{
     if(id===2&&!g.gear().team().length)html+='<p class="clue90">仲未請廚師，建議連撳餐品幫手，或者請一位廚師。</p>';if(q.score&&g.door()>=5)html+='<p class="clue90">門口有 '+g.door()+' 組等位。等人潮散啲先邀請，服務分會好啲。</p>';html+='<p class="small90">'+(day().rest?'轉市後開始。':'')+(q.score?'評審會扮普通客人，等位都計分。':'留意「約」字，落單開始計時。')+' 免費再試，唔扣星。</p>';
     html+=btn('road90:start',q.score?'邀請評審':'接待'+q.who+'一行',false,'start90')
    }
    if(list.length>1)html+=btn('road90:other','換個配搭　'+(pair%list.length+1)+' / '+list.length,false,'text90');
    if(lab.live())html+='<div class="pair90">'+btn('road90:stalls','去餐品')+btn('lab82:book','研發定價')+'</div>';
    if(q.score)html+='<details><summary>評審點計分？</summary><p>'+parts.map((x,i)=>x+' '+maxima[i]).join(' · ')+'。等位超過 4 秒會扣分，4 秒內上齊最多補 3 分。逐次埋單再取平均，四捨五入。'+(q.min?'每次亦要達到最低分。':'')+'</p></details>'
   }
  }
  html+=id<9?'<footer>'+cup(id+1)+'<div><b>'+q.gift+'</b>　'+q.scene+'</div></footer>':'<footer>'+cup(z.seals===63?10:4)+'<div>六站換新招牌 · 全金印加冕</div></footer>';
  return html+'</div>'
 }
 return {tick,next,issue,seat,miss,paid,look,receipt,rank,act,mount,paint,panel,choices,delivered,holding,called,call,badge}
}


// Dish order matches the existing station IDs. Each gesture is drawn on the live worktop.
// The coach never dispatches game input, advances an order or awards quality.
const CraftCoach310=(()=>{
 const tap='200 155',up='200 236 200 75',circle='300 155 200 235 100 155 200 75 300 155',sweep='85 175 288 175 102 175 280 175';
 const cards=[
 [['拉茶兩次，進入綠區放手',tap],['按住加奶，綠區放手',tap],['壺嘴對準杯心時放手',tap]],
 [['按住倒咖啡至刻度',tap],['提起右邊茶壺，穩住再放手','302 188 302 65'],['沿杯邊攪一圈',circle]],
 [['沿麵包中線來回鋸三下',sweep],['沿綠色區域落刀，見到綠燈就放手','240 177 267 172'],['把牛油放在切口中央','98 265 216 168']],
 [['沿模具壓一圈',circle],['按住中央，達到 80% 放手',tap],['入爐後，邊緣金黃就取出',tap]],
 [['開火，邊緣焦黃時逐塊翻面','195 123 130 152 251 152'],['往下敲蛋，再向兩側掰開','200 68 200 127 90 110'],['提起麵箕，瀝乾再放手',up]],
 [['按單選兩款配料','76 121 200 121'],['移到指定湯鍋下方','200 225 305 225'],['按辣度加醬，再確認','328 58']],
 [['沿三條虛線切開','115 90 115 210'],['把飯勺拖到圓圈','91 169 282 176'],['逐片放到十字位置','60 53 109 192'],['由 1 到 4 一筆淋汁','109 192 170 205 230 207 289 192']],
 [['左右抹勻茄汁','84 98 316 98 84 175 316 175'],['移動芝士袋，鋪滿焗盤',circle],['左右移盤，烤至金黃','200 169 260 169 142 169']],
 [['直切兩刀，橫切兩刀','146 61 146 238'],['從果肉中央向上推','199 165 200 42'],['搓散柚肉','132 64 300 64 135 64']],
 [['上下壓豆至指定口感','192 118 192 213 192 105'],['沿同一方向轉動手柄','350 126 280 198 208 126 280 54 350 126'],['按住加奶至刻度',tap]],
 [['按住浸滿蛋漿',tap],['等邊緣變色，向上翻面',up],['蛇形淋上蜜糖','110 108 290 108 290 169 110 169 110 227 288 227']],
 [['從碗邊把牛肉撥到中間','310 157 200 157'],['向斜上方拋兩次','178 204 295 88'],['提起鑊柄，落在麵上','338 133 337 48']],
 [['把蝦餡移到中央','80 240 203 148'],['往上對摺，兩角向內收','202 246 210 42'],['浮起時橫掃撈起','65 112 335 112']],
 [['打圈磨碎香料',circle],['大火煮滾，再轉小火','311 273 196 271'],['淋在白飯旁邊','206 61 128 203']]
 ];
 function bind(box,area,id){
  if(typeof HTMLElement==='undefined'||!(box instanceof HTMLElement))return;
  if(box.coach310)return box.coach310;
  const q=document.createElement('button'),hint=document.createElement('div'),dot=document.createElement('span');
  q.type='button';q.className='question310';q.textContent='？';q.setAttribute('aria-label','重播手作示範');
  box.querySelector('header').insertBefore(q,box.querySelector('header').lastElementChild);
  hint.className='cue310';dot.className='dot310';dot.textContent='';dot.setAttribute('aria-hidden','true');
  hint.hidden=dot.hidden=true;area.append(dot,hint);
  const key=i=>(mkBooks593.id==='0'?'mk.craft310.':mkBooks593.prefix(mkBooks593.id)+'craft.')+i;
  const trial=typeof window!=='undefined'&&(window.mkSlot==='menu'||new URLSearchParams(location.search).has('school'));
  const shown=new Set();
  let index=id,phase=-1,pending,motion,first,active,point,assist=false;
  function stop(){
   clearTimeout(pending);motion?.cancel();hint.hidden=dot.hidden=true;
  }
  function show(k=phase){
   stop();
   const row=cards[index]?.[k];
   if(!box.open||!active||!row||document.hidden)return;
   hint.textContent=(k+1)+'/'+cards[index].length+'　'+row[0];
   const values=(k===phase&&point||row[1]).split(' ').map(Number),frames=[];
   for(let j=0;j<values.length;j+=2)frames.push({left:(values[j]/4)+'%',top:(values[j+1]/3.2)+'%'});
   if(frames.length===1)frames.push({...frames[0],transform:'scale(.7)'});
   hint.hidden=dot.hidden=false;
   Object.assign(dot.style,frames[0]);
   if(dot.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)motion=dot.animate(frames,{duration:1650,iterations:Infinity,easing:'ease-in-out'})
  }
  function arm(ms=4600){stop();if(active&&(first||assist))pending=setTimeout(show,ms)}
  q.onclick=()=>{active=true;assist=true;show()};
  function replay340(){
   if(!active||!box.open)return;
   stop();let i=0;
   const next=()=>{
    if(!box.open||!active||document.hidden)return stop();
    if(i===cards[index].length){show();return}
    const k=i++;
    show(k);pending=setTimeout(next,1850)
   };
   next()
  }
  q.title='逐步教學';
  const all=document.createElement('button');all.type='button';all.className='all340';all.textContent='示範';all.onclick=replay340;
  box.querySelector('header').insertBefore(all,q);
  box.addEventListener('pointerdown',e=>{if(e.target!==q)stop()},true);
  box.addEventListener('pointerup',e=>{if(e.target!==q&&e.target!==all&&hint.hidden)arm(first||assist?500:4600)},true);
  box.addEventListener('pointercancel',()=>arm(),true);
  box.addEventListener('close',()=>{if(!box.open){active=false;stop()}});
  return box.coach310={
   get guided(){return first},
   start(idx){index=idx;phase=-1;active=true;assist=false;first=true;try{first=trial?!shown.has(idx):!localStorage.getItem(key(idx))}catch{}},
   step(n,path){
    if(phase===n&&path===point)return;all.hidden=!cards[index]?.[n];
    phase=n;point=path;q.hidden=!cards[index]?.[n];
    if(q.hidden){active=false;stop();return}
    arm(first||assist?160:4600)
   },
   done(){active=false;stop();all.hidden=q.hidden=true;try{if(trial)shown.add(index);else localStorage.setItem(key(index),'1')}catch{}}
  }
 }
 return {bind,cards}
})();

;// 喵記 · 人物試身室. The controls own no game state.
(function () {
  'use strict';
  const actors = [
    ['ginger', '阿橘', '肥橘廚師', 'chef'],
    ['noir', '黑仔', '黑貓廚師', 'chef'],
    ['peach', '侍應', '少女貓侍應', 'waiter'],
    ['guest', '街坊', '街坊客', 'casual'],
    ['hero', '店長', '店長', 'default']
  ];
  const icons = {
    back:'<path d="m14.5 5-7 7 7 7"/>',
    shop:'<path d="M4 12.3v7.2q0 1.1 1.1 1.1h13.8q1.1 0 1.1-1.1v-7.2M2 9.4l2-5.1Q4.4 3 5.7 3h12.6q1.3 0 1.7 1.3l2 5.1a3.32 3.32 0 0 1-6.65 0 3.35 3.35 0 0 1-6.7 0 3.32 3.32 0 0 1-6.65 0ZM8.65 9.4l.9-6m5.8 6-.9-6M9.8 20.6v-5.2h4.4v5.2"/>',
    shirt:'<path d="M8.4 3.7a3.64 3.64 0 0 0 7.2 0L21.9 7l-2.7 5.1-2.1-1.2v9.4H6.9v-9.4l-2.1 1.2L2.1 7Z"/><path d="M12.7 13h2"/>',
    paw:'<g fill="currentColor" stroke="none"><ellipse cx="4" cy="10" rx="2.3" ry="3.25" transform="rotate(-24 4 10)"/><ellipse cx="9" cy="5.7" rx="2.45" ry="3.45" transform="rotate(-8 9 5.7)"/><ellipse cx="15" cy="5.7" rx="2.45" ry="3.45" transform="rotate(8 15 5.7)"/><ellipse cx="20" cy="10" rx="2.3" ry="3.25" transform="rotate(24 20 10)"/><path d="M7.4 13.3c-1.5 2-4.4 4.5-2.4 7s4.2.7 7 .7 5 1.8 7-.7-.9-5-2.4-7c-2.4-3.5-6.8-3.5-9.2 0Z"/></g>',
    spin:'<path d="M17.5 8.5q5 1.8 5 5c0 3.55-4.7 5.7-10.5 5.7S1.5 17 1.5 13.5c0-3.7 4.7-6 10.5-6h1.2M10.3 4.3l3.4 3.2-3.4 3.2"/>',
    pause:'<path d="M8 5.5v13m8-13v13" stroke-width="4"/>',
    plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
    star:'<path stroke="none" fill="currentColor" d="M12 0c1.5 8.4 3.6 10.5 12 12-8.4 1.5-10.5 3.6-12 12C10.5 15.6 8.4 13.5 0 12 8.4 10.5 10.5 8.4 12 0"/>'
  };
  const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1" fill="none">'+icons[name]+'</svg>';

  // Tiny hand-drawn enamel pins, identifiable even on a 320 px wide screen.
  function pin(key) {
    const [coat, inner, ear, eyes, collar] = {
      ginger:['#eda040','#ffa58a','#ee9a39','#238a73','#16715d'],
      noir:['#313141','#bb7676','#393948','#fbc34d','#292741'],
      peach:['#ffedd4','#ffad98','#dd8442','#784031','#dd585c'],
      guest:['#8f9eaa','#eba59d','#97a8ad','#489481','#3c7e8f'],
      hero:['#f5bb70','#ed997d','#f5af55','#965331','#cb4c3a']
    }[key];
    const chef = key==='ginger'||key==='noir', dark=key==='noir';
    const hat = dark?'#47495a':'#fffdf0', hatEdge=dark?'#20212c':'#bb8754';
    const muzzle = dark?'#484859':'#fff1d6';
    return '<svg class="mk-pin691" aria-hidden="true" viewBox="0 0 80 80">'+
      '<g stroke="#5d3825" stroke-linejoin="round" stroke-width="1.7">'+
      '<path fill="'+collar+'" d="M17 80Q20 60 40 60T63 80"/>'+
      '<path fill="'+ear+'" d="M10 43Q8 10 14 12Q24 14 33 29M70 43Q72 10 66 12Q56 14 47 29"/>'+
      '<path fill="'+inner+'" stroke="none" d="M14 34Q13 15 17 19L26 28M66 34Q67 15 63 19L54 28"/>'+
      '<path fill="'+coat+'" d="M40 22Q64 19 70 37C78 56 64 67 40 67S2 56 10 37Q16 19 40 22Z"/></g>'+
      (key==='guest'||key==='hero'?'<path fill="'+muzzle+'" d="M40 24C45 28 42 39 57 41S73 46 69 54Q64 66 40 66T11 54Q7 43 23 41C38 39 35 28 40 24Z"/>':'')+
      (key==='ginger'?'<path fill="#c76a2d" d="M37 25q3 20 6 0m-15 0q7 15 5 0m14 0q-2 15 5 0M9 42l10 3-11 2m1 4 10 1-9 3m61-13-10 3 11 2m-1 4-10 1 9 3"/>':'')+
      (key==='peach'?'<path fill="#da7941" d="M12 35Q17 20 37 23Q35 37 22 38Z"/><path fill="#675257" d="M43 23Q64 21 68 36Q50 44 43 23Z"/>':'')+
      '<g fill="'+eyes+'"><ellipse cx="26" cy="45" rx="5" ry="6.5"/><ellipse cx="54" cy="45" rx="5" ry="6.5"/></g>'+
      '<g fill="#231821"><ellipse cx="26" cy="43.6" rx="3.6" ry="4.6"/><ellipse cx="54" cy="43.6" rx="3.6" ry="4.6"/></g>'+
      '<g fill="white"><circle cx="24.4" cy="42.3" r="1.8"/><circle cx="52.4" cy="42.3" r="1.8"/></g>'+
      '<g fill="#eb7c71" opacity=".75"><ellipse cx="18" cy="53" rx="5.6" ry="2.7"/><ellipse cx="62" cy="53" rx="5.6" ry="2.7"/></g>'+
      '<g fill="'+muzzle+'"><ellipse cx="35" cy="54" rx="8.7" ry="7"/><ellipse cx="45" cy="54" rx="8.7" ry="7"/></g>'+
      '<path d="M33.5 54Q36 58 40 53Q44 58 46.5 54" fill="none" stroke="'+(dark?'#ffdbc4':'#682e28')+'" stroke-width="1.6" stroke-linecap="round"/><path fill="#d76f63" d="M37 50Q36 47 40 47T43 50L40 53Z"/>'+
      (chef?'<g stroke="'+hatEdge+'" stroke-width="1.6" fill="'+hat+'"><path d="M24 22C12 21 15 5 27 8Q31 0 41 2Q50 0 54 8C65 6 67 21 56 22Z"/><path d="M23 21Q40 18 57 21L55 28Q40 25 25 28Z"/><path d="M31 20l-1-4m19 4 1-4M40 19v-4"/></g>':'')+
      (key==='peach'?'<g fill="#f57486" stroke="#a53b50" stroke-width="1.6"><path d="M57 20Q43 7 45 23T57 20Q67 3 71 17T57 20Z"/><circle cx="57" cy="20" r="4"/></g>':'')+
      (key==='guest'?'<g fill="none" stroke="#51302c" stroke-width="2.2"><circle cx="26" cy="45" r="10"/><circle cx="54" cy="45" r="10"/><path d="M36 45Q40 42 44 45M11 42l5 2m53-2-5 2"/></g>':'')+
      (key==='hero'?'<path d="M22 22Q21 6 39 6Q60 6 61 27Q38 31 22 22" fill="#fab056" stroke="#9b522f" stroke-width="1.6"/><path d="M24 13l20 16M36 7l20 20M33 25L49 9M45 28l12-12" stroke="#b46528" fill="none"/><rect x="37" y="3" width="11" height="7" rx="2" fill="#ffdf7a"/><path d="M28 67L40 76L52 67L40 70Z" fill="#ffeba9"/>':'')+
      '</svg>';
  }

  window.viewer691 = function viewer691(api) {
    const params = new URLSearchParams(location.search);
    const canCompare=!api.noCompare, canDress=!api.noDress&&!api.still, canPose=!api.noPose&&!api.still;
    const el=document.createElement('div');
    el.id='mk-view691';
    el.lang='zh-HK';
    const outfitLabel = {default:'原裝',chef:'廚師服',waiter:'侍應服',casual:'便服'};
    const views = {front:['正面',0,.04,1],side:['側面',Math.PI/2,.04,1],back:['背面',Math.PI,.04,1], close:['近鏡',0,.025,1.78]};
    el.innerHTML=
      '<div class="mk-title691"><a href="./" aria-label="返回主選單">'+icon('back')+'返回</a>'+
      '<h1><i>'+icon('paw')+'</i>喵記試身室</h1>'+
      '<button type="button" data-act="dine">'+icon('shop')+(api.still?'睇餐廳':'入餐廳')+'</button></div>'+
      '<div class="mk-tools691">'+
        (canCompare?'<div class="mk-pair691" role="group" aria-label="比較人物模型"><button type="button" data-act="old">舊版</button><button type="button" data-act="new">新版</button></div>':'')+
        (canDress?'<button type="button" data-act="dress" aria-label="換裝">'+icon('shirt')+'換裝</button>':'')+
        (canPose?'<button type="button" data-act="wave">'+icon('paw')+'揮手</button>':'')+
        (api.still?'<span class="mk-note691">預覽圖</span>':'')+
      '</div>'+
      '<div class="mk-stage691" role="group" aria-label="人物模型，拖動旋轉，雙指或滾輪縮放" tabindex="0"></div>'+
      '<div class="mk-guide691" role="status">'+icon('star')+'<span></span>'+icon('star')+'</div>'+
      '<div class="mk-camera691">'+
        '<button type="button" data-act="spin" aria-label="自動旋轉">'+icon('spin')+icon('pause')+'360°</button>'+
        '<div class="mk-pair691" role="group" aria-label="視角">'+
          Object.entries(views).map(([id,[label]])=>'<button type="button" data-act="'+id+'">'+label+'</button>').join('')+
        '</div><div class="mk-pair691" role="group" aria-label="縮放">'+
          '<button type="button" data-act="minus" aria-label="縮小">'+icon('minus')+'</button><button type="button" data-act="plus" aria-label="放大">'+icon('plus')+'</button>'+
        '</div>'+
      '</div>'+
      '<div class="mk-tray691" role="group" aria-label="角色">'+
        actors.map(([key,name,role])=>'<button type="button" data-act="'+key+'" aria-label="'+(name===role?name:name+' · '+role)+'"><i>'+pin(key)+'</i><span>'+name+'</span></button>').join('')+
      '</div>';
    document.body.classList.add('mk-look691');
    document.body.appendChild(el);
    const stage=el.querySelector('.mk-stage691'), guide=el.querySelector('.mk-guide691 span');
    const buttons=Object.fromEntries(Array.from(el.querySelectorAll('[data-act]'),b=>[b.dataset.act,b]));
    const cleanups=[];
    function listen(node,name,fn,options) {
      node.addEventListener(name,fn,options);
      cleanups.push(()=>node.removeEventListener(name,fn,options));
    }
    const turn=2*Math.PI, clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
    const press=(id,yes)=>buttons[id]?.setAttribute('aria-pressed',String(yes));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let actor=actors.find(a=>a[0]===(params.get('model')||params.get('focus')))||actors[0];
    let outfit='default', old=false, spin=false, shot='', yaw=.16,pitch=.10,zoom=1;
    let autoFrame=0, tweenFrame=0, noticeTimer=0, previousSize='',last=null;
    function notice(s) {
      clearTimeout(noticeTimer);
      guide.textContent=s||(api.still?'拖動轉換角度　·　雙指縮放':'拖動旋轉　·　雙指縮放');
      if(s) noticeTimer=setTimeout(()=>notice(),1800);
    }
    function resize() {
      const r=stage.getBoundingClientRect(), coords=[r.left,r.top,r.width,r.height];
      if(!r.width||!r.height||previousSize===coords.join()) return;
      previousSize=coords.join();
      document.getElementById('app')?.style.setProperty('--mk-x691',(r.left+r.width/2)+'px');
      document.getElementById('app')?.style.setProperty('--mk-y691',(r.top+r.height/2)+'px');
      api.frame?.(...coords);
    }
    function redraw() {
      api.orbit(yaw,pitch,zoom);
      buttons.plus.disabled=zoom>=2.399;
      buttons.minus.disabled=zoom<=.751;
    }
    function activeView(id) {
      if(shot===id) return;
      shot=id;
      for(const key of Object.keys(views)) press(key,key===id);
    }
    function tick(now) {
      if(!spin) return;
      if(last!=null) yaw=(yaw+Math.min(55,now-last)*.00063)%turn;
      last=now;
      redraw();
      autoFrame=requestAnimationFrame(tick);
    }
    function auto(on) {
      cancelAnimationFrame(autoFrame);
      spin=on; last=null; press('spin',on);
      buttons.spin.setAttribute('aria-label',on?'暫停旋轉':'自動旋轉');
      if(on) {
        cancelAnimationFrame(tweenFrame);
        activeView(null);
        autoFrame=requestAnimationFrame(tick);
      }
    }
    function manual() {
      cancelAnimationFrame(tweenFrame);
      auto(false);
      activeView(null);
    }
    function go(id,animate=true) {
      manual();
      activeView(id);
      const [,a,b,c]=views[id], y=yaw,p=pitch,z=zoom;
      const delta=Math.atan2(Math.sin(a-y),Math.cos(a-y));
      const start=performance.now();
      function glide(now) {
        const t=1-Math.pow(1-clamp((now-start)/330,0,1),3);
        yaw=t===1?a:y+t*delta;pitch=p+(b-p)*t;zoom=z+(c-z)*t;
        redraw();
        if(t<1) tweenFrame=requestAnimationFrame(glide);
      }
      if(!animate||reduced.matches||api.still) glide(start+400);
      else tweenFrame=requestAnimationFrame(glide);
    }
    function choose(a,initial=false) {
      actor=a; outfit='default';
      for(const [k] of actors) press(k,k===a[0]);
      api.select(a[0]);
      if(old) api.compare(true);
      if(!initial) notice([a[1],a[2]].filter((x,i,arr)=>arr.indexOf(x)===i).join(' · '));
      redraw();
    }
    function compare(next,initial=false) {
      if(!canCompare) return;
      if(next!==old) {
        old=next;
        api.compare(old);
        if(!old&&outfit!=='default') api.dress(outfit);
      }
      press('old',old);press('new',!old);
      if(canPose) buttons.wave.disabled=old;
      if(canDress) buttons.dress.disabled=old;
      if(!initial) notice(old?'舊版　·　原裝造型':'新版　·　'+outfitLabel[outfit]);
      redraw();
    }
    function dress() {
      if(old||!canDress) return;
      const list=Object.keys(outfitLabel).filter(x=>x==='default'||x!==actor[3]);
      outfit=list[(list.indexOf(outfit)+1)%list.length];
      api.dress(outfit);
      notice(actor[1]+'　·　'+outfitLabel[outfit]);
      redraw();
    }
    function magnify(multiplier) {
      manual();zoom=clamp(zoom*multiplier,.75,2.4);redraw();
    }
    function action(id) {
      if(buttons[id]?.disabled) return;
      const member=actors.find(a=>a[0]===id);
      if(member) return choose(member);
      if(views[id]) return go(id);
      switch(id) {
        case 'dine': auto(false); api.dine(); break;
        case 'new': case 'old': compare(id==='old'); break;
        case 'dress': dress(); break;
        case 'wave': if(!old&&canPose) api.pose('wave'); break;
        case 'spin': auto(!spin); break;
        case 'minus': magnify(1/1.18); break;
        case 'plus': magnify(1.18); break;
      }
    }
    listen(el,'click',e=>{
      const id=e.target.closest('[data-act]')?.dataset.act;
      if(id) {e.preventDefault();action(id);}
    });
    const contacts=new Map();
    const point=e=>({x:e.clientX,y:e.clientY});
    const span=()=>{
      const [a,b]=contacts.values();
      return a&&b?Math.max(8,Math.hypot(a.x-b.x,a.y-b.y)):0;
    };
    listen(stage,'pointerdown',e=>{
      if(e.button!==0||contacts.size>=2) return;
      e.preventDefault();
      manual();
      stage.setPointerCapture(e.pointerId);
      contacts.set(e.pointerId,point(e));
    });
    listen(stage,'pointermove',e=>{
      const prev=contacts.get(e.pointerId);
      if(!prev) return;
      const before=span();
      contacts.set(e.pointerId,point(e));
      if(before) zoom=clamp(zoom*span()/before,.75,2.4);
      else {
        yaw=(yaw-(e.clientX-prev.x)*turn/Math.min(720,stage.clientWidth*1.22))%turn;
        pitch=clamp(pitch+(e.clientY-prev.y)*1.2/Math.max(240,stage.clientHeight),-.17,.70);
      }
      redraw();
    });
    for(const name of ['pointerup','pointercancel','lostpointercapture']) listen(stage,name,e=>contacts.delete(e.pointerId));
    listen(stage,'wheel',e=>{e.preventDefault();magnify(Math.exp(-clamp(e.deltaY*(e.deltaMode===1?16:1),-160,160)*.002));},{passive:false});
    listen(window,'keydown',e=>{
      if(e.ctrlKey||e.metaKey||e.altKey) return;
      switch(e.key) {
        case 'ArrowRight':case 'ArrowLeft': manual();yaw=(yaw+(e.key==='ArrowLeft'?-.15:.15))%turn;redraw();break;
        case 'ArrowUp':case 'ArrowDown': manual();pitch=clamp(pitch+(e.key==='ArrowUp' ? .05 : -.05),-.17,.70);redraw();break;
        case '+':case '=':action('plus');break;
        case '-':action('minus');break;
        case 'Home':case 'Escape':go('front');break;
        default:return;
      }
      e.preventDefault();
    });
    listen(window,'blur',()=>contacts.clear());
    listen(window,'resize',resize);
    listen(window.visualViewport||window,'resize',resize);
    const ro=typeof ResizeObserver==='function'?new ResizeObserver(resize):null;
    ro?.observe(stage);
    resize();
    notice();
    auto(false);
    activeView(null);
    choose(actor,true);
    compare(params.get('old')==='1',true);
    const shotParam=params.get('view');
    if(Object.prototype.hasOwnProperty.call(views,shotParam)) go(shotParam,false);
    return {
      dispose() {
        auto(false);cancelAnimationFrame(tweenFrame);
        clearTimeout(noticeTimer);
        ro?.disconnect();
        cleanups.forEach(f=>f());
        el.remove();
        document.body.classList.remove('mk-look691');
      }
    };
  };
})();
