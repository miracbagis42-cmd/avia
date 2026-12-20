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
 document.querySelectorAll('[data-theme-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.themeSet === t));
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

/* Hafta başlığı */
function hero() {
 const s = weekStart(cur), [k, n] = prog(cur), [ak, an] = allProg(), w = W[cur], L = lessonOf(cur);
 $('#hEye').textContent = (cur + 1) + '. hafta / 18 · ' + range(s) + (cur === todayIdx ? ' · bu hafta' : '') + (today < START && cur === 0 ? ' · pazartesi başlıyor' : '');
 $('#hTitle').textContent = w.t;
 const facts = w.g || w.u ? [['GTMSA', w.g || 'Bitti, tekrar'], ['USA', w.u || '–'], ['İngilizce', w.e], ['Dil konusu', L ? L.t : 'Karışık tekrar']]
  : [['Kitap', w.b], ['İngilizce', w.e], ['Dil konusu', L ? L.t : 'Karışık tekrar']];
 $('#facts').style.gridTemplateColumns = innerWidth > 760 ? 'repeat(' + facts.length + ',minmax(0,1fr))' : '';
 $('#facts').innerHTML = facts.map(f => '<div><dt>' + f[0] + '</dt><dd>' + esc(f[1]) + '</dd></div>').join('');
 $('#hBar').style.width = pct(k, n) + '%';
 $('#hPct').textContent = 'Bu hafta ' + k + '/' + n;
 $('#hAll').textContent = 'Toplam %' + pct(ak, an) + ' · ' + Object.keys(S.known).length + ' kelime';
}

/* Gün listesi */
function dayWhat(i, d, T) {
 const det = DETAIL[i + '-' + d];
 if (isFree(d)) return '<p>Serbest gün. İstersen 10 dakika kelime kartı.</p>';
 const reads = mainReads(det);
 if (reads.length) {
  const seen = new Set(), lines = [];
  reads.forEach(r => { const tg = tagOf(r.b); if (seen.has(tg)) return; seen.add(tg); lines.push('<p><span class="tag">' + tg + '</span>' + esc(r.title) + '</p>'); });
  return lines.join('') + '<small>' + esc(pagesOf(det)) + ' · ' + DUR[d] + '</small>';
 }
 if (d === 1) return '<p><span class="tag">Dil</span>' + esc(lessonOf(i) ? lessonOf(i).t : 'Karışık tekrar') + '</p><small>Konu, örnekler ve 4 soru · ' + DUR[d] + '</small>';
 if (d === 6) return '<p><span class="tag">Quiz</span>Kelime ve dil quizi</p><small>' + DUR[d] + ' · öğleden sonra serbest</small>';
 return '<p>' + esc(T[0]) + '</p><small>' + DUR[d] + '</small>';
}
function renderWeek() {
 const s = weekStart(cur), T = tasks(cur);
 $('#days').innerHTML = T.map((t, d) => {
  const dt = addD(s, d), isT = dt.getTime() === today.getTime(), [k, n] = prog(cur, d);
  const st = isFree(d) ? '<span class="st">Serbest</span>' : k === n ? '<span class="st ok">Tamamlandı</span>' : isT ? '<span class="st now">Bugün · ' + k + '/' + n + '</span>' : '<span class="st">' + k + '/' + n + '</span>';
  return '<li><button class="day' + (isT ? ' today' : '') + (isFree(d) ? ' free' : '') + '" data-day="' + d + '"><span class="dn"><b>' + DN[d] + '</b><span>' + fmt(dt) + '</span></span><span class="what">' + dayWhat(cur, d, T) + '</span>' + st + '<span class="chev" aria-hidden="true">›</span></button></li>';
 }).join('');
}

/* Gün sayfası */
let dayW = 0, dayD = 0;
function wordHtml(list) {
 return '<div class="terms">' + list.map(v => '<div class="term"><b lang="en">' + esc(v.en) + '</b><span>' + esc(v.tr) + '</span>' + (v.ex ? '<p lang="en">' + esc(v.ex) + '</p>' : '') + '</div>').join('') + '</div>';
}
function pagesHtml(r) {
 const b = BOOKS[r.b], out = [];
 const w = b.w || 990, h = b.h || 1383;
 for (let n = r.f; n <= r.t; n++) out.push('<figure class="pg"><span class="crop" style="aspect-ratio:' + w + '/' + h + '"><img loading="lazy" src="' + b.src(n) + '" alt="' + esc(b.name) + ', sayfa ' + n + '" width="' + w + '" height="' + h * SHEET + '" style="top:-' + (n % SHEET) * 100 + '%"></span><figcaption><span>Sayfa ' + n + '</span><a href="' + b.src(n) + '" target="_blank" rel="noopener">Tam boyut</a></figcaption></figure>');
 return '<div class="pages">' + out.join('') + '</div>';
}
const md = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const secHead = h => { const m = h.match(/^(GTMSA|USA) · (.*)$/); return m ? '<em>' + m[1] + ' · </em>' + esc(m[2]) : esc(h); };
function a4Html(det, i, d) {
 const w = W[i];
 const wl = words(i), tw = (det.terms || []).map(s => s.split('|')).concat((det.words || []).map(x => [wl[x].en, wl[x].tr]));
 return '<article class="a4" id="a4"><header><span>' + (i + 1) + '. hafta · ' + DN[d] + '</span><span>' + esc(pagesOf(det)) + '</span></header>' +
  '<h4 class="a4t">' + esc(w.t) + '</h4>' +
  det.sum.map(([h, ps]) => '<section><h5>' + secHead(h) + '</h5><ul>' + ps.map(p => '<li>' + md(p) + '</li>').join('') + '</ul></section>').join('') +
  (det.memo ? '<div class="memo"><b>Akılda kalsın</b>' + md(det.memo) + '</div>' : '') +
  (tw.length ? '<section><h5>Kelimeler</h5><div class="a4w">' + tw.map(([en, tr]) => '<span><b lang="en">' + esc(en) + '</b> – ' + esc(tr) + '</span>').join('') + '</div></section>' : '') +
  '</article><div class="row" style="margin-top:12px"><button class="btn sm" id="a4print" type="button">Yazdır veya PDF kaydet</button><span class="sub" style="margin:0;font-size:14px">Önce sayfaları oku, sonra notu kendi el yazınla geçir.</span></div>';
}
function renderDay() {
 const i = dayW, d = dayD, w = W[i], det = DETAIL[i + '-' + d] || {}, T = tasks(i)[d], dt = addD(weekStart(i), d), L = lessonOf(i);
 const [k, n] = prog(i, d);
 const wl = words(i);
 const blocks = [];
 let num = 0;
 const H = (t, src) => '<div class="bh"><span class="n">' + String(++num).padStart(2, '0') + '</span><div style="flex:1"><h3>' + t + '</h3>' + (src ? '<p class="src">' + src + '</p>' : '') + '</div></div>';

 if (isFree(d)) blocks.push('<div class="block">' + H('Bugün serbest') + '<p>Dinlen, kafanı boşalt. İstersen 10 dakika kelime kartlarına bakabilirsin.</p><a class="btn p" href="#kelimeler">Kelime kartları</a></div>');
 if (det.sum) blocks.push('<div class="block">' + H('A4 notu', 'Bunu deftere geçir') + a4Html(det, i, d) + '</div>');
 if (det.read) {
  const skims = [];
  det.read.forEach(r => {
   const src = esc(BOOKS[r.b].name) + ' · sayfa ' + r.f + '–' + r.t + ' (' + (r.t - r.f + 1) + ' sayfa)';
   if (r.skim) skims.push('<details class="skim"><summary>' + esc(r.title) + ' <span>· s. ' + r.f + '–' + r.t + '</span></summary><p class="sub" style="margin:0 0 4px">Göz gezdir: kalın başlıklara ve madde adlarına bak, 10–15 dakika yeter.</p>' + pagesHtml(r) + '</details>');
   else blocks.push('<div class="block">' + H('<span class="tag">' + tagOf(r.b) + '</span> ' + esc(r.title), src) + (det.keys && !det.sum ? '<ol>' + det.keys.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>' : '') + pagesHtml(r) + '</div>');
  });
  if (skims.length) blocks.push('<div class="block">' + H('Göz at', 'İsteğe bağlı: tekrar, uygulama ve soru sayfaları') + skims.join('') + '</div>');
 } else if (!isFree(d) && (d === 0 || d === 2 || (d === 5 && !det.lesson))) {
  const txt = d === 0 ? w.a : d === 2 ? w.c : 'Haftanın ünitesini toparla: ' + w.t;
  blocks.push('<div class="block">' + H('Okuma', esc(w.b)) + '<p>' + esc(txt) + '</p><div class="note">Bu günün kitap sayfaları henüz eklenmedi. Hafta başlamadan sohbete "' + (i + 1) + '. haftanın sayfalarını ekle" yazman yeterli.</div></div>');
 }
 if (d === 3 && !det.read) blocks.push('<div class="block">' + H('İngilizce kitap', 'Mesleki Yabancı Dil (Uçak Bakımı)') + '<p>' + esc(w.e) + '</p><div class="note">Sayfalar hafta başlamadan eklenecek.</div></div>');
 if (det.terms) blocks.push('<div class="block">' + H('Sayfalardaki İngilizce terimler') + wordHtml(det.terms.map(s => { const [en, tr] = s.split('|'); return {en, tr}; })) + '</div>');
 const wi = det.words || (d === 0 ? [0, 1, 2, 3, 4] : d === 2 ? [5, 6, 7, 8, 9] : null);
 if (wi) blocks.push('<div class="block">' + H('Bugünün kelimeleri') + wordHtml(wi.filter(x => wl[x]).map(x => wl[x])) + '<div class="row" style="margin-top:14px"><a class="btn sm" href="#kelimeler" data-vw="' + i + '">Kartlarla çalış</a></div></div>');
 if (d === 1 || det.lesson) blocks.push('<div class="block">' + H('Dil dersi: ' + esc(L ? L.t : 'Karışık tekrar')) + '<div id="inLesson"></div></div>');
 if (d === 3 || det.build) blocks.push('<div class="block">' + H('Cümle kur') + '<div id="inBuild"></div></div>');
 if (d === 6 || det.quiz) blocks.push('<div class="block">' + H('Haftalık quiz') + '<p>Önce kelime quizini, sonra dil quizini çöz. 8/10 üstü çok iyi.</p><div class="row"><a class="btn p" href="#kelimeler" data-vw="' + i + '" data-quiz="1">Kelime quizi</a><a class="btn" href="#dil" data-lw="' + i + '">Dil quizi</a></div></div>');
 if (d === 5 && !det.read) blocks.push('<div class="block">' + H('Cümle yaz') + '<p>Haftanın kelimelerinden 5\'ini seç, her biriyle bir cümle kur. Bu haftanın dil konusunu (' + esc(L ? L.t : 'bağlaçlar') + ') en az 2 cümlede kullan. Sonra sohbete yapıştır.</p></div>');

 const tags = [...new Set(mainReads(det).map(r => tagOf(r.b)))].concat(d === 1 || det.lesson ? ['Dil'] : []).concat(d === 6 ? ['Quiz'] : []);
 const pd = d > 0 ? [i, d - 1] : i > 0 ? [i - 1, 6] : null, nd = d < 6 ? [i, d + 1] : i < W.length - 1 ? [i + 1, 0] : null;
 $('#dayBox').innerHTML = '<div class="crumb"><a class="btn sm" href="#bu-hafta" data-back="' + i + '">‹ ' + (i + 1) + '. hafta</a><span>' + esc(w.t) + '</span></div>' +
  '<div class="dhead"><span class="eyebrow">' + DUR[d] + (dt.getTime() === today.getTime() ? ' · bugün' : '') + '</span><h1 style="margin-top:4px">' + DN[d] + ', ' + fmt(dt) + '</h1>' + (tags.length ? '<div class="chips">' + tags.map(t => '<span class="tag">' + t + '</span>').join('') + '</div>' : '') + '</div>' +
  '<div class="dgrid"><div>' + blocks.join('') + '</div><aside class="side"><div class="row" style="justify-content:space-between"><span class="lab">Görevler</span><span class="cnt">' + (isFree(d) ? 'Serbest' : k + ' / ' + n) + '</span></div>' +
  (isFree(d) ? '' : '<div class="bar" style="max-width:none"><i style="width:' + pct(k, n) + '%"></i></div>' + T.map((t, j) => '<label><input type="checkbox" data-k="' + tkey(i, d, j) + '"' + (S.done[tkey(i, d, j)] ? ' checked' : '') + '><span>' + esc(t) + '</span></label>').join('')) +
  '<div class="pager">' + (pd ? '<a class="btn sm" href="#gun-' + pd[0] + '-' + pd[1] + '">‹ ' + DN[pd[1]].slice(0, 3) + '</a>' : '<span></span>') + (nd ? '<a class="btn sm" href="#gun-' + nd[0] + '-' + nd[1] + '">' + DN[nd[1]].slice(0, 3) + ' ›</a>' : '') + '</div></aside></div>';
 if ($('#a4print')) $('#a4print').onclick = () => { document.body.classList.add('pa4'); window.print(); setTimeout(() => document.body.classList.remove('pa4'), 500); };
 if ($('#inLesson')) $('#inLesson').innerHTML = lessonHtml(i, 'quiz');
 if ($('#inBuild')) $('#inBuild').innerHTML = lessonHtml(i, 'build');
}

/* Program */
function renderTL() {
 $('#tl').innerHTML = W.map((w, i) => {
  const [k, n] = prog(i), p = pct(k, n);
  const sub = w.g || w.u ? [w.g && 'GTMSA: ' + w.g, w.u && 'USA: ' + w.u].filter(Boolean).join(' · ') : w.b;
  return (i === 12 ? '<li class="mile"><b>Mart–nisan:</b> staj yerleri bu aralıkta belli oluyor. Buraya kadar GTMSA ve USA bitmiş olacak.</li>' : '') +
   '<li><button data-w="' + i + '" class="' + (i === todayIdx ? 'cur' : '') + '"><span class="wn"><b>' + (i + 1) + '. hafta</b><span>' + fmt(weekStart(i)) + '</span></span><span class="wt">' + esc(w.t) + '<em>' + esc(sub) + '</em></span><span class="pp"><span class="bar"><i style="width:' + p + '%"></i></span>%' + p + '</span></button></li>';
 }).join('');
}

/* Kelimeler */
const allV = () => W.flatMap((w, i) => words(i).map(v => Object.assign({w: i}, v)));
let vWeek = String(todayIdx), vQuiz = false, deck = [], pos = 0, flipped = false, qz = null;
$('#vWeek').innerHTML = W.map((w, i) => '<option value="' + i + '">' + (i + 1) + '. hafta: ' + esc(w.t) + '</option>').join('') + '<option value="all">Tüm haftalar karışık</option>';
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const pool = () => vWeek === 'all' ? allV() : allV().filter(v => v.w === +vWeek);
function newDeck() {
 deck = vWeek === 'all' ? shuffle(pool()).slice(0, 20) : pool();
 deck.sort((a, b) => (S.known[a.en] ? 1 : 0) - (S.known[b.en] ? 1 : 0) || (S.again[b.en] ? 1 : 0) - (S.again[a.en] ? 1 : 0));
 pos = 0; flipped = false;
}
function renderCards() {
 $('#vWeek').value = vWeek;
 $('#vMode').textContent = vQuiz ? 'Kart moduna geç' : 'Quiz moduna geç';
 if (vQuiz) return renderVQuiz();
 const p = pool(), kn = p.filter(v => S.known[v.en]).length;
 if (!deck.length) newDeck();
 const c = deck[pos];
 $('#vBox').innerHTML = '<p class="sub" style="margin-top:16px">' + (pos + 1) + ' / ' + deck.length + ' · bu listede bildiğin: ' + kn + '/' + p.length + '</p>' +
  '<div class="stage"><button class="flash" id="flip" aria-label="Kartı çevir">' +
  (flipped ? '<div class="k">Türkçe</div><div class="tr">' + esc(c.tr) + '</div><div class="ex" lang="en">' + esc(c.ex) + '</div>' : '<div class="k">İngilizce</div><div class="w" lang="en">' + esc(c.en) + '</div>') +
  '<small>' + (flipped ? 'Tekrar dokun: İngilizcesi' : 'Dokun: Türkçesi ve örnek cümle') + '</small></button></div>' +
  '<div class="row" style="justify-content:center"><button class="btn" id="cPrev">‹ Önceki</button><button class="btn" id="cAgain">Tekrar</button><button class="btn p" id="cKnow">Biliyorum</button><button class="btn" id="cNext">Sonraki ›</button></div>' +
  '<details class="skim" style="margin-top:28px"><summary>Listenin tamamı</summary><table class="list">' +
  p.map(v => '<tr><td class="k">' + (S.known[v.en] ? '✓' : '') + '</td><td style="font-weight:600" lang="en">' + esc(v.en) + '</td><td>' + esc(v.tr) + '</td></tr>').join('') + '</table></details>';
}
function newVQuiz() {
 const p = shuffle(pool()).slice(0, 10), all = allV();
 qz = {i: 0, score: 0, items: p.map(v => ({v, opts: shuffle([v.en, ...shuffle(all.filter(o => o.en !== v.en)).slice(0, 3).map(o => o.en)]), pick: null}))};
}
function renderVQuiz() {
 if (!qz) newVQuiz();
 if (qz.i >= qz.items.length) {
  $('#vBox').innerHTML = '<div class="q" style="margin-top:18px"><h3>Sonuç: ' + qz.score + ' / ' + qz.items.length + '</h3><p class="sub" style="margin:6px 0 14px">' + (qz.score >= 8 ? 'Çok iyi, bu kelimeler oturmuş.' : 'Yanlış yaptıklarını kart modunda öne aldım. Bir tur daha çalış.') + '</p><button class="btn p" id="qRe">Yeni quiz</button></div>';
  return;
 }
 const it = qz.items[qz.i];
 $('#vBox').innerHTML = '<div class="q" style="margin-top:18px"><span class="qn">' + (qz.i + 1) + ' / ' + qz.items.length + ' · doğru: ' + qz.score + '</span><p style="font-size:19px">"' + esc(it.v.tr) + '" İngilizcesi hangisi?</p><div class="opts">' +
  it.opts.map((o, j) => '<button data-vo="' + j + '" class="' + (it.pick === null ? '' : o === it.v.en ? 'good' : it.pick === j ? 'bad' : '') + '"' + (it.pick !== null ? ' disabled' : '') + ' lang="en">' + esc(o) + '</button>').join('') + '</div>' +
  (it.pick !== null ? '<p class="why" lang="en">' + esc(it.v.ex) + '</p><button class="btn p" id="qNext" style="margin-top:12px">Devam</button>' : '') + '</div>';
}

/* Dil dersleri */
let lWeek = todayIdx, mixed = null;
$('#lWeek').innerHTML = W.map((w, i) => '<option value="' + i + '">' + (i + 1) + '. hafta: ' + esc(lessonOf(i) ? lessonOf(i).t : 'Karışık tekrar') + '</option>').join('');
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
const trapHtml = t => esc(t).replace(/✗\s*/g, '<b style="color:var(--bad)">Yanlış:</b> ').replace(/→\s*✓\s*/g, '→ <b style="color:var(--ok)">Doğru:</b> ').replace(/✓\s*/g, '<b style="color:var(--ok)">Doğru:</b> ');
function qHtml(q, id, n) {
 const a = ans[id];
 return '<div class="q">' + (n ? '<span class="qn">Soru ' + n + '</span>' : '') + '<p lang="en">' + hl(q[0]) + '</p><div class="opts">' + q[1].map((o, j) => '<button data-q="' + id + '" data-o="' + j + '" class="' + (a === undefined ? '' : j === q[2] ? 'good' : a === j ? 'bad' : '') + '"' + (a !== undefined ? ' disabled' : '') + '>' + esc(o) + '</button>').join('') + '</div>' + (a !== undefined ? '<p class="why">' + (a === q[2] ? 'Doğru. ' : 'Doğrusu: ' + esc(q[1][q[2]]) + '. ') + esc(q[3]) + '</p>' : '') + '</div>';
}
function lessonHtml(i, part) {
 const L = lessonOf(i);
 setHl(L);
 if (!L) {
  const prev = W.slice(0, i).map(w => w.L).filter(x => x >= 0);
  if (!mixed || mixed.w !== i) mixed = {w: i, q: shuffle(prev.flatMap(x => LQ[x].map((q, j) => [q, 'L' + x + '-' + j]))).slice(0, 10)};
  if (part === 'build') return '<p>Önceki haftalarda zorlandığın 2 bağlacı seç, her biriyle 3 cümle yaz ve sohbete gönder.</p>';
  return '<p class="sub" style="margin:0 0 14px">Önceki haftaların konularından 10 soru.</p>' + mixed.q.map(([q, id], j) => qHtml(q, id, j + 1)).join('') + '<button class="btn p" id="mixNew">Yeni 10 soru</button>';
 }
 const li = W[i].L;
 const explain = '<div class="lsec"><h4>Konu</h4><p>' + L.d + '</p></div>' +
  '<div class="lsec"><h4>Örnekler</h4><ul class="ex">' + L.x.map(x => '<li><span class="en" lang="en">' + hl(x[0]) + '</span><span class="tr">' + esc(x[1]) + '</span></li>').join('') + '</ul></div>' +
  '<div class="lsec"><h4>Dikkat</h4><div class="trap">' + trapHtml(L.trap) + '</div></div>';
 const quiz = LQ[li].map((q, j) => qHtml(q, 'L' + li + '-' + j, j + 1)).join('');
 const build = '<p class="sub" style="margin:0 0 14px">Verilen kelimelerle ve bağlaçla kendi cümleni yaz, sonra örneğe bak.</p>' + L.k.map((k, j) => { const id = 'k' + li + '-' + j; return '<div class="q"><span class="qn">Cümle ' + (j + 1) + '</span><p>Kelimeler: <span class="kw" lang="en">' + esc(k[0]) + '</span> · Kullan: <mark class="cj">' + esc(k[1]) + '</mark></p><textarea data-t="' + id + '" aria-label="Cümlen">' + esc(S.txt[id] || '') + '</textarea><div class="row" style="margin-top:8px"><button class="btn sm" data-show="' + id + '">Örnek cevabı gör</button></div><div class="model" data-m="' + id + '" hidden lang="en">' + esc(k[2]) + '</div></div>'; }).join('') +
  '<div class="row"><button class="btn p" data-copy="' + i + '">Cümlelerimi kopyala</button><span class="sub" data-copied style="margin:0"></span></div>';
 if (part === 'quiz') return '<div class="lesson"><div>' + explain + '</div><div>' + quiz + '</div></div>';
 if (part === 'build') return build;
 return '<div class="lesson"><div>' + explain + '<h3 class="lh">Cümle kur</h3>' + build + '</div><div><h3 class="lh" style="margin-top:0">Quiz</h3>' + quiz + '</div></div>';
}
function renderLesson() {
 $('#lWeek').value = String(lWeek);
 const L = lessonOf(lWeek);
 $('#lTitle').textContent = L ? L.t : 'Karışık tekrar';
 $('#lSub').textContent = (lWeek + 1) + '. hafta · ' + (L ? 'Salı oku ve çöz, perşembe cümle kur.' : 'Önceki haftaların bağlaçlarından sorular.');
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
 document.querySelectorAll('#tabs a').forEach(a => a.getAttribute('href') === '#' + (v === 'gun' ? 'bu-hafta' : v) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
 if (v === 'bu-hafta') renderWeek();
 if (v === 'gun') renderDay();
 if (v === 'program') renderTL();
 if (v === 'kelimeler') renderCards();
 if (v === 'dil') renderLesson();
 hero();
 scrollTo(0, 0);
}
addEventListener('hashchange', route);

document.addEventListener('change', e => {
 const k = e.target.dataset.k;
 if (k) {
  e.target.checked ? S.done[k] = 1 : delete S.done[k]; save(); hero();
  const [a, b] = prog(dayW, dayD), side = e.target.closest('.side');
  if (side) { side.querySelector('.cnt').textContent = a + ' / ' + b; side.querySelector('.bar i').style.width = pct(a, b) + '%'; }
 }
 if (e.target.id === 'vWeek') { vWeek = e.target.value; newDeck(); qz = null; renderCards(); }
 if (e.target.id === 'lWeek') { lWeek = +e.target.value; renderLesson(); }
});
document.addEventListener('input', e => { const t = e.target.dataset.t; if (t) { S.txt[t] = e.target.value; save(); document.querySelectorAll('[data-t="' + t + '"]').forEach(x => x !== e.target && (x.value = e.target.value)); } });
document.addEventListener('click', e => {
 const a = e.target.closest('a[data-vw]'); if (a) { vWeek = a.dataset.vw; vQuiz = !!a.dataset.quiz; qz = null; newDeck(); }
 const al = e.target.closest('a[data-lw]'); if (al) lWeek = +al.dataset.lw;
 const ab = e.target.closest('a[data-back]'); if (ab) cur = +ab.dataset.back;
 const b = e.target.closest('button'); if (!b) return;
 const id = b.id;
 if (b.dataset.themeSet) { setTheme(b.dataset.themeSet); return; }
 if (b.dataset.day !== undefined) { location.hash = 'gun-' + cur + '-' + b.dataset.day; return; }
 if (id === 'prevW' && cur > 0) { cur--; renderWeek(); hero(); }
 if (id === 'nextW' && cur < W.length - 1) { cur++; renderWeek(); hero(); }
 if (id === 'nowW') { cur = todayIdx; renderWeek(); hero(); }
 if (b.dataset.w) { cur = +b.dataset.w; location.hash = 'bu-hafta'; }
 if (id === 'vMode') { vQuiz = !vQuiz; qz = null; renderCards(); }
 if (id === 'flip') { flipped = !flipped; renderCards(); }
 if (id === 'cNext' || id === 'cKnow' || id === 'cAgain') {
  const c = deck[pos];
  if (id === 'cKnow') { S.known[c.en] = 1; delete S.again[c.en]; }
  if (id === 'cAgain') { S.again[c.en] = 1; delete S.known[c.en]; }
  save(); pos = (pos + 1) % deck.length; flipped = false; renderCards(); hero();
 }
 if (id === 'cPrev') { pos = (pos - 1 + deck.length) % deck.length; flipped = false; renderCards(); }
 if (b.dataset.vo !== undefined && qz) {
  const it = qz.items[qz.i]; it.pick = +b.dataset.vo;
  if (it.opts[it.pick] === it.v.en) qz.score++; else { S.again[it.v.en] = 1; delete S.known[it.v.en]; save(); }
  renderVQuiz();
 }
 if (id === 'qNext') { qz.i++; renderVQuiz(); }
 if (id === 'qRe') { newVQuiz(); renderVQuiz(); }
 if (b.dataset.q) {
  ans[b.dataset.q] = +b.dataset.o;
  const box = b.closest('.q'), m = b.dataset.q.match(/^L(\d+)-(\d+)$/), q = LQ[+m[1]][+m[2]];
  const n = box.querySelector('.qn');
  box.outerHTML = qHtml(q, b.dataset.q, n ? +n.textContent.replace(/\D/g, '') : 0);
 }
 if (id === 'mixNew') { mixed = null; location.hash.startsWith('#gun') ? renderDay() : renderLesson(); }
 if (b.dataset.show) { const m = b.closest('.q').querySelector('[data-m]'); m.hidden = !m.hidden; }
 if (b.dataset.copy !== undefined) {
  const i = +b.dataset.copy, L = lessonOf(i), li = W[i].L, out = b.parentElement.querySelector('[data-copied]');
  const txt = 'Merhaba Claude, ' + (i + 1) + '. hafta dil dersi (' + L.t + ') cümlelerim:\n' + L.k.map((k, j) => '- (' + k[1] + ') ' + (S.txt['k' + li + '-' + j] || '…')).join('\n') + '\nDüzeltir misin?';
  navigator.clipboard.writeText(txt).then(() => out.textContent = 'Kopyalandı, sohbete yapıştır.', () => out.textContent = 'Kopyalanamadı, cümleleri elle seçip kopyala.');
 }
});
addEventListener('resize', () => { if ($('#v-bu-hafta').classList.contains('on')) hero(); });

addEventListener('claude:export', e => e.detail.setRows('#tl', W.map((w, i) => ({Hafta: i + 1, Başlangıç: fmt(weekStart(i)), Konu: w.t, GTMSA: w.g || '', USA: w.u || '', 'Pazartesi': tasks(i)[0][0], 'Çarşamba': tasks(i)[2][0], İngilizce: w.e, 'Dil konusu': lessonOf(i) ? lessonOf(i).t : 'Karışık tekrar', Kelimeler: w.v.map(s => s.split('|')[0]).join(', ')}))));

route();
}
