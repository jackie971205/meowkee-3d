// Exercise the shipping story controller with a controllable clock, including preview saves.
const fs=require('node:fs'),vm=require('node:vm'),ok=require('node:assert/strict')
const src=fs.readFileSync('game.js','utf8')
const code=src.slice(src.indexOf('function mount312()'),src.indexOf('// 0.41.0. Persistent milestones'))
for(const lang of ['hk','tw','cn'])for(const choice of [0,1])for(const demo of [true,false]){
 let t=0,n=0,frozen=false,saves=0,store={},tick,events,vis
 class El{
  constructor(){this.dataset={};this.children=[];this.open=false}
  showModal(){ok(!this.open);this.open=true}
  close(){if(this.open){this.open=false;this.onclose?.()}}
  setAttribute(){}
  append(...x){this.children.push(...x)}
  replaceChildren(){this.children=[]}
  click(){if(!this.disabled)this.onclick?.()}
 }
 function load(){
  const nodes={},de=id=>nodes[id]??=new El();events={}
  const world={owner110:{},lesson:{course330:demo?{done:true,used390:true}:store},save(){saves++;}}
  const document={documentElement:{dataset:{mkLang:lang}},body:{classList:{add(){}}},createElement:()=>new El(),
   querySelector:()=>frozen||Object.values(nodes).some(e=>e.open),addEventListener:(k,f)=>{vis=f}}
  const ctx={window:{mkSlot:'story',addEventListener:(k,f)=>events[k]=f},document,HTMLDialogElement:El,de,performance:{now:()=>t},
   localStorage:{getItem:()=>null,setItem:()=>ok.fail('unexpected global save')},trial110:demo,Ca:new URLSearchParams(),soloDemo180:demo,mapDemo130:demo,
   mkWorld:world,mkHome67:()=>true,tables310:()=>n,school110:{allow:()=>true,level:()=>5},floor170:{engaged:true},crew70:{team:()=>[]},wr:()=>0,
   Jy:{getDelta(){}},Zi:false,Ws:'overview',business60:{},hands65:{working:()=>false,brewing:()=>false},gate330:()=>false,mkTutor:{active:()=>false},
   setInterval:fn=>{tick=fn}}
  vm.runInNewContext(code+';mount312()',ctx);return {de,document}
 }
 const pass=ms=>{for(let i=0;i<ms;i+=250){t+=250;tick()}}
 store.done=store.used390=true
 let {de,document}=load()
 const open=()=>de('book312').open
 pass(2000);ok(!open());n=1;frozen=true;pass(5000);ok(!open());frozen=false
 events.pointerdown({pointerId:2});pass(2000);ok(!open());events.pointerup({pointerId:2})
 pass(1600);ok(open());ok.equal(de('art312').dataset.scene,'0')
 de('auto420').click();pass(10000);ok.equal(de('pos312').textContent,'1 / 4')
 de('auto420').click();document.hidden=true;vis();pass(10000);ok.equal(de('pos312').textContent,'1 / 4')
 document.hidden=false;pass(24000);ok(!de('choose312').hidden);ok(open())
 de('pick312-'+choice).click();pass(13000);ok(!open());pass(8000);ok(!open())
 n=5;pass(2500);ok(open());de('close312').click();pass(2000);ok(!open())
 n=10;pass(2600);ok(!open());n=11;pass(3000);ok(open());pass(30000);ok(!open())
 n=18;pass(3000);ok(open());de('next312').click()
 ok.equal(de('art312').dataset.print,String(choice));ok.match(de('line312').textContent,choice?/茶壺|茶壶/:/眼鏡|眼镜/)
 pass(30000);ok(!open())
 de('open312').click();de('story410').click();ok(!de('keepsake420').hidden)
 ok.equal(de('keepsake420').dataset.print,String(choice));de('episodes312').children[1].click();ok(open())
 pass(10000);ok.equal(de('pos312').textContent,'1 / 4')
 de('close312').click();ok(de('sheet312').open);de('dismiss312').click()
 ok.equal(saves===0,demo);if(!demo)ok.equal(store.album420.seen,15)
 ;({de,document}=load());pass(2000);ok.equal(open(),demo)
}
console.log('PASS automatic episodes, pause, skip, gesture deferral, branches, album, save isolation / HK TW CN')
