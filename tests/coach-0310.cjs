// Isolated overlay checks. The complete gesture and grade suite lives in craft-0230.
const fs=require('fs'),vm=require('vm'),ok=require('node:assert/strict');
const page=fs.readFileSync('index.html','utf8');
const file=page.match(/src="(.\/(?:dispatch|rules)[\w.-]*\.js)"/)[1];
const code=fs.readFileSync(file,'utf8');
let events=new Map(),id=0,storage=new Map(),moves=0;
class NodeStub{
 constructor(){this.style={};this.children=[];this.handlers={}}
 setAttribute(){}
 append(...list){this.children.push(...list)}
 insertBefore(a){if(a.className==='all340')this.all=a;else this.button=a}
 querySelector(){return this}
 addEventListener(k,fn){this.handlers[k]=fn}
 animate(data){
  ok(data.length>=2);
  for(const pos of data)for(const k of ['left','top'])ok(parseFloat(pos[k])>=0&&parseFloat(pos[k])<=100);
  moves++;return {cancel(){}}
 }
}
const context={HTMLElement:NodeStub,document:{createElement:()=>new NodeStub(),hidden:false},
 matchMedia:()=>({matches:false}),localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
 setTimeout:(f,t)=>{events.set(++id,[f,t]);return id},clearTimeout:i=>events.delete(i)};
const coach=vm.runInNewContext(code.slice(code.indexOf('const CraftCoach310='))+'\nCraftCoach310',context);
ok.equal(coach.cards.length,14);
const box=new NodeStub(),area=new NodeStub();box.open=true;
function wait(ms){ok.equal(events.size,1);const [f,t]=events.get(id);ok.equal(t,ms);events.delete(id);f()}
for(let i=0;i<14;i++){
 const help=coach.bind(box,area,i),[dot,note]=area.children,q=box.button;
 help.start(i);ok.equal(area.children.length,2);
 for(let p=0;p<(i===6?4:3);p++){
  help.step(p);wait(160);ok(!note.hidden&&!dot.hidden);ok(note.textContent.startsWith((p+1)+'/'));
  box.handlers.pointerdown({target:dot});ok(note.hidden);box.handlers.pointerup({target:dot});
  wait(500);ok(!note.hidden);q.onclick();ok(!note.hidden)
 }
 box.all.onclick();for(let j=0;j<coach.cards[i].length;j++){ok(note.textContent.startsWith((j+1)+"/"));wait(1850)}
 help.done();ok(note.hidden&&q.hidden);help.start(i);help.step(0);ok.equal(events.size,0);ok(note.hidden);q.onclick();ok(!note.hidden);
 box.open=false;box.handlers.close();ok(note.hidden);box.open=true;
}
ok.equal(storage.size,14);ok.equal(events.size,0);
console.log('PASS 14 recipes, 43 steps, replay, idle, persistence, closure. Animated paths checked:',moves);

for(const [slot,query] of [['menu',''],['story','?school=bun']]){
 const isolate={...context,window:{mkSlot:slot},URLSearchParams,location:{search:query}};
 const temp=vm.runInNewContext(code.slice(code.indexOf('const CraftCoach310='))+'\nCraftCoach310',isolate);
 const counter=new NodeStub(),board=new NodeStub();counter.open=true;
 const action=temp.bind(counter,board,6);storage.clear();
 action.start(6);action.step(0,'119 90 119 210');wait(160);
 ok.equal(board.children[0].style.left,'29.75%');
 action.step(0,'200 90 200 210');wait(160);
 ok.equal(board.children[0].style.left,'50%');action.done();
 ok.equal(storage.size,0);ok.equal(events.size,0)
}
console.log('PASS practice isolated, moving partial targets');
