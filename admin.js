/* ==========================================
   DEFENSE TRACKER v6.0 — Admin panel (loaded only when the footer ⚙ is tapped)
   Supabase Auth (email + password) + Row Level Security:
   everyone can READ, only users in public.admins can WRITE (enforced on the server).
   Only the public publishable key is here. No passwords or secret keys in code.
   ========================================== */
(() => {
  'use strict';
  const SB_URL = 'https://vefcslawvilgjsfaccfn.supabase.co';
  const SB_KEY = 'sb_publishable_AeKDSC72tOPTuoY9EGrm2Q_k5GUNdpT';
  const CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
  const $ = id => document.getElementById(id);
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const today = () => { const p = new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Kolkata'}).format(new Date()); return p.slice(0, 10); };

  const DATE_HINT = 'YYYY-MM-DD, ya exact time ho to YYYY-MM-DDTHH:MM:SS+05:30. NOT ANNOUNCED ho to khali chhodo.';
  const isDateVal = v => !v || /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z))?$/.test(v);
  const EXAMS = ['NDA', 'AFCAT', 'IAF', 'CDS', 'Navy', 'Army', 'SSC'];

  // Field keys are the exact column names from supabase/schema.sql
  const TABS = [
    {table: 'recruitment_items', label: 'Recruitment updates', title: r => r.recruitment_name, sub: r => r.title, fields: [
      {k: 'id', l: 'ID (slug, e.g. afcat-2-2027)', t: 'text', req: true, idf: true},
      {k: 'exam', l: 'Exam group', t: 'select', o: EXAMS, req: true},
      {k: 'org', l: 'Organisation', t: 'text', req: true},
      {k: 'recruitment_name', l: 'Recruitment name', t: 'text', req: true},
      {k: 'title', l: 'Headline / title', t: 'text', req: true},
      {k: 'categories', l: 'Categories (comma separated)', t: 'tags', h: 'AFCAT, NDA, IAF, Application Updates, Admit Card, Examination, Results, Final Enrollment List'},
      {k: 'notification_released', l: 'Notification officially released', t: 'bool'},
      {k: 'release_date', l: 'Release date', t: 'date'},
      {k: 'expected_notification_date', l: 'Planned notification date (official calendar)', t: 'date'},
      {k: 'application_open', l: 'Application opens', t: 'date'},
      {k: 'application_close', l: 'Application closes (last date)', t: 'date'},
      {k: 'original_application_close', l: 'Original last date (if extended)', t: 'date'},
      {k: 'admit_card_date', l: 'Admit card date', t: 'date'},
      {k: 'exam_date', l: 'Exam date (start)', t: 'date'},
      {k: 'exam_end_date', l: 'Exam end date (multi-day)', t: 'date'},
      {k: 'result_date', l: 'Result date', t: 'date'},
      {k: 'result_declared', l: 'Result declared', t: 'bool'},
      {k: 'final_list_date', l: 'Final / enrolment list date', t: 'date'},
      {k: 'tentative', l: 'Dates are tentative', t: 'bool'},
      {k: 'note', l: 'Note', t: 'textarea'},
      {k: 'source_name', l: 'Official source name', t: 'text', req: true},
      {k: 'source_url', l: 'Official source URL', t: 'url', req: true},
      {k: 'notification_url', l: 'Notification PDF URL', t: 'url'},
      {k: 'verification', l: 'Verification note (kahan se check kiya)', t: 'textarea'},
      {k: 'updates', l: 'Published updates (JSON list) — Notification Centre me dikhte hain', t: 'json', h: '[{"date":"2026-12-11","kind":"deadline","text":"…"}] · kinds: released, deadline, admit, result, enrolment, announcement, exam'}
    ]},
    {table: 'announcements', label: 'Announcements', title: r => r.title, sub: r => (r.date || '') + (r.exam ? ' · ' + r.exam : ''), fields: [
      {k: 'id', l: 'ID', t: 'text', req: true, idf: true},
      {k: 'title', l: 'Title', t: 'text', req: true},
      {k: 'body', l: 'Message', t: 'textarea', req: true},
      {k: 'date', l: 'Date', t: 'date', req: true},
      {k: 'exam', l: 'Exam group', t: 'select', o: [''].concat(EXAMS)},
      {k: 'source_url', l: 'Source URL', t: 'url'}
    ]},
    {table: 'calendar_events', label: 'Calendar events', title: r => r.title, sub: r => (r.date || '') + ' · ' + (r.exam || '') + ' · ' + (r.kind || ''), fields: [
      {k: 'id', l: 'ID', t: 'text', req: true, idf: true},
      {k: 'title', l: 'Title', t: 'text', req: true},
      {k: 'date', l: 'Date', t: 'date', req: true},
      {k: 'end_date', l: 'End date', t: 'date'},
      {k: 'exam', l: 'Exam group', t: 'select', o: EXAMS, req: true},
      {k: 'kind', l: 'Kind', t: 'select', o: ['application_open', 'application_close', 'admit_card', 'exam', 'result', 'final_list', 'notification', 'other'], req: true},
      {k: 'description', l: 'Description', t: 'textarea'},
      {k: 'item_id', l: 'Linked recruitment ID (optional)', t: 'text'},
      {k: 'source_url', l: 'Official source URL', t: 'url'}
    ]},
    {table: 'shared_resources', label: 'Resources (PDF / test / link)', title: r => r.title, sub: r => (r.kind || '') + ' · ' + [r.exam, r.subject].filter(Boolean).join(' / '), fields: [
      {k: 'id', l: 'ID', t: 'text', req: true, idf: true},
      {k: 'title', l: 'Title', t: 'text', req: true},
      {k: 'kind', l: 'Kind', t: 'select', o: ['pdf', 'test', 'link'], req: true},
      {k: 'exam', l: 'Exam', t: 'text'},
      {k: 'subject', l: 'Subject', t: 'text'},
      {k: 'url', l: 'URL (PDF upload karne par apne aap bharega)', t: 'url', req: true, upload: true},
      {k: 'description', l: 'Description', t: 'textarea'}
    ]},
    {table: 'exam_templates', label: 'Exam templates', title: r => r.name, sub: r => (Array.isArray(r.subjects) ? r.subjects.length : 0) + ' subjects', fields: [
      {k: 'id', l: 'ID', t: 'text', req: true, idf: true},
      {k: 'name', l: 'Exam name', t: 'text', req: true},
      {k: 'subjects', l: 'Subjects & chapters (JSON)', t: 'json', req: true, h: '[{"name":"English","chapters":["Grammar","Vocabulary"]}]'}
    ]},
    {table: 'categories', label: 'Categories', title: r => r.label, sub: r => r.id + ' · ' + r.color, fields: [
      {k: 'id', l: 'ID', t: 'text', req: true, idf: true},
      {k: 'label', l: 'Label', t: 'text', req: true},
      {k: 'color', l: 'Colour (#RRGGBB)', t: 'text', req: true}
    ]}
  ];

  let sb = null, tabIdx = 0, rows = [], editing = null, userEmail = '';

  function sheet(html) { $('admin-body').innerHTML = html; $('admin-sheet').classList.add('show'); }
  function close() { $('admin-sheet').classList.remove('show'); }
  const header = (title, sub) => '<div class="flex items-start justify-between gap-3 mb-3"><div><p class="text-xs uppercase font-extrabold tracking-widest text-amber-600">Admin</p><h2 id="admin-title" class="text-xl font-extrabold text-slate-900">' + title + '</h2>' + (sub ? '<p class="text-xs text-slate-500">' + sub + '</p>' : '') + '</div><button type="button" data-a="close" class="bg-slate-100 rounded-lg px-3 py-2" aria-label="Close">✕</button></div>';

  function loadLib() {
    if (window.supabase && window.supabase.createClient) return Promise.resolve();
    return new Promise((res, rej) => {
      const s = document.createElement('script'); s.src = CDN; s.async = true;
      s.onload = () => (window.supabase && window.supabase.createClient) ? res() : rej(new Error('Supabase library load nahi hui.'));
      s.onerror = () => rej(new Error('Supabase library load nahi hui — internet check karo.'));
      document.head.appendChild(s);
    });
  }
  async function client() {
    await loadLib();
    if (!sb) sb = window.supabase.createClient(SB_URL, SB_KEY, {auth: {persistSession: true, autoRefreshToken: true, storageKey: 'dt-admin-session'}});
    return sb;
  }

  async function open() {
    sheet(header('Admin Login') + '<p class="text-sm text-slate-500">Loading…</p>');
    try {
      const c = await client();
      const {data} = await c.auth.getSession();
      if (data && data.session) { userEmail = data.session.user.email || ''; return verifyAdmin(); }
      renderLogin();
    } catch (e) { renderLogin(e.message || String(e)); }
  }

  function renderLogin(err) {
    sheet(header('Admin Login', 'Sirf authorised admins recruitment updates publish kar sakte hain.') +
      '<form id="admin-login-form" class="space-y-3" novalidate>' +
      '<label class="block text-xs font-bold text-slate-600">Email<input id="admin-email" type="email" autocomplete="username" required class="inp w-full mt-1" placeholder="admin@example.com"></label>' +
      '<label class="block text-xs font-bold text-slate-600">Password<input id="admin-password" type="password" autocomplete="current-password" required class="inp w-full mt-1"></label>' +
      '<p id="admin-error" role="alert" class="text-xs font-bold text-red-700' + (err ? '' : ' hidden') + '">' + esc(err || '') + '</p>' +
      '<button id="admin-submit" type="submit" class="w-full btn-navy rounded-xl py-3 font-extrabold">🔐 Sign in</button></form>' +
      '<p class="text-[11px] text-slate-400 mt-3">Password Supabase par check hota hai; ye website koi password store nahi karti.</p>');
    $('admin-login-form').addEventListener('submit', async ev => {
      ev.preventDefault();
      const email = $('admin-email').value.trim(), password = $('admin-password').value;
      const show = m => { const e = $('admin-error'); e.textContent = m; e.classList.remove('hidden'); };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return show('Sahi email address daalo.');
      if (!password) return show('Password daalo.');
      const btn = $('admin-submit'); btn.disabled = true; btn.textContent = 'Signing in…';
      try {
        const c = await client();
        const {data, error} = await c.auth.signInWithPassword({email, password});
        if (error) throw error;
        userEmail = (data.user && data.user.email) || email;
        await verifyAdmin();
      } catch (e) {
        show('Login failed: ' + (e && e.message ? e.message : e));
        btn.disabled = false; btn.textContent = '🔐 Sign in';
      }
    });
  }

  async function verifyAdmin() {
    const c = await client();
    const {data, error} = await c.rpc('is_admin');
    if (error || data !== true) {
      await c.auth.signOut().catch(() => {});
      return renderLogin(error ? 'Admin check fail: ' + error.message : 'Ye account admin list me nahi hai.');
    }
    tabIdx = 0; editing = null; await loadRows();
  }

  async function loadRows() {
    const tab = TABS[tabIdx];
    sheet(header('Admin Dashboard', esc(userEmail)) + tabsBar() + '<p class="text-sm text-slate-500">Loading…</p>');
    const c = await client();
    const q = c.from(tab.table).select('*');
    const {data, error} = await (tab.table === 'recruitment_items' || tab.table === 'shared_resources' ? q.order('updated_at', {ascending: false}) : q.order('id'));
    rows = error ? [] : (data || []);
    renderList(error ? error.message : '');
  }
  const tabsBar = () => '<div class="flex gap-2 overflow-x-auto no-scrollbar py-1 mb-3">' + TABS.map((t, i) => '<button type="button" data-a="tab" data-i="' + i + '" class="chip ' + (i === tabIdx ? 'on' : 'off') + '">' + esc(t.label) + '</button>').join('') + '</div>';

  function renderList(err) {
    const tab = TABS[tabIdx];
    sheet(header('Admin Dashboard', esc(userEmail)) + tabsBar() +
      '<div class="flex gap-2 mb-3"><button type="button" data-a="new" class="btn-green rounded-xl px-4 py-2 text-sm font-bold">＋ Add new</button><button type="button" data-a="reload" class="resource-btn">🔄 Reload</button><button type="button" data-a="logout" class="resource-btn danger ml-auto">Logout</button></div>' +
      (err ? '<p role="alert" class="text-xs font-bold text-red-700 mb-2">' + esc(err) + '</p>' : '') +
      (rows.length ? '<div class="space-y-2">' + rows.map((r, i) => '<div class="resource-row"><div class="flex-1 min-w-0"><p class="text-sm font-bold text-slate-800 break-words">' + esc(tab.title(r)) + '</p><p class="text-[11px] text-slate-500 break-words">' + esc(tab.sub(r)) + '</p></div><button type="button" data-a="edit" data-i="' + i + '" class="text-xs underline text-blue-700">Edit</button><button type="button" data-a="del" data-i="' + i + '" class="text-xs underline text-red-700">Delete</button></div>').join('') + '</div>'
        : '<p class="text-xs text-slate-400">Is table me abhi kuch nahi hai.</p>'));
  }

  function fieldHtml(f, v) {
    const id = 'af-' + f.k; const lab = '<span class="text-xs font-bold text-slate-600">' + esc(f.l) + (f.req ? ' *' : '') + '</span>';
    const hint = f.t === 'date' ? DATE_HINT : f.h || '';
    const lock = f.idf && editing && !editing.isNew ? ' readonly' : '';
    let input;
    if (f.t === 'bool') return '<label class="toggle-row"><span><b>' + esc(f.l) + '</b></span><input type="checkbox" id="' + id + '" ' + (v ? 'checked' : '') + '><i class="sw-ui"></i></label>';
    if (f.t === 'select') input = '<select id="' + id + '" class="inp w-full mt-1">' + f.o.map(o => '<option value="' + esc(o) + '" ' + (String(v || '') === o ? 'selected' : '') + '>' + esc(o || '—') + '</option>').join('') + '</select>';
    else if (f.t === 'textarea' || f.t === 'json') input = '<textarea id="' + id + '" rows="' + (f.t === 'json' ? 5 : 3) + '" class="inp w-full mt-1' + (f.t === 'json' ? ' mono' : '') + '">' + esc(f.t === 'json' ? JSON.stringify(v == null ? (f.k === 'updates' ? [] : '') : v, null, 2) : (v || '')) + '</textarea>';
    else input = '<input id="' + id + '" type="' + (f.t === 'url' ? 'url' : 'text') + '" class="inp w-full mt-1" value="' + esc(f.t === 'tags' ? (v || []).join(', ') : (v || '')) + '"' + lock + (f.t === 'date' ? ' placeholder="NOT ANNOUNCED"' : '') + '>';
    const up = f.upload ? '<div class="mt-1"><input id="af-file" type="file" accept="application/pdf,.pdf" class="text-xs"><button type="button" data-a="upload" class="resource-btn ml-1">⬆️ PDF upload</button><span id="af-up-msg" class="text-[11px] ml-1"></span></div>' : '';
    return '<label class="block">' + lab + input + '</label>' + up + (hint ? '<p class="text-[10px] text-slate-400 -mt-1">' + esc(hint) + '</p>' : '');
  }

  function renderForm(err) {
    const tab = TABS[tabIdx];
    sheet(header(editing.isNew ? 'Add — ' + esc(tab.label) : 'Edit — ' + esc(tab.label), esc(userEmail)) +
      '<form id="admin-form" class="space-y-3" novalidate>' + tab.fields.map(f => fieldHtml(f, editing.rec[f.k])).join('') +
      '<p id="admin-form-error" role="alert" class="text-xs font-bold text-red-700' + (err ? '' : ' hidden') + '">' + esc(err || '') + '</p>' +
      '<div class="flex gap-2 sticky bottom-0 py-2" style="background:inherit"><button type="submit" class="flex-1 btn-green rounded-xl py-3 font-extrabold">💾 Save & publish</button><button type="button" data-a="cancel" class="resource-btn">Cancel</button></div></form>');
    $('admin-form').addEventListener('submit', ev => { ev.preventDefault(); save(); });
  }

  function readForm() {
    const tab = TABS[tabIdx]; const obj = {};
    for (const f of tab.fields) {
      const el = $('af-' + f.k);
      if (f.t === 'bool') { obj[f.k] = el.checked; continue; }
      const raw = el.value.trim();
      if (f.req && !raw) throw new Error(f.l + ' zaroori hai.');
      if (f.t === 'tags') obj[f.k] = raw ? raw.split(',').map(s => s.trim()).filter(Boolean) : [];
      else if (f.t === 'json') { try { obj[f.k] = raw ? JSON.parse(raw) : (f.k === 'updates' ? [] : null); } catch (e) { throw new Error(f.l + ': JSON sahi nahi hai.'); } if (obj[f.k] !== null && !Array.isArray(obj[f.k])) throw new Error(f.l + ': list [ ] honi chahiye.'); }
      else if (f.t === 'date') { if (!isDateVal(raw)) throw new Error(f.l + ': format ' + DATE_HINT); obj[f.k] = raw || null; }
      else if (f.t === 'url') { if (raw && !/^https?:\/\//.test(raw)) throw new Error(f.l + ': http(s):// se shuru hona chahiye.'); obj[f.k] = raw || null; }
      else obj[f.k] = raw || null;
    }
    if (obj.id && !/^[A-Za-z0-9][A-Za-z0-9 _&.\-]*$/.test(obj.id)) throw new Error('ID me sirf letters, numbers, - _ allowed.');
    if (tab.table === 'recruitment_items' && obj.id && !/^[a-z0-9][a-z0-9-]*$/.test(obj.id)) throw new Error('Recruitment ID: lowercase letters, numbers aur - (e.g. afcat-2-2027).');
    if (tab.table === 'categories' && !/^#[0-9A-Fa-f]{6}$/.test(obj.color || '')) throw new Error('Colour #RRGGBB format me.');
    return obj;
  }

  async function save() {
    const tab = TABS[tabIdx]; let obj;
    try { obj = readForm(); } catch (e) { return showFormErr(e.message); }
    if (tab.table === 'recruitment_items') {
      // Same automatic public update entries as v2, so students see what changed.
      const orig = editing.isNew ? null : editing.rec; const t = today();
      const ups = Array.isArray(obj.updates) ? obj.updates.slice() : [];
      if (obj.notification_released && (!orig || !orig.notification_released) && !ups.some(u => u && u.kind === 'released'))
        ups.push({date: (obj.release_date || t).slice(0, 10), kind: 'released', text: obj.recruitment_name + ': notification released.'});
      if (orig && orig.application_close && obj.application_close && orig.application_close !== obj.application_close && !ups.some(u => u && u.kind === 'deadline' && u.date === t))
        ups.push({date: t, kind: 'deadline', text: obj.recruitment_name + ': last date changed to ' + obj.application_close.slice(0, 10) + '.'});
      if (orig && orig.exam_date && obj.exam_date && orig.exam_date !== obj.exam_date && !ups.some(u => u && u.kind === 'exam' && u.date === t))
        ups.push({date: t, kind: 'exam', text: obj.recruitment_name + ': exam date updated to ' + obj.exam_date.slice(0, 10) + '.'});
      obj.updates = ups; obj.last_updated = t;
    }
    if (tab.table === 'shared_resources') obj.updated_at = new Date().toISOString();
    const c = await client();
    const q = editing.isNew ? c.from(tab.table).insert(obj) : c.from(tab.table).update(obj).eq('id', editing.rec.id);
    const {error} = await q;
    if (error) return showFormErr('Save nahi hua: ' + error.message);
    editing = null;
    if (window.DTX) { window.DTX.toast('✓ Published'); window.DTX.refreshRecruitment(); }
    await loadRows();
  }
  function showFormErr(m) { const e = $('admin-form-error'); if (e) { e.textContent = m; e.classList.remove('hidden'); e.scrollIntoView({block: 'center'}); } }

  async function upload() {
    const f = $('af-file') && $('af-file').files[0]; const msg = $('af-up-msg');
    if (!f) { msg.textContent = 'Pehle PDF choose karo'; return; }
    if (f.type !== 'application/pdf' && !/\.pdf$/i.test(f.name)) { msg.textContent = 'Sirf PDF'; return; }
    msg.textContent = 'Uploading…';
    try {
      const c = await client();
      const path = Date.now() + '-' + f.name.replace(/[^A-Za-z0-9._-]+/g, '_');
      const {error} = await c.storage.from('resources').upload(path, f, {contentType: 'application/pdf', upsert: false});
      if (error) throw error;
      const {data} = c.storage.from('resources').getPublicUrl(path);
      $('af-url').value = data.publicUrl; msg.textContent = '✓ Uploaded';
    } catch (e) { msg.textContent = '✗ ' + (e.message || e); }
  }

  document.addEventListener('click', async ev => {
    const el = ev.target.closest('[data-a]'); if (!el || !$('admin-sheet').contains(el)) return;
    const a = el.dataset.a;
    try {
      if (a === 'close') return close();
      if (a === 'tab') { tabIdx = Number(el.dataset.i); editing = null; return loadRows(); }
      if (a === 'reload') return loadRows();
      if (a === 'new') { editing = {isNew: true, rec: tabIdx === 0 ? {updates: [], categories: [], notification_released: false} : {}}; return renderForm(); }
      if (a === 'edit') { editing = {isNew: false, rec: JSON.parse(JSON.stringify(rows[Number(el.dataset.i)]))}; return renderForm(); }
      if (a === 'cancel') { editing = null; return renderList(); }
      if (a === 'upload') return upload();
      if (a === 'del') {
        const r = rows[Number(el.dataset.i)]; const tab = TABS[tabIdx];
        if (!r || !confirm('"' + (tab.title(r) || r.id) + '" delete karein? Ye public site se bhi hat jayega.')) return;
        const c = await client(); const {error} = await c.from(tab.table).delete().eq('id', r.id);
        if (error) return alert('Delete nahi hua: ' + error.message);
        if (window.DTX) window.DTX.refreshRecruitment();
        return loadRows();
      }
      if (a === 'logout') { const c = await client(); await c.auth.signOut(); userEmail = ''; return renderLogin(); }
    } catch (e) { alert('Error: ' + (e.message || e)); }
  });

  window.DTAdmin = {open};
})();
