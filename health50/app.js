'use strict';
/* 50 건강코치 MVP
   음식 데이터: 1인분 기준 추정값 (칼로리 kcal, 탄수화물/단백질/지방 g, 나트륨 mg, 당분 g) */
const FOODS=[
 {name:'흰쌀밥 1공기',kcal:300,carb:65,protein:6,fat:1,sodium:5,sugar:0},
 {name:'잡곡밥 1공기',kcal:290,carb:60,protein:7,fat:2,sodium:5,sugar:1},
 {name:'국밥 1그릇',kcal:650,carb:70,protein:35,fat:24,sodium:1800,sugar:3},
 {name:'김치찌개 1인분',kcal:450,carb:25,protein:28,fat:26,sodium:1900,sugar:6},
 {name:'된장찌개 1인분',kcal:250,carb:22,protein:16,fat:10,sodium:1700,sugar:5},
 {name:'순두부찌개 1인분',kcal:320,carb:18,protein:20,fat:18,sodium:1600,sugar:4},
 {name:'삼겹살 1인분(150g)',kcal:500,carb:0,protein:25,fat:45,sodium:120,sugar:0},
 {name:'소고기 구이 1인분(150g)',kcal:380,carb:0,protein:38,fat:24,sodium:110,sugar:0},
 {name:'닭가슴살 1개(120g)',kcal:170,carb:0,protein:36,fat:3,sodium:90,sugar:0},
 {name:'생선구이 1토막',kcal:220,carb:0,protein:28,fat:11,sodium:350,sugar:1},
 {name:'회 1인분',kcal:300,carb:2,protein:42,fat:13,sodium:250,sugar:0},
 {name:'초밥 10개',kcal:480,carb:75,protein:20,fat:10,sodium:900,sugar:12},
 {name:'라면 1개',kcal:500,carb:78,protein:10,fat:16,sodium:1900,sugar:3},
 {name:'짜장면 1그릇',kcal:700,carb:105,protein:18,fat:22,sodium:1400,sugar:15},
 {name:'짬뽕 1그릇',kcal:650,carb:90,protein:25,fat:20,sodium:2200,sugar:8},
 {name:'칼국수 1그릇',kcal:550,carb:95,protein:18,fat:8,sodium:1600,sugar:4},
 {name:'냉면 1그릇',kcal:500,carb:95,protein:15,fat:5,sodium:1800,sugar:12},
 {name:'비빔밥 1그릇',kcal:600,carb:90,protein:18,fat:18,sodium:1100,sugar:12},
 {name:'김밥 1줄',kcal:450,carb:70,protein:12,fat:13,sodium:900,sugar:6},
 {name:'떡볶이 1인분',kcal:550,carb:95,protein:10,fat:12,sodium:1400,sugar:25},
 {name:'치킨 반 마리',kcal:800,carb:25,protein:55,fat:52,sodium:1200,sugar:5},
 {name:'피자 2조각',kcal:560,carb:64,protein:22,fat:24,sodium:1300,sugar:6},
 {name:'햄버거 1개',kcal:550,carb:48,protein:26,fat:27,sodium:1000,sugar:8},
 {name:'식빵 2장',kcal:260,carb:48,protein:8,fat:4,sodium:380,sugar:6},
 {name:'크루아상 1개',kcal:230,carb:26,protein:5,fat:12,sodium:260,sugar:6},
 {name:'계란프라이 2개',kcal:180,carb:1,protein:13,fat:14,sodium:180,sugar:1},
 {name:'두부 반 모',kcal:160,carb:4,protein:16,fat:9,sodium:30,sugar:1},
 {name:'나물 반찬 1접시',kcal:90,carb:10,protein:4,fat:4,sodium:450,sugar:3},
 {name:'김치 1접시',kcal:30,carb:5,protein:2,fat:0,sodium:800,sugar:2},
 {name:'샐러드 1접시',kcal:150,carb:12,protein:5,fat:9,sodium:300,sugar:6},
 {name:'과일 1개(사과·배)',kcal:110,carb:28,protein:1,fat:0,sodium:2,sugar:20},
 {name:'바나나 1개',kcal:105,carb:27,protein:1,fat:0,sodium:1,sugar:14},
 {name:'요거트 1개',kcal:120,carb:16,protein:6,fat:4,sodium:70,sugar:12},
 {name:'우유 1잔',kcal:130,carb:10,protein:7,fat:7,sodium:100,sugar:10},
 {name:'아메리카노 1잔',kcal:10,carb:2,protein:0,fat:0,sodium:5,sugar:0},
 {name:'믹스커피 1잔',kcal:55,carb:10,protein:1,fat:1,sodium:15,sugar:8},
 {name:'카페라떼 1잔',kcal:180,carb:16,protein:8,fat:9,sodium:110,sugar:12},
 {name:'콜라 1캔',kcal:140,carb:37,protein:0,fat:0,sodium:15,sugar:35},
 {name:'소주 반 병',kcal:200,carb:0,protein:0,fat:0,sodium:0,sugar:0},
 {name:'맥주 1캔(500ml)',kcal:215,carb:18,protein:2,fat:0,sodium:20,sugar:1},
 {name:'하이볼 1캔',kcal:180,carb:20,protein:0,fat:0,sodium:30,sugar:15},
 {name:'막걸리 1잔',kcal:110,carb:12,protein:2,fat:0,sodium:10,sugar:8},
 {name:'견과류 한 줌',kcal:170,carb:6,protein:6,fat:15,sodium:5,sugar:1},
 {name:'고구마 1개',kcal:160,carb:37,protein:2,fat:0,sodium:55,sugar:6}
];
const GOAL={kcal:2000,protein:75,sodium:2000,sugar:50};
const $=s=>document.querySelector(s);
const esc=x=>String(x??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
let photoData='';
let recognizedFood=null; // 사진 인식 결과 (사진 전체 기준 추정값)
let customFood=null;     // 목록에 없어 직접 입력한 음식 {name,kcal,carb,protein,fat,sodium,sugar,custom:true}
let portion=1;      // 0.6 조금, 1 보통, 1.5 많이
let people=1;       // 나누어 먹은 인원
/* 식사 시간대: KST 시각으로 기본 선택, 사용자가 누르면 바뀜. render()에도 유지 */
const MEAL_TYPES=[['아침','🌅 아침'],['점심','☀️ 점심'],['저녁','🌙 저녁'],['간식','🍪 간식']];
const MEAL_BADGE={'아침':'🌅 아침','점심':'☀️ 점심','저녁':'🌙 저녁','간식':'🍪 간식'};
function defaultMealType(d=new Date()){
  const h=(d.getUTCHours()+9)%24; // 기기 시간대와 무관하게 KST 기준
  if(h>=5&&h<=10)return '아침';
  if(h>=11&&h<=15)return '점심';
  if(h>=16&&h<=21)return '저녁';
  return '간식';
}
let mealType=defaultMealType();
const ALWAYS_VISIBLE=new Set(['mealSection','logsSection','nutritionSection','exerciseSection','weekSection']);
let openSections=new Set(ALWAYS_VISIBLE); // 바로 보이는 섹션 + 펼쳐 둔 토글 섹션
/* render()가 다시 실행돼도(메뉴 토글 등) 입력 중인 값이 날아가지 않도록 보관하는 상태 */
let mealDraft={
  foodName:'',editable:false,customNutriOpen:false,
  customNutri:{kcal:'',protein:'',carb:'',fat:'',sodium:'',sugar:''},
  recognizeStatus:'',walkMin:null
};
let apiBannerOpen=false;      // API 키 미등록 배너 펼침 상태
let shopOpen=false;           // 50대 맞춤 추천 건강템 접이식 열림 상태(기본 접힘)
let comboOutsideCloseBound=false; // 문서 클릭 닫기 리스너는 1번만 등록
let comboWrapRef=null;        // 현재 렌더의 음식 선택 영역

// 로컬 날짜 기준 '오늘'(YYYY-MM-DD). UTC(toISOString)를 쓰면 새벽 0~9시에 전날로 저장된다.
function todayKey(d=new Date()){
  const p=n=>String(n).padStart(2,'0');
  return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
}
function loadAll(){try{return JSON.parse(localStorage.getItem('health50-logs')||'{}')}catch(e){return{}}}
function saveAll(all){try{localStorage.setItem('health50-logs',JSON.stringify(all))}catch(e){toast('저장 공간이 부족합니다. 오래된 기록을 지워 주세요.')}}
function todayLogs(){const all=loadAll();return all[todayKey()]||[]}
function totals(logs){return logs.reduce((a,l)=>({kcal:a.kcal+l.kcal,carb:a.carb+l.carb,protein:a.protein+l.protein,fat:a.fat+l.fat,sodium:a.sodium+l.sodium,sugar:a.sugar+(l.sugar||0)}),{kcal:0,carb:0,protein:0,fat:0,sodium:0,sugar:0})}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}

/* 앱 공유: 모바일은 Web Share 시트, PC는 공유 문구+링크 복사 */
const APP_SHARE_URL='https://gilratan.github.io/health50/';
const APP_SHARE_TITLE='50 건강코치';
const APP_SHARE_TEXT='🥗 50 건강코치 — 사진 한 장으로 식단·당분·칼로리 기록하고 건강 챙기는 무료 웹앱';
function isShareAbort(e){return !!e&&(e.name==='AbortError'||e.code===20||/abort|cancel/i.test(String(e.message||'')))}
async function copyPlainText(text){
  try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(text);return true}}catch(e){}
  try{
    const ta=document.createElement('textarea');
    ta.value=text;ta.setAttribute('readonly','');
    ta.style.position='fixed';ta.style.top='-1000px';ta.style.left='-1000px';ta.style.opacity='0';
    document.body.appendChild(ta);ta.focus();ta.select();ta.setSelectionRange(0,text.length);
    const ok=document.execCommand('copy');document.body.removeChild(ta);
    return !!ok;
  }catch(e){return false}
}
async function shareAppOrCopy(data){
  if(typeof navigator!=='undefined'&&typeof navigator.share==='function'){
    try{await navigator.share(data);return 'shared'}
    catch(e){if(isShareAbort(e))return 'aborted'}
  }
  const text=data.url?data.text+'\n'+data.url:data.text;
  const ok=await copyPlainText(text);
  if(ok){toast('공유 문구와 링크가 복사됐어요');return 'copied'}
  if(typeof prompt==='function'){prompt('아래 문구를 복사해 보내 주세요',text);return 'prompt'}
  toast('공유 문구를 복사하지 못했어요.');return 'failed';
}
/* 오늘 기록 공유: 건수·총 칼로리·당분 요약만 담는다(음식명·사진·API 키 등 개인 정보 없음) */
function todayShareText(){
  const logs=todayLogs();
  if(!logs.length)return APP_SHARE_TEXT;
  const t=totals(logs);
  const d=new Date().toLocaleDateString('ko-KR',{month:'long',day:'numeric'});
  return '🥗 50 건강코치 · '+d+' 식사 기록\n오늘 '+logs.length+'건 · '+Math.round(t.kcal).toLocaleString()+' kcal · 당분 '+Math.round(t.sugar)+'g\n사진 한 장으로 식단·당분·칼로리를 기록하는 무료 웹앱이에요.';
}

function tipsHtml(t){
  const tips=[];
  if(t.kcal===0)tips.push('<div class="tip">🍽 첫 식사를 기록해 보세요. 사진 한 장과 음식 종류만 고르면 됩니다.</div>');
  if(t.kcal>0&&t.protein<GOAL.protein*0.6)tips.push('<div class="warn">💪 단백질이 부족해요. 50대 이후에는 근육을 지키려면 단백질이 중요합니다. 달걀, 두부, 생선, 닭가슴살을 챙겨 보세요.</div>');
  if(t.sodium>GOAL.sodium)tips.push('<div class="warn">🧂 오늘 짠 음식을 많이 드셨어요. 국물과 김치는 조금만, 물은 충분히 드세요.</div>');
  else if(t.sodium>GOAL.sodium*0.7)tips.push('<div class="tip">🧂 나트륨이 목표에 가까워졌어요. 다음 끼니는 싱겁게 드셔 보세요.</div>');
  if(t.sugar>GOAL.sugar)tips.push('<div class="warn">🍬 오늘 당분이 목표를 넘었어요. 음료·믹스커피·간식의 단맛을 줄이고, 물이나 무가당 차로 바꿔 보세요.</div>');
  else if(t.sugar>GOAL.sugar*0.7)tips.push('<div class="tip">🍬 당분이 목표에 가까워졌어요. 다음 간식은 단 음료보다 과일이나 견과류가 좋아요.</div>');
  if(t.kcal>GOAL.kcal)tips.push('<div class="warn">🔥 오늘 칼로리가 목표를 넘었어요. 저녁은 가볍게, 식후 산책을 해보세요.</div>');
  tips.push('<div class="tip">🚶 식후 10분만 걸어도 혈당이 천천히 오릅니다. 종아리 운동(발뒤꿈치 들기) 20번도 좋아요.</div>');
  return tips.join('');
}

function weekHtml(){
  const all=loadAll();const days=[];
  for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const key=todayKey(d);const t=totals(all[key]||[]);days.push({key,label:'일월화수목금토'[d.getDay()],kcal:Math.round(t.kcal)})}
  const max=Math.max(GOAL.kcal,...days.map(d=>d.kcal));
  const avg=Math.round(days.reduce((a,d)=>a+d.kcal,0)/7);
  return `<section class="card${openSections.has('weekSection')?'':' section-hidden'}" id="weekSection"><h2>📊 최근 7일 리포트</h2>
    <p class="muted">하루 평균 <b>${avg.toLocaleString()} kcal</b> · 목표 ${GOAL.kcal.toLocaleString()} kcal</p>
    <div class="week">${days.map(d=>`<div class="week-col"><div class="week-kcal">${d.kcal?d.kcal.toLocaleString():''}</div><div class="week-bar-wrap"><div class="week-bar ${d.kcal>GOAL.kcal?'over':''}" style="height:${Math.max(3,Math.round(d.kcal/max*100))}%"></div></div><div class="week-day">${d.label}</div></div>`).join('')}</div></section>`;
}


/* 운동 기록 */
function loadExercise(){try{return JSON.parse(localStorage.getItem('health50-exercise')||'{}')}catch(e){return{}}}
function todayExercise(){const all=loadExercise();return all[todayKey()]||{walkMin:0,calf:false,stretch:false,done:false}}
function exerciseBurn(ex){return Math.round((ex.walkMin||0)*4 + (ex.calf?30:0) + (ex.stretch?40:0))}
function exerciseHtml(t){
  const ex=todayExercise();const burn=exerciseBurn(ex);
  const excess=Math.max(0,Math.round(t.kcal-GOAL.kcal));
  const recWalk=excess>0?Math.ceil(excess/4):20;
  const net=Math.round(t.kcal-burn);
  return `<section class="card${openSections.has('exerciseSection')?'':' section-hidden'}" id="exerciseSection">
    <h2>🚶 오늘 운동 체크</h2>
    <p>오늘 섭취 <b>${Math.round(t.kcal).toLocaleString()} kcal</b> · 운동 소모 <b>${burn} kcal</b> · 순칼로리 <b>${net.toLocaleString()} kcal</b></p>
    <div class="tip">권장 운동량: ${excess>0?`목표보다 ${excess} kcal 많이 드셨어요. 걷기 약 <b>${recWalk}분</b>이면 그만큼 소모됩니다.`:`식후 걷기 <b>20분</b>을 추천해요. 약 80 kcal가 소모됩니다.`}<br>종아리 운동(발뒤꿈치 들기) 20번 × 3세트, 가벼운 스트레칭 10분도 함께 해보세요.</div>
    <label class="field">실제로 걸은 시간 (분)
      <input type="number" id="walkMin" min="0" max="600" inputmode="numeric" value="${ex.walkMin||''}" placeholder="예: 30">
    </label>
    <div class="check-list">
      <label class="check-row"><input type="checkbox" id="calfDone" ${ex.calf?'checked':''}> 종아리 운동 했어요 (약 30 kcal)</label>
      <label class="check-row"><input type="checkbox" id="stretchDone" ${ex.stretch?'checked':''}> 스트레칭 했어요 (약 40 kcal)</label>
      <label class="check-row"><input type="checkbox" id="exerciseDone" ${ex.done?'checked':''}> 오늘 운동 완료!</label>
    </div>
    <button class="secondary big-btn" id="saveExercise">운동 기록 저장</button>
  </section>`;
}

/* 약 복용 */
const MED_TYPES=['혈압약','당뇨약','고지혈증약','영양제','오메가3','비타민D','유산균'];
const MED_SLOTS=[['morning','아침'],['lunch','점심'],['evening','저녁'],['bedtime','취침 전']];
function loadMeds(){try{return JSON.parse(localStorage.getItem('health50-meds')||'{"types":[],"custom":"","slots":[],"time":"","alarm":false,"taken":{}}')}catch(e){return{types:[],custom:'',slots:[],time:'',alarm:false,taken:{}}}}
function saveMeds(m){localStorage.setItem('health50-meds',JSON.stringify(m))}
/* 복용약은 평소 숨겨 두고, 체크할 때만 펼친다 (주변 사람이 볼 수 있어) */
let medsOpen=false;
function medsHtml(){
  if(!medsOpen)return `<section class="card${medsOpen?'':' section-hidden'}" id="medsSection">
    <h2>💊 복용약</h2>
    <p class="muted">평소에는 숨겨 둡니다. 체크할 때만 눌러서 열어 보세요.</p>
    <button class="secondary big-btn" id="openMeds" aria-expanded="false" aria-controls="medsSection">복용약 체크하기</button>
  </section>`;
  const m=loadMeds();const taken=m.taken[todayKey()]||{};
  const perm=('Notification' in window)?Notification.permission:'unsupported';
  return `<section class="card${medsOpen?'':' section-hidden'}" id="medsSection">
    <div class="meds-head"><h2>💊 먹는 약과 알람</h2><button class="secondary meds-close" id="closeMedsTop" aria-expanded="true" aria-controls="medsSection">닫기</button></div>
    <div class="field" style="display:flex;flex-direction:column;gap:8px;font-weight:800;margin-bottom:14px">먹는 약을 골라 주세요
      <div class="check-list">
        ${MED_TYPES.map(x=>`<label class="check-row"><input type="checkbox" class="med-type" value="${x}" ${m.types.includes(x)?'checked':''}> ${x}</label>`).join('')}
      </div>
      <input type="text" id="medCustom" placeholder="기타 약 이름 직접 입력" value="${esc(m.custom||'')}">
    </div>
    <div class="field" style="display:flex;flex-direction:column;gap:8px;font-weight:800;margin-bottom:14px">약 먹는 시간
      <div class="check-list">
        ${MED_SLOTS.map(([k,label])=>`<label class="check-row"><input type="checkbox" class="med-slot" value="${k}" ${m.slots.includes(k)?'checked':''}> ${label}</label>`).join('')}
      </div>
      <label class="field">알람 시간
        <input type="time" id="medTime" value="${esc(m.time||'')}">
      </label>
    </div>
    <div class="check-list">
      <label class="check-row"><input type="checkbox" id="medAlarm" ${m.alarm?'checked':''}> 알람 켜기 (이 페이지가 열려 있을 때 알려드립니다)</label>
    </div>
    <button class="secondary big-btn" id="notifyBtn">🔔 알림 권한 허용하기</button>
    <p class="small muted">${perm==='granted'?'알림 권한이 허용되어 있어요.':perm==='denied'?'알림이 차단되어 있어요. 브라우저 설정에서 허용해 주세요.':'알림 권한을 허용하면 설정 시간에 알려드립니다.'}</p>
    <h3 style="font-size:21px;margin:16px 0 8px">오늘 약 먹었어요 체크</h3>
    <div class="check-list">
      ${MED_SLOTS.filter(([k])=>m.slots.includes(k)).map(([k,label])=>`<label class="check-row"><input type="checkbox" class="med-taken" value="${k}" ${taken[k]?'checked':''}> ${label} 약 먹었어요</label>`).join('')||'<p class="muted">위에서 약 먹는 시간을 먼저 골라 주세요.</p>'}
    </div>
    <button class="primary big-btn" id="saveMeds">체크 완료 · 저장하고 닫기</button>
    <button class="secondary big-btn" id="closeMeds">닫기</button>
    <p class="small muted">약 복용 시간과 종류는 처방대로 따르세요. 이 알람은 보조 안내입니다.</p>
  </section>`;
}
let lastAlarmMinute='';
function checkMedAlarm(){
  const m=loadMeds();if(!m.alarm||!m.time)return;
  const now=new Date();const hhmm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
  if(hhmm!==m.time||lastAlarmMinute===todayKey()+hhmm)return;
  lastAlarmMinute=todayKey()+hhmm;
  /* 알람에도 약 이름은 표시하지 않는다 */
  const msg='💊 약 드실 시간이에요. 복용약 체크하기를 눌러 확인하세요.';
  toast(msg);
  if(navigator.vibrate)navigator.vibrate([300,150,300]);
  if('Notification' in window&&Notification.permission==='granted'){try{new Notification('50 건강코치 약 알람',{body:msg})}catch(e){}}
}
setInterval(checkMedAlarm,20000);

/* 혈당·혈압·병원 일정 */
function loadHealth(){try{return JSON.parse(localStorage.getItem('health50-health')||'{"glucose":[],"bp":[],"visits":[]}')}catch(e){return{glucose:[],bp:[],visits:[]}}}
function saveHealth(h){localStorage.setItem('health50-health',JSON.stringify(h))}
function fmtDT(ts){return new Date(ts).toLocaleString('ko-KR',{month:'long',day:'numeric',weekday:'short',hour:'numeric',minute:'2-digit'})}
function avg(arr){return arr.length?Math.round(arr.reduce((a,b)=>a+b,0)/arr.length):0}

/* 혈당·혈압·병원 일정도 평소 숨겨 두고, 체크할 때만 펼친다 */
let glucoseOpen=false;
let bpOpen=false;
let visitsOpen=false;
function glucoseHtml(){
  if(!glucoseOpen)return `<section class="card${glucoseOpen?'':' section-hidden'}" id="glucoseSection">
    <h2>🩸 혈당</h2>
    <p class="muted">평소에는 숨겨 둡니다. 체크할 때만 눌러서 열어 보세요.</p>
    <button class="secondary big-btn" id="openGlucose" aria-expanded="false" aria-controls="glucoseSection">혈당 체크하기</button>
  </section>`;
  const h=loadHealth();const list=[...h.glucose].reverse();
  const last=list[0];
  const fastingAvg=avg(h.glucose.filter(g=>g.kind==='공복').map(g=>g.value));
  const postAvg=avg(h.glucose.filter(g=>g.kind==='식후').map(g=>g.value));
  return `<section class="card${glucoseOpen?'':' section-hidden'}" id="glucoseSection">
    <div class="meds-head"><h2>🩸 혈당 체크</h2><button class="secondary meds-close" id="closeGlucoseTop" aria-expanded="true" aria-controls="glucoseSection">닫기</button></div>
    ${last?`<p>최근 혈당: <b>${last.value} mg/dL</b> (${esc(last.kind)} · ${fmtDT(last.ts)})</p>
    <p class="muted">공복 평균 ${fastingAvg||'-'} mg/dL · 식후 평균 ${postAvg||'-'} mg/dL (전체 기록 기준)</p>`:'<p class="muted">아직 혈당 기록이 없습니다.</p>'}
    <div class="field" style="display:flex;flex-direction:column;gap:8px;font-weight:800;margin-bottom:14px">언제 쟀어요?
      <div class="choice-grid" id="glucoseKindGrid">
        <button type="button" class="choice selected" data-gkind="공복">공복</button>
        <button type="button" class="choice" data-gkind="식후">식후 2시간</button>
      </div>
    </div>
    <label class="field">혈당 수치 (mg/dL)
      <input type="number" id="glucoseValue" min="20" max="600" inputmode="numeric" placeholder="예: 110">
    </label>
    <button class="secondary big-btn" id="addGlucose">혈당 기록 추가</button>
    <div class="tip">참고 범위(일반 정보): 공복 70~99 mg/dL, 식후 2시간 140 mg/dL 미만이 정상 범위로 알려져 있어요. 개인 목표 수치는 의사와 정하세요.</div>
    ${list.slice(0,10).map((g)=>{const idx=h.glucose.length-1-list.indexOf(g);return `<div class="log-item"><div class="log-main"><div class="log-name">${g.value} mg/dL · ${esc(g.kind)}</div><div class="log-meta">${fmtDT(g.ts)}</div></div><button class="danger" data-del-glucose="${idx}">삭제</button></div>`}).join('')}
    <button class="primary big-btn" id="closeGlucose">체크 완료 · 닫기</button>
  </section>`;
}

function bpHtml(){
  if(!bpOpen)return `<section class="card${bpOpen?'':' section-hidden'}" id="bpSection">
    <h2>❤️ 혈압</h2>
    <p class="muted">평소에는 숨겨 둡니다. 체크할 때만 눌러서 열어 보세요.</p>
    <button class="secondary big-btn" id="openBp" aria-expanded="false" aria-controls="bpSection">혈압 체크하기</button>
  </section>`;
  const h=loadHealth();const list=[...h.bp].reverse();
  const last=list[0];
  return `<section class="card${bpOpen?'':' section-hidden'}" id="bpSection">
    <div class="meds-head"><h2>❤️ 혈압 체크</h2><button class="secondary meds-close" id="closeBpTop" aria-expanded="true" aria-controls="bpSection">닫기</button></div>
    ${last?`<p>최근 혈압: <b>${last.sys}/${last.dia} mmHg</b>${last.pulse?` · 맥박 ${last.pulse}`:''} (${fmtDT(last.ts)})</p>
    <p class="muted">평균 ${avg(h.bp.map(b=>b.sys))}/${avg(h.bp.map(b=>b.dia))} mmHg (전체 기록 기준)</p>`:'<p class="muted">아직 혈압 기록이 없습니다.</p>'}
    <label class="field">수축기 (위 숫자)
      <input type="number" id="bpSys" min="60" max="260" inputmode="numeric" placeholder="예: 120">
    </label>
    <label class="field">이완기 (아래 숫자)
      <input type="number" id="bpDia" min="30" max="180" inputmode="numeric" placeholder="예: 80">
    </label>
    <label class="field">맥박 (선택)
      <input type="number" id="bpPulse" min="30" max="200" inputmode="numeric" placeholder="예: 72">
    </label>
    <button class="secondary big-btn" id="addBp">혈압 기록 추가</button>
    <div class="tip">참고 범위(일반 정보): 정상 혈압은 120/80 mmHg 미만으로 알려져 있어요. 재기 전 5분 앉아서 쉬고, 같은 시간에 재면 비교하기 좋습니다.</div>
    ${list.slice(0,10).map((b)=>{const idx=h.bp.length-1-list.indexOf(b);return `<div class="log-item"><div class="log-main"><div class="log-name">${b.sys}/${b.dia} mmHg${b.pulse?` · 맥박 ${b.pulse}`:''}</div><div class="log-meta">${fmtDT(b.ts)}</div></div><button class="danger" data-del-bp="${idx}">삭제</button></div>`}).join('')}
    <button class="primary big-btn" id="closeBp">체크 완료 · 닫기</button>
  </section>`;
}

function visitsHtml(){
  if(!visitsOpen)return `<section class="card${visitsOpen?'':' section-hidden'}" id="visitsSection">
    <h2>🏥 병원 일정</h2>
    <p class="muted">평소에는 숨겨 둡니다. 확인할 때만 눌러서 열어 보세요.</p>
    <button class="secondary big-btn" id="openVisits" aria-expanded="false" aria-controls="visitsSection">병원 일정 확인하기</button>
  </section>`;
  const h=loadHealth();const now=Date.now();
  const sorted=h.visits.map((v,i)=>({...v,idx:i})).filter(v=>Number.isFinite(v.ts)).sort((a,b)=>a.ts-b.ts);
  const upcoming=sorted.filter(v=>v.ts>=now-864e5);
  const past=sorted.filter(v=>v.ts<now-864e5);
  const row=v=>`<div class="log-item" ${v.ts<now?'style="opacity:.55"':''}><div class="log-main"><div class="log-name">🏥 ${esc(v.hospital)}${v.dept?' · '+esc(v.dept):''}</div><div class="log-meta">${fmtDT(v.ts)}${v.alarm?' · 알람 켜짐':''}${v.ts<now?' · 지난 일정':''}</div></div><button class="danger" data-del-visit="${v.idx}">삭제</button></div>`;
  const perm=('Notification' in window)?Notification.permission:'unsupported';
  return `<section class="card${visitsOpen?'':' section-hidden'}" id="visitsSection">
    <div class="meds-head"><h2>🏥 병원 가는 날짜</h2><button class="secondary meds-close" id="closeVisitsTop" aria-expanded="true" aria-controls="visitsSection">닫기</button></div>
    <label class="field">병원 이름
      <input type="text" id="visitHospital" placeholder="예: 김해중앙병원">
    </label>
    <label class="field">진료과 (선택)
      <input type="text" id="visitDept" placeholder="예: 내과, 안과, 치과">
    </label>
    <label class="field">날짜
      <input type="date" id="visitDate" min="2020-01-01" max="2100-12-31">
    </label>
    <label class="field">시간
      <input type="time" id="visitTime" value="10:00">
    </label>
    <div class="check-list">
      <label class="check-row"><input type="checkbox" id="visitAlarm" checked> 하루 전과 당일 아침에 알람 (이 페이지가 열려 있을 때)</label>
    </div>
    <button class="secondary big-btn" id="addVisit">병원 일정 추가</button>
    <button class="secondary big-btn" id="visitNotifyBtn">🔔 알림 권한 허용하기</button>
    <p class="small muted">${perm==='granted'?'알림 권한이 허용되어 있어요.':perm==='denied'?'알림이 차단되어 있어요. 브라우저 설정에서 허용해 주세요.':'알림 권한을 허용하면 병원 일정 전날과 당일에 알려드립니다.'}</p>
    <h3 style="font-size:21px;margin:16px 0 8px">다가오는 일정</h3>
    ${upcoming.length?upcoming.map(row).join(''):'<p class="muted">등록된 병원 일정이 없습니다.</p>'}
    ${past.length?`<h3 style="font-size:21px;margin:16px 0 8px">지난 일정</h3>${past.map(row).join('')}`:''}
    <button class="primary big-btn" id="closeVisits">확인 완료 · 닫기</button>
  </section>`;
}

let lastVisitAlarm='';
function checkVisitAlarm(){
  const h=loadHealth();const now=new Date();
  h.visits.forEach(v=>{
    if(!v.alarm||!Number.isFinite(v.ts))return;
    const d=new Date(v.ts);
    const dayBefore=new Date(d);dayBefore.setDate(dayBefore.getDate()-1);dayBefore.setHours(20,0,0,0);
    const dayOf=new Date(d);dayOf.setHours(8,0,0,0);
    [['전날',dayBefore],['당일',dayOf]].forEach(([label,when])=>{
      const key=v.ts+label;
      if(now>=when&&now<new Date(when.getTime()+36e5)&&lastVisitAlarm!==key){
        lastVisitAlarm=key;
        /* 알람에도 병원 이름·진료과는 표시하지 않는다 */
        const msg=label==='전날'?'🏥 내일 병원 일정이 있어요. 병원 일정 확인하기를 눌러 확인하세요.':'🏥 오늘 병원 가는 날이에요. 병원 일정 확인하기를 눌러 확인하세요.';
        toast(msg);
        if(navigator.vibrate)navigator.vibrate([300,150,300]);
        if('Notification' in window&&Notification.permission==='granted'){try{new Notification('50 건강코치 병원 알람',{body:msg})}catch(e){}}
      }
    });
  });
}
setInterval(checkVisitAlarm,60000);



/* 건강 챙기기: 네이버 쇼핑 커넥트·쿠팡파트너스 제휴 링크 */
const SHOP_ITEMS=[
  {partner:'naver',name:'안국건강 아이원30 루테인 지아잔틴',use:'눈 건강',url:'https://naver.me/GDQgmjYt'},
  {partner:'naver',name:'동국제약 마시는 마그네슘 스피드샷',use:'숙면·근육',url:'https://naver.me/xrzRpcvL'},
  {partner:'coupang',name:'종근당건강 관절연골 콘드로이친 1200',use:'관절·연골',url:'https://link.coupang.com/a/jJEf0avi0W'},
  {partner:'coupang',name:'모레아 USB 온열안대',use:'눈 피로·건조',url:'https://link.coupang.com/a/jzjFAgKxZk'},
  {partner:'coupang',name:'셀렉스 프로틴 오리지널',use:'단백질 보충',url:'https://link.coupang.com/a/jNmvlQjLH2'},
  {partner:'coupang',name:'가정용 자동 혈압계',use:'집에서 매일 혈압 재기 · 쿠팡 인기 제품 모아보기',url:'https://link.coupang.com/a/jNmvlSvo5c'},
  {partner:'coupang',name:'동화약품 바나바잎 추출물 코로솔산 플러스 크롬',use:'식후 혈당 관리',url:'https://link.coupang.com/a/jO9HUtKHRd'},
  {partner:'coupang',name:'매일두유 99.9 무가당 두유',use:'당분 줄이는 간식',url:'https://link.coupang.com/a/jO9HUCKIlU'},
  {partner:'coupang',name:'닥터데이알 초임계 알티지(rTG) 오메가3',use:'혈행·중성지방',url:'https://link.coupang.com/a/jO9HUIvQCy'},
  {partner:'coupang',name:'종근당건강 락토핏 50대 유산균',use:'장 건강·배변',url:'https://link.coupang.com/a/jO9HUMSqKi'},
  {partner:'coupang',name:'블루보넷 칼슘 시트레이트 + 비타민D3',use:'뼈·기초 활력',url:'https://link.coupang.com/a/jO9HURSBUG'},
  {partner:'coupang',name:'오므론 카라다스캔 체중·체성분계 KRD-203-W',use:'체중·체지방 기록',url:'https://link.coupang.com/a/jO9HUWUeAv'}
];
function shopItemsHtml(){
  return SHOP_ITEMS.map(it=>{
    const naver=it.partner==='naver';
    return `<a class="shop-item" href="${it.url}" target="_blank" rel="noopener">
      <span class="shop-top"><span class="shop-tag ${naver?'shop-tag-naver':'shop-tag-coupang'}">${naver?'네이버 쇼핑 커넥트':'쿠팡파트너스'}</span><span class="shop-go" aria-hidden="true">›</span></span>
      <span class="shop-name">${it.name}</span>
      <span class="shop-use">${it.use}</span>
    </a>`;
  }).join('');
}
/* 상품 카드와 공정위 문구는 사용자가 접이식 버튼을 펼쳤을 때만 페이지에 그린다 */
function shopInnerHtml(){
  return `<p class="muted">50대 건강 관리에 자주 쓰는 제품을 모아 두었어요. 카드를 누르면 구매 페이지로 이동합니다.</p>
    <div class="shop-list">${shopItemsHtml()}</div>
    <p class="shop-disclosure small muted">일부 링크를 통해 구매하시면 일정액의 수수료를 제공받습니다.</p>`;
}
function shopHtml(){
  return `<details class="card shop-fold" id="shopSection"${shopOpen?' open':''}>
    <summary class="shop-summary">🛒 50대 맞춤 추천 건강템 보기 (${SHOP_ITEMS.length}종) <span class="shop-caret" aria-hidden="true">▾</span></summary>
    <div class="shop-body">${shopOpen?shopInnerHtml():''}</div>
  </details>`;
}

/* 홈 화면에 추가(앱처럼 쓰기) 안내 */
function installHtml(){
  return `<section class="card${openSections.has('installSection')?'':' section-hidden'}" id="installSection">
    <h2>📱 홈 화면에 추가하기</h2>
    <p class="muted">홈 화면에 🥗 아이콘을 만들어 두면 앱처럼 한 번에 열 수 있어요. 무료이고 따로 설치할 필요가 없어요.</p>
    <div class="install-guide">
      <b class="install-title">🤖 안드로이드 (삼성 인터넷 · 크롬)</b>
      <ol class="install-steps">
        <li>오른쪽 위 <b>⋮</b> (또는 <b>≡</b>) 버튼을 누르세요.</li>
        <li><b>홈 화면에 추가</b>를 고르세요.</li>
        <li><b>추가</b>를 누르면 끝! 홈 화면에 <b>50 건강코치</b> 아이콘이 생겨요.</li>
      </ol>
    </div>
    <div class="install-guide">
      <b class="install-title">🍎 아이폰 (Safari)</b>
      <ol class="install-steps">
        <li>아래 가운데 <b>공유(□↑)</b> 버튼을 누르세요.</li>
        <li>아래로 내려 <b>홈 화면에 추가</b>를 고르세요.</li>
        <li>오른쪽 위 <b>추가</b>를 누르면 끝!</li>
      </ol>
    </div>
    <p class="install-tip small">💬 <b>카카오톡에서 열었을 때</b>는 먼저 오른쪽 위 <b>⋮</b> → <b>다른 브라우저로 열기</b>(크롬·삼성 인터넷·Safari)를 누른 다음, 위 방법대로 홈 화면에 추가해 주세요.</p>
    <p class="small muted">기록은 지금 쓰는 브라우저에 저장돼요. 다른 브라우저나 다른 기기로 옮길 때는 <b>💾 기록 저장·불러오기</b>를 이용해 주세요.</p>
    <button class="secondary big-btn close-section" data-close-section="installSection">닫기</button>
  </section>`;
}

/* 기록 백업(내보내기)·복원(불러오기). OpenAI API 키는 백업에 넣지 않는다. */
const BACKUP_KEYS=['health50-logs','health50-exercise','health50-meds','health50-health'];
function buildBackup(){
  const data={};
  BACKUP_KEYS.forEach(k=>{
    const raw=localStorage.getItem(k);
    if(raw==null)return;
    try{data[k]=JSON.parse(raw)}catch(e){/* 망가진 값은 건너뛴다 */}
  });
  return {app:'50 건강코치',format:'health50-backup',version:1,savedAt:new Date().toISOString(),data};
}
function validateBackup(obj){
  if(!obj||typeof obj!=='object'||Array.isArray(obj))return null;
  if(obj.format&&obj.format!=='health50-backup')return null;
  let data=obj.data;
  if(!data||typeof data!=='object'||Array.isArray(data)){
    const flat={};BACKUP_KEYS.forEach(k=>{if(k in obj)flat[k]=obj[k]});
    if(!Object.keys(flat).length)return null;
    data=flat;
  }
  const out={};
  BACKUP_KEYS.forEach(k=>{
    const v=data[k];
    if(v===undefined||v===null)return;
    if(typeof v!=='object'||Array.isArray(v))throw new Error('bad:'+k);
    if(k==='health50-logs'){
      Object.keys(v).forEach(day=>{if(!Array.isArray(v[day]))throw new Error('bad:'+k)});
    }
    if(k==='health50-health'){
      ['glucose','bp','visits'].forEach(p=>{if(v[p]!==undefined&&!Array.isArray(v[p]))throw new Error('bad:'+k)});
    }
    out[k]=v;
  });
  if(!Object.keys(out).length)return null;
  return out;
}
function exportBackup(){
  const backup=buildBackup();
  const name='health50-backup-'+todayKey().replace(/-/g,'')+'.json';
  const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=name;a.style.display='none';
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),3000);
  const st=$('#backupStatus');
  if(st)st.textContent='✅ '+name+' 파일을 내려받았어요. 새 브라우저나 다른 기기에서 「📁 저장한 기록 불러오기」로 열어 주세요.';
  toast('기록 파일을 저장했어요.');
  return backup;
}
function applyBackupData(data){
  BACKUP_KEYS.forEach(k=>{if(data[k]!==undefined)localStorage.setItem(k,JSON.stringify(data[k]))});
}
function handleBackupFile(file){
  if(!file)return;
  const setSt=m=>{const el=$('#backupStatus');if(el)el.textContent=m};
  if(file.size>5*1024*1024){toast('파일이 너무 커요. 50 건강코치 백업 파일을 골라 주세요.');return}
  const reader=new FileReader();
  reader.onload=()=>{
    let parsed;
    try{parsed=JSON.parse(String(reader.result))}catch(e){setSt('❌ 파일을 읽지 못했어요. 50 건강코치에서 저장한 .json 파일을 골라 주세요.');toast('백업 파일이 아니에요.');return}
    let data=null;
    try{data=validateBackup(parsed)}catch(e){data=null}
    if(!data){setSt('❌ 50 건강코치에서 저장한 백업 파일이 아니에요.');toast('50 건강코치 백업 파일이 아니에요.');return}
    try{applyBackupData(data)}catch(e){toast('저장 공간이 부족해 불러오지 못했어요.');return}
    render();
    toast('저장된 기록을 불러왔어요!');
    const el=$('#backupStatus');
    if(el)el.textContent='✅ '+(file.name||'백업 파일')+'에서 기록을 불러왔어요.'+(parsed.savedAt?' (저장 시각: '+new Date(parsed.savedAt).toLocaleString('ko-KR')+')':'');
  };
  reader.onerror=()=>toast('파일을 읽지 못했어요.');
  reader.readAsText(file,'utf-8');
}
function backupHtml(){
  return `<section class="card${openSections.has('backupSection')?'':' section-hidden'}" id="backupSection">
    <h2>💾 기록 저장·불러오기</h2>
    <p class="muted">브라우저를 바꾸거나 폰과 노트북을 오가며 쓸 때, 기록을 파일 하나로 저장해 두고 그대로 옮길 수 있어요.</p>
    <div class="backup-box">
      <b class="backup-title">📤 다른 곳으로 옮기기 · 내보내기</b>
      <p class="small muted">식단 · 운동 · 복용약 · 혈당/혈압/병원 일정을 <b>health50-backup-날짜.json</b> 파일 하나로 내려받아요.</p>
      <button type="button" class="primary big-btn" id="exportBackup">💾 내 기록 파일로 저장</button>
    </div>
    <div class="backup-box">
      <b class="backup-title">📥 이어서 쓰기 · 불러오기</b>
      <p class="small muted">저장해 둔 백업 파일을 고르면 이 브라우저의 기록을 그 파일 내용으로 되돌려요.</p>
      <label class="backup-label" for="importBackup">📂 저장한 기록 불러오기</label>
      <input type="file" id="importBackup" accept=".json,application/json" class="hidden-file">
    </div>
    <p class="small backup-status" id="backupStatus" role="status"></p>
    <p class="backup-note small">🔒 OpenAI API 키는 보안상 백업 파일에 넣지 않아요. 새 브라우저에서는 API 키만 1회 다시 입력해 주세요.</p>
    <button class="secondary big-btn close-section" data-close-section="backupSection">닫기</button>
  </section>`;
}

/* 사진 음식 자동 인식 (OpenAI 비전, 사용자 API 키 사용) */
function getApiKey(){try{return localStorage.getItem('health50-openai-key')||''}catch(e){return''}}
function apiKeyGuideHtml(){
  const url='https://platform.openai.com/api-keys';
  return `<div class="key-guide">
    <b class="key-guide-title">🔑 OpenAI API 키 발급 방법 (1~4단계)</b>
    <ol class="key-steps">
      <li><a class="key-link" href="${url}" target="_blank" rel="noopener">OpenAI API 키 발급 페이지(platform.openai.com/api-keys)</a>를 열고 로그인하세요.</li>
      <li><b>+ Create new secret key</b>를 누르고 이름을 적은 뒤 만드세요.</li>
      <li>창을 닫기 전에 <b>Copy</b>를 눌러 복사한 키를 아래 칸에 붙여넣고 <b>API 키 저장</b>을 누르세요.</li>
      <li>한도·결제 안내가 뜨면 <b>Settings → Billing</b>에서 카드를 등록하고 최소 <b>$5</b>를 충전하세요.</li>
    </ol>
    <a class="key-btn" href="${url}" target="_blank" rel="noopener">🔑 OpenAI API 키 발급 페이지 바로가기 ›</a>
  </div>`;
}
function apiKeyBannerHtml(){
  /* 키가 없을 때: 첫 화면을 가리지 않도록 간결한 접힘 배너로 둔다 */
  return `<details class="card api-key-banner" id="aiSettings"${apiBannerOpen?' open':''}>
    <summary class="api-key-summary">📷 사진 자동 인식(선택) · API 키 등록하기 <span class="api-key-caret">▾</span></summary>
    <div class="api-key-body">
      <p class="small muted">음식 사진을 찍으면 이름과 칼로리를 자동으로 알아봅니다. 쓰려면 <b>본인 OpenAI API 키를 한 번만 등록</b>해 주세요. 키가 없어도 음식 종류를 직접 골라 기록할 수 있어요.</p>
      ${apiKeyGuideHtml()}
      <label class="field">OpenAI API 키
        <input type="password" id="apiKeyInput" autocomplete="off" placeholder="sk- 로 시작하는 키를 붙여넣으세요">
      </label>
      <p class="small muted" id="apiKeyStatus">아직 API 키가 없습니다. 키를 저장하면 사진 인식을 쓸 수 있어요.</p>
      <button class="primary big-btn" id="saveApiKey">API 키 저장</button>
      <p class="small muted">키는 이 기기의 브라우저(localStorage)에만 저장되고, 사진 분석을 누를 때 OpenAI API 인증에만 사용됩니다. 다른 서버로 보내지 않습니다. 분석할 때 음식 사진은 OpenAI로 전송됩니다. 사용 요금은 OpenAI 계정에 부과될 수 있습니다.</p>
    </div>
  </details>`;
}
function aiSettingsHtml(){
  const has=!!getApiKey();
  /* 키를 등록하면 맨 뒤 버튼으로 접어 둔다 */
  return `<section class="card${has&&!openSections.has('aiSettings')?' section-hidden':''}" id="aiSettings">
    <h2>🤖 사진 음식 자동 인식 설정</h2>
    <p>사진을 찍고 <b>사진으로 음식 알아보기</b>를 누르면, 음식 이름과 칼로리를 자동으로 채워 드립니다.</p>
    <p class="small muted">이 기능은 OpenAI API 키가 필요합니다. 키는 이 기기의 브라우저(localStorage)에만 저장되고, 사진 분석을 누를 때 OpenAI API 인증에만 사용됩니다. 다른 서버로 보내지 않습니다. 분석할 때 음식 사진은 OpenAI로 전송됩니다. 사용 요금은 OpenAI 계정에 부과될 수 있습니다.</p>
    ${apiKeyGuideHtml()}
    <label class="field">OpenAI API 키
      <input type="password" id="apiKeyInput" autocomplete="off" placeholder="${has?'저장된 키가 있어요. 바꾸려면 새 키를 입력하세요':'sk- 로 시작하는 키를 붙여넣으세요'}">
    </label>
    <p class="small muted" id="apiKeyStatus">${has?'✅ API 키가 저장되어 있어요. 사진 인식 버튼을 사용할 수 있습니다.':'아직 API 키가 없습니다. 키를 저장하면 사진 인식을 쓸 수 있어요.'}</p>
    <button class="${has?'secondary':'primary'} big-btn" id="saveApiKey">API 키 저장</button>
    ${has?'<button class="danger big-btn" id="deleteApiKey">저장된 API 키 삭제</button>':''}
    <p class="small muted">인식 결과는 사진 기준 추정값이니, 실제 양과 다르면 양·인원 선택으로 조절해 주세요.</p>
    ${has?'<button class="secondary big-btn close-section" data-close-section="aiSettings">닫기</button>':''}
  </section>`;
}
async function recognizePhoto(){
  const btn=$('#recognizeBtn');const status=$('#recognizeStatus');
  const setStatus=msg=>{if(status)status.innerHTML=msg};
  if(!photoData){toast('먼저 사진을 찍거나 골라 주세요.');return}
  const key=getApiKey();
  if(!key){
    setStatus('⚠️ 먼저 맨 위 <b>사진 자동 인식(선택) · API 키 등록하기</b>를 펼쳐 OpenAI API 키를 등록해 주세요. 키가 없으면 음식 종류를 직접 골라도 기록할 수 있어요.');
    toast('API 키를 먼저 등록해 주세요.');
    const sec=$('#aiSettings');if(sec){if(sec.tagName==='DETAILS'){sec.open=true;apiBannerOpen=true}sec.scrollIntoView({behavior:'smooth',block:'start'});const inp=$('#apiKeyInput');if(inp)setTimeout(()=>inp.focus(),400)}
    return;
  }
  btn.disabled=true;const oldText=btn.textContent;btn.textContent='🔍 사진 분석 중… 잠시만 기다려 주세요';
  setStatus('사진 속 음식을 알아보고 있어요…');
  try{
    const res=await fetch('https://api.openai.com/v1/chat/completions',{
      method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},
      body:JSON.stringify({
        model:'gpt-4o-mini',
        temperature:0.2,
        max_tokens:400,
        response_format:{type:'json_object'},
        messages:[
          {role:'system',content:'당신은 한국 음식 영양 추정 전문가입니다. 사진 속 음식을 보고 영양소를 추정해 JSON만 답합니다.'},
          {role:'user',content:[
            {type:'text',text:'이 음식 사진을 분석해 주세요. 사진에 보이는 음식 전체 양을 기준으로 추정하고, 아래 JSON 형식으로만 답하세요. 음식이 아니면 {"error":"음식이 아닙니다"} 로 답하세요.\n{"name":"음식 이름(한국어, 여러 가지면 대표 음식 위주로 짧게)","kcal":숫자,"carb":숫자,"protein":숫자,"fat":숫자,"sodium":숫자,"sugar":숫자}\nkcal은 전체 칼로리, carb/protein/fat/sugar(당분)는 g, sodium은 mg 단위 숫자만 쓰세요.'},
            {type:'image_url',image_url:{url:photoData,detail:'low'}}
          ]}
        ]
      })
    });
    if(!res.ok){
      let msg='인식에 실패했어요. 음식 종류를 직접 골라 기록해 주세요.';
      if(res.status===401)msg='API 키가 올바르지 않은 것 같아요. 설정란에서 키를 확인해 주세요. 음식 종류를 직접 골라도 기록할 수 있어요.';
      else if(res.status===429)msg='OpenAI 사용 한도나 결제 문제로 인식이 안 돼요. 잠시 뒤 다시 해보거나 음식 종류를 직접 골라 주세요.';
      throw new Error(msg);
    }
    const data=await res.json();
    const text=(data.choices&&data.choices[0]&&data.choices[0].message&&data.choices[0].message.content)||'';
    let parsed;
    try{parsed=JSON.parse(text.replace(/```json|```/g,'').trim())}catch(e){throw new Error('인식 결과를 읽지 못했어요. 음식 종류를 직접 골라 기록해 주세요.')}
    if(parsed.error||!parsed.name)throw new Error('사진에서 음식을 찾지 못했어요. 음식이 잘 보이게 다시 찍거나, 음식 종류를 직접 골라 주세요.');
    const num=(v,max)=>{const n=Number(v);return isFinite(n)?Math.min(max,Math.max(0,n)):0};
    recognizedFood={
      name:String(parsed.name).slice(0,40),
      kcal:num(parsed.kcal,5000),carb:num(parsed.carb,500),
      protein:num(parsed.protein,300),fat:num(parsed.fat,300),sodium:num(parsed.sodium,10000),sugar:num(parsed.sugar,300)
    };
    customFood=null;
    const cn=$('#customNutri');if(cn)cn.hidden=true;
    const inp=$('#foodName');inp.value=recognizedFood.name;inp.readOnly=true;inp.placeholder='눌러서 음식을 고르세요';
    estimate();
    setStatus(`✅ 사진 속 음식은 <b>${esc(recognizedFood.name)}</b> 같아요. 아래 예상 칼로리를 확인하고, 양이 다르면 양·인원 선택으로 조절해 주세요. (사진 기준 추정값입니다)`);
    toast('음식을 알아봤어요!');
  }catch(err){
    const msg=(err&&err.message&&/[가-힣]/.test(err.message))?err.message:'인식에 실패했어요. 인터넷 연결을 확인하거나, 음식 종류를 직접 골라 기록해 주세요.';
    setStatus('⚠️ '+esc(msg));
    toast('사진 인식에 실패했어요.');
  }finally{
    btn.disabled=false;btn.textContent=oldText;
  }
}

/* render() 전에 현재 화면의 입력값을 mealDraft에 보관한다 */
function captureMealState(){
  const inp=$('#foodName');
  if(inp){mealDraft.foodName=inp.value;mealDraft.editable=!inp.readOnly;}
  const cn=$('#customNutri');
  if(cn){
    mealDraft.customNutriOpen=!cn.hidden;
    Object.keys(mealDraft.customNutri).forEach(k=>{
      const el=document.getElementById('c'+k.charAt(0).toUpperCase()+k.slice(1));
      if(el)mealDraft.customNutri[k]=el.value;
    });
  }
  const rs=$('#recognizeStatus');if(rs)mealDraft.recognizeStatus=rs.innerHTML;
  const w=$('#walkMin');if(w)mealDraft.walkMin=w.value;
}
function resetMealDraft(){
  mealDraft.foodName='';mealDraft.editable=false;mealDraft.customNutriOpen=false;
  mealDraft.customNutri={kcal:'',protein:'',carb:'',fat:'',sodium:'',sugar:''};
  mealDraft.recognizeStatus='';
  mealType=defaultMealType();
}

function render(opts){
  opts=opts||{};
  if(!opts.skipCapture)captureMealState();
  if(opts.resetMeal)resetMealDraft();
  if(opts.walkMin!==undefined)mealDraft.walkMin=opts.walkMin;
  const logs=todayLogs();const t=totals(logs);
  $('#todayLabel').textContent=new Date().toLocaleDateString('ko-KR',{month:'long',day:'numeric',weekday:'long'});
  const menuBtn=(id,label)=>`<button type="button" class="menu-btn" data-open-section="${id}" aria-expanded="${openSections.has(id)}" aria-controls="${id}">${label} <span class="menu-arrow">${openSections.has(id)?'▲':'▼'}</span></button>`;
  const hasApiKey=!!getApiKey();
  const selIf=(cur,val)=>cur===Number(val)?' selected':'';
  const cn=mealDraft.customNutri;
  $('#app').innerHTML=`
  ${hasApiKey?'':apiKeyBannerHtml()}

  <section class="card${openSections.has('mealSection')?'':' section-hidden'}" id="mealSection">
    <h2>➕ 식사 기록하기</h2>
    <div class="mealtype-wrap">
      <div class="mealtype-label">언제 드셨어요? (시간대를 한 번 눌러 주세요)</div>
      <div class="mealtype-grid" id="mealTypeGrid" role="group" aria-label="식사 시간대">
        ${MEAL_TYPES.map(([v,l])=>`<button type="button" class="mealtype-chip${mealType===v?' selected':''}" data-mealtype="${v}" aria-pressed="${mealType===v}">${l}</button>`).join('')}
      </div>
    </div>
    <div class="field" style="display:flex;flex-direction:column;gap:8px;font-weight:800;margin-bottom:14px">1. 먹기 전에 사진 찍기 (선택)
      <div class="choice-grid">
        <label class="choice photo-btn" for="photoCamera">📷 사진 찍기</label>
        <label class="choice photo-btn" for="photoGallery">🖼 사진 고르기</label>
      </div>
      <input type="file" id="photoCamera" accept="image/*" capture="environment" class="hidden-file">
      <input type="file" id="photoGallery" accept="image/*" class="hidden-file">
      <img id="photoPreview" class="photo-preview" alt="음식 사진 미리보기" ${photoData?`src="${photoData}" style="display:block"`:''}>
      <div id="photoHint" class="small muted">${photoData?'사진이 준비됐어요. 아래 사진으로 음식 알아보기를 누르거나, 음식 종류를 직접 골라 주세요.':'사진을 찍으면 여기에 크게 보입니다. 먹기 전에 한 번 확인하세요.'}</div>
      <button type="button" class="secondary big-btn" id="recognizeBtn" ${photoData?'':'hidden'}>🔍 사진으로 음식 알아보기</button>
      <div id="recognizeStatus" class="small" style="margin-top:8px">${mealDraft.recognizeStatus}</div>
    </div>
    <label class="field">2. 음식 종류
      <span class="combo"><input id="foodName" class="combo-input" autocomplete="off" ${mealDraft.editable?'':'readonly'} value="${esc(mealDraft.foodName)}" placeholder="${mealDraft.editable?'음식 이름을 직접 입력하세요':'눌러서 음식을 고르세요'}"></span>
    </label>
    <div id="customNutri" class="notice"${mealDraft.customNutriOpen?'':' hidden'}>✏ 목록에 없는 음식의 영양 정보를 아는 만큼 적어 주세요. 모르면 비워 두어도 되고, 그때는 0으로 기록됩니다.
      <label class="field" style="margin-top:12px">칼로리 (kcal)
        <input type="number" id="cKcal" min="0" max="5000" inputmode="numeric" placeholder="예: 350" value="${esc(cn.kcal)}">
      </label>
      <label class="field">단백질 (g)
        <input type="number" id="cProtein" min="0" max="300" inputmode="numeric" placeholder="예: 20" value="${esc(cn.protein)}">
      </label>
      <label class="field">탄수화물 (g)
        <input type="number" id="cCarb" min="0" max="500" inputmode="numeric" placeholder="예: 40" value="${esc(cn.carb)}">
      </label>
      <label class="field">지방 (g)
        <input type="number" id="cFat" min="0" max="300" inputmode="numeric" placeholder="예: 10" value="${esc(cn.fat)}">
      </label>
      <label class="field">나트륨 (mg)
        <input type="number" id="cSodium" min="0" max="10000" inputmode="numeric" placeholder="예: 600" value="${esc(cn.sodium)}">
      </label>
      <label class="field" style="margin-bottom:0">당분 (g)
        <input type="number" id="cSugar" min="0" max="300" inputmode="numeric" placeholder="예: 5" value="${esc(cn.sugar)}">
      </label>
    </div>
    <div class="field" style="display:flex;flex-direction:column;gap:8px;font-weight:800;margin-bottom:14px">3. 얼마나 드셨어요?
      <div class="choice-grid" id="portionGrid">
        <button type="button" class="choice${selIf(portion,0.6)}" data-portion="0.6">조금</button>
        <button type="button" class="choice${selIf(portion,1)}" data-portion="1">보통</button>
        <button type="button" class="choice${selIf(portion,1.5)}" data-portion="1.5">많이</button>
      </div>
    </div>
    <div class="field" style="display:flex;flex-direction:column;gap:8px;font-weight:800;margin-bottom:14px">4. 몇 명이 나누어 드셨어요?
      <div class="choice-grid" id="peopleGrid">
        <button type="button" class="choice${selIf(people,1)}" data-people="1">혼자</button>
        <button type="button" class="choice${selIf(people,2)}" data-people="2">2명</button>
        <button type="button" class="choice${selIf(people,3)}" data-people="3">3명</button>
        <button type="button" class="choice${selIf(people,4)}" data-people="4">4명</button>
      </div>
    </div>
    <div id="estimate" class="notice">음식을 고르면 예상 칼로리가 여기에 나옵니다.</div>
    <button class="primary" id="addBtn">기록 추가하기</button>
  </section>

  <section class="card${openSections.has('logsSection')?'':' section-hidden'}" id="logsSection">
    <h2>🍽 오늘 기록 (${logs.length}개)</h2>
    ${logs.length?logs.map((l,i)=>`<div class="log-item">${l.photo?`<img src="${l.photo}" alt="">`:''}<div class="log-main"><div class="log-name">${l.mealType?`<span class="meal-badge">${MEAL_BADGE[l.mealType]||esc(l.mealType)}</span> `:''}${esc(l.name)}</div><div class="log-meta">${Math.round(l.kcal)} kcal · 단백질 ${Math.round(l.protein)}g · 당분 ${Math.round(l.sugar||0)}g · 나트륨 ${Math.round(l.sodium).toLocaleString()}mg · ${esc(l.time)}</div></div><button class="danger" data-del="${i}">삭제</button></div>`).join(''):'<p class="muted">아직 기록이 없습니다.</p>'}
  </section>

  <section class="card${openSections.has('nutritionSection')?'':' section-hidden'}" id="nutritionSection">
    <h2>📊 오늘 영양 합계</h2>
    <div class="summary">
      <div class="stat"><div class="num">${Math.round(t.kcal).toLocaleString()}</div><div class="label">오늘 칼로리 (kcal)</div>
        <div class="bar-track"><div class="bar-fill ${t.kcal>GOAL.kcal?'over':''}" style="width:${Math.min(100,t.kcal/GOAL.kcal*100)}%"></div></div>
        <div class="small muted">목표 ${GOAL.kcal.toLocaleString()} kcal</div></div>
      <div class="stat"><div class="num">${Math.round(t.protein)}g</div><div class="label">단백질</div>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100,t.protein/GOAL.protein*100)}%"></div></div>
        <div class="small muted">목표 ${GOAL.protein}g</div></div>
      <div class="stat"><div class="num">${Math.round(t.carb)}g</div><div class="label">탄수화물</div>
        <div class="small muted">오늘 섭취량</div></div>
      <div class="stat"><div class="num">${Math.round(t.fat)}g</div><div class="label">지방</div>
        <div class="small muted">오늘 섭취량</div></div>
      <div class="stat"><div class="num">${Math.round(t.sodium).toLocaleString()}mg</div><div class="label">나트륨</div>
        <div class="bar-track"><div class="bar-fill ${t.sodium>GOAL.sodium?'over':''}" style="width:${Math.min(100,t.sodium/GOAL.sodium*100)}%"></div></div>
        <div class="small muted">목표 ${GOAL.sodium.toLocaleString()}mg 이하</div></div>
      <div class="stat"><div class="num">${Math.round(t.sugar)}g</div><div class="label">당분</div>
        <div class="bar-track"><div class="bar-fill ${t.sugar>GOAL.sugar?'over':''}" style="width:${Math.min(100,t.sugar/GOAL.sugar*100)}%"></div></div>
        <div class="small muted">목표 ${GOAL.sugar}g 이하 (하루 열량의 약 10%)</div></div>
    </div>
    <button type="button" class="secondary share-today" id="shareToday">📤 오늘 기록 공유</button>
    ${tipsHtml(t)}
  </section>


  ${exerciseHtml(t)}

  ${weekHtml()}

  <section class="card" id="menuSection">
    <h2>필요할 때만 열어 보세요</h2>
    <p class="muted">복용약·혈당·혈압·병원 일정은 평소 숨겨 둡니다. 버튼을 누르면 그 내용만 펼쳐집니다.</p>
    <div class="menu-grid">
      ${menuBtn('medsSection','💊 복용약 체크하기')}
      ${menuBtn('glucoseSection','🩸 혈당 체크하기')}
      ${menuBtn('bpSection','❤️ 혈압 체크하기')}
      ${menuBtn('visitsSection','🏥 병원 일정 확인하기')}
      ${menuBtn('installSection','📱 홈 화면에 추가하기 (앱처럼 쓰기)')}
      ${menuBtn('backupSection','💾 기록 저장·불러오기')}
    </div>
  </section>

  ${medsHtml()}

  ${glucoseHtml()}

  ${bpHtml()}

  ${visitsHtml()}

  ${installHtml()}

  ${backupHtml()}

  ${hasApiKey?`<section class="card" id="aiSettingsMenu">
    <h2>🤖 사진 음식 자동 인식</h2>
    <p class="muted">✅ API 키가 등록되어 있어요. 설정은 평소 접어 둡니다. 키를 바꾸거나 지울 때만 눌러서 열어 보세요.</p>
    <div class="menu-grid">
      ${menuBtn('aiSettings','🤖 사진 음식 자동 인식 설정')}
    </div>
  </section>

  ${aiSettingsHtml()}`:''}

  ${shopHtml()}`;
  bind();
  estimate();
  const wEl=$('#walkMin');if(wEl&&mealDraft.walkMin!==null)wEl.value=mealDraft.walkMin;
  const banner=$('#aiSettings');
  if(banner&&banner.tagName==='DETAILS')banner.addEventListener('toggle',()=>{apiBannerOpen=banner.open});
  const shopEl=$('#shopSection');
  if(shopEl)shopEl.addEventListener('toggle',()=>{
    shopOpen=shopEl.open;
    const body=shopEl.querySelector('.shop-body');if(!body)return;
    if(shopOpen&&!body.innerHTML.trim())body.innerHTML=shopInnerHtml();
    if(!shopOpen)body.innerHTML='';
  });
}

function customNutrition(){
  const v=id=>{const el=document.getElementById(id);const n=el?Number(el.value):0;return isFinite(n)&&n>0?n:0};
  return {kcal:v('cKcal'),carb:v('cCarb'),protein:v('cProtein'),fat:v('cFat'),sodium:v('cSodium'),sugar:v('cSugar')};
}
function syncCustom(){
  const inp=$('#foodName');const name=inp?inp.value.trim():'';
  if(!name){customFood=null;return}
  if(recognizedFood&&recognizedFood.name===name)return;
  if(FOODS.some(f=>f.name===name))return;
  customFood={name,...customNutrition(),custom:true};
}
function currentFood(){
  const name=$('#foodName').value.trim();
  if(!name)return null;
  if(recognizedFood&&recognizedFood.name===name)return recognizedFood;
  const known=FOODS.find(f=>f.name===name);
  if(known)return known;
  if(customFood&&customFood.name===name)return customFood;
  return null;
}
function estimate(){
  const f=currentFood();const box=$('#estimate');
  if(!box)return null;
  if(!f){box.textContent='음식을 고르거나, 사진으로 음식 알아보기를 눌러 주세요.';return null}
  const r=portion/people;
  const e={name:f.name,kcal:f.kcal*r,carb:f.carb*r,protein:f.protein*r,fat:f.fat*r,sodium:f.sodium*r,sugar:(f.sugar||0)*r};
  box.innerHTML=`<b>${esc(f.name)}</b>${f.custom?' <span class="small muted">(직접 입력)</span>':''} · 예상 <b>${Math.round(e.kcal)} kcal</b><br>탄수화물 ${Math.round(e.carb)}g · 단백질 ${Math.round(e.protein)}g · 지방 ${Math.round(e.fat)}g · 당분 ${Math.round(e.sugar)}g · 나트륨 ${Math.round(e.sodium).toLocaleString()}mg`+(f.custom?'<br><span class="small muted">직접 입력한 음식은 영양 정보 칸에 적은 값만 반영됩니다. 모든 값이 0이면 0 kcal로 기록되니, 아는 만큼 적어 주세요.</span>':'');
  return e;
}

function bind(){
  /* 첫 화면 큰 버튼 목록: 누른 섹션만 펼치고, 다시 누르면 접는다 */
  const sensitiveOpenBtn={medsSection:'#openMeds',glucoseSection:'#openGlucose',bpSection:'#openBp',visitsSection:'#openVisits'};
  const sensitiveCloseBtn={medsSection:'#closeMedsTop',glucoseSection:'#closeGlucoseTop',bpSection:'#closeBpTop',visitsSection:'#closeVisitsTop'};
  const syncMenuBtn=(id)=>{
    const b=document.querySelector(`[data-open-section="${id}"]`);if(!b)return;
    const open=openSections.has(id);
    b.setAttribute('aria-expanded',String(open));
    const arrow=b.querySelector('.menu-arrow');if(arrow)arrow.textContent=open?'▲':'▼';
  };
  document.querySelectorAll('[data-open-section]').forEach(b=>b.onclick=()=>{
    const id=b.dataset.openSection;const sec=document.getElementById(id);if(!sec)return;
    if(openSections.has(id)){
      const closeBtn=sensitiveCloseBtn[id]?$(sensitiveCloseBtn[id]):null;
      if(closeBtn){closeBtn.click();return}
      openSections.delete(id);sec.classList.add('section-hidden');syncMenuBtn(id);return;
    }
    openSections.add(id);
    const openBtn=sensitiveOpenBtn[id]?$(sensitiveOpenBtn[id]):null;
    if(openBtn){openBtn.click();return}
    sec.classList.remove('section-hidden');syncMenuBtn(id);
    sec.scrollIntoView({behavior:'smooth',block:'start'});
  });
  document.querySelectorAll('.close-section').forEach(b=>b.onclick=()=>{
    const id=b.dataset.closeSection;const sec=document.getElementById(id);
    openSections.delete(id);if(sec)sec.classList.add('section-hidden');syncMenuBtn(id);
    const menu=id==='aiSettings'?$('#aiSettingsMenu'):$('#menuSection');if(menu)menu.scrollIntoView({behavior:'smooth',block:'start'});
  });

  /* 음식 선택 드롭다운: 흰 배경 검정 글씨, 터치해도 키보드 안 올라옴 */
  const inp=$('#foodName');const wrap=inp.parentElement;
  comboWrapRef=wrap;
  const arrow=document.createElement('span');arrow.className='combo-arrow';arrow.textContent='▼';wrap.appendChild(arrow);
  const list=document.createElement('div');list.className='combo-list';list.hidden=true;wrap.appendChild(list);
  const close=()=>{list.hidden=true};
  const show=()=>{
    list.innerHTML=FOODS.map(f=>`<div class="combo-item">${esc(f.name)} <span class="muted small">${f.kcal} kcal</span></div>`).join('')
      +'<div class="combo-item combo-manual">✏ 직접 입력</div>';
    list.hidden=false;
    list.querySelectorAll('.combo-item').forEach(item=>{
      item.addEventListener('click',e=>{
        e.preventDefault();e.stopPropagation();
        if(item.classList.contains('combo-manual')){
          close();inp.readOnly=false;inp.value='';inp.placeholder='음식 이름을 직접 입력하세요';
          recognizedFood=null;customFood=null;const cnBox=$('#customNutri');if(cnBox)cnBox.hidden=false;
          mealDraft.customNutriOpen=true;
          inp.focus();estimate();return;
        }
        recognizedFood=null;customFood=null;const cnBox=$('#customNutri');if(cnBox)cnBox.hidden=true;
        inp.value=item.textContent.replace(/\s*\d+ kcal\s*$/,'').trim();
        inp.readOnly=true;inp.placeholder='눌러서 음식을 고르세요';close();estimate();
      });
    });
  };
  inp.addEventListener('click',()=>{if(!inp.readOnly)return;if(list.hidden)show();else close()});
  inp.addEventListener('blur',()=>setTimeout(()=>{
    if(document.activeElement===inp)return; // '직접 입력'을 눌러 다시 포커스를 잡은 경우는 유지
    if(!inp.readOnly){inp.readOnly=true;syncCustom();estimate()}close();
  },200));
  inp.addEventListener('input',()=>{if(!inp.readOnly){syncCustom();estimate()}});
  ['cKcal','cProtein','cCarb','cFat','cSodium','cSugar'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('input',()=>{syncCustom();estimate()})});
  if(!comboOutsideCloseBound){
    comboOutsideCloseBound=true;
    const outsideClose=e=>{if(comboWrapRef&&!comboWrapRef.contains(e.target)){const l=comboWrapRef.querySelector('.combo-list');if(l)l.hidden=true}};
    document.addEventListener('mousedown',outsideClose);
    document.addEventListener('touchstart',outsideClose,{passive:true});
  }

  document.querySelectorAll('#photoCamera,#photoGallery').forEach(inp=>inp.addEventListener('change',e=>{
    const file=e.target.files[0];if(!file)return;
    const reader=new FileReader();
    reader.onload=()=>{
      const img=new Image();
      img.onload=()=>{
        const c=document.createElement('canvas');const scale=Math.min(1,640/img.width);
        c.width=img.width*scale;c.height=img.height*scale;
        c.getContext('2d').drawImage(img,0,0,c.width,c.height);
        photoData=c.toDataURL('image/jpeg',0.75);recognizedFood=null;const rb=$('#recognizeBtn');if(rb)rb.hidden=false;const rs=$('#recognizeStatus');if(rs)rs.textContent='';
        const prev=$('#photoPreview');prev.src=photoData;prev.style.display='block';const hint=$('#photoHint');if(hint)hint.textContent='사진이 준비됐어요. 아래 사진으로 음식 알아보기를 누르거나, 음식 종류를 직접 골라 주세요.';
      };
      img.src=reader.result;
    };
    reader.readAsDataURL(file);
  }));

  document.querySelectorAll('#portionGrid .choice').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('#portionGrid .choice').forEach(x=>x.classList.remove('selected'));
    b.classList.add('selected');portion=Number(b.dataset.portion);estimate();
  });
  document.querySelectorAll('#mealTypeGrid .mealtype-chip').forEach(b=>b.onclick=()=>{
    mealType=b.dataset.mealtype;
    document.querySelectorAll('#mealTypeGrid .mealtype-chip').forEach(x=>{const on=x.dataset.mealtype===mealType;x.classList.toggle('selected',on);x.setAttribute('aria-pressed',String(on))});
  });
  document.querySelectorAll('#peopleGrid .choice').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('#peopleGrid .choice').forEach(x=>x.classList.remove('selected'));
    b.classList.add('selected');people=Number(b.dataset.people);estimate();
  });

  $('#addBtn').onclick=()=>{
    if(!$('#foodName').readOnly)syncCustom();
    const e=estimate();
    if(!e){toast('음식 종류를 먼저 골라 주세요.');return}
    const all=loadAll();const key=todayKey();
    all[key]=all[key]||[];
    all[key].push({...e,mealType,photo:photoData,time:new Date().toLocaleTimeString('ko-KR',{hour:'numeric',minute:'2-digit'})});
    saveAll(all);photoData='';recognizedFood=null;customFood=null;portion=1;people=1;
    render({resetMeal:true});toast('기록했어요. 식후 10분 걷기 잊지 마세요!');
    window.scrollTo({top:0,behavior:'smooth'});
  };

  document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{
    const all=loadAll();const key=todayKey();
    all[key].splice(Number(b.dataset.del),1);saveAll(all);render();toast('삭제했어요.');
  });
  const saveEx=$('#saveExercise');
  if(saveEx)saveEx.onclick=()=>{
    const all=loadExercise();
    const walkMin=Math.min(600,Math.max(0,Math.round(Number($('#walkMin').value)||0)));
    all[todayKey()]={walkMin,calf:$('#calfDone').checked,stretch:$('#stretchDone').checked,done:$('#exerciseDone').checked};
    localStorage.setItem('health50-exercise',JSON.stringify(all));
    render({walkMin:walkMin?String(walkMin):''});toast('운동 기록을 저장했어요. 수고하셨어요!');
  };
  const collectMeds=()=>{
    const m=loadMeds();
    m.types=[...document.querySelectorAll('.med-type:checked')].map(x=>x.value);
    m.custom=$('#medCustom').value.trim();
    m.slots=[...document.querySelectorAll('.med-slot:checked')].map(x=>x.value);
    m.time=$('#medTime').value;
    m.alarm=$('#medAlarm').checked;
    m.taken[todayKey()]={};
    document.querySelectorAll('.med-taken').forEach(x=>{m.taken[todayKey()][x.value]=x.checked});
    return m;
  };
  const openMedsBtn=$('#openMeds');
  if(openMedsBtn)openMedsBtn.onclick=()=>{medsOpen=true;render();const s=$('#medsSection');if(s)s.scrollIntoView({behavior:'smooth',block:'start'})};
  const closeMeds=()=>{saveMeds(collectMeds());medsOpen=false;openSections.delete('medsSection');render();toast('복용약을 숨겼어요.')};
  const closeMedsBtn=$('#closeMeds');if(closeMedsBtn)closeMedsBtn.onclick=closeMeds;
  const closeMedsTop=$('#closeMedsTop');if(closeMedsTop)closeMedsTop.onclick=closeMeds;
  const saveMedsBtn=$('#saveMeds');
  if(saveMedsBtn)saveMedsBtn.onclick=()=>{saveMeds(collectMeds());medsOpen=false;openSections.delete('medsSection');render();toast('저장했어요. 복용약을 숨겼어요.');checkMedAlarm()};
  document.querySelectorAll('.med-taken').forEach(x=>x.onchange=()=>{saveMeds(collectMeds())});
  const notifyBtn=$('#notifyBtn');
  if(notifyBtn)notifyBtn.onclick=async()=>{
    if(!('Notification' in window)){toast('이 브라우저는 알림을 지원하지 않아요.');return}
    const perm=await Notification.requestPermission();
    saveMeds(collectMeds());render();
    toast(perm==='granted'?'알림 권한이 허용됐어요.':'알림 권한이 허용되지 않았어요.');
  };

  /* 혈당·혈압·병원 일정 토글 */
  const bindToggle=(openId,closeIds,setOpen,sectionId,hideMsg)=>{
    const openBtn=$(openId);
    if(openBtn)openBtn.onclick=()=>{setOpen(true);render();const sec=$(sectionId);if(sec)sec.scrollIntoView({behavior:'smooth',block:'start'})};
    closeIds.forEach(id=>{const b=$(id);if(b)b.onclick=()=>{setOpen(false);openSections.delete(sectionId.slice(1));render();toast(hideMsg)}});
  };
  bindToggle('#openGlucose',['#closeGlucose','#closeGlucoseTop'],v=>{glucoseOpen=v},'#glucoseSection','혈당을 숨겼어요.');
  bindToggle('#openBp',['#closeBp','#closeBpTop'],v=>{bpOpen=v},'#bpSection','혈압을 숨겼어요.');
  bindToggle('#openVisits',['#closeVisits','#closeVisitsTop'],v=>{visitsOpen=v},'#visitsSection','병원 일정을 숨겼어요.');
  let glucoseKind='공복';
  document.querySelectorAll('#glucoseKindGrid .choice').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('#glucoseKindGrid .choice').forEach(x=>x.classList.remove('selected'));
    b.classList.add('selected');glucoseKind=b.dataset.gkind;
  });
  const addGlucose=$('#addGlucose');
  if(addGlucose)addGlucose.onclick=()=>{
    const value=Number($('#glucoseValue').value);
    if(!value||value<20||value>600){toast('혈당 수치를 확인해 주세요.');return}
    const h=loadHealth();h.glucose.push({kind:glucoseKind,value,ts:Date.now()});saveHealth(h);
    render();toast('혈당을 기록했어요.');
  };
  document.querySelectorAll('[data-del-glucose]').forEach(b=>b.onclick=()=>{
    const h=loadHealth();h.glucose.splice(Number(b.dataset.delGlucose),1);saveHealth(h);render();toast('삭제했어요.');
  });
  const addBp=$('#addBp');
  if(addBp)addBp.onclick=()=>{
    const sys=Number($('#bpSys').value),dia=Number($('#bpDia').value),pulse=Number($('#bpPulse').value)||0;
    if(!sys||!dia||sys<60||sys>260||dia<30||dia>180){toast('혈압 수치를 확인해 주세요.');return}
    const h=loadHealth();h.bp.push({sys,dia,pulse,ts:Date.now()});saveHealth(h);
    render();toast('혈압을 기록했어요.');
  };
  document.querySelectorAll('[data-del-bp]').forEach(b=>b.onclick=()=>{
    const h=loadHealth();h.bp.splice(Number(b.dataset.delBp),1);saveHealth(h);render();toast('삭제했어요.');
  });
  const addVisit=$('#addVisit');
  if(addVisit)addVisit.onclick=()=>{
    const hospital=$('#visitHospital').value.trim();
    const dept=$('#visitDept').value.trim();
    const date=$('#visitDate').value;const time=$('#visitTime').value||'10:00';
    if(!hospital){toast('병원 이름을 입력해 주세요.');return}
    if(!date){toast('날짜를 골라 주세요.');return}
    const ts=new Date(date+'T'+time+':00').getTime();
    if(!Number.isFinite(ts)){toast('날짜를 다시 확인해 주세요.');return}
    const h=loadHealth();h.visits.push({hospital,dept,ts,alarm:$('#visitAlarm').checked});saveHealth(h);
    render();toast('병원 일정을 저장했어요.');checkVisitAlarm();
  };
  document.querySelectorAll('[data-del-visit]').forEach(b=>b.onclick=()=>{
    const h=loadHealth();h.visits.splice(Number(b.dataset.delVisit),1);saveHealth(h);render();toast('삭제했어요.');
  });
  const visitNotifyBtn=$('#visitNotifyBtn');
  if(visitNotifyBtn)visitNotifyBtn.onclick=async()=>{
    if(!('Notification' in window)){toast('이 브라우저는 알림을 지원하지 않아요.');return}
    const perm=await Notification.requestPermission();
    render();toast(perm==='granted'?'알림 권한이 허용됐어요.':'알림 권한이 허용되지 않았어요.');
  };


  const recognizeBtn=$('#recognizeBtn');
  if(recognizeBtn)recognizeBtn.onclick=recognizePhoto;
  const saveKeyBtn=$('#saveApiKey');
  if(saveKeyBtn)saveKeyBtn.onclick=()=>{
    const v=$('#apiKeyInput').value.trim();
    if(!v){toast('API 키를 입력해 주세요.');return}
    try{localStorage.setItem('health50-openai-key',v)}catch(e){toast('저장에 실패했어요.');return}
    apiBannerOpen=false;openSections.delete('aiSettings');render();toast('등록됐어요. 이제 사진 인식을 쓸 수 있어요. 설정은 맨 뒤 버튼으로 숨겼어요.');
    window.scrollTo({top:0,behavior:'smooth'});
  };
  const deleteKeyBtn=$('#deleteApiKey');
  if(deleteKeyBtn)deleteKeyBtn.onclick=()=>{
    localStorage.removeItem('health50-openai-key');
    apiBannerOpen=false;openSections.delete('aiSettings');render();toast('저장된 API 키를 삭제했어요. 다시 쓰려면 맨 위에서 등록해 주세요.');
    window.scrollTo({top:0,behavior:'smooth'});
  };

  const exportBtn=$('#exportBackup');
  if(exportBtn)exportBtn.onclick=exportBackup;
  const shareTodayBtn=$('#shareToday');
  if(shareTodayBtn)shareTodayBtn.onclick=()=>{
    const logs=todayLogs();
    return shareAppOrCopy({title:logs.length?'50 건강코치 · 오늘 식사 기록':'50 건강코치',text:todayShareText(),url:APP_SHARE_URL});
  };
  const importInput=$('#importBackup');
  if(importInput)importInput.onchange=e=>{
    const f=e.target.files&&e.target.files[0];
    e.target.value='';
    if(f)handleBackupFile(f);
  };

}

render();
checkVisitAlarm();
const appShareBtn=$('#appShare');
if(appShareBtn)appShareBtn.onclick=()=>shareAppOrCopy({title:APP_SHARE_TITLE,text:APP_SHARE_TEXT,url:APP_SHARE_URL});
