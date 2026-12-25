// Run from the game root: node tests/welcome-0480.cjs
const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm');
const html=fs.readFileSync('index.html','utf8');
const scripts=[...html.matchAll(/<script src="\.\/([^"]+)"/g)].map(x=>fs.readFileSync(x[1],'utf8'));
const [staff,start,dispatch,game]=scripts;
const sessions={},local={};
const fixture=game.match(/function trialStore130\(\)\{return .+\}/)[0];
const device=o=>({getItem:k=>o[k]??null,setItem:(k,v)=>o[k]=String(v),removeItem:k=>delete o[k]});
function launch(h,r,wide=false,deny=false,disableSession=false){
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
  location:{href:'https://example.org/?v=0592',search:'?v=0592&theme=f&scene=c&hero=m',replace:noop},
  navigator:{languages:['zh-HK']},document:{head:{append:o=>loads.push(o.href)},documentElement:{dataset:{}},getElementById:el,createElement:button,addEventListener:add},
  localStorage:deny?{getItem(){throw Error()},setItem(){throw Error()}}:device(local),sessionStorage:disableSession?{getItem(){throw Error()},setItem(){throw Error()}}:device(sessions),
  addEventListener:add,innerWidth:w,innerHeight:height,devicePixelRatio:3,matchMedia:q=>({matches:wide&&q.includes('aspect-ratio')}),
  requestAnimationFrame:f=>{raf.set(f,f);return f},cancelAnimationFrame:id=>raf.delete(id),setTimeout,clearTimeout,performance,TextDecoder,TextEncoder,atob,btoa};
 ctx.window=ctx;ctx.Math.random=()=>r;
 vm.createContext(ctx);
 for(const s of scripts)vm.runInContext(s,ctx,{displayErrors:false});
 const run=expr=>vm.runInContext(expr,ctx,{displayErrors:false});
 const emit=(event,args)=>listeners[event]?.forEach(fn=>fn(args));
 emit('DOMContentLoaded');
 const id=run('mkTheme480');
 assert.equal(ctx.document.documentElement.dataset.dawn,id);
 assert.equal(Object.keys(run('mkArt480')).length,9);
 assert.equal(loads.length,2);assert(loads[0].includes('welcome-'+id+(wide?'w':'')+'-'));
 assert.equal(el('art480').src,run('mkArt480[mkTheme480]'));
 assert.equal(el('wide480').srcset,run('mkArt480[mkTheme480+"w"]'));
 for(const file of loads)assert(fs.statSync(file).size>50000);
 assert.equal(raf.size,1);for(const fn of [...raf.values()])fn(100);
 el('arcade480').onclick();assert(el('labs480').open);
 el('labs480').close();el('bulletin480').onclick();assert(el('news480').open);
 el('news480').close();ctx.document.hidden=true;emit('visibilitychange');assert(!raf.size);
 return {id,el,run,emit,loads}
}
const history='mk.welcome.round481',cast='fmpc';
local['mk.welcome.history']='bb';
let a=launch(9,.22);
assert.equal(a.id,'f');assert.equal(a.el('enter480').textContent,'進入遊戲');
assert(a.el('resume480').hidden);assert.equal(a.el('sound480')['aria-pressed'],'false');
const pick=a.run('mkSelect480');
for(const [hour,expected] of [[0,[21,44,16,19]],[5,[21,44,16,19]],[6,[24,14,43,19]],[11,[24,14,43,19]],[12,[28,16,22,34]],[17,[28,16,22,34]],[18,[35,25,12,28]],[22,[35,25,12,28]],[23,[21,44,16,19]]]){
 const counts=[0,0,0,0];
 for(let i=0;i<100;i++)counts[cast.indexOf(pick(hour,'',(i+.5)/100))]++;
 assert.deepEqual(counts,expected)
}
let last='',seed=81,seen=new Set();
for(let round=0;round<2500;round++){
 let seq='';
 for(let i=0;i<4;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const id=pick((round+i)%24,i?seq:last,seed/4294967296);
  if(!i)assert.notEqual(last.slice(-1),id);
  assert(cast.includes(id)&&!seq.includes(id));seq+=id;
 }
 last=seq;seen.add(seq)
}
assert.equal(seen.size,24);
assert.equal(local[history],'f');
a.el('lang300').value='tw';a.el('lang300').onchange();
assert.equal(launch(23,.99,true).id,'f');assert.equal(local[history],'f');
local['mk.language.v1']='hk';
const data=a.run(fixture+'; MKRules.pack(trialStore130())');
local['mk.60.main.story.0']=data;
a.emit('storage',{key:'mk.60.main.story.0'});
assert.equal(a.el('enter480').textContent,'繼續經營');
assert.match(a.el('resume480').textContent,/Lv\.\d+.*\$/);
for(const id of 'mpc')assert.equal(launch(9,0).id,id);
assert.equal(local[history],cast);
assert.notEqual(launch(9,.999).id,'c');
local[history]='zzzz';
for(const id of cast)assert.equal(launch(23,0,true).id,id);
assert.equal(local[history],cast);
assert.equal(local['mk.60.main.story.0'],data);
const blocked=launch(14,.2,false,true);assert.match(blocked.el('local480').textContent,/無法/);
assert.equal(blocked.id,'f');assert.equal(launch(8,0,false,true).id,'m');
assert.equal(launch(8,.999,false,true,true).id,'c');
assert(html.includes('id="play60" href="?play=story&amp;v=0592"'));
for(const anchor of html.matchAll(/<a id="(?!play60)([^"]+)" href="\?play=story([^"]+)"/g))assert(anchor[2].includes('school='),anchor[1]);
console.log('PASS 481 four scenes, all 24 orders over 10000 draws, no repeats, time boundaries, both orientations, overlays, language, dialogs, saves, restricted storage, no scene overrides');
