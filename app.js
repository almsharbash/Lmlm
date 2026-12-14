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
  $('infoBody').innerHTML = `${avatarHtml('L', '', 'big')}<b style="font-size:19px">LMLM</b>
    <div class="info-line">تطبيق مراسلة آمن وبسيط</div><div class="info-line">الإصدار 1.0</div>`;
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
const previewOf = m => !m ? 'ابدأ المحادثة' : (m.sender_id === me?.id ? 'أنت: ' : '') + (m.kind === 'voice' ? '🎙 رسالة صوتية' : (m.body || ''));
const emptyHtml = (icon, t, s) => `<div class="empty2"><div class="big">${icon}</div><b>${esc(t)}</b><span>${esc(s)}</span></div>`;

let me = null, tab = 'chats', activeChat = null;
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
  if (error) { $('authErr').textContent = 'تعذّر تحميل الحساب، تحقق من الإنترنت'; return; }
  if (!p) { showAuth(); $('authErr').textContent = 'لا يوجد ملف شخصي لهذا الحساب'; return; }
  me = p;
  $('auth').hidden = true;
  $('app').hidden = false;
  await refresh();
  subscribe();
  setupPush();
  if (!isInstalled() && !localStorage.getItem('bannerOff')) $('installBanner').hidden = false;
}
function showAuth() { $('auth').hidden = false; $('app').hidden = true; }

/* ---------- تحميل البيانات ---------- */
async function refresh() {
  await Promise.all([loadChats(), loadContacts(), loadRequests(), loadCallLog()]);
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
  if (e0) { toast('تعذّر تحميل المحادثات، تحقق من الإنترنت'); return; }
  const ids = (mine || []).map(m => m.chat_id);
  if (!ids.length) { chatList = []; updateUnreadDot(); return; }
  const [o, r, g] = await Promise.all([
    sb.from('chat_members').select('chat_id, user:profiles!user_id(id, name, photo, code, bio, city, link)').in('chat_id', ids).neq('user_id', me.id),
    sb.from('chats').select('id, kind, created_at').in('id', ids),
    sb.from('messages').select('chat_id, sender_id, body, kind, created_at').in('chat_id', ids).order('created_at', { ascending: false }).limit(500),
  ]);
  if (o.error || r.error || g.error) { toast('تعذّر تحديث المحادثات'); return; }
  const otherOf = {};
  (o.data || []).forEach(x => { otherOf[x.chat_id] = x.user; });
  const last = {}, unread = {};
  (g.data || []).forEach(m => {
    if (!last[m.chat_id]) last[m.chat_id] = m;
    const read = Number(localStorage.getItem('lr:' + m.chat_id) || 0);
    if (m.sender_id !== me.id && Date.parse(m.created_at) > read) unread[m.chat_id] = (unread[m.chat_id] || 0) + 1;
  });
  chatList = (r.data || []).map(c => {
    const other = otherOf[c.id] || {};
    return { id: c.id, other: other.id || null, title: other.name || 'محادثة', photo: other.photo || null, info: other, last: last[c.id] || null, unread: unread[c.id] || 0 };
  }).sort((a, b) => ((b.last?.created_at || '') > (a.last?.created_at || '') ? 1 : -1));
  updateUnreadDot();
}

function updateUnreadDot() {
  const total = chatList.reduce((a, c) => a + c.unread, 0);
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
    html = chatList.filter(c => !q || c.title.toLowerCase().includes(q)).map(c => `
      <div class="row ${activeChat?.id === c.id ? 'on' : ''}" data-chat="${c.id}">
        ${avatarHtml(c.title, c.photo)}
        <div class="info"><div class="nm">${esc(c.title)}</div><div class="pv">${esc(previewOf(c.last))}</div></div>
        <div class="meta"><span>${timeOf(c.last?.created_at)}</span>${c.unread ? `<span class="badge">${c.unread}</span>` : ''}</div>
      </div>`).join('') || emptyHtml(I.chat, 'لا توجد محادثات بعد', 'اضغط ✎ لبدء محادثة مع صديق أضفته');
  } else if (tab === 'calls') {
    html = actionRow('newcall', I.phone, 'مكالمة جديدة', '#1faa59') + '<div class="sect">الأخيرة</div>' + callRowsHtml();
  } else if (tab === 'contacts') {
    html = actionRow('find', I.userPlus, 'إضافة صديق', '#1faa59') + actionRow('req', I.userPlus, 'طلبات الصداقة', '#7c5cd6') + contactList.filter(c => !q || c.name.toLowerCase().includes(q)).map(c => `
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
  if (tab === 'requests') html = '<div class="row" data-back="1"><b style="color:#0a2a66">‹ رجوع إلى الإعدادات</b></div>' + html;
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
$('search').oninput = renderList;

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
  else if (a === 'sound') { localStorage.setItem('sound', soundOn() ? '0' : '1'); renderList(); }
  else if (a === 'logout') logout();
}

/* قائمة الإعدادات والقائمة الرئيسية */
$('list').onclick = async e => {
  if (e.target.closest('[data-newcall]')) { tab = 'contacts'; renderList(); return; }
  const act = e.target.closest('[data-act]');
  if (act) { if (act.dataset.act === 'find') openFind(); else { tab = 'requests'; renderList(); } return; }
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
  activeChat = { id, title, photo, info, other: info?.id || null };
  seen.clear();
  msgById.clear();
  lastDay = '';
  localStorage.setItem('lr:' + id, String(Date.now()));
  $('wrap').classList.add('chat-open');
  $('empty').hidden = true;
  $('chatView').hidden = false;
  $('cName').textContent = title;
  $('cAv').innerHTML = avatarHtml(title, photo, 'small');
  $('msgs').innerHTML = '';
  $('csearchBar').hidden = true;
  $('cq').value = '';
  const { data } = await sb.from('messages').select('*').eq('chat_id', id)
    .order('created_at', { ascending: true }).limit(300);
  (data || []).forEach(appendMsg);
  scrollDown();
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
  div.className = 'm ' + (mine ? 'me' : 'them');
  div.dataset.id = m.id;
  div.dataset.body = m.body || '';
  const content = m.kind === 'voice' && m.media_url
    ? `<audio controls preload="metadata" src="${esc(m.media_url)}"></audio>`
    : esc(m.body);
  div.innerHTML = `${content}<small>${timeOf(m.created_at)}${mine ? ` <span class="tick" data-tick="${m.id}">✓</span>` : ''}</small>`;
  $('msgs').appendChild(div);
}

function scrollDown() { const el = $('msgs'); el.scrollTop = el.scrollHeight; }

$('btnBack').onclick = () => {
  activeChat = null;
  $('wrap').classList.remove('chat-open');
  $('chatView').hidden = true;
  $('empty').hidden = false;
  renderList();
};

$('openInfo').onclick = () => {
  if (!activeChat) return;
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
msgsEl.addEventListener('pointerdown', e => {
  const el = e.target.closest('.m');
  if (!el) return;
  clearTimeout(pressTimer);
  pressTimer = setTimeout(() => { pressTimer = null; openSheet(el.dataset.id); }, 450);
});
['pointerup', 'pointerleave', 'pointercancel', 'pointermove'].forEach(ev =>
  msgsEl.addEventListener(ev, () => { clearTimeout(pressTimer); pressTimer = null; }));

function openSheet(id) {
  const m = msgById.get(id);
  if (!m) return;
  sheetId = id;
  $('shDelete').hidden = m.sender_id !== me.id;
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
  if (!once('send', 700)) return;
  const text = $('msgInput').value.trim();
  if (!text || !activeChat) return;
  $('msgInput').value = '';
  const { data, error } = await sb.from('messages').insert({
    chat_id: activeChat.id, sender_id: me.id, kind: 'text', body: text.slice(0, 4000),
  }).select().single();
  if (error) return toast('تعذّر الإرسال: ' + errText(error));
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
    const icon = n.type === 'msg' ? I.chat : n.type === 'req' ? I.userPlus : (n.body.includes('فيديو') ? I.video : I.phone);
    const attr = n.type === 'msg' ? `data-open-chat="${esc(n.ref)}"`
      : n.type === 'call' ? `data-call-back="${esc(n.ref)}" data-name="${esc(n.title)}"`
      : 'data-s-req="1"';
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
    if (cancelled || !recChunks.length || dur < 600) return;
    await sendVoice(new Blob(recChunks, { type: blobType }), blobType);
  };
  recStart = Date.now();
  recorder.start();
  $('micBtn').classList.add('rec');
  $('recBar').hidden = false;
  $('recTime').textContent = '0:00';
  recTimer = setInterval(() => { $('recTime').textContent = fmtDur(Date.now() - recStart); }, 500);
}

async function sendVoice(blob, type) {
  const ext = type.includes('mp4') ? 'm4a' : 'webm';
  const path = `${me.id}/voice-${Date.now()}.${ext}`;
  const { error: ue } = await sb.storage.from('media').upload(path, blob, { contentType: type.split(';')[0] });
  if (ue) { toast('تعذّر رفع الرسالة الصوتية: ' + errText(ue)); return; }
  const url = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
  const { data, error } = await sb.from('messages').insert({
    chat_id: activeChat.id, sender_id: me.id, kind: 'voice', media_url: url,
  }).select().single();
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
  if (!error) callLog = data || [];
}
async function refreshCalls() { await loadCallLog(); if (tab === 'calls') renderList(); }
function setCallRow(id, status, dur) {
  if (!id) return;
  sb.from('calls').update({ status, duration_sec: dur, updated_at: new Date().toISOString() }).eq('id', id).then(() => refreshCalls());
}
function callRowsHtml() {
  if (!callLog.length) return emptyHtml(I.phone, 'لا توجد مكالمات بعد', 'ستظهر هنا مكالماتك الصوتية والمرئية');
  return callLog.map(c => {
    const out = c.caller_id === me.id;
    const other = out ? c.callee : c.caller;
    const missed = c.status === 'missed' || c.status === 'declined';
    const label = c.status === 'declined' ? 'مرفوضة' : c.status === 'missed' ? 'فائتة' : (c.duration_sec ? fmtDur(c.duration_sec * 1000) : (out ? 'صادرة' : 'واردة'));
    const video = c.kind === 'video';
    return `<div class="row" data-direct="${other?.id || ''}" data-name="${esc(other?.name)}" data-photo="${esc(other?.photo || '')}">
      ${avatarHtml(other?.name || '?', other?.photo)}
      <div class="info">
        <div class="nm ${missed ? 'miss' : ''}">${esc(other?.name || 'مستخدم')}</div>
        <div class="pv"><span class="cdir ${missed ? 'miss' : ''}">${out ? I.arrowOut : I.arrowIn}</span> ${label} · ${dayLabel(c.created_at)} ${timeOf(c.created_at)}</div>
      </div>
      <button class="cbtn ${video ? 'v' : ''}" data-call="${video ? 'video' : 'audio'}" data-id="${other?.id || ''}" data-name="${esc(other?.name)}" data-photo="${esc(other?.photo || '')}">${video ? I.video : I.phone}</button>
    </div>`;
  }).join('');
}

/* ---------- المكالمات الصوتية والمرئية ---------- */
const ICE = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }] };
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
    if (pc || pendingOffer) { quickSend(p.from, { kind: 'decline' }); return; }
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
    <button class="mini" id="sendReq">طلب صداقة</button></div>`;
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
        if (m.sender_id !== me.id && !viewing) {
          const c = chatList.find(x => x.id === m.chat_id);
          addNotif('msg', c?.title || 'رسالة جديدة', m.kind === 'voice' ? '🎙 رسالة صوتية' : (m.body || ''), m.chat_id, 'm:' + m.id);
        }
      });
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_members', filter: `user_id=eq.${me.id}` }, () => refresh())
    .subscribe();

  subscribeCalls();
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
});

start();
