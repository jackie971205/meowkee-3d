// Run with cwd at a prior flat edition including tests/economy-0270.cjs.
// Prints a disposable save and expected counts to stdout. Pass the resulting
// JSON file to stability-0670.cjs in the new release. No user storage involved.
'use strict';
const fs=require('node:fs'),path=require('node:path'),file=path.resolve('tests/economy-0270.cjs');
Object.assign(process.env,{SC:'story',GRADE:'',CHAIN_SAVE:''});
Object.defineProperty(globalThis,'crypto',{configurable:true,value:undefined});
Date.now=()=>1798000000056;
process.argv=['node',file,'paths311','56','top','auto','360','mixed'];
// Keep the game's own district and progression. Performance harness defaults
// otherwise force 7 districts despite this being a one-shop save.
const src=fs.readFileSync(file,'utf8')
 .replace("if(stage==='top')own.service=Owner110.maxXP","")
 .replace("Paths270.sync=w=>w.owner110.district270=7;W.owner110.district270=7;",""),i=src.indexOf('let ms=0;performance.now=');
if(i<=0)throw Error('sim harness missing');
new Function('require',src.slice(0,i)+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<400).slice(0,18).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));
function exercise(){
 let ms=0;performance.now=()=>ms;ms+=500;sim(.5);
 const out={code:A.exportSaveCode(),level:L.level(),tables:D('cn.length'),money:D('q'),workers:D('wr()'),chefs:Cw.team().length,groups:D('captureTables().length')};
 console.log(JSON.stringify(out))
}
