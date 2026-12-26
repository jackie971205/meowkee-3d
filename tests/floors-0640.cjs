const fs=require('node:fs'),pre=fs.readFileSync('tests/crew-0550.cjs','utf8').split('function probe(){')[0];
new Function('require',pre+probe.toString())(require);
function probe(){
 const G=D('guild590'),f=D('floor640'),b=G.book(),names=new Set(),thumb=new Set(),meet=new Set();
 lv(48);ok(G.active('w0'));ok.deepEqual(f.bench(),[]);
 const original=f.active();ok.deepEqual(original,original.map((_,i)=>'w'+i));
 console.log(original, f.all(),f.wage('w1'));
 const make=D('workerModel590'),pose=D('workerPose590'),dispose=D('workerRelease590'),portrait=D('portrait590');
 for(const k of f.all()){
  ok(G.ok(k));names.add(G.name(k));meet.add(G.match(k));
  for(const t of [G.name(k),G.craft(k),G.effect(k),G.note(k),G.reply(k),G.title(k)])ok(t.length&&!/undefined|NaN/.test(t),JSON.stringify({k,t}));
  for(let i=0;i<3;i++){
   const a=make(k,i);ok.equal(a.worker590.key,k);pose(a,1);pose(a,2);dispose(a);
   const svg=portrait(k,false,i);ok(!/undefined|NaN/.test(svg),k);thumb.add(svg);
  }
 }
 ok.equal(names.size,12);ok.equal(thumb.size,36);ok.equal(meet.size,12);
 ok(!G.ok('w12')); ok(!G.ok('w010'));ok(!f.place('w0','w0'));ok(!f.place('w12','w0'));
 ok(f.place('w11','w0'));ok.equal(f.key(0),'w11');ok.equal(f.slot('w0'),-1);
 D('workerWear590()');
 ok.equal(D('$e[nh()].char.worker590.key'),'w11');
 ok(G.active('w11'));ok(G.hired('w0'));ok(!G.active('w0'));ok.deepEqual(f.bench(),['w0']);
 const line={idx:0,hand67:true,quality:0};G.serve(11,line);ok(line.quality>0);
 const bill={items:[{}],billItems:[{floor500:11,idx:0}],terms:{guest580:G.match('w11')}};
 ok(G.bonus(bill,100)>0);G.paid(bill,100);ok.equal(b.cards.w11,1);ok(G.wear('w11',2));
 ok(W.save());ok(A.importSaveCode(A.exportSaveCode()).ok);
 ok.equal(f.key(0),'w11');ok.equal(G.look('w11'),2);ok.equal(G.book().cards.w11,1);
 ok(f.place('w0','w11'));D('workerWear590()');ok.equal(D('$e[nh()].char.worker590.key'),'w0');
 ok.deepEqual(f.bench(),['w11']);ok(G.hired('w11'));ok(!G.active('w11'));ok.equal(G.look('w11'),2);
 if(f.active().length<8){D('v.serviceCount++');ok(f.place('w9'));ok.equal(f.key(original.length),'w9')}
 console.log('PASS: legacy slots, 12 names & guest matches, 36 model poses + portraits, reserves, photo, quality, wardrobe, save import, restore');
}
