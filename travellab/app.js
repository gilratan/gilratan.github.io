'use strict';
/* ==================================================================
   TravelLab v2 — 20-language travel guide & booking planner
   ================================================================== */
const $ = s => document.querySelector(s);
const main = $('#main');
const LS_LANG = 'tl2-lang', LS_TRIPS = 'tl2-trips';
const TOTAL_STEPS = 6;
const BUDGET_PRESETS = [800000, 1200000, 1800000];

let lang = 'ko';
let page = 'home';
let step = 0;
let cfg = null;
let current = null;
let saved = [];
let toastTimer = null;
let shareModalUrl = '';

/* ---------- i18n ---------- */
function L(){ return I18N[lang] || I18N.en; }
function t(key, params){
  let s = (L()[key] !== undefined ? L()[key] : (I18N.en[key] !== undefined ? I18N.en[key] : key));
  if (params) for (const k in params) s = s.split('{' + k + '}').join(String(params[k]));
  return s;
}
function esc(x){ return String(x == null ? '' : x).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
function curInfo(){ return LANGS.find(l => l.code === lang) || LANGS[0]; }
function rate(){ return RATES[curInfo().cur] || 1; }
function fmtKRW(krw){ const c = curInfo(); try { return new Intl.NumberFormat(c.intl, {style:'currency', currency:c.cur, maximumFractionDigits:0}).format(Math.round(Number(krw||0) * (RATES[c.cur]||1))); } catch(e){ return Math.round(krw) + ' ' + c.cur; } }
function toKRW(v){ return Math.round(Number(v) / rate()); }
function fmtDate(iso, opts){ if(!iso) return t('dateUnknown'); try { return new Intl.DateTimeFormat(curInfo().intl, opts || {year:'numeric', month:'short', day:'numeric'}).format(parseISO(iso)); } catch(e){ return iso; } }

/* ---------- dates ---------- */
function pad(n){ return String(n).padStart(2, '0'); }
function isoDate(d){ return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()); }
function todayISO(){ return isoDate(new Date()); }
function parseISO(s){ return new Date(s + 'T12:00:00'); }
function addDaysISO(s, n){ const d = parseISO(s); d.setDate(d.getDate() + n); return isoDate(d); }
function diffDays(a, b){ return Math.round((parseISO(b) - parseISO(a)) / 86400000); }

/* ---------- storage ---------- */
function read(key, def){ try { const v = JSON.parse(localStorage.getItem(key)); return v === null ? def : v; } catch(e){ return def; } }
function write(key, val){ try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch(e){ return false; } }

/* ---------- destinations ---------- */
function isCustom(k){ return typeof k === 'string' && k.indexOf('c:') === 0; }
function destOf(key){
  if (isCustom(key)){
    const nm = key.slice(2);
    return {id:key, custom:true, flag:'🧭', emoji:'🧭', country:'', countryName:'', name:nm, tag:t('customTag'),
      spots:t('customSpots').split('|'), flight:600000, hotel:180000, daily:110000,
      cityId:null, trip:'', sky:'', klook:nm, en:nm};
  }
  const b = DEST_BASE.find(x => x.id === key) || DEST_BASE[0];
  const dl = (DESTL[lang] && DESTL[lang][b.id]) || DESTL.en[b.id];
  const sp = SPOTS[b.id] || {default:[]};
  const countryName = ((DESTL[lang] && DESTL[lang]._c && DESTL[lang]._c[b.country]) || ((DESTL.en._c||{})[b.country]) || b.country);
  return Object.assign({}, b, {name:dl.n, tag:dl.t, countryName, emoji:(window.DEST_EMOJI && DEST_EMOJI[b.country]) || '🌍', spots: sp[lang] || sp.default});
}
function gradFor(id){
  const palettes = [['#0f6b64','#8ec7a4'],['#1c5a72','#e0b37f'],['#2b6a56','#d6c58b'],['#4a5f7a','#d9b28c'],['#5b4b7a','#e3b4a3'],['#2e6e7e','#a9d0c4'],['#7a4a3a','#e2b07c'],['#3c5b4a','#c5d7a4']];
  let h = 0; for (let i=0;i<id.length;i++) h = (h*31 + id.charCodeAt(i)) >>> 0;
  return palettes[h % palettes.length];
}

/* ---------- origins ---------- */
function defaultOrigin(){ const c = curInfo(); return ORIGINS.find(o => o.code === c.defOrigin) || ORIGINS[0]; }
function originLabel(c){ const o = ORIGINS.find(x => x.code === c.origin.code); return c.origin.code + ' · ' + (o ? o.name : c.origin.name); }
function originInfo(c){
  const o = ORIGINS.find(x => x.code === c.origin.code);
  if (o) return {code:o.code, name:o.name, sky:o.sky, trip:o.trip, flag:o.flag};
  const code = (c.origin.code || '').toLowerCase();
  return {code:(c.origin.code||''), name:c.origin.name, sky:code, trip:code, flag:'✈️'};
}
function resolveOrigin(input){
  const q = String(input||'').trim();
  if (!q) return null;
  const code = q.slice(0,3).toUpperCase();
  let o = ORIGINS.find(x => x.code === code);
  if (!o){
    const ql = q.toLowerCase();
    o = ORIGINS.find(x => x.name.toLowerCase() === ql || x.al.some(a => a.toLowerCase() === ql))
     || ORIGINS.find(x => x.name.toLowerCase().indexOf(ql) !== -1 || x.al.some(a => a.toLowerCase().indexOf(ql) !== -1 || ql.indexOf(a.toLowerCase()) !== -1));
  }
  if (o) return {code:o.code, name:o.name};
  const letters = q.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0,3);
  if (!letters) return null;
  return {code:letters, name:q};
}

/* ---------- default config ---------- */
function defaultCfg(){
  const o = defaultOrigin();
  return {dests:['danang'], origin:{code:o.code, name:o.name}, people:2, rooms:1, nights:4, date:'', stay:4,
    purpose:'relax', outSlot:'morning', outAirline:'', backSlot:'evening', backAirline:'', pace:'mid', interests:[], budget:1200000};
}

/* ---------- deep-link builders ---------- */
function effectiveDates(c){
  const n = Math.max(c.nights, c.dests.length, 1);
  if (c.date) return {start:c.date, end:addDaysISO(c.date, n), fallback:false};
  const d = new Date(); d.setDate(d.getDate() + 30);
  const s = isoDate(d);
  return {start:s, end:addDaysISO(s, n), fallback:true};
}
function tripAffix(){ return '&Allianceid=' + TRIP_AFF.Allianceid + '&SID=' + TRIP_AFF.SID + '&trip_sub1=&trip_sub3=' + TRIP_AFF.trip_sub3; }
function tripHome(){ return 'https://' + curInfo().tripHost + '/?' + tripAffix().slice(1); }
function tripFlightLink(c){
  const ci = curInfo(), o = originInfo(c), d0 = destOf(c.dests[0]), pr = effectiveDates(c);
  return 'https://' + ci.tripHost + '/flights/showfarefirst?dcity=' + encodeURIComponent(o.trip || o.code.toLowerCase()) +
    '&acity=' + encodeURIComponent(d0.trip || '') + '&ddate=' + pr.start + '&rdate=' + pr.end +
    '&triptype=rt&class=y&quantity=' + c.people + '&locale=' + ci.intl + '&curr=' + ci.cur + tripAffix();
}
function tripHotelLink(c, destKey){
  const ci = curInfo(), d = destOf(destKey || c.dests[0]), pr = effectiveDates(c);
  const base = 'https://' + ci.tripHost + '/hotels/list?';
  const q = d.cityId ? ('city=' + d.cityId + '&') : ('searchWord=' + encodeURIComponent(d.en || d.name) + '&');
  return base + q + 'checkin=' + pr.start + '&checkout=' + pr.end + '&adult=' + c.people + '&crn=' + c.rooms +
    '&curr=' + ci.cur + '&locale=' + ci.intl + tripAffix();
}
function klookLink(targetUrl){
  return 'https://affiliate.klook.com/redirect?aid=' + KLOOK_AFF.aid + '&aff_adid=' + KLOOK_AFF.aff_adid + '&k_site=' + encodeURIComponent(targetUrl);
}
function klookSearch(query){
  const ci = curInfo();
  return klookLink('https://www.klook.com/' + ci.klook + '/search/result/?query=' + encodeURIComponent(query));
}
/* Klook destination pages (verified city slugs): https://www.klook.com/destination/c28-tokyo/ */
function klookCityLink(destKey){
  const d = destOf(destKey);
  if (d && d.kslug) return klookLink('https://www.klook.com/destination/' + d.kslug + '/');
  return klookHome();
}
function klookHome(){ return klookLink('https://www.klook.com/' + curInfo().klook + '/'); }
function skyLink(c, destKey){
  const ci = curInfo(), o = originInfo(c), d = destOf(destKey || c.dests[0]), pr = effectiveDates(c);
  return 'https://www.skyscanner.net/transport/flights/' + (o.sky || o.code.toLowerCase()) + '/' + (d.sky || '') + '/' +
    pr.start.replace(/-/g,'').slice(2) + '/' + pr.end.replace(/-/g,'').slice(2) + '/?adults=' + c.people +
    '&cabinclass=economy&currency=' + ci.cur + '&locale=' + ci.intl;
}
function bookingLink(c, destKey){
  const ci = curInfo(), d = destOf(destKey || c.dests[0]), pr = effectiveDates(c);
  return 'https://www.booking.com/searchresults.html?ss=' + encodeURIComponent(d.en || d.name) + '&checkin=' + pr.start +
    '&checkout=' + pr.end + '&group_adults=' + c.people + '&no_rooms=' + c.rooms + '&selected_currency=' + ci.cur + '&lang=' + ci.booking;
}
function myrealtripLink(c){
  const d = destOf(c.dests[0]);
  return 'https://www.myrealtrip.com/search?query=' + encodeURIComponent(d.name);
}

/* ---------- plan generation ---------- */
function splitNights(total, k){ const base = Math.floor(total / k), rem = total % k; return Array.from({length:k}, (_, i) => base + (i < rem ? 1 : 0)); }
function stayFactor(s){ return s === 3 ? 0.75 : s === 5 ? 1.6 : 1; }
function purposeLabel(p){
  const m = {relax:'pRelax', sight:'pSight', food:'pFood', family:'pFamily', parents:'pParents', active:'pActive', business:'pBusiness', shopping:'pShopping'};
  return t(m[p] || 'pSight');
}
function stayLabel(s){ return t(s === 3 ? 'stay3' : s === 5 ? 'stay5' : 'stay4'); }
function paceLabel(p){ return t(p === 'slow' ? 'paceSlow' : p === 'fast' ? 'paceFast' : 'paceMid'); }
function interestLabel(k){ const m = {beach:'iBeach', nature:'iNature', culture:'iCulture', shopping:'iShopping', spa:'iSpa', night:'iNight'}; return t(m[k] || k); }
function slotLabel(s){ const m = {dawn:'slotDawn', morning:'slotMorning', afternoon:'slotAfternoon', evening:'slotEvening', night:'slotNight'}; return t(m[s] || 'slotMorning'); }

function makePlan(c){
  const K = c.dests.length;
  const nights = Math.max(c.nights, K);
  const alloc = splitNights(nights, K);
  const ds = c.dests.map(destOf);
  const days = [];
  let idx = 0;
  function dLabel(i){
    if (!c.date) return '';
    const d = parseISO(c.date); d.setDate(d.getDate() + i);
    try { return new Intl.DateTimeFormat(curInfo().intl, {month:'numeric', day:'numeric'}).format(d); } catch(e){ return ''; }
  }
  function spot(j, n){ const arr = ds[j].spots && ds[j].spots.length ? ds[j].spots : ['']; return arr[((n % arr.length) + arr.length) % arr.length]; }
  function pushDay(destIdx, o){ days.push(Object.assign({destIdx, dateLabel:dLabel(idx), walk:t('walkLight'), move:t('moveLocal'), rain:t('rainText')}, o)); idx++; }

  function exploreItems(s1, s2){
    return [[t('tMorning'), t('actSpot', {spot:s1})], [t('tLunch'), t('actLunch')], [t('tAfternoon'), t('actCafe', {spot:s2})], [t('tEvening'), t('actDinner')]];
  }
  function arrivalDay(j){
    const s0 = spot(j, 0), sl = c.outSlot || 'morning';
    if (sl === 'dawn') return {title:t('dArriveMorning'), items:[[t('tMorning'), t('actArriveMorning')], [t('tLunch'), t('actLunch')], [t('tAfternoon'), t('actCafe', {spot:s0})], [t('tEvening'), t('actDinner')]], walk:t('walkLight'), move:t('moveLocal')};
    if (sl === 'morning') return {title:t('dArriveAfternoon'), items:[[t('tLunch'), t('actLunch')], [t('tAfternoon'), t('actSpot', {spot:s0})], [t('tEvening'), t('actDinner')]], walk:t('walkMid'), move:t('moveLocal')};
    if (sl === 'afternoon') return {title:t('dArriveEvening'), items:[[t('tEvening'), t('actArriveEvening')], [t('tNight'), t('actDinner')]], walk:t('walkLight'), move:t('moveLocal')};
    if (sl === 'evening') return {title:t('dArriveNight'), items:[[t('tNight'), t('actArriveNight')]], walk:t('walkLight'), move:t('moveLocal')};
    return {title:t('dArriveLate'), items:[[t('tNight'), t('actArriveLate')]], walk:t('walkLight'), move:t('moveLocal')};
  }
  function transferDay(fromJ, toJ){
    return {title:t('dTransfer', {from:ds[fromJ].name, to:ds[toJ].name}),
      items:[[t('tMorning'), t('actTransfer1', {from:ds[fromJ].name, to:ds[toJ].name})], [t('tLunch'), t('actTransfer2', {to:ds[toJ].name})], [t('tAfternoon'), t('actTransfer3', {spot:spot(toJ, 0)})], [t('tEvening'), t('actTransfer4')]],
      walk:t('walkMid'), move:t('moveTransfer'), transferNote:t('transferNote', {from:ds[fromJ].name, to:ds[toJ].name})};
  }
  function fullDay(j, ctr){
    const s1 = spot(j, ctr), s2 = spot(j, ctr + 1);
    const pur = c.purpose;
    let title, items;
    if (pur === 'relax'){
      if (ctr % 2 === 1){ title = t('dExplore', {spot:s1}); items = exploreItems(s1, s2); }
      else { title = t('dLeisure'); items = [[t('tMorning'), t('actLeisure1')], [t('tAfternoon'), t('actLeisure2')], [t('tEvening'), t('actDinner')]]; }
    } else if (pur === 'sight'){ title = t('dExplore', {spot:s1}); items = exploreItems(s1, s2); }
    else if (pur === 'food'){ title = t('dFood'); items = [[t('tMorning'), t('actFood1')], [t('tLunch'), t('actLunch')], [t('tAfternoon'), t('actFood2')], [t('tEvening'), t('actDinner')]]; }
    else if (pur === 'family'){ title = t('dFamily'); items = [[t('tMorning'), t('actFamily1', {spot:s1})], [t('tLunch'), t('actLunch')], [t('tAfternoon'), t('actFamily2')], [t('tEvening'), t('actDinner')]]; }
    else if (pur === 'parents'){ title = t('dParents'); items = [[t('tMorning'), t('actParents1', {spot:s1})], [t('tLunch'), t('actLunch')], [t('tAfternoon'), t('actParents2')], [t('tEvening'), t('actDinner')]]; }
    else if (pur === 'active'){ title = t('dActive', {spot:s1}); items = [[t('tMorning'), t('actActive1', {spot:s1})], [t('tLunch'), t('actLunch')], [t('tAfternoon'), t('actActive2')], [t('tEvening'), t('actDinner')]]; }
    else if (pur === 'business'){ title = t('dBusiness'); items = [[t('tMorning'), t('actBusiness1')], [t('tLunch'), t('actLunch')], [t('tAfternoon'), t('actBusiness2')], [t('tEvening'), t('actDinner')]]; }
    else { title = t('dShopping'); items = [[t('tMorning'), t('actShopping1', {spot:s1})], [t('tLunch'), t('actLunch')], [t('tAfternoon'), t('actShopping2')], [t('tEvening'), t('actDinner')]]; }
    if (c.interests.indexOf('night') !== -1) items[items.length - 1] = [t('tNight'), t('actNightView')];
    if (c.interests.indexOf('spa') !== -1 && pur !== 'relax' && ctr === 0 && items.length > 2) items[2] = [t('tAfternoon'), t('actLeisure2')];
    const walk = c.pace === 'slow' ? t('walkLight') : c.pace === 'fast' ? t('walkHeavy') : t('walkMid');
    const move = c.pace === 'slow' ? t('moveLocal') : t('moveNormal');
    return {title, items, walk, move};
  }
  function departureDay(j){
    const bs = c.backSlot || 'evening', s0 = spot(j, 0);
    if (bs === 'dawn') return {title:t('dDepartDawn'), items:[[t('tDawn'), t('actDepartDawn1')], [t('tMorning'), t('actDepartDawn2')]], walk:t('walkLight'), move:t('moveLocal')};
    if (bs === 'morning') return {title:t('dDepartMorning'), items:[[t('tMorning'), t('actDepartMorning1')], [t('tMorning'), t('actDepartMorning2')]], walk:t('walkLight'), move:t('moveLocal')};
    if (bs === 'afternoon') return {title:t('dDepartAfternoon', {spot:s0}), items:[[t('tMorning'), t('actDepartAfternoon1', {spot:s0})], [t('tAfternoon'), t('actDepartAirport')]], walk:t('walkLight'), move:t('moveLocal')};
    if (bs === 'evening') return {title:t('dDepartEvening'), items:[[t('tMorning'), t('actDepartEvening1', {spot:s0})], [t('tEvening'), t('actDepartEvening2')]], walk:t('walkLight'), move:t('moveLocal')};
    return {title:t('dDepartNight'), items:[[t('tMorning'), t('actDepartNight1')], [t('tNight'), t('actDepartNight2')]], walk:t('walkLight'), move:t('moveLocal')};
  }

  let fullCtr = 0;
  for (let j = 0; j < K; j++){
    for (let d = 0; d < alloc[j]; d++){
      if (j === 0 && d === 0){ pushDay(j, arrivalDay(j)); continue; }
      if (j > 0 && d === 0){ pushDay(j, transferDay(j - 1, j)); continue; }
      pushDay(j, fullDay(j, fullCtr++));
    }
  }
  pushDay(K - 1, departureDay(K - 1));

  const sf = stayFactor(c.stay);
  const totalDays = nights + 1;
  let weighted = 0; ds.forEach((d, i) => { weighted += d.daily * alloc[i]; });
  const avgDaily = weighted / Math.max(1, nights);
  const flight = Math.max.apply(null, ds.map(d => d.flight)) * c.people;
  const intercity = (K - 1) * 180000 * c.people;
  const hotel = ds.reduce((a, d, i) => a + Math.round(d.hotel * sf * alloc[i] * c.rooms), 0);
  const food = Math.round(avgDaily * 0.5 * totalDays * c.people);
  const transport = Math.round(avgDaily * 0.2 * totalDays * c.people) + intercity;
  const tour = Math.round(avgDaily * 0.3 * Math.max(1, totalDays - 2) * c.people * (c.pace === 'fast' ? 1.3 : c.pace === 'slow' ? 0.7 : 1));
  const other = Math.round(30000 * c.people + 15000 * totalDays);
  const cost = {flight, hotel, food, transport, tour, other};
  const perDest = ds.map((d, i) => ({
    key:c.dests[i], nights:alloc[i], flightPer:d.flight, hotelPer:Math.round(d.hotel * sf), daily:d.daily,
    total: (i === 0 ? d.flight * c.people : 180000 * c.people) + Math.round(d.hotel * sf * alloc[i] * c.rooms) + d.daily * (alloc[i] + (i === K - 1 ? 1 : 0)) * c.people
  }));
  return {id: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7), cfg: JSON.parse(JSON.stringify(c)), days, cost, perDest, checks:[], created:new Date().toISOString()};
}
function planTotal(p){ return Object.values(p.cost).reduce((a, b) => a + Number(b || 0), 0); }

/* ---------- chrome ---------- */
function renderChrome(){
  const ci = curInfo();
  document.documentElement.lang = lang;
  document.documentElement.dir = ci.dir;
  document.title = 'TravelLab | ' + t('heroBadge');
  $('#brandSub').textContent = t('brandSub');
  document.querySelectorAll('#bottomNav b').forEach(b => {
    const m = {home:'navHome', dest:'navDest', plan:'navPlan', trips:'navTrips'};
    b.textContent = t(m[b.dataset.nav] || 'navHome');
  });
  const sel = $('#langSel');
  sel.setAttribute('aria-label', t('langAria'));
  sel.innerHTML = LANGS.map(l => '<option value="' + l.code + '">' + l.flag + ' ' + esc(l.name) + ' · ' + l.cur + '</option>').join('');
  sel.value = lang;
  $('#foot').innerHTML = '<div class="footline"><b>TravelLab</b> · ' + esc(t('foot1')) + '</div><div>' + esc(t('foot2')) + '</div><div>' + esc(t('foot3')) + '</div>';
}

/* ---------- shared html fragments ---------- */
function destCard(key, selected, attr){
  const d = destOf(key), g = gradFor(d.id);
  const selector = attr || 'data-toggle-dest';
  return '<button type="button" class="dest-card ' + (selected ? 'selected' : '') + '" ' + selector + '="' + esc(key) + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' +
    '<div class="dest-art" style="background:linear-gradient(135deg,' + g[0] + ',' + g[1] + ')"><span>' + d.emoji + '</span></div>' +
    '<div class="dest-info"><div class="country">' + esc(d.countryName || t('customTag')) + '</div><h3>' + esc(d.name) + '</h3><div class="muted small">' + esc(d.tag) + '</div></div></button>';
}
function demoBox(txt){ return '<div class="demo"><b>ⓘ</b> ' + esc(txt) + '</div>'; }
function toast(msg){ const el = $('#toast'); el.textContent = msg; el.className = 'toast-active'; clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.className = ''; el.textContent = ''; }, 3800); }

/* ---------- pages ---------- */
function homePage(){
  const featured = ['danang','tokyo','bangkok','bali','paris','fukuoka'];
  const partners = [
    {icon:'✈️', label:t('partnerFlights'), url:tripHome(), brand:'Trip.com'},
    {icon:'🏨', label:t('partnerHotels'), url:tripHome(), brand:'Trip.com'},
    {icon:'🎟️', label:t('partnerTours'), url:klookHome(), brand:'Klook'},
    {icon:'🚐', label:t('partnerTransport'), url:klookHome(), brand:'Klook'}
  ];
  return '<section class="hero"><div class="hero-content">' +
    '<div class="eyebrow">' + esc(t('heroBadge')) + '</div>' +
    '<h1>' + esc(t('heroTitle')).replace(/\n/g, '<br>') + '</h1>' +
    '<p>' + esc(t('heroSub')) + '</p>' +
    '<div class="hero-actions"><button type="button" class="primary" data-action="start">' + esc(t('heroCta')) + '</button>' +
    '<button type="button" class="hero-link" data-go="dest">' + esc(t('heroCta2')) + ' →</button></div></div></section>' +
    '<section class="section"><div class="section-title"><div><h2>' + esc(t('featuredTitle')) + '</h2><p class="muted small">' + esc(t('featuredSub')) + '</p></div>' +
    '<button type="button" class="linkbtn" data-go="dest">' + esc(t('viewAll')) + '</button></div>' +
    '<div class="dest-grid">' + featured.map(k => destCard(k, false, 'data-open-dest')).join('') + '</div></section>' +
    '<section class="section"><div class="quick">' +
    '<button type="button" data-go="plan"><b>' + esc(t('quickPlanT')) + '</b><span>' + esc(t('quickPlanD')) + '</span></button>' +
    '<button type="button" data-go="saved"><b>' + esc(t('quickTripsT')) + '</b><span>' + esc(t('quickTripsD')) + '</span></button>' +
    '</div></section>' +
    '<section class="section card partner-band"><div class="section-title"><div><h2>' + esc(t('partnerTitle')) + '</h2><p class="muted small">' + esc(t('partnerSub')) + '</p></div></div>' +
    '<div class="book-grid">' + partners.map(p =>
      '<a class="book-card partner" href="' + esc(p.url) + '" target="_blank" rel="sponsored noopener noreferrer"><span class="book-icon">' + p.icon + '</span><div><b>' + p.brand + '</b><span>' + esc(p.label) + '</span></div><em class="badge partner">' + esc(t('badgePartner')) + '</em></a>'
    ).join('') + '</div>' +
    '<p class="muted small" style="margin-top:12px">' + esc(t('partnerNote')) + '</p></section>' +
    demoBox(t('demoNote'));
}

function destinationsPage(){
  const all = DEST_BASE.map(d => destCard(d.id, cfg.dests.indexOf(d.id) !== -1, 'data-open-dest')).join('');
  return '<div class="section-title"><div><h1>' + esc(t('destTitle')) + '</h1><p class="muted">' + esc(t('destSub')) + '</p></div></div>' +
    '<div class="card add-custom"><h3>' + esc(t('customTitle')) + '</h3><div class="inline-form">' +
    '<input id="customDestInput" type="text" maxlength="40" placeholder="' + esc(t('customPh')) + '" aria-label="' + esc(t('customPh')) + '">' +
    '<button type="button" class="primary" data-action="addCustomFromPage">' + esc(t('addCustom')) + '</button></div></div>' +
    '<div class="dest-grid">' + all + '</div>' + demoBox(t('demoNote'));
}

function wizardStepTitles(){ return [t('step1'), t('step2'), t('step3'), t('step4'), t('step5'), t('step6')]; }

function selectedDestList(){
  if (!cfg.dests.length) return '';
  return '<ol class="sel-dests">' + cfg.dests.map((k, i) => {
    const d = destOf(k);
    return '<li><span class="sel-name">' + d.emoji + ' <b>' + esc(d.name) + '</b>' + (d.custom ? ' <em class="tag">' + esc(t('customTag')) + '</em>' : '') + '</span>' +
      '<span class="sel-tools">' +
      '<button type="button" data-dest-up="' + i + '" aria-label="' + esc(t('moveUp')) + '" ' + (i === 0 ? 'disabled' : '') + '>↑</button>' +
      '<button type="button" data-dest-down="' + i + '" aria-label="' + esc(t('moveDown')) + '" ' + (i === cfg.dests.length - 1 ? 'disabled' : '') + '>↓</button>' +
      '<button type="button" data-dest-remove="' + i + '" aria-label="' + esc(t('remove')) + '" ' + (cfg.dests.length === 1 ? 'disabled' : '') + '>✕</button>' +
      '</span></li>';
  }).join('') + '</ol>';
}

function optionsHtml(items, activeValue, dataAttr, multi){
  const attr = dataAttr.toLowerCase();
  return '<div class="choices ' + (multi ? 'multi' : '') + '">' + items.map(it => {
    const active = multi ? (cfg[dataAttr + 's'] || []).indexOf(it.v) !== -1 : cfg[dataAttr] === it.v;
    return '<button type="button" class="choice ' + (active ? 'active' : '') + '" data-' + attr + '="' + esc(it.v) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
      '<span>' + (it.icon ? '<i class="ci">' + it.icon + '</i>' : '') + esc(it.label) + '</span><span class="mark">' + (active ? '✓' : '○') + '</span></button>';
  }).join('') + '</div>';
}

function airlineSelect(id, value){
  const known = AIRLINES.indexOf(value) !== -1;
  const selVal = known ? value : (value ? '__custom' : '');
  const opts = '<option value="">' + esc(t('airlineAny')) + '</option>' + AIRLINES.map(a => '<option value="' + esc(a) + '" ' + (selVal === a ? 'selected' : '') + '>' + esc(a) + '</option>').join('') +
    '<option value="__custom" ' + (selVal === '__custom' ? 'selected' : '') + '>' + esc(t('airlineCustom')) + '</option>';
  const cid = id.replace(/Sel$/, '') + 'Custom';
  return '<select id="' + id + '" aria-label="' + esc(t('airline')) + '">' + opts + '</select>' +
    '<input id="' + cid + '" type="text" maxlength="40" placeholder="' + esc(t('airlineCustomPh')) + '" value="' + esc(known ? '' : (value || '')) + '" aria-label="' + esc(t('airlineCustom')) + '" class="custom-input ' + (selVal === '__custom' ? '' : 'hidden') + '">';
}

function wizardPage(){
  const titles = wizardStepTitles();
  let body = '';
  if (step === 0){
    const originVal = cfg.originRaw !== undefined ? cfg.originRaw : originLabel(cfg);
    body = '<label class="field"><span>' + esc(t('originLabel')) + '</span>' +
      '<input id="originInput" list="originList" autocomplete="off" value="' + esc(originVal) + '" placeholder="' + esc(t('originPh')) + '">' +
      '<datalist id="originList">' + ORIGINS.map(o => '<option value="' + esc(o.code + ' · ' + o.name) + '">' + o.flag + '</option>').join('') + '</datalist></label>' +
      '<p class="muted small">' + esc(t('destHint')) + '</p>' +
      '<h3 class="h3">' + esc(t('reviewDest')) + '</h3>' + selectedDestList() +
      '<button type="button" class="secondary add-dest-btn" data-action="openAddDest">' + esc(t('addDest')) + '</button>' +
      '<div class="section-title" style="margin-top:22px"><h3 class="h3">' + esc(t('popularDest')) + '</h3></div>' +
      '<div class="dest-grid">' + DEST_BASE.map(d => destCard(d.id, cfg.dests.indexOf(d.id) !== -1)).join('') + '</div>';
  } else if (step === 1){
    const endVal = cfg.date ? addDaysISO(cfg.date, cfg.nights) : '';
    const nightsOpts = Array.from({length:21}, (_, i) => i + 1).map(n => '<option value="' + n + '" ' + (cfg.nights === n ? 'selected' : '') + '>' + esc(t('nightsFmt', {n:n, d:n+1})) + '</option>').join('');
    body = '<div class="field-row"><label class="field"><span>' + esc(t('startDate')) + '</span><input id="startDate" type="date" min="' + todayISO() + '" value="' + esc(cfg.date) + '"></label>' +
      '<label class="field"><span>' + esc(t('endDate')) + '</span><input id="endDate" type="date" min="' + todayISO() + '" value="' + esc(endVal) + '"></label></div>' +
      '<label class="field"><span>' + esc(t('nightsLabel')) + '</span><select id="nightsSel">' + nightsOpts + '</select></label>' +
      '<div class="field-row"><label class="field"><span>' + esc(t('peopleLabel')) + '</span><input id="people" type="number" inputmode="numeric" min="1" max="20" value="' + cfg.people + '"></label>' +
      '<label class="field"><span>' + esc(t('roomsLabel')) + '</span><input id="rooms" type="number" inputmode="numeric" min="1" max="' + cfg.people + '" value="' + cfg.rooms + '"></label></div>';
  } else if (step === 2){
    const purposes = [
      {v:'relax', icon:'🏖️', key:'pRelax'}, {v:'sight', icon:'📸', key:'pSight'}, {v:'food', icon:'🍜', key:'pFood'}, {v:'family', icon:'👨‍👩‍👧', key:'pFamily'},
      {v:'parents', icon:'💛', key:'pParents'}, {v:'active', icon:'⛳', key:'pActive'}, {v:'business', icon:'💼', key:'pBusiness'}, {v:'shopping', icon:'🛍️', key:'pShopping'}
    ].map(p => ({v:p.v, label:t(p.key), icon:p.icon}));
    const budgetNow = Math.round(cfg.budget * rate());
    body = '<h3 class="h3">' + esc(t('purposeLabel')) + '</h3>' + optionsHtml(purposes, cfg.purpose, 'purpose') +
      '<div class="field"><span>' + esc(t('budgetLabel', {cur:curInfo().cur})) + '</span>' +
      '<div class="budget-presets">' + BUDGET_PRESETS.map((b, i) => '<button type="button" class="chipbtn ' + (Math.abs(cfg.budget - b) < 1000 ? 'active' : '') + '" data-budget="' + b + '"><small>' + esc(t('budgetPreset' + (i+1))) + '</small><b>' + esc(fmtKRW(b)) + '</b></button>').join('') + '</div>' +
      '<input id="budgetInput" type="number" inputmode="numeric" min="0" step="1" value="' + budgetNow + '" aria-label="' + esc(t('budgetLabel', {cur:curInfo().cur})) + '"></div>' +
      '<label class="field"><span>' + esc(t('stayLabel')) + '</span><select id="staySel">' +
      [3,4,5].map(s => '<option value="' + s + '" ' + (cfg.stay === s ? 'selected' : '') + '>' + esc(stayLabel(s)) + '</option>').join('') + '</select></label>';
  } else if (step === 3){
    const slots = ['dawn','morning','afternoon','evening','night'].map(v => ({v, label:t('slot' + v.charAt(0).toUpperCase() + v.slice(1))}));
    body = '<div class="card flight-card"><h3>🛫 ' + esc(t('flightOut')) + '</h3><h4>' + esc(t('timeSlot')) + '</h4>' + optionsHtml(slots, cfg.outSlot, 'outSlot') +
      '<label class="field"><span>' + esc(t('airline')) + '</span>' + airlineSelect('outAirlineSel', cfg.outAirline) + '</label></div>' +
      '<div class="card flight-card"><h3>🛬 ' + esc(t('flightBack')) + '</h3><h4>' + esc(t('timeSlot')) + '</h4>' + optionsHtml(slots, cfg.backSlot, 'backSlot') +
      '<label class="field"><span>' + esc(t('airline')) + '</span>' + airlineSelect('backAirlineSel', cfg.backAirline) + '</label></div>' +
      '<p class="muted small">' + esc(t('flightHint')) + '</p>';
  } else if (step === 4){
    const paces = [{v:'slow', label:t('paceSlow'), icon:'🐢'}, {v:'mid', label:t('paceMid'), icon:'🚶'}, {v:'fast', label:t('paceFast'), icon:'🏃'}];
    const ints = [{v:'beach', label:t('iBeach'), icon:'🏖️'}, {v:'nature', label:t('iNature'), icon:'🌿'}, {v:'culture', label:t('iCulture'), icon:'🏛️'}, {v:'shopping', label:t('iShopping'), icon:'🛍️'}, {v:'spa', label:t('iSpa'), icon:'💆'}, {v:'night', label:t('iNight'), icon:'🌃'}];
    body = '<h3 class="h3">' + esc(t('paceLabel')) + '</h3>' + optionsHtml(paces, cfg.pace, 'pace') +
      '<h3 class="h3" style="margin-top:22px">' + esc(t('interestLabel')) + '</h3>' + optionsHtml(ints, null, 'interest', true);
  } else {
    const o = originInfo(cfg);
    const end = cfg.date ? addDaysISO(cfg.date, cfg.nights) : '';
    const when = cfg.date ? t('dateRange', {a:fmtDate(cfg.date), b:fmtDate(end)}) : t('dateUnknown');
    const airLine = (slot, air) => t('flightLine', {dir:'', time:slotLabel(slot), airline:air || t('airlineAny')}).replace(/^: /, '');
    body = '<div class="card summary"><h2>' + esc(cfg.dests.map(k => destOf(k).name).join(' · ')) + '</h2>' +
      '<div class="sumrow"><b>' + esc(t('reviewWhen')) + '</b><span>' + esc(when) + ' · ' + esc(t('nightsFmt', {n:cfg.nights, d:cfg.nights+1})) + '</span></div>' +
      '<div class="sumrow"><b>' + esc(t('reviewPeople')) + '</b><span>' + cfg.people + ' · ' + esc(t('roomsChip', {n:cfg.rooms})) + ' · ' + esc(originLabel(cfg)) + '</span></div>' +
      '<div class="sumrow"><b>' + esc(t('reviewPurpose')) + '</b><span>' + esc(purposeLabel(cfg.purpose)) + ' · ' + esc(paceLabel(cfg.pace)) + (cfg.interests.length ? ' · ' + cfg.interests.map(interestLabel).join(', ') : '') + '</span></div>' +
      '<div class="sumrow"><b>' + esc(t('reviewBudget')) + '</b><span>' + esc(fmtKRW(cfg.budget)) + ' · ' + esc(stayLabel(cfg.stay)) + '</span></div>' +
      '<div class="sumrow"><b>' + esc(t('flightOut')) + '</b><span>' + esc(slotLabel(cfg.outSlot)) + ' · ' + esc(cfg.outAirline || t('airlineAny')) + '</span></div>' +
      '<div class="sumrow"><b>' + esc(t('flightBack')) + '</b><span>' + esc(slotLabel(cfg.backSlot)) + ' · ' + esc(cfg.backAirline || t('airlineAny')) + '</span></div>' +
      '</div>' + demoBox(t('demoNote'));
  }
  return '<section class="wizard"><div class="muted small">' + esc(t('stepOf', {n:step+1, total:TOTAL_STEPS})) + '</div>' +
    '<div class="progress" aria-label="progress">' + titles.map((_, i) => '<span class="' + (i <= step ? 'done' : '') + '"></span>').join('') + '</div>' +
    '<h1>' + esc(titles[step]) + '</h1><div class="section">' + body + '</div>' +
    '<div class="controls ' + (step === 0 ? 'single' : '') + '">' +
    (step > 0 ? '<button type="button" class="secondary" data-action="prev">' + esc(t('butPrev')) + '</button>' : '') +
    '<button type="button" class="primary" data-action="' + (step === TOTAL_STEPS - 1 ? 'generate' : 'next') + '">' + esc(step === TOTAL_STEPS - 1 ? t('butGenerate') : t('butNext')) + '</button></div></section>';
}

/* ---------- result page ---------- */
function costSummaryHtml(){
  const total = planTotal(current);
  const target = current.cfg.budget * current.cfg.people;
  const diff = Math.abs(target - total);
  const diffTxt = total <= target ? t('budgetUnder', {amount:fmtKRW(diff)}) : t('budgetOver', {amount:fmtKRW(diff)});
  return '<span class="small">' + esc(t('budgetTotal')) + '</span><strong>' + esc(fmtKRW(total)) + '</strong>' +
    '<span>' + esc(t('budgetPerPerson')) + ' ' + esc(fmtKRW(total / current.cfg.people)) + '</span>' +
    '<span class="small ' + (total <= target ? 'ok' : 'over') + '">' + esc(diffTxt) + '</span>';
}

function bookingCard(o){
  return '<a class="book-card ' + (o.partner ? 'partner' : 'general') + '" href="' + esc(o.url) + '" target="_blank" rel="' + (o.partner ? 'sponsored ' : '') + 'noopener noreferrer">' +
    '<span class="book-icon">' + o.icon + '</span><div class="book-body"><b>' + esc(o.brand) + ' <small>' + esc(o.cat) + '</small></b>' +
    '<span>' + esc(o.sub || '') + '</span><span class="badge ' + (o.partner ? 'partner' : 'general') + '">' + esc(o.partner ? t('badgePartner') : t('badgeGeneral')) + (o.kr ? ' · ' + esc(t('badgeKorea')) : '') + '</span></div><span class="go">↗</span></a>';
}

function bookingHtml(){
  const c = cfg, ko = lang === 'ko';
  const d0 = destOf(c.dests[0]);
  const pr = effectiveDates(c);
  const tripHotel = tripHotelLink(c, c.dests[0]);
  const partners = [
    {icon:'✈️', brand:'Trip.com', cat:t('catFlights'), sub:t('openLink'), url:tripFlightLink(c), partner:true},
    {icon:'🏨', brand:'Trip.com', cat:t('catHotels'), sub:d0.name + ' · ' + t('openLink'), url:tripHotel, partner:true},
    {icon:'🎟️', brand:'Klook', cat:t('catTours'), sub:d0.klook + ' · ' + t('openLink'), url:klookCityLink(c.dests[0]), partner:true},
    {icon:'🚐', brand:'Klook', cat:t('catTransport'), sub:d0.klook + ' · ' + t('openLink'), url:klookCityLink(c.dests[0]), partner:true},
    {icon:'🛏️', brand:'Agoda', cat:t('catHotels'), sub:t('openLink'), url:AGODA_AFF, partner:true},
    {icon:'📶', brand:ko ? '유심사 USIMSA' : 'USIMSA', cat:t('catEsim'), sub:'eSIM · ' + t('openLink'), url:USIMSA_AFF, partner:true}
  ];
  const compare = [
    {icon:'✈️', brand:'Skyscanner', cat:t('catFlights'), sub:d0.name + ' · ' + t('openLink'), url:skyLink(c, c.dests[0]), partner:false},
    {icon:'🛏️', brand:'Booking.com', cat:t('catHotels'), sub:d0.name + ' · ' + t('openLink'), url:bookingLink(c, c.dests[0]), partner:false}
  ];
  if (ko) compare.push({icon:'🧭', brand:'MyRealTrip', cat:t('provMyRealTrip'), sub:t('openLink'), url:myrealtripLink(c), partner:false});

  let coupang = '';
  if (ko){
    coupang = '<div class="card coupang-card"><h3>🛍️ ' + esc(t('provCoupang')) + ' <span class="badge partner">' + esc(t('badgePartner')) + ' · ' + esc(t('badgeKorea')) + '</span></h3>' +
      '<div class="cp-links">' + COUPANG.map(it => '<a href="' + esc(it.url) + '" target="_blank" rel="sponsored noopener noreferrer">' + esc(t(it.key)) + ' ↗</a>').join('') + '</div></div>';
  }
  const insurance = '<button type="button" class="book-card disabled" data-action="insurance" disabled><span class="book-icon">🛡️</span><div class="book-body"><b>' + esc(t('insuranceTitle')) + '</b><span class="badge soon">' + esc(t('insuranceSoon')) + '</span></div></button>';

  return '<section class="section" id="booking"><div class="section-title"><div><h2>' + esc(t('bookingTitle')) + '</h2><p class="muted small">' + esc(t('bookingSub')) + '</p></div></div>' +
    (pr.fallback ? '<p class="muted small warnline">📅 ' + esc(t('bookingNoDate')) + '</p>' : '') +
    '<h3 class="group-title"><span class="dot partner"></span>' + esc(t('partnerGroup')) + '</h3>' +
    '<div class="book-grid">' + partners.map(bookingCard).join('') + '</div>' +
    coupang +
    '<h3 class="group-title"><span class="dot general"></span>' + esc(t('compareGroup')) + '</h3>' +
    '<div class="book-grid">' + compare.map(bookingCard).join('') + insurance + '</div>' +
    '<div class="note-box"><p>' + esc(t('partnerNote')) + '</p><p>' + esc(t('generalNote')) + '</p><p>' + esc(t('noBookingNote')) + '</p></div>' +
    '</section>';
}

function destGuideHtml(){
  return '<section class="section"><h2>' + esc(t('destGuideTitle')) + '</h2>' +
    current.perDest.map((pd, i) => {
      const d = destOf(pd.key);
      return '<article class="card dest-guide"><div class="dest-guide-head"><span class="dest-emoji">' + d.emoji + '</span><div>' +
        '<div class="country">' + esc((d.countryName || '') + (d.custom ? '' : '')) + '</div><h3>' + esc(d.name) + '</h3><p class="muted">' + esc(d.tag) + '</p></div>' +
        '<span class="tag">' + esc(t('nightsFmt', {n:pd.nights, d:pd.nights+1})) + '</span></div>' +
        '<h4>' + esc(t('destGuideSpots')) + '</h4><ul class="spots">' + d.spots.map(s => '<li>' + esc(s) + '</li>').join('') + '</ul>' +
        '<h4>' + esc(t('destGuideCost')) + '</h4><div class="dest-cost">' +
        '<span>' + esc(t('destAir')) + ' <b>' + esc(fmtKRW(pd.flightPer)) + '</b></span>' +
        '<span>' + esc(t('destHotelN')) + ' <b>' + esc(fmtKRW(pd.hotelPer)) + '</b></span>' +
        '<span>' + esc(t('destDailyN')) + ' <b>' + esc(fmtKRW(pd.daily)) + '</b></span>' +
        '<span class="est">' + esc(t('destEstTotal')) + ' <b>' + esc(fmtKRW(pd.total)) + '</b></span></div>' +
        '<div class="dest-cta">' +
        '<a class="mini-link partner" href="' + esc(tripHotelLink(cfg, pd.key)) + '" target="_blank" rel="sponsored noopener noreferrer">🏨 ' + esc(t('destHotelBtn')) + ' ↗</a>' +
        '<a class="mini-link partner" href="' + esc(klookCityLink(pd.key)) + '" target="_blank" rel="sponsored noopener noreferrer">🎟️ ' + esc(t('destTourBtn')) + ' ↗</a>' +
        '</div></article>';
    }).join('') + '</section>';
}

function resultPage(){
  if (!current) return '<div class="card empty"><h2>' + esc(t('savedEmptyT')) + '</h2><button type="button" class="primary" onclick="void 0" data-action="start">' + esc(t('butStart')) + '</button></div>';
  const c = cfg, p = current;
  const names = c.dests.map(k => destOf(k).name).join(' · ');
  const end = c.date ? addDaysISO(c.date, c.nights) : '';
  const dateTxt = c.date ? t('dateRange', {a:fmtDate(c.date), b:fmtDate(end)}) : t('dateUnknown');
  const chips = [purposeLabel(c.purpose), paceLabel(c.pace), stayLabel(c.stay), t('roomsChip', {n:c.rooms})]
    .concat(c.interests.map(interestLabel))
    .concat([c.outSlot ? t('flightOut') + ' ' + slotLabel(c.outSlot) : '', c.backSlot ? t('flightBack') + ' ' + slotLabel(c.backSlot) : '']);
  const labels = {flight:'costFlight', hotel:'costHotel', food:'costFood', transport:'costTransport', tour:'costTour', other:'costOther'};
  return '<div class="result-hero"><div class="eyebrow">' + esc(t('resultEyebrow')) + '</div>' +
    '<h1>' + esc(names) + ' ' + esc(t('nightsFmt', {n:c.nights, d:c.nights+1})) + '</h1>' +
    '<p class="muted">' + esc(t('resultMeta', {date:dateTxt, origin:originLabel(c), people:c.people})) + '</p>' +
    '<div class="chips">' + chips.filter(Boolean).map(x => '<span>' + esc(x) + '</span>').join('') + '</div></div>' +
    '<div class="actions result-actions">' +
    '<button type="button" class="primary" data-action="save">♡ ' + esc(t('butSave')) + '</button>' +
    '<button type="button" class="secondary" data-action="share">🔗 ' + esc(t('butShare')) + '</button>' +
    '<button type="button" class="secondary" data-action="download">⬇ ' + esc(t('butDownload')) + '</button>' +
    '<button type="button" class="secondary" data-action="edit">✎ ' + esc(t('butEdit')) + '</button></div>' +
    demoBox(t('demoNote')) +
    '<section class="section"><h2>' + esc(t('itineraryTitle')) + '</h2>' +
    p.days.map((day, i) => '<article class="card day"><div class="dayhead"><div><div class="muted small">' + esc(t('dayFmt', {n:i+1})) + (day.dateLabel ? ' · ' + esc(day.dateLabel) : '') + '</div><h3>' + esc(day.title) + '</h3></div>' +
      '<span class="day-num">' + esc(t('dayFmt', {n:i+1})) + '</span></div>' +
      '<div class="timeline">' + day.items.map(it => '<div><span class="muted small">' + esc(it[0]) + '</span><b>' + esc(it[1]) + '</b></div>').join('') + '</div>' +
      '<p class="small muted daymeta">' + esc(t('walkLabel', {walk:day.walk})) + ' · ' + esc(t('moveLabel', {move:day.move})) + '</p>' +
      (day.transferNote ? '<p class="small muted">🚌 ' + esc(day.transferNote) + '</p>' : '') +
      '<div class="rain">☂ ' + esc(day.rain) + '</div></article>').join('') + '</section>' +
    destGuideHtml() +
    '<section class="section"><h2>' + esc(t('budgetTitle')) + '</h2><div class="card">' +
    '<p class="muted small">' + esc(t('budgetNote')) + '</p>' +
    '<div class="budget-grid">' + Object.keys(labels).map(k => '<label><span>' + esc(t(labels[k])) + '</span><input type="number" min="0" step="1" inputmode="numeric" data-cost="' + k + '" value="' + Math.round(p.cost[k] * rate()) + '"></label>').join('') + '</div>' +
    '<div class="total" id="total">' + costSummaryHtml() + '</div></div></section>' +
    bookingHtml() +
    '<section class="section"><h2>' + esc(t('checklistTitle')) + '</h2><div class="card"><div class="checklist">' +
    Array.from({length:8}, (_, i) => '<label><input type="checkbox" data-check="' + i + '" ' + (p.checks.indexOf(i) !== -1 ? 'checked' : '') + '><span>' + esc(t('chk' + (i+1))) + '</span></label>').join('') +
    '</div></div></section>' +
    '<section class="section card package-card"><h2>' + esc(t('packageTitle')) + '</h2><p class="muted">' + esc(t('packageSub')) + '</p>' +
    '<div class="actions"><button type="button" class="primary" data-action="save">♡ ' + esc(t('butSave')) + '</button>' +
    '<button type="button" class="secondary" data-action="share">🔗 ' + esc(t('butShare')) + '</button></div></section>';
}

function savedPage(){
  const list = saved.length ? saved.map(p => {
    const names = p.cfg.dests.map(k => destOf(k).name).join(' · ');
    const dateTxt = p.cfg.date ? fmtDate(p.cfg.date) : t('dateUnknown');
    const total = p.cost ? Object.values(p.cost).reduce((a, b) => a + Number(b || 0), 0) : 0;
    return '<article class="card saved-card"><span class="tag">' + esc(purposeLabel(p.cfg.purpose)) + '</span>' +
      '<h2>' + esc(names) + ' ' + esc(t('nightsFmt', {n:p.cfg.nights, d:p.cfg.nights+1})) + '</h2>' +
      '<p class="muted">' + esc(dateTxt) + ' · ' + esc(t('resultMeta', {date:'', origin:originLabel(p.cfg), people:p.cfg.people}).replace(/^ · /, '')) + '</p>' +
      '<p class="saved-cost">' + esc(fmtKRW(total)) + ' <small class="muted">· ' + esc(t('budgetPerPerson')) + ' ' + esc(fmtKRW(total / p.cfg.people)) + '</small></p>' +
      '<div class="actions"><button type="button" class="primary" data-open-saved="' + esc(p.id) + '">' + esc(t('butView')) + '</button>' +
      '<button type="button" class="secondary" data-delete-saved="' + esc(p.id) + '">' + esc(t('butDelete')) + '</button></div></article>';
  }).join('') : '<div class="card empty"><h2>' + esc(t('savedEmptyT')) + '</h2><p class="muted">' + esc(t('savedEmptyD')) + '</p>' +
    '<button type="button" class="primary" data-action="start">' + esc(t('butStart')) + '</button></div>';
  return '<div class="section-title"><div><h1>' + esc(t('savedTitle')) + '</h1><p class="muted">' + esc(t('savedCount', {n:saved.length})) + '</p></div></div>' + list;
}

function render(){
  if (!cfg) cfg = defaultCfg();
  main.innerHTML = page === 'home' ? homePage() : page === 'dest' ? destinationsPage() : page === 'plan' ? wizardPage() : page === 'result' ? resultPage() : savedPage();
  document.querySelectorAll('.navitem').forEach(b => b.classList.toggle('on', b.dataset.go === (page === 'result' ? 'plan' : page)));
}
function go(p){
  if (p === 'plan' && page !== 'plan') step = 0;
  page = p; render(); window.scrollTo(0, 0);
  try { main.focus({preventScroll:true}); } catch(e){}
}

/* ---------- validation ---------- */
function validateStep(){
  if (step === 0){
    const raw = $('#originInput') ? $('#originInput').value : '';
    const o = resolveOrigin(raw);
    if (!o || !o.code){ toast(t('invalidOrigin')); return false; }
    cfg.origin = {code:o.code, name:o.name}; delete cfg.originRaw;
    return true;
  }
  if (step === 1){
    const p = Number($('#people').value), n = Number($('#nightsSel').value);
    let r = Number($('#rooms').value);
    if (!Number.isInteger(p) || p < 1 || p > 20){ toast(t('invalidPeople')); return false; }
    if (!Number.isInteger(r) || r < 1) r = 1; if (r > p) r = p;
    const sd = $('#startDate').value || '', ed = $('#endDate').value || '';
    if (sd && ed && ed <= sd){ toast(t('invalidDate')); return false; }
    cfg.people = p; cfg.rooms = r; cfg.date = sd;
    cfg.nights = (sd && ed) ? diffDays(sd, ed) : (Number.isInteger(n) && n > 0 ? n : cfg.nights);
    return true;
  }
  if (step === 2){
    const b = Number($('#budgetInput').value);
    if (Number.isFinite(b) && b > 0) cfg.budget = toKRW(b);
    if (!cfg.budget || cfg.budget <= 0){ toast(t('invalidBudget')); return false; }
    cfg.stay = Number($('#staySel').value) || 4;
    return true;
  }
  if (step === 3){
    const os = $('#outAirlineSel').value, oc = ($('#outAirlineCustom').value || '').trim();
    cfg.outAirline = os === '__custom' ? oc : (os || oc);
    const bs = $('#backAirlineSel').value, bc = ($('#backAirlineCustom').value || '').trim();
    cfg.backAirline = bs === '__custom' ? bc : (bs || bc);
    return true;
  }
  return true;
}

/* ---------- persistence / share ---------- */
function persist(){
  if (!current) return;
  const i = saved.findIndex(p => p.id === current.id);
  if (i >= 0){ saved[i] = JSON.parse(JSON.stringify(current)); write(LS_TRIPS, saved); }
}
function saveCurrent(){
  if (!current) return;
  const p = JSON.parse(JSON.stringify(current));
  const idx = saved.findIndex(x => x.id === p.id);
  if (idx >= 0) saved[idx] = p; else saved.unshift(p);
  toast(write(LS_TRIPS, saved) ? t('savedToast') : t('savedToastFail'));
}
function b64e(str){
  const bytes = new TextEncoder().encode(str); let bin = '';
  bytes.forEach(b => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function b64d(str){
  const pad = str.length % 4 ? '='.repeat(4 - (str.length % 4)) : '';
  const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/') + pad);
  const bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}
function shareUrlFor(p){
  const payload = {v:2, l:lang, c:p.cfg, cost:p.cost, chk:p.checks};
  return location.origin + location.pathname + '?lang=' + encodeURIComponent(lang) + '#trip=' + b64e(JSON.stringify(payload));
}
function parseShare(){
  let raw = '';
  const m = (location.hash || '').match(/trip=([^&]+)/);
  if (m) raw = m[1];
  if (!raw){ try { raw = new URLSearchParams(location.search).get('trip') || ''; } catch(e){} }
  if (!raw) return {none:true};
  try { return {data:JSON.parse(b64d(raw))}; } catch(e){ return {invalid:true}; }
}
function shareText(p){
  const c = p.cfg, names = c.dests.map(k => destOf(k).name).join(' · ');
  const end = c.date ? addDaysISO(c.date, c.nights) : '';
  let out = t('shareHeader') + '\n' + names + ' · ' + t('nightsFmt', {n:c.nights, d:c.nights+1}) + '\n';
  out += t('shareDates') + ': ' + (c.date ? t('dateRange', {a:fmtDate(c.date), b:fmtDate(end)}) : t('dateUnknown')) + ' / ' + t('sharePeople') + ': ' + c.people + ' / ' + t('shareBudget') + ': ' + fmtKRW(planTotal(p)) + ' (' + t('budgetPerPerson') + ' ' + fmtKRW(planTotal(p)/c.people) + ')\n';
  out += t('flightOut') + ': ' + slotLabel(c.outSlot) + ' · ' + (c.outAirline || t('airlineAny')) + ' / ' + t('flightBack') + ': ' + slotLabel(c.backSlot) + ' · ' + (c.backAirline || t('airlineAny')) + '\n\n';
  out += p.days.map((d, i) => t('dayFmt', {n:i+1}) + ' ' + d.title + '\n' + d.items.map(it => '  ' + it[0] + ' ' + it[1]).join('\n')).join('\n\n');
  out += '\n\n' + t('shareFooter');
  return out;
}
async function copyText(text, okKey, fallbackKey){
  try { await navigator.clipboard.writeText(text); toast(t(okKey)); return true; }
  catch(e){ toast(t(fallbackKey || 'linkCopiedManual')); return false; }
}
function openModal(html){
  closeModal();
  const el = document.createElement('div'); el.className = 'dialog'; el.id = 'modal'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
  el.innerHTML = '<div class="card modal-card">' + html + '</div>';
  document.body.appendChild(el);
  el.addEventListener('click', e => { if (e.target === el) closeModal(); });
  return el;
}
function closeModal(){ const m = $('#modal'); if (m) m.remove(); }
function openShareModal(){
  if (!current) return;
  shareModalUrl = shareUrlFor(current);
  const el = openModal('<h2>' + esc(t('shareTitle')) + '</h2><p class="muted small">' + esc(t('shareModalSub')) + '</p>' +
    '<input id="shareUrlInput" class="share-input" type="text" readonly value="' + esc(shareModalUrl) + '">' +
    '<div class="actions"><button type="button" class="primary" data-action="copyLink">' + esc(t('butCopyLink')) + '</button>' +
    '<button type="button" class="secondary" data-action="copyText">' + esc(t('butCopyText')) + '</button></div>' +
    '<div class="actions single"><button type="button" class="plain" data-action="closeModal">' + esc(t('close')) + '</button></div>');
  const inp = el.querySelector('#shareUrlInput'); if (inp) { inp.addEventListener('focus', () => inp.select()); }
}
function openTextModal(){
  if (!current) return;
  openModal('<h2>' + esc(t('textModalTitle')) + '</h2><div class="sharebox">' + esc(shareText(current)) + '</div>' +
    '<div class="actions"><button type="button" class="primary" data-action="copyText">' + esc(t('butCopyText')) + '</button>' +
    '<button type="button" class="secondary" data-action="closeModal">' + esc(t('close')) + '</button></div>');
}
function downloadText(){
  if (!current) return;
  const blob = new Blob([shareText(current)], {type:'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = 'TravelLab_' + current.cfg.dests.map(k => destOf(k).en || destOf(k).name).join('-').replace(/[^A-Za-z0-9-]/g, '') + '.txt';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(t('downloadDone'));
}
function addCustomDest(name, fromModal){
  const nm = String(name || '').trim();
  if (!nm) return;
  const key = 'c:' + nm;
  if (cfg.dests.indexOf(key) !== -1){ toast(t('alreadyAdded')); return; }
  cfg.dests.push(key);
  if (fromModal){ closeModal(); step = 0; page = 'plan'; }
  render(); toast(t('destAdded'));
}
function openAddDestModal(){
  const grid = DEST_BASE.map(d => destCard(d.id, cfg.dests.indexOf(d.id) !== -1, 'data-modal-toggle-dest')).join('');
  openModal('<h2>' + esc(t('addDestTitle')) + '</h2>' +
    '<div class="inline-form"><input id="modalCustomInput" type="text" maxlength="40" placeholder="' + esc(t('customPh')) + '" aria-label="' + esc(t('customPh')) + '">' +
    '<button type="button" class="primary" data-action="addCustomFromModal">' + esc(t('addCustom')) + '</button></div>' +
    '<div class="dest-grid modal-grid">' + grid + '</div>' +
    '<div class="actions single"><button type="button" class="plain" data-action="closeModal">' + esc(t('close')) + '</button></div>');
  const inp = document.querySelector('#modalCustomInput'); if (inp) inp.focus();
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button, a');
  if (!b) return;

  if (b.dataset && b.dataset.go){
    const g = b.dataset.go;
    if (g === 'plan' && page === 'plan'){ /* stay */ }
    go(g); return;
  }

  // destination pick from browse page / home cards
  if (b.dataset && b.dataset.openDest !== undefined){
    const k = b.dataset.openDest;
    if (cfg.dests.indexOf(k) === -1) cfg.dests.push(k);
    step = 0; go('plan'); return;
  }
  if (b.dataset && b.dataset.toggleDest !== undefined){
    const k = b.dataset.toggleDest; const i = cfg.dests.indexOf(k);
    if (i === -1) cfg.dests.push(k); else if (cfg.dests.length > 1) cfg.dests.splice(i, 1);
    render(); return;
  }
  if (b.dataset && b.dataset.modalToggleDest !== undefined){
    const k = b.dataset.modalToggleDest; const i = cfg.dests.indexOf(k);
    if (i === -1) cfg.dests.push(k); else if (cfg.dests.length > 1) cfg.dests.splice(i, 1);
    closeModal(); render(); return;
  }
  if (b.dataset && b.dataset.destUp !== undefined){ const i = Number(b.dataset.destUp); if (i > 0){ const x = cfg.dests.splice(i, 1)[0]; cfg.dests.splice(i-1, 0, x); render(); } return; }
  if (b.dataset && b.dataset.destDown !== undefined){ const i = Number(b.dataset.destDown); if (i < cfg.dests.length - 1){ const x = cfg.dests.splice(i, 1)[0]; cfg.dests.splice(i+1, 0, x); render(); } return; }
  if (b.dataset && b.dataset.destRemove !== undefined){ const i = Number(b.dataset.destRemove); if (cfg.dests.length > 1){ cfg.dests.splice(i, 1); render(); toast(t('destRemoved')); } return; }

  // choice controls
  if (b.dataset && b.dataset.purpose !== undefined){ cfg.purpose = b.dataset.purpose; render(); return; }
  if (b.dataset && b.dataset.pace !== undefined){ cfg.pace = b.dataset.pace; render(); return; }
  if (b.dataset && b.dataset.outslot !== undefined){ cfg.outSlot = b.dataset.outslot; render(); return; }
  if (b.dataset && b.dataset.backslot !== undefined){ cfg.backSlot = b.dataset.backslot; render(); return; }
  if (b.dataset && b.dataset.interest !== undefined){
    const v = b.dataset.interest; const i = cfg.interests.indexOf(v);
    if (i === -1) cfg.interests.push(v); else cfg.interests.splice(i, 1);
    render(); return;
  }
  if (b.dataset && b.dataset.budget !== undefined){ cfg.budget = Number(b.dataset.budget); render(); return; }

  if (b.dataset && b.dataset.openSaved !== undefined){
    const p = saved.find(x => x.id === b.dataset.openSaved);
    if (p){ cfg = JSON.parse(JSON.stringify(p.cfg)); current = makePlan(cfg); current.id = p.id; if (p.cost) current.cost = Object.assign(current.cost, p.cost); if (Array.isArray(p.checks)) current.checks = p.checks; go('result'); }
    return;
  }
  if (b.dataset && b.dataset.deleteSaved !== undefined){
    if (confirm(t('confirmDelete'))){ saved = saved.filter(x => x.id !== b.dataset.deleteSaved); write(LS_TRIPS, saved); if (current && current.id === b.dataset.deleteSaved) current = null; render(); toast(t('savedDeleted')); }
    return;
  }

  if (!b.dataset || !b.dataset.action) return;
  switch (b.dataset.action){
    case 'start': cfg = defaultCfg(); current = null; step = 0; go('plan'); break;
    case 'next': if (validateStep()){ step = Math.min(step + 1, TOTAL_STEPS - 1); go('plan'); } break;
    case 'prev': if (validateStep()){ step = Math.max(step - 1, 0); go('plan'); } break;
    case 'generate': {
      if (!validateStep()) break;
      if (cfg.nights < cfg.dests.length){ cfg.nights = cfg.dests.length; toast(t('nightsAuto', {n:cfg.nights})); }
      if (!cfg.date) cfg.date = '';
      current = makePlan(cfg);
      go('result'); break;
    }
    case 'edit': if (current){ cfg = JSON.parse(JSON.stringify(current.cfg)); step = 0; go('plan'); } break;
    case 'save': saveCurrent(); break;
    case 'share': openShareModal(); break;
    case 'download': downloadText(); break;
    case 'copyLink': copyText(shareModalUrl, 'linkCopied', 'linkCopiedManual'); { const inp = $('#shareUrlInput'); if (inp){ inp.focus(); inp.select(); } } break;
    case 'copyText': copyText(shareText(current), 'textCopied', 'linkCopiedManual'); break;
    case 'closeModal': closeModal(); break;
    case 'openAddDest': openAddDestModal(); break;
    case 'addCustomFromModal': { const inp = $('#modalCustomInput'); addCustomDest(inp ? inp.value : '', true); break; }
    case 'addCustomFromPage': { const inp = $('#customDestInput'); addCustomDest(inp ? inp.value : '', false); break; }
    case 'insurance': toast(t('insuranceSoon')); break;
  }
});

/* change & input handlers */
document.addEventListener('change', e => {
  const tgt = e.target;
  if (!tgt) return;
  if (tgt.dataset && tgt.dataset.check !== undefined && current){
    const i = Number(tgt.dataset.check);
    if (tgt.checked){ if (current.checks.indexOf(i) === -1) current.checks.push(i); }
    else current.checks = current.checks.filter(x => x !== i);
    persist(); return;
  }
  if (tgt.dataset && tgt.dataset.cost && current){
    let v = Number(tgt.value);
    if (!Number.isFinite(v) || v < 0){ v = 0; tgt.value = 0; }
    current.cost[tgt.dataset.cost] = toKRW(v);
    const tot = $('#total'); if (tot) tot.innerHTML = costSummaryHtml();
    persist(); return;
  }
  if (!tgt.id) return;
  if (tgt.id === 'langSel'){
    lang = tgt.value; write(LS_LANG, lang);
    if (current){
      const keep = {cost:current.cost, checks:current.checks, id:current.id, created:current.created};
      current = makePlan(current.cfg); Object.assign(current, keep);
      cfg = JSON.parse(JSON.stringify(current.cfg));
    }
    if (cfg && cfg.originRaw !== undefined && !cfg.dests) cfg = defaultCfg();
    renderChrome(); render(); return;
  }
  if (tgt.id === 'startDate'){
    cfg.originRaw = cfg.originRaw; // keep
    if (tgt.value === ''){ cfg.date = ''; render(); return; }
    if (cfg.date && tgt.value < cfg.date && false){}
    cfg.date = tgt.value;
    if (step === 1) render();
    return;
  }
  if (tgt.id === 'endDate'){
    if (tgt.value && cfg.date){
      if (tgt.value <= cfg.date){ toast(t('invalidDate')); render(); return; }
      cfg.nights = diffDays(cfg.date, tgt.value);
    }
    if (step === 1) render();
    return;
  }
  if (tgt.id === 'nightsSel'){ cfg.nights = Number(tgt.value); if (step === 1) render(); return; }
  if (tgt.id === 'staySel'){ cfg.stay = Number(tgt.value); return; }
  if (tgt.id === 'outAirlineSel'){
    const wrap = tgt.parentElement; const inp = document.getElementById('outAirlineCustom');
    if (inp) inp.classList.toggle('hidden', tgt.value !== '__custom');
    cfg.outAirline = tgt.value === '__custom' ? (inp ? inp.value.trim() : '') : tgt.value;
    return;
  }
  if (tgt.id === 'backAirlineSel'){
    const inp = document.getElementById('backAirlineCustom');
    if (inp) inp.classList.toggle('hidden', tgt.value !== '__custom');
    cfg.backAirline = tgt.value === '__custom' ? (inp ? inp.value.trim() : '') : tgt.value;
    return;
  }
  if (tgt.id === 'outAirlineCustom'){ cfg.outAirline = tgt.value.trim(); return; }
  if (tgt.id === 'backAirlineCustom'){ cfg.backAirline = tgt.value.trim(); return; }
  if (tgt.id === 'budgetInput'){ const v = Number(tgt.value); if (Number.isFinite(v) && v > 0) cfg.budget = toKRW(v); return; }
  if (tgt.dataset && tgt.dataset.cost && current){
    let v = Number(tgt.value);
    if (!Number.isFinite(v) || v < 0){ v = 0; tgt.value = 0; }
    current.cost[tgt.dataset.cost] = toKRW(v);
    const tot = $('#total'); if (tot) tot.innerHTML = costSummaryHtml();
    persist(); return;
  }
  if (tgt.dataset && tgt.dataset.check !== undefined && current){
    const i = Number(tgt.dataset.check);
    if (tgt.checked){ if (current.checks.indexOf(i) === -1) current.checks.push(i); }
    else current.checks = current.checks.filter(x => x !== i);
    persist(); return;
  }
});

document.addEventListener('input', e => {
  const tgt = e.target;
  if (!tgt) return;
  if (tgt.id === 'originInput'){ cfg.originRaw = tgt.value; return; }
  if (tgt.dataset && tgt.dataset.cost && current){
    let v = Number(tgt.value); if (!Number.isFinite(v) || v < 0) return;
    current.cost[tgt.dataset.cost] = toKRW(v);
    const tot = $('#total'); if (tot) tot.innerHTML = costSummaryHtml();
    persist(); return;
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (e.key === 'Enter' && e.target && (e.target.id === 'customDestInput' || e.target.id === 'modalCustomInput')){
    e.preventDefault();
    const isModal = e.target.id === 'modalCustomInput';
    addCustomDest(e.target.value, isModal);
  }
});

/* ---------- language detection & init ---------- */
function detectLang(){
  const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']).map(x => String(x).toLowerCase());
  for (const raw of list){
    const exact = LANGS.find(l => l.code.toLowerCase() === raw);
    if (exact) return exact.code;
    const base = raw.split('-')[0];
    if (base === 'zh'){ return /hant|tw|hk|mo/.test(raw) ? 'zh-TW' : 'zh-CN'; }
    const byBase = LANGS.find(l => l.code.toLowerCase().split('-')[0] === base);
    if (byBase) return byBase.code;
  }
  return 'en';
}

function applyShared(shared){
  cfg = Object.assign(defaultCfg(), shared.c || {});
  cfg.dests = Array.isArray(cfg.dests) && cfg.dests.length ? cfg.dests : ['danang'];
  if (!cfg.origin || !cfg.origin.code) cfg.origin = {code:defaultOrigin().code, name:defaultOrigin().name};
  cfg.nights = Math.max(Number(cfg.nights) || 1, cfg.dests.length);
  current = makePlan(cfg);
  if (shared.cost) current.cost = Object.assign(current.cost, shared.cost);
  if (Array.isArray(shared.chk)) current.checks = shared.chk;
  page = 'result';
}

function init(){
  saved = read(LS_TRIPS, []); if (!Array.isArray(saved)) saved = [];
  const parsed = parseShare();
  const sp = new URLSearchParams(location.search);
  const qLang = sp.get('lang');
  const stored = read(LS_LANG, null);
  const validLang = c => !!LANGS.find(l => l.code === c);

  let invalidShare = false;
  if (parsed && parsed.data && parsed.data.v === 2 && parsed.data.c){
    lang = validLang(parsed.data.l) ? parsed.data.l : (validLang(qLang) ? qLang : (stored || detectLang()));
    applyShared(parsed.data);
  } else {
    invalidShare = !!(parsed && parsed.invalid);
    lang = validLang(qLang) ? qLang : (validLang(stored) ? stored : detectLang());
    cfg = defaultCfg();
    page = 'home';
  }
  if (!validLang(lang)) lang = 'en';
  write(LS_LANG, lang);
  renderChrome(); render();
  if (parsed && parsed.data && parsed.data.v === 2) setTimeout(() => toast(t('shareRestored')), 60);
  else if (invalidShare) setTimeout(() => toast(t('shareInvalid')), 60);
}

document.addEventListener('DOMContentLoaded', init);
