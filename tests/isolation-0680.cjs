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
const before=JSON.stringify(db);
for(const [name,count] of [['mixed670',16],['trial570',4],['trial280',0],['shopTest660',12]]){
 const url=fs.readFileSync('index.html','utf8').split('id="'+name+'" href="?play=')[1].split('"')[0].replaceAll('&amp;','&');
 const session=run(url);
 if(count)assert.equal(session.start[0],count);
 assert.equal(JSON.stringify(db)===before,true,'new stages must not write');
}
console.log('PASS 4 new stage links with pre-existing save');
