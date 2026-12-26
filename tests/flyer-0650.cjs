// Real main shop, seedable local save, stubbed DOM/WebGL.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const file=path.resolve('tests/economy-0270.cjs'),raw=fs.readFileSync(file,'utf8');
const n=process.argv[2]||'56',marker=raw.indexOf('let ms=0;performance.now=');assert(marker>0);
Object.assign(process.env,{SC:'story',GRADE:'',CHAIN_SAVE:''}); Date.now=()=>1797973200000;
process.argv=['node',file,'paths311',n,'late','idle','140','mixed'];
new Function('require',raw.slice(0,marker)+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<400).slice(0,20).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));
function exercise(){
 const I=D('invite560'),lv=n=>{Object.assign(W.owner110,{service:Owner110.marks[n-1],extra:0,credit:0,study:0});ok.equal(L.level(),n)};
 let ms=0;performance.now=()=>ms;
 let log=0;
 globalThis.sample311=(k,n)=>{if(k==='new') log++};
 W.door.splice(0);ok(I.enabled());ok(D('allowDoor200()'));ok(!D('dayView67().rest'));
 const ticket={terms:{flyer650:1},items:[{}],billItems:[{}],servedCount:1};
 ok.equal(I.premium({...ticket,terms:{}},100),0);
 ok.equal(I.premium({...ticket,terms:{flyer650:2}},100),0);
 ok.equal(I.premium({...ticket,short220:true},100),0);
 ok.equal(I.premium({...ticket,billItems:[]},100),0);
 ok.equal(I.premium(ticket,100),15);ok.equal(I.premium(ticket,100),0);
 const initial=JSON.parse(JSON.stringify(W.owner110)),before=D('q');lv(6);ok.equal(I.rule().need,15);ok(!I.rule().held);
 const reload=()=>{const testLevel=L.level();Object.assign(W.owner110,initial);ok(W.save());const res=A.importSaveCode(A.exportSaveCode());ok(res.ok,res.why);D('business60.close();Vt=false;Dr("overview")');lv(testLevel)};
 I.paint(true);const b=node('invite560'),ptr={isPrimary:true,pointerId:8,button:0,clientX:268,clientY:512,stopPropagation:()=>{}};
 ok(!b.hidden);b.onpointerdown(ptr);b.onpointermove({...ptr,clientX:198});b.onpointerup(ptr);ok.equal(I.info().taps,0);
 b.onpointerdown(ptr);b.onpointerup(ptr);b.onclick({...ptr,detail:1});ok.equal(I.info().taps,1);
 for(let i=1;i<9;i++)ok(I.call());
 reload();ok.equal(I.info().taps,9);ok.equal(log,0);ok.equal(D('q'),before);
 while(I.info().taps<14)ok(I.call());
 ok.equal(log,0);ok(I.call());ok.equal(log,1);ok.equal(I.info().manual,1);ok.equal(I.info().taps,0);
 const sourced=()=>D('Xs.some(g=>g.terms?.flyer650===1)||mkWorld.door.some(g=>g.flyer650===1)');
 ok(sourced());reload();ok(sourced(),'Call source lost on player resume');
 ok.equal(D('q'),before);ok.equal(I.rule(32).need,10);ok.equal(I.rule(60).need,8);
 // Existing door size should impose back-pressure. A single prepaid party may wait, never more.
 for(let i=0;i<250;i++)I.call();
 ok(I.info().busy);ok.equal(I.info().taps,15);ok.equal(log,I.info().manual);ok(!I.call());
 let n=log;W.door.splice(0);I.tick(.01);ok.equal(log,n+1);ok.equal(I.info().taps,0);ok.equal(I.info().robot,0);
 lv(24);I.paint(true);ok(I.info().held);b.onpointerdown(ptr);I.tick(.37);ok.equal(I.info().taps,0);
 I.tick(.02);I.tick(.30);b.onpointerup(ptr);ok.equal(I.info().taps,2);
 b.onpointerdown(ptr);b.onpointercancel(ptr);I.tick(1);ok.equal(I.info().taps,2);
 lv(40);W.door.splice(0);ok.equal(I.info().period,45);I.tick(44);ok.equal(I.info().robot,0);I.tick(1);ok.equal(I.info().robot,1);ok.equal(I.info().taps,2);
 const partial=I.info();W.here522().market67=309;ok(D('dayView67().rest'));I.tick(30);ok(!I.call());ok.equal(I.info().auto,partial.auto);
 W.here522().market67=360;ok(!D('dayView67().rest'));lv(80);ok.equal(I.info().period,25);
 reload();ok.equal(I.info().manual,n+1);ok.equal(I.info().robot,1);ok.equal(I.info().taps,2);
 const now=I.info();
 const old=A.importSaveCode(JSON.parse(fs.readFileSync('tests/legacy-energy48.json','utf8')).code);ok(old.ok,old.why);
 D('business60.close();Vt=false;Dr("overview")');
 ok.equal(L.level(),48);ok.equal(I.info().manual,0);ok.equal(I.info().robot,0);ok.equal(I.info().taps,0);
 ok(!D('Xs.some(g=>g.terms?.flyer650)||mkWorld.door.some(g=>g.flyer650)'));
 ok(I.call());ok.equal(I.info().taps,1);ok(W.save());const saved=A.importSaveCode(A.exportSaveCode());ok(saved.ok,saved.why);ok.equal(I.info().taps,1);
 console.log('PASS 650: 15 taps, 1-party buffer, no duplicate guests, hold/cancel/auto/meal, save, no charge, v0600 legacy Lv.48',now)
}
