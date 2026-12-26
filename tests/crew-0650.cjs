// Node, flat build. Training/shift gates, v0.64 carry-over, pass priority and owner pace.
'use strict';
const fs=require('fs'),path=require('path');
const src=fs.readFileSync('tests/nav-0610.cjs','utf8').split(' const operations=[]')[0];
const body=run.toString().split('function run(){')[1];
new Function('require',src+body)(require);
function run(){
 D("setup180()"); const courses=D('course330()');
 console.log('fixture',L.level(),D('wr()'),!!courses,D('modern220()'),D('real180()'),W.owner110.legacy,courses?.duty650);
 const chef=Cw.team()[0],world=D('mkWorld'),slot=D('growth640.key(0)');
 ok(chef&&D('wr()>0')&&courses);
 const startCash=D('q'),pace=broker=>broker?Cw.pace(R[0],chef,1,false):D('floorRate560(0)');
 const rates=[];
 courses.duty650=0;
 W.lesson.preserve310=true; shop().keep250=[2,3];
 const plate=age=>({type:'serve',readyAt:D('nn')-age,cust:{waitT:5},snap:{cooked:true}});
 const hold=D('reserveTray650');
 for(const k of [5,6,9,10,11,12,17,18,25,26,48,70,120]){
  lv(k);
  if(k===25||k===26){
   const first=Object.assign(plate(1),{station:R[0]}),second={...first};
   const pool=D('In');pool.push(second);D('mkShareTray')(first);
   ok.equal(first.side===second,k>=26);
   if(k<26)ok.equal(pool.pop(),second);
  }
  ok.equal(D('head220()'),k<18);
  ok.equal(D('pay220()'),k<6);
  ok.equal(D('clear220()'),k<10);
  ok.equal(D('duty650(26,1)'),k>=26);
  ok.equal(hold(plate(6.9)),k<12);
  ok(!hold(plate(7.1)));
  ok(!hold({...plate(2),cust:{waitT:23}}));
  const [chefSec,walk]=[pace(true),pace(false)];
  ok(chefSec>0&&walk>0);
  if(k>5)ok(chefSec<=rates.at(-1).chefSec&&walk>=rates.at(-1).walk);
  D('open390("staff")');
  if(k<26)ok(n('inside390').innerHTML.includes('Lv.'+[6,10,12,18,26].find(x=>x>k)));
  else ok(n('inside390').innerHTML.includes('已學齊樓面工作'));
  n('hub390').close();
  rates.push({k,chefSec,walk});
 }
 const restore650=()=>{const r=A.importSaveCode(A.exportSaveCode());ok(r.ok,r.why);D('business60.close();Vt=false;Dr("overview")')};
 lv(12);
 restore650();ok.equal(D('course330().duty650'),0);ok(D('head220()'));
 D('delete course330().duty650');restore650();
 ok.equal(D('course330().duty650'),12);ok(!D('head220()'));ok(!hold(plate(1)));
 ok.equal(startCash,D('q'));
 console.log(JSON.stringify({first:rates[0],late:rates.at(-1),levels:rates.length,oldRoster:true,pass:true}));
}
