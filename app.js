/* LMLM v5 — Appwrite
 * الواجهة كما هي، والخلفية على Appwrite:
 *   المصادقة: Account | البيانات: TablesDB | الوسائط: Storage
 *   الحساب الفوري والبحث بالبريد/الهاتف: Functions | التحديث الفوري: Realtime
 */
const ENDPOINT = 'https://fra.cloud.appwrite.io/v1';
const PROJECT = '6b1e075a00211ca7b352';
const DB = '6b1e170500175b81bdd8'; // Production TablesDB
const BUCKET = 'media';
const FN_CREATE = 'create-instant-account';
const FN_FIND = 'find-user';
const RIM = 'lmlm.local';
const HANDLE_RE = /^[A-Za-z0-9_]{3,20}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SDK_URL = 'https://cdn.jsdelivr.net/npm/appwrite@27.0.0/+esm';
const PAGE = 50;
const C = {
  profiles: '6b1ea236002eab5a038b', priv: 'profile_private', chats: '6b1e71db0010c0b3df9f',
  members: '6b1e75800002cd283a81', messages: '6b1e76f900145dda68a7',
  reacts: '6b1e7b740002b50b916e', reads: '6b1e7c960019e91f328f',
  contacts: '6b1e7dab00231c02d9cf', blocks: '6b1e7e840014ea0fc8a0',
  reports: '6b1e7f3b0031b9323a60',
};

const $ = (id) => document.getElementById(id);
const root = document.documentElement;
let Client, Account, TablesDB, Storage, Functions, Realtime, ID, Query, Permission, Role;
let client = null, account = null, db = null, storage = null, fns = null, rtClient = null;

/* واجهة مختصرة فوق TablesDB بالأسماء التي يستخدمها التطبيق */
function makeDb(t) {
  return {
    listDocuments: async (databaseId, tableId, queries) => {
      const r = await t.listRows({ databaseId, tableId, queries });
      return { documents: r.rows, total: r.total };
    },
    getDocument: (databaseId, tableId, rowId) => t.getRow({ databaseId, tableId, rowId }),
    createDocument: (databaseId, tableId, rowId, data, permissions) => t.createRow({ databaseId, tableId, rowId, data, permissions }),
    updateDocument: (databaseId, tableId, rowId, data) => t.updateRow({ databaseId, tableId, rowId, data }),
    deleteDocument: (databaseId, tableId, rowId) => t.deleteRow({ databaseId, tableId, rowId }),
  };
}

/* ================= أدوات عامة ================= */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BIDI = /[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;
const cleanName = (s) => String(s || '').replace(BIDI, '').replace(/\s+/g, ' ').trim().slice(0, 40);
const arDigits = (s) => (s || '').replace(/[\u0660-\u0669]/g, (d) => d.charCodeAt(0) - 0x660).replace(/[\u06F0-\u06F9]/g, (d) => d.charCodeAt(0) - 0x6F0);
const cleanHandle = (s) => arDigits(s).trim().replace(/^@/, '').toLowerCase();
const normPhone = (s) => arDigits(s).replace(/[^\d+]/g, '');
const timeOf = (iso) => new Date(iso).toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' });
const dayLabel = (iso) => {
  const d = new Date(iso), now = new Date();
  const y = new Date(now); y.setDate(now.getDate() - 1);
  if (d.toDateString() === now.toDateString()) return 'اليوم';
  if (d.toDateString() === y.toDateString()) return 'أمس';
  return d.toLocaleDateString('ar', { day: 'numeric', month: 'long', year: 'numeric' });
};
const initial = (p) => Array.from((p && (p.name || p.username)) || '?')[0] || '?';
const nameOf = (id) => (people[id] ? (people[id].name || people[id].username) : '…');
const isOnline = () => navigator.onLine !== false;
const isNetErr = (e) => !isOnline() || /failed to fetch|networkerror|network request|load failed|fetch|timeout/i.test(String((e && (e.message || e.name)) || e || ''));
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
const pickFrom = (n, set) => { const a = new Uint32Array(n); crypto.getRandomValues(a); return Array.from(a, (x) => set[x % set.length]).join(''); };
function genPassword() {
  const arr = (pickFrom(7, 'abcdefghjkmnpqrstuvwxyz') + pickFrom(2, 'ABCDEFGHJKMNPQRSTUVWXYZ') + pickFrom(2, '23456789') + pickFrom(1, '!@#$%&*')).split('');
  const r = new Uint32Array(arr.length); crypto.getRandomValues(r);
  for (let i = arr.length - 1; i > 0; i--) { const j = r[i] % (i + 1); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return 'lm' + arr.join('');
}
const genHandle = () => 'u' + pickFrom(8, '0123456789');
const docs = (r) => (r && r.documents ? r.documents : []).map((d) => ({ ...d, id: d.$id }));
const one = (d) => ({ ...d, id: d.$id });
const fileUrl = (id) => `${ENDPOINT}/storage/buckets/${BUCKET}/files/${id}/view?project=${PROJECT}`;
const safeJson = (t) => { try { return JSON.parse(t || '{}'); } catch { return {}; } };

function setAv(el, photo, letter) {
  el.style.backgroundImage = photo ? `url("${String(photo).replace(/["\\()\s]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0'))}")` : '';
  el.textContent = photo ? '' : letter;
}
function setBusy(btn, on, label = 'جارٍ…') {
  if (!btn) return;
  if (on) { if (!btn.dataset.o) btn.dataset.o = btn.innerHTML; btn.textContent = label; btn.disabled = true; }
  else { if (btn.dataset.o) btn.innerHTML = btn.dataset.o; delete btn.dataset.o; btn.disabled = false; }
}
function shake(el) { if (!el) return; el.classList.add('error'); el.focus(); setTimeout(() => el.classList.remove('error'), 900); }
function showErr(el, text) { el.textContent = text || ''; el.hidden = !text; }
function toast(msg, type = '', ms = 2800) {
  const el = document.createElement('div');
  el.className = 'toast ' + type; el.textContent = msg;
  $('toasts').append(el);
  setTimeout(() => el.remove(), ms);
}
function busy(msg) {
  const el = document.createElement('div');
  el.className = 'busy';
  el.innerHTML = '<div class="spin"></div><span></span>';
  el.querySelector('span').textContent = msg;
  document.body.append(el);
  return () => el.remove();
}
const needNet = () => (isOnline() ? true : (toast('هذه العملية تحتاج اتصالاً بالإنترنت', 'error'), false));

/* ================= الإعدادات المحلية ================= */
const DEF = { theme: 'system', accent: '#1E9BF0', fs: '15', wall: true, notif: false };
const load = (k, d) => { try { return { ...d, ...JSON.parse(localStorage.getItem(k) || 'null') }; } catch { return { ...d }; } };
let st = load('lmlm-settings', DEF);
let cs = {};
try { cs = JSON.parse(localStorage.getItem('lmlm-chats') || '{}'); } catch {}
const saveSt = () => { try { localStorage.setItem('lmlm-settings', JSON.stringify(st)); } catch {} };
const saveCs = () => { try { localStorage.setItem('lmlm-chats', JSON.stringify(cs)); } catch {} };
const cOf = (id) => cs[id] || (cs[id] = {});

/* ================= كاش IndexedDB ================= */
const store = {
  db: null, p: null,
  open() {
    if (this.p) return this.p;
    this.p = new Promise((res) => {
      try {
        const r = indexedDB.open('lmlm-cache', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('kv');
        r.onsuccess = () => { this.db = r.result; res(true); };
        r.onerror = r.onblocked = () => res(false);
      } catch { res(false); }
    });
    return this.p;
  },
  async get(k) {
    if (!(await this.open())) return undefined;
    return new Promise((res) => {
      try { const r = this.db.transaction('kv').objectStore('kv').get(k); r.onsuccess = () => res(r.result); r.onerror = () => res(undefined); } catch { res(undefined); }
    });
  },
  async set(k, v) {
    if (!(await this.open())) return;
    return new Promise((res) => {
      try { const t = this.db.transaction('kv', 'readwrite'); t.objectStore('kv').put(v, k); t.oncomplete = () => res(); t.onerror = t.onabort = () => res(); } catch { res(); }
    });
  },
  async clear() {
    if (!(await this.open())) return;
    return new Promise((res) => {
      try { const t = this.db.transaction('kv', 'readwrite'); t.objectStore('kv').clear(); t.oncomplete = () => res(); t.onerror = t.onabort = () => res(); } catch { res(); }
    });
  },
};

/* ================= الحالة ================= */
let me = null, profile = {}, chats = [], people = {}, msgs = [], active = null, hasMore = false;
let replyTo = null, editing = null, selId = null, filter = 'all', query = '', chatQ = '';
let rec = null, chunks = [];
let reactMap = {}, readMap = {};
let outbox = [], flushing = false;
let contactIds = [], blocked = new Set(), addFound = null;
let pending = null, rcdTimer = null, entering = false;
const blobUrls = new Map();

/* ================= المظهر ================= */
function applyLook() {
  const dark = st.theme === 'dark' || (st.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  root.dataset.theme = dark ? 'dark' : 'light';
  root.style.setProperty('--acc', st.accent);
  root.style.setProperty('--deep', st.accent);
  root.style.setProperty('--fs', st.fs + 'px');
  $('msgs').style.background = st.wall ? '' : 'var(--bg)';
  document.querySelectorAll('#themeSeg button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.theme === st.theme));
  document.querySelectorAll('#fontSeg button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.fs === st.fs));
  document.querySelectorAll('.swatch').forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === st.accent));
  $('wallToggle').checked = st.wall;
  $('notifToggle').checked = !!st.notif && 'Notification' in window && Notification.permission === 'granted';
  $('chat').querySelector('.bgdots').hidden = !st.wall;
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.content = st.accent;
}
['#1E9BF0', '#7C5CFF', '#0E3A8C', '#00B894', '#FF7A59', '#E84393', '#2D3436'].forEach((c) => {
  const b = document.createElement('button');
  b.className = 'swatch'; b.dataset.c = c; b.style.background = c; b.setAttribute('aria-label', 'لون ' + c);
  b.onclick = () => { st.accent = c; saveSt(); applyLook(); };
  $('swatches').append(b);
});
document.querySelectorAll('#themeSeg button').forEach((b) => b.onclick = () => { st.theme = b.dataset.theme; saveSt(); applyLook(); });
document.querySelectorAll('#fontSeg button').forEach((b) => b.onclick = () => { st.fs = b.dataset.fs; saveSt(); applyLook(); });
$('wallToggle').onchange = (e) => { st.wall = e.target.checked; saveSt(); applyLook(); };
$('notifToggle').onchange = async (e) => {
  if (!e.target.checked) { st.notif = false; saveSt(); return; }
  if (!('Notification' in window)) { e.target.checked = false; return toast('المتصفح لا يدعم الإشعارات', 'error'); }
  const p = await Notification.requestPermission();
  st.notif = p === 'granted'; saveSt(); e.target.checked = st.notif;
  if (!st.notif) toast('لم يُسمح بالإشعارات', 'error');
};
$('resetSet').onclick = () => { st = { ...DEF }; saveSt(); applyLook(); toast('تمت إعادة الضبط', 'success'); };
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyLook);

/* ================= النوافذ والتبديلات ================= */
const openSheet = (id) => { $(id).hidden = false; };
const closeAll = () => document.querySelectorAll('.overlay').forEach((o) => (o.hidden = true));
document.querySelectorAll('[data-close]').forEach((b) => b.onclick = closeAll);
document.querySelectorAll('.overlay').forEach((o) => o.addEventListener('click', (e) => { if (e.target === o) closeAll(); }));
document.querySelectorAll('[data-toggle]').forEach((b) => b.onclick = () => {
  const i = $(b.dataset.toggle); i.type = i.type === 'password' ? 'text' : 'password';
});

/* ================= حالة الشبكة ================= */
function paintNet() {
  const b = $('netbar');
  const n = outbox.filter((o) => !o.failed).length;
  if (!isOnline()) {
    b.textContent = 'أنت غير متصل' + (n ? ` · ${n} رسالة بانتظار الإرسال` : ' · تُعرض البيانات المحفوظة');
    b.hidden = false;
  } else if (flushing && n) {
    b.textContent = 'جارٍ إرسال الرسائل المعلّقة…';
    b.hidden = false;
  } else b.hidden = true;
  document.body.classList.toggle('offline', !isOnline());
}
window.addEventListener('offline', () => { paintNet(); });
window.addEventListener('online', () => { paintNet(); toast('عاد الاتصال', 'success', 1800); resync(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && me) resync(); });

let lastSync = 0;
async function resync() {
  if (!me || !isOnline()) return;
  if (Date.now() - lastSync < 3000) return;
  lastSync = Date.now();
  const u = await currentUser();
  if (!u && isOnline()) return forceLogout('انتهت الجلسة، سجّل الدخول من جديد');
  await flushOutbox();
  await loadChats();
  if (active) await loadMessages();
  if (!unsubRT) subscribe();
}

/* ================= المصادقة: الواجهة ================= */
const AUTH_VIEWS = ['loginForm', 'chooseForm', 'rimForm', 'regForm', 'verifyBox', 'genBox'];
function showView(id) {
  $('boot').hidden = true;
  $('app').hidden = true;
  $('auth').hidden = false;
  AUTH_VIEWS.forEach((x) => ($(x).hidden = x !== id));
  window.onbeforeunload = id === 'genBox' ? (e) => { e.preventDefault(); e.returnValue = ''; } : null;
  const first = $(id).querySelector('input:not([type=checkbox])');
  if (first && matchMedia('(pointer:fine)').matches) first.focus();
}
document.querySelectorAll('[data-go]').forEach((b) => b.onclick = () => {
  ['lErr', 'rimErr', 'rErr'].forEach((id) => showErr($(id), ''));
  showView(b.dataset.go);
});

function authMsg(error) {
  const m = String((error && error.message) || '').toLowerCase();
  const code = error && error.code;
  if (isNetErr(error)) return 'تعذّر الاتصال بالخادم. تحقق من الإنترنت وأعد المحاولة';
  if (/invalid credentials|invalid login/.test(m)) return 'البريد/المعرّف أو كلمة المرور غير صحيحة';
  if (code === 429 || /rate limit|too many/.test(m)) return 'محاولات كثيرة. انتظر دقيقة ثم أعد المحاولة';
  if (/already exists|already been registered/.test(m)) return 'هذا البريد مسجّل مسبقاً. سجّل الدخول بدلاً من ذلك';
  if (/password/.test(m) && /(least|short|characters|length)/.test(m)) return 'كلمة المرور ضعيفة أو قصيرة';
  if (/email/.test(m) && /(invalid|valid)/.test(m)) return 'بريد إلكتروني غير صالح';
  console.error('[auth]', error);
  return 'حدث خطأ غير متوقع' + (error && error.message ? ' (' + error.message + ')' : '');
}

function fnMsg(exec) {
  const status = exec && exec.responseStatusCode;
  const body = safeJson(exec && exec.responseBody);
  console.error('[fn]', status, exec && exec.responseBody);
  if (!isOnline()) return 'تعذّر الاتصال بالإنترنت';
  if (status === 409 || body.error === 'taken') return 'المعرّف محجوز، اختر معرّفاً آخر أو اتركه فارغاً';
  if (status === 400 && /invalid username/.test(body.error || '')) return 'المعرّف غير صالح';
  if (status === 429) return 'محاولات كثيرة، انتظر قليلاً ثم أعد المحاولة';
  if (status === 401 || status === 403) return `الخدمة رفضت الطلب (${status}). تحقق من صلاحيات الدالة في Appwrite`;
  if (status === 404) return 'خدمة الحساب الفوري غير متاحة. تأكد من نشر الدالة';
  return 'تعذّر إنشاء الحساب' + (status ? ` (${status})` : '') + '. جرّب التسجيل بالبريد';
}

async function currentUser() {
  try { return await account.get(); } catch { return null; }
}

$('rPass').addEventListener('input', () => {
  const v = $('rPass').value;
  let s = 0;
  if (v.length >= 8) s++; if (v.length >= 12) s++; if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++; if (/\d/.test(v)) s++; if (/[^A-Za-z0-9]/.test(v)) s++;
  const bar = $('rStr');
  bar.style.width = (v ? Math.max(12, s * 20) : 0) + '%';
  bar.style.background = s <= 2 ? 'var(--danger)' : s <= 3 ? '#F59E0B' : 'var(--ok)';
});

/* ---- تسجيل الدخول ---- */
$('loginForm').onsubmit = async (e) => {
  e.preventDefault();
  showErr($('lErr'), '');
  const raw = $('lId').value.trim();
  const pw = $('lPass').value;
  if (!raw) return shake($('lId'));
  if (!pw) return shake($('lPass'));
  const id = raw.includes('@') ? raw.toLowerCase() : cleanHandle(raw);
  const email = id.includes('@') ? id : `${id}@${RIM}`;
  setBusy($('lBtn'), true, 'جارٍ الدخول…');
  let res = {};
  try {
    await account.deleteSession('current').catch(() => {});
    await account.createEmailPasswordSession(email, pw);
  } catch (x) { res.error = x; }
  setBusy($('lBtn'), false);
  if (res.error) {
    const hint = !raw.includes('@') && /invalid credentials|invalid login/i.test(res.error.message || '')
      ? ' — إن أنشأت حسابك بالبريد فادخل ببريدك بدلاً من المعرّف' : '';
    showErr($('lErr'), authMsg(res.error) + hint);
    return shake($('lPass'));
  }
  $('lPass').value = '';
  await enterApp();
};

/* ---- حساب فوري: اسم حرّ + معرّف اختياري ---- */
$('rimForm').onsubmit = async (e) => {
  e.preventDefault();
  showErr($('rimErr'), '');
  const name = cleanName($('rimName').value);
  let handle = cleanHandle($('rimUser').value);
  if (!name) { showErr($('rimErr'), 'اكتب اسمك (يمكن أن يكون بالعربية ويتكرر مع غيرك)'); return shake($('rimName')); }
  if (handle && !HANDLE_RE.test(handle)) { showErr($('rimErr'), 'المعرّف من 3 إلى 20 حرفاً إنجليزياً أو أرقاماً أو _'); return shake($('rimUser')); }
  setBusy($('rimBtn'), true, 'جارٍ الإنشاء…');
  try {
    if (handle) {
      if (await handleTaken(handle)) { showErr($('rimErr'), 'المعرّف محجوز، اختر معرّفاً آخر أو اتركه فارغاً'); return; }
    } else {
      for (let i = 0; i < 5; i++) { handle = genHandle(); if (!(await handleTaken(handle))) break; }
    }
    const pw = genPassword();
    let exec;
    try {
      exec = await fns.createExecution(FN_CREATE, JSON.stringify({ name, username: handle, password: pw }), false);
    } catch (x) { showErr($('rimErr'), isNetErr(x) ? 'تعذّر الاتصال بالإنترنت' : 'خدمة الحساب الفوري غير متاحة حالياً'); console.error('[fn]', x); return; }
    if (exec.responseStatusCode !== 200) { showErr($('rimErr'), fnMsg(exec)); return; }
    pending = { kind: 'rim', handle, pw, name };
    $('genUser').textContent = handle;
    $('genPass').textContent = pw;
    $('genSaved').checked = false; $('genDone').disabled = true;
    showView('genBox');
  } finally { setBusy($('rimBtn'), false); }
};
async function handleTaken(h) {
  try {
    const r = await db.listDocuments(DB, C.profiles, [Query.equal('username', h), Query.limit(1)]);
    return r.total > 0;
  } catch { return false; }
}
$('genSaved').onchange = (e) => ($('genDone').disabled = !e.target.checked);
$('genCopy').onclick = async () => {
  if (!pending || pending.kind !== 'rim') return;
  try { await navigator.clipboard.writeText(`${pending.handle}\n${pending.pw}`); toast('تم نسخ المعرّف وكلمة المرور', 'success'); }
  catch { toast('تعذّر النسخ، انسخها يدوياً', 'error'); }
};
$('genDl').onclick = () => {
  if (!pending || pending.kind !== 'rim') return;
  const blob = new Blob([`LMLM\nusername: ${pending.handle}\npassword: ${pending.pw}\n`], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = `lmlm-${pending.handle}.txt`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};
$('genDone').onclick = async () => {
  if (!pending || pending.kind !== 'rim') return showView('loginForm');
  const p = pending;
  setBusy($('genDone'), true, 'جارٍ الدخول…');
  let ok = true;
  try {
    await account.deleteSession('current').catch(() => {});
    await account.createEmailPasswordSession(`${p.handle}@${RIM}`, p.pw);
  } catch (x) { ok = false; console.error('[login]', x); }
  setBusy($('genDone'), false);
  pending = null; $('genPass').textContent = ''; $('genUser').textContent = '';
  if (!ok) { $('lId').value = p.handle; toast('تعذّر الدخول تلقائياً، سجّل الدخول بكلمة المرور', 'error', 4500); return showView('loginForm'); }
  await enterApp(null, { name: p.name, handle: p.handle });
};

/* ---- تسجيل بالبريد (بدون رمز تحقق: يدخل المستخدم مباشرة) ---- */
$('regForm').onsubmit = async (e) => {
  e.preventDefault();
  showErr($('rErr'), '');
  const name = cleanName($('rName').value);
  const email = $('rEmail').value.trim().toLowerCase();
  const pw = $('rPass').value;
  const handle = cleanHandle($('rUser').value);
  if (!name) { showErr($('rErr'), 'اكتب اسمك (يمكن أن يكون بالعربية ويتكرر مع غيرك)'); return shake($('rName')); }
  if (!EMAIL_RE.test(email)) { showErr($('rErr'), 'بريد إلكتروني غير صحيح'); return shake($('rEmail')); }
  if (pw.length < 8) { showErr($('rErr'), 'كلمة المرور 8 أحرف على الأقل'); return shake($('rPass')); }
  if (handle && !HANDLE_RE.test(handle)) { showErr($('rErr'), 'المعرّف من 3 إلى 20 حرفاً إنجليزياً أو أرقاماً أو _'); return shake($('rUser')); }
  setBusy($('rBtn'), true, 'جارٍ الإنشاء…');
  try {
    if (handle && (await handleTaken(handle))) { showErr($('rErr'), 'المعرّف محجوز، اختر معرّفاً آخر أو اتركه فارغاً'); return; }
    await account.create(ID.unique(), email, pw, name);
    await account.deleteSession('current').catch(() => {});
    await account.createEmailPasswordSession(email, pw);
    $('rPass').value = '';
    await enterApp(null, { name, handle });
  } catch (x) {
    showErr($('rErr'), authMsg(x));
  } finally { setBusy($('rBtn'), false); }
};

/* ================= الملف الشخصي والجلسة ================= */
async function ensureProfile(user, name, handle) {
  const nm = cleanName(name) || cleanName(user.name) || (user.email || 'user').split('@')[0].slice(0, 40);
  let uname = HANDLE_RE.test(handle || '') ? handle.toLowerCase() : '';
  if (!uname && user.email && user.email.toLowerCase().endsWith('@' + RIM)) uname = user.email.split('@')[0].toLowerCase();
  if (!HANDLE_RE.test(uname)) uname = genHandle();
  for (let i = 0; i < 6; i++) {
    try {
      await db.createDocument(DB, C.profiles, user.$id, { username: uname, name: nm, photo: null, bio: '', city: '', link: '', last_seen: null }, ownPerms(user.$id));
      return;
    } catch (e) {
      if (e.code === 409) {
        try { await db.getDocument(DB, C.profiles, user.$id); return; } catch {}
        uname = genHandle(); continue;
      }
      throw e;
    }
  }
  throw new Error('تعذّر إيجاد معرّف متاح');
}
const ownPerms = (uid) => [Permission.read(Role.users()), Permission.update(Role.user(uid)), Permission.delete(Role.user(uid))];

async function loadProfile(user, hint) {
  if (isOnline()) {
    try {
      let data;
      try { data = one(await db.getDocument(DB, C.profiles, user.$id)); }
      catch (e) {
        if (e.code !== 404) throw e;
        await ensureProfile(user, hint && hint.name, hint && hint.handle);
        data = one(await db.getDocument(DB, C.profiles, user.$id));
      }
      if (hint && hint.name && cleanName(hint.name) && data.name !== cleanName(hint.name) && user.email && user.email.toLowerCase().endsWith('@' + RIM)) {
        data = one(await db.updateDocument(DB, C.profiles, user.$id, { name: cleanName(hint.name) }));
      }
      store.set('profile', data);
      return data;
    } catch (e) { if (!isNetErr(e)) throw e; }
  }
  const cached = await store.get('profile');
  return cached && cached.id === user.$id ? cached : null;
}

async function enterApp(user, hint) {
  if (entering) return;
  entering = true;
  try {
    if (!user) user = await currentUser();
    if (!user) return showView('loginForm');
    const snap = await store.get('me');
    if (snap && snap.id !== user.$id) await store.clear();
    me = { id: user.$id, email: user.email, name: user.name };
    store.set('me', me);
    const prof = await loadProfile(user, hint);
    if (!prof) { toast(isOnline() ? 'تعذّر تحميل حسابك' : 'لا توجد بيانات محفوظة للعمل دون اتصال', 'error', 4000); me = null; return showView('loginForm'); }
    profile = prof; people[me.id] = profile;
    const cachedPeople = (await store.get('people')) || {};
    people = { ...cachedPeople, ...people };
    outbox = ((await store.get('outbox')) || []).filter((o) => o.uid === me.id);
    chats = (await store.get('chats')) || [];
    contactIds = (await store.get('contacts')) || [];
    $('boot').hidden = true; $('auth').hidden = true; $('app').hidden = false;
    window.onbeforeunload = null;
    switchTab('chats'); paintSettingsProfile(); renderList(); paintNet();
    if (isOnline()) {
      await loadChats();
      subscribe();
      loadContacts();
      flushOutbox();
      beat();
    }
    const shared = sessionStorage.getItem('lmlm-share');
    if (shared) { sessionStorage.removeItem('lmlm-share'); openAddSheet(); $('aQ').value = shared; $('aFind').click(); }
  } catch (x) {
    console.error('[enterApp]', x);
    toast(authMsg(x), 'error', 5000);
    showView('loginForm');
  } finally { entering = false; }
}

async function loadPeople(ids) {
  const need = [...new Set(ids)].filter((id) => id && !people[id]);
  if (!need.length || !isOnline()) return;
  for (let i = 0; i < need.length; i += 100) {
    const r = await db.listDocuments(DB, C.profiles, [Query.equal('$id', need.slice(i, i + 100)), Query.limit(100)]);
    docs(r).forEach((p) => (people[p.id] = p));
  }
  store.set('people', people);
}
async function refreshPerson(id) {
  if (!id || !isOnline()) return;
  try { people[id] = one(await db.getDocument(DB, C.profiles, id)); } catch {}
}

function resetState() {
  me = null; profile = {}; chats = []; msgs = []; active = null; outbox = []; contactIds = []; blocked = new Set();
  reactMap = {}; readMap = {}; pending = null;
  unsubscribe();
  ['lId', 'lPass', 'rimName', 'rimUser', 'rName', 'rEmail', 'rPass', 'rUser', 'pPass'].forEach((i) => { if ($(i)) $(i).value = ''; });
  $('chat').classList.add('off');
  blobUrls.forEach((u) => URL.revokeObjectURL(u)); blobUrls.clear();
}
async function forceLogout(msg) {
  resetState();
  await store.clear();
  showView('loginForm');
  if (msg) toast(msg, '', 4000);
}

/* ================= التبويبات ================= */
const SOON = {
  updates: ['التحديثات', 'الحالات والقنوات قريباً', 'ستظهر هنا حالاتك وقنواتك المفضلة.'],
  communities: ['المجتمعات', 'المجتمعات قريباً', 'ستتمكن من تجميع مجموعاتك في مجتمع واحد.'],
  calls: ['المكالمات', 'المكالمات قريباً', 'المكالمات الصوتية والمرئية ستأتي في تحديث لاحق.'],
};
function switchTab(t) {
  $('tabChats').hidden = t !== 'chats';
  $('tabSettings').hidden = t !== 'settings';
  $('tabSoon').hidden = !SOON[t];
  $('tabNew').hidden = true; $('tabs').hidden = false;
  if (SOON[t]) { $('soonTitle').textContent = SOON[t][0]; $('soonH').textContent = SOON[t][1]; $('soonP').textContent = SOON[t][2]; }
  document.querySelectorAll('.tab').forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === t));
  if (t === 'settings') { applyLook(); paintSettingsProfile(); }
}
document.querySelectorAll('.tab').forEach((b) => b.onclick = () => switchTab(b.dataset.tab));
document.querySelectorAll('.chip').forEach((b) => b.onclick = () => {
  filter = b.dataset.filter;
  document.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-selected', c === b));
  renderList();
});
$('search').oninput = (e) => { query = e.target.value.trim(); renderList(); };
function paintSettingsProfile() {
  setAv($('setAv'), profile.photo, initial(profile));
  $('setName').textContent = profile.name || profile.username || '';
  $('setUser').textContent = profile.username ? '@' + profile.username : '';
}

/* ================= قائمة المحادثات ================= */
async function loadChats() {
  if (!me || !isOnline()) return;
  try {
    const mine = docs(await db.listDocuments(DB, C.members, [Query.equal('user_id', me.id), Query.limit(100)]));
    const ids = mine.map((m) => m.chat_id);
    if (!ids.length) { chats = []; store.set('chats', chats); return renderList(); }

    const chatDocs = docs(await db.listDocuments(DB, C.chats, [Query.equal('$id', ids), Query.limit(100)]));
    const mem = docs(await db.listDocuments(DB, C.members, [Query.equal('chat_id', ids), Query.limit(500)]));
    await loadPeople(mem.map((m) => m.user_id));

    const reads = docs(await db.listDocuments(DB, C.reads, [Query.equal('chat_id', ids), Query.equal('user_id', me.id), Query.limit(100)]));
    const readAt = {};
    reads.forEach((r) => (readAt[r.chat_id] = Date.parse(r.last_read_at)));

    const lastBy = {}, unreadBy = {};
    await Promise.all(ids.map(async (cid) => {
      const last = docs(await db.listDocuments(DB, C.messages, [Query.equal('chat_id', cid), Query.orderDesc('created_at'), Query.limit(1)]))[0];
      if (last) lastBy[cid] = last;
      const since = Math.max(readAt[cid] || 0, cOf(cid).read || 0);
      const n = await db.listDocuments(DB, C.messages, [
        Query.equal('chat_id', cid), Query.notEqual('sender_id', me.id),
        Query.greaterThan('created_at', new Date(since).toISOString()), Query.limit(1),
      ]);
      unreadBy[cid] = n.total || 0;
    }));

    chats = chatDocs.map((c) => {
      const members = mem.filter((m) => m.chat_id === c.id).map((m) => m.user_id);
      const others = members.filter((id) => id !== me.id).map((id) => people[id]).filter(Boolean);
      const last = lastBy[c.id] || null;
      const peer = c.kind === 'direct' ? others[0] : null;
      return {
        id: c.id, kind: c.kind, members, count: members.length, last, unread: unreadBy[c.id] || 0,
        title: c.kind === 'group' ? (c.name || 'مجموعة') : (peer ? (peer.name || peer.username) : 'محادثة'),
        handle: peer ? peer.username : '',
        photo: peer ? peer.photo : null,
        at: last ? last.created_at : c.created_at,
      };
    });
    const seen = {};
    chats.filter((c) => c.kind === 'direct').forEach((c) => { seen[c.title] = (seen[c.title] || 0) + 1; });
    chats.forEach((c) => { c.label = c.kind === 'direct' && seen[c.title] > 1 && c.handle ? `${c.title} (@${c.handle})` : c.title; });
    if (active) { const a = chats.find((c) => c.id === active.id); if (a) { a.unread = 0; active = a; } }
    store.set('chats', chats);
    renderList();
  } catch (e) {
    if (!isNetErr(e)) { console.error('[loadChats]', e); toast('تعذّر تحميل المحادثات', 'error'); }
  }
}

function preview(last) {
  if (!last) return '';
  const pre = last.sender_id === (me && me.id) ? 'أنت: ' : '';
  const k = { voice: '🎤 رسالة صوتية', image: '🖼️ صورة', video: '🎬 فيديو' }[last.kind];
  return pre + (k || last.body || '');
}

function renderList() {
  const box = $('chatList');
  box.innerHTML = '';
  const label = (c) => c.label || c.title;
  let list = chats.filter((c) => !query || label(c).toLowerCase().includes(query.toLowerCase()) || (c.handle || '').includes(query.toLowerCase()));
  const archived = list.filter((c) => cOf(c.id).arch);
  list = list.filter((c) => !cOf(c.id).arch);
  if (filter === 'unread') list = list.filter((c) => c.unread && !cOf(c.id).mute);
  if (filter === 'groups') list = list.filter((c) => c.kind === 'group');
  list.sort((a, b) => (!!cOf(b.id).pin - !!cOf(a.id).pin) || (a.at < b.at ? 1 : -1));
  if (archived.length && filter === 'all' && !query) {
    const a = document.createElement('button');
    a.className = 'archived';
    a.innerHTML = `<span>🗄️</span><span>المؤرشفة (${archived.length})</span>`;
    a.onclick = () => { filter = 'all'; box.innerHTML = ''; archived.forEach((c) => box.append(row(c))); };
    box.append(a);
  }
  list.forEach((c) => box.append(row(c)));
  if (!list.length) {
    box.insertAdjacentHTML('beforeend', `<div class="empty"><b>${query ? 'لا توجد نتائج' : 'لا توجد محادثات هنا'}</b><span>${query ? 'جرّب اسماً آخر' : 'ابدأ محادثة جديدة من زر ✏️ بالأعلى'}</span></div>`);
  }
}

function row(c) {
  const s = cOf(c.id);
  const b = document.createElement('button');
  b.className = 'row';
  b.innerHTML = `
    <div class="av" data-av></div>
    <div class="grow">
      <div class="nm">${esc(c.label || c.title)}</div>
      <div class="pv">${esc(preview(c.last)) || (c.kind === 'group' ? c.count + ' أعضاء' : 'ابدأ المحادثة')}</div>
    </div>
    <div class="side">
      <span>${c.last ? timeOf(c.last.created_at) : ''}</span>
      <span style="display:flex;gap:4px;align-items:center">${s.pin ? '📌' : ''}${s.mute ? '<span class="muted-ic">🔕</span>' : ''}${c.unread && !s.mute ? `<span class="badge">${c.unread}</span>` : ''}</span>
    </div>`;
  setAv(b.querySelector('[data-av]'), c.photo, Array.from(c.title)[0] || '?');
  b.onclick = () => openChat(c);
  let t;
  b.addEventListener('pointerdown', () => { t = setTimeout(() => { t = null; openOpts(c); }, 500); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, () => clearTimeout(t)));
  b.oncontextmenu = (e) => { e.preventDefault(); openOpts(c); };
  return b;
}

$('fabNew').onclick = () => openNewScreen();
$('newChatBtn').onclick = $('fabNew').onclick;
$('newGroupBtn').onclick = openGroupSheet;

/* ================= خيارات المحادثة ================= */
let optChat = null;
function openOpts(c) {
  optChat = c;
  const s = cOf(c.id);
  const peer = c.kind === 'direct' ? c.members.find((id) => id !== me.id) : null;
  $('optTitle').textContent = c.label || c.title;
  $('optPin').textContent = s.pin ? '📌 إلغاء التثبيت' : '📌 تثبيت في الأعلى';
  $('optMute').textContent = s.mute ? '🔔 إلغاء كتم الإشعارات' : '🔕 كتم الإشعارات';
  $('optArch').textContent = s.arch ? '📤 إلغاء الأرشفة' : '🗄️ أرشفة المحادثة';
  $('optInfo').textContent = 'ℹ️ معلومات المحادثة';
  $('optBlock').hidden = !peer;
  $('optReport').hidden = !peer;
  $('optBlock').textContent = (peer && blocked.has(peer) ? '✅ إلغاء حظر ' : '🚫 حظر ') + c.title;
  openSheet('optSheet');
}
$('optPin').onclick = () => { const s = cOf(optChat.id); s.pin = !s.pin; saveCs(); closeAll(); renderList(); };
$('optMute').onclick = () => { const s = cOf(optChat.id); s.mute = !s.mute; saveCs(); closeAll(); renderList(); };
$('optArch').onclick = () => { const s = cOf(optChat.id); s.arch = !s.arch; saveCs(); closeAll(); renderList(); };
$('optInfo').onclick = () => {
  closeAll();
  const extra = optChat.kind === 'direct' && optChat.handle ? ` · @${optChat.handle}` : '';
  toast(`${optChat.kind === 'group' ? 'مجموعة' : 'محادثة خاصة'} · ${optChat.count} ${optChat.count > 2 ? 'أعضاء' : 'عضو'}${extra}`, 'success', 3500);
};
$('chatMenu').onclick = () => { if (active) openOpts(active); };
$('optBlock').onclick = async () => {
  if (!needNet()) return;
  const peer = optChat.members.find((id) => id !== me.id);
  if (blocked.has(peer)) {
    closeAll();
    try {
      const r = await db.listDocuments(DB, C.blocks, [Query.equal('blocker', me.id), Query.equal('blocked', peer), Query.limit(1)]);
      if (r.documents[0]) await db.deleteDocument(DB, C.blocks, r.documents[0].$id);
      blocked.delete(peer); return toast('تم إلغاء الحظر', 'success');
    } catch { return toast('تعذّر إلغاء الحظر', 'error'); }
  }
  if (!confirm('حظر هذا المستخدم؟ لن يتمكن من مراسلتك.')) return;
  closeAll();
  try {
    await db.createDocument(DB, C.blocks, ID.unique(), { blocker: me.id, blocked: peer }, [Permission.read(Role.user(me.id)), Permission.delete(Role.user(me.id))]);
    blocked.add(peer); toast('تم الحظر', 'success');
  } catch { toast('تعذّر الحظر', 'error'); }
};
$('optReport').onclick = async () => {
  if (!needNet()) return;
  const reason = prompt('سبب البلاغ');
  if (!reason || !reason.trim()) return;
  const peer = optChat.members.find((id) => id !== me.id);
  closeAll();
  try {
    await db.createDocument(DB, C.reports, ID.unique(), { reported_user: peer, reason: reason.trim().slice(0, 500) }, []);
    toast('تم إرسال البلاغ', 'success');
  } catch { toast('تعذّر إرسال البلاغ', 'error'); }
};
$('chatSearch').onclick = () => {
  const bar = $('cbar');
  bar.hidden = !bar.hidden;
  if (!bar.hidden) return $('cq').focus();
  chatQ = ''; $('cq').value = ''; renderMessages();
};
$('cbarClose').onclick = () => $('chatSearch').click();
$('cq').oninput = (e) => { chatQ = e.target.value.trim().toLowerCase(); renderMessages(); };

/* ================= فتح محادثة ================= */
async function openChat(c) {
  active = c; selId = null; replyTo = null; editing = null; chatQ = ''; $('cq').value = ''; $('cbar').hidden = true;
  const draft = cOf(c.id).draft || '';
  $('input').value = draft; $('act').textContent = draft ? '➤' : '🎙️';
  $('rbar').hidden = true; $('emojis').hidden = true;
  $('chat').classList.remove('off');
  $('hTitle').textContent = c.label || c.title;
  setAv($('hAv'), c.photo, Array.from(c.title)[0] || '?');
  $('hAv').classList.toggle('online', false);
  setStatus(c.kind === 'group' ? c.count + ' أعضاء' : (c.handle ? '@' + c.handle : 'محادثة خاصة'));
  history.pushState({ chat: c.id }, '');
  const cached = await store.get('msgs:' + c.id);
  if (active !== c) return;
  msgs = (cached && cached.msgs) || []; reactMap = (cached && cached.react) || {}; readMap = (cached && cached.reads) || {}; hasMore = !!(cached && cached.more);
  renderMessages({ stick: true });
  await loadMessages();
  if (active !== c) return;
  markRead();
  updatePresence();
}

function markRead() {
  if (!active || !me) return;
  const latest = msgs[msgs.length - 1];
  cOf(active.id).read = latest ? Date.parse(latest.created_at) : Date.now();
  saveCs();
  active.unread = 0;
  const hit = chats.find((c) => c.id === active.id); if (hit) hit.unread = 0;
  renderList();
  if (isOnline()) saveReadRemote(active.id);
}
async function saveReadRemote(chatId) {
  const now = new Date().toISOString();
  try {
    const r = await db.listDocuments(DB, C.reads, [Query.equal('chat_id', chatId), Query.equal('user_id', me.id), Query.limit(1)]);
    if (r.documents[0]) await db.updateDocument(DB, C.reads, r.documents[0].$id, { last_read_at: now });
    else await db.createDocument(DB, C.reads, ID.unique(), { chat_id: chatId, user_id: me.id, last_read_at: now }, [Permission.read(Role.users()), Permission.update(Role.user(me.id))]);
  } catch (e) { console.error('[read]', e); }
}

function setStatus(t, on = false) {
  const el = $('hStatus');
  el.textContent = t; el.className = on ? 'on' : '';
}
function closeChat() {
  $('chat').classList.add('off');
  active = null;
  renderList();
}
$('back').onclick = () => { if (history.state && history.state.chat) history.back(); else closeChat(); };
window.addEventListener('popstate', () => { if (active) closeChat(); });

/* ================= الرسائل ================= */
async function loadMessages({ older = false } = {}) {
  if (!active || !isOnline()) return;
  const cid = active.id;
  const q = [Query.equal('chat_id', cid), Query.orderDesc('created_at'), Query.limit(PAGE)];
  if (older && msgs.length) q.push(Query.lessThan('created_at', msgs[0].created_at));
  let data;
  try { data = docs(await db.listDocuments(DB, C.messages, q)); }
  catch (error) { if (!isNetErr(error)) toast('تعذّر تحميل الرسائل', 'error'); return; }
  if (!active || active.id !== cid) return;
  const rows = data.slice().reverse();
  if (older) {
    const have = new Set(msgs.map((m) => m.id));
    msgs = [...rows.filter((r) => !have.has(r.id)), ...msgs];
    hasMore = data.length === PAGE;
  } else {
    const first = rows[0];
    const keep = first ? msgs.filter((m) => m.created_at < first.created_at && !m.pending) : [];
    msgs = [...keep, ...rows];
    hasMore = keep.length ? hasMore : data.length === PAGE;
  }
  await loadPeople(rows.map((m) => m.sender_id));
  if (!active || active.id !== cid) return;
  await loadAux(older ? rows.map((m) => m.id) : msgs.slice(-100).map((m) => m.id));
  if (!active || active.id !== cid) return;
  renderMessages(older ? { prepend: true } : {});
  persistMsgs();
}

async function loadAux(ids) {
  if (!active) return;
  const cid = active.id;
  const [rx, rd] = await Promise.all([
    ids.length ? db.listDocuments(DB, C.reacts, [Query.equal('message_id', ids), Query.limit(100)]) : { documents: [] },
    db.listDocuments(DB, C.reads, [Query.equal('chat_id', cid), Query.limit(100)]),
  ]);
  if (!active || active.id !== cid) return;
  ids.forEach((id) => delete reactMap[id]);
  docs(rx).forEach((r) => { (reactMap[r.message_id] ||= []).push(r); });
  readMap = {};
  docs(rd).forEach((r) => { readMap[r.user_id] = Date.parse(r.last_read_at); });
}

function persistMsgs() {
  if (!active) return;
  store.set('msgs:' + active.id, { msgs: msgs.slice(-200), react: reactMap, reads: readMap, more: hasMore });
}

function pendingFor(cid) {
  return outbox.filter((o) => o.chat_id === cid).map((o) => {
    let url = null;
    if (o.blob) { if (!blobUrls.has(o.id)) blobUrls.set(o.id, URL.createObjectURL(o.blob)); url = blobUrls.get(o.id); }
    return { id: o.id, chat_id: o.chat_id, sender_id: me.id, kind: o.kind, body: o.body, media_url: url || o.media_url, reply_to: o.reply_to, created_at: o.created_at, pending: true, failed: !!o.failed };
  });
}

function renderMessages(o = {}) {
  const box = $('msgs');
  const near = box.scrollHeight - box.scrollTop - box.clientHeight < 140;
  const prevH = box.scrollHeight, prevTop = box.scrollTop;
  box.innerHTML = '';
  if (hasMore && !chatQ && isOnline()) {
    const more = document.createElement('button');
    more.className = 'older'; more.textContent = 'تحميل رسائل أقدم';
    more.onclick = async () => { more.disabled = true; more.textContent = 'جارٍ التحميل…'; await loadMessages({ older: true }); };
    box.append(more);
  }
  let lastDay = '';
  const all = [...msgs, ...(active ? pendingFor(active.id) : [])];
  const view = chatQ ? all.filter((m) => (m.body || '').toLowerCase().includes(chatQ)) : all;
  view.forEach((m) => {
    const d = new Date(m.created_at).toDateString();
    if (d !== lastDay) {
      lastDay = d;
      const sep = document.createElement('div');
      sep.className = 'day'; sep.textContent = dayLabel(m.created_at);
      box.append(sep);
    }
    box.append(buildBubble(m));
  });
  if (o.prepend) box.scrollTop = box.scrollHeight - prevH + prevTop;
  else if (o.stick || near) box.scrollTop = box.scrollHeight;
  else box.scrollTop = prevTop;
}

function buildBubble(m) {
  const mine = m.sender_id === me.id;
  const row = document.createElement('div');
  row.className = 'mrow ' + (mine ? 'me' : 'them');
  row.dataset.id = m.id;
  const bub = document.createElement('div');
  bub.className = 'bub' + (selId === m.id ? ' sel' : '') + (m.pending ? ' pending' : '');

  if (!mine && active && active.kind === 'group') {
    const f = document.createElement('div'); f.className = 'from'; f.textContent = nameOf(m.sender_id); bub.append(f);
  }
  if (m.reply_to) {
    const q = msgs.find((x) => x.id === m.reply_to);
    if (q) {
      const d = document.createElement('div'); d.className = 'quote';
      const b = document.createElement('b'); b.textContent = nameOf(q.sender_id); d.append(b);
      d.append(document.createTextNode(q.body || { voice: 'رسالة صوتية', image: 'صورة', video: 'فيديو' }[q.kind] || ''));
      d.onclick = (e) => { e.stopPropagation(); jumpTo(q.id); };
      bub.append(d);
    }
  }
  if (m.kind === 'image' && m.media_url) {
    const im = document.createElement('img'); im.className = 'media'; im.loading = 'lazy'; im.alt = '';
    im.src = m.media_url;
    im.onclick = (e) => { e.stopPropagation(); openLightbox(m.media_url); };
    bub.append(im);
  }
  if (m.kind === 'video' && m.media_url) {
    const v = document.createElement('video'); v.className = 'media'; v.src = m.media_url; v.controls = true; v.preload = 'metadata';
    v.onclick = (e) => e.stopPropagation();
    bub.append(v);
  }
  if (m.kind === 'voice' && m.media_url) {
    const au = document.createElement('audio'); au.controls = true; au.src = m.media_url;
    au.onclick = (e) => e.stopPropagation();
    bub.append(au);
  }
  if (m.body) { const t = document.createElement('div'); t.textContent = m.body; bub.append(t); }

  const info = document.createElement('div');
  info.className = 'info';
  let tick = '';
  if (mine) {
    if (m.failed) tick = ' ⚠️';
    else if (m.pending) tick = ' 🕓';
    else {
      const others = active ? active.members.filter((id) => id !== me.id) : [];
      const seen = others.length && others.every((id) => (readMap[id] || 0) >= Date.parse(m.created_at));
      tick = seen ? ' ✓✓' : ' ✓';
    }
  }
  info.textContent = (m.edited_at ? 'معدّلة · ' : '') + timeOf(m.created_at) + tick;
  const rxs = reactMap[m.id] || [];
  if (rxs.length) {
    const box = document.createElement('div');
    box.className = 'rx';
    const counts = {};
    rxs.forEach((r) => {
      counts[r.emoji] = counts[r.emoji] || { n: 0, mine: false };
      counts[r.emoji].n++;
      if (r.user_id === me.id) counts[r.emoji].mine = true;
    });
    Object.entries(counts).forEach(([e, v]) => {
      const s = document.createElement('span');
      s.textContent = `${e} ${v.n}`;
      if (v.mine) s.className = 'mine';
      s.onclick = (ev) => { ev.stopPropagation(); toggleReact(m.id, e, v.mine); };
      box.append(s);
    });
    bub.append(box);
  }
  bub.append(info);
  if (selId === m.id) actionsFor(m, bub);
  bub.onclick = () => { selId = selId === m.id ? null : m.id; renderMessages(); };
  row.append(bub);
  return row;
}

function actionsFor(m, bub) {
  const acts = document.createElement('div');
  acts.className = 'acts';
  const add = (label, fn) => {
    const b = document.createElement('button'); b.textContent = label;
    b.onclick = (e) => { e.stopPropagation(); fn(); };
    acts.append(b);
  };
  if (m.pending) {
    if (m.failed) add('🔁 إعادة المحاولة', () => { const o = outbox.find((x) => x.id === m.id); if (o) { o.failed = false; persistOutbox(); renderMessages(); flushOutbox(); } });
    add('🗑️ إلغاء الإرسال', () => { removeOutbox(m.id); selId = null; renderMessages(); paintNet(); });
    bub.append(acts); return;
  }
  add('↩️ رد', () => {
    replyTo = m; editing = null;
    setReply('الرد على ' + nameOf(m.sender_id), m.body || 'مرفق');
    $('input').focus();
  });
  ['❤️', '👍', '😂'].forEach((e) => add(e, () => toggleReact(m.id, e, (reactMap[m.id] || []).some((r) => r.emoji === e && r.user_id === me.id))));
  add('↪️ توجيه', () => openForward(m));
  if (m.body) add('📋 نسخ', async () => {
    try { await navigator.clipboard.writeText(m.body); toast('تم النسخ', 'success'); } catch { toast('تعذّر النسخ', 'error'); }
  });
  if (m.sender_id === me.id) {
    if (m.kind === 'text') add('✏️ تعديل', () => {
      if (!needNet()) return;
      editing = m; replyTo = null;
      setReply('تعديل الرسالة', m.body);
      $('input').value = m.body; $('input').focus();
    });
    add('🗑️ حذف', async () => {
      if (!needNet()) return;
      if (!confirm('حذف هذه الرسالة للجميع؟')) return;
      try { await db.deleteDocument(DB, C.messages, m.id); }
      catch { return toast('تعذّر الحذف', 'error'); }
      msgs = msgs.filter((x) => x.id !== m.id);
      selId = null; renderMessages(); persistMsgs(); toast('تم الحذف', 'success');
    });
  }
  bub.append(acts);
}

async function toggleReact(mid, emoji, mine) {
  if (!needNet()) return;
  try {
    if (mine) {
      const r = await db.listDocuments(DB, C.reacts, [Query.equal('message_id', mid), Query.equal('user_id', me.id), Query.equal('emoji', emoji), Query.limit(1)]);
      if (r.documents[0]) await db.deleteDocument(DB, C.reacts, r.documents[0].$id);
    } else {
      await db.createDocument(DB, C.reacts, ID.unique(), { message_id: mid, user_id: me.id, emoji },
        [Permission.read(Role.users()), Permission.delete(Role.user(me.id))]);
    }
  } catch { return toast('تعذّر التفاعل', 'error'); }
  await loadAux(msgs.slice(-100).map((m) => m.id));
  renderMessages(); persistMsgs();
}

function jumpTo(id) {
  if (chatQ) { chatQ = ''; $('cq').value = ''; renderMessages(); }
  const el = document.querySelector(`#msgs [data-id="${CSS.escape(id)}"]`);
  if (!el) return;
  el.scrollIntoView({ block: 'center' });
  const b = el.querySelector('.bub');
  b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 1500);
}

let fwdMsg = null;
function openForward(m) {
  fwdMsg = m;
  const list = $('fwdList');
  list.innerHTML = '';
  chats.forEach((c) => {
    const b = document.createElement('button');
    b.className = 'opt';
    b.textContent = c.label || c.title;
    b.onclick = () => {
      closeAll();
      queueMessage({ chat_id: c.id, members: c.members, kind: fwdMsg.kind, body: fwdMsg.body, media_url: fwdMsg.media_url });
      toast(isOnline() ? 'تم التوجيه' : 'سيُوجَّه عند عودة الاتصال', 'success');
    };
    list.append(b);
  });
  if (!chats.length) list.innerHTML = '<p class="hint">لا توجد محادثات</p>';
  openSheet('fwdSheet');
}

function setReply(label, text) {
  if (!label) { $('rbar').hidden = true; return; }
  const t = $('rtext');
  t.textContent = '';
  const b = document.createElement('b'); b.textContent = label;
  t.append(b, document.createTextNode(text || ''));
  $('rbar').hidden = false;
}
function clearComposer() {
  $('input').value = ''; editing = null; replyTo = null;
  setReply(null); $('act').textContent = '🎙️';
  if (active) { cOf(active.id).draft = ''; saveCs(); }
}
$('rcancel').onclick = clearComposer;

/* ================= الإرسال (صندوق الإرسال المؤجّل) ================= */
const persistOutbox = () => store.set('outbox', outbox);
function removeOutbox(id) {
  outbox = outbox.filter((o) => o.id !== id);
  const u = blobUrls.get(id); if (u) { URL.revokeObjectURL(u); blobUrls.delete(id); }
  persistOutbox();
}
function queueMessage(extra) {
  const item = { id: uuid(), uid: me.id, kind: 'text', body: null, media_url: null, reply_to: null, created_at: new Date().toISOString(), ...extra };
  outbox.push(item);
  persistOutbox();
  if (active && active.id === item.chat_id) renderMessages({ stick: true });
  paintNet();
  flushOutbox();
}
function sendMsg(extra) {
  if (!active) return;
  queueMessage({ chat_id: active.id, members: active.members, reply_to: replyTo ? replyTo.id : null, ...extra });
  replyTo = null; setReply(null);
}

async function uploadMedia(blob, ext) {
  const file = new File([blob], `${uuid()}.${ext}`, { type: blob.type || 'application/octet-stream' });
  const f = await storage.createFile(BUCKET, ID.unique(), file, [Permission.read(Role.any())]);
  return fileUrl(f.$id);
}

async function flushOutbox() {
  if (flushing || !me || !isOnline() || !outbox.some((o) => !o.failed)) return;
  flushing = true; paintNet();
  let sent = false;
  try {
    for (const o of outbox.filter((x) => !x.failed)) {
      try {
        let url = o.media_url || null;
        if (o.blob && !url) { url = await uploadMedia(o.blob, o.ext || 'bin'); o.media_url = url; }
        const members = (o.members && o.members.length ? o.members : [me.id]);
        const row = {
          chat_id: o.chat_id, sender_id: me.id, kind: o.kind, body: o.body || null,
          media_url: url, reply_to: o.reply_to || null, edited_at: null, created_at: o.created_at,
        };
        const perms = [...members.map((uid) => Permission.read(Role.user(uid))), Permission.update(Role.user(me.id)), Permission.delete(Role.user(me.id))];
        let saved;
        try { saved = one(await db.createDocument(DB, C.messages, o.id, row, perms)); }
        catch (error) {
          if (error.code === 409) saved = null; // أُرسلت سابقاً
          else throw error;
        }
        removeOutbox(o.id);
        sent = true;
        if (saved && active && active.id === saved.chat_id && !msgs.find((x) => x.id === saved.id)) msgs.push(saved);
      } catch (x) {
        if (isNetErr(x)) break;
        console.error('[outbox]', x); o.failed = true;
      }
    }
  } finally {
    flushing = false; persistOutbox(); paintNet();
    if (active) { renderMessages({ stick: true }); persistMsgs(); }
    if (sent) loadChats();
  }
}

function handleAct() {
  const t = $('input').value.trim();
  if (t) return sendText(t);
  toggleRec();
}
async function sendText(t) {
  if (editing) {
    if (!needNet()) return;
    const when = new Date().toISOString();
    try { await db.updateDocument(DB, C.messages, editing.id, { body: t, edited_at: when }); }
    catch { return toast('تعذّر التعديل', 'error'); }
    const m = msgs.find((x) => x.id === editing.id);
    if (m) Object.assign(m, { body: t, edited_at: when });
    clearComposer(); renderMessages(); persistMsgs(); return;
  }
  $('input').value = ''; $('act').textContent = '🎙️';
  cOf(active.id).draft = ''; saveCs();
  sendMsg({ body: t.slice(0, 4000) });
}
$('act').onclick = handleAct;
$('input').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && $('input').value.trim()) { e.preventDefault(); handleAct(); } });
$('input').addEventListener('input', () => {
  $('act').textContent = $('input').value.trim() ? '➤' : '🎙️';
  if (active) { cOf(active.id).draft = $('input').value; saveCs(); }
});

['😀', '😂', '😍', '😊', '🔥', '🎉', '❤️', '👍', '🙏', '😢', '😡', '💯', '🥰', '😎', '🤔', '👏', '✨', '💪', '🌹', '🎈'].forEach((em) => {
  const b = document.createElement('button'); b.textContent = em;
  b.onclick = () => { $('input').value += em; $('input').dispatchEvent(new Event('input')); $('input').focus(); };
  $('emojis').append(b);
});
$('emojiBtn').onclick = () => { $('emojis').hidden = !$('emojis').hidden; };

/* الوسائط: تُضغط وتُوضع في الصندوق، فتعمل حتى دون اتصال */
$('mediaFile').onchange = async (e) => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f || !active) return;
  const isVideo = f.type.startsWith('video/'), isImage = f.type.startsWith('image/');
  if (!isVideo && !isImage) return toast('نوع الملف غير مدعوم', 'error');
  if (isVideo && f.size > 25 * 1024 * 1024) return toast('الفيديو يجب أن يكون أقل من 25 ميجا', 'error');
  if (isImage && f.size > 15 * 1024 * 1024) return toast('الصورة يجب أن تكون أقل من 15 ميجا', 'error');
  try {
    if (isVideo) {
      const ext = /quicktime/.test(f.type) ? 'mov' : /webm/.test(f.type) ? 'webm' : 'mp4';
      sendMsg({ kind: 'video', blob: f, ext });
    } else {
      const src = await new Promise((r, j) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.onerror = j; fr.readAsDataURL(f); });
      const im = new Image();
      await new Promise((r, j) => { im.onload = r; im.onerror = j; im.src = src; });
      const k = Math.min(1, 1600 / Math.max(im.width, im.height));
      const c = document.createElement('canvas');
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.82));
      if (!blob) throw new Error('canvas');
      sendMsg({ kind: 'image', blob, ext: 'jpg' });
    }
  } catch { toast('تعذّرت معالجة الملف', 'error'); }
};

async function toggleRec() {
  if (!active) return;
  if (rec) return rec.stop();
  if (!navigator.mediaDevices || !window.MediaRecorder) return toast('التسجيل الصوتي غير مدعوم', 'error');
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    chunks = [];
    rec = new MediaRecorder(stream);
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      const type = rec.mimeType || 'audio/webm';
      const blob = new Blob(chunks, { type });
      rec = null; $('act').classList.remove('rec'); $('act').textContent = '🎙️';
      if (!blob.size) return;
      if (blob.size > 25 * 1024 * 1024) return toast('التسجيل كبير جداً', 'error');
      const ext = /mp4|aac/.test(type) ? 'm4a' : /ogg/.test(type) ? 'ogg' : 'webm';
      sendMsg({ kind: 'voice', blob, ext });
    };
    rec.start();
    $('act').classList.add('rec'); $('act').textContent = '⏹';
    toast('جارٍ التسجيل… اضغط ⏹ للإرسال', '', 3500);
  } catch { toast('لم نتمكن من الوصول إلى الميكروفون', 'error'); }
}

/* ================= اللحظي (Realtime) ================= */
let unsubRT = null;
async function subscribe() {
  unsubscribe();
  const base = `tablesdb.${DB}.tables.`;
  const channels = [C.messages, C.reacts, C.reads, C.members].map((c) => base + c + '.rows');
  try {
    const sub = await rtClient.subscribe(channels, (res) => {
      const ch = (res.channels || []).join(' ');
      const ev = (res.events || []).join(' ');
      const p = res.payload || {};
      if (ch.includes('.tables.' + C.messages + '.')) return onMessageEvent(ev, p);
      if (ch.includes('.tables.' + C.reacts + '.') || ch.includes('.tables.' + C.reads + '.')) {
        if (active) loadAux(msgs.slice(-100).map((m) => m.id)).then(() => renderMessages());
        return;
      }
      if (ch.includes('.tables.' + C.members + '.') && p.user_id === me.id) loadChats();
    });
    unsubRT = () => sub.unsubscribe();
  } catch (e) { console.error('[realtime]', e); }
}
function unsubscribe() {
  if (unsubRT) { try { unsubRT(); } catch {} unsubRT = null; }
}
async function onMessageEvent(ev, raw) {
  const n = one(raw);
  if (ev.endsWith('.create')) {
    if (n.sender_id !== me.id && st.notif && document.hidden && 'Notification' in window && Notification.permission === 'granted' && !cOf(n.chat_id).mute) {
      new Notification(nameOf(n.sender_id) || 'LMLM', { body: n.body || 'رسالة جديدة', tag: n.chat_id });
    }
    if (active && n.chat_id === active.id) {
      if (!msgs.find((x) => x.id === n.id)) {
        await loadPeople([n.sender_id]);
        msgs.push(n); removeOutboxQuiet(n.id); renderMessages(); persistMsgs();
        if (n.sender_id !== me.id) markRead();
      }
    } else if (n.sender_id !== me.id && !cOf(n.chat_id).mute) {
      toast('رسالة جديدة', '', 2000);
    }
  } else if (ev.endsWith('.update')) {
    const m = msgs.find((x) => x.id === n.id);
    if (m) { Object.assign(m, n); renderMessages(); persistMsgs(); }
  } else if (ev.endsWith('.delete')) {
    msgs = msgs.filter((x) => x.id !== n.id);
    if (active) { renderMessages(); persistMsgs(); }
  }
  loadChats();
}
function removeOutboxQuiet(id) { if (outbox.some((o) => o.id === id)) removeOutbox(id); }

/* الحضور: آخر ظهور عبر حقل last_seen (بديل بسيط دون قنوات Presence) */
const beat = () => {
  if (me && isOnline() && !document.hidden) {
    db.updateDocument(DB, C.profiles, me.id, { last_seen: new Date().toISOString() }).catch(() => {});
  }
};
setInterval(beat, 60000);
function updatePresence() {
  if (!active) return;
  if (active.kind === 'direct') {
    const other = active.members.find((id) => id !== me.id);
    refreshPerson(other).then(() => {
      const ls = people[other] && people[other].last_seen;
      const on = !!ls && Date.now() - Date.parse(ls) < 2 * 60 * 1000;
      const lsText = ls ? 'آخر ظهور ' + (new Date(ls).toDateString() === new Date().toDateString() ? timeOf(ls) : dayLabel(ls)) : (active.handle ? '@' + active.handle : 'محادثة خاصة');
      setStatus(on ? 'متصل الآن' : lsText, on);
      $('hAv').classList.toggle('online', on);
    });
  }
}

/* ================= جهات الاتصال والبحث ================= */
async function loadContacts() {
  if (!me || !isOnline()) return;
  try {
    const [c, b] = await Promise.all([
      db.listDocuments(DB, C.contacts, [Query.equal('owner_id', me.id), Query.limit(100)]),
      db.listDocuments(DB, C.blocks, [Query.equal('blocker', me.id), Query.limit(100)]),
    ]);
    contactIds = docs(c).map((r) => r.contact_id);
    store.set('contacts', contactIds);
    await loadPeople(contactIds);
    blocked = new Set(docs(b).map((r) => r.blocked));
  } catch (e) { console.error('[contacts]', e); }
}

function openNewScreen() {
  ['tabChats', 'tabSettings', 'tabSoon'].forEach((id) => ($(id).hidden = true));
  $('tabs').hidden = true;
  $('tabNew').hidden = false;
  $('nSearch').value = '';
  renderNew();
  loadContacts().then(renderNew);
}
function closeNew() { $('tabNew').hidden = true; $('tabs').hidden = false; switchTab('chats'); }
$('newBack').onclick = closeNew;
let searchTok = 0, searchTimer = null;
$('nSearch').oninput = () => {
  clearTimeout(searchTimer);
  const q = $('nSearch').value.trim();
  if (!q) return renderNew();
  searchTimer = setTimeout(() => searchPeople(q), 300);
};
$('shareMe').onclick = () => shareMe();

function personRow(p, onOpen, actionEl) {
  const b = document.createElement('button');
  b.className = 'row';
  b.innerHTML = `<div class="av" data-av></div><div class="grow"><div class="nm">${esc(p.name || p.username)}</div><div class="pv">@${esc(p.username)}${p.city ? ' · ' + esc(p.city) : ''}</div></div>`;
  setAv(b.querySelector('[data-av]'), p.photo, initial(p));
  if (actionEl) b.append(actionEl);
  b.onclick = () => onOpen(p);
  return b;
}
function addBtn(p) {
  const isContact = contactIds.includes(p.id);
  const s = document.createElement('span');
  s.className = 'pv'; s.style.padding = '6px 4px';
  s.textContent = isContact ? '✓ في جهات الاتصال' : '➕';
  if (!isContact) s.onclick = (e) => { e.stopPropagation(); addContact(p); };
  return s;
}
function renderNew() {
  const box = $('nList');
  box.innerHTML = '';
  const addRow = (icon, title, sub, fn) => {
    const b = document.createElement('button');
    b.className = 'row';
    b.innerHTML = `<div class="av" style="background:var(--acc)">${icon}</div><div class="grow"><div class="nm">${title}</div><div class="pv">${sub}</div></div>`;
    b.onclick = fn; box.append(b);
  };
  addRow('➕', 'جهة اتصال جديدة', 'أضف شخصاً بمعرّفه أو بريده أو رقم هاتفه', openAddSheet);
  addRow('🔗', 'دعوة الأصدقاء', 'شارك رابط ملفك الشخصي', shareMe);
  box.insertAdjacentHTML('beforeend', '<div class="sec">جهات الاتصال</div>');
  const list = contactIds.map((id) => people[id]).filter(Boolean);
  if (!list.length) box.insertAdjacentHTML('beforeend', '<div class="empty"><b>لا توجد جهات اتصال بعد</b><span>أضف شخصاً بمعرّفه أو بريده أو رقم هاتفه، أو ابحث عنه بالاسم</span></div>');
  list.forEach((p) => box.append(personRow(p, startWith)));
}

/* البحث: بالبريد والهاتف عبر دالة الخادم (تحترم خيار "قابل للاكتشاف")، وبالمعرّف والاسم مباشرة */
async function findMany(q) {
  q = q.trim();
  const digits = normPhone(q);
  if (EMAIL_RE.test(q) || /^\+?\d{6,}$/.test(digits)) {
    const exec = await fns.createExecution(FN_FIND, JSON.stringify({ q }), false);
    if (exec.responseStatusCode !== 200) return [];
    return safeJson(exec.responseBody).users || [];
  }
  const safe = q.replace(/^@/, '').replace(/[%,()*\\"':]/g, '');
  if (!safe) return [];
  const lower = safe.toLowerCase();
  const byUser = docs(await db.listDocuments(DB, C.profiles, [Query.startsWith('username', lower), Query.limit(20)]));
  const byName = docs(await db.listDocuments(DB, C.profiles, [Query.startsWith('name', safe), Query.limit(20)]));
  const seen = new Map();
  [...byUser, ...byName].forEach((p) => { if (p.id !== me.id) seen.set(p.id, p); });
  return [...seen.values()];
}
async function searchPeople(q) {
  const tok = ++searchTok;
  const box = $('nList');
  if (!isOnline()) { box.innerHTML = '<div class="empty"><b>أنت غير متصل</b><span>البحث عن أشخاص يحتاج إنترنت</span></div>'; return; }
  box.innerHTML = '<div class="empty"><span>جارٍ البحث…</span></div>';
  let found = [];
  try { found = await findMany(q); } catch { found = []; }
  if (tok !== searchTok) return;
  found.forEach((p) => { people[p.id] = { ...(people[p.id] || {}), ...p }; });
  box.innerHTML = '';
  if (!found.length) { box.innerHTML = '<div class="empty"><b>لا توجد نتائج</b><span>تأكد من الاسم أو المعرّف أو البريد أو الرقم</span></div>'; return; }
  found.forEach((p) => box.append(personRow(p, startWith, addBtn(p))));
}

function openAddSheet() {
  $('aQ').value = ''; $('aRes').textContent = ''; $('aAdd').hidden = true; addFound = null;
  openSheet('addSheet');
}
$('aFind').onclick = async () => {
  const q = $('aQ').value.trim();
  if (!q) return shake($('aQ'));
  if (!needNet()) return;
  setBusy($('aFind'), true, 'جارٍ البحث…');
  let list = [];
  try { list = await findMany(/^@?[A-Za-z0-9_]{3,20}$/.test(q) ? '@' + q : q); } catch {}
  const exact = list.find((p) => p.username === cleanHandle(q));
  addFound = exact || (list.length === 1 ? list[0] : null);
  setBusy($('aFind'), false);
  const res = $('aRes');
  if (addFound) {
    people[addFound.id] = { ...(people[addFound.id] || {}), ...addFound };
    res.textContent = `${addFound.name || addFound.username} (@${addFound.username})`;
  } else if (list.length > 1) {
    res.textContent = `وجدنا ${list.length} نتيجة. اكتب المعرّف الدقيق (@…) أو استخدم البحث في شاشة المحادثة الجديدة`;
  } else res.textContent = 'لم نجد أي مستخدم. جرّب المعرّف أو البريد أو الرقم';
  $('aAdd').hidden = !addFound;
};
$('aAdd').onclick = () => addFound && addContact(addFound, true);

async function addContact(p, fromSheet = false) {
  if (!needNet()) return;
  if (!contactIds.includes(p.id)) {
    try {
      await db.createDocument(DB, C.contacts, ID.unique(), { owner_id: me.id, contact_id: p.id },
        [Permission.read(Role.user(me.id)), Permission.delete(Role.user(me.id))]);
    } catch (error) { if (error.code !== 409) return toast('تعذّرت الإضافة', 'error'); }
  }
  await loadContacts();
  if (fromSheet) closeAll();
  renderNew();
  toast('تمت الإضافة إلى جهات الاتصال', 'success');
}

/* إنشاء محادثة مباشرة أو جماعية: المحادثة + الأعضاء */
async function createChat(kind, name, memberIds) {
  const cid = ID.unique();
  await db.createDocument(DB, C.chats, cid, { kind, name: name || null, created_by: me.id, created_at: new Date().toISOString() },
    [Permission.read(Role.users())]);
  const all = [...new Set([me.id, ...memberIds])];
  for (const uid of all) {
    await db.createDocument(DB, C.members, ID.unique(), { chat_id: cid, user_id: uid },
      [Permission.read(Role.users())]);
  }
  return cid;
}

async function startWith(p) {
  if (p.id === me.id) return toast('لا يمكنك مراسلة نفسك', 'error');
  closeNew();
  const existing = chats.find((c) => c.kind === 'direct' && c.members.includes(p.id));
  if (existing) return openChat(existing);
  if (!needNet()) return;
  let cid;
  try { cid = await createChat('direct', null, [p.id]); }
  catch { return toast('تعذّر فتح المحادثة', 'error'); }
  await loadChats();
  const c = chats.find((x) => x.id === cid);
  if (c) openChat(c);
}

async function shareMe() {
  const url = `${location.origin}${location.pathname}?u=${encodeURIComponent(profile.username)}`;
  const data = { title: 'LMLM', text: `تواصل معي على LMLM: @${profile.username}`, url };
  if (navigator.share) { try { await navigator.share(data); } catch {} return; }
  try { await navigator.clipboard.writeText(url); toast('تم نسخ رابط ملفك', 'success'); }
  catch { toast(url, '', 6000); }
}

/* محادثة جديدة بمعرّف/بريد/هاتف */
$('ncGo').onclick = async () => {
  const q = $('ncUser').value.trim();
  if (!q) return shake($('ncUser'));
  if (!needNet()) return;
  setBusy($('ncGo'), true, 'جارٍ البحث…');
  let list = [];
  try { list = await findMany(/^@?[A-Za-z0-9_]{3,20}$/.test(q) ? '@' + q : q); } catch {}
  setBusy($('ncGo'), false);
  const p = list.find((x) => x.username === cleanHandle(q)) || (list.length === 1 ? list[0] : null);
  if (!p) { toast(list.length > 1 ? 'نتائج كثيرة، اكتب المعرّف الدقيق' : 'لم نجد هذا المستخدم', 'error'); return shake($('ncUser')); }
  closeAll();
  people[p.id] = { ...(people[p.id] || {}), ...p };
  startWith(p);
};

/* مجموعة جديدة: اختيار من جهات الاتصال + معرّفات يدوية */
function openGroupSheet() {
  $('gName').value = ''; $('gUsers').value = '';
  fillGroupPick();
  openSheet('groupSheet');
  loadContacts().then(() => { if (!$('groupSheet').hidden) fillGroupPick(); });
}
function fillGroupPick() {
  const box = $('gPick'); box.innerHTML = '';
  contactIds.map((id) => people[id]).filter(Boolean).forEach((p) => {
    const l = document.createElement('label'); l.className = 'pickrow';
    const cb = document.createElement('input'); cb.type = 'checkbox'; cb.value = p.id;
    const s = document.createElement('span'); s.textContent = `${p.name || p.username} (@${p.username})`;
    l.append(cb, s); box.append(l);
  });
  $('gPickWrap').hidden = !box.children.length;
}
$('gGo').onclick = async () => {
  const name = cleanName($('gName').value);
  if (!name) return shake($('gName'));
  if (!needNet()) return;
  const picked = [...document.querySelectorAll('#gPick input:checked')].map((i) => i.value);
  const handles = $('gUsers').value.split(/[,\s،]+/).map(cleanHandle).filter(Boolean);
  setBusy($('gGo'), true, 'جارٍ الإنشاء…');
  const ids = new Set(picked);
  try {
    for (const h of handles.slice(0, 50)) {
      const r = await db.listDocuments(DB, C.profiles, [Query.equal('username', h), Query.limit(1)]);
      if (r.documents[0]) ids.add(r.documents[0].$id);
    }
  } catch {}
  ids.delete(me.id);
  if (!ids.size) { setBusy($('gGo'), false); return toast('اختر عضواً واحداً على الأقل', 'error'); }
  let cid;
  try { cid = await createChat('group', name, [...ids]); }
  catch { setBusy($('gGo'), false); return toast('تعذّر الإنشاء', 'error'); }
  setBusy($('gGo'), false);
  closeAll();
  await loadChats();
  const c = chats.find((x) => x.id === cid);
  if (c) openChat(c);
  toast('تم إنشاء المجموعة', 'success');
};

/* ================= الملف الشخصي ================= */
async function openProfile() {
  $('pName').value = profile.name || '';
  $('pUser').value = profile.username ? '@' + profile.username : '';
  $('pBio').value = profile.bio || '';
  $('pCity').value = profile.city || '';
  $('pLink').value = profile.link || '';
  $('pBirth').value = ''; $('pBirth').max = new Date().toISOString().slice(0, 10);
  $('pEmail').value = ''; $('pPhone').value = ''; $('pFind').checked = true; $('pPass').value = '';
  setAv($('picImg'), profile.photo, initial(profile));
  openSheet('profileSheet');
  const cached = await store.get('private');
  const apply = (d) => { if (!d) return; $('pEmail').value = d.email || ''; $('pPhone').value = d.phone || ''; $('pBirth').value = d.birth || ''; $('pFind').checked = d.discoverable !== false; };
  if (cached && cached.id === me.id) apply(cached);
  if (isOnline()) {
    try {
      const d = one(await db.getDocument(DB, C.priv, me.id));
      store.set('private', d); apply(d);
    } catch {}
  }
}
$('openProfile').onclick = openProfile;
$('copyHandle').onclick = async () => {
  try { await navigator.clipboard.writeText(profile.username || ''); toast('تم نسخ المعرّف', 'success'); } catch { toast('@' + profile.username, '', 4000); }
};

$('picFile').onchange = (e) => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f || !needNet()) return;
  if (!f.type.startsWith('image/')) return toast('اختر ملف صورة', 'error');
  if (f.size > 20 * 1024 * 1024) return toast('الصورة كبيرة جداً', 'error');
  const fr = new FileReader();
  fr.onerror = () => toast('تعذّرت قراءة الصورة', 'error');
  fr.onload = () => {
    const im = new Image();
    im.onerror = () => toast('ملف الصورة غير مدعوم أو تالف', 'error');
    im.onload = async () => {
      const done = busy('جارٍ رفع الصورة…');
      try {
        const side = Math.min(im.width, im.height);
        const c = document.createElement('canvas'); c.width = c.height = 320;
        c.getContext('2d').drawImage(im, (im.width - side) / 2, (im.height - side) / 2, side, side, 0, 0, 320, 320);
        const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.85));
        if (!blob) throw new Error('canvas');
        const photo = await uploadMedia(blob, 'jpg');
        profile = one(await db.updateDocument(DB, C.profiles, me.id, { photo }));
        people[me.id] = profile; store.set('profile', profile);
        setAv($('picImg'), photo, initial(profile)); paintSettingsProfile(); renderList();
        toast('تم تحديث الصورة', 'success');
      } catch (x) { console.error('[avatar]', x); toast('تعذّر الرفع', 'error'); }
      finally { done(); }
    };
    im.src = fr.result;
  };
  fr.readAsDataURL(f);
};

$('pSave').onclick = async () => {
  if (!needNet()) return;
  const name = cleanName($('pName').value);
  const bio = $('pBio').value.trim().slice(0, 160);
  const city = $('pCity').value.trim().slice(0, 40);
  let link = $('pLink').value.trim();
  const birth = $('pBirth').value || null;
  const email = $('pEmail').value.trim().toLowerCase() || null;
  const phone = normPhone($('pPhone').value).replace(/^00/, '+') || null;
  const np = $('pPass').value;
  if (!name) return shake($('pName'));
  if (birth && (birth < '1900-01-01' || birth > new Date().toISOString().slice(0, 10))) { toast('تاريخ الميلاد غير صحيح', 'error'); return shake($('pBirth')); }
  if (link) {
    if (!/^[a-z][a-z0-9+.-]*:/i.test(link)) link = 'https://' + link;
    try { const u = new URL(link); if (!/^https?:$/.test(u.protocol)) throw 0; link = u.href; }
    catch { toast('الرابط غير صحيح (يجب أن يبدأ بـ https://)', 'error'); return shake($('pLink')); }
  }
  if (email && !EMAIL_RE.test(email)) { toast('البريد غير صحيح', 'error'); return shake($('pEmail')); }
  if (phone && !/^\+?\d{6,15}$/.test(phone)) { toast('رقم الهاتف غير صحيح (استخدم الصيغة الدولية مثل +20…)', 'error'); return shake($('pPhone')); }
  if (np && np.length < 8) { toast('كلمة المرور 8 أحرف على الأقل', 'error'); return shake($('pPass')); }

  setBusy($('pSave'), true, 'جارٍ الحفظ…');
  try {
    const patch = { name, bio, city, link };
    try {
      profile = one(await db.updateDocument(DB, C.profiles, me.id, patch));
    } catch { return toast('تعذّر حفظ الملف', 'error'); }
    people[me.id] = profile; store.set('profile', profile);

    const priv = { email, phone, birth, discoverable: $('pFind').checked };
    try {
      await db.updateDocument(DB, C.priv, me.id, priv);
    } catch (e) {
      if (e.code !== 404) return toast('تعذّر حفظ البيانات الخاصة', 'error');
      try {
        await db.createDocument(DB, C.priv, me.id, priv, [Permission.read(Role.user(me.id)), Permission.update(Role.user(me.id)), Permission.delete(Role.user(me.id))]);
      } catch { return toast('تعذّر حفظ البيانات الخاصة', 'error'); }
    }
    store.set('private', { id: me.id, ...priv });

    if (np) {
      try { await account.updatePassword(np); $('pPass').value = ''; }
      catch (e2) { return toast(authMsg(e2), 'error'); }
    }
    paintSettingsProfile(); renderList();
    toast('تم الحفظ', 'success');
    closeAll();
  } finally { setBusy($('pSave'), false); }
};

$('openAbout').onclick = () => openSheet('aboutSheet');
$('logoutBtn').onclick = async () => {
  if (!confirm('هل تريد تسجيل الخروج؟')) return;
  if (outbox.length && !confirm(`لديك ${outbox.length} رسالة لم تُرسل بعد وستُفقد. متابعة؟`)) return;
  try { await account.deleteSession('current'); } catch (x) { console.error('[signOut]', x); }
  await forceLogout();
};
$('deleteAcc').onclick = () => {
  // حذف الحساب يحتاج صلاحيات خادم (API key)؛ سيُضاف عبر دالة مخصصة لاحقاً
  toast('حذف الحساب غير مفعّل بعد في هذه النسخة', 'error', 4000);
};

/* ================= متفرقات ================= */
function openLightbox(src) {
  const lb = document.createElement('div');
  lb.className = 'lb';
  const img = document.createElement('img'); img.src = src; img.alt = '';
  const x = document.createElement('button'); x.textContent = '✕'; x.setAttribute('aria-label', 'إغلاق');
  lb.append(img, x);
  lb.onclick = (e) => { if (e.target !== img) lb.remove(); };
  document.body.append(lb);
}
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; });
window.addEventListener('appinstalled', () => { deferredPrompt = null; toast('تم التثبيت', 'success'); });
document.querySelectorAll('[data-install]').forEach((b) => b.onclick = async () => {
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return toast('التطبيق مثبّت بالفعل');
  if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; return; }
  if (/iPad|iPhone|iPod/.test(navigator.userAgent)) return toast('اضغط زر المشاركة ثم "إضافة إلى الشاشة الرئيسية"', '', 5000);
  toast('من قائمة المتصفح اختر "تثبيت التطبيق"', '', 4000);
});
document.querySelectorAll('[data-share]').forEach((b) => b.onclick = async () => {
  const url = location.origin + location.pathname;
  if (navigator.share) { try { await navigator.share({ title: 'LMLM', text: 'انضم إلى LMLM', url }); } catch {} return; }
  try { await navigator.clipboard.writeText(url); toast('تم نسخ الرابط', 'success'); } catch { toast(url, '', 5000); }
});

$('msgs').addEventListener('scroll', () => {
  const m = $('msgs');
  $('jump').hidden = m.scrollHeight - m.scrollTop - m.clientHeight < 120;
});
$('jump').onclick = () => { const m = $('msgs'); m.scrollTop = m.scrollHeight; };

let errToastAt = 0;
window.addEventListener('error', (e) => {
  console.error('[window.error]', e.message);
  if (/ResizeObserver/.test(e.message || '') || Date.now() - errToastAt < 10000) return;
  errToastAt = Date.now(); toast('حدث خطأ غير متوقع', 'error', 3000);
});

/* ================= الإقلاع ================= */
async function loadLib() {
  const mod = await import(SDK_URL);
  ({ Client, Account, TablesDB, Storage, Functions, Realtime, ID, Query, Permission, Role } = mod);
  return mod;
}
function bootFail(msg) {
  $('bootSpin').hidden = true;
  $('bootMsg').textContent = msg; $('bootMsg').className = 'err';
  $('bootRetry').hidden = false; $('boot').hidden = false;
}
$('bootRetry').onclick = () => location.reload();

async function boot() {
  applyLook(); paintNet();
  const u = new URLSearchParams(location.search).get('u');
  if (u) { try { sessionStorage.setItem('lmlm-share', u); } catch {} history.replaceState(null, '', location.pathname); }
  try { await loadLib(); } catch (x) {
    console.error('[boot]', x);
    return bootFail('تعذّر تحميل التطبيق. تحقق من الإنترنت ثم أعد المحاولة.');
  }
  client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT);
  account = new Account(client);
  db = makeDb(new TablesDB(client));
  rtClient = new Realtime(client);
  storage = new Storage(client);
  fns = new Functions(client);
  try {
    const user = await currentUser();
    if (user) return void (await enterApp(user));
    if (!isOnline()) {
      const snap = await store.get('me');
      if (snap) return void (await enterApp(null));
    }
    showView('loginForm');
  } catch (x) {
    console.error('[boot session]', x);
    showView('loginForm');
  }
}
boot();
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
