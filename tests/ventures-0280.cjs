// Run in release root. Uses stub DOM and clock with actual simulation and save code.
// node tests/ventures-0280.cjs b 41 top idle 1502 0    (last arg is business id, 0-7)
// SINGLE=1 restricts the Central team. HOUSE=1 sets its format to dine-in.
// LONG=1 SWITCH=1 first finishes a short contract then runs up to three days at high pace.
// AUDIT=1 node tests/ventures-0280.cjs b 41 top idle 1502 0
// SC='story&school=venture&area=central' node tests/ventures-0280.cjs
// LEGACY can point to a v0.27 MKCHAIN6 sample with no pending offline time.
const mode110=process.argv[2]||'guide'
const fs=require('fs'),vm=require('vm')
let seed=+(process.argv[3]||41);Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
let nodes={},store={}
function mock(){let a;const cl=new Set(),props={nodeType:1,width:390,height:844,style:{setProperty(){},removeProperty(){}},dataset:{},classList:{contains:k=>cl.has(k),toggle:(k,v)=>v?cl.add(k):cl.delete(k),add:k=>cl.add(k),remove:k=>cl.delete(k)},children:new Proxy([],{get(o,k){return o[k]??(o[k]=mock())}}),innerHTML:'',innerText:'',textContent:'',value:'',hidden:false,open:false,querySelectorAll:s=>s=='button'?[mock(),mock()]:s=='.mk-meter'?Array.from({length:20},mock):[],querySelector:s=>node(s),measureText:s=>({width:s.length*17}),getBoundingClientRect:()=>({top:0,left:0,right:390,bottom:844,width:390,height:844}),getContext:()=>mock(),cloneNode:mock,remove(){},click(){},then:undefined};a=new Proxy(function(){return a},{get(o,k){if(k===Symbol.toPrimitive)return ()=>0;return k in props?props[k]:a},set(o,k,v){props[k]=v;return true}});return a}
let node=k=>nodes[k]??=mock(),noop=()=>{},mode=process.env.SC||'story';
Object.assign(globalThis,{window:globalThis,self:globalThis,document:{hidden:false,addEventListener:noop,removeEventListener:noop,body:mock(),head:mock(),documentElement:mock(),getElementById:k=>k==='hire270'&&lateButton?null:node(k),createElement:()=>{let n=mock();n.showModal=()=>n.open=true;n.close=()=>n.open=false;Object.defineProperty;const o=new Proxy(n,{set(a,k,v){if(k==="id")nodes[v]=o;a[k]=v;return true}});return o},createElementNS:mock,querySelectorAll:()=>[],querySelector:s=>s.includes('.show')?null:node(s.replace(/^#/,''))},innerWidth:390,innerHeight:844,devicePixelRatio:1,requestAnimationFrame:noop,cancelAnimationFrame:noop,matchMedia:()=>({matches:false,addEventListener:noop}),getComputedStyle:mock,location:new URL('https://localhost/?play='+mode),addEventListener:noop,removeEventListener:noop,Image:class{},ResizeObserver:class{observe(){}},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},setInterval:noop,setTimeout:noop,mock,node})
let h=fs.readFileSync('index.html',"utf8").replace(/<script src="\.\/([\w.-]+)"><\/script>/g,(_,p)=>'<script>'+fs.readFileSync(p,'utf8')+'</script>')
let lateButton=h.indexOf('id='+String.fromCharCode(34)+'hire270'+String.fromCharCode(34))>h.indexOf('function opening270()');try{for(let [,s] of [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].slice(0,4)){
s=s.replace('Mn=new il({antialias:!0,powerPreference:"high-performance"})','Mn=mock()').replace('Er();init3();bootChain();','globalThis.inspectGame=x=>eval(x);Er();init3();bootChain();')
s=s.replace("const p=pos.set(x,y,z).project(Xt);","const p={x:x/12,y:-z/10,z:0};").replace("const followTags=mkLabels();","const followTags=globalThis.testLabels=mkLabels();").replace("tags.set(g,b);layer.append(b);","tags.set(g,b);globalThis.testTags=tags;layer.append(b);")
s=s.replace("layer.addEventListener('click',chooseSite,true);","layer.addEventListener('click',chooseSite,true);globalThis.handUI={plates,rings,note,dropSites,tags,chooseSite,outside,reset,active:()=>touch};")
vm.runInThisContext(s,{displayErrors:false})}
lateButton=false;let C=meowCompany,A=__proto3d,D=inspectGame,sim=t=>A.advance(t),status=()=>{let w=C.summary();return [w.current,Math.round(w.cash),w.shops.map(s=>[s.closed,s.staff,Math.round(s.receipts),s.servers,s.seats])]}
let ok=require('node:assert/strict'),W=D("mkWorld"),H=D('hands65'),shop=()=>W.here522(),R=A.stations;
const S=D('shift160'), B=D('boss140'),Cw=D('crew70'),L=D('school110')
// Opt-in tests never read browser storage. SC only builds one of the two isolated trial venues.
if(mode.includes('school=venture')){
 const central=mode.includes('area=central'),id=central?7:0;
 const dlg=node('mk-chain'),click=mk=>dlg.onclick({target:{closest:()=>({dataset:{mk}})}}),text=()=>node('main').innerHTML;
 ok.equal(W.current,+central);
 ok.equal(W.summary().shops.length,2);ok(W.summary().shops[1].profile.net>0);
 if(!central){ok(!W.venture280('open',2).reason);ok(!text().includes('先開一間已營業嘅分店'))}
 ok(dlg.open&&text().includes('揀一門新生意'));ok(!shop().open270);
 const cash=W.treasury110;
 click('biz280:open:'+id);ok(text().includes('確認啟用'));ok.equal(W.treasury110,cash);
 click('venture');ok.equal(W.treasury110,cash);
 click('biz280:open:'+id);click('seal280');click('seal280');
 ok(text().includes('睇清楚先簽'));ok.equal(W.treasury110,cash-Venture280.catalog[id].cost);
 click('biz280:offer:'+id);ok(text().includes('失手退回'));click('seal280');
 ok(shop().biz280.job);ok(text().includes('今日實做'));click('close');
 let ms=0;performance.now=()=>ms;
 for(let k=0;k<185;k++){ms+=500;sim(.5)}
 ok(shop().biz280.last);ok(!shop().biz280.job);D("mkPage.show('home')");ok(text().includes('查看結算'));
 click('venture');ok(text().includes('扣回投入後'));
 D("mkPage.show('road')");ok(text().includes('專屬投資同合約'));click('venture');ok(text().includes('扣回投入後'));
 D("mkPage.show('ledger')");ok(text().includes('專屬業務'));
 ok.deepEqual(Object.keys(store),[]);
 console.log('Trial OK',mode,shop().biz280.last);process.exit(0)
}
if(process.env.LEGACY){
 const code=fs.readFileSync(process.env.LEGACY,'utf8').trim();
 const parse=x=>JSON.parse(JSON.parse(Buffer.from(x.slice(9),'base64').toString()).body);
 const old=parse(code);ok(A.importSaveCode(code).ok);
 let z=old.shops[0].talent100,t=shop().talent100;
 for(const k of ['grid270','slots270','credit','bank'])ok.deepEqual(t[k],z[k]);
 ok.equal(W.treasury110,old.hq);ok.equal(D('q'),old.cash);ok.equal(W.current,old.current);
 const e=shop().keep250?.[1];
 if(z.v[2]===4&&old.shops[0].raw.P.serviceCount===5){ok.equal(e,5);ok.equal(D('$e.length'),5)}
 ok(A.importSaveCode(A.exportSaveCode()).ok);
 console.log('Legacy OK',old.shops.length,z.v,t.v,shop().keep250,D('$e.length'));process.exit(0)
}

const stage=process.argv[4]||'early',style=process.argv[5]||'owner',duration=+(process.argv[6]||300)
const code=s=>'MKCHAIN6.'+Buffer.from(MKRules.pack(s)).toString('base64')
node('mk-skip').onclick()
const build=process.argv[7]||'none';
const parse=str=>JSON.parse(JSON.parse(Buffer.from(str.slice(9),'base64').toString()).body);
const x=stage==='early'?parse(fs.readFileSync(process.env.EARLY_SAVE,'utf8')):D(({mid:'sampleStory121()',late:'trialStore130()',max:'sampleStory125()',top:'sampleStory125()'})[stage])
const own=x.owner110;own.keepPoints260=own.keptPaths260=0;if(stage==='top')own.service=Owner110.maxXP
const t=x.shops[0].talent100;
t.v=[0,0,0];t.slots=[null,null,null];t.bank=t.credit=0;x.rest=0;
if(stage==='top'&&process.env.CHAIN_SAVE){
 const w=parse(fs.readFileSync(process.env.CHAIN_SAVE,'utf8'));
 x.shops.push(...w.shops.slice(1));
 x.team.people.push(...w.team.people.filter(p=>p.site));
 for(const [i,s] of x.shops.entries()){
  s.stars130=1;
  if(i){s.raw.P.serviceCount=s.raw.serviceCount=1;s.till=30000}
 }
}
x.time=Date.now();x.hq=5500000;
const imp=A.importSaveCode(code(x));ok(imp.ok,imp.why)
D('business60.close();Vt=false;Dr("overview")')
own.legacy=false;W.owner110.legacy=false;Object.assign(W.lesson,{start220:true,gift200:true,rounds220:3,solo180:3,done:true,skip:true});
shop().keep250=[0,0];if(stage==='top'&&!process.env.CHAIN_SAVE){Paths270.sync=w=>w.owner110.district270=7;W.owner110.district270=7;}
ok(D("modern220()"));
const id=+process.argv[7]||0;
const here=()=>W.here522(),proof=(op,id)=>W.venture280(op,id),confirm=(op,id)=>{const a=proof(op,id);ok(!a.reason,op+': '+a.reason);ok(W.sign280(op,id,a.stamp),'failed '+op);ok(!W.sign280(op,id,a.stamp),'stale '+op)};
let mocktime=0;performance.now=()=>mocktime;
function run(secs){for(let n=0;n<secs*2;n++){mocktime+=500;sim(.5)}}
const rec=W.record;let paid=0,extra=0,ship=0,ontime=0;
W.record=(a,b,t)=>{if(t.ship)ship++;if(t.biz280!=null){extra++;if(t.ontime)ontime++}paid++;return rec(a,b,t)}
let z=here();
z.stars130=1;
if(id>=4){
 ok(W.openNext(1,0,process.env.HOUSE?'house':'ship',1));D('mkTrip.skip();business60.close();Vt=false;Dr("overview")');
 ok(A.hireChef(R[0],true));run(1);
 if(!process.env.SINGLE)for(const s of R.filter(s=>s.unlocked&&!s.chefHired))ok(A.hireChef(s,true));
 D('ic("hire")');run(1);ok(!here().open270);
 z=here();z.stars130=1;D('tt(45000)')
}
if(id===2){ok(W.openNext(1,0,'house',1));D('mkTrip.skip()');ok(A.hireChef(R[0],true));D('ic("hire")');run(2);ok(W.visit(0));D('mkTrip.skip()');z=here()}
const cash=()=>W.treasury110+D('q');
if(process.env.SPLIT){
 ok.equal(id,0);const x=parse(A.exportSaveCode());x.hq=25000;x.cash=x.shops[0].till=59999;
 ok(A.importSaveCode(code(x)).ok);const old=cash();
 ok(proof('open',0).reason);ok(!W.sign280('open',0,'unquoted'));ok.equal(cash(),old);
 D('tt(64500)');ok(!proof('open',0).reason);confirm('open',0);
 ok.equal(W.treasury110,0);ok.equal(D('q'),9500);ok(proof('offer',0).reason);
 const restore=A.exportSaveCode();ok(A.importSaveCode(restore).ok);
 ok.equal(D('q'),9500);ok.equal(W.treasury110,0);
 console.log('PASS split funding, blocked overspend, protected 5k');process.exit(0)
}
const start=cash();confirm('open',id);ok.equal(Math.round(start-cash()),Venture280.catalog[id].cost);
confirm('offer',id);ok.equal(Math.round(start-cash()),Venture280.catalog[id].cost+Venture280.terms(id,0).fee);
ok(proof('rest',id).reason);if(process.env.FAST)confirm('pace',id);
if(process.env.AUDIT){
 ok.equal(id,0);
 let p=here().biz280;const hq=W.treasury110;
 ok(proof('big',0).reason);p.job.left=1;run(2);
 ok(!p.job);ok.equal(p.last.won,false);ok.equal(p.last.amount,9000);
 ok.equal(W.treasury110,hq+9000);run(2);ok.equal(W.treasury110,hq+9000);ok(proof('offer',0).reason);
 ok(W.save());ok(A.importSaveCode(A.exportSaveCode()).ok);ok.equal(W.treasury110,hq+9000);
 confirm('rest',0);confirm('open',0);ok.equal(W.treasury110,hq+9000);ok(proof('offer',0).reason);
 p=here().biz280;p.cool=0;
 confirm('offer',0);p.job.n=p.job.direct=31;
 const due=W.treasury110;
 ok(W.openNext(1,0,'ship',1));D('mkTrip.skip()');
 ok(A.hireChef(R[0],true));D('ic("hire")');run(60);
 ok(W.visit(0));D('mkTrip.skip()');p=here().biz280;
 ok(p.last.won);ok.equal(p.last.amount,15000);ok.equal(p.wins,1);ok(p.last.remote>.9);
 const once=W.treasury110;run(5);ok.equal(W.treasury110,once);
 run(85);p.cool=0;confirm('big',0);confirm('pace',0);
 p.job.left=5;p.job.n=p.job.direct=60;run(6);ok.equal(p.job.round,1);ok.equal(p.job.n,0);
 p.job.n=p.job.direct=60;p.job.left=1;run(2);ok.equal(p.job.round,2);
 p.job.n=p.job.direct=59;
 ok(W.save());const realNow=Date.now;let clock=realNow();Date.now=()=>clock;W.pause();clock+=7200*1000;W.resume();
 p=here().biz280;ok.equal(p.wins,2);ok.equal(p.last.amount,51000);ok.equal(p.last.round,2);
 ok.equal(p.last.n,60);ok(p.last.remote>.9);
 const end=W.treasury110;W.resume();ok.equal(W.treasury110,end);
 ok(A.importSaveCode(A.exportSaveCode()).ok);ok.equal(here().biz280.wins,2);ok.equal(W.treasury110,end);
 const bad=parse(A.exportSaveCode());bad.shops[0].biz280.focus=7;ok(!A.importSaveCode(code(bad)).ok);
 ok.equal(W.treasury110,end);
 console.log('PASS failure, cooldown, paid equipment, remote, day reset, offline, corruption and no repeat settlements');process.exit(0)
}

run(9);ok(W.save());let exp=A.exportSaveCode();ok(A.importSaveCode(exp).ok);z=here();ok(z.biz280.job);if(process.env.LONG){
 run(1493);ok(here().biz280.wins);ok(W.save());ok(A.importSaveCode(A.exportSaveCode()).ok);
 confirm('big',id);paid=extra=ship=ontime=0;
 if(process.env.SWITCH&&here().biz280.mode===0)confirm('pace',id);
 run(1500);
 if(here().biz280.job){ok.equal(here().biz280.job.round,1);ok(W.save());ok(A.importSaveCode(A.exportSaveCode()).ok);run(3002)}
}else run(duration-9);
ok(W.save());ok(A.importSaveCode(A.exportSaveCode()).ok);
z=here();const u=z.biz280;
console.log(JSON.stringify({id,seed:process.argv[3],sales:paid,ship,extra,ontime,progress:u.job?.n,win:u.wins,last:u.last?.n,till:Math.round(D('q')),cash:Math.round(cash()-start+Venture280.catalog[id].cost),uses:u.used,passed:u.last?.won}));
process.exit(0)

}catch(e){console.error(e.stack.split('\n').map(x=>x.slice(0,215)).slice(0,11).join('\n'));process.exitCode=1}
