// Real counter projections along the opening route exercising the new equipment handlers through table 15.
// Run WIDTH=320 HEIGHT=568 ROLE=chef node tests/pass-0591.cjs 41
const fs=require('fs'),path=require('path');
const file=path.resolve('tests/solo-0180.cjs');
process.argv=['node',file,'opening330',process.argv[2]||'41'];
const bootstrap=fs.readFileSync(file,'utf8').replace("require('./opening-0330.cjs')","(globalThis.HTMLElement=class{},driver)");
let s=fs.readFileSync('tests/opening-0330.cjs','utf8');
const i=s.indexOf("   if(kind==='cook'){"),end=s.indexOf("  if(!spot.hidden){",i);
if(i===-1||end===-1)throw Error('opening driver changed');
s=s.slice(0,i)+`
   if(kind==='cook'){
    const m=node('machine540-'+b.row330.id);
    ok(!m.hidden && m.row330.j===b.row330.j, 'device unavailable '+n());
    if(n()===2||n()===3){
     const pt={...ptr210(135,540),timeStamp:clock()};
     m.onpointerdown(pt);advance(460);m.onpointerup({...pt,timeStamp:clock()});
     if(n()===2)ok(c().held400);
    }else press(m);
    continue
   }
  }
`+s.slice(end);
s=s.replace("const press=b=>{",`const press=b=>{
  if(b?.row330?.kind==='boost'){
   b=node('machine540-'+b.row330.id);ok(!b.hidden&&b.row330.kind==='boost');
  }`);
s=s.replace("b.style.left='170px';b.style.top='490px';", `
    const ss=b.row330.j.station;
    const pp=D('MKSpace460');
    const point=new (D('D'))(ss.x,pp.passY+.10,pp.passZ).project(D('Xt'));
    const x=parseFloat(b.style.left),y=parseFloat(b.style.top),w=parseFloat(b.style.width);
    ok(Math.abs((point.x+1)*innerWidth/2-x)<.52);
    ok(Math.abs((1-point.y)*innerHeight/2-y)<.52);
    ok(!b.hidden&&!node('pass350').hidden,'pass not reachable');
    if(n()>0&&n()<4&&Number.isInteger(c().ops610)){
     ok(node('route591').hidden&&node('end591').hidden,'a successful drag retires the teaching route');
     ok(!node('hint330').textContent.includes('拖'),'no repeated delivery hint');
     ok(w>=44,'later pickups retain a usable touch target');
    }
    if(n()===0||n()<4&&!Number.isInteger(c().ops610)){
     ok(!node('route591').hidden,'tutorial route');
     ok(!node('end591').hidden,'destination');
     ok.equal(parseFloat(node('route591').style.left),x);
     ok.equal(parseFloat(node('route591').style.top),y);
     ok.match(node('hint330').textContent,/出餐|出餐枱/);
     ok(w>=44,'single pickup width');
     const snap=[cash(),n(),b.row330.j.cust.servedCount];
     const e=ptr210(x,y);
     b.onpointerdown(e);ok(handUI.active());b.onpointercancel(e);ok(!handUI.active());
     deliver210(b,true);ok(!handUI.active());ok(!F.job);
     ok.deepEqual(snap,[cash(),n(),b.row330.j.cust.servedCount]);
     console.log('NATIVE PASS',n(),ss.id,x,y,w,node('hint330').textContent);
    }
`);
const driver=new Function('module',s+';return module.exports')({});
new Function('require','driver',bootstrap)(require('node:module').createRequire(file),driver);
