// Independent oracle for the star ladder on the exact module used by the game.
const fs=require('node:fs'),a=require('node:assert/strict');
const d=fs.readFileSync(Object.keys(JSON.parse(fs.readFileSync('manifest.json','utf8'))).find(n=>n.startsWith('dispatch-')),'utf8'),i=d.indexOf('const HK130=(()=>');
const h=new Function(d.slice(i,d.indexOf('\n})();',i)+6)+';return HK130')();
const setup=()=>({guide90:{step:0},activeSales:135000,raw:{stations:Array(4).fill({unlocked:true})},profile:{lines:[{},{}]},net519:{history:Array(6).fill(500)}})
for(const key of ['fast','hand','fine','good']){
 let s=setup();s.activeSales--;a(!h.mark([s],0));s.activeSales++;a(h.mark([s],0));a.equal(s.stars130,1)
 s.guide90.step=9;a(!h.mark([s],0))
 const send=(slot,met,options={})=>h.note520(s,{n:1,cash:40,slot,level:12,tiers:0,group:slot,good:+(key!=='good'),trained:key!=='hand', [key]:+met,...options})
 const win=(slot,hard)=>{for(let j=0;j<12;j++)send(slot,j<({hand:2,fast:7,fine:7,good:6}[key]+(hard?2:0)))}
 for(let j=0;j<3;j++)win(j,false);
 a.equal(h.review520(s).count,3);a(!h.mark([s],0));
 send(0,true,{level:55});a(!h.mark([s],0));send(0,true,{level:56});a(h.mark([s],0));a.equal(s.stars130,2);
 a.equal(h.review520(s).count,0);a(!h.mark([s],0));s=JSON.parse(JSON.stringify(s))
 for(let j=0;j<4;j++)win(j,true);
 send(0,true,{tiers:342});a(!h.mark([s],0))
 for(let j=0;j<4;j++)win(j,true);
 s.net519.history[5]=-1;a(!h.mark([s],0));s.net519.history[5]=50;a(h.mark([s],0));a.equal(s.stars130,3);
 s.guide90.step=0;s.net519.history=[];a(!h.mark([s],0));a.equal(s.stars130,3)
}
let s=setup();s.stars130=1;
for(let j=0;j<4;j++)h.note520(s,{n:1,slot:j,dish:3,group:j%3,mature:true,cash:300,good:1,back:1});
a(h.review520(s).master);a.equal(h.review520(s).lv,54);
for(const old of [1,2,3]){let x={...setup(),district130:0,stars130:old,guide90:{step:9}};h.restore({shops:[x]});a.equal(x.stars130,old)}
console.log("PASS 4 paths, exactly one promotion per round, eligibility, resume, all earned stars, four-meal speciality")
let b={history:[]};
for(const v of [5,5,5,5,0,7,7,7,7,7,7]){
 h.close520(b,v,1);b.history.unshift(v);b.history.length=Math.min(3,b.history.length);
 b=JSON.parse(JSON.stringify(b));a.equal(h.progress({net519:b}).streak,b.streak520)
}
a.equal(b.streak520,6);a.equal(b.history.length,3);h.close520(b,44,2);a.equal(b.streak520,0);
console.log("PASS 3-sample ledger, 6-minute independent streak, negative reset, reload")
