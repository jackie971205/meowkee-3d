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
 const app=D('desk490'),M=D('mates500'),S=D('street510'),desk=node('boss490');
 const body=()=>node('pane490').innerHTML,tab=()=>node('tabs490').innerHTML;
 desk.showModal=()=>desk.open=true;desk.close=()=>desk.open=false;
 const click=key=>{ok((tab()+body()+h).includes('data-b490="'+key+'"'),key);app.click(key)};
 const lv=n=>{Object.assign(W.owner110,{service:Owner110.marks[n-1],extra:0,credit:0,study:0});ok.equal(L.level(),n)};
 const row=()=>D('state490()');
 const open=n=>{lv(n);app.open();ok(desk.open)};
 const pages=()=>Array.from(tab().matchAll(/data-b490="page-(\d+)"/g),a=>+a[1]);
 const fresh=()=>{delete shop().boss490};
 fresh();open(12);
 ok.deepEqual(pages(),[0,3]);ok(body().includes('meals49'));ok(!body().includes('modes49'));ok(!row().invite520);
 D('boss490.tick(70)');ok(!row().card);ok.equal(row().common,60);
 click('all');ok.equal(pages().length,7);click('page-1');click('invite');ok(row().invite520);click('exit');
 fresh();open(12);
 const money=D('q');click('fill');ok.deepEqual(row().plans.slice(0,3).map(x=>x.mode),[1,2,4]);
 ok.equal(M.selected(),null);ok.equal(S.summary().i,-1);ok.equal(D('q'),money);
 click('custom');click('slot-1');click('mode-5');ok.equal(row().plans[1].mode,2);click('save');
 ok.equal(row().plans[1].mode,5);click('exit');
 open(15);ok.deepEqual(pages(),[0,3,4]);click('fill');ok(M.selected()?.active);ok.equal(row().plans[1].mode,5);click('exit');
 open(18);ok.deepEqual(pages(),[0,3,4,2]);click('page-2');ok(body().includes('data-skill490="auto-'));click('exit');
 open(20);ok(S.open());ok.deepEqual(pages(),[0,3,4,2,6]);click('fill');ok.equal(S.summary().i,0);ok.equal(row().plans[1].mode,5);click('exit');
 open(22);ok.deepEqual(pages(),[0,3,4,2,6,1]);D('boss490.tick(1)');ok.equal(row().common,59);click('exit');
 open(24);ok.equal(pages().length,7);ok(S.choose(-1));ok(M.pair('',''));click('exit');
 open(24);ok(!body().includes('data-b490="fill"'));click('exit');
 fresh();open(31);click('fill');ok.equal(row().plans[1].mode,2);ok(M.selected()?.active);ok.equal(S.summary().i,0);
 click('exit');ok.equal(D('q'),money);
 const old=JSON.parse(JSON.stringify(row()));for(const k of ['guide520','manual520','invite520','all520'])delete old[k];
 old.common=27;old.silent=true;old.quiet=true;
 shop().boss490=old;open(12);ok.equal(pages().length,7);ok.equal(row().common,27);ok(row().quiet&&row().silent&&row().invite520);
 ok.equal(S.summary().i,0);ok(M.selected()?.active);ok.equal(row().plans[1].mode,2);click('exit');
 ok(W.save());ok(A.importSaveCode(A.exportSaveCode()).ok);
 ok.equal(row().plans[1].mode,2);ok.equal(S.summary().i,0);ok(M.selected()?.active);
 console.log('PASS progressive desk, initial invitation, custom edits, fill empty only, opt-out, early reveal, legacy and reload');
}

