// Specialty cap is now reached by training to Lv.42; photo requirements stay independent.
// Run in flat game directory, actual JS in a disposable fixture. Do not apply to an owner's save.
const fs=require('node:fs'),pre=fs.readFileSync('tests/crew-0550.cjs','utf8').split('function probe(){')[0];
new Function('require',pre+probe.toString())(require);
function probe(){
 const G=D('guild590'),team=D('team3'),J=D('journal590'),H=n('hub390'),html=()=>n('inside390').innerHTML;
 const names=new Set(),avatars=new Set(),lines=new Set(),links=new Set();
 for(let i=0;i<192;i++){
  const k=i<180?'c'+i:'w'+(i-180);
  ok(G.ok(k));names.add(k[0]+G.name(k));links.add(G.match(k));
  const txt=[G.name(k),G.craft(k),G.effect(k),G.note(k),G.reply(k),G.title(k)];
  for(const t of txt)ok(t.length&&!/undefined|NaN/.test(t),JSON.stringify({k,t}));
  lines.add(G.note(k));avatars.add(D('portrait590')(k));
 }
 ok.equal(names.size,192);ok.equal(lines.size,192);ok.equal(avatars.size,192);ok.equal(links.size,24);
 const bad=G.state({guild590:{v:1,work:{c999:1,c1:1e9,c2:1.5,w0:-8},cards:{w12:90},wear:{w1:9,c4:1},lead:'c199',recent:['w0']}});
 ok.deepEqual(bad.work,{c1:1e8});ok.deepEqual(bad.wear,{c4:1});ok.equal(bad.lead,'');ok.deepEqual(bad.recent,[]);
 const key=D('team410()').find(p=>p.post).key590,chef=G.num(key),k='w0',b=G.book();
 lv(11);ok(!G.pick(key));lv(30);ok(G.active(key));ok(G.hired(k));
 ok(!G.wear('c999',1));ok(!G.wear(k,5));ok(!G.pick('c999'));ok.equal(G.look(k),0);
 const m=G.match(key);W.training640().levels[key]=42;b.work[key]=4999;b.cards[key]=12;
 ok(G.pick(key));ok.equal(G.invite({}).friend590,m);ok.equal(G.invite({}).focus590,4);
 ok(G.pick(key));ok.equal(G.invite({}).friend590,undefined);
 J.open(key);ok(H.open);J.go('photo');ok(html().includes('鎮店金框'));ok(!html().includes('mem59 gold59'));
 G.tick(key);J.go('visit');J.go('photo');ok(html().includes('mem59 gold59'));ok(html().includes('鎮店拍檔'));J.clear();H.close();
 W.training640().levels[k]=42;b.work[k]=5000;b.cards[k]=0;
 function bill(opts={}){return {items:[{}],billItems:[{floor500:0,idx:1}],terms:{guest580:G.match(k)},...opts}}
 const v=D('visitors580.book()');v.guests[G.match(k)]={n:9};
 ok.equal(G.bonus(bill(),1000),2);ok.equal(G.bonus(bill(),25),.5);
 for(const off of [{noTip220:true},{ship:true},{short220:true},{terms:{visit90:true,guest580:G.match(k)}},{billItems:[]},{billItems:[{floor500:999}]}])ok.equal(G.bonus(bill(off),400),0);
 const bt=bill();ok.equal(G.bonus(bt,100),2);const c=b.extra;
 G.paid(bt,102);G.paid(bt,102);G.paid(JSON.parse(JSON.stringify(bt)),102);
 ok.equal(G.bonus(bt,100),0);ok.equal(b.extra,c+200);ok.equal(b.cards[k],1);
 const a=G.xp(key),s=team.cats[chef].team,z={rate:2},r={rate:2};
 G.cook(chef,D('re').find(j=>team.match(chef,j.id)),z);G.cook(chef,D('re').find(j=>!team.match(chef,j.id)),r);
 ok.equal(z.rate,8);ok.equal(r.rate,2);ok.equal(G.xp(key),a+2);
 const q=D('q');ok(G.wear(k,2));ok.equal(G.look(k),2);ok.equal(D('q'),q);
 ok(W.save());ok(A.importSaveCode(A.exportSaveCode()).ok);ok.equal(G.look(k),2);ok.equal(G.book().extra,c+200);ok.equal(G.book().cards[k],1);
 console.log('PASS: 192 role labels, 192 distinct personal lines + portraits, 24 guests, rank / active lead, tips + cap / invalid tickets, full reload, keepsake, family bonus.');
}
