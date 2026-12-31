'use strict';
const $ = s => document.querySelector(s);
const KEY = 'living50-v1';
const won = n => Math.round(n).toLocaleString('ko-KR') + '원';
const man = n => (Math.round(n / 1000) / 10).toLocaleString('ko-KR') + '만 원';

let _toastTimer = null;
function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(_toastTimer); _toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

/* 앱 공유: 모바일은 Web Share 시트, PC는 공유 문구+링크 복사 */
const APP_SHARE_URL = 'https://gilratan.github.io/living50/';
const APP_SHARE_TITLE = '50 생활비 절약';
const APP_SHARE_TEXT = '💰 50 생활비 절약 — 통신비·보험·구독료·지원금, 우리 집 새는 고정비 한눈에 진단';
function isShareAbort(e) { return !!e && (e.name === 'AbortError' || e.code === 20 || /abort|cancel/i.test(String(e.message || ''))); }
async function copyPlainText(text) {
  try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text); return true; } } catch (e) {}
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.left = '-1000px'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy'); document.body.removeChild(ta);
    return !!ok;
  } catch (e) { return false; }
}
async function shareAppOrCopy(data) {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try { await navigator.share(data); return 'shared'; }
    catch (e) { if (isShareAbort(e)) return 'aborted'; }
  }
  const text = data.url ? data.text + '\n' + data.url : data.text;
  const ok = await copyPlainText(text);
  if (ok) { toast('공유 문구와 링크가 복사됐어요'); return 'copied'; }
  if (typeof prompt === 'function') { prompt('아래 문구를 복사해 보내 주세요', text); return 'prompt'; }
  toast('공유 문구를 복사하지 못했어요.'); return 'failed';
}
/* 결과 공유: 계산된 월·연 예상 절약액만 담는다(입력한 소득·보험료 등 개인 숫자 없음) */
function resultShareText() {
  const saving = totalSaving();
  if (saving <= 0) return APP_SHARE_TEXT;
  return '💰 50 생활비 절약으로 진단해 보니\n우리 집 고정비, 월 약 ' + won(saving) + ' · 1년이면 약 ' + won(saving * 12)
    + ' 줄일 여지가 있어 보여요. (추정)\n통신비·보험료·구독료·정부지원금을 한 번에 진단하는 무료 웹앱이에요.';
}

// 또래 비교 기준 (2025년 가계동향조사 인용 자료, 2026-12-26 기준)
const PEER = { spend: 3540000, telecom: 217000 };

const SUBS = [
  { id: 'netflix', name: '넷플릭스', price: 17000 },
  { id: 'youtube', name: '유튜브 프리미엄', price: 14900 },
  { id: 'coupang', name: '쿠팡 와우 멤버십', price: 7890 },
  { id: 'tving', name: '티빙', price: 13900 },
  { id: 'wavve', name: '웨이브', price: 13900 },
  { id: 'disney', name: '디즈니+', price: 13900 },
  { id: 'music', name: '음악 앱 (멜론 등)', price: 10900 },
  { id: 'news', name: '신문·잡지 구독', price: 15000 },
  { id: 'etc', name: '기타 구독', price: 10000 }
];

const INS_CHECKS = [
  '실손보험이 두 개 이상 가입돼 있다',
  '입원일당·수술비 특약이 여러 보험에 겹쳐 있다',
  '자녀가 성인이 됐는데 자녀 보험료를 계속 내고 있다',
  '갱신형 보험료가 올라 부담되는 보험이 있다',
  '보험료 납입이 끝난 보험이 무엇인지 모른다'
];
const PEN_CHECKS = [
  '연금저축·IRP에 올해 납입을 마쳤다',
  '고향사랑기부제를 올해 신청했다',
  '의료비·교육비 영수증을 챙겼다',
  '신용카드와 체크카드 사용 비율을 확인했다',
  '월세 세액공제 대상인지 확인했다'
];
const GOV_ITEMS = [
  { id: 'energy', name: '에너지바우처', desc: '기초생활수급·차상위 등 요건을 갖춘 가구에 냉난방비를 지원합니다. 1인 가구 연 약 29.5만 원부터 가구원 수에 따라 늘어납니다.', url: 'https://www.energyv.or.kr', site: '에너지바우처 공식 홈페이지' },
  { id: 'culture', name: '문화누리카드', desc: '기초생활수급자·차상위계층에게 문화·여행·체육 활동비를 지원합니다. 해마다 잔액이 소멸하니 연말 전에 확인하세요.', url: 'https://www.mnuri.kr', site: '문화누리카드 공식 홈페이지' },
  { id: 'hometown', name: '고향사랑기부제', desc: '고향이나 응원하는 지자체에 기부하면 세액공제와 지역 답례품을 받을 수 있습니다. 10만 원까지는 전액 세액공제됩니다.', url: 'https://ilovegohyang.go.kr', site: '고향사랑e음 공식 홈페이지' },
  { id: 'bokjiro', name: '복지로 맞춤 지원 찾기', desc: '나이와 가구 조건에 맞는 정부·지자체 지원을 한 번에 찾아볼 수 있는 공식 창구입니다.', url: 'https://www.bokjiro.go.kr', site: '복지로 공식 홈페이지' }
];

// 생활비 줄이는 실전 아이템 (쿠팡파트너스 제휴 링크, 2026-12-27 발급)
const SHOP_ITEMS = [
  { name: '삼성전자 갤럭시 A17 자급제 SM-A175N', use: '통신비 절감 · 약정 없이 알뜰폰과 함께 쓰는 자급제 스마트폰', url: 'https://link.coupang.com/a/jOaqPOaMPA' },
  { name: 'STAGER 개별 스위치 6구 멀티탭', use: '전기요금 절감 · 콘센트마다 스위치를 꺼 대기전력 줄이기', url: 'https://link.coupang.com/a/jOaqPSF23U' },
  { name: '번개표 Bayon LED 벌브 전구 12W (2개)', use: '전기요금 절감 · 전등을 LED로 바꿔 전력 사용 줄이기', url: 'https://link.coupang.com/a/jOaqPYw1Cu' },
  { name: '코멧 홈 3단 수압조절 절수 샤워기 헤드', use: '수도요금 절감 · 물 사용량을 줄여 수도·온수 요금 아끼기', url: 'https://link.coupang.com/a/jOaqP5ge4G' }
];
function shopHtml() {
  const items = SHOP_ITEMS.map(it => `<a class="shop-item" href="${it.url}" target="_blank" rel="noopener noreferrer">
      <span class="shop-top"><span class="shop-tag">쿠팡파트너스</span><span class="shop-go" aria-hidden="true">›</span></span>
      <span class="shop-name">${it.name}</span>
      <span class="shop-use">${it.use}</span></a>`).join('');
  return `<section class="card" id="shop">
    <h2>💡 생활비 줄이는 실전 아이템</h2>
    <p class="muted">고정비를 진단했으면 행동으로 옮겨 볼 차례입니다. 통신비·전기요금·수도요금을 낮춰 주는 실속 아이템을 모았습니다.</p>
    <div class="shop-list">${items}</div>
    <p class="shop-disclosure small muted">이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p>
  </section>`;
}

/* ===== ⏱️ 10초 절약 진단 (가족 통신·인터넷·렌탈·구독) ===== */
const DIAG = {
  mvnoPerLine: 26000,  // 알뜰폰 데이터 무제한형 월 약 2.6만 원 기준(추정)
  inetRate: 0.25,      // 인터넷·TV 약정 만료 후 재약정·요금제 하향 절감률(보수적 추정)
  rentRate: 0.35,      // 렌탈 약정 만료 후 재계약·해지 절감률(보수적 추정)
  subRate: 0.30,       // 안 보는 구독 정리·순환 구독 절감률(보수적 추정)
  insRatio: 0.10,      // 보험료 권장 기준: 월 소득의 10% 안쪽
  insRate: 0.30,       // 기준 초과분 중 줄일 수 있다고 보는 비율
  windowDays: 90       // 약정 만료 D-90부터 절약 가능액에 반영
};

// 제휴(수수료) 링크: 쿠팡파트너스 실제 발급 링크(2026-12-27·12-31 API 발급, AF7127158)
// 공식·일반 링크: 수수료 없음. 2026-12-31 링크프라이스 확인 결과 인터넷·렌탈·알뜰폰 CPA 캠페인은 0건이라
// 가입 상담 제휴 링크 대신 공식 비교 사이트로 연결한다.
const DIAG_AFF = {
  portals: [
    { tag: '공식', cls: 'official', title: '알뜰폰허브에서 요금제 비교하기', url: 'https://www.mvnohub.kr', desc: '한국정보통신진흥협회가 운영하는 공식 알뜰폰 요금제 비교 창구입니다.' },
    { tag: '공식', cls: 'official', title: '스마트초이스에서 인터넷·TV 요금 비교하기', url: 'https://www.smartchoice.or.kr/smc/', desc: '한국통신사업자연합회(KTOA)가 운영하는 통신요금정보포털입니다.' },
    { tag: '공식', cls: 'official', title: '소비자24에서 렌탈 계약·위약금 확인하기', url: 'https://www.consumer.go.kr', desc: '공정거래위원회·한국소비자원의 소비자 정보 포털입니다. 렌탈 해지·위약금 기준을 확인하세요.' }
  ],
  deals: [
    { name: 'SK세븐모바일 알뜰폰 무약정 데이터 무제한 유심', use: '통신비 절감 · 알뜰폰으로 옮길 때 쓰는 유심', url: 'https://link.coupang.com/a/jVnA0nN0ay' },
    { name: 'ipTIME 유무선공유기', use: '인터넷비 절감 · 약정 만료 뒤 공유기 셀프 교체', url: 'https://link.coupang.com/a/jVnA0vbVVA' },
    { name: 'STAGER 개별 스위치 6구 멀티탭', use: '전기요금 절감 · 콘센트마다 스위치를 꺼 대기전력 줄이기', url: 'https://link.coupang.com/a/jOaqPSF23U' },
    { name: '코멧 홈 3단 수압조절 절수 샤워기 헤드', use: '수도요금 절감 · 물 사용량을 줄여 수도·온수 요금 아끼기', url: 'https://link.coupang.com/a/jOaqP5ge4G' }
  ]
};

function diagHtml() {
  const g = S.diag || {};
  const lines = [1, 2, 3, 4, 5, 6].map(n => '<button type="button" class="choice' + (Number(g.lines) === n ? ' selected' : '')
    + '" data-v="' + n + '">' + n + (n === 6 ? '+' : '') + '회선</button>').join('');
  const money = (key, label, hint) => '<label class="field">' + label
    + '<span class="money"><input type="number" inputmode="decimal" min="0" step="1" id="diag-' + key
    + '" data-diag="' + key + '" value="' + (g[key] || '') + '" placeholder="0"><span class="unit">만 원</span></span>'
    + (hint ? '<span class="small muted">' + hint + '</span>' : '') + '</label>';
  const portals = DIAG_AFF.portals.map(p => `<a class="link-btn aff-portal" href="${p.url}" target="_blank" rel="noopener noreferrer">
      <span class="tag ${p.cls}">${p.tag}</span><br><b>${p.title}</b>
      <div class="small muted">${p.desc}</div></a>`).join('');
  const deals = DIAG_AFF.deals.map(d => `<a class="shop-item" href="${d.url}" target="_blank" rel="noopener noreferrer">
      <span class="shop-top"><span class="shop-tag">쿠팡파트너스</span><span class="shop-go" aria-hidden="true">›</span></span>
      <span class="shop-name">${d.name}</span>
      <span class="shop-use">${d.use}</span></a>`).join('');
  return `<section class="card diag" id="diag">
    <span class="diag-flag">NEW · 10초 진단</span>
    <h2>⏱️ 가족 통신·인터넷·렌탈·구독 10초 절약 진단</h2>
    <p class="muted">가족 휴대폰·인터넷·렌탈·구독에 매달 쓰는 금액만 넣어 보세요. <b>1년에 아낄 수 있는 돈</b>, <b>먼저 바꿀 순서 TOP 3</b>, <b>약정 만료 D-day</b>를 바로 알려 드립니다.</p>
    <div class="diag-note small">🔒 입력한 숫자는 이 기기 브라우저(localStorage)에만 저장되고 서버로 보내지 않습니다. 가입·로그인 없이 씁니다.</div>

    <h3>1️⃣ 가족 휴대폰</h3>
    <div class="field">가족 휴대폰은 모두 몇 회선인가요?
      <div class="choice-grid" id="diagLinesGrid">${lines}</div>
    </div>
    ${money('phoneCost', '가족 휴대폰 월 요금 합계는?', '예: 4회선 합쳐 28만 원이면 28')}

    <h3>2️⃣ 인터넷·TV</h3>
    ${money('inetCost', '인터넷·TV 월 요금은?', '인터넷과 TV를 합쳐서 적어 주세요. 예: 8만 원이면 8')}
    <label class="field">인터넷·TV 약정 만료일
      <input type="date" class="date-input" id="diag-inetEnd" data-diag="inetEnd" value="${g.inetEnd || ''}">
      <span class="small muted">통신사 앱이나 고객센터에서 확인한 약정 만료일을 넣으면 D-day를 계산해 드립니다.</span>
    </label>

    <h3>3️⃣ 정수기·공기청정기 등 렌탈</h3>
    ${money('rentCost', '렌탈 월 요금 합계는?', '정수기·공기청정기·비데 등 렌탈료를 모두 더해 주세요.')}
    <label class="field">렌탈 약정 만료일
      <input type="date" class="date-input" id="diag-rentEnd" data-diag="rentEnd" value="${g.rentEnd || ''}">
    </label>

    <h3>4️⃣ OTT·기타 구독</h3>
    ${money('subCost', 'OTT·정기구독 월 요금 합계는?', '넷플릭스·유튜브 프리미엄·멤버십·신문 구독 등 지금 내는 구독료를 모두 더해 주세요.')}

    <h3>5️⃣ (선택) 보험료 비율 체크</h3>
    ${money('insCost', '가족 전체 월 보험료는?', '모르면 비워 두셔도 됩니다.')}
    ${money('income', '가족 월 소득은?', '소득 대비 보험료 비율을 계산하는 데만 씁니다.')}

    <div class="result diag-result" id="diagResult"></div>
    <div class="dday-row" id="diagDday"></div>
    <div id="diagTop"></div>
    <button type="button" class="share-result copy-diag" id="diagCopy">📋 결과 요약 복사 (카톡·지인 공유용)</button>

    <h3>🔗 지금 쓸 수 있는 비교·제휴 링크</h3>
    <p class="aff-disc small">※ 쿠팡파트너스 링크는 제휴(대가성) 링크로, 링크를 통해 구매하시면 일정액의 수수료를 제공받습니다. 공식 사이트 링크는 수수료와 무관합니다.</p>
    ${portals}
    <div class="shop-list aff-deals">${deals}</div>
    <p class="small muted">인터넷·렌탈·알뜰폰 <b>가입 상담 제휴(CPA) 캠페인은 현재 승인돼 있지 않아</b> 공식 비교 사이트로 연결합니다. 아래 절약 용품은 실제 쿠팡파트너스 제휴 링크입니다.<br>※ 모든 절약 금액은 <b>추정 금액이며 실제 요금·지원금은 상담·가입 시 확정</b>됩니다.</p>
    <a class="link-btn" href="#shop"><span class="tag">절약 아이템</span><br><b>💡 자급제폰·LED 전구 등 더 많은 절약 아이템 보기</b></a>
  </section>`;
}

/* 날짜 문자열(YYYY-MM-DD) → 오늘 기준 D-day. 입력 전이면 null */
function ddayInfo(dateStr) {
  if (!dateStr) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!m) return null;
  const target = new Date(+m[1], +m[2] - 1, +m[3]);
  if (isNaN(target.getTime())) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return { diff: Math.round((target - today) / 86400000) };
}
function ddayShort(info) {
  if (!info) return '';
  if (info.diff < 0) return '만료 ' + (-info.diff) + '일 지남';
  if (info.diff === 0) return '오늘 만료';
  return 'D-' + info.diff;
}
function ddayBadge(info, label) {
  if (!info) return '<span class="dday none">' + label + ' · 만료일 미입력</span>';
  const d = info.diff;
  if (d < 0) return '<span class="dday over">' + label + ' · 만료 ' + (-d) + '일 지남</span>';
  if (d === 0) return '<span class="dday over">' + label + ' · 오늘 만료</span>';
  if (d <= 30) return '<span class="dday soon">' + label + ' · D-' + d + ' 곧 만료</span>';
  if (d <= DIAG.windowDays) return '<span class="dday near">' + label + ' · D-' + d + '</span>';
  return '<span class="dday far">' + label + ' · D-' + d + '</span>';
}

function diagCalc() {
  const g = S.diag || {};
  const items = [], notes = [];

  // 1) 휴대폰 → 알뜰폰
  const phoneCur = manToWon(g.phoneCost);
  if (phoneCur > 0) {
    if (Number(g.lines) > 0) {
      const after = Number(g.lines) * DIAG.mvnoPerLine;
      const save = Math.max(0, phoneCur - after);
      if (save > 0) {
        items.push({ key: 'phone', title: '휴대폰 알뜰폰 전환', annual: save * 12, action: '지금 월 ' + won(phoneCur) + ' → 알뜰폰 ' + g.lines + '회선 약 ' + won(after) + ' 기준. 통신사 약정·위약금을 먼저 확인한 뒤 알뜰폰 요금제를 비교해 보세요.' });
      } else {
        notes.push('휴대폰 요금은 이미 알뜰폰 추정 요금과 비슷하거나 더 쌉니다.');
      }
    } else {
      notes.push('휴대폰 회선 수를 고르면 알뜰폰으로 바꿀 때의 절약액을 계산해 드립니다.');
    }
  }

  // 2) 인터넷·TV → 약정 만료 D-90 이내(또는 만료됨)일 때만 절약액 반영
  const inetCur = manToWon(g.inetCost);
  const inetD = ddayInfo(g.inetEnd);
  if (inetCur > 0) {
    if (inetD && inetD.diff <= DIAG.windowDays) {
      const save = inetCur * DIAG.inetRate;
      items.push({ key: 'inet', title: '인터넷·TV 약정 만료 후 재약정·요금제 하향', annual: save * 12, dday: inetD,
        action: (inetD.diff < 0 ? '약정이 이미 끝났습니다.' : '약정 만료 ' + inetD.diff + '일 전입니다.') + ' 만료일 전후로 해지·재약정·요금제 하향 견적을 비교하면 월 약 ' + won(save) + ' 절감이 기대됩니다.' });
    } else if (!inetD) {
      notes.push('인터넷·TV 약정 만료일을 넣으면 D-day와 절약 가능액을 계산해 드립니다.');
    } else {
      notes.push('인터넷·TV 약정은 D-' + inetD.diff + '로 아직 기간이 남아 있어 절약액을 0으로 두었습니다. 만료 3개월 전부터 비교를 시작하세요.');
    }
  }

  // 3) 렌탈 → 약정 만료 D-90 이내(또는 만료됨)일 때만 절약액 반영
  const rentCur = manToWon(g.rentCost);
  const rentD = ddayInfo(g.rentEnd);
  if (rentCur > 0) {
    if (rentD && rentD.diff <= DIAG.windowDays) {
      const save = rentCur * DIAG.rentRate;
      items.push({ key: 'rent', title: '렌탈 약정 만료 후 재계약·해지', annual: save * 12, dday: rentD,
        action: (rentD.diff < 0 ? '약정이 이미 끝났습니다.' : '약정 만료 ' + rentD.diff + '일 전입니다.') + ' 위약금이 없다면 만료 뒤 해지·재계약·자가관리로 바꿔 월 약 ' + won(save) + ' 절감이 기대됩니다.' });
    } else if (!rentD) {
      notes.push('렌탈 약정 만료일을 넣으면 D-day와 절약 가능액을 계산해 드립니다.');
    } else {
      notes.push('렌탈 약정은 D-' + rentD.diff + '로 아직 기간이 남아 있어 절약액을 0으로 두었습니다.');
    }
  }

  // 4) 구독
  const subCur = manToWon(g.subCost);
  if (subCur > 0) {
    const save = subCur * DIAG.subRate;
    items.push({ key: 'sub', title: 'OTT·구독료 정리', annual: save * 12,
      action: '안 보는 구독을 해지하고 보고 싶은 작품이 모였을 때 한 달만 다시 구독하는 순환 구독으로 바꾸면 월 약 ' + won(save) + ' 절감이 기대됩니다.' });
  }

  // 5) (선택) 보험료 비율
  const insCur = manToWon(g.insCost), incCur = manToWon(g.income);
  let insRatio = null;
  if (insCur > 0 && incCur > 0) {
    insRatio = insCur / incCur;
    if (insRatio > DIAG.insRatio) {
      const save = (insCur - incCur * DIAG.insRatio) * DIAG.insRate;
      items.push({ key: 'ins', title: '보험료 비율 점검', annual: save * 12,
        action: '보험료가 월 소득의 ' + (insRatio * 100).toFixed(1) + '%로 권장 기준(10% 안쪽)을 넘습니다. 겹친 특약만 줄여도 월 약 ' + won(save) + ' 절감이 기대됩니다. 실손처럼 다시 가입하기 어려운 보장은 해지 전에 꼭 확인하세요.' });
    }
  }

  // 약정 만료가 가까우면 가산점을 줘 우선순위를 앞당긴다(30일 안 +10만, 90일 안 +5만)
  const scored = items.map(it => Object.assign({}, it, {
    score: it.annual + (it.dday && it.dday.diff <= 30 ? 100000 : (it.dday && it.dday.diff <= DIAG.windowDays ? 50000 : 0))
  })).sort((a, b) => b.score - a.score);
  const totalAnnual = items.reduce((a, it) => a + it.annual, 0);
  return { items, top: scored.slice(0, 3), totalAnnual, notes, inetD, rentD, insRatio };
}

function diagShareText() {
  const c = diagCalc();
  const lines = ['💰 10초 절약 진단 결과 (추정)'];
  if (c.totalAnnual > 0) {
    lines.push('· 1년에 약 ' + man(c.totalAnnual) + ' (월 약 ' + won(c.totalAnnual / 12) + ') 아낄 수 있어 보여요');
    c.top.forEach((it, i) => lines.push('· ' + (i + 1) + '순위 ' + it.title + ' — 연 약 ' + man(it.annual) + (it.dday ? ' (' + ddayShort(it.dday) + ')' : '')));
  } else {
    lines.push('· 통신비·인터넷·렌탈·구독료를 넣으면 10초 만에 절약액이 나와요');
  }
  const badges = [];
  if (c.inetD) badges.push('인터넷·TV 약정 ' + ddayShort(c.inetD));
  if (c.rentD) badges.push('렌탈 약정 ' + ddayShort(c.rentD));
  if (badges.length) lines.push('· ' + badges.join(' · '));
  lines.push('10초 만에 우리 집 고정비 진단해 보기 → ' + APP_SHARE_URL);
  lines.push('※ 추정 금액이며 실제 요금·지원금은 상담·가입 시 확정됩니다.');
  return lines.join('\n');
}

/* GA4 이벤트(개인정보 없음): 진단 결과 확인·제휴 버튼 클릭만 집계한다 */
function track(name, params) {
  try { if (typeof gtag === 'function') gtag('event', name, params || {}); } catch (e) { /* 무시 */ }
}
document.addEventListener('click', e => {
  const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
  if (!a) return;
  const href = a.getAttribute('href') || '';
  const sec = a.closest('section');
  const placement = sec && sec.id ? sec.id : 'other';
  if (href.indexOf('https://link.coupang.com') === 0) {
    track('affiliate_click', { affiliate: 'coupang', placement: placement });
  } else if (href.indexOf('http') === 0) {
    track('outbound_click', { placement: placement, link_domain: (href.split('/')[2] || '') });
  }
});
function diagBand(annual) {
  return annual >= 2000000 ? '200만+' : annual >= 1000000 ? '100~200만' : annual >= 500000 ? '50~100만' : '50만 미만';
}

function updateDiag() {
  const res = $('#diagResult');
  if (!res) return;
  const c = diagCalc(), g = S.diag || {};
  if (c.totalAnnual > 0) {
    try {
      if (!sessionStorage.getItem('living50-diag-viewed')) {
        sessionStorage.setItem('living50-diag-viewed', '1');
        track('diag_result_view', { annual_band: diagBand(c.totalAnnual) });
      }
    } catch (e) { /* 무시 */ }
  }
  let html = '';
  if (c.totalAnnual > 0) {
    html += '<div>연간 약 <b class="big">' + man(c.totalAnnual) + '</b> 절약 가능 <span class="small nowrap">(추정)</span></div>'
      + '<div class="small">월 약 <b>' + won(c.totalAnnual / 12) + '</b> · 아래 항목을 모두 바꿨을 때 기준입니다.</div>';
  } else if (Number(g.phoneCost) > 0 || Number(g.inetCost) > 0 || Number(g.rentCost) > 0 || Number(g.subCost) > 0 || Number(g.insCost) > 0) {
    html += '<div>' + (c.notes.length ? '한 가지만 더 채우면 절약액이 나옵니다. 아래 안내를 확인해 보세요.' : '지금 입력값으로는 큰 절약 여지가 보이지 않습니다. 약정 만료일을 넣거나 다른 항목도 채워 보세요.') + '</div>';
  } else {
    html += '<div>휴대폰 요금·인터넷 요금·구독료 중 하나만 넣어도 10초 만에 결과가 나옵니다.</div>';
  }
  if (c.insRatio !== null) {
    html += '<div class="small">보험료는 월 소득의 <b>' + (c.insRatio * 100).toFixed(1) + '%</b>'
      + (c.insRatio <= DIAG.insRatio ? ' — 권장 기준(10% 안쪽) 안에 있습니다.' : ' — 권장 기준(10% 안쪽)을 넘습니다.') + '</div>';
  }
  if (c.notes.length) {
    html += '<ul class="diag-notes small muted">' + c.notes.map(n => '<li>' + n + '</li>').join('') + '</ul>';
  }
  html += '<div class="small est-note">※ 추정 금액이며 실제 요금·지원금은 상담·가입 시 확정됩니다.</div>';
  res.innerHTML = html;

  $('#diagDday').innerHTML = ddayBadge(c.inetD, '📡 인터넷·TV 약정') + ddayBadge(c.rentD, '💧 렌탈 약정');

  const top = $('#diagTop');
  if (c.top.length) {
    top.innerHTML = '<h3>우선 바꿀 순서 TOP ' + c.top.length + '</h3>'
      + '<div class="small muted">절약액이 큰 순서대로 보여 드리며, 약정 만료가 30일 안이면 순서를 앞당깁니다.</div>' + c.top.map((it, i) => {
      let badge = '';
      if (it.dday) {
        const cls = it.dday.diff <= 0 ? 'over' : (it.dday.diff <= 30 ? 'soon' : 'near');
        badge = '<span class="dday ' + cls + '">' + ddayShort(it.dday) + '</span>';
      }
      return '<div class="top-item"><div class="top-head"><span class="rank">' + (i + 1) + '</span><b>' + it.title + '</b>' + badge + '</div>'
        + '<div class="top-save">연 약 <b>' + man(it.annual) + '</b> <span class="small muted">(월 약 ' + won(it.annual / 12) + ')</span></div>'
        + '<div class="small muted">' + it.action + '</div></div>';
    }).join('');
  } else {
    top.innerHTML = '';
  }
}

function bindDiag() {
  const grid = document.getElementById('diagLinesGrid');
  if (grid) {
    grid.querySelectorAll('.choice').forEach(btn => {
      btn.onclick = () => {
        S.diag.lines = parseInt(btn.dataset.v, 10);
        grid.querySelectorAll('.choice').forEach(b => b.classList.toggle('selected', b === btn));
        save(); updateDiag();
      };
    });
  }
  document.querySelectorAll('[data-diag]').forEach(el => {
    el.oninput = el.onchange = () => {
      const k = el.dataset.diag;
      S.diag[k] = el.type === 'number' ? num(el.value) : el.value;
      save(); updateDiag();
    };
  });
  const copyBtn = document.getElementById('diagCopy');
  if (copyBtn) {
    copyBtn.onclick = async () => {
      const ok = await copyPlainText(diagShareText());
      track('diag_share_copy', {});
      toast(ok ? '결과 요약이 복사됐어요. 카카오톡에 붙여넣어 보세요' : '복사하지 못했어요. 화면의 결과를 길게 눌러 복사해 주세요.');
    };
  }
}

const DEFAULTS = {
  people: 2, telecom: 0, unlimited: 'yes', internetTv: 'yes',
  insurance: 0, income: 0,
  housing: 0, car: 0, other: 0,
  pensionSaving: 0, irp: 0,
  subs: {}, subsUnused: false,
  insChecks: {}, penChecks: {}, govChecks: {},
  // 10초 절약 진단(통신·인터넷·렌탈·구독) 전용 입력값 — 기존 고정비 진단과 따로 계산한다
  diag: { lines: 0, phoneCost: 0, inetCost: 0, inetEnd: '', rentCost: 0, rentEnd: '', subCost: 0, insCost: 0, income: 0 }
};
// DEFAULTS의 중첩 객체(subs·insChecks·penChecks·govChecks)를 매번 새로 복사해 공유를 막는다
const cloneDefaults = () => JSON.parse(JSON.stringify(DEFAULTS));
let S = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw);
      const s = Object.assign(cloneDefaults(), p);
      s.diag = Object.assign(cloneDefaults().diag, p.diag || {});
      return s;
    }
  } catch (e) { /* 무시 */ }
  return cloneDefaults();
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 무시 */ }
}
const num = v => { const n = parseFloat(v); return isNaN(n) || n < 0 ? 0 : n; };
// 입력칸은 만 원 단위, 내부 계산은 원 단위
const manToWon = v => num(v) * 10000;

function subTotal() {
  return SUBS.reduce((a, s) => a + (S.subs[s.id] ? s.price : 0), 0);
}
function fixedTotal() {
  return manToWon(S.telecom) + manToWon(S.insurance) + manToWon(S.housing)
    + manToWon(S.car) + manToWon(S.other) + subTotal();
}
function telecomSaving() {
  const perPerson = S.unlimited === 'yes' ? 26000 : 15000; // 알뜰폰 무제한형·일반형 추정 요금
  const keep = S.internetTv === 'yes' ? 40000 : 0; // 인터넷·TV는 유지한다고 가정
  const after = S.people * perPerson + keep;
  return Math.max(0, manToWon(S.telecom) - after);
}
function insuranceSaving() {
  const ins = manToWon(S.insurance), inc = manToWon(S.income);
  if (!inc || ins <= inc * 0.10) return 0;
  return (ins - inc * 0.10) * 0.3; // 소득 10% 초과분의 일부만 줄인다고 보수적으로 추정
}
function subSaving() {
  return S.subsUnused ? subTotal() * 0.5 : 0;
}
function totalSaving() {
  return telecomSaving() + insuranceSaving() + subSaving();
}

function choiceGrid(id, options, current) {
  return '<div class="choice-grid" id="' + id + '">' + options.map(o =>
    '<button type="button" class="choice' + (String(o.v) === String(current) ? ' selected' : '')
    + '" data-v="' + o.v + '">' + o.label + '</button>').join('') + '</div>';
}
function moneyField(id, label, value, hint) {
  return '<label class="field">' + label
    + '<span class="money"><input type="number" inputmode="decimal" min="0" step="1" id="' + id
    + '" value="' + (value || '') + '" placeholder="0"><span class="unit">만 원</span></span>'
    + (hint ? '<span class="small muted">' + hint + '</span>' : '') + '</label>';
}
function checkList(id, items, state) {
  return '<div class="check-list" id="' + id + '">' + items.map((t, i) =>
    '<label class="check"><input type="checkbox" data-i="' + i + '"'
    + (state[i] ? ' checked' : '') + '><span>' + t + '</span></label>').join('') + '</div>';
}

function render() {
  $('#todayLabel').textContent = new Date().toLocaleDateString('ko-KR',
    { month: 'long', day: 'numeric', weekday: 'long' });
  $('#app').innerHTML = `
  <section class="card" id="home">
    <h1>우리 집 고정비, 어디서 새고 있을까요?</h1>
    <p class="muted">계좌 연동 없이 고지서 숫자 몇 개만 넣으면 됩니다. 아래 항목을 채울수록 진단이 정확해집니다.</p>
    <div class="summary">
      <div class="stat"><div class="num" id="homeMonthly">0원</div><div class="label">월 고정비 합계</div></div>
      <div class="stat"><div class="num" id="homeYearly">0원</div><div class="label">1년이면</div></div>
      <div class="stat highlight"><div class="num" id="homeSaving">0원</div><div class="label">월 절약 가능 추정액</div></div>
    </div>
    <div class="result" id="homePeer"></div>
    <a class="diag-jump" href="#diag">⏱️ 가족 통신·인터넷·렌탈·구독 10초 절약 진단 바로 가기 →</a>
    <button type="button" class="share-result" id="shareResult">📤 결과 공유하기</button>
    <p class="small muted">고정비는 한 번 줄이면 매달 계속 줄어듭니다. 커피값을 아끼는 것보다 통신 요금제를 한 단계 낮추는 편이 효과가 큽니다.</p>
  </section>

  ${diagHtml()}

  <section class="card" id="sec-telecom">
    <h2>📱 가족 통신비 진단</h2>
    <div class="field">가족 몇 명이 휴대폰을 쓰나요?
      ${choiceGrid('peopleGrid', [1,2,3,4,5].map(n => ({ v: n, label: n + '명' + (n === 5 ? ' 이상' : '') })), S.people)}
    </div>
    ${moneyField('telecom', '지금 가족 전체 월 통신비는 얼마인가요?', S.telecom, '휴대폰 요금 전체를 만 원 단위로 적어 주세요. 예: 30만 원이면 30')}
    <div class="field">데이터 무제한 요금제를 쓰나요?
      ${choiceGrid('unlimitedGrid', [{ v: 'yes', label: '네, 무제한' }, { v: 'no', label: '아니요' }], S.unlimited)}
    </div>
    <div class="field">인터넷·TV 요금도 통신비에 포함돼 있나요?
      ${choiceGrid('internetGrid', [{ v: 'yes', label: '네, 포함' }, { v: 'no', label: '아니요' }], S.internetTv)}
    </div>
    <div class="result" id="telecomResult"></div>
    <p class="small muted">알뜰폰 무제한형은 1인당 월 약 2.5만~2.7만 원, 일반형은 약 1.5만 원 수준으로 추정했습니다. 실제 요금과 약정·위약금은 가입 전에 꼭 확인하세요.</p>
    <a class="link-btn" href="https://www.moyoplan.com" target="_blank" rel="noopener noreferrer">
      <span class="tag">일반 비교 사이트</span><br><b>모요에서 알뜰폰 요금제 비교하기</b>
      <div class="small muted">제휴(수수료) 링크가 아닌 일반 비교 사이트입니다. 가입해도 수수료가 발생하지 않습니다.</div></a>
    <a class="link-btn" href="https://www.mvnohub.kr" target="_blank" rel="noopener noreferrer">
      <span class="tag official">공식</span><br><b>알뜰폰허브에서 요금제 비교하기</b>
      <div class="small muted">한국정보통신진흥협회가 운영하는 공식 비교 창구입니다.</div></a>
    <a class="link-btn" href="#shop">
      <span class="tag">절약 아이템</span><br><b>💡 자급제폰·절전 아이템 보기</b>
      <div class="small muted">통신비·전기요금을 낮춰 주는 실전 아이템을 모아 두었습니다.</div></a>
  </section>

  <section class="card" id="sec-insurance">
    <h2>🛡️ 보험 점검</h2>
    ${moneyField('insurance', '가족 전체 월 보험료는 얼마인가요?', S.insurance)}
    ${moneyField('income', '월 소득은 대략 얼마인가요? (선택)', S.income, '소득 대비 보험료 비율을 계산하는 데만 쓰입니다.')}
    <div class="result" id="insuranceResult"></div>
    <h3>중복·과다 체크리스트</h3>
    <p class="muted">해당하는 항목을 눌러 보세요. 하나라도 해당하면 보험 증권을 꺼내 확인할 가치가 있습니다.</p>
    ${checkList('insChecks', INS_CHECKS, S.insChecks)}
    <div class="notice">실손보험처럼 나이가 들면 다시 가입하기 어려운 보장은 해지 전에 꼭 한 번 더 확인하세요. 통째로 해지하기보다 겹친 특약만 줄이는 방법이 먼저입니다.</div>
  </section>

  <section class="card" id="pension">
    <h2>🧾 연금·세금 체크</h2>
    ${moneyField('pensionSaving', '올해 연금저축에 넣은 금액은?', S.pensionSaving, '연 단위, 만 원으로 적어 주세요. 예: 600만 원이면 600')}
    ${moneyField('irp', '올해 IRP(퇴직연금)에 넣은 금액은?', S.irp)}
    <div class="result" id="pensionResult"></div>
    <h3>연말정산 체크리스트</h3>
    ${checkList('penChecks', PEN_CHECKS, S.penChecks)}
    <p class="small muted">연금저축은 연 600만 원, IRP와 합쳐 연 900만 원까지 세액공제 대상입니다. 공제율은 소득에 따라 16.5% 또는 13.2%(지방소득세 포함)이며, 최대 약 148.5만 원까지 돌려받을 수 있습니다. 중도 해지 시 불이익이 있으니 납입 전에 조건을 확인하세요.</p>
  </section>

  <section class="card" id="gov">
    <h2>🏛️ 정부지원금 체크</h2>
    <p class="muted">받을 수 있는데 놓치는 지원이 많습니다. 확인한 항목은 눌러서 표시해 두세요.</p>
    <div class="check-list" id="govChecks">
      ${GOV_ITEMS.map(g => `
      <div>
        <label class="check"><input type="checkbox" data-id="${g.id}"${S.govChecks[g.id] ? ' checked' : ''}>
          <span><b>${g.name}</b><br><span class="small muted">${g.desc}</span></span></label>
        <a class="link-btn" href="${g.url}" target="_blank" rel="noopener noreferrer">
          <span class="tag official">공식 사이트</span><br><b>${g.site} 열기</b></a>
      </div>`).join('')}
    </div>
    <div class="result" id="govResult"></div>
  </section>

  <section class="card" id="subs">
    <h2>📺 구독료 점검</h2>
    <p class="muted">지금 내고 있는 구독을 모두 눌러 주세요. 금액은 대표 요금 기준 추정입니다.</p>
    <div class="check-list" id="subChecks">
      ${SUBS.map(s => '<label class="check"><input type="checkbox" data-id="' + s.id + '"'
        + (S.subs[s.id] ? ' checked' : '') + '><span>' + s.name + '</span>'
        + '<span class="price">월 ' + won(s.price) + '</span></label>').join('')}
    </div>
    <label class="check"><input type="checkbox" id="subsUnused"${S.subsUnused ? ' checked' : ''}>
      <span>한 달에 두 번도 안 여는 구독이 있다</span></label>
    <div class="result" id="subsResult"></div>
    <p class="small muted">안 보는 OTT는 해지하고, 보고 싶은 작품이 모였을 때 한 달만 다시 구독하는 순환 구독이 효과적입니다.</p>
  </section>

  ${shopHtml()}

  <section class="card" id="etc">
    <h2>🏠 나머지 고정비</h2>
    ${moneyField('housing', '월 주거비 (관리비·월세·대출이자)', S.housing)}
    ${moneyField('car', '월 차량비 (할부·보험·주유 등)', S.car)}
    ${moneyField('other', '그 밖의 월 고정비', S.other)}
    <div class="result" id="etcResult"></div>
    <p class="muted">입력하신 숫자는 이 기기에만 저장되어 다음에 열어도 그대로 보입니다.</p>
    <button type="button" class="danger" id="resetBtn">입력값 모두 지우기</button>
  </section>`;
  bind();
  update();
}

function update() {
  const monthly = fixedTotal();
  const saving = totalSaving();
  $('#homeMonthly').textContent = won(monthly);
  $('#homeYearly').textContent = won(monthly * 12);
  $('#homeSaving').textContent = saving > 0 ? '월 ' + won(saving) : '진단해 보세요';

  const telecom = manToWon(S.telecom);
  let peer = '중년 가구는 월평균 약 ' + man(PEER.spend) + '을 쓰고, 정보통신비는 월 약 '
    + man(PEER.telecom) + '으로 전 연령대 중 가장 높습니다.';
  if (telecom > 0) {
    peer += telecom > PEER.telecom
      ? '<br>우리 집 통신비는 또래 평균보다 월 <b class="big">' + won(telecom - PEER.telecom) + '</b> 많습니다.'
      : '<br>우리 집 통신비는 또래 평균 이하입니다. 잘 관리하고 계세요.';
  }
  if (saving > 0) {
    peer += '<br>지금 진단으로는 월 <b class="big">' + won(saving) + '</b>, 1년이면 <b class="big">'
      + won(saving * 12) + '</b>까지 줄일 여지가 있어 보입니다. (추정치)';
  }
  $('#homePeer').innerHTML = peer;

  const tSave = telecomSaving();
  $('#telecomResult').innerHTML = telecom <= 0
    ? '현재 통신비를 넣으면 알뜰폰으로 바꿀 때 얼마를 아낄 수 있는지 계산해 드립니다.'
    : tSave > 0
      ? '알뜰폰으로 바꾸면 월 약 <b class="big">' + won(tSave) + '</b>, 1년이면 약 <b class="big">'
        + won(tSave * 12) + '</b> 절약이 추정됩니다.'
        + (S.internetTv === 'yes' ? '<br><span class="small muted">인터넷·TV 요금 월 4만 원은 그대로 낸다고 보고 계산했습니다.</span>' : '')
      : '지금 통신비는 알뜰폰 추정 요금과 비슷하거나 더 쌉니다. 요금제만 한 단계 낮춰도 되는지 확인해 보세요.';

  const ins = manToWon(S.insurance), inc = manToWon(S.income);
  let insHtml;
  if (ins <= 0) insHtml = '월 보험료를 넣으면 소득 대비 비율을 알려 드립니다. 흔히 보장성 보험료는 월 소득의 10% 안쪽을 권합니다.';
  else if (inc <= 0) insHtml = '월 보험료는 <b class="big">' + won(ins) + '</b>, 1년이면 ' + won(ins * 12)
    + '입니다. 월 소득을 넣으면 비율까지 계산해 드립니다.';
  else {
    const ratio = ins / inc * 100;
    insHtml = '보험료가 월 소득의 <b class="big">' + ratio.toFixed(1) + '%</b>입니다. '
      + (ratio <= 10 ? '권장 기준(10% 안쪽) 안에 있습니다.'
        : ratio <= 15 ? '권장 기준보다 조금 높습니다. 겹친 특약이 없는지 아래 체크리스트로 확인해 보세요.'
        : '권장 기준보다 많이 높습니다. 중복 보장부터 점검해 보세요. 줄일 여지는 월 약 '
          + won(insuranceSaving()) + '으로 추정했습니다.');
  }
  $('#insuranceResult').innerHTML = insHtml;

  const pen = manToWon(S.pensionSaving), irp = manToWon(S.irp);
  const credited = Math.min(pen, 6000000) + Math.min(irp, Math.max(0, 9000000 - Math.min(pen, 6000000)));
  const remain = Math.max(0, 9000000 - credited);
  $('#pensionResult').innerHTML = (pen + irp) <= 0
    ? '연금저축과 IRP를 합쳐 연 900만 원까지 세액공제를 받을 수 있습니다. 올해 넣은 금액을 적어 보세요.'
    : '세액공제 대상 납입액은 <b class="big">' + won(credited) + '</b>입니다. '
      + (remain > 0
        ? '한도까지 <b class="big">' + won(remain) + '</b> 더 넣을 수 있고, 추가로 넣으면 최대 약 '
          + won(remain * 0.165) + '까지 세금을 더 돌려받을 수 있습니다. (소득 조건에 따라 다름)'
        : '올해 한도를 모두 채우셨습니다. 최대 약 148.5만 원까지 돌려받을 수 있습니다.');

  const govDone = GOV_ITEMS.filter(g => S.govChecks[g.id]).length;
  $('#govResult').innerHTML = '지원금 ' + GOV_ITEMS.length + '개 중 <b class="big">' + govDone
    + '개</b>를 확인하셨습니다.'
    + (govDone < GOV_ITEMS.length ? ' 나머지도 공식 사이트에서 대상인지 확인해 보세요.' : ' 모두 확인하셨습니다. 잘 챙기고 계세요.');

  const st = subTotal();
  $('#subsResult').innerHTML = st <= 0
    ? '구독 중인 서비스를 눌러 주세요.'
    : '구독료 합계는 월 <b class="big">' + won(st) + '</b>, 1년이면 ' + won(st * 12) + '입니다.'
      + (S.subsUnused ? '<br>안 보는 구독을 정리하면 월 약 <b class="big">' + won(subSaving()) + '</b> 절약이 추정됩니다.' : '');

  $('#etcResult').innerHTML = '월 고정비 합계는 <b class="big">' + won(monthly) + '</b>, 1년이면 '
    + won(monthly * 12) + '입니다.';

  updateDiag();
}

function bindChoice(id, key, parse) {
  const box = document.getElementById(id);
  box.querySelectorAll('.choice').forEach(btn => {
    btn.onclick = () => {
      S[key] = parse ? parse(btn.dataset.v) : btn.dataset.v;
      box.querySelectorAll('.choice').forEach(b => b.classList.toggle('selected', b === btn));
      save(); update();
    };
  });
}
function bindMoney(id) {
  // 섹션 앵커가 아니라 입력칸을 정확히 잡는다(중복 id로 섹션을 잡던 버그 방지)
  const input = document.querySelector('input#' + id);
  if (!input) return;
  input.oninput = () => { S[id] = num(input.value); save(); update(); };
}
function bindChecks(id, key) {
  document.getElementById(id).querySelectorAll('input[type=checkbox]').forEach(cb => {
    cb.onchange = () => { S[key][cb.dataset.i] = cb.checked; save(); update(); };
  });
}
function bind() {
  bindChoice('peopleGrid', 'people', v => parseInt(v, 10));
  bindChoice('unlimitedGrid', 'unlimited');
  bindChoice('internetGrid', 'internetTv');
  ['telecom', 'insurance', 'income', 'housing', 'car', 'other', 'pensionSaving', 'irp'].forEach(bindMoney);
  bindChecks('insChecks', 'insChecks');
  bindChecks('penChecks', 'penChecks');
  document.getElementById('govChecks').querySelectorAll('input[type=checkbox]').forEach(cb => {
    cb.onchange = () => { S.govChecks[cb.dataset.id] = cb.checked; save(); update(); };
  });
  document.getElementById('subChecks').querySelectorAll('input[type=checkbox]').forEach(cb => {
    cb.onchange = () => { S.subs[cb.dataset.id] = cb.checked; save(); update(); };
  });
  document.getElementById('subsUnused').onchange = e => {
    S.subsUnused = e.target.checked; save(); update();
  };
  document.getElementById('shareResult').onclick = () =>
    shareAppOrCopy({ title: APP_SHARE_TITLE, text: resultShareText(), url: APP_SHARE_URL });
  bindDiag();
  document.getElementById('resetBtn').onclick = () => {
    if (confirm('입력하신 숫자와 체크를 모두 지울까요?')) {
      S = cloneDefaults();
      save(); render();
    }
  };
}

render();
const appShareBtn = $('#appShare');
if (appShareBtn) appShareBtn.onclick = () => shareAppOrCopy({ title: APP_SHARE_TITLE, text: APP_SHARE_TEXT, url: APP_SHARE_URL });
