// node tests/art-0240.cjs
const fs=require('fs'),vm=require('vm')
let seed=+(process.argv[5]||41);Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
let nodes={},store={}
function mock(){let a;const cl=new Set(),props={nodeType:1,width:390,height:844,style:{setProperty(){},removeProperty(){}},dataset:{},classList:{contains:k=>cl.has(k),toggle:(k,v)=>v?cl.add(k):cl.delete(k),add:k=>cl.add(k),remove:k=>cl.delete(k)},children:new Proxy([],{get(o,k){return o[k]??(o[k]=mock())}}),innerHTML:'',innerText:'',textContent:'',value:'',hidden:false,open:false,querySelectorAll:s=>s=='button'?[mock(),mock()]:s=='.mk-meter'?Array.from({length:20},mock):[],querySelector:s=>node(s),measureText:s=>({width:s.length*17}),getBoundingClientRect:()=>({top:0,left:0,right:390,bottom:844,width:390,height:844}),getContext:()=>mock(),cloneNode:mock,remove(){},click(){},then:undefined};a=new Proxy(function(){return a},{get(o,k){if(k===Symbol.toPrimitive)return ()=>0;return k in props?props[k]:a},set(o,k,v){props[k]=v;return true}});return a}
let node=k=>nodes[k]??=mock(),noop=()=>{},mode='story&school=walk&look=art';
Object.assign(globalThis,{window:globalThis,self:globalThis,document:{hidden:false,addEventListener:noop,removeEventListener:noop,body:mock(),head:mock(),documentElement:mock(),getElementById:node,createElement:()=>{let n=mock();n.showModal=()=>n.open=true;n.close=()=>n.open=false;Object.defineProperty;const o=new Proxy(n,{set(a,k,v){if(k==="id")nodes[v]=o;a[k]=v;return true}});return o},createElementNS:mock,querySelectorAll:()=>[],querySelector:s=>s.includes('.show')?null:node(s.replace(/^#/,''))},innerWidth:390,innerHeight:844,devicePixelRatio:1,requestAnimationFrame:noop,cancelAnimationFrame:noop,matchMedia:()=>({matches:false,addEventListener:noop}),getComputedStyle:mock,location:new URL('https://localhost/?play='+mode),addEventListener:noop,removeEventListener:noop,Image:class{},ResizeObserver:class{observe(){}},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},setInterval:noop,setTimeout:noop,mock,node})
let h=fs.readFileSync(process.argv[3]||"index.html","utf8").replace(/<script src="\.\/([\w.-]+)"><\/script>/g,(_,p)=>'<script>'+fs.readFileSync(require('path').resolve(require('path').dirname(process.argv[3]||"index.html"),p),'utf8')+'</script>')
try{for(let [,s] of [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].slice(0,4)){
s=s.replace('Mn=new il({antialias:!0,powerPreference:"high-performance"})','Mn=mock()').replace('Er();init3();bootChain();','globalThis.inspectGame=x=>eval(x);Er();init3();bootChain();')
s=s.replace("const p=pos.set(x,y,z).project(Xt);","const p={x:x/12,y:-z/10,z:0};").replace("const followTags=mkLabels();","const followTags=globalThis.testLabels=mkLabels();").replace("tags.set(g,b);layer.append(b);","tags.set(g,b);globalThis.testTags=tags;layer.append(b);")
vm.runInThisContext(s,{displayErrors:false})}
let click=k=>node("sig522").onclick({target:{closest:()=>({dataset:{n:k}})}}),show=()=>inspectGame("special.show()"),sig=()=>inspectGame("mkWorld.here522().sig"),C=meowCompany,A=__proto3d,D=inspectGame,sim=t=>A.advance(t),status=()=>{let w=C.summary();return [w.current,Math.round(w.cash),w.shops.map(s=>[s.closed,s.staff,Math.round(s.receipts),s.servers,s.seats])]}
let ok=require('node:assert/strict'),W=D("mkWorld"),H=D('hands65'),shop=()=>W.here522(),R=A.stations;let c150=D('Rn'),rig150=c150.rig150,skin150=rig150.skin,g150=skin150.geometry,p150=g150.attributes.position;
const atelier=D('hk240()')
const caps={wood:2,bar:1,table:4,booth:4,large:6,long:8}
const all=[...Object.keys(caps),...atelier.types,'rack','chop','pot','wok','stove','steam','teacup']
ok.equal(new Set(all).size,22)
for(const id of all){
 const g=atelier.shape(id),copy=atelier.shape(id)
 let tris=0,x=0,z=0
 ok.notEqual(g,copy)
 g.children.forEach((o,i)=>{
   ok.equal(o.geometry,copy.children[i].geometry);ok(D("js").has(o.geometry))
   if(!o.material.vertexColors)return
   const f=o.geometry.index.array,{position:p,normal:n,color:c}=o.geometry.attributes
   ok.equal(p.count,n.count);ok.equal(n.count,c.count)
   ok(f.every(t=>t<p.count))
   ok(p.array.every(Number.isFinite)&&n.array.every(Number.isFinite)&&c.array.every(Number.isFinite))
   tris+=f.length/3
   for(let j=0;j<p.count;j++){x=Math.max(x,Math.abs(p.getX(j)));z=Math.max(z,Math.abs(p.getZ(j)))}
 })
 ok(tris>100&&tris<23000,id+' triangles '+tris)
 const item=D('dn')[caps[id]?id:'chair']
 if(caps[id]){ok.equal(item.capacity,caps[id]);ok.equal(D('mkSeatSlots')(id).length,item.capacity)}
 if(caps[id]||atelier.types.includes(id))ok(x*2<=item.w+.006&&z*2<=item.d+.006,'bounds '+id+' '+[x,z])
 if(process.env.SIZE240)console.log(id,tris,(2*x).toFixed(2),(2*z).toFixed(2),item.w,item.d)
}
ok(D('artDemo240'))
D('Dr("boss");boss140.tick(.04);boss140.draw()')
let count=0
for(const [i,len] of [2,6,6,9].entries()){
 node('cat240-'+i).onclick()
 for(let j=0;j<len;j++){
  global.innerWidth=j%2?844:390;global.innerHeight=j%2?390:844
  D("boss140.tick(.06);boss140.draw()")
  ok.equal(c150.group.visible,i===0)
  ok(node('count240').textContent.startsWith((j+1)+' / '+len))
  ok.equal(D('pour240'),!i&&!j)
  count++
  node('next240').onclick()
 }
 node('prev240').onclick();ok(node('count240').textContent.startsWith(len+' / '+len))
}
node('cat240-0').onclick();D("boss140.tick(.05);boss140.draw()")
node('leave140').onclick()
ok(!D('pour240'));ok.equal(c150.group.parent,D('K'));ok(c150.group.visible)
ok(!Object.keys(store).some(k=>/story/.test(k)))
console.log(count,'gallery views, portrait and landscape, exit OK')
// Release the mock sample shop to test import with unoccupied tables.
D("cn.forEach(t=>{t.customer=null;t.state='free'})")
for(let i=0;i<9;i++){
 const save=D('mkStarter()')
 D('mkLoadFloor')(save)
 D('L0')('chair',2.5,2.5,0,i)
 const saved=D('Ko()')
 D('mkLoadFloor')(saved)
 ok.equal(D('pn.at(-1).style240'),i)
 ok.equal(D('pn.at(-1).group').name,'冰室 · '+atelier.types[i])
 ok.equal(D('cn.length'),3)
}
ok.equal(D('seatSkin240(-1)+seatSkin240(null)+seatSkin240(99)+seatSkin240("4")'),0)
console.log('9/9 skins persisted, legacy plans and invalid IDs OK')

D("mkEditor.open()")
node('ml-add-chair').onclick()
ok.equal(node('ml-chair240').hidden,false)
for(let i=0;i<9;i++){
 ok(node('ml-tone240').textContent.includes(atelier.labels[i]))
 node('ml-chair240').onclick()
}
node('ml-undo').onclick()
ok(node('ml-tone240').textContent.includes(atelier.labels[8]))
node('ml-cancel').onclick()
console.log('Editor: 9 thumbnails, free style change and undo OK')
}catch(e){console.error(e.stack.split('\n').filter(s=>s.length<500).slice(0,12).join('\n'));process.exitCode=1}
