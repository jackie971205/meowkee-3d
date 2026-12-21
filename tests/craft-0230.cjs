
// node tests/craft-0230.cjs  -- same pointer and RAF callbacks used on the device.
// JITTER230=121 adds ±3 worktop units of deterministic variation to every event.
// ART230=folder additionally renders all SVG keyframes via optional sharp.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),ok=require('node:assert/strict');
const page=fs.readFileSync('index.html','utf8');
const file=page.match(/src="\.\/(restaurant-[^"]+\.js|game\.js)"/)[1];
const js=fs.readFileSync(file,'utf8');
const rules=fs.readFileSync(page.match(/src="\.\/(dispatch-[^"]+\.js|rules\.js)"/)[1],'utf8');
const Marks311=vm.runInNewContext(rules.slice(rules.indexOf('const Marks311='),rules.indexOf('function createTea67'))+'\nMarks311');
const code=js.slice(js.indexOf('function mkCraft230(api){'),js.indexOf('// New career rules')).replace('return {open,close,check,get active()', 'return {get data(){return {s,b,phase,t,review}},open,close,check,get active()');
ok(code.includes('get data()'));
let count=0,stars=0,partial=0,voided=0,tries=0;
const art=process.env.ART230,images=[];
if(art)fs.mkdirSync(art,{recursive:true});
const dishes=[1,2,3,4,5,7,8,9,10,11,12,13];
for(const [index,width] of [284,356,438].entries()){
 let seed=process.env.JITTER230?Number(process.env.JITTER230)+index*472:[3511,7819,63201][index],timer=0,id=0,frames=new Map(),live=true,paid=[],chimes=0,loss=0;
 const doc={addEventListener(name,fn){this[name]=fn},hidden:false},nodes={};
 const get=k=>nodes[k]??={dataset:{},innerHTML:'',setPointerCapture(){},showModal(){ok(!this.open);this.open=true},close(){this.open=false},getBoundingClientRect(){return{left:13,top:84,width,height:width*.8}}};
 const math=Object.create(Math);math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const game=vm.runInNewContext('('+code.trim()+')',{bun330:()=>false,mkText300:v=>v,Marks311,Math:math,document:doc,requestAnimationFrame(cb){frames.set(++id,cb);return id},cancelAnimationFrame(key){frames.delete(key)}})({
  get,now:()=>timer,lab:true,icon:()=>'',valid:j=>live&&!j.paid,chime(hit){chimes++;if(!hit)loss++},
  serve(j,grade){ok(!j.paid);j.paid=true;paid.push(grade)}
 });
 const board=get('board220'),tab=get('cook220');
 function tick(n){
  while(n>0){
   const h=Math.min(n,[16,34,66][index]);timer+=h;n-=h;
   const q=frames;frames=new Map();for(const fn of q.values())fn();
   ok(frames.size<=1,'multiple frame loops')
  }
 }
 function emit(action,x,y,num=42){
  if(process.env.JITTER230){x+=(math.random()-.5)*6;y+=(math.random()-.5)*6}
  const e={pointerId:num,isPrimary:true,button:0,clientX:13+width*x/400,clientY:84+width*y/400,preventDefault(){}};
  board['onpointer'+action](e)
 }
 const down=(x,y)=>emit('down',x,y),move=(x,y)=>emit('move',x,y),up=(x,y)=>emit('up',x,y),
 tap=(x,y)=>{down(x,y);tick(38);up(x,y)},act=()=>{ok(!get('action230').hidden,'action not shown');get('action230').onclick()},
 drag=(...v)=>{down(...v[0]);for(const p of v.slice(1)){tick(75);move(...p)}tick(35);up(...v.at(-1))},
 hold=(ms,x=188,y=146)=>{down(x,y);tick(ms);up(x,y)},
 spin=(x,y,a,b,n)=>drag(...Array.from({length:n},(_,i)=>[x+a*Math.cos(i*.39),y+(index===2?-1:1)*b*Math.sin(i*.39)])),
 state=()=>game.data,at=k=>ok.equal(state().phase,k,`${get('name220').textContent}, step ${k} ${get('task220').textContent} / ${get('feedback230').textContent}`);
 const svg=()=>'<svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" width="400" height="320">'+get('art230').innerHTML+get('stage230').innerHTML+'</svg>';
 let idx,write=false;
 function shot(key){
  const z=svg();
  ok(z.length>10000);
  const ids=Array.from(z.matchAll(/ id="([^"]+)"/g),a=>a[1]);
  ok.equal(new Set(ids).size,ids.length,'duplicate SVG id');
  const symbols=new Set(Array.from(z.matchAll(/<g id="([^"]+)"/g),a=>a[1]));
  for(const m of z.matchAll(/<use href="#([^"]+)"/g))ok(symbols.has(m[1]),'missing drawable '+m[1]);
  ok(!/NaN|undefined|Infinity|(?:rx|ry|width|height)="-/.test(z),'bad coordinates '+key);
  for(const m of z.matchAll(/(?:url\(#|href="#)(mk23[0-9A-Za-z]+)/g))ok(z.includes(`id="${m[1]}"`),m[1]);
  if(art&&write)images.push([`${String(idx).padStart(2,'0')}-${key}`,z])
 }
 function play(bad=false,late=false){
  if(!bad&&!late)tick(26500);
  const {s}=state(),phase=(k)=>{at(k);if(k===1&&late)tick(26500);tick(125);shot(k)};
  phase(0);
  switch(idx){
   case 1:hold(bad?2070:s.coffee*2250);phase(1);
    down(300,185);move(300,60);tick(880);up(300,60);phase(2);spin(188,159,92,84,22);break;
   case 2:drag([89,177],[262,172],[142,179],[232,177]);phase(1);
    drag([240,177],[bad?299:325-s.thick,171]);phase(2);drag([98,265],[155,190],[216,168]);break;
   case 3:spin(200,154,126,94,19);phase(1);hold(1320);phase(2);
    act();tick(bad?3200:2210);shot('2b');act();break;
   case 4:{
    tap(196,123);const x=state().b.delay?126:251;
    tick(bad?800:1340);tap(x,152);tick(bad?1520:910);tap(377-x,157);phase(1);
    drag([200,68],[202,127]);drag([198,103],[90,110]);phase(2);down(169,184);move(167,66);tick(648);up(167,66);break}
   case 5:{
    const choose=i=>tap(76+i%3*124,i<3?121:242);
    if(bad)choose([0,1,2].find(i=>!s.order.includes(i)));
    s.order.forEach(choose);phase(1);
    const x=s.stock?302:98;
    down(198,225);move(x,230);tick(850);up(x,230);phase(2);for(let i=0;i<s.spice;i++)tap(328,58);act();break}
   case 7:
    for(const y of [98,175])drag([84,y],[316,y]);phase(1);
    down(90,114);for(const pair of [[170,120],[250,108],[300,117],[294,197],[214,203],[145,202],[83,196]]){tick(112);move(...pair)}
    tick(112);up(83,196);phase(2);
    down(202,169);move(258,160);tick(bad?1480:795);move(142,160);tick(805);shot('2b');up(142,160);break;
   case 8:for(const x of bad?[115,170]:[146,250])drag([x,61],[x,238]);for(const y of [122,191])drag([71,y],[329,y]);
    phase(1);drag([199,165],[200,42]);phase(2);drag([132,64],[212,61],[309,66],[211,67],[127,68]);break;
   case 9:
    down(192,118);for(let i=0;i<s.soft;i++){tick(90);move(192,213);tick(98);move(186,105)}up(186,105);
    phase(1);spin(280,126,72,72,32);phase(2);hold(bad?540:1580);break;
   case 10:hold(bad?2180:1270);phase(1);tap(180,165);tick(1210);drag([197,197],[160,91]);tick(1120);phase(2);
    drag([110,108],[292,105],[292,168],[110,166],[110,227],[287,227]);break;
   case 11:
    for(let j=0;j<6&&state().phase===0;j++){const a=j*Math.PI/3;drag([200+109*Math.cos(a),157+83*Math.sin(a)],[200,157])}
    phase(1);if(bad){down(178,204);tick(630);up(295,88)}else drag([178,204],[295,88]);tick(550);drag([182,214],[98,74]);tick(700);
    phase(2);down(338,133);move(337,48);tick(794);up(337,48);break;
   case 12:
    drag([80,240],[bad?159:203,148]);phase(1);
    drag([202,246],[210,42]);drag([327,154],[201,153]);drag([78,150],[202,155]);
    phase(2);tap(191,119);tick(1690);drag([65,112],[335,112]);break;
   case 13:
    drag([91,112],[311,112],[284,173],[73,163],[128,216],[293,213]);
    if(!state().phase)drag([109,90],[309,90],[92,135],[287,201],[109,202]);
    phase(1);tap(311,273);tick(bad?2180:1040);tap(196,271);tick(1520);phase(2);
    drag([206,61],[s.side?129:271,203]);break;
  }
  tick(145);at(3);ok.equal(s.stars.length,3);ok(state().review);
  const grade=s.grade;
  if(late){ok.equal(grade,2);ok(s.reason.includes("超時"))}else if(bad){ok(grade<3,'expected imperfect '+idx);partial++}
  else{ok.equal(grade,3,`${idx} ${s.advice.join(',')}`);stars++}
  if(game.active)shot(3);
  count++
 }
 if(process.env.BUN340){
  ok(game.open({station:{idx:2},practice200:true}));
  tap(114,174);tick(29200);tap(114,174);tap(280,175);at(0);tap(125,181);at(1);
  tap(325-state().s.thick,174);at(2);drag([98,265],[216,168]);at(3);
  ok.equal(state().s.grade,3);console.log('PASS alternating taps',width);game.close();
  ok.equal(Marks311.grade(2,[true,true,true],35,true).stars,3);
  ok.equal(Marks311.grade(2,[true,false,true],35,true).stars,2);
  for(const [delay,x,y,end] of [[0,0,175,216],[15200,0,175,216],[0,16,175,216],[0,0,225,216],[0,0,175,265],[23000,0,175,216],[0,23,175,216]]){
   ok(game.open({station:{idx:2},practice200:true}));
   drag([98,y],[255,y],[134,y],[245,y]);at(1);tick(delay);
   const cut=325-state().s.thick+x;drag([240,171],[cut,171]);at(2);
   drag([98,265],[end,168]);at(3);
   const r=state().s;ok.equal(r.grade,delay>22000||x>20?2:3);console.log(width,delay,x,y,end,r.grade,r.reason);game.close()
  }
  continue
 }
 for(idx of dishes){
  const practice={station:{idx},practice200:true},start=paid.length;
  ok(game.open(practice));ok(!game.open(practice));down(192,153);tick(164);emit('down',50,99,55);emit('cancel',190,143);up(190,144);at(0);
  doc.hidden=true;doc.visibilitychange();tick(900);doc.hidden=false;doc.visibilitychange();at(0);
  game.close();ok(!tab.open);ok.equal(frames.size,0);
  ok(game.open(practice));write=index===1;play();write=false;ok.equal(paid.length,start);ok(!get('again230').hidden);
  const retry=get('again230').onclick;retry();tries++;at(0);play(true);ok.equal(paid.length,start);
  retry();play(false,true);get('quit220').onclick();tick(100);ok(!game.active);ok(!tab.open);
  ok(game.open({station:{idx}}));live=false;game.check();ok(!game.active);voided++;live=true;
  ok(game.open({station:{idx}}));play();up(200,150);ok(!game.active);ok(!tab.open);ok.equal(paid.length,start+1);ok.equal(paid.at(-1),3);
 }
 console.log('pass',width,dishes.length,'recipes',paid.length,'served',chimes,'stage scores',loss,'imperfect steps')
}
console.log({count,stars,partial,voided,tries});
if(art)(async()=>{
 const sharp=require('sharp');
 for(const [name,svg] of images)await sharp(Buffer.from(svg)).png().toFile(art+'/'+name+'.png');
 console.log(images.length,'renders')
})().catch(e=>{console.error(e);process.exitCode=1});

