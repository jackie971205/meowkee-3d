// Run node tests/goods-0660.cjs late and top. Real JS engine, DOM and renderer stubs.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [stage='late',seed='411']=process.argv.slice(2);
const filename=path.resolve('tests/economy-0270.cjs'),src=fs.readFileSync(filename,'utf8');
Object.defineProperty(globalThis,'crypto',{configurable:true,value:undefined});
Date.now=()=>1798000000000+Number(seed);
const marker=src.indexOf('let ms=0;performance.now=');
assert(marker>0);
Object.assign(process.env,{SC:'story',GRADE:'',CHAIN_SAVE:''});
process.argv=['node',filename,'paths311',seed,stage,'idle','600','mixed'];
const d=src.slice(0,marker).replace('const t=x.shops','if(stage==="late")own.credit=Owner110.marks[47];const t=x.shops')+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(s=>s.length<500).slice(0,18).join("\\n"));process.exitCode=1}';
new Function('require',d)(require('node:module').createRequire(filename));
function exercise(){
 let ms=0;performance.now=()=>ms;
 const advance=n=>{for(let k=0;k<n*2;k++){ms+=500;sim(.5)}};
 const M=D('cabinet660'),old=D('counter562'),cash=()=>D('q');
 const restore=s=>{const r=A.importSaveCode(s);ok(r.ok,r.why);D('business60.close();Vt=false;Dr("overview")')};
 const plan=()=>JSON.stringify(D('pn.map(a=>[a.type,a.x,a.z,a.rot])'));
 const lights=()=>D('K.getObjectByName("lightboxes660")');
 const G=(phase=0)=>({items:[{idx:0}],terms:{house80:{phase}},billItems:[{idx:0}]});
 const fresh=A.exportSaveCode(),floor=plan();
 ok.equal(L.level(),stage==='late'?48:120);
 const preview=M.items(120);ok.equal(preview.length,60);
 ok.equal(M.bonus().levels,0);ok.equal(M.earn(G(),100),0);
 ok.equal(M.items(6).filter(z=>z.open).length,3);
 ok.equal(M.items(48).filter(z=>z.open).length,42);
 ok.equal(M.items(120).filter(z=>z.open).length,60);
 for(const z of preview){
  ok(z.icon.startsWith('<svg '));ok.equal(z.level,0);
  ok.equal(z.max,5);ok(z.costs.every((c,i)=>Number.isInteger(c)&&c>(z.costs[i-1]||0)))
 }
 D('tt(84)');
 for(const id of ['0',-1,0,1.1,60])ok(!M.buy(id,0));
 ok.equal(cash(),84);
 D('tt(8000000)');
 if(stage==='late')ok(!M.buy(42,0));
 ok(!M.toggle(2));ok(!M.toggle('2'));ok(!M.buy(0));ok(!M.buy(0,1));
 const pay=(id,level=0)=>{
  const prev=cash(),cost=preview[id].costs[level];
  ok(M.buy(id,level));ok(!M.buy(id,level));ok.equal(M.items()[id].level,level+1);
  ok.equal(prev-cash(),cost)
 };
 ok(old.buy(20));ok(old.toggle(20));ok(!old.shown(20));
 ok.equal(M.bonus().legacy,.25);
 ok.equal(M.earn(G(3),100),.25);
 pay(0);pay(1);pay(2);
 M.sync();ok(lights().visible);ok.equal(lights().children.length,6);
 ok(!M.toggle(0));ok(!M.toggle(1));
 const stats=M.bonus(0);
 ok.equal(stats.owned,3);ok.equal(stats.gear,.06);ok.equal(stats.decor,.33);
 ok.equal(stats.total,.89);
 const g=G();ok(M.receipt(g).includes(preview[0].name));
 ok.equal(M.earn(g,100),.89);ok.equal(M.earn(g,100),0);
 ok.equal(M.earn(G(1),100),.39);
 for(const guest of [{...G(),ship:true},{...G(),short220:true},{...G(),billItems:[]},{...G(),table:{practice430:true}}])ok.equal(M.earn(guest,100),0);
 const a=D('new Se');M.plate(G(),a,1);ok(a.getObjectByName('pair660-0'));
 ok(M.toggle(2));M.sync();ok(!lights().visible);ok.equal(M.earn(G(),100),.89);
 pay(2,1);M.sync();ok(!lights().visible);
 for(let j=2;j<5;j++)pay(2,j);
 ok(!M.buy(2,5));ok.equal(M.bonus().decor,.65);
 ok.equal(M.items(120)[2].level,0);
 for(const id of [3,6,9])pay(id);
 for(const z of M.items().filter(z=>z.kind==='decor'&&z.open&&!z.level)){
  pay(z.id);M.sync();
  ok(M.items()[z.id].active);ok.equal(M.items().filter(q=>q.active).length,1);
  ok(lights().visible);ok.equal(lights().children.length,6)
 }
 ok.equal(plan(),floor);
 const last=M.items().find(z=>z.active),pre=JSON.stringify(M.bonus(1)),bal=cash(),saved=A.exportSaveCode();
 restore(fresh);M.sync();ok(!lights().visible);ok.equal(M.bonus().levels,0);
 restore(saved);M.sync();ok(lights().visible);
 ok.equal(JSON.stringify(M.bonus(1)),pre);ok.equal(cash(),bal);ok.equal(plan(),floor);
 ok(M.items()[last.id].active);
 ok(!old.shown(20));ok(old.owned(20));
 ok(M.toggle(last.id));M.sync();ok(!lights().visible);
 ok.equal(JSON.stringify(M.bonus(1)),pre);
 const earn=M.earn,record=W.record;
 let gross=0,bonus=0,checks=0,match=false;
 M.earn=(g,x)=>{const v=earn(g,x);if(v){
   ok.equal(v,Math.round(x*M.bonus(g.terms.house80?.phase).total)/100);
   match ||= M.receipt(g).includes('搭餐');
   bonus+=v;checks++
 }return v};
 W.record=(n,...args)=>{gross+=n;return record.call(W,n,...args)};
 advance(120);
 ok(checks>0);ok(gross>bonus&&bonus>0);ok(match);
 console.log(JSON.stringify({stage,checks,gross,bonus,stats:M.bonus(),previewCount:preview.length,displayed:last.name,planUnchanged:true,restored:true}))
}
