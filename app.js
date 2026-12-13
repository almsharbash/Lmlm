import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';

const SUPABASE_URL = 'https://cuqehwnvcpbkmbqomthx.supabase.co';
const SUPABASE_KEY = 'sb_publishable_kkNLWsNRUekngkFmGH20-A_-_EW3-Ok';
const sb = createClient(SUPABASE_URL, SUPABASE_KEY);

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const errText = e => (e && e.message) || String(e);

let me = null, activeChat = null, chatList = [], msgSub = null, reqSub = null;

function showScreen(which) {
  $('auth').hidden = which !== 'auth';
  $('app').hidden = which !== 'app';
}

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
  const uid = data.user.id;
  const { error: pe } = await sb.from('profiles').insert({ id: uid, code, name });
  if (pe) return fail('تعذّر إنشاء الملف الشخصي: ' + errText(pe));
  await sb.from('profile_private').insert({ id: uid, email });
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
  if (!user) return showScreen('auth');
  const { data: p, error } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (error || !p) {
    showScreen('auth');
    $('authErr').textContent = 'لا يوجد ملف شخصي لهذا الحساب';
    return;
  }
  me = p;
  $('meName').textContent = p.name;
  $('meCode').textContent = '#' + p.code;
  showScreen('app');
  await refreshAll();
  subscribe();
}

async function refreshAll() {
  await Promise.all([loadRequests(), loadContacts(), loadChats()]);
}

/* ---------- الطلبات والجهات والمحادثات ---------- */
async function loadRequests() {
  const { data } = await sb.from('friend_requests')
    .select('id, from:profiles!from_id(id, name, code)')
    .eq('to_id', me.id).eq('status', 'pending');
  $('requests').innerHTML = (data || []).map(r =>
    `<div class="row"><span>${esc(r.from.name)} <small>#${esc(r.from.code)}</small></span>
     <span><button data-acc="${r.id}">قبول</button> <button data-dec="${r.id}" style="background:#888">رفض</button></span></div>`
  ).join('') || '<small>لا توجد طلبات</small>';
}

$('requests').onclick = async e => {
  const acc = e.target.dataset.acc, dec = e.target.dataset.dec;
  if (!acc && !dec) return;
  await sb.from('friend_requests').update({ status: acc ? 'accepted' : 'declined' }).eq('id', acc || dec);
  await refreshAll();
};

async function loadContacts() {
  const { data } = await sb.from('contacts')
    .select('contact:profiles!contact_id(id, name, code)')
    .eq('owner_id', me.id);
  $('contacts').innerHTML = (data || []).map(c =>
    `<div class="row"><button class="link" data-direct="${c.contact.id}" data-name="${esc(c.contact.name)}">${esc(c.contact.name)}</button> <small>#${esc(c.contact.code)}</small></div>`
  ).join('') || '<small>لا توجد جهات اتصال بعد</small>';
}

async function loadChats() {
  const { data: mine } = await sb.from('chat_members').select('chat_id').eq('user_id', me.id);
  const ids = (mine || []).map(m => m.chat_id);
  if (!ids.length) {
    chatList = [];
    $('chats').innerHTML = '<small>لا توجد محادثات بعد</small>';
    return;
  }
  const { data: others } = await sb.from('chat_members')
    .select('chat_id, user:profiles!user_id(id, name)')
    .in('chat_id', ids).neq('user_id', me.id);
  const otherOf = {};
  (others || []).forEach(o => { otherOf[o.chat_id] = o.user; });
  chatList = ids.map(id => ({ id, other: otherOf[id]?.id || null, title: otherOf[id]?.name || 'محادثة' }));
  $('chats').innerHTML = chatList.map(c =>
    `<div class="row"><button class="link" data-open="${c.id}">${esc(c.title)}</button></div>`
  ).join('');
}

$('chats').onclick = e => {
  const id = e.target.dataset.open;
  const c = chatList.find(x => x.id === id);
  if (c) openChat(c.id, c.title);
};

$('contacts').onclick = async e => {
  const otherId = e.target.dataset.direct;
  if (!otherId) return;
  const name = e.target.dataset.name;
  const existing = chatList.find(c => c.other === otherId);
  if (existing) return openChat(existing.id, existing.title);
  const { data: chat, error } = await sb.from('chats').insert({ kind: 'direct', created_by: me.id }).select().single();
  if (error) return alert('تعذّر فتح المحادثة: ' + errText(error));
  const { error: me2 } = await sb.from('chat_members').insert([
    { chat_id: chat.id, user_id: me.id },
    { chat_id: chat.id, user_id: otherId },
  ]);
  if (me2) return alert('تعذّر إضافة الأعضاء: ' + errText(me2));
  await loadChats();
  openChat(chat.id, name);
};

/* ---------- إضافة صديق بالرقم أو البريد ---------- */
$('btnFind').onclick = async () => {
  const q = $('findCode').value.trim();
  const out = $('findRes');
  out.textContent = 'جارٍ البحث...';
  const { data, error } = await sb.rpc('find_user', { q });
  if (error) { out.textContent = 'خطأ: ' + errText(error); return; }
  const u = (data || [])[0];
  if (!u) { out.textContent = 'لم يُعثر على مستخدم بهذا الرقم أو البريد'; return; }
  if (u.id === me.id) { out.textContent = 'هذا رقمك أنت'; return; }
  out.innerHTML = `<div class="row"><span>${esc(u.name)} <small>#${esc(u.code)}</small></span><button id="sendReq">طلب صداقة</button></div>`;
  $('sendReq').onclick = async () => {
    const { error: e2 } = await sb.from('friend_requests').insert({ from_id: me.id, to_id: u.id });
    out.textContent = e2 ? 'تعذّر الإرسال: ' + errText(e2) : 'تم إرسال الطلب';
  };
};

/* ---------- المحادثة والرسائل ---------- */
async function openChat(id, title) {
  activeChat = { id, title };
  $('chatTitle').textContent = title;
  $('chat').hidden = false;
  const { data } = await sb.from('messages').select('*').eq('chat_id', id)
    .order('created_at', { ascending: true }).limit(300);
  $('msgs').innerHTML = (data || []).map(renderMsg).join('');
  $('msgs').scrollTop = $('msgs').scrollHeight;
}

$('btnBack').onclick = () => { activeChat = null; $('chat').hidden = true; };

function renderMsg(m) {
  const t = new Date(m.created_at).toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' });
  return `<div class="m ${m.sender_id === me.id ? 'me' : 'them'}">${esc(m.body)}<small>${t}</small></div>`;
}

$('sendForm').onsubmit = async e => {
  e.preventDefault();
  const text = $('msgInput').value.trim();
  if (!text || !activeChat) return;
  $('msgInput').value = '';
  const { error } = await sb.from('messages').insert({
    chat_id: activeChat.id, sender_id: me.id, kind: 'text', body: text.slice(0, 4000),
  });
  if (error) alert('تعذّر الإرسال: ' + errText(error));
};

/* ---------- التحديث الفوري ---------- */
function subscribe() {
  if (msgSub) sb.removeChannel(msgSub);
  if (reqSub) sb.removeChannel(reqSub);
  msgSub = sb.channel('lmlm-msgs')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, p => {
      const m = p.new;
      if (activeChat && m.chat_id === activeChat.id) {
        $('msgs').insertAdjacentHTML('beforeend', renderMsg(m));
        $('msgs').scrollTop = $('msgs').scrollHeight;
      } else {
        loadChats();
      }
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_members', filter: `user_id=eq.${me.id}` }, () => loadChats())
    .subscribe();

  reqSub = sb.channel('lmlm-req')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'friend_requests', filter: `to_id=eq.${me.id}` }, () => refreshAll())
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'contacts', filter: `owner_id=eq.${me.id}` }, () => refreshAll())
    .subscribe();
}

/* ---------- الملف الشخصي ---------- */
$('btnProfile').onclick = () => {
  $('pName').value = me.name || '';
  $('pBio').value = me.bio || '';
  $('pCity').value = me.city || '';
  $('pLink').value = me.link || '';
  $('profile').hidden = false;
};
$('pClose').onclick = () => { $('profile').hidden = true; };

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
  $('meName').textContent = me.name;
  $('profile').hidden = true;
};

start();
