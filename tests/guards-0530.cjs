// node tests/guards-0530.cjs [seed]. Synthetic boundary fixtures in a disposable Lv31 world.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const f=path.resolve('tests/economy-0270.cjs'),source=fs.readFileSync(f,'utf8');
const n=process.argv[2]||'53';
process.argv=['node',f,'fusion441',n,'late','idle','180','none'];
Object.assign(process.env,{SC:'story',GEAR:'2',DISHES:'14',MACHINE:'none',COOKS:'2',FIXED441:'',GRADE:''});
Date.now=()=>1797973200000;
new Function('require',source.slice(0,source.indexOf('let ms=0;performance.now='))+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,14).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(f));
function exercise(){
 const m=D('market530'),st=D('street510'),current=()=>D('state490()'),time=D('mkDay67');
 const set=i=>{shop().market67=time.rows[i].start+1;time.step(shop(),0)};
 ok(st.choose(0));
 const serve=({meal=2,k=0,ids=[0,2],price=10,quality=25,grade=0,party=1,wait=9,amount=100,drop=false,vis=false,back=false,other=meal})=>{
  set(meal);
  const rows=ids.map(i=>({i,b:price,ref:10}));
  const t={party,waitT:wait,billItems:ids.map(idx=>({idx,quality,hand67:grade>0,grade68:grade})),terms:{house80:{shop82:{k,rows}}},items:ids.map(i=>R[i])};
  if(vis)t.terms.visit90={};
  if(ids.includes(0)){t.pick510={i:0,k,back};st.lock(t)}
  m.lock(t);
  if(drop)t.billItems.pop();
  set(other);
  const before=D('q');
  const token=st.paid(t,amount);m.paid(t,amount,token);
  const snapshot=JSON.stringify([st.ledger(),current().market530]);
  m.paid(t,amount,token);st.paid(t,amount);
  ok.equal(JSON.stringify([st.ledger(),current().market530]),snapshot);
  ok.equal(D('q'),before);
  return t
 };
 const valid=x=>ok(serve(x).market530,'expected '+JSON.stringify(x));
 const invalid=x=>ok(!serve(x).market530,'unexpected '+JSON.stringify(x));
 const snap=()=>JSON.stringify([st.ledger(),current().market530,shop().cash]);
 ok.equal(serve({other:1}).slot530,2);
 ok.equal(st.ledger().book[0][0].stamp,2);
 ok.equal(current().market530.extra,1);
 const saved=snap();
 ok(W.save());ok(A.importSaveCode(A.exportSaveCode()).ok);
 ok.equal(snap(),saved,'lost signature stamp on reload');
 valid({back:true});ok.equal(current().market530.extra,1,'back auto-renewed invitation');
 valid({meal:0,k:1,ids:[0],wait:12});
 invalid({meal:0,k:1,ids:[0],wait:12.01});
 invalid({meal:0,k:2,ids:[0]});
 valid({meal:1,k:1,ids:[4],wait:15});
 invalid({meal:1,k:1,ids:[4],wait:15.01});
 invalid({meal:1,k:1,ids:[0],wait:10});
 invalid({price:11});invalid({ids:[0]});invalid({k:3});
 valid({ids:[0,3],k:3});invalid({ids:[0,3],k:3,quality:24});valid({ids:[0,3],k:3,quality:24,grade:2});
 valid({ids:[0,2,3],k:2});invalid({amount:0});invalid({drop:true});invalid({vis:true});
 valid({meal:3,ids:[0,4],party:3});
 valid({meal:3,ids:[0,4],party:1,k:3});
 invalid({meal:3,ids:[0,1],party:4});
 invalid({meal:3,ids:[0,4],party:4,quality:24});
 invalid({meal:3,ids:[0,4],party:2});
 const bad=m.restore({scores:[NaN,'1',-1,1e10],pairs:4096,last:12,extra:-2});
 ok.deepEqual(bad,m.restore(null));
 console.log(JSON.stringify({seed:+process.argv[3],verdict:'PASS',scores:current().market530.scores,firstBonusReload:true,duplicates:false}))
}
