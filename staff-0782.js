/* Meow Kee · shared chef simulation, independent of rendering and saves */

function mkFoodType(s){
 return ({"milktea":"茶水","pinebun":"烘焙","eggtart":"烘焙","noodle":"粉麵","cartnoodle":"粉麵","siumei":"熱廚","coffee":"茶水","dessert":"甜品","frenchtoast":"烘焙","satay":"粉麵","wonton":"粉麵","curry":"熱廚","porkchop":"熱廚","redbean":"甜品"})[typeof s==='string'?s:s?.id]||'其他';
}
function createMeowTeam(h) {
  const posts='milktea pinebun eggtart noodle cartnoodle siumei coffee dessert frenchtoast satay wonton curry porkchop redbean'.split(' ');
  const families=['茶水','烘焙','粉麵','熱廚','甜品'];
  const family=posts.map(k=>families.indexOf(mkFoodType(k)));
  const pay=[26,30,32,36,43,52,38,42,41,46,46,52,62,48];
  const fees=[120,180,240,280,420,650,780,920,1100,1300,1500,1800,2100,2500];
  const stages=['見習學徒','初級廚師','熟練廚師','資深廚師','星級大廚'];
  const gates=[5,10,15,20], tuition=[180,600,1500,3600];
  const xp=[0,5,12,20,30,45,65,90,118,150,195,245,305,375,450,540,640,750,870,1000];
  const skills=['孖住煮 · 同款有排隊時，10% 機會多煮一份','快手 · 製作速度 +15%','細心 · 品質 +12 點','頂得住 · 積單 3 份起速度 +30%','招牌 · 落單比重 +25%','精打細算 · 個人培養費 −25%','甜品師 · 甜品檔品質 +20 點'];

  skills.push('茶膽調配 · 茶水檔速度 +18%，品質 +4 點','烘焙控溫 · 烘焙檔品質 +12 點，速度 +8%','輪流煮麵 · 粉麵有 2 份未煮好時，速度 +25%','爐火純青 · 累計做滿 30 份，熱廚檔品質 +18 點','甜品推介 · 甜品檔落單比重 +18%，品質 +9 點');
  const cats=[['阿橘',2,0,'#ed9b48','爽朗'],['黑仔',3,1,'#57555c','好動'],['白雪',0,2,'#fdf5e8','文靜'],['肥波',3,3,'#b47b56','沉着'],['花花',1,4,'#f0c497','親人'],['墨墨',0,5,'#716e83','節儉'],['布甸',4,6,'#efb865','溫柔'],['小麥',1,1,'#d09b60','好動'],['豆丁',2,3,'#c08767','沉着'],['荔枝',4,4,'#edb8b0','親人'],['阿虎',3,0,'#d08747','爽朗'],['芝麻',2,5,'#998e86','節儉'],['桃桃',1,2,'#f5c1a8','文靜'],['青檸',0,1,'#c3b89e','好動'],['阿福',3,5,'#ceb397','節儉'],['椰絲',4,0,'#fff7ed','爽朗'],['奶蓋',0,3,'#f7cea6','沉着'],['栗子',2,2,'#95634e','文靜']].map(([name,team,skill,fur,mood],id)=>({id,name,team,skill,fur,mood,specialty:families[team],ability:skills[skill]}));
  
  // The first 18 IDs stay stable. Later hires have distinct names and specialities.
  const familyNames=Array.from('梁陳林周何黃許郭張楊鄧羅葉吳徐李謝胡');
  const givenNames=['小魚','阿米','豆沙','小葵','多士','芒果','糖糖','小茶','阿霧'];
  const coats=['#d3995e','#979797','#f2dbb5','#d9ae78','#aa8372','#b9b9b9','#e1d8ca'];
  for(let a=0;a<givenNames.length;a++)for(let b=0;b<18;b++){
    const template=cats[(b+a*5)%18];
    const skill=b<9 ? template.team+7 : template.skill;
    cats.push({...template,classic:template.skill,variant:skill,skill,ability:skills[skill],id:cats.length,name:familyNames[b]+givenNames[a],fur:coats[(b+2*a)%7]});
  }
  let B, index, owned;
  const order=cats.map(c=>c.id);
  for(let i=0;i<6;i++){
    order.splice(order.indexOf(18+i),1);order.splice(5+3*i,0,18+i);
  }
  function offset(cursor,n){return order[(order.indexOf(cursor%cats.length)+n)%order.length]}
  const int=(n,max)=>Number.isFinite(n)?Math.max(0,Math.min(max,Math.floor(n))):0;
  const post=k=>posts.indexOf(k);
  const at=k=>index[k]||null;
  const match=(id,k)=>id!=null && !!cats[id] && cats[id].team===family[post(k)];
    // Each round is tied to this save and the applicant. Paint, re-open and
  // resume do not roll again. Keep rarity separate from experience/rank.
  const pool71=()=>h.pool?.();
  const scope71=()=>pool71()?.enabled();
  const grade71=[null,
    {name:'街坊',speed:.91,q:0,pay:-2,fee:0},
    {name:'巧手',speed:1,q:0,pay:0,fee:0},
    {name:'好手',speed:1.10,q:6,pay:10,fee:0},
    {name:'名廚',speed:1.25,q:16,pay:32,fee:6800},
    {name:'傳奇',speed:1.48,q:32,pay:72,fee:26800}
  ];
  const tier71=()=>{const n=pool71()?.sold()||0;return n>=1200?5:n>=400?4:3};
  const board71=()=>{
    if(B.tier71==null&&scope71())B.tier71=tier71();
    return B.tier71||3
  };
  function advance71(n){
    B.round71=(B.round71+n)>>>0;
    B.tier71=null;B.first71=false;
    // No progress for skipped/offline rounds. Both clocks (ticket and 5 min)
    // use this rotation, and never carry an old featured slot into the next.
    B.invite782={miss:B.invite782.miss,seen:false,id:-1,star:0,legacy:false}
  }
  function draw71(id,tier=board71()){
    if(id===2&&h.apprentice420?.())return 2;
    if(B.first71&&id<3)return [2,1,2][id];
    let n=(B.seed71^Math.imul(B.round71+1,0x9e3779b1)^Math.imul(id+17,0x165667b1))>>>0;
    n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);
    const r=((n^(n>>>16))>>>0)/4294967296;
    return r<.45?1:r<.82?2:tier===5&&r>=.995?5:tier>=4&&r>=.97&&r<.995?4:3
  }

  function featured640(){
    let n=0,last=-1;
    for(let i=0;i<cats.length;i++){
      const id=offset(B.cursor,i);
      if(owned.has(id)||id===2&&h.apprentice420?.())continue;
      last=id;if(++n===4)return id
    }
    return last
  }
  // Keep a viewed 0.78.1 offer only for its remaining time. The special is
  // attached to this ID, not a moving slot that upgrades again on every hire.
  function oldPin782(){
    const p=B.invite782;
    if(p.legacy&&p.id<0&&scope71()){
      const id=featured640();
      if(id>=0){p.id=id;p.star=board71()===5||B.round71%3===2?5:4}
    }
  }
  function applicants640(view=false){
    const rows=roll(),id=featured640(),p=B.invite782;
    if(id>=0&&!rows.includes(id))rows.push(id);
    if(!scope71())return rows;
    oldPin782();
    // Preserve a quoted applicant if a tutorial seat is released mid-round.
    if(p.id>=0&&!owned.has(p.id)&&!rows.includes(p.id))rows[rows.length-1]=p.id;
    if(view&&board71()===5&&!p.legacy&&rows.length){
      const hit=rows.some(k=>stars71(k)===5);
      if(hit)p.miss=0;
      else if(!p.seen){
        const target=rows.slice().reverse().find(k=>k!==2||!h.apprentice420?.());
        if(target==null)return rows;
        if(p.miss===29){p.id=target;p.star=5;p.miss=0}
        else p.miss++
      }
      p.seen=true
    }
    return rows
  }
  function stars71(id){
    const person=owned.get(id);
    if(person)return person.stars71;
    if(id==null||!scope71())return 2;
    if(id===2&&h.apprentice420?.())return 2;
    oldPin782();
    return id===B.invite782.id?B.invite782.star:draw71(id)
  }

  const tierFx71=id=>grade71[stars71(id)];
  // Values are shared by the card, wage, dispatch and settlement models.
  const talents71=[
    ['孖住煮','未到批量上限，同款排隊有 {0}% 機會多煮一份',[10,16,23,32]],
    ['快手','製作速度 +{0}%',[15,20,26,33]],
    ['細心','品質 +{0} 點',[12,17,23,30]],
    ['頂得住','積單 3 份起速度 +{0}%',[30,40,52,65]],
    ['招牌','優先餐品落單比重 +{0}%',[25,35,46,60]],
    ['精打細算','個人培養費 −{0}%',[25,32,40,50]],
    ['甜品師','甜品品質 +{0} 點',[20,26,34,44]],
    ['茶膽調配','茶水速度 +{0}%，品質 +{1} 點',[18,23,29,36],[4,7,11,16]],
    ['烘焙控溫','烘焙品質 +{0} 點，速度 +{1}%',[12,16,21,28],[8,12,16,22]],
    ['輪流煮麵','粉麵積單 2 份起速度 +{0}%',[25,35,46,60]],
    ['爐火純青','做滿 30 份後，熱廚品質 +{0} 點',[18,26,35,46]],
    ['甜品推介','甜品優先檔落單比重 +{0}%，甜品品質 +{1} 點',[18,26,35,46],[9,14,20,28]]
  ];
  const skillLv71=p=>p?.ability71||0;
  function talent71(id,lv=skillLv71(owned.get(id))){
    const [name,format,a,b]=talents71[cats[id].skill];
    return {name,level:lv+1,text:format.replace('{0}',a[lv]).replace('{1}',b?.[lv])}
  }
  const value71=(p,second=0)=>talents71[cats[p.id].skill][2+second]?.[skillLv71(p)]||0;
  function course71(p){
    const lv=skillLv71(p);
    if(!p||lv>=3)return null;
    return {lv,need:[30,180,620][lv],cost:[480,2850,12800][lv],next:talent71(p.id,lv+1)}
  }
  function study71(id,lv){
    const p=owned.get(id),a=course71(p);
    if(!scope71()||!a||p.site!==0||!p.post||lv!==a.lv||p.xp<a.need||!h.spend(a.cost))return false;
    p.ability71=lv+1;sync(p.post);return true
  }
  function wages71(k,id,rank){return 0}
  function apply71(k,p,load,steps){
    const tag=cats[p.id].skill,matched=match(p.id,k),own=matched?tag:-1;
    const a=value71(p),b=value71(p,1);
    const base=2+steps+p.rank+(p.focus==='taste'?5*(p.craft||0):0)+2*Math.max(0,steps-9)+(p.rank>=2?7:0)+(p.rank>=3?10:0)+(p.rank===4?12:0);
    const quality=base+grade71[p.stars71||2].q+(tag===2||own===6||own===8||own===10&&p.xp>=30?a:own===7||own===11?b:0);
    const pace=tag===1||tag===3&&load>=3||own===7||own===9&&load>=2?a:own===8?b:0;
    const speed=(1+steps*.03)*(1+(p.focus==='pace'?.1*(p.craft||0):0))*(p.rank>=1?1.12:1)*(1+pace/100)*(matched?1.08:1);
    const draw=(p.post===k&&(tag===4||own===11))?1+a/100:1;
    return {quality,speed,draw}
  }
  const market71={label:i=>talents71[i][0],promotedPay:p=>wages71(p.post,p.id,p.rank+1),tier:tier71,board:board71,draw:draw71,stars:stars71,grade:tierFx71,talent:talent71,course:course71,study:study71,value:value71,
    seed:()=>B.round71,opening:()=>B.first71&&B.cursor===0&&!B.people.length};

  const wage=(k,id=at(k)?.id)=>wages71(k,id);
  const openingLeft=()=>Math.max(0,3-(h.openingShop?.()?.starterHires130??3));
  function price(id){return normal71()+(id!=null&&scope71()?tierFx71(id).fee:0)}
  function normal71(){
    const n=B.people.length,base=fees[Math.min(fees.length-1,n)];
    if(openingLeft())return Math.min(1200,base);
    if(!n||!h.ownerShift?.())return base;
    return Math.max(base,n===1?900:1260+60*(n-2))
  }
  function level(p){
    if(!p)return 0;
    let n=1,cap=(gates[p.rank]||21)-1;
    while(n<cap&&p.xp>=xp[n]) n++;
    return n;
  }
  function next(p){
    if(!p||p.rank>=4)return null;
    const level=gates[p.rank],need=xp[level-1];
    return {level,need,cost:tuition[p.rank],ready:p.xp>=need,title:stages[p.rank+1]};
  }
  function effects(k,p=at(k),load=0,recipeLevel=0){
    if(!p)return {speed:1,quality:0,draw:1};
    let cat=cats[p.id],steps=recipeLevel?Math.min(19,recipeLevel-1):level(p)-1;
    if(scope71()||p.site>0)return apply71(k,p,load,steps);
    const own=match(p.id,k)?cat.skill:-1;
    const bonus=cat.skill===1?.15:cat.skill===3&&load>=3?.3:own===7?.18:own===8?.08:own===9&&load>=2?.25:0;
    const quality=2+steps+p.rank+(p.focus==="taste"?5*(p.craft||0):0)+2*Math.max(0,steps-9)+(p.rank>=2?7:0)+(p.rank>=3?10:0)+(p.rank===4?12:0)+(cat.skill===2?12:own===6?20:own===7?4:own===8?12:own===10&&p.xp>=30?18:own===11?9:0);
    return {speed:(1+steps*.03)*(1+(p.focus==="pace"?.1*(p.craft||0):0))*(p.rank>=1?1.12:1)*(1+bonus)*(match(p.id,k)?1.08:1),quality,draw:cat.skill===4?1.25:own===11?1.18:1};
  }
  function refresh(){
    index=Object.create(null);owned=new Map;
    for(const p of B.people){owned.set(p.id,p);if(p.post&&p.site===h.site())index[p.post]=p}
  }
  function sync(k){
    if(k) h.mirror(k,at(k),level(at(k)));
  }
  function syncAll(){refresh();posts.forEach(sync)}
  function load(data,legacy=[]){
    const fresh=data?.v!==1||!Array.isArray(data.people);
    B={v:1,abilities:1,people:[],tickets:fresh?2:int(data.tickets,99),total:fresh?0:int(data.total,1e9),cursor:fresh?0:int(data.cursor,100000),until:fresh?h.now()+300000:Math.min(h.now()+300000,int(data.until,1e14)),branch:fresh?0:int(data.branch,10000)};
    B.seed71=Number.isInteger(data?.seed71)?data.seed71>>>0:(globalThis.crypto?.getRandomValues?.(new Uint32Array(1))[0]??Date.now())>>>0;
    B.round71=int(data?.round71,4294967295);
    B.tier71=[3,4,5].includes(data?.tier71)?data.tier71:null;
    B.first71=typeof data?.first71==='boolean'?data.first71:!B.cursor&&!(data?.people?.length||legacy.length);
    const old782=!fresh&&data.invite782==null&&B.tier71!=null&&B.until>h.now();
    const p782=!fresh&&data.invite782||{};
    const pin782=Number.isInteger(p782.id)&&cats[p782.id]&&[4,5].includes(p782.star);
    B.invite782={miss:int(p782.miss,29),seen:p782.seen===true,id:pin782?p782.id:-1,
      star:pin782?p782.star:0,legacy:old782||p782.legacy===true};
    for(const r of (fresh?legacy:data.people).slice(0,cats.length)){
      if(!r||!Number.isInteger(r.id)||!cats[r.id]||B.people.some(p=>p.id===r.id))continue;
      const site=fresh?0:int(r.site,10);const k=posts.includes(r.post)&&(site!==h.site()||h.open(r.post))&&!B.people.some(p=>p.post===r.post&&p.site===site)?r.post:null;
      const old=Math.max(1,int(r.level,20)),rank=fresh?gates.filter(g=>g<=old).length:int(r.rank,4);
      B.people.push({id:r.id,site,post:k,rank,stars71:[1,2,3,4,5].includes(r.stars71)?r.stars71:rank>=3?3:2,ability71:int(r.ability71,3),turn71:int(r.turn71,9),batches:int(r.batches,5),focus:r.focus==='taste'||r.focus==='pace'?r.focus:null,craft:rank===4?int(r.craft,3):0,xp:Math.max(int(r.xp,1e8),fresh?xp[old-1]:0,rank?xp[gates[rank-1]-1]:0)});
    }
    for(const c of cats.slice(18))c.skill=c.variant,c.ability=skills[c.variant];
    for(const p of B.people){
      const c=cats[p.id];
      if(p.id>=18&&(!data?.abilities||data.people.find(x=>x?.id===p.id)?.classic)){
        p.classic=true;c.skill=c.classic;c.ability=skills[c.classic];
      }
    }
    syncAll();return B;
  }
  function roll(){
    const now=h.now();
    if(B.until<=now){const t=1+Math.floor((now-B.until)/300000);advance71(t);B.cursor=offset(B.cursor,3*t);B.until+=t*300000}
    const ids=[];
    for(let n=0;n<cats.length&&ids.length<3;n++){
      const id=offset(B.cursor,n);
      if(!owned.has(id))ids.push(id);
    }
    // Keep the gifted trainee available if the hiring board rotates during a long tutorial.
    if(h.apprentice420?.()&&!owned.has(2)&&!ids.includes(2))ids.splice(2,1,2);
    return ids;
  }
  function reroll(){
    const list=roll();if(!B.tickets||cats.length-owned.size<=3)return false;
    advance71(1);B.cursor=offset(list.at(-1),1);B.tickets--;B.until=h.now()+300000;return true;
  }
  function trade310(k,id){
    if(!h.canTrade310?.()||!h.pool?.()?.room()||!posts.includes(k)||!h.open(k)||at(k)||owned.has(id)||!roll().includes(id))return false;
    B.people.push({id,site:h.site(),post:k,xp:0,rank:0,stars71:stars71(id),ability71:0,turn71:0});
    refresh();sync(k);return true
  }
  function hire(k,id,quote=price(id),reserve=false,round=null,swapId=null,market=false){
    const leaving=swapId==null?null:at(k);
    if(swapId!=null&&(!market||reserve||!leaving||leaving.id!==swapId||h.site()!==0))return false;
    if(!leaving&&h.hire220&&!h.hire220())return false;
    const now=market?applicants640():roll();
    if((round!=null&&round!==B.round71)||!now.includes(id))return false;
    const pool=h.pool?.();
    if(reserve){
      if(!pool||pool.room()&&posts.some(x=>h.open(x)&&!at(x))||owned.has(id)||quote!==price(id)||!h.spend(quote))return false;
      B.people.push({id,site:h.site(),post:null,xp:0,rank:0,stars71:stars71(id),ability71:0,turn71:0});refresh();return true
    }
    if(!leaving&&pool&&!pool.room())return false;
    if(!posts.includes(k)||!h.open(k)||at(k)!==leaving||owned.has(id)||quote!==price(id)||!h.spend(quote))return false;
    if(leaving)leaving.post=null;
    const p={id,site:h.site(),post:k,xp:0,rank:0,stars71:stars71(id),ability71:0,turn71:0};
    if(openingLeft())h.openingShop().starterHires130++;
    B.people.push(p);refresh();sync(k);return true;
  }
  function move(id,dest){
    const p=owned.get(id);
    if(!p||p.post&&p.site!==h.site()||dest===p.post||(dest!==null&&(!posts.includes(dest)||!h.open(dest))))return false;
    const from=p.post,other=at(dest);
    if(!from&&dest&&!other&&h.pool?.()&&!h.pool().room())return false;
    if(other)other.post=from;
    p.post=dest;p.site=h.site();refresh();sync(from);sync(dest);return true;
  }
  function promote(id,rank){
    const p=owned.get(id),step=next(p);
    if(!step?.ready||p.post&&p.site!==h.site()||p.rank!==rank||!h.spend(step.cost))return false;
    p.rank++;sync(p.post);return true;
  }
  function batch(){
    const staff=B.people.filter(p=>p.post&&p.site===h.site()&&next(p)?.ready);
    const total=staff.reduce((a,p)=>a+next(p).cost,0);
    return {staff,total,key:h.site()+'-'+total+'-'+staff.map(p=>[p.id,p.post,p.rank].join('.')).join('-')};
  }
  function promoteAll(key){
    const b=batch();
    if(!b.staff.length||key!==b.key||!h.spend(b.total))return null;
    for(const p of b.staff){p.rank++;sync(p.post)}
    return b;
  }
  function certification(p){
    if(!p||p.rank!==4||(p.craft||0)>=3)return null;
    const stage=p.craft||0;
    return {stage,need:[1300,2100,3500][stage],price:[5500,15000,40000][stage]};
  }
  function train(id,focus,stage){
    const p=owned.get(id),offer=certification(p);
    if(!offer||offer.stage!==stage||!p.post||p.site!==h.site()||!['pace','taste'].includes(focus)||p.focus&&p.focus!==focus||p.xp<offer.need||!h.spend(offer.price))return false;
    p.focus=focus;p.craft=stage+1;sync(p.post);return true;
  }
  function finish(id){
    const p=owned.get(id);if(!p)return;
    const old=level(p);p.xp=Math.min(1e8,p.xp+1);B.total++;
    if(B.total%100===0)B.tickets=Math.min(99,B.tickets+1);
    if(p.post&&p.site===h.site())sync(p.post);
    const g=next(p);
    if(scope71())return;
    if(g?.need===p.xp)h.message(cats[id].name+' 可以晉升至 Lv.'+g.level+'！');
    else if(old<level(p))h.message(cats[id].name+' 升到 Lv.'+level(p)+'！');
  }
  function branch(){
    B.people.forEach(p=>p.post=null);B.tickets=Math.min(99,B.tickets+2);
    B.branch++;syncAll();
  }
  return {openingLeft,applicants640,market71,batch,promoteAll,posts,post,stages,gates,tuition,xp,cats,level,at,match,wage,price,next,effects,load,roll,reroll,hire,trade310,move,promote,certification,train,finish,branch,person:id=>owned.get(id),data:()=>B};
}

/* Shared recruitment UI. Host supplies prices, save hook and current kitchen facts. */
function meowDesk(T,h){
 const d=document.createElement('section');
 d.id='mk-team';d.lang='zh-Hant';d.setAttribute('aria-label','員工');d.hidden=true;
 d.innerHTML='<nav aria-label="員工分類"></nav><div class="mk-position"><label for="mk-post">安排到</label><select id="mk-post"></select></div><section class="mk-list"></section><footer aria-live="polite"></footer>';
 h.panel.append(d);
 let expanded=null,entering=false;
 const el=s=>d.querySelector(s),nav=el('nav'),post=el('select'),list=el('.mk-list'),foot=el('footer');
 const money=n=>'$'+(+n.toFixed(2)).toLocaleString('en-US');
  const market=T.market71,house71=()=>!!h.pool?.()?.enabled();
 function rankTag(id){
   if(!house71())return '';
   const n=market.stars(id);
   return '<span class="rank71 r'+n+'" aria-label="'+n+' 星">★ '+n+'</span>'
 }
 function gradeNote(id){
   const n=market.stars(id),g=market.grade(id);
   const f=Math.round(100*(g.speed-1));
   return g.name+' · '+(f?'速度 '+(f>0?'+':'')+f+'%':'標準速度')+(g.q?' · 品質 +'+g.q+' 點':'')+(n===1?' · 每 10 批補火 1.5 秒':'')
 }
 function talentText(id){
   const t=market.talent(id);
   return t.name+' Lv.'+t.level+' · '+t.text
 }
 function school71(person){
   const id=person.id,t=market.talent(id),course=market.course(person);
   let top='<div class="course71"><div class="where71">'+gradeNote(id)+'</div>';
   if(!course)return top+'<b>'+t.name+' · 技能已滿級</b></div>';
   const n=Math.max(0,course.need-person.xp),lack=course.cost-h.cash();
   return top+'<b>'+t.name+' Lv.'+t.level+' → '+course.next.level+'</b><div>'+course.next.text+'</div>'+
    '<div class="lesson71"><small>'+(n?'再做 '+n+' 份':lack>0?'仲差 '+money(lack):'份數達標')+'</small>'+
    btn('learn71','升技能 '+money(course.cost),id,n>0||lack>0,false,course.lv)+'</div></div>'
 }
 function odds71(){
   const limit=market.board(),now=market.tier();oddsOpen=list.querySelector('.odds71')?.open??oddsOpen;
   const chance=limit===5?'三星 15% · 四星 2.5% · 五星 0.5%':limit===4?'三星 15.5% · 四星 2.5%':'三星 18%';
   const text=limit<now?'下批開放 '+now+' 星':limit===5?'金色名廚 · 紅色傳奇':(limit===3?'再送 '+(400-h.pool().sold())+' 份開放四星':'再送 '+(1200-h.pool().sold())+' 份開放五星');
   return '<details class="odds71" '+(oddsOpen?'open':'')+'><summary>'+text+' · 睇機率</summary><p>'+
     (T.data().first71?'開局三位固定 2、1、2 星。其餘人選按以下機率。<br>':'')+
     '一般抽選 · 一星 45% · 二星 37% · '+chance+'。<br>星級固定，升職同技能靠做餐。送滿 400 / 1,200 份，下一批可出四 / 五星。重新入店唔會換人。<br>四星入職費另加 $6,800，五星另加 $26,800。管家只會自動請一至三星。</p></details>'
 }
 let oddsOpen=false;

 const salary=(k,id)=>money(T.wage(k,id)*h.discount());
 const promotionPay71=p=>'';
 const avatar=c=>{
  if(window.chefArt410)return window.chefArt410(c.id);
  const ink=c.id===1||c.id===5||c.id===17?'#fff9de':'#4b3023';
  const patches=['#ffcf87','#8a848f','#f4d7be','#dfad7e','#fbdfad','#9994a0','#ffe3aa'];
  return '<svg viewBox="0 0 68 70" width="54" height="56" aria-hidden="true"><circle cx="34" cy="37" r="31" fill="'+['#fee7b7','#dceee1','#fadfd3','#dae8eb'][c.id%4]+'"/><path d="M18 66Q34 52 50 66" fill="#14715b"/><path d="M10 41L9 19Q9 14 24 27Q34 23 45 27Q60 14 60 19L58 41C65 70 3 70 10 41Z" fill="'+c.fur+'" stroke="#674831" stroke-width="1.6"/><path d="M13 25l8 5-8 4zm43 0-8 5 8 4z" fill="#ee9990"/><path d="M26 29l2 7m6-7v8m8-8-2 7" stroke="'+patches[c.skill%patches.length]+'" stroke-width="3.3" stroke-linecap="round"/><g stroke="'+ink+'" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="'+(c.id%3===0?'M20 44q3-6 6 0m16 0q3-6 6 0':'M23 42v3m22-3v3')+'"/><path d="M29 50q3 4 5 0q2 4 5 0" stroke-width="1.6"/></g><path d="M31 47h6l-3 4z" fill="#bd7163"/><path d="M15 48h4m30 0h4" stroke="#ffab98" stroke-width="3.5" stroke-linecap="round"/><path d="M22 27l-1-7q-12-9 4-12q8-12 18 0q16 1 6 12l-2 7Z" fill="#fffdf8" stroke="#73533e" stroke-width="1.6"/><path d="M22 21h26" stroke="#bda489" stroke-width="1.5"/><path d="M27 60l7 3 7-3v8l-7-3-7 3Z" fill="#d9683e"/></svg>';
 };
 T.portrait72=avatar;let key,tab,signature='',timer,note='',until=0;
 const tell=s=>{note=s;until=Date.now()+4500};
 const badge=(c)=>'<span class="mk-badge'+(T.match(c.id,key)?' good':'')+'">'+c.specialty+(T.match(c.id,key)?' +8%':'專長')+'</span>';
 const btn=(op,title,id='',disabled=false,secondary=false,quote='')=>'<button class="'+(secondary?'alt':'')+'" data-op="'+op+'" data-cat="'+id+'" data-quote="'+quote+'" '+(house71()&&['hire','bench'].includes(op)?' data-round71="'+market.seed()+'" ':'')+(disabled?'disabled':'')+'>'+title+'</button>';
 // Inside meowDesk. Individual training stays in the detail view so a group
// promotion can never commit somebody to an irreversible specialization.

 let pick250='',notice250='',candidate250=null;
 const ctx250=()=>h.staff250?.();
 function brief250(a,pool){
  const n=pool.team().length,cap=a.cap;
  if(cap.total!=null)return '<div class="brief250"><div><span>當值 '+(n+a.on)+' / '+cap.total+'</span><span>廚師 '+n+' · 樓面 '+a.on+'</span></div></div>';
  const self=a.todo.length?'你負責 '+a.todo.join('、'):'員工可以全程接手，你隨時可以幫手。';
  return `<div class="brief250"><div><span>廚師 <b>${cap.cooks?n+' / '+cap.cooks:'Lv.'+(a.lv<10?10:12)}</b></span><span>樓面 <b>${cap.floor?a.on+' / '+cap.floor:'Lv.'+(a.lv<10?10:12)}</b></span></div><p>${self}</p></div>`
 }
 function team250(a,pool,people){
  let html=notice250?`<div class="stamp250" role="status">${notice250}</div>`:'';
  html+=brief250(a,pool);
  if(a.swap)html+=btn('swap310',a.on?'免費轉做廚師 · 限一次':'免費轉做樓面 · 限一次','',false,true);
  html+=`<div class="floor250"><b>樓面${a.on?' · '+a.on+' 位當值':''}</b><p>${a.on?a.tasks:'暫時由你招呼客人'}${a.paid>a.on?' · 後備 '+(a.paid-a.on)+' 位':''}</p>`;
  if(a.paid>a.on&&a.on<a.cap.floor)html+=btn('call250','叫一位上班');
  html+='</div>';
  if(!a.locked&&(pool.room()||a.paid<a.cap.floor))html+=btn('first',pool.team().length||a.paid?'加人手 ›':'教我請人 ›');
  else if(a.locked)html+='<p>'+a.locked+'</p>';
  html+=people.length?roster(people):'<p>暫時未有廚師。輕撳設備開煮，長按手作，連撳加速。</p>';
  return html
 }
 function recruit250(a,pool,b,ids,free){
  const posts=T.posts.filter(k=>h.open(k)&&!T.at(k));
  const canChef=posts.length&&pool.room(),canFloor=a.paid<a.cap.floor;
  const next=a.lv<6?'Lv.6 收款':a.lv<10?'Lv.10 抹枱':a.lv<18?'Lv.18 帶位':a.lv<26?'Lv.26 雙份托盤':'可以接手成個樓面';
  const more=`<details class="extra250"><summary>點樣加人手？</summary><p>拍檔開張幫樓面，做滿 6 枱開張教學就可以請廚師，Lv.12、25、35 各加一位。</p><p>經營派可增加名額。廚神派手作兩星可合併同款同價等煮單，現時最多 ${a.hand} 份。</p></details>`;
  if(a.locked)return brief250(a,pool)+`<div class="choice250"><b>${a.locked}</b><p>廚師幫你煮，樓面幫你落單送餐。</p></div>`+more;
  if(!pick250){
   const hintC=!pool.room()?a.cap.kitchenHint:!posts.length?'每檔已有優先廚師，開新檔先加人':'有單就幫手煮，會自動轉檔';
   const hintF=canFloor?'幫你'+a.tasks:a.cap.floorHint;
   return `<div class="guide250"><small>請人　1 / 2</small><b>想交邊份工畀拍檔？</b></div>`+
    btn('chef250',`<strong>請廚師　${pool.team().length} / ${a.cap.cooks}</strong><span>${hintC}</span>`,'',!canChef,true)+
    btn('floorPick250',`<strong>請樓面　${a.on} / ${a.cap.floor}</strong><span>${hintF}</span>`,'',!canFloor,true)+
    (!pool.team().length&&!a.paid?btn('later310','暫時唔請','',false,true):'')+
    (!canChef&&free?btn('bench250','另聘後備廚師 ›','',false,true):'')+more
  }
  const floor=pick250==='floor',reserve=pick250==='reserve';
  const header=`<div class="guide250"><small>請人　2 / 2</small><b>${floor?'樓面':reserve?'後備廚師':'廚師'} · 確認開支</b></div>`;
  const quote=cost=>`<div class="quote250"><span>入職一次<b>${money(cost)}</b></span><span>合約<b>永久</b></span></div>`+(cost>h.cash()?`<p>仲差 ${money(cost-h.cash())}，儲夠再嚟。</p>`:`<p>請人後剩低 ${money(h.cash()-cost)}</p>`);
  const back=btn('market','‹ 重新揀職位','',false,true);
  if(floor)return header+`<div class="choice250"><b>負責${a.tasks}</b><p>${next}</p>${quote(a.fee,a.pay)}${btn('floor250','確認請樓面','',a.fee>h.cash()||!canFloor,false,a.fee)}</div>`+back;
  if(!ids.length)return header+'<p>暫時冇其他應徵者。</p>'+back;
  const listIds=[...ids].sort((x,y)=>T.price(x)-T.price(y)||Number(posts.some(k=>T.match(y,k)))-Number(posts.some(k=>T.match(x,k))));
  const id=listIds.includes(candidate250)?candidate250:listIds[0],c=T.cats[id],cost=T.price(id);
  if(canChef)key=posts.find(k=>T.match(id,k))||posts[0];
  return header+`<div class="choice250"><div class="mk-who">${avatar(c)}<div><div class="mk-name">${rankTag(id)}<b>${c.name}</b>${badge(c)}</div><p>${reserve?'調更先上班，召回免費':'先做'+h.label(key)+'，得閒幫其他檔'}</p></div></div><p>${talentText(id)}</p>`+
   quote(cost,reserve?0:T.wage(key,id)*h.discount())+btn(reserve?'bench':'hire',reserve?'確認聘作後備':'確認請'+c.name,id,cost>h.cash()||(!reserve&&!canChef),false,cost)+'</div>'+
   (ids.length>1?btn('next250','睇下一位　'+(listIds.indexOf(id)+1)+' / '+ids.length,listIds[(listIds.indexOf(id)+1)%ids.length],false,true):'')+back+
   '<div class="mk-caption"><span>下輪 <time></time></span>'+btn('reroll','換一批 · 1 券','',!b.tickets||free<=3,true)+'</div>'+odds71()
 }


function roster(people){
 const batch=T.batch(),n=batch.staff.length,short=batch.total>h.cash(),current=h.site();
 const groups=new Map([[current,[]]]);
 for(const p of people){
   const site=p.post?p.site:-1;
   if(!groups.has(site))groups.set(site,[]);
   groups.get(site).push(p);
 }
 function chef(p,active){
   const c=T.cats[p.id],lv=T.level(p),g=T.next(p),course=T.certification(p);
   const match=p.post&&T.match(c.id,p.post);
   const badge='<span class="mk-badge'+(match?' good':'')+'">'+c.specialty+(match?' +8%':'專長')+'</span>';
   const onPool=h.pool?.()&&p.post&&p.site===h.site(),now=onPool&&h.pool().here(p);
   const shift=onPool&&h.pool().shift;
   const place=onPool?(now?'煮緊 '+h.food(now.id,0):'等單中')+'<br>優先 '+h.label(p.post):p.post?(p.site===0?'優先 ':'')+h.food(p.post,p.site):'後備 · 免費召回';
   const talent=(house71()&&(p.site===0||!p.post)?talentText(p.id):c.ability)+(p.post&&p.site!==0&&c.skill>=6&&!match?'（未配對）':'');
   const title='<div class="mk-who">'+avatar(c)+'<div><div class="mk-name">'+(p.site===0||!p.post?rankTag(c.id):'')+'<b>'+c.name+' Lv.'+lv+'</b>'+badge+'</div><div class="mk-post-tag">'+place+'</div></div></div>';
   const detail=(shift&&shift.active()&&shift.captain()===p?'<div class="label72">領班</div>':'')+'<div class="mk-skill">'+talent+(p.rank>=2&&expanded===p.id&&p.site!==0?'<br>繁忙支援 · 有兩份或以上排隊，最早一份等滿 6 秒，可加開一爐。':'')+'</div>';
   let step='',actions='';
   if(active){
     if(g?.ready){
       const next=T.level({...p,rank:p.rank+1});
       step='升至 Lv.'+next+' · '+['速度額外 +12%',house71()?'每 3 輪有機會多煮 1 份':'每 3 輪有機會多煮 1 份','品質額外 +10 點','每 2 輪有機會多煮 1 份'][p.rank]+promotionPay71(p);
       actions=btn('advance','晉升 '+money(g.cost),p.id,g.cost>h.cash(),false,p.rank);
     }else if(g){
       step=lv+1===g.level?'再做 '+(g.need-p.xp)+' 份可晉升 Lv.'+g.level+' · '+money(g.cost):'再做 '+(T.xp[lv]-p.xp)+' 份自動升 Lv.'+(lv+1);
     }else{
       step=course?(course.need>p.xp?'再做 '+(course.need-p.xp)+' 份可專精':'可專精')+' · '+money(course.price):'已完成專精';
     }
     const open=expanded===p.id;
     if(open)step=match?'專長配對 · 速度 +8%':'調到'+c.specialty+'檔可加速 8%';
     const learn=house71()&&market.course(p)?.need<=p.xp;
     actions=btn('inspect',open?'收起':learn?'升技能':course?'專精':'詳情',p.id,false,true).replace('class="alt"',!open&&learn?'class="alt ready71"':'class="alt"').replace('<button ','<button aria-expanded="'+open+'" ')+(open?'':actions);
   }
   return '<article class="mk-member" data-staff="'+c.id+'">'+title+(ctx250()&&active&&expanded!==p.id?'<div class="wage250">技能 · '+market.talent(p.id).name+'</div>':detail)+(active?'<div class="mk-act"><small>'+step+'</small>'+actions+'</div>'+(expanded===p.id?card(p.id,p,true):''):'')+'</article>';
 }
 if(!people.length)return (house71()?'<div class="short72">'+btn('open72','師傅圖鑑 ›','',false,true,'book72')+'</div>':'')+'<div class="mk-first-hire"><p>未有廚師。揀一位有合適專長嘅拍檔，佢會自動煮餐。</p>'+btn('first','去招聘')+'</div>';
 let html='<div class="mk-batch"><div><b>本店可晉升 '+n+' 位</b><small>'+(n?(short?'仲差 '+money(Math.ceil(batch.total-h.cash())):'每位晉升一階'):'做夠份數就可以晉升')+'</small></div>'+btn('batch',n?'一鍵升級<br>'+money(batch.total):'一鍵升級','',!n||short,false,batch.key)+'</div>';
 if(ctx250()&&!n)html='';
 if(house71()&&!ctx250())html+='<div class="short72">'+btn('open72','師傅圖鑑 ›','',false,true,'book72')+'</div>';
 for(const [site,staff] of groups){
   const active=site===current;
   html+='<h3>'+(site<0?'後備':h.branch(site))+' · '+staff.length+' 位'+(active?'當值':site<0?'':'代管')+'</h3>';
   if(!staff.length)html+='<p>本店未有當值廚師，去「招聘」請人或安排後備。</p>';
   html+=staff.sort((a,b)=>T.post(a.post)-T.post(b.post)).map(p=>chef(p,active)).join('');
 }
 if([...groups.keys()].some(i=>i>=0&&i!==current))html+='<p>要晉升其他店嘅廚師，先切換分店。跨店調職請去「分店」。</p>';
 return html;
}
 function card(id,person,inline=false){
   const c=T.cats[id],mine=person?.post===key,spot=person?.post,g=T.next(person),lv=T.level(person),full=!!T.at(key);
   let details='',action='',cost=T.price(id),label='';
   if(person){
     const e=T.effects(spot||key,person);
     label=spot?(h.pool?.()?'優先 ':'')+h.label(spot)+' · '+mkFoodType(spot):'後備 · 免費召回';
     if(mine){
       const pool=h.pool?.(),station=pool?.enabled()&&pool.g.stations.find(x=>x.id===key);
       const pace=p=>station?pool.pace(station,p):h.seconds(key);
       const sec=pace(person).toFixed(1);
       const after=g?.ready&&station&&pool.g.chefRate560?.(person)<1?pace({...person,rank:person.rank+1}).toFixed(1):sec;
       const quote=after!==sec?'晉升約 '+sec+' → '+after:'約 '+sec;
       details='<div class="mk-spec"><span>'+quote+' 秒／份</span><span>品質 +'+e.quality+' 點</span><span>已入職</span></div>';
     }
     const need=g?g.need:person.xp;const perks=['快手備料 · 速度額外 +12%','雙份同煮 · 每 3 輪有機會多煮 1 份，品質再加 7 點','精製 · 品質額外 +10 點','招牌雙拼 · 每 2 輪有機會多煮 1 份，品質再加 12 點'];if(mine&&person.rank)details+='<small class="mk-advance">已學識 '+perks[person.rank-1]+'</small>';
     if(mine&&g){
       const nextLv=g.ready?T.level({...person,rank:person.rank+1}):g.level,short=g.level===lv+1,more=Math.max(0,T.xp[lv]-person.xp);
       details+='<small class="mk-advance">'+(short?'晉升至 Lv.'+nextLv+' · '+perks[person.rank]+promotionPay71(person):'再做 '+more+' 份自動升 Lv.'+(lv+1)+' · 品質 +'+(lv>=10?3:1)+' 點')+'</small>';
     }
     details+='<div class="mk-progress"><span>'+T.stages[person.rank]+(g?' · 晉升進度':' · 滿級')+'</span><span>'+person.xp.toLocaleString()+(g?.ready?' 份 · 已達標':(g?' / '+need.toLocaleString():'')+' 份')+'</span></div><div class="mk-meter"><i data-pct130="'+Math.round(Math.min(100,100*person.xp/Math.max(1,need)))+'"></i></div>';
     if(mine){
       if(house71())details=school71(person)+details;
       action=btn('rest','轉後備',id,false,true);
       if(!g){
         const course=T.certification(person);
         const path=person.focus==='taste'?'調味':'快手';
         if(person.craft)details+='<small class="mk-advance">'+path+'專精 '+person.craft+' / 3</small>';
         if(course){
           const lock=person.xp<course.need||h.cash()<course.price;
           details+='<small class="mk-advance">專精 '+(course.stage+1)+' · 累計 '+course.need+' 份 · '+money(course.price)+(person.focus?'':' · 選定後固定路線')+'</small>';
           if(!person.focus||person.focus==='taste')action+=btn('taste','調味 · 品質 +5',id,lock,false,course.stage);
           if(!person.focus||person.focus==='pace')action+=btn('pace','快手 · 基本速度 +10%',id,lock,false,course.stage);
         }
       }
       if(g)action+=btn('up',(g.ready?'升至 Lv.'+T.level({...person,rank:person.rank+1}):'Lv.'+g.level+' 晉升')+' · '+money(g.cost),id,!g.ready||h.cash()<g.cost,false,person.rank);
       if(g&&g.ready&&h.cash()<g.cost)details+='<small>仲差 '+money(g.cost-h.cash())+'，經驗會繼續累積</small>';
     }else{
       let name=full?T.cats[T.at(key).id].name:'';
       action='<small>調更免費</small>'+btn('move',full?(spot?'同'+name+'互換':'接替'+name):h.pool?.()&&!spot&&!h.pool().room()?'當值已滿':h.pool?.()?'優先呢檔':'調入此檔',id,!!(!full&&!spot&&h.pool?.()&&!h.pool().room()),false,spot||'-');
     }
   }else{
     const pool=h.pool?.(),bench=pool&&(!pool.room()||T.posts.every(k=>!h.open(k)||T.at(k)));
     label=c.mood+' · 首聘買斷';
     action=bench?'<small>只入後備 · '+money(cost)+'</small>'+btn('bench','聘作後備',id,h.cash()<cost,false,cost):'<small>'+(!full?'入職費 '+money(cost):'先安排現任轉後備')+'</small>'+btn('hire',full?'已有廚師':h.cash()<cost?'尚欠 '+money(cost-h.cash()):'聘請 '+c.name,id,full||h.cash()<cost,false,cost);
   }
   if(inline)return '<div class="mk-details">'+details+'<div class="mk-act">'+action+'</div></div>';
   return '<article class="'+(mine?'here':'')+'"><div class="mk-who">'+avatar(c)+'<div><div class="mk-name">'+rankTag(id)+'<b>'+c.name+(person?' Lv.'+lv:'')+'</b>'+badge(c)+'</div><span>'+label+'</span></div></div><div class="mk-skill">'+(house71()?talentText(id):c.ability)+'</div>'+(house71()&&!person?'<div class="where71">'+gradeNote(id)+(!T.data().people.some(p=>T.cats[p.id].skill===c.skill)?' · <b>新手藝</b>':'')+'</div>':'')+details+'<div class="mk-act">'+action+'</div></article>'
 }
 function paint(reset=false){
   if(d.hidden)return; if(!h.open(key)){key='milktea';tab='roster'}
   const b=T.data(),ids=T.roll(),people=b.people.filter(p=>!p.post||p.site===h.site()),cur=T.at(key),cash=h.cash(),left=Math.ceil((b.until-Date.now())/1000);
   const wage=h.total(),debt=h.debt(),pool=h.pool?.(),shift=pool?.desk();
   el('.mk-position label').textContent=pool?'優先餐品':'安排到';
   const a250=pool&&ctx250();d.dataset.simple250=a250?'yes':'no';
   h.banner(a250?'員工':'廚師管理',(a250?.paused?'暫停營業':h.branch(h.site()))+' · 首聘只付一次',money(cash));
   const options=T.posts.filter(k=>h.open(k)).map(k=>'<option value="'+k+'">'+h.label(k)+' · '+mkFoodType(k)+' · '+(T.at(k)?T.cats[T.at(k).id].name:pool?'全隊支援':'待聘')+'</option>').join('');
   if(post._options!==options){post.innerHTML=options;post._options=options}
   post.value=key;
   const free=T.cats.length-b.people.length,items=people.slice().sort((a,b)=>(b.post===key)-(a.post===key)||(!b.post)-(!a.post));
   // A successful hire used to return new owners to a hidden assignments tab.
   if(tab==='roster'&&h.canAssign110?.()===false)tab='list';
   d.dataset.tab=tab;
   const menu=a250?['list','market','roster'].map((op,i)=>'<button data-op="'+op+'" aria-pressed="'+(tab===op)+'">'+['當值','請人','調更'][i]+'</button>').join(''):'<button data-op="list" aria-pressed="'+(tab==='list')+'">廚師名單</button><button data-op="market"  aria-pressed="'+(tab==='market')+'">招聘</button><button data-op="roster" aria-pressed="'+(tab==='roster')+'">調配同專精</button>';
   if(nav._last!==menu){nav.innerHTML=menu;nav._last=menu}
   let body='';
   if(a250&&tab==='market')body=recruit250(a250,pool,b,ids,free);
   else if(a250&&tab==='list')body=team250(a250,pool,b.people);
   else if(tab==='list')body=roster(b.people);else if(tab==='market'){
     body='<div class="mk-caption"><span>下輪 <time></time> · 券 '+b.tickets+'</span>'+btn('reroll','換一批 · 1 券','',!b.tickets||free<=3,true)+'</div>';
     if(house71())body+=odds71();
     if(T.openingLeft())body+='<p>開店招聘 · 仲有 '+T.openingLeft()+' 個名額，每位入職費最多 $1,200。</p>';

     if(cur&&!pool)body+='<p>呢個餐品已有廚師，可以揀空位，或者去「調配同專精」換人。</p>';
     body+=ids.map(id=>card(id,null)).join('')||'<p>所有貓咪都已經加入團隊！</p>';
     body+='<p>專長配對可加快製作 8%。每做滿 100 份送 1 張刷新券，開分店送 2 張。入職費按已聘人數計。</p>';
   }else{
     body+=items.map(p=>card(p.id,p)).join('')||'<p>未有廚師，去「招聘」揀第一位廚師。</p>';
     body+=pool?'<p>當值廚師全店走位。揀優先餐品再互換，或安排後備接替。後備免費召回。</p>':'<p>先揀上面嘅餐品，再調入廚師。互換保留等級同經驗，後備免費召回。</p>';
   }
   if(a250&&tab==='roster')body+='<div class="short72">'+btn('open72','師傅圖鑑 ›','',false,true,'book72')+'</div>';
   if(pool&&(!a250||tab==='roster'))body='<div class="roster70"><b>全店共用 · 廚師 '+shift.count+' / '+shift.cap+'</b><br>'+(shift.room?'優先餐品冇單，會自動幫其他檔。':'更位已滿 · '+shift.next+'。後備免費召回。')+'</div>'+body;
   if(signature!==body){
     const offset=list.scrollTop,focus=document.activeElement,sel=focus?.dataset?.op;
     list.innerHTML=body;signature=body;
     const odds=list.querySelector('.odds71');
     if(odds)odds.ontoggle=()=>{if(odds.isConnected)oddsOpen=odds.open};
     if(sel&&focus.dataset.cat!==undefined)list.querySelector('[data-op="'+sel+'"][data-cat="'+focus.dataset.cat+'"]')?.focus({preventScroll:true});
     list.scrollTop=reset?0:offset;
   }
   if(reset)list.scrollTop=0;
   if(el('time'))el('time').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
   foot.textContent=Date.now()<until?note:a250&&tab!=='roster'?(tab==='list'?'撳「請人」加人手，撳「調更」換餐品。':'確認先扣入職費，後備免費召回。'):tab==='list'?(house71()?'詳情可升技能 · 星級固定 · 專長配對快 8%':'專長配對有 8% 速度加成。專精要自己揀。'):(tab==='market'?'每 5 分鐘換人 · 專長配對快 8%':'同款同價先合煮，每批有上限');
 }
 function leave(silent=false){
   if(d.hidden)return;
   clearInterval(timer);d.hidden=true;h.panel.classList.remove('mk-crew');
   if(!silent)d.dispatchEvent(new Event('close'));
 }
 function refresh(){
   if(!entering&&!d.hidden)return;
   if(!entering){key='milktea';tab='list';expanded=null;notice250='';pick250=''}
   entering=false;d.hidden=false;h.panel.classList.add('mk-crew');
   paint(true);
   if(expanded!=null){
     const row=list.querySelector('[data-staff="'+expanded+'"]');
     if(row)list.scrollTop+=row.getBoundingClientRect().top-list.getBoundingClientRect().top-5;
   }
   clearInterval(timer);timer=setInterval(paint,950);
 }
 function show(k,view){
   key=k&&h.open(k)?k:T.posts.find(x=>h.open(x)&&!T.at(x))||'milktea';
   tab=view||(k&&T.at(key)?'list':k&&T.data().people.some(p=>!p.post)?'roster':'market');
   notice250='';candidate250=null;pick250='';
   if(ctx250()&&tab==='market'&&k&&h.open(k)&&!T.at(k)&&h.pool().room())pick250='chef';
   if(ctx250()&&(tab==='floor250'||tab==='chef250')){
    pick250=tab==='floor250'?'floor':'chef';tab='market'
   }
   expanded=k&&tab==='list'?T.at(key)?.id??null:null;
   until=0;entering=true;h.enter();
 }
 post.onchange=()=>{key=post.value;until=0;paint(true)};
 d.addEventListener('click',e=>{
   const b=e.target.closest('[data-op]');if(!b||b.disabled)return;
   const a=b.dataset.op,id=Number(b.dataset.cat),quote=b.dataset.quote,c=T.cats[id],p=T.person(id);

   if(ctx250()){
     if(!d.contains(b))return;
     if(a==='swap310'){
      if(!h.swap310())return tell('請在完成所有訂單後轉職');
      notice250='轉職完成 · 免入職費';tab='list';paint(true);return
     }
     if(a==='later310'){h.defer310();return}
     if(['list','market','first','roster'].includes(a)){notice250='';pick250='';candidate250=null}
     if(['chef250','bench250','floorPick250','next250'].includes(a)){
      if(a==='next250')candidate250=id;else pick250=a==='chef250'?'chef':a==='bench250'?'reserve':'floor';
      tab='market';expanded=null;until=0;paint(true);return
     }
     if(a==='floor250'||a==='call250'){
      if(a==='floor250'?h.floor250(+quote):h.call250()){
       notice250='樓面開工喇！負責'+ctx250().tasks+'。';tab='list';expanded=null;until=0
      }else tell('名額或現金有變，請再確認。');
      paint(true);return
     }
   }
   if(a==='open72'&&house71()){leave(true);h.sheet72(quote);return}
   if(a==='batch'){
     const result=T.promoteAll(quote);
     if(result){
       h.after(result.staff[0].post,result.staff[0].id,'promote',result.staff.length);
       tell('已晉升 '+result.staff.length+' 位廚師，共扣 '+money(result.total));
     }else tell('人選或現金有變，未扣費。');
     paint(true);return
   }
   if(a==='inspect'&&p?.post&&p.site===h.site()){
     const before=b.closest('article').getBoundingClientRect().top;
     key=p.post;expanded=expanded===id?null:id;paint();
     const row=list.querySelector('[data-staff="'+id+'"]');
     if(row){
       const clip=list.getBoundingClientRect(),r=row.getBoundingClientRect();
       const shift=expanded==null?r.top-before:r.top-Math.max(clip.top+3,Math.min(before,clip.bottom-r.height-4));
       list.scrollTop+=shift;
     }
     return
   }
   if(a==='first'){tab='market';until=0;paint(true);return}
   if(a==='list'||a==='market'||a==='roster'){
     if(a==='market'&&T.at(key))key=T.posts.find(x=>h.open(x)&&!T.at(x))||key;
     tab=a;expanded=null;until=0;paint(true);return
   }
   let valid=false,msg='',round=b.dataset.round71!=null?+b.dataset.round71:null;
   if(a==='learn71'&&house71()&&p?.post===key&&market.study(id,+quote)){
     const t=market.talent(id);h.after(key,id,'learn71');tell(c.name+' · '+t.name+' 升到 Lv.'+t.level);paint();return
   }
   if(a==='reroll'){valid=T.reroll();msg='新一批應徵者到咗'}
   if(a==='bench'){valid=T.hire(key,id,+quote,true,round);msg=c.name+' 已入後備，可免費召回'}
   if(a==='hire'){valid=T.hire(key,id,+quote,false,round);msg=c.name+' 開工喇！'}
   if(a==='advance'&&p?.post&&p.site===h.site()){valid=T.promote(id,+quote);if(valid){h.after(p.post,id,'promote');tell(c.name+' 晉升到 Lv.'+T.level(p));paint();return}}
   if((a==='taste'||a==='pace')&&p?.post===key){valid=T.train(id,a,+quote);msg=c.name+' 完成專精訓練'}if(a==='up'&&p?.post===key){valid=T.promote(id,+quote);msg=c.name+' 晉升到 Lv.'+T.level(p)}
   if(a==='move'&&p&&(p.post||'-')===quote){valid=T.move(id,key);msg=c.name+(h.pool?.()?' 優先處理':' 調到')+h.label(key)}
   if(a==='rest'&&p?.post===key){valid=T.move(id,null);msg=c.name+' 已轉後備'}
   const stay=tab==='list'&&expanded===id;
   if(valid){
     if(stay){if(a==='rest')expanded=null}
     else if(ctx250()&&(a==='hire'||a==='bench')){
       tab='list';expanded=null;notice250=c.name+(a==='hire'?' 開工喇！有單會自動轉檔煮。':' 已加入後備，去「調更」安排上班。')
     }else if(a!=='reroll')tab='roster';
     h.after(key,id,a==='up'?'promote':a);
     if(a==='hire'&&h.site()>0){
       const vacant=T.posts.find(x=>h.open(x)&&!T.at(x));
       if(vacant){key=vacant;tab='market';msg+=' 下一檔 · '+h.label(key)}
     }
     tell(msg)
   }else tell('名單或現金有變，未扣費，請再揀。');
   paint(!stay)
 });
 return {show,refresh,leave}
}
