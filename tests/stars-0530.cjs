// Exact formal grading module. Only bills are constructed for the isolated path tests.
const fs=require('node:fs'),a=require('node:assert/strict')
const d=fs.readFileSync(Object.keys(JSON.parse(fs.readFileSync('manifest.json','utf8'))).find(n=>n.startsWith('dispatch-')),'utf8'),i=d.indexOf('const HK130=(()=>')
const h=new Function(d.slice(i,d.indexOf('\n})();',i)+6)+';return HK130')()
function setup(){
 const s={guide90:{step:0},activeSales:134999,raw:{stations:Array(4).fill({unlocked:true})},profile:{lines:[{},{}]},net519:{history:[10,15,12],streak520:6}}
 a(!h.mark([s],0));s.activeSales++;a(h.mark([s],0));a.equal(s.stars130,1)
 s.guide90.step=9;a(!h.mark([s],0));return s
}
const modes={fast:[12,0,0,3,0],fine:[0,12,0,3,0],hand:[0,0,5,3,0],service:[0,0,0,12,0],balanced:[7,7,0,7,0],local:[0,0,0,8,4],auto:[10,10,0,10,5],all:[12,12,12,12,5]}
function table(s,slot,values,j,level=60,team=true){
 const [fast,fine,hand,good,taste]=values
 h.note520(s,{n:1,cash:40,slot,level,tiers:0,group:j%4,fast:+(j<fast),fine:+(j<fine),hand:+(j<hand),good:+(j<good),taste:+(j<taste),trained:team})
}
function run(name){
 let s=setup(),batch=0,visits=0,log=[]
 for(let star=2;star<=3;star++){
  const start=batch
  while(s.stars130<star){
   let slot=batch%4,z=h.review520(s),k=name==='mixed'?['fast','fine','hand','service','balanced'][batch%5]:name
   if(z.sets[slot].ribbon<4){
    for(let j=0;j<12;j++)table(s,slot,modes[k],j,60,name!=='hand')
    visits++
   }
   batch++;a(batch<5500)
   if(batch%41===0)s=JSON.parse(JSON.stringify(s))
   h.mark([s],0)
  }
  const x=s.press530[star]
  a(x);a.equal(s.stars130,star);a(!h.mark([s],0))
  if(name==='auto')a.equal(x.routes[2],0)
  if(name==='all')a(x.routes.every(u=>u>0))
  if(name==='mixed')a(x.routes.every(u=>u>0))
  log.push({star,turns:batch-start,visits,cumulativeBills:visits*12,...x})
 }
 s.net519.history=[];a(!h.mark([s],0));a.equal(s.stars130,3)
 console.log(JSON.stringify({name,log}))
}
for(let n of [...Object.keys(modes),'mixed'])run(n)
const s=setup()
for(let j=0;j<144;j++)h.note520(s,{n:1,slot:j%4,level:120,tiers:350,cash:90000,good:0,duo:true})
a(!h.mark([s],0));a.equal(h.review520(s).count,0)
const z=h.review520(s);z.sets[0].score=z.pages[0].cut-1;s.review520=z
for(let j=0;j<12;j++)table(s,0,[7,0,0,0,0],j)
a.equal(s.review520.sets[0].score,z.pages[0].cut);a.equal(s.review520.sets[0].ribbon,0)
for(let j=0;j<12;j++)table(s,0,[8,0,0,0,0],j)
a.equal(s.review520.sets[0].ribbon,1)
s.net519.history=[-1,10,20]
for(let j=0;j<12;j++)table(s,0,modes.all,j)
a.equal(s.review520.sets[0].score,z.pages[0].cut)
console.log(JSON.stringify({noLevelSkip:true,keepAfterFailure:true,strictFinal:true,noLossCredit:true}))
