// Run node tests/locale-0300.cjs from the game root. No game saves are read or modified.
const fs=require('node:fs'),vm=require('node:vm'),ok=require('node:assert/strict');
const path=fs.readFileSync('index.html','utf8').match(/src="(\.\/start[\w.-]*\.js)"/)[1];
const src=fs.readFileSync(path,'utf8');
function setup(languages,search='',saved,denied=false){
 const entries={'mk.language.v1':saved,'save.game':'唔該'},root={dataset:{}},pick={options:[{}]};
 let observe,onload,go;
 const ctx={URLSearchParams,URL,document:{documentElement:root,getElementById:id=>pick,addEventListener:(k,fn)=>{if(k==='DOMContentLoaded')onload=fn}},
   location:{search,href:'https://example.org/game/'+search,replace:href=>go=href},
   navigator:{languages},localStorage:{getItem(k){if(denied)throw Error();return entries[k]},setItem(k,v){if(denied)throw Error();entries[k]=v}},
   MutationObserver:class{constructor(fn){observe=fn} observe(){}}
 };
 ctx.window=ctx;vm.createContext(ctx);vm.runInContext(src,ctx);
 onload();
 return {api:vm.runInContext('MKLanguage300',ctx),lang:root.lang,entries,pick,observe,go:()=>go}
}
const variants=[
 [['zh-HK'],'hk'],[['zh-Hant-HK'],'hk'],[['yue-Hant'],'hk'],[['zh-MO'],'hk'],[['en-US'],'hk'],
 [['zh-TW'],'tw'],[['zh_Hant_TW'],'tw'],[['en-US','zh-Hant'],'tw'],[['zh-CN'],'cn'],[['zh-SG'],'cn'],
 [['zh-Hans-HK'],'cn'],[['zh-Hans-CN-u-hc-h24'],'cn'],[['cmn-Hans'],'cn'],[['zh'],'cn'],[[],'hk']
];
for(const [langs,mode] of variants)ok.equal(setup(langs).api.mode,mode,langs.join(','));
const trad=setup(['zh-CN'],'','tw'),simp=setup(['zh-TW'],'?lang=cn','hk'),fallback=setup(['zh-CN'],'?lang=bogus',null,true);
const markup=fs.readFileSync('index.html','utf8').match(/<select id="lang300"[^>]*>([\s\S]*?)<\/select>/)[1];
ok.deepEqual([...markup.matchAll(/<option[^>]*>([^<]+)/g)].map(m=>m[1]),['简体中文','繁體中文','香港廣東話']);
ok.equal(setup(['zh-TW']).pick.value,'tw');ok.equal(setup(['zh-CN'],'','auto').pick.value,'cn');
ok.equal(trad.pick.value,'tw');ok.equal(simp.pick.value,'cn');
ok.equal(trad.lang,'zh-Hant');ok.equal(simp.lang,'zh-Hans');ok.equal(fallback.api.mode,'cn');
const a={href:'https://example.org/game/?play=story&school=solo&v=0300'};
simp.api.links({querySelectorAll:()=>[a]});ok.equal(new URL(a.href).searchParams.get('lang'),'cn');
ok.equal(simp.api.home('?v=0300'),'?v=0300&lang=cn');ok.equal(simp.entries['mk.language.v1'],'hk');
for(const [ctx,pref] of [[trad,'hk'],[simp,'tw'],[fallback,'hk']]){
 ctx.pick.value=pref;ctx.pick.onchange();ok.equal(ctx.entries['save.game'],'唔該');
 if(ctx===fallback)ok.equal(new URL(ctx.go()).searchParams.get('lang'),pref);
 else{ok.equal(ctx.entries['mk.language.v1'],pref);ok(!new URL(ctx.go()).searchParams.has('lang'))}
}
for(const [raw,tw,cn] of [
 ['拖客人入座','拖曳客人入座','拖动客人入座'],
 ['撳下面「餐品」，免費解鎖菠蘿油','點選下方「餐品」，免費解鎖菠蘿油','点击下方「餐品」，免费解锁菠萝油'],
 ['乾淨喇','擦乾淨了','擦干净了'],
 ['餐蛋麵 $900 · 仲差 $266　睇餐品 ›','餐蛋麵 $900 · 還差 $266　查看餐品 ›','餐蛋面 $900 · 还差 $266　查看餐品 ›'],
 ['請廚師或樓面','招募廚師或服務員','招聘厨师或服务员'],
 ['按住菠蘿油，拖去客枱綠圈','按住菠蘿油，拖到餐桌的綠圈內','按住菠萝油，拖到餐桌的绿圈内']
]){
 ok.equal(trad.api.translate(raw),tw);ok.equal(simp.api.translate(raw),cn);
 ok.equal(simp.api.translate(raw,'hk'),raw)
}
const guest={data:'撳客人頭上「落單」',nodeType:3,isConnected:true,parentElement:{closest:()=>null}};
const name={...guest,parentElement:{closest:()=>true}};
simp.observe([{type:'childList',addedNodes:[guest,name]}]);
ok.equal(guest.data,'点击客人上方的「点餐」');ok.equal(name.data,'撳客人頭上「落單」');
guest.data='來回抹枱';simp.observe([{type:'characterData',target:guest}]);ok.equal(guest.data,'来回擦桌');
let value='點請第一位廚師';
const target={getAttribute:()=>value,closest:()=>null,setAttribute:(k,v)=>value=v};
simp.observe([{type:'attributes',target,attributeName:'aria-label'}]);ok.equal(value,'如何聘请第一位厨师');
console.log('PASS locale-0300',variants.length,'preferences, fallback, saved override, welcome strings, dynamic text, names, labels');
// Check actual shipped dialogue, not just a few isolated terms.
const readScript=name=>fs.readFileSync(fs.readFileSync('index.html','utf8').match(new RegExp('src="(\\./'+name+'[\\w.-]*\\.js)"'))[1],'utf8');
const g=readScript('(?:restaurant|game)'),r=readScript('(?:dispatch|rules)');
const blocks=[...g.slice(g.indexOf('const mkTrip='),g.indexOf('let windowMap,site')).matchAll(/'([^'\n]+[。！？])'/g),
 ...r.matchAll(/line:'([^'\n]+[。！？])'/g),
 ...r.slice(r.indexOf('const hosts91='),r.indexOf('const modes91=')).matchAll(/'([^'\n]+[。！？」])'/g),
 ...r.matchAll(/\['新手','[^']+','([^'\n]+)'/g)];
ok(blocks.length>=95);
for(const [,s] of blocks){
 ok.equal(simp.api.translate(s,'hk'),s);
 for(const x of [trad,simp]){
  const t=x.api.translate(s);
  ok.doesNotMatch(t,/[唔嗰佢冇啲晒嘅嘢喺咗畀俾啖揀靚撳攞鍾嚟喇]/);
  if(x===simp)ok.doesNotMatch(t,/[廚檔賣單點進這幾動裡從門還間廳選過飲樣爐團務員]/)
 }
}
ok.equal(trad.api.translate('行完花園街，最掛住你杯奶茶。'),'逛完花園街，最想喝的就是你泡的奶茶。');
ok.equal(simp.api.translate('鳳姐，照舊留杯熱嘅畀你！'),'凤姐，还是老样子，给您留了一杯热奶茶！');
ok.equal(simp.api.translate('按住出餐口杯茶，拖到2號枱綠圈放手。'),'按住出餐口的奶茶，拖到2 号桌的绿圈内放开。');
console.log('PASS opening and story',blocks.length);

for(const [raw,tw,cn] of [
 ['3 份待送 · 幫手送餐 ›','3 份待送 · 協助送餐 ›','3 份待送 · 协助送餐 ›'],
 ['先清理餐桌','先清理餐桌','先清理餐桌'],
 ['只餘 2 座','只剩 2 座','只剩 2 座'],
 ['客人不搭桌','客人不接受併桌','客人不接受拼桌'],
 ['再斬一碟','再做一份','再做一份'],
 ['再沖一杯','再沖一杯','再冲一杯'],
 ['最多兩星','最多兩星','最多两星'],
 ['已坐滿','已坐滿','已坐满'],
 ['叉燒備料','預備叉燒','预备叉烧']
]){ok.equal(trad.api.translate(raw),tw);ok.equal(simp.api.translate(raw),cn)}
console.log('PASS service, grades, replays and seating');
