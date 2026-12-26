// Run the real shift and pointer handlers with the existing deterministic clock,
// DOM and renderer substitutes. No imported progress, cash, XP or stage skips.
module.exports=({D,F,ok,W,H,R,tick,wait,cash,key,node,clock,advance,ptr210,seat210,wipe210,playCup,deliver210,restore,fit200,state})=>{
 // Tray stops can synchronize three guest payments. Audit each actual
 // customer and line item, including across the larger tutorial time steps.
 const paid430=new Set(),ledger430=[];
 globalThis.audit430=(guest,at,amount)=>{
  ok(Number.isFinite(amount));ok(!paid430.has(guest),'duplicate bill');
  paid430.add(guest);
  if(guest.short220)return;
  ok.equal(guest.servedCount,guest.items.length);
  ok.deepEqual(guest.items.map(s=>s.idx).sort(),guest.billItems.map(x=>x.idx).sort());
  ledger430.push([at,guest.items.length,amount])
 };
 const guided=!!process.env.GUIDE410;
 const chef=process.env.ROLE==='chef',n=()=>W.lesson.tables310,c=()=>W.lesson.course330;
 const f=D('guide330'),trace=[],gates=[],armed=!!process.env.RELOAD;
 const dlg=node('lesson330');dlg.showModal=()=>dlg.open=true;dlg.close=()=>dlg.open=false;
 fit200();ok(c());ok.equal(cash(),500);ok.equal(n(),0);ok.equal(D('cn.length'),3);
 const list=()=>[...globalThis.testRail330.values()].filter(x=>x.row330&&globalThis.testRows330.has(x.row330.id));
 const go=state=>{ok(f.step(state),[state,f.page,f.state]);};
 const checkGate=g=>{
  gates.push(g);ok(dlg.open);ok.equal(D('gate330()'),g);
  const prev=[cash(),n(),D('nn'),W.door.length];tick(50);ok.deepEqual([cash(),n(),D('nn'),W.door.length],prev);
  ok(!F.add(0));ok(!f.step('bogus'));
  if(g==='staff'){
   ok.match(node('body330').innerHTML,/chef[\s\S]*floor/);
   ok.match(node('body330').innerHTML,/data-employee="c2"[\s\S]*白雪[\s\S]*data-employee="w0"[\s\S]*麥芽/);
   D('team3.data().until=Date.now()-1');ok.equal(f.candidate().id,2,'fixed trainee on a refreshed recruitment board');
  }
  if(g==='finish')ok.match(node('body330').innerHTML,/180/);
  if(process.env.OLD552&&armed&&!D('trial110')){
   const data={pick:1,seen:3,skipped:1,last:3,quiet:true};
   c().album420=data;ok(W.save());restore();ok.deepEqual(c().album420,data);
   ok(!node('book312').open);ok(!node('brief400').open)
  }
  if(armed&&!D('trial110')){restore();ok.equal(f.page,g);ok.equal(n(),prev[1])}
  if(g==='bun'){
   ok.equal(R[0].sold,3);ok.equal(n(),3);ok(!R[2].unlocked);ok.equal(f.state,'open');ok(!D('hire220()'));
   ok(!f.step('open'));ok.match(node('body330').innerHTML,/menu370/);go('unlock');ok(!f.step('unlock'));ok(R[2].unlocked);ok.equal(cash(),prev[0]);
  }
  if(g==='staff'){
   ok.equal(n(),4);ok(c().made);ok.equal(R[2].sold,1);ok.equal(D('crew70.limits().total'),1);ok(!f.step('hire'));
   go(chef?'floor':'chef');go('back');go(chef?'chef':'floor');go('hire');ok.equal(cash(),prev[0],'first hire sponsored');
   ok.equal(D('wr()'),chef?0:1);ok.equal(D('crew70.team().length'),chef?1:0);
   ok(!f.step('hire'));ok(!D('hire220()'));ok(cash()>=0);
  }
  if(g==='layout'){
   ok.equal(n(),6);go('open');ok.match(node('ml-cash').textContent,/^\$[0-9]/);ok(!f.step('save'));D('mkEditor.freeTable()');ok(!f.step('save'));
   const map=node('ml-map');
   map.createSVGPoint=()=>({matrixTransform(){return this}});
   const pt={...ptr210(210,120),target:{closest:()=>null}};
   map.onpointerdown(pt);map.onpointerup(pt);ok(!node('ml-apply').disabled);node('ml-apply').onclick();
   ok.equal(D('cn.length'),4);ok.equal(cash(),prev[0]);
   ok.equal(D('mkLimit462()'),4);ok.equal(D('mkEdge()'),4);
   ok.match(D('mkFull462()'),/Lv.7/);ok.equal(D('mkBlock77(pn)'),'');
  }
  if(g==='finish'){ok.equal(n(),6);go('finish');ok(c().done);
   ok.equal(cash(),prev[0]+180);ok(!f.step('finish'));ok.equal(cash(),prev[0]+180);
   ok(document.body.classList.contains('layout350'));ok.equal(D("stallLevel200(re[3])"),5);ok.equal(D("school110.allow(stallLevel200(re[3]))"),D("school110.level()>=5"));
   ok.equal(R[3].openCost,320);
   const saved=D('vt'),frozen=[D('nn'),cash()];
   D("vt='stations'");node('upgradePanel').classList.add('show');ok(D('holdStaff250()'));
   tick(15);ok.deepEqual([D('nn'),cash()],frozen);
   node('upgradePanel').classList.remove('show');D('vt='+JSON.stringify(saved));
   const help=node('notes370');help.open=false;help.showModal=()=>help.open=true;
   node('guide370').onclick();ok(help.open);ok.match(node('tips370').innerHTML,/65/);
   tick(15);ok.deepEqual([D('nn'),cash()],frozen);help.open=false
  }
  if(g!=='layout'){ok(!f.page);ok(!dlg.open)}tick(3)
 };
 const press=b=>{
  const e=ptr210(145,747);b.onpointerdown(e);b.onpointerup(e);b.onclick({detail:1});tick(2)
 };
 const bun=()=>{
  const b=node('board220'),game=D('cook220');b.getBoundingClientRect=()=>({left:0,top:0,width:400,height:320});
  const drag=(...pts)=>{b.onpointerdown(ptr210(...pts[0]));for(const v of pts.slice(1)){advance(137);b.onpointermove(ptr210(...v))}b.onpointerup(ptr210(...pts.at(-1)))};
  if(n()===3)ok(!node('quit220').hidden,'return remains visible during first bun');ok(game.active);drag([124,177],[251,174],[137,180],[248,174]);
  if(process.env.FIFTY&&n()===3){advance(30500);ok(node('step220').textContent.includes('不限時'))}
  drag([228,163],[325-game.test,159]);drag([98,265],[216,168]);ok(!game.active);ok(c().made)
 };
 // Temporary unstarted tickets, removed before the clock moves again.
 let stressed=false;
 const stress=b=>{
  const j=b.row330.j,jobs=D('In'),extra=R.slice(1).concat(R[0],R[0],R[0]).map((station,i)=>({...j,station,snap:undefined,placed:j.placed+1+i}));
  const cancel=ptr210(96,515);
  b.onpointerdown(cancel);b.onpointercancel(cancel);ok(!F.job);
  b.onpointerdown(cancel);b.onpointermove({...cancel,clientX:166});b.onpointerup(cancel);ok(!F.job);
  const limit=1,more=node('more330'),book=node('orders400');
  book.showModal=()=>book.open=true;book.close=()=>book.open=false;
  j.cust.items.push(...extra.map(x=>x.station));jobs.push(...extra);
  more.onclick();ok(book.open);book.close();
  const ids=[...node('book400').innerHTML.matchAll(/data-row400="(\d+)"/g)].map(m=>+m[1]);
  ok.equal(ids.length,14);ok.equal(new Set(ids).size,14);
  ok.equal(testCollect400().find(r=>!r.id).count,4);
  const party={...j.cust,items:[extra[9].station],table:{...j.table},clock220:{left:6}},all=D('Xs');
  party.table.customer=party;all.push(party);
  extra[9].cust=party;extra[9].table=party.table;
  const first=testCollect400()[0];
  ok.equal(first.id,extra[9].station.idx,'urgent first');ok.equal(first.left,6);
  all.pop();extra[9].cust=j.cust;extra[9].table=j.table;
  console.log('PASS urgent priority');
  jobs.splice(-extra.length);j.cust.items.splice(-extra.length);
  ok.equal(testRows330.size,1);ok.equal(testRows330.get(0).j,j);
  stressed=true;console.log('PASS 14 recipes, 4 milk teas, cancellation, width',innerWidth,'max',limit)
 };
 const hub=node('hub390'),book=node('orders400'),brief=node('brief400');
 const hubClick=k=>hub.onclick({target:{closest:()=>({dataset:{hub:k}})}});
 const frozen=()=>{
  const snapshot=()=>[cash(),n(),D('nn'),...W.door.map(e=>e.ttl)];
  const before=snapshot();tick(3);ok.deepEqual(snapshot(),before,'reading freezes customers and wages')
 };
 let hireAt=null,orders=0;
 const prompts520=[];

 function respond(){
  // v0.61 success ledger. A coupon now waits until the player chooses to open it.
  if(!hub.open&&Number.isInteger(c().ops610)&&c().seen400?.offer552&&D('voucher390(course330())')&&hireAt==null){
   ok(!hub.open);D("open390('recruit')");ok(hub.open);
  }
  if(brief.open){
   frozen();
   const body=node('body400');
   ok.match(body.innerHTML,/data-next400="0"/);
   console.log('guide',n(),body.innerHTML.match(/<h2[^>]*>([^<]+)/)?.[1]);
   const at=D('nn'),last=prompts520.at(-1),skill=body.innerHTML.includes('data-next400="3"')&&D('school110.level()')>=10;
   if(c().used390&&last){ok(at-last[0]>=39.99,'tutorial pacing');ok(n()-last[1]>=3,'no stacked pauses')}
   prompts520.push([at,n()]);
   const choice=skill?(process.env.CHOICE520||'0'):'0',points=skill?D('crew70.free100()'):null;
   body.onclick({target:{closest:()=>({dataset:{next400:choice}})}});
   if(skill){ok(c().seen400.path);ok.equal(D('crew70.free100()'),points-(choice==='3'?0:5));console.log('skill520',choice,points,D('crew70.free100()'))}
   return true
  }
  if(hub.open){
   frozen();
   if(hub.dataset.lesson400==='hire'||Number.isInteger(c().ops610)&&D('voucher390(course330())')){
    // A resized WebGL buffer must repaint even when the simulation is paused.
    const timeBefore=D('nn');
    D('zl()');ok(D('redraw410'));D('Z0()');ok(!D('redraw410'));ok.equal(D('nn'),timeBefore);
    D('lost410=true;redraw410=true');D('Z0()');ok(D('redraw410'));ok.equal(D('nn'),timeBefore);
    D('lost410=false');D('Z0()');ok(!D('redraw410'));ok.equal(D('nn'),timeBefore);
    ok.equal(hireAt,null,'must not replay the free hire');
    if(!D('trial110'))ok(W.save(),'rush queue must be valid for saving');
    ok.equal(D('crew70.team().length'),chef?1:0);
    ok.equal(D('wr()'),chef?0:1);
    ok.match(node('inside390').innerHTML,/data-hub="use"/);
    hubClick('close');ok(!hub.open,'can postpone');D("open390('recruit')");ok(hub.open);ok.match(node('inside390').innerHTML,/data-hub="use"/);
    const bal=cash();hireAt=n();hubClick('use');
    ok(c().used390,'sponsored second hire must succeed');
    ok(!brief.open&&!hub.open&&c().seen400.team,'hire confirmation must not interrupt service');
    ok.equal(D('crew70.team()[0].id'),2);
    if(D('typeof staff420')==='function'){
     ok.equal(D('$e[0].char.staff420.index'),0);ok.equal(D('chefModels3.get(2).staff420.index'),6)
    }
    ok.equal(cash(),bal);ok.equal(D('wr()'),1);ok.equal(D('crew70.team().length'),1);
    console.log('second hire',hireAt,'first role',chef?'chef':'floor','remaining queue',W.door.length);
   }else hubClick('close');
   return true
  }
  if(book.open){
   frozen();orders++;
   const ticket=node('book400').innerHTML.match(/data-do540="(tray|make|zoom)" data-id540="(\d+)"/);
   ok(ticket,'list must include an actionable dish');
   book.onclick({target:{closest:sel=>sel==='button'?{dataset:{do540:ticket[1],id540:ticket[2]}}:null}});
   ok(!book.open);return true
  }
  if(node('upgradePanel').classList.contains('show')){node('upClose').onclick();return true}
  return false
 }
 let prev=0,early=0,high=0,took=false,timed=false;
 const market=!!process.env.MARKET360;
 const goal=process.env.MATES500?75:market?65:process.env.FIFTY?50:15;
 let opened500=0,opened510=0;
 // STREET510 + MARKET360 + MATES500 exercises fresh paid progress using the existing tutorial.
 const checkStreet=!!process.env.STREET510;

 let batches=0,menu=0,rest=0,maxRest=0;

 for(let z=0;z<12000&&(!c().done||prev<goal);z++){
  if(n()<goal)tick(2);
  if(Number.isInteger(c().ops610)&&!c().done){
   const tip=node('hint330').textContent||'';
   if(n()>0){
    ok(c().ops610&1,'seated once');ok(c().ops610&2,'ordered once');
    ok(c().ops610&8,'delivered once');ok(c().ops610&16,'paid once');
    ok.doesNotMatch(tip,/撳「收錢」|按住門口客人|拖到空枱|拖到有座位|撳客人上面|由出餐枱拖/);
    if(c().ops610&32){ok(node('demo290').hidden,'no repeat gesture');ok.doesNotMatch(tip,/抹布/)}
   }
   if(n()>1)ok.equal(c().ops610,127,'all six actions plus boost complete');
  }
  if(process.env.MATES500){
   const lv=D('school110.level()'),go=D('live490()');
   if(!go)ok(!D('mates500.roster().length'));
   if(lv<12||!c().done)ok(!go);
   if(checkStreet&&!go)ok(!D('street510.open()'));
   if(checkStreet&&go&&!opened510&&D('street510.open()')){
    const a=D('street510'),b=D('streetView510');
    ok(D('re.filter(x=>x.unlocked).length')>=4);
    ok.equal(a.summary().i,-1);b.reset();ok(b.panel().includes('掛上招牌'));
    const money=cash();ok(b.action('use').includes('已掛牌'));ok.equal(a.summary().i,0);
    ok.equal(a.summary().sold,0);ok.equal(money,cash());opened510=n();
    console.log('opened510',n(),lv,D('nn'))
   }
   if(go&&!opened500){opened500=n();ok(lv>=12);ok(D('mateView500.action("recommend")'));ok(D('mates500.selected()?.active'))}
  }
  if(!guided&&process.env.VOUCHER390&&n()===10&&!c().used390){
   const hub=node('hub390');hub.showModal=()=>hub.open=true;hub.close=()=>hub.open=false;
   const hit=k=>hub.onclick({target:{closest:()=>({dataset:{hub:k}})}});
   const before=cash();ok(R[2].unlocked);R[2].unlocked=false;D('rankPaint350()');ok(R[2].unlocked);ok.equal(cash(),before);D("open390('recruit')");
   ok(node('inside390').innerHTML.includes('data-hub="use"'));
   hit('use');ok(c().used390);ok.equal(cash(),before);
   ok.equal(D('wr()'),1);ok.equal(D('crew70.team().length'),1);
   hit('tasks');ok(node('inside390').innerHTML.includes('data-hub="tasks:daily"'));
   hit('road');ok(node('inside390').innerHTML.includes('Lv.12'));hit('close');
   console.log('Voucher redeemed',cash());
  }
  if(!guided&&process.env.VOUCHER390&&n()===12&&!c().goals390.daily.gotcount){
   const hub=node('hub390'),hit=k=>hub.onclick({target:{closest:()=>({dataset:{hub:k}})}});
   const before=cash();D("open390('tasks')");hit('take:count');hit('take:count');
   ok.equal(cash(),before+45);hit('close')
  }
  if(c().done){
   const rounds=Math.floor((n()-6)/4),card=D('card360(mkWorld.lesson.course330)');
   ok.equal(card.paid,(n()-6)%4);
   ok.equal(card.base,rounds<3?65:30);
   ok.equal(c().turn360||0,rounds);ok(card.hits>=0&&card.hits<=D('goal360(card360(mkWorld.lesson.course330))[1]'));
   ok.equal(new Set(card.dishes).size,card.dishes.length);
   if(market){
    const near=D("dayView67().rest&&!mkWorld.door.length&&!Xs.some(g=>g.state!=='leave')&&!In.length&&!cn.some(t=>t.state==='dirty')");
    rest=near?rest+.2:0;maxRest=Math.max(maxRest,rest);
    if(menu<2){
     const i=[3,4][menu],cost=R[i].openCost;
     if(cash()>cost+50&&D('school110.allow(stallLevel200(re['+i+']))')){
      const bal=cash();ok(D("Js('evo:"+i+"')"));ok.equal(cash(),bal-cost);
      console.log('purchase',i,n(),cash());menu++;
     }
    }
   }
  }
  if(!n()){ok(!node('rank350').hidden);ok.match(node('lv350').textContent,/Lv\.1$/);ok.match(node('count330').textContent,/1\/6/);ok.match(node('aim370').textContent,/0\/3/)}
  if(n()===4&&!node('wait350').hidden&&D('timed220()'))timed=true;
  if(n()!==prev){const delta=n()-prev;ok(n()===ledger430.length&&(delta===1||delta<=3&&D('!pay220()&&wr()>0')&&n()>=9),'unexpected receipt count '+delta);if(delta>1)console.log('distinct bills',ledger430.slice(prev));prev=n();trace.push([prev,delta,clock(),Math.round(cash()),D('crew70.sold()')]);console.log('paid',trace.at(-1));ok(Number.isFinite(cash()))}
  if(guided&&respond())continue;
  if(process.env.GROW470&&D('school110.allow(7)&&!He')&&!F.job&&!f.page&&!H.brewing()&&!D('cook220.active')){
   const prev=cash();
   ok.equal(D('school110.level()'),7);ok(W.fund().ready);
   D('mkEditor.open()');node('ml-grow462').onclick();
   const chain=node('mk-chain');ok(chain.open);
   chain.onclick({target:{closest:()=>({dataset:{mk:'pay:expand:0'}})}});
   ok(!chain.open);ok.equal(D('He'),1);ok.equal(cash(),prev-800);
   D('mkEditor.open()');node('ml-add-wood').onclick();node('ml-add-wood').onclick();
   ok(!node('ml-apply').disabled,node('ml-status').textContent);
   node('ml-apply').onclick();ok.equal(D('cn.length'),6);ok.equal(cash(),prev-1040);
   console.log('EXPAND',n(),prev,cash());continue
  }
  if(f.page){checkGate(f.page);continue}
  if(H.brewing()&&!D('cook220.active')){playCup();continue}
  if(D('cook220.active')){bun();continue}
  const buttons=node('kitchen330').hidden||node('line330').hidden&&node('pass350').hidden?[]:list();
  high=Math.max(buttons.length,high);
  if(F.job){
   if(F.job.step==='cook'){
    if(n()===1&&early===0){tick(70);if(F.job){ok.equal(F.job.j.snap.progress,.85);press(buttons.find(x=>x.row330.kind==='boost'))}early++;continue}
    const b=buttons.find(x=>x.row330.kind==='boost');ok(b,'missing boost');press(b);
   }
   continue
  }
  const spot=node(n()===0?'cue180':'call200'),job=spot.job;
  if([...testScene210.wipes.values()].some(t=>!t.hidden)){wipe210();continue}
  if(chef&&process.env.TAKE&&!took&&n()===4){
   const ticket=buttons.find(b=>b.row330.kind==='staff'&&!b.pair350.play.hidden);
   if(ticket){
    ok(!ticket.hidden&&ticket.dataset.mode330==='staff');
    ok.match(ticket.pair350.play.innerHTML,/小遊戲/);
    ok.match(node('hint330').textContent,/廚師煮緊.+長按接手/);
    press(ticket.pair350.play);
    ok(F.job?.hand180||H.brewing()||D('cook220.active'),'cannot take over '+ticket.row330.id);
    console.log('takeover',ticket.row330.id);took=true;continue
   }
  }
  if(buttons.length){
   const b=buttons.find(x=>x.row330.kind==='send'||x.row330.kind==='cook')||buttons[0],kind=b.row330.kind;
   if(kind==='cook'&&!chef&&n()>=4&&n()<=5)ok(!node('hint330').textContent.includes('再拖餐'));
   if(kind==='send'){
    b.style.left='170px';b.style.top='490px';
    if(process.env.TAP&&n()===0){
     testLabels();const p=ptr210(170,490);b.onpointerdown(p);b.onpointerup({...p,type:'pointerup'});tick(2);
     ok(!handUI.active());ok(!F.job);deliver210(b,true);ok(!F.job)
    }
    deliver210(b);
    continue
   }
   if(kind==='cook'){
    if(n()<4){
     ok.equal(b.pair350.play.hidden,n()===1,'only the second tea locks the game');
     if(n()===1&&process.env.BOOST380)ok.equal(node('hint330').textContent,'輕撳設備開煮，再連撳加速。按實唔計');
     ok.equal(b.hidden,n()!==1,'only the second tea is quick');
     if(!b.hidden)ok.match(b.querySelector('b').textContent,/快煮/);
     if(!b.pair350.play.hidden)ok.match(b.pair350.play.innerHTML,n()===0?/沖奶茶|冲奶茶/:n()===2?/按住沖茶|按住冲茶/:/小遊戲|小游戏/);
     if(n()===0)ok.match(node('hint330').textContent,/沖奶茶|冲奶茶/);
    }
    if(n()===2&&!stressed&&process.env.STRESS)stress(b);
    if(n()===3){ok(!F.add(2));ok.equal(b.row330.id,2)}
    if(n()===2){
     const play=b.pair350.play,pt={...ptr210(135,540),timeStamp:clock()};
     play.onpointerdown(pt);advance(460);play.onpointerup({...pt,timeStamp:clock()});
     ok(c().held400,'third drink teaches a deliberate hold')
    }else if(n()===0||n()===3){ok(!b.pair350.play.hidden);press(b.pair350.play)}
    else {
     ok(!b.hidden);
     const count=b.row330.count;
     if(n()===1&&process.env.BOOST380){
      const j=b.row330.j,pt=ptr210(267,512);
      if(process.env.BOOST380==='hold'){
       b.onpointerdown(pt);tick(12);
       ok.match(b.querySelector('small').textContent,/按實唔計/);
       b.onpointerup(pt);ok(!F.job,'long press must not start cooking');
       press(b);tick(6);
       ok.equal(b.row330.kind,'boost');ok.equal(j.snap.tapCount,0);
       const z=j.snap,start=z.progress;
       tick(6);const idle=z.progress-start,first=z.progress;
       b.onpointerdown(pt);tick(6);b.onpointerup(pt);
       ok(idle>0&&Math.abs(z.progress-first-idle)<1e-6,'hold must match idle cooking');
       console.log('natural vs held',idle,z.progress-first);
       b.onpointerdown(pt);b.onpointercancel(pt);ok.equal(z.tapCount,0);
       ok.doesNotMatch(b.querySelector('small').textContent,/長按|长按/);
      }else{
       press(b);tick(1);
       ok.equal(b.row330.kind,'boost');ok.equal(b.row330.j,j);
       ok(b.pair350.play.hidden);ok(!b.hidden);
       for(let i=0;i<3&&F.job;i++)press(b);
      }
      const hits=j.snap.tapCount;
      ok.equal(hits,process.env.BOOST380==='hold'?0:3,'one boost per physical press');
      ok(!H.brewing()&&!D('cook220.active'));
      tick(4);ok.equal(j.snap.tapCount,hits,'release must stop repeating');
      console.log('BOOST380',process.env.BOOST380,hits,j.snap.progress);
     }else press(b);
     if(count>=2&&F.job?.k===2){
      ok(F.job.jobs.length>=2);ok(F.job.jobs.every(x=>x.station===F.job.j.station));
      batches++
     }
    }
    continue
   }
  }
  if(!spot.hidden){
   const code=n()===0?key():spot.dataset.task;
   if(code==='lead'){seat210();continue}
   if(['1','4'].includes(code)){if(n()===0)spot.onclick({detail:0});else press(spot);continue}
  }
 }
 if(!c().done){state();console.log('STUCK',n(),f.page,c(),D('gate330()'),node('hint330').textContent,list().map(b=>b.row330.kind))}
 if(guided){
  ok(c().held400&&c().used390&&c().seen400?.team,'completed handcraft and hiring lessons');
  ok(hireAt>=8&&hireAt<=10,'must teach before table 11');
  if(c().seen400.queue)ok.equal(orders,0,'order tip must not force-open the book');
  if(D('dayView67().i')>0)ok(c().seen400.market,'missing first shift lesson');
  if(process.env.LEARN610){
   ok.equal(c().ops610,127);ok(c().seen400.offer552&&c().used390);ok(!hub.open);
   console.log('PASS v0.61 task ledger, first-only cues and optional voucher',n(),c().ops610,hireAt);
  }
  if(!process.env.LEARN610){
  const staffView=()=>node('inside390').innerHTML;
  D("open390('staff')");
  ok.match(staffView(),/data-hub="member:0"/);ok.match(staffView(),/data-hub="member:1"/);
  ok.doesNotMatch(staffView(),/服務員 1|服务员 1|服務員分工|undefined|NaN/);
  for(const view of ['member:0','member:1','tasks:daily','tasks:week','tasks:main','road']){
   hubClick(view);
   ok.doesNotMatch(staffView(),/undefined|NaN/);
   if(view.startsWith('member'))ok.match(staffView(),/photo410/);
   if(view.startsWith('tasks')){ok.match(staffView(),/take:all/);ok.doesNotMatch(staffView(),/Lv\.1</)}
  }
  const available=D('festival600.summary().cash'),before=cash();
  ok(available>0);
  hubClick('tasks:daily');hubClick('take:all');const first600=cash();ok(first600-before>=available-.001);hubClick('take:all');
  ok(Math.abs(cash()-first600)<.001,'single award across repeat taps');
  hubClick('close');
  console.log('prompts520',JSON.stringify(prompts520));
  console.log('guided tour',hireAt,'orders',orders,'lessons',Object.keys(c().seen400));
  }
 }
 if(process.env.MATES500){
  ok(opened500>0);ok(D('live490()'));
  D("open390('staff')");ok.match(node('inside390').innerHTML,/data-hub="mates500"/);hubClick('mates500');
  ok.match(node('pane490').innerHTML,/m5hero/);
  console.log('activated500',opened500,n(),D('school110.level()'),D('mates500.summary()'))
 }
 if(checkStreet){
  const a=D('street510'),stats=a.summary();ok(opened510>0);ok(stats.sold>0&&stats.sold<=n()-opened510);
  ok(stats.again<=stats.good&&stats.good<=stats.sold);
  console.log('street510',JSON.stringify({when:opened510,paid:n(),...stats}))
 }
 if(process.env.STRESS)ok(stressed);
 ok(timed,'missing patience at table five');if(process.env.TAKE)ok(took);
 ok(c().done);ok.equal(early,1);// A single server tick may settle two distinct bills together.
 ok(n()===goal||(n()===goal+1&&trace.at(-1)[1]===2&&trace.at(-2)[0]===goal-1));
 ok.equal(trace.reduce((sum,row)=>sum+row[1],0),n());ok.deepEqual(gates,['bun','staff','layout','finish']);ok(!D('lesson330()'));
 if(market){
  ok.equal(menu,2);ok(batches>0);ok(maxRest<=7.2);
  console.log('market360',batches,maxRest,D('dayView67().label'));
 }
 if(!D('trial110')){
  const old=JSON.stringify(c()),bal=cash();restore();ok.equal(JSON.stringify(c()),old);
  ok(cash()<=bal+.01,'no re-award on reload');ok(c().done);ok.equal(D('cn.length'),process.env.GROW470?6:4);ok.equal(R[0].level,1)}
 if(process.env.GROW470){ok.equal(D('cn.length'),6);ok.equal(D('mkBlock77(pn)'),'');ok(n()>=50)}
 console.log('PASS 0.54.0',chef?'chef':'floor',gates.join('/'),high,'max food types at once')
}

