// From repo root run node tests/hero-0140.cjs main and node tests/hero-0140.cjs walk
const fs=require('fs'),vm=require('vm')
let seed=+(process.argv[5]||41);Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
let nodes={},store={}
function mock(){let a;const cl=new Set(),props={nodeType:1,width:390,height:844,style:{setProperty(){},removeProperty(){}},dataset:{},classList:{contains:k=>cl.has(k),toggle:(k,v)=>v?cl.add(k):cl.delete(k),add:k=>cl.add(k),remove:k=>cl.delete(k)},children:new Proxy([],{get(o,k){return o[k]??(o[k]=mock())}}),innerHTML:'',innerText:'',textContent:'',value:'',hidden:false,open:false,querySelectorAll:s=>s=='button'?[mock(),mock()]:s=='.mk-meter'?Array.from({length:20},mock):[],querySelector:s=>node(s),measureText:s=>({width:s.length*17}),getBoundingClientRect:()=>({top:0,left:0,right:390,bottom:844,width:390,height:844}),getContext:()=>mock(),cloneNode:mock,remove(){},click(){},then:undefined};a=new Proxy(function(){return a},{get(o,k){if(k===Symbol.toPrimitive)return ()=>0;return k in props?props[k]:a},set(o,k,v){props[k]=v;return true}});return a}
let node=k=>nodes[k]??=mock(),noop=()=>{},mode=process.argv[2]==='walk'?'story&school=walk':'story';
Object.assign(globalThis,{window:globalThis,self:globalThis,document:{hidden:false,addEventListener:noop,removeEventListener:noop,body:mock(),head:mock(),documentElement:mock(),getElementById:node,createElement:()=>{let n=mock();n.showModal=()=>n.open=true;n.close=()=>n.open=false;Object.defineProperty;const o=new Proxy(n,{set(a,k,v){if(k==="id")nodes[v]=o;a[k]=v;return true}});return o},createElementNS:mock,querySelectorAll:()=>[],querySelector:s=>s.includes('.show')?null:node(s.replace(/^#/,''))},innerWidth:390,innerHeight:844,devicePixelRatio:1,requestAnimationFrame:noop,cancelAnimationFrame:noop,matchMedia:()=>({matches:false,addEventListener:noop}),getComputedStyle:mock,location:new URL('https://localhost/?play='+mode),addEventListener:noop,removeEventListener:noop,Image:class{},ResizeObserver:class{observe(){}},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},setInterval:noop,setTimeout:noop,mock,node})
let h=fs.readFileSync(process.argv[3]||"index.html","utf8").replace(/<script src="\.\/([\w.-]+)"><\/script>/g,(_,p)=>'<script>'+fs.readFileSync(require('path').resolve(require('path').dirname(process.argv[3]||"index.html"),p),'utf8')+'</script>')
try{for(let [,s] of [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].slice(0,4)){
s=s.replace('Mn=new il({antialias:!0,powerPreference:"high-performance"})','Mn=mock()').replace('Er();init3();bootChain();','globalThis.inspectGame=x=>eval(x);Er();init3();bootChain();')
s=s.replace("const p=pos.set(x,y,z).project(Xt);","const p={x:x/12,y:-z/10,z:0};").replace("const followTags=mkLabels();","const followTags=globalThis.testLabels=mkLabels();").replace("tags.set(g,b);layer.append(b);","tags.set(g,b);globalThis.testTags=tags;layer.append(b);")
vm.runInThisContext(s,{displayErrors:false})}
let click=k=>node("sig522").onclick({target:{closest:()=>({dataset:{n:k}})}}),show=()=>inspectGame("special.show()"),sig=()=>inspectGame("mkWorld.here522().sig"),C=meowCompany,A=__proto3d,D=inspectGame,sim=t=>A.advance(t),status=()=>{let w=C.summary();return [w.current,Math.round(w.cash),w.shops.map(s=>[s.closed,s.staff,Math.round(s.receipts),s.servers,s.seats])]}
let ok=require('node:assert/strict'),W=D("mkWorld"),H=D('hands65'),shop=()=>W.here522(),R=A.stations;if(!process.env.FRESH)node('mk-skip').onclick();const trial=process.argv[2]==='walk',n140=D('boss140'),at=()=>D('Rn.group.position.clone()')
if(trial)ok.equal(n140.mode,'pose')
else D('Dr("boss")')
const start=Object.keys(store).map(k=>[k,store[k]])
ok.equal(n140.mode,'pose')
for(const bad of [' ','<img>','123456789','\u202e阿','😀'])ok.equal(W.rename140(bad),false)
let oldCash=D("q");node('name140').value='港喵203';node('save140').onclick();ok.equal(W.name140,'港喵203');ok.equal(D('q'),oldCash)
const rest=at()
node('walk140').onclick();ok.equal(n140.mode,'walk')
const nav=D('mkWalkMap')
let count=0
function frames(n){
 for(let i=0;i<n;i++){
   let a=at();n140.tick([.013,.05,.032,.18,.021][i%5]);const b=at()
   ok(nav.free(a.x,a.z,b.x,b.z),'crossed blocked segment')
   ok(b.distanceTo(a)<=.311,'teleport');count++
 }
}
const edge=D('mkEdge()')
node('counter140').onclick();frames(125);ok(Math.abs(at().z+3.16)<.04)
for(const t of D('cn')){n140.go(t.x,t.z);frames(230);ok(Math.hypot(at().x-t.x,at().z-t.z)<2.3,'cannot approach table')}
node('gate140').onclick();frames(180);ok(at().z>=edge+.5)
const joy=node('joy140')
function stick(x,y){return {pointerId:15,clientX:195+x,clientY:422+y}}
joy.onpointerdown(stick(0,-41));frames(22)
for(let i=0;i<30;i++){joy.onpointermove(stick(60*Math.cos(i*2.3),60*Math.sin(i*2.3)));frames(15)}
joy.onpointercancel(stick(0,0));let end=at();frames(12);ok(end.equals(at()))
node('pose140').onclick();ok(rest.equals(at()));node('leave140').onclick();ok.equal(n140.mode,'')
if(trial)ok.deepEqual(Object.keys(store).map(k=>[k,store[k]]),start)
else {
 let save=A.exportSaveCode();ok(W.rename140('第二名'));ok(A.importSaveCode(save).ok);ok.equal(W.name140,'港喵203')
}
console.log('OK',count,'frames',D('cn.length'),'tables',trial?'preview, no writes':'main save round trip')
}catch(e){console.error(e.stack.split('\n').filter(s=>s.length<500).slice(0,12).join('\n'));process.exitCode=1}
