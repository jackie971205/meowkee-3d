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
 const U=D("growth640"),G=D("guild590"),F=D("floor640"),T=D("team3");
 const load=raw=>{const r=A.importSaveCode(raw);ok(r.ok,r.why);D('business60.close();Vt=false;Dr("overview")')};
 if(process.env.OLD610)load(JSON.parse(fs.readFileSync(process.env.OLD610,'utf8')).code);
 const k=F.key(0);ok(k);const old=U.info(k);
 D("tt(200000)");G.book().work[k]=5000;G.book().cards[k]=3;ok(G.wear(k,1));
 ok(U.up(k,old.level));const after=U.info(k).level;
 const swap=(a,b)=>{ok(W.do522(()=>{ok(F.place(a,b))}));ok.equal(F.key(0),a);ok.equal(F.slot(b),-1)};
 swap("w11",k);ok(!U.up(k,after));ok.equal(U.info("w11").level,1);ok.equal(U.info("w11").stars,5);
 for(let i=1;i<4;i++){ok(U.up("w11",i));ok(!U.up("w11",i))}
 ok(!U.up("w11",4));ok.equal(U.info("w11").progress,0);
 ok.equal(U.info("w11").needed,30);ok.equal(U.info("w11").level,4);
 ok(W.save());load(A.exportSaveCode());ok.equal(F.key(0),'w11');ok.equal(U.info('w11').level,4);
 swap(k,'w11');ok.equal(U.info(k).level,after);ok.equal(G.look(k),1);ok.equal(G.book().cards[k],3);
 ok.equal(U.info('w11').level,4);ok.equal(U.info(k).progress,5000);ok.equal(U.info('w11').progress,0);
 console.log(JSON.stringify({swap:[k,'w11',k],LvBefore:old.level,LvAfter:after,second:U.info('w11'),outfit:1,cards:3,pass:true}));
}
