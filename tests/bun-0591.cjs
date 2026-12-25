// Standalone short start, separate from the main course. Real scene and synthetic input.
const fs=require('fs'),path=require('path');
const f=path.resolve('tests/solo-0180.cjs');
process.env.SC='story&school=bun';process.env.AUTOSERVICE='1';
process.argv=['node',f,'bun260',process.argv[2]||'41'];
const init=fs.readFileSync(f,'utf8').split("if(mode110==='passive440')")[0];
new Function('require',init+';\n('+check.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<500).slice(0,14).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(f));
function check(){
 globalThis.HTMLElement=class{};fit200();
 node('upgrade').onclick();ok(D("Js('bun260')"));node('upClose').onclick();tick(3);
 wait(()=>W.door.length,450);seat210();wait(()=>xs[0]?.state==='order'||xs[0]?.wait170!=null,140);
 ok(F.add(1,xs[0]));wait(()=>!F.job);tick(3);
 const btn=node('machine540-2');ok(!btn.hidden);let e=ptr210(...point210(btn));
 btn.onpointerdown({...e,timeStamp:clock});btn.onpointerup({...e,timeStamp:clock+60});wait(()=>H.ready().length,200);tick(3);
 const b=[...testRail330.values()].find(x=>x.row330?.kind==='send');ok(b);ok(!b.hidden&&!node('pass350').hidden);
 ok(!node('route591').hidden&&!node('end591').hidden);ok.equal(node('route591').style.left,b.style.left);
 const from=point210(b);deliver210(b);wait(()=>xs[0]?.servedCount===1);tick(3);
 ok(node('route591').hidden&&node('end591').hidden);ok(!Object.keys(store).some(k=>k.startsWith('mk.60.main.')));
 console.log('PASS bun',from)
}
