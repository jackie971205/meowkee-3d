// From repo root run node tests/model-0150.cjs main and node tests/model-0150.cjs walk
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
let ok=require('node:assert/strict'),W=D("mkWorld"),H=D('hands65'),shop=()=>W.here522(),R=A.stations;if(!process.env.FRESH)node('mk-skip').onclick();let c150=D('Rn'),rig150=c150.rig150,skin150=rig150.skin,g150=skin150.geometry,p150=g150.attributes.position;
function connected150(which){
 rig150.pose(1,.016,0,false,which,0)
 const edge=new Map(),a=g150.index.array,used=new Set(a),root=Array.from({length:p150.count},(_,i)=>i);
 function find(x){while(x!==root[x]){root[x]=root[root[x]];x=root[x]}return x}
 for(let i=0;i<a.length;i+=3){
  for(let d=0;d<3;d++){
   const x=a[i+d],y=a[i+(d+1)%3];
   ok.notEqual(x,y);root[find(x)]=find(y)
   const key=Math.min(x,y)*p150.count+Math.max(x,y);
   const e=edge.get(key)||[0,0];e[0]++;e[1]+=x>y?1:-1;edge.set(key,e)
  }
 }
 ok.equal(new Set([...used].map(find)).size,1,'separate islands');
 for(const [num,dir] of edge.values()){ok.equal(num,2,'hole or non-manifold edge');ok.equal(dir,0,'winding')}
 ok.equal(used.size-edge.size+a.length/3,2);
 console.log(which?'portrait':'walking',used.size,'vertices',a.length/3,'triangles, closed connected surface')
}
connected150(false);connected150(true)
const sz=rig150.links.length-1
for(let i=0;i<sz;i++){
 let sum=0; for(let j=rig150.links[i];j<rig150.links[i+1];j++){sum+=rig150.blend[j];ok(rig150.blend[j]>=0);ok(rig150.boneIds[j]<rig150.ids.length)}
 ok(Math.abs(1-sum)<1e-5)
}
for(const n of [0,1,2,3,0]){
 D('mkWear('+n+');school110.paint()');ok.equal(rig150.uniform,n);
 for(let k=0;k<36;k++){
  rig150.pose(k*.055,.055,k<10?1:0,k>17,true,k>17?.145:0)
  let low=Infinity,high=-99;
  for(let j=1;j<p150.array.length;j+=3){
   const y=p150.array[j];ok(Number.isFinite(y+p150.array[j-1]+p150.array[j+1]));low=Math.min(low,y);high=Math.max(high,y)
  }
  ok(low>-.125&&low<.02,'feet '+low);ok(high>2.3&&high<3,'ears '+high)
 }
}
D('Dr("boss");boss140.tick(.04);boss140.draw()')
ok(D('Rn.group.parent!==K'))
node('walk140').onclick();ok(D('Rn.group.parent===K'));D('boss140.tick(.04);boss140.draw()')
node('pose140').onclick();node('leave140').onclick();ok(D('Rn.group.parent===K'))
console.log('OK • 18 influences, 180 frames, wardrobe, portrait and walk transitions')
}catch(e){console.error(e.stack.split('\n').filter(s=>s.length<500).slice(0,12).join('\n'));process.exitCode=1}
