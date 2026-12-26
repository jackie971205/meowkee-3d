// From flat build with tests: node ../live68/staff-live-0680.cjs
// Disposable level-48 save. Seed the last training milestone, money and photo
// counts. Use production hiring, paid upgrade, saving and Studio handlers.
'use strict';
const fs=require('node:fs');
const head=fs.readFileSync('tests/market-0640.cjs','utf8').split('function exercise(){')[0];
new Function('require',head+'\n'+exercise.toString())(require);
function exercise(){
 const U=D('growth640'),F=D('floor640'),M=D('market640'),G=D('guild590'),T=D('team3'),E=D('mkEditor');
 const load=code=>{const r=A.importSaveCode(code);ok(r.ok,r.why);D('business60.close();Vt=false;Dr("overview")')};
 load(JSON.parse(fs.readFileSync('tests/legacy-energy48.json','utf8')).code);
 ok.equal(L.level(),48);D('tt(1250000)');
 const roster=()=>[...Cw.team().map(p=>'c'+p.id),...F.active()].sort(),cap=Cw.limits().total;
 const find=role=>M.list(role).filter(row=>!row.blocked&&!row.reserve).sort((a,b)=>b.stars-a.stars);
 const accept=(row,out='')=>{const q=D('q'),r=M.hire(row.key,out,row.cost,row.token);ok(r.ok,r.msg);ok.equal(D('q'),q-row.cost)};
 for(let i=0;i<6&&D('wr()')<Math.min(F.active().length,Cw.floorCap());i++)ok(Cw.floorDuty(D('wr()')+1));
 for(let i=0;i<8&&roster().length<cap;i++){
  const row=[...find('chef'),...find('floor')].find(r=>!M.targets(r.key).length);ok(row);accept(row)
 }
 const members=roster();ok.equal(members.length,cap);
 const status=k=>({level:U.info(k).level,stars:U.info(k).stars,specialty:U.info(k).specialty,look:G.look(k),xp:G.xp(k),cards:G.book().cards[k],match:G.match(k)});
 const ledger=()=>members.map(status),coords=()=>D('pn.map(({type,x,z,rot})=>({type,x,z,rot}))');
 let paidUpgrades=0,reloads=0,changes=0,pairedBills=0;
 for(const [i,k] of members.entries()){
  ok(G.active(k),'inactive '+k);W.training640().levels[k]=59;
  G.book().work[k]=22000+i;G.book().cards[k]=12+i;ok(G.wear(k,1+i%2));
  const next=U.info(k),before=D('q');ok(next.ready);ok(U.up(k,59));ok.equal(D('q'),before-next.cost);paidUpgrades++;
  ok(U.info(k).max);ok.equal(U.info(k).level,60);ok(!U.up(k,60));ok.equal(D('q'),before-next.cost)
  // A synthetic bill through the real photo/bonus code. Process it twice to
  // check that a duplicate callback cannot issue an extra photo.
  const post=k[0]==='c'?'chef500':'floor500';
  const bill={items:[{}],billItems:[{idx:0,[post]:+k.slice(1)}],terms:{guest580:G.match(k)}};
  ok(G.bonus(bill,100)>0);G.paid(bill,100);G.paid(bill,100);ok.equal(G.book().cards[k],13+i);pairedBills++
 }
 const initial=ledger();ok(initial.every(g=>g.level===60&&g.look&&g.cards>=12&&g.specialty));
 const reload=()=>{const positions=coords(),money=D('q'),staff=roster();ok(W.save());load(A.exportSaveCode());ok.deepEqual(coords(),positions);ok.deepEqual(roster(),staff);ok.deepEqual(ledger(),initial);ok.equal(D('q'),money);reloads++};
 const remodel=delta=>{
  const arr=coords().map(t=>({...t,x:t.x+delta})).reverse();
  const before=D('q');ok(E.open({items:arr}));ok(!node('ml-apply').disabled,node('ml-status').textContent);node('ml-apply').onclick();ok(!D('Zi'));
  ok.deepEqual(coords(),arr);ok.deepEqual(ledger(),initial);ok.equal(D('q'),before);changes++
 };
 reload();
 const swapped=[];
 for(const role of ['floor','chef']){
  const candidate=find(role)[0];ok(candidate);const out=M.targets(candidate.key)[0];ok(out);const prior=U.info(out);
  if(G.book().lead!==out)ok(G.pick(out));ok.equal(G.invite({}).friend590,G.match(out));
  accept(candidate,out);
  ok(!G.active(out)&&G.hired(out));ok.equal(G.book().lead,'');ok.deepEqual(ledger(),initial);
  ok.equal(roster().length,cap);ok(U.info(candidate.key).level<60);
  remodel(.2);reload();ok.equal(U.info(out).level,60);
  const returning=M.list(role).find(r=>r.key===out);ok(returning.reserve&&returning.cost===0);
  accept(returning,candidate.key);ok(G.active(out));ok.equal(U.info(out).level,prior.level);
  remodel(-.2);reload();ok.deepEqual(roster(),members);
  swapped.push({role,stars:candidate.stars,restored:out,returnedFree:true})
 }
 console.log(JSON.stringify({pass:true,owner:L.level(),staff:cap,level:60,paidUpgrades,pairedBills,swapped,reloads,layouts:changes,photoCounts:initial.map(i=>i.cards),outfits:initial.map(i=>i.look)}))
}
