// Non-persistent, real dinner scenario. 0.1s native simulation + automatic service.
process.env.SC='story&school=profit&boss=1&auto=1&counter='+(process.argv[2]||4);
const fs=require('fs'),path=require('path'),file=path.resolve('tests/solo-0180.cjs');
let text=fs.readFileSync(file,'utf8')
text=text.slice(0,text.indexOf("if(mode110==='models420')"))
const count=+process.argv[2]||4;
process.argv=['node',file,'tier470',process.argv[3]||'41'];
new Function('require','count',text+';('+main.toString()+')();}catch(e){console.error(e.stack?.split("\\n").filter(x=>x.length<500).slice(0,9).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file),count)
function main(){
 const coords=()=>JSON.stringify(D('pn.map(a=>[a.type,a.x,a.z,a.rot,a.style240])')),stage=D('mkEditor'),btn=k=>node(k).onclick();
 D('business60.close();Vt=false;Dr("overview")');
 ok.equal(D('cn.length'),count);const initial=coords();
 const run=t=>{for(let i=0;i<t*10;i++){clock+=100;A.advance(.1);B.tick(.09)}};
 run(2);ok(F.engaged);
 stage.open();ok(D('Zi'));btn('ml-cancel');run(1);ok(F.engaged);ok(!node('work170').hidden);
 
 stage.open();ok(D('Zi'));btn('tab-style');btn('style570-floor4');btn('style570-wall4');btn('style570-light1');btn('tab-art');btn('ml-add-step570');
 console.log('placement',node('ml-status').textContent);
 btn('tour570');btn('tour570');btn('ml-apply');ok(!D('Zi'),node('ml-status').textContent);
 ok.equal(JSON.stringify(JSON.parse(coords()).slice(0,count)),initial);
 const saved=coords();ok.equal(D('Ji'),4);ok.equal(D('Ki'),4);ok.equal(W.lesson.light570,1);
 ok(F.engaged===false);ok.equal(coords(),saved);ok.equal(D('mkBlock77(pn)'),'');
 run(1);ok(F.engaged&&!node('work170').hidden);ok(!D('pause400()'));ok(!D('Zi'));
 const record=W.record;let bills=0,plates=0,peak=0,stalled=0;
 W.record=(a,b,g)=>{bills++;plates+=g.billItems.length;return record(a,b,g)};
 // Extra deterministic queue pressure in the full-capacity test only.
 if(process.env.FULL570){
  D(`(()=>{for(let i=0;i<45&&cn.some(t=>t.state==='free');i++){
   const row={n:2,share:false,ttl:180,patience:180,rush400:2};mkWorld.door.unshift(row);
   Yf(true)
  }})()`);
  peak=D("cn.filter(t=>t.state!=='free').length");console.log('injected peak',peak)
 }
 const since=D('nn');for(let i=0;i<24;i++){A.advance(5);peak=Math.max(peak,D("cn.filter(t=>t.state!=='free').length"));ok.equal(coords(),saved)}
 console.log(JSON.stringify({count,bills,plates,peak,elapsed:D('nn')-since,pieces:JSON.parse(saved).length}));
 if(process.env.FULL570)ok.equal(peak,count);ok(plates>0&&D('nn')-since>119);ok.equal(D('mkIssue(pn)||mkBlock77(pn)'),'');
}
