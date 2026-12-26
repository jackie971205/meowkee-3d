// Run in a flat release alongside tests. Synthetic legacy schedule and old save payload.
// No real player save access. Node executes the game's import/export, wage and dispatch paths.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const filename=path.resolve('tests/economy-0270.cjs');
if(process.argv[2]) process.env.OLD610=path.resolve(process.argv[2]);
const src=fs.readFileSync(filename,'utf8');
const setup=src.slice(0,src.indexOf('let ms=0;performance.now='));
Object.assign(process.env,{SC:'story',CHAIN_SAVE:'',GRADE:''});
process.argv=['node',filename,'paths311','411','late','idle','120','mixed'];
const body=setup+';\n('+check.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(s=>s.length<500).slice(0,20).join("\\n"));process.exitCode=1}';
new Function('require',body)(require('node:module').createRequire(filename));
function check(){
 const T=D('team3'),G=D('guild590'),U=D('growth640'),J=D('journal590');
 const load=code=>{const r=A.importSaveCode(code);ok(r.ok,r.why);D('business60.close();Vt=false;Dr("overview")')};
 if(process.env.OLD610)load(JSON.parse(fs.readFileSync(process.env.OLD610,'utf8')).code);
 const current=Cw.team().find(p=>G.active('c'+p.id));
 const chef='c'+current.id,w=U.key(0),roster=[chef,w];
 const b=G.book(),old=b.work[chef],cash=()=>D('q'),cash0=cash(),xp=G.xp(chef);
 const check=[U.info(chef),U.info(w)];console.log('start',JSON.stringify(check));
 ok(check[0].level>=T.level(current));ok(check[1].level>=D('Ft')+1);
 ok(!U.up('c179',1));ok(!U.up('w99',1));ok(!U.up(w,500));ok.equal(cash(),cash0);
 const speed=k=>k===chef?1/Cw.pace(R[0],current,1,false):D('floorRate560(0)');
 const wear=G.look(chef),cards=b.cards[chef];D('tt(10000000)');
 let count=0,spent=0;
 for(const k of roster){
  const a=U.info(k);
  ok(a.active);
  const l=a.level;ok.equal(U.stars(k),a.stars);
  if(a.needed>a.progress)ok(!U.up(k,l));
  b.work[k]=Math.max(a.needed,a.progress);
  const before=speed(k),start=cash();ok(U.up(k,l),k);ok(!U.up(k,l));ok.equal(cash(),start-a.cost);ok.equal(U.info(k).level,l+1);
  ok(speed(k)>before,k+' gain');count++;
  const state=W.training640();state.levels[k]=1;b.work[k]=22000;
  for(let i=1;i<60;i++){
   const now=U.info(k);ok(now.next>now.boost);ok(now.cost>0);ok(now.needed<=22000);
   ok(U.up(k,i),k+':'+i);ok(!U.up(k,i));spent+=now.cost;count++
  }
  ok(U.info(k).max);ok(!U.up(k,60));ok.equal(U.info(k).level,60)
 }
 const B=cash();ok(W.save());load(A.exportSaveCode());ok.equal(cash(),B);
 for(const k of roster)ok.equal(U.info(k).level,60);
 ok.equal(G.look(chef),wear);ok.equal(G.book().cards[chef],cards);
 const ft=U.key(0);W.training640().levels[ft]=1;
 D('tt(0)');ok(!U.up(ft,1));ok.equal(cash(),0);
 console.log(JSON.stringify({level:L.level(),roster,count,spent,workAtCap:U.threshold(60),maxSkillGate:U.threshold(42),ok:true}))
}
