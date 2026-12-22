// Run from the game root: node tests/welcome-0480.cjs
const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm');
const html=fs.readFileSync('index.html','utf8');
const scripts=[...html.matchAll(/<script src="\.\/([^"]+)"/g)].map(x=>fs.readFileSync(x[1],'utf8'));
const [staff,start,dispatch,game]=scripts;
const sessions={},local={};
const fixture=game.match(/function trialStore130\(\)\{return .+\}/)[0];
const device=o=>({getItem:k=>o[k]??null,setItem:(k,v)=>o[k]=String(v),removeItem:k=>delete o[k]});
function launch(h,r,wide=false,deny=false){
 const nodes={},listeners={},loads=[],raf=new Map(),keys={};
 const noop=()=>{},context=new Proxy({}, {get:(_,k)=>k==='createRadialGradient'?()=>({addColorStop:noop}):noop});
 const button=()=>({dataset:{},setAttribute(k,v){this[k]=v},getAttribute(k){return this[k]},
  hidden:false,addEventListener:noop,querySelector:()=>({}),querySelectorAll:()=>[],showModal(){this.open=true},close(){this.open=false}});
 const el=id=>{assert(html.includes('id="'+id+'"'),id);return nodes[id]??=button()};
 const w=wide?1366:390,height=wide?768:844;
 Object.assign(el('weather480'),{clientWidth:w,clientHeight:height,getContext:()=>context});
 Object.assign(el('art480'),{naturalWidth:wide?1672:941,naturalHeight:wide?941:1672});
 const add=(k,fn)=>{(listeners[k]??=[]).push(fn)};
 const ctx={console,URL,URLSearchParams,Date:class extends Date{getHours(){return h}},Math:Object.create(Math),
  location:{href:'https://example.org/?v=0480',search:'?v=0480&theme=a&scene=c',replace:noop},
  navigator:{languages:['zh-HK']},document:{head:{append:o=>loads.push(o.href)},documentElement:{dataset:{}},getElementById:el,createElement:button,addEventListener:add},
  localStorage:deny?{getItem(){throw Error()},setItem(){throw Error()}}:device(local),sessionStorage:device(sessions),
  addEventListener:add,innerWidth:w,innerHeight:height,devicePixelRatio:3,matchMedia:q=>({matches:wide&&q.includes('aspect-ratio')}),
  requestAnimationFrame:f=>{raf.set(f,f);return f},cancelAnimationFrame:id=>raf.delete(id),setTimeout,clearTimeout,performance,TextDecoder,TextEncoder,atob,btoa};
 ctx.window=ctx;ctx.Math.random=()=>r;
 vm.createContext(ctx);
 for(const s of scripts)vm.runInContext(s,ctx,{displayErrors:false});
 const run=expr=>vm.runInContext(expr,ctx,{displayErrors:false});
 const emit=(event,args)=>listeners[event]?.forEach(fn=>fn(args));
 emit('DOMContentLoaded');
 const id=run('mkTheme480');
 assert.equal(loads.length,2);assert(loads[0].includes('welcome-'+id+(wide?'w':'')+'-'));
 assert.equal(el('art480').src,run('mkArt480[mkTheme480]'));
 assert.equal(el('wide480').srcset,run('mkArt480[mkTheme480+"w"]'));
 for(const file of loads)assert(fs.statSync(file).size>50000);
 assert.equal(raf.size,1);for(const fn of [...raf.values()])fn(100);
 el('arcade480').onclick();assert(el('labs480').open);
 el('labs480').close();el('bulletin480').onclick();assert(el('news480').open);
 el('news480').close();ctx.document.hidden=true;emit('visibilitychange');assert(!raf.size);
 return {id,el,run,emit}
}
let a=launch(9,.22);
assert.equal(a.id,'b');assert.equal(a.el('enter480').textContent,'進入遊戲');
assert(a.el('resume480').hidden);assert.equal(a.el('sound480')['aria-pressed'],'false');
for(const [hour,expected] of [[0,[70,20,10]],[5,[70,20,10]],[6,[10,70,20]],[11,[10,70,20]],[12,[20,30,50]],[17,[20,30,50]],[18,[65,10,25]],[22,[65,10,25]],[23,[70,20,10]]]){
 const pick=a.run('mkSelect480');
 const counts=[0,0,0];for(let i=0;i<100;i++){
  counts['abc'.indexOf(pick(hour,'',(i+.5)/100))]++;
  for(const tag of 'abc')assert.notEqual(pick(hour,tag+tag,i/100),tag)
 }
 assert.deepEqual(counts,expected)
}
assert.equal(launch(9,.22,true).id,'b');assert.equal(launch(9,.7).id,'c');
a=launch(23,.05,true);assert.equal(a.id,'a');
a.el('lang300').value='tw';a.el('lang300').onchange();
assert.equal(launch(9,.3).id,'a');assert.equal(local['mk.welcome.history'],'ca');
local['mk.language.v1']='hk';
const data=a.run(fixture+'; MKRules.pack(trialStore130())');
local['mk.60.main.story.0']=data;
a.emit('storage',{key:'mk.60.main.story.0'});
assert.equal(a.el('enter480').textContent,'繼續經營');
assert.match(a.el('resume480').textContent,/Lv\.\d+.*\$/);
assert.equal(launch(14,.94,true).id,'c');
assert.equal(local['mk.60.main.story.0'],data);
const blocked=launch(14,.2,false,true);assert.match(blocked.el('local480').textContent,/無法/);
assert(html.includes('id="play60" href="?play=story&amp;v=0480"'));
for(const anchor of html.matchAll(/<a id="(?!play60)([^"]+)" href="\?play=story([^"]+)"/g))assert(anchor[2].includes('school='),anchor[1]);
console.log('PASS 480 themes, time boundaries, no triples, orientation assets, rain/motes/embers, sessions, language, notice and practice, guest and saved login, denied storage');
