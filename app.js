{
const START = new Date(2026, 11, 21);
const DN = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
const MON = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const KEY = 'ucakplan.v1';
let S = {done: {}, known: {}, again: {}, txt: {}};
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* Tema: açık (varsayılan), koyu, sistem */
const THEME_KEY = 'ucakplan.theme';
function setTheme(t) {
 document.documentElement.setAttribute('data-theme', t);
 try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
 const sel = document.getElementById('themeSel'); if (sel) sel.value = t;
 const dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
 document.querySelector('meta[name=theme-color]').setAttribute('content', dark ? '#0e1014' : '#ffffff');
}
setTheme(document.documentElement.getAttribute('data-theme') || 'light');
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => setTheme(document.documentElement.getAttribute('data-theme')));

const day0 = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const weekStart = i => addD(START, i * 7);
const fmt = d => d.getDate() + ' ' + MON[d.getMonth()];
const range = s => { const e = addD(s, 6); return s.getMonth() === e.getMonth() ? s.getDate() + '–' + fmt(e) : fmt(s) + ' – ' + fmt(e); };
const today = day0(new Date());
const todayIdx = Math.max(0, Math.min(W.length - 1, Math.floor((today - START) / 864e5 / 7)));
let cur = todayIdx;

const lessonOf = i => W[i].L >= 0 ? LESSONS[W[i].L] : null;
const words = i => W[i].v.map(s => { const [en, tr, ex] = s.split('|'); return {en, tr, ex}; });
const DUR = ['45 dk', '30 dk', '45 dk', '45 dk', 'Serbest', '~2 saat', '~1 saat'];
const tagOf = b => b === 'eng' ? 'İngilizce' : b === 'mev' ? 'Mevzuat' : b[0] === 'g' ? 'GTMSA' : b[0] === 'u' ? 'USA' : 'Kitap';

function tasks(i) {
 const w = W[i], L = lessonOf(i), last = i === W.length - 1;
 const conj = L ? 'Dil dersi: ' + L.t + '. Açıklamayı oku, 4 soruyu çöz' : 'Dil tekrarı: önceki haftaların karışık quizi';
 const build = L ? 'Cümle kur: dil dersindeki alıştırmaları yaz' : 'Zorlandığın 2 bağlaçla 3\'er cümle yaz';
 const base = last ? [
  ['Oku: ' + w.a, 'Bugünün kelimeleri: 1–5'],
  ['Kendini İngilizce tanıt: okulun, bölümün, neden teknisyen olmak istediğin (5 cümle)', 'Dünkü notlara 10 dk göz at'],
  ['Oku: ' + w.c, 'Bugünün kelimeleri: 6–10'],
  ['Mülakat cümleleri: "I am interested in…", "I have studied…" ile 5 cümle', 'Tüm haftaların kelime quizini bir kez çöz'],
  ['Dinlen'],
  ['18 haftanın en zor 3 konusunu 1\'er sayfada özetle', 'Tanıtım metnini Claude\'a gönder, düzeltilmiş halini çalış'],
  ['Dil karışık quizi', 'Staj için soru listesi hazırla']
 ] : [
  ['Oku: ' + w.a + ', 5 madde not çıkar', 'Bugünün kelimeleri: 1–5'],
  [conj, 'Pazartesi notlarına 10 dk göz at'],
  ['Oku: ' + w.c + ', 5 madde not çıkar', 'Bugünün kelimeleri: 6–10'],
  ['İngilizce kitap: ' + w.e + '. Bir okuma parçası ve alıştırmaları', build],
  ['Dinlen. İstersen 10 dk kelime kartı'],
  ['Haftanın ünitesini toparla: ' + w.t, 'Ünite sonundaki ölçme ve değerlendirme sorularını çöz', 'Haftanın kelimeleriyle 5 cümle yaz ve Claude\'a gönder'],
  ['Kelime quizi + dil quizi', 'Zorlandığın 3 şeyi not et. Öğleden sonra serbest']
 ];
 const lt = L ? L.t : 'önceki bağlaçlar';
 return base.map((t, d) => (DETAIL[i + '-' + d] && DETAIL[i + '-' + d].tasks ? DETAIL[i + '-' + d].tasks.map(x => x.replace('{L}', lt)) : t));
}
const tkey = (i, d, j) => i + '-' + d + '-' + j;
const isFree = d => d === 4;
function prog(i, d) {
 let n = 0, k = 0;
 const ds = d === undefined ? [0, 1, 2, 3, 5, 6] : [d];
 const T = tasks(i);
 ds.forEach(x => { if (isFree(x)) return; T[x].forEach((_, j) => { n++; if (S.done[tkey(i, x, j)]) k++; }); });
 return [k, n];
}
function allProg() { let k = 0, n = 0; W.forEach((_, i) => { const [a, b] = prog(i); k += a; n += b; }); return [k, n]; }
const pct = (k, n) => n ? Math.round(k / n * 100) : 0;
const mainReads = det => (det && det.read ? det.read.filter(r => !r.skim) : []);
const pagesOf = det => {
 const rs = mainReads(det), tg = [...new Set(rs.map(r => tagOf(r.b)))];
 if (tg.length < 2) return rs.map(r => 's. ' + r.f + '–' + r.t).join(', ');
 return tg.map(t => t + ' s. ' + rs.filter(r => tagOf(r.b) === t).map(r => r.f + '–' + r.t).join(', ')).join(' · ');
};

/* Hafta */
const short = t => t.split(/:| · /)[0].trim();
function dayTopic(i, d) {
 const det = DETAIL[i + '-' + d], L = lessonOf(i);
 if (isFree(d)) return 'Serbest';
 const reads = mainReads(det);
 if (reads.length) {
  const seen = new Map();
  reads.forEach(r => { const tg = tagOf(r.b); if (!seen.has(tg)) seen.set(tg, short(r.title)); });
  const nice = t => t === t.toUpperCase() ? t.charAt(0) + t.slice(1).toLowerCase() : t;
  if (seen.size === 1 && seen.has('İngilizce')) return 'İngilizce: ' + nice(seen.get('İngilizce'));
  if (seen.size === 1) return [...seen.values()][0];
  return [...seen].map(([tg, t]) => tg + ': ' + nice(t)).join(' · ');
 }
 if (d === 1) return 'Dil dersi: ' + (L ? L.t : 'karışık tekrar');
 if (d === 6) return 'Kelime ve dil quizi';
 if (d === 3) return 'İngilizce kitap';
 return d === 0 ? W[i].a : d === 2 ? W[i].c : 'Haftanın tekrarı';
}
function hero() {
 const s = weekStart(cur), [k, n] = prog(cur);
 $('#hEye').textContent = (cur + 1) + '. hafta · ' + range(s);
 $('#hTitle').textContent = W[cur].t;
 $('#hBar').style.width = pct(k, n) + '%';
 $('#hPct').textContent = k + ' / ' + n + ' görev tamam';
 $('#prevW').style.visibility = cur > 0 ? '' : 'hidden';
 $('#nextW').style.visibility = cur < W.length - 1 ? '' : 'hidden';
}
function renderWeek() {
 const s = weekStart(cur);
 $('#days').innerHTML = DN.map((dn, d) => {
  const dt = addD(s, d), isT = dt.getTime() === today.getTime(), [k, n] = prog(cur, d);
  const dot = isFree(d) ? '' : '<span class="dot' + (k === n ? ' ok' : k ? ' half' : '') + '" aria-label="' + k + '/' + n + '"></span>';
  return '<li><a href="#gun-' + cur + '-' + d + '" class="' + (isT ? 'today' : '') + (isFree(d) ? ' free' : '') + '"><span class="dn">' + dn + '<small>' + (isT ? 'Bugün' : fmt(dt)) + '</small></span><span class="tx">' + esc(dayTopic(cur, d)) + '</span>' + dot + '</a></li>';
 }).join('');
}

/* Gün */
let dayW = 0, dayD = 0;
const md = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
function pagesHtml(r) {
 const b = BOOKS[r.b], w = b.w || 990, h = b.h || 1383, out = [];
 for (let n = r.f; n <= r.t; n++) out.push('<figure class="pg"><span class="crop" style="aspect-ratio:' + w + '/' + h + '"><img loading="lazy" src="' + b.src(n) + '" alt="Sayfa ' + n + '" width="' + w + '" height="' + h * SHEET + '" style="top:-' + (n % SHEET) * 100 + '%"></span></figure>');
 return out.join('');
}
function wordList(list) {
 return '<ul class="words">' + list.map(v => '<li><b lang="en">' + esc(v.en) + '</b> <span>– ' + esc(v.tr) + '</span>' + (v.ex ? '<p lang="en">' + esc(v.ex) + '</p>' : '') + '</li>').join('') + '</ul>';
}
function renderDay() {
 const i = dayW, d = dayD, w = W[i], det = DETAIL[i + '-' + d] || {}, T = tasks(i)[d], dt = addD(weekStart(i), d), L = lessonOf(i), wl = words(i);
 const P = [];
 if (isFree(d)) P.push('<div class="part"><p>Bugün dinlen. İstersen 10 dakika <a href="#kelimeler">kelime kartlarına</a> bak.</p></div>');
 else P.push('<div class="part"><h2>Yapılacaklar</h2><div class="check">' + T.map((t, j) => '<label><input type="checkbox" data-k="' + tkey(i, d, j) + '"' + (S.done[tkey(i, d, j)] ? ' checked' : '') + '><span>' + esc(t) + '</span></label>').join('') + '</div></div>');

 if (det.read) {
  P.push('<div class="part"><h2>Kitap sayfaları</h2>' + det.read.map(r =>
   '<details class="rd"><summary>' + esc(short(r.title)) + (r.skim ? ' (isteğe bağlı)' : '') + ' <span>s. ' + r.f + '–' + r.t + '</span></summary>' + pagesHtml(r) + '</details>').join('') + '</div>');
 } else if (!isFree(d) && (d === 0 || d === 2 || d === 3 || d === 5)) {
  P.push('<div class="part"><div class="note">Bu günün sayfaları henüz eklenmedi. Sohbete "' + (i + 1) + '. haftanın sayfalarını ekle" yazman yeterli.</div></div>');
 }
 if (det.sum) {
  const tw = (det.terms || []).map(s => s.split('|')).concat((det.words || []).filter(x => wl[x]).map(x => [wl[x].en, wl[x].tr])).filter((p, j, a) => a.findIndex(q => q[0].toLowerCase() === p[0].toLowerCase()) === j);
  P.push('<div class="part"><h2>A4 notu</h2><article class="a4" id="a4">' +
   det.sum.map(([h, ps]) => '<h3>' + esc(h) + '</h3><ul>' + ps.map(p => '<li>' + md(p) + '</li>').join('') + '</ul>').join('') +
   (det.memo ? '<p class="memo"><b>Akılda kalsın:</b> ' + md(det.memo) + '</p>' : '') +
   (tw.length ? '<h3>Kelimeler</h3><ul>' + tw.map(([en, tr]) => '<li><b lang="en">' + esc(en) + '</b> – ' + esc(tr) + '</li>').join('') + '</ul>' : '') +
   '</article><p style="margin:10px 0 0"><a href="#" id="a4print" class="muted" style="font-size:14px">Yazdır</a></p></div>');
 } else {
  const wi = d === 0 ? [0, 1, 2, 3, 4] : d === 2 ? [5, 6, 7, 8, 9] : null;
  if (wi && !isFree(d)) P.push('<div class="part"><h2>Kelimeler</h2>' + wordList(wi.filter(x => wl[x]).map(x => wl[x])) + '</div>');
 }
 if (d === 1 || det.lesson) P.push('<div class="part"><h2>Dil dersi: ' + esc(L ? L.t : 'karışık tekrar') + '</h2><div id="inLesson"></div></div>');
 if (d === 3 || det.build) P.push('<div class="part"><h2>Cümle kur</h2><div id="inBuild"></div></div>');
 if (d === 6 || det.quiz) P.push('<div class="part"><h2>Quiz</h2><div class="row"><a class="btn p" href="#kelimeler" data-vw="' + i + '" data-quiz="1">Kelime quizi</a><a class="btn" href="#dil" data-lw="' + i + '">Dil quizi</a></div></div>');

 const pd = d > 0 ? [i, d - 1] : i > 0 ? [i - 1, 6] : null, nd = d < 6 ? [i, d + 1] : i < W.length - 1 ? [i + 1, 0] : null;
 $('#dayBox').innerHTML = '<a class="back" href="#bu-hafta" data-back="' + i + '">‹ ' + (i + 1) + '. hafta</a>' +
  '<h1>' + DN[d] + ', ' + fmt(dt) + '</h1><p class="dsub">' + esc(dayTopic(i, d)) + ' · ' + DUR[d] + '</p>' + P.join('') +
  '<div class="pager">' + (pd ? '<a href="#gun-' + pd[0] + '-' + pd[1] + '">‹ ' + DN[pd[1]] + '</a>' : '<span></span>') + (nd ? '<a href="#gun-' + nd[0] + '-' + nd[1] + '">' + DN[nd[1]] + ' ›</a>' : '') + '</div>';
 if ($('#a4print')) $('#a4print').onclick = e => { e.preventDefault(); document.body.classList.add('pa4'); window.print(); setTimeout(() => document.body.classList.remove('pa4'), 500); };
 if ($('#inLesson')) $('#inLesson').innerHTML = lessonHtml(i, 'quiz');
 if ($('#inBuild')) $('#inBuild').innerHTML = lessonHtml(i, 'build');
}

/* Program */
function renderTL() {
 $('#tl').innerHTML = W.map((w, i) => {
  const [k, n] = prog(i);
  return '<li><a href="#bu-hafta" data-w="' + i + '" class="' + (i === todayIdx ? 'cur' : '') + '"><span class="wn">' + (i + 1) + '. hafta</span><span class="wt">' + esc(w.t) + '</span><span class="pp">%' + pct(k, n) + '</span></a></li>';
 }).join('');
}

/* Kelimeler */
const allV = () => W.flatMap((w, i) => words(i).map(v => Object.assign({w: i}, v)));
let vWeek = String(todayIdx), vQuiz = false, deck = [], pos = 0, flipped = false, qz = null;
$('#vWeek').innerHTML = W.map((w, i) => '<option value="' + i + '">' + (i + 1) + '. hafta</option>').join('') + '<option value="all">Tüm haftalar</option>';
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const pool = () => vWeek === 'all' ? allV() : allV().filter(v => v.w === +vWeek);
function newDeck() {
 deck = vWeek === 'all' ? shuffle(pool()).slice(0, 20) : pool();
 deck.sort((a, b) => (S.known[a.en] ? 1 : 0) - (S.known[b.en] ? 1 : 0) || (S.again[b.en] ? 1 : 0) - (S.again[a.en] ? 1 : 0));
 pos = 0; flipped = false;
}
function renderCards() {
 $('#vWeek').value = vWeek;
 $('#vMode').textContent = vQuiz ? 'Kartlar' : 'Quiz';
 if (vQuiz) return renderVQuiz();
 if (!deck.length) newDeck();
 const c = deck[pos];
 $('#vBox').innerHTML = '<button class="flash" id="flip" aria-label="Kartı çevir">' +
  (flipped ? '<div class="tr">' + esc(c.tr) + '</div><div class="ex" lang="en">' + esc(c.ex) + '</div>' : '<div class="w" lang="en">' + esc(c.en) + '</div>') +
  '<small>' + (pos + 1) + ' / ' + deck.length + '</small></button>' +
  '<div class="row" style="justify-content:center"><button class="btn" id="cAgain">Tekrar</button><button class="btn p" id="cKnow">Biliyorum</button></div>';
}
function newVQuiz() {
 const p = shuffle(pool()).slice(0, 10), all = allV();
 qz = {i: 0, score: 0, items: p.map(v => ({v, opts: shuffle([v.en, ...shuffle(all.filter(o => o.en !== v.en)).slice(0, 3).map(o => o.en)]), pick: null}))};
}
function renderVQuiz() {
 if (!qz) newVQuiz();
 if (qz.i >= qz.items.length) {
  $('#vBox').innerHTML = '<div class="q"><h2>' + qz.score + ' / ' + qz.items.length + '</h2><p class="muted" style="margin:6px 0 14px">' + (qz.score >= 8 ? 'Çok iyi.' : 'Yanlışları kartlarda öne aldım.') + '</p><button class="btn p" id="qRe">Yeni quiz</button></div>';
  return;
 }
 const it = qz.items[qz.i];
 $('#vBox').innerHTML = '<div class="q"><p class="muted" style="font-weight:400">' + (qz.i + 1) + ' / ' + qz.items.length + '</p><p style="font-size:19px">' + esc(it.v.tr) + '</p><div class="opts">' +
  it.opts.map((o, j) => '<button data-vo="' + j + '" class="' + (it.pick === null ? '' : o === it.v.en ? 'good' : it.pick === j ? 'bad' : '') + '"' + (it.pick !== null ? ' disabled' : '') + ' lang="en">' + esc(o) + '</button>').join('') + '</div>' +
  (it.pick !== null ? '<button class="btn p" id="qNext" style="margin-top:14px">Devam</button>' : '') + '</div>';
}

/* Dil dersleri */
let lWeek = todayIdx, mixed = null;
$('#lWeek').innerHTML = W.map((w, i) => '<option value="' + i + '">' + (i + 1) + '. hafta: ' + esc(lessonOf(i) ? lessonOf(i).t : 'karışık tekrar') + '</option>').join('');
const ans = {};
function shuffledQ(q) { const o = shuffle(q[1].map((t, j) => [t, j === q[2]])); return [q[0], o.map(x => x[0]), o.findIndex(x => x[1]), q[3]]; }
const LQ = LESSONS.map(L => L.q.map(shuffledQ));
let hlRe = null;
function setHl(L) {
 const ks = L ? [...L.d.matchAll(/<b>([^<]+)<\/b>/g)].map(m => m[1].replace(/\u2026/g, ' ').trim()).filter(k => /^[a-z' ]+$/i.test(k) && k.length > 1) : [];
 ks.sort((a, b) => b.length - a.length);
 hlRe = ks.length ? new RegExp('\\b(' + ks.map(k => k.replace(/\s+/g, '\\s+')).join('|') + ')\\b', 'gi') : null;
}
const hl = t => { const e = esc(t).replace(/_{2,}|\.{3,}|…/g, '<span class="blank">___</span>'); return hlRe ? e.replace(hlRe, '<mark class="cj">$1</mark>') : e; };
const trapHtml = t => esc(t).replace(/✗\s*/g, 'Yanlış: ').replace(/→\s*✓\s*/g, '→ Doğru: ').replace(/✓\s*/g, 'Doğru: ');
function qHtml(q, id) {
 const a = ans[id];
 return '<div class="q"><p lang="en">' + hl(q[0]) + '</p><div class="opts">' + q[1].map((o, j) => '<button data-q="' + id + '" data-o="' + j + '" class="' + (a === undefined ? '' : j === q[2] ? 'good' : a === j ? 'bad' : '') + '"' + (a !== undefined ? ' disabled' : '') + '>' + esc(o) + '</button>').join('') + '</div>' + (a !== undefined ? '<p class="why">' + (a === q[2] ? 'Doğru. ' : 'Doğrusu: ' + esc(q[1][q[2]]) + '. ') + esc(q[3]) + '</p>' : '') + '</div>';
}
function lessonHtml(i, part) {
 const L = lessonOf(i);
 setHl(L);
 if (!L) {
  const prev = W.slice(0, i).map(w => w.L).filter(x => x >= 0);
  if (!mixed || mixed.w !== i) mixed = {w: i, q: shuffle(prev.flatMap(x => LQ[x].map((q, j) => [q, 'L' + x + '-' + j]))).slice(0, 10)};
  if (part === 'build') return '<p>Zorlandığın 2 bağlaçla 3\'er cümle yaz ve sohbete gönder.</p>';
  return mixed.q.map(([q, id]) => qHtml(q, id)).join('') + '<p style="margin-top:14px"><button class="btn" id="mixNew">Yeni 10 soru</button></p>';
 }
 const li = W[i].L;
 const explain = '<div class="lesson"><p>' + L.d + '</p><ul class="ex">' + L.x.map(x => '<li lang="en">' + hl(x[0]) + '<span class="tr">' + esc(x[1]) + '</span></li>').join('') + '</ul><p class="muted">' + trapHtml(L.trap) + '</p></div>';
 const quiz = LQ[li].map((q, j) => qHtml(q, 'L' + li + '-' + j)).join('');
 const build = L.k.map((k, j) => { const id = 'k' + li + '-' + j; return '<div class="q"><p><span lang="en">' + esc(k[0]) + '</span> · <mark class="cj">' + esc(k[1]) + '</mark></p><textarea data-t="' + id + '" aria-label="Cümlen">' + esc(S.txt[id] || '') + '</textarea><p style="margin:6px 0 0"><a href="#" data-show="' + id + '" class="muted" style="font-size:14px">Örnek cevap</a></p><div class="model" data-m="' + id + '" hidden lang="en">' + esc(k[2]) + '</div></div>'; }).join('') +
  '<p style="margin-top:14px" class="row"><button class="btn" data-copy="' + i + '">Cümlelerimi kopyala</button><span class="muted" data-copied></span></p>';
 if (part === 'quiz') return explain + quiz;
 if (part === 'build') return build;
 return explain + '<h2 style="margin:28px 0 4px">Quiz</h2>' + quiz + '<h2 style="margin:28px 0 4px">Cümle kur</h2>' + build;
}
function renderLesson() {
 $('#lWeek').value = String(lWeek);
 const L = lessonOf(lWeek);
 $('#lTitle').textContent = L ? L.t : 'Karışık tekrar';
 $('#lBox').innerHTML = lessonHtml(lWeek, 'all');
}

/* Gezinme */
const views = ['bu-hafta', 'gun', 'program', 'kelimeler', 'dil', 'kurallar'];
function route() {
 const h = location.hash.slice(1);
 let v = 'bu-hafta';
 const m = h.match(/^gun-(\d+)-(\d)$/);
 if (m && +m[1] < W.length && +m[2] < 7) { v = 'gun'; dayW = +m[1]; dayD = +m[2]; cur = dayW; }
 else if (views.includes(h)) v = h;
 views.forEach(x => $('#v-' + x).classList.toggle('on', x === v));
 const tab = v === 'gun' || v === 'dil' || v === 'kurallar' ? 'bu-hafta' : v;
 document.querySelectorAll('#tabs a').forEach(a => a.getAttribute('href') === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
 if (v === 'bu-hafta') { renderWeek(); hero(); }
 if (v === 'gun') renderDay();
 if (v === 'program') renderTL();
 if (v === 'kelimeler') renderCards();
 if (v === 'dil') renderLesson();
 scrollTo(0, 0);
}
addEventListener('hashchange', route);

document.addEventListener('change', e => {
 const k = e.target.dataset.k;
 if (k) { e.target.checked ? S.done[k] = 1 : delete S.done[k]; save(); }
 if (e.target.id === 'themeSel') setTheme(e.target.value);
 if (e.target.id === 'vWeek') { vWeek = e.target.value; newDeck(); qz = null; renderCards(); }
 if (e.target.id === 'lWeek') { lWeek = +e.target.value; renderLesson(); }
});
document.addEventListener('input', e => { const t = e.target.dataset.t; if (t) { S.txt[t] = e.target.value; save(); document.querySelectorAll('[data-t="' + t + '"]').forEach(x => x !== e.target && (x.value = e.target.value)); } });
document.addEventListener('click', e => {
 const a = e.target.closest('a[data-vw]'); if (a) { vWeek = a.dataset.vw; vQuiz = !!a.dataset.quiz; qz = null; newDeck(); }
 const al = e.target.closest('a[data-lw]'); if (al) lWeek = +al.dataset.lw;
 const ab = e.target.closest('a[data-back]'); if (ab) cur = +ab.dataset.back;
 const aw = e.target.closest('a[data-w]'); if (aw) cur = +aw.dataset.w;
 const sh = e.target.closest('a[data-show]'); if (sh) { e.preventDefault(); const m = sh.closest('.q').querySelector('[data-m]'); m.hidden = !m.hidden; return; }
 const b = e.target.closest('button'); if (!b) return;
 const id = b.id;
 if (id === 'prevW' && cur > 0) { cur--; renderWeek(); hero(); }
 if (id === 'nextW' && cur < W.length - 1) { cur++; renderWeek(); hero(); }
 if (id === 'vMode') { vQuiz = !vQuiz; qz = null; renderCards(); }
 if (id === 'flip') { flipped = !flipped; renderCards(); }
 if (id === 'cKnow' || id === 'cAgain') {
  const c = deck[pos];
  if (id === 'cKnow') { S.known[c.en] = 1; delete S.again[c.en]; } else { S.again[c.en] = 1; delete S.known[c.en]; }
  save(); pos = (pos + 1) % deck.length; flipped = false; renderCards();
 }
 if (b.dataset.vo !== undefined && qz) {
  const it = qz.items[qz.i]; it.pick = +b.dataset.vo;
  if (it.opts[it.pick] === it.v.en) qz.score++; else { S.again[it.v.en] = 1; delete S.known[it.v.en]; save(); }
  renderVQuiz();
 }
 if (id === 'qNext') { qz.i++; renderVQuiz(); }
 if (id === 'qRe') { newVQuiz(); renderVQuiz(); }
 if (b.dataset.q) {
  ans[b.dataset.q] = +b.dataset.o;
  const m = b.dataset.q.match(/^L(\d+)-(\d+)$/);
  b.closest('.q').outerHTML = qHtml(LQ[+m[1]][+m[2]], b.dataset.q);
 }
 if (id === 'mixNew') { mixed = null; location.hash.startsWith('#gun') ? renderDay() : renderLesson(); }
 if (b.dataset.copy !== undefined) {
  const i = +b.dataset.copy, L = lessonOf(i), li = W[i].L, out = b.parentElement.querySelector('[data-copied]');
  const txt = 'Merhaba Claude, ' + (i + 1) + '. hafta dil dersi (' + L.t + ') cümlelerim:\n' + L.k.map((k, j) => '- (' + k[1] + ') ' + (S.txt['k' + li + '-' + j] || '…')).join('\n') + '\nDüzeltir misin?';
  navigator.clipboard.writeText(txt).then(() => out.textContent = 'Kopyalandı', () => out.textContent = 'Kopyalanamadı');
 }
});

addEventListener('claude:export', e => e.detail.setRows('#tl', W.map((w, i) => ({Hafta: i + 1, Başlangıç: fmt(weekStart(i)), Konu: w.t, GTMSA: w.g || '', USA: w.u || '', İngilizce: w.e, 'Dil konusu': lessonOf(i) ? lessonOf(i).t : 'Karışık tekrar'}))));

route();
}
