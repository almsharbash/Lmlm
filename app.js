import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.110.1/+esm';

const sb = createClient('https://cuqehwnvcpbkmbqomthx.supabase.co', 'sb_publishable_kkNLWsNRUekngkFmGH20-A_-_EW3-Ok');

const $ = id => document.getElementById(id);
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
}
function showAuth() { $('auth').hidden = false; $('app').hidden = true; }

/* ---------- تحميل البيانات ---------- */
async function refresh() {
  await Promise.all([loadChats(), loadContacts(), loadRequests()]);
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
  const { data: mine } = await sb.from('chat_members').select('chat_id').eq('user_id', me.id);
  const ids = (mine || []).map(m => m.chat_id);
  if (!ids.length) { chatList = []; updateUnreadDot(); return; }
  const [{ data: others }, { data: rows }, { data: msgs }] = await Promise.all([
    sb.from('chat_members').select('chat_id, user:profiles!user_id(id, name, photo, code, bio, city, link)').in('chat_id', ids).neq('user_id', me.id),
    sb.from('chats').select('id, kind, created_at').in('id', ids),
    sb.from('messages').select('chat_id, sender_id, body, created_at').in('chat_id', ids).order('created_at', { ascending: false }).limit(500),
  ]);
  const otherOf = {};
  (others || []).forEach(o => { otherOf[o.chat_id] = o.user; });
  const last = {}, unread = {};
  (msgs || []).forEach(m => {
    if (!last[m.chat_id]) last[m.chat_id] = m;
    const read = Number(localStorage.getItem('lr:' + m.chat_id) || 0);
    if (m.sender_id !== me.id && Date.parse(m.created_at) > read) unread[m.chat_id] = (unread[m.chat_id] || 0) + 1;
  });
  chatList = (rows || []).map(c => {
    const o = otherOf[c.id] || {};
    return { id: c.id, other: o.id || null, title: o.name || 'محادثة', photo: o.photo || null, info: o, last: last[c.id] || null, unread: unread[c.id] || 0 };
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
  return `
    <div class="mecard">
      ${avatarHtml(me.name, me.photo, 'big')}
      <div><b>${esc(me.name)}</b><small>#${esc(me.code)}</small>${me.bio ? `<small>${esc(me.bio)}</small>` : ''}</div>
    </div>
    <div class="sgroup">
      <button class="srow" data-s="profile"><i>👤</i><span>الملف الشخصي</span></button>
      <button class="srow" data-s="find"><i>➕</i><span>إضافة صديق</span></button>
      <button class="srow" data-s="install"><img src="icon-192.png" alt=""><span>تثبيت التطبيق</span></button>
      <button class="srow" data-s="about"><i>ℹ️</i><span>حول LMLM</span></button>
    </div>
    <div class="sgroup">
      <button class="srow danger" data-s="logout"><i>⏻</i><span>تسجيل الخروج</span></button>
    </div>`;
}

function renderList() {
  if (!me) return;
  document.querySelectorAll('.bottomnav button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  $('fab').hidden = tab !== 'chats';
  if (tab === 'requests' || tab === 'settings') $('searchBar').hidden = true;
  if (tab === 'settings') { $('list').innerHTML = settingsHtml(); return; }

  const q = $('search').value.trim().toLowerCase();
  let html = '';
  if (tab === 'chats') {
    html = chatList.filter(c => !q || c.title.toLowerCase().includes(q)).map(c => `
      <div class="row ${activeChat?.id === c.id ? 'on' : ''}" data-chat="${c.id}">
        ${avatarHtml(c.title, c.photo)}
        <div class="info"><div class="nm">${esc(c.title)}</div><div class="pv">${esc(previewOf(c.last))}</div></div>
        <div class="meta"><span>${timeOf(c.last?.created_at)}</span>${c.unread ? `<span class="badge">${c.unread}</span>` : ''}</div>
      </div>`).join('') || emptyHtml('💬', 'لا توجد محادثات بعد', 'اضغط ✎ لبدء محادثة مع صديق أضفته');
  } else if (tab === 'contacts') {
    html = contactList.filter(c => !q || c.name.toLowerCase().includes(q)).map(c => `
      <div class="row" data-direct="${c.id}" data-name="${esc(c.name)}" data-photo="${esc(c.photo || '')}">
        ${avatarHtml(c.name, c.photo)}
        <div class="info"><div class="nm">${esc(c.name)}</div><div class="pv">#${esc(c.code)}</div></div>
      </div>`).join('') || emptyHtml('👥', 'لا توجد جهات اتصال', 'أضف صديقاً من زر ✎ أو من الإعدادات');
  } else {
    html = requestList.map(r => `
      <div class="row">
        ${avatarHtml(r.from.name, r.from.photo)}
        <div class="info"><div class="nm">${esc(r.from.name)}</div><div class="pv">#${esc(r.from.code)} يريد إضافتك</div></div>
        <div class="meta"><span><button class="mini" data-acc="${r.id}">قبول</button> <button class="mini gray" data-dec="${r.id}">رفض</button></span></div>
      </div>`).join('') || emptyHtml('📩', 'لا توجد طلبات', 'ستظهر هنا طلبات الصداقة الواردة');
  }
  $('list').innerHTML = html;
}

/* التنقل السفلي */
document.querySelectorAll('.bottomnav button').forEach(b => {
  b.onclick = () => { tab = b.dataset.tab; renderList(); };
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
  else if (a === 'about') alert('LMLM\nتطبيق مراسلة بسيط.');
  else if (a === 'logout') logout();
}

/* قائمة الإعدادات والقائمة الرئيسية */
$('list').onclick = async e => {
  if (tab === 'settings') {
    const s = e.target.closest('[data-s]');
    if (s) runAction(s.dataset.s);
    return;
  }
  const btn = e.target.closest('button[data-acc],button[data-dec]');
  if (btn) {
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
  if (error) return alert('تعذّر فتح المحادثة: ' + errText(error));
  const { error: e2 } = await sb.from('chat_members').insert([
    { chat_id: chat.id, user_id: me.id },
    { chat_id: chat.id, user_id: otherId },
  ]);
  if (e2) return alert('تعذّر إضافة الأعضاء: ' + errText(e2));
  await loadChats();
  renderList();
  const info = contactList.find(c => c.id === otherId) || { name, photo };
  openChat(chat.id, name, photo, info);
}

async function openChat(id, title, photo, info = {}) {
  activeChat = { id, title, photo, info };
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
    ${i.city ? `<div class="info-line">📍 ${esc(i.city)}</div>` : ''}
    ${i.link ? `<div class="info-line">🔗 ${esc(i.link)}</div>` : ''}`;
  $('infoModal').hidden = false;
};
$('infoClose').onclick = () => { $('infoModal').hidden = true; };

$('btnChatSearch').onclick = () => {
  $('csearchBar').hidden = !$('csearchBar').hidden;
  if ($('csearchBar').hidden) { $('cq').value = ''; filterMsgs(''); }
  else $('cq').focus();
};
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
  try { await navigator.clipboard.writeText(m?.body || ''); } catch { alert('تعذّر النسخ'); }
};
$('shDelete').onclick = async () => {
  $('sheet').hidden = true;
  if (!confirm('حذف هذه الرسالة؟')) return;
  const { error } = await sb.from('messages').delete().eq('id', sheetId);
  if (error) return alert('تعذّر الحذف: ' + errText(error));
  document.querySelector(`#msgs .m[data-id="${sheetId}"]`)?.remove();
  msgById.delete(sheetId);
};

$('sendForm').onsubmit = async e => {
  e.preventDefault();
  const text = $('msgInput').value.trim();
  if (!text || !activeChat) return;
  $('msgInput').value = '';
  const { data, error } = await sb.from('messages').insert({
    chat_id: activeChat.id, sender_id: me.id, kind: 'text', body: text.slice(0, 4000),
  }).select().single();
  if (error) return alert('تعذّر الإرسال: ' + errText(error));
  appendMsg(data);
  scrollDown();
  updateTicks();
  await loadChats();
  renderList();
};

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
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { alert('التسجيل الصوتي غير مدعوم في هذا المتصفح'); return; }
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch { alert('اسمح للتطبيق باستخدام الميكروفون من إعدادات المتصفح'); return; }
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
  if (ue) { alert('تعذّر رفع الرسالة الصوتية: ' + errText(ue)); return; }
  const url = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
  const { data, error } = await sb.from('messages').insert({
    chat_id: activeChat.id, sender_id: me.id, kind: 'voice', media_url: url,
  }).select().single();
  if (error) { alert('تعذّر الإرسال: ' + errText(error)); return; }
  appendMsg(data);
  scrollDown();
  updateTicks();
  await loadChats();
  renderList();
}

$('micBtn').onclick = toggleRecord;
$('recCancel').onclick = () => { recCancelled = true; if (recorder) recorder.stop(); };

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
    const { error: e2 } = await sb.from('friend_requests').insert({ from_id: me.id, to_id: u.id });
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
    if (ue) return alert('تعذّر رفع الصورة: ' + errText(ue));
    patch.photo = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
  }
  const { error } = await sb.from('profiles').update(patch).eq('id', me.id);
  if (error) return alert('تعذّر الحفظ: ' + errText(error));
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
      if (activeChat && m.chat_id === activeChat.id) {
        appendMsg(m);
        scrollDown();
        markRead();
        updateTicks();
      }
      loadChats().then(renderList);
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_members', filter: `user_id=eq.${me.id}` }, () => refresh())
    .subscribe();

  if (readsSub) sb.removeChannel(readsSub);
  readsSub = sb.channel('lmlm-reads')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'chat_reads' }, () => {
      if (activeChat) loadReads(activeChat.id).then(updateTicks);
    })
    .subscribe();

  reqSub = sb.channel('lmlm-req')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'friend_requests', filter: `to_id=eq.${me.id}` }, () => refresh())
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'contacts', filter: `owner_id=eq.${me.id}` }, () => refresh())
    .subscribe();
}

/* ---------- التثبيت ---------- */
const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
if (isInstalled()) $('btnInstallAuth').hidden = true;

window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; });
window.addEventListener('appinstalled', () => { $('btnInstallAuth').hidden = true; });

async function installApp() {
  $('menu').hidden = true;
  if (isInstalled()) { alert('التطبيق مثبّت بالفعل.'); return; }
  if (deferredPrompt) {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    return;
  }
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
  alert(ios
    ? 'اضغط زر المشاركة في المتصفح، ثم اختر "إضافة إلى الشاشة الرئيسية".'
    : 'من قائمة المتصفح (⋮) اختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".');
}
$('btnInstallAuth').onclick = installApp;

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

sb.auth.onAuthStateChange(event => {
  if (event === 'SIGNED_OUT') showAuth();
});

start();
