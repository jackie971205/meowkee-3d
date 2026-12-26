// Run from a flat release. Use the shipped game with disposable DOM/storage in each process.
const fs=require('fs'), path=require('path'),cp=require('child_process'),assert=require('assert/strict');
const file=path.resolve('tests/solo-0180.cjs');
if(process.argv[2]){
 process.env.SC=process.argv[2];
 process.argv=['node',file,'tier470','41'];
 let h=fs.readFileSync(file,'utf8');
 h=h.slice(0,h.indexOf("if(mode110==='models420')"))
    .replace('nodes={},store={}',"nodes={},store=JSON.parse(fs.readFileSync(0,'utf8'))")
    .replace('localStorage:{getItem:',"localStorage:{get length(){return Object.keys(store).length},key:i=>Object.keys(store)[i],getItem:");
 new Function('require',h+`
 if(process.env.SC.includes('crew=48')&&(D('school110.level()')!==48||D('team410().length')!==9))throw Error('Lv48 demo not full');
 const start=[D('cn.length'),Math.round(cash())],m=mkBooks593;
 W.save();const rows=m.entries(localStorage,D('mkReadStory60')).map(r=>r.id);
 console.log('RESULT'+JSON.stringify({store,start,rows,selected:m.active(localStorage),id:m.id}));
 }catch(e){console.error(e.stack?.split('\\n').filter(l=>l.length<300).join('\\n'));process.exitCode=1}`)(require('node:module').createRequire(file));return
}
let db={};
function run(query){
 const result=cp.spawnSync(process.execPath,[__filename,query],{encoding:'utf8',input:JSON.stringify(db),maxBuffer:8e6});
 assert.equal(result.status,0,result.stderr.slice(-600));
 const r=JSON.parse(result.stdout.split('RESULT').pop());db=r.store;
 console.log(query,...r.start,r.rows.join(','),r.selected);
 return r
}
const id='1799900000000',second='1799900000001',main='mk.60.main.story.',key='mk.60.run.'+id+'.';
const snapshot=prefix=>JSON.stringify([db[prefix+0],db[prefix+1]]);
const old=run('story');assert.deepEqual(old.rows,['0']);const original=snapshot(main);
db['mk.craft310.0']='1';
const fresh=run('story&slot='+id);assert.deepEqual(fresh.start,old.start);assert.equal(fresh.selected,id);
assert.deepEqual(fresh.rows,['0',id]);assert.equal(snapshot(main),original);assert.equal(db['mk.craft310.0'],'1');
assert.equal(run('story').id,id);assert.equal(snapshot(main),original);
const preserved=snapshot(key);
const again=run('story&slot='+second);assert.deepEqual(again.rows,['0',id,second]);
assert.equal(snapshot(key),preserved);assert.equal(snapshot(main),original);
const before=JSON.stringify(db);
const stages=[...fs.readFileSync('index.html','utf8').matchAll(/class="stop593" id="[^"]+" href="\?play=([^"]+)"/g)];
assert.equal(stages.length,6);
stages.forEach(([,url],i)=>{
 const a=run(url.replaceAll('&amp;','&'));assert.equal(JSON.stringify(db)===before,true,'stage must not write');
 assert.equal(a.start[0],[3,3,4,8,12,18][i]);if(i===2)assert.equal(a.start[1],2072)
});
const extra=fs.readFileSync('index.html','utf8').match(/id="crewTest640" href="\?play=([^"]+)"/)[1];
assert.deepEqual(run(extra.replaceAll('&amp;','&')).start,[12,98000]);assert.equal(JSON.stringify(db)===before,true,'Lv48 demo must not write');
assert.equal(run('story&slot=0').selected,'0');assert.equal(snapshot(key),preserved);
assert.equal(run('story').id,'0');console.log('PASS switching, independent games, all six stage links and Lv.48');
