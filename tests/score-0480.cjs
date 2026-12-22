// node score-test.cjs [file containing function mkScore480]
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const code=fs.readFileSync(process.argv[2]||__dirname+'/score.js','utf8');
const i=code.indexOf('function mkScore480(');assert(i>=0);
const src=code.slice(i,code.indexOf('\n}',i)+2);
const timers=new Set(),contexts=[];
function param(){
 let last=-1;
 const ramp=(v,t)=>{assert(Number.isFinite(v)&&Number.isFinite(t)&&t>=last);last=t};
 return {value:1,setValueAtTime:ramp,linearRampToValueAtTime:ramp,exponentialRampToValueAtTime(v,t){assert(v>0);ramp(v,t)},cancelScheduledValues(t){last=t}}
}
const node=()=>({connect(){},frequency:param(),Q:param(),gain:param(),delayTime:param()});
class Ctx{
 constructor(){this.currentTime=0;this.sampleRate=44100;this.starts=[];this.state='suspended';contexts.push(this)}
 async resume(){this.state='running'}
 async close(){this.state='closed'}
 createOscillator(){
  const n=node();n.setPeriodicWave=()=>{};
  n.start=t=>{assert(Number.isFinite(t)&&t>=this.currentTime);this.starts.push([t,n.frequency.value]);n.began=t};
  n.stop=t=>assert(t>n.began);return n
 }
 createBufferSource(){return this.createOscillator()}
 createBuffer(ch,len){return {getChannelData:()=>new Float32Array(len)}}
 createPeriodicWave(a,b){assert.equal(a.length,b.length)}
 createBiquadFilter(){return node()}
 createGain(){return node()}
 createDelay(){return node()}
}
const env={window:{AudioContext:Ctx},setInterval:f=>{timers.add(f);return f},setTimeout:f=>f(),clearInterval:f=>timers.delete(f)};
const make=vm.runInNewContext(src+';mkScore480',env);
(async()=>{
 const themes=new Set();
 for(const scene of 'abc'){
  const before=contexts.length,s=make(scene);
  assert.equal(contexts.length,before);
  assert.deepEqual(await Promise.all([s.start(),s.start()]),[true,true]);
  assert.equal(contexts.length,before+1);assert.equal(timers.size,1);
  const ctx=contexts.at(-1);
  for(let n=0;n<1300;n++){ctx.currentTime+=.09;for(const f of timers)f()}
  const events=ctx.starts;assert(events.length>300&&events.at(-1)[0]>115);
  themes.add(JSON.stringify(events.slice(0,15)));
  s.stop();s.stop();assert.equal(ctx.state,'closed');assert.equal(timers.size,0);
  const pending=s.start();s.stop();assert.equal(await pending,false);assert.equal(timers.size,0);
  assert(await s.start());s.stop();assert.equal(timers.size,0)
 }
 assert.equal(themes.size,3);
 env.window={};assert.equal(await make('a').start(),false);
 console.log('PASS three score themes, 117s per scene, no implicit play, no duplicate timers, resume race, stop, restart, missing audio API')
})().catch(e=>{console.error(e);process.exitCode=1})
