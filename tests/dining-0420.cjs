// node tests/dining-0420.cjs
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
s=s.replace(" function diners(v,t,quiet){","globalThis.testMeal420=(...args)=>{for(const p of pools.values())p.n=0;guest(...args)};globalThis.mealProp420=()=>[...pools.entries()].find(([id,p])=>p.n&&['bamboo420','fork420','spoon420'].includes(id))?.[1]?.arr[0]; function diners(v,t,quiet){")
vm.runInThisContext(s,{displayErrors:false})}
let click=k=>node("sig522").onclick({target:{closest:()=>({dataset:{n:k}})}}),show=()=>inspectGame("special.show()"),sig=()=>inspectGame("mkWorld.here522().sig"),C=meowCompany,A=__proto3d,D=inspectGame,sim=t=>A.advance(t),status=()=>{let w=C.summary();return [w.current,Math.round(w.cash),w.shops.map(s=>[s.closed,s.staff,Math.round(s.receipts),s.servers,s.seats])]}
let ok=require('node:assert/strict'),W=D("mkWorld"),H=D('hands65'),shop=()=>W.here522(),R=A.stations;let c150=D('Rn'),rig150=c150.rig150,skin150=rig150.skin,g150=skin150.geometry,p150=g150.attributes.position;
const three=D('D'), rt=D('K'), hs=D('Ha'), served=D('mkDishOnTable'),seat=D('sit420'),mkSeats=D('mkSeatSlots'),rendered=[];
let maxUpper=0,maxFore=0,contacts=0,seated=0,err=0,order=0;
const slots=['wood','bar','table','booth','large','long'];
const existing=Array.from({length:6},(_,i)=>hs({guest400:i,scale:.395}));
const hand=(c,id)=>c[id].getWorldPosition(new three);
for(const type of slots)for(let rot=0;rot<4;rot++){
 const t={type,rot,x:.5,z:-1},pts=mkSeats(type);
 for(let slot=0;slot<pts.length;slot++){
  seated++;
  const a={places:[{t,slots:[slot]}],foods:[]};
  const c=existing[order++%6];seat(c,t,slot);rt.add(c.group);
  const g={table:a,char:c,party:1,state:'eat',timer:4,servedCount:1};
  for(const idx of [0,1,2,3,4,6,8,9,10]){
   const food=served(a,R[idx],0,1);a.foods=[food];g.billItems=[{idx}];g.items=[R[idx]];
   c.dine420.served=undefined;
   for(const time of [0,.36,.78,1.00,1.34,1.75,2.08]){
    globalThis.testMeal420(c,g,time,0,false);
    const a=hand(c,'pawR'),b=hand(c,'pawL');
    ok(Number.isFinite(a.x+b.z+c.head.rotation.x));
    ok(c.lap420.visible&&!c.armR.visible&&!c.armL.visible);
    ok(Math.abs(c.group.position.y+.275*.395-c.dine420.height)<1e-7);
    for(const d of ['L','R']){
     const arm=c['fore'+d],wrist=arm.localToWorld(new three(0,1,0));
     ok(wrist.distanceTo(hand(c,'paw'+d))<1e-6)
     maxUpper=Math.max(maxUpper,c['upper'+d].scale.y*.395);maxFore=Math.max(maxFore,arm.scale.y*.395)
    }
    const obj=globalThis.mealProp420();
    if([4,6,8,10].includes(idx)){
     const grab=obj.localToWorld(new three(0,.193,0));
     const delta=grab.distanceTo(a);
     ok(delta<1e-6,'utensil handle offset '+delta);err=Math.max(err,delta);contacts++
    }
    if(time===1.00){
     const mouth=c.head.localToWorld(new three(0,-.106,.583));
     if([0,1,9].includes(idx)){
      const point=food.cup420.localToWorld(idx===9?new three(.101,.96,0):new three(0,.505,-.283));
      ok(point.distanceTo(mouth)<1e-6,'lip to cup offset '+point.distanceTo(mouth));contacts++
     }else if([4,6,8,10].includes(idx)){
      const point=obj.getWorldPosition(new three);
      ok(point.distanceTo(mouth)<1e-6,'food missed mouth');contacts++
     }
    }
   }
   rt.remove(food);D('mkReleaseMesh')(food)
  }
  rt.remove(c.group)
 }
}
console.log({seated,contacts,maxUpper,maxFore,err});
}catch(e){console.error(e.stack.split('\n').filter(s=>s.length<500).slice(0,12).join('\n'));process.exitCode=1}
