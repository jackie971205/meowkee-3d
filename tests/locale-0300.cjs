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
ok.equal(setup(['en-US'],'','cn').pick.options[0].textContent,'跟随系统 · 香港廣東話');
ok.equal(trad.pick.options[0].textContent,'跟隨系統 · 简体中文');
ok.equal(trad.lang,'zh-Hant');ok.equal(simp.lang,'zh-Hans');ok.equal(fallback.api.mode,'cn');
const a={href:'https://example.org/game/?play=story&school=solo&v=0300'};
simp.api.links({querySelectorAll:()=>[a]});ok.equal(new URL(a.href).searchParams.get('lang'),'cn');
ok.equal(simp.api.home('?v=0300'),'?v=0300&lang=cn');ok.equal(simp.entries['mk.language.v1'],'hk');
for(const [ctx,pref] of [[trad,'auto'],[simp,'tw'],[fallback,'hk']]){
 ctx.pick.value=pref;ctx.pick.onchange();ok.equal(ctx.entries['save.game'],'唔該');
 if(ctx===fallback)ok.equal(new URL(ctx.go()).searchParams.get('lang'),pref);
 else{ok.equal(ctx.entries['mk.language.v1'],pref);ok(!new URL(ctx.go()).searchParams.has('lang'))}
}
for(const [raw,tw,cn] of [
 ['撳門口「問幾位」','點選門口的「請問幾位」','点击门口的「请问几位」'],
 ['撳下面「檔口」，免費解鎖菠蘿油','點選下方「攤位」，免費解鎖菠蘿油','点击下方「档口」，免费解锁菠萝油'],
 ['乾淨喇','擦乾淨了','擦干净了'],
 ['餐蛋麵 $900 · 仲差 $266　睇檔口 ›','餐蛋麵 $900 · 還差 $266　查看攤位 ›','餐蛋面 $900 · 还差 $266　查看档口 ›'],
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
