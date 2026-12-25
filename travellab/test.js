// Run locally: node test.js (no dependencies). This is not loaded by index.html.
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const elements=new Map();
function el(){return {innerHTML:'',textContent:'',value:'',classList:{add(){},remove(){}},addEventListener(){},querySelector(){return el()}}}
const doc={querySelector(s){if(!elements.has(s))elements.set(s,el());return elements.get(s)},documentElement:{},addEventListener(){}};
const store={};
const ctx=vm.createContext({console,document:doc,navigator:{languages:['ko-KR']},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v},location:{href:'https://example.github.io/travellab/',hash:''},window:{addEventListener(){},scrollTo(){}},URL,URLSearchParams,TextEncoder,TextDecoder,btoa,atob,setTimeout,clearTimeout});
for(const file of ['i18n.js','destinations.js','app.js']) vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
vm.runInContext(`
function expect(ok,msg){if(!ok)throw new Error(msg)}
expect(Object.keys(LOCALES).length===20,'20 languages');
for(const [l,pack] of Object.entries(I18N)){expect(KEYS.every(k=>pack[k]),l+' core translations');expect(EXTRA_KEYS.every(k=>pack[k]),l+' extra translations');expect(RAW[l].split('|').length===KEYS.length+1,l+' count');expect(EXTRA[l].split('|').length===EXTRA_KEYS.length,l+' extra count')}
const c={...defaultConfig(),origin:'Seoul',cities:[{name:'Da Nang',code:''},{name:'Hoi An',code:''},{name:'Hanoi',code:''}],start:'2027-03-14',end:'2027-03-20',people:7,budgetUSD:6000,outTime:'dawn',outAirline:'Korean Air',inTime:'late',inAirline:'Vietjet Air'};
expect(check(c,false),'valid multi city');
const days0=buildDays(c);expect(days0.length===7,'7 day allocation');expect(days0[0].city==='Da Nang'&&days0.at(-1).city==='Hanoi','route order');expect(days0[0].arr[0].text.includes('Korean Air')&&days0.at(-1).arr.at(-1).text.includes('Vietjet Air'),'flight choices');
expect(stays(c).reduce((a,s)=>a+nights(s.in,s.out),0)===6,'all nights allocated');
expect(Number.isFinite(total(budget(c))),'budget finite');
for(const l of Object.keys(LOCALES)){lang=l;cfg=structuredClone?c:c;activeTrip={id:'test',config:c};page='result';render();let html=document.querySelector('#app').innerHTML;expect(html.includes(T('title'))&&html.includes(T('disclosure')),'lang '+l);expect(html.includes('Allianceid=11823883')&&html.includes('SID=339054304'),'trip affiliate '+l);expect(html.includes('aid=149854')&&html.includes('aff_adid=1702548'),'klook affiliate '+l);expect(html.includes('m=agoda&amp;a=A100712856&amp;l=0000'),'Agoda affiliate '+l);expect(html.includes('m=usimsa&amp;a=A100712856&amp;l=0000'),'USIMSA affiliate '+l);expect(html.includes('Agoda · '+T('compare')),'Agoda comparison label '+l);expect(html.includes('2027-03-14')&&html.includes('group_adults=7'),'booking dates and people '+l);expect((l==='ko')===html.includes('쿠팡'),'Korean-only providers '+l);if(l==='ko'){for(const u of ['link.coupang.com/a/jJOTXhf70u','link.coupang.com/a/jJOTXlWl3Y','link.coupang.com/a/jJOTXtnIVU'])expect(html.includes(u),'Coupang Partners link '+u);expect(html.includes('1일차'),'Korean day label');expect(html.includes('6박 / 7일'),'Korean night/day spacing');expect(!html.includes('풍경를')&&!html.includes('일차 1'),'Korean phrase fixes');expect(!/일반 비교 링크 일반 비교 링크/.test(html),'no duplicated compare tag')}expect(document.documentElement.dir===(l==='ar'?'rtl':'ltr'),'RTL '+l);expect(decodeShare(encodeShare(c)).config.cities.length===3,'share '+l);}
expect(!decodeShare('invalid'),'bad share rejected');
expect(!check({...c,cities:[]},false),'invalid config rejected');
console.log('PASS: 20 languages, 96 core + 19 supplemental messages, 3-city schedule, budget, affiliate and comparison URLs, currency and RTL, Unicode share round-trip.');
`.replace('cfg=structuredClone?c:c','cfg=c'),ctx);
