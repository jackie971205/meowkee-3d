// Run with node tests/goods-review-0570.cjs in a 0.57 flat build.
// Actual Studio handlers and game state, stub DOM, rendering and audio.
// Test a disposable studio profile only. No production storage or saves.
process.env.SC='story&school=profit&room=studio';
const fs=require('fs'),path=require('path'),file=path.resolve('tests/solo-0180.cjs');
let text=fs.readFileSync(file,'utf8');
text=text.slice(0,text.indexOf("if(mode110==='models420')"));
process.argv=['node',file,'tier470','41'];
new Function('require',text+';('+main.toString()+')();}catch(e){console.error(e.stack?.split("\\n").filter(x=>x.length<500).slice(0,12).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));
function main(){
 const score=()=>D('Ai()'),placed=t=>D('pn').filter(a=>a.type===t),stock=t=>D('Ti')[t]||0,
  snapshot=()=>JSON.stringify([cash(),score(),D('pn.map(a=>[a.type,a.x,a.z,a.rot,a.style240])'),D('Ti'),W.lesson.studio570,W.lesson.hide563,W.lesson.shelf562,D('[Ji,Ki,mkWorld.lesson.light570]')]),
  isOpen=()=>D('Zi'),btn=k=>node(k).onclick(),open=()=>{if(!isOpen())D('mkEditor.open()');ok(isOpen(),'Studio should open')},
  add=t=>{ok.equal(node('ml-add-'+t).hidden,false,'card unavailable '+t);btn('ml-add-'+t)},
  price=t=>D('dn')[t].price;
 let reloads=0,commits=0;
 function reload(){
  const data=snapshot(),r=A.importSaveCode(A.exportSaveCode());
  ok(r.ok,r.why);ok.equal(snapshot(),data,'save round trip altered collection, layout, cash, stock or decor');reloads++;
 }
 function save(before,payment=0){
  ok(!node('ml-apply').disabled,'Invalid preview: '+node('ml-status').textContent);
  btn('ml-apply');ok(!isOpen(),'Cannot apply: '+node('ml-status').textContent);
  ok.equal(cash(),before-payment,'incorrect price');commits++;
 }
 function box(t,i=0){
  const a=placed(t)[i],map=node('ml-map');ok(a,'item not placed '+t);
  map.createSVGPoint=()=>({matrixTransform(){return this}});
  const e={button:0,target:{closest:()=>({dataset:{id:a.id}})},currentTarget:map,pointerId:42,clientX:160+20*a.x,clientY:70+20*a.z};
  map.onpointerdown(e);map.onpointerup(e);
  ok(!node('ml-put').disabled,'should be able to box '+t);btn('ml-put')
 }
 open();ok.equal(score(),0);const original=snapshot();
 btn('tab-art');add('step570');ok.equal(snapshot(),original);
 btn('ml-undo');btn('ml-cancel');ok.equal(snapshot(),original,'undo touched live profile');
 open();btn('tab-art');add('step570');btn('ml-cancel');ok.equal(snapshot(),original,'cancel touched live profile');
 open();btn('tab-art');add('step570');add('step570');
 save(cash(),2*price('step570'));ok.equal(score(),1,'two of same must be +1');ok.equal(placed('step570').length,2);reload();
 open();box('step570');box('step570',1);save(cash());ok.equal(stock('step570'),2);ok.equal(score(),1);
 reload();open();btn('tab-stock');add('step570');save(cash());
 ok.equal(stock('step570'),1);ok.equal(placed('step570').length,1);ok.equal(score(),1);
 console.log('PASS · undo/cancel, unique credit, copied props, inventory, free retrieval');
 open();btn('tab-art');add('chair');
 for(let i=0;i<3;i++)btn('ml-chair240');
 add('chair');for(let i=0;i<8;i++)btn('ml-chair240');
 save(cash(),2*price('chair'));ok.equal(score(),3,'paid legacy copies keep old value');
 ok.deepEqual(placed('chair').map(a=>a.style240),[3,8]);
 open();box('chair');box('chair',1);save(cash());ok.equal(stock('chair'),2);ok.equal(score(),3);
 reload();ok.deepEqual(W.lesson.studio570.chairs,[3,8]);
 open();btn('tab-stock');add('chair');btn('ml-undo');add('chair');save(cash());
 ok.equal(stock('chair'),1);ok.equal(placed('chair')[0].style240,8);
 reload();open();btn('tab-stock');add('chair');save(cash());
 ok.equal(stock('chair'),0);ok.deepEqual(placed('chair').map(a=>a.style240),[8,3]);ok.equal(score(),3);
 console.log('PASS · 2 legacy chairs, styles 3/8, stack order, undo and reload');
 function visible(id){
  D('streetDecor563.sync()');
  const root=D('K').children.find(c=>c.name==='decor563');
  return !!(root?.visible&&root.children.some(c=>c.name==='fixture563-'+id&&c.visible))
 }
 const old=D('counter562');
 for(let id=15;id<=25;id++){
  const t='f563_'+id;
  open();btn('tab-stock');ok(node('ml-add-'+t).hidden,'locked proxy '+id);
  btn('ml-add-'+t);btn('ml-cancel');ok(!placed(t).length);
  ok(old.buy(id),'buy fixture '+id);ok(!old.buy(id));ok(visible(id),'legacy not visible '+id);
  open();btn('tab-stock');add(t);
  ok(node('ml-add-'+t).hidden);btn('ml-add-'+t);
  save(cash());ok.equal(placed(t).length,1);ok(!visible(id),'duplicated legacy model '+id);
  ok.equal(stock(t),0);ok.equal(score(),3,'proxy incorrectly adds a second bonus');
  if(id===15||id===20)reload();
  open();box(t);btn('ml-undo');btn('ml-cancel');ok(!visible(id));ok.equal(placed(t).length,1);
  open();box(t);save(cash());
  ok(old.owned(id),'boxing loses fixture bonus '+id);ok(W.lesson.hide563[id]);ok(!visible(id));
  ok.equal(stock(t),0);ok.equal(placed(t).length,0);
  open();btn('tab-stock');add(t);btn('ml-cancel');ok(!visible(id));
 }
 reload();for(let i=15;i<=25;i++){ok(old.owned(i));ok(!visible(i));ok(W.lesson.hide563[i])}
 console.log('PASS · all 11 existing fixtures, single placement, original visibility, boxing and ownership');
 function finish(k,id){
  btn('tab-style');btn('ml-'+k);const key='style570-'+k+id;ok(!node(key).hidden,key);btn(key)
 }
 const style=[['floor',4],['wall',4],['light',1]];
 const sum=style.reduce((a,[k,id])=>a+D('finish570.styles')[k][id].price,0);
 open();for(const s of style)finish(...s);save(cash(),sum);ok.equal(score(),6);reload();
 open();for(const [k] of style)finish(k,0);save(cash());ok.equal(score(),6);
 open();for(const s of style)finish(...s);save(cash());ok.equal(score(),6);
 open();btn('tab-art');for(const t of ['cat570','tower570','lamps570'])add(t);
 save(cash(),price('cat570')+price('tower570')+price('lamps570'));ok.equal(score(),8);reload();
 console.log('PASS · reusable finishes and collection cap',JSON.stringify({reloads,commits,score:score()}))
}
