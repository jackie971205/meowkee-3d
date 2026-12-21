// Run from the game root. BEFORE=1 measures v0.44.1, default verifies v0.45.0.
// node tests/components-0450.cjs late     or    node tests/components-0450.cjs top
const fs=require('fs'),path=require('path'),stage=process.argv[2]||'late';
const testRequire=require('node:module').createRequire(path.resolve('tests/economy-0270.cjs'));
const src=fs.readFileSync('tests/economy-0270.cjs','utf8');
const marker='const e=Cw.info100(),lvl=L.level();';
if(src.split(marker).length!==2)throw Error('economy fixture changed');
Object.assign(process.env,{GEAR:'2',DISHES:'14',COOKS:'4',MACHINE:'none'});
process.argv=['node','tests/economy-0270.cjs','fusion441','41',stage,'idle','30','mixed'];
new Function('require','check450',src.replace(marker,'check450({D,W,R,Cw,ok,shop,A});return;'+marker))(testRequire,ctx=>{
 const {D,W,R,Cw,ok,shop,A}=ctx,before=process.env.BEFORE==='1';
 if(stage==='late')require('./rates-0450.cjs')(ctx);
 const margin=require('./margin-0450.cjs')(ctx);
 const mk=D('MK100');
 let slower=0,changes=0;
 for(let skill=0;skill<=5;skill++)for(const fit of [0,2])for(const renovation of [0,3]){
  for(const tiles of [3,8,12]){
   const t=level=>tiles/mk.walk(level,fit,renovation,skill)+(mk.tray?.(level,skill)||0);
   for(let n=0;n<19;n++){
    changes++;
    if(t(n+1)>t(n))slower++;
   }
  }
 }
 ok(before?slower>0:slower===0);
 const sample=n=>8/mk.walk(n,0,0,1)+(mk.tray?.(n,1)||0);
 console.log('floor',JSON.stringify({slower,changes,level9:sample(8),level20:sample(19)}));
 let n=0;const boosts=[];
 for(const s of R.filter(W.onSale))for(const staff of Cw.team()){
  let prev=Infinity;
  for(let equip=0;equip<=3;equip++){
   const sec=(extra440,fused441)=>Cw.pace({...s,equip,extra440,fused441},staff,1);
   const a=sec(false,false),b=sec(true,false),c=sec(true,true);
   ok(a>0&&a<=prev);prev=a;
   if(!equip)continue;
   ok(b<a&&c<=b);
   if(equip===1)ok.equal(b,c);
   if(equip===2)boosts.push(a/c);
   n++;
  }
 }
 if(!before)ok(boosts.length>0&&boosts.every(x=>Math.abs(x-1.2)<1e-8));
 console.log('kitchen',JSON.stringify({n,min:Math.min(...boosts),max:Math.max(...boosts)}));
 const teacher=R[0],trays=W.here522().kitchen440,center=trays.slots[0];
 ok.equal(trays.size,14);
 // Cost is fixed once the dish is ready, even if a later batch uses a different machine.
 const item={};Cw.shift.done(item,teacher);const cost=item.care72;
 Cw.shift.done(item,{...teacher,equip:3});ok(cost>0&&cost===item.care72);
 const charge=D('careBill72');
 ok.equal(charge({billItems:[{price:100,care72:.03}]}),3);
 const cash=()=>D('q');
 ok(W.do522(()=>{trays.extras[0]=9;W.syncRoom()}));ok(teacher.fused441);
 const balance=cash(),saved=A.exportSaveCode();
 if(process.env.ARCHIVE450)fs.writeFileSync(process.env.ARCHIVE450,JSON.stringify({saved,balance,center,grade:teacher.equip}));
 if(process.env.IMPORT450){
  const old=JSON.parse(fs.readFileSync(process.env.IMPORT450));
  const result=A.importSaveCode(old.saved);ok(result.ok,result.why);
  ok.equal(cash(),old.balance);ok.equal(teacher.equip,old.grade);ok.equal(shop().kitchen440.slots[0],old.center);
  ok(teacher.fused441);ok.equal(shop().profile.kitchen,5);
  ok(A.importSaveCode(A.exportSaveCode()).ok);ok.equal(cash(),old.balance);ok(teacher.fused441);
  console.log('archive OK',old.balance)
 }
});
