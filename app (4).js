import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.110.1/+esm';

const sb = createClient('https://cuqehwnvcpbkmbqomthx.supabase.co', 'sb_publishable_kkNLWsNRUekngkFmGH20-A_-_EW3-Ok');
const VAPID_PUBLIC = 'BO0wU_nY6JGFXJy0LC-77Ikqac8eH8Cf6hnIfQ53argflL7jrrBF6BArrrBsMBtzrY69Rf_pPebXDPTEIIWYUUU';
const APP_URL = 'https://almsharbash.github.io/Lmlm/';
const WALLPAPER = 'wallpaper.png';
const APP_VER = 'diag-1';

const $ = id => document.getElementById(id);

/* ---------- سجل التشخيص (يُحفظ على الجهاز، ويُنسخ من الإعدادات) ---------- */
const DIAG_MAX = 400;
const diagOn = () => localStorage.getItem('diagOn') === '1';
// يسجّل الأحداث عند تفعيل السجل، ويسجّل الأخطاء دائماً
function dlog(tag, data) {
  if (!diagOn() && tag !== 'ERROR') return;
  try {
    const text = data === undefined ? '' : (typeof data === 'string' ? data : JSON.stringify(data));
    const line = `${new Date().toLocaleTimeString('en-GB')} [${tag}] ${text}`;
    const a = JSON.parse(localStorage.getItem('diagLog') || '[]');
    a.push(line);
    localStorage.setItem('diagLog', JSON.stringify(a.slice(-DIAG_MAX)));
  } catch {}
}
function diagLines() {
  try { return JSON.parse(localStorage.getItem('diagLog') || '[]'); } catch { return []; }
}
window.addEventListener('error', e => dlog('ERROR', `${e.message || ''} @${(e.filename || '').split('/').pop()}:${e.lineno || ''}`));
window.addEventListener('unhandledrejection', e => dlog('ERROR', 'promise: ' + (e.reason?.message || String(e.reason))));
dlog('BOOT', `${APP_VER} | ${navigator.userAgent.slice(0, 120)}`);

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
  check: svg('<path d="M20 6 9 17l-5-5"/>'),
  clock: svg('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
  pinChat: svg('<path d="M12 17v5"/><path d="M9 3h6l-1 6 3 3v2H7v-2l3-3z"/>'),
  archive: svg('<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>'),
  ban: svg('<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>'),
  moon: svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
  arrowIn: svg('<path d="M17 7 7 17"/><path d="M7 8v9h9"/>'),
  arrowOut: svg('<path d="M7 17 17 7"/><path d="M8 7h9v9"/>'),
  copy: svg('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'),
  trash: svg('<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>'),
  clip: svg('<path d="m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>'),
  file: svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>'),
  play: svg('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'),
  pause: svg('<rect x="6" y="4.5" width="4" height="15" fill="currentColor"/><rect x="14" y="4.5" width="4" height="15" fill="currentColor"/>'),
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

// نافذة "حول": تتضمن رابط المنصة واسم المطوّر مع بريده
function openAbout() {
  $('infoBody').innerHTML = `${avatarHtml('L', '', 'big')}<b style="font-size:19px">LMLM</b>
    <div class="info-line">تطبيق مراسلة آمن وبسيط</div>
    <div class="info-line">الإصدار 1.0</div>
    <div class="info-line">منصتي: <a href="https://almsharbash.github.io/gogo1982/" target="_blank" rel="noopener" style="color:var(--acc);font-weight:700">كلمات</a></div>
    <div class="info-line">المطوّر: <a href="mailto:kalimat2026go@gmail.com" style="color:var(--acc);font-weight:700">Yasser-Alhussen</a></div>`;
  $('infoModal').hidden = false;
}

// مشاركة التطبيق عبر تطبيقات الجوال، وإن لم تتوفر تُنسخ الرابط
async function shareApp() {
  const data = { title: 'LMLM', text: 'جرّب تطبيق LMLM للمراسلة والمكالمات', url: APP_URL };
  if (navigator.share) {
    try { await navigator.share(data); } catch {}
    return;
  }
  copyAppLink();
}
async function copyAppLink() {
  try { await navigator.clipboard.writeText(APP_URL); toast('تم نسخ رابط التطبيق'); }
  catch { toast(APP_URL); }
}

// نسخ سجل التشخيص مع معلومات الجهاز
async function copyDiag() {
  const head = `LMLM ${APP_VER}\n${navigator.userAgent}\n${new Date().toString()}\n----`;
  const text = diagLines().length ? head + '\n' + diagLines().join('\n') : head + '\nالسجل فارغ';
  try { await navigator.clipboard.writeText(text); toast('تم نسخ السجل، الصقه في رسالة لي'); }
  catch { window.prompt('انسخ النص التالي وأرسله:', text); }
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
// نص يمثّل الرسالة حسب نوعها (للمعاينات والإشعارات والردود)
const kindText = m => m.kind === 'voice' ? '🎙 رسالة صوتية' : m.kind === 'image' ? '📷 صورة' : m.kind === 'file' ? '📎 ' + (m.body || 'ملف') : (m.body || '');
const previewOf = m => !m ? 'ابدأ المحادثة' : (m.sender_id === me?.id ? 'أنت: ' : '') + kindText(m);
const emptyHtml = (icon, t, s) => `<div class="empty2"><div class="big">${icon}</div><b>${esc(t)}</b><span>${esc(s)}</span></div>`;

/* آخر ظهور: متصل الآن إن كان الظهور خلال 90 ثانية الأخيرة */
function presenceText(lastSeen) {
  if (!lastSeen) return 'اضغط لعرض المعلومات';
  if (Date.now() - Date.parse(lastSeen) < 90000) return 'متصل الآن';
  return 'آخر ظهور ' + dayLabel(lastSeen) + ' ' + timeOf(lastSeen);
}

/* نص المقتطف في نتائج البحث مع إبراز الكلمة */
function snippetOf(body, q) {
  const s = String(body || '');
  const i = s.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return esc(s.slice(0, 60));
  const a = Math.max(0, i - 25), b = Math.min(s.length, i + q.length + 35);
  return (a ? '…' : '') + esc(s.slice(a, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length, b)) + (b < s.length ? '…' : '');
}

/* ---------- الرسالة الصوتية بأسلوب واتساب ---------- */
// أعمدة الموجة تُولَّد من معرّف الرسالة، فتبقى ثابتة لكل رسالة
function waveBars(seed, n = 34) {
  let h = 2166136261;
  for (const ch of String(seed)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const out = [];
  for (let i = 0; i < n; i++) {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
    out.push(22 + ((h >>> 0) % 70));
  }
  return out;
}

function vmHtml(m, mine) {
  const who = mine ? me : (membersOf[m.sender_id] || activeChat?.info || {});
  const bars = waveBars(m.id).map(v => `<i style="height:${v}%"></i>`).join('');
  return `<div class="vm" data-src="${esc(m.media_url)}">
    <div class="vmav">${avatarHtml(who.name || '?', who.photo, 'small')}<span class="vmmic">${I.mic}</span></div>
    <button type="button" class="vmplay" aria-label="تشغيل">${I.play}</button>
    <div class="wave">${bars}</div>
    <span class="dur">0:00</span>
  </div>`;
}

let curAudio = null, curVm = null;

// يشغّل الرسالة أو يوقفها؛ ولا يشغّل أكثر من رسالة في آن واحد
function playVm(el) {
  const src = el.dataset.src;
  if (!src) return;
  if (curVm === el && curAudio) {
    if (curAudio.paused) curAudio.play().catch(() => toast('تعذّر تشغيل الرسالة الصوتية'));
    else curAudio.pause();
    return;
  }
  if (curAudio) { curAudio.pause(); if (curVm) syncVm(curVm, curAudio, true); }
  const a = new Audio(src);
  curAudio = a; curVm = el;
  a.ontimeupdate = () => syncVm(el, a);
  a.onplay = () => syncVm(el, a);
  a.onpause = () => syncVm(el, a);
  a.onended = () => { syncVm(el, a, true); curAudio = null; curVm = null; };
  a.play().catch(() => toast('تعذّر تشغيل الرسالة الصوتية'));
  syncVm(el, a);
}

// يحدّث الموجة وزر التشغيل والمدة حسب حالة الصوت
function syncVm(el, a, reset = false) {
  const bars = el.querySelectorAll('.wave i');
  const p = !reset && a.duration ? a.currentTime / a.duration : 0;
  const k = Math.floor(p * bars.length);
  bars.forEach((b, i) => b.classList.toggle('on', i < k));
  el.querySelector('.vmplay').innerHTML = (!reset && !a.paused) ? I.pause : I.play;
  const d = el.querySelector('.dur');
  if (d) d.textContent = fmtDur(((a.duration || 0) - (reset ? 0 : a.currentTime)) * 1000);
}

// يجلب مدة الرسالة الصوتية لعرضها قبل تشغيلها
function loadVmDur(div) {
  const el = div.querySelector('.vm');
  if (!el || !el.dataset.src) return;
  const a = new Audio();
  a.preload = 'metadata';
  a.onloadedmetadata = () => { const d = el.querySelector('.dur'); if (d) d.textContent = fmtDur(a.duration * 1000); };
  a.src = el.dataset.src;
}

/* ---------- خلفية المحادثة (محفوظة على الجهاز فقط) ---------- */
const BG_PRESETS = [
  'linear-gradient(135deg,#a1c4fd,#c2e9fb)',
  'linear-gradient(135deg,#d4fc79,#96e6a1)',
  'linear-gradient(135deg,#fbc2eb,#a6c1ee)',
  'linear-gradient(135deg,#fddb92,#d1fdff)',
  'linear-gradient(135deg,#2b5876,#4e4376)',
];
const DEFAULT_OVERLAY = 30;
const isDark = () => document.documentElement.classList.contains('dark');

// قاعدة بيانات محلية منفصلة لحفظ الخلفيات (لا تحتاج الإنترنت)
let bgDbPromise = null;
function bgDb() {
  if (!bgDbPromise) bgDbPromise = new Promise((res, rej) => {
    const req = indexedDB.open('lmlm-bg', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('bg');
    req.onsuccess = () => res(req.result);
    req.onerror = () => rej(req.error);
  });
  return bgDbPromise;
}
async function bgGet(key) {
  const db = await bgDb();
  return idbReq(db.transaction('bg').objectStore('bg').get(key));
}
async function bgSet(key, val) {
  const db = await bgDb();
  return idbReq(db.transaction('bg', 'readwrite').objectStore('bg').put(val, key));
}
async function bgDel(key) {
  const db = await bgDb();
  return idbReq(db.transaction('bg', 'readwrite').objectStore('bg').delete(key));
}
// المفتاح يضم معرّف المستخدم والمحادثة، حتى لا تختلط الخلفيات بين الحسابات
const bgKey = chatId => `${me.id}:${chatId}`;

// يحوّل سجل الخلفية إلى خصائص CSS جاهزة للتطبيق
function bgStyleOf(p) {
  if (!p) return null;
  if (p.kind === 'grad') return { image: BG_PRESETS[p.idx] || '', size: '', pos: '', repeat: '' };
  if (p.kind === 'img' && p.objUrl) {
    const c = isDark() ? '14,22,33' : '233,238,245';
    const a = (p.overlay ?? DEFAULT_OVERLAY) / 100;
    return {
      image: `linear-gradient(rgba(${c},${a}),rgba(${c},${a})), url("${p.objUrl}")`,
      size: 'cover', pos: 'center', repeat: 'no-repeat',
    };
  }
  return null;
}
function applyStyle(el, s) {
  el.style.backgroundImage = s?.image || '';
  el.style.backgroundSize = s?.size || '';
  el.style.backgroundPosition = s?.pos || '';
  el.style.backgroundRepeat = s?.repeat || '';
}
// الخلفية الافتراضية للتطبيق (wallpaper.png) ما لم تُحدَّد خلفية خاصة للمحادثة
function applyChatBg() {
  const msgs = $('msgs');
  if (chatPref) {
    msgs.style.backgroundColor = '';
    applyStyle(msgs, bgStyleOf(chatPref));
    return;
  }
  msgs.style.backgroundColor = isDark() ? '#0e1621' : '#efe7de';
  applyStyle(msgs, isDark()
    ? { image: `linear-gradient(rgba(14,22,33,.9),rgba(14,22,33,.9)), url("${WALLPAPER}")`, size: 'cover', pos: 'center', repeat: 'no-repeat' }
    : { image: `url("${WALLPAPER}")`, size: '420px', pos: 'center', repeat: 'repeat' });
}
function releaseChatBg() {
  if (chatPref?.objUrl) URL.revokeObjectURL(chatPref.objUrl);
  chatPref = null;
}

/* ---------- الرسائل المثبتة (محفوظة على الجهاز) ---------- */
const pinKey = chatId => `pins:${me.id}:${chatId}`;
function getPins(chatId) {
  try { return JSON.parse(localStorage.getItem(pinKey(chatId)) || '[]'); } catch { return []; }
}
function setPins(chatId, arr) {
  localStorage.setItem(pinKey(chatId), JSON.stringify(arr.slice(0, 20)));
}

function togglePin(m) {
  if (!activeChat) return;
  const pins = getPins(activeChat.id);
  const i = pins.findIndex(p => p.id === m.id);
  if (i >= 0) pins.splice(i, 1);
  else pins.unshift({ id: m.id, at: m.created_at, text: kindText(m).slice(0, 120) });
  setPins(activeChat.id, pins);
  renderPinBar();
  toast(i >= 0 ? 'تم إلغاء التثبيت' : 'تم تثبيت الرسالة');
}

function renderPinBar() {
  const pins = activeChat ? getPins(activeChat.id) : [];
  $('pinBar').hidden = !pins.length;
  if (!pins.length) return;
  $('pinText').textContent = pins[0].text;
  $('pinCount').textContent = pins.length > 1 ? pins.length : '';
}

function openPins() {
  if (!activeChat) return;
  const pins = getPins(activeChat.id);
  $('pinsList').innerHTML = pins.map(p => `
    <div class="row" data-pin-go="${p.id}" data-pin-at="${p.at}">
      <div class="info">
        <div class="pv" style="white-space:normal">${esc(p.text)}</div>
        <small style="color:var(--mut)">${dayLabel(p.at)} ${timeOf(p.at)}</small>
      </div>
      <button type="button" class="mini gray" data-pin-del="${p.id}">إزالة</button>
    </div>`).join('')
    || emptyHtml(I.pinChat, 'لا توجد رسائل مثبتة', 'ثبّت رسالة من قائمة خياراتها بالضغط المطوّل');
  $('pinsModal').hidden = false;
}
$('pinBar').onclick = openPins;
$('pinsClose').onclick = () => { $('pinsModal').hidden = true; };
$('pinsList').onclick = e => {
  if (!activeChat) return;
  const del = e.target.closest('[data-pin-del]');
  if (del) {
    setPins(activeChat.id, getPins(activeChat.id).filter(p => p.id !== del.dataset.pinDel));
    renderPinBar();
    openPins();
    return;
  }
  const go = e.target.closest('[data-pin-go]');
  if (go) { $('pinsModal').hidden = true; jumpTo(go.dataset.pinGo, go.dataset.pinAt); }
};

// الانتقال إلى رسالة: إن كانت ظاهرة نمرّر إليها، وإلا نحمّل نافذة حولها
function jumpTo(id, at) {
  if (!activeChat) return;
  if (document.querySelector(`#msgs .m[data-id="${id}"]`)) return focusMsg(id);
  if (!at) return toast('تعذّر العثور على الرسالة');
  const c = activeChat;
  openChat(c.id, c.title, c.photo, c.info, id, at);
}

let me = null, tab = 'chats', activeChat = null;
let membersOf = {}, reactMap = {}, reactSub = null, gMode = 'new', gChatId = null;
let chatList = [], contactList = [], requestList = [];
let msgSub = null, reqSub = null, readsSub = null, lastDay = '', sheetId = null, pressTimer = null;
const seen = new Set();
const msgById = new Map();
let readMap = {};
let deferredPrompt = null;
let typingShowing = false;
let searchResults = null, searchTimer = null;
let selectMode = false;
const selected = new Set();
let chatPref = null;   // خلفية المحادثة الحالية على هذا الجهاز
let bgDraft = null;
let cqTimer = null;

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
  dlog('START', { user: me.code, ver: APP_VER });
  $('auth').hidden = true;
  $('app').hidden = false;
  await refresh();
  subscribe();
  setupPush();
  flushOutbox();
  beat();
  if (!isInstalled() && !localStorage.getItem('bannerOff')) $('installBanner').hidden = false;
}
function showAuth() { $('auth').hidden = false; $('app').hidden = true; }

/* ---------- تحميل البيانات ---------- */
async function refresh() {
  await Promise.all([loadChats(), loadContacts(), loadRequests(), loadCallLog(), loadBlocks()]);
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
    sb.from('chat_members').select('chat_id, user:profiles!user_id(id, name, photo, code, bio, city, link, last_seen)').in('chat_id', ids).neq('user_id', me.id),
    sb.from('chats').select('id, kind, name, created_at').in('id', ids),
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
  // الرسائل المنتظرة في قائمة الانتظار تظهر في المعاينة أيضاً
  (await outboxAll()).forEach(p => {
    const cur = last[p.chat_id];
    if (!cur || p.created > cur.created_at) last[p.chat_id] = { sender_id: p.sender_id, body: p.body, kind: p.kind || 'text', created_at: p.created };
  });
  chatList = (r.data || []).map(c => {
    if (c.kind === 'group') return { id: c.id, other: null, title: c.name || 'مجموعة', photo: null, info: { __group: true, name: c.name }, last: last[c.id] || null, unread: unread[c.id] || 0, isGroup: true };
    const other = otherOf[c.id] || {};
    return { id: c.id, other: other.id || null, title: other.name || 'محادثة', photo: other.photo || null, info: other, last: last[c.id] || null, unread: unread[c.id] || 0 };
  }).sort((a, b) => ((b.last?.created_at || '') > (a.last?.created_at || '') ? 1 : -1));
  updateUnreadDot();
}

function updateUnreadDot() {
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
      <button class="srow" data-s="lastseen">${ic('#0a7f5f', I.clock)}<span class="st">آخر ظهور</span><small>${me.show_last_seen === false ? 'مخفي' : 'ظاهر'}</small></button>
      <button class="srow" data-s="blocked">${ic('#d93025', I.ban)}<span class="st">المحظورون</span></button>
      <button class="srow" data-s="notif">${ic('#e0453a', I.bell)}<span class="st">الإشعارات</span><small>${notifSt}</small></button>
    </div>
    <div class="sgroup">
      <button class="srow" data-s="shareapp">${ic('#16a085', I.forward)}<span class="st">مشاركة التطبيق</span></button>
      <button class="srow" data-s="copyapp">${ic('#16a085', I.copy)}<span class="st">نسخ رابط التطبيق</span></button>
      <button class="srow" data-s="install">${ic('#2b7bd6', I.download)}<span class="st">تثبيت التطبيق</span></button>
      <button class="srow" data-s="about">${ic('#8a94a6', I.info)}<span class="st">حول LMLM</span></button>
    </div>
    <div class="sgroup">
      <button class="srow" data-s="diag">${ic('#64748b', I.gear)}<span class="st">سجل التشخيص</span><small>${diagOn() ? 'مفعّل' : 'مغلق'}</small></button>
      <button class="srow" data-s="diagcopy">${ic('#64748b', I.copy)}<span class="st">نسخ سجل التشخيص</span><small>${diagLines().length} سطر</small></button>
      <button class="srow" data-s="diagclear">${ic('#64748b', I.trash)}<span class="st">مسح سجل التشخيص</span></button>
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
    const rows = visibleChats(q).map(c => `
      <div class="row ${activeChat?.id === c.id ? 'on' : ''}" data-chat="${c.id}">
        ${avatarHtml(c.title, c.photo)}
        <div class="info"><div class="nm">${esc(c.title)}</div><div class="pv">${esc(previewOf(c.last))}</div></div>
        <div class="meta"><span>${timeOf(c.last?.created_at)}</span>${c.unread ? `<span class="badge">${c.unread}</span>` : ''}</div>
      </div>`).join('');
    // نتائج البحث في الرسائل عبر كل المحادثات
    const res = (q.length >= 2 && searchResults?.q === q) ? searchResults.rows : [];
    const resHtml = res.length
      ? '<div class="sect">الرسائل</div>' + res.map(m => {
        const c = chatList.find(x => x.id === m.chat_id);
        return `<div class="row" data-msg-chat="${m.chat_id}" data-msg-id="${m.id}" data-msg-at="${m.created_at}">
          ${avatarHtml(c?.title || '?', c?.photo, 'small')}
          <div class="info"><div class="nm">${esc(c?.title || 'محادثة')}</div><div class="pv">${snippetOf(m.body, q)}</div></div>
          <div class="meta"><span>${dayLabel(m.created_at)}</span></div>
        </div>`;
      }).join('')
      : '';
    html = (rows + resHtml) || emptyHtml(I.chat, 'لا توجد محادثات بعد', 'اضغط ✎ لبدء محادثة مع صديق أضفته');
  } else if (tab === 'calls') {
    html = actionRow('newcall', I.phone, 'مكالمة جديدة', '#1faa59') + '<div class="sect">الأخيرة</div>' + callRowsHtml();
  } else if (tab === 'blocked') {
    html = blockedProfiles.map(u => `<div class="row">${avatarHtml(u.name, u.photo)}<div class="info"><div class="nm">${esc(u.name)}</div><div class="pv">#${esc(u.code)}</div></div><button class="mini" data-unblock="${u.id}">إلغاء الحظر</button></div>`).join('')
      || emptyHtml(I.ban, 'لا يوجد مستخدمون محظورون', '');
  } else if (tab === 'contacts') {
    html = actionRow('find', I.userPlus, 'إضافة صديق', '#1faa59') + actionRow('group', I.users, 'مجموعة جديدة', '#0a7f5f') + actionRow('req', I.userPlus, 'طلبات الصداقة', '#7c5cd6') + contactList.filter(c => !q || c.name.toLowerCase().includes(q)).map(c => `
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
  if (tab === 'chats' && (showArchived || (cmeta().arch || []).length)) html = archRow() + html;
  if (tab === 'requests' || tab === 'blocked') html = '<div class="row" data-back="1"><b style="color:var(--hd)">‹ رجوع إلى الإعدادات</b></div>' + html;
  $('list').innerHTML = html;
}

/* التنقل السفلي */
document.querySelectorAll('.bottomnav button').forEach(b => {
  b.onclick = () => { tab = b.dataset.tab; renderList(); if (tab === 'calls') refreshCalls(); };
});

/* البحث في القائمة */
$('btnSearchTop').onclick = () => {
  $('searchBar').hidden = !$('searchBar').hidden;
  if (!$('searchBar').hidden) $('search').focus();
  else closeSearch();
};
$('search').oninput = () => {
  renderList();
  clearTimeout(searchTimer);
  const q = $('search').value.trim().toLowerCase();
  if (q.length >= 2 && tab === 'chats') searchTimer = setTimeout(() => runMsgSearch(q), 300);
  else searchResults = null;
};

async function runMsgSearch(q) {
  const ids = chatList.map(c => c.id);
  if (!ids.length) return;
  const pat = `%${q.replace(/[%_\\]/g, s => '\\' + s)}%`;
  const { data, error } = await sb.from('messages')
    .select('id, chat_id, sender_id, body, kind, created_at')
    .in('chat_id', ids).ilike('body', pat)
    .order('created_at', { ascending: false }).limit(40);
  if (error) return;
  // تجاهل النتائج إن تغيّر نص البحث أثناء الانتظار
  if ($('search').value.trim().toLowerCase() !== q) return;
  searchResults = { q, rows: data || [] };
  renderList();
}

function closeSearch() {
  clearTimeout(searchTimer);
  $('search').value = '';
  $('searchBar').hidden = true;
  searchResults = null;
}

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
  else if (a === 'shareapp') shareApp();
  else if (a === 'copyapp') copyAppLink();
  else if (a === 'diag') { localStorage.setItem('diagOn', diagOn() ? '0' : '1'); dlog('DIAG', diagOn() ? 'on' : 'off'); toast(diagOn() ? 'تم تفعيل سجل التشخيص' : 'تم إيقاف سجل التشخيص'); renderList(); }
  else if (a === 'diagcopy') copyDiag();
  else if (a === 'diagclear') { localStorage.removeItem('diagLog'); toast('تم مسح السجل'); renderList(); }
  else if (a === 'requests') { tab = 'requests'; renderList(); }
  else if (a === 'notif') enableNotifs();
  else if (a === 'fs') { cycleFs(); renderList(); }
  else if (a === 'theme') { cycleTheme(); renderList(); }
  else if (a === 'lastseen') toggleLastSeen();
  else if (a === 'blocked') { tab = 'blocked'; renderList(); }
  else if (a === 'sound') { localStorage.setItem('sound', soundOn() ? '0' : '1'); renderList(); }
  else if (a === 'logout') logout();
}

async function toggleLastSeen() {
  const show = me.show_last_seen === false; // الحالة الحالية مخفي فنعرضه
  const now = new Date().toISOString();
  const patch = { show_last_seen: show, last_seen: show ? now : null };
  const { error } = await sb.from('profiles').update(patch).eq('id', me.id);
  if (error) return toast('تعذّر الحفظ: ' + errText(error));
  Object.assign(me, patch);
  toast(show ? 'آخر ظهور: ظاهر' : 'آخر ظهور: مخفي');
  renderList();
}

/* قائمة الإعدادات والقائمة الرئيسية */
$('list').onclick = async e => {
  if (lpFired) { lpFired = false; return; }
  if (e.target.closest('[data-arch]')) { showArchived = !showArchived; renderList(); return; }
  const ub = e.target.closest('[data-unblock]');
  if (ub) { await toggleBlock(ub.dataset.unblock); return; }
  if (e.target.closest('[data-newcall]')) { tab = 'contacts'; renderList(); return; }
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
  if (cbk) { dlog('UI', 'notif call-back tapped'); startCall('audio', { id: cbk.dataset.callBack, name: cbk.dataset.name }); return; }
  const oc = e.target.closest('[data-open-chat]');
  if (oc) {
    const c = chatList.find(x => x.id === oc.dataset.openChat);
    if (c) { tab = 'chats'; renderList(); openChat(c.id, c.title, c.photo, c.info); }
    return;
  }
  if (e.target.closest('[data-s-req]')) { tab = 'requests'; renderList(); return; }
  const cb = e.target.closest('button[data-call]');
  if (cb) { dlog('UI', 'list call button ' + cb.dataset.call); startCall(cb.dataset.call, { id: cb.dataset.id, name: cb.dataset.name, photo: cb.dataset.photo }); return; }
  if (tab === 'settings') {
    const s = e.target.closest('[data-s]');
    if (s) runAction(s.dataset.s);
    return;
  }
  // نتيجة بحث في رسالة: نفتح المحادثة ونمرّر إلى الرسالة
  const mr = e.target.closest('[data-msg-chat]');
  if (mr) {
    const c = chatList.find(x => x.id === mr.dataset.msgChat);
    closeSearch();
    if (c) { tab = 'chats'; renderList(); openChat(c.id, c.title, c.photo, c.info, mr.dataset.msgId, mr.dataset.msgAt); }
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
// يفتح محادثة فورية مع أي مستخدم مسجّل، بدون انتظار موافقة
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

// آخر 300 رسالة (الأحدث)
async function loadLatest(chatId) {
  const { data } = await sb.from('messages').select('*').eq('chat_id', chatId)
    .order('created_at', { ascending: false }).limit(300);
  return (data || []).reverse();
}

// نافذة حول رسالة معيّنة (للانتقال من البحث أو المثبتات إلى رسالة قديمة)
async function loadWindow(chatId, focusAt) {
  const [before, after] = await Promise.all([
    sb.from('messages').select('*').eq('chat_id', chatId).lte('created_at', focusAt)
      .order('created_at', { ascending: false }).limit(150),
    sb.from('messages').select('*').eq('chat_id', chatId).gt('created_at', focusAt)
      .order('created_at', { ascending: true }).limit(150),
  ]);
  return [...(before.data || []).reverse(), ...(after.data || [])];
}

async function openChat(id, title, photo, info = {}, focusId = null, focusAt = null) {
  exitSelect();
  activeChat = { id, title, photo, info, other: info?.id || null, isGroup: !!info?.__group, lastSeen: info?.last_seen || null };
  $('btnCallA').hidden = $('btnCallV').hidden = !!info?.__group;
  clearReply();
  openTyping(id);
  typingShowing = false;
  seen.clear();
  msgById.clear();
  lastDay = '';
  releaseChatBg();
  applyChatBg();
  loadChatPref(id);
  const prevRead = Number(localStorage.getItem('lr:' + id) || 0);
  localStorage.setItem('lr:' + id, String(Date.now()));
  $('wrap').classList.add('chat-open');
  $('empty').hidden = true;
  $('chatView').hidden = false;
  $('cName').textContent = title;
  $('cAv').innerHTML = avatarHtml(title, photo, 'small');
  $('cSub').textContent = info?.__group ? 'مجموعة' : presenceText(activeChat.lastSeen);
  $('msgs').innerHTML = '';
  closeCqSearch();
  renderPinBar();
  const data = focusAt ? await loadWindow(id, focusAt) : await loadLatest(id);
  await loadMembers(id);
  data.forEach(appendMsg);
  // رسائل ما زالت في قائمة الانتظار (لم تصل بعد)
  (await outboxAll()).filter(p => p.chat_id === id).forEach(p => { if (!seen.has(p.localId)) appendMsg(localRow(p)); });
  const fu = data.find(m => m.sender_id !== me.id && Date.parse(m.created_at) > prevRead);
  if (fu) {
    const el = document.querySelector(`#msgs .m[data-id="${fu.id}"]`);
    if (el) { const d = document.createElement('div'); d.className = 'udiv'; d.textContent = 'رسائل غير مقروءة'; el.before(d); }
  }
  if (!focusId) scrollDown();
  await loadReacts(data.map(m => m.id));
  renderReactions();
  await loadReads(id);
  updateTicks();
  await markRead();
  await loadChats();
  renderList();
  refreshPresence();
  if (focusId) focusMsg(focusId);
}

/* ---------- تحميل خلفية المحادثة من الجهاز ---------- */
async function loadChatPref(chatId) {
  let rec = null;
  try { rec = await bgGet(bgKey(chatId)); } catch (e) { console.warn('bg', e); }
  if (!activeChat || activeChat.id !== chatId) return; // تغيّرت المحادثة أثناء التحميل
  if (rec?.kind === 'img' && rec.blob) rec.objUrl = URL.createObjectURL(rec.blob);
  chatPref = rec || null;
  applyChatBg();
}

function openBgModal() {
  $('chatSheet').hidden = true;
  const cur = chatPref;
  bgDraft = {
    kind: cur?.kind || null,
    idx: cur?.kind === 'grad' ? cur.idx : 0,
    blob: null,
    previewUrl: cur?.kind === 'img' ? cur.objUrl : null,
    overlay: cur?.overlay ?? DEFAULT_OVERLAY,
  };
  $('bgOv').value = bgDraft.overlay;
  $('bgOvVal').textContent = bgDraft.overlay;
  $('bgPresets').innerHTML = BG_PRESETS.map((g, i) =>
    `<button type="button" data-preset="${i}" style="background:${g}" aria-label="خلفية ${i + 1}"></button>`).join('');
  refreshBgPreview();
  $('bgModal').hidden = false;
}

function draftStyle() {
  if (!bgDraft.kind) return null;
  if (bgDraft.kind === 'grad') return bgStyleOf({ kind: 'grad', idx: bgDraft.idx });
  return bgStyleOf({ kind: 'img', objUrl: bgDraft.previewUrl, overlay: bgDraft.overlay });
}

function refreshBgPreview() {
  $('bgPreview').style.backgroundColor = '#e9eef5';
  applyStyle($('bgPreview'), draftStyle());
  document.querySelectorAll('#bgPresets button').forEach(b =>
    b.classList.toggle('on', bgDraft.kind === 'grad' && bgDraft.idx === +b.dataset.preset));
}

$('csBg').onclick = openBgModal;
$('bgCancel').onclick = () => { $('bgModal').hidden = true; };
$('bgPresets').onclick = e => {
  const b = e.target.closest('[data-preset]');
  if (!b) return;
  bgDraft.kind = 'grad';
  bgDraft.idx = +b.dataset.preset;
  bgDraft.blob = null;
  bgDraft.previewUrl = null;
  refreshBgPreview();
};
$('bgPick').onclick = () => $('bgFile').click();
$('bgFile').onchange = async e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  let blob = f;
  try { blob = (await shrink(f, 1600)) || f; } catch {}
  bgDraft.kind = 'img';
  bgDraft.blob = blob;
  bgDraft.previewUrl = URL.createObjectURL(blob);
  refreshBgPreview();
};
$('bgNone').onclick = () => {
  bgDraft.kind = null;
  bgDraft.blob = null;
  bgDraft.previewUrl = null;
  refreshBgPreview();
};
$('bgOv').oninput = e => {
  bgDraft.overlay = +e.target.value;
  $('bgOvVal').textContent = bgDraft.overlay;
  refreshBgPreview();
};
$('bgSave').onclick = async () => {
  if (!activeChat || !once('bgsave', 1000)) return;
  const key = bgKey(activeChat.id);
  const d = bgDraft;
  let rec = null;
  if (d.kind === 'grad') rec = { kind: 'grad', idx: d.idx, overlay: d.overlay };
  else if (d.kind === 'img') {
    const blob = d.blob || chatPref?.blob;   // نحتفظ بالصورة السابقة إن لم تُغيَّر
    if (blob) rec = { kind: 'img', blob, overlay: d.overlay };
  }
  try {
    if (rec) await bgSet(key, rec); else await bgDel(key);
  } catch (e) {
    return toast('تعذّر الحفظ على الجهاز: ' + errText(e));
  }
  releaseChatBg();
  if (rec) chatPref = { ...rec, objUrl: rec.kind === 'img' ? URL.createObjectURL(rec.blob) : null };
  applyChatBg();
  $('bgModal').hidden = true;
  toast('تم حفظ الخلفية على هذا الجهاز');
};

/* ---------- البحث داخل المحادثة ---------- */
function closeCqSearch() {
  clearTimeout(cqTimer);
  $('cq').value = '';
  $('cqRes').hidden = true;
  $('cqRes').innerHTML = '';
  $('csearchBar').hidden = true;
}
$('csSearch').onclick = () => { $('chatSheet').hidden = true; $('csearchBar').hidden = false; $('cq').focus(); };
$('cqClose').onclick = closeCqSearch;

$('cq').oninput = e => {
  const q = e.target.value.trim();
  clearTimeout(cqTimer);
  if (q.length < 2) { $('cqRes').hidden = true; return; }
  cqTimer = setTimeout(() => runChatSearch(q), 300);
};

async function runChatSearch(q) {
  if (!activeChat) return;
  const chatId = activeChat.id;
  const pat = `%${q.replace(/[%_\\]/g, s => '\\' + s)}%`;
  const { data, error } = await sb.from('messages')
    .select('id, body, kind, created_at')
    .eq('chat_id', chatId).ilike('body', pat)
    .order('created_at', { ascending: false }).limit(50);
  // تجاهل النتائج إن تغيّر النص أو المحادثة أثناء الانتظار
  if (error || !activeChat || activeChat.id !== chatId || $('cq').value.trim() !== q) return;
  const box = $('cqRes');
  box.innerHTML = (data || []).map(m => `
    <div class="row" data-cq-id="${m.id}" data-cq-at="${m.created_at}">
      <div class="info"><div class="pv" style="white-space:normal">${snippetOf(m.body, q)}</div></div>
      <div class="meta"><span>${dayLabel(m.created_at)} ${timeOf(m.created_at)}</span></div>
    </div>`).join('') || `<div class="empty2"><span>لا توجد نتائج</span></div>`;
  box.hidden = false;
}

$('cqRes').onclick = e => {
  const r = e.target.closest('[data-cq-id]');
  if (!r) return;
  const id = r.dataset.cqId, at = r.dataset.cqAt;
  $('cqRes').hidden = true;
  jumpTo(id, at);
};

function focusMsg(id) {
  const el = document.querySelector(`#msgs .m[data-id="${id}"]`);
  if (!el) return scrollDown();
  el.scrollIntoView({ block: 'center' });
  el.classList.add('hl');
  setTimeout(() => el.classList.remove('hl'), 1600);
}

async function refreshPresence() {
  if (!activeChat?.other || activeChat.isGroup) return;
  const id = activeChat.id;
  const { data } = await sb.from('profiles').select('last_seen').eq('id', activeChat.other).maybeSingle();
  if (!activeChat || activeChat.id !== id) return;
  activeChat.lastSeen = data?.last_seen || null;
  if (!typingShowing) $('cSub').textContent = presenceText(activeChat.lastSeen);
}

// تحديث آخر ظهور لي كل دقيقة ما دام التطبيق مفتوحاً
async function beat() {
  if (!me || document.hidden || me.show_last_seen === false) return;
  const now = new Date().toISOString();
  const { error } = await sb.from('profiles').update({ last_seen: now }).eq('id', me.id);
  if (!error) me.last_seen = now;
}
setInterval(beat, 60000);
setInterval(refreshPresence, 60000);

// رسالة مرفق ملف: رابط قابل للتنزيل باسم الملف
function fileHtml(m) {
  const name = m.body || 'ملف';
  return `<a class="fbox" href="${esc(m.media_url)}" target="_blank" rel="noopener" download="${esc(name)}">
    <span class="fico">${I.file}</span><span class="fname">${esc(name)}</span></a>`;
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
  const st = m._local ? (m._state || 'pending') : '';
  const div = document.createElement('div');
  div.className = 'm ' + (mine ? 'me' : 'them') + (st ? ' ' + st : '');
  div.dataset.id = m.id;
  div.dataset.body = m.body || '';
  const sender = (!mine && activeChat?.isGroup) ? `<div class="sname">${esc(membersOf[m.sender_id]?.name || 'عضو')}</div>` : '';
  const media = m.kind === 'voice' && m.media_url ? vmHtml(m, mine)
    : (m.kind === 'image' && m.media_url) ? `<img class="mimg" src="${esc(m.media_url)}" alt="" loading="lazy">`
    : (m.kind === 'file' && m.media_url) ? fileHtml(m)
    : esc(m.body);
  const rq = m.reply_to ? (msgById.get(m.reply_to) || null) : null;
  const quote = m.reply_to ? `<div class="quote"><b>${esc(rq ? (rq.sender_id === me.id ? 'أنت' : (membersOf[rq.sender_id]?.name || '')) : '')}</b>${esc(rq ? kindText(rq) : 'رسالة')}</div>` : '';
  const content = quote + sender + media;
  const tickHtml = mine
    ? `<span class="tick${st === 'failed' ? ' failed' : ''}" data-tick="${m.id}">${st === 'failed' ? '!' : st === 'pending' ? '🕒' : '✓'}</span>`
    : '';
  const retryHtml = st === 'failed' ? RETRY : '';
  div.innerHTML = `${content}<div class="rx"></div><small>${timeOf(m.created_at)}${tickHtml}${retryHtml}</small>`;
  $('msgs').appendChild(div);
  if (m.kind === 'voice' && m.media_url && !m._local) loadVmDur(div);
}

function scrollDown() { const el = $('msgs'); el.scrollTop = el.scrollHeight; }

$('btnBack').onclick = () => {
  if (selectMode) { exitSelect(); return; }
  clearReply();
  if (typingCh) { sb.removeChannel(typingCh); typingCh = null; }
  activeChat = null;
  $('wrap').classList.remove('chat-open');
  $('chatView').hidden = true;
  $('empty').hidden = false;
  renderList();
};

$('openInfo').onclick = () => {
  if (!activeChat) return;
  if (activeChat.isGroup) renderGroupInfo();
  else renderDirectInfo();
};
$('infoClose').onclick = () => { $('infoModal').hidden = true; };

$('btnChatSearch').onclick = () => { $('chatSheet').hidden = false; };
$('csCancel').onclick = () => { $('chatSheet').hidden = true; };
$('chatSheet').onclick = e => { if (e.target === $('chatSheet')) $('chatSheet').hidden = true; };
$('csInfo').onclick = () => { $('chatSheet').hidden = true; $('openInfo').click(); };

/* ---------- تحديد عدة رسائل وحذفها ---------- */
function enterSelect(id) {
  selectMode = true;
  selected.clear();
  $('chead').hidden = true;
  $('selBar').hidden = false;
  toggleSel(id);
}
function exitSelect() {
  if (!selectMode && !selected.size) return;
  selectMode = false;
  selected.clear();
  document.querySelectorAll('#msgs .m.sel').forEach(el => el.classList.remove('sel'));
  $('selBar').hidden = true;
  $('chead').hidden = false;
}
function toggleSel(id) {
  if (selected.has(id)) selected.delete(id); else selected.add(id);
  document.querySelector(`#msgs .m[data-id="${id}"]`)?.classList.toggle('sel', selected.has(id));
  $('selCount').textContent = selected.size + ' محددة';
}
$('selCancel').onclick = exitSelect;
$('selDel').onclick = async () => {
  const ids = [...selected];
  if (!ids.length) return;
  const mine = ids.filter(id => msgById.get(id)?.sender_id === me.id);
  if (!mine.length) return toast('يمكنك حذف رسائلك فقط');
  if (!(await ask(`حذف ${mine.length} رسالة؟`))) return;
  const local = mine.filter(id => msgById.get(id)?._local);
  const remote = mine.filter(id => !msgById.get(id)?._local);
  for (const id of local) await outboxDel(id);
  if (remote.length) {
    const { error } = await sb.from('messages').delete().in('id', remote);
    if (error) return toast('تعذّر الحذف: ' + errText(error));
  }
  mine.forEach(id => { document.querySelector(`#msgs .m[data-id="${id}"]`)?.remove(); msgById.delete(id); });
  if (mine.length < ids.length) toast('تم حذف رسائلك فقط');
  exitSelect();
  loadChats().then(renderList);
};

/* الضغط المطوّل على الرسالة */
const msgsEl = $('msgs');
let pressX = 0, pressY = 0;
msgsEl.addEventListener('pointerdown', e => {
  if (selectMode) return;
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
  $('reactBar').hidden = !!m._local; // لا تفاعلات على رسالة لم تصل بعد
  $('shPin').hidden = !!m._local;    // لا تثبيت لرسالة لم تُرسل بعد
  if (!m._local) {
    const pinned = activeChat && getPins(activeChat.id).some(p => p.id === m.id);
    $('shPinT').textContent = pinned ? 'إلغاء التثبيت' : 'تثبيت';
  }
  $('sheet').hidden = false;
}
$('shCancel').onclick = () => { $('sheet').hidden = true; };
$('sheet').onclick = e => { if (e.target === $('sheet')) $('sheet').hidden = true; };
$('shPin').onclick = () => {
  $('sheet').hidden = true;
  const m = msgById.get(sheetId);
  if (m) togglePin(m);
};
$('shSelect').onclick = () => {
  $('sheet').hidden = true;
  if (sheetId) enterSelect(sheetId);
};
$('shCopy').onclick = async () => {
  const m = msgById.get(sheetId);
  $('sheet').hidden = true;
  try { await navigator.clipboard.writeText(m?.body || ''); } catch { toast('تعذّر النسخ'); }
};
$('shDelete').onclick = async () => {
  $('sheet').hidden = true;
  if (!(await ask('حذف هذه الرسالة؟'))) return;
  const m = msgById.get(sheetId);
  if (m?._local) {
    // رسالة لم تُرسل بعد: تُحذف من قائمة الانتظار فقط
    await outboxDel(sheetId);
  } else {
    const { error } = await sb.from('messages').delete().eq('id', sheetId);
    if (error) return toast('تعذّر الحذف: ' + errText(error));
  }
  document.querySelector(`#msgs .m[data-id="${sheetId}"]`)?.remove();
  msgById.delete(sheetId);
  // إزالة الرسالة من المثبتات إن كانت مثبتة
  if (activeChat) {
    const pins = getPins(activeChat.id);
    if (pins.some(p => p.id === sheetId)) {
      setPins(activeChat.id, pins.filter(p => p.id !== sheetId));
      renderPinBar();
    }
  }
};

/* ---------- قائمة الانتظار دون إنترنت (IndexedDB) ---------- */
const RETRY = '<button type="button" class="retry">إعادة الإرسال</button>';
let dbPromise = null, flushing = false, flushAgain = false, flushTimer = null;

function outboxDb() {
  if (!dbPromise) dbPromise = new Promise((res, rej) => {
    const req = indexedDB.open('lmlm-outbox', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('outbox', { keyPath: 'localId' });
    req.onsuccess = () => res(req.result);
    req.onerror = () => rej(req.error);
  });
  return dbPromise;
}
const idbReq = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
async function outboxStore(mode) { return (await outboxDb()).transaction('outbox', mode).objectStore('outbox'); }
async function outboxAll() {
  const all = await idbReq((await outboxStore('readonly')).getAll());
  return all.filter(i => i.sender_id === me?.id).sort((a, b) => a.created.localeCompare(b.created));
}
async function outboxGet(id) { return idbReq((await outboxStore('readonly')).get(id)); }
async function outboxPut(item) { return idbReq((await outboxStore('readwrite')).put(item)); }
async function outboxDel(id) { return idbReq((await outboxStore('readwrite')).delete(id)); }

// روابط مؤقتة للملفات المنتظرة لعرضها قبل رفعها
const blobUrls = new Map();
function pendingMediaUrl(p) {
  if (p.media_url) return p.media_url;
  if (!p.blob) return null;
  if (!blobUrls.has(p.localId)) blobUrls.set(p.localId, URL.createObjectURL(p.blob));
  return blobUrls.get(p.localId);
}

const localRow = p => ({
  id: p.localId, chat_id: p.chat_id, sender_id: p.sender_id, kind: p.kind || 'text',
  body: p.body || null, media_url: p.kind && p.kind !== 'text' ? pendingMediaUrl(p) : null,
  reply_to: p.reply_to, created_at: p.created, _local: true,
  _state: p.status === 'failed' ? 'failed' : 'pending',
});

function setLocalState(id, state) {
  const m = msgById.get(id);
  if (m) m._state = state;
  const el = document.querySelector(`#msgs .m[data-id="${id}"]`);
  if (!el) return;
  el.classList.toggle('pending', state === 'pending');
  el.classList.toggle('failed', state === 'failed');
  const t = el.querySelector('.tick');
  if (t) {
    t.textContent = state === 'failed' ? '!' : '🕒';
    t.classList.toggle('failed', state === 'failed');
  }
  el.querySelector('.retry')?.remove();
  if (state === 'failed') el.querySelector('small')?.insertAdjacentHTML('beforeend', RETRY);
}

// تحويل الرسالة المحلية إلى رسالة مؤكدة من الخادم
function confirmLocal(row) {
  if (!activeChat || activeChat.id !== row.chat_id) return;
  if (!seen.has(row.id)) { appendMsg(row); return; }
  msgById.set(row.id, row);
  const el = document.querySelector(`#msgs .m[data-id="${row.id}"]`);
  if (el) {
    el.classList.remove('pending', 'failed');
    el.querySelector('.retry')?.remove();
    const t = el.querySelector('.tick');
    if (t) { t.textContent = '✓'; t.classList.remove('failed'); }
  }
  updateTicks();
}

const extOf = mime => mime.includes('png') ? 'png' : mime.includes('webm') ? 'webm' : mime.includes('mp4') ? 'm4a' : 'jpg';
// امتداد الملف المستند من اسمه الأصلي
const fileExt = name => {
  if (!name || !name.includes('.')) return 'bin';
  const e = name.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 8);
  return e || 'bin';
};

async function markFailed(item) {
  item.status = 'failed';
  item.attempts = (item.attempts || 0) + 1;
  await outboxPut(item);
  setLocalState(item.localId, 'failed');
  return false;
}

async function sendItem(item) {
  setLocalState(item.localId, 'pending');
  const isMedia = item.kind === 'image' || item.kind === 'voice' || item.kind === 'file';

  // الملفات تُرفع أولاً، ويُحفظ رابطها حتى لا تُرفع مرة أخرى عند إعادة المحاولة
  if (isMedia && !item.media_url) {
    const ext = item.kind === 'file' ? fileExt(item.body) : extOf(item.mime);
    const path = `${item.sender_id}/${item.kind}-${item.localId}.${ext}`;
    const { error: ue } = await sb.storage.from('media').upload(path, item.blob, { contentType: item.mime.split(';')[0] });
    if (ue) return markFailed(item);
    item.media_url = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
    await outboxPut(item);
  }

  // الصور والصوت بلا نص، والملف يحمل اسمه، والنص يحمل نصه
  const bodyOut = (item.kind === 'image' || item.kind === 'voice') ? null : item.body;
  const { data, error } = await sb.from('messages').insert({
    id: item.localId, chat_id: item.chat_id, sender_id: item.sender_id, kind: item.kind || 'text',
    body: bodyOut, media_url: item.media_url || null,
    reply_to: item.reply_to, created_at: item.created,
  }).select().single();
  // 23505 = الرسالة موجودة مسبقاً على الخادم (أُرسلت في محاولة سابقة)، فنعدّها ناجحة
  if (error && error.code !== '23505') return markFailed(item);
  if (!(await outboxGet(item.localId))) return true; // حُذفت محلياً أثناء الإرسال

  const row = data || {
    id: item.localId, chat_id: item.chat_id, sender_id: item.sender_id, kind: item.kind || 'text',
    body: bodyOut, media_url: item.media_url || null,
    reply_to: item.reply_to, created_at: item.created,
  };
  await outboxDel(item.localId);
  blobUrls.delete(item.localId);
  confirmLocal(row);
  pushTo({ type: 'msg', chat_id: item.chat_id, title: me.name, body: kindText(item).slice(0, 120) });
  return true;
}

async function flushOutbox() {
  if (!me) return;
  if (flushing) { flushAgain = true; return; }
  flushing = true;
  clearTimeout(flushTimer);
  let sent = 0;
  try {
    for (const item of await outboxAll()) {
      if (!navigator.onLine) break;
      if (await sendItem(item)) sent++;
    }
  } catch (e) { console.warn('outbox', e); }
  flushing = false;
  if (sent) { await loadChats(); renderList(); }
  if (flushAgain) { flushAgain = false; return flushOutbox(); }
  const left = await outboxAll().catch(() => []);
  if (left.length) {
    const attempts = Math.max(1, ...left.map(i => i.attempts || 1));
    flushTimer = setTimeout(flushOutbox, Math.min(60000, 4000 * attempts));
  }
}

window.addEventListener('online', flushOutbox);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) { flushOutbox(); beat(); refreshPresence(); }
});
setInterval(flushOutbox, 15000);

msgsEl.addEventListener('click', e => {
  if (e.target.closest('.retry')) { flushOutbox(); return; }
  const bubble = e.target.closest('.m');
  if (selectMode && bubble) { toggleSel(bubble.dataset.id); return; }
  // أزرار تشغيل الرسالة الصوتية وموجتها
  const vm = e.target.closest('.vm');
  if (vm && (e.target.closest('.vmplay') || e.target.closest('.wave'))) { playVm(vm); return; }
  const im = e.target.closest('.mimg');
  if (im) { $('lbImg').src = im.src; $('lightbox').hidden = false; }
});

// إدخال رسالة (نص أو ملف) في قائمة الانتظار ثم عرضها فوراً
async function queueItem(item) {
  await outboxPut(item);
  appendMsg(localRow(item));
  scrollDown();
  loadChats().then(renderList);
  flushOutbox();
}

// إرسال نص (مع الرد إن وُجد)
function queueText(text, replyId = null) {
  if (!activeChat) return;
  queueItem({
    localId: crypto.randomUUID(), chat_id: activeChat.id, sender_id: me.id, kind: 'text',
    body: text.slice(0, 4000), reply_to: replyId, created: new Date().toISOString(),
    status: 'pending', attempts: 0,
  });
}

// إرسال صورة أو صوت
async function queueMedia(kind, blob, mime) {
  if (!activeChat) return;
  queueItem({
    localId: crypto.randomUUID(), chat_id: activeChat.id, sender_id: me.id, kind,
    blob, mime, body: null, reply_to: null, created: new Date().toISOString(),
    status: 'pending', attempts: 0,
  });
}

// إرسال ملف (مستند)
function queueFile(file) {
  if (!activeChat) return;
  if (file.size > 20 * 1024 * 1024) return toast('الحد الأقصى للملف 20 ميغابايت');
  queueItem({
    localId: crypto.randomUUID(), chat_id: activeChat.id, sender_id: me.id, kind: 'file',
    blob: file, mime: file.type || 'application/octet-stream', body: file.name.slice(0, 200),
    reply_to: null, created: new Date().toISOString(), status: 'pending', attempts: 0,
  });
}

$('sendForm').onsubmit = e => {
  e.preventDefault();
  const text = $('msgInput').value.trim();
  if (!text || !activeChat) return;
  $('msgInput').value = '';
  const replyId = replyTo?.id || null;
  clearReply();
  queueText(text, replyId);
};

/* ---------- المرفقات: المعرض والمستندات وجهات الاتصال والموقع ---------- */
$('attachBtn').onclick = () => { if (activeChat) $('attachSheet').hidden = false; };
$('attCancel').onclick = () => { $('attachSheet').hidden = true; };
$('attachSheet').onclick = e => {
  if (e.target === $('attachSheet')) { $('attachSheet').hidden = true; return; }
  const b = e.target.closest('[data-att]');
  if (!b) return;
  $('attachSheet').hidden = true;
  const a = b.dataset.att;
  if (a === 'gallery') $('imgInput').click();
  else if (a === 'doc') $('docInput').click();
  else if (a === 'contact') shareContact();
  else if (a === 'location') shareLocation();
};

async function shareContact() {
  if (!('contacts' in navigator) || !navigator.contacts?.select) {
    return toast('مشاركة جهات الاتصال متاحة في Chrome على Android فقط');
  }
  try {
    const [c] = await navigator.contacts.select(['name', 'tel'], { multiple: false });
    if (!c) return;
    const name = (c.name || [])[0] || 'جهة اتصال';
    const tel = (c.tel || []).join(' · ');
    queueText(`👤 ${name}${tel ? '\n' + tel : ''}`);
  } catch { /* أغلق المستخدم النافذة */ }
}

function shareLocation() {
  if (!navigator.geolocation) return toast('الموقع غير متاح في هذا المتصفح');
  navigator.geolocation.getCurrentPosition(p => {
    const la = p.coords.latitude.toFixed(6), lo = p.coords.longitude.toFixed(6);
    queueText(`📍 موقعي\nhttps://maps.google.com/?q=${la},${lo}`);
  }, () => toast('اسمح للتطبيق بالوصول إلى موقعك'), { enableHighAccuracy: true, timeout: 10000 });
}

$('docInput').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) queueFile(f); };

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
  dlog('RING', 'start');
}
function stopRing() {
  if (ringInterval) dlog('RING', 'stop');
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
async function sendImage(file) {
  if (!activeChat || !file) return;
  let blob = file;
  try { blob = (await shrink(file)) || file; } catch {}
  await queueMedia('image', blob, blob.type || 'image/jpeg');
}
$('imgInput').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) sendImage(f); };
// زر الكاميرا يفتح الكاميرا مباشرة، ثم تُرسل الصورة الملتقطة
$('camBtn').onclick = () => { if (activeChat) $('camInput').click(); };
$('camInput').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) sendImage(f); };
$('lightbox').onclick = () => { $('lightbox').hidden = true; };
msgsEl.addEventListener('contextmenu', e => e.preventDefault());
msgsEl.addEventListener('selectstart', e => e.preventDefault());
$('reactBar').onclick = e => {
  const b = e.target.closest('[data-emo]');
  if (!b || !sheetId) return;
  const id = sheetId;
  $('sheet').hidden = true;
  toggleReact(id, b.dataset.emo);
};

/* ---------- الرد وإعادة التوجيه والمغادرة ومؤشر الكتابة ---------- */
let replyTo = null, typingCh = null, typingClear = null, lastTyping = 0;

function clearReply() { replyTo = null; $('replyBar').hidden = true; }
$('rbClose').onclick = clearReply;

$('shReply').onclick = () => {
  const m = msgById.get(sheetId);
  $('sheet').hidden = true;
  if (!m) return;
  replyTo = m;
  $('rbName').textContent = m.sender_id === me.id ? 'أنت' : (membersOf[m.sender_id]?.name || activeChat?.title || '');
  $('rbText').textContent = kindText(m);
  $('replyBar').hidden = false;
  $('msgInput').focus();
};

$('shForward').onclick = () => {
  const m = msgById.get(sheetId);
  $('sheet').hidden = true;
  if (m) openForward(m);
};
function openForward(m) {
  const others = chatList.filter(c => c.id !== activeChat?.id);
  $('fwdList').innerHTML = others.map(c => `
    <div class="row" data-fwd="${c.id}" style="min-height:58px">${avatarHtml(c.title, c.photo, 'small')}
      <div class="info"><div class="nm">${esc(c.title)}</div></div></div>`).join('')
    || emptyHtml(I.chat, 'لا توجد محادثات أخرى', '');
  $('fwdList').onclick = async e => {
    const r = e.target.closest('[data-fwd]');
    if (!r || !once('fwd:' + r.dataset.fwd, 1500)) return;
    const row = { chat_id: r.dataset.fwd, sender_id: me.id, kind: m.kind, body: m.body || null, media_url: m.media_url || null };
    const { error } = await sb.from('messages').insert(row);
    if (error) { toast('تعذّر التوجيه: ' + errText(error)); return; }
    $('fwdModal').hidden = true;
    toast('تم التوجيه');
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

function openTyping(id) {
  if (typingCh) sb.removeChannel(typingCh);
  typingCh = sb.channel('typing-' + id)
    .on('broadcast', { event: 'typing' }, ({ payload }) => {
      if (!payload || payload.uid === me.id || !activeChat) return;
      typingShowing = true;
      $('cSub').textContent = payload.name + ' يكتب الآن…';
      clearTimeout(typingClear);
      typingClear = setTimeout(() => {
        typingShowing = false;
        if (activeChat) $('cSub').textContent = activeChat.isGroup ? 'مجموعة' : presenceText(activeChat.lastSeen);
      }, 3000);
    })
    .subscribe();
}
function sendTyping() {
  if (!typingCh || Date.now() - lastTyping < 2500) return;
  lastTyping = Date.now();
  typingCh.send({ type: 'broadcast', event: 'typing', payload: { uid: me.id, name: me.name } });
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
  $('infoBody').innerHTML = `
    ${avatarHtml(activeChat.title, activeChat.photo, 'big')}
    <b style="font-size:19px">${esc(activeChat.title)}</b>
    ${i.code ? `<div class="info-line">#${esc(i.code)}</div>` : ''}
    ${i.bio ? `<div class="info-line">${esc(i.bio)}</div>` : ''}
    ${i.city ? `<div class="info-line">${I.pin} ${esc(i.city)}</div>` : ''}
    ${i.link ? `<div class="info-line">${I.link} ${esc(i.link)}</div>` : ''}
    <button class="btn ghost" id="blkBtn" style="margin-top:10px">${blocked ? 'إلغاء الحظر' : 'حظر هذا المستخدم'}</button>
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
  if (m) m.content = dark ? '#0b1d3f' : '#0a2a66';
  applyChatBg();
}
function cycleTheme() {
  const order = ['light', 'dark', 'system'];
  localStorage.setItem('theme', order[(order.indexOf(themeLevel()) + 1) % order.length]);
  applyTheme();
}
// يتابع تغيّر إعداد الجهاز إذا كان الوضع "حسب الجهاز"
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if (themeLevel() === 'system') applyTheme(); });

/* ---------- استعادة كلمة المرور ---------- */
$('forgot').onclick = async () => {
  const email = $('lEmail').value.trim();
  if (!email) { $('authErr').textContent = 'اكتب بريدك الإلكتروني في الحقل أعلاه أولاً'; return; }
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: APP_URL });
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
    if (!m || m._local) return; // الرسائل المنتظرة لا تُحدَّث حالة قراءتها
    const read = Date.parse(m.created_at) <= readAt;
    t.textContent = read ? '✓✓' : '✓';
    t.classList.toggle('read', read);
  });
}

/* ---------- تسجيل الرسائل الصوتية ---------- */
let recorder = null, recChunks = [], recStart = 0, recTimer = null, recCancelled = false;
const fmtDur = ms => {
  if (!Number.isFinite(ms) || ms < 0) ms = 0;
  const s = Math.floor(ms / 1000);
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
};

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
    await queueMedia('voice', new Blob(recChunks, { type: blobType }), blobType);
  };
  recStart = Date.now();
  recorder.start();
  $('micBtn').classList.add('rec');
  $('recBar').hidden = false;
  $('recTime').textContent = '0:00';
  recTimer = setInterval(() => { $('recTime').textContent = fmtDur(Date.now() - recStart); }, 500);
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
    .subscribe(s => dlog('CH', 'own channel ' + s));
}

function openOut(peerId) {
  return new Promise((resolve, reject) => {
    if (outCh) sb.removeChannel(outCh);
    outCh = sb.channel('call-' + peerId);
    const timer = setTimeout(() => { dlog('ERROR', 'openOut timeout'); reject(new Error('timeout')); }, 10000);
    outCh.subscribe(status => {
      dlog('CH', 'out ' + status);
      if (status === 'SUBSCRIBED') { clearTimeout(timer); resolve(); }
      else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') { clearTimeout(timer); reject(new Error(status)); }
    });
  });
}

const sendSig = payload => {
  dlog('SEND', payload.kind);
  return outCh?.send({ type: 'broadcast', event: 'sig', payload: { ...payload, from: me.id, fromName: me.name } });
};

async function quickSend(peerId, payload) {
  dlog('SEND', 'quick ' + payload.kind + ' -> ' + peerId);
  const ch = sb.channel('call-' + peerId);
  await new Promise(r => ch.subscribe(s => { if (s === 'SUBSCRIBED') r(); }));
  await ch.send({ type: 'broadcast', event: 'sig', payload: { ...payload, from: me.id, fromName: me.name } });
  sb.removeChannel(ch);
}

async function getMedia(type) {
  dlog('MEDIA', 'request ' + type);
  try {
    const s = await navigator.mediaDevices.getUserMedia({ audio: true, video: type === 'video' ? { facingMode: 'user' } : false });
    dlog('MEDIA', 'ok tracks=' + s.getTracks().length);
    return s;
  } catch (e) {
    dlog('ERROR', 'getUserMedia ' + (e.name || '') + ' ' + (e.message || ''));
    throw e;
  }
}

function createPc() {
  pc = new RTCPeerConnection(ICE);
  dlog('PC', 'created');
  pc.onicecandidate = e => { if (e.candidate) sendSig({ kind: 'ice', candidate: e.candidate }); };
  pc.ontrack = e => { dlog('PC', 'track'); $('rVideo').srcObject = e.streams[0]; };
  pc.onconnectionstatechange = () => {
    if (!pc) return;
    dlog('PC', 'state ' + pc.connectionState);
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
  dlog('UI', 'callScreen shown: ' + stateText);
}

async function startCall(type, target) {
  dlog('UI', 'startCall ' + type);
  if (pc) { dlog('CALL', 'startCall ignored: pc exists'); return; }
  const t = target || (activeChat?.other ? { id: activeChat.other, name: activeChat.title } : null);
  if (!t) { dlog('CALL', 'no target'); return; }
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
    if (!remoteSet) { dlog('CALL', 'no answer 35s'); toast('لم يرد الطرف الآخر، أو هو غير متصل الآن'); endCall(true, 'missed'); }
  }, 35000);
}

async function flushIce() {
  dlog('ICE', 'flush ' + pendingIce.length);
  for (const c of pendingIce) { await pc.addIceCandidate(c).catch(() => {}); }
  pendingIce = [];
}

async function onSignal(p) {
  if (!p || p.from === me.id) return;
  dlog('SIG', { kind: p.kind, from: p.from, ct: p.callType || '' });
  if (p.kind === 'invite') {
    if (pc || pendingOffer || blockedIds.has(p.from)) { dlog('CALL', 'invite auto-declined busy/blocked'); quickSend(p.from, { kind: 'decline' }); return; }
    pendingOffer = p;
    peer = { id: p.from, name: p.fromName };
    callType = p.callType;
    $('iPeer').textContent = p.fromName;
    $('iType').textContent = p.callType === 'video' ? 'مكالمة فيديو واردة' : 'مكالمة صوتية واردة';
    $('incoming').hidden = false;
    dlog('UI', 'incoming overlay shown');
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
    dlog('CALL', 'remote ended');
    if (pendingOffer) addNotif('call', pendingOffer.fromName, 'مكالمة فائتة', pendingOffer.from, pendingOffer.callId || null);
    endCall(false);
  }
}

async function acceptCall() {
  dlog('UI', 'GREEN accept pressed');
  const p = pendingOffer;
  if (!p) { dlog('CALL', 'accept but no pendingOffer'); return; }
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
  dlog('CALL', 'end notify=' + notify + ' reason=' + (reason || ''));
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

$('btnCallA').onclick = () => { dlog('UI', 'header audio call btn'); startCall('audio'); };
$('btnCallV').onclick = () => { dlog('UI', 'header video call btn'); startCall('video'); };
$('cEnd').onclick = () => { dlog('UI', 'end btn'); endCall(true); };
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
$('iAccept').onclick = () => acceptCall();
$('iDecline').onclick = () => {
  dlog('UI', 'RED decline pressed');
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

/* ---------- إضافة صديق: مراسلة فورية أو حفظ في الجهات ---------- */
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
  if (!q) { out.textContent = 'اكتب رقماً أو بريداً'; return; }
  out.textContent = 'جارٍ البحث...';
  const { data, error } = await sb.rpc('find_user', { q });
  if (error) { out.textContent = 'خطأ: ' + errText(error); return; }
  const u = (data || [])[0];
  if (!u) {
    // الرقم غير مسجل: لا يمكن مراسلته داخل التطبيق، لذا نعرض دعوته
    out.innerHTML = `<div class="info-line" style="margin:8px 0">هذا الرقم غير مسجّل في LMLM بعد.</div>
      <button class="btn ghost" id="inviteBtn">دعوته عبر تطبيقات الجوال</button>`;
    $('inviteBtn').onclick = shareApp;
    return;
  }
  if (u.id === me.id) { out.textContent = 'هذا رقمك أنت'; return; }
  const isContact = contactList.some(c => c.id === u.id);
  out.innerHTML = `<div class="row" style="padding:6px 0">${avatarHtml(u.name, u.photo)}
    <div class="info"><div class="nm">${esc(u.name)}</div><div class="pv">#${esc(u.code)}</div></div></div>
    <div style="display:flex;gap:8px;margin-top:8px">
      <button class="btn" id="msgUser" style="margin:0;flex:1">مراسلة</button>
      <button class="btn ghost" id="saveUser" style="margin:0;flex:1" ${isContact ? 'disabled' : ''}>${isContact ? 'محفوظ في الجهات' : 'حفظ في الجهات'}</button>
    </div>`;
  $('msgUser').onclick = () => {
    $('findModal').hidden = true;
    tab = 'chats';
    openDirect(u.id, u.name, u.photo);
  };
  $('saveUser').onclick = async () => {
    if (!once('save:' + u.id)) return;
    const { error: e2 } = await sb.from('contacts').insert({ owner_id: me.id, contact_id: u.id });
    if (e2) { toast('تعذّر الحفظ: ' + errText(e2)); return; }
    toast('تم حفظ الجهة');
    await loadContacts();
    $('saveUser').textContent = 'محفوظ في الجهات';
    $('saveUser').disabled = true;
    renderList();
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
        // إن كانت الرسالة لنا وما زالت منتظرة محلياً نؤكدها، وإلا نضيفها
        if (seen.has(m.id)) confirmLocal(m); else appendMsg(m);
        scrollDown();
        markRead();
        updateTicks();
      }
      loadChats().then(() => {
        renderList();
        if (m.sender_id !== me.id && !viewing && !cmHas('mutes', m.chat_id)) {
          const c = chatList.find(x => x.id === m.chat_id);
          addNotif('msg', c?.title || 'رسالة جديدة', kindText(m), m.chat_id, 'm:' + m.id);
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
applyFs();
applyTheme();
start();
