// From release folder, run node tests/skills-0490.cjs [seed]. Uses a
// disposable MkWorld managed by the shipped DOM harness. No real saves.
const fs=require('fs'),source=require('path').resolve('tests/economy-0270.cjs');
const raw=fs.readFileSync(source,'utf8'),marker=raw.indexOf('let ms=0;performance.now=');
if(marker<0)throw Error('Update economy harness');
process.argv=['node',source,'paths311',String(Number(process.argv[2])||41),'top','idle','300','mixed'];
new Function('require',raw.slice(0,marker)+'\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,15).join("\\n"));process.exitCode=1}')(require('module').createRequire(source));
function exercise(){
 const api=D('skills490'),state=()=>D('state490().skills');
 const act=k=>ok(api.action(k),k),reset=()=>{act('reset');act('reset')};
 const same=(n,m)=>ok(Math.abs(n-m)<1e-8,n+' != '+m);
 const food=[0,2,4,6].map(idx=>({price:100,idx,quality:20,tapped78:true}));
 const c={waitT:6,party:4,billItems:food,terms:{strategy490:{mode:5}},bundle490:{saved:1}};
 const check=(k,m,i,j)=>same(api.effect(k,i,j),m);
 ok(D('live490()'));
 shop().market67=1;
 check('move',1);
 ok.deepEqual(api.slots(),[null,null]);
 ok(!api.cast(0));ok(!api.action('look-48'));ok(!api.action('learn-1'));
 for(let i=0;i<4;i++){
  act('path-'+i);ok(api.panel().includes('專精'));
  act('auto-'+i);
  const orig=state().ids.slice();
  ok.deepEqual(orig,Array.from({length:12},(_,j)=>12*i+j));
  for(const id of orig){
   act('look-'+id);
   const view=api.panel();ok(view.includes('data-skill490="look-'+id+'"'));ok(!view.includes('undefined'));
  }
  ok(api.title().startsWith('傳奇'));
  if(i<3)act('store-'+i);
  ok(api.cast(0));ok(!api.cast(0));ok(api.cast(1));ok(!api.action('reset'));
  ok(api.slots().every(s=>s.duration>0&&s.left>=s.duration));
  if(i===0){
   check('owner',1.48,2);check('ease',1.21);check('portion',2,3);check('chef',1.25);
   const z={rate:10,tapped78:true};api.finish(z);ok.equal(z.rate,14);
   const a={rate:10,hand67:true,grade68:3};api.finish(a);ok.equal(a.rate,15);
   same(api.bonus(c,food),28);same(api.bonus({...c,noTip220:true},food),0);
   same(api.expense('food',c),.96);
  }else if(i===1){
   check('move',1.60,1);check('clear',1.80);check('age',9/13);check('travel',1.2);check('tray',2);
   check('chef',1.56,3,{snap:{paired:true},placed:-1e3});
  }else if(i===2){
   same(api.expense('food',c),.82);same(api.expense('food',{ship:true}),1);
   same(api.expense('rent',c),.86);same(api.expense('care',c),.90);
   check('price',1.05);shop().market67=400;check('price',1.07);
   shop().market67=1100;check('price',1.07);shop().market67=1
  }else{
   check('patience',1.08);check('flow',1.24);check('seated',.75);
   D('plan490().focus=0');check('weight',1.36,0);D('plan490().focus=-1');
   same(api.bonus(c,food),48)
  }
  api.tick(35);ok(api.slots().every(s=>s.duration===0));act('look-'+(12*i+1));act('slot-1');
  ok(!api.cast(1));reset();
  ok(!api.cast(0));act('load-0');ok(!api.cast(0));
  api.tick(200);reset();
 }
 // A capstone in one track excludes a second and the 24-point ceiling
 // still applies. Load via a real save code instead of assigning memory.
 act('load-1');act('path-2');act('auto-2');act('path-0');act('auto-0');
 ok.equal(state().ids.length,24);ok(state().ids.includes(23));ok(!state().ids.includes(35));
 ok(api.cast(0));
 const before=JSON.stringify(state());
 ok(W.save());ok(A.importSaveCode(A.exportSaveCode()).ok);ok(D('live490()'));
 api.slots();ok.equal(JSON.stringify(state()),before);ok(!api.cast(0));
 D('business60.close();Vt=false;Dr("overview")');
 let ms=0,paid=0,total=0;performance.now=()=>ms;
 const record=W.record;
 W.record=function(a,b,ticket){
  const value=record.apply(this,arguments);ok(Number.isFinite(value));paid++;total+=value;return value
 };
 for(let i=0;i<160;i++){ms+=500;sim(.5)}
 ok(paid>0);ok(total>0);
 console.log(JSON.stringify({seed:+process.argv[3],skills:48,active:8,presets:3,points:state().ids.length,seconds:80,tickets:paid,netSales:+total.toFixed(2)}));
}
