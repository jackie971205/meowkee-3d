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
 const T=D('team3');ok(T.move(0,Cw.team()[0].post));T.person(0).ability71=1;ok(W.save());
 const Sh=Cw.shift, h=parse(A.exportSaveCode());
 Object.assign(h.owner110,{service:Owner110.marks[47],extra:0,credit:0,study:0});
 const home=h.shops[0],staff=h.team.people.filter(p=>p.post&&p.site===0);
 const lead=staff.find(p=>Sh.badge(p)===0);ok(lead);
 const old=home.shift72={
  rest:Object.fromEntries(['w0','w1','w2',...staff.map(p=>'c'+p.id)].map(k=>[k,{load:100,ask:true,left:16,fresh:45}])),
  tools:{0:{count:51,saving:29,tune:0}},rush:45,lock:180,badges:staff.map(p=>p.id),lead:lead?.id??-1,
  won:[0,1],pause:false,scheduled:false
 };
 home.cup73={v:2,best:[0,0,0,36],own:[0,0,0,2],market:3,run:null};
 const load=raw=>{const ret=A.importSaveCode(raw);ok(ret.ok,ret.why);D('business60.close();Vt=false;Dr("overview")')};
 load(process.env.OLD610?JSON.parse(fs.readFileSync(process.env.OLD610,'utf8')).code:code(h));ok.equal(L.level(),48);ok.equal(D('q'),h.cash);ok(Sh.active());
 const validate=()=>{
  const d=Sh.data();
  for(const k of ['rest','rush','lock'])ok(!(k in d),'obsolete '+k);
  for(const k of ['badges','lead','won','scheduled'])ok.deepEqual(d[k],old[k]);
  ok.deepEqual(d.tools[0],old.tools[0]);ok.equal(Cw.cup73.buff(3),2);
  const boost=lead?1.02:1;
  ok.equal(Sh.time(R[0],Cw.team()[0]),1/boost);
  ok.equal(Sh.run({idx:D('nh()'),tray:{visible:false}},1),boost*1.02);
  ok.equal(Sh.run({idx:D('nh()'),tray:{visible:true}},1),boost);
 };
 validate();
 for(let j=0;j<7200;j++)Sh.tick(.5);
 validate();ok(W.save());load(A.exportSaveCode());validate();ok.equal(D('q'),h.cash);
 const btn=(k,t)=>'<button>'+t+'</button>';
 for(const panel of ['owner66','roster70','gear70','book72']){
   const html=D('bossSheet70')(Cw,btn,panel);
   ok(!/體力|疲勞|輪休|小休|趕單|回氣|undefined|NaN/.test(html),panel);
 }
 const start=Cw.sold();let ms=0;performance.now=()=>ms;
 for(let j=0;j<160;j++){ms+=500;sim(.5)}
 ok(Cw.sold()>start);ok(Number.isFinite(D('q')));ok(!('rest' in Sh.data()));ok(W.save());
 console.log(JSON.stringify({level:48,oldQueues:Object.keys(old.rest).length,lead:lead?.id??null,carryover:['tools','medals','lead','badges','won','scheduled'],elapsed:3600,servedIn80s:Cw.sold()-start,saveReload:true}));
}
