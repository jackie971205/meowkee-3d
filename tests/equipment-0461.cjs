// SC='story&school=profit&room=stoves' WIDTH=390 HEIGHT=844 node tests/solo-0180.cjs equipment461 41
// Uses the meshes created during the real boot sequence, before any station is moved.
module.exports=({D,R,A,ok,store,W,fit200})=>{
 const expected={
  milktea:'teaBoiler',coffee:'coffeeBoiler',pinebun:'bunOven',eggtart:'tartOven',
  noodle:'noodleBoiler',cartnoodle:'noodleBoiler',siumei:'roastBlock',porkchop:'riceOven',
  dessert:'iceMixer',redbean:'beanMixer',frenchtoast:'toastPan',satay:'noodleBoiler',
  wonton:'noodleBoiler',curry:'curryWok'
 };
 ok(D("watch461()&&follow461&&Ws==='kitchen'"));
 const art=D('hk240()'),Vec=D('D'),camera=D('Xt'),scene=D('K'),cook=D('f0').find(c=>c.group.visible);
 ok.equal(R.length,Object.keys(expected).length);
 ok.equal(new Set(R.map(s=>s.id)).size,R.length);
 ok.equal(art.appliance461('future').name,'冰室 · stove');
 ok.throws(()=>art.shape(undefined),/Unknown model/);
 fit200();
 const bench=D('MKSpace460').benchY,shop=W.here522(),before=shop.activeSales;
 A.advance(90);ok(shop.activeSales>before);
 ok(W.save());ok(!Object.keys(store).some(k=>k.startsWith('mk.60.main')));
 ok(D("follow461&&Ws==='kitchen'"));
 D('mkShowFood()');
 let gap=Infinity,maxHeight=0;
 for(const s of R){
  const kit=s.kit430;
  ok(kit.visible&&kit.children.length>0,s.id);ok.equal(kit.position.x,s.x);
  ok.equal(kit.name,'冰室 · '+expected[s.id]);
  R.forEach(t=>t.busy=+(s===t));
  cook.group.position.set(s.x,D('MKSpace460').floorY,s.cookZ);
  cook.group.userData.mode70='cook';
  for(let i=0;i<9;i++){
   D('nn+=.113;art75.tick()');
   for(const p of [cook.staff420.pawR,cook.staff420.pawL])ok(p.position.toArray().every(Number.isFinite))
  }
  scene.updateMatrixWorld(true);
  // Check both normal framing and the cook's close-up. Geometry in front of the
  // face must project below the eye line, even at the edges of the kitchen.
  const points=[];
  D('stoveNote461(re['+s.idx+'],"2 份同煮")');
  const note=D('El[El.length-1].s');
  ok.equal(note.position.x,s.x);
  ok(note.scale.x<1.3);
  for(const obj of kit.children){
   const {position,normal}=obj.geometry.attributes,index=obj.geometry.index;
   ok(position.count>0&&normal.array.every(Number.isFinite));
   if(index)ok(index.array.every(i=>i<position.count));
   for(let i=0;i<position.count;i++){
    const v=new Vec().fromBufferAttribute(position,i).applyMatrix4(obj.matrixWorld);
    ok(Math.abs(v.x-s.x)<.63&&Math.abs(v.z-s.z)<.72,s.id+' footprint');
    ok(v.y>=bench&&v.y-bench<.915,s.id+' height');
    maxHeight=Math.max(maxHeight,v.y-bench);points.push(v)
   }
  }
  for(const view of ['mkFrame()','Oy()']){
   const [,a,d,x,y,z,fov]=D(view);
   if(view==='Oy()')ok.equal(x,s.x);
   camera.fov=fov;camera.updateProjectionMatrix();
   camera.position.set(x,y+Math.cos(a)*d,z+Math.sin(a)*d);
   camera.lookAt(x,y,z);camera.updateMatrixWorld();
   const eye=new Vec(s.x,cook.group.position.y+1.63*cook.group.scale.y,s.cookZ+.165).project(camera);
   const hat=new Vec(s.x,cook.group.position.y+2.8*cook.group.scale.y,s.cookZ).project(camera);
   const bottom=note.position.clone().project(camera).y-
    note.scale.y/(2*Math.tan(fov*Math.PI/360)*-note.position.clone().applyMatrix4(camera.matrixWorldInverse).z);
   ok(bottom>hat.y,s.id+' '+view+' batch banner overlaps hat');
   const p=new Vec();
   let top=-Infinity;
   for(const v of points)if(Math.abs(v.x-s.x)<.145)top=Math.max(top,p.copy(v).project(camera).y);
   const delta=(eye.y-top)*innerHeight/2;
   ok(Number.isFinite(delta)&&delta>0,s.id+' '+view+' eye clearance '+delta);
   gap=Math.min(gap,delta)
  }
 }
 D("Dr('overview')");ok(D("!follow461&&Ws==='overview'"));
 console.log('PASS equipment461',innerWidth,innerHeight,{gap,maxHeight,stations:R.length,sales:shop.activeSales-before});
};
