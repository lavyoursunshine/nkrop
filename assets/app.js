/* ============================================================
   Bank Soal Nekropsi Veteriner — app engine
   ============================================================ */
(function () {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const pool = IMUP.pool || {};
  const sets = IMUP.sets || [];
  const analysis = IMUP.analysis || {};
  const LETTER = ['A', 'B', 'C', 'D', 'E', 'F'];

  const TOPICS = ['Ruminansia','Satwa Eksotik','Teknik Sampling','Anjing & Kucing','Unggas','Babi','Hewan Lab'];
  const TOPIC_COLOR = {
    'Ruminansia':'#F274A6','Satwa Eksotik':'#2FA772',
    'Teknik Sampling':'#5AA9DF','Anjing & Kucing':'#9A7BE8',
    'Unggas':'#E8A33D','Babi':'#E0707A','Hewan Lab':'#3FB8B0'
  };

  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const bold = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b class="key">$1</b>');

  const state = {
    view: 'home',
    filterSrc: 'semua',
    filterYear: 'semua',
    materialTopics: [],
    materialYears: [],
    setupSet: null,
    setupTopics: new Set(),
    mode: 'latihan',
    count: 20,
    shuffle: true,
    timer: false,
    quizSet: null,
    quizLabel: '',
    questions: [],
    answers: {},
    revealed: {},
    bookmarks: [],
    idx: 0,
    started: 0,
    limit: 0,
    timerId: null,
    reviewOnly: null
  };

  /* ---------------- storage ---------------- */
  const HISTORY_KEY = 'nekropsi-history-v1';
  function loadHistory(){
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch(e){ return []; }
  }
  function saveHistory(entry){
    const h = loadHistory();
    h.unshift(entry);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, 12)));
  }

  /* ---------------- bookmarks ---------------- */
  const BOOKMARK_KEY = 'nekropsi-bookmarks-v1';
  function loadBookmarks(){
    try {
      const arr = JSON.parse(localStorage.getItem(BOOKMARK_KEY) || '[]');
      return Array.isArray(arr) ? arr.filter(id => pool[id]) : [];
    } catch(e){ return []; }
  }
  function saveBookmarks(){
    try { localStorage.setItem(BOOKMARK_KEY, JSON.stringify(state.bookmarks)); } catch(e){}
  }
  function hasBookmark(id){ return state.bookmarks.includes(id); }
  function updateBookmarkBadge(){
    const n = state.bookmarks.length;
    const top = $('#bookmarkCount');
    if (top){ top.textContent = n; top.classList.toggle('zero', n === 0); }
    const bank = $('#bookmarkCountBank');
    if (bank) bank.textContent = n;
    const label = $('#bookmarkCountLabel');
    if (label) label.textContent = `${n} soal tersimpan`;
  }
  function toggleBookmark(id){
    if (!pool[id]) return false;
    const at = state.bookmarks.indexOf(id);
    if (at >= 0) state.bookmarks.splice(at, 1);
    else state.bookmarks.unshift(id);
    saveBookmarks();
    updateBookmarkBadge();
    return at < 0;
  }
  function syncBookmarkButtons(id, on){
    $$('[data-bm]').forEach(btn => {
      if (btn.dataset.bm !== id) return;
      btn.classList.toggle('active', on);
      const label = btn.querySelector('.bm-label');
      if (label) label.textContent = btn.dataset.bmremove !== undefined
        ? 'Hapus'
        : (on ? 'Dibookmark' : 'Bookmark');
    });
  }
  function bookmarkCopyText(q){
    const lines = [`Soal Nekropsi — ${q.t}`, '', String(q.q).replace(/\*\*/g, '')];
    q.o.forEach((o, i) => lines.push(`${LETTER[i] || (i + 1)}. ${String(o).replace(/\*\*/g, '')}`));
    lines.push('', 'Kunci sengaja tidak disertakan — biar bisa didiskusikan dulu.', 'Dari Bank Soal Nekropsi Veteriner');
    return lines.join('\n');
  }
  function copyText(text){
    return new Promise(resolve => {
      const fallback = () => {
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.top = '-1000px';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand('copy');
          document.body.removeChild(ta);
          resolve(ok);
        } catch(e){ resolve(false); }
      };
      if (navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(() => resolve(true)).catch(fallback);
      } else fallback();
    });
  }

  /* ---------------- helpers ---------------- */
  function setQuestions(set){
    const out = [];
    const missing = [];
    set.ids.forEach(id => {
      if (pool[id]) out.push(Object.assign({ id }, pool[id]));
      else missing.push(id);
    });
    if (missing.length) console.warn('Soal tidak ditemukan di pool:', missing);
    return out;
  }
  function correctArr(q){ return Array.isArray(q.a) ? q.a.slice() : [q.a]; }
  function isCorrect(q, ans){
    if (ans == null) return false;
    if (q.m) {
      if (!Array.isArray(ans)) return false;
      return ans.length === q.a.length && q.a.every(i => ans.includes(i));
    }
    return ans === q.a;
  }
  function shuffle(a){
    const x = a.slice();
    for (let i = x.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [x[i], x[j]] = [x[j], x[i]];
    }
    return x;
  }
  /* Balanced option order: keeps question content identical, but spreads the
     correct answer across A–E so it never stands out by position. */
  function hashStr(s){
    let h = 2166136261;
    for (let i = 0; i < s.length; i++){
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function seededRandom(seed){
    let s = seed >>> 0;
    return function(){
      s = (s + 0x6D2B79F5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function seededShuffle(arr, rand){
    const x = arr.slice();
    for (let i = x.length - 1; i > 0; i--){
      const j = Math.floor(rand() * (i + 1));
      [x[i], x[j]] = [x[j], x[i]];
    }
    return x;
  }
  function balanceOptionOrder(){
    const counters = {};
    Object.keys(pool).sort().forEach(id => {
      const q = pool[id];
      if (!q || !Array.isArray(q.o) || q.o.length < 2) return;
      const n = q.o.length;
      const oldO = q.o.slice();
      const oldW = Array.isArray(q.w) ? q.w.slice() : null;
      const rand = seededRandom(hashStr(id));
      let perm;
      if (q.m && Array.isArray(q.a)){
        perm = seededShuffle(Array.from({ length: n }, (_, i) => i), rand);
      } else {
        counters[n] = counters[n] || 0;
        const target = counters[n] % n;
        counters[n]++;
        const rest = seededShuffle(
          Array.from({ length: n }, (_, i) => i).filter(i => i !== q.a), rand
        );
        perm = new Array(n);
        perm[target] = q.a;
        let k = 0;
        for (let j = 0; j < n; j++) if (j !== target) perm[j] = rest[k++];
      }
      q.o = perm.map(oldIdx => oldO[oldIdx]);
      if (oldW) q.w = perm.map(oldIdx => oldW[oldIdx] == null ? '' : oldW[oldIdx]);
      if (q.m && Array.isArray(q.a)){
        q.a = q.a.map(oldIdx => perm.indexOf(oldIdx)).sort((a, b) => a - b);
      } else {
        q.a = perm.indexOf(q.a);
      }
    });
  }
  function fmtTime(sec){
    sec = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(sec / 60)).padStart(2,'0');
    const s = String(sec % 60).padStart(2,'0');
    return m + ':' + s;
  }
  function sourceLabel(s){
    if (s === 'utama') return 'Sumber utama';
    if (s === 'tambahan') return 'Paket materi';
    if (s === 'kuis') return 'Kuis kilat';
    if (s === 'custom') return 'Pilihan materi';
    if (s === 'arsip') return 'Arsip tambahan';
    if (s === 'gambar') return 'Soal gambar';
    return 'Prediksi 2026';
  }
  function topicIcon(t){
    return { 'Ruminansia':'i-heart','Satwa Eksotik':'i-spark',
      'Teknik Sampling':'i-flask','Anjing & Kucing':'i-book','Unggas':'i-spark','Babi':'i-heart','Hewan Lab':'i-flask' }[t] || 'i-book';
  }

  /* ---------------- routing ---------------- */
  const views = ['home','bank','setup','quiz','result','review','bookmarks','rangkuman','analysis'];
  function show(view){
    state.view = view;
    views.forEach(v => {
      const el = $('#view-' + v);
      if (el) el.classList.toggle('active', v === view);
    });
    $$('.nav-link').forEach(b => {
      const target = b.dataset.go;
      b.classList.toggle('active', target === view || (view === 'setup' && target === 'bank') || (view === 'quiz' && target === 'bank'));
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------------- home ---------------- */
  function renderHome(){
    const totalInstances = sets.reduce((n,s) => n + s.ids.length, 0);
    const years = [...new Set(sets.map(s => s.year))];
    $('#heroStats').innerHTML = [
      { n: String(Object.keys(pool).length), l: 'soal unik' },
      { n: String(sets.length), l: 'set soal' },
      { n: years.length, l: 'tahun ujian' },
      { n: String(TOPICS.length), l: 'topik' }
    ].map(x => `<div class="hstat"><strong>${x.n}</strong><span>${x.l}</span></div>`).join('');

    const picks = ['2025-uas-satwa','soal-gambar','prediksi-2026','kasus-2026','kuis-alat','2023-uas-lab'];
    $('#homeSets').innerHTML = picks.map(id => {
      const s = sets.find(x => x.id === id);
      return s ? setCard(s) : '';
    }).join('');

    // hot topics from UTS/UAS 2024-2025
    const recentIds = ['2024-uts-rum','2024-uas','2025-uts-rum','2025-uas-satwa'];
    const counts = {};
    recentIds.forEach(id => {
      const s = sets.find(x => x.id === id);
      if (!s) return;
      setQuestions(s).forEach(q => { counts[q.t] = (counts[q.t] || 0) + 1; });
    });
    const hot = Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0,5);
    $('#hotTopics').innerHTML = hot.map(([t,n]) =>
      `<li><span class="dot-count">${n}</span><span>${esc(t)}</span><span>${n} soal</span></li>`
    ).join('');

    const hist = loadHistory().slice(0,4);
    $('#recentHistory').innerHTML = hist.length
      ? hist.map(h => `<div class="history-item"><b>${esc(h.label)}</b><span>${h.pct}% · ${h.mode}</span></div>`).join('')
      : '<div class="empty-note">Belum ada riwayat. Mulai satu set dulu, ya 💗</div>';
  }

  function setCard(s){
    const n = s.ids.length;
    const tone = s.src === 'prediksi' ? ' pred' : s.src === 'kuis' ? ' kuis' : '';
    return `<button class="set-card${tone}" data-set="${s.id}">
      <div class="set-top">
        <span class="set-year">${s.year}</span>
        <span class="set-flag${tone}">${sourceLabel(s.src)}</span>
      </div>
      <span class="set-title">${esc(s.title)}</span>
      <span class="set-desc">${esc(s.desc)}</span>
      <span class="set-foot"><b>${n} soal</b><span>Buka set →</span></span>
    </button>`;
  }

  /* ---------------- bank ---------------- */
  function renderBank(){
    const srcs = [
      ['semua','Semua'],
      ['utama','Sumber utama'],
      ['tambahan','Paket materi'],
      ['arsip','Arsip tambahan'],
      ['gambar','Soal gambar'],
      ['kuis','Kuis kilat'],
      ['prediksi','Prediksi 2026']
    ];
    $('#sourceFilter').innerHTML = srcs.map(([v,l]) =>
      `<button class="chip ${state.filterSrc === v ? 'active' : ''}" data-src="${v}">${l}</button>`
    ).join('');

    const years = [...new Set(sets.map(s => s.year))].sort((a,b) => a-b);
    $('#yearFilter').innerHTML = [['semua','Semua tahun']].concat(years.map(y => [String(y), String(y)]))
      .map(([v,l]) => `<button class="chip ${state.filterYear === v ? 'active' : ''}" data-year="${v}">${l}</button>`)
      .join('');

    const list = sets.filter(s =>
      (state.filterSrc === 'semua' || s.src === state.filterSrc) &&
      (state.filterYear === 'semua' || String(s.year) === state.filterYear)
    );
    $('#bankSets').innerHTML = list.length
      ? list.map(setCard).join('')
      : '<div class="empty-note">Tidak ada set untuk filter ini.</div>';

    renderMaterialPicker();
  }

  /* ---------------- setup ---------------- */
  function setupQuestions(){
    const qs = setQuestions(state.setupSet);
    return qs.filter(q => state.setupTopics.has(q.t));
  }

  function updateSetupCounts(){
    const qs = setupQuestions();
    const total = qs.length;
    const sel = $('#countSelect');
    $('#startBtn').disabled = total === 0;
    sel.disabled = total === 0;
    if (!total){
      sel.innerHTML = '<option>0 soal</option>';
    } else {
      const opts = [10,20,30,40,50,100].filter(n => n < total);
      opts.push(total);
      const uniq = [...new Set(opts)].filter(n => n >= Math.min(10, total));
      if (!uniq.length) uniq.push(total);
      const chosen = uniq.includes(state.count) ? state.count : uniq[0];
      state.count = chosen;
      sel.innerHTML = uniq.map(n =>
        `<option value="${n}" ${n === chosen ? 'selected' : ''}>${n} soal${n === total ? ' (semua)' : ''}</option>`
      ).join('');
    }
    const avail = $('#setupAvail');
    if (avail){
      avail.textContent = total
        ? `${total} soal tersedia dari materi terpilih${state.setupSet.note ? ' · ' + state.setupSet.note : ''}`
        : 'Tidak ada soal pada pilihan ini. Aktifkan minimal satu materi.';
    }
  }

  function renderSetup(){
    const s = state.setupSet;
    if (!s) return;
    const qs = setQuestions(s);
    const topics = {};
    qs.forEach(q => { topics[q.t] = (topics[q.t] || 0) + 1; });
    state.setupTopics = new Set([...state.setupTopics].filter(t => topics[t]));
    const chips = Object.entries(topics).sort((a,b) => b[1]-a[1])
      .map(([t,n]) => `<button type="button" class="chip topic ${state.setupTopics.has(t) ? 'active' : ''}" data-setup-topic="${esc(t)}">${esc(t)} · ${n}</button>`)
      .join('');

    $('#setupHead').innerHTML = `
      <span class="pill-label"><svg class="ic"><use href="#${s.src === 'prediksi' || s.src === 'custom' ? 'i-spark' : s.src === 'kuis' ? 'i-bolt' : 'i-book'}"/></svg> ${sourceLabel(s.src)}</span>
      <h2>${esc(s.title)}</h2>
      <p>${esc(s.desc)}</p>
      <p class="small muted" id="setupAvail"></p>`;

    $('#setupTopics').innerHTML = chips || '<span class="small muted">Tidak ada materi pada set ini.</span>';
    $('#setupTopicNote').textContent = state.setupTopics.size
      ? `${state.setupTopics.size} materi dipilih. Klik materi untuk melepas atau menambah.`
      : 'Belum ada materi dipilih — pilih minimal satu untuk mulai.';

    const mode = ['latihan', 'ujian', 'review'].includes(state.mode) ? state.mode : 'latihan';
    state.mode = mode;
    $$('.mode-card').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
    updateSetupCounts();
  }

  function openSetup(setId){
    const s = sets.find(x => x.id === setId);
    if (!s) return;
    state.setupSet = s;
    const qs = setQuestions(s);
    state.setupTopics = new Set(qs.map(q => q.t));
    state.count = Math.min(s.defaultCount || 20, qs.length);
    state.mode = 'latihan';
    renderSetup();
    show('setup');
  }

  /* -------- latihan per materi (lintas tahun) -------- */
  function materialItems(){
    const yearSet = state.materialYears.length ? new Set(state.materialYears.map(String)) : null;
    const map = new Map();
    sets.forEach(s => {
      if (s.src === 'tambahan') return;
      if (yearSet && !yearSet.has(String(s.year))) return;
      s.ids.forEach(id => {
        if (!pool[id] || map.has(id)) return;
        map.set(id, { id, q: pool[id] });
      });
    });
    return [...map.values()];
  }

  function renderMaterialPicker(){
    const items = materialItems();
    const counts = {};
    items.forEach(({ q }) => { counts[q.t] = (counts[q.t] || 0) + 1; });
    state.materialTopics = state.materialTopics.filter(t => counts[t]);

    const ordered = TOPICS.concat(Object.keys(counts).filter(t => !TOPICS.includes(t)));
    $('#materialChips').innerHTML = ordered.map(t => {
      const n = counts[t] || 0;
      return `<button type="button" class="chip topic ${state.materialTopics.includes(t) ? 'active' : ''}" data-mt="${esc(t)}" ${n ? '' : 'disabled'}>${esc(t)} · ${n}</button>`;
    }).join('');

    const years = [...new Set(sets.map(s => s.year))].sort((a,b) => a-b);
    $('#materialYears').innerHTML = [
      `<button type="button" class="chip ${state.materialYears.length === 0 ? 'active' : ''}" data-my="semua">Semua tahun</button>`
    ].concat(years.map(y =>
      `<button type="button" class="chip ${state.materialYears.includes(String(y)) ? 'active' : ''}" data-my="${y}">${y}</button>`
    )).join('');

    const total = state.materialTopics.reduce((n,t) => n + counts[t], 0);
    const yearTxt = state.materialYears.length
      ? state.materialYears.slice().sort().join(', ')
      : 'semua tahun';
    $('#materialSummary').innerHTML = total
      ? `<b>${total} soal</b> siap · ${esc(state.materialTopics.join(' + '))} · ${esc(yearTxt)}`
      : 'Pilih minimal satu materi untuk mulai.';
    $('#materialStartBtn').disabled = total === 0;
  }

  function openMaterialSetup(){
    if (!state.materialTopics.length) return;
    const items = materialItems();
    const topics = new Set(state.materialTopics);
    const ids = items.filter(({ q }) => topics.has(q.t)).map(({ id }) => id);
    if (!ids.length) return;
    const years = state.materialYears.length
      ? state.materialYears.slice().sort()
      : [...new Set(sets.map(s => s.year))].sort((a,b) => a-b);
    const title = state.materialTopics.length <= 2
      ? 'Fokus ' + state.materialTopics.join(' + ')
      : `Fokus ${state.materialTopics.length} materi`;
    state.setupSet = {
      id: 'custom', year: null, label: 'Per materi', src: 'custom',
      title,
      desc: `${ids.length} soal pilihan: ${state.materialTopics.join(', ')}. Tahun: ${years.join(', ')}.`,
      ids
    };
    state.setupTopics = new Set(state.materialTopics.filter(t =>
      ids.some(id => pool[id] && pool[id].t === t)
    ));
    state.count = Math.min(20, ids.length);
    state.mode = 'latihan';
    renderSetup();
    show('setup');
  }

  /* ---------------- quiz ---------------- */
  function startQuiz(ids, label, opts){
    opts = opts || {};
    const questions = ids.map(id => pool[id] ? Object.assign({ id }, pool[id]) : null).filter(Boolean);
    if (!questions.length) return;
    state.quizSet = opts.set || null;
    state.quizLabel = label;
    state.questions = opts.shuffle === false ? questions : shuffle(questions);
    state.answers = {};
    state.revealed = {};
    state.idx = 0;
    state.mode = opts.mode || 'latihan';
    state.started = Date.now();
    state.limit = (opts.timer && state.mode !== 'review') ? state.questions.length * 60 : 0;
    if (state.timerId) clearInterval(state.timerId);
    if (state.limit){
      state.timerId = setInterval(tick, 1000);
    }
    $('#quizModeChip').textContent = state.mode === 'ujian'
      ? 'Mode Ujian'
      : state.mode === 'review' ? 'Mode Review' : 'Mode Latihan';
    $('#quizSetName').textContent = label;
    show('quiz');
    renderQuestion();
  }

  function tick(){
    const elapsed = Math.floor((Date.now() - state.started) / 1000);
    const left = state.limit - elapsed;
    $('#quizClock').innerHTML = `<svg class="ic"><use href="#i-clock"/></svg> ${fmtTime(left)}`;
    if (left <= 0){
      clearInterval(state.timerId);
      finishQuiz();
    }
  }

  function bookmarkButton(id, remove){
    const on = hasBookmark(id);
    return `<button type="button" class="btn ghost small bookmark-btn ${on ? 'active' : ''}" data-bm="${esc(id)}"${remove ? ' data-bmremove="1"' : ''}>
      <svg class="ic"><use href="#i-flag"/></svg> <span class="bm-label">${remove ? 'Hapus' : (on ? 'Dibookmark' : 'Bookmark')}</span>
    </button>`;
  }

  function materiBadge(q){
    return q && q.materi ? '<span class="chip materi">Dari materi</span>' : '';
  }

  function openZoom(src){
    let box = document.getElementById('zoomBox');
    if (!box){ box = document.createElement('div'); box.id = 'zoomBox'; box.className = 'zoom-box'; box.setAttribute('role','dialog'); document.body.appendChild(box); }
    box.innerHTML = `<img src="${esc(src)}" alt="Gambar diperbesar"><span class="zoom-close">Tutup ✕</span>`;
    box.classList.add('open');
  }
  function closeZoom(){ const b = document.getElementById('zoomBox'); if (b) b.classList.remove('open'); }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeZoom(); });

  function imgHtml(q){
    if (!q || !q.img) return '';
    return `<figure class="qimg"><button type="button" class="qimg-btn" data-zoom="${esc(q.img)}" aria-label="Perbesar gambar"><img src="${esc(q.img)}" alt="Gambar soal nekropsi" loading="lazy"></button>${q.cap ? `<figcaption>${esc(q.cap)}</figcaption>` : ''}<span class="qimg-hint">Ketuk gambar untuk memperbesar</span></figure>`;
  }

  function renderQuestion(){
    const q = state.questions[state.idx];
    if (!q) return;
    const total = state.questions.length;
    const ans = state.answers[state.idx];
    const review = state.mode === 'review';
    const revealed = !!state.revealed[state.idx];
    const opened = revealed || review;
    const corr = correctArr(q);
    const selected = q.m ? (Array.isArray(ans) ? ans : []) : (ans == null ? [] : [ans]);

    $('#qCounter').textContent = `Soal ${state.idx + 1} / ${total}`;
    $('#qTopic').textContent = q.t;
    $('#qMateri').classList.toggle('hidden', !q.materi);
    $('#qText').innerHTML = bold(q.q).replace(/\n/g,'<br>') + imgHtml(q);
    $('#progressBar').style.width = ((state.idx + 1) / total * 100) + '%';

    $('#qOptions').innerHTML = q.o.map((opt, i) => {
      let cls = 'opt';
      if (selected.includes(i)) cls += ' selected';
      if (opened){
        if (corr.includes(i)) cls += ' correct';
        else if (selected.includes(i)) cls += ' wrong';
      }
      const why = opened && q.w && q.w[i] ? `<span class="why">${esc(q.w[i])}</span>` : '';
      return `<button class="${cls}" data-opt="${i}" ${opened && !review ? 'disabled' : ''}>
        <span class="ltr">${LETTER[i] || (i+1)}</span>
        <span>${esc(opt)}${why}</span>
      </button>`;
    }).join('');

    const exp = $('#qExplain');
    if (opened){
      exp.classList.remove('hidden');
      exp.innerHTML = `<h4><svg class="ic"><use href="#i-spark"/></svg> Kunci: ${corr.map(i => LETTER[i]).join(', ')}</h4>
        <p>${bold(q.e)}</p>
        ${q.m ? '<p class="tag-note">Soal asli boleh lebih dari satu jawaban — jawaban benar harus lengkap.</p>' : ''}
        ${q.pred ? '<p class="tag-note">Soal prediksi 2026 · disusun dari pola UAS 2020–2025 dan materi gabungan.</p>' : ''}`;
    } else {
      exp.classList.add('hidden');
      exp.innerHTML = '';
    }

    // actions
    const hasAnswer = q.m ? (Array.isArray(ans) && ans.length > 0) : ans != null;
    $('#confirmBtn').classList.toggle('hidden', state.mode !== 'latihan' || opened);
    $('#confirmBtn').disabled = !hasAnswer;
    const last = state.idx === total - 1;
    $('#nextBtn').classList.toggle('hidden', review ? last : (!(state.mode === 'ujian' || opened) || last));
    $('#submitBtn').classList.toggle('hidden', review ? false : (!last || !(state.mode === 'ujian' || opened)));
    $('#submitBtn').textContent = review ? 'Selesai review' : 'Kumpulkan jawaban';
    $('#prevBtn').disabled = state.idx === 0;
    const marked = hasBookmark(q.id);
    $('#flagBtn').classList.toggle('active', marked);
    $('#flagBtn').innerHTML = `<svg class="ic"><use href="#i-flag"/></svg> ${marked ? 'Dibookmark' : 'Bookmark'}`;

    const answered = Object.keys(state.answers).filter(k => {
      const a = state.answers[k];
      return qAtIndex(k).m ? (Array.isArray(a) && a.length) : a != null;
    }).length;
    $('#quizProgressText').textContent = review
      ? `${state.idx + 1}/${total} dilihat`
      : `${answered}/${total} terjawab`;
    $('#navAnswered').textContent = review ? `${total} soal review` : `${answered} terjawab`;
    $('#navNote').textContent = review
      ? 'Mode review: kunci & pembahasan terbuka. Klik opsi untuk menandai jawabanmu.'
      : state.mode === 'latihan'
        ? (revealed ? 'Pembahasan sudah terbuka. Lanjut ke soal berikutnya.' : 'Pilih jawaban, lalu konfirmasi untuk melihat pembahasan.')
        : 'Mode ujian: jawaban & pembahasan baru terbuka di akhir.';

    $('#navGrid').innerHTML = state.questions.map((qq, i) => {
      const a = state.answers[i];
      const done = qq.m ? (Array.isArray(a) && a.length > 0) : a != null;
      let cls = 'nav-dot';
      if (done) cls += ' done';
      if (hasBookmark(qq.id)) cls += ' flag';
      if (i === state.idx) cls += ' current';
      return `<button class="${cls}" data-nav="${i}">${i+1}</button>`;
    }).join('');

    if (state.limit){
      const left = state.limit - Math.floor((Date.now() - state.started)/1000);
      $('#quizClock').innerHTML = `<svg class="ic"><use href="#i-clock"/></svg> ${fmtTime(left)}`;
    } else {
      const el = Math.floor((Date.now() - state.started)/1000);
      $('#quizClock').innerHTML = `<svg class="ic"><use href="#i-clock"/></svg> ${fmtTime(el)}`;
    }
  }

  function qAtIndex(k){ return state.questions[Number(k)]; }

  function chooseOption(i){
    const q = state.questions[state.idx];
    if (state.revealed[state.idx]) return;
    if (q.m){
      const cur = Array.isArray(state.answers[state.idx]) ? state.answers[state.idx].slice() : [];
      const pos = cur.indexOf(i);
      if (pos >= 0) cur.splice(pos,1); else cur.push(i);
      state.answers[state.idx] = cur.sort((a,b) => a-b);
    } else {
      state.answers[state.idx] = i;
    }
    renderQuestion();
  }

  function confirmAnswer(){
    const q = state.questions[state.idx];
    const ans = state.answers[state.idx];
    const ok = q.m ? (Array.isArray(ans) && ans.length) : ans != null;
    if (!ok) return;
    state.revealed[state.idx] = true;
    renderQuestion();
  }

  function nextQuestion(){
    if (state.idx < state.questions.length - 1){
      state.idx++;
      renderQuestion();
    } else {
      finishQuiz();
    }
  }

  function exitReview(){
    if (state.timerId) clearInterval(state.timerId);
    state.timerId = null;
    renderBank();
    show('bank');
  }

  /* ---------------- result ---------------- */
  function finishQuiz(){
    if (state.timerId) clearInterval(state.timerId);
    const total = state.questions.length;
    let correct = 0;
    const rows = [];
    state.questions.forEach((q, i) => {
      const ans = state.answers[i];
      const ok = isCorrect(q, ans);
      if (ok) correct++;
      rows.push({ q, ok, ans });
    });
    const pct = total ? Math.round(correct / total * 100) : 0;
    const elapsed = Math.floor((Date.now() - state.started) / 1000);

    state.lastResult = { rows, correct, total, pct, elapsed };
    saveHistory({
      label: state.quizLabel,
      mode: state.mode === 'ujian' ? 'Ujian' : 'Latihan',
      pct, total, correct,
      date: Date.now()
    });

    $('#scoreRing').style.setProperty('--p', pct);
    $('#scorePct').textContent = pct + '%';
    $('#scoreFrac').textContent = `${correct}/${total}`;

    let title, sub, badge;
    if (pct >= 85){ title = 'Kamu sudah kuat 💪'; sub = 'Pertahankan. Sekarang fokus ke topik yang paling lemah dan ulangi soal yang salah.'; badge = 'Luar biasa'; }
    else if (pct >= 70){ title = 'Bagus, tinggal dipoles'; sub = 'Dasar kamu sudah terbentuk. Perbaiki topik dengan bar terendah, lalu ulangi.'; badge = 'Hampir siap'; }
    else if (pct >= 50){ title = 'Setengah jalan'; sub = 'Jangan hafal jawaban. Baca ulang pembahasan tiap soal yang salah, lalu kerjakan lagi.'; badge = 'Perlu latihan'; }
    else { title = 'Belum apa-apa, wajar kok'; sub = 'Mulai dari topik terlemah. Baca pembahasan, lalu ulangi set ini mode Latihan.'; badge = 'Mulai dari dasar'; }
    $('#resultTitle').textContent = title;
    $('#resultSub').textContent = sub;
    $('#resultBadge').innerHTML = `<svg class="ic"><use href="#i-spark"/></svg> ${badge}`;

    const flagged = state.questions.filter(q => hasBookmark(q.id)).length;
    $('#resultStats').innerHTML = `
      <div class="stat ok"><strong>${correct}</strong><span>benar</span></div>
      <div class="stat bad"><strong>${total - correct}</strong><span>salah</span></div>
      <div class="stat flag"><strong>${flagged}</strong><span>bookmark</span></div>
      <div class="stat"><strong>${fmtTime(elapsed)}</strong><span>waktu</span></div>`;

    // topic breakdown
    const byTopic = {};
    rows.forEach(r => {
      const t = r.q.t;
      byTopic[t] = byTopic[t] || { n:0, ok:0 };
      byTopic[t].n++;
      if (r.ok) byTopic[t].ok++;
    });
    $('#topicBreak').innerHTML = Object.entries(byTopic)
      .sort((a,b) => (a[1].ok/a[1].n) - (b[1].ok/b[1].n))
      .map(([t,d]) => {
        const p = Math.round(d.ok/d.n*100);
        const cls = p < 60 ? 'low' : p < 80 ? 'mid' : '';
        return `<div class="tb-row">
          <div class="tb-top"><span>${esc(t)}</span><span>${d.ok}/${d.n} · ${p}%</span></div>
          <div class="tb-bar"><div class="tb-fill ${cls}" style="width:${p}%"></div></div>
        </div>`;
      }).join('') || '<div class="empty-note">Tidak ada data topik.</div>';

    // narrative
    const weak = Object.entries(byTopic).filter(([,d]) => d.ok/d.n < 0.6)
      .sort((a,b) => (a[1].ok/a[1].n) - (b[1].ok/b[1].n)).map(([t]) => t);
    const strong = Object.entries(byTopic).filter(([,d]) => d.ok/d.n >= 0.8).map(([t]) => t);
    const texts = [];
    texts.push(`<p><b>Skor ${pct}%</b> dari ${total} soal. ${pct >= 70 ? 'Kamu sudah di jalur yang benar.' : 'Masih ada ruang untuk naik, dan itu normal.'}</p>`);
    if (strong.length) texts.push(`<p>Topik yang sudah kuat: <b>${strong.map(esc).join(', ')}</b>. Pertahankan dengan review singkat.</p>`);
    if (weak.length) texts.push(`<p>Prioritas berikutnya: <b>${weak.map(esc).join(', ')}</b>. Baca ulang pembahasan di topik ini, lalu ulangi soal yang salah.</p>`);
    else texts.push('<p>Semua topik di atas 60%. Sekarang naikkan akurasi dengan mengulang soal yang salah.</p>');
    if (flagged) texts.push(`<p>Kamu punya <b>${flagged} soal dibookmark</b> dari sesi ini. Buka halaman <b>Bookmark</b> untuk mengeceknya lagi atau mendiskusikannya dengan teman.</p>`);
    if (state.mode === 'ujian') texts.push('<p>Ini mode ujian: pembahasan lengkap baru terbuka di review. Baca pelan-pelan, lalu ulangi.</p>');
    $('#resultAnalysis').innerHTML = texts.join('');

    const wrong = rows.filter(r => !r.ok);
    $('#wrongList').innerHTML = wrong.length ? wrong.map(r => {
      return `<button class="wrong-item" data-review="${r.q.id}">
        <span class="num">✕</span>
        <span>${esc(r.q.q.length > 110 ? r.q.q.slice(0,110) + '…' : r.q.q)}
          <small>${esc(r.q.t)} · jawabanmu: ${answerText(r.q, r.ans)}</small>
        </span>
        <svg class="ic arrow"><use href="#i-arrow"/></svg>
      </button>`;
    }).join('') : '<div class="empty-note">Tidak ada soal salah. Kerja bagus! 🎉</div>';

    $('#retryWrongBtn').disabled = wrong.length === 0;
    show('result');
  }

  function answerText(q, ans){
    if (ans == null || (Array.isArray(ans) && !ans.length)) return 'kosong';
    const arr = Array.isArray(ans) ? ans : [ans];
    return arr.map(i => LETTER[i]).join(', ');
  }

  /* ---------------- review ---------------- */
  function renderReview(onlyId){
    const rows = state.lastResult ? state.lastResult.rows : [];
    let list = rows;
    if (onlyId) list = rows.filter(r => r.q.id === onlyId);
    $('#reviewTitle').textContent = onlyId ? 'Pembahasan soal' : 'Semua pembahasan';
    $('#reviewSub').textContent = onlyId
      ? 'Fokus ke satu soal ini. Baca alasan tiap opsi, bukan hanya kunci.'
      : 'Jawaban benar ditandai hijau. Jawabanmu yang salah ditandai merah muda.';

    $('#reviewList').innerHTML = list.map(r => {
      const q = r.q;
      const corr = correctArr(q);
      const sel = Array.isArray(r.ans) ? r.ans : (r.ans == null ? [] : [r.ans]);
      const opts = q.o.map((o,i) => {
        let cls = 'opt';
        if (corr.includes(i)) cls += ' correct';
        else if (sel.includes(i)) cls += ' wrong';
        return `<div class="${cls}"><span class="ltr">${LETTER[i]}</span>
          <span>${esc(o)}${q.w && q.w[i] ? `<span class="why">${esc(q.w[i])}</span>` : ''}</span></div>`;
      }).join('');
      return `<article class="review-item card">
        <div class="q-head">
          <span class="q-counter">${r.ok ? '✓ Benar' : '✕ Salah'}</span>
          <div class="q-head-right">
            ${materiBadge(q)}
            <span class="chip topic">${esc(q.t)}</span>
            ${bookmarkButton(q.id)}
          </div>
        </div>
        <div class="q-text">${bold(q.q).replace(/\n/g,'<br>')}${imgHtml(q)}</div>
        <div class="options">${opts}</div>
        <div class="explain">
          <h4><svg class="ic"><use href="#i-spark"/></svg> Inti pembahasan</h4>
          <p>${bold(q.e)}</p>
          <p class="tag-note">Jawabanmu: <b>${answerText(q, r.ans)}</b> · Kunci: <b>${correctArr(q).map(i => LETTER[i]).join(', ')}</b></p>
        </div>
      </article>`;
    }).join('') || '<div class="empty-note">Belum ada pembahasan.</div>';

    show('review');
    if (onlyId){
      const el = $('#reviewList').firstElementChild;
      if (el) el.scrollIntoView({ behavior:'smooth', block:'start' });
    }
  }

  /* ---------------- bookmarks ---------------- */
  function renderBookmarks(){
    const ids = state.bookmarks.filter(id => pool[id]);
    updateBookmarkBadge();
    $('#bookmarkQuizBtn').disabled = ids.length === 0;
    $('#bookmarkClearBtn').disabled = ids.length === 0;
    $('#bookmarkSub').textContent = ids.length
      ? `${ids.length} soal kamu simpan. Kunci dan pembahasan langsung ditampilkan supaya bisa kamu cek atau diskusikan dengan teman.`
      : 'Simpan soal saat mengerjakan, lalu cek lagi kapan saja. Kunci dan pembahasan langsung ditampilkan.';

    $('#bookmarkList').innerHTML = ids.length ? ids.map((id, idx) => {
      const q = pool[id];
      const corr = correctArr(q);
      const key = corr.map(i => LETTER[i]).join(', ');
      const opts = q.o.map((o,i) =>
        `<div class="opt static${corr.includes(i) ? ' correct' : ''}"><span class="ltr">${LETTER[i] || (i+1)}</span><span>${esc(o)}</span></div>`
      ).join('');
      const whys = (q.w || []).map((w,i) =>
        `<li class="${corr.includes(i) ? 'ok' : ''}"><b>${LETTER[i] || (i+1)}.</b> ${esc(w)}</li>`
      ).join('');
      return `<article class="review-item card bookmark-item" data-bmcard="${esc(id)}">
        <div class="q-head">
          <span class="q-counter">Bookmark ${idx + 1}</span>
          <div class="q-head-right">
            ${materiBadge(q)}
            <span class="chip topic">${esc(q.t)}</span>
            ${bookmarkButton(id, true)}
          </div>
        </div>
        <div class="q-text">${bold(q.q).replace(/\n/g,'<br>')}</div>
        <div class="options">${opts}</div>
        <div class="explain" data-bmexp="${esc(id)}">
          <h4><svg class="ic"><use href="#i-spark"/></svg> Kunci: ${key}</h4>
          <p>${bold(q.e)}</p>
          ${q.m ? '<p class="tag-note">Soal ini punya lebih dari satu jawaban benar.</p>' : ''}
          ${whys ? `<ul class="bm-why">${whys}</ul>` : ''}
        </div>
        <div class="bm-foot">
          <button type="button" class="btn ghost small" data-bmcopy="${esc(id)}">
            <svg class="ic"><use href="#i-copy"/></svg> <span class="cp-label">Salin soal</span>
          </button>
          <span class="bm-hint">Kunci &amp; pembahasan langsung ditampilkan. Tombol salin hanya mengirim soal tanpa kunci.</span>
        </div>
      </article>`;
    }).join('') : `<div class="empty-note">
      Belum ada bookmark. Saat mengerjakan soal, klik <b>Bookmark</b> di kartu soal atau di review.
      Soal yang kamu ragu akan muncul di sini. 💗
      <div style="margin-top:12px"><button class="btn primary small" data-go="bank">Pilih soal dulu</button></div>
    </div>`;
  }

  function openBookmarkSetup(){
    const ids = state.bookmarks.filter(id => pool[id]);
    if (!ids.length) return;
    const qs = ids.map(id => Object.assign({ id }, pool[id]));
    state.setupSet = {
      id: 'bookmarks', year: null, label: 'Bookmark', src: 'custom',
      title: 'Bookmark soal',
      desc: `${qs.length} soal yang kamu simpan. Pilih mode lalu kerjakan ulang.`,
      ids
    };
    state.setupTopics = new Set(qs.map(q => q.t));
    state.count = Math.min(20, qs.length);
    state.mode = 'latihan';
    renderSetup();
    show('setup');
  }

  /* ---------------- rangkuman ---------------- */
  function sumTable(head, rows){
    return `<div class="sum-table-wrap"><table class="sum-table">
      <thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
  }

  const SUM_JUMP = [
    ['alur','Alur & syarat','i-paw'],
    ['posisi','Posisi & insisi','i-heart'],
    ['ruminansia','Ruminansia','i-flag'],
    ['organ','Organ khas','i-flask'],
    ['fiksasi','Fiksatif & fiksasi','i-flask'],
    ['sampling','Sampling & kirim','i-book'],
    ['satwa','Satwa eksotik','i-spark'],
    ['euthanasia','Euthanasia & artefak','i-bolt']
  ];

  function renderRangkuman(){
    $('#sumJump').innerHTML = SUM_JUMP.map(([id,label,icon]) =>
      `<button class="sum-chip" data-sum="${id}"><svg class="ic"><use href="#${icon}"/></svg>${label}</button>`
    ).join('');

    const alur = `
      <p class="sum-lead">Nekropsi = <b>bedah bangkai / pemeriksaan postmortem</b> untuk menetapkan sebab kematian. Alurnya selalu: <b>amankan diri &amp; lokasi → catat anamnesa → periksa luar → buka rongga → nilai in situ → ambil organ &amp; sampel → kembalikan organ</b>.</p>
      <div class="sum-steps">
        <div class="sum-step"><span class="step-n">1</span><div><b>Cek kelayakan &amp; waktu</b><p>Hewan harus sudah mati. Nekropsi secepatnya: materi ruminansia menyebut batas <b>3–6 jam</b>, kunci UAS 2025 menyebut <b>maksimal 3 jam</b>, materi satwa liar <b>6–8 jam</b>. Makin lama, autolisis makin mengaburkan lesi. Hewan hidup → eutanasia dulu.</p></div></div>
        <div class="sum-step"><span class="step-n">2</span><div><b>Amankan lokasi &amp; APD</b><p>Jauh dari hewan lain, pakan, sumber air, dan pekerja. Permukaan ideal beton yang mudah didesinfeksi; bila tanah, pilih yang <b>terkena sinar matahari</b>. Basahi bangkai dengan air/desinfektan. APD wajib di <b>setiap</b> nekropsi, bukan hanya saat curiga zoonosis.</p></div></div>
        <div class="sum-step"><span class="step-n">3</span><div><b>Anamnesa &amp; recording</b><p>Catat umur, jenis kelamin, siklus produksi, breed, gejala sebelum mati, riwayat penyakit/trauma, lokasi mati, cairan dari lubang tubuh, hewan lain yang terdampak, dan dugaan pakan. Sumber anamnesa: pemilik, keeper, petugas kandang, warga sekitar yang <b>menetap</b>, dan catatan/recording.</p></div></div>
        <div class="sum-step"><span class="step-n">4</span><div><b>Periksa eksternal</b><p>Warna dan kondisi kulit/bulu, mata, telinga, rongga mulut, alat kelamin luar, perineum; palpasi rangka, persendian, dan otot. Catat lesi eksternal, trauma, serta bukti intervensi medis/bedah.</p></div></div>
        <div class="sum-step"><span class="step-n">5</span><div><b>Buka rongga &amp; nilai in situ</b><p>Refleksikan kulit, buka abdomen lalu thorax. Periksa <b>in situ</b>: posisi, warna, ukuran, cairan, adhesi, dan tingkat autolisis organ sebelum diangkat. Uji tekanan negatif intrathorak dengan menusuk diafragma/intercostae.</p></div></div>
        <div class="sum-step"><span class="step-n">6</span><div><b>Ambil sampel lalu tutup</b><p>Isolasi mikroba <b>paling awal</b> dan aseptis; histopatologi segera setelah lesi ditemukan (potongan ≤1 cm, formalin 10%, volume 10:1). Kembalikan organ ke rongga tubuh, tutup bangkai, musnahkan dengan benar.</p></div></div>
      </div>
      <h4 class="sum-h">Tahapan nekropsi (istilah yang sering ditanyakan)</h4>
      ${sumTable(['Tahap','Isi'], [
        ['Inspeksi','Pengamatan eksternal + insisi awal untuk mengekspos organ dan rongga tubuh.'],
        ['Disseksi','Pemeriksaan organ lebih rinci (in situ → ex situ) dan pengambilan sampel; <b>sampel steril diambil di tahap ini</b>.'],
        ['Display','Penataan/pemaparan temuan untuk dokumentasi.'],
        ['Insenerasi','Pemusnahan bangkai.'],
        ['Pemeriksaan penunjang','Histopatologi, mikrobiologi, toksikologi, dan uji lain di laboratorium.']
      ])}
      <div class="sum-callout warn"><b>Jebakan:</b> anamnesa hanya <b>mengarahkan</b> tindakan nekropsi — kesimpulan diagnosis tidak dibuat dari anamnesa saja. Pada domba/sapi, sampel histopatologi wajib mencakup <b>lesi + jaringan normal di sekitarnya</b> dalam satu blok, bukan hanya bagian yang sakit.</div>
      <div class="sum-banner card sum-quiz">
        <span class="icon-badge"><svg class="ic"><use href="#i-bolt"/></svg></span>
        <div><b>Hafalkan alat, prosedur &amp; istilah</b><p>30 soal kilat: rib cutter, tissue cassette, xilen, the pluck, biopsi, in situ, dan organ khas.</p></div>
        <button class="btn primary small" data-set="kuis-alat">Mulai kuis 30 soal <svg class="ic"><use href="#i-arrow"/></svg></button>
      </div>
    `;

    const posisi = `
      <p class="sum-lead">Sebelum mengingat urutan langkah, pastikan <b>posisi</b> dan <b>titik insisi pertama</b>. Salah posisi = organ tertutup atau rusak.</p>
      ${sumTable(['Hewan','Posisi','Insisi / langkah awal'], [
        ['Sapi &amp; ruminansia (termasuk kancil)','<b>Rebah lateral sinister</b> (sisi kiri di bawah) — rumen di dasar','Insisi pertama di bawah rahang (mandibula), lanjut sepanjang ventral di antara tungkai depan dan di atas udder/genitalia; refleksikan kulit.'],
        ['Anjing &amp; kucing','<b>Rebah lateral sinister</b>','Sayatan kulit dari axilla ke kranial sepanjang garis tengah hingga simfisis mandibula, lalu kaudal menuju perineum tepat dorsal genitalia eksterna.'],
        ['Kadal &amp; ular','<b>Terlentang rata</b> di punggung','Insisi ventral midline dari kloaka hingga tepat di bawah rahang bawah.'],
        ['Bunglon (terkompresi lateral)','<b>Miring ke samping</b>','Tungkai didislokasi: potong kelompok otot &amp; tendon di bawahnya, lipat ke belakang; insisi dari kloaka ke arah tungkai depan/tulang belikat lalu ke sisi dorsal.'],
        ['Bearded dragon','<b>Rebah lateral</b>','Ekstremitas kaudal dipotong; insisi dari kloaka ke arah dorsal sampai ekstremitas kranial, lalu ke ventral dan kembali ke kloaka via ventral midline.'],
        ['Penyu','<b>Terlentang</b>','Plastron digergaji transversal/dipotong mengikuti garis putus-putus lalu diangkat; muskulus abdomen dilepas untuk membuka koelom; muskulus pektoralis &amp; kaki depan dilepas bila perlu.'],
        ['Primata','<b>Rebah dorsal</b>, kepala menjauhi operator','Insisi sepanjang midline tubuh hingga mandibula; organ diperiksa in situ lalu ex situ.'],
        ['Pinniped (singa laut/anjing laut)','<b>Rebah dorsal</b>','Banyak insisi sedalam blubber, lalu blubber direfleksikan sepanjang bidang fasia.'],
        ['Badak','Mengikuti pola <b>sapi</b>','Prinsip nekropsi sama dengan sapi.'],
        ['Hewan coba (rodensia)','<b>Rebah dorsal</b>','Insisi midline dari bawah mandibula → buka kulit sampai subkutan &amp; fasia → buka otot abdomen.']
      ])}
      <div class="sum-callout"><b>Kelompokkan:</b> lateral sinister = sapi, kancil, anjing, kucing. Lateral/miring = bunglon, bearded dragon. Terlentang = kadal, ular, penyu. Rebah dorsal = primata, pinniped, hewan coba. Badak = ikuti sapi.</div>
      <h4 class="sum-h">Urutan 10 langkah nekropsi anjing &amp; kucing</h4>
      <div class="sum-steps">
        <div class="sum-step"><span class="step-n">1</span><div><b>Timbang hewan</b><p>Catat berat → informasi objektif BCS dan ukuran relatif organ viscera.</p></div></div>
        <div class="sum-step"><span class="step-n">2</span><div><b>Pemeriksaan eksternal</b><p>Identitas (spesies, breed, sex, warna, tato/microchip), bukti intervensi medis/bedah, lesi eksternal.</p></div></div>
        <div class="sum-step"><span class="step-n">3</span><div><b>Buka kulit &amp; ekstremitas</b><p>Lateral sinister; sisi medial paha untuk saraf siatik; potong diafisis femur dengan gunting tulang untuk sampel tulang &amp; sumsum.</p></div></div>
        <div class="sum-step"><span class="step-n">4</span><div><b>Buka rongga abdomen</b><p>Sayatan awal kaudal costae di titik tertinggi → ilium → ventral sedekat dinding tubuh → flap dilipat ke ventral.</p></div></div>
        <div class="sum-step"><span class="step-n">5</span><div><b>Buka rongga thorax</b><p>Potong kartilago costae yang melekat ke sternum, potong costae dorsal, retraksi ke dorsal.</p></div></div>
        <div class="sum-step"><span class="step-n">6</span><div><b>Periksa in situ</b><p>Posisi, warna, cairan, tingkat autolisis; potong &amp; periksa omentum untuk melihat intestinum.</p></div></div>
        <div class="sum-step"><span class="step-n">7</span><div><b>Ambil kelenjar adrenal</b><p>Organ <b>pertama</b> yang diambil karena kecil dan mudah terlewatkan.</p></div></div>
        <div class="sum-step"><span class="step-n">8</span><div><b>Ambil the pluck</b><p>Lidah, trakea, esofagus, tiroid, timus, jantung, paru: sayatan V di mandibula → frenulum → aparatus hioid → pembuluh ke kaki depan &amp; ligamen sternoperikardial → aorta &amp; vena cava → esofagus terakhir.</p></div></div>
        <div class="sum-step"><span class="step-n">9</span><div><b>Ambil saluran cerna, hepar, lien</b><p>Ikat rektum dengan <b>dua tali</b> dan potong di antaranya (cegah kontaminasi feses); ginjal tetap di rongga tubuh; potong diafragma sepanjang tepi costae.</p></div></div>
        <div class="sum-step"><span class="step-n">10</span><div><b>Kepala &amp; otak</b><p>Lepas sendi atlanto-oksipital (jari di ruang intermandibular + hiperekstensi kepala di tepi meja); gergaji cranium dari foramen magnum, sayatan awal medial kondilus oksipital sudut <b>45°</b>.</p></div></div>
      </div>
      <div class="sum-callout warn"><b>Jebakan urutan:</b> adrenal <b>sebelum</b> the pluck; the pluck <b>sebelum</b> saluran cerna; esofagus dipotong <b>terakhir</b> saat mengeluarkan the pluck; ginjal <b>tidak</b> ikut diangkat bersama saluran cerna; sampel urin diambil dengan spuit dari vesica sebelum saluran kemih diangkat.</div>
    `;

    const ruminansia = `
      <p class="sum-lead">Pola soal ruminansia: <b>posisi → organ khas → tekanan negatif → otak → sampel &amp; keracunan</b>.</p>
      <div class="sum-two">
        <div class="sum-mini regen"><h4>Lambung majemuk (4 kompartemen)</h4><ul>
          <li><b>Rumen</b> — mukosa seperti karpet berbulu, ribuan papilla; sumber cairan untuk cek <b>pH</b> (grain overload).</li>
          <li><b>Reticulum</b> — gambaran <b>sarang lebah (honeycomb)</b>; tempat benda logam bersarang (hardware disease → perikardium).</li>
          <li><b>Omasum</b> — terasa padat, berlipat seperti <b>daun buku</b>.</li>
          <li><b>Abomasum</b> — lambung sejati berdinding kelenjar.</li>
        </ul></div>
        <div class="sum-mini nonregen"><h4>Usus &amp; organ lain</h4><ul>
          <li><b>Peyer's patches</b> → khas di <b>ileum</b>.</li>
          <li><b>Spiral colon</b> → kolon berputar khas ruminansia, dibuka di beberapa tempat.</li>
          <li><b>Ginjal</b> → kapsul dikupas untuk menilai permukaan luar; diiris memanjang untuk korteks &amp; medula.</li>
          <li><b>Ginjal &amp; intestinum</b> → sama-sama cepat autolisis.</li>
          <li><b>Otak</b> → cut A 1/3 jarak mata–poll; cut B lateral ke foramen magnum; cut C tepat posterior foramen magnum.</li>
        </ul></div>
      </div>
      <h4 class="sum-h">Tekanan negatif intrathorak</h4>
      <p class="sum-note" style="font-size:.82rem;color:var(--ink-soft)">Rongga thorax normal bertekanan <b>negatif</b> sehingga paru mengembang. Tusuk <b>diafragma</b> (atau intercostae) sambil mendengar udara masuk, lalu amati <b>pergerakan diafragma</b> dan paru mengempis. Ini yang ditanyakan — bukan sekadar “incisi”.</p>
      <h4 class="sum-h">Keracunan, penyakit &amp; sampel</h4>
      ${sumTable(['Kasus','Temuan kunci','Sampel / tindakan'], [
        ['Antrak (anthrax)','Mati mendadak; darah hitam pekat sulit membeku dari hidung, mulut, anus; bangkai cepat membengkak','<b>Jangan buka bangkai</b> di lapangan; curigai antrak, ambil darah perifer untuk pewarnaan, laporkan; nekropsi hanya di fasilitas terisolasi.'],
        ['Keracunan pakan akut','Tidak spesifik','Sisa pakan, isi saluran pencernaan, darah, hepar. <b>Bukan</b> tulang &amp; gigi.'],
        ['Lantana camara','Fotosensitisasi, ikterus, hepar kuning-cokelat (lantanin)','Hepar &amp; ginjal, darah, isi rumen &amp; usus. <b>Bukan</b> tulang &amp; gigi.'],
        ['Fasciolosis','Saluran empedu menebal, cacing daun','Tekan <b>vesica fellea</b> sebelum duodenum dipotong, lihat aliran empedu ke <b>duodenum</b>; periksa duktus koledokus.'],
        ['Goiter','Pembesaran tiroid','Organ tiroid, pakan, tanah, darah (semua).'],
        ['Grain overload / asidosis rumen','pH rumen rendah, mukosa merah/edema, papilla rusak','Ukur pH cairan rumen; periksa isi rumen.'],
        ['Masalah nutrisi','Riwayat pakan','Pertimbangkan analisis pakan.'],
        ['Spesimen segar (tanpa fiksatif)','—','Container + <b>icepack</b>, bertahan sekitar <b>3–4 hari</b>; fiksasi: formalin 10%, perbandingan 1:10, potongan ≤1 cm.']
      ])}
      <div class="sum-callout warn"><b>Eutanasia ruminansia:</b> captive bolt (penetrating/non-penetrating) tetap menyisakan fungsi napas dan gerakan tungkai → <b>wajib</b> diikuti bahan kimia (mis. natrium pentobarbital IV) atau eksanguinasi. Gunshot ke otak menyebabkan kerusakan jaringan langsung.</div>
    `;

    const organ = `
      <p class="sum-lead">Pertanyaan “organ apa yang dimaksud” biasanya memberi <b>ciri makroskopis</b>. Cocokkan ciri → organ → spesies.</p>
      ${sumTable(['Ciri / temuan','Organ / struktur','Catatan'], [
        ['Permukaan seperti karpet berbulu, ribuan papilla','Rumen','Ruminansia; pH rumen untuk grain overload.'],
        ['Gambaran sarang lebah (honeycomb)','Reticulum','Ruminansia; lokasi benda logam (hardware disease).'],
        ['Lipatan seperti daun buku, terasa padat','Omasum','Ruminansia.'],
        ['Jaringan limfoid agregat','Peyer\'s patches','Ileum ruminansia.'],
        ['Kolon berputar','Spiral colon','Ruminansia.'],
        ['Hati memanjang vs kompak','Hati ular memanjang; hati kadal kompak','Kandung empedu piton dapat berada di dalam hati.'],
        ['Struktur gelap memanjang seperti tumpukan koin (stack of coins) di posterior dekat pelvis','Ginjal ular (piton)','Vas deferens merah muda pucat berjalan di sampingnya.'],
        ['Dua organ bulat kecil dikelilingi adrenal','Testis ular jantan','Betina: folikel berbagai ukuran dihitung.'],
        ['Jantung di sepertiga kranial ventral','Jantung ular','Di bawah tulang rusuk dekat persimpangan esofagus–trakea.'],
        ['Fat pads tersebar sepanjang rongga tubuh, sebagian dekat jantung','Piton','Pada tegu fat pads terkonsentrasi dekat pelvis.'],
        ['Lambung tiga kompartemen; rugae gastrik menonjol','Lambung pinniped','Diinsisi sepanjang kurvatura mayor lalu direfleksikan.'],
        ['Fokus/bintik hitam multipel di perbatasan kortikomedularis','TB lymph node','Pinniped; skrining tuberkulosis.'],
        ['Paru tiga lobus','Paru pinniped','Pola mottled pink–ungu di permukaan.'],
        ['Jaringan sekitar nodus merah gelap &amp; edema; korteks agak menebal; medula mottled','Lymphoid hyperplasia','Pinniped.'],
        ['Lidah, trakea, esofagus, tiroid, timus, jantung, paru','The pluck','Anjing &amp; kucing.'],
        ['Kelenjar kecil di dekat ginjal, pucat','Kelenjar adrenal','Pinniped/anjing: diambil paling awal pada anjing.'],
        ['Cangkang ventral = plastron; dorsal = karapas','Penyu','Plastron digergaji transversal; karapas dipertahankan.']
      ])}
      <div class="sum-callout warn"><b>Jebakan:</b> “organ pertama yang diambil saat nekropsi anjing” = <b>kelenjar adrenal</b> (bukan jantung/hati). “Organ yang tidak boleh diabaikan pada rabies” = <b>otak</b> (hipokampus lokasi khas badan Negri).</div>
    `;

    const fiksasi = `
      <p class="sum-lead">Soal fiksasi hampir selalu menanyakan satu dari empat hal: <b>tujuan</b>, <b>jenis fiksatif</b>, <b>faktor yang memengaruhi</b>, atau <b>protokol</b>.</p>
      <div class="sum-steps">
        <div class="sum-step"><span class="step-n">1</span><div><b>Tujuan fiksasi</b><p>Mencegah degenerasi postmortem &amp; <b>autolisis</b> (enzim hidrolitik), menghentikan bakteri, <b>mengeraskan</b> jaringan (koagulasi protein), dan memberi efek <b>mordanting</b> agar mudah diwarnai.</p></div></div>
        <div class="sum-step"><span class="step-n">2</span><div><b>Pilih fiksatif</b><p>Rutin histologi: <b>BNF/formalin 10%</b>. EM: <b>glutaraldehida + osmium tetroksida</b>. Testis: <b>Bouin</b>. Crustacea/eksoskeleton: <b>AFA-Davidson</b>. Parasit/cacing: <b>AFA</b> atau etanol 70%.</p></div></div>
        <div class="sum-step"><span class="step-n">3</span><div><b>Cek faktor fiksasi</b><p>Buffer (fosfat, bikarbonat, kakodilat, kolidin) &amp; <b>pH 6–8</b>; suhu tinggi → lebih cepat (LM), suhu rendah → morfologi lebih baik (EM); ketebalan, konsentrasi, osmolalitas, durasi, volume.</p></div></div>
        <div class="sum-step"><span class="step-n">4</span><div><b>Imersi</b><p>Potongan maksimal <b>1 cm</b> (1×1×1 cm³) atau 1 cm untuk organ tubular; rasio larutan : organ = <b>10:1 atau 15–20:1</b>; organ mengapung (paru) dibungkus <b>kasa/paper towel</b> agar tetap terendam; formalin 10% minimal 24 jam selama terendam &amp; selalu ditambah.</p></div></div>
        <div class="sum-step"><span class="step-n">5</span><div><b>Perfusi</b><p>Anestesi dalam (<b>natrium pentobarbital 60 mg/kg IP</b>) → perfusi → nekropsi → imersi. Volume pengawet: <b>400 ml tikus</b>, <b>200 ml mencit</b>; didahului PBS 25–50 ml + heparin (1000 U/ml dalam PBS).</p></div></div>
        <div class="sum-step"><span class="step-n">6</span><div><b>Angka yang sering keluar</b><p>Jaringan <b>4 mm</b> dalam NBF 10% volume 10–20× → <b>8 jam</b> suhu ruang (dipersingkat 25–40% pada 40°C). Penetrasi <b>1 mm/jam</b>. Durasi ideal <b>8 jam</b>; &gt;8 jam → jaringan keras &amp; antigen hilang. Penyusutan formaldehida + parafin <b>33%</b>.</p></div></div>
      </div>
      <h4 class="sum-h">Jenis fiksatif → cara kerja → kegunaan</h4>
      ${sumTable(['Kelompok','Contoh','Cara kerja &amp; catatan'], [
        ['Crosslinking — aldehida','Formaldehida/formalin, glutaraldehida','Membentuk ikatan kovalen silang antarprotein; formaldehida terutama berikatan dengan residu <b>lisin</b>; menjaga struktur sekunder (dan sebagian tersier) protein.'],
        ['Crosslinking — aldehida','Glutaraldehida','Dipakai untuk <b>EM</b> bersama osmium tetroksida; menyebabkan penyusutan nukleus &amp; sitoplasma (osmium menyebabkan swelling sehingga seimbang).'],
        ['Crosslinking — oxidising agent','Osmium tetroksida, kalium dikromat, asam kromat, kalium permanganat','Osmium = fiksatif sekunder <b>EM</b>; tidak dipakai untuk mikroskopi cahaya karena penetrasi buruk. Glutaraldehida <b>bukan</b> oxidising agent.'],
        ['Precipitating / denaturing','Etanol, metanol, aseton, asam asetat','Menurunkan kelarutan protein &amp; mengganggu interaksi hidrofobik. Alkohol → shrinkage; asam asetat → swelling; kombinasi keduanya menjaga morfologi.'],
        ['Campuran khusus','Bouin (formaldehida + asam asetat glasial + asam pikrat)','Fiksasi <b>testis</b>; mempertahankan nukleus &amp; kromosom saat meiosis.'],
        ['Campuran khusus','Zenker (HgCl2, K-dikromat, NaSO4)','Mempertahankan kromatin nukleus &amp; serat jaringan; toksik; tidak menjaga organel sitoplasma halus (mitokondria).'],
        ['Campuran khusus','AFA-Davidson (alkohol + formaldehida + asam asetat glasial)','Untuk <b>crustacea/eksoskeleton</b>.']
      ])}
      <div class="sum-callout warn"><b>Formalin bukan untuk EM:</b> metanol yang ditambahkan pada sediaan komersial bersifat <b>mendenaturasi</b> komponen jaringan. Jangan tertukar juga: alkohol bertingkat pada tissue processing = <b>dehidrasi</b>, bukan fiksasi.</div>
    `;

    const sampling = `
      <p class="sum-lead">Alur sampel: <b>sumber → waktu pengambilan → fiksasi → tissue processing → label &amp; pengiriman</b>.</p>
      ${sumTable(['Sumber / jenis','Definisi &amp; contoh'], [
        ['Biopsi','Potongan jaringan/organ dari hewan yang <b>masih hidup</b> — bisa eksisi bedah.'],
        ['Autopsi / nekropsi','Potongan jaringan/organ dari <b>bangkai</b> hewan mati.'],
        ['Sitopatologi','Pemeriksaan sel dari urin, darah, CSF, asites, cairan pleura — bukan arsitektur jaringan.'],
        ['Tanpa fiksatif','Untuk pemeriksaan enzim jaringan (GST, ODC), ekstraksi DNA/RNA.'],
        ['Dengan fiksatif','Histologi/histopatologi, imunohistokimia/sitokimia, immunofluorescent, TEM.']
      ])}
      <h4 class="sum-h">Urutan &amp; aturan pengambilan</h4>
      <div class="sum-steps">
        <div class="sum-step"><span class="step-n">1</span><div><b>Mikroba paling awal</b><p>Isolasi agen mikroba diambil <b>paling awal</b>, aseptis, sebelum organ dimanipulasi/dibuka — jangan di akhir nekropsi. Alat bersih/steril; ambil 2–3 sampel per organ bila untuk kultur.</p></div></div>
        <div class="sum-step"><span class="step-n">2</span><div><b>Histopatologi saat lesi terlihat</b><p>Begitu lesi ditemukan, ambil sampel dan <b>langsung difiksasi</b>. Sertakan jaringan normal di sekitarnya; potong ≤1 cm.</p></div></div>
        <div class="sum-step"><span class="step-n">3</span><div><b>Fiksasi &amp; simpan</b><p>Formalin 10%, volume 10:1 (atau 15–20:1), potongan 1×1×1 cm³. Spesimen segar tanpa fiksatif: wadah + <b>icepack</b>, bertahan ±3–4 hari. Tanpa fiksatif di suhu ruang → autolisis &amp; pembusukan.</p></div></div>
        <div class="sum-step"><span class="step-n">4</span><div><b>Tissue processing</b><p>Fiksasi → <b>dehidrasi</b> (alkohol bertingkat) → <b>clearing</b> (xilen) → <b>embedding</b> (parafin) → sectioning → pewarnaan (H&amp;E).</p></div></div>
        <div class="sum-step"><span class="step-n">5</span><div><b>Label &amp; kirim</b><p>Label cetak di <b>bagian atas vial</b>; stiker warna untuk lab berbeda; inisial nama &amp; nomor vial; tulis dengan <b>pensil</b> atau spidol permanen khusus histologi; sertakan surat pengantar.</p></div></div>
        <div class="sum-step"><span class="step-n">6</span><div><b>Formalin 10% dari stok 37%</b><p>Untuk 1 liter: <b>100 ml formalin 37% + 900 ml aquades/PBS</b> (≈4% formaldehida). Bukan 370 ml stok.</p></div></div>
      </div>
      <div class="sum-callout warn"><b>Jebakan:</b> alkohol bertingkat = <b>dehidrasi</b>, bukan fiksasi. Label tissue cassette harus <b>pensil</b> karena tahan alkohol, xilen, dan parafin panas; spidol/pulpen/krayon luntur. Nekropsi <b>bukan satu-satunya</b> sumber sampel histopatologi — biopsi dan eksisi bedah juga bisa.</div>
    `;

    const satwa = `
      <p class="sum-lead">Soal satwa liar banyak bertipe <b>definisi, daftar “kecuali”, dan ciri khas reptil/pinniped</b>.</p>
      <div class="sum-two">
        <div class="sum-mini"><h4>Definisi OIE &amp; manfaat</h4><ul>
          <li><b>Wildlife</b> = fenotipnya tidak dipengaruhi seleksi manusia &amp; hidup independen dari pengawasan/kontrol langsung manusia. Satwa penangkaran (kebun binatang, suaka) dengan kode genetik sama tetap satwa liar.</li>
          <li>Manfaat nekropsi: menilai <b>sebab &amp; keadaan kematian</b>; informasi spesies, habitat, bahaya paparan; mempelajari anatomi, fisiologi, mikroflora, parasit, penyakit. <b>Harga jual bukan</b>.</li>
          <li>Penyebab sulit: tanpa riwayat, bangkai dimakan predator/nekrofagus atau di lokasi sulit, gejala tak teramati, dekomposisi, kematian mendadak tanpa lesi, pemeriksa tak kenal anatomi normal. <b>Riwayat lengkap bukan</b> penyebab sulit.</li>
        </ul></div>
        <div class="sum-mini"><h4>Data &amp; pemeriksaan eksternal</h4><ul>
          <li><b>Data recording</b>: identitas kasus (kode, tanggal, waktu, lokasi, klien), tenaga profesional, anamnesis/riwayat klinis, ringkasan situasi, catatan temuan, jenis &amp; jumlah sampel. Nilai ekonomi bukan.</li>
          <li><b>Eksternal</b>: kulit, ekstremitas, ektoparasit, kondisi otot, mata, rongga mulut, struktur rangka. pH rumen bukan.</li>
          <li><b>Anamnesa dulu</b> sebelum nekropsi penyu liar; morfometrik saat eksternal.</li>
        </ul></div>
      </div>
      <h4 class="sum-h">Penyu: kode bangkai &amp; sampel</h4>
      ${sumTable(['Kode / pertanyaan','Makna'], [
        ['Code 1','Segar, mati baru.'],
        ['Code 2','Pembusukan awal.'],
        ['Code 3','Dekomposisi lanjut: membengkak berisi gas, jaringan lunak rusak, bau busuk.'],
        ['Code 4','Hanya sisa tulang/rangka (carapace &amp; plastron).'],
        ['Analisis nutrisi','Code 4 → <b>carapace</b> (isi lambung/usus/sisa makanan sudah hilang).'],
        ['Penentuan umur','<b>Humerus</b> (garis pertumbuhan).'],
        ['Identifikasi spesies','Bentuk carapace, plastron, dan kepala.'],
        ['Pengambilan darah','Vena subcarapace, jugularis, dorso cervicalis. <b>Bukan</b> vena saphena.'],
        ['Spikula esofagus','Abnormalitas pada penyu terdampar.'],
        ['Setelah plastron diangkat','Lepas <b>muskulus abdomen</b> untuk membuka koelom; baru muskulus pektoralis &amp; kaki depan bila perlu.'],
        ['Membuka plastron','Digergaji <b>transversal</b>.']
      ])}
      <div class="sum-callout"><b>Badak</b> = prinsip nekropsi seperti <b>sapi</b>. <b>Biawak</b>: tekanan negatif thorax diperiksa dengan menusuk intercostae. <b>Ular</b>: jantung sepertiga kranial ventral; ginjal = stack of coins di posterior dekat pelvis. <b>Bunglon</b>: miring, tungkai didislokasi.</div>
    `;

    const euthanasia = `
      <p class="sum-lead">Euthanasia = kematian <b>tanpa nyeri</b> yang disengaja pada hewan yang menderita penyakit tak tersembuhkan atau nyeri. Syarat: keamanan manusia, kesejahteraan hewan, restraint, praktis, kemahiran operator, biaya, dan diagnosis.</p>
      <h4 class="sum-h">Metode menurut AVMA (satwa liar) — hafalkan kata kuncinya</h4>
      ${sumTable(['Metode','Kata kunci / syarat'], [
        ['Chemical','Overdosis anestesi injeksi (barbiturat, <b>KCl</b>).'],
        ['Gas inhalasi, CO2, CO, gas inert','Dapat diterima pada <b>burung &amp; mamalia kecil</b> bila metode lain tidak tersedia.'],
        ['Firearms','Dapat diterima pada satwa liar bebas/tertangkap/terkurung, asalkan peluru diarahkan ke <b>kepala untuk menghancurkan otak</b>.'],
        ['Eksanguinasi','Hanya <b>adjunctive</b> (tambahan) dan hanya setelah hewan dianestesi atau <b>tidak sadar</b>.'],
        ['Dislokasi servikal / dekapitasi','Untuk <b>mamalia kecil dan burung</b>; bisa adjunctive atau langkah pertama.'],
        ['Thoracic compression','Hanya bila hewan <b>sangat dianestesi/tidak sadar</b>, sebagai metode akhir/konfirmasi kematian.']
      ])}
      <h4 class="sum-h">Euthanasia ruminansia &amp; anjing/kucing</h4>
      <div class="sum-two">
        <div class="sum-mini regen"><h4>Ruminansia</h4><ul>
          <li>Captive bolt penetrating/non-penetrating: hewan masih bernapas &amp; tungkai bergerak mendadak → <b>wajib</b> diikuti bahan kimia atau eksanguinasi.</li>
          <li>Gunshot → kerusakan jaringan langsung.</li>
          <li>Chemical IV: natrium pentobarbital.</li>
          <li>Eksanguinasi: memotong pembuluh darah besar.</li>
        </ul></div>
        <div class="sum-mini nonregen"><h4>Anjing &amp; kucing</h4><ul>
          <li><b>MgSO4 jenuh/83%</b> secara <b>IV</b> (minimal 80%): memblokir <b>neuromuscular junction</b> → paralisis otot napas &amp; henti jantung. MgSO4 <b>IM tidak tepat</b>.</li>
          <li><b>KCl 23%</b> IV diberikan setelah hewan <b>tidak sadar</b> (pada hewan sadar sangat nyeri).</li>
          <li>Overdosis propofol IV; gunshot ke otak pada kondisi tertentu.</li>
          <li><b>Bukan</b> euthanasia: <b>HCl 23%</b> (korosif), MgSO4 IM.</li>
        </ul></div>
      </div>
      <h4 class="sum-h">Artefak &amp; perubahan postmortem</h4>
      ${sumTable(['Temuan','Arti / bedakan dengan lesi'], [
        ['Autolisis','Kerusakan jaringan oleh enzim sendiri setelah mati; cepat pada ginjal &amp; intestinum; diperburuk keterlambatan fiksasi, fiksatif terlalu encer, atau hewan lama mati.'],
        ['Livor mortis (hipostasis)','Darah &amp; cairan mengikuti gravitasi ke bagian tubuh terendah → organ bawah <b>merah/hitam kongestif</b>, organ atas pucat.'],
        ['Hemoglobin imbibition','Pewarnaan jaringan oleh hemoglobin yang larut (postmortem), bukan perdarahan ante-mortem.'],
        ['Bile imbibition','Pewarnaan kuning-cokelat oleh empedu di sekitar hepar/duodenum.'],
        ['Freeze-thaw artefact','Kerusakan/ruang kosong akibat pembekuan lalu pencairan jaringan.'],
        ['Kristal barbiturat','Kristal di jaringan akibat euthanasia barbiturat — artefak iatrogenik.'],
        ['Fiksatif berlebih','Bukan penyebab autolisis; justru mengawetkan, tetapi dapat mengeraskan jaringan &amp; menghilangkan antigen.']
      ])}
      <div class="sum-callout warn"><b>Strategi soal “kecuali”:</b> temukan opsi yang <b>tidak sekelompok</b> dengan tiga lainnya. Di bank ini, pengecualian sering berupa: harga jual, tulang &amp; gigi (keracunan akut), pH rumen (pemeriksaan eksternal satwa), dehidrasi (bukan tujuan fiksasi), atau HCl 23% (bukan euthanasia).</div>
      <div class="sum-banner card sum-quiz">
        <span class="icon-badge"><svg class="ic"><use href="#i-spark"/></svg></span>
        <div><b>Latihan membaca temuan</b><p>24 soal kasus: baca vignette singkat, tentukan diagnosis/prosedur, lalu cek pembahasan tiap opsi.</p></div>
        <button class="btn primary small" data-set="kasus-2026">Kerjakan 24 soal kasus <svg class="ic"><use href="#i-arrow"/></svg></button>
      </div>
    `;

    const sections = [
      { id:'alur', tone:'yellow', icon:'i-paw', open:true, title:'Alur nekropsi & syarat', sub:'Kelayakan, lokasi, APD, anamnesa, tahapan (inspeksi–disseksi–display–insenerasi).', body:alur },
      { id:'posisi', tone:'pink', icon:'i-heart', open:false, title:'Posisi & urutan insisi', sub:'Lateral sinister, terlentang, dorsal, miring + 10 langkah nekropsi anjing.', body:posisi },
      { id:'ruminansia', tone:'mint', icon:'i-flag', open:false, title:'Ruminansia', sub:'Lambung 4 kompartemen, tekanan negatif, otak A/B/C, antrak, Lantana, Fasciola.', body:ruminansia },
      { id:'organ', tone:'lilac', icon:'i-flask', open:false, title:'Organ khas lintas spesies', sub:'Ciri makroskopis → organ → spesies: reptil, pinniped, ruminansia, anjing.', body:organ },
      { id:'fiksasi', tone:'blue', icon:'i-flask', open:true, title:'Fiksatif & fiksasi', sub:'Tujuan, jenis fiksatif, faktor (pH 6–8, 8 jam, 1 mm/jam, 33%), imersi & perfusi.', body:fiksasi },
      { id:'sampling', tone:'mint', icon:'i-book', open:false, title:'Sampling, processing & pengiriman', sub:'Biopsi vs autopsi, urutan pengambilan, alkohol–xilen–parafin, label pensil.', body:sampling },
      { id:'satwa', tone:'yellow', icon:'i-spark', open:false, title:'Satwa eksotik & liar', sub:'Definisi OIE, data recording, penyu Code 1–4, reptil, primata, pinniped.', body:satwa },
      { id:'euthanasia', tone:'pink', icon:'i-bolt', open:false, title:'Euthanasia & artefak postmortem', sub:'AVMA, captive bolt, MgSO4/KCl, autolisis, livor mortis, imbibisi.', body:euthanasia }
    ];

    $('#rangkumanBody').innerHTML = sections.map(s => `
      <details class="sum-card tone-${s.tone}" id="sum-${s.id}" ${s.open ? 'open' : ''}>
        <summary>
          <span class="sum-icon"><svg class="ic"><use href="#${s.icon}"/></svg></span>
          <span class="sum-title"><b>${s.title}</b><span>${s.sub}</span></span>
        </summary>
        <div class="sum-inner">${s.body}</div>
      </details>
    `).join('');
  }

  /* ---------------- analysis ---------------- */
  function renderAnalysis(){
    $('#insightGrid').innerHTML = (analysis.insights || []).map(x =>
      `<div class="insight"><svg class="ic"><use href="#${x.icon}"/></svg>
        <strong>${esc(x.title)}</strong><p>${esc(x.text)}</p></div>`
    ).join('');

    const cols = sets.filter(s => s.src === 'utama');
    const data = {};
    TOPICS.forEach(t => data[t] = {});
    cols.forEach(s => {
      setQuestions(s).forEach(q => {
        data[q.t] = data[q.t] || {};
        data[q.t][s.id] = (data[q.t][s.id] || 0) + 1;
      });
    });
    const activeTopics = TOPICS.filter(t => cols.some(s => (data[t] || {})[s.id]));
    let html = `<thead><tr><th>Topik</th>${cols.map(s => `<th>${esc(s.label || s.year)}</th>`).join('')}<th>Total</th></tr></thead><tbody>`;
    activeTopics.forEach(t => {
      let total = 0;
      const cells = cols.map(s => {
        const n = (data[t] || {})[s.id] || 0;
        total += n;
        return `<td class="${n === 0 ? 'zero' : n >= 6 ? 'hot' : ''}">${n || '·'}</td>`;
      }).join('');
      html += `<tr><td>${esc(t)}</td>${cells}<td>${total}</td></tr>`;
    });
    html += `<tr class="total"><td>Total soal</td>${cols.map(s => `<td>${s.ids.length}</td>`).join('')}<td>${cols.reduce((n,s) => n + s.ids.length, 0)}</td></tr>`;
    html += '</tbody>';
    $('#topicMatrix').innerHTML = html;

    const predSet = sets.find(s => s.id === 'prediksi-2026');
    const pc = {};
    if (predSet) setQuestions(predSet).forEach(q => pc[q.t] = (pc[q.t] || 0) + 1);
    const max = Math.max(...Object.values(pc), 1);
    $('#predChart').innerHTML = Object.entries(pc).sort((a,b) => b[1]-a[1]).map(([t,n]) =>
      `<div class="pc-row"><span class="lbl">${esc(t)}</span>
        <div class="pc-bar"><div class="pc-fill" style="width:${n/max*100}%"></div></div>
        <span class="n">${n}</span></div>`
    ).join('');

    $('#legacyList').innerHTML = (analysis.legacy || []).map(x =>
      `<li><span>${esc(x.q)} → <b>${esc(x.a)}</b></span><span class="tag">${esc(x.n)}</span></li>`
    ).join('');

    $('#studyPlan').innerHTML = (analysis.plan || []).map(x =>
      `<li><span class="plan-day">${esc(x.d).replace('Hari ', 'H<br>')}</span>
        <span><b>${esc(x.t)}</b><span>${esc(x.s)}</span></span></li>`
    ).join('');

    $('#trapGrid').innerHTML = (analysis.traps || []).map(x =>
      `<div class="trap"><b>${esc(x.t)}</b>${esc(x.d)}</div>`
    ).join('');
  }

  /* ---------------- events ---------------- */
  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go){
      const v = go.dataset.go;
      if (v === 'home'){ renderHome(); }
      if (v === 'bank'){ renderBank(); }
      if (v === 'bookmarks'){ renderBookmarks(); }
      if (v === 'rangkuman'){ renderRangkuman(); }
      if (v === 'analysis'){ renderAnalysis(); }
      show(v);
      return;
    }
    const sumBtn = e.target.closest('[data-sum]');
    if (sumBtn){
      const card = document.getElementById('sum-' + sumBtn.dataset.sum);
      if (card){ card.open = true; card.scrollIntoView({ behavior:'smooth', block:'start' }); }
      return;
    }
    const setBtn = e.target.closest('[data-set]');
    if (setBtn){ openSetup(setBtn.dataset.set); return; }

    const zoomBtn = e.target.closest('[data-zoom]');
    if (zoomBtn){ openZoom(zoomBtn.dataset.zoom); return; }
    if (e.target.closest('#zoomBox')){ closeZoom(); return; }
    const srcBtn = e.target.closest('[data-src]');
    if (srcBtn){ state.filterSrc = srcBtn.dataset.src; renderBank(); return; }

    const yrBtn = e.target.closest('[data-year]');
    if (yrBtn){ state.filterYear = yrBtn.dataset.year; renderBank(); return; }

    const matTopic = e.target.closest('[data-mt]');
    if (matTopic){
      const t = matTopic.dataset.mt;
      state.materialTopics = state.materialTopics.includes(t)
        ? state.materialTopics.filter(x => x !== t)
        : state.materialTopics.concat(t);
      renderMaterialPicker();
      return;
    }

    const matYear = e.target.closest('[data-my]');
    if (matYear){
      const y = matYear.dataset.my;
      if (y === 'semua') state.materialYears = [];
      else state.materialYears = state.materialYears.includes(y)
        ? state.materialYears.filter(x => x !== y)
        : state.materialYears.concat(y);
      renderMaterialPicker();
      return;
    }

    const setupTopic = e.target.closest('[data-setup-topic]');
    if (setupTopic && $('#view-setup').classList.contains('active')){
      const t = setupTopic.dataset.setupTopic;
      if (state.setupTopics.has(t)) state.setupTopics.delete(t);
      else state.setupTopics.add(t);
      renderSetup();
      return;
    }

    const modeBtn = e.target.closest('[data-mode]');
    if (modeBtn){
      state.mode = modeBtn.dataset.mode;
      $$('.mode-card').forEach(b => b.classList.toggle('active', b === modeBtn));
      return;
    }

    const bmBtn = e.target.closest('[data-bm]');
    if (bmBtn){
      const id = bmBtn.dataset.bm;
      const on = toggleBookmark(id);
      if (state.view === 'bookmarks') renderBookmarks();
      else if (state.view === 'quiz') renderQuestion();
      else syncBookmarkButtons(id, on);
      return;
    }

    const bmCopy = e.target.closest('[data-bmcopy]');
    if (bmCopy){
      const q = pool[bmCopy.dataset.bmcopy];
      if (!q) return;
      const label = bmCopy.querySelector('.cp-label');
      copyText(bookmarkCopyText(q)).then(ok => {
        if (!label) return;
        label.textContent = ok ? 'Tersalin!' : 'Gagal menyalin';
        clearTimeout(bmCopy._cpTimer);
        bmCopy._cpTimer = setTimeout(() => { label.textContent = 'Salin soal'; }, 2000);
      });
      return;
    }

    const opt = e.target.closest('[data-opt]');
    if (opt && $('#view-quiz').classList.contains('active')){ chooseOption(Number(opt.dataset.opt)); return; }

    const nav = e.target.closest('[data-nav]');
    if (nav){ state.idx = Number(nav.dataset.nav); renderQuestion(); return; }

    const rev = e.target.closest('[data-review]');
    if (rev){ renderReview(rev.dataset.review); return; }
  });

  $('#startBtn').addEventListener('click', () => {
    if (!state.setupSet) return;
    const qs = setupQuestions();
    if (!qs.length) return;
    const n = Math.min(Number($('#countSelect').value) || qs.length, qs.length);
    state.shuffle = $('#shuffleToggle').checked;
    state.timer = $('#timerToggle').checked;
    let ids = qs.map(q => q.id);
    if (state.shuffle) ids = shuffle(ids);
    ids = ids.slice(0, n);
    startQuiz(ids, state.setupSet.title, { mode: state.mode, timer: state.timer, set: state.setupSet.id, shuffle: false });
  });

  $('#materialStartBtn').addEventListener('click', openMaterialSetup);

  $('#confirmBtn').addEventListener('click', confirmAnswer);
  $('#nextBtn').addEventListener('click', nextQuestion);
  $('#submitBtn').addEventListener('click', () => {
    if (state.mode === 'review'){ exitReview(); return; }
    finishQuiz();
  });
  $('#prevBtn').addEventListener('click', () => {
    if (state.idx > 0){ state.idx--; renderQuestion(); }
  });
  $('#flagBtn').addEventListener('click', () => {
    const q = state.questions[state.idx];
    if (!q) return;
    toggleBookmark(q.id);
    renderQuestion();
  });
  $('#bookmarkQuizBtn').addEventListener('click', openBookmarkSetup);
  $('#bookmarkClearBtn').addEventListener('click', () => {
    if (!state.bookmarks.length) return;
    if (!confirm('Hapus semua bookmark? Tindakan ini tidak bisa dibatalkan.')) return;
    state.bookmarks = [];
    saveBookmarks();
    renderBookmarks();
  });
  $('#quitBtn').addEventListener('click', () => {
    if (state.timerId) clearInterval(state.timerId);
    if (confirm('Keluar dari sesi ini? Jawaban yang belum dikumpulkan akan hilang.')){
      renderBank(); show('bank');
    } else if (state.limit){
      state.timerId = setInterval(tick, 1000);
    }
  });
  $('#reviewAllBtn').addEventListener('click', () => renderReview(null));
  $('#reviewBack').addEventListener('click', () => { if (state.lastResult) show('result'); else show('bank'); });
  $('#retryWrongBtn').addEventListener('click', () => {
    if (!state.lastResult) return;
    const ids = state.lastResult.rows.filter(r => !r.ok).map(r => r.q.id);
    if (!ids.length) return;
    startQuiz(ids, 'Ulangi soal salah', { mode:'latihan', timer:false, shuffle:false });
  });

  /* ---------------- keyboard shortcuts ---------------- */
  function primaryAction(){
    const confirmBtn = $('#confirmBtn');
    if (!confirmBtn.classList.contains('hidden') && !confirmBtn.disabled){ confirmAnswer(); return; }
    const nextBtn = $('#nextBtn');
    if (!nextBtn.classList.contains('hidden')){ nextQuestion(); return; }
    const submitBtn = $('#submitBtn');
    if (!submitBtn.classList.contains('hidden')) submitBtn.click();
  }

  document.addEventListener('keydown', (e) => {
    if (state.view !== 'quiz') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const el = e.target;
    const tag = el && el.tagName ? el.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (el && el.isContentEditable)) return;
    const q = state.questions[state.idx];
    if (!q) return;

    if (e.key === 'Enter'){
      const focusedBtn = el && el.closest ? el.closest('button') : null;
      if (focusedBtn && !focusedBtn.classList.contains('opt')) return; // biarkan tombol asli bekerja
      e.preventDefault();
      primaryAction();
      return;
    }

    if (e.key === 'ArrowRight'){
      e.preventDefault();
      if (state.idx < state.questions.length - 1){ state.idx++; renderQuestion(); }
      return;
    }
    if (e.key === 'ArrowLeft'){
      e.preventDefault();
      if (state.idx > 0){ state.idx--; renderQuestion(); }
      return;
    }
    if (e.key === '?'){
      e.preventDefault();
      const panel = $('#kbdPanel');
      if (panel) panel.open = !panel.open;
      return;
    }

    const key = e.key.toLowerCase();
    if (key === 'f'){
      e.preventDefault();
      toggleBookmark(q.id);
      renderQuestion();
      return;
    }

    let optIdx = -1;
    if (/^[a-f]$/.test(key)) optIdx = LETTER.indexOf(key.toUpperCase());
    else if (/^[1-6]$/.test(key)) optIdx = Number(key) - 1;
    if (optIdx >= 0 && optIdx < q.o.length){
      e.preventDefault();
      if (state.revealed[state.idx] && state.mode !== 'review') return;
      chooseOption(optIdx);
    }
  });

  /* ---------------- boot ---------------- */
  state.bookmarks = loadBookmarks();
  balanceOptionOrder();
  renderHome();
  renderBank();
  updateBookmarkBadge();
  show('home');
})();
