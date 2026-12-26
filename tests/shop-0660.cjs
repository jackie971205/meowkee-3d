const fs=require('node:fs');
const header=fs.readFileSync('tests/nav-0540.cjs','utf8').split('function exercise(){')[0];
const base=fs.readFileSync('tests/nav-0540.cjs','utf8').split('function exercise(){')[1].split(' const operations=[]')[0];
const body=probe.toString().slice(probe.toString().indexOf('{')+1,-1);
new Function('require',header+'function exercise(){'+base+body+'}')(require);
function probe(){
 lv(48);D('tt(230000)');
 const cash=()=>D('q'),shop=D('cabinet660'),hub=n('nav540'),contents=()=>n('nav540Grid').innerHTML;
 let t=700;performance.now=()=>t;
 const hit=(key,wait=500)=>{t+=wait;hub.onclick({target:{closest:()=>({dataset:{n540:'shop660:'+key}})}})};
 n('build550').onclick();ok(hub.open);ok(contents().includes('招財小費'));ok(contents().includes('shop660:tab:4'));
 if(contents().includes('shop660:take')){hit('take');const after=cash();hit('take');ok.equal(cash(),after)}
 for(const [i,key] of ['food','gear','decor'].entries()){
  hit('tab:'+(i+1));const z=shop.items()[i];ok(contents().includes(z.name));ok.equal(z.kind,key);
  const before=cash();hit('buy:'+i+':0');ok.equal(cash(),before-z.cost);
  hit('buy:'+i+':1',50);hit('buy:'+i+':0');ok.equal(cash(),before-z.cost);
  hit('buy:'+i+':1');ok.equal(shop.items()[i].level,2)
 }
 const bonus=shop.bonus();ok(shop.items()[2].active);hit('toggle:2:2');ok(!shop.items()[2].active);ok.deepEqual(shop.bonus(),bonus);
 hit('tab:4');ok(contents().includes('room550'));hit('tab:0');
 for(const a of ['rate','cap']){const before=cash(),j=W.jar660();hit('jar:'+a+':1');ok.equal(cash(),before-j[a+'Cost']);ok.equal(W.jar660()[a+'Level'],2)}
 const physical=D('extras660'),defs=D('dn');
 const names=Object.keys(defs).filter(k=>!defs[k].seat&&k!=='chair'&&!defs[k].style&&defs[k].shelf563==null);
 ok(names.length>8);
 const empty={floor:[0],wall:[0],light:[0]},draft=names.slice(0,9).map(type=>({type})),stored={[names[8]]:1};
 ok.equal(physical(draft,{},empty),.2);ok.equal(physical(draft.slice(0,8),stored,empty),.2);
 ok.equal(physical(draft.slice(0,8),{chair:2,wood:1},empty),0);
 ok.equal(physical(draft.slice(0,8),{},{...empty,wall:[0,1]}),.2);
 const value=cash();ok(W.save());ok(A.importSaveCode(A.exportSaveCode()).ok);ok.equal(cash(),value);ok.equal(W.jar660().capLevel,2);ok.equal(shop.bonus().levels,6);ok(!shop.items()[2].active);
 console.log('PASS shop actions, debouncing, persisted decor, jar, money',value,bonus);
}
