// Real boss book and save path in a disposable Lv.31 fixture. Set owner XP
// to inspect the presentation at boundaries, not for play-time measurement.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const f=path.resolve('tests/economy-0270.cjs'),source=fs.readFileSync(f,'utf8');
const n=process.argv[2]||'53';
process.argv=['node',f,'fusion441',n,'late','idle','180','none'];
Object.assign(process.env,{SC:'story',GEAR:'2',DISHES:'14',MACHINE:'none',COOKS:'2',FIXED441:'',GRADE:''});
Date.now=()=>1797973200000;
new Function('require',source.slice(0,source.indexOf('let ms=0;performance.now='))+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,14).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(f));
function exercise(){
 const app=D('desk490'),n=node,desk=n('boss490'),body=()=>n('pane490').innerHTML,tab=()=>n('tabs490').innerHTML;
 const lv=v=>{Object.assign(W.owner110,{service:Owner110.marks[v-1],extra:0,credit:0,study:0});ok.equal(L.level(),v)};
 const row=()=>D('state490()'),base=D('q'),go=D('nav540Go'),biz=D('business60');
 const load=document.createElement;
 document.createElement=(t)=>{const a=load(t);if(t==='template')a.content=mock();return a};
 for(let id of ['nav540','boss490','sheet312','hub390','studio440']){
  let b=n(id);b.showModal=()=>b.open=true;b.close=()=>b.open=false;
 }
 globalThis.HTMLDialogElement=class{};window.mkSlot='story';D('mount312()');
 const operations=[];
 const probe=(name,fn)=>{try{fn();operations.push(name)}catch(e){console.error('FAIL',name);throw e}};
 delete shop().boss490;lv(12);
 probe('四市',()=>{go('plans');ok(desk.open);ok(body().includes('meals49'));ok(!body().includes('field490="cooks"'));app.click('fill');app.click('exit')});
 const keys=()=>Array.from(tab().matchAll(/data-b490="page-(\d+)"/g),a=>+a[1]);
 lv(40);probe('員工 · 排更',()=>{go('shifts');ok(desk.open);ok(!keys().length);ok(body().includes('data-field490="cooks"'));app.click('slot-1');app.field({value:'1',dataset:{field490:'cooks'}});app.click('save');ok.equal(row().plans[1].cooks,1);app.click('exit')});
 for(let [key,needle] of [['plans','meals49'],['chance','stamps49'],['cast','data-skill490'],['sign','招牌']])probe(key,()=>{go(key);ok(desk.open);ok(body().includes(needle));if(key==='plans'){
  ok.deepEqual(keys(),[0,3,1,5]);app.click('custom');app.click('slot-1');app.click('expand');ok(!body().includes('data-field490="cooks"'));app.click('mode-5');app.click('save');ok.equal(row().plans[1].cooks,1);ok.equal(row().plans[1].mode,5);for(let k of [3,1,5])app.click('page-'+k)
 }app.click('exit')});
 probe('拍檔',()=>{app.open(4);ok(body().includes('拍檔'));app.click('exit')});
 probe('經營',()=>{n('manageBtn').onclick();ok(n('nav540').open);ok(n('nav540Grid').innerHTML.includes('四市策略'));n('nav540Exit').onclick();ok(!n('nav540').open)});
 probe('no-scenes',()=>{const source=fs.readFileSync('index.html','utf8');ok(!/id="(story410|album410|book312|news312)"/.test(source));});
 probe('設定',()=>{n('open312').onclick();ok(n('sheet312').open);n('dismiss312').onclick()});
 for(const k of ['staff','tasks','road'])probe(k,()=>{D('open390')(k);ok(n('hub390').open);n('hub390').close()});
 for(const k of ['upgrade','rd','dex','train','ads','mgr','auto','rewards','themes','collect','daily'])probe(k,()=>{go(k);if(k==='daily'){
  ok(n('hub390').open);ok(n('inside390').innerHTML.includes('take:all'));n('hub390').close()
 }else{ok(n('upgradePanel').classList.contains('show'));D('Ys()')}});
 probe('餐品',()=>{n('upgrade').onclick();ok(n('areas540').innerHTML.includes('招牌菜'));ok(!n('areas540').innerHTML.includes('員工'));D('Ys()')});
 for(const k of ['money','map','fit','flow','save'])probe(k,()=>{go(k);ok(n('mk-chain').open);n('mk-chain').close()});
 for(const k of ['skills','takeover','maintenance','policy','menu','lab','cert','cup'])probe(k,()=>{go(k);ok(n('biz60').open);biz.close()});
 probe('廚房',()=>{n('shop440').onclick();ok(n('studio440').open);n('studio440').close()});
 probe('佈置',()=>{n('decorBtn').onclick();ok(n('mk-layout').open);D('mkEditor.close()')});
 probe('stock',()=>{go('stock');ok(n('biz60').open);biz.close()});
 for(const k of ['options312'])probe(k,()=>{
  n('open312').onclick();n(k).onclick();ok(!n('setup410').hidden);n('back410').onclick();ok(!n('index410').hidden);n('dismiss312').onclick()
 });
 for(const k of ['renov540','theme540'])probe(k,()=>{
  n('decorBtn').onclick();ok(n('mk-layout').open);n(k).onclick();ok(!n('mk-layout').open);ok(n('upgradePanel').classList.contains('show'));D('Ys()')
 });
 for(const k of ['market','roster','train','shifts','mates500','duty','cert','member:0'])probe('staff/'+k,()=>{
  n('chef312').onclick();const h=n('hub390');ok(h.open);
  ok(n('inside390').innerHTML.includes('data-hub="'+k+'"'),k+' missing');
  h.onclick({target:{closest:()=>({dataset:{hub:k}})}});
  if(k==='member:0'){ok.equal(h.dataset.panel410,'member');h.close();return}
  ok(!h.open);
  if(['duty','cert'].includes(k)){ok(n('biz60').open);biz.close()}
  else if(['shifts','mates500'].includes(k)){ok(desk.open);app.click('exit')}
  else{ok(n('upgradePanel').classList.contains('show'));D('Ys()')}
 });
 ok.equal(base,D('q'));ok(W.save());ok(A.importSaveCode(A.exportSaveCode()).ok);ok.equal(row().plans[1].cooks,1);
 console.log(JSON.stringify({n:operations.length,operations,unchangedCash:true,shiftSaved:true}));
}
