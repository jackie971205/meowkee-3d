// node tests/boundaries-0510.cjs [seed]
// Controlled fixtures only. Uses the real receipt, invitation, lock and payout
// rules in a fresh Lv.31 test world, not included in live shift counts.
const fs=require('node:fs');
const src=fs.readFileSync('tests/solo-0180.cjs','utf8').split("if(mode110==='models420'){")[0];
process.argv=['node','boundaries-0510.cjs','owner',process.argv[2]||'41'];
process.env.SC='story&school=profit&boss=1&v=0510';
new Function('require',src+';\n('+checks.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<450).slice(0,14).join("\\n"));process.exitCode=1}')(require);
function checks(){
 const a=D('street510'),book=D('state490()'),lab=D('town80.g.lab');
 ok(a.open());ok.equal(a.summary().i,-1);ok.equal(a.sign(),null);
 ok(a.choose(0));
 const ledger=()=>a.ledger(),milk=R[0],coffee=R[1],main=R[4];
 const expectEmpty={i:0,sold:0,good:0,again:0,tier:0};
 ok.deepEqual(a.summary(),expectEmpty);
 const ticket=(k,opts={})=>{
  const {i=0,ids=[i],quality=25,b=34,ref=34,wait=13,extra=2,back=false,hand=false,grade=0}=opts;
  const rows=[...new Set(ids)].map(i=>({i,b,ref}));
  const t={pick510:{i,k,back},terms:{house80:{shop82:{k,rows}}},items:ids.map(i=>R[i]),
   billItems:ids.map(idx=>({idx,quality:idx===i?quality:100,hand67:hand,grade68:grade})),waitT:wait,finishDelay:extra};
  a.lock(t);return t
 };
 const commit=(k,opts,met)=>{
  const t=ticket(k,opts),before=a.summary();
  ok(a.receipt(t).includes(a.who[k]));
  a.paid(t,80);
  const next=a.summary();
  ok.equal(next.sold,before.sold+1);
  ok.equal(next.good,before.good+Number(met),a.who[k]+' qualification');
  ok.equal(next.again,before.again);
  ok.equal(a.receipt(t),'');
  a.paid(t,80);ok.deepEqual(a.summary(),next,'duplicate settlement');
 };
 // A student's price comes from the seated ticket, not the current menu.
 const locked=ticket(0);locked.terms.house80.shop82.rows[0].b=900;
 a.paid(locked,80);ok.equal(a.summary().good,1);
 commit(0,{b:35},false);commit(0,{b:33},true);
 commit(1,{wait:13,extra:2},true);commit(1,{wait:13,extra:2.001},false);
 commit(1,{wait:NaN},false);commit(1,{wait:6,extra:1},true);
 commit(2,{ids:[0,0]},false);commit(2,{ids:[0,1]},false);commit(2,{ids:[0,4]},false);
 commit(2,{ids:[0,2]},true);commit(2,{ids:[0,3]},true);
 for(const i of [2,4]){
  ok(a.choose(i));
  commit(2,{i,ids:[i,3]},false);commit(2,{i,ids:[i,1]},true);
 }
 ok(a.choose(0));
 const owner=W.owner110,levels={service:owner.service,extra:owner.extra,study:owner.study,credit:owner.credit};
 const labState=shop().lab82,slot=labState.path[0],xp=labState.xp[slot];
 labState.xp[slot]=0;ok(!lab.proposal(milk).star);
 ok.equal(ticket(3).terms.street510.target,25);
 commit(3,{quality:24.99,ids:[0,2]},false);commit(3,{quality:25},true);commit(3,{quality:NaN},false);commit(3,{quality:50},true);
 // Only a mastered recipe sold by a Lv.25+ owner requires the higher target.
 labState.xp[slot]=30;ok(lab.proposal(milk).star);
 Object.assign(owner,{service:4760,study:0,extra:0,credit:0});
 ok.equal(D('school110.level()'),24);
 const beforeLevelUp=ticket(3);
 ok.equal(beforeLevelUp.terms.street510.target,25);
 owner.service=5200;ok.equal(D('school110.level()'),25);
 ok.equal(ticket(3).terms.street510.target,55);
 const prev=a.summary().good;
 a.paid(beforeLevelUp,80);ok.equal(a.summary().good,prev+1,'target changed after seating');
 commit(3,{quality:54.99},false);commit(3,{quality:55},true);
 commit(3,{quality:4,hand:true,grade:1},false);
 commit(3,{quality:4,hand:false,grade:2},false);
 commit(3,{quality:4,hand:true,grade:2},true);
 Object.assign(owner,levels);labState.xp[slot]=xp;
 for(const group of ledger().book[0])ok.equal(group.stamp,2);
 const unchanged=fn=>{const before=structuredClone(ledger());fn();ok.deepEqual(ledger(),before)};
 const rejected=[
  t=>t.short220=true,t=>t.ship=true,t=>t.terms.visit90={id:4},
  t=>t.terms.street510.k=3,t=>t.terms.street510.i=15,
  t=>t.billItems=[],t=>t.items.push(main),t=>t.billItems[0].idx=2
 ];
 for(const mutate of rejected)unchanged(()=>{const t=ticket(0,{back:true});mutate(t);a.paid(t,60)});
 for(const amount of [0,-1,NaN,Infinity])unchanged(()=>a.paid(ticket(0,{back:true}),amount));
 const customer=(k,n=1)=>({table:{client82:{k}},party:n});
 // A visit cannot replace a different family, overdraw a wallet or disturb
 // a scripted guest's order. An unfilled order keeps its invitation.
 const c=customer(3),wrong=[main],tooMuch=Array(16).fill(milk),suggest=[coffee];
 ok(a.claim(c,wrong)===wrong);ok(!c.pick510.back);
 ok(a.claim(c,tooMuch)===tooMuch);ok(!c.pick510.back);
 const scripted=customer(3);scripted.table.note90={id:7};
 ok(a.claim(scripted,suggest)===suggest);ok(!scripted.pick510);
 ok(lab.guest90(3,1,[0]));
 const offered=a.claim(c,suggest);
 ok.equal(offered.length,1);ok(offered[0]===milk);ok(suggest[0]===coffee);ok(c.pick510.back);
 c.items=[coffee];c.terms={house80:{shop82:{k:3,rows:[]}}};a.lock(c);
 ok(!c.terms.street510);ok.equal(ledger().book[0][3].stamp,2);
 // An invitation remains reserved until the original party pays or departs.
 const returner=ticket(3,{back:true,quality:80});
 xs.push(returner);
 try {
  const other=customer(3);
  ok(a.claim(other,suggest)===suggest);ok(!other.pick510.back);
 } finally {ok(xs.pop()===returner)}
 ok(a.claim(customer(3),suggest)[0]===milk);
 const before=a.summary(0);
 ok(a.choose(1));
 a.paid(returner,55);
 ok.deepEqual(a.summary(),{...expectEmpty,i:1});
 ok.equal(a.summary(0).again,before.again+1);
 ok.equal(ledger().book[0][3].stamp,1);
 ok.equal(returner.return510,0);
 ok(a.choose(0));ok.equal(a.summary().again,before.again+1);
 const home=shop(),oldPaused=home.paused;
 try {
  home.paused=[...oldPaused,0];
  ok.equal(a.sign(),null);ok.equal(a.summary().i,0);
  ok(a.claim(customer(0),suggest)===suggest);
 }finally{home.paused=oldPaused}
 ok.equal(a.sign().i,0);
 const plan=D('plan490()'),savedFocus=plan.focus;
 try{plan.focus=0;ok.equal(a.weight(milk,{k:0}),1)}
 finally{plan.focus=savedFocus}
 // Malformed fields are bounded at restore, without borrowing history.
 book.street510={v:1,i:78,last:80,book:[[{sold:3,good:6,again:4,stamp:2},{sold:'12',good:6},{sold:NaN,again:1},null]]};
 ok.equal(a.summary().i,-1);ok.equal(ledger().last,-1);
 ok.deepEqual(a.summary(0),{i:0,sold:3,good:3,again:3,tier:1});
 for(const [again,tier] of [[2,0],[3,1],[17,1],[18,2],[89,2],[90,3],[999,3]]){
  book.street510={v:1,i:0,book:[[{sold:again*2,good:again*2,again}]]};
  ok.equal(a.sign().tier,tier);ok.equal(a.summary().tier,tier);
 }
 ok(!Object.keys(store).some(k=>/story|MKCHAIN6/.test(k)));
 console.log(JSON.stringify({case:'PASS',kind:'controlled',segments:4,invalid:rejected.length+4,tierCases:7}));
}
