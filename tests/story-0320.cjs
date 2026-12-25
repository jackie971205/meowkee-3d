// Old QA entry point now checks that the retired album and quizzes cannot mount.
const fs=require('fs'),ok=require('assert/strict');
const get=k=>fs.readFileSync(fs.readdirSync('.').find(v=>v.startsWith(k+'-')&&v.endsWith('.js')),'utf8');
const r=get('restaurant'),d=get('dispatch'),h=fs.readFileSync('index.html','utf8');
ok(!/id="(?:story410|album410|book312|news312|brief400)"/.test(h));
ok(!/album420|試答一題|答啱|function show400|data-next400/.test(r));
ok(!/q\.thanks|q\.line|阿晴寄嚟第一封信/.test(d));
ok(h.includes('id="target312"')&&h.includes('id="floor312"')&&h.includes('id="guide312"'));
ok(r.includes("cue552.tick(course330())")&&r.includes('z.study+=5'));
console.log('PASS retired scenes, quizzes, challenge/task/help affordances')
