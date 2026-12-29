/* v0.72.0 • Milk glass and brass signs. One icon set for both control layouts. */
(()=>{
 const cat='<path fill="#f6a143" d="M9 22 8 8q2-3 12 5a29 29 0 0 1 16 0q10-8 12-5l-1 14C60 52-4 52 9 22Z"/><path stroke="none" fill="#fff2cf" d="M10 29q6 3 12-4l5-7 6 7q6 7 13 4c-2 17-35 17-36 0"/><path d="m20 15 2 4m12-4-1 4m-6-6v5" stroke="#bb5723"/><path d="M19 25v2m17-2v2" stroke-width="4"/><path d="M27 30h2l-1 1q-3 6-6 2m6-2q2 5 6 2"/><path stroke="#eb8768" d="M13 31h4m22 0h4"/>';
 const a={
 store760:'<rect x="7" y="7" width="42" height="41" rx="7" fill="#edb566"/><rect x="11" y="4" width="34" height="15" rx="3" fill="#fff5d5"/><path d="M17 10h13"/><path fill="#4ca892" d="M11 22v19l17 8 17-8V22l-17 4Z"/><path d="m21 33 5 5 10-10" stroke="#fff8e6" stroke-width="4"/>',
 upgrade:'<path d="m26 24 18-20M30 25 51 7" stroke="#96482c" stroke-width="3"/><path fill="#82b468" d="M6 29Q1 18 11 18 8 9 17 10q6-9 11 6l15 13Z"/><path d="M10 29q13-27 33-9l6 12" fill="#ffd45f"/><path fill="#fff8e0" d="M22 21q1-9 11-9t10 7q10 1 5 11H24q-10-3-2-9Z"/><circle fill="#ffb21e" cx="34" cy="22" r="6" stroke="#df7622"/><path d="M20 45v5h16v-5" fill="#f6be6a"/><path d="M4 28h48q-3 19-24 19T4 28Z" fill="#e95136"/><path d="M10 34h36" stroke="#ffde9b"/><path d="M15 39h26" stroke="#fff4d5" stroke-dasharray="3 4"/>',
 chef312:cat+'<path d="M15 17 14 13C3 10 13-1 21 6 25 0 33 1 35 6 46 0 52 12 42 14l-1 4Q29 15 15 17Z" fill="#fffdf4"/><path stroke="#c8a67e" d="m23 12-1-4m11 4 1-4"/><path d="M28 44Q10 32 15 51l13-5 13 5q4-19-13-7Z" fill="#dc5031"/><circle cx="28" cy="45" r="4" fill="#ffb938"/>',
 recruit640:'<rect x="9" y="8" width="36" height="41" rx="6" fill="#49bfa2"/><rect x="13" y="12" width="28" height="32" rx="3" fill="#fffae0"/><rect x="19" y="5" width="16" height="10" rx="4" fill="#ffbb34"/><g transform="translate(12 14) scale(.54)">'+cat+'</g><circle cx="43" cy="40" r="11" fill="#ffb735"/><path d="M43 34v12m-6-6h12" stroke-width="3.7" stroke="#fff"/>',
 build550:'<rect x="8" y="18" width="40" height="31" rx="4" fill="#ffd788"/><path fill="#32948b" d="M14 32h12v10H14zm18-1h11v18H32Z"/><path d="M15 39l7-6m13 5 5-5" stroke="#a6e0cb"/><path fill="#f75e3e" d="M5 20 11 7h34l6 13v3q-4 9-11 0-5 9-12 0-6 9-12 0-6 8-11 0Z"/><path d="M19 8h6l-2 13q-2 7-7 1Zm12 0h6l3 14q-4 5-8 0Z" fill="#fff4d2" stroke="none"/><path d="M11 21h35" stroke="#913b24" stroke-width="1.4"/><path d="M12 8h32" stroke="#ffce80"/>',
 manageBtn:'<g transform="rotate(-7 28 28)"><rect x="7" y="6" width="36" height="43" rx="5" fill="#298d73"/><path fill="#fff0bf" d="M13 10h25v30H13Z"/><path d="M7 15h7m-7 8h7m-7 8h7m4-14h14M18 24h11M18 31h8"/></g><circle cx="39" cy="37" r="13" fill="#ffae24"/><path d="M43 31q-10-2-9 3t9 3q5 8-10 6m6-15v18" stroke="#8f5319" stroke-width="2.6"/>',
 floor312:'<path fill="#ef6544" d="M27 19c-18 3-23-18-8-14q5 2 8 13 6-18 14-11 8 10-14 12Z"/><rect x="9" y="24" width="38" height="25" rx="4" fill="#e64c31"/><rect x="5" y="17" width="46" height="12" rx="3" fill="#ff7750"/><path d="M23 17h10v32H23Z" fill="#ffcf4c"/><path stroke="#ffac82" d="M10 21h8m-5 12v9"/><circle cx="28" cy="17" r="5" fill="#ffde68"/>',
 more330:'<path d="M10 5h36v46l-6-5-6 5-6-5-6 5-6-5-6 5Z" fill="#fff5cc"/><path stroke="#287665" stroke-width="3" d="M18 25h20m-20 9h13"/><path stroke-width="6" stroke="#e47742" d="M19 14h18"/>',
 open312:'<path d="M9 15h38M9 28h38M9 41h38" stroke="currentColor" stroke-width="5"/>',
 reset:'<circle cx="28" cy="28" r="16"/><circle cx="28" cy="28" r="5" fill="currentColor"/><path d="M28 4v13m0 22v13M4 28h13m22 0h13"/>',
 lens:'<path d="m9 16 10-1 3-6h12l3 6 10 1q4 0 4 5v20q0 5-5 5H10q-5 0-5-5V21q0-5 4-5Z"/><circle cx="28" cy="30" r="10"/><path d="M42 22h1"/>',
 coin:'<circle fill="#db7b20" cx="28" cy="30" r="23"/><circle fill="#ffdc66" cx="28" cy="26" r="22" stroke="#fff3bf"/><circle fill="#ffb931" cx="28" cy="26" r="17" stroke="#e78b23"/><path stroke-width="3.9" stroke="#9d5520" d="M35 18q-12-5-14 3-1 4 8 5t6 8q-4 5-14 0m7-21v26"/>',
 dawn740:'<path d="M6 39h44M13 46h30M27 6v8M9 17l6 6M46 17l-6 6" stroke="#d2802a" stroke-width="4"/><path d="M12 37a16 16 0 0 1 32 0Z" fill="#ffc643"/><path d="M20 28q2-4 7-5" stroke="#fff9ca" stroke-width="4"/>',
 dusk740:'<circle cx="28" cy="26" r="16" fill="#ff9153" stroke="#b64829"/><path d="M5 31h16m2 7h27M9 45h27" stroke="#9d4d43" stroke-width="4"/><path d="M7 10q6-1 8 5 2-5 7-5" stroke="#b96743" stroke-width="3"/>',
 day:'<g stroke="#ae5623" stroke-width="3"><circle cx="28" cy="28" r="13" fill="#ffba29"/><path d="M28 4v5m0 38v5M4 28h5m38 0h5M11 11l4 4m26 26 4 4m0-34-4 4M15 41l-4 4"/></g>',
 tea:'<path d="M39 19q19-6 10 10-4 5-11 3M4 42h47l-6 5H11Z" fill="#ffda8c"/><path d="M7 17h35q0 25-17 25T7 17Z" fill="#fff6cd"/><path d="M12 20h25" stroke="#ac5428" stroke-width="5"/><path d="M12 28h25" stroke="#138d72" stroke-width="4" stroke-dasharray="3 6"/><path d="M18 12q-4-4 1-8m10 8q-4-4 1-8" stroke="#c88c50"/>',
 night:'<path fill="#ffbe40" d="M32 5C0 4-1 49 28 50q17-1 22-20Q22 42 32 5Z"/><path fill="#ffc539" d="m44 7 2 6 6 2-6 3-2 6-3-6-6-3 6-2Z"/>'
 };
 window.mkIcon72=k=>'<svg aria-hidden="true" class="sign72" viewBox="0 0 56 56" stroke-linecap="round" stroke-linejoin="round" stroke="'+(['reset','lens'].includes(k)?'currentColor':'#69371d')+'" stroke-width="'+(['reset','lens'].includes(k)?4:2.4)+'" fill="none">'+a[k]+'</svg>';
 const last=new Map();
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('button');if(!b||b.disabled||!e.isTrusted||!e.detail)return;
  // Guard only irreversible card actions. Repeated cooking, flyers, payments and table taps stay native.
  const key=b.dataset.hub||b.dataset.paction||b.dataset.n540||'';
  if(!b.matches('.recipe72 [data-paction],.pay640,[data-hub^="up640:"],[data-hub^="take:"],[data-hub^="hire:"],[data-hub^="swap:"],[data-n540^="shop660:buy:"],[data-n540^="shop660:jar:"]'))return;
  const panel=b.closest('dialog,#upgradePanel'),id=(panel?.id||'')+'/'+key.split(':')[0],t=performance.now();
  if(t-(last.get(id)??-1000)<350){e.stopImmediatePropagation();e.preventDefault();return}
  last.set(id,t)
 },true);
})();
window.mkDeck72=function(field,hit,t){
 const art=window.mkIcon72, node=id=>document.getElementById(id), el=(p,tag,c)=>{const a=document.createElement(tag);p.append(a);a.className=c;return a};
 const button=(p,id,label,icon=id,caption='')=>{
  const b=el(p,'button','go72-'+id);b.type='button';b.setAttribute('aria-label',t(label));
  if(icon)b.innerHTML=art(icon);if(caption)el(b,'b','').textContent=t(caption);
  b.onclick=()=>hit(id);return b
 };
 const top=el(field,'div','top72'),drawer=el(top,'div','drawer721'),level=button(drawer,'lv350','老闆等級與解鎖',''),rank=el(level,'b',''),xp=el(level,'progress','');
 xp.max=100;
 const coin=el(drawer,'div','go72-chainName'),cash=el(coin,'b',''),time=button(top,'pop','餐市及客流',''),gift=button(top,'floor312','任務'),menu=button(top,'open312','更多','','更多');
 coin.insertAdjacentHTML('afterbegin',art('coin'));coin.setAttribute('role','group');
 const tools=el(field,'div','lens72');const reset=button(tools,'reset','恢復鏡頭');reset.hidden=true;
 const orders=button(field,'more330','查看訂單','more330','訂單'),qty=el(orders,'em','');
 const foot=el(field,'nav','dock72');foot.setAttribute('aria-label',t('店務'));
 for(const [id,title] of [['upgrade','餐品'],['chef312','員工'],['recruit640','招聘'],['build550','商店'],['manageBtn','經營']]){
   const b=button(foot,id,title,id,title);b.setAttribute('aria-haspopup','dialog')
 }
 const label=(n,v)=>{if(n.textContent!==v)n.textContent=v};
 let day='',badge='',gold=-1;
 return (g,ready,x,active)=>{
  reset.hidden=!g.reset721;
  const value=g.gold.toLocaleString('en-US');
  const compact=(g.gold>=1e8?(Math.floor(g.gold/1e6)/100)+'億':(Math.floor(g.gold/100)/100)+'萬');
  const summary=value.length>9||innerWidth<375&&value.length>7?compact:value;
  if(gold!==g.gold){
   if(gold>=0&&g.gold>gold&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
    coin.firstChild.animate?.([{transform:'scale(1)'},{transform:'scale(1.17) rotate(-9deg)'},{transform:'scale(1)'}],{duration:240});
   gold=g.gold;label(cash,summary);cash.dataset.size=summary.length>7?'mid':'short';
   coin.setAttribute('aria-label',t('現金')+' $'+value)
  }
  label(rank,'Lv.'+g.lv); if(xp.value!==x)xp.value=x;
  const phase=g.sky740+(g.rest?'Turn':'');
  if(day!==phase){
   const changed=!!day;day=phase;
   time.dataset.sky=g.sky740;time.dataset.turn=g.rest?'yes':'no';
   time.innerHTML=art(({breakfast:'dawn740',tea:'dusk740',dinner:'night'})[g.sky740]||'day');
   el(time,'b','').textContent=t(g.rest?'轉市':g.day);
   time.setAttribute('aria-label',t(g.rest?'準備'+g.day:'餐市及客流 · '+g.day));
   if(changed&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
    time.firstChild.animate?.([{opacity:.25,transform:'translateY(3px) scale(.84)'},{opacity:1,transform:'none'}],{duration:720,easing:'ease-out'})
  }
  if(badge!==ready){badge=ready;gift.dataset.ready=ready;gift.setAttribute('aria-label',t(ready?'任務 · 可領獎':'任務'))}
  gift.hidden=!active;
  label(qty,String(g.jobs));orders.dataset.working=g.jobs?'1':'0';
  orders.setAttribute('aria-label',t('訂單')+' '+g.jobs);
 };
};
document.addEventListener('DOMContentLoaded',()=>{
 const lens=document.getElementById('camera721');if(lens)lens.insertAdjacentHTML('afterbegin',window.mkIcon72('lens'));
 const el=id=>document.getElementById(id),news=el('news480'),future=el('future593');
 if(news&&future){
  let fromNews=false;el('next72').onclick=()=>{fromNews=true;news.close();future.showModal();future.scrollTop=0};
  future.addEventListener('close',()=>{if(fromNews&&!news.open&&!document.querySelector('dialog[open]'))news.showModal();fromNews=false})
 }
 for(const [key,k] of [['album580','chef312'],['room550','build550'],['save','store760']]){
  const b=document.querySelector('#sheet312 [data-n540="'+key+'"]');
  b?.insertAdjacentHTML('afterbegin',window.mkIcon72(k))
 }
});

/* One clock for the mobile canvas and the frame exporter. The game owns all amounts. */
function mkPaint721(c,W,H,data,ms,portrait){
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-(1-clamp(x))**3,
       smooth=x=>{let q=clamp(x);return q*q*(3-2*q)},
       spring=x=>{x=clamp(x)-1;return 1+2.35*x**3+1.35*x*x},
       step=(t,n)=>clamp((ms-t)/n),TAU=Math.PI*2;
 const {kind,title='',sub='',end,at=78,reduce=false}=data;
 const jade='#13584f',paper='#fff9db',gold='#ffdc75',dark='#312518',navy='#062e40';
 const sw=(y,z,...a)=>{let g=c.createLinearGradient(0,y,0,z);a.forEach((col,i)=>g.addColorStop(i/(a.length-1),col));return g};
 function path(fill,stroke='',w=1){
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
 }
 function oval(x,y,rx,ry,col,edge='',line=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);path(col,edge,line)}
 function box(x,y,w,h,r,b,s,l){c.beginPath();c.roundRect(x,y,w,h,r);path(b,s,l)}
 function pop(x,y,scale=1,rot=0,alpha=1){c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(rot);c.globalAlpha*=clamp(alpha)}
 function text(v,x,y,size,clr,max=290,weight=800){
  if(!v)return;c.textAlign='center';c.textBaseline='middle';c.fillStyle=clr;
  c.font=weight+' '+size+'px "PingFang HK","Noto Sans CJK HK","Noto Sans CJK TC",sans-serif';
  c.fillText(String(v),x,y,max)
 }
 function poly(p,col,edge,l=1){c.beginPath();for(let j=0;j<p.length;j+=2)j?c.lineTo(p[j],p[j+1]):c.moveTo(p[j],p[j+1]);c.closePath();path(col,edge,l)}
 function glint(x,y,r,alpha=1){
  pop(x,y,r,0,alpha);c.beginPath();c.moveTo(0,-1);
  c.quadraticCurveTo(.04,-.03,.77,0);c.quadraticCurveTo(.04,.03,0,1);
  c.quadraticCurveTo(-.04,.03,-.77,0);c.quadraticCurveTo(-.04,-.03,0,-1);
  c.closePath();path('#fffbdc');c.restore()
 }
 function star(x,y,r,rot=0){
  pop(x,y,r,rot);const p=[];
  for(let i=0;i<10;i++){const a=TAU*i/10,R=i%2?.53:1;p.push(Math.sin(a)*R,-Math.cos(a)*R)}
  c.save();c.translate(0,.105);poly(p,'#b76223','#763f15',.08);c.restore();
  poly(p,sw(-1,1,'#fffbd2','#ffd455','#fa9620'),'#fff2a7',.075);poly([0,-1,.31,-.44,0,0,-.31,-.44],'#fff6af');
  poly([-.95,-.31,0,0,-.52,.13],'#fff1a5');poly([0,0,.58,.78,.5,.15],'#eb8722');
  c.restore()
 }
 function coin(x,y,r,a=0){
  pop(x,y,r,a);oval(0,.09,1,1,'#bd651b','#844622',.06);oval(0,0,1,1,sw(-1,1,'#fffac2','#ffca44','#eca127'),'#fff5b8',.08);
  oval(0,0,.76,.76,'#ffb429','#dc7714',.08);text('$',0,.06,1.32,'#fff098',1.2,900);c.restore()
 }
 function medal(x,y,r,kind){
  pop(x,y,r/25);
  oval(0,0,24,24,'#854b2b');oval(0,-2,24,24,sw(-28,22,'#fff7b7','#f0a62a'),'#fff3b2',2);
  oval(0,-2,19,19,sw(-22,22,'#166961','#0a3936'),'#ac601f',1.7);
  if(kind==='up') {
   for(let i of [3,-7])poly([-12,i+3,0,i-5,12,i+3,12,i+10,0,i+2,-12,i+10],i>0?'#ffc058':'#fff4ad');
  }else if(kind==='hire'){
   poly([-12,-6,-12,-15,-3,-11,3,-11,12,-15,12,-6,12,2,-12,2],gold);
   oval(0,0,13,10,gold);oval(-5,-1,1.6,2.4,navy);oval(5,-1,1.6,2.4,navy);oval(0,2,2,1.3,'#c4613f')
  }else star(0,-1,14);c.restore()
 }
 function motes(x,y,r,t,count){
  for(let i=0;i<count;i++){
   let p=clamp((t-(i%4)*52)/850);if(!p||p===1)continue;
   let a=TAU*(i*.618),d=(.31+.69*ease(p))*r;
   pop(x+Math.cos(a)*d,y+Math.sin(a)*d*.74+72*p*p,1,a+p*4,Math.sin(Math.PI*p));
   if(i%3)box(-2,-5,4,10,1,[gold,'#f99c72','#8fffd3',paper][i%4]);else glint(0,0,7);
   c.restore()
  }
 }
 function legend(){
  const a=reduce?1:ease(ms/370),rise=reduce?1:spring(ms/490),w=Math.min(W/361,H/535,1.36);
  c.fillStyle='rgba(2,24,32,'+(.78*a)+')';c.fillRect(0,0,W,H);
  pop(W/2,H/2+40*(1-a),w*(.74+.26*rise),-.038*(1-rise),a);
  const glow=c.createRadialGradient(0,-35,46,0,-28,254);
  glow.addColorStop(0,'#8ff4c8bf');glow.addColorStop(1,'#62d3bb00');oval(0,-28,254,254,glow);
  box(-143,-212,286,442,37,'#0c2131');
  box(-143,-218,286,441,37,sw(-211,211,'#fff6b9','#bf7225','#fff8bb','#c67d31'),'#ffec9d',1.6);
  box(-137,-212,274,429,32,sw(-212,217,'#0f394e','#167476','#0b3246','#0b3440'),'#643b23',2);
  c.save();box(-131,-206,262,417,28,'','#fae199',1.1);c.clip();
  let sun=c.createRadialGradient(0,-39,18,0,-40,163);
  sun.addColorStop(0,'#fffbd5');sun.addColorStop(.52,'#9deabd');sun.addColorStop(1,'#209b8e00');
  oval(0,-40,165,165,sun);
  pop(0,-46,1,ms*.000078,.18);for(let j=0;j<20;j++){poly([0,0,225,-11,225,11],'#fffad4');c.rotate(TAU/20)}c.restore();
  for(let i=0;i<2;i++)oval(0,-42,109+i*6,109+i*6,'',i?'#ecffccaa':'#fff4ba',i?1:2);
  // A warm apartment skyline and a moon gate, both clipped to the enamel frame.
  for(let j=0;j<17;j++){
   let x=-136+j*16,y=11-(j*37%47);
   box(x,y,15,84,1,'#10535d');for(let k=0;k<3;k++)box(x+3+5*(k%2),y+6+k*8,3,4,1,'#ffdc83')
  }
  box(-137,54,274,171,0,sw(54,225,'#0c4750','#0b3347','#092d3d'));
  for(let sign of [-1,1]){
   pop(sign*107,-193,1,0,1);box(-.75,-14,1.5,47,0,gold);box(-.75,52,1.5,12,0,gold);
   oval(0,39,10,13,'#f67454','#ffda80',1.5);oval(0,39,5,12,'#ff9564','#ffd26d',1);
   for(let j of [25,51])box(-5,j,10,3,1,gold);c.restore()
  }
  oval(0,54,101,17,'#0c363e99');oval(0,50,94,13,'#20776d','#ffe5a0',1.6);oval(0,48,79,9,'#0a4145');
  const k=reduce?1:spring((ms-140)/510);
  pop(0,51,k,0,k);
  if(portrait&&portrait.width){
   const n=data.sprite,side=portrait.width/16;
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
   c.save();c.beginPath();c.moveTo(-107,-212);c.lineTo(107,-212);c.lineTo(107,-9);c.quadraticCurveTo(95,7,0,7);c.quadraticCurveTo(-95,7,-107,-9);c.closePath();c.clip();
   c.drawImage(portrait,n%16*side,Math.floor(n/16)*side,side,side,-107,-205,214,214);c.restore()
  }else medal(0,-92,52,'hire');
  c.restore();c.restore();
  // Silk tails, gold foil and an arched header.
  for(let sign of [-1,1]){
   pop(sign*89,-192);c.scale(sign,1);
   poly([-20,-24,55,-20,43,-3,55,12,-10,12],'#a63e31','#ffce77',1.6);
   poly([9,12,-5,1,9,-3],'#682f2c');c.restore()
  }
  box(-98,-226,196,39,12,sw(-226,-187,'#ee7051','#bd3d2f'),'#ffe6a2',2.4);
  text('五星新拍檔',0,-207,20,'#fff6c9',168);
  for(let x of [-77,77])glint(x,-207,7);
  for(let i=0;i<5;i++){
   const q=reduce?1:spring((ms-405-112*i)/355);
   if(q>0)star((i-2)*38,81-2*(i-2)**2,(i===2?21:17)*q,(i-2)*.08+(q-1)*.74)
  }
  text(title,0,122,29,paper,228);text(sub,0,157,16,'#a3f1d6',237);
  for(let x of [-1,1])box(x>0?51:-103,186,52,1,0,'#dfb76a');
  text('喵 記 冰 室',0,188,12,gold,87);glint(-113,186,5);glint(113,186,5);
  if(!reduce){
   const gleam=step(1160,720);if(gleam>0&&gleam<1)glint(-105+gleam*210,68-6*Math.cos(gleam*TAU),12,Math.sin(gleam*Math.PI));
   for(let j=0;j<9;j++)glint((j%2?-1:1)*(84+j%5*10),-141+j*24,3+5*(.5+.5*Math.sin(ms/220+j*2.42)));
   motes(0,-33,189,ms-280,19)
  }
  text('輕觸繼續',0,254,16,'#fff9d8',160,600);c.restore()
 }
 function receipt(){
  const prize=kind==='prize'||kind==='big',big=kind==='big',fly=kind==='till',w=Math.min((W-20)/332,1.22);
  const alpha=reduce?1:smooth(step(0,135)),open=reduce?1:spring(step(0,275));
  const cy=Math.max(45,Math.min(at+(big?27:0),H-66)),cx=W/2;
  if(!fly){
   pop(cx,cy-12*(1-open),w*(.9+.1*open),0,alpha);
   const half=big?144:Math.max(89,Math.min(160,Math.max(title.length*9.2,sub.length*7.0)+50)),hh=big?42:sub?32:26;
   box(-half,-hh+4,2*half,2*hh,21,'#35180465');
   box(-half,-hh,2*half,2*hh,21,big?sw(-hh,hh,'#fff5cf','#ffdf8c'):sw(-hh,hh,'#207563','#0e544e'),'#ffdd89',2);
   if(big){box(-half+5,-hh+5,half*2-10,hh*2-10,16,'','#ca8732',1);glint(half-21,-14,8)}
   pop(-half+32,0,.74+.26*open);
   if(prize)coin(0,0,21,-.24);else medal(0,1,22,kind);c.restore();
   text(title,20,sub?-9:0,big?22:18,big?'#83411d':paper,2*half-75);
   if(sub)text(sub,20,big?16:12,big?15:14,big?'#6e4230':'#ffea9c',2*half-74,700);
   c.restore();
   if(!reduce)motes(cx,cy,Math.min(W*.43,155),ms-50,big?16:8)
  }
  if(!(prize||fly)||reduce)return;
  let from=data.from||[W*.5,H*.82],to=data.to||[W*.78,65],n=big?6:fly?2:4;
  for(let j=0;j<n;j++){
   const k=step(j*57+20,big?710:fly?460:545);if(!k||k===1)continue;
   let t=k*k*(3-2*k),arc=Math.sin(t*Math.PI),side=(j%2?1:-1)*(15+7*j);
   let x=from[0]+(to[0]-from[0])*t+arc*side,y=from[1]+(to[1]-from[1])*t-arc*36;
   pop(x,y,1,0,clamp(7*k)*clamp((1-k)*7));coin(0,0,8+5*arc,t*2.4-.6);glint(-8,-9,4);c.restore()
  }
  const ping=step(big?685:fly?426:528,330);
  if(ping>0&&ping<1){oval(to[0],to[1],ping*25,ping*25,'','rgba(255,226,102,'+(1-ping)+')',3);glint(to[0],to[1],Math.sin(Math.PI*ping)*17)}
 }
 c.save();c.lineJoin='round';c.lineCap='round';c.globalAlpha*=reduce?1:clamp((end-ms)/160);
 if(kind==='legend')legend();else receipt();c.restore()
}
if(typeof module==='object'&&module.exports)module.exports=mkPaint721;

/* Visual effects are consumers only. Browser time never enters the restaurant clock. */
(()=>{
 if(!document.addEventListener||typeof window.matchMedia!=='function')return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),number=n=>n.toLocaleString('en-US');
 const select=s=>document.querySelector(s),front=()=>Array.from(document.querySelectorAll('dialog[open]')).at(-1);
 const budgets={legend:3210,prize:1120,big:1710,up:1140,hire:1280,goal:1540,till:810};
 let active=null,token=0,lastTap,clock=0,image=null,page=-1,busyUntil=-1,lastGoal=-10000;
 let saved=null,spare=null;
 function clear(){
  if(!active)return;
  cancelAnimationFrame(token);active.layer.remove();
  if(active.data.kind==='till')spare=active.layer.firstChild;
  if(active.watch)active.watch.removeEventListener('close',clear);
  if(active.data.kind==='legend'&&saved?.isConnected&&document.activeElement===document.body)saved.focus?.({preventScroll:true});
  active=null;saved=null
 }
 function point(el){
  const r=el?.getBoundingClientRect();if(!r||!r.width||!r.height)return null;
  return [r.x+Math.min(r.width*.5,28),r.y+r.height*.5]
 }
 function announce(d){
  const now=performance.now(),kind=d.kind,reveal=kind==='legend',low=kind==='till'||kind==='goal',dlg=front();
  if(!document.body||document.hidden||!budgets[kind])return;
  if(low&&(dlg||select('#upgradePanel.show')?.getClientRects().length||active&&active.data.kind!=='till'))return;
  if(kind==='till'&&(now<busyUntil||reduced.matches||!document.body.classList.contains('brief697')))return;
  if(kind==='goal'&&now-lastGoal<3500)return;
  if(active?.data.kind==='legend')return;
  if(kind==='goal')lastGoal=now;
  clear();
  const W=innerWidth,H=innerHeight,host=dlg||document.body;
  const hud=select('#actions697 .top72'),head=dlg?.querySelector('header')||select('#upgradePanel.show #upHead');
  const base=head||hud,top=base?.getBoundingClientRect()?.bottom;
  const target=dlg?.querySelector('header span')||select('#upgradePanel.show #upMoney')||select('.go72-chainName');
  d.to=point(target)||[W*.83,58];
  d.from=lastTap&&now-clock<900&&kind!=='till'?[...lastTap]:[W/2,H*.72];
  d.at=top>0&&top<H*.55?top+44:Math.min(110,H*.18);
  d.reduce=reduced.matches;d.end=budgets[kind];
  if(kind==='till')busyUntil=now+870;
  const panel=document.createElement('div'),canvas=kind==='till'&&spare||document.createElement('canvas');
  panel.className='bravo721'+(reveal?' premiere721':'');panel.setAttribute('popover','manual');
  const comment=[d.title,d.sub].filter(Boolean).join(' · ');
  if(reveal){panel.setAttribute('role','button');panel.tabIndex=0;panel.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();clear()}});panel.setAttribute('aria-label','五星新拍檔 · '+comment+' · 輕觸繼續');panel.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();clear()})}
  else if(comment){panel.setAttribute('role','status');panel.setAttribute('aria-label',comment)}
  const scale=Math.min(devicePixelRatio||1,reveal?2:1.5,Math.sqrt(1450000/(W*H)));
  if(canvas.width!==Math.round(W*scale)||canvas.height!==Math.round(H*scale)){
   canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale)
  }
  const ctx=canvas.getContext('2d');if(!ctx)return;
  ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  if(reveal&&(!image||page!==d.look)){
   page=d.look;image=new Image();image.src='portrait750-'+page+'.webp'
  }
  panel.appendChild(canvas);host.appendChild(panel);
  try{panel.showPopover()}catch{panel.removeAttribute('popover')}
  const scene=active={data:d,layer:panel,watch:dlg};
  dlg?.addEventListener('close',clear,{once:true});
  if(reveal){saved=document.activeElement;panel.focus({preventScroll:true})}
  let last=-100,begin=performance.now(),elapsed=0;
  const loop=t=>{
   if(scene!==active)return;
   // Don't skip the reveal if loading the portrait temporarily stalls rendering.
   const stamp=Math.max(0,t-begin),ms=reveal?Math.min(stamp,elapsed+110):stamp;
   elapsed=ms;
   if(ms>=d.end||!panel.isConnected){clear();return}
   if(ms-last>30){
    last=ms;ctx.clearRect(0,0,W,H);
    try{mkPaint721(ctx,W,H,d,ms,reveal&&image?.naturalWidth?image:null)}catch{clear();return}
   }
   token=requestAnimationFrame(loop)
  };
  loop(begin)
 }
 window.mkFx721=(kind,title,sub,extra)=>{
  try{announce({kind,title,sub,...extra})}catch{clear()}
 };
 window.mkPrize721=r=>{if(r?.count)window.mkFx721(r.gifts.length||r.count>=5||r.cash>=1000?'big':'prize',r.cash?'+$'+number(r.cash):'收藏入冊',r.gifts.length?'收到 '+r.gifts.length+' 份禮物':'領取 '+r.count+' 項獎勵')};
 document.addEventListener('pointerdown',e=>{
  if(e.isPrimary===false||e.button)return;
  if(active?.data.kind!=='legend')clear();
  lastTap=[e.clientX,e.clientY];clock=performance.now()
 },true);
 document.addEventListener('click',e=>{
  if(reduced.matches)return;
  const b=e.target?.closest?.('button:not([disabled])');
  if(!b||b.classList.contains('bravo721')||b.id==='invite560'||b.closest('#mk-tickets,#mk-front,[data-pickup]'))return;
  b.animate?.([{scale:'.955'},{scale:'1.026',offset:.56},{scale:'1'}],{duration:218,easing:'ease-out'})
 },true);
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&active){
   if(active.data.kind==='legend'){e.preventDefault();e.stopImmediatePropagation()}
   clear()
  }
 },true);
 document.addEventListener('visibilitychange',clear);window.addEventListener('resize',clear);
 window.addEventListener('pagehide',()=>{clear();image=null;spare=null})
})();
