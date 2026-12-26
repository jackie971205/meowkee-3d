// Disposable initial desktop record. Runs from the flat game directory.
const fs=require('node:fs');
const header=fs.readFileSync('tests/nav-0540.cjs','utf8').split('function exercise(){')[0];
const base=fs.readFileSync('tests/nav-0540.cjs','utf8').split('function exercise(){')[1].split(' const operations=[]')[0];
const body=probe.toString().slice(probe.toString().indexOf('{')+1,-1);
new Function('require',header+'function exercise(){'+base+body+'}')(require);
function probe(){
 lv(48);const U=D('growth640'),G=D('guild590'),M=D('market640'),J=D('journal590'),F=D('floor640');
 const h=n('hub390'),html=()=>n('inside390').innerHTML,open=k=>D('open390')(k),tap=hub=>h.onclick({target:{closest:()=>({dataset:{hub},setAttribute(){}})}});
 const k=F.key(0),a=U.info(k);G.book().work[k]=3000;D('tt(30000)');
 let t=500;performance.now=()=>t;
 open('staff');ok(h.open);ok(html().includes('counter640'));ok(html().includes('up640:'+k+'-'+a.level));const before=D('q');
 tap('up640:'+k+'-'+a.level);ok.equal(U.info(k).level,a.level+1);ok.equal(D('q'),before-a.cost);tap('up640:'+k+'-'+a.level);ok.equal(D('q'),before-a.cost);
 const idx=D('team410()').findIndex(p=>p.key590===k);tap('member:'+idx);ok.equal(h.dataset.journal590,'profile');ok(html().includes('Lv.'+(a.level+1)));ok(!html().includes('培養詳情'));tap('page59:back');ok.equal(h.dataset.panel410,'staff');
 h.close();open('recruit');ok(html().includes('tab640:floor'));tap('tab640:floor');ok(html().includes('view640:w11'));tap('view640:w11');ok.equal(h.dataset.panel410,'compare');ok(!html().includes('undefined'));tap('close');ok.equal(h.dataset.panel410,'recruit');
 console.log(JSON.stringify({pass:true,lv:L.level(),old:a.level,new:U.info(k).level,cost:a.cost,profile:true,compare:true}));
}
