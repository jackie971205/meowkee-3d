// Call from solo runner on an empty shop (SC=story).
module.exports=({D,ok})=>{
 const reset=D('mkResetSeats'),issue=D('mkIssue'),seat=D('mkSeatIssue'),walk=D('mkWalkBuild'),slots=D('mkSeatSlots');
 for(const [l,n] of [4,6,6,10,12,14,15,15].entries()){
  D('He=mkRoomStep='+l+';mkRoomSync()');
  const a=reset(Array.from({length:n},(_,i)=>({type:'table',id:'a'+i})));
  ok(a);ok.equal(issue(a),'');ok.equal(seat(a),'');
  const m=walk(.39,false,a);
  for(const t of a)slots(t.type).forEach((_,i)=>ok(!m.seatSide(t,i).screened));
  console.log('PASS tier',l,'round tables',n)
 }
};
