import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.110.1/+esm';

const sb = createClient('https://cuqehwnvcpbkmbqomthx.supabase.co', 'sb_publishable_kkNLWsNRUekngkFmGH20-A_-_EW3-Ok');
const VAPID_PUBLIC = 'BO0wU_nY6JGFXJy0LC-77Ikqac8eH8Cf6hnIfQ53argflL7jrrBF6BArrrBsMBtzrY69Rf_pPebXDPTEIIWYUUU';

const $ = id => document.getElementById(id);
/* ---------- الأيقونات (خطية، على نمط الواجهات الحديثة) ---------- */
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  chat: svg('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/>'),
  phone: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'),
  hangup: svg('<path d="M10.7 13.3a16 16 0 0 0 2.6 2.1l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1"/><path d="M2 2l20 20"/>'),
  video: svg('<path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>'),
  users: svg('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'),
  bell: svg('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'),
  gear: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  search: svg('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
  more: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
  pencil: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  userPlus: svg('<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/>'),
  user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>'),
  back: svg('<path d="m9 18 6-6-6-6"/>'),
  send: svg('<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>'),
  mic: svg('<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3"/>'),
  cam: svg('<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>'),
  speaker: svg('<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>'),
  info: svg('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'),
  logout: svg('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>'),
  download: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>'),
  pin: svg('<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'),
  link: svg('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'),
  text: svg('<path d="M4 7V4h16v3M9 20h6M12 4v16"/>'),
  image: svg('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>'),
  reply: svg('<path d="M9 17 4 12l5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>'),
  forward: svg('<path d="m15 17 5-5-5-5"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>'),
  close: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
  pinChat: svg('<path d="M12 17v5"/><path d="M9 3h6l-1 6 3 3v2H7v-2l3-3z"/>'),
  archive: svg('<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>'),
  ban: svg('<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>'),
  moon: svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
  clip: svg('<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'),
  stop: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  check: svg('<path d="M20 6 9 17l-5-5"/>'),
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
  share: svg('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'),
  star: svg('<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>'),
  lock: svg('<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
  status: svg('<circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/><circle cx="12" cy="12" r="4"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  eye: svg('<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  backup: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>'),
  upload: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>'),
  hourglass: svg('<path d="M6 2h12M6 22h12M7 2c0 5 5 6 5 10s-5 5-5 10M17 2c0 5-5 6-5 10s5 5 5 10"/>'),
  smile: svg('<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/>'),
  zip: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>'),
  arrowIn: svg('<path d="M17 7 7 17"/><path d="M7 8v9h9"/>'),
  arrowOut: svg('<path d="M7 17 17 7"/><path d="M8 7h9v9"/>'),
  copy: svg('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'),
  trash: svg('<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>'),
};
document.querySelectorAll('[data-i]').forEach(el => { el.innerHTML = I[el.dataset.i] || ''; });

/* ---------- مساعدات عامة ---------- */
const busy = new Map();
function once(k, ms = 1500) {
  if (busy.has(k)) return false;
  busy.set(k, 1);
  setTimeout(() => busy.delete(k), ms);
  return true;
}
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { t.hidden = true; }, 3200);
}
function ask(text) {
  return new Promise(res => {
    $('askText').textContent = text;
    $('askModal').hidden = false;
    const done = v => { $('askModal').hidden = true; $('askYes').onclick = null; $('askNo').onclick = null; res(v); };
    $('askYes').onclick = () => done(true);
    $('askNo').onclick = () => done(false);
  });
}
function openAbout() {
  $('infoBody').innerHTML = `${avatarHtml('L', '', 'big')}
    <b style="font-size:19px">LMLM</b>
    <div class="info-line">تطبيق مراسلة آمن للعائلة والأصدقاء</div>
    <div class="info-line">الإصدار ${APP_VERSION}</div>
    <div class="info-line" style="text-align:center">منصة <a href="https://almsharbash.github.io/gogo1982/" target="_blank" rel="noopener" style="color:var(--acc);font-weight:700;margin-inline-start:4px">كلمات</a></div>
    <div class="info-line" style="text-align:center"><a href="mailto:kalimat2026go@gmail.com" style="color:var(--acc);font-weight:700">Yasser-Alhussen</a></div>
    <button class="btn ghost" id="abCheck" style="margin-top:10px">التحقق من التحديث</button>
    <button class="btn" id="abShare" style="margin-top:8px">مشاركة التطبيق</button>`;
  $('infoModal').hidden = false;
}

const actionRow = (act, icon, title, color) => `
  <div class="row" data-act="${act}">
    <span class="ic" style="background:${color}">${icon}</span>
    <div class="info"><div class="nm">${title}</div></div>
  </div>`;

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const errText = e => (e && e.message) || String(e);
const COLORS = ['#1f6feb', '#0a7f5f', '#8e44ad', '#c0562b', '#b03a48', '#16a085', '#2c3e50', '#5b4bd5'];
const colorOf = s => COLORS[[...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];
const avatarHtml = (name, photo, cls = '') => photo
  ? `<div class="av ${cls}"><img src="${esc(photo)}" alt=""></div>`
  : `<div class="av ${cls}" style="background:${colorOf(name)}">${esc(Array.from(name || '?')[0] || '?')}</div>`;
const timeOf = iso => iso ? new Date(iso).toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' }) : '';
const dayLabel = iso => {
  const d = new Date(iso), now = new Date(), y = new Date(now);
  y.setDate(now.getDate() - 1);
  if (d.toDateString() === now.toDateString()) return 'اليوم';
  if (d.toDateString() === y.toDateString()) return 'أمس';
  return d.toLocaleDateString('ar', { day: 'numeric', month: 'long', year: 'numeric' });
};
const previewOf = m => !m ? 'ابدأ المحادثة' : (m.sender_id === me?.id ? 'أنت: ' : '') + (m.kind === 'voice' ? '🎙 رسالة صوتية' : m.kind === 'image' ? '📷 صورة' : m.kind === 'location' ? '📍 موقع' : m.kind === 'reminder' ? '⏰ تذكير' : m.kind === 'sticker' ? '🏷 ملصق' : (m.body || ''));
const emptyHtml = (icon, t, s) => `<div class="empty2"><div class="big">${icon}</div><b>${esc(t)}</b><span>${esc(s)}</span></div>`;

let me = null, tab = 'chats', activeChat = null;
let membersOf = {}, reactMap = {}, reactSub = null, gMode = 'new', gChatId = null;
let chatList = [], contactList = [], requestList = [];
let msgSub = null, reqSub = null, readsSub = null, lastDay = '', sheetId = null, pressTimer = null;
const seen = new Set();
const msgById = new Map();
let readMap = {};
let deferredPrompt = null;

/* ---------- الدخول والتسجيل ---------- */
let mode = 'login';
$('toReg').onclick = () => {
  mode = mode === 'login' ? 'reg' : 'login';
  $('loginForm').hidden = mode !== 'login';
  $('regForm').hidden = mode !== 'reg';
  $('toReg').textContent = mode === 'login' ? 'إنشاء حساب جديد' : 'لدي حساب بالفعل';
  $('authErr').textContent = '';
};

$('loginForm').onsubmit = async e => {
  e.preventDefault();
  $('authErr').textContent = '';
  await sb.auth.signOut({ scope: 'local' });
  const { error } = await sb.auth.signInWithPassword({ email: $('lEmail').value.trim(), password: $('lPass').value });
  if (error) { $('authErr').textContent = 'البريد أو كلمة المرور غير صحيحة'; return; }
  await start();
};

$('regForm').onsubmit = async e => {
  e.preventDefault();
  const fail = t => { $('authErr').textContent = t; };
  fail('');
  await sb.auth.signOut({ scope: 'local' });
  const name = $('rName').value.trim().slice(0, 40);
  const code = $('rCode').value.trim();
  const email = $('rEmail').value.trim().toLowerCase();
  const pass = $('rPass').value;
  if (!/^[0-9]{6}$/.test(code)) return fail('الرقم يجب أن يكون 6 أرقام بالضبط');
  if (pass.length < 8) return fail('كلمة المرور 8 أحرف على الأقل');
  const { data: taken, error: te } = await sb.rpc('code_taken', { c: code });
  if (te) return fail('تعذّر التحقق من الرقم: ' + errText(te));
  if (taken) return fail('هذا الرقم محجوز، اختر رقماً آخر');
  const { data, error } = await sb.auth.signUp({ email, password: pass });
  if (error) return fail('تعذّر إنشاء الحساب: ' + errText(error));
  if (!data.session) return fail('يلزم إيقاف Confirm email من إعدادات Authentication');
  const { error: pe } = await sb.from('profiles').insert({ id: data.user.id, code, name });
  if (pe) return fail('تعذّر إنشاء الملف الشخصي: ' + errText(pe));
  await sb.from('profile_private').insert({ id: data.user.id, email });
  await start();
};

async function logout() {
  if (msgSub) sb.removeChannel(msgSub);
  if (reqSub) sb.removeChannel(reqSub);
  if (callCh) sb.removeChannel(callCh);
  await sb.auth.signOut({ scope: 'local' });
  location.reload();
}

/* ---------- بدء الجلسة ---------- */
async function start() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { showAuth(); return; }
  const { data: p, error } = await sb.from('profiles').select('*').eq('id', session.user.id).maybeSingle();
  const profile = error ? cacheGet('me:' + session.user.id) : p;
  if (!profile && error) { $('authErr').textContent = 'تعذّر تحميل الحساب، تحقق من الإنترنت'; return; }
  if (!profile) { showAuth(); $('authErr').textContent = 'لا يوجد ملف شخصي لهذا الحساب'; return; }
  if (!error) cacheSet('me:' + session.user.id, p);
  me = profile;
  checkNewDevice();
  $('auth').hidden = true;
  $('app').hidden = false;
  await refresh();
  subscribe();
  setupPush();
  startJobs();
  flushOutbox();
  lockApp();
  if (!isInstalled() && !localStorage.getItem('bannerOff')) $('installBanner').hidden = false;
}
function showAuth() { $('auth').hidden = false; $('app').hidden = true; }

/* ---------- تحميل البيانات ---------- */
async function refresh() {
  await Promise.all([loadChats(), loadContacts(), loadRequests(), loadCallLog(), loadBlocks(), loadStatuses()]);
  renderList();
}

async function loadRequests() {
  const { data } = await sb.from('friend_requests')
    .select('id, from:profiles!from_id(id, name, code, photo)')
    .eq('to_id', me.id).eq('status', 'pending');
  requestList = data || [];
  $('reqCnt').hidden = !requestList.length;
  $('reqCnt').textContent = requestList.length;
}

async function loadContacts() {
  const { data } = await sb.from('contacts')
    .select('contact:profiles!contact_id(id, name, code, photo, bio, city, link)')
    .eq('owner_id', me.id);
  contactList = (data || []).map(c => c.contact);
}

async function loadChats() {
  const { data: mine, error: e0 } = await sb.from('chat_members').select('chat_id').eq('user_id', me.id);
  if (e0) { useCachedChats(); return; }
  const ids = (mine || []).map(m => m.chat_id);
  if (!ids.length) { chatList = []; updateUnreadDot(); return; }
  const [o, r, g] = await Promise.all([
    sb.from('chat_members').select('chat_id, user:profiles!user_id(id, name, photo, code, bio, city, link, last_seen)').in('chat_id', ids).neq('user_id', me.id),
    sb.from('chats').select('id, kind, name, created_at').in('id', ids),
    sb.from('messages').select('chat_id, sender_id, body, kind, created_at').in('chat_id', ids).order('created_at', { ascending: false }).limit(500),
  ]);
  if (o.error || r.error || g.error) { useCachedChats(); return; }
  const otherOf = {};
  (o.data || []).forEach(x => { otherOf[x.chat_id] = x.user; });
  const last = {}, unread = {};
  (g.data || []).forEach(m => {
    if (!last[m.chat_id]) last[m.chat_id] = m;
    const read = Number(localStorage.getItem('lr:' + m.chat_id) || 0);
    if (m.sender_id !== me.id && Date.parse(m.created_at) > read) unread[m.chat_id] = (unread[m.chat_id] || 0) + 1;
  });
  chatList = (r.data || []).map(c => {
    if (c.kind === 'group') return { id: c.id, other: null, title: c.name || 'مجموعة', photo: null, info: { __group: true, name: c.name }, last: last[c.id] || null, unread: unread[c.id] || 0, isGroup: true };
    const other = otherOf[c.id] || {};
    return { id: c.id, other: other.id || null, title: other.name || 'محادثة', photo: other.photo || null, info: other, last: last[c.id] || null, unread: unread[c.id] || 0 };
  }).sort((a, b) => ((b.last?.created_at || '') > (a.last?.created_at || '') ? 1 : -1));
  cacheSet('chats:' + me.id, chatList);
  updateUnreadDot();
}

function updateUnreadDot() {
  ensureTyping(chatList.map(c => c.id));
  const total = chatList.reduce((a, c) => a + c.unread, 0);
  if (navigator.setAppBadge) (total ? navigator.setAppBadge(total) : navigator.clearAppBadge()).catch(() => {});
  $('unreadDot').hidden = !total;
  $('unreadDot').textContent = total;
}

/* ---------- القوائم ---------- */
function settingsHtml() {
  const ic = (bg, icon) => `<span class="ic" style="background:${bg}">${icon}</span>`;
  const notifSt = 'Notification' in window ? (Notification.permission === 'granted' ? 'مفعّلة' : 'اضغط للتفعيل') : 'غير مدعومة';
  return `
    <div class="mecard">
      ${avatarHtml(me.name, me.photo, 'big')}
      <div class="mi"><b>${esc(me.name)}</b><small>#${esc(me.code)}</small>${me.bio ? `<small>${esc(me.bio)}</small>` : ''}</div>
    </div>
    <div class="sgroup">
      <button class="srow" data-s="profile">${ic('#2b7bd6', I.user)}<span class="st">الملف الشخصي</span></button>
      <button class="srow" data-s="requests">${ic('#7c5cd6', I.userPlus)}<span class="st">طلبات الصداقة</span>${requestList.length ? `<b class="badge">${requestList.length}</b>` : ''}</button>
      <button class="srow" data-s="find">${ic('#1faa59', I.userPlus)}<span class="st">إضافة صديق</span></button>
    </div>
    <div class="sgroup">
      <button class="srow" data-s="sound">${ic('#f08c1a', I.speaker)}<span class="st">الصوت والرنين</span><small>${soundOn() ? 'مفعّل' : 'مغلق'}</small></button>
      <button class="srow" data-s="fs">${ic('#5b4bd5', I.text)}<span class="st">حجم الخط</span><small>${FS_NAME[fsLevel()]}</small></button>
      <button class="srow" data-s="theme">${ic('#334155', I.moon)}<span class="st">المظهر</span><small>${THEME_NAME[themeLevel()]}</small></button>
      <button class="srow" data-s="recovery">${ic('#7c5cd6', I.lock)}<span class="st">رمز استرداد كلمة المرور</span></button>
      <button class="srow" data-s="import">${ic('#2b7bd6', I.upload)}<span class="st">استيراد نسخة احتياطية</span></button>
      <button class="srow" data-s="archive">${ic('#0a7f5f', I.backup)}<span class="st">الأرشيف المستورد للقراءة</span></button>
      <button class="srow" data-s="backup">${ic('#0a7f5f', I.backup)}<span class="st">النسخ الاحتياطي للمحادثات</span></button>
      <button class="srow" data-s="starred">${ic('#f5b400', I.star)}<span class="st">الرسائل المميزة</span></button>
      <button class="srow" data-s="pin">${ic('#334155', I.lock)}<span class="st">قفل التطبيق برمز</span><small>${pinSet() ? 'مفعّل' : 'غير مفعّل'}</small></button>
      <button class="srow" data-s="blocked">${ic('#d93025', I.ban)}<span class="st">المحظورون</span></button>
      <button class="srow" data-s="invite">${ic('#0a7f5f', I.share)}<span class="st">دعوة صديق ومشاركة التطبيق</span></button>
      <button class="srow" data-s="pushdiag">${ic('#64748b', I.info)}<span class="st">تشخيص الإشعارات</span></button>
      <button class="srow" data-s="notif">${ic('#e0453a', I.bell)}<span class="st">الإشعارات</span><small>${notifSt}</small></button>
    </div>
    <div class="sgroup">
      <button class="srow" data-s="install">${ic('#2b7bd6', I.download)}<span class="st">تثبيت التطبيق</span></button>
      <button class="srow" data-s="about">${ic('#8a94a6', I.info)}<span class="st">حول LMLM</span></button>
    </div>
    <div class="sgroup">
      <button class="srow danger" data-s="logout">${ic('#e0453a', I.logout)}<span class="st">تسجيل الخروج</span></button>
    </div>`;
}

function renderList() {
  if (!me) return;
  updateNotifDot();
  document.querySelectorAll('.bottomnav button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  $('fab').hidden = !(tab === 'chats' || tab === 'contacts');
  $('fab').innerHTML = tab === 'contacts' ? I.userPlus : I.pencil;
  if (tab === 'requests' || tab === 'settings' || tab === 'notifs') $('searchBar').hidden = true;
  if (tab === 'settings') { $('list').innerHTML = settingsHtml(); return; }
  if (tab === 'notifs') { $('list').innerHTML = notifsHtml(); markAllRead(); return; }

  const q = $('search').value.trim().toLowerCase();
  let html = '';
  if (tab === 'chats') {
    html = visibleChats(q).map(c => `
      <div class="row ${activeChat?.id === c.id ? 'on' : ''}" data-chat="${c.id}">
        ${avatarHtml(c.title, c.photo)}
        <div class="info"><div class="nm">${esc(c.title)}</div><div class="pv">${typingUntil[c.id] && typingUntil[c.id].until > Date.now() ? `<span class="typ">${esc(typingUntil[c.id].name)} يكتب الآن…</span>` : esc(previewOf(c.last))}</div></div>
        <div class="meta"><span>${timeOf(c.last?.created_at)}</span>${c.unread ? `<span class="badge">${c.unread}</span>` : ''}</div>
      </div>`).join('') || emptyHtml(I.chat, 'لا توجد محادثات بعد', 'اضغط ✎ لبدء محادثة مع صديق أضفته');
  } else if (tab === 'calls') {
    html = actionRow('newcall', I.phone, 'مكالمة جديدة', '#1faa59') + callRowsHtml();
  } else if (tab === 'archive') {
    if (!archData || !archData.chats) html = emptyHtml(I.backup, 'لا توجد نسخة مستوردة', 'استورد ملف النسخة الاحتياطية من الإعدادات لتقرأ محادثاتك هنا');
    else html = `<div class="row" data-arc-del="1"><span class="ic" style="background:#d93025">${I.trash}</span><div class="info"><div class="nm miss">حذف النسخة المستوردة من هذا الجهاز</div></div></div>`
      + `<div class="sect">${esc(archData.exported_at ? new Date(archData.exported_at).toLocaleString('ar') : '')}</div>`
      + archData.chats.map((c, i) => `<div class="row" data-arc-open="${i}">${avatarHtml(c.title || '?', null)}<div class="info"><div class="nm">${esc(c.title || 'محادثة')}</div><div class="pv">${(c.messages || []).length} رسالة</div></div></div>`).join('');
  } else if (tab === 'starred') {
    html = starsList().map(x => {
      const c = chatList.find(y => y.id === x.chat_id);
      const preview = x.kind === 'image' ? '📷 صورة' : x.kind === 'voice' ? '🎙 رسالة صوتية' : (x.body || '');
      return `<div class="row" data-open-chat="${x.chat_id}">${avatarHtml(c?.title || '?', c?.photo)}<div class="info"><div class="nm">${esc(c?.title || 'محادثة')}</div><div class="pv">${esc(preview)}</div></div><div class="meta"><span>${dayLabel(x.created_at)}</span></div></div>`;
    }).join('') || emptyHtml(I.star, 'لا توجد رسائل مميزة', 'اضغط مطولاً على رسالة واختر "تمييز بنجمة"');
  } else if (tab === 'blocked') {
    html = blockedProfiles.map(u => `<div class="row">${avatarHtml(u.name, u.photo)}<div class="info"><div class="nm">${esc(u.name)}</div><div class="pv">#${esc(u.code)}</div></div><button class="mini" data-unblock="${u.id}">إلغاء الحظر</button></div>`).join('')
      || emptyHtml(I.ban, 'لا يوجد مستخدمون محظورون', '');
  } else if (tab === 'contacts') {
    html = statusRowHtml() + actionRow('find', I.userPlus, 'إضافة صديق', '#1faa59') + actionRow('group', I.users, 'مجموعة جديدة', '#0a7f5f') + actionRow('req', I.userPlus, 'طلبات الصداقة', '#7c5cd6') + contactList.filter(c => !q || c.name.toLowerCase().includes(q)).map(c => `
      <div class="row" data-direct="${c.id}" data-name="${esc(c.name)}" data-photo="${esc(c.photo || '')}">
        ${avatarHtml(c.name, c.photo)}
        <div class="info"><div class="nm">${esc(c.name)}</div><div class="pv">#${esc(c.code)}</div></div>
      </div>`).join('') || emptyHtml(I.users, 'لا توجد جهات اتصال', 'أضف صديقاً من زر ✎ أو من الإعدادات');
  } else {
    html = requestList.map(r => `
      <div class="row">
        ${avatarHtml(r.from.name, r.from.photo)}
        <div class="info"><div class="nm">${esc(r.from.name)}</div><div class="pv">#${esc(r.from.code)} يريد إضافتك</div></div>
        <div class="meta"><span><button class="mini" data-acc="${r.id}">قبول</button> <button class="mini gray" data-dec="${r.id}">رفض</button></span></div>
      </div>`).join('') || emptyHtml(I.userPlus, 'لا توجد طلبات', 'ستظهر هنا طلبات الصداقة الواردة');
  }
  if (tab === 'chats' && msgHits.length && msgQ && $('search').value.trim() === msgQ) html = hitsHtml() + html;
  if (tab === 'chats' && (showArchived || (cmeta().arch || []).length)) html = archRow() + html;
  if (tab === 'requests' || tab === 'blocked' || tab === 'starred' || tab === 'archive') html = '<div class="row" data-back="1"><b style="color:#0a2a66">‹ رجوع إلى الإعدادات</b></div>' + html;
  $('list').innerHTML = html;
}

/* التنقل السفلي */
document.querySelectorAll('.bottomnav button').forEach(b => {
  b.onclick = () => { tab = b.dataset.tab; renderList(); if (tab === 'calls') refreshCalls(); };
});

/* البحث */
$('btnSearchTop').onclick = () => {
  $('searchBar').hidden = !$('searchBar').hidden;
  if (!$('searchBar').hidden) $('search').focus();
};
$('search').oninput = () => { renderList(); runMsgSearch(); };

/* القائمة المنسدلة */
$('btnMenu').onclick = e => { e.stopPropagation(); $('menu').hidden = !$('menu').hidden; };
document.addEventListener('click', () => { $('menu').hidden = true; });
$('menu').onclick = e => {
  const b = e.target.closest('button[data-m]');
  if (!b) return;
  runAction(b.dataset.m);
};

function runAction(a) {
  if (a === 'find') openFind();
  else if (a === 'profile') openProfile();
  else if (a === 'install') installApp();
  else if (a === 'about') openAbout();
  else if (a === 'requests') { tab = 'requests'; renderList(); }
  else if (a === 'notif') enableNotifs();
  else if (a === 'pushdiag') pushDiag();
  else if (a === 'invite') shareApp();
  else if (a === 'starred') { tab = 'starred'; renderList(); }
  else if (a === 'backup') $('backupModal').hidden = false;
  else if (a === 'import') $('archInput').click();
  else if (a === 'recovery') openRecovery();
  else if (a === 'archive') loadArchive().then(() => { tab = 'archive'; renderList(); });
  else if (a === 'pin') openPin();
  else if (a === 'fs') { cycleFs(); renderList(); }
  else if (a === 'theme') { cycleTheme(); renderList(); }
  else if (a === 'blocked') { tab = 'blocked'; renderList(); }
  else if (a === 'sound') { localStorage.setItem('sound', soundOn() ? '0' : '1'); renderList(); }
  else if (a === 'logout') logout();
}

/* قائمة الإعدادات والقائمة الرئيسية */
$('list').onclick = async e => {
  if (lpFired) { lpFired = false; return; }
  if (e.target.closest('[data-arch]')) { showArchived = !showArchived; renderList(); return; }
  const ub = e.target.closest('[data-unblock]');
  if (ub) { await toggleBlock(ub.dataset.unblock); return; }
  if (e.target.closest('[data-newcall]')) { tab = 'contacts'; renderList(); return; }
  if (e.target.closest('[data-st-post]')) { openStatusPost(); return; }
  if (e.target.closest('[data-arc-del]')) { deleteArchive(); return; }
  const ao = e.target.closest('[data-arc-open]');
  if (ao) { openArchChat(Number(ao.dataset.arcOpen)); return; }
  const sv = e.target.closest('[data-st-view]');
  if (sv) { openStatusView(sv.dataset.stView); return; }
  const act = e.target.closest('[data-act]');
  if (act) {
    if (act.dataset.act === 'find') openFind();
    else if (act.dataset.act === 'group') openGroup('new');
    else { tab = 'requests'; renderList(); }
    return;
  }
  if (e.target.closest('[data-back]')) { tab = 'settings'; renderList(); return; }
  if (e.target.closest('#clearNotifs')) { saveNotifs([]); renderList(); return; }
  const cbk = e.target.closest('[data-call-back]');
  if (cbk) { startCall('audio', { id: cbk.dataset.callBack, name: cbk.dataset.name }); return; }
  const oc = e.target.closest('[data-open-chat]');
  if (oc) {
    const c = chatList.find(x => x.id === oc.dataset.openChat);
    if (c) { tab = 'chats'; renderList(); openChat(c.id, c.title, c.photo, c.info); }
    return;
  }
  if (e.target.closest('[data-s-req]')) { tab = 'requests'; renderList(); return; }
  const cb = e.target.closest('button[data-call]');
  if (cb) { startCall(cb.dataset.call, { id: cb.dataset.id, name: cb.dataset.name, photo: cb.dataset.photo }); return; }
  const cd = e.target.closest('[data-cdetail]');
  if (cd) { openCallDetail(cd.dataset.cdetail); return; }
  if (tab === 'settings') {
    const s = e.target.closest('[data-s]');
    if (s) runAction(s.dataset.s);
    return;
  }
  const btn = e.target.closest('button[data-acc],button[data-dec]');
  if (btn) {
    if (!once('rq' + (btn.dataset.acc ?? btn.dataset.dec))) return;
    const accept = btn.hasAttribute('data-acc');
    await sb.from('friend_requests').update({ status: accept ? 'accepted' : 'declined' }).eq('id', btn.dataset.acc ?? btn.dataset.dec);
    return refresh();
  }
  const row = e.target.closest('.row');
  if (!row) return;
  if (row.dataset.chat) {
    const c = chatList.find(x => x.id === row.dataset.chat);
    if (c) openChat(c.id, c.title, c.photo, c.info);
  } else if (row.dataset.direct) {
    openDirect(row.dataset.direct, row.dataset.name, row.dataset.photo);
  }
};

$('fab').onclick = openFind;

/* ---------- المحادثة ---------- */
async function openDirect(otherId, name, photo) {
  const existing = chatList.find(c => c.other === otherId);
  if (existing) return openChat(existing.id, existing.title, existing.photo, existing.info);
  const { data: chat, error } = await sb.from('chats').insert({ kind: 'direct', created_by: me.id }).select().single();
  if (error) return toast('تعذّر فتح المحادثة: ' + errText(error));
  const { error: e2 } = await sb.from('chat_members').insert([
    { chat_id: chat.id, user_id: me.id },
    { chat_id: chat.id, user_id: otherId },
  ]);
  if (e2) return toast('تعذّر إضافة الأعضاء: ' + errText(e2));
  await loadChats();
  renderList();
  const info = contactList.find(c => c.id === otherId) || { id: otherId, name, photo };
  openChat(chat.id, name, photo, info);
}

async function openChat(id, title, photo, info = {}) {
  activeChat = { id, title, photo, info, other: info?.id || null, isGroup: !!info?.__group };
  $('btnCallA').hidden = $('btnCallV').hidden = !!info?.__group;
  clearReply();
  openTyping(id);
  updatePresence();
  applyWall(id);
  seen.clear();
  msgById.clear();
  lastDay = '';
  const prevRead = Number(localStorage.getItem('lr:' + id) || 0);
  localStorage.setItem('lr:' + id, String(Date.now()));
  $('wrap').classList.add('chat-open');
  $('empty').hidden = true;
  $('chatView').hidden = false;
  $('cName').textContent = title;
  $('cAv').innerHTML = avatarHtml(title, photo, 'small');
  $('msgs').innerHTML = '';
  $('csearchBar').hidden = true;
  $('cq').value = '';
  const res = await sb.from('messages').select('*').eq('chat_id', id).or('expires_at.is.null,expires_at.gt.' + new Date().toISOString())
    .order('created_at', { ascending: true }).limit(300);
  const data = res.error ? (cacheGet('msgs:' + id) || []) : (cacheSet('msgs:' + id, res.data.slice(-150)), res.data);
  await loadMembers(id);
  await loadOnceViews();
  (data || []).forEach(appendMsg);
  showPending(id);
  loadChatTtl(id);
  const fu = (data || []).find(m => m.sender_id !== me.id && Date.parse(m.created_at) > prevRead);
  if (fu) {
    const el = document.querySelector(`#msgs .m[data-id="${fu.id}"]`);
    if (el) { const d = document.createElement('div'); d.className = 'udiv'; d.textContent = 'رسائل غير مقروءة'; el.before(d); }
  }
  scrollDown();
  await loadReacts((data || []).map(m => m.id));
  renderReactions();
  await loadReads(id);
  updateTicks();
  await markRead();
  await loadChats();
  renderList();
}

function appendMsg(m) {
  if (seen.has(m.id)) return;
  seen.add(m.id);
  msgById.set(m.id, m);
  const day = new Date(m.created_at).toDateString();
  if (day !== lastDay) {
    lastDay = day;
    const sep = document.createElement('div');
    sep.className = 'day';
    sep.textContent = dayLabel(m.created_at);
    $('msgs').appendChild(sep);
  }
  const mine = m.sender_id === me.id;
  const div = document.createElement('div');
  div.className = 'm ' + (mine ? 'me' : 'them') + (m.kind === 'sticker' ? ' stkb' : '');
  div.dataset.id = m.id;
  div.dataset.body = m.body || '';
  const sender = (!mine && activeChat?.isGroup) ? `<div class="sname">${esc(membersOf[m.sender_id]?.name || 'عضو')}</div>` : '';
  const media = m.kind === 'voice' && m.media_url
    ? vpMarkup(m)
    : m.kind === 'sticker' && m.media_url ? `<img class="stkimg" src="${esc(m.media_url)}" alt="" loading="lazy">` : m.kind === 'sticker' && m.body ? `<div class="stk">${esc(m.body)}</div>` : m.kind === 'image' && m.view_once ? onceMarkup(m) : (m.kind === 'reminder' && m.body ? remMarkup(m.body) : m.kind === 'location' && m.body ? locMarkup(m.body) : (m.kind === 'image' && m.media_url ? `<img class="mimg" src="${esc(m.media_url)}" alt="" loading="lazy">` : `<span class="mtxt">${esc(m.body)}</span>`));
  const rq = m.reply_to ? (msgById.get(m.reply_to) || null) : null;
  const quote = m.reply_to ? `<div class="quote"><b>${esc(rq ? (rq.sender_id === me.id ? 'أنت' : (membersOf[rq.sender_id]?.name || '')) : '')}</b>${esc(rq ? (rq.kind === 'image' ? '📷 صورة' : rq.kind === 'voice' ? '🎙 رسالة صوتية' : (rq.body || '')) : 'رسالة')}</div>` : '';
  const content = quote + sender + media;
  div.innerHTML = `${content}<div class="rx"></div><small>${m.edited_at ? 'معدّلة · ' : ''}${timeOf(m.created_at)}${mine ? ` <span class="tick" data-tick="${m.id}">✓</span>` : ''}</small>`;
  $('msgs').appendChild(div);
}

function scrollDown() { const el = $('msgs'); el.scrollTop = el.scrollHeight; }

$('btnBack').onclick = () => {
  clearReply();
  if (selMode) exitSel();
  if (typingCh) { sb.removeChannel(typingCh); typingCh = null; }
  activeChat = null;
  $('wrap').classList.remove('chat-open');
  $('chatView').hidden = true;
  $('empty').hidden = false;
  renderList();
};

$('openInfo').onclick = () => {
  if (!activeChat) return;
  if (activeChat.isGroup) { renderGroupInfo(); return; }
  renderDirectInfo(); return;
  const i = activeChat.info || {};
  $('infoBody').innerHTML = `
    ${avatarHtml(activeChat.title, activeChat.photo, 'big')}
    <b style="font-size:19px">${esc(activeChat.title)}</b>
    ${i.code ? `<div class="info-line">#${esc(i.code)}</div>` : ''}
    ${i.bio ? `<div class="info-line">${esc(i.bio)}</div>` : ''}
    ${i.city ? `<div class="info-line">${I.pin} ${esc(i.city)}</div>` : ''}
    ${i.link ? `<div class="info-line">${I.link} ${esc(i.link)}</div>` : ''}`;
  $('infoModal').hidden = false;
};
$('infoClose').onclick = () => { $('infoModal').hidden = true; };

$('btnChatSearch').onclick = () => { $('chatSheet').hidden = false; };
$('csCancel').onclick = () => { $('chatSheet').hidden = true; };
$('chatSheet').onclick = e => { if (e.target === $('chatSheet')) $('chatSheet').hidden = true; };
$('csInfo').onclick = () => { $('chatSheet').hidden = true; $('openInfo').click(); };
$('csSearch').onclick = () => { $('chatSheet').hidden = true; $('csearchBar').hidden = false; $('cq').focus(); };
$('cq').oninput = e => filterMsgs(e.target.value.trim().toLowerCase());
function filterMsgs(q) {
  document.querySelectorAll('#msgs .m').forEach(el => {
    el.hidden = !!q && !el.dataset.body.toLowerCase().includes(q);
  });
}

/* الضغط المطوّل على الرسالة */
const msgsEl = $('msgs');
let pressX = 0, pressY = 0;
msgsEl.addEventListener('pointerdown', e => {
  const el = e.target.closest('.m');
  if (!el) return;
  pressX = e.clientX; pressY = e.clientY;
  clearTimeout(pressTimer);
  pressTimer = setTimeout(() => {
    pressTimer = null;
    if (navigator.vibrate) navigator.vibrate(15);
    openSheet(el.dataset.id);
  }, 450);
});
msgsEl.addEventListener('pointermove', e => {
  if (!pressTimer) return;
  if (Math.hypot(e.clientX - pressX, e.clientY - pressY) > 12) { clearTimeout(pressTimer); pressTimer = null; }
});
['pointerup', 'pointerleave', 'pointercancel'].forEach(ev =>
  msgsEl.addEventListener(ev, () => { clearTimeout(pressTimer); pressTimer = null; }));

function openSheet(id) {
  const m = msgById.get(id);
  if (!m) return;
  sheetId = id;
  $('shDelete').hidden = m.sender_id !== me.id;
  $('shEdit').hidden = !(m.sender_id === me.id && m.kind === 'text' && Date.now() - Date.parse(m.created_at) < 15 * 60000);
  $('shStarT').textContent = isStarred(m.id) ? 'إلغاء التمييز' : 'تمييز بنجمة';
  $('sheet').hidden = false;
}
$('shCancel').onclick = () => { $('sheet').hidden = true; };
$('sheet').onclick = e => { if (e.target === $('sheet')) $('sheet').hidden = true; };
$('shCopy').onclick = async () => {
  const m = msgById.get(sheetId);
  $('sheet').hidden = true;
  try { await navigator.clipboard.writeText(m?.body || ''); } catch { toast('تعذّر النسخ'); }
};
$('shDelete').onclick = async () => {
  $('sheet').hidden = true;
  if (!(await ask('حذف هذه الرسالة؟'))) return;
  const { error } = await sb.from('messages').delete().eq('id', sheetId);
  if (error) return toast('تعذّر الحذف: ' + errText(error));
  document.querySelector(`#msgs .m[data-id="${sheetId}"]`)?.remove();
  msgById.delete(sheetId);
};

$('sendForm').onsubmit = async e => {
  e.preventDefault();
  if (!$('msgInput').value.trim()) { toggleRecord(); return; }
  if (!once('send', 700)) return;
  const text = $('msgInput').value.trim();
  if (!text || !activeChat) return;
  if (editId) {
    const id = editId;
    editId = null;
    clearReply();
    const { error } = await sb.from('messages').update({ body: text, edited_at: new Date().toISOString() }).eq('id', id).eq('sender_id', me.id);
    if (error) { toast('تعذّر التعديل: ' + errText(error)); return; }
    $('msgInput').value = '';
    updateSendBtn();
    const m = msgById.get(id);
    if (m) { m.body = text; m.edited_at = new Date().toISOString(); }
    const el = document.querySelector(`#msgs .m[data-id="${id}"]`);
    if (el) {
      el.dataset.body = text;
      const t = el.querySelector('.mtxt');
      if (t) t.textContent = text;
      const sm = el.querySelector('small');
      if (sm && !sm.textContent.includes('معدّلة')) sm.textContent = 'معدّلة · ' + sm.textContent;
    }
    return;
  }
  $('msgInput').value = '';
  const replyId = replyTo?.id || null;
  clearReply();
  updateSendBtn();
  const { data, error } = await sb.from('messages').insert({
    chat_id: activeChat.id, sender_id: me.id, kind: 'text', body: text.slice(0, 4000), reply_to: replyId, expires_at: ttlExp(),
  }).select().single();
  if (error) { if (isNetErr(error)) { await enqueue({ kind: 'text', chat_id: activeChat.id, body: text, reply_to: replyId }); return; } return toast('تعذّر الإرسال: ' + errText(error)); }
  pushTo({ type: 'msg', chat_id: activeChat.id, title: me.name, body: text.slice(0, 120) });
  appendMsg(data);
  scrollDown();
  updateTicks();
  await loadChats();
  renderList();
};

/* ---------- الأصوات والرنين داخل التطبيق ---------- */
let actx = null, ringInterval = null;
const soundOn = () => localStorage.getItem('sound') !== '0';
function ensureAudio() {
  if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return false; } }
  if (actx.state === 'suspended') actx.resume().catch(() => {});
  return true;
}
function tone(freq, start, dur, vol = 0.25) {
  const o = actx.createOscillator(), g = actx.createGain();
  o.frequency.value = freq;
  o.connect(g); g.connect(actx.destination);
  const t = actx.currentTime + start;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.02);
  g.gain.linearRampToValueAtTime(0, t + dur);
  o.start(t); o.stop(t + dur + 0.02);
}
function playMsgSound() {
  if (!soundOn() || !ensureAudio()) return;
  tone(880, 0, 0.12); tone(1100, 0.14, 0.12);
}
function startRing() {
  if (!soundOn() || !ensureAudio()) return;
  stopRing();
  const once = () => {
    tone(440, 0, 0.4, 0.3); tone(480, 0, 0.4, 0.3);
    tone(440, 0.6, 0.4, 0.3); tone(480, 0.6, 0.4, 0.3);
    if (navigator.vibrate) navigator.vibrate([400, 200, 400]);
  };
  once();
  ringInterval = setInterval(once, 2600);
}
function stopRing() {
  clearInterval(ringInterval);
  ringInterval = null;
  if (navigator.vibrate) navigator.vibrate(0);
}

/* ---------- الإشعارات الخلفية (Web Push) ---------- */
const urlB64 = b64 => {
  const pad = '='.repeat((4 - b64.length % 4) % 4);
  const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, c => c.charCodeAt(0));
};
async function setupPush() {
  if (!me || !('serviceWorker' in navigator) || !('PushManager' in window)) return;
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64(VAPID_PUBLIC) });
    const j = sub.toJSON();
    await sb.from('push_subscriptions').upsert(
      { endpoint: j.endpoint, user_id: me.id, p256dh: j.keys.p256dh, auth: j.keys.auth },
      { onConflict: 'endpoint' });
  } catch (e) { console.warn('push setup', e); }
}
function pushTo(body) { sb.functions.invoke('push', { body }).catch(() => {}); }

/* ---------- الإشعارات ---------- */
const notifKey = () => 'notifs:' + me.id;
function loadNotifs() { try { return JSON.parse(localStorage.getItem(notifKey()) || '[]'); } catch { return []; } }
function saveNotifs(a) { localStorage.setItem(notifKey(), JSON.stringify(a.slice(0, 60))); }
function unreadCount() { return loadNotifs().filter(n => !n.read).length; }
function updateNotifDot() {
  const n = unreadCount();
  $('notifDot').hidden = !n;
  $('notifDot').textContent = n;
}
function showSystemNote(title, body, tag) {
  if ('Notification' in window && Notification.permission === 'granted' && (document.hidden || !activeChat)) {
    try { new Notification(title, { body, tag, silent: true }); } catch {}
  }
}
function addNotif(type, title, body, ref, key) {
  const a = loadNotifs();
  if (key && a.some(n => n.key === key)) return;
  a.unshift({ key: key || null, id: String(Date.now()) + Math.random(), type, title, body, ref, at: new Date().toISOString(), read: false });
  saveNotifs(a);
  updateNotifDot();
  if (type === 'msg' || type === 'call') playMsgSound();
  if (navigator.vibrate) navigator.vibrate(120);
  if (tab === 'notifs') renderList();
}
function markAllRead() { saveNotifs(loadNotifs().map(n => ({ ...n, read: true }))); updateNotifDot(); }
function notifsHtml() {
  const items = loadNotifs();
  if (!items.length) return emptyHtml(I.bell, 'لا توجد إشعارات بعد', 'ستظهر هنا الرسائل والمكالمات وطلبات الصداقة الجديدة');
  return items.map(n => {
    const icon = n.type === 'msg' ? I.chat : n.type === 'req' ? I.userPlus : n.type === 'rem' ? I.bell : n.type === 'sec' ? I.lock : (n.body.includes('فيديو') ? I.video : I.phone);
    const attr = (n.type === 'msg' || n.type === 'rem') ? `data-open-chat="${esc(n.ref)}"`
      : n.type === 'call' ? `data-call-back="${esc(n.ref)}" data-name="${esc(n.title)}"`
      : n.type === 'sec' ? '' : 'data-s-req="1"';
    return `<div class="row ${n.read ? '' : 'unread'}" ${attr}>
      <div class="nicon">${icon}</div>
      <div class="info"><div class="nm">${esc(n.title)}</div><div class="pv">${esc(n.body)}</div></div>
      <div class="meta"><span>${timeOf(n.at)}</span></div>
    </div>`;
  }).join('') + '<div style="padding:12px;text-align:center"><button class="link" id="clearNotifs">مسح الكل</button></div>';
}
async function enableNotifs() {
  if (!('Notification' in window)) { toast('الإشعارات غير مدعومة في هذا المتصفح'); return; }
  const p = await Notification.requestPermission();
  if (p === 'granted') setupPush();
  toast(p === 'granted' ? 'تم تفعيل الإشعارات' : 'لم تُفعَّل الإشعارات');
  renderList();
}

/* ---------- المجموعات والصور والتفاعلات وحجم الخط ---------- */
const FS = { normal: 1, large: 1.2, xlarge: 1.4 };
const FS_NAME = { normal: 'عادي', large: 'كبير', xlarge: 'كبير جداً' };
const fsLevel = () => localStorage.getItem('fs') || 'normal';
function applyFs() { document.documentElement.style.setProperty('--k', FS[fsLevel()] || 1); }
function cycleFs() {
  const order = ['normal', 'large', 'xlarge'];
  localStorage.setItem('fs', order[(order.indexOf(fsLevel()) + 1) % order.length]);
  applyFs();
}

async function loadMembers(chatId) {
  const { data } = await sb.from('chat_members').select('user:profiles!user_id(id, name, photo, code)').eq('chat_id', chatId);
  membersOf = {};
  (data || []).forEach(x => { if (x.user) membersOf[x.user.id] = x.user; });
}

function renderGroupInfo() {
  const list = Object.values(membersOf);
  $('infoBody').innerHTML = `
    ${avatarHtml(activeChat.title, null, 'big')}
    <b style="font-size:19px">${esc(activeChat.title)}</b>
    <div class="info-line">مجموعة · ${list.length} أعضاء</div>
    <div class="glist" style="width:100%">${list.map(u => `<div class="grow2">${avatarHtml(u.name, u.photo, 'small')}<span>${esc(u.name)}${u.id === me.id ? ' (أنت)' : ''}</span></div>`).join('')}</div>
    <button class="btn" id="gAddBtn" style="margin-top:8px">إضافة أعضاء</button>
    <button class="btn ghost" id="gLeaveBtn" style="margin-top:6px;color:#d93025">مغادرة المجموعة</button>`;
  $('infoModal').hidden = false;
}
$('infoBody').onclick = e => {
  if (e.target.closest('#gAddBtn')) { $('infoModal').hidden = true; openGroup('add', activeChat.id); }
  if (e.target.closest('#gLeaveBtn')) leaveGroup();
  if (e.target.closest('#blkBtn')) toggleBlock(activeChat?.info?.id);
  if (e.target.closest('#rptBtn')) reportUser(activeChat?.info?.id);
  if (e.target.closest('#addCt')) addContactReq(activeChat?.info?.id);
  if (e.target.closest('#abShare')) shareApp();
  if (e.target.closest('#abCheck')) checkVersion(true);
  if (e.target.closest('#cdCall') && cdCur) {
    const c = cdCur;
    const other = c.caller_id === me.id ? c.callee : c.caller;
    $('infoModal').hidden = true;
    if (other?.id) startCall(c.kind === 'video' ? 'video' : 'audio', { id: other.id, name: other.name, photo: other.photo });
  }
  if (e.target.closest('#cdDel') && cdCur) hideCallForMe(cdCur.id);
  if (e.target.closest('#cdAll') && cdCur) deleteCallAll(cdCur.id);
};

function openGroup(mode = 'new', chatId = null) {
  gMode = mode;
  gChatId = chatId;
  const existing = Object.keys(membersOf);
  const pool = mode === 'add' ? contactList.filter(c => !existing.includes(c.id)) : contactList;
  $('gTitle').textContent = mode === 'add' ? 'إضافة أعضاء' : 'مجموعة جديدة';
  $('gName').hidden = mode === 'add';
  $('gList').innerHTML = pool.map(c => `
    <label class="grow"><input type="checkbox" class="gchk" value="${c.id}">${avatarHtml(c.name, c.photo, 'small')}<span>${esc(c.name)}</span></label>`).join('')
    || emptyHtml(I.users, 'لا توجد جهات متاحة', 'أضف أصدقاء أولاً');
  $('gName').value = '';
  $('groupModal').hidden = false;
}
$('gCancel').onclick = () => { $('groupModal').hidden = true; };
$('gCreate').onclick = async () => {
  if (!once('gcreate', 2000)) return;
  const ids = [...document.querySelectorAll('#gList input:checked')].map(i => i.value);
  if (!ids.length) { toast('اختر عضواً واحداً على الأقل'); return; }
  if (gMode === 'add') {
    const { error } = await sb.from('chat_members').insert(ids.map(u => ({ chat_id: gChatId, user_id: u })));
    if (error) { toast('تعذّر إضافة الأعضاء: ' + errText(error)); return; }
    $('groupModal').hidden = true;
    await loadMembers(gChatId);
    toast('تمت إضافة الأعضاء');
    return;
  }
  const name = $('gName').value.trim().slice(0, 40);
  if (!name) { toast('اكتب اسم المجموعة'); return; }
  const { data: chat, error } = await sb.from('chats').insert({ kind: 'group', name, created_by: me.id }).select().single();
  if (error) { toast('تعذّر إنشاء المجموعة: ' + errText(error)); return; }
  const { error: e2 } = await sb.from('chat_members').insert([{ chat_id: chat.id, user_id: me.id }, ...ids.map(u => ({ chat_id: chat.id, user_id: u }))]);
  if (e2) { toast('تعذّر إضافة الأعضاء: ' + errText(e2)); return; }
  $('groupModal').hidden = true;
  await loadChats();
  renderList();
  const c = chatList.find(x => x.id === chat.id);
  if (c) { tab = 'chats'; renderList(); openChat(c.id, c.title, c.photo, c.info); }
};

async function loadReacts(ids) {
  reactMap = {};
  if (!ids.length) return;
  const { data } = await sb.from('msg_reacts').select('message_id, user_id, emoji').in('message_id', ids);
  (data || []).forEach(r => {
    reactMap[r.message_id] = reactMap[r.message_id] || {};
    (reactMap[r.message_id][r.emoji] = reactMap[r.message_id][r.emoji] || []).push(r.user_id);
  });
}
function renderReactions() {
  document.querySelectorAll('#msgs .m[data-id]').forEach(el => {
    const rx = el.querySelector('.rx');
    if (!rx) return;
    const g = reactMap[el.dataset.id] || {};
    rx.innerHTML = Object.entries(g).filter(([, u]) => u.length)
      .map(([e, u]) => `<span class="rxi">${e} ${u.length}</span>`).join('');
  });
}
async function toggleReact(msgId, emoji) {
  if (!once('react:' + msgId, 400)) return;
  const mine = reactMap[msgId] || {};
  const current = Object.keys(mine).find(e => mine[e].includes(me.id));
  const res = current === emoji
    ? await sb.from('msg_reacts').delete().eq('message_id', msgId).eq('user_id', me.id)
    : await sb.from('msg_reacts').upsert({ message_id: msgId, user_id: me.id, emoji }, { onConflict: 'message_id,user_id' });
  if (res.error) { toast('تعذّر حفظ التفاعل: ' + errText(res.error)); return; }
  await loadReacts([...document.querySelectorAll('#msgs .m[data-id]')].map(el => el.dataset.id));
  renderReactions();
}

async function shrink(file, max = 1280) {
  const bmp = await createImageBitmap(file);
  const r = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * r);
  c.height = Math.round(bmp.height * r);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise(res => c.toBlob(res, 'image/jpeg', 0.82));
}
async function sendImage(file, viewOnce = false) {
  if (!activeChat || !file || !once('img', 1500)) return;
  let blob = file;
  try { blob = (await shrink(file)) || file; } catch {}
  const ext = blob.type === 'image/png' ? 'png' : 'jpg';
  const path = `${me.id}/img-${Date.now()}.${ext}`;
  const { error: ue } = await sb.storage.from('media').upload(path, blob, { contentType: blob.type || 'image/jpeg' });
  if (ue && isNetErr(ue)) { await enqueue({ kind: 'image', chat_id: activeChat.id, blob, type: blob.type || 'image/jpeg', once: !!viewOnce }); return; }
  if (ue) { toast('تعذّر رفع الصورة: ' + errText(ue)); return; }
  const url = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
  const { data, error } = await sb.from('messages').insert(Object.assign({ chat_id: activeChat.id, sender_id: me.id, kind: 'image', media_url: viewOnce ? null : url, body: viewOnce ? path : null, expires_at: ttlExp() }, viewOnce ? { view_once: true } : {})).select().single();
  if (error && isNetErr(error)) { await enqueue({ kind: 'image', chat_id: activeChat.id, blob, type: blob.type || 'image/jpeg', once: !!viewOnce }); return; }
  if (error) { toast('تعذّر الإرسال: ' + errText(error)); return; }
  appendMsg(data);
  scrollDown();
  updateTicks();
  await loadChats();
  renderList();
  pushTo({ type: 'msg', chat_id: activeChat.id, title: me.name, body: '📷 صورة' });
}
$('attachBtn').onclick = () => { $('attachSheet').hidden = false; };
$('attGallery').onclick = () => { onceNext = false; $('attachSheet').hidden = true; $('imgInput').click(); };
$('attCamera').onclick = () => { $('attachSheet').hidden = true; $('camInput').click(); };
$('attCancel').onclick = () => { $('attachSheet').hidden = true; };
$('attachSheet').onclick = e => { if (e.target === $('attachSheet')) $('attachSheet').hidden = true; };
$('camInput').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) sendImage(f); };
$('imgInput').onchange = e => { const f = e.target.files[0]; e.target.value = ''; const o = onceNext; onceNext = false; if (f) sendImage(f, o); };
$('lightbox').onclick = () => { $('lightbox').hidden = true; };
msgsEl.addEventListener('contextmenu', e => e.preventDefault());
msgsEl.addEventListener('selectstart', e => e.preventDefault());
msgsEl.addEventListener('click', e => {
  const mm = e.target.closest('.m');
  const ob = e.target.closest('[data-once]');
  if (ob) { openOnce(ob.dataset.once); return; }
  if (selMode && mm) { toggleSel(mm.dataset.id); return; }
  if (mm && mm.dataset.id && !e.target.closest('.mimg,.vpb,.vspd')) {
    const nowT = Date.now();
    if (lastTap.id === mm.dataset.id && nowT - lastTap.t < 350) { lastTap = { id: null, t: 0 }; toggleReact(mm.dataset.id, '❤️'); return; }
    lastTap = { id: mm.dataset.id, t: nowT };
  }
  const vs = e.target.closest('.vspd');
  if (vs) { vpSpeed(vs.closest('.vp')); return; }
  const vb = e.target.closest('.vpb');
  if (vb) { vpToggle(vb.closest('.vp')); return; }
  const im = e.target.closest('.mimg');
  if (im) { $('lbImg').src = im.src; $('lightbox').hidden = false; }
});
$('reactBar').onclick = e => {
  const b = e.target.closest('[data-emo]');
  if (!b || !sheetId) return;
  const id = sheetId;
  $('sheet').hidden = true;
  toggleReact(id, b.dataset.emo);
};

/* ---------- الرد وإعادة التوجيه والمغادرة ومؤشر الكتابة ---------- */
let replyTo = null, typingCh = null, typingClear = null, lastTyping = 0;

function clearReply() { replyTo = null; editId = null; $('replyBar').hidden = true; }
$('rbClose').onclick = clearReply;

$('shReply').onclick = () => {
  const m = msgById.get(sheetId);
  $('sheet').hidden = true;
  if (!m) return;
  replyTo = m;
  $('rbName').textContent = m.sender_id === me.id ? 'أنت' : (membersOf[m.sender_id]?.name || activeChat?.title || '');
  $('rbText').textContent = m.kind === 'image' ? '📷 صورة' : m.kind === 'voice' ? '🎙 رسالة صوتية' : (m.body || '');
  $('replyBar').hidden = false;
  $('msgInput').focus();
};

$('shForward').onclick = () => {
  const m = msgById.get(sheetId);
  $('sheet').hidden = true;
  if (m) openForward(m);
};
function openForward(m) {
  const list = Array.isArray(m) ? m : [m];
  const others = chatList.filter(c => c.id !== activeChat?.id);
  $('fwdList').innerHTML = others.map(c => `
    <div class="row" data-fwd="${c.id}" style="min-height:58px">${avatarHtml(c.title, c.photo, 'small')}
      <div class="info"><div class="nm">${esc(c.title)}</div></div></div>`).join('')
    || emptyHtml(I.chat, 'لا توجد محادثات أخرى', '');
  $('fwdList').onclick = async e => {
    const r = e.target.closest('[data-fwd]');
    if (!r || !once('fwd:' + r.dataset.fwd, 1500)) return;
    const rows = list.map(x => ({ chat_id: r.dataset.fwd, sender_id: me.id, kind: x.kind, body: x.body || null, media_url: x.media_url || null }));
    const { error } = await sb.from('messages').insert(rows);
    if (error) { toast('تعذّر التوجيه: ' + errText(error)); return; }
    $('fwdModal').hidden = true;
    toast('تم التوجيه');
    if (selMode) exitSel();
    loadChats().then(renderList);
  };
  $('fwdModal').hidden = false;
}
$('fwdClose').onclick = () => { $('fwdModal').hidden = true; };

async function leaveGroup() {
  if (!activeChat?.isGroup) return;
  if (!(await ask('هل تريد مغادرة هذه المجموعة؟'))) return;
  const { error } = await sb.from('chat_members').delete().eq('chat_id', activeChat.id).eq('user_id', me.id);
  if (error) { toast('تعذّر المغادرة: ' + errText(error)); return; }
  $('infoModal').hidden = true;
  toast('غادرت المجموعة');
  $('btnBack').click();
  await loadChats();
  renderList();
}

const typingSubs = new Map();
const typingUntil = {};
const typingTimers = {};
function ensureTyping(ids) {
  ids.forEach(id => {
    if (typingSubs.has(id)) return;
    const ch = sb.channel('typing-' + id).on('broadcast', { event: 'typing' }, ({ payload }) => {
      if (!payload || payload.uid === me.id) return;
      typingUntil[id] = { name: payload.name, until: Date.now() + 3000 };
      if (activeChat && activeChat.id === id) $('cSub').textContent = payload.name + ' يكتب الآن…';
      if (tab === 'chats') renderList();
      clearTimeout(typingTimers[id]);
      typingTimers[id] = setTimeout(() => {
        delete typingUntil[id];
        if (activeChat && activeChat.id === id) $('cSub').textContent = activeChat.isGroup ? 'مجموعة' : 'اضغط لعرض المعلومات';
        if (tab === 'chats') renderList();
      }, 3000);
    }).subscribe();
    typingSubs.set(id, ch);
  });
  for (const [id, ch] of typingSubs) {
    if (!ids.includes(id)) { sb.removeChannel(ch); typingSubs.delete(id); }
  }
}
function openTyping(id) { ensureTyping(chatList.map(c => c.id)); }
function sendTyping() {
  const ch = activeChat && typingSubs.get(activeChat.id);
  if (!ch || Date.now() - lastTyping < 2500) return;
  lastTyping = Date.now();
  ch.send({ type: 'broadcast', event: 'typing', payload: { uid: me.id, name: me.name } });
}
$('msgInput').addEventListener('input', sendTyping);

/* ---------- المحادثات المثبتة والمكتومة والمؤرشفة ---------- */
const cmKey = () => 'cmeta:' + me.id;
function cmeta() { try { return JSON.parse(localStorage.getItem(cmKey()) || '{}'); } catch { return {}; } }
function cmSet(k, id, on) {
  const m = cmeta();
  m[k] = (m[k] || []).filter(x => x !== id);
  if (on) m[k].push(id);
  localStorage.setItem(cmKey(), JSON.stringify(m));
}
const cmHas = (k, id) => (cmeta()[k] || []).includes(id);
let showArchived = false, cmTarget = null, lpTimer = null, lpFired = false;
let blockedIds = new Set(), blockedProfiles = [];

function visibleChats(q) {
  const arch = cmeta().arch || [], pins = cmeta().pins || [];
  return chatList
    .filter(c => !(c.other && blockedIds.has(c.other)))
    .filter(c => (showArchived ? arch.includes(c.id) : !arch.includes(c.id)))
    .filter(c => !q || c.title.toLowerCase().includes(q))
    .sort((a, b) => (pins.includes(b.id) ? 1 : 0) - (pins.includes(a.id) ? 1 : 0));
}
function archRow() {
  const n = (cmeta().arch || []).length;
  return `<div class="row" data-arch="1"><span class="ic" style="background:#8a94a6">${I.archive}</span>
    <div class="info"><div class="nm">${showArchived ? '‹ رجوع إلى المحادثات' : 'المحادثات المؤرشفة'}</div></div>
    <span class="badge">${n}</span></div>`;
}

$('list').addEventListener('pointerdown', e => {
  const row = e.target.closest('[data-chat]');
  if (!row || tab !== 'chats') return;
  lpFired = false;
  lpTimer = setTimeout(() => { lpFired = true; openChatMenu(row.dataset.chat); }, 500);
});
['pointerup', 'pointerleave', 'pointercancel', 'pointermove'].forEach(ev =>
  $('list').addEventListener(ev, () => clearTimeout(lpTimer)));

function openChatMenu(id) {
  cmTarget = id;
  $('cmPinT').textContent = cmHas('pins', id) ? 'إلغاء التثبيت' : 'تثبيت المحادثة';
  $('cmMuteT').textContent = cmHas('mutes', id) ? 'تشغيل الإشعارات' : 'كتم الإشعارات';
  $('cmArchT').textContent = cmHas('arch', id) ? 'إلغاء الأرشفة' : 'أرشفة المحادثة';
  $('cmSheet').hidden = false;
}
$('cmPin').onclick = () => { cmSet('pins', cmTarget, !cmHas('pins', cmTarget)); $('cmSheet').hidden = true; renderList(); };
$('cmMute').onclick = () => { cmSet('mutes', cmTarget, !cmHas('mutes', cmTarget)); $('cmSheet').hidden = true; renderList(); };
$('cmArch').onclick = () => { cmSet('arch', cmTarget, !cmHas('arch', cmTarget)); $('cmSheet').hidden = true; renderList(); };
$('cmCancel').onclick = () => { $('cmSheet').hidden = true; };
$('cmSheet').onclick = e => { if (e.target === $('cmSheet')) $('cmSheet').hidden = true; };

/* ---------- الحظر والإبلاغ ---------- */
async function loadBlocks() {
  const { data } = await sb.from('user_block_list').select('blocked:profiles!blocked_id(id, name, photo, code)').eq('blocker_id', me.id);
  blockedProfiles = (data || []).map(x => x.blocked).filter(Boolean);
  blockedIds = new Set(blockedProfiles.map(u => u.id));
}
async function toggleBlock(uid) {
  if (!uid || !once('blk:' + uid, 1500)) return;
  const was = blockedIds.has(uid);
  const res = was
    ? await sb.from('user_block_list').delete().eq('blocker_id', me.id).eq('blocked_id', uid)
    : await sb.from('user_block_list').insert({ blocker_id: me.id, blocked_id: uid });
  if (res.error) { toast('تعذّر تنفيذ الطلب: ' + errText(res.error)); return; }
  await loadBlocks();
  $('infoModal').hidden = true;
  toast(was ? 'تم إلغاء الحظر' : 'تم حظر المستخدم');
  renderList();
}
async function reportUser(uid) {
  if (!uid || !once('rpt:' + uid, 3000)) return;
  if (!(await ask('إرسال بلاغ عن هذا المستخدم؟'))) return;
  const { error } = await sb.from('abuse_reports').insert({ reporter_id: me.id, reported_id: uid, reason: 'بلاغ من المستخدم' });
  if (error) { toast('تعذّر إرسال البلاغ: ' + errText(error)); return; }
  $('infoModal').hidden = true;
  toast('تم إرسال البلاغ، شكراً لك');
}
function renderDirectInfo() {
  const i = activeChat.info || {};
  const blocked = !!i.id && blockedIds.has(i.id);
  const isContact = contactList.some(c => c.id === i.id);
  $('infoBody').innerHTML = `
    ${avatarHtml(activeChat.title, activeChat.photo, 'big')}
    <b style="font-size:19px">${esc(activeChat.title)}</b>
    ${i.code ? `<div class="info-line">#${esc(i.code)}</div>` : ''}
    ${i.bio ? `<div class="info-line">${esc(i.bio)}</div>` : ''}
    ${i.city ? `<div class="info-line">${I.pin} ${esc(i.city)}</div>` : ''}
    ${i.link ? `<div class="info-line">${I.link} ${esc(i.link)}</div>` : ''}
    <button class="btn ghost" id="blkBtn" style="margin-top:10px">${blocked ? 'إلغاء الحظر' : 'حظر هذا المستخدم'}</button>
    ${isContact ? '' : '<button class="btn ghost" id="addCt" style="margin-top:6px">إضافة إلى جهات الاتصال</button>'}
    <button class="btn ghost" id="rptBtn" style="color:#d93025;margin-top:6px">إبلاغ عن المستخدم</button>`;
  $('infoModal').hidden = false;
}

/* ---------- المظهر الداكن ---------- */
const THEME_NAME = { light: 'فاتح', dark: 'داكن', system: 'حسب الجهاز' };
const themeLevel = () => localStorage.getItem('theme') || 'light';
function applyTheme() {
  const t = themeLevel();
  const dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.content = dark ? '#0e1621' : '#0a2a66';
}
function cycleTheme() {
  const order = ['light', 'dark', 'system'];
  localStorage.setItem('theme', order[(order.indexOf(themeLevel()) + 1) % order.length]);
  applyTheme();
}

/* ---------- استعادة كلمة المرور ---------- */
$('forgot').onclick = async () => {
  const email = $('lEmail').value.trim();
  if (!email) { $('authErr').textContent = 'اكتب بريدك الإلكتروني في الحقل أعلاه أولاً'; return; }
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: 'https://almsharbash.github.io/Lmlm/' });
  $('authErr').textContent = error ? 'تعذّر الإرسال: ' + errText(error) : 'أُرسل رابط تغيير كلمة المرور إلى بريدك';
};
$('npSave').onclick = async () => {
  const p = $('npPass').value;
  if (p.length < 8) { toast('كلمة المرور 8 أحرف على الأقل'); return; }
  const { error } = await sb.auth.updateUser({ password: p });
  if (error) { toast('تعذّر التغيير: ' + errText(error)); return; }
  $('newPassModal').hidden = true;
  toast('تم تغيير كلمة المرور');
  history.replaceState(null, '', location.pathname);
};

/* ---------- تشخيص الإشعارات الخلفية ---------- */
async function pushDiag() {
  const lines = [];
  lines.push('إذن الإشعارات: ' + ('Notification' in window ? Notification.permission : 'غير مدعوم'));
  lines.push('خدمة العمل: ' + ('serviceWorker' in navigator ? 'مدعومة' : 'غير مدعومة'));
  lines.push('التطبيق مثبّت: ' + (isInstalled() ? 'نعم' : 'لا (يعمل من المتصفح)'));
  try {
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    lines.push('اشتراك الهاتف في الإشعارات: ' + (sub ? 'موجود' : 'غير موجود'));
    const { data, error } = await sb.from('push_subscriptions').select('endpoint').eq('user_id', me.id);
    if (error) lines.push('سجلات الهاتف في الخادم: خطأ: ' + errText(error));
    else {
      lines.push('سجلات الهاتف في الخادم: ' + (data || []).length);
      if (sub && !(data || []).some(r => r.endpoint === sub.endpoint)) lines.push('تنبيه: اشتراك الهاتف غير محفوظ، سيُعاد حفظه الآن');
    }
    await setupPush();
    lines.push('تم تحديث الاشتراك وحفظه.');
  } catch (e) {
    lines.push('خطأ في الاشتراك: ' + errText(e));
  }
  $('infoBody').innerHTML = `<b style="font-size:18px">تشخيص الإشعارات</b>` +
    lines.map(l => `<div class="info-line" style="text-align:start;width:100%">${esc(l)}</div>`).join('');
  $('infoModal').hidden = false;
}

/* ---------- حالة القراءة ---------- */
async function loadReads(chatId) {
  const { data } = await sb.from('chat_reads').select('user_id, last_read_at').eq('chat_id', chatId);
  readMap = {};
  (data || []).forEach(r => { readMap[r.user_id] = Date.parse(r.last_read_at); });
}

async function markRead() {
  if (!activeChat) return;
  localStorage.setItem('lr:' + activeChat.id, String(Date.now()));
  await sb.from('chat_reads').upsert(
    { chat_id: activeChat.id, user_id: me.id, last_read_at: new Date().toISOString() },
    { onConflict: 'chat_id,user_id' });
}

function updateTicks() {
  const other = activeChat?.other;
  if (!other) return;
  const readAt = readMap[other] || 0;
  document.querySelectorAll('#msgs .tick[data-tick]').forEach(t => {
    const m = msgById.get(t.dataset.tick);
    const read = !!m && Date.parse(m.created_at) <= readAt;
    t.textContent = read ? '✓✓' : '✓';
    t.classList.toggle('read', read);
  });
}

/* ---------- الرسائل الصوتية ---------- */
let recorder = null, recChunks = [], recStart = 0, recTimer = null, recCancelled = false;
const fmtDur = ms => { const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

async function toggleRecord() {
  if (recorder) { recorder.stop(); return; }
  if (!activeChat) return;
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { toast('التسجيل الصوتي غير مدعوم في هذا المتصفح'); return; }
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch { toast('اسمح للتطبيق باستخدام الميكروفون من إعدادات المتصفح'); return; }
  const type = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus'
    : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '');
  recorder = type ? new MediaRecorder(stream, { mimeType: type }) : new MediaRecorder(stream);
  recChunks = [];
  recCancelled = false;
  recorder.ondataavailable = e => { if (e.data.size) recChunks.push(e.data); };
  recorder.onstop = async () => {
    stream.getTracks().forEach(t => t.stop());
    const blobType = recorder.mimeType || 'audio/webm';
    const dur = Date.now() - recStart;
    const cancelled = recCancelled;
    recorder = null;
    clearInterval(recTimer);
    $('recBar').hidden = true;
    $('micBtn').classList.remove('rec');
    updateSendBtn();
    if (cancelled || !recChunks.length || dur < 600) return;
    await sendVoice(new Blob(recChunks, { type: blobType }), blobType);
  };
  recStart = Date.now();
  recorder.start();
  $('micBtn').classList.add('rec');
  $('recBar').hidden = false;
  updateSendBtn();
  $('recTime').textContent = '0:00';
  recTimer = setInterval(() => { $('recTime').textContent = fmtDur(Date.now() - recStart); }, 500);
}

async function sendVoice(blob, type) {
  const ext = type.includes('mp4') ? 'm4a' : 'webm';
  const path = `${me.id}/voice-${Date.now()}.${ext}`;
  const { error: ue } = await sb.storage.from('media').upload(path, blob, { contentType: type.split(';')[0] });
  if (ue && isNetErr(ue)) { await enqueue({ kind: 'voice', chat_id: activeChat.id, blob, type }); return; }
  if (ue) { toast('تعذّر رفع الرسالة الصوتية: ' + errText(ue)); return; }
  const url = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
  const { data, error } = await sb.from('messages').insert({
    chat_id: activeChat.id, sender_id: me.id, kind: 'voice', media_url: url, expires_at: ttlExp(),
  }).select().single();
  if (error && isNetErr(error)) { await enqueue({ kind: 'voice', chat_id: activeChat.id, blob, type }); return; }
  if (error) { toast('تعذّر الإرسال: ' + errText(error)); return; }
  pushTo({ type: 'msg', chat_id: activeChat.id, title: me.name, body: '🎙 رسالة صوتية' });
  appendMsg(data);
  scrollDown();
  updateTicks();
  await loadChats();
  renderList();
}

$('micBtn').onclick = toggleRecord;
$('recCancel').onclick = () => { recCancelled = true; if (recorder) recorder.stop(); };

/* ---------- سجل المكالمات ---------- */
let callLog = [];
let curCallId = null;
async function loadCallLog() {
  const { data, error } = await sb.from('calls')
    .select('id, caller_id, callee_id, kind, status, duration_sec, created_at, caller:profiles!caller_id(id, name, photo, code), callee:profiles!callee_id(id, name, photo, code)')
    .or(`caller_id.eq.${me.id},callee_id.eq.${me.id}`)
    .order('created_at', { ascending: false })
    .limit(100);
  if (error) return;
  const { data: hs } = await sb.from('call_hides').select('call_id').eq('user_id', me.id);
  const hidden = new Set((hs || []).map(x => x.call_id));
  const legacy = callHidden();
  if (legacy.length) {
    await sb.from('call_hides').upsert(legacy.map(id => ({ user_id: me.id, call_id: id })), { onConflict: 'user_id,call_id', ignoreDuplicates: true });
    legacy.forEach(id => hidden.add(id));
    localStorage.removeItem(callHideKey());
  }
  callLog = (data || []).filter(c => !hidden.has(c.id));
}
async function refreshCalls() { await loadCallLog(); if (tab === 'calls') renderList(); }
function setCallRow(id, status, dur) {
  if (!id) return;
  sb.from('calls').update({ status, duration_sec: dur, updated_at: new Date().toISOString() }).eq('id', id).then(() => refreshCalls());
}
const callHideKey = () => 'callhide:' + me.id;
const callHidden = () => { try { return JSON.parse(localStorage.getItem(callHideKey()) || '[]'); } catch { return []; } };
function callRowsHtml() {
  const list = callLog;
  if (!list.length) return emptyHtml(I.phone, 'لا توجد مكالمات بعد', 'ستظهر هنا مكالماتك الصوتية والمرئية');
  let lastDay = '';
  return list.map(c => {
    const day = dayLabel(c.created_at);
    const head = day !== lastDay ? `<div class="sect">${day}</div>` : '';
    lastDay = day;
    const out = c.caller_id === me.id;
    const other = out ? c.callee : c.caller;
    const missed = c.status === 'missed' || c.status === 'declined';
    const label = c.status === 'declined' ? 'مرفوضة' : c.status === 'missed' ? 'فائتة' : (c.duration_sec ? fmtDur(c.duration_sec * 1000) : (out ? 'صادرة' : 'واردة'));
    const video = c.kind === 'video';
    return head + `<div class="row" data-cdetail="${c.id}">
      ${avatarHtml(other?.name || '?', other?.photo)}
      <div class="info"><div class="nm ${missed ? 'miss' : ''}">${esc(other?.name || 'مستخدم')}</div>
        <div class="pv"><span class="cdir ${missed ? 'miss' : ''}">${out ? I.arrowOut : I.arrowIn}</span> ${label} · ${timeOf(c.created_at)}</div></div>
      <button class="cbtn ${video ? 'v' : ''}" data-call="${video ? 'video' : 'audio'}" data-id="${other?.id || ''}" data-name="${esc(other?.name)}" data-photo="${esc(other?.photo || '')}">${video ? I.video : I.phone}</button>
    </div>`;
  }).join('');
}

/* ---------- المكالمات الصوتية والمرئية ---------- */
// خوادم TURN للشبكات التي تمنع الاتصال المباشر: أضف هنا بيانات الخادم عند توفرها
// مثال: { urls: ['turn:example.com:3478'], username: 'user', credential: 'pass' }
const TURN_USER = '993459a48ab82e56bbc9a990';
const TURN_PASS = 'St24VW+M88EP3yc4';
const TURN = [
  { urls: ['stun:stun.relay.metered.ca:80'] },
  { urls: ['turn:global.relay.metered.ca:80', 'turn:global.relay.metered.ca:80?transport=tcp', 'turn:global.relay.metered.ca:443', 'turns:global.relay.metered.ca:443?transport=tcp'], username: TURN_USER, credential: TURN_PASS },
];
const ICE = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }, ...TURN] };
let connTimer = null;
let callCh = null, outCh = null, pc = null, localStream = null, peer = null, callType = 'audio';
let pendingOffer = null, pendingIce = [], remoteSet = false, ringTimer = null, callTimer = null, callStartAt = 0;

function subscribeCalls() {
  if (callCh) sb.removeChannel(callCh);
  callCh = sb.channel('call-' + me.id)
    .on('broadcast', { event: 'sig' }, ({ payload }) => onSignal(payload))
    .subscribe();
}

function openOut(peerId) {
  return new Promise((resolve, reject) => {
    if (outCh) sb.removeChannel(outCh);
    outCh = sb.channel('call-' + peerId);
    const timer = setTimeout(() => reject(new Error('timeout')), 10000);
    outCh.subscribe(status => {
      if (status === 'SUBSCRIBED') { clearTimeout(timer); resolve(); }
      else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') { clearTimeout(timer); reject(new Error(status)); }
    });
  });
}

const sendSig = payload => outCh?.send({ type: 'broadcast', event: 'sig', payload: { ...payload, from: me.id, fromName: me.name } });

async function quickSend(peerId, payload) {
  const ch = sb.channel('call-' + peerId);
  await new Promise(r => ch.subscribe(s => { if (s === 'SUBSCRIBED') r(); }));
  await ch.send({ type: 'broadcast', event: 'sig', payload: { ...payload, from: me.id, fromName: me.name } });
  sb.removeChannel(ch);
}

async function getMedia(type) {
  return navigator.mediaDevices.getUserMedia({ audio: true, video: type === 'video' ? { facingMode: 'user' } : false });
}

function createPc() {
  pc = new RTCPeerConnection(ICE);
  pc.onicecandidate = e => { if (e.candidate) sendSig({ kind: 'ice', candidate: e.candidate }); };
  pc.ontrack = e => { $('rVideo').srcObject = e.streams[0]; };
  pc.onconnectionstatechange = () => {
    if (!pc) return;
    if (pc.connectionState === 'connecting') {
      clearTimeout(connTimer);
      connTimer = setTimeout(() => {
        if (pc && pc.connectionState !== 'connected') { toast('تعذّر إنشاء الاتصال عبر الشبكة الحالية'); endCall(true, 'missed'); }
      }, 25000);
    }
    if (pc.connectionState === 'connected') clearTimeout(connTimer);
    if (pc.connectionState === 'connected') {
      if (!callStartAt) { callStartAt = Date.now(); callTimer = setInterval(tickCall, 1000); }
      $('cState').textContent = 'متصل';
    }
    if (pc.connectionState === 'failed') endCall(false);
  };
}

function tickCall() {
  if (callStartAt) $('cState').textContent = 'متصل · ' + fmtDur(Date.now() - callStartAt);
}

function showCall(stateText) {
  $('callScreen').hidden = false;
  $('cPeer').textContent = peer?.name || '';
  $('cState').textContent = stateText;
  const video = callType === 'video';
  $('rVideo').hidden = !video;
  $('lVideo').hidden = !video;
  $('cCam').hidden = !video;
  $('lVideo').srcObject = localStream;
}

async function startCall(type, target) {
  if (pc) return;
  const t = target || (activeChat?.other ? { id: activeChat.other, name: activeChat.title } : null);
  if (!t) return;
  peer = t;
  callType = type;
  try { localStream = await getMedia(type); }
  catch { toast('اسمح للتطبيق باستخدام الميكروفون' + (type === 'video' ? ' والكاميرا' : '') + ' من إعدادات المتصفح'); return; }
  try { await openOut(peer.id); }
  catch { toast('تعذّر الاتصال بخدمة المكالمات. تحقق من الإنترنت ثم أعد المحاولة'); endCall(false); return; }
  createPc();
  localStream.getTracks().forEach(t => pc.addTrack(t, localStream));
  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);
  showCall('جارٍ الاتصال...');
  const { data: row } = await sb.from('calls').insert({ caller_id: me.id, callee_id: peer.id, kind: type, status: 'ringing' }).select('id').single();
  curCallId = row?.id || null;
  sendSig({ kind: 'invite', sdp: offer, callType: type, callId: curCallId });
  pushTo({ type: 'call', to_id: peer.id, callType: type, title: me.name, body: type === 'video' ? 'مكالمة فيديو واردة' : 'مكالمة صوتية واردة' });
  ringTimer = setTimeout(() => {
    if (!remoteSet) { toast('لم يرد الطرف الآخر، أو هو غير متصل الآن'); endCall(true, 'missed'); }
  }, 35000);
}

async function flushIce() {
  for (const c of pendingIce) { await pc.addIceCandidate(c).catch(() => {}); }
  pendingIce = [];
}

async function onSignal(p) {
  if (!p || p.from === me.id) return;
  if (p.kind === 'invite') {
    if (pc || pendingOffer || blockedIds.has(p.from)) { quickSend(p.from, { kind: 'decline' }); return; }
    pendingOffer = p;
    peer = { id: p.from, name: p.fromName };
    callType = p.callType;
    $('iPeer').textContent = p.fromName;
    $('iType').textContent = p.callType === 'video' ? 'مكالمة فيديو واردة' : 'مكالمة صوتية واردة';
    $('incoming').hidden = false;
    startRing();
    return;
  }
  if (p.kind === 'answer' && pc) {
    await pc.setRemoteDescription(p.sdp);
    remoteSet = true;
    clearTimeout(ringTimer);
    await flushIce();
    $('cState').textContent = 'يتم الاتصال...';
    return;
  }
  if (p.kind === 'ice') {
    if (pc && remoteSet) await pc.addIceCandidate(p.candidate).catch(() => {});
    else pendingIce.push(p.candidate);
    return;
  }
  if (p.kind === 'decline') { toast((peer?.name || 'الطرف الآخر') + ' رفض المكالمة'); endCall(false, 'declined'); return; }
  if (p.kind === 'end') {
    if (pendingOffer) addNotif('call', pendingOffer.fromName, 'مكالمة فائتة', pendingOffer.from, pendingOffer.callId || null);
    endCall(false);
  }
}

async function acceptCall() {
  const p = pendingOffer;
  if (!p) return;
  $('incoming').hidden = true;
  stopRing();
  try { localStream = await getMedia(p.callType); }
  catch {
    toast('اسمح للتطبيق باستخدام الميكروفون والكاميرا لقبول المكالمة');
    quickSend(p.from, { kind: 'decline' });
    pendingOffer = null;
    return;
  }
  try { await openOut(p.from); }
  catch { toast('تعذّر الاتصال بخدمة المكالمات'); quickSend(p.from, { kind: 'decline' }); pendingOffer = null; return; }
  createPc();
  localStream.getTracks().forEach(t => pc.addTrack(t, localStream));
  await pc.setRemoteDescription(p.sdp);
  remoteSet = true;
  await flushIce();
  const answer = await pc.createAnswer();
  await pc.setLocalDescription(answer);
  sendSig({ kind: 'answer', sdp: answer });
  curCallId = p.callId || null;
  pendingOffer = null;
  showCall('جارٍ الاتصال...');
}

function endCall(notify, reason) {
  stopRing();
  clearTimeout(connTimer);
  if (curCallId) {
    const dur = callStartAt ? Math.round((Date.now() - callStartAt) / 1000) : 0;
    setCallRow(curCallId, callStartAt ? 'ended' : (reason || 'missed'), dur);
    curCallId = null;
  }
  if (notify && outCh) sendSig({ kind: 'end' });
  clearTimeout(ringTimer);
  clearInterval(callTimer);
  if (pc) { pc.close(); pc = null; }
  if (localStream) { localStream.getTracks().forEach(t => t.stop()); localStream = null; }
  if (outCh) { const c = outCh; outCh = null; setTimeout(() => sb.removeChannel(c), 400); }
  $('rVideo').srcObject = null;
  $('lVideo').srcObject = null;
  $('callScreen').hidden = true;
  $('incoming').hidden = true;
  pendingOffer = null;
  pendingIce = [];
  remoteSet = false;
  callStartAt = 0;
  peer = null;
}

$('btnCallA').onclick = () => startCall('audio');
$('btnCallV').onclick = () => startCall('video');
$('cEnd').onclick = () => endCall(true);
$('cMute').onclick = () => {
  const t = localStream?.getAudioTracks()[0];
  if (!t) return;
  t.enabled = !t.enabled;
  $('cMute').classList.toggle('off', !t.enabled);
};
$('cCam').onclick = () => {
  const t = localStream?.getVideoTracks()[0];
  if (!t) return;
  t.enabled = !t.enabled;
  $('cCam').classList.toggle('off', !t.enabled);
};
$('iAccept').onclick = acceptCall;
$('iDecline').onclick = () => {
  if (pendingOffer) {
    addNotif('call', pendingOffer.fromName, 'مكالمة مرفوضة', pendingOffer.from, pendingOffer.callId || null);
    setCallRow(pendingOffer.callId, 'declined', 0);
    quickSend(pendingOffer.from, { kind: 'decline' });
  }
  pendingOffer = null;
  peer = null;
  $('incoming').hidden = true;
  stopRing();
};

/* ---------- إضافة صديق ---------- */
function openFind() {
  $('menu').hidden = true;
  $('findCode').value = '';
  $('findRes').innerHTML = '';
  $('findModal').hidden = false;
  $('findCode').focus();
}
$('findClose').onclick = () => { $('findModal').hidden = true; };

$('btnFind').onclick = async () => {
  const q = $('findCode').value.trim();
  const out = $('findRes');
  out.textContent = 'جارٍ البحث...';
  const { data, error } = await sb.rpc('find_user', { q });
  if (error) { out.textContent = 'خطأ: ' + errText(error); return; }
  const u = (data || [])[0];
  if (!u) { out.textContent = 'لم يُعثر على مستخدم بهذا الرقم أو البريد'; return; }
  if (u.id === me.id) { out.textContent = 'هذا رقمك أنت'; return; }
  out.innerHTML = `<div class="row" style="padding:6px 0">${avatarHtml(u.name, u.photo)}
    <div class="info"><div class="nm">${esc(u.name)}</div><div class="pv">#${esc(u.code)}</div></div>
    <button class="mini" id="msgUser">مراسلة</button> <button class="mini gray" id="sendReq">طلب صداقة</button></div>`;
  $('msgUser').onclick = () => { $('findModal').hidden = true; openDirect(u.id, u.name, u.photo); };
  $('sendReq').onclick = async () => {
    if (!once('req:' + u.id)) return;
    const { error: e2 } = await sb.from('friend_requests').insert({ from_id: me.id, to_id: u.id });
    if (!e2) pushTo({ type: 'req', to_id: u.id });
    out.textContent = e2 ? 'تعذّر الإرسال: ' + errText(e2) : 'تم إرسال طلب الصداقة';
  };
};

/* ---------- الملف الشخصي ---------- */
function openProfile() {
  $('menu').hidden = true;
  $('pCode').textContent = 'رقمك: #' + me.code;
  $('pName').value = me.name || '';
  $('pBio').value = me.bio || '';
  $('pCity').value = me.city || '';
  $('pLink').value = me.link || '';
  $('profileModal').hidden = false;
}
$('pClose').onclick = () => { $('profileModal').hidden = true; };

$('pSave').onclick = async () => {
  const patch = {
    name: $('pName').value.trim().slice(0, 40) || me.name,
    bio: $('pBio').value.trim().slice(0, 160),
    city: $('pCity').value.trim().slice(0, 40),
    link: $('pLink').value.trim().slice(0, 200),
  };
  const file = $('pPhoto').files[0];
  if (file) {
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
    const path = `${me.id}/${Date.now()}.${ext}`;
    const { error: ue } = await sb.storage.from('media').upload(path, file, { contentType: file.type });
    if (ue) return toast('تعذّر رفع الصورة: ' + errText(ue));
    patch.photo = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
  }
  const { error } = await sb.from('profiles').update(patch).eq('id', me.id);
  if (error) return toast('تعذّر الحفظ: ' + errText(error));
  Object.assign(me, patch);
  $('profileModal').hidden = true;
  renderList();
};

/* ---------- التحديث الفوري ---------- */
function subscribe() {
  if (msgSub) sb.removeChannel(msgSub);
  if (reqSub) sb.removeChannel(reqSub);
  msgSub = sb.channel('lmlm-msgs')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, p => {
      const m = p.new;
      const viewing = !!activeChat && m.chat_id === activeChat.id && !document.hidden;
      if (viewing) {
        appendMsg(m);
        scrollDown();
        markRead();
        updateTicks();
      }
      loadChats().then(() => {
        renderList();
        if (m.sender_id !== me.id && !viewing && !cmHas('mutes', m.chat_id)) {
          const c = chatList.find(x => x.id === m.chat_id);
          addNotif('msg', c?.title || 'رسالة جديدة', m.kind === 'voice' ? '🎙 رسالة صوتية' : m.kind === 'image' ? '📷 صورة' : m.kind === 'location' ? '📍 موقع' : m.kind === 'reminder' ? '⏰ تذكير' : m.kind === 'sticker' ? '🏷 ملصق' : (m.body || ''), m.chat_id, 'm:' + m.id);
        }
      });
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_members', filter: `user_id=eq.${me.id}` }, () => refresh())
    .subscribe();

  subscribeCalls();
  if (reactSub) sb.removeChannel(reactSub);
  reactSub = sb.channel('lmlm-react')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'msg_reacts' }, () => {
      if (!activeChat) return;
      loadReacts([...document.querySelectorAll('#msgs .m[data-id]')].map(el => el.dataset.id)).then(renderReactions);
    })
    .subscribe();
  if (readsSub) sb.removeChannel(readsSub);
  readsSub = sb.channel('lmlm-reads')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'chat_reads' }, () => {
      if (activeChat) loadReads(activeChat.id).then(updateTicks);
    })
    .subscribe();

  reqSub = sb.channel('lmlm-req')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'friend_requests', filter: `to_id=eq.${me.id}` }, async p => {
      await refresh();
      const r = requestList.find(x => x.id === p.new.id);
      if (r) addNotif('req', r.from.name, 'يريد إضافتك كصديق', r.id, 'r:' + r.id);
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'contacts', filter: `owner_id=eq.${me.id}` }, () => refresh())
    .subscribe();
}

/* ---------- التثبيت ---------- */
const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
if (isInstalled()) $('btnInstallAuth').hidden = true;

window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; });
window.addEventListener('appinstalled', () => { $('btnInstallAuth').hidden = true; $('installBanner').hidden = true; });
$('installBannerBtn').onclick = installApp;
$('installBannerX').onclick = () => { $('installBanner').hidden = true; localStorage.setItem('bannerOff', '1'); };

async function installApp() {
  $('menu').hidden = true;
  if (isInstalled()) { toast('التطبيق مثبّت بالفعل.'); return; }
  if (deferredPrompt) {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    return;
  }
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
  toast(ios
    ? 'اضغط زر المشاركة في المتصفح، ثم اختر "إضافة إلى الشاشة الرئيسية".'
    : 'من قائمة المتصفح (⋮) اختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".');
}
$('btnInstallAuth').onclick = installApp;

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

sb.auth.onAuthStateChange(event => {
  if (event === 'SIGNED_OUT') showAuth();
  if (event === 'PASSWORD_RECOVERY') $('newPassModal').hidden = false;
});

function fitViewport() {
  const h = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
  document.documentElement.style.setProperty('--vh', h + 'px');
}
fitViewport();
window.addEventListener('resize', fitViewport);
if (window.visualViewport) window.visualViewport.addEventListener('resize', fitViewport);
window.addEventListener('orientationchange', () => setTimeout(fitViewport, 300));
/* ---------- تحديد عدة رسائل ---------- */
let selMode = false;
const selected = new Set();
function enterSel(id) {
  selMode = true;
  selected.clear();
  if (id) selected.add(id);
  document.querySelector('.chead').hidden = true;
  $('selBar').hidden = false;
  refreshSel();
}
function exitSel() {
  selMode = false;
  selected.clear();
  document.querySelector('.chead').hidden = false;
  $('selBar').hidden = true;
  document.querySelectorAll('#msgs .m.picked').forEach(el => el.classList.remove('picked'));
}
function refreshSel() {
  document.querySelectorAll('#msgs .m').forEach(el => el.classList.toggle('picked', selected.has(el.dataset.id)));
  $('selCount').textContent = selected.size;
}
function toggleSel(id) {
  if (selected.has(id)) selected.delete(id); else selected.add(id);
  if (!selected.size) { exitSel(); return; }
  refreshSel();
}
$('selCancel').onclick = exitSel;
$('shSelect').onclick = () => {
  const id = sheetId;
  $('sheet').hidden = true;
  if (id) enterSel(id);
};
$('selDel').onclick = async () => {
  const ids = [...selected];
  const mine = ids.filter(id => msgById.get(id)?.sender_id === me.id);
  if (!mine.length) { toast('يمكنك حذف رسائلك فقط'); return; }
  if (!(await ask(`حذف ${mine.length} رسالة للجميع؟`))) return;
  const { error } = await sb.from('messages').delete().in('id', mine);
  if (error) { toast('تعذّر الحذف: ' + errText(error)); return; }
  mine.forEach(id => { document.querySelector(`#msgs .m[data-id="${id}"]`)?.remove(); msgById.delete(id); });
  exitSel();
  toast(mine.length < ids.length ? 'حُذفت رسائلك فقط' : 'تم الحذف');
};
$('selFwd').onclick = () => {
  const list = [...selected].map(id => msgById.get(id)).filter(Boolean);
  if (list.length) openForward(list);
};

/* ---------- مشغّل الرسائل الصوتية ---------- */
const vAudio = new Map();
const fmtSec = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function vpMarkup(m) {
  const seed = [...String(m.id)].reduce((a, c) => a + c.charCodeAt(0), 0);
  const bars = Array.from({ length: 28 }, (_, i) => `<i style="height:${6 + ((seed * (i + 3)) % 17)}px"></i>`).join('');
  return `<div class="vp" data-src="${esc(m.media_url)}"><button type="button" class="vpb">${I.play}</button><div class="vbars">${bars}</div><span class="vtime">0:00</span><button type="button" class="vspd">1x</button></div>`;
}
const VP_RATES = [1, 1.5, 2];
function vpSpeed(root) {
  const src = root.dataset.src;
  if (!vAudio.has(src)) { const a = new Audio(src); a.preload = 'metadata'; vAudio.set(src, a); }
  const a = vAudio.get(src);
  a._rate = VP_RATES[(VP_RATES.indexOf(a._rate || 1) + 1) % VP_RATES.length];
  a.playbackRate = a._rate;
  root.querySelector('.vspd').textContent = a._rate + 'x';
}
function vpPaint(root, ratio) {
  const bars = root.querySelectorAll('.vbars i');
  bars.forEach((b, i) => b.classList.toggle('on', i / bars.length < ratio));
}
function vpToggle(root) {
  if (!root) return;
  const src = root.dataset.src;
  if (!vAudio.has(src)) { const a = new Audio(src); a.preload = 'metadata'; vAudio.set(src, a); }
  const a = vAudio.get(src);
  a.playbackRate = a._rate || 1;
  const btn = root.querySelector('.vpb');
  const time = root.querySelector('.vtime');
  if (!a.paused) { a.pause(); btn.innerHTML = I.play; return; }
  vAudio.forEach((o, k) => { if (k !== src && !o.paused) o.pause(); });
  a.ontimeupdate = () => {
    vpPaint(root, a.duration ? a.currentTime / a.duration : 0);
    time.textContent = fmtSec(a.currentTime);
  };
  a.onloadedmetadata = () => { if (!a.currentTime) time.textContent = fmtSec(a.duration); };
  a.onended = () => { btn.innerHTML = I.play; vpPaint(root, 0); time.textContent = fmtSec(a.duration); };
  a.play().then(() => { btn.innerHTML = I.pause; }).catch(() => toast('تعذّر تشغيل الرسالة الصوتية'));
}

/* ---------- دعوة الصديق ومشاركة التطبيق ---------- */
async function shareApp() {
  const url = 'https://almsharbash.github.io/Lmlm/';
  const text = `انضم إليّ في LMLM، تطبيق مراسلة وأمان للعائلة والأصدقاء.\nرقمي في التطبيق: ${me.code}\n${url}`;
  if (navigator.share) {
    try { await navigator.share({ title: 'LMLM', text, url }); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(text); toast('تم نسخ رابط الدعوة، أرسله لصديقك'); }
  catch { toast(url); }
}

/* ---------- آخر ظهور ---------- */
const APP_VERSION = '20261220p';
function presenceText(info) {
  if (!info || !info.last_seen) return 'اضغط لعرض المعلومات';
  const t = Date.parse(info.last_seen);
  if (Date.now() - t < 120000) return 'متصل الآن';
  const same = new Date(t).toDateString() === new Date().toDateString();
  return 'آخر ظهور ' + (same ? 'اليوم ' : dayLabel(info.last_seen) + ' ') + timeOf(info.last_seen);
}
function updatePresence() {
  if (!activeChat || activeChat.isGroup) return;
  if (typingUntil[activeChat.id] && typingUntil[activeChat.id].until > Date.now()) return;
  const c = chatList.find(x => x.id === activeChat.id);
  if (c) $('cSub').textContent = presenceText(c.info);
}
async function touchPresence() {
  if (!me) return;
  await sb.from('profiles').update({ last_seen: new Date().toISOString() }).eq('id', me.id);
}

/* ---------- تحديث التطبيق ---------- */
async function checkVersion(manual) {
  try {
    const r = await fetch('version.json?ts=' + Date.now(), { cache: 'no-store' });
    const j = await r.json();
    if (j && j.v && j.v !== APP_VERSION) $('updBanner').hidden = false;
    else if (manual) toast('أنت تستخدم أحدث إصدار (' + APP_VERSION + ')');
  } catch {
    if (manual) toast('تعذّر التحقق، تحقق من اتصال الإنترنت');
  }
}
$('updBtn').onclick = () => { location.href = location.pathname + '?update=' + Date.now(); };
if (location.search.includes('update=')) history.replaceState(null, '', location.pathname);

/* ---------- مهام الخلفية ---------- */
let jobsStarted = false;
function startJobs() {
  if (jobsStarted) return;
  jobsStarted = true;
  touchPresence();
  checkVersion();
  setInterval(touchPresence, 60000);
  setInterval(() => { if (!document.hidden) loadChats().then(() => { renderList(); updatePresence(); }); }, 60000);
  setInterval(checkVersion, 600000);
  setInterval(flushOutbox, 20000);
  setInterval(checkReminders, 60000);
  checkReminders();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) hiddenAt = Date.now();
    else if (pinSet() && Date.now() - hiddenAt > 60000) lockApp();
    if (!document.hidden) {
      touchPresence();
      checkVersion();
      loadChats().then(() => { renderList(); updatePresence(); });
    }
  });
}

/* ---------- خلفية المحادثة ---------- */
const wallKey = id => 'wall:' + me.id + ':' + id;
function applyWall(id) {
  const w = id ? localStorage.getItem(wallKey(id)) : null;
  $('msgs').style.backgroundImage = w ? `url("${w}")` : '';
}
function blobToDataUrl(blob) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(fr.result);
    fr.onerror = rej;
    fr.readAsDataURL(blob);
  });
}
$('csWall').onclick = () => { $('chatSheet').hidden = true; $('wallInput').click(); };
$('csTtl').onclick = () => { $('chatSheet').hidden = true; $('ttlNow').textContent = TTL_NAME[activeChat?.ttl || 0] || 'إيقاف'; $('ttlModal').hidden = false; };
$('csWallReset').onclick = () => {
  $('chatSheet').hidden = true;
  if (!activeChat) return;
  localStorage.removeItem(wallKey(activeChat.id));
  applyWall(activeChat.id);
  toast('تمت إعادة الخلفية الافتراضية');
};
$('wallInput').onchange = async e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f || !activeChat) return;
  try {
    const blob = (await shrink(f, 900)) || f;
    const url = await blobToDataUrl(blob);
    localStorage.setItem(wallKey(activeChat.id), url);
    applyWall(activeChat.id);
    toast('تم تعيين خلفية المحادثة');
  } catch {
    toast('تعذّر حفظ الخلفية، جرّب صورة أصغر');
  }
};

/* ---------- إضافة إلى جهات الاتصال ---------- */
async function addContactReq(uid) {
  if (!uid || !once('addct:' + uid, 3000)) return;
  const { error } = await sb.from('friend_requests').insert({ from_id: me.id, to_id: uid });
  if (error) { toast('تعذّر إرسال الطلب: ' + errText(error)); return; }
  pushTo({ type: 'req', to_id: uid });
  $('infoModal').hidden = true;
  toast('تم إرسال طلب الإضافة إلى جهات الاتصال');
}

/* ---------- التعديل والمميزة والبحث والقفل ---------- */
let editId = null, lastTap = { id: null, t: 0 }, hiddenAt = 0;
let msgHits = [], msgQ = '', msgTimer = null;

$('shEdit').onclick = () => {
  const m = msgById.get(sheetId);
  $('sheet').hidden = true;
  if (!m) return;
  editId = m.id;
  replyTo = null;
  $('rbName').textContent = 'تعديل الرسالة';
  $('rbText').textContent = m.body || '';
  $('replyBar').hidden = false;
  $('msgInput').value = m.body || '';
  updateSendBtn();
  $('msgInput').focus();
};

const starKey = () => 'stars:' + me.id;
const starsList = () => { try { return JSON.parse(localStorage.getItem(starKey()) || '[]'); } catch { return []; } };
const isStarred = id => starsList().some(x => x.id === id);
function toggleStar(m) {
  let a = starsList();
  if (a.some(x => x.id === m.id)) a = a.filter(x => x.id !== m.id);
  else a.unshift({ id: m.id, chat_id: m.chat_id, body: m.body || '', kind: m.kind, created_at: m.created_at });
  localStorage.setItem(starKey(), JSON.stringify(a.slice(0, 200)));
}
$('shStar').onclick = () => {
  const m = msgById.get(sheetId);
  $('sheet').hidden = true;
  if (!m) return;
  toggleStar(m);
  toast(isStarred(m.id) ? 'أُضيفت إلى المميزة' : 'أُزيلت من المميزة');
};

function runMsgSearch() {
  clearTimeout(msgTimer);
  const q = $('search').value.trim();
  if (q.length < 2) { msgHits = []; msgQ = ''; if (tab === 'chats') renderList(); return; }
  msgTimer = setTimeout(async () => {
    const ids = chatList.map(c => c.id);
    if (!ids.length) return;
    const safe = q.replace(/[%_,()]/g, '');
    const { data, error } = await sb.from('messages').select('id, chat_id, body, created_at, kind')
      .in('chat_id', ids).ilike('body', '%' + safe + '%')
      .order('created_at', { ascending: false }).limit(30);
    if (error) return;
    msgQ = q;
    msgHits = data || [];
    if (tab === 'chats') renderList();
  }, 350);
}
function hitsHtml() {
  return '<div class="sect">الرسائل</div>' + msgHits.map(h => {
    const c = chatList.find(x => x.id === h.chat_id);
    return `<div class="row" data-open-chat="${h.chat_id}">${avatarHtml(c?.title || '?', c?.photo)}<div class="info"><div class="nm">${esc(c?.title || 'محادثة')}</div><div class="pv">${esc(h.body || '')}</div></div><div class="meta"><span>${dayLabel(h.created_at)}</span></div></div>`;
  }).join('') + '<div class="sect">المحادثات</div>';
}

/* قفل التطبيق برمز */
const pinSet = () => !!localStorage.getItem('pinHash');
async function sha(t) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function lockApp() {
  if (!pinSet()) return;
  $('lockScreen').hidden = false;
  $('lockPin').value = '';
  setTimeout(() => $('lockPin').focus(), 150);
}
$('lockBtn').onclick = async () => {
  const ok = (await sha($('lockPin').value.trim())) === localStorage.getItem('pinHash');
  if (!ok) { toast('الرمز غير صحيح'); $('lockPin').value = ''; return; }
  $('lockScreen').hidden = true;
};
$('lockPin').addEventListener('keydown', e => { if (e.key === 'Enter') $('lockBtn').click(); });
function openPin() {
  if (pinSet()) {
    ask('هل تريد إلغاء قفل التطبيق؟').then(ok => {
      if (!ok) return;
      localStorage.removeItem('pinHash');
      toast('تم إلغاء القفل');
      renderList();
    });
    return;
  }
  $('pinNew').value = '';
  $('pinModal').hidden = false;
}
$('pinCancel').onclick = () => { $('pinModal').hidden = true; };
$('pinSave').onclick = async () => {
  const v = $('pinNew').value.trim();
  if (!/^\d{4,6}$/.test(v)) { toast('الرمز من 4 إلى 6 أرقام'); return; }
  localStorage.setItem('pinHash', await sha(v));
  $('pinModal').hidden = true;
  toast('تم تفعيل قفل التطبيق');
  renderList();
};

/* ---------- الحالة (Status) ---------- */
let statusGroups = [];
const seenKey = () => 'stseen:' + me.id;
const statusSeen = () => { try { return JSON.parse(localStorage.getItem(seenKey()) || '[]'); } catch { return []; } };
function markSeen(id) {
  const a = statusSeen();
  if (!a.includes(id)) a.push(id);
  localStorage.setItem(seenKey(), JSON.stringify(a.slice(-500)));
}
async function loadStatuses() {
  const { data, error } = await sb.from('statuses')
    .select('id, user_id, kind, body, media_url, bg, created_at, author:profiles!user_id(id, name, photo)')
    .gt('expires_at', new Date().toISOString())
    .order('created_at', { ascending: true });
  if (error) return;
  const map = new Map();
  (data || []).forEach(s => {
    if (s.user_id !== me.id && blockedIds.has(s.user_id)) return;
    if (!map.has(s.user_id)) map.set(s.user_id, { uid: s.user_id, name: s.author?.name || '', photo: s.author?.photo || null, items: [] });
    map.get(s.user_id).items.push(s);
  });
  const ownG = map.get(me.id);
  if (ownG && ownG.items.length) {
    const { data: vs } = await sb.from('status_views').select('status_id').in('status_id', ownG.items.map(i => i.id));
    const cnt = {};
    (vs || []).forEach(v => { cnt[v.status_id] = (cnt[v.status_id] || 0) + 1; });
    ownG.items.forEach(i => { i.views = cnt[i.id] || 0; });
  }
  statusGroups = [...map.values()].sort((a, b) => (a.uid === me.id ? -1 : b.uid === me.id ? 1 : 0));
}
function statusRowHtml() {
  const mine = statusGroups.find(g => g.uid === me.id);
  const postRow = `<div class="row" data-st-post="1">${avatarHtml(me.name, me.photo)}
    <div class="info"><div class="nm">حالتي</div><div class="pv">${mine ? 'اضغط لإضافة حالة جديدة' : 'اضغط لنشر حالة تبقى 24 ساعة'}</div></div>
    <span class="ic" style="background:#1faa59">${I.plus}</span></div>`;
  const viewMine = mine ? `<div class="row" data-st-view="${me.id}"><span class="ring seen">${avatarHtml(me.name, me.photo)}</span>
    <div class="info"><div class="nm">عرض حالتي</div><div class="pv">${mine.items.length} حالة · ${mine.items.reduce((a, i) => a + (i.views || 0), 0)} مشاهدة</div></div></div>` : '';
  const seen = statusSeen();
  const others = statusGroups.filter(g => g.uid !== me.id).map(g => {
    const unseen = g.items.some(i => !seen.includes(i.id));
    const last = g.items[g.items.length - 1];
    return `<div class="row" data-st-view="${g.uid}"><span class="ring ${unseen ? '' : 'seen'}">${avatarHtml(g.name, g.photo)}</span>
      <div class="info"><div class="nm">${esc(g.name)}</div><div class="pv">${dayLabel(last.created_at)} ${timeOf(last.created_at)}</div></div></div>`;
  }).join('');
  return postRow + viewMine + others + '<div class="sect">جهات الاتصال</div>';
}

/* عرض الحالات */
let svList = [], svIdx = 0, svTimer = null, svName = '';
function openStatusView(uid) {
  const g = statusGroups.find(x => x.uid === uid);
  if (!g || !g.items.length) { toast('لا توجد حالات حالياً'); return; }
  svList = g.items;
  svName = g.uid === me.id ? 'حالتي' : g.name;
  svIdx = 0;
  $('statusView').hidden = false;
  showSv();
}
function showSv() {
  clearTimeout(svTimer);
  const s = svList[svIdx];
  if (!s) { closeSv(); return; }
  markSeen(s.id);
  if (s.user_id !== me.id) recordView(s.id);
  $('svDel').hidden = s.user_id !== me.id;
  $('svViewers').hidden = s.user_id !== me.id;
  $('svName').textContent = svName;
  $('svTime').textContent = dayLabel(s.created_at) + ' ' + timeOf(s.created_at);
  if (s.kind === 'image' && s.media_url) {
    $('svImg').src = s.media_url;
    $('svImg').hidden = false;
    $('svText').hidden = !s.body;
    $('svText').textContent = s.body || '';
    $('svText').style.background = 'rgba(0,0,0,.35)';
    $('statusView').style.background = '#000';
  } else {
    $('svImg').hidden = true;
    $('svText').hidden = false;
    $('svText').textContent = s.body || '';
    $('svText').style.background = '';
    $('statusView').style.background = s.bg || '#0a2a66';
  }
  const bar = $('svBar');
  bar.style.transition = 'none';
  bar.style.width = '0';
  void bar.offsetWidth;
  bar.style.transition = 'width 5s linear';
  bar.style.width = '100%';
  svTimer = setTimeout(svNext, 5000);
}
function svNext() { svIdx++; showSv(); }
function svPrev() { svIdx = Math.max(0, svIdx - 1); showSv(); }
function closeSv() {
  clearTimeout(svTimer);
  $('statusView').hidden = true;
  $('svImg').src = '';
  renderList();
}
$('svZone').onclick = e => { if (e.clientX < window.innerWidth / 2) svNext(); else svPrev(); };
$('svClose').onclick = closeSv;
function recordView(id) {
  sb.from('status_views').upsert({ status_id: id, viewer_id: me.id }, { onConflict: 'status_id,viewer_id', ignoreDuplicates: true }).then(() => {});
}
$('svViewers').onclick = async () => {
  const s = svList[svIdx];
  if (!s) return;
  clearTimeout(svTimer);
  const { data } = await sb.from('status_views').select('viewed_at, viewer:profiles!viewer_id(name, photo)')
    .eq('status_id', s.id).order('viewed_at', { ascending: false });
  $('viewersList').innerHTML = (data || []).map(v => `<div class="grow2">${avatarHtml(v.viewer?.name || '', v.viewer?.photo, 'small')}<span style="flex:1">${esc(v.viewer?.name || '')}</span><small style="color:var(--mut)">${timeOf(v.viewed_at)}</small></div>`).join('')
    || emptyHtml(I.eye, 'لا توجد مشاهدات بعد', '');
  $('viewersModal').hidden = false;
};
$('viewersClose').onclick = () => { $('viewersModal').hidden = true; showSv(); };
$('svDel').onclick = async () => {
  const s = svList[svIdx];
  if (!s || s.user_id !== me.id) return;
  if (!(await ask('حذف هذه الحالة نهائياً؟'))) return;
  clearTimeout(svTimer);
  const { error } = await sb.from('statuses').delete().eq('id', s.id);
  if (error) { toast('تعذّر الحذف: ' + errText(error)); showSv(); return; }
  svList.splice(svIdx, 1);
  await loadStatuses();
  if (!svList.length) { toast('تم حذف الحالة'); closeSv(); return; }
  if (svIdx >= svList.length) svIdx = svList.length - 1;
  showSv();
};

/* نشر الحالة */
const ST_COLORS = ['#0a2a66', '#1faa59', '#7c5cd6', '#e0453a', '#f08c1a', '#0a7f5f', '#334155', '#be185d'];
let stBg = ST_COLORS[0];
function openStatusPost() {
  stBg = ST_COLORS[0];
  $('stText').value = '';
  $('stText').style.background = stBg;
  $('stColors').innerHTML = ST_COLORS.map(c => `<button type="button" data-col="${c}" style="width:32px;height:32px;border-radius:50%;background:${c};border:${c === stBg ? '3px solid #111' : '2px solid #fff'}"></button>`).join('');
  $('statusModal').hidden = false;
}
$('stColors').onclick = e => {
  const b = e.target.closest('[data-col]');
  if (!b) return;
  stBg = b.dataset.col;
  $('stText').style.background = stBg;
  [...$('stColors').children].forEach(x => { x.style.border = x.dataset.col === stBg ? '3px solid #111' : '2px solid #fff'; });
};
$('stCancel').onclick = () => { $('statusModal').hidden = true; };
$('stPost').onclick = async () => {
  const body = $('stText').value.trim();
  if (!body) { toast('اكتب نص الحالة أولاً'); return; }
  if (!once('st-post', 2000)) return;
  const { error } = await sb.from('statuses').insert({ user_id: me.id, kind: 'text', body: body.slice(0, 500), bg: stBg });
  if (error) { toast('تعذّر النشر: ' + errText(error)); return; }
  $('statusModal').hidden = true;
  toast('تم نشر حالتك');
  await loadStatuses();
  renderList();
};
$('stPhoto').onclick = () => $('stInput').click();
$('stInput').onchange = async e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f || !once('st-img', 2000)) return;
  try {
    const blob = (await shrink(f, 1080)) || f;
    const path = `${me.id}/status-${Date.now()}.jpg`;
    const { error: ue } = await sb.storage.from('media').upload(path, blob, { contentType: blob.type || 'image/jpeg' });
    if (ue) { toast('تعذّر رفع الصورة: ' + errText(ue)); return; }
    const url = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
    const caption = $('stText').value.trim().slice(0, 500) || null;
    const { error } = await sb.from('statuses').insert({ user_id: me.id, kind: 'image', media_url: url, body: caption, bg: stBg });
    if (error) { toast('تعذّر النشر: ' + errText(error)); return; }
    $('statusModal').hidden = true;
    toast('تم نشر حالتك');
    await loadStatuses();
    renderList();
  } catch {
    toast('تعذّر تجهيز الصورة');
  }
};

/* ---------- تفاصيل المكالمة ---------- */
let cdCur = null;
function openCallDetail(id) {
  const c = callLog.find(x => x.id === id);
  if (!c) return;
  cdCur = c;
  const out = c.caller_id === me.id;
  const other = out ? c.callee : c.caller;
  const status = c.status === 'declined' ? 'مرفوضة' : c.status === 'missed' ? 'فائتة' : (c.duration_sec ? 'منتهية' : 'بدون رد');
  $('infoBody').innerHTML = `
    ${avatarHtml(other?.name || '?', other?.photo, 'big')}
    <b style="font-size:19px">${esc(other?.name || 'مستخدم')}</b>
    <div class="info-line">${c.kind === 'video' ? 'مكالمة فيديو' : 'مكالمة صوتية'} · ${out ? 'صادرة' : 'واردة'}</div>
    <div class="info-line">${status}${c.duration_sec ? ' · المدة ' + fmtDur(c.duration_sec * 1000) : ''}</div>
    <div class="info-line">${dayLabel(c.created_at)} ${timeOf(c.created_at)}</div>
    <button class="btn" id="cdCall" style="margin-top:10px">اتصال</button>
    <button class="btn ghost" id="cdDel" style="margin-top:6px">حذف من سجلي</button>
    <button class="btn ghost" id="cdAll" style="color:#d93025;margin-top:6px">حذف للجميع</button>`;
  $('infoModal').hidden = false;
}

/* ---------- حذف المكالمات من القاعدة ---------- */
async function hideCallForMe(id) {
  const { error } = await sb.from('call_hides').upsert({ user_id: me.id, call_id: id }, { onConflict: 'user_id,call_id', ignoreDuplicates: true });
  if (error) { toast('تعذّر الحذف: ' + errText(error)); return; }
  callLog = callLog.filter(c => c.id !== id);
  cdCur = null;
  $('infoModal').hidden = true;
  renderList();
  toast('حُذفت من سجلّك');
}
async function deleteCallAll(id) {
  if (!(await ask('حذف هذه المكالمة من سجل الطرفين؟'))) return;
  const { error } = await sb.from('calls').delete().eq('id', id);
  if (error) { toast('تعذّر الحذف: ' + errText(error)); return; }
  callLog = callLog.filter(c => c.id !== id);
  cdCur = null;
  $('infoModal').hidden = true;
  renderList();
  toast('حُذفت المكالمة من الطرفين');
}

/* ---------- الوضع دون اتصال ---------- */
const OFF = { db: null, flushing: false };
const isNetErr = e => !navigator.onLine || /fetch|network|failed|load failed/i.test(String(e?.message || e));
function cacheSet(k, v) { try { localStorage.setItem('c:' + k, JSON.stringify(v)); } catch {} }
function cacheGet(k) { try { return JSON.parse(localStorage.getItem('c:' + k) || 'null'); } catch { return null; } }
function useCachedChats() {
  const c = cacheGet('chats:' + me.id);
  if (c && !chatList.length) chatList = c;
  updateUnreadDot();
}
function idb() {
  return new Promise((res, rej) => {
    if (OFF.db) return res(OFF.db);
    const r = indexedDB.open('lmlm-outbox', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('q', { keyPath: 'id' });
    r.onsuccess = () => { OFF.db = r.result; res(OFF.db); };
    r.onerror = () => rej(r.error);
  });
}
async function qPut(item) {
  const db = await idb();
  return new Promise((res, rej) => {
    const tx = db.transaction('q', 'readwrite');
    tx.objectStore('q').put(item);
    tx.oncomplete = () => res();
    tx.onerror = () => rej(tx.error);
  });
}
async function qAll() {
  const db = await idb();
  return new Promise((res, rej) => {
    const r = db.transaction('q').objectStore('q').getAll();
    r.onsuccess = () => res(r.result || []);
    r.onerror = () => rej(r.error);
  });
}
async function qDel(id) {
  const db = await idb();
  return new Promise((res, rej) => {
    const tx = db.transaction('q', 'readwrite');
    tx.objectStore('q').delete(id);
    tx.oncomplete = () => res();
    tx.onerror = () => rej(tx.error);
  });
}
function addPendingBubble(it) {
  if (!activeChat || activeChat.id !== it.chat_id) return;
  if (document.querySelector(`#msgs .m[data-tmp="${it.id}"]`)) return;
  const div = document.createElement('div');
  div.className = 'm me pending';
  div.dataset.tmp = it.id;
  let content;
  if (it.kind === 'text') content = `<span class="mtxt">${esc(it.body)}</span>`;
  else if (it.kind === 'image') content = `<img class="mimg" src="${URL.createObjectURL(it.blob)}" alt="">`;
  else content = '<div>🎙 رسالة صوتية</div>';
  div.innerHTML = `${content}<small>${timeOf(it.created)} <span class="clock">${I.clock}</span></small>`;
  $('msgs').appendChild(div);
  scrollDown();
}
async function showPending(chatId) {
  document.querySelectorAll('#msgs .m.pending').forEach(el => el.remove());
  if (!me) return;
  const items = (await qAll()).filter(x => x.uid === me.id && x.chat_id === chatId).sort((a, b) => a.created - b.created);
  items.forEach(addPendingBubble);
}
async function enqueue(item) {
  item.uid = me.id;
  item.id = 'q' + Date.now() + Math.random().toString(36).slice(2, 7);
  item.created = Date.now();
  await qPut(item);
  addPendingBubble(item);
  updateOfflineBar();
  toast('ستُرسل عند عودة الاتصال');
}
async function sendQueued(it) {
  try {
    let row;
    if (it.kind === 'text') {
      const { data, error } = await sb.from('messages').insert({ chat_id: it.chat_id, sender_id: me.id, kind: 'text', body: it.body, reply_to: it.reply_to || null }).select().single();
      if (error) { if (isNetErr(error)) return false; await qDel(it.id); return true; }
      row = data;
    } else {
      const ext = it.kind === 'voice' ? (it.type.includes('mp4') ? 'm4a' : 'webm') : 'jpg';
      const path = `${me.id}/${it.kind === 'voice' ? 'voice' : 'img'}-${it.created}.${ext}`;
      const { error: ue } = await sb.storage.from('media').upload(path, it.blob, { contentType: it.type.split(';')[0] });
      if (ue) { if (isNetErr(ue)) return false; await qDel(it.id); return true; }
      const url = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
      const { data, error } = await sb.from('messages').insert(Object.assign({ chat_id: it.chat_id, sender_id: me.id, kind: it.kind, media_url: it.once ? null : url, body: it.once ? path : null }, it.once ? { view_once: true } : {})).select().single();
      if (error) { if (isNetErr(error)) return false; await qDel(it.id); return true; }
      row = data;
    }
    await qDel(it.id);
    document.querySelector(`#msgs .m[data-tmp="${it.id}"]`)?.remove();
    if (activeChat && activeChat.id === it.chat_id) { appendMsg(row); scrollDown(); updateTicks(); }
    return true;
  } catch {
    return false;
  }
}
async function flushOutbox() {
  if (OFF.flushing || !me) return;
  OFF.flushing = true;
  try {
    const items = (await qAll()).filter(x => x.uid === me.id).sort((a, b) => a.created - b.created);
    for (const it of items) {
      const ok = await sendQueued(it);
      if (!ok) break;
    }
  } catch {}
  OFF.flushing = false;
  updateOfflineBar();
}
function updateOfflineBar() { $('offBar').hidden = navigator.onLine; }
window.addEventListener('online', () => {
  updateOfflineBar();
  flushOutbox().then(() => { loadChats().then(renderList); });
});
window.addEventListener('offline', updateOfflineBar);
updateOfflineBar();

/* ---------- الموقع الحقيقي ---------- */
function locMarkup(body) {
  const [lat, lng] = String(body).split(',').map(x => x.trim());
  const q = `${lat},${lng}`;
  return `<div class="locbox"><iframe src="https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&hl=ar&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>` +
    `<a class="locopen" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}" target="_blank" rel="noopener">فتح في خرائط Google</a></div>`;
}
$('attLoc').onclick = () => { $('attachSheet').hidden = true; shareLocation(); };
function shareLocation() {
  if (!activeChat) return;
  if (!navigator.geolocation) { toast('تحديد الموقع غير متاح على هذا الجهاز'); return; }
  toast('جارٍ تحديد موقعك...');
  navigator.geolocation.getCurrentPosition(async pos => {
    const body = `${pos.coords.latitude.toFixed(6)},${pos.coords.longitude.toFixed(6)}`;
    const { data, error } = await sb.from('messages').insert({ chat_id: activeChat.id, sender_id: me.id, kind: 'location', body, expires_at: ttlExp() }).select().single();
    if (error) { toast(isNetErr(error) ? 'مشاركة الموقع تحتاج اتصالاً بالإنترنت' : 'تعذّر الإرسال: ' + errText(error)); return; }
    appendMsg(data);
    scrollDown();
    updateTicks();
    await loadChats();
    renderList();
    pushTo({ type: 'msg', chat_id: activeChat.id, title: me.name, body: '📍 موقع' });
  }, err => {
    toast(err.code === 1 ? 'اسمح للتطبيق بالوصول إلى الموقع من إعدادات الهاتف' : 'تعذّر تحديد الموقع، جرّب في مكان مفتوح');
  }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
}

/* ---------- النسخ الاحتياطي ---------- */
async function fetchAllMessages(ids) {
  const out = [];
  const page = 1000;
  for (let from = 0; ; from += page) {
    const { data, error } = await sb.from('messages')
      .select('chat_id, sender_id, kind, body, media_url, created_at')
      .in('chat_id', ids).order('created_at', { ascending: true })
      .range(from, from + page - 1);
    if (error) throw error;
    out.push(...(data || []));
    if (!data || data.length < page) break;
  }
  return out;
}
function backupLine(m) {
  if (m.kind === 'voice') return `[رسالة صوتية] ${m.media_url || ''}`;
  if (m.kind === 'image') return `[صورة] ${m.media_url || ''}`;
  if (m.kind === 'location') return `[موقع] https://www.google.com/maps/search/?api=1&query=${m.body}`;
  return m.body || '';
}
async function buildBackupData() {
  const ids = chatList.map(c => c.id);
  if (!ids.length) throw new Error('لا توجد محادثات لنسخها');
  const { data: mem } = await sb.from('chat_members').select('chat_id, user:profiles!user_id(id, name)').in('chat_id', ids);
  const names = {};
  (mem || []).forEach(x => { if (x.user) names[x.user.id] = x.user.name; });
  const msgs = await fetchAllMessages(ids);
  const byChat = {};
  msgs.forEach(m => { (byChat[m.chat_id] = byChat[m.chat_id] || []).push(m); });
  return { names, byChat };
}
const senderName = (m, names) => (m.sender_id === me.id ? 'أنا' : (names[m.sender_id] || 'عضو'));
function backupText({ names, byChat }) {
  const out = [`نسخة احتياطية من LMLM - ${new Date().toLocaleString('ar')}`, ''];
  chatList.forEach(c => {
    const list = byChat[c.id] || [];
    out.push('==================================================', `${c.title} (${list.length} رسالة)`, '==================================================');
    list.forEach(m => out.push(`[${new Date(m.created_at).toLocaleString('ar')}] ${senderName(m, names)}: ${backupLine(m)}`));
    out.push('');
  });
  return out.join('\n');
}
function backupJson({ names, byChat }) {
  return {
    app: 'LMLM',
    exported_at: new Date().toISOString(),
    owner: { id: me.id, name: me.name, code: me.code },
    chats: chatList.map(c => ({
      id: c.id,
      title: c.title,
      kind: c.isGroup ? 'group' : 'direct',
      messages: (byChat[c.id] || []).map(m => ({ time: m.created_at, from: senderName(m, names), kind: m.kind, body: m.body, media_url: m.media_url })),
    })),
  };
}
async function saveFile(name, type, content) {
  const file = new File([content], name, { type });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: name }); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
async function runBackup(kind) {
  if (!once('backup', 5000)) return;
  $('backupModal').hidden = true;
  toast('جارٍ تجهيز النسخة الاحتياطية...');
  try {
    const data = await buildBackupData();
    const stamp = new Date().toISOString().slice(0, 10);
    if (kind === 'txt') await saveFile(`LMLM-backup-${stamp}.txt`, 'text/plain;charset=utf-8', backupText(data));
    else await saveFile(`LMLM-backup-${stamp}.json`, 'application/json', JSON.stringify(backupJson(data), null, 2));
    toast('تم تجهيز النسخة الاحتياطية');
  } catch (e) {
    toast('تعذّر إنشاء النسخة: ' + errText(e));
  }
}
$('bkTxt').onclick = () => runBackup('txt');
$('bkJson').onclick = () => runBackup('json');
$('bkClose').onclick = () => { $('backupModal').hidden = true; };

/* ---------- استيراد النسخة الاحتياطية (للقراءة) ---------- */
let archData = null;
function archDb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open('lmlm-archive', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('a');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function archPut(v) {
  const db = await archDb();
  return new Promise((res, rej) => {
    const tx = db.transaction('a', 'readwrite');
    tx.objectStore('a').put(v, 'backup:' + me.id);
    tx.oncomplete = () => { db.close(); res(); };
    tx.onerror = () => rej(tx.error);
  });
}
async function archGet() {
  const db = await archDb();
  return new Promise((res, rej) => {
    const r = db.transaction('a').objectStore('a').get('backup:' + me.id);
    r.onsuccess = () => { db.close(); res(r.result || null); };
    r.onerror = () => rej(r.error);
  });
}
async function loadArchive() {
  try { archData = await archGet(); } catch { archData = null; }
}
async function deleteArchive() {
  if (!(await ask('حذف النسخة المستوردة من هذا الجهاز؟'))) return;
  await archPut(null);
  archData = null;
  renderList();
  toast('تم حذف النسخة المستوردة');
}
function archBubble(m) {
  const mine = m.from === 'أنا' || m.from === archData?.owner?.name;
  let content;
  if (m.kind === 'image' && m.media_url) content = `<img class="mimg" src="${esc(m.media_url)}" alt="" loading="lazy">`;
  else if (m.kind === 'voice' && m.media_url) content = `<audio controls preload="none" src="${esc(m.media_url)}"></audio>`;
  else if (m.kind === 'location' && m.body) content = locMarkup(m.body);
  else content = `<span class="mtxt">${esc(m.body || '')}</span>`;
  return `<div class="m ${mine ? 'me' : 'them'}"><div class="sname">${esc(m.from || '')}</div>${content}<small>${esc(new Date(m.time).toLocaleString('ar'))}</small></div>`;
}
function openArchChat(i) {
  const c = archData?.chats?.[i];
  if (!c) return;
  $('archTitle').textContent = c.title || 'محادثة';
  $('archMsgs').innerHTML = (c.messages || []).map(archBubble).join('') || emptyHtml(I.chat, 'لا توجد رسائل', '');
  $('archView').hidden = false;
  $('archMsgs').scrollTop = $('archMsgs').scrollHeight;
}
$('archBack').onclick = () => { $('archView').hidden = true; };
$('archInput').onchange = async e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (data.app !== 'LMLM' || !Array.isArray(data.chats)) throw new Error('ملف غير صالح');
    await archPut(data);
    archData = data;
    toast('تم استيراد ' + data.chats.length + ' محادثة');
    tab = 'archive';
    renderList();
  } catch (err) {
    toast('تعذّر استيراد الملف: ' + (err.message || 'ملف غير صالح'));
  }
};

/* ---------- الرسائل المؤقتة ---------- */
const TTL_NAME = { 0: 'إيقاف', 3600: 'ساعة واحدة', 86400: '24 ساعة', 604800: 'أسبوع' };
function ttlExp() {
  const t = activeChat?.ttl || 0;
  return t ? new Date(Date.now() + t * 1000).toISOString() : null;
}
async function loadChatTtl(id) {
  const { data } = await sb.from('chat_settings').select('ttl_seconds').eq('chat_id', id).maybeSingle();
  if (activeChat && activeChat.id === id) activeChat.ttl = data?.ttl_seconds || 0;
}
$('ttlList').onclick = async e => {
  const b = e.target.closest('[data-ttl]');
  if (!b || !activeChat) return;
  const v = Number(b.dataset.ttl);
  const { error } = await sb.from('chat_settings').upsert({ chat_id: activeChat.id, ttl_seconds: v, updated_by: me.id }, { onConflict: 'chat_id' });
  if (error) { toast('تعذّر الحفظ: ' + errText(error)); return; }
  activeChat.ttl = v;
  $('ttlModal').hidden = true;
  toast(v ? 'الرسائل الجديدة تختفي بعد ' + TTL_NAME[v] : 'تم إيقاف الرسائل المؤقتة');
};
$('ttlClose').onclick = () => { $('ttlModal').hidden = true; };

/* ---------- التذكيرات ---------- */
function remMarkup(body) {
  let d = {};
  try { d = JSON.parse(body); } catch {}
  return `<div class="rem"><b>⏰ ${esc(d.title || 'تذكير')}</b><small>${esc(d.at ? new Date(d.at).toLocaleString('ar') : '')}</small></div>`;
}
$('attRem').onclick = () => { $('attachSheet').hidden = true; $('remTitle').value = ''; $('remAt').value = ''; $('remModal').hidden = false; };
$('remCancel').onclick = () => { $('remModal').hidden = true; };
$('remSave').onclick = async () => {
  const title = $('remTitle').value.trim().slice(0, 80);
  const at = $('remAt').value;
  if (!title || !at || !activeChat) { toast('اكتب العنوان والموعد'); return; }
  const when = new Date(at);
  if (isNaN(when) || when < new Date(Date.now() - 60000)) { toast('اختر موعداً في المستقبل'); return; }
  const body = JSON.stringify({ title, at: when.toISOString() });
  const { data, error } = await sb.from('messages').insert({ chat_id: activeChat.id, sender_id: me.id, kind: 'reminder', body, expires_at: ttlExp() }).select().single();
  if (error) { toast('تعذّر الحفظ: ' + errText(error)); return; }
  $('remModal').hidden = true;
  appendMsg(data);
  scrollDown();
  updateTicks();
  await loadChats();
  renderList();
  pushTo({ type: 'msg', chat_id: activeChat.id, title: me.name, body: '⏰ تذكير' });
};
async function checkReminders() {
  if (!me || !chatList.length) return;
  const ids = chatList.map(c => c.id);
  const since = new Date(Date.now() - 7 * 86400000).toISOString();
  const { data } = await sb.from('messages').select('id, chat_id, body, created_at')
    .in('chat_id', ids).eq('kind', 'reminder').gte('created_at', since).limit(200);
  (data || []).forEach(r => {
    let d;
    try { d = JSON.parse(r.body); } catch { return; }
    const at = Date.parse(d.at);
    if (!at || at > Date.now() || at < Date.now() - 86400000) return;
    const key = 'remdone:' + r.id;
    if (cacheGet(key)) return;
    cacheSet(key, 1);
    addNotif('rem', 'تذكير: ' + d.title, 'حان موعد التذكير', r.chat_id, 'rem:' + r.id);
  });
}

/* ---------- تنبيه الدخول من جهاز جديد ---------- */
function deviceName() {
  const u = navigator.userAgent;
  const os = /Android/i.test(u) ? 'أندرويد' : /iPhone|iPad/i.test(u) ? 'آيفون' : /Windows/i.test(u) ? 'ويندوز' : /Mac/i.test(u) ? 'ماك' : 'جهاز';
  const br = /Edg/i.test(u) ? 'Edge' : /Chrome/i.test(u) ? 'Chrome' : /Safari/i.test(u) ? 'Safari' : 'متصفح';
  return os + ' - ' + br;
}
async function checkNewDevice() {
  let did = localStorage.getItem('deviceId');
  if (!did) {
    did = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2));
    localStorage.setItem('deviceId', did);
  }
  const name = deviceName();
  const { data: rows } = await sb.from('login_devices').select('device_id').eq('user_id', me.id);
  const known = (rows || []).some(r => r.device_id === did);
  if (rows && rows.length && !known) addNotif('sec', 'تسجيل دخول من جهاز جديد', 'الجهاز: ' + name + '. إن لم يكن لك فغيّر كلمة المرور.', null, 'sec:' + did);
  await sb.from('login_devices').upsert({ user_id: me.id, device_id: did, device_name: name, last_seen: new Date().toISOString() }, { onConflict: 'user_id,device_id' });
}

/* ---------- رمز الاسترداد ---------- */
const RC_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const normCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
function makeRecoveryCode() {
  const b = crypto.getRandomValues(new Uint8Array(16));
  let s = '';
  for (const x of b) s += RC_CHARS[x % RC_CHARS.length];
  return s.match(/.{4}/g).join('-');
}
function openRecovery() {
  $('recShow').textContent = '';
  $('recCodeModal').hidden = false;
}
$('recMake').onclick = async () => {
  if (!once('recmake', 3000)) return;
  const code = makeRecoveryCode();
  const hash = await sha(normCode(code));
  const { error } = await sb.from('recovery_codes').upsert({ user_id: me.id, code_hash: hash, created_at: new Date().toISOString() }, { onConflict: 'user_id' });
  if (error) { toast('تعذّر إنشاء الرمز: ' + errText(error)); return; }
  $('recShow').textContent = code;
  toast('احفظ الرمز الآن، فلن يُعرض مرة أخرى');
};
$('recClose').onclick = () => { $('recCodeModal').hidden = true; $('recShow').textContent = ''; };
$('recLogin').onclick = () => {
  $('rlEmail').value = $('lEmail').value.trim();
  $('rlCode').value = '';
  $('rlPass').value = '';
  $('recLoginModal').hidden = false;
};
$('rlCancel').onclick = () => { $('recLoginModal').hidden = true; };
$('rlGo').onclick = async () => {
  const email = $('rlEmail').value.trim();
  const code = normCode($('rlCode').value);
  const pass = $('rlPass').value;
  if (!email || code.length < 8) { toast('أدخل البريد ورمز الاسترداد'); return; }
  if (pass.length < 8) { toast('كلمة المرور الجديدة 8 أحرف على الأقل'); return; }
  const { data, error } = await sb.rpc('reset_password_with_code', { p_email: email, p_code: code, p_new: pass });
  if (error) { toast('تعذّر التغيير: ' + errText(error)); return; }
  if (!data) { toast('البريد أو الرمز غير صحيح'); return; }
  $('recLoginModal').hidden = true;
  $('lEmail').value = email;
  $('lPass').value = '';
  toast('تم تغيير كلمة المرور، سجّل الدخول الآن');
};

/* ---------- صورة تُعرض مرة واحدة ---------- */
let onceNext = false;
const onceViewed = new Set();
async function loadOnceViews() {
  onceViewed.clear();
  if (!me) return;
  const { data } = await sb.from('msg_views').select('message_id').eq('viewer_id', me.id);
  (data || []).forEach(v => onceViewed.add(v.message_id));
}
function onceMarkup(m) {
  if (m.sender_id === me.id) return '<div class="once">📷 صورة تُعرض مرة واحدة</div>';
  if (onceViewed.has(m.id)) return '<div class="once">📷 تم فتح الصورة</div>';
  return `<button type="button" class="onceBtn" data-once="${m.id}">📷 صورة تُعرض مرة واحدة · اضغط للعرض</button>`;
}
$('attOnce').onclick = () => { onceNext = true; $('attachSheet').hidden = true; $('imgInput').click(); };
async function openOnce(id) {
  const m = msgById.get(id);
  if (!m || !m.body || onceViewed.has(id)) return;
  toast('جارٍ فتح الصورة...');
  try {
    const { data, error } = await sb.storage.from('media').createSignedUrl(m.body, 120);
    if (error || !data) throw error || new Error('no url');
    const blob = await (await fetch(data.signedUrl)).blob();
    const bmp = await createImageBitmap(blob);
    const cv = $('onceCanvas');
    const scale = Math.min(1, (window.innerWidth * 0.96) / bmp.width, (window.innerHeight * 0.82) / bmp.height);
    cv.width = Math.round(bmp.width * scale);
    cv.height = Math.round(bmp.height * scale);
    cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
    if (bmp.close) bmp.close();
  } catch {
    toast('تعذّر فتح الصورة، تحقق من الإنترنت');
    return;
  }
  onceViewed.add(id);
  sb.from('msg_views').upsert({ message_id: id, viewer_id: me.id }, { onConflict: 'message_id,viewer_id', ignoreDuplicates: true }).then(() => {});
  $('onceView').hidden = false;
  const el = document.querySelector(`#msgs .m[data-id="${id}"]`);
  const b = el && el.querySelector('.onceBtn');
  if (b) b.outerHTML = '<div class="once">📷 تم فتح الصورة</div>';
}
function closeOnce() {
  const cv = $('onceCanvas');
  cv.width = 1;
  cv.height = 1;
  $('onceView').hidden = true;
}
$('onceClose').onclick = closeOnce;
document.addEventListener('visibilitychange', () => { if (document.hidden) closeOnce(); });
$('onceView').addEventListener('contextmenu', e => e.preventDefault());
$('onceView').addEventListener('selectstart', e => e.preventDefault());

/* ---------- الملصقات ---------- */
const STICKERS = ['😀', '😂', '😍', '🥰', '😎', '😭', '😡', '👍', '👏', '🙏', '❤️', '🔥', '🎉', '🌹', '🌙', '⭐', '🤍', '💪', '😴', '🤗', '🥳', '😘', '🌸', '☕'];
$('attSticker').onclick = () => {
  $('attachSheet').hidden = true;
  $('stkGrid').innerHTML = STICKERS.map(s => `<button type="button" data-stk="${s}">${s}</button>`).join('');
  $('stickerModal').hidden = false;
  loadMyStickers();
};
$('stkClose').onclick = () => { $('stickerModal').hidden = true; };
$('stkGrid').onclick = e => {
  const b = e.target.closest('[data-stk]');
  if (b) sendSticker(b.dataset.stk);
};
async function sendSticker(emo) {
  if (!activeChat || !once('stk', 800)) return;
  $('stickerModal').hidden = true;
  const { data, error } = await sb.from('messages').insert({ chat_id: activeChat.id, sender_id: me.id, kind: 'sticker', body: emo, expires_at: ttlExp() }).select().single();
  if (error) { toast(isNetErr(error) ? 'الملصقات تحتاج اتصالاً بالإنترنت' : 'تعذّر إرسال الملصق: ' + errText(error)); return; }
  appendMsg(data);
  scrollDown();
  updateTicks();
  await loadChats();
  renderList();
  pushTo({ type: 'msg', chat_id: activeChat.id, title: me.name, body: '🏷 ملصق' });
}

/* ---------- مكتبة الملصقات الشخصية ---------- */
let stkEditMode = false;
async function loadMyStickers() {
  const { data } = await sb.from('user_stickers').select('id, media_url').eq('user_id', me.id).order('created_at', { ascending: false }).limit(200);
  $('stkMine').innerHTML = (data || []).map(s => `<button type="button" data-mystk="${s.id}" data-url="${esc(s.media_url)}" style="padding:4px;border-radius:12px;background:var(--bg);aspect-ratio:1;position:relative"><img src="${esc(s.media_url)}" alt="" style="width:100%;height:100%;object-fit:contain">${stkEditMode ? '<span style="position:absolute;top:2px;inset-inline-end:2px;background:#d93025;color:#fff;border-radius:50%;width:20px;height:20px;font-size:14px;line-height:20px">×</span>' : ''}</button>`).join('')
    || '<div style="grid-column:1/-1;color:var(--mut);font-size:14px">لا توجد ملصقات شخصية بعد</div>';
}
$('stkMine').onclick = async e => {
  const b = e.target.closest('[data-mystk]');
  if (!b) return;
  if (stkEditMode) {
    if (!(await ask('حذف هذا الملصق من مكتبتك؟'))) return;
    const { error } = await sb.from('user_stickers').delete().eq('id', b.dataset.mystk);
    if (error) { toast('تعذّر الحذف: ' + errText(error)); return; }
    loadMyStickers();
    return;
  }
  sendImageSticker(b.dataset.url);
};
$('stkEdit').onclick = () => {
  stkEditMode = !stkEditMode;
  $('stkEdit').textContent = stkEditMode ? 'تم' : 'تعديل';
  loadMyStickers();
};
async function sendImageSticker(url) {
  if (!activeChat || !once('stk', 800)) return;
  $('stickerModal').hidden = true;
  const { data, error } = await sb.from('messages').insert({ chat_id: activeChat.id, sender_id: me.id, kind: 'sticker', media_url: url, expires_at: ttlExp() }).select().single();
  if (error) { toast(isNetErr(error) ? 'الملصقات تحتاج اتصالاً بالإنترنت' : 'تعذّر إرسال الملصق: ' + errText(error)); return; }
  appendMsg(data);
  scrollDown();
  updateTicks();
  await loadChats();
  renderList();
  pushTo({ type: 'msg', chat_id: activeChat.id, title: me.name, body: '🏷 ملصق' });
}
async function toStickerPng(file) {
  const bmp = await createImageBitmap(file);
  const r = Math.min(1, 512 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * r);
  c.height = Math.round(bmp.height * r);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((res, rej) => c.toBlob(b => (b ? res(b) : rej(new Error('تعذّر التحويل'))), 'image/png'));
}
async function uploadSticker(blob, ext) {
  const path = `${me.id}/stk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.${ext}`;
  const { error: ue } = await sb.storage.from('media').upload(path, blob, { contentType: blob.type || (ext === 'webp' ? 'image/webp' : 'image/png') });
  if (ue) throw ue;
  const url = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
  const { error } = await sb.from('user_stickers').insert({ user_id: me.id, media_url: url });
  if (error) throw error;
}
$('stkAddPhoto').onclick = () => $('stkFile').click();
$('stkFile').onchange = async e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  try {
    toast('جارٍ إضافة الملصق...');
    await uploadSticker(await toStickerPng(f), 'png');
    toast('تمت إضافة الملصق إلى مكتبتك');
    loadMyStickers();
  } catch (err) {
    toast('تعذّر إضافة الملصق: ' + (err.message || 'خطأ غير معروف'));
  }
};
$('stkImport').onclick = () => $('stkZip').click();

/* قراءة ملف ZIP (حزم الملصقات) داخل المتصفح */
async function unzipEntries(buf) {
  const dv = new DataView(buf);
  const u8 = new Uint8Array(buf);
  let eocd = -1;
  for (let i = u8.length - 22; i >= Math.max(0, u8.length - 65557); i--) {
    if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('الملف ليس حزمة ملصقات صالحة');
  const count = dv.getUint16(eocd + 10, true);
  let p = dv.getUint32(eocd + 16, true);
  const out = [];
  const dec = new TextDecoder();
  for (let k = 0; k < count; k++) {
    if (dv.getUint32(p, true) !== 0x02014b50) break;
    const method = dv.getUint16(p + 10, true);
    const csize = dv.getUint32(p + 20, true);
    const nlen = dv.getUint16(p + 28, true);
    const xlen = dv.getUint16(p + 30, true);
    const clen = dv.getUint16(p + 32, true);
    const lho = dv.getUint32(p + 42, true);
    const name = dec.decode(u8.subarray(p + 46, p + 46 + nlen));
    p += 46 + nlen + xlen + clen;
    const lnl = dv.getUint16(lho + 26, true);
    const lxl = dv.getUint16(lho + 28, true);
    const start = lho + 30 + lnl + lxl;
    const raw = u8.subarray(start, start + csize);
    let data = null;
    if (method === 0) data = raw;
    else if (method === 8) {
      const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      data = new Uint8Array(await new Response(stream).arrayBuffer());
    }
    if (data) out.push({ name, data });
  }
  return out;
}
$('stkZip').onchange = async e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  try {
    toast('جارٍ استيراد الحزمة...');
    const entries = await unzipEntries(await f.arrayBuffer());
    const imgs = entries.filter(x => /\.(webp|png)$/i.test(x.name) && !/tray/i.test(x.name)).slice(0, 60);
    if (!imgs.length) { toast('لا توجد ملصقات في هذه الحزمة'); return; }
    let ok = 0;
    for (const it of imgs) {
      const ext = /\.png$/i.test(it.name) ? 'png' : 'webp';
      try {
        await uploadSticker(new Blob([it.data], { type: ext === 'png' ? 'image/png' : 'image/webp' }), ext);
        ok++;
      } catch {}
    }
    toast(`تم استيراد ${ok} ملصق من ${imgs.length}`);
    loadMyStickers();
  } catch (err) {
    toast('تعذّر قراءة الحزمة: ' + (err.message || 'ملف غير مدعوم'));
  }
};

/* ---------- زر واحد للتسجيل والإرسال ---------- */
function updateSendBtn() {
  const btn = $('sendBtn');
  const hasText = $('msgInput').value.trim().length > 0;
  if (recorder) {
    btn.innerHTML = I.stop;
    btn.style.background = '#d93025';
    btn.title = 'إيقاف وإرسال';
  } else if (hasText) {
    btn.innerHTML = I.send;
    btn.style.background = '';
    btn.title = 'إرسال';
  } else {
    btn.innerHTML = I.mic;
    btn.style.background = '';
    btn.title = 'رسالة صوتية';
  }
}
$('micBtn').hidden = true;
$('msgInput').addEventListener('input', updateSendBtn);
updateSendBtn();
applyFs();
applyTheme();
start();
