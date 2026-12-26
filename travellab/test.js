// Run locally: node test.js (no dependencies). This is not loaded by index.html.
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const elements=new Map();
function el(){return {innerHTML:'',textContent:'',value:'',classList:{add(){},remove(){}},addEventListener(){},querySelector(){return el()}}}
const doc={querySelector(s){if(!elements.has(s))elements.set(s,el());return elements.get(s)},querySelectorAll(){return []},documentElement:{},addEventListener(){}};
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
lang='ko';page='plan';cfg=defaultConfig();
expect(findOrigin('부산').code==='PUS'&&findOrigin('김해').code==='PUS','부산/김해→PUS');
expect(findOrigin('서울').code==='ICN'&&findOrigin('인천').code==='ICN','서울/인천→ICN');
expect(findOrigin('김포').code==='GMP','김포→GMP');
expect(findOrigin('다낭').code==='DAD'&&findOrigin('하노이').code==='HAN','다낭→DAD, 하노이→HAN');
expect(findOrigin('Busan').code==='PUS'&&findOrigin('pus').code==='PUS'&&findOrigin('Gimhae').code==='PUS','English/code search');
expect(parseOrigin('부산 / 김해 (PUS)').code==='PUS'&&parseOrigin('서울 / 인천 (ICN)').code==='ICN'&&parseOrigin('김포 (GMP)').code==='GMP','origin label parse');
expect(airport('김해')==='PUS'&&airport('김포')==='GMP'&&airport('인천')==='ICN','airport from Korean alias');
expect(defaultConfig().originCode==='ICN'&&defaultConfig().cities.every(x=>x.code==='DAD'),'default codes');
const san=sanitize({...c,origin:'Busan',originCode:'',cities:[{name:'Hanoi',code:''},{name:'Ho Chi Minh City',code:''}]});
expect(san.origin==='Busan'&&san.originCode==='PUS','sanitize origin code');
expect(san.cities[0].code==='HAN'&&san.cities[1].code==='SGN','sanitize destination codes');
const sanko=sanitize({...c,origin:'김해',originCode:'',cities:[{name:'다낭',code:''}]});
expect(sanko.origin==='Busan'&&sanko.originCode==='PUS'&&sanko.cities[0].name==='Da Nang'&&sanko.cities[0].code==='DAD','sanitize Korean origin/destination');
render();
let ph=document.querySelector('#app').innerHTML;
expect(ph.includes('id="originInput"')&&ph.includes('value="서울 / 인천 (ICN)"'),'origin input label');
expect(ph.includes('name="originCode"')&&ph.includes('value="ICN"'),'origin code prefilled');
expect((ph.match(/data-ac="city"/g)||[]).length===2,'city autocomplete inputs');
expect(ph.includes('value="DAD"'),'city code prefilled');
expect(ph.includes('class="ac-list"'),'autocomplete list rendered');
expect(acSuggest('origin','김해').includes('data-code="PUS"')&&acSuggest('origin','김포').includes('data-code="GMP"'),'origin suggestions PUS/GMP');
expect(acSuggest('origin','인천').includes('data-code="ICN"')&&acSuggest('origin','서울').includes('data-code="ICN"'),'origin suggestions ICN');
expect(acSuggest('origin','하노이').includes('data-code="HAN"')&&acSuggest('origin','다낭').includes('data-code="DAD"'),'origin suggestions HAN/DAD');
expect(acSuggest('city','하노이').includes('data-code="HAN"')&&acSuggest('city','다낭').includes('data-code="DAD"'),'city suggestions HAN/DAD');
expect(!acSuggest('city','DAD').includes('Ho Chi Minh'),'city code filter');
const bh=sanitize({...c,origin:'Busan',originCode:'PUS',cities:[{name:'Hanoi',code:'HAN'}],start:'2027-03-14',end:'2027-03-18'});
activeTrip={id:'t2',config:bh};page='result';render();
let rh=document.querySelector('#app').innerHTML;
expect(rh.includes('dcity=PUS')&&rh.includes('acity=HAN'),'Trip.com dcity/acity PUS→HAN');
expect(rh.includes('/transport/flights/pus/han/'),'Skyscanner pus/han');
expect(rh.includes('dcity=HAN')&&rh.includes('acity=PUS'),'Trip.com return HAN→PUS');
console.log('PASS: 20 languages, 96 core + 19 supplemental messages, 3-city schedule, budget, affiliate and comparison URLs, currency and RTL, Unicode share round-trip, airport search/auto codes (부산→PUS, 서울/인천→ICN, 김포→GMP, 다낭→DAD, 하노이→HAN), Trip.com dcity/acity and Skyscanner links.');
`.replace('cfg=structuredClone?c:c','cfg=c'),ctx);
