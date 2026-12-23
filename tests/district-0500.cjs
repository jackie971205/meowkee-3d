// From a test copy of the game root: node tests/district-0500.cjs [seed].
// Actual orders and save-code path first. Boundary fixtures follow in memory.
// No user save, renderer, real browser storage or network required.
const fs=require('fs'),source=require('path').resolve('tests/economy-0270.cjs');
const raw=fs.readFileSync(source,'utf8'),marker=raw.indexOf('let ms=0;performance.now=');
if(marker<0)throw Error('Update economy harness');
process.argv=['node',source,'paths311',String(Number(process.argv[2])||41),'top','idle','150','mixed'];
new Function('require',raw.slice(0,marker)+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,15).join("\\n"));process.exitCode=1}')(require('module').createRequire(source));
function exercise(){
 const api=D('district500'),state=()=>D('state490()'),saved=()=>state().district500;
 const resume=()=>{
  ok(W.save());const save=A.exportSaveCode(),result=A.importSaveCode(save);ok(result.ok,result.why);
  D('business60.close();Vt=false;Dr("overview")')
 };
 ok(D('live490()'));ok.equal(api.sign(),null);ok.equal(api.summary().earned,0);
 ok.equal(api.action('hang-0'),false);ok(!api.action('hang-4x'));
 ok.equal(api.panel().match(/class="d5sign/g).length,6);
 const start=D('nn');let ms=0;performance.now=()=>ms;
 let receipts=0,onTime=0,mask=0;
 const record=W.record;
 W.record=function(amount,combo,t){
  const next=record.apply(this,arguments);
  if(!t?.short220&&t?.billItems?.length&&!t.ship&&amount>0){
   receipts++;
   if(t.waitT+(t.finishDelay??0)<=15+1e-8&&t.billItems.length>=t.items.length)onTime++;
   for(const row of t.billItems)mask|=1<<row.idx
  }
  return next
 };
 for(let i=0;i<300;i++){ms+=500;sim(.5)}
 ok(receipts>=8);ok.equal(saved().fast,Math.min(onTime,30));ok.equal(saved().dishes,mask);
 ok.equal(state().jobs.reduce((n,x)=>n+x.bills,0),receipts);
 const before=D('q');ok(api.action('hang-0'));ok.equal(D('q'),before);
 ok.equal(api.sign().name,'街坊之選');ok(!api.action('hang-0'));ok(!api.action('hang-5'));
 const elapsed=D('nn')-start;resume();
 ok.equal(api.sign().name,'街坊之選');ok.equal(saved().dishes,mask);ok(api.action('remove'));ok.equal(api.sign(),null);
 // A legacy ledger has no speed or menu field. The other totals carry over.
 const data=state();delete data.district500;data.jobs[1].sets=40;resume();
 ok(api.action('hang-2'));ok.equal(api.sign().name,'金牌冰室');ok.equal(saved().fast,0);ok.equal(saved().dishes,0);
 // Controlled cases for the exact boundaries; not credited as live sales.
 const s=state();s.district500={v:1,fast:9000,duo:-10,rank:1e8,dishes:1<<17,chosen:5};
 ok.equal(api.sign(),null);ok.equal(saved().dishes,0);ok.equal(saved().fast,0);
 const t={billItems:[{idx:0}],items:[{idx:0}],waitT:14,finishDelay:1};
 api.paid({...t,ship:true},5);api.paid({...t,short220:true},5);api.paid(t,0);ok.equal(saved().dishes,0);
 api.paid({...t,finishDelay:1.2},5);api.paid({...t,items:[0,1]},5);ok.equal(saved().fast,0);
 for(let i=0;i<29;i++)api.paid(t,5);
 ok(!api.action('hang-1'));api.paid(t,5);ok(api.action('hang-1'));
 for(const x of s.jobs){x.bills=200;x.hand=x.sets=0}
 s.jobs[2].bills=199;s.jobs[1].hand=11;
 ok(!api.action('hang-2'));s.jobs[1].hand++;ok(api.action('hang-2'));
 ok(!api.action('hang-4'));s.jobs[2].bills++;ok(api.action('hang-4'));
 saved().duo=200;ok(api.action('hang-3'));
 s.jobs[2].bills=4199;
 for(let i=1;i<9;i++)api.paid({...t,billItems:[{idx:i}]},100);
 s.jobs[2].bills++;ok(!api.action('hang-5'));s.jobs[2].bills--;
 api.paid({...t,billItems:[{idx:9}]},100);ok(!api.action('hang-5'));
 s.jobs[2].bills++;ok(api.action('hang-5'));ok.equal(api.summary().earned,6);
 ok.equal(api.summary().percent,100);resume();ok.equal(api.sign().name,'旺角名店');
 console.log(JSON.stringify({seed:+process.argv[3],seconds:+elapsed.toFixed(1),receipts,onTime,distinct:mask.toString(2).split('1').length-1,loads:3,signs:6,fixtures:true}))
}
