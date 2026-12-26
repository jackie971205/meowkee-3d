// Run with node tests/blocked-0572.cjs in a 0.57 flat build.
// Actual Studio handlers and game state, stub DOM, rendering and audio.
// Test a disposable studio profile only. No production storage or saves.
process.env.SC='story&school=profit&room=studio';
const fs=require('fs'),path=require('path'),file=path.resolve('tests/solo-0180.cjs');
let text=fs.readFileSync(file,'utf8');
text=text.slice(0,text.indexOf("if(mode110==='models420')"));
process.argv=['node',file,'tier470','41'];
new Function('require',text+';('+main.toString()+')();}catch(e){console.error(e.stack?.split("\\n").filter(x=>x.length<500).slice(0,12).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));
function main(){
 const tables=D('pn.map(({type,x,z,rot,id})=>({type,x,z,rot,id}))');
 const wall=Array.from({length:15},(_,i)=>({x:(i-7)*1.56,z:5.5,rot:0,type:'lino572',id:'panel'+i}));
 const complete=tables.concat(wall),opening=tables.concat(wall.filter(t=>Math.abs(t.x)>1));
 const check=items=>({quick:D('mkIssue')(items,true),legacy:D('mkIssue')(items),flow:D('mkBlock77')(items),busy:D('mkSeatIssue')(items)});
 const jam=check(complete),clear=check(opening);console.log({jam,clear});
 ok(!jam.quick);ok(jam.flow||jam.legacy);
 ok(!clear.quick&&!clear.legacy&&!clear.flow&&!clear.busy);
 const coordinates=()=>D('JSON.stringify(pn.map(({type,x,z,rot})=>[type,x,z,rot]))'),money=cash(),orig=coordinates();
 const commit=items=>W.layout({items,floor:0,wall:0,inventory:{}},195*(items.length-4));
 ok(D('Zi=true'));
 ok(!commit(complete));ok.equal(cash(),money);ok.equal(coordinates(),orig);
 D('Zi=true');ok(commit(opening));D('Zi=false');ok.equal(cash(),money-14*195);
 const cfg=coordinates(),ret=A.importSaveCode(A.exportSaveCode());ok(ret.ok,ret.why);ok.equal(coordinates(),cfg);
 const m=D('mkWalkBuild()');ok(m.pass&&!m.blocked);let n=0;
 for(const t of D('cn')){
  const start={x:0,z:-3.9},path=m.plan(start,t.x,t.z,{places:[{t}]});ok(path.length&&path.every(v=>isFinite(v.x+v.z)));
  ok(!m.seatSide(t,0).screened&&!m.seatSide(t,1).screened);n+=2
 }
 D('business60.close();Vt=false;Dr("overview")');const original=W.record;let bills=0,plates=0;
 W.record=(a,b,g)=>{bills++;plates+=g.billItems.length;return original(a,b,g)};
 A.advance(120);ok.equal(cfg,coordinates());ok(plates>0);console.log({n,bills,plates})
}
