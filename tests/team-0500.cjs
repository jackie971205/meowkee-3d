// Ten disposable demo trials, e.g. node tests/team-0500.cjs 41
const fs=require('fs'),src=fs.readFileSync('tests/solo-0180.cjs','utf8').split("if(mode110==='models420'){")[0];
process.argv=['node','team-0500.cjs','owner',process.argv[2]||'41'];
process.env.SC='story&school=profit&boss=1&team=1';
const entry=src.replace('try{for(let [,s]',"node('boss490').showModal=()=>node('boss490').open=true;node('boss490').close=()=>node('boss490').open=false;try{for(let [,s]");
new Function('require',entry+';\n('+exercise.toString()+')()\n}catch(e){console.error(e.stack.split("\\n").filter(x=>x.length<450).slice(0,13).join("\\n"));process.exitCode=1}')(require)
function exercise(){
 const M=D('mates500'),area=D('district500'),V=D('mateView500'),book=D('desk490'),S=()=>D('state490()');
 const simSec=t=>{for(let j=0;j<t*2;j++){clock+=500;sim(.5)}};
 ok(D('demo450&&live490()&&mapDemo130'));ok(node('boss490').open);
 ok(node('pane490').innerHTML.includes('m5hero'));
 const team=M.roster(),start=M.selected(),chef=start.c,server=start.w,chef2=team.filter(x=>!x.floor&&x.active)[1].key;
 ok.equal(team.length,7);ok.equal(start.count,5);ok.equal(M.summary().pairs,5);
 const p=M.profile(chef),money=cash(),plan=JSON.stringify(S().plans);
 V.action('look-'+chef);ok(V.panel().includes('培養方向'));
 V.action('path-1');ok.equal(p.path,1);
 const id=+chef.slice(1),testMeal={};
 ok.equal(M.cookRate(id,0,3,testMeal),1);
 V.action('path-0');ok.equal(p.path,0);ok(M.quality(id,0,testMeal)>0);ok.equal(M.quality(id,0,{}),0);
 V.action('back');V.action('change');V.action('pick-'+chef2);V.action('confirm');
 ok.equal(M.selected().c,chef2);ok.equal(M.selected().count,0);ok.equal(M.selected().seconds,0);
 ok(M.pair(chef,server));ok.equal(M.selected().count,5);
 ok(!M.pair(chef,'w7'));ok(!M.pair('c999',server));ok(!M.pair(server,chef));
 ok.equal(cash(),money);ok.equal(JSON.stringify(S().plans),plan);
 const before=D('nn');simSec(3);ok.equal(D('nn'),before);book.click('exit');
 const totals=()=>team.map(it=>M.profile(it.key).xp);
 let last=totals(),pulse=0;
 const base=last.slice();let reached=0;
 for(let i=1;i<=120;i++){
  simSec(1);const values=totals();
  ok(values.every((x,j)=>x>=last[j]));last=values;
  if(M.selected().seconds){pulse++;if(!reached)reached=i}
 }
 const tally=S().jobs.reduce((n,x)=>n+x.bills,0);
 ok(tally>=8);ok(last.some((x,j)=>x>base[j]));ok(Number.isFinite(cash()));
 ok(area.summary().earned>=1);
 book.hud();ok(node('open490').textContent.startsWith('★'));
 book.open(4);ok(node('tabs490').innerHTML.includes('名店 ★'));book.click('page-5');
 book.hud();ok(!node('open490').textContent.startsWith('★'));book.click('exit');
 ok(area.action('hang-0'));ok.equal(area.sign().name,'街坊之選');
 const earned=M.selected(),after=cash();
 book.open(5);ok(node('pane490').innerHTML.includes('展示中'));ok(node('head490').textContent.includes('街坊之選'));
 book.click('page-4');ok(node('pane490').innerHTML.includes('m5hero'));
 ok(M.pair('',''));ok.equal(M.selected(),null);ok.equal(M.summary().pairs,earned.count);
 V.action('recommend');ok(M.selected()?.active);
 if(M.selected().c!==chef||M.selected().w!==server)ok(M.pair(chef,server));
 ok.equal(M.selected().count,earned.count);ok.equal(M.selected().seconds,0);
 ok.equal(cash(),after);ok(area.action('remove'));ok.equal(area.sign(),null);
 ok(!Object.keys(store).some(k=>/story|MKCHAIN6/.test(k)));
 console.log(JSON.stringify({seed:process.argv[3],bills:tally,cooperation:earned.count-5,first:reached,pulse,work:last.reduce((n,x,j)=>n+x-base[j],0),case:'PASS'}))
}
