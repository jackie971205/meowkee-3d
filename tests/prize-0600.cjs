// Mong Kok add-ons: native late-shop fixture, tests, live clock and real save round trip.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const file=path.resolve('tests/economy-0270.cjs'),raw=fs.readFileSync(file,'utf8');
const n=process.argv[2]||'56',marker=raw.indexOf('let ms=0;performance.now=');assert(marker>0);
Object.assign(process.env,{SC:'story',GRADE:'',CHAIN_SAVE:''}); Date.now=()=>1797973200000;
process.argv=['node',file,'paths311',n,'late','idle','140','mixed'];
new Function('require',raw.slice(0,marker)+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<400).slice(0,20).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));
function exercise(){
 const M=D("counter562"),g=D("gift600"),cash=()=>D('q'),before=cash(),boxes=()=>JSON.stringify(Object.entries(D('Ti')).sort()),plan=()=>JSON.stringify(D('pn.map(a=>[a.type,a.x,a.z,a.rot,a.style240])'));
 const base=plan(),credit=bonus=>D('tt(q+'+bonus+')'),given=[];
 const add=id=>{
  const count=M.list().filter(z=>z.owned).length;
  const preview=g(id);
  ok.deepEqual(g(id),preview);
  ok.equal(M.list().filter(z=>z.owned).length,count);
  const prev=cash();
  ok(W.do522(()=>{
   const result=g(id,true);
   ok.deepEqual(result,preview);
   credit(result.bonus);given.push(result)
  }));
  ok.equal(cash(),prev+preview.bonus);
  ok.equal(plan(),base);
  if(!preview.fallback){
   ok(M.owned(preview.id));ok(!M.buy(preview.id));
   ok.equal(M.list().filter(z=>z.owned).length,count+1)
  }else ok.equal(M.list().filter(z=>z.owned).length,count);
  return preview
 };
 for(const id of [0,7,20,22,26])ok.equal(add(id).id,id);
 ok.equal(cash(),before);
 ok.equal(add(1).bonus,80);
 ok.equal(W.lesson.collection563,6);
 ok.equal(add(0).name,'雙皮奶');
 ok.equal(add(20).name,'花磚牆裙');
 ok.equal(add(20).fallback,true);
 ok.equal(D('Ti.step570'),1);
 ok.equal(add(20).name,'報紙架');
 const s=boxes(),c=cash(),y=A.exportSaveCode();
 ok(A.importSaveCode(y).ok);
 ok.equal(plan(),base);ok.equal(boxes(),s);ok.equal(cash(),c);ok(M.owned(22)&&M.owned(20)&&M.owned(26));
 ok(W.do522(()=>{W.lesson.shelf562=M.list().map(()=>true);W.lesson.collection563=34}));
 ok.equal(add(26).fallback,true);ok.equal(add(0).bonus,0);
 const snap=boxes();
 ok(!W.do522(()=>{g(0,true);throw Error('intentional rollback')}));
 ok.equal(boxes(),snap);ok.equal(cash(),c);
 console.log(JSON.stringify({base:before,after:c,planUnchanged:true,restored:true,rollback:true,given}));
}
