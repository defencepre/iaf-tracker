/* ==========================================
   DEFENSE TRACKER v6.1 — new sections
   Dashboard · Exam Tracker · Recruitment · Study Progress · Library
   Calendar · Weekly Analytics · Notification Centre · Settings · Gemini AI · About
   Uses the SAME study data (localStorage "defenseTrackerPro") through window.DT_CORE.
   New preferences live in "defenseTrackerExtras"; the Gemini key in its own key
   ("defenseTrackerGeminiKey") and never leaves this browser except to Google's API.
   ========================================== */
(() => {
  'use strict';
  const CORE = window.DT_CORE;
  if (!CORE) return;

  const $ = id => document.getElementById(id);
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const D = () => CORE.data;

  const EXTRAS_KEY = 'defenseTrackerExtras';
  const GEMINI_KEY = 'defenseTrackerGeminiKey';
  const REC_CACHE_KEY = 'defenseTrackerRecruitCache';
  const SUPABASE_URL = 'https://vefcslawvilgjsfaccfn.supabase.co';
  const SUPABASE_PUBLIC_KEY = 'sb_publishable_AeKDSC72tOPTuoY9EGrm2Q_k5GUNdpT'; // public (read-only via RLS)

  // Verified bundled fallback (compiled 2026-12-11 from official sources). null = NOT ANNOUNCED.
  const SEED = {"meta":{"compiledAt":"2026-12-11","note":"Bundled fallback data. Every date below was read from an official source (or an official notice as quoted by national newspapers where stated in `verification`). Fields that are null have not been officially announced and are shown as NOT ANNOUNCED. Date-only deadlines are treated as ending at 23:59:59 IST on that day; date-only events start at 00:00 IST."},"categories":[{"id":"AFCAT","label":"AFCAT","color":"#38BDF8"},{"id":"NDA","label":"NDA","color":"#D5AE58"},{"id":"IAF","label":"Indian Air Force Recruitment","color":"#A78BFA"},{"id":"Application Updates","label":"Application Updates","color":"#60A5FA"},{"id":"Admit Card","label":"Admit Card","color":"#F472B6"},{"id":"Examination","label":"Examination","color":"#FBBF24"},{"id":"Results","label":"Results","color":"#34D399"},{"id":"Final Enrollment List","label":"Final Enrollment List","color":"#2DD4BF"}],"items":[{"id":"nda-na-1-2027","exam":"NDA","org":"UPSC","recruitmentName":"NDA & NA Examination (I), 2027","title":"UPSC Examination Notice No. 03/2027-NDA-I released — 159th NDA & 121st INAC course","categories":["NDA","Application Updates","Examination"],"notificationReleased":true,"releaseDate":"2026-12-02","applicationOpen":"2026-12-02","applicationClose":"2026-12-22T18:00:00+05:30","admitCardDate":null,"examDate":"2027-04-11","examEndDate":null,"resultDate":null,"resultDeclared":false,"finalListDate":null,"tentative":false,"note":"Apply online at upsconline.nic.in. e-Admit card date: NOT ANNOUNCED.","sourceName":"UPSC – Examination Notifications","sourceUrl":"https://www.upsc.gov.in/exam-notification/","notificationUrl":"https://upsc.gov.in/uploads/2026/09/Notif-NDANA-I-27-Engl-02122027.pdf","lastUpdated":"2026-12-11","verification":"upsc.gov.in/exam-notification lists notification 02/12/2026, last date 22/12/2026 06:00 PM, exam 11/04/2027 (checked 11 Dec 2026).","updates":[{"date":"2026-12-02","kind":"released","text":"UPSC released the NDA & NA (I) 2027 notification. Apply on upsconline.nic.in until 22 Dec 2026, 6:00 PM IST."}]},{"id":"nda-na-2-2026","exam":"NDA","org":"UPSC","recruitmentName":"NDA & NA Examination (II), 2026","title":"Written result declared — qualified candidates proceed to SSB interview (158th NDA / 120th INAC)","categories":["NDA","Admit Card","Examination","Results"],"notificationReleased":true,"releaseDate":"2026-05-20","applicationOpen":"2026-05-20","applicationClose":"2026-06-11T18:00:00+05:30","admitCardDate":"2026-09-03","examDate":"2026-09-13","examEndDate":null,"resultDate":"2026-10-09","resultDeclared":true,"finalListDate":null,"tentative":false,"note":"Written result declared on 09 Oct 2026 (name-wise list 13 Oct 2026). Final result after SSB: NOT ANNOUNCED.","sourceName":"UPSC – NDA & NA (II) 2026","sourceUrl":"https://www.upsc.gov.in/active-examinations/national-defence-academy-and-naval-academy-examination-ii-2026","notificationUrl":"https://upsc.gov.in/sites/default/files/WR-RollList-Engl-NDA-II-2026-091026.pdf","lastUpdated":"2026-12-11","verification":"UPSC exam page: notice 10/2026-NDA-II dated 20 May 2026, last date 11 Jun 2026 06:00 PM, exam 13 Sep 2026, e-Admit card 03/09/2026, written result 09/10/2026, name-wise 13/10/2026.","updates":[{"date":"2026-09-03","kind":"admit","text":"e-Admit cards for NDA & NA (II) 2026 released on upsc.gov.in."},{"date":"2026-10-09","kind":"result","text":"Written result of NDA & NA (II) 2026 declared. Qualified candidates must register for SSB within two weeks."}]},{"id":"nda-na-2-2027","exam":"NDA","org":"UPSC","recruitmentName":"NDA & NA Examination (II), 2027","title":"Planned in UPSC Annual Calendar 2027 — notification not yet released","categories":["NDA","Examination"],"notificationReleased":false,"releaseDate":null,"expectedNotificationDate":"2027-05-12","applicationOpen":null,"applicationClose":"2027-06-01","admitCardDate":null,"examDate":"2027-09-19","examEndDate":null,"resultDate":null,"resultDeclared":false,"finalListDate":null,"tentative":true,"note":"Tentative dates from UPSC's Programme of Examinations 2027 (issued 20 May 2026); UPSC states they are liable to alteration.","sourceName":"UPSC Annual Calendar 2027 (PDF)","sourceUrl":"https://upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf","notificationUrl":null,"lastUpdated":"2026-12-11","verification":"UPSC calendar 2027 row 20: N.D.A. & N.A. Examination (II), 2027 — 12.05.2027, 01.06.2027, 19.09.2027.","updates":[]},{"id":"afcat-1-2027","exam":"AFCAT","org":"Indian Air Force","recruitmentName":"AFCAT 01/2027 (incl. NCC Special Entry & GATE Score Entry)","title":"Flying & Ground Duty branches, courses commencing January 2028 — last date extended to 18 Dec 2026","categories":["AFCAT","Application Updates","Admit Card","Examination"],"notificationReleased":true,"releaseDate":"2026-11-11","applicationOpen":"2026-11-12T11:00:00+05:30","applicationClose":"2026-12-18","originalApplicationClose":"2026-12-11T23:30:00+05:30","admitCardDate":"2027-01-27T11:00:00+05:30","examDate":"2027-01-31","examEndDate":null,"resultDate":null,"resultDeclared":false,"finalListDate":null,"tentative":false,"note":"Online application: afcat.edcil.co.in. Original closing 11 Dec 2026 (2330 Hr) per the official notification; extended to 18 Dec 2026 (closing time not stated in the extension reports). Result date: NOT ANNOUNCED.","sourceName":"IAF AFCAT portal","sourceUrl":"https://afcat.edcil.co.in/","notificationUrl":"https://afcat.edcil.co.in/assets/images/news/Notification%20for%20AFCAT%2001%20of%202027%20Final.pdf","lastUpdated":"2026-12-11","verification":"Official notification PDF: applications 12 Nov 26 (1100 Hr) to 11 Dec 26 (2330 Hr), admit card from 27 Jan 27 (1100 Hr), exam 31 Jan 27. Extension to 18 Dec 2026 is quoted from the AFCAT site notice by Hindustan Times, Times of India and Telegraph (11 Dec 2026); the cached copy of afcat.edcil.co.in we could fetch did not yet show it — re-check on the portal.","updates":[{"date":"2026-11-11","kind":"released","text":"IAF released the AFCAT 01/2027 notification. Registration opens 12 Nov 2026, 11:00 AM."},{"date":"2026-12-11","kind":"deadline","text":"AFCAT 01/2027 last date extended from 11 Dec to 18 Dec 2026."}]},{"id":"afcat-2-2027","exam":"AFCAT","org":"Indian Air Force","recruitmentName":"AFCAT 02/2027","title":"Next AFCAT cycle — notification not yet released","categories":["AFCAT"],"notificationReleased":false,"releaseDate":null,"applicationOpen":null,"applicationClose":null,"admitCardDate":null,"examDate":null,"examEndDate":null,"resultDate":null,"resultDeclared":false,"finalListDate":null,"tentative":false,"note":"No dates officially announced.","sourceName":"IAF AFCAT portal","sourceUrl":"https://afcat.edcil.co.in/","notificationUrl":null,"lastUpdated":"2026-12-11","verification":"Not listed on afcat.edcil.co.in as of 11 Dec 2026.","updates":[]},{"id":"agniveervayu-01-2027","exam":"IAF","org":"Indian Air Force (CASB)","recruitmentName":"Agniveervayu Intake 01/2027","title":"Enrolment list published (04 Dec 2026) — e-call letters under process","categories":["IAF","Results","Final Enrollment List"],"notificationReleased":true,"releaseDate":null,"applicationOpen":null,"applicationClose":"2026-03-10","admitCardDate":null,"examDate":"2026-03-30","examEndDate":"2026-03-31","resultDate":"2026-11-26","resultDeclared":true,"finalListDate":"2026-12-04","tentative":false,"note":"Registration was extended to 08 Feb 2026 and re-opened 03–10 Mar 2026 (age-extension corrigendum). Provisional Select List: 26 Nov 2026. Enrolment list: 04 Dec 2026.","sourceName":"IAF Agniveervayu (CASB) portal","sourceUrl":"https://iafrecruitment.edcil.co.in/agniveervayu/index.html","notificationUrl":null,"lastUpdated":"2026-12-11","verification":"CASB portal news: extension to 08 Feb 2026; reopen 03–10 Mar 2026; exam held 30–31 Mar 2026; PSL 26 Nov 2026; enrolment list 04 Dec 2026.","updates":[{"date":"2026-11-26","kind":"result","text":"Provisional Select Lists (PSLs) for Agniveervayu Intake 01/2027 available under the Candidate tab."},{"date":"2026-12-04","kind":"enrolment","text":"Enrolment list for Agniveervayu Intake 01/2027 published. E-call letters under process."}]},{"id":"agniveervayu-02-2027","exam":"IAF","org":"Indian Air Force (CASB)","recruitmentName":"Agniveervayu Intake 02/2027","title":"STAR Phase-I exam held 22–23 Sep 2026 — results under process","categories":["IAF","Examination","Results"],"notificationReleased":true,"releaseDate":null,"applicationOpen":"2026-07-06T11:00:00+05:30","applicationClose":"2026-07-26T23:00:00+05:30","admitCardDate":null,"examDate":"2026-09-22","examEndDate":"2026-09-23","resultDate":null,"resultDeclared":false,"finalListDate":null,"tentative":false,"note":"Portal: 'Results for STAR Phase-I Online Exam for Airmen and Agniveervayu Intake 02/2027 are under process and will be declared in due course.' Result date: NOT ANNOUNCED.","sourceName":"IAF Agniveervayu (CASB) portal","sourceUrl":"https://iafrecruitment.edcil.co.in/agniveervayu/index.html","notificationUrl":"https://iafrecruitment.edcil.co.in/agniveervayu/pdffiles/Advt%20Agniveervayu%2002%20of%2027.pdf","lastUpdated":"2026-12-11","verification":"CASB portal: registration 1100 Hr 06 Jul 2026 to 2300 Hr 26 Jul 2026; exam 22–23 Sep 2026; result under process.","updates":[]},{"id":"agniveervayu-01-2028","exam":"IAF","org":"Indian Air Force (CASB)","recruitmentName":"Agniveervayu Intake 01/2028","title":"Next Agniveervayu intake — notification not yet released","categories":["IAF"],"notificationReleased":false,"releaseDate":null,"applicationOpen":null,"applicationClose":null,"admitCardDate":null,"examDate":null,"examEndDate":null,"resultDate":null,"resultDeclared":false,"finalListDate":null,"tentative":false,"note":"No dates officially announced.","sourceName":"IAF Agniveervayu (CASB) portal","sourceUrl":"https://iafrecruitment.edcil.co.in/agniveervayu/index.html","notificationUrl":null,"lastUpdated":"2026-12-11","verification":"Not listed on the CASB portal as of 11 Dec 2026.","updates":[]}],"events":[],"announcements":[{"id":"upsc-calendar-2027","title":"UPSC Annual Calendar 2027 published","body":"UPSC's Programme of Examinations 2027 lists NDA & NA (I) on 11 Apr 2027 and NDA & NA (II) on 19 Sep 2027. Dates are liable to alteration.","date":"2026-05-20","exam":"NDA","sourceUrl":"https://www.upsc.gov.in/examination-calendar"}],"templates":[{"id":"tpl-nda","name":"NDA","subjects":[{"name":"Mathematics","chapters":["Algebra","Matrices & Determinants","Trigonometry","Analytical Geometry (2D & 3D)","Differential Calculus","Integral Calculus & Differential Equations","Vector Algebra","Statistics & Probability"]},{"name":"English","chapters":["Grammar & Usage","Vocabulary","Comprehension","Cohesion in Extended Text"]},{"name":"General Knowledge","chapters":["Physics","Chemistry","General Science","History & Freedom Movement","Geography","Current Events"]}]},{"id":"tpl-afcat","name":"AFCAT","subjects":[{"name":"English","chapters":["Comprehension","Error Detection","Sentence Completion","Synonyms & Antonyms","Idioms & Phrases"]},{"name":"General Awareness","chapters":["History","Geography","Civics & Polity","Basic Science","Defence","Current Affairs","Sports & Culture"]},{"name":"Numerical Ability","chapters":["Decimal Fractions","Time & Work","Average","Profit & Loss","Percentage","Ratio & Proportion","Simple Interest","Time & Distance"]},{"name":"Reasoning & Military Aptitude","chapters":["Verbal Skills","Spatial Ability"]}]},{"id":"tpl-agniveervayu-science","name":"Agniveervayu (Science)","subjects":[{"name":"English","chapters":["Comprehension","Grammar","Vocabulary"]},{"name":"Physics","chapters":["Kinematics","Laws of Motion","Work, Energy & Power","Gravitation","Thermodynamics","Electrostatics","Current Electricity","Optics"]},{"name":"Mathematics","chapters":["Sets, Relations & Functions","Trigonometry","Complex Numbers","Sequences & Series","Matrices & Determinants","Calculus","Probability"]}]}],"resources":[]};

  // ---------------------------------------------------------------- extras
  const THEMES = [
    {id:'airforce', name:'Indian Air Force', desc:'Sky blue · Gold', c1:'#1769AA', c2:'#E2BE68'},
    {id:'navy', name:'Indian Navy', desc:'Ocean cyan · Yellow', c1:'#0284C7', c2:'#FACC15'},
    {id:'army', name:'Indian Army', desc:'Olive green · Gold', c1:'#15803D', c2:'#E5C158'},
    {id:'ganga', name:'Ganga River', desc:'River teal · Amber', c1:'#0D9488', c2:'#F59E0B'},
    {id:'ashoka', name:'Ashoka Pillar', desc:'Bronze · Gold', c1:'#B45309', c2:'#FBBF24'},
    {id:'tiranga', name:'Indian Tiranga', desc:'Original look', c1:'#FF8A24', c2:'#16852C'},
    {id:'amarjyoti', name:'Amar Jawan Jyoti', desc:'Crimson · Gold', c1:'#DC2626', c2:'#FDE047'}
  ];
  const DASH_CARDS = [
    {id:'today', label:'Aaj ka mission (check-in)'},
    {id:'stats', label:'Overall stats'},
    {id:'deadline', label:'Next deadline countdown'},
    {id:'upcoming', label:'Upcoming official dates'},
    {id:'exams', label:'Exam-wise progress'},
    {id:'weekly', label:'This week'},
    {id:'activity', label:'Recent activity'}
  ];
  const defaultExtras = () => ({
    v: 1,
    settings: {
      theme: 'tiranga', compact: false,
      notif: {recruitment: true, deadlines: true, study: true, announcements: true},
      browserAlerts: false,
      dashHidden: [],
      geminiModel: 'gemini-3.5-flash'
    },
    examDates: {}, activity: [], notifRead: {}, notifCleared: {}, alerted: {},
    links: [], reminders: []
  });
  function sanitizeExtras(raw) {
    const x = defaultExtras();
    if (!raw || typeof raw !== 'object') return x;
    const s = raw.settings && typeof raw.settings === 'object' ? raw.settings : {};
    x.settings.theme = THEMES.some(t => t.id === s.theme) ? s.theme : 'tiranga';
    x.settings.compact = !!s.compact;
    if (s.notif && typeof s.notif === 'object') Object.keys(x.settings.notif).forEach(k => { if (typeof s.notif[k] === 'boolean') x.settings.notif[k] = s.notif[k]; });
    x.settings.browserAlerts = !!s.browserAlerts;
    x.settings.dashHidden = Array.isArray(s.dashHidden) ? s.dashHidden.filter(v => typeof v === 'string') : [];
    if (typeof s.geminiModel === 'string' && /^[a-z0-9.\-]+$/i.test(s.geminiModel)) x.settings.geminiModel = s.geminiModel;
    ['examDates','notifRead','notifCleared','alerted'].forEach(k => { if (raw[k] && typeof raw[k] === 'object' && !Array.isArray(raw[k])) x[k] = raw[k]; });
    ['activity','links','reminders'].forEach(k => { if (Array.isArray(raw[k])) x[k] = raw[k].filter(v => v && typeof v === 'object'); });
    return x;
  }
  let X = (() => { try { return sanitizeExtras(JSON.parse(localStorage.getItem(EXTRAS_KEY) || 'null')); } catch (e) { return defaultExtras(); } })();
  function saveX() {
    try { localStorage.setItem(EXTRAS_KEY, JSON.stringify(X)); } catch (e) { toast('Settings save nahi hui: ' + e.message); }
  }

  // ---------------------------------------------------------------- dates (official dates are IST)
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const pad = n => String(n).padStart(2, '0');
  const isDateOnly = v => /^\d{4}-\d{2}-\d{2}$/.test(v);
  const evStart = v => isDateOnly(v) ? new Date(v + 'T00:00:00+05:30') : new Date(v);
  const evEnd = v => isDateOnly(v) ? new Date(v + 'T23:59:59+05:30') : new Date(v);
  const localKey = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const keyToDate = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (k, n) => { const d = keyToDate(k); d.setDate(d.getDate() + n); return localKey(d); };
  let IST_FMT = null;
  function istParts(d) {
    if (!IST_FMT) IST_FMT = new Intl.DateTimeFormat('en-GB', {timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'});
    const o = {}; IST_FMT.formatToParts(d).forEach(p => { o[p.type] = p.value; }); return o;
  }
  const istDayKey = d => { const o = istParts(d); return o.year + '-' + o.month + '-' + o.day; };
  const dayOf = v => isDateOnly(v) ? v : istDayKey(new Date(v));
  const fmtDay = k => { const [y, m, d] = k.split('-').map(Number); return pad(d) + ' ' + MONTHS[m - 1] + ' ' + y; };
  function fmtDate(v) {
    if (!v) return 'NOT ANNOUNCED';
    if (isDateOnly(v)) return fmtDay(v);
    const d = new Date(v);
    if (isNaN(d.getTime())) return String(v);
    const o = istParts(d); const h = Number(o.hour) % 24;
    return fmtDay(istDayKey(d)) + ', ' + (h % 12 || 12) + ':' + o.minute + ' ' + (h < 12 ? 'AM' : 'PM') + ' IST';
  }
  const fmtStamp = iso => { const d = new Date(iso); return isNaN(d) ? '' : pad(d.getDate()) + ' ' + MONTHS[d.getMonth()] + ', ' + ((d.getHours() % 12) || 12) + ':' + pad(d.getMinutes()) + ' ' + (d.getHours() < 12 ? 'AM' : 'PM'); };
  function cdText(ms) {
    if (ms <= 0) return 'Time up';
    const s = Math.floor(ms / 1000);
    return Math.floor(s / 86400) + 'd ' + pad(Math.floor(s % 86400 / 3600)) + 'h ' + pad(Math.floor(s % 3600 / 60)) + 'm ' + pad(s % 60) + 's';
  }
  const daysLeft = k => Math.round((keyToDate(k) - keyToDate(localKey())) / 86400000);

  // ---------------------------------------------------------------- recruitment data
  const toCamel = s => s.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
  const rowToObj = r => { const o = {}; Object.keys(r || {}).forEach(k => { o[toCamel(k)] = r[k]; }); return o; };
  let REC = SEED, recSource = 'bundled', recAt = SEED.meta && SEED.meta.compiledAt, recError = '';
  try {
    const c = JSON.parse(localStorage.getItem(REC_CACHE_KEY) || 'null');
    if (c && c.data && Array.isArray(c.data.items)) { REC = c.data; recSource = 'cache'; recAt = c.at; }
  } catch (e) { /* ignore */ }

  async function fetchRecruitment() {
    const tables = {items: 'recruitment_items', events: 'calendar_events', announcements: 'announcements', categories: 'categories', templates: 'exam_templates', resources: 'shared_resources'};
    const ctrl = 'AbortController' in window ? new AbortController() : null;
    const timer = setTimeout(() => ctrl && ctrl.abort(), 9000);
    try {
      const keys = Object.keys(tables);
      const res = await Promise.all(keys.map(k =>
        fetch(SUPABASE_URL + '/rest/v1/' + tables[k] + '?select=*', {headers: {apikey: SUPABASE_PUBLIC_KEY}, cache: 'no-store', signal: ctrl ? ctrl.signal : undefined})
          .then(r => { if (!r.ok) throw new Error(tables[k] + ' ' + r.status); return r.json(); })
      ));
      const data = {meta: {compiledAt: istDayKey(new Date())}};
      keys.forEach((k, i) => { data[k] = (res[i] || []).map(rowToObj); });
      if (!data.categories.length) data.categories = SEED.categories;
      if (!data.templates.length) data.templates = SEED.templates;
      data.items.forEach(it => { if (!Array.isArray(it.updates)) it.updates = []; if (!Array.isArray(it.categories)) it.categories = []; });
      REC = data; recSource = 'live'; recAt = new Date().toISOString(); recError = '';
      try { localStorage.setItem(REC_CACHE_KEY, JSON.stringify({at: recAt, data})); } catch (e) { /* quota */ }
    } catch (e) {
      recError = navigator.onLine ? (e && e.name === 'AbortError' ? 'timeout' : String(e && e.message || e)) : 'offline';
    } finally {
      clearTimeout(timer);
    }
    updateBadges();
    const p = currentPage();
    if (p !== 'home' && p !== 'gemini' && !isTyping()) render(true);
    maybeBrowserAlerts();
  }
  const isTyping = () => { const a = document.activeElement; return a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && $('page-root').contains(a); };

  // status logic (same rules as v2)
  const SOON = 3 * 86400000;
  function recStatus(item, now = Date.now()) {
    if (item.finalListDate && evStart(item.finalListDate).getTime() <= now) return {s: 'green', l: 'Final List Released'};
    if (item.resultDeclared || (item.resultDate && evStart(item.resultDate).getTime() <= now)) return {s: 'green', l: 'Result Declared'};
    const ee = item.examEndDate || item.examDate;
    if (ee && evEnd(ee).getTime() < now) return {s: 'green', l: 'Exam Completed'};
    if (!item.notificationReleased) return {s: 'orange', l: 'Notification Awaited'};
    const open = item.applicationOpen ? evStart(item.applicationOpen).getTime() : null;
    const close = item.applicationClose ? evEnd(item.applicationClose).getTime() : null;
    if (close !== null && now > close) return {s: 'red', l: 'Application Closed'};
    if (open !== null && now < open) return {s: 'orange', l: 'Application Opens Soon'};
    if (close !== null) return close - now <= SOON ? {s: 'orange', l: 'Deadline Approaching'} : {s: 'orange', l: 'Application Open'};
    if (item.examDate && evStart(item.examDate).getTime() > now) return {s: 'orange', l: 'Exam Upcoming'};
    return {s: 'green', l: 'Notification Released'};
  }
  function msStatus(kind, value, now = Date.now(), endValue) {
    if (!value) return {s: 'orange', l: 'Not announced'};
    if (kind === 'application_close') {
      const end = evEnd(value).getTime();
      if (now > end) return {s: 'red', l: 'Deadline passed'};
      return end - now <= SOON ? {s: 'orange', l: 'Closing soon'} : {s: 'orange', l: 'Upcoming'};
    }
    const st = evStart(value).getTime(), en = evEnd(endValue || value).getTime();
    if (now < st) return {s: 'orange', l: 'Upcoming'};
    if (kind === 'exam' && now <= en) return {s: 'orange', l: 'In progress'};
    return {s: 'green', l: kind === 'application_open' ? 'Opened' : kind === 'exam' ? 'Completed' : 'Released'};
  }
  function milestones(item) {
    const out = [];
    if (item.notificationReleased) out.push({label: 'Notification', value: item.releaseDate, st: {s: 'green', l: 'Released'}});
    else out.push({label: 'Notification', value: item.expectedNotificationDate || null, st: {s: 'orange', l: item.expectedNotificationDate ? 'Planned' : 'Awaited'}});
    [['Application opens', 'application_open', item.applicationOpen], ['Application closes', 'application_close', item.applicationClose],
     ['Admit card', 'admit_card', item.admitCardDate], ['Exam date', 'exam', item.examDate, item.examEndDate],
     ['Result', 'result', item.resultDeclared && !item.resultDate ? null : item.resultDate]].forEach(([label, kind, value, endV]) => {
      const st = label === 'Result' && item.resultDeclared && !item.resultDate ? {s: 'green', l: 'Declared'} : msStatus(kind, value, Date.now(), endV);
      out.push({label, value, endValue: endV || null, st});
    });
    if (item.finalListDate) out.push({label: 'Final / enrolment list', value: item.finalListDate, st: msStatus('final_list', item.finalListDate)});
    return out;
  }
  function nextTarget(item, now = Date.now()) {
    const c = [];
    if (item.applicationOpen) c.push({label: 'Application opens', at: evStart(item.applicationOpen)});
    if (item.applicationClose) c.push({label: 'Application closes', at: evEnd(item.applicationClose)});
    if (item.admitCardDate) c.push({label: 'Admit card', at: evStart(item.admitCardDate)});
    if (item.examDate) c.push({label: item.tentative ? 'Exam (tentative)' : 'Exam', at: evStart(item.examDate)});
    if (item.resultDate) c.push({label: 'Result', at: evStart(item.resultDate)});
    return c.filter(x => x.at.getTime() > now).sort((a, b) => a.at - b.at)[0] || null;
  }
  function nextDeadline(now = Date.now()) {
    return (REC.items || []).filter(i => i.applicationClose && evEnd(i.applicationClose).getTime() > now)
      .map(i => ({item: i, at: evEnd(i.applicationClose)})).sort((a, b) => a.at - b.at)[0] || null;
  }
  const KIND_LABEL = {application_open: 'Applications open', application_close: 'Last date', admit_card: 'Admit card', exam: 'Exam', result: 'Result', final_list: 'Final list', notification: 'Notification', other: 'Event', personal: 'My exam', reminder: 'Reminder'};
  function allEvents() {
    const out = [];
    (REC.items || []).forEach(i => {
      const b = {exam: i.exam, itemId: i.id, src: i.sourceUrl};
      const tag = i.tentative ? ' (tentative)' : '';
      if (i.notificationReleased && i.releaseDate) out.push(Object.assign({id: i.id + ':rel', title: i.recruitmentName + ' — notification released', date: i.releaseDate, kind: 'notification'}, b));
      if (!i.notificationReleased && i.expectedNotificationDate) out.push(Object.assign({id: i.id + ':expected', title: i.recruitmentName + ' — notification planned' + tag, date: i.expectedNotificationDate, kind: 'notification', expected: true}, b));
      if (i.applicationOpen) out.push(Object.assign({id: i.id + ':open', title: i.recruitmentName + ' — applications open', date: i.applicationOpen, kind: 'application_open'}, b));
      if (i.applicationClose) out.push(Object.assign({id: i.id + ':close', title: i.recruitmentName + ' — last date to apply' + tag, date: i.applicationClose, kind: 'application_close'}, b));
      if (i.admitCardDate) out.push(Object.assign({id: i.id + ':admit', title: i.recruitmentName + ' — admit card', date: i.admitCardDate, kind: 'admit_card'}, b));
      if (i.examDate) out.push(Object.assign({id: i.id + ':exam', title: i.recruitmentName + ' — exam' + tag, date: i.examDate, endDate: i.examEndDate || null, kind: 'exam'}, b));
      if (i.resultDate) out.push(Object.assign({id: i.id + ':result', title: i.recruitmentName + ' — result', date: i.resultDate, kind: 'result'}, b));
      if (i.finalListDate) out.push(Object.assign({id: i.id + ':final', title: i.recruitmentName + ' — final / enrolment list', date: i.finalListDate, kind: 'final_list'}, b));
    });
    (REC.events || []).forEach(e => { if (e && e.date) out.push({id: 'ev:' + e.id, title: e.title, date: e.date, endDate: e.endDate || null, kind: e.kind || 'other', exam: e.exam, src: e.sourceUrl, desc: e.description}); });
    Object.keys(X.examDates).forEach(ex => { const d = X.examDates[ex]; if (d && isDateOnly(d) && D().exams[ex]) out.push({id: 'my:' + ex, title: 'Meri exam — ' + ex, date: d, kind: 'personal', personal: true}); });
    X.reminders.forEach(r => { if (r.date && isDateOnly(r.date)) out.push({id: 'rem:' + r.id, title: r.title, date: r.date, kind: 'reminder', personal: true, remId: r.id}); });
    return out.sort((a, b) => evStart(a.date) - evStart(b.date));
  }
  function eventStatus(ev) {
    if (ev.personal) return daysLeft(ev.date) < 0 ? {s: 'green', l: 'Done'} : {s: 'orange', l: daysLeft(ev.date) === 0 ? 'Today' : daysLeft(ev.date) + ' din baaki'};
    if (ev.expected) return {s: 'orange', l: 'Awaited'};
    return msStatus(ev.kind === 'other' ? 'notification' : ev.kind, ev.date, Date.now(), ev.endDate);
  }

  // ---------------------------------------------------------------- study helpers (her data model)
  const types = () => D().progressTypes || [];
  const ticksOf = (exam, subject, ch) => { const v = D().progress[exam + '_' + subject + '_' + ch]; return Array.isArray(v) ? v : []; };
  function subjectStats(exam, subject) {
    const chs = (D().exams[exam] || {})[subject] || [];
    const T = types(); const ids = T.map(t => t.id);
    const byType = {}; ids.forEach(id => { byType[id] = 0; });
    let ticks = 0, done = 0, started = 0;
    chs.forEach(c => {
      const p = ticksOf(exam, subject, c).filter(id => ids.includes(id));
      ticks += p.length; if (p.length) started++;
      if (T.length && p.length === T.length) done++;
      p.forEach(id => { byType[id]++; });
    });
    const tests = D().tests[exam + '__' + subject] || [];
    return {chapters: chs.length, done, started, ticks, slots: chs.length * T.length,
      pct: chs.length && T.length ? Math.round(ticks / (chs.length * T.length) * 100) : 0,
      byType, tests: tests.length, testsDone: tests.filter(t => t && t.done).length};
  }
  function examStats(exam) {
    const subs = Object.keys(D().exams[exam] || {});
    const r = {subjects: subs.length, chapters: 0, done: 0, ticks: 0, slots: 0, tests: 0, testsDone: 0, list: []};
    subs.forEach(s => { const st = subjectStats(exam, s); r.list.push(Object.assign({name: s}, st)); ['chapters','done','ticks','slots','tests','testsDone'].forEach(k => { r[k] += st[k]; }); });
    r.pct = r.slots ? Math.round(r.ticks / r.slots * 100) : 0;
    return r;
  }
  function overall() {
    const ex = Object.keys(D().exams);
    const r = {exams: ex.length, subjects: 0, chapters: 0, done: 0, ticks: 0, slots: 0, tests: 0, testsDone: 0, list: []};
    ex.forEach(e => { const st = examStats(e); r.list.push(Object.assign({name: e}, st)); ['subjects','chapters','done','ticks','slots','tests','testsDone'].forEach(k => { r[k] += st[k]; }); });
    r.pct = r.slots ? Math.round(r.ticks / r.slots * 100) : 0;
    return r;
  }
  const streakNow = () => CORE.calculateStreakFromDates((D().streak && D().streak.dates) || []);
  const bestStreak = () => Math.max((D().streak && D().streak.best) || 0, streakNow());
  const checkedToday = () => ((D().streak && D().streak.dates) || []).includes(CORE.todayKey());

  // ---------------------------------------------------------------- activity log (new in v6.0)
  function logAct(k, msg, extra) {
    X.activity.unshift(Object.assign({t: new Date().toISOString(), k, msg}, extra || {}));
    if (X.activity.length > 800) X.activity.length = 800;
    saveX();
  }
  function wrap(name, fn) {
    const orig = window[name];
    if (typeof orig !== 'function') return;
    window[name] = function () { const r = fn(orig, Array.prototype.slice.call(arguments)); updateBadges(); return r; };
  }
  wrap('toggleProgress', (orig, [chapter, type]) => {
    const ex = D().activeExam, sub = D().activeSubject;
    const before = ticksOf(ex, sub, chapter).includes(type);
    const r = orig(chapter, type);
    const after = ticksOf(ex, sub, chapter);
    const label = (types().find(t => t.id === type) || {}).label || type;
    if (!before && after.includes(type)) {
      logAct('tick', chapter + ' · ' + label + ' ✓', {exam: ex, subject: sub, chapter, type});
      if (types().length && types().every(t => after.includes(t.id))) logAct('chapter_done', 'Chapter complete: ' + chapter + ' (' + sub + ')', {exam: ex, subject: sub, chapter});
    } else if (before && !after.includes(type)) {
      logAct('untick', chapter + ' · ' + label + ' hataya', {exam: ex, subject: sub, chapter, type});
    }
    return r;
  });
  wrap('checkInToday', (orig, a) => {
    const before = checkedToday();
    const r = orig.apply(null, a);
    if (!before && checkedToday()) logAct('checkin', 'Daily check-in · streak ' + streakNow() + ' 🔥');
    if (currentPage() !== 'home') render(true);
    return r;
  });
  wrap('toggleSubjectTest', (orig, [index]) => {
    const key = D().activeExam + '__' + D().activeSubject;
    const r = orig(index);
    const t = (D().tests[key] || [])[index];
    if (t && t.done) logAct('test_done', 'Test complete: ' + t.name + ' (' + D().activeSubject + ')', {exam: D().activeExam, subject: D().activeSubject});
    return r;
  });
  wrap('addSubjectTest', (orig, a) => { const k = D().activeExam + '__' + D().activeSubject; const n = (D().tests[k] || []).length; const r = orig.apply(null, a); const l = D().tests[k] || []; if (l.length > n) logAct('test_add', 'Test add kiya: ' + l[l.length - 1].name); return r; });
  wrap('addNewChapter', (orig, a) => {
    const ex = D().activeExam, sub = D().activeSubject; const n = ((D().exams[ex] || {})[sub] || []).length;
    const r = orig.apply(null, a);
    const list = (D().exams[ex] || {})[sub] || [];
    if (list.length > n) logAct('chapter_add', 'Naya chapter: ' + list[list.length - 1] + ' (' + sub + ')', {exam: ex, subject: sub});
    return r;
  });
  wrap('addNewExam', (orig, a) => { const n = Object.keys(D().exams).length; const r = orig.apply(null, a); if (Object.keys(D().exams).length > n) logAct('exam_add', 'Naya exam: ' + D().activeExam); return r; });
  wrap('renameExam', (orig, a) => {
    const old = D().activeExam; const r = orig.apply(null, a); const now = D().activeExam;
    if (now !== old && !D().exams[old] && X.examDates[old]) { X.examDates[now] = X.examDates[old]; delete X.examDates[old]; saveX(); }
    return r;
  });
  wrap('removeExam', (orig, a) => { const old = D().activeExam; const r = orig.apply(null, a); if (!D().exams[old] && X.examDates[old]) { delete X.examDates[old]; saveX(); } return r; });

  // ---------------------------------------------------------------- notifications (derived from real data)
  const NOTIF_CATS = ['New Recruitment Notifications', 'Deadline Changes', 'Admit Card Released', 'Results Declared', 'Important Announcements', 'Study Reminders'];
  const KIND_TO_CAT = {released: 'New Recruitment Notifications', deadline: 'Deadline Changes', admit: 'Admit Card Released', result: 'Results Declared', enrolment: 'Results Declared', exam: 'Important Announcements', announcement: 'Important Announcements'};
  function buildNotifs() {
    const out = []; const t = Date.now(); const n = X.settings.notif;
    (REC.items || []).forEach(item => {
      (item.updates || []).forEach(u => {
        if (!u || !u.date || evStart(u.date).getTime() > t) return;
        const cat = KIND_TO_CAT[u.kind] || 'Important Announcements';
        if (cat === 'Deadline Changes' ? !n.deadlines : cat === 'Important Announcements' ? !n.announcements : !n.recruitment) return;
        out.push({id: 'upd:' + item.id + ':' + u.date + ':' + u.kind, cat, title: item.recruitmentName, body: u.text, at: evStart(u.date).toISOString(), s: u.kind === 'deadline' ? 'orange' : 'green', item: item.id});
      });
      if (n.deadlines && item.applicationClose) {
        const close = evEnd(item.applicationClose).getTime(); const ws = close - 7 * 86400000;
        if (t >= ws && t <= close) {
          const dl = Math.ceil((close - t) / 86400000);
          out.push({id: 'deadline:' + item.id + ':' + item.applicationClose, cat: 'Deadline Changes', title: item.recruitmentName + ': last date paas hai', body: dl + ' din baaki · last date ' + fmtDate(item.applicationClose) + '. Official portal check karo.', at: new Date(ws).toISOString(), s: close - t <= 2 * 86400000 ? 'red' : 'orange', item: item.id});
        }
      }
    });
    if (n.announcements) (REC.announcements || []).forEach(a => {
      if (!a.date || evStart(a.date).getTime() > t) return;
      out.push({id: 'ann:' + a.id, cat: 'Important Announcements', title: a.title, body: a.body, at: evStart(a.date).toISOString(), s: 'green', url: a.sourceUrl});
    });
    if (n.study) {
      const today = CORE.todayKey();
      if (!checkedToday()) { const st = keyToDate(today); out.push({id: 'study:checkin:' + today, cat: 'Study Reminders', title: 'Aaj ka study check-in baaki hai', body: 'Padhai complete karke 🔥 Streak me check-in karo — streak ' + streakNow() + ' din ki hai.', at: st.toISOString(), s: 'orange', page: 'home', checkin: true}); }
      Object.keys(X.examDates).forEach(ex => {
        const d = X.examDates[ex]; if (!d || !D().exams[ex]) return; const dl = daysLeft(d);
        if (dl >= 0 && dl <= 14) out.push({id: 'study:exam:' + ex + ':' + d + ':' + today, cat: 'Study Reminders', title: ex + ' exam ' + (dl === 0 ? 'aaj hai!' : dl + ' din me'), body: 'Progress ' + examStats(ex).pct + '% · revision plan banao.', at: keyToDate(today).toISOString(), s: dl <= 3 ? 'red' : 'orange', page: 'exams'});
      });
    }
    return out.filter(x => !X.notifCleared[x.id]).sort((a, b) => b.at.localeCompare(a.at));
  }
  const unread = () => buildNotifs().filter(x => !X.notifRead[x.id]).length;
  function updateBadges() {
    const u = unread();
    if ($('hdr-notif')) $('hdr-notif').textContent = u;
    const b = document.querySelector('[data-nav="notifications"] .nav-badge');
    if (b) { b.textContent = u; b.hidden = !u; }
  }
  async function maybeBrowserAlerts() {
    if (!X.settings.browserAlerts || !('Notification' in window) || Notification.permission !== 'granted') return;
    const list = buildNotifs().filter(n => !X.notifRead[n.id] && !X.alerted[n.id] && n.cat !== 'Study Reminders').slice(0, 3);
    if (!list.length) return;
    let reg = null; try { reg = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration() : null; } catch (e) { /* none */ }
    list.forEach(n => {
      X.alerted[n.id] = new Date().toISOString();
      try { if (reg && reg.showNotification) reg.showNotification(n.title, {body: n.body, icon: './icon-192.png', tag: n.id}); else new Notification(n.title, {body: n.body, icon: './icon-192.png'}); } catch (e) { /* ignore */ }
    });
    saveX();
  }

  // ---------------------------------------------------------------- UI bits
  function toast(msg) {
    let t = $('dt-toast');
    if (!t) { t = document.createElement('div'); t.id = 'dt-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2600);
  }
  const badge = (s, l) => '<span class="badge badge-' + s + '">' + (s === 'green' ? '●' : s === 'red' ? '▲' : '◆') + ' ' + esc(l) + '</span>';
  const bar = pct => '<div class="bar"><i style="width:' + Math.max(0, Math.min(100, pct)) + '%"></i></div>';
  const head = (icon, title, sub, right) => '<div class="flex items-start justify-between gap-2 mb-3"><div><h2 class="sec-title">' + icon + ' ' + esc(title) + '</h2>' + (sub ? '<p class="text-xs text-slate-500">' + sub + '</p>' : '') + '</div>' + (right || '') + '</div>';
  const link = (url, text) => url && /^https?:\/\//.test(url) ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" class="ext-link">' + esc(text) + ' ↗</a>' : '';
  const cd = (at, cls) => '<span class="cd ' + (cls || '') + '" data-cd="' + at.getTime() + '">' + cdText(at.getTime() - Date.now()) + '</span>';
  const empty = msg => '<p class="text-xs text-slate-400">' + msg + '</p>';
  function sourceLine() {
    if (recSource === 'live') return '🟢 Live · admin updates (Supabase) · ' + esc(fmtStamp(recAt));
    if (recSource === 'cache') return '🟡 Saved copy · ' + esc(fmtStamp(recAt)) + (recError ? ' · ' + (recError === 'offline' ? 'offline' : 'live load nahi hua') : '');
    return '🟡 Built-in verified data (' + esc(SEED.meta.compiledAt) + ')' + (recError ? ' · ' + (recError === 'offline' ? 'offline' : 'live load nahi hua') : '');
  }

  // ---------------------------------------------------------------- pages
  const PAGES = [
    {id: 'home', icon: '🏠', label: 'Home'},
    {id: 'dashboard', icon: '📊', label: 'Dashboard'},
    {id: 'exams', icon: '🎯', label: 'Exam Tracker'},
    {id: 'recruitment', icon: '📢', label: 'Recruitment'},
    {id: 'study', icon: '📈', label: 'Study Progress'},
    {id: 'library', icon: '📚', label: 'Library'},
    {id: 'calendar', icon: '📅', label: 'Calendar'},
    {id: 'analytics', icon: '📉', label: 'Analytics'},
    {id: 'notifications', icon: '🔔', label: 'Alerts'},
    {id: 'gemini', icon: '🤖', label: 'Gemini AI'},
    {id: 'settings', icon: '⚙️', label: 'Settings'},
    {id: 'about', icon: 'ℹ️', label: 'About'}
  ];
  const currentPage = () => { const h = decodeURIComponent(location.hash.replace(/^#/, '')); return PAGES.some(p => p.id === h) ? h : 'home'; };
  function go(id) { if (location.hash === '#' + id) render(); else location.hash = id; }

  function renderNav(active) {
    const u = unread();
    $('section-nav').innerHTML = PAGES.map(p => '<a href="#' + p.id + '" data-nav="' + p.id + '" class="nav-chip ' + (p.id === active ? 'on' : '') + '"' + (p.id === active ? ' aria-current="page"' : '') + '><span>' + p.icon + '</span>' + esc(p.label) +
      (p.id === 'notifications' ? '<span class="nav-badge"' + (u ? '' : ' hidden') + '>' + u + '</span>' : '') + '</a>').join('');
    const el = $('section-nav').querySelector('.on');
    if (el) { try { const nav = $('section-nav'); const nb = nav.getBoundingClientRect(), eb = el.getBoundingClientRect();
      if (eb.left < nb.left) nav.scrollLeft += eb.left - nb.left - 12; else if (eb.right > nb.right) nav.scrollLeft += eb.right - nb.right + 12; } catch (e) { /* ignore */ } }
  }

  // ---- Dashboard
  function pageDashboard() {
    const o = overall(); const hidden = new Set(X.settings.dashHidden); const nd = nextDeadline();
    const up = allEvents().filter(e => evEnd(e.endDate || e.date).getTime() >= Date.now()).slice(0, 6);
    const week = weekData(0);
    const cards = {
      today: () => '<section class="card p-4 mb-4 mission">' + head('🎯', 'Aaj ka mission', fmtDay(CORE.todayKey()) + ' · Jai Hind') +
        '<div class="flex items-center justify-between gap-3"><div><div class="text-3xl font-black">' + streakNow() + ' 🔥</div><p class="text-xs text-slate-600">din ki streak · best ' + bestStreak() + '</p></div>' +
        (checkedToday() ? '<span class="badge badge-green">✓ Aaj ka check-in ho gaya</span>' : '<button data-act="checkin" class="btn-green rounded-xl px-4 py-3 text-sm font-extrabold">🔥 Aaj ki padhai complete</button>') + '</div></section>',
      stats: () => '<div class="grid grid-cols-3 gap-2 mb-4"><div class="stat"><b>' + o.pct + '%</b><span>Overall</span></div><div class="stat"><b>' + o.done + '/' + o.chapters + '</b><span>Chapters done</span></div><div class="stat"><b>' + o.testsDone + '/' + o.tests + '</b><span>Tests done</span></div></div>',
      deadline: () => '<section class="card p-4 mb-4">' + head('⏳', 'Next application deadline', sourceLine()) +
        (nd ? '<p class="font-extrabold text-sm text-slate-800">' + esc(nd.item.recruitmentName) + '</p><p class="text-xs text-slate-500 mb-2">Last date: ' + esc(fmtDate(nd.item.applicationClose)) + '</p><div class="cd-big">' + cd(nd.at) + '</div><button data-act="open-item" data-id="' + esc(nd.item.id) + '" class="resource-btn mt-3">Details dekho →</button>'
          : empty('Abhi koi application open nahi hai (official data ke hisaab se).')) + '</section>',
      upcoming: () => '<section class="card p-4 mb-4">' + head('📅', 'Upcoming dates', 'Official + aapki exam dates', '<a href="#calendar" class="resource-btn">Calendar</a>') +
        (up.length ? '<div class="space-y-2">' + up.map(evRow).join('') + '</div>' : empty('Koi upcoming date announced nahi hai.')) + '</section>',
      exams: () => '<section class="card p-4 mb-4">' + head('🪖', 'Exam-wise progress', '', '<a href="#exams" class="resource-btn">Exam Tracker</a>') +
        '<div class="space-y-3">' + o.list.map(e => '<button data-act="open-exam" data-exam="' + esc(e.name) + '" class="w-full text-left"><div class="flex justify-between text-sm font-bold text-slate-800"><span>' + esc(e.name) + (X.examDates[e.name] ? ' <span class="text-[10px] text-slate-500 font-semibold">· ' + examCountdownText(e.name) + '</span>' : '') + '</span><span>' + e.pct + '%</span></div>' + bar(e.pct) + '</button>').join('') + '</div></section>',
      weekly: () => '<section class="card p-4 mb-4">' + head('📈', 'Is hafte', week.ticks + ' progress ticks · ' + week.checkins + '/7 check-ins', '<a href="#analytics" class="resource-btn">Analytics</a>') + weekBars(week) + '</section>',
      activity: () => '<section class="card p-4 mb-4">' + head('🕑', 'Recent activity', '') + activityList(6) + '</section>'
    };
    return DASH_CARDS.filter(c => !hidden.has(c.id)).map(c => cards[c.id]()).join('') || '<div class="card p-4 text-sm text-slate-500">Saare dashboard cards Settings me hidden hain.</div>';
  }
  function evRow(e) {
    const st = eventStatus(e);
    return '<div class="ev-row ' + (e.personal ? 'personal' : '') + '"><div class="ev-date"><b>' + esc(fmtDay(dayOf(e.date)).slice(0, 6)) + '</b><span>' + esc(dayOf(e.date).slice(0, 4)) + '</span></div><div class="flex-1 min-w-0"><p class="text-xs font-bold text-slate-800">' + esc(e.title) + '</p><p class="text-[11px] text-slate-500">' + esc(KIND_LABEL[e.kind] || 'Event') + ' · ' + esc(fmtDate(e.date)) + (e.endDate ? ' – ' + esc(fmtDate(e.endDate)) : '') + '</p></div>' + badge(st.s, st.l) + '</div>';
  }
  function activityList(n) {
    const a = X.activity.slice(0, n);
    return a.length ? '<div class="space-y-1.5">' + a.map(x => '<div class="act-row"><span class="act-dot ' + (x.k === 'untick' ? 'o' : '') + '"></span><span class="flex-1 text-xs text-slate-700">' + esc(x.msg) + '</span><span class="text-[10px] text-slate-400 shrink-0">' + esc(fmtStamp(x.t)) + '</span></div>').join('') + '</div>'
      : empty('Activity v6.0 se record hona shuru hogi — chapter tick karo ya check-in karo.');
  }
  function examCountdownText(ex) {
    const d = X.examDates[ex]; if (!d) return ''; const n = daysLeft(d);
    return n > 0 ? n + ' din baaki' : n === 0 ? 'aaj exam!' : 'exam ho gaya';
  }

  // ---- Weekly analytics data
  function weekData(offsetWeeks) {
    const today = CORE.todayKey(); const days = [];
    for (let i = 6; i >= 0; i--) days.push(addDays(today, -i - offsetWeeks * 7));
    const dates = new Set((D().streak && D().streak.dates) || []);
    const per = {}; days.forEach(d => { per[d] = {ticks: 0, chapters: 0, tests: 0}; });
    X.activity.forEach(a => {
      const k = localKey(new Date(a.t)); if (!per[k]) return;
      if (a.k === 'tick') per[k].ticks++; if (a.k === 'chapter_done') per[k].chapters++; if (a.k === 'test_done') per[k].tests++;
    });
    const subj = {};
    X.activity.forEach(a => { if (a.k === 'tick' && per[localKey(new Date(a.t))]) { const s = a.exam + ' · ' + a.subject; subj[s] = (subj[s] || 0) + 1; } });
    return {days, per, checkins: days.filter(d => dates.has(d)).length, dates,
      ticks: days.reduce((s, d) => s + per[d].ticks, 0), chapters: days.reduce((s, d) => s + per[d].chapters, 0), tests: days.reduce((s, d) => s + per[d].tests, 0),
      top: Object.keys(subj).sort((a, b) => subj[b] - subj[a]).slice(0, 4).map(k => ({k, n: subj[k]}))};
  }
  function weekBars(w) {
    const max = Math.max(1, ...w.days.map(d => w.per[d].ticks));
    const wd = ['Su','Mo','Tu','We','Th','Fr','Sa'];
    return '<div class="week-bars">' + w.days.map(d => {
      const v = w.per[d].ticks; const h = Math.round(v / max * 100);
      return '<div class="wb"><span class="wb-v">' + (v || '') + '</span><div class="wb-track"><i style="height:' + (v ? Math.max(8, h) : 0) + '%"></i></div><span class="wb-l ' + (w.dates.has(d) ? 'ck' : '') + '">' + wd[keyToDate(d).getDay()] + '</span></div>';
    }).join('') + '</div><p class="text-[10px] text-slate-400 mt-2">Bars = PW/RWA/YouTube/Tests ticks per din · 🔥 underline = check-in</p>';
  }

  // ---- Exam Tracker
  function pageExams() {
    const o = overall();
    const official = (REC.items || []).filter(i => i.examDate && isDateOnly(i.examDate) && evEnd(i.examDate).getTime() > Date.now());
    const tpls = REC.templates || [];
    return '<section class="card p-4 mb-4">' + head('🎯', 'Exam Tracker', 'Har exam ka progress, exam date aur countdown. Chapters tick karne ke liye exam open karo.') +
      '<div class="grid grid-cols-3 gap-2"><div class="stat"><b>' + o.exams + '</b><span>Exams</span></div><div class="stat"><b>' + o.subjects + '</b><span>Subjects</span></div><div class="stat"><b>' + o.pct + '%</b><span>Overall</span></div></div></section>' +
      o.list.map(e => {
        const d = X.examDates[e.name];
        return '<article class="card p-4 mb-3"><div class="flex items-center justify-between gap-2 mb-2"><h3 class="font-extrabold text-slate-800">' + esc(e.name) + (e.name === D().activeExam ? ' <span class="badge badge-green">Active</span>' : '') + '</h3><span class="text-xl font-black text-slate-800">' + e.pct + '%</span></div>' + bar(e.pct) +
          '<p class="text-[11px] text-slate-500 mt-1">' + e.done + '/' + e.chapters + ' chapters complete · ' + e.testsDone + '/' + e.tests + ' tests</p>' +
          '<div class="mt-3 space-y-2">' + e.list.map(s => '<button data-act="open-subject" data-exam="' + esc(e.name) + '" data-subject="' + esc(s.name) + '" class="w-full text-left"><div class="flex justify-between text-xs font-bold text-slate-700"><span>' + esc(s.name) + '</span><span>' + s.done + '/' + s.chapters + ' · ' + s.pct + '%</span></div>' + bar(s.pct) + '</button>').join('') + '</div>' +
          '<div class="exam-date mt-3"><label class="text-[11px] font-bold text-slate-600">📅 Meri exam date</label><div class="flex gap-2 items-center mt-1 flex-wrap"><input type="date" data-chg="exam-date" data-exam="' + esc(e.name) + '" value="' + esc(d || '') + '" class="inp" style="max-width:170px">' +
          (official.length ? '<select data-chg="exam-official" data-exam="' + esc(e.name) + '" class="inp" style="max-width:220px"><option value="">Official date choose karo…</option>' + official.map(i => '<option value="' + esc(i.examDate) + '">' + esc(i.recruitmentName) + ' · ' + esc(fmtDay(i.examDate)) + (i.tentative ? ' (tentative)' : '') + '</option>').join('') + '</select>' : '') +
          '</div>' + (d ? '<p class="text-xs font-bold mt-2 text-slate-700">⏳ ' + (daysLeft(d) >= 0 ? cd(new Date(d + 'T00:00:00')) + ' <span class="text-slate-500 font-semibold">(' + esc(fmtDay(d)) + ')</span>' : 'Exam date nikal gayi (' + esc(fmtDay(d)) + ')') + ' <button data-act="clear-exam-date" data-exam="' + esc(e.name) + '" class="text-[11px] underline text-red-700">hatao</button></p>' : '') + '</div>' +
          '<div class="flex gap-2 mt-3"><button data-act="open-exam" data-exam="' + esc(e.name) + '" class="btn-navy rounded-xl px-4 py-2 text-xs font-bold">Open in tracker →</button></div></article>';
      }).join('') +
      '<section class="card p-4 mb-4">' + head('🧩', 'Template se exam add karo', 'Official syllabus ke subjects + chapters ek click me (aapka data change nahi hota).') +
      (tpls.length ? '<div class="space-y-2">' + tpls.map(t => '<div class="resource-row"><div class="flex-1 min-w-0"><p class="text-sm font-bold text-slate-800">' + esc(t.name) + '</p><p class="text-[11px] text-slate-500">' + esc((t.subjects || []).map(s => s.name).join(' · ')) + '</p></div><button data-act="add-template" data-id="' + esc(t.id) + '" class="btn-green rounded-xl px-3 py-2 text-xs font-bold shrink-0">＋ Add</button></div>').join('') + '</div>' : empty('Templates abhi available nahi hain.')) + '</section>';
  }

  // ---- Recruitment
  let recFilter = 'All', recFocus = '';
  function pageRecruitment() {
    const groups = ['All'].concat(Array.from(new Set((REC.items || []).map(i => i.exam))));
    const items = (REC.items || []).filter(i => recFilter === 'All' || i.exam === recFilter)
      .map(i => ({i, st: recStatus(i), nt: nextTarget(i)}))
      .sort((a, b) => (a.nt ? a.nt.at.getTime() : 9e15) - (b.nt ? b.nt.at.getTime() : 9e15));
    return '<section class="card p-4 mb-4">' + head('📢', 'Recruitment Updates', sourceLine(), '<button data-act="refresh-rec" class="resource-btn">🔄 Refresh</button>') +
      '<div class="flex gap-2 overflow-x-auto no-scrollbar py-1">' + groups.map(g => '<button data-act="rec-filter" data-v="' + esc(g) + '" class="chip ' + (g === recFilter ? 'on' : 'off') + '">' + esc(g) + '</button>').join('') + '</div>' +
      '<p class="text-[11px] text-slate-500 mt-2">Sirf official dates. Jo date announce nahi hui wo <b>NOT ANNOUNCED</b> dikhegi. Apply karne se pehle official link zaroor check karo.</p></section>' +
      (items.length ? items.map(({i, st, nt}) => {
        const cats = (i.categories || []).map(c => { const cc = (REC.categories || []).find(x => x.id === c); return '<span class="tag" style="--tag:' + esc((cc && cc.color) || '#64748b') + '">' + esc((cc && cc.label) || c) + '</span>'; }).join('');
        const ups = (i.updates || []).filter(u => u && u.date && evStart(u.date).getTime() <= Date.now()).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
        return '<article id="rec-' + esc(i.id) + '" class="card p-4 mb-3 rec-card st-' + st.s + (recFocus === i.id ? ' focus' : '') + '">' +
          '<div class="flex items-start justify-between gap-2"><div class="min-w-0"><p class="text-[11px] font-bold text-slate-500">' + esc(i.org) + ' · ' + esc(i.exam) + '</p><h3 class="font-extrabold text-slate-800 text-sm">' + esc(i.recruitmentName) + '</h3></div>' + badge(st.s, st.l) + '</div>' +
          '<p class="text-xs text-slate-600 mt-1">' + esc(i.title) + '</p>' + (cats ? '<div class="flex flex-wrap gap-1 mt-2">' + cats + '</div>' : '') +
          (nt ? '<div class="cd-box mt-3"><span class="text-[11px] font-bold">' + esc(nt.label) + ' in</span>' + cd(nt.at) + '</div>' : '') +
          '<table class="ms-table mt-3"><tbody>' + milestones(i).map(m => '<tr><td>' + esc(m.label) + '</td><td class="' + (m.value ? '' : 'na') + '">' + esc(fmtDate(m.value)) + (m.endValue ? ' – ' + esc(fmtDate(m.endValue)) : '') + (m.value && i.tentative ? ' <i>(tentative)</i>' : '') + '</td><td>' + badge(m.st.s, m.st.l) + '</td></tr>').join('') + '</tbody></table>' +
          (i.originalApplicationClose ? '<p class="text-[11px] text-slate-500 mt-1">Original last date: ' + esc(fmtDate(i.originalApplicationClose)) + '</p>' : '') +
          (i.note ? '<p class="text-xs text-slate-600 mt-2">📝 ' + esc(i.note) + '</p>' : '') +
          (ups.length ? '<div class="mt-2 space-y-1">' + ups.map(u => '<p class="text-[11px] text-slate-600"><b>' + esc(fmtDay(dayOf(u.date))) + ':</b> ' + esc(u.text) + '</p>').join('') + '</div>' : '') +
          '<div class="flex flex-wrap gap-3 mt-3 items-center">' + link(i.sourceUrl, i.sourceName || 'Official source') + link(i.notificationUrl, 'Notification PDF') + '<span class="text-[10px] text-slate-400 ml-auto">Updated ' + esc(i.lastUpdated || '') + '</span></div></article>';
      }).join('') : '<div class="card p-4 text-sm text-slate-500">Is filter me koi recruitment nahi hai.</div>') +
      ((REC.announcements || []).length ? '<section class="card p-4 mb-4">' + head('📣', 'Announcements', '') + '<div class="space-y-2">' + REC.announcements.slice().sort((a, b) => String(b.date).localeCompare(String(a.date))).map(a => '<div class="resource-row block"><p class="text-sm font-bold text-slate-800">' + esc(a.title) + '</p><p class="text-xs text-slate-600">' + esc(a.body) + '</p><p class="text-[10px] text-slate-400 mt-1">' + esc(fmtDate(a.date)) + (a.exam ? ' · ' + esc(a.exam) : '') + ' ' + link(a.sourceUrl, 'Source') + '</p></div>').join('') + '</div></section>' : '');
  }

  // ---- Study Progress
  function pageStudy() {
    const o = overall(); const T = types();
    const totals = {}; T.forEach(t => { totals[t.id] = 0; });
    o.list.forEach(e => e.list.forEach(s => T.forEach(t => { totals[t.id] += s.byType[t.id] || 0; })));
    return '<section class="card p-4 mb-4">' + head('📈', 'Study Progress', 'Saare exams ka subject-wise hisaab (PW / RWA / YouTube / Tests).') +
      '<div class="grid grid-cols-3 gap-2 mb-3"><div class="stat"><b>' + o.pct + '%</b><span>Overall</span></div><div class="stat"><b>' + o.done + '</b><span>Complete</span></div><div class="stat"><b>' + (o.chapters - o.done) + '</b><span>Baaki</span></div></div>' +
      '<div class="space-y-2">' + T.map(t => '<div><div class="flex justify-between text-xs font-bold text-slate-700"><span>' + esc(t.label) + '</span><span>' + totals[t.id] + '/' + o.chapters + '</span></div>' + bar(o.chapters ? totals[t.id] / o.chapters * 100 : 0) + '</div>').join('') + '</div></section>' +
      o.list.map(e => '<section class="card p-4 mb-3"><div class="flex justify-between items-center mb-2"><h3 class="font-extrabold text-slate-800">' + esc(e.name) + '</h3><span class="font-black text-slate-800">' + e.pct + '%</span></div>' +
        (e.list.length ? '<div class="overflow-x-auto"><table class="sp-table"><thead><tr><th>Subject</th><th>Done</th>' + T.map(t => '<th>' + esc(t.label) + '</th>').join('') + '<th>Tests</th><th>%</th></tr></thead><tbody>' +
          e.list.map(s => '<tr data-act="open-subject" data-exam="' + esc(e.name) + '" data-subject="' + esc(s.name) + '"><td class="font-bold">' + esc(s.name) + '</td><td>' + s.done + '/' + s.chapters + '</td>' + T.map(t => '<td>' + (s.byType[t.id] || 0) + '</td>').join('') + '<td>' + s.testsDone + '/' + s.tests + '</td><td><div class="mini-bar"><i style="width:' + s.pct + '%"></i></div>' + s.pct + '%</td></tr>').join('') +
          '</tbody></table></div>' : empty('Koi subject nahi.')) + '</section>').join('');
  }

  // ---- Library
  let libQuery = '';
  function pageLibrary() {
    const res = (REC.resources || []).filter(r => !libQuery || (r.title + ' ' + (r.exam || '') + ' ' + (r.subject || '') + ' ' + (r.description || '')).toLowerCase().includes(libQuery));
    const notifs = (REC.items || []).filter(i => i.notificationUrl);
    const links = X.links.filter(r => !libQuery || (r.title + ' ' + (r.tag || '')).toLowerCase().includes(libQuery));
    const ex = D().activeExam;
    return '<section class="card p-4 mb-4">' + head('📚', 'Subject Library', 'Official resources, aapki PDFs, tests aur saved links — ek jagah.') +
      '<input type="search" data-chg="lib-q" value="' + esc(libQuery) + '" placeholder="Search…" class="inp w-full"></section>' +
      '<section class="card p-4 mb-4">' + head('🏛️', 'Shared resources', 'Admin dwara publish kiye gaye PDFs / tests / links') +
      (res.length ? '<div class="space-y-2">' + res.map(r => '<div class="resource-row"><span class="text-lg">' + (r.kind === 'pdf' ? '📄' : r.kind === 'test' ? '📝' : '🔗') + '</span><div class="flex-1 min-w-0"><p class="text-sm font-bold text-slate-800 break-words">' + esc(r.title) + '</p><p class="text-[11px] text-slate-500">' + esc([r.exam, r.subject].filter(Boolean).join(' · ')) + (r.description ? ' — ' + esc(r.description) : '') + '</p></div>' + link(r.url, 'Open') + '</div>').join('') + '</div>' : empty(libQuery ? 'Search se kuch nahi mila.' : 'Abhi koi shared resource publish nahi hua.')) + '</section>' +
      '<section class="card p-4 mb-4">' + head('📜', 'Official notifications', 'Recruitment notification PDFs (official sites)') +
      (notifs.length ? '<div class="space-y-2">' + notifs.map(i => '<div class="resource-row"><span class="text-lg">📄</span><div class="flex-1 min-w-0"><p class="text-sm font-bold text-slate-800">' + esc(i.recruitmentName) + '</p><p class="text-[11px] text-slate-500">' + esc(i.org) + '</p></div>' + link(i.notificationUrl, 'PDF') + '</div>').join('') + '</div>' : empty('—')) + '</section>' +
      '<section class="card p-4 mb-4">' + head('🗂️', 'Meri PDFs & Tests', 'Har subject ki PDFs/tests Home par us subject me add hoti hain.', '<button data-act="go-home-lib" class="resource-btn">＋ Add (' + esc(ex) + ')</button>') + '<div id="lib-mine">' + empty('Loading…') + '</div></section>' +
      '<section class="card p-4 mb-4">' + head('🔗', 'Mere saved links', 'YouTube playlists, mock tests, websites') +
      '<div class="grid grid-cols-2 gap-2 mb-3"><input id="lnk-title" class="inp" placeholder="Title (e.g. PW Maths playlist)"><input id="lnk-url" class="inp" placeholder="https://…" inputmode="url"><input id="lnk-tag" class="inp" placeholder="Subject / exam (optional)"><button data-act="add-link" class="btn-navy rounded-xl py-2 text-xs font-bold">＋ Save link</button></div>' +
      (links.length ? '<div class="space-y-2">' + links.map(l => '<div class="resource-row"><span class="text-lg">🔗</span><div class="flex-1 min-w-0"><p class="text-sm font-bold text-slate-800 break-words">' + esc(l.title) + '</p><p class="text-[11px] text-slate-500">' + esc(l.tag || '') + '</p></div>' + link(l.url, 'Open') + '<button data-act="del-link" data-id="' + esc(l.id) + '" class="text-xs text-red-700 underline">Delete</button></div>').join('') + '</div>' : empty('Abhi koi link save nahi hai.')) + '</section>';
  }
  async function fillMyLibrary() {
    const box = $('lib-mine'); if (!box) return;
    let pdfs = []; try { pdfs = await CORE.readAllPDFs(); } catch (e) { pdfs = []; }
    if (!$('lib-mine')) return;
    const groups = {};
    Object.keys(D().exams).forEach(ex => Object.keys(D().exams[ex]).forEach(s => { groups[ex + '__' + s] = {ex, s, pdfs: [], tests: D().tests[ex + '__' + s] || []}; }));
    pdfs.forEach(p => { const k = p.exam + '__' + p.subject; if (!groups[k]) groups[k] = {ex: p.exam, s: p.subject, pdfs: [], tests: []}; groups[k].pdfs.push(p); });
    const q = libQuery;
    const list = Object.values(groups).filter(g => g.pdfs.length || g.tests.length).filter(g => !q || (g.ex + ' ' + g.s + ' ' + g.pdfs.map(p => p.name).join(' ') + ' ' + g.tests.map(t => t && t.name).join(' ')).toLowerCase().includes(q));
    box.innerHTML = list.length ? '<div class="space-y-3">' + list.map(g => '<div><p class="text-xs font-extrabold text-slate-700 mb-1">' + esc(g.ex) + ' → ' + esc(g.s) + ' <span class="text-slate-400 font-semibold">· ' + g.pdfs.length + ' PDF · ' + g.tests.filter(t => t && t.done).length + '/' + g.tests.length + ' tests</span></p>' +
      g.pdfs.map(p => '<div class="resource-row mb-1"><span class="text-xs font-semibold break-all flex-1">📄 ' + esc(p.name) + '</span><button data-act="open-pdf" data-id="' + Number(p.id) + '" class="text-xs text-blue-700 underline">Open</button></div>').join('') +
      g.tests.map(t => '<div class="resource-row mb-1"><span class="text-xs font-semibold flex-1 ' + (t && t.done ? 'line-through text-slate-400' : '') + '">📝 ' + esc(t && t.name) + '</span><span class="text-[11px] ' + (t && t.done ? 'text-green-700' : 'text-slate-500') + '">' + (t && t.done ? '✓ Done' : 'Pending') + '</span></div>').join('') + '</div>').join('') + '</div>'
      : empty('Abhi koi PDF ya test nahi hai. Home par subject choose karke “＋ Add PDF / Test” dabao.');
  }

  // ---- Calendar
  let calY, calM, calSel = '';
  function pageCalendar() {
    const today = CORE.todayKey();
    if (calY == null) { calY = keyToDate(today).getFullYear(); calM = keyToDate(today).getMonth(); }
    const evs = allEvents(); const byDay = {};
    evs.forEach(e => {
      let k = dayOf(e.date); const end = e.endDate ? dayOf(e.endDate) : k; let guard = 0;
      while (k <= end && guard++ < 40) { (byDay[k] = byDay[k] || []).push(e); k = addDays(k, 1); }
    });
    const first = new Date(calY, calM, 1); const startDow = (first.getDay() + 6) % 7; const nDays = new Date(calY, calM + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < startDow; i++) cells.push('<div></div>');
    for (let d = 1; d <= nDays; d++) {
      const k = calY + '-' + pad(calM + 1) + '-' + pad(d); const list = byDay[k] || [];
      const dots = list.slice(0, 3).map(e => '<i class="dot-' + (e.personal ? 'p' : eventStatus(e).s) + '"></i>').join('');
      cells.push('<button data-act="cal-day" data-k="' + k + '" class="cal-day ' + (k === today ? 'today ' : '') + (k === calSel ? 'sel ' : '') + (list.length ? 'has' : '') + '"><span>' + d + '</span><span class="dots">' + dots + '</span></button>');
    }
    const monthKey = calY + '-' + pad(calM + 1);
    const inMonth = evs.filter(e => dayOf(e.date).slice(0, 7) === monthKey || (e.endDate && dayOf(e.endDate).slice(0, 7) === monthKey));
    const selList = calSel ? (byDay[calSel] || []) : null;
    const label = new Date(calY, calM, 1).toLocaleString('en-IN', {month: 'long', year: 'numeric'});
    return '<section class="card p-4 mb-4">' + head('📅', 'Recruitment Calendar', 'Official dates (IST) + aapki exam dates aur reminders') +
      '<div class="flex items-center justify-between mb-3"><button data-act="cal-prev" class="resource-btn" aria-label="Previous month">◀</button><b class="text-slate-800">' + esc(label) + '</b><button data-act="cal-next" class="resource-btn" aria-label="Next month">▶</button></div>' +
      '<div class="cal-grid cal-head"><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span></div><div class="cal-grid">' + cells.join('') + '</div>' +
      '<div class="flex flex-wrap gap-3 mt-3 text-[10px] text-slate-600"><span><i class="ldot dot-orange"></i>Upcoming</span><span><i class="ldot dot-red"></i>Deadline passed</span><span><i class="ldot dot-green"></i>Done / released</span><span><i class="ldot dot-p"></i>Meri dates</span><button data-act="cal-today" class="underline">Aaj</button></div></section>' +
      (selList ? '<section class="card p-4 mb-4">' + head('🗓️', fmtDay(calSel), '') + (selList.length ? '<div class="space-y-2">' + selList.map(evRow).join('') + '</div>' : empty('Is din koi event nahi.')) + '</section>' : '') +
      '<section class="card p-4 mb-4">' + head('📌', 'Is mahine', inMonth.length + ' events') + (inMonth.length ? '<div class="space-y-2">' + inMonth.map(e => evRow(e) + (e.remId ? '<button data-act="del-rem" data-id="' + esc(e.remId) + '" class="text-[11px] underline text-red-700 ml-2">reminder delete</button>' : '')).join('') + '</div>' : empty('Is mahine koi announced date nahi hai.')) + '</section>' +
      '<section class="card p-4 mb-4">' + head('⏰', 'Apna reminder add karo', 'Sirf aapke phone me save hota hai') +
      '<div class="grid grid-cols-2 gap-2"><input id="rem-title" class="inp" placeholder="e.g. Mock test #5"><input id="rem-date" type="date" class="inp" value="' + esc(calSel || '') + '"><button data-act="add-rem" class="btn-navy rounded-xl py-2 text-xs font-bold col-span-2">＋ Add reminder</button></div></section>';
  }

  // ---- Weekly analytics
  function pageAnalytics() {
    const w = weekData(0), p = weekData(1);
    const delta = w.ticks - p.ticks;
    const dates = Array.from(new Set((D().streak && D().streak.dates) || [])).sort();
    const weeks = []; for (let i = 3; i >= 0; i--) { const wk = weekData(i); weeks.push({label: i === 0 ? 'Is hafta' : i + ' hafte pehle', c: wk.checkins, t: wk.ticks}); }
    const o = overall();
    const tracking = X.activity.length ? X.activity[X.activity.length - 1].t : null;
    return '<section class="card p-4 mb-4">' + head('📉', 'Weekly Analytics', 'Pichhle 7 din (' + esc(fmtDay(w.days[0])) + ' – ' + esc(fmtDay(w.days[6])) + ')') +
      '<div class="grid grid-cols-3 gap-2 mb-3"><div class="stat"><b>' + w.ticks + '</b><span>Ticks</span></div><div class="stat"><b>' + w.checkins + '/7</b><span>Check-ins</span></div><div class="stat"><b>' + w.chapters + '</b><span>Chapters done</span></div></div>' +
      weekBars(w) + '<p class="text-xs font-bold mt-3 ' + (delta >= 0 ? 'text-green-700' : 'text-red-700') + '">' + (delta >= 0 ? '▲ ' : '▼ ') + Math.abs(delta) + ' ticks ' + (delta >= 0 ? 'zyada' : 'kam') + ' pichhle hafte se (' + p.ticks + ')</p></section>' +
      '<section class="card p-4 mb-4">' + head('🏆', 'Is hafte sabse zyada padha', '') + (w.top.length ? '<div class="space-y-2">' + w.top.map(t => '<div><div class="flex justify-between text-xs font-bold text-slate-700"><span>' + esc(t.k) + '</span><span>' + t.n + '</span></div>' + bar(t.n / w.top[0].n * 100) + '</div>').join('') + '</div>' : empty('Is hafte abhi koi tick record nahi hua.')) + '</section>' +
      '<section class="card p-4 mb-4">' + head('🔥', 'Consistency (4 hafte)', 'Streak ' + streakNow() + ' · best ' + bestStreak() + ' · total check-ins ' + dates.length) +
      '<div class="space-y-2">' + weeks.map(x => '<div><div class="flex justify-between text-xs font-bold text-slate-700"><span>' + x.label + '</span><span>' + x.c + '/7 din · ' + x.t + ' ticks</span></div>' + bar(x.c / 7 * 100) + '</div>').join('') + '</div></section>' +
      '<section class="card p-4 mb-4">' + head('🎯', 'Subject completion', '') + '<div class="space-y-2">' + o.list.map(e => e.list.map(s => '<div><div class="flex justify-between text-xs font-bold text-slate-700"><span>' + esc(e.name) + ' · ' + esc(s.name) + '</span><span>' + s.pct + '%</span></div>' + bar(s.pct) + '</div>').join('')).join('') + '</div>' +
      '<p class="text-[10px] text-slate-400 mt-3">' + (tracking ? 'Tick history ' + esc(fmtStamp(tracking)) + ' se record ho rahi hai.' : 'Tick history v6.0 se record hona shuru hogi; check-ins purane bhi gine jaate hain.') + '</p></section>';
  }

  // ---- Notification Centre
  let notifCat = 'All';
  function pageNotifications() {
    const all = buildNotifs(); const list = all.filter(n => notifCat === 'All' || n.cat === notifCat);
    return '<section class="card p-4 mb-4">' + head('🔔', 'Notification Centre', 'Verified recruitment updates + aapke study alerts') +
      '<div class="flex gap-2 flex-wrap mb-2"><button data-act="notif-all-read" class="resource-btn">✓ Mark all read</button><button data-act="notif-clear" class="resource-btn danger">Clear history</button>' + (X.notifCleared && Object.keys(X.notifCleared).length ? '<button data-act="notif-restore" class="resource-btn">Restore cleared</button>' : '') + '</div>' +
      '<div class="flex gap-2 overflow-x-auto no-scrollbar py-1">' + ['All'].concat(NOTIF_CATS).map(c => '<button data-act="notif-cat" data-v="' + esc(c) + '" class="chip ' + (c === notifCat ? 'on' : 'off') + '">' + esc(c) + '</button>').join('') + '</div></section>' +
      (list.length ? list.map(n => { const rd = !!X.notifRead[n.id]; return '<article class="card p-4 mb-3 notif st-' + n.s + (rd ? ' read' : '') + '"><div class="flex items-start justify-between gap-2"><div class="min-w-0"><p class="text-[10px] font-extrabold uppercase tracking-wide text-slate-500">' + esc(n.cat) + '</p><h3 class="text-sm font-extrabold text-slate-800">' + (rd ? '' : '<span class="unread-dot"></span>') + esc(n.title) + '</h3><p class="text-xs text-slate-600 mt-1">' + esc(n.body) + '</p><p class="text-[10px] text-slate-400 mt-1">' + esc(fmtStamp(n.at)) + '</p></div>' + badge(n.s, n.s === 'green' ? 'Info' : n.s === 'red' ? 'Urgent' : 'Alert') + '</div>' +
        '<div class="flex gap-2 mt-2 flex-wrap">' + (n.item ? '<button data-act="open-item" data-id="' + esc(n.item) + '" data-nid="' + esc(n.id) + '" class="resource-btn">Details →</button>' : '') + (n.checkin ? '<button data-act="checkin" class="resource-btn">🔥 Check-in</button>' : '') + (n.page ? '<button data-act="go" data-v="' + n.page + '" data-nid="' + esc(n.id) + '" class="resource-btn">Open →</button>' : '') + (n.url ? link(n.url, 'Source') : '') + (rd ? '<span class="text-[11px] text-green-700 font-bold">Read ✓</span>' : '<button data-act="notif-read" data-id="' + esc(n.id) + '" class="resource-btn">Mark read</button>') + '</div></article>'; }).join('')
        : '<div class="card p-4 text-sm text-slate-500 mb-4">Is category me koi notification nahi.</div>');
  }

  // ---- Settings
  function pageSettings() {
    const s = X.settings; const key = getKey();
    const perm = 'Notification' in window ? Notification.permission : 'unsupported';
    return '<section class="card p-4 mb-4">' + head('🎨', 'Themes (7)', 'Aapka original design wahi rehta hai — sirf colours badalte hain.') +
      '<div class="grid grid-cols-2 gap-2">' + THEMES.map(t => '<button data-act="theme" data-v="' + t.id + '" class="theme-btn ' + (s.theme === t.id ? 'on' : '') + '"><span class="sw"><i style="background:' + t.c1 + '"></i><i style="background:' + t.c2 + '"></i></span><span class="text-left"><b>' + esc(t.name) + '</b><small>' + esc(t.desc) + '</small></span></button>').join('') + '</div></section>' +
      '<section class="card p-4 mb-4">' + head('📐', 'Layout', '') + toggleRow('compact', 'Compact Mode', 'Kam spacing, chhote cards — ek screen me zyada chapters', s.compact) + '</section>' +
      '<section class="card p-4 mb-4">' + head('📊', 'Dashboard cards', 'Jo cards dikhane hain unhe ON rakho') + DASH_CARDS.map(c => toggleRow('dash:' + c.id, c.label, '', !s.dashHidden.includes(c.id))).join('') + '</section>' +
      '<section class="card p-4 mb-4">' + head('🔔', 'Notifications', '') +
      toggleRow('notif:recruitment', 'New recruitment / admit card / result', '', s.notif.recruitment) + toggleRow('notif:deadlines', 'Deadline reminders (7 din pehle)', '', s.notif.deadlines) +
      toggleRow('notif:announcements', 'Important announcements', '', s.notif.announcements) + toggleRow('notif:study', 'Study reminders (check-in, exam date)', '', s.notif.study) +
      toggleRow('browserAlerts', 'Phone alerts (browser notification)', perm === 'denied' ? 'Browser ne permission block ki hai — site settings me allow karo.' : perm === 'unsupported' ? 'Ye browser support nahi karta.' : 'App kholne par naye updates ka alert', s.browserAlerts && perm === 'granted') + '</section>' +
      '<section class="card p-4 mb-4">' + head('🤖', 'Gemini AI', 'Apni free Gemini API key yahan daalo. Key sirf is browser (localStorage) me rehti hai, backup file me nahi jaati.') +
      '<div class="flex gap-2 flex-wrap"><input id="gem-key" type="password" autocomplete="off" class="inp flex-1" placeholder="' + (key ? 'Key saved ••••' + esc(key.slice(-4)) : 'AIza… ya AQ.…') + '"><button data-act="gem-save" class="btn-navy rounded-xl px-4 py-2 text-xs font-bold">Save</button></div>' +
      '<div class="flex gap-2 mt-2 flex-wrap items-center"><button data-act="gem-test" class="resource-btn"' + (key ? '' : ' disabled') + '>Test key</button><button data-act="gem-clear" class="resource-btn danger"' + (key ? '' : ' disabled') + '>Remove key</button>' +
      '<select data-chg="gem-model" class="inp" style="max-width:200px">' + ['gemini-3.5-flash', 'gemini-3.5-flash-lite', 'gemini-flash-latest', 'gemini-pro-latest'].map(m => '<option ' + (s.geminiModel === m ? 'selected' : '') + '>' + m + '</option>').join('') + '</select></div>' +
      '<p id="gem-status" class="text-xs mt-2 ' + (key ? 'text-green-700' : 'text-slate-500') + '">' + (key ? '✓ Key saved (••••' + esc(key.slice(-4)) + ')' : 'Key nahi hai. Free key: ') + (key ? '' : link('https://aistudio.google.com/apikey', 'aistudio.google.com/apikey')) + '</p></section>' +
      '<section class="card p-4 mb-4">' + head('💾', 'Data', 'Study data isi phone/browser me save hai.') +
      '<div class="flex gap-2"><button data-act="backup" class="flex-1 btn-navy py-2.5 rounded-lg text-sm font-semibold">⬇️ Backup</button><button data-act="restore" class="flex-1 bg-slate-100 text-slate-700 py-2.5 rounded-lg text-sm font-semibold">⬆️ Restore</button></div>' +
      '<button data-act="update" class="w-full mt-2 bg-slate-100 text-slate-700 py-2.5 rounded-lg text-sm font-semibold">🔄 App update / fix karo</button>' +
      '<p class="text-[11px] text-slate-500 mt-2">Recruitment data: ' + sourceLine() + '</p></section>';
  }
  const toggleRow = (id, label, sub, on) => '<label class="toggle-row"><span><b>' + esc(label) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span><input type="checkbox" data-chg="toggle" data-id="' + esc(id) + '" ' + (on ? 'checked' : '') + '><i class="sw-ui"></i></label>';
  function applyTheme() {
    const h = document.documentElement;
    if (X.settings.theme && X.settings.theme !== 'tiranga') h.setAttribute('data-theme', X.settings.theme); else h.removeAttribute('data-theme');
    h.classList.toggle('compact', !!X.settings.compact);
    const meta = document.querySelector('meta[name="theme-color"]');
    const map = {airforce: '#0b2a4d', navy: '#062a4a', army: '#1f2d16', ganga: '#073b3a', ashoka: '#3b2106', tiranga: '#0b1f4d', amarjyoti: '#3a0b0b'};
    if (meta) meta.setAttribute('content', map[X.settings.theme] || '#0b1f4d');
  }

  // ---- Gemini AI
  const getKey = () => { try { return (localStorage.getItem(GEMINI_KEY) || '').trim(); } catch (e) { return ''; } };
  let chat = (() => { try { return JSON.parse(sessionStorage.getItem('dtGeminiChat') || '[]'); } catch (e) { return []; } })();
  let chatBusy = false;
  const saveChat = () => { try { sessionStorage.setItem('dtGeminiChat', JSON.stringify(chat.slice(-30))); } catch (e) { /* ignore */ } };
  const QUICK = ['Aaj ka 2 ghante ka study plan banao', 'Meri progress analyse karo', 'AFCAT English ke 5 MCQ do (answers ke saath)', 'NDA Maths ke high-weightage topics', 'Agla deadline kab hai?', 'Theme Indian Navy kar do'];
  function md(t) {
    let h = esc(t);
    h = h.replace(/```([\s\S]*?)```/g, (_, c) => '<pre>' + c.replace(/^\w*\n/, '') + '</pre>');
    h = h.replace(/^### (.*)$/gm, '<h4>$1</h4>').replace(/^## (.*)$/gm, '<h4>$1</h4>').replace(/^# (.*)$/gm, '<h4>$1</h4>');
    h = h.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<i>$2</i>');
    h = h.replace(/^\s*[-*•] (.*)$/gm, '<li>$1</li>').replace(/^\s*(\d+)\. (.*)$/gm, '<li><b>$1.</b> $2</li>');
    h = h.replace(/\n/g, '<br>').replace(/<\/li><br>/g, '</li>').replace(/<\/h4><br>/g, '</h4>').replace(/<\/pre><br>/g, '</pre>');
    return h;
  }
  function pageGemini() {
    const key = getKey();
    return '<section class="card p-4 mb-4">' + head('🤖', 'Gemini AI', 'Doubts, study plan, quiz, progress analysis, PPT (.pptx), AI image, Canvas — aur app commands (theme, compact, check-in, chapter add).', chat.length ? '<button data-act="chat-clear" class="resource-btn">New chat</button>' : '') +
      (key ? '' : '<div class="hint-box">🔑 Settings me apni free Gemini API key save karo. Bina key ke sirf app commands chalenge (jaise “theme army”, “compact on”, “dashboard kholo”, “check-in”). <button data-act="go" data-v="settings" class="underline font-bold">Settings →</button></div>') +
      '<div id="chat-log" class="chat-log">' + (chat.length ? chat.map((m, i) => '<div class="bubble ' + (m.role === 'user' ? 'me' : 'ai') + (m.err ? ' err' : '') + '"' + (m.art ? ' style="width:88%;min-width:0"' : '') + '>' + (m.role === 'user' ? esc(m.text) : md(m.text)) + (m.art ? artHtml(m, i) : '') +
        (m.role !== 'user' && !m.err && !m.art && m.text.length > 200 ? '<div class="mt-2"><button data-act="chat-pdf" data-i="' + i + '" class="text-[11px] underline font-bold">📄 Notes PDF / Print</button> <button data-act="chat-copy" data-i="' + i + '" class="text-[11px] underline font-bold ml-2">Copy</button></div>' : '') + '</div>').join('')
        : '<p class="text-xs text-slate-500 text-center py-6">Jai Hind! Kuch bhi poochho 👇</p>') + (chatBusy ? '<div class="bubble ai typing">' + esc(busyLabel || 'Soch raha hoon…') + '</div>' : '') + '</div>' +
      '<div class="flex gap-2 overflow-x-auto no-scrollbar py-2 gem-studio">' + STUDIO.map(s => '<button data-act="chat-studio" data-v="' + s.v + '" class="chip on text-xs">' + esc(s.label) + '</button>').join('') + QUICK.map(q => '<button data-act="chat-quick" data-v="' + esc(q) + '" class="chip off text-xs">' + esc(q) + '</button>').join('') + '</div>' +
      '<form id="chat-form" class="flex gap-2 items-end"><textarea id="chat-in" rows="2" class="inp flex-1" placeholder="Apna sawaal likho… (jaise “PPT bana do: Indian Air Force history”)"></textarea><button type="submit" class="btn-navy rounded-xl px-4 py-3 text-sm font-bold"' + (chatBusy ? ' disabled' : '') + '>Send</button></form></section>';
  }
  function geminiContext() {
    const o = overall();
    const lines = ['You are "Gemini AI" inside DEFENSE TRACKER (by NDA_Wallah), a study app for Indian defence exams (NDA, AFCAT, IAF Agniveervayu, CDS, SSC).',
      'Reply in friendly Hinglish (Hindi in Latin script mixed with English) unless the user writes in another language. Be concise, exam-focused and practical. Use short headings and bullet points.',
      'Never invent recruitment dates, vacancies or deadlines. Use ONLY the official data below; if a date is not listed or is NOT ANNOUNCED, say it is not announced and point to the official website.',
      'Today (IST): ' + fmtDay(istDayKey(new Date())) + '.',
      '', 'STUDENT PROGRESS (progress types: ' + types().map(t => t.label).join(', ') + '; a chapter is complete when all are ticked):'];
    o.list.forEach(e => {
      lines.push('- Exam ' + e.name + ': ' + e.pct + '% (' + e.done + '/' + e.chapters + ' chapters complete)' + (X.examDates[e.name] ? ', her exam date ' + X.examDates[e.name] : ''));
      e.list.forEach(s => {
        const chs = (D().exams[e.name][s.name] || []);
        const pending = chs.filter(c => ticksOf(e.name, s.name, c).length < types().length).slice(0, 12);
        lines.push('  - ' + s.name + ': ' + s.pct + '%, ' + s.done + '/' + s.chapters + ' done, tests ' + s.testsDone + '/' + s.tests + (pending.length ? '; pending: ' + pending.join(', ') : ''));
      });
    });
    lines.push('Study streak: ' + streakNow() + ' days (best ' + bestStreak() + '), checked in today: ' + (checkedToday() ? 'yes' : 'no') + '.');
    lines.push('', 'OFFICIAL RECRUITMENT DATA (IST; null = NOT ANNOUNCED):');
    (REC.items || []).forEach(i => {
      lines.push('- ' + i.recruitmentName + ' [' + recStatus(i).l + ']: notification ' + (i.notificationReleased ? 'released ' + fmtDate(i.releaseDate) : 'not released' + (i.expectedNotificationDate ? ' (planned ' + fmtDate(i.expectedNotificationDate) + ')' : '')) +
        '; apply ' + fmtDate(i.applicationOpen) + ' to ' + fmtDate(i.applicationClose) + '; admit card ' + fmtDate(i.admitCardDate) + '; exam ' + fmtDate(i.examDate) + (i.examEndDate ? ' to ' + fmtDate(i.examEndDate) : '') + '; result ' + (i.resultDeclared && !i.resultDate ? 'declared' : fmtDate(i.resultDate)) + (i.tentative ? ' (tentative)' : '') + '. Source: ' + i.sourceUrl + (i.note ? '. Note: ' + i.note : ''));
    });
    lines.push('', 'STUDIO: this app itself builds PowerPoint (.pptx) decks, AI images and interactive HTML Canvas pages when the user writes e.g. "PPT bana do: <topic>", "image banao: <idea>" or "canvas bana do: <topic>". If they ask how, tell them to use those words or the 📊 PPT / 🎨 AI Image / 🖥️ Canvas chips.');
    lines.push('', 'APP ACTIONS: if the user asks you to change the app, append exactly one fenced block at the end of your reply:',
      '```action', '{"type":"set_theme","theme":"airforce|navy|army|ganga|ashoka|tiranga|amarjyoti"}', '```',
      'Other action types: {"type":"compact","on":true|false}, {"type":"navigate","page":"' + PAGES.map(p => p.id).join('|') + '"}, {"type":"checkin"}, {"type":"add_chapter","exam":"<existing exam>","subject":"<existing subject>","title":"<chapter>"}. Only use an action when the user clearly asks for it.');
    return lines.join('\n');
  }
  function runAction(a) {
    if (!a || typeof a !== 'object') return '';
    if (a.type === 'set_theme') { const t = THEMES.find(x => x.id === a.theme || x.name.toLowerCase() === String(a.theme || '').toLowerCase()); if (t) { X.settings.theme = t.id; saveX(); applyTheme(); return '✅ Theme: ' + t.name; } }
    if (a.type === 'compact') { X.settings.compact = !!a.on; saveX(); applyTheme(); return '✅ Compact mode ' + (a.on ? 'ON' : 'OFF'); }
    if (a.type === 'navigate' && PAGES.some(p => p.id === a.page)) { setTimeout(() => go(a.page), 600); return '✅ ' + a.page + ' khol raha hoon…'; }
    if (a.type === 'checkin') { if (checkedToday()) return 'ℹ️ Aaj ka check-in pehle hi ho chuka hai.'; window.checkInToday(); return '✅ Check-in ho gaya 🔥'; }
    if (a.type === 'add_chapter' && a.title) {
      const ex = D().exams[a.exam] ? a.exam : D().activeExam; const subs = D().exams[ex];
      const sub = subs[a.subject] ? a.subject : D().activeSubject in subs ? D().activeSubject : Object.keys(subs)[0];
      const title = String(a.title).trim().slice(0, 120);
      if (!title || subs[sub].includes(title)) return 'ℹ️ Chapter pehle se hai.';
      subs[sub].push(title); CORE.saveData(); CORE.renderAll(); logAct('chapter_add', 'Gemini ne chapter add kiya: ' + title + ' (' + sub + ')', {exam: ex, subject: sub});
      return '✅ “' + title + '” → ' + ex + ' / ' + sub;
    }
    return '';
  }
  function offlineCommand(q) {
    const s = q.toLowerCase();
    for (const t of THEMES) {
      const words = [t.id, t.name.toLowerCase(), t.name.toLowerCase().replace('indian ', '')];
      if (/theme|थीम|colou?r/.test(s) && words.some(w => s.includes(w))) return runAction({type: 'set_theme', theme: t.id});
    }
    if (/compact/.test(s)) return runAction({type: 'compact', on: !/(off|band|hatao|disable)/.test(s)});
    if (/check[\s-]?in|चेक/.test(s) && s.length < 40) return runAction({type: 'checkin'});
    for (const p of PAGES) if ((s.includes(p.id) || s.includes(p.label.toLowerCase())) && /(khol|open|dikhao|jao|go)/.test(s)) return runAction({type: 'navigate', page: p.id});
    return '';
  }
  async function sendChat(text) {
    text = String(text || '').trim(); if (!text || chatBusy) return;
    chat.push({role: 'user', text}); saveChat();
    const key = getKey();
    const off = offlineCommand(text);
    if (off && (!key || text.length < 40)) { chat.push({role: 'model', text: off}); saveChat(); render(true); scrollChat(); return; }
    if (!key) { chat.push({role: 'model', text: '🔑 Gemini API key save nahi hai. **Settings → Gemini AI** me apni free key daalo (aistudio.google.com/apikey). Tab tak main app commands chala sakta hoon: “theme army”, “compact on”, “calendar kholo”, “check-in”.', err: true}); saveChat(); render(true); scrollChat(); return; }
    if (!navigator.onLine) { chat.push({role: 'model', text: '📴 Internet nahi hai. Gemini ke liye online hona zaroori hai.', err: true}); saveChat(); render(true); scrollChat(); return; }
    const kind = studioIntent(text);
    if (kind) return runStudio(kind, text);
    chatBusy = true; render(true); scrollChat();
    try {
      const contents = chat.filter(m => !m.err).slice(-12).map(m => ({role: m.role === 'user' ? 'user' : 'model', parts: [{text: m.text}]}));
      const data = await textCall({system_instruction: {parts: [{text: geminiContext()}]}, contents, generationConfig: {temperature: 0.7, maxOutputTokens: 8192}}, 40000);
      const cand = data.candidates && data.candidates[0];
      let out = cand && cand.content && Array.isArray(cand.content.parts) ? cand.content.parts.map(p => p.text || '').join('').trim() : '';
      if (!out) throw new Error(cand && cand.finishReason ? 'Jawab block hua (' + cand.finishReason + ')' : 'Khali jawab aaya');
      let note = '';
      const m = out.match(/```action\s*([\s\S]*?)```/i);
      if (m) { out = out.replace(m[0], '').trim(); try { note = runAction(JSON.parse(m[1].trim())); } catch (e) { /* bad json */ } }
      chat.push({role: 'model', text: out + (note ? '\n\n' + note : '')});
    } catch (e) {
      chat.push({role: 'model', text: '⚠️ Gemini error: ' + (e && e.message ? e.message : e) + (/busy|high demand/i.test((e && e.message) || '') ? '' : '\n\nKey sahi hai? Settings me “Test key” dabao.'), err: true});
    } finally {
      chatBusy = false; saveChat();
      if (currentPage() === 'gemini') { render(true); scrollChat(); }
    }
  }
  function scrollChat() { const l = $('chat-log'); if (l) l.scrollTop = l.scrollHeight; }
  async function testKey() {
    const key = getKey(); const st = $('gem-status'); if (!key) return;
    if (st) { st.className = 'text-xs mt-2 text-slate-500'; st.textContent = 'Checking…'; }
    try {
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200&key=' + encodeURIComponent(key));
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error((d.error && d.error.message) || 'HTTP ' + r.status);
      if (st) { st.className = 'text-xs mt-2 text-green-700'; st.textContent = '✓ Key kaam kar rahi hai (••••' + key.slice(-4) + ')'; }
    } catch (e) { if (st) { st.className = 'text-xs mt-2 text-red-700'; st.textContent = '✗ ' + (e.message || e); } }
  }
  function printNotes(text) {
    const w = window.open('', '_blank');
    if (!w) { toast('Pop-up allow karo'); return; }
    w.document.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>Defense Tracker Notes</title><style>body{font-family:Inter,Arial,sans-serif;max-width:760px;margin:24px auto;padding:0 18px;color:#17243b;line-height:1.55}h1{font-size:20px;color:#09265c;border-bottom:4px solid;border-image:linear-gradient(90deg,#ff9933 33%,#fff 33% 66%,#138808 66%) 1;padding-bottom:6px}h4{margin:14px 0 4px;color:#09265c}li{margin:2px 0 2px 18px}pre{background:#f1f5f9;padding:8px;white-space:pre-wrap}footer{margin-top:24px;font-size:11px;color:#64748b}</style></head><body><h1>🇮🇳 Defense Tracker — Study Notes</h1><div>' + md(text) + '</div><footer>Generated with Gemini AI · ' + esc(fmtDay(CORE.todayKey())) + ' · Jai Hind</footer><script>window.onload=function(){window.print()}<\/script></body></html>');
    w.document.close();
  }

  // ---- Gemini Studio (v6.1): PPT (.pptx) · AI Image · Canvas — all with HER OWN key from localStorage
  const GAPI = 'https://generativelanguage.googleapis.com/v1beta/models/';
  const PPTX_CDN = 'https://cdn.jsdelivr.net/npm/pptxgenjs@4.0.1/dist/pptxgen.bundle.js';
  // Gemini image models that answer generateContent with inline image data (cheapest first). Dec 2026: none of them
  // has a free tier — a free key gets 429/403 "limit: 0" — so that case gets a clear message instead of a crash.
  const IMG_MODELS = ['gemini-3.1-flash-lite-image', 'gemini-nano-banana-3', 'gemini-nano-banana-2.1', 'gemini-2.5-flash-image'];
  let imgModelOk = '';
  const artMem = {}; // image data URLs live only in memory (too big for sessionStorage)
  let busyLabel = '';
  const STUDIO = [
    {v: 'ppt', label: '📊 PPT banao', fill: 'PPT bana do: '},
    {v: 'image', label: '🎨 AI Image', fill: 'Image banao: '},
    {v: 'canvas', label: '🖥️ Canvas', fill: 'Canvas bana do (interactive quiz / flashcards / notes): '}
  ];
  function studioIntent(q) {
    const s = q.toLowerCase().trim();
    if (/^\/?canvas\b/.test(s) || /\bcanvas\b|कैनवास|\bflash\s?cards?\b|\binteractive\s+(quiz|notes|page|diagram)|\bhtml\s+(page|bana|me|mein)|\bmini\s+(app|page)\b/.test(s)) return 'canvas';
    if (/^\/?(ppt|pptx|slides?)\b/.test(s) || /\b(ppt|pptx|powerpoint|power\s+point|presentation|slide\s*deck)\b|पीपीटी|प्रेजेंटेशन|स्लाइड/.test(s) || /\bslides?\b.*\b(bana|banao|banado|bana\s+do|create|make|generate)\b/.test(s)) return 'ppt';
    if (/^\/?(image|img|photo|picture|poster)\b/.test(s)) return 'image';
    if (/\b(image|img|photo|picture|pic|poster|wallpaper|tasveer|tasvir|chitra|drawing|illustration)\b|इमेज|फोटो|तस्वीर|चित्र|पोस्टर/.test(s) && /\b(bana\w*|generate|create|draw|make|design|chahiye)\b|बना/.test(s)) return 'image';
    return '';
  }
  function themeColors() {
    const cs = getComputedStyle(document.documentElement);
    const th = THEMES.find(t => t.id === (X.settings.theme || 'tiranga')) || THEMES.find(t => t.id === 'tiranga');
    const g = (n, f) => { const v = cs.getPropertyValue(n).trim(); return /^#[0-9a-f]{6}$/i.test(v) ? v.toUpperCase() : f; };
    const tir = !X.settings.theme || X.settings.theme === 'tiranga';
    return {tiranga: tir, name: th.name, dark: g('--t-dark', '#09265C'), primary: g('--t-primary', tir ? '#13306B' : th.c1), accent: g('--t-accent', tir ? '#FF8A24' : th.c2), green: '#16852C', ink: '#17243B', paper: '#FFF8EB'};
  }
  async function gemCall(model, body, ms) {
    const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), ms || 120000);
    let res; try { res = await fetch(GAPI + encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(getKey()), {signal: ac.signal, method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
    } catch (err) { const e = new Error(err && err.name === 'AbortError' ? 'timeout (high demand)' : 'Network error: ' + (err && err.message || err)); e.status = 503; e.gstatus = 'UNAVAILABLE'; throw e; } finally { clearTimeout(tm); }
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.error) { const e = new Error((data.error && data.error.message) || ('HTTP ' + res.status)); e.status = res.status || (data.error && data.error.code) || 0; e.gstatus = (data.error && data.error.status) || ''; throw e; }
    return data;
  }
  const partsOf = d => { const c = d && d.candidates && d.candidates[0]; return c && c.content && Array.isArray(c.content.parts) ? c.content.parts : []; };
  const textOf = d => partsOf(d).map(p => p.text || '').join('').trim();
  function parseJsonLoose(t) {
    t = String(t || '').trim();
    const f = t.match(/```(?:json)?\s*([\s\S]*?)```/i); if (f) t = f[1].trim();
    try { return JSON.parse(t); } catch (e) { /* fall through */ }
    const a = t.indexOf('{'), b = t.lastIndexOf('}');
    if (a >= 0 && b > a) { try { return JSON.parse(t.slice(a, b + 1)); } catch (e) { /* ignore */ } }
    return null;
  }
  const clip = (v, n) => String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, n);
  function normDeck(j, topic) {
    if (!j || typeof j !== 'object') return null;
    const raw = Array.isArray(j.slides) ? j.slides : [];
    const slides = raw.slice(0, 14).map(s => ({
      title: clip(s && (s.title || s.heading), 90) || 'Slide',
      bullets: (Array.isArray(s && (s.bullets || s.points)) ? (s.bullets || s.points) : []).map(b => clip(b, 180)).filter(Boolean).slice(0, 7),
      notes: clip(s && s.notes, 600)
    })).filter(s => s.title || s.bullets.length);
    if (!slides.length) return null;
    return {title: clip(j.title, 90) || clip(topic, 90) || 'Presentation', subtitle: clip(j.subtitle, 140), slides};
  }
  function studioErr(e, what) {
    const m = String((e && e.message) || e || ''); const st = (e && e.status) || 0;
    if (st === 429 || /quota|RESOURCE_EXHAUSTED|rate limit/i.test(m)) {
      if (what === 'image') return '🎨 **Image nahi ban paayi.** Aapki Gemini key ke free tier me image generation allowed nahi hai (Google ne saare image models sirf billing-enabled / paid keys ke liye rakhe hain), ya aaj ki limit khatam ho gayi.\n\n*English:* Image generation is not available on free-tier Gemini keys (or the quota is used up). Enable billing for this key in Google AI Studio to use it.\n\nTab tak **🖥️ Canvas** se diagram / flashcards bana sakte ho — wo free key par chalta hai.';
      return '⏳ Gemini ki limit abhi poori ho gayi (quota / rate limit). 1 minute baad dobara try karo.\n\n*English:* Quota or rate limit reached — try again in a minute.';
    }
    if (st === 403 || /PERMISSION_DENIED|billing|not available|not supported in your|free tier/i.test(m)) {
      if (what === 'image') return '🎨 **Image nahi ban paayi.** Is key par Gemini image model allowed nahi hai — free keys par image generation band hai, billing enable karni padti hai (aistudio.google.com).\n\n*English:* This key can\'t use Gemini image models — they need a billing-enabled (paid) key.\n\nDetail: ' + m;
      return '🔒 Is key ko permission nahi mili: ' + m;
    }
    if (st === 400 && /API key not valid|API_KEY_INVALID/i.test(m)) return '🔑 Gemini key galat hai. Settings → Gemini AI me sahi key save karo.\n\n*English:* Your Gemini API key is invalid.';
    if (/Failed to fetch|NetworkError|load failed/i.test(m)) return '📴 Network error — internet check karo aur dobara bhejo.\n\n*English:* Network error, please check your connection.';
    return '⚠️ Gemini error: ' + m;
  }
  const textModel = () => X.settings.geminiModel || 'gemini-3.5-flash';
  // v6.2: Google retires older models for new keys (e.g. gemini-2.5-flash → 404). Try the saved model, then newer ones, and remember the one that works.
  const TEXT_MODELS = ['gemini-3.5-flash', 'gemini-3.5-flash-lite', 'gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-2.5-flash'];
  let busyUntil = {};   // model -> time; skip a busy model for 3 min this session
  async function textCall(body, ms) {
    const now = Date.now();
    let list = [textModel()].concat(TEXT_MODELS.filter(m => m !== textModel()));
    list = list.filter(m => !(busyUntil[m] > now)).concat(list.filter(m => busyUntil[m] > now));
    let last, sawBusy = false;
    const gone = e => e.status === 404 || e.gstatus === 'NOT_FOUND' || /no longer available|not found|not supported/i.test(e.message || '');
    const busy = e => e.status === 503 || e.status === 500 || e.status === 429 && /high demand|overloaded/i.test(e.message || '') || e.gstatus === 'UNAVAILABLE' || e.gstatus === 'INTERNAL' || /high demand|overloaded|try again later|unavailable|timeout/i.test(e.message || '');
    for (const m of list) {
      try { const d = await gemCall(m, body, ms); if (m !== X.settings.geminiModel && !sawBusy) { X.settings.geminiModel = m; saveX(); } return d; }
      catch (e) {
        last = e;
        if (gone(e)) continue;                                   // model retired → next model, remember the working one
        if (busy(e)) { sawBusy = true; busyUntil[m] = Date.now() + 180000; continue; } // busy/slow → next model right away
        throw e;                                                 // key / quota / safety errors → show as is
      }
    }
    if (last && busy(last)) last.message = 'Gemini ke servers abhi bahut busy hain (high demand). 1-2 minute baad dobara bhejo.';
    throw last;
  }

  async function makePpt(q) {
    const c = themeColors();
    const d = await textCall({
      contents: [{role: 'user', parts: [{text: 'Create a presentation for an Indian defence-exam aspirant (NDA/AFCAT/IAF/CDS/SSC) on this request: "' + q + '".\n' +
        'Return ONLY JSON, no markdown: {"title":"…","subtitle":"…","slides":[{"title":"…","bullets":["…"],"notes":"…"}]}.\n' +
        'Rules: 6 to 10 content slides (the title slide is separate), 3 to 6 short bullets each (max ~15 words), exam-focused facts, last slide = quick revision / key takeaways. ' +
        'Language: same as the request (Hinglish if the request is Hinglish). Never invent recruitment dates. notes = 1-2 lines of speaker notes.'}]}],
      generationConfig: {temperature: 0.6, maxOutputTokens: 8192, responseMimeType: 'application/json'}
    });
    const deck = normDeck(parseJsonLoose(textOf(d)), q.replace(/\b(ppt|pptx|presentation|slides?|bana\s*do|banao|bana|create|make|on|par|pe)\b/gi, ' '));
    if (!deck) throw new Error('Slides ka JSON samajh nahi aaya — dobara try karo');
    deck.theme = {dark: c.dark, primary: c.primary, accent: c.accent, tiranga: c.tiranga, name: c.name};
    return deck;
  }
  let pptxLib = null;
  function loadPptx() {
    if (window.PptxGenJS) return Promise.resolve(window.PptxGenJS);
    if (pptxLib) return pptxLib;
    pptxLib = new Promise((ok, bad) => {
      const s = document.createElement('script'); s.src = PPTX_CDN; s.async = true; s.crossOrigin = 'anonymous';
      s.onload = () => window.PptxGenJS ? ok(window.PptxGenJS) : bad(new Error('PptxGenJS load nahi hua'));
      s.onerror = () => { pptxLib = null; s.remove(); bad(new Error('PPT library load nahi hui (internet check karo)')); };
      document.head.appendChild(s);
    });
    return pptxLib;
  }
  const hx = v => String(v || '').replace('#', '').toUpperCase();
  async function buildPptx(deck) {
    const P = await loadPptx();
    const t = deck.theme || themeColors();
    const pptx = new P(); pptx.layout = 'LAYOUT_WIDE'; pptx.author = 'Defense Tracker · Gemini AI'; pptx.title = deck.title; pptx.company = 'NDA Wallah';
    const W = 13.333, H = 7.5, font = 'Calibri';
    const strip = s => {
      if (t.tiranga) { s.addShape('rect', {x: 0, y: H - 0.12, w: W / 3, h: 0.12, fill: {color: 'FF9933'}, line: {color: 'FF9933'}}); s.addShape('rect', {x: W / 3, y: H - 0.12, w: W / 3, h: 0.12, fill: {color: 'FFFFFF'}, line: {color: 'FFFFFF'}}); s.addShape('rect', {x: 2 * W / 3, y: H - 0.12, w: W / 3, h: 0.12, fill: {color: '138808'}, line: {color: '138808'}}); }
      else s.addShape('rect', {x: 0, y: H - 0.12, w: W, h: 0.12, fill: {color: hx(t.accent)}, line: {color: hx(t.accent)}});
    };
    const s0 = pptx.addSlide(); s0.background = {color: hx(t.dark)};
    s0.addShape('rect', {x: 0, y: 0, w: 0.25, h: H, fill: {color: hx(t.accent)}, line: {color: hx(t.accent)}});
    s0.addText('DEFENSE TRACKER · JAI HIND', {x: 0.8, y: 1.2, w: 11.5, h: 0.4, fontFace: font, fontSize: 14, bold: true, color: hx(t.accent), charSpacing: 4});
    s0.addText(deck.title, {x: 0.8, y: 1.9, w: 11.7, h: 2.2, fontFace: font, fontSize: 40, bold: true, color: 'FFFFFF', valign: 'top', fit: 'shrink'});
    if (deck.subtitle) s0.addText(deck.subtitle, {x: 0.8, y: 4.3, w: 11.5, h: 1, fontFace: font, fontSize: 18, color: 'E2E8F0', valign: 'top'});
    s0.addText('Generated with Gemini AI · ' + fmtDay(CORE.todayKey()), {x: 0.8, y: 6.5, w: 11.5, h: 0.4, fontFace: font, fontSize: 11, color: 'CBD5E1'});
    strip(s0);
    deck.slides.forEach((sl, i) => {
      const s = pptx.addSlide(); s.background = {color: 'FFFFFF'};
      s.addShape('rect', {x: 0, y: 0, w: W, h: 1.15, fill: {color: hx(t.dark)}, line: {color: hx(t.dark)}});
      s.addShape('rect', {x: 0, y: 1.15, w: W, h: 0.07, fill: {color: hx(t.accent)}, line: {color: hx(t.accent)}});
      s.addText(sl.title, {x: 0.6, y: 0.15, w: 11.4, h: 0.85, fontFace: font, fontSize: 28, bold: true, color: 'FFFFFF', valign: 'middle', fit: 'shrink'});
      s.addText(String(i + 1), {x: 12.1, y: 0.3, w: 0.8, h: 0.55, fontFace: font, fontSize: 16, bold: true, color: hx(t.dark), align: 'center', valign: 'middle', fill: {color: hx(t.accent)}});
      if (sl.bullets.length) s.addText(sl.bullets.map(b => ({text: b, options: {bullet: {code: '25A0'}, breakLine: true, paraSpaceAfter: 10}})), {x: 0.7, y: 1.6, w: 11.9, h: 5.1, fontFace: font, fontSize: 20, color: '17243B', valign: 'top', fit: 'shrink'});
      s.addText('Defense Tracker · ' + deck.title, {x: 0.6, y: 6.95, w: 9, h: 0.3, fontFace: font, fontSize: 10, color: '64748B'});
      if (sl.notes) s.addNotes(sl.notes);
      strip(s);
    });
    return pptx.write({outputType: 'blob'});
  }
  function saveBlob(blob, name) {
    const u = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 4000);
  }
  const fileSafe = s => (String(s || 'file').replace(/[^\w\u0900-\u097F\- ]+/g, '').trim().replace(/\s+/g, '-').slice(0, 60) || 'file');
  async function downloadPpt(deck) {
    toast('📊 .pptx ban rahi hai…');
    try { const b = await buildPptx(deck); saveBlob(b, fileSafe(deck.title) + '.pptx'); toast('✅ ' + fileSafe(deck.title) + '.pptx download'); return true; }
    catch (e) { console.warn(e); toast('⚠️ ' + (e.message || e)); return false; }
  }

  async function makeImage(q) {
    const prompt = q.replace(/^\/?(image|img)\s*[:\-]?\s*/i, '').trim() || q;
    const body = {contents: [{role: 'user', parts: [{text: 'Generate an image: ' + prompt + '\n(Context: study / motivation visual for an Indian defence-exam aspirant. No text unless asked.)'}]}], generationConfig: {responseModalities: ['TEXT', 'IMAGE']}};
    const list = imgModelOk ? [imgModelOk] : IMG_MODELS; let last = null;
    for (const m of list) {
      try {
        const d = await gemCall(m, body);
        const p = partsOf(d).find(x => (x.inlineData || x.inline_data) && (x.inlineData || x.inline_data).data);
        if (!p) { const c = d.candidates && d.candidates[0]; const tx = textOf(d); throw Object.assign(new Error(tx ? 'Image ki jagah text aaya: ' + tx.slice(0, 200) : 'Image nahi aayi' + (c && c.finishReason ? ' (' + c.finishReason + ')' : '')), {status: 200}); }
        const inl = p.inlineData || p.inline_data; imgModelOk = m;
        return {url: 'data:' + (inl.mimeType || inl.mime_type || 'image/png') + ';base64,' + inl.data, mime: inl.mimeType || inl.mime_type || 'image/png', model: m, prompt, caption: textOf(d)};
      } catch (e) {
        last = e;
        // model missing / renamed → try the next one; anything else (quota, billing, bad key) is final
        if (!(e.status === 404 || /not found|is not supported for generateContent|NOT_FOUND|unknown model/i.test(e.message))) throw e;
      }
    }
    throw last || new Error('Koi image model available nahi');
  }

  function canvasDoc(html, title) {
    let h = String(html || '').trim();
    const f = h.match(/```(?:html)?\s*([\s\S]*?)```/i); if (f) h = f[1].trim();
    const i = h.search(/<!doctype html|<html/i); if (i > 0) h = h.slice(i);
    if (!/<html[\s>]/i.test(h)) h = '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(title || 'Canvas') + '</title></head><body>' + h + '</body></html>';
    return h;
  }
  // CSP inside the sandboxed frame: no network at all (no CDN, no tracking, no data leaving the page)
  const CANVAS_CSP = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data: blob:; font-src data:; media-src data: blob:">';
  const frameDoc = h => /<head[^>]*>/i.test(h) ? h.replace(/<head[^>]*>/i, m => m + CANVAS_CSP) : CANVAS_CSP + h;
  async function makeCanvas(q) {
    const c = themeColors();
    const d = await textCall({
      contents: [{role: 'user', parts: [{text: 'Build a single self-contained HTML page (one file: inline <style> and inline <script> only) for this request from an Indian defence-exam aspirant: "' + q + '".\n' +
        'It can be study notes, an interactive quiz with score, flashcards that flip, a timeline, or a diagram made with HTML/CSS/inline SVG — pick what fits.\n' +
        'Rules: NO external resources at all (no CDN, no fonts, no images from URLs, no fetch); do NOT use alert/confirm/prompt or localStorage; mobile-first, readable at 360px wide; ' +
        'colours: dark ' + c.dark + ', primary ' + c.primary + ', accent ' + c.accent + ' on a light background; system-ui font. Content language: same as the request (Hinglish if Hinglish). Facts must be accurate and exam-focused.\n' +
        'Return ONLY the full HTML document starting with <!DOCTYPE html>.'}]}],
      generationConfig: {temperature: 0.7, maxOutputTokens: 16384}
    });
    const raw = textOf(d); if (!raw) throw new Error('Khali jawab aaya');
    const title = clip(q.replace(/\b(canvas|bana\s*do|banao|bana|create|make)\b/gi, ' ').replace(/[:\-]+/g, ' '), 60) || 'Canvas';
    return {html: canvasDoc(raw, title), title};
  }

  async function runStudio(kind, text) {
    busyLabel = kind === 'ppt' ? '📊 Slides bana raha hoon…' : kind === 'image' ? '🎨 Image bana raha hoon…' : '🖥️ Canvas bana raha hoon…';
    chatBusy = true; render(true); scrollChat();
    let autoDeck = null;
    try {
      if (kind === 'ppt') {
        const deck = await makePpt(text);
        chat.push({role: 'model', text: '📊 **' + deck.title + '** — ' + (deck.slides.length + 1) + ' slides ready (' + deck.theme.name + ' theme). .pptx download ho rahi hai; neeche preview hai.', art: {type: 'ppt', deck}});
        autoDeck = deck;
      } else if (kind === 'image') {
        const r = await makeImage(text); const id = 'img' + Date.now().toString(36);
        artMem[id] = r.url;
        chat.push({role: 'model', text: '🎨 Image ready' + (r.caption ? ' — ' + clip(r.caption, 200).replace(/[.!\s]+$/, '') : '') + '.', art: {type: 'img', id, prompt: clip(r.prompt, 200), mime: r.mime, model: r.model}});
      } else {
        const r = await makeCanvas(text);
        chat.push({role: 'model', text: '🖥️ **Canvas: ' + r.title + '** — neeche live preview. Full screen, .html download ya code copy kar sakte ho.', art: {type: 'html', html: r.html, title: r.title}});
      }
    } catch (e) {
      console.warn('Gemini studio', e);
      chat.push({role: 'model', text: studioErr(e, kind), err: true});
    } finally {
      chatBusy = false; busyLabel = ''; saveChat();
      if (currentPage() === 'gemini') { render(true); scrollChat(); }
    }
    if (autoDeck) downloadPpt(autoDeck);
  }

  function artHtml(m, i) {
    const a = m.art; if (!a) return '';
    const btn = (act, label) => '<button data-act="' + act + '" data-i="' + i + '" class="resource-btn text-[11px]">' + label + '</button>';
    if (a.type === 'ppt' && a.deck) {
      const t = a.deck.theme || themeColors();
      const card = (inner, bg) => '<div class="art-slide" style="flex:0 0 auto;width:230px;aspect-ratio:16/9;border-radius:10px;overflow:hidden;position:relative;background:' + bg + ';box-shadow:0 2px 8px rgba(0,0,0,.15);border:1px solid rgba(0,0,0,.08);font-family:inherit;text-align:left">' + inner +
        '<div style="position:absolute;left:0;right:0;bottom:0;height:4px;background:' + (t.tiranga ? 'linear-gradient(90deg,#ff9933 33%,#fff 33% 66%,#138808 66%)' : esc(t.accent)) + '"></div></div>';
      const slides = [card('<div style="position:absolute;left:0;top:0;bottom:0;width:5px;background:' + esc(t.accent) + '"></div><div style="padding:12px 12px 12px 16px;color:#fff"><div style="font-size:7px;letter-spacing:.15em;font-weight:800;color:' + esc(t.accent) + '">DEFENSE TRACKER · JAI HIND</div><div style="font-size:14px;font-weight:900;line-height:1.2;margin-top:6px">' + esc(a.deck.title) + '</div><div style="font-size:9px;opacity:.8;margin-top:4px">' + esc(a.deck.subtitle) + '</div></div>', esc(t.dark))]
        .concat(a.deck.slides.map((s, k) => card('<div style="background:' + esc(t.dark) + ';color:#fff;font-size:10px;font-weight:800;padding:6px 8px;border-bottom:2px solid ' + esc(t.accent) + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + (k + 1) + '. ' + esc(s.title) + '</div><ul style="margin:5px 8px;padding-left:12px;font-size:8.5px;line-height:1.35;color:#17243b">' + s.bullets.slice(0, 5).map(b => '<li style="list-style:square">' + esc(b) + '</li>').join('') + '</ul>', '#fff')));
      return '<div class="art-ppt mt-2"><div class="flex gap-2 overflow-x-auto pb-2" style="max-width:100%">' + slides.join('') + '</div><div class="flex flex-wrap gap-2 mt-1">' + btn('art-pptx', '⬇️ Download .pptx') + btn('art-copy', '📋 Outline copy') + '</div></div>';
    }
    if (a.type === 'img') {
      const u = artMem[a.id];
      if (!u) return '<p class="text-[11px] text-slate-500 mt-1">(Image page reload ke baad memory se hat gayi — dobara banwa lo.)</p>';
      return '<div class="art-img mt-2"><img src="' + esc(u) + '" alt="' + esc(a.prompt) + '" style="max-width:100%;max-height:420px;border-radius:12px;display:block;box-shadow:0 2px 10px rgba(0,0,0,.18)"><div class="flex flex-wrap gap-2 mt-2">' + btn('art-img-dl', '⬇️ Download') + '</div></div>';
    }
    if (a.type === 'html' && a.html) {
      return '<div class="art-canvas mt-2"><iframe class="canvas-frame" title="' + esc(a.title || 'Canvas') + '" sandbox="allow-scripts" referrerpolicy="no-referrer" loading="lazy" srcdoc="' + esc(frameDoc(a.html)) + '" style="width:100%;height:380px;border:1px solid rgba(15,35,75,.15);border-radius:12px;background:#fff;display:block"></iframe>' +
        '<div class="flex flex-wrap gap-2 mt-2">' + btn('art-full', '⛶ Open full screen') + btn('art-html-dl', '⬇️ Download .html') + btn('art-copy', '📋 Copy code') + '</div></div>';
    }
    return '';
  }
  function openCanvasFull(a) {
    const old = $('canvas-full'); if (old) old.remove();
    const o = document.createElement('div'); o.id = 'canvas-full';
    o.setAttribute('style', 'position:fixed;inset:0;z-index:9999;background:#0b1220;display:flex;flex-direction:column');
    o.innerHTML = '<div style="display:flex;align-items:center;gap:8px;padding:8px 12px;color:#fff;font:600 13px system-ui,sans-serif"><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">🖥️ ' + esc(a.title || 'Canvas') + '</span><button type="button" data-x="close" style="background:#fff;color:#0b1220;border-radius:10px;padding:6px 12px;font-weight:800">✕ Close</button></div>' +
      '<iframe sandbox="allow-scripts" referrerpolicy="no-referrer" title="' + esc(a.title || 'Canvas') + '" style="flex:1;width:100%;border:0;background:#fff"></iframe>';
    o.querySelector('iframe').srcdoc = frameDoc(a.html);
    const close = () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); o.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = ev => { if (ev.key === 'Escape') close(); };
    o.querySelector('[data-x="close"]').addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(o);
    if (o.requestFullscreen) o.requestFullscreen().catch(() => {});
  }
  const deckOutline = d => '# ' + d.title + (d.subtitle ? '\n' + d.subtitle : '') + '\n\n' + d.slides.map((s, k) => '## ' + (k + 1) + '. ' + s.title + '\n' + s.bullets.map(b => '- ' + b).join('\n')).join('\n\n');
  function copyText(t, ok) { if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => toast(ok || 'Copied'), () => toast('Copy nahi hua')); else toast('Copy nahi hua'); }
  const STUDIO_ACT = {
    'chat-studio': el => { const s = STUDIO.find(x => x.v === el.dataset.v); const ta = $('chat-in'); if (!s || !ta) return; ta.value = s.fill; ta.focus(); try { ta.setSelectionRange(ta.value.length, ta.value.length); } catch (e) { /* ignore */ } },
    'art-pptx': el => { const m = chat[Number(el.dataset.i)]; if (m && m.art && m.art.deck) downloadPpt(m.art.deck); },
    'art-img-dl': el => {
      const m = chat[Number(el.dataset.i)]; const u = m && m.art && artMem[m.art.id]; if (!u) return toast('Image memory me nahi hai');
      fetch(u).then(r => r.blob()).then(b => saveBlob(b, 'defense-tracker-' + fileSafe(m.art.prompt).slice(0, 40) + '.' + ((m.art.mime || '').split('/')[1] || 'png').replace('jpeg', 'jpg')));
    },
    'art-html-dl': el => { const m = chat[Number(el.dataset.i)]; if (m && m.art && m.art.html) saveBlob(new Blob([m.art.html], {type: 'text/html'}), fileSafe(m.art.title) + '.html'); },
    'art-copy': el => { const m = chat[Number(el.dataset.i)]; if (!m || !m.art) return; copyText(m.art.type === 'ppt' ? deckOutline(m.art.deck) : m.art.html, m.art.type === 'ppt' ? 'Outline copied' : 'HTML code copied'); },
    'art-full': el => { const m = chat[Number(el.dataset.i)]; if (m && m.art && m.art.html) openCanvasFull(m.art); }
  };

  // ---- About
  function pageAbout() {
    return '<section class="card p-5 mb-4 text-center"><div id="about-logo" class="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center about-logo"></div>' +
      '<h2 class="text-2xl font-black" style="color:#0b1f4d">DEFENSE TRACKER</h2><p class="text-xs font-extrabold tracking-widest text-amber-700 mt-1">JAI HIND 🇮🇳</p>' +
      '<p class="text-sm text-slate-600 mt-3">Your all-in-one platform to organise defence exam preparation, monitor study progress and stay informed about recruitment updates.</p></section>' +
      '<section class="card p-4 mb-4"><div class="flex items-center justify-between gap-2 mb-2"><span class="badge badge-orange">⚡ Powered by NDA Wallah</span><span class="text-[10px] text-slate-500">© 2026 NDA Wallah</span></div>' +
      '<p class="text-sm font-extrabold text-slate-800">Prepare for the NDA with a clear plan.</p><p class="text-xs text-slate-600 mt-1">Batches (NDA &amp; Yaara), books, and study resources for hardworking NDA aspirants — sab problems ka solution, all in one place.</p>' +
      '<div class="flex flex-wrap gap-2 mt-3"><a class="btn-navy rounded-xl px-3 py-2 text-xs font-bold" href="https://ndawallah.github.io/my-website/" target="_blank" rel="noopener noreferrer">🌐 NDA Wallah Website</a><a class="resource-btn" href="https://ndawallah.github.io/my-website/batches.html" target="_blank" rel="noopener noreferrer">Batches</a><a class="resource-btn" href="https://ndawallah.github.io/my-website/books.html" target="_blank" rel="noopener noreferrer">Books</a><a class="resource-btn" href="https://t.me/NDAWallahofficial" target="_blank" rel="noopener noreferrer">✈️ @NDAWallahofficial</a></div></section>' +
      '<section class="card p-4 mb-4">' + head('🧭', 'Is app me kya hai', '') + '<ul class="text-xs text-slate-700 space-y-1 list-disc pl-4"><li><b>Home</b> — exams, subjects, chapters (PW / RWA / YouTube / Tests), PDF notes, tests, streak, backup</li><li><b>Dashboard, Exam Tracker, Study Progress, Weekly Analytics</b> — aapka progress ek nazar me</li><li><b>Recruitment Updates, Calendar, Notification Centre</b> — sirf official, verified dates (IST); unknown = NOT ANNOUNCED</li><li><b>Library</b> — shared resources, notification PDFs, aapki PDFs, saved links</li><li><b>Settings</b> — 7 themes, Compact Mode, alerts, Gemini AI key</li></ul>' +
      '<p class="text-[11px] text-slate-500 mt-3">Study data sirf aapke phone/browser me rehta hai. Regular Backup lein.</p><p class="text-[11px] text-slate-500 mt-1">Version ' + esc(document.getElementById('ver') ? document.getElementById('ver').textContent : '') + ' · Recruitment: ' + sourceLine() + '</p></section>' +
      '<div class="card p-3 mb-4 text-xs text-slate-500">Defense Tracker is an independent educational platform and is not affiliated with any government organisation. Always confirm dates on the official website.</div>';
  }

  // ---------------------------------------------------------------- render + events
  const RENDER = {dashboard: pageDashboard, exams: pageExams, recruitment: pageRecruitment, study: pageStudy, library: pageLibrary, calendar: pageCalendar, analytics: pageAnalytics, notifications: pageNotifications, gemini: pageGemini, settings: pageSettings, about: pageAbout};
  let lastPage = null;
  function render(keepScroll) {
    const id = currentPage(); const changed = id !== lastPage; lastPage = id;
    renderNav(id);
    $('page-home').hidden = id !== 'home';
    const root = $('page-root');
    if (id === 'home') { root.hidden = true; root.innerHTML = ''; }
    else {
      const y = window.scrollY;
      root.hidden = false;
      try { root.innerHTML = '<div class="page-in">' + RENDER[id]() + '</div>'; }
      catch (e) { console.error(e); root.innerHTML = '<div class="card p-4 text-sm text-red-700">Ye section load nahi hua: ' + esc(e.message) + '</div>'; }
      if (id === 'library') fillMyLibrary();
      if (id === 'about' && $('about-logo') && $('logo')) $('about-logo').innerHTML = $('logo').innerHTML;
      if (id === 'gemini') { const f = $('chat-form'); if (f) f.addEventListener('submit', ev => { ev.preventDefault(); const v = $('chat-in').value; $('chat-in').value = ''; sendChat(v); }); const ta = $('chat-in'); if (ta) ta.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit')); } }); scrollChat(); }
      if (keepScroll && !changed) window.scrollTo(0, y);
      if (id === 'recruitment' && recFocus) { const el = document.getElementById('rec-' + recFocus); if (el) setTimeout(() => el.scrollIntoView({block: 'center'}), 50); recFocus = ''; }
    }
    if (changed && !keepScroll) { const nav = $('section-nav'); const top = nav.getBoundingClientRect().top + window.scrollY - (document.querySelector('.hdr').offsetHeight || 0) - 8; if (window.scrollY > top) window.scrollTo(0, Math.max(0, top)); }
    if (id === 'home') CORE.renderAll();
    updateBadges();
  }

  function markRead(id) { if (id) { X.notifRead[id] = new Date().toISOString(); saveX(); } }
  const ACT = {
    'go': el => { markRead(el.dataset.nid); go(el.dataset.v); },
    'checkin': () => { window.checkInToday(); render(true); },
    'open-item': el => { markRead(el.dataset.nid); recFilter = 'All'; recFocus = el.dataset.id; go('recruitment'); },
    'open-exam': el => { if (D().exams[el.dataset.exam]) window.switchExam(el.dataset.exam); go('home'); },
    'open-subject': el => { if (D().exams[el.dataset.exam]) { window.switchExam(el.dataset.exam); if (D().exams[el.dataset.exam][el.dataset.subject]) window.switchSubject(el.dataset.subject); } go('home'); },
    'clear-exam-date': el => { delete X.examDates[el.dataset.exam]; saveX(); render(true); },
    'add-template': el => {
      const t = (REC.templates || []).find(x => x.id === el.dataset.id); if (!t) return;
      let name = t.name;
      if (D().exams[name]) { name = prompt('"' + t.name + '" naam ka exam pehle se hai. Naye exam ka naam likho:', t.name + ' (Template)'); if (!name || !name.trim()) return; name = name.trim(); if (D().exams[name]) return alert('Ye exam pehle se hai.'); }
      if (!confirm('"' + name + '" exam ' + (t.subjects || []).length + ' subjects ke saath add karein?')) return;
      const subs = {}; (t.subjects || []).forEach(s => { if (s && s.name) subs[s.name] = (s.chapters || []).filter(c => typeof c === 'string'); });
      if (!Object.keys(subs).length) subs['New Subject'] = [];
      D().exams[name] = subs; CORE.saveData(); CORE.renderAll(); logAct('exam_add', 'Template se exam add: ' + name); toast('✓ ' + name + ' add ho gaya'); render(true);
    },
    'refresh-rec': () => { toast('Refreshing…'); fetchRecruitment().then(() => toast(recSource === 'live' ? '✓ Latest updates load ho gaye' : 'Live load nahi hua — saved data dikh raha hai')); },
    'rec-filter': el => { recFilter = el.dataset.v; render(true); },
    'go-home-lib': () => { go('home'); setTimeout(() => { const s = $('subject-tools'); if (s) s.scrollIntoView({block: 'start'}); }, 80); },
    'open-pdf': el => CORE.openSubjectPDF(Number(el.dataset.id)),
    'add-link': () => {
      const title = $('lnk-title').value.trim(), url = $('lnk-url').value.trim(), tag = $('lnk-tag').value.trim();
      if (!title) return toast('Title likho'); if (!/^https?:\/\/\S+$/i.test(url)) return toast('Sahi link daalo (https://…)');
      X.links.unshift({id: 'l' + Date.now().toString(36), title, url, tag, at: new Date().toISOString()}); saveX(); logAct('link_add', 'Link save: ' + title); render(true);
    },
    'del-link': el => { if (!confirm('Ye link delete karein?')) return; X.links = X.links.filter(l => l.id !== el.dataset.id); saveX(); render(true); },
    'cal-prev': () => { calM--; if (calM < 0) { calM = 11; calY--; } calSel = ''; render(true); },
    'cal-next': () => { calM++; if (calM > 11) { calM = 0; calY++; } calSel = ''; render(true); },
    'cal-today': () => { const t = keyToDate(CORE.todayKey()); calY = t.getFullYear(); calM = t.getMonth(); calSel = CORE.todayKey(); render(true); },
    'cal-day': el => { calSel = calSel === el.dataset.k ? '' : el.dataset.k; render(true); },
    'add-rem': () => {
      const title = $('rem-title').value.trim(), date = $('rem-date').value;
      if (!title || !isDateOnly(date)) return toast('Title aur date dono daalo');
      X.reminders.push({id: 'r' + Date.now().toString(36), title, date}); saveX(); const d = keyToDate(date); calY = d.getFullYear(); calM = d.getMonth(); calSel = date; toast('✓ Reminder add'); render(true);
    },
    'del-rem': el => { X.reminders = X.reminders.filter(r => r.id !== el.dataset.id); saveX(); render(true); },
    'notif-cat': el => { notifCat = el.dataset.v; render(true); },
    'notif-read': el => { markRead(el.dataset.id); render(true); },
    'notif-all-read': () => { const now = new Date().toISOString(); buildNotifs().forEach(n => { X.notifRead[n.id] = X.notifRead[n.id] || now; }); saveX(); render(true); },
    'notif-clear': () => { if (!confirm('Saari notifications history clear karein?')) return; const now = new Date().toISOString(); buildNotifs().forEach(n => { X.notifCleared[n.id] = now; }); saveX(); render(true); },
    'notif-restore': () => { X.notifCleared = {}; saveX(); render(true); },
    'theme': el => { X.settings.theme = el.dataset.v; saveX(); applyTheme(); render(true); toast('🎨 ' + (THEMES.find(t => t.id === el.dataset.v) || {}).name); },
    'gem-save': () => {
      const v = $('gem-key').value.replace(/\s+/g, '').replace(/^["']|["']$/g, '');
      if (!v) return toast('Key paste karo');
      if (!/^[A-Za-z0-9_.\-]{20,}$/.test(v)) return toast('Ye Gemini API key jaisi nahi lag rahi');
      try { localStorage.setItem(GEMINI_KEY, v); } catch (e) { return toast('Save nahi hui'); }
      render(true); toast('✓ Gemini key saved'); testKey();
    },
    'gem-clear': () => { if (!confirm('Gemini key is browser se hata dein?')) return; localStorage.removeItem(GEMINI_KEY); render(true); },
    'gem-test': () => testKey(),
    'backup': () => window.exportData(),
    'restore': () => $('import-file').click(),
    'update': () => window.forceUpdate(),
    'chat-quick': el => sendChat(el.dataset.v),
    'chat-clear': () => { chat = []; saveChat(); render(true); },
    'chat-pdf': el => { const m = chat[Number(el.dataset.i)]; if (m) printNotes(m.text); },
    'chat-copy': el => { const m = chat[Number(el.dataset.i)]; if (m && navigator.clipboard) navigator.clipboard.writeText(m.text).then(() => toast('Copied'), () => toast('Copy nahi hua')); }
  };
  Object.assign(ACT, STUDIO_ACT);
  document.addEventListener('click', ev => {
    const el = ev.target.closest('[data-act]');
    if (!el || !$('page-root').contains(el)) return;
    const fn = ACT[el.dataset.act]; if (!fn) return;
    ev.preventDefault();
    try { fn(el); } catch (e) { console.error(e); toast('Error: ' + e.message); }
  });
  document.addEventListener('change', ev => {
    const el = ev.target; if (!el.dataset || !el.dataset.chg || !$('page-root').contains(el)) return;
    const k = el.dataset.chg;
    if (k === 'exam-date' || k === 'exam-official') {
      const v = el.value; if (!v) return;
      if (isDateOnly(v)) { X.examDates[el.dataset.exam] = v; saveX(); logAct('exam_date', el.dataset.exam + ' exam date: ' + fmtDay(v)); render(true); }
    } else if (k === 'lib-q') { libQuery = el.value.trim().toLowerCase(); render(true); }
    else if (k === 'gem-model') { X.settings.geminiModel = el.value; saveX(); toast('Model: ' + el.value); }
    else if (k === 'toggle') {
      const id = el.dataset.id, on = el.checked;
      if (id === 'compact') { X.settings.compact = on; applyTheme(); }
      else if (id.indexOf('dash:') === 0) { const c = id.slice(5); X.settings.dashHidden = X.settings.dashHidden.filter(x => x !== c); if (!on) X.settings.dashHidden.push(c); }
      else if (id.indexOf('notif:') === 0) { X.settings.notif[id.slice(6)] = on; }
      else if (id === 'browserAlerts') {
        if (on && 'Notification' in window && Notification.permission !== 'granted') {
          Notification.requestPermission().then(p => { X.settings.browserAlerts = p === 'granted'; saveX(); render(true); if (p === 'granted') maybeBrowserAlerts(); else toast('Permission nahi mili'); });
          return;
        }
        X.settings.browserAlerts = on && 'Notification' in window;
      }
      saveX(); updateBadges(); render(true);
    }
  });
  document.addEventListener('input', ev => {
    const el = ev.target; if (el.dataset && el.dataset.chg === 'lib-q') { clearTimeout(ACT._lq); ACT._lq = setTimeout(() => { libQuery = el.value.trim().toLowerCase(); const pos = el.selectionStart; render(true); const n = document.querySelector('[data-chg="lib-q"]'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { /* ignore */ } } }, 350); }
  });
  window.addEventListener('hashchange', () => render());
  setInterval(() => {
    document.querySelectorAll('[data-cd]').forEach(el => { const ms = Number(el.dataset.cd) - Date.now(); el.textContent = cdText(ms); });
  }, 1000);
  window.addEventListener('online', () => fetchRecruitment());

  // public bridge (used by backup/restore in index.html and by admin.js)
  window.DTX = {
    exportExtras: () => JSON.parse(JSON.stringify(X)),
    restoreExtras: raw => { X = sanitizeExtras(Object.assign({}, raw)); saveX(); applyTheme(); render(true); },
    refreshRecruitment: fetchRecruitment,
    go, toast
  };

  applyTheme();
  render();
  fetchRecruitment();
})();
