// Run from flat release tree with node tests/review-0530.cjs [seed 41..50].
// Third argument is 2 or 3 for isolated near-completion reviews.
// Real demo, transactions and orders. Renderer, storage, buttons and clock are fakes.
// Report only change during the shift. Two restored checks and any demonstration
// progress are counted separately. No fabricated guests or forced menu items.
const fs = require('fs');
const src = fs.readFileSync('tests/solo-0180.cjs','utf8').split("if(mode110==='models420'){")[0];
if(!src.includes('try{for(let [,s]')) throw Error('Solo harness bootstrap changed');
process.argv = ['node','review-0530.cjs','owner',process.argv[2] || '41',process.argv[3] || ''];
process.env.SC = 'story&school=profit&boss=1&review='+process.argv[4]+'&v=0530';
const setup = `
 const boss = node('boss490'), handlers={};
 boss.showModal=()=>boss.open=true;
 boss.close=()=>{boss.open=false;handlers.close?.()};
 boss.addEventListener=(name,fn)=>handlers[name]=fn;
 const sentinel={'mk.60.main.story.0':'keep-A','mk.60.main.story.1':'keep-B'};
 Object.assign(store,sentinel);
 const writeLog=[];
 for(const key of ['setItem','removeItem']){
  const call=localStorage[key];
  localStorage[key]=(...a)=>{writeLog.push(a[0]);return call(...a)};
 }
`;
const entry = src.replace('try{for(let [,s]',setup+'try{for(let [,s]');
new Function('require',entry+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<450).slice(0,14).join("\\n"));process.exitCode=1}')(require);

function exercise(){
 const mode=+process.argv[4],s=W.here522(),a=()=>D('HK130.review520(mkWorld.here522())');
 ok([2,3].includes(mode)&&D('demo450&&live490()&&mapDemo130'));
 ok(boss.open&&node('pane490').innerHTML.includes('晚市　今組'));
 ok.equal(s.stars130,mode-1);ok(a().ready);ok.equal(a().count,mode);ok.equal(a().count+1,a().need);
 function tap(id){const button={dataset:{b490:id}};handlers.click({target:{closest:sel=>sel==='button'?button:null}})}
 tap('fill');tap('exit');ok(!boss.open);
 let sec=0;
 for(;sec<900&&s.stars130<mode;sec+=.5){clock+=500;sim(.5)}
 ok(!writeLog.some(k=>/story|MKCHAIN6/.test(k)));
 for(const [k,v] of Object.entries(sentinel))ok.equal(store[k],v);
 console.log(JSON.stringify({mode,sec,stars:s.stars130,state:a().count,streak:s.net519.streak520,history:s.net519.history,protected:true}))
 ok.equal(s.stars130,mode);
 const balance=cash(),stars=s.stars130;
 for(let i=0;i<6;i++){ok(W.save());W.summary();D('HK130.mark([mkWorld.here522()],0)')}
 ok.equal(cash(),balance);ok.equal(s.stars130,stars);
 ok(!writeLog.some(k=>/story|MKCHAIN6/.test(k)));
 for(const [k,v] of Object.entries(sentinel))ok.equal(store[k],v)
}
