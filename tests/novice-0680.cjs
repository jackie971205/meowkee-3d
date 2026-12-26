// Run from release flat directory. One fresh isolated Node instance per index 0..9.
// Reuses the opening driver's real pointer/touch handlers and state assertions.
// DOM, audio, clock and renderer are substitutes. These are not browser or device runs.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const i=Number(process.argv[2]),seed=680101+i;
assert(Number.isInteger(i)&&i>=0&&i<10);
const [width,height]=[[320,568],[390,844],[430,932]][i%3],role=i%2?'floor':'chef';
for(const k of ['TAKE','MARKET360','GROW470','TAP','MATES500','VOUCHER390','OLD552','BOOST380','FIFTY','TOUCH592','STREET510'])delete process.env[k];
Object.assign(process.env,{SC:'story',WIDTH:width,HEIGHT:height,GUIDE410:'1',ROLE:role,RELOAD:'1',LEARN610:'1',TOUCH592:[0,3,4,7,8].includes(i)?'1':''});
Object.defineProperty(globalThis,'crypto',{configurable:true,value:undefined});
Date.now=()=>1798000000000+seed;
const stats={index:i,seed,width,height,role,layoutTouch:!!process.env.TOUCH592,actions:{seat:0,wipe:0,send:0,cup:0,bun:0,press:0},reloads:0,firstOnlyChecks:0};
globalThis.note680=(name)=>{stats.actions[name]++};
globalThis.check680=()=>{stats.firstOnlyChecks++};
globalThis.reload680=()=>stats.reloads++;
globalThis.audit680=result=>{
  assert.equal(result.n,result.nLogged);assert(result.n>=15);assert.equal(result.width,width);assert.equal(result.height,height);
  assert.equal(stats.reloads,5);assert(stats.firstOnlyChecks>5);
  assert.equal(result.ops,127);assert.equal(result.nTables,4);
  assert(Object.values(stats.actions).every(n=>n>0));assert.equal(result.gates.join(','),'bun,staff,layout,finish');
  console.log('OP680 '+JSON.stringify({...stats,...result}))
};
const resume=path.resolve('tests/resume-0592.cjs');
process.argv=['node',resume,String(seed)];
function once(s,a,b){assert(s.includes(a),a);return s.replace(a,b)}
function instrument(run){
 run=once(run,"ok.equal(D('mkEdge()'),4);","ok.equal(D('mkEdge()'),D('mkPlot460(0)'));ok(D('mkEdge()')>=4);");
 for(const [a,b] of [['seat210();','seat'],['wipe210();','wipe'],['deliver210(b);','send'],['playCup();','cup'],['bun();','bun'],['const e=ptr210(145,747);','press']])
   run=once(run,a,"globalThis.note680('"+b+"');"+a);
 run=once(run,"ok(c().ops610&1,'seated once');","globalThis.check680();ok(c().ops610&1,'seated once');");
 // The five post-import ticks can legitimately reveal a previously unseen level hint.
 // Compare first at the import boundary, then assert no known skill was forgotten.
 run=once(run,'const e=ptr210(145,747);','const e=ptr210(Math.round(innerWidth*145/390),Math.round(innerHeight*747/844));');
 run=once(run,"restore();ok.equal(JSON.stringify(c()),old);","restore(true);ok.deepEqual(JSON.parse(JSON.stringify(c())),JSON.parse(old));tick(5);for(const k of Object.keys(JSON.parse(old).seen400))ok(c().seen400[k]);");
 return once(run," console.log('PASS 0.54.0'",` globalThis.audit680({width:innerWidth,height:innerHeight,n:n(),nLogged:ledger430.length,seconds:Math.round(clock()/100)/10,firstTeaSec:trace[0][2]/1000,finishSec:trace.find(a=>a[0]===6)[2]/1000,lv:D('school110.level()'),cash:Math.round(cash()),ops:c().ops610,gates,hireAt,orders,nTables:D('cn.length'),seen:Object.keys(c().seen400).sort()});
 console.log('PASS 0.54.0'`);
}
let setup=fs.readFileSync(resume,'utf8');
setup=once(setup,'const driver=new Function','s=instrument(s);const driver=new Function');
setup=once(setup," .replace('B.tick(.09);F.render(clock/1000)'", " .replace('function restore(){','function restore(now){globalThis.reload680();').replace('ok.equal(cash(),amount);tick(5);','ok.equal(cash(),amount);if(!now)tick(5);')\n .replace('B.tick(.09);F.render(clock/1000)'");
new Function('require','instrument',setup)(require('node:module').createRequire(resume),instrument)
