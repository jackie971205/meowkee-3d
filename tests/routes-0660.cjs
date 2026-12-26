// Deterministic reduced model, not a renderer run or a full foreground engine replay.
// node tests/routes-0660.cjs /tmp/routes.csv 200  from a flat release (or its project root).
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
function route(ix,seed){
 let state=seed;function rand(){state=(1664525*state+1013904223)>>>0;return state/4294967296}
 const jitter=(mu,spread)=>mu*(1+spread*(2*rand()-1)),trial=(n,p)=>Math.min(n,Math.max(0,Math.floor(n*p+rand())));
 const [profile,tap,assist,craft]=policies[ix],skill=jitter(1,.12),pace=jitter(1,.18),spend=jitter(1,.09),patience=jitter(1,.18);
 const make=district130=>({district130,stars130:0,activeSales:0,good130:0,best130:0,certified:false,till:500,profile:{lines:[{wage:20},{wage:20}]},net519:{history:[],streak520:0},raw:{stations:Array.from({length:4},()=>({unlocked:true}))}});
 const home=make(0),shops=[home],world={owner110:O.fresh(),shops},J=jar(world,O),storage={jar562:{rateLevel:1,capLevel:1}},owned=new Uint8Array(60);
 const stock=[0,0,0,0],sets=[0,0,0,0];
 let cash=500,earned=0,manual=0,revenue=0,bills=0,robot=0,taps=0,lost=0,door=0,queue=0,carry=0,fly=0,timer=0,purchases=0,main=0,last=0,gap=0,gap60=0,peak=0,next=0,opened=0,buys=0,perm=0,back=0;
 let first=0,mong=0,complete=0,one=0,lv=1,phase=0,wait=0,unit=60;const result={profile,seed};
 const tickSale=(t,cost)=>{cash-=cost;purchases++;gap=Math.max(gap,t-last);if(t<=60)gap60=Math.max(gap60,t-last);last=t};
 for(let t=1;t<=2880;t++){
  // Common guided opening and second hire. Auto subsequently leaves service to employees.
  const onboarding=lv<18,play=onboarding&&ix===0?.06:assist,act=onboarding&&ix===0?.12:tap;
  const slot=Math.floor((t-1)/4)%4,market=[.96,1.15,.87,1.06][slot],a=rule(lv);
  const early=t<=4,known=Math.min(1,Math.max(0,(lv-12)/48));
  let natural=Math.floor(jitter(60/(21-5*known)*market,.22)+rand());
  const speed=(lv<8?4.2:lv<15?4.65:lv<21?5.5:lv<30?6.95:lv<42?7.2:lv<59?8:10);
  const capacity=Math.max(1,Math.floor(jitter((early?4.25:speed)*(.82+.46*play+.4*craft)*skill*market,.17)+rand()));
  const cap=lv<16?2:lv<35?3:4;
  const potential=t<=2?0:Math.floor(jitter(act*pace*60*(1-.24*craft),.25)+rand());
  timer=a.period?timer+60:0;
  const auto=a.period&&queue===0?Math.min(Math.floor(timer/a.period),Math.max(0,capacity-natural)):0;
  if(a.period)timer=Math.min(a.period,timer-auto*a.period);
  const max=Math.max(0,capacity+cap-natural-auto-queue),paidTaps=Math.min(potential,Math.max(0,(max+1)*a.need-fly));
  fly+=paidTaps;const calls=Math.min(max,Math.floor(fly/a.need));fly-=calls*a.need;
  manual+=calls;taps+=paidTaps;robot+=auto;
  const incoming=natural+auto+calls;door+=incoming;
  const unserved=queue+incoming;
  const loss=trial(unserved,Math.min(.15,Math.max(0,unserved-capacity)/Math.max(1,capacity)*.027*patience));
  const served=Math.min(capacity,unserved-loss);lost+=loss;queue=Math.max(0,unserved-served-loss);
  const premium=.15*calls/Math.max(1,incoming);
  const base=Math.min(1350,53+Math.max(0,lv-9)*15+Math.min(102,main*2.75));
  const ticket=base*[.91,1.06,.87,1.17][slot]*jitter(spend,.11)*(1+premium+.31*craft+.09*play+(stock[slot]+perm)/100);
  const gross=ticket*served,wages=lv<10?15:lv<15?45:lv<22?80:lv<38?145:lv<60?245:380;
  const margin=gross*(lv<18?.77:.714)-wages;
  const other=shops.length-1;
  const pass=other*Math.min(125,Math.max(0,margin)*.034);
  const net=margin+pass;earned+=net;revenue+=gross;bills+=served;
  cash+=net+(t<31?Math.min(400,140+served*39):t<=60?125:0);
  const w=world.owner110;
  w.service+=served*(5+2*(lv<12?3:lv<22?5:lv<36?6:7));w.extra+=served*(3+Math.floor(9*play+craft*10));if(t<=12)w.study+=78;
  lv=O.info(w).lv;unit=J.unit();
  while(opened<items.length&&items[opened].lv<=lv)opened++;
  // Rotate to a branch after a review day. Only the attended site gets active service credit.
  const b=shops.find((s,i)=>i&&s.stars130<3);
  if(b&&(t%4===0||mong)){
    const branchGuests=Math.max(1,Math.floor(jitter((5.5+play*1.8)*skill,.20)));
    const branchBills=branchGuests*jitter(145+lv*.8,.13);
    b.activeSales+=branchBills;b.wins=trial(branchGuests,.85);b.good130+=b.wins;
    signoff(b,shops.indexOf(b),branchBills*.69-230);
    HK.mark(shops,shops.indexOf(b))
  }else if(!mong){
    home.activeSales+=gross;
    const hist=home.net519;HK.close520(hist,margin,1);hist.history.unshift(margin);hist.history.length=Math.min(3,hist.history.length);
    if(!one&&lv>=18&&home.activeSales>=HK.goal&&HK.mark(shops,0))one=t;
    if(one){
     if(phase!==home.stars130){phase=home.stars130;sets.fill(0)}
     sets[slot]+=served;
     while(sets[slot]>=12){
      sets[slot]-=12;
      HK.note520(home,{n:12,slot,cash:ticket*12,level:lv,tiers:Math.min(350,main),trained:main>=6,group:Math.floor(rand()*4),
       fast:trial(12,jitter(.63+.37*play,.22)),fine:trial(12,jitter(.58+.38*craft,.2)),good:trial(12,jitter(.72+.14*play,.19)),hand:trial(12,craft),taste:trial(12,jitter(.19+play*.25+craft*.21,.38))});
      if(HK.mark(shops,0)){if(home.stars130===3)mong=t;break}
     }
    }
  }
  if(one&&shops.length<5&&(!b||b.stars130===3)&&t%5===0){
    home.till=cash;
    const x=HK.quote(shops,cash,HK.season[shops.length]);
    if(x.ready&&cash>=x.fee+x.reserve+1500){
     tickSale(t,x.fee+x.reserve);shops.push(make(x.district));first||=t
    }
  }
  // Actual levelled SKU and jar prices. Other core purchases use a tiered reserve proxy.
  if(t>=next&&t>=2){
    const budget=cash-Math.min(5000,300+lv*15);let pick=-1,low=Infinity;
    for(let k=0;k<opened;k++){const x=items[k].costs[owned[k]];if(x&&x<low){pick=k;low=x}}
    const info=J.info(storage),kind=info.capLevel<=info.rateLevel?'cap':'rate',price=info[kind+'Cost'];
    const core=Math.round((main<9?Math.min(unit,215):Math.min(61000,Math.max(unit*.44,450)))*jitter(1,.28));
    if(price&&price<=budget&&rand()<.14){storage.jar562[kind+'Level']++;tickSale(t,price)}
    else if(low<=budget&&(rand()<.45||main>=350||core>budget)){
     owned[pick]++;buys++;const z=items[pick];if(z.phase>=0)stock[z.phase]+=z.rate;else perm+=z.rate;tickSale(t,low)
    }else if(core<=budget&&main<350){main++;tickSale(t,core)}
    next=t+(rand()<[.56,.46,.27,.29,.14][ix]?2:1)+(rand()<.055?1:0)
  }
  if(t===30||t===60||t===180||t===720){
   const snap={lv,bills,sales:Math.round(revenue),net:Math.round(earned),promos:manual,auto:robot,taps,lost,arrivals:door,buys:purchases,skuLevels:buys,skus:opened,maxGap:Math.max(gap,t-last),wallet:Math.round(cash),walletUnits:round(cash/unit),jarUnits:round(J.info(storage).capacity/unit)};
   for(const [k,v] of Object.entries(snap))result[k+t]=v
  }
  peak=Math.max(peak,cash/unit);
  if(mong&&shops.length===5&&shops.every(x=>x.stars130===3)){complete||=t;if(t>=720)break}
 }
 return {...result,firstStar:one,branchMin:first,mongMin:mong,seasonMin:complete,finalLv:lv,allBuys:purchases,skuLevels:buys,maxGapMin:gap,peakUnits:round(peak),remainingUnits:round(cash/unit),lossPct:round(lost*100/door)}
}
const N=+(process.argv[3]||200),out=process.argv[2]||'routes.csv',results=[];
for(let n=0;n<N;n++)for(let i=0;i<5;i++){const row=route(i,660010+n);assert(Object.values(row).every(x=>typeof x==='string'||Number.isFinite(x)));results.push(row)}
fs.writeFileSync(out,[Object.keys(results[0]).join(','),...results.map(r=>Object.values(r).join(','))].join('\n')+'\n');
for(const [p] of policies){
 const a=results.filter(x=>x.profile===p);console.log(p,a.filter(x=>x.seasonMin).length,Object.fromEntries(['lv60','bills60','net60','promos60','buys60','maxGap60','walletUnits720','branchMin','mongMin','seasonMin','lossPct'].map(k=>[k,a.map(x=>x[k]).sort((a,b)=>a-b)[Math.floor(N/2)]])))
}
