import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';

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
const previewOf = m => !m ? 'ابدأ المحادثة' : (m.sender_id === me?.id ? 'أنت: ' : '') + (m.body || '');
const emptyHtml = (t, s) => `<div class="empty2"><b>${esc(t)}</b><span>${esc(s)}</span></div>`;

let me = null, tab = 'chats', activeChat = null;
let chatList = [], contactList = [], requestList = [];
let msgSub = null, reqSub = null;
const seen = new Set();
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
  const { error } = await sb.auth.signInWithPassword({ email: $('lEmail').value.trim(), password: $('lPass').value });
  if (error) { $('authErr').textContent = 'البريد أو كلمة المرور غير صحيحة'; return; }
  await start();
};

$('regForm').onsubmit = async e => {
  e.preventDefault();
  const fail = t => { $('authErr').textContent = t; };
  fail('');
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

$('btnOut').onclick = async () => {
  if (msgSub) sb.removeChannel(msgSub);
  if (reqSub) sb.removeChannel(reqSub);
  await sb.auth.signOut();
  location.reload();
};

/* ---------- بدء الجلسة ---------- */
async function start() {
  const { data: { user } } = await sb.auth.getUser();
  if (!user) { showAuth(); return; }
  const { data: p, error } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (error || !p) { showAuth(); $('authErr').textContent = 'لا يوجد ملف شخصي لهذا الحساب'; return; }
  me = p;
  $('meAvBtn').innerHTML = avatarHtml(me.name, me.photo, 'small');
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
    .select('contact:profiles!contact_id(id, name, code, photo)')
    .eq('owner_id', me.id);
  contactList = (data || []).map(c => c.contact);
}

async function loadChats() {
  const { data: mine } = await sb.from('chat_members').select('chat_id').eq('user_id', me.id);
  const ids = (mine || []).map(m => m.chat_id);
  if (!ids.length) { chatList = []; return; }
  const [{ data: others }, { data: rows }, { data: msgs }] = await Promise.all([
    sb.from('chat_members').select('chat_id, user:profiles!user_id(id, name, photo)').in('chat_id', ids).neq('user_id', me.id),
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
    const o = otherOf[c.id];
    return { id: c.id, other: o?.id || null, title: o?.name || 'محادثة', photo: o?.photo || null, last: last[c.id] || null, unread: unread[c.id] || 0 };
  }).sort((a, b) => ((b.last?.created_at || '') > (a.last?.created_at || '') ? 1 : -1));
}

/* ---------- القوائم ---------- */
function renderList() {
  const q = $('search').value.trim().toLowerCase();
  let html = '';
  if (tab === 'chats') {
    html = chatList.filter(c => !q || c.title.toLowerCase().includes(q)).map(c => `
      <div class="row ${activeChat?.id === c.id ? 'on' : ''}" data-chat="${c.id}">
        ${avatarHtml(c.title, c.photo)}
        <div class="info"><div class="nm">${esc(c.title)}</div><div class="pv">${esc(previewOf(c.last))}</div></div>
        <div class="meta"><span>${timeOf(c.last?.created_at)}</span>${c.unread ? `<span class="badge">${c.unread}</span>` : ''}</div>
      </div>`).join('') || emptyHtml('لا توجد محادثات بعد', 'اضغط + لإضافة صديق برقمه');
  } else if (tab === 'contacts') {
    html = contactList.filter(c => !q || c.name.toLowerCase().includes(q)).map(c => `
      <div class="row" data-direct="${c.id}" data-name="${esc(c.name)}" data-photo="${esc(c.photo || '')}">
        ${avatarHtml(c.name, c.photo)}
        <div class="info"><div class="nm">${esc(c.name)}</div><div class="pv">#${esc(c.code)}</div></div>
      </div>`).join('') || emptyHtml('لا توجد جهات اتصال', 'أضف صديقاً من زر +');
  } else {
    html = requestList.map(r => `
      <div class="row">
        ${avatarHtml(r.from.name, r.from.photo)}
        <div class="info"><div class="nm">${esc(r.from.name)}</div><div class="pv">#${esc(r.from.code)} يريد إضافتك</div></div>
        <div class="meta"><span><button class="mini" data-acc="${r.id}">قبول</button> <button class="mini gray" data-dec="${r.id}">رفض</button></span></div>
      </div>`).join('') || emptyHtml('لا توجد طلبات', '');
  }
  $('list').innerHTML = html;
}

document.querySelectorAll('.tabs button').forEach(b => {
  b.onclick = () => {
    tab = b.dataset.tab;
    document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b));
    renderList();
  };
});
$('search').oninput = renderList;

$('list').onclick = async e => {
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
    if (c) openChat(c.id, c.title, c.photo);
  } else if (row.dataset.direct) {
    openDirect(row.dataset.direct, row.dataset.name, row.dataset.photo);
  }
};

/* ---------- المحادثة ---------- */
async function openDirect(otherId, name, photo) {
  const existing = chatList.find(c => c.other === otherId);
  if (existing) return openChat(existing.id, existing.title, existing.photo);
  const { data: chat, error } = await sb.from('chats').insert({ kind: 'direct', created_by: me.id }).select().single();
  if (error) return alert('تعذّر فتح المحادثة: ' + errText(error));
  const { error: e2 } = await sb.from('chat_members').insert([
    { chat_id: chat.id, user_id: me.id },
    { chat_id: chat.id, user_id: otherId },
  ]);
  if (e2) return alert('تعذّر إضافة الأعضاء: ' + errText(e2));
  await loadChats();
  renderList();
  openChat(chat.id, name, photo);
}

async function openChat(id, title, photo) {
  activeChat = { id, title, photo };
  seen.clear();
  localStorage.setItem('lr:' + id, String(Date.now()));
  $('wrap').classList.add('chat-open');
  $('empty').hidden = true;
  $('chatView').hidden = false;
  $('cName').textContent = title;
  $('cAv').innerHTML = avatarHtml(title, photo, 'small');
  $('msgs').innerHTML = '';
  const { data } = await sb.from('messages').select('*').eq('chat_id', id)
    .order('created_at', { ascending: true }).limit(300);
  (data || []).forEach(appendMsg);
  scrollDown();
  await loadChats();
  renderList();
}

function appendMsg(m) {
  if (seen.has(m.id)) return;
  seen.add(m.id);
  const div = document.createElement('div');
  div.className = 'm ' + (m.sender_id === me.id ? 'me' : 'them');
  div.innerHTML = `${esc(m.body)}<small>${timeOf(m.created_at)}</small>`;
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
  await loadChats();
  renderList();
};

/* ---------- إضافة صديق ---------- */
$('fab').onclick = () => {
  $('findCode').value = '';
  $('findRes').innerHTML = '';
  $('findModal').hidden = false;
  $('findCode').focus();
};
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
$('meAvBtn').onclick = () => {
  $('pCode').textContent = 'رقمك: #' + me.code;
  $('pName').value = me.name || '';
  $('pBio').value = me.bio || '';
  $('pCity').value = me.city || '';
  $('pLink').value = me.link || '';
  $('profileModal').hidden = false;
};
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
  $('meAvBtn').innerHTML = avatarHtml(me.name, me.photo, 'small');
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
        localStorage.setItem('lr:' + m.chat_id, String(Date.now()));
        appendMsg(m);
        scrollDown();
      }
      loadChats().then(renderList);
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_members', filter: `user_id=eq.${me.id}` }, () => refresh())
    .subscribe();

  reqSub = sb.channel('lmlm-req')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'friend_requests', filter: `to_id=eq.${me.id}` }, () => refresh())
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'contacts', filter: `owner_id=eq.${me.id}` }, () => refresh())
    .subscribe();
}

/* ---------- التثبيت ---------- */
const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
if (isInstalled()) { $('btnInstall').hidden = true; $('btnInstallAuth').hidden = true; }

window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; });
window.addEventListener('appinstalled', () => { $('btnInstall').hidden = true; $('btnInstallAuth').hidden = true; });

async function installApp() {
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
$('btnInstall').onclick = installApp;
$('btnInstallAuth').onclick = installApp;

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

start();
