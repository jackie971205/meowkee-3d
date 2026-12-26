// Actual input, ray picking and camera. DOM, WebGL render and audio are stubs. No live saves.
process.env.SC='story&school=profit&room=studio';
const fs=require('fs'),path=require('path'),file=path.resolve('tests/solo-0180.cjs');
let text=fs.readFileSync(file,'utf8');
text=text.slice(0,text.indexOf("if(mode110==='models420')"));
process.argv=['node',file,'tier470','41'];
text=text.replace("vm.runInThisContext(s,{displayErrors:false})", "s=s.replace('return {open,close,train340,freeTable,end340,inScene572:', 'return {qa572:{get d(){return d},get sel(){return selected},get len(){return history.length},get active(){return !!gesture},project572,ground572,pick572,fit572,render572,attach572,detach572,contacts572,pieces350,lens572},open,close,train340,freeTable,end340,inScene572:');vm.runInThisContext(s,{displayErrors:false})");
new Function('require',text+';('+main.toString()+')();}catch(e){console.error(e.stack?.split("\\n").filter(x=>x.length<500).slice(0,12).join("\\n"));process.exitCode=1}')(require('node:module').createRequire(file));
function main(){
 const ED=D('mkEditor'),Q=ED.qa572,view=node('ml3d350'),stage=node('stage572'),web=D('Mn.domElement'),click=id=>node(id).onclick(),d0=cash(),L=Q.lens572, snap=()=>JSON.stringify(Q.d);
 globalThis.HTMLCanvasElement=class {static [Symbol.hasInstance](o){return o===web||o===view}};
 globalThis.ResizeObserver=class{observe(){}disconnect(){}};
 let draws=0;globalThis.requestAnimationFrame=()=>++draws;
 web.parentNode=mock();D('Mn').getPixelRatio=()=>1;
 let box;stage.getBoundingClientRect=view.getBoundingClientRect=()=>box;
 const hover=(a,y=.48)=>Q.project572(a.x,y,a.z).map((v,i)=>v/2+(i?box.top:0));
 const on=(kind,id,[x,y],dx=0,dy=0)=>view[kind==='lostpointercapture'?'onlostpointercapture':'onpointer'+kind]({button:0,currentTarget:view,pointerId:id,clientX:x+dx,clientY:y+dy,preventDefault(){}});
 for(const [width,height,top] of [[320,296,46],[390,513,54],[430,601,54]]){
 box={width,height,top,left:0,right:width,bottom:height+top};
 if(!ED.inScene572())Q.attach572();click('home572');Q.render572('');
 const original=snap(),start=Q.len,first=Q.d.items[0],p=hover(first),mid=[p[0]+62,p[1]],I=first.id;
 ok.equal(Q.pick572({clientX:p[0],clientY:p[1]}),I);
 on('down',1,p);on('move',1,p,4,3);on('up',1,p,4,3);ok.equal(original,snap());ok.equal(Q.sel,I);
 on('down',1,p);on('move',1,p,40,12);ok.notEqual(original,snap());on('cancel',1,p);ok.equal(original,snap());
 on('down',1,p);on('move',1,p,50);on('lostpointercapture',1,p);ok.equal(original,snap());
 on('down',1,p);on('up',1,hover(Q.d.items[1]));ok.notEqual(original,snap());ok(node('ml-apply').disabled);
 const bad=snap();click('ml-undo');ok.equal(original,snap());click('ml-redo');ok.equal(snap(),bad);
 click('ml-undo');ok.equal(original,snap());click('ml-clear');ok.equal(Q.d.items.length,0);ok(node('ml-redo').disabled);
 click('ml-undo');ok.equal(original,snap());click('ml-redo');ok.equal(Q.d.items.length,0);
 click('ml-undo');ok.equal(original,snap());
 console.log('PASS red invalid draft, cash safe, undo/redo, divergent history',width);
 click('ml-snap');const startZ=Q.d.items[0].z;click('step6703');
 ok(Math.abs(Q.d.items[0].z-startZ-.1)<1e-6);click('ml-undo');click('ml-snap');ok.equal(snap(),original);
 const times=[];
 for(let i=0;i<100;i++){
 const ts=process.hrtime.bigint();click('home572');
 on('down',1,p);on('move',1,p,-10,17);
 ok.notEqual(original,snap());
 on('down',2,mid);ok.equal(original,snap());on('move',2,mid,16,20);
 ok(Math.abs(L.zoom-Math.hypot(88,3)/Math.hypot(72,17))<.0001&&L.yaw>.15);
 const screen=[(p[0]+mid[0]+16)/2,p[1]+10];
 const center=Q.ground572({clientX:screen[0],clientY:screen[1]});
 if(i%4===0){on('down',3,p);on('move',3,p,-42);on('up',3,p)}
 on('up',2,mid,16,20);on('move',1,p,88,58);on('up',1,p,88,58);
 ok.equal(original,snap());ok(!Q.active&&!Q.contacts572.size);ok.equal(cash(),d0);ok.equal(Q.len,start);ok.equal(Q.sel,I);
 times.push(Number(process.hrtime.bigint()-ts)/1e6);
 }
 click('home572');ok.equal(L.zoom,1);ok.equal(L.yaw,0);
 const blank=[width/2,top+height*.79],before=L.x;on('down',4,blank);on('move',4,blank,30);on('up',4,blank,30);ok.notEqual(before,L.x);ok.equal(snap(),original);
 click('home572');on('down',5,p);on('up',5,hover({x:-5.5,z:0}));ok.notEqual(original,snap());click('ml-undo');ok.equal(original,snap());ok.equal(cash(),d0);
 times.sort((a,b)=>a-b);console.log(JSON.stringify({width,gestures:times.length,medianMs:times[49],p95Ms:times[94],framesScheduled:draws,items:Q.pieces350.size}));
 }

 click('home572');
 const original=snap(),a=Q.d.items[0],first=hover(a),open=hover({x:-5.5,z:0},.12);
 on('down',1,first);on('up',1,first);on('down',1,open);on('up',1,open);ok.notEqual(original,snap());click('ml-undo');ok.equal(original,snap());
 const card=node('ml-add-snug572'),start=[93,box.bottom+122],stop=hover({x:-5.5,z:.5},0);
 const fire=(part,p)=>card['onpointer'+part]({button:0,pointerId:11,clientX:p[0],clientY:p[1]});
 fire('down',start);fire('move',stop);ok(Q.active);ok.notEqual(original,snap());on('down',2,first);on('up',2,first);
 fire('up',stop);card.onclick({detail:1});ok.equal(original,snap());ok(!Q.active);
 fire('down',start);fire('move',stop);fire('up',stop);card.onclick({detail:1});ok.equal(Q.d.items.length,5);click('ml-undo');ok.equal(original,snap());
 click('garden570');Q.render572('');ok.equal(Q.pieces350.size,20);
 const n=Q.d.items.length,journal=snap(),picked=[];
 for(let i=0;i<8;i++){
  click('orbit572');Q.render572('');
  for(const a of Q.d.items){
   const [clientX,clientY]=hover(a,.36);
   if(clientX<0||clientX>box.width||clientY<box.top||clientY>box.bottom)continue;
   const hit=Q.pick572({clientX,clientY});if(hit===a.id)picked.push(hit)
  }
 }
 ok.equal(new Set(picked).size,n);ok.equal(journal,snap());ok.equal(cash(),d0);
 console.log('PASS catalog rollback, tap placement, eight angles, distinct targets',n,'matches',picked.length);

 Q.detach572();ok(!ED.inScene572())
}
