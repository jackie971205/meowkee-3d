// Run from the flat game directory. BASE0520 must point to the verified v0.64.0 baseline game.
// BASE0520=/abs/path/to/base STAGE=late node tests/carry-0660.cjs 41
// BASE0520=/abs/path/to/base STAGE=top node tests/carry-0660.cjs 42
const fp=require('node:path').resolve('tests/carry-0530.cjs');
let source=require('node:fs').readFileSync(fp,'utf8');
// The 0530 harness puts two retired policy keys into live memory after
// loading. Leave the actual 0640 four shift plans untouched for the comparison.
const stale='state().plans.forEach(p=>{p.mode=2;p.focus=0});';
if(!source.includes(stale))throw Error('fixture changed');
source=source.replace(stale,'');
const anchor="const api=D('street510'),sig=";
if(!source.includes(anchor))throw Error('Missing stage-one export fixture');
source=source.replace(anchor,check.toString()+'\n check();return;\n '+anchor);
new Function('require','__filename',source)(require('node:module').createRequire(fp),__filename);
function check(){
 const btn=k=>node(k).onclick(),layout=()=>D('Ko()'),native=layout(),cashBefore=D('q'),earned=old();
 ok(!W.lesson?.plans572);D('mkEditor.open()');ok(D('Zi'));
 btn('plans572');ok(!node('planBook572').hidden);btn('newPlan572');ok(!node('planWrite572').hidden,node('planHint572').textContent);
 node('planName572').value='原有樓面 😺';btn('savePlan572');
 ok.equal(W.lesson?.plans572?.[0]?.name,'原有樓面 😺',node('planHint572').textContent);
 btn('exitPlan572');btn('ml-cancel');ok.equal(layout(),native);ok.equal(D('q'),cashBefore);ok.deepEqual(old(),earned);
 ok(W.save());const exported=A.exportSaveCode(),designs=copy(W.lesson.plans572);
 restore(exported);ok.equal(layout(),native);ok.deepEqual(W.lesson.plans572,designs);ok.deepEqual(old(),earned);
 D('mkEditor.open()');btn('plans572');ok(node('usePlan572-0').disabled);btn('exitPlan572');btn('ml-cancel');ok.equal(layout(),native);
 console.log('PASS previous game, existing seats and path state, new named plan, native save, export, import, no financial change',D('cn.length'),cashBefore)
}
