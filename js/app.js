/* =====================================================================
   INGLIZ TILI — asosiy dastur
   Marşrutlaş (hash), darslar, maşqlar, kartalar (oraliqli takrorlaş),
   natijalar, qidiruv, ovozli öqiş (speechSynthesis), töq rejim.
   Barça progress localStorage'da saqlanadi.
   ===================================================================== */
(function () {
    'use strict';

    /* ---------------- Yordamçi funksiyalar ---------------- */
    var $ = function (s, r) { return (r || document).querySelector(s); };
    var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function shuffle(a) {
        a = a.slice();
        for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
        return a;
    }
    function pick(a, n) { return shuffle(a).slice(0, n); }
    function dayKey(d) {
        d = d || new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
    var DAY = 86400000;
    function pct(a, b) { return b ? Math.round(a * 100 / b) : 0; }
    function stripTags(h) { return String(h || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim(); }

    var CONTRACTIONS = {
        "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is', "it's": 'it is', "we're": 'we are', "they're": 'they are',
        "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "don't": 'do not', "doesn't": 'does not',
        "didn't": 'did not', "can't": 'cannot', "won't": 'will not', "i'll": 'i will', "you'll": 'you will', "he'll": 'he will',
        "she'll": 'she will', "it'll": 'it will', "we'll": 'we will', "they'll": 'they will', "haven't": 'have not', "hasn't": 'has not',
        "hadn't": 'had not', "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have', "shouldn't": 'should not',
        "mustn't": 'must not', "couldn't": 'could not', "wouldn't": 'would not', "i'd": 'i would', "you'd": 'you would', "there's": 'there is',
        "what's": 'what is', "that's": 'that is', "where's": 'where is', "who's": 'who is', "let's": 'let us'
    };
    function norm(s) {
        s = String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,!?;:"“”()]/g, ' ').replace(/\s+/g, ' ').trim();
        s = s.split(' ').map(function (w) { return CONTRACTIONS[w] || w; }).join(' ');
        return s.replace(/\bcan not\b/g, 'cannot');
    }

    /* ---------------- Saqlaş (localStorage) ---------------- */
    var KEY = 'ingliz-tili:v1';
    var DEFAULTS = { lessons: {}, srs: {}, days: {}, newCards: {}, goal: {}, diag: {}, exam: {}, settings: { theme: null, accent: 'en-US', rate: 0.9, newPerDay: 10, dir: 'en-uz' } };
    var S;
    function load() {
        try { S = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { S = {}; }
        Object.keys(DEFAULTS).forEach(function (k) { if (S[k] == null || typeof S[k] !== 'object') S[k] = JSON.parse(JSON.stringify(DEFAULTS[k])); });
        ['parts', 'mocks', 'write', 'speak'].forEach(function (k) { if (!S.exam[k]) S.exam[k] = {}; });
        // Savollar yangilandi (v2): eski matnlarga tegişli javoblar "old" ga olinadi, yangi savollar toza boşlanadi
        if (S.exam.v !== 2) {
            var X = S.exam, o = {};
            ['write', 'draft', 'speak', 'mocks', 'run', 'wrun'].forEach(function (k) { if (X[k] && Object.keys(X[k]).length) o[k] = X[k]; delete X[k]; });
            ['1-L2', '1-R1'].forEach(function (k) { if (X.parts[k]) { o[k] = X.parts[k]; delete X.parts[k]; } });
            if (Object.keys(o).length) X.old = o;
            X.mocks = {}; X.write = {}; X.speak = {}; X.v = 2;
        }
        // B2 maqsadi uçun kuniga 20 ta yangi söz (keyin sozlamadan özgartirsa böladi)
        if (!S.goal.set) { S.goal.set = 1; if (!S.settings.newPerDay || S.settings.newPerDay === 10) S.settings.newPerDay = 20; }
        Object.keys(DEFAULTS.settings).forEach(function (k) { if (S.settings[k] === undefined) S.settings[k] = DEFAULTS.settings[k]; });
    }
    function save() {
        try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Saqlab bölmadi: brauzer xotirasi yopiq'); }
    }
    function logActivity(n) {
        var k = dayKey();
        S.days[k] = (S.days[k] || 0) + (n || 1);
        save(); updateStreak();
    }
    function streak() {
        var c = 0, d = new Date();
        if (!S.days[dayKey(d)]) d = new Date(d.getTime() - DAY); // bugun hali boşlamagan bölsa, keça hisoblanadi
        while (S.days[dayKey(d)]) { c++; d = new Date(d.getTime() - DAY); }
        return c;
    }
    function updateStreak() { var el = $('#streakChip'); if (el) el.textContent = '' + streak() + ' kun'; }

    /* ---------------- Ovoz (speechSynthesis) ---------------- */
    var synth = window.speechSynthesis;
    var voices = [];
    function loadVoices() { try { voices = synth ? synth.getVoices() : []; } catch (e) { voices = []; } }
    if (synth) { loadVoices(); if ('onvoiceschanged' in synth) synth.onvoiceschanged = loadVoices; }
    function pickVoice() {
        var acc = S.settings.accent;
        var en = voices.filter(function (v) { return /^en[-_]/i.test(v.lang) || v.lang === 'en'; });
        var exact = en.filter(function (v) { return v.lang.replace('_', '-').toLowerCase() === acc.toLowerCase(); });
        var pool = exact.length ? exact : en;
        var good = pool.filter(function (v) { return /natural|neural|google|online/i.test(v.name); });
        return good[0] || pool[0] || null;
    }
    var speakingBtn = null;
    function say(text, rate, btn) {
        if (!synth || typeof SpeechSynthesisUtterance === 'undefined') { toast('Bu brauzer ovozli öqişni qöllamaydi'); return; }
        try {
            synth.cancel();
            var u = new SpeechSynthesisUtterance(text);
            u.lang = S.settings.accent;
            var v = pickVoice(); if (v) u.voice = v;
            u.rate = rate || S.settings.rate || 0.9;
            if (speakingBtn) speakingBtn.classList.remove('speaking');
            if (btn) { speakingBtn = btn; btn.classList.add('speaking'); }
            u.onend = u.onerror = function () { if (btn) btn.classList.remove('speaking'); };
            synth.speak(u);
        } catch (e) { toast('Ovozni ijro etib bölmadi'); }
    }
    var ICON_SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';
    var ICON_SLOW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
    function sayBtn(text, label) {
        return '<button type="button" class="say-btn" data-say="' + esc(text) + '" aria-label="' + esc(label || 'Tinglaş: ' + text) + '" title="Tinglaş">' + ICON_SPK + '</button>';
    }

    // Har qanday [data-say] yoki .say elementini bosganda öqib beradi
    document.addEventListener('click', function (e) {
        var b = e.target.closest('[data-say]');
        if (b) { e.preventDefault(); say(b.getAttribute('data-say'), b.hasAttribute('data-slow') ? 0.6 : null, b.classList.contains('say-btn') ? b : null); return; }
        var s = e.target.closest('.say');
        if (s) say(s.getAttribute('data-t') || s.textContent);
    });

    /* ---------------- Toast ---------------- */
    var toastT;
    function toast(msg) {
        var t = $('#toast'); if (!t) return;
        t.textContent = msg; t.classList.add('show');
        clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2600);
    }

    /* ---------------- Ma'lumotlar ---------------- */
    var LEVELS = {
        A1: { name: 'Boşlanğiç', en: 'Beginner', desc: "\"To be\", hozirgi oddiy zamon, artikllar, köplik, predloglar — eng kerakli poydevor." },
        A2: { name: 'Elementar', en: 'Elementary', desc: "Ötgan va kelasi zamon, davomli zamon, taqqoslaş, modal fe'llar." },
        B1: { name: 'Örta', en: 'Intermediate', desc: "Present perfect, şart gaplar, majhul nisbat, nisbiy gaplar, gerund va infinitive." },
        B2: { name: 'Yuqori örta', en: 'Upper-intermediate', desc: "Past perfect, uçinçi şart, taxmin, boğlovçilar va rasmiy uslub — imtihonda 51 ball uçun." }
    };
    var LESSONS = (window.LESSONS || []).map(function (l, i) { l.n = i + 1; return l; });
    var LESSON_BY_ID = {}; LESSONS.forEach(function (l) { LESSON_BY_ID[l.id] = l; });
    var VOCAB = (window.VOCAB || []).map(function (t) {
        t.list = t.words.trim().split('\n').map(function (line) {
            var p = line.split('|').map(function (x) { return x.trim(); });
            return { en: p[0], uz: p[1], ex: p[2] || '', key: t.id + ':' + p[0], topic: t.id };
        }).filter(function (w) { return w.en && w.uz; });
        return t;
    });
    var VOCAB_BY_ID = {}; VOCAB.forEach(function (t) { VOCAB_BY_ID[t.id] = t; });
    var ALL_WORDS = []; VOCAB.forEach(function (t) { ALL_WORDS = ALL_WORDS.concat(t.list); });
    var PHRASES = (window.PHRASES || []).map(function (p) {
        p.list = p.items.trim().split('\n').map(function (line) {
            var a = line.split('|').map(function (x) { return x.trim(); });
            return { en: a[0], uz: a[1], note: a[2] || '' };
        }).filter(function (x) { return x.en; });
        return p;
    });
    var PHRASE_BY_ID = {}; PHRASES.forEach(function (p) { PHRASE_BY_ID[p.id] = p; });
    var SOUNDS = window.SOUNDS || [];

    /* ---------------- Maşq dvigateli ---------------- */
    // Darsdagi qisqa yozuvni ( ['mc', savol, 'töğri|xato|xato', izoh] ) obyektga aylantiradi
    function fromLesson(q) {
        var k = q[0];
        if (k === 'mc') { var o = q[2].split('|'); return { kind: 'mc', q: q[1], opts: o, ans: o[0], note: q[3] || '' }; }
        if (k === 'fill') { var parts = q[1].split('___'); return { kind: 'fill', before: parts[0], after: parts.slice(1).join('___'), ans: q[2].split('|'), note: q[3] || '' }; }
        if (k === 'ord') return { kind: 'ord', ans: q[1], uz: q[2] || '' };
        if (k === 'lis') return { kind: 'lis', text: q[1], hint: q[2] || '' };
        return null;
    }
    var KIND_LABEL = { mc: 'Töğri javobni tanlang', amc: 'Tinglang va tanlang', fill: "Böş joyni töldiring", ord: 'Sözlardan gap tuzing', lis: 'Tinglang va yozing' };

    function renderExercises(host, items, opts) {
        opts = opts || {};
        var state = items.map(function () { return { done: false, ok: false }; });
        var finished = false;
        host.innerHTML = '<div class="ex-list"></div><div class="score-panel"><div><b class="sp-score">0 / ' + items.length + '</b> <span class="muted small sp-sub">javob berildi</span></div><div class="bar"><i style="width:0%"></i></div><button type="button" class="btn btn-sm sp-reset">↺ Qaytadan</button></div>';
        var list = $('.ex-list', host);
        items.forEach(function (it, i) { list.appendChild(buildItem(it, i)); });
        $('.sp-reset', host).addEventListener('click', function () {
            renderExercises(host, opts.regen ? opts.regen() : items, opts);
            host.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });

        function mark(i, ok) {
            if (state[i].done) return;
            state[i].done = true; state[i].ok = ok;
            logActivity(1);
            var n = state.filter(function (s) { return s.done; }).length;
            var c = state.filter(function (s) { return s.ok; }).length;
            $('.sp-score', host).textContent = c + ' / ' + items.length;
            $('.sp-sub', host).textContent = n < items.length ? ('töğri · ' + n + ' ta javob berildi') : ('töğri · ' + pct(c, items.length) + '%');
            $('.score-panel .bar i', host).style.width = pct(n, items.length) + '%';
            if (n === items.length && !finished) {
                finished = true;
                if (opts.onFinish) opts.onFinish(c, items.length);
            }
        }

        function feedback(el, ok, text, note) {
            var fb = $('.feedback', el);
            if (!fb) { fb = document.createElement('div'); el.appendChild(fb); }
            fb.className = 'feedback ' + (ok ? 'ok' : 'no');
            fb.innerHTML = (ok ? '✓ Töğri! ' : '✗ ') + (text || '') + (note ? '<span class="fb-note">' + note + '</span>' : '');
            el.classList.remove('correct', 'wrong'); el.classList.add(ok ? 'correct' : 'wrong');
        }

        function buildItem(it, i) {
            var el = document.createElement('div');
            el.className = 'ex';
            var kind = it.kind === 'mc' && it.audio ? 'amc' : it.kind;
            var html = '<div class="ex-top"><span class="ex-kind">' + KIND_LABEL[kind] + '</span></div>';

            if (it.kind === 'mc') {
                if (it.audio) html += '<div class="listen-row"><button type="button" class="say-btn big-say" data-say="' + esc(it.audio) + '">' + ICON_SPK + ' Tinglaş</button><button type="button" class="say-btn big-say" data-slow data-say="' + esc(it.audio) + '">' + ICON_SLOW + ' Sekin</button></div>';
                if (it.q) html += '<div class="ex-q">' + it.q.replace(/___/g, '<span class="hl">___</span>') + '</div>';
                html += '<div class="options">' + shuffle(it.opts).map(function (o) { return '<button type="button" class="opt" data-v="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div>';
                el.innerHTML = html;
                $$('.opt', el).forEach(function (b) {
                    b.addEventListener('click', function () {
                        var ok = b.getAttribute('data-v') === it.ans;
                        $$('.opt', el).forEach(function (x) { x.disabled = true; if (x.getAttribute('data-v') === it.ans) x.classList.add('right'); });
                        if (!ok) b.classList.add('chosen-wrong');
                        feedback(el, ok, ok ? '' : 'Töğri javob: <b>' + esc(it.ans) + '</b>', it.note);
                        if (it.sayAfter) say(it.sayAfter);
                        mark(i, ok);
                    });
                });
            } else if (it.kind === 'fill') {
                html += '<div class="ex-q">' + esc(it.before) + '<input class="blank" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Böş joy">' + esc(it.after) + '</div>';
                html += '<div class="ex-actions"><button type="button" class="btn btn-primary btn-sm chk">Tekşiriş</button><button type="button" class="btn btn-sm show">Javobni körsatiş</button></div>';
                el.innerHTML = html;
                var inp = $('.blank', el);
                var full = function (a) { return (it.before + a + it.after).trim(); };
                var check = function () {
                    var v = inp.value.trim();
                    if (!v) { inp.focus(); return; }
                    var ok = it.ans.some(function (a) { return norm(a) === norm(v); });
                    inp.classList.toggle('ok', ok); inp.classList.toggle('no', !ok);
                    feedback(el, ok, ok ? '' : "Yana urinib köring yoki javobni oçing.", ok ? it.note : '');
                    if (ok) { inp.disabled = true; $('.chk', el).disabled = true; $('.show', el).disabled = true; say(full(v)); }
                    mark(i, ok);
                };
                $('.chk', el).addEventListener('click', check);
                inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
                $('.show', el).addEventListener('click', function () {
                    inp.value = it.ans[0]; inp.disabled = true; inp.classList.remove('no'); inp.classList.add('ok');
                    $('.chk', el).disabled = true; $('.show', el).disabled = true;
                    feedback(el, false, 'Töğri javob: <b>' + esc(it.ans.join(' / ')) + '</b>', it.note);
                    mark(i, false);
                });
            } else if (it.kind === 'ord') {
                var ansText = it.ans.replace(/[.?!]+$/, '');
                var end = (it.ans.match(/[.?!]+$/) || [''])[0];
                var words = ansText.split(/\s+/);
                var shown = words.map(function (w, j) { return (j === 0 && !/^I('|$)/.test(w)) ? w.charAt(0).toLowerCase() + w.slice(1) : w; });
                var order = shuffle(shown.map(function (w, j) { return j; }));
                if (order.join() === shown.map(function (w, j) { return j; }).join() && shown.length > 1) order.reverse();
                if (it.uz) html += '<div class="uz-hint">🇺🇿 ' + esc(it.uz) + '</div>';
                html += '<div class="order-target" aria-label="Javob"></div><div class="order-pool">' + order.map(function (j) { return '<button type="button" class="chip" data-j="' + j + '">' + esc(shown[j]) + '</button>'; }).join('') + '</div>';
                html += '<div class="ex-actions"><span class="muted small">Oxirida: <b>' + esc(end || '—') + '</b></span><button type="button" class="btn btn-primary btn-sm chk">Tekşiriş</button><button type="button" class="btn btn-sm clr">Tozalaş</button><button type="button" class="btn btn-sm show">Javobni körsatiş</button></div>';
                el.innerHTML = html;
                var target = $('.order-target', el);
                var locked = false;
                $$('.order-pool .chip', el).forEach(function (c) {
                    c.addEventListener('click', function () {
                        if (locked || c.classList.contains('used')) return;
                        c.classList.add('used');
                        var t = document.createElement('button');
                        t.type = 'button'; t.className = 'chip'; t.textContent = c.textContent; t.setAttribute('data-j', c.getAttribute('data-j'));
                        t.addEventListener('click', function () { if (locked) return; t.remove(); c.classList.remove('used'); });
                        target.appendChild(t);
                    });
                });
                $('.clr', el).addEventListener('click', function () {
                    if (locked) return; target.innerHTML = ''; $$('.order-pool .chip', el).forEach(function (c) { c.classList.remove('used'); });
                });
                var finish = function (ok, revealed) {
                    locked = true; $$('button', el).forEach(function (b) { if (!b.classList.contains('say-btn')) b.disabled = true; });
                    feedback(el, ok, (ok ? '' : (revealed ? '' : 'Töğri tartib: ')) + '<b>' + esc(it.ans) + '</b> ' + sayBtn(it.ans), '');
                    say(it.ans);
                    mark(i, ok);
                };
                $('.chk', el).addEventListener('click', function () {
                    var got = $$('.chip', target).map(function (c) { return c.textContent; }).join(' ');
                    if ($$('.chip', target).length < words.length) { toast('Avval barça sözlarni joylaştiring'); return; }
                    var ok = norm(got) === norm(ansText);
                    if (!ok && !state[i].done) {
                        feedback(el, false, "Tartib notöğri. Yana urinib köring.", '');
                        mark(i, false);
                        return;
                    }
                    finish(ok || state[i].ok, false);
                });
                $('.show', el).addEventListener('click', function () { finish(false, true); });
            } else if (it.kind === 'lis') {
                html += '<div class="listen-row"><button type="button" class="say-btn big-say" data-say="' + esc(it.text) + '">' + ICON_SPK + ' Tinglaş</button><button type="button" class="say-btn big-say" data-slow data-say="' + esc(it.text) + '">' + ICON_SLOW + ' Sekin</button>' + (it.hint ? '<span class="muted small">🇺🇿 ' + esc(it.hint) + '</span>' : '') + '</div>';
                html += '<input class="text-in" type="text" placeholder="Eşitganingizni yozing…" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Eşitgan gapingiz">';
                html += '<div class="ex-actions"><button type="button" class="btn btn-primary btn-sm chk">Tekşiriş</button><button type="button" class="btn btn-sm show">Matnni körsatiş</button></div>';
                el.innerHTML = html;
                var ti = $('.text-in', el);
                var lcheck = function () {
                    var v = ti.value.trim(); if (!v) { ti.focus(); return; }
                    var ok = norm(v) === norm(it.text);
                    ti.classList.toggle('ok', ok); ti.classList.toggle('no', !ok);
                    if (ok) { ti.disabled = true; $('.chk', el).disabled = true; $('.show', el).disabled = true; }
                    feedback(el, ok, ok ? '<b>' + esc(it.text) + '</b>' : diffHint(v, it.text), '');
                    mark(i, ok);
                };
                $('.chk', el).addEventListener('click', lcheck);
                ti.addEventListener('keydown', function (e) { if (e.key === 'Enter') lcheck(); });
                $('.show', el).addEventListener('click', function () {
                    ti.disabled = true; $('.chk', el).disabled = true; $('.show', el).disabled = true;
                    feedback(el, false, 'Matn: <b>' + esc(it.text) + '</b>', '');
                    mark(i, false);
                });
            }
            return el;
        }
        return state;
    }
    // Tinglaş maşqida qaysi sözlar xato ekanini körsatadi
    function diffHint(got, want) {
        var g = norm(got).split(' '), w = norm(want).split(' ');
        var out = w.map(function (x, k) { return g[k] === x ? esc(x) : '<u>' + (g[k] ? esc(g[k]) : '…') + '</u>'; }).join(' ');
        if (g.length > w.length) out += ' <u>' + esc(g.slice(w.length).join(' ')) + '</u>';
        return 'Deyarli! Tagiga çizilgan joylarni qayta tinglang: ' + out;
    }

    /* ---------------- Kartalar: oraliqli takrorlaş ---------------- */
    var INTERVALS = [0, 1, 2, 4, 8, 16, 35]; // kunlarda
    function srsOf(key) { return S.srs[key]; }
    function isLearned(key) { var s = S.srs[key]; return !!(s && s.b >= 3); }
    function dueCount(words) {
        var now = Date.now();
        return (words || ALL_WORDS).filter(function (w) { var s = S.srs[w.key]; return s && s.d <= now; }).length;
    }
    function newLeftToday() { return Math.max(0, (S.settings.newPerDay || 10) - (S.newCards[dayKey()] || 0)); }
    function grade(key, g) {
        var s = S.srs[key];
        var isNew = !s;
        if (!s) s = S.srs[key] = { b: 0, d: 0, r: 0, l: 0 };
        s.r++;
        if (g === 0) { s.b = 0; s.l++; s.d = Date.now() + 60000; }
        else if (g === 1) { s.b = Math.max(1, s.b); s.d = Date.now() + DAY * Math.max(1, Math.round(INTERVALS[s.b] / 2)); }
        else { s.b = Math.min(INTERVALS.length - 1, s.b + 1); s.d = Date.now() + DAY * INTERVALS[s.b] - 3600000; }
        if (isNew) { var k = dayKey(); S.newCards[k] = (S.newCards[k] || 0) + 1; }
        save(); logActivity(1);
    }

    /* ---------------- Marşrutlaş ---------------- */
    var app = $('#app');
    function parseHash() {
        var h = decodeURIComponent(location.hash.replace(/^#/, '')) || '/';
        var anchor = '';
        var ai = h.indexOf('#'); if (ai >= 0) { anchor = h.slice(ai + 1); h = h.slice(0, ai); }
        var q = {}; var qi = h.indexOf('?');
        if (qi >= 0) { h.slice(qi + 1).split('&').forEach(function (p) { var kv = p.split('='); if (kv[0]) q[kv[0]] = kv.slice(1).join('='); }); h = h.slice(0, qi); }
        var parts = h.split('/').filter(Boolean);
        return { parts: parts, q: q, anchor: anchor };
    }
    function route() {
        IMT.clean();
        var r = parseHash();
        var p = r.parts;
        var view = p[0] || '';
        $$('.main-nav a').forEach(function (a) {
            var n = a.getAttribute('data-nav');
            a.classList.toggle('active', n === view || (n === 'darslar' && view === 'dars'));
        });
        $('#mainNav').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false');
        var title = 'Ingliz tili';
        if (view === '') title = viewHome();
        else if (view === 'imtihon' || view === 'daraja-testi') title = IMT.route(p);
        else if (view === 'darslar') title = viewPath();
        else if (view === 'dars') title = viewLesson(p[1]);
        else if (view === 'lugat' && p[1]) title = viewTopic(p[1], r.q.tab);
        else if (view === 'lugat') title = viewVocab();
        else if (view === 'kartalar') title = viewCards(r.q.t);
        else if (view === 'iboralar' && p[1]) title = viewPhraseTopic(p[1]);
        else if (view === 'iboralar') title = viewPhrases();
        else if (view === 'talaffuz') title = viewSounds();
        else if (view === 'natijalar') title = viewProgress();
        else if (view === 'qidiruv') title = viewSearch(r.q.q || '');
        else title = viewNotFound();
        document.title = (title ? title + ' · ' : '') + 'Ingliz tili A1–B2';
        if (r.anchor) {
            var t = document.getElementById(r.anchor);
            if (t) setTimeout(function () { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
        } else if (view !== 'qidiruv') window.scrollTo(0, 0);
    }

    /* ---------------- Körinişlar (sahifalar) ---------------- */
    function lessonStats(lv) {
        var ls = LESSONS.filter(function (l) { return !lv || l.lv === lv; });
        var done = ls.filter(function (l) { return S.lessons[l.id] && S.lessons[l.id].done; }).length;
        return { total: ls.length, done: done };
    }
    function nextLesson() {
        for (var i = 0; i < LESSONS.length; i++) if (!(S.lessons[LESSONS[i].id] && S.lessons[LESSONS[i].id].done)) return LESSONS[i];
        return null;
    }
    function learnedCount(words) { return (words || ALL_WORDS).filter(function (w) { return isLearned(w.key); }).length; }

    function viewHome() {
        var st = lessonStats(), nx = nextLesson();
        var due = dueCount();
        var html = IMT.panel() + '<section class="hero"><div>' +
            '<h1>Ingliz tilini har kuni bir qadamdan</h1>' +
            '<p>Grammatika darslari özbekça izohlar bilan, mavzuli luğat va kartalar, talaffuz maşqlari hamda kundalik iboralar. Har bir darsda tanlaş, töldiriş, gap tuziş va tinglaş maşqlari bor.</p>' +
            '<div class="btn-row">' +
            (nx ? '<a class="btn btn-primary" href="#/dars/' + nx.id + '">Davom etiş: ' + esc(nx.t) + '</a>' : '<a class="btn btn-primary" href="#/darslar">Barça darslar tugadi, takrorlaş</a>') +
            '<a class="btn btn-accent" href="#/kartalar">Kartalar' + (due ? ' (' + due + ')' : '') + '</a></div></div>' +
            '<div class="hero-stats">' +
            '<p class="hero-note hand" aria-hidden="true">kiçik qadam, lekin har kuni!</p>' +
            '<div class="stat"><b>' + st.done + '/' + st.total + '</b><span>dars tugallangan</span></div>' +
            '<div class="stat"><b>' + learnedCount() + '</b><span>söz örganilgan (jami ' + ALL_WORDS.length + ')</span></div>' +
            '<div class="stat"><b>' + due + '</b><span>karta bugun takrorlaşga</span></div>' +
            '<div class="stat stat-streak"><b>' + streak() + '</b><span>kun ketma-ket</span></div>' +
            '</div></section>';

        html += '<div class="section-title"><h2>Darajalar</h2><a href="#/darslar">Barça darslar</a></div><div class="grid grid-3">';
        ['A1', 'A2', 'B1', 'B2'].forEach(function (lv) {
            var s = lessonStats(lv);
            html += '<a class="card level-card" href="#/darslar#' + lv + '"><span class="level-tag lv-' + lv + '">' + lv + '</span>' +
                '<h3>' + LEVELS[lv].name + ' <span class="muted small">· ' + LEVELS[lv].en + '</span></h3><p>' + esc(LEVELS[lv].desc) + '</p>' +
                '<div class="bar"><i style="width:' + pct(s.done, s.total) + '%"></i></div><div class="bar-label"><span>' + s.done + ' / ' + s.total + ' dars</span><span>' + pct(s.done, s.total) + '%</span></div></a>';
        });
        html += '</div>';

        html += '<div class="section-title"><h2>Nimani maşq qilamiz?</h2></div><div class="grid grid-2">' +
            tile('#/lugat', 'book', 'Mavzuli luğat', VOCAB.length + ' mavzu, ' + ALL_WORDS.length + ' söz: tarjima, misol va tinglaş.') +
            tile('#/kartalar', 'cards', 'Kartalar', 'Oraliqli takrorlaş: unutayotgan sözingiz özi qaytib keladi.') +
            tile('#/iboralar', 'speech', 'Kundalik iboralar', PHRASES.length + " vaziyat: kafe, yöl söraş, şifokor, iş suhbati…") +
            tile('#/talaffuz', 'sound', 'Talaffuz', "Özbek tilida yöq tovuşlar: th, w, qisqa va çözik unlilar, urğu.") +
            tile('#/natijalar', 'chart', 'Natijalar', 'Har bir dars balli, örganilgan sözlar va kunlik faollik.') +
            tile('#/darslar', 'path', 'Grammatika', LESSONS.length + ' dars: to be dan reported speech gaça.') +
            '</div>';
        app.innerHTML = html;
        return '';
    }
    function tile(href, ico, t, d) {
        return '<a class="card tile" href="' + href + '">' + Ikon.cube(ico, 24) + '<span><h3>' + t + '</h3><p>' + d + '</p></span></a>';
    }

    function lessonItem(l) {
        var r = S.lessons[l.id];
        return '<a class="lesson-item' + (r && r.done ? ' done' : '') + '" href="#/dars/' + l.id + '"><span class="lesson-num">' + (r && r.done ? '✓' : l.n) + '</span>' +
            '<span><b>' + esc(l.t) + '</b><small>' + esc(l.uz) + '</small></span>' +
            '<span class="lesson-score">' + (r ? r.best + '%' : '') + '</span></a>';
    }
    function viewPath() {
        var html = '<div class="page-head"><span class="eyebrow">Grammatika</span><h1>Darslar</h1><p>Darslar ketma-ket tuzilgan: har biri oldingisiga tayanadi. Dars maşqlarida 70% va undan yuqori natija olsangiz, dars tugallangan hisoblanadi.</p></div>';
        ['A1', 'A2', 'B1', 'B2'].forEach(function (lv) {
            var s = lessonStats(lv);
            html += '<section class="path-level" id="' + lv + '"><div class="path-level-head"><span class="level-tag lv-' + lv + '">' + lv + '</span><h2>' + LEVELS[lv].name + '</h2><span class="muted small">' + s.done + ' / ' + s.total + ' tugallangan</span></div>' +
                '<div class="lesson-list">' + LESSONS.filter(function (l) { return l.lv === lv; }).map(lessonItem).join('') + '</div></section>';
        });
        app.innerHTML = html;
        return 'Darslar';
    }

    function viewLesson(id) {
        var l = LESSON_BY_ID[id];
        if (!l) return viewNotFound();
        var idx = LESSONS.indexOf(l), prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
        var r = S.lessons[l.id];
        var side = '<details class="lesson-side" id="lessonSide"' + (window.innerWidth > 900 ? ' open' : '') + '><summary>Darslar röyxati (' + lessonStats().done + '/' + LESSONS.length + ')</summary>';
        ['A1', 'A2', 'B1', 'B2'].forEach(function (lv) {
            side += '<div class="side-group">' + lv + ' · ' + LEVELS[lv].name + '</div>';
            LESSONS.filter(function (x) { return x.lv === lv; }).forEach(function (x) {
                var d = S.lessons[x.id] && S.lessons[x.id].done;
                side += '<a class="side-link' + (x.id === l.id ? ' active' : '') + '" href="#/dars/' + x.id + '"><span class="chk">' + (d ? '✓' : x.n) + '</span><span>' + esc(x.t) + '</span></a>';
            });
        });
        side += '</details>';

        var body = '<article><div class="card lesson-head"><div class="lesson-meta"><span class="level-tag lv-' + l.lv + '">' + l.lv + '</span><span class="badge">' + l.n + '-dars</span>' +
            (r ? '<span class="badge' + (r.done ? ' ok' : '') + '">' + (r.done ? '✓ Tugallangan · ' : 'Eng yaxşi natija: ') + r.best + '%</span>' : '') + '</div>' +
            '<h1>' + esc(l.t) + '</h1><p class="uz-title">' + esc(l.uz) + '</p><p>' + l.s + '</p></div>' +
            '<div id="jonliHost"></div><div class="lesson-body">' + l.b + '</div>';
        if (l.ex && l.ex.length) {
            body += '<h2>Misollar</h2><div class="examples">' + l.ex.map(function (e) {
                return '<div class="example">' + sayBtn(e[0]) + '<div><div class="en-line">' + esc(e[0]) + '</div><div class="uz-line">' + esc(e[1]) + '</div></div></div>';
            }).join('') + '</div>';
        }
        body += '<div class="practice-head"><h2>Maşqlar</h2><span class="muted small">' + l.q.length + ' ta topşiriq · birinçi javob hisoblanadi</span></div><div id="exHost"></div>';
        body += '<nav class="lesson-nav">' + (prev ? '<a class="btn" href="#/dars/' + prev.id + '">' + esc(prev.t) + '</a>' : '<span></span>') +
            (next ? '<a class="btn btn-primary" href="#/dars/' + next.id + '">' + esc(next.t) + '</a>' : '<a class="btn btn-primary" href="#/natijalar">Natijalarni köriş</a>') + '</nav></article>';

        app.innerHTML = '<div class="lesson-layout">' + side + body + '</div>';
        var live = window.JONLI_EN && JONLI_EN[l.id];
        if (live) $('#jonliHost').appendChild(Jonli.create(live, { title: live.t }));
        // Jadvallarni gorizontal aylantiriladigan qiliş
        $$('.lesson-body table', app).forEach(function (t) {
            t.classList.add('gt');
            var w = document.createElement('div'); w.className = 'table-wrap'; t.parentNode.insertBefore(w, t); w.appendChild(t);
        });
        var items = function () { return l.q.map(fromLesson).filter(Boolean); };
        renderExercises($('#exHost'), items(), {
            regen: items,
            onFinish: function (c, n) {
                var p = pct(c, n);
                var old = S.lessons[l.id] || { best: 0, done: false, tries: 0 };
                old.tries = (old.tries || 0) + 1;
                old.last = p; old.best = Math.max(old.best || 0, p); old.at = Date.now();
                if (p >= 70) old.done = true;
                S.lessons[l.id] = old; save();
                toast(p >= 70 ? 'Dars tugallandi: ' + p + '%' : 'Natija: ' + p + '%. 70% dan oşsa dars tugallanadi — yana bir bor urinib köring!');
            }
        });
        return l.t;
    }

    function viewVocab() {
        var html = '<div class="page-head"><span class="eyebrow">Söz boyligi</span><h1>Mavzuli luğat</h1><p>Har bir mavzuda sözlar, özbekça tarjima va misol gaplar. Söz yonidagi tugmani bosib tinglang, keyin test yoki kartalar bilan mustahkamlang.</p></div>';
        html += '<div class="grid grid-4">' + VOCAB.map(function (t) {
            var lc = learnedCount(t.list);
            return '<a class="card topic-card" href="#/lugat/' + t.id + '">' + Ikon.cube(t.ico, 24) + '<h3>' + esc(t.t) + '</h3><p>' + esc(t.en) + ' · ' + t.list.length + ' söz</p>' +
                '<div class="bar green"><i style="width:' + pct(lc, t.list.length) + '%"></i></div><span class="muted small">' + lc + ' ta örganilgan</span></a>';
        }).join('') + '</div>';
        app.innerHTML = html;
        return 'Luğat';
    }

    function vocabQuiz(t) {
        var words = t.list;
        var pool = pick(words, Math.min(10, words.length));
        return pool.map(function (w, i) {
            var others = pick(words.filter(function (x) { return x !== w; }), 3);
            var type = i % 4;
            if (type === 0) return { kind: 'mc', q: '<span class="en">' + esc(w.en) + '</span> — özbekça qanday?', opts: [w.uz].concat(others.map(function (o) { return o.uz; })), ans: w.uz, sayAfter: w.en };
            if (type === 1) return { kind: 'mc', q: '«' + esc(w.uz) + '» — inglizça qanday?', opts: [w.en].concat(others.map(function (o) { return o.en; })), ans: w.en, sayAfter: w.en };
            if (type === 2) return { kind: 'mc', audio: w.en, q: 'Qaysi sözni eşitdingiz?', opts: [w.en].concat(others.map(function (o) { return o.en; })), ans: w.en };
            return { kind: 'lis', text: w.en, hint: w.uz };
        });
    }

    function viewTopic(id, tab) {
        var t = VOCAB_BY_ID[id];
        if (!t) return viewNotFound();
        tab = tab === 'test' ? 'test' : 'list';
        var lc = learnedCount(t.list), due = dueCount(t.list);
        var html = '<div class="page-head"><a href="#/lugat" class="small">← Barça mavzular</a>' + Ikon.cube(t.ico, 30) + '<h1>' + esc(t.t) + '</h1><p>' + esc(t.en) + ' · ' + t.list.length + ' söz · ' + lc + ' ta örganilgan' + (due ? ' · ' + due + ' ta takrorlaşga' : '') + '</p></div>';
        html += '<div class="btn-row" style="margin-bottom:16px"><div class="tabs" role="tablist"><button type="button" role="tab" data-tab="list" class="' + (tab === 'list' ? 'active' : '') + '">📋 Sözlar</button><button type="button" role="tab" data-tab="test" class="' + (tab === 'test' ? 'active' : '') + '">✅ Test</button></div>' +
            '<a class="btn btn-accent" href="#/kartalar?t=' + t.id + '">🃏 Kartalarda örganiş</a></div><div id="topicHost"></div>';
        app.innerHTML = html;
        var host = $('#topicHost');
        function showList() {
            host.innerHTML = '<div class="card" style="padding:6px 8px">' + t.list.map(function (w) {
                var s = srsOf(w.key);
                var st = !s ? '' : (s.b >= 3 ? '✓ örganilgan' : 'örganilmoqda');
                return '<div class="word-row">' + sayBtn(w.en) + '<span class="w-en">' + esc(w.en) + '</span><span class="w-uz">' + esc(w.uz) + '</span><span class="w-box' + (s && s.b >= 3 ? ' learned' : '') + '">' + st + '</span>' +
                    (w.ex ? '<span class="w-ex"><span class="say" data-t="' + esc(w.ex) + '" title="Tinglaş">' + esc(w.ex) + '</span></span>' : '') + '</div>';
            }).join('') + '</div>';
        }
        function showTest() {
            renderExercises(host, vocabQuiz(t), {
                regen: function () { return vocabQuiz(t); },
                onFinish: function (c, n) { toast('Test natijasi: ' + c + ' / ' + n + ' (' + pct(c, n) + '%)'); }
            });
        }
        $$('.tabs button', app).forEach(function (b) {
            b.addEventListener('click', function () {
                $$('.tabs button', app).forEach(function (x) { x.classList.toggle('active', x === b); });
                if (b.getAttribute('data-tab') === 'test') showTest(); else showList();
                history.replaceState(null, '', '#/lugat/' + t.id + (b.getAttribute('data-tab') === 'test' ? '?tab=test' : ''));
            });
        });
        if (tab === 'test') showTest(); else showList();
        return t.t;
    }

    function viewCards(topicId) {
        var topic = topicId && VOCAB_BY_ID[topicId] ? topicId : 'all';
        var html = '<div class="page-head"><span class="eyebrow">Oraliqli takrorlaş</span><h1>Kartalar</h1><p>Kartani bosib orqasini oçing va özingizni baholang. «Bildim» desangiz, karta keyinroq (1, 2, 4, 8… kundan keyin) qaytadi; «Bilmadim» — şu maşğulotning özida yana çiqadi.</p></div>';
        html += '<div class="fc-settings"><label class="sr-only" for="fcTopic">Mavzu</label><select id="fcTopic" class="sel"><option value="all">Barça mavzular</option>' +
            VOCAB.map(function (t) { return '<option value="' + t.id + '"' + (t.id === topic ? ' selected' : '') + '>' + esc(t.t) + '</option>'; }).join('') + '</select>' +
            '<div class="tabs" id="fcDir"><button type="button" data-d="en-uz" class="' + (S.settings.dir === 'en-uz' ? 'active' : '') + '">EN → UZ</button><button type="button" data-d="uz-en" class="' + (S.settings.dir === 'uz-en' ? 'active' : '') + '">UZ → EN</button></div></div>';
        html += '<div class="fc-wrap" id="fcHost"></div>';
        app.innerHTML = html;
        $('#fcTopic').addEventListener('change', function () { location.hash = '#/kartalar' + (this.value === 'all' ? '' : '?t=' + this.value); });
        $$('#fcDir button').forEach(function (b) {
            b.addEventListener('click', function () {
                S.settings.dir = b.getAttribute('data-d'); save();
                $$('#fcDir button').forEach(function (x) { x.classList.toggle('active', x === b); });
                startSession();
            });
        });

        var queue = [], done = 0, total = 0;
        function startSession() {
            var words = topic === 'all' ? ALL_WORDS : VOCAB_BY_ID[topic].list;
            var now = Date.now();
            var due = words.filter(function (w) { var s = S.srs[w.key]; return s && s.d <= now; })
                .sort(function (a, b) { return S.srs[a.key].d - S.srs[b.key].d; });
            var fresh = words.filter(function (w) { return !S.srs[w.key]; });
            // Daraja testi B1 yoki B2 bölsa, avval B2 sözlari
            if (topic === 'all' && /B/.test(S.diag.start || '')) fresh = fresh.filter(function (w) { return VOCAB_BY_ID[w.topic].b2; }).concat(fresh.filter(function (w) { return !VOCAB_BY_ID[w.topic].b2; }));
            fresh = fresh.slice(0, newLeftToday());
            queue = due.concat(fresh);
            done = 0; total = queue.length;
            showCard();
        }
        function showCard() {
            var host = $('#fcHost');
            if (!host) return;
            if (!queue.length) {
                var words = topic === 'all' ? ALL_WORDS : VOCAB_BY_ID[topic].list;
                var next = words.map(function (w) { return S.srs[w.key]; }).filter(Boolean).map(function (s) { return s.d; }).sort(function (a, b) { return a - b; })[0];
                var unseen = words.filter(function (w) { return !S.srs[w.key]; }).length;
                host.innerHTML = '<div class="card empty"><span class="big">' + (done ? '' : '✅') + '</span><h2 style="margin-top:0">' + (done ? 'Bugungi takrorlaş tugadi!' : 'Hozirça takrorlaşga karta yöq') + '</h2>' +
                    '<p>' + (done ? done + ' ta kartani körib çiqdingiz. ' : '') +
                    (next ? 'Keyingi karta: <b>' + new Date(next).toLocaleDateString('uz-UZ') + '</b>. ' : '') +
                    (unseen ? 'Yangi sözlar: ' + unseen + ' ta (kuniga ' + S.settings.newPerDay + ' tadan, bugun yana ' + newLeftToday() + ' ta).' : 'Bu mavzudagi barça sözlar kartalarga qöşilgan.') + '</p>' +
                    '<div class="btn-row" style="justify-content:center">' + (unseen ? '<button type="button" class="btn btn-primary" id="fcMore">+ Yana 5 ta yangi söz</button>' : '') + '<a class="btn" href="#/lugat">🗂️ Luğatga qaytiş</a></div></div>';
                var more = $('#fcMore');
                if (more) more.addEventListener('click', function () {
                    var ws = (topic === 'all' ? ALL_WORDS : VOCAB_BY_ID[topic].list).filter(function (w) { return !S.srs[w.key]; }).slice(0, 5);
                    queue = ws; total = done + ws.length; showCard();
                });
                return;
            }
            var w = queue[0];
            var s = S.srs[w.key];
            var front = S.settings.dir === 'en-uz' ? w.en : w.uz;
            var back = S.settings.dir === 'en-uz' ? w.uz : w.en;
            var topicName = VOCAB_BY_ID[w.topic].t;
            host.innerHTML = '<div class="fc-info"><span>' + (s ? (s.b >= 3 ? '✓ Takrorlaş' : '↻ Örganilmoqda') : '✨ Yangi söz') + ' · ' + esc(topicName) + '</span><span>' + done + ' / ' + total + '</span></div>' +
                '<div class="bar" style="margin-bottom:14px"><i style="width:' + pct(done, total) + '%"></i></div>' +
                '<div class="flashcard" id="fc" tabindex="0" role="button" aria-label="Kartani aylantiriş"><div class="fc-inner">' +
                '<div class="fc-face"><div class="fc-word">' + esc(front) + '</div>' + (S.settings.dir === 'en-uz' ? '<div class="fc-sub">' + sayBtn(w.en) + '</div>' : '<div class="fc-sub">Inglizçasini eslang</div>') + '<span class="fc-hint">Bosing yoki Space — orqasini köriş</span></div>' +
                '<div class="fc-face fc-back"><div class="fc-word">' + esc(back) + '</div><div class="fc-sub">' + sayBtn(w.en) + ' <b>' + esc(w.en) + '</b></div>' + (w.ex ? '<div class="fc-ex">' + esc(w.ex) + '</div>' : '') + '</div>' +
                '</div></div>' +
                '<div class="fc-buttons hidden" id="fcBtns"><button type="button" class="btn fc-again" data-g="0">Bilmadim<small>1 · yana çiqadi</small></button><button type="button" class="btn fc-hard" data-g="1">Qiyin<small>2 · ertaga</small></button><button type="button" class="btn fc-good" data-g="2">Bildim<small>3 · ' + INTERVALS[Math.min(INTERVALS.length - 1, (s ? s.b : 0) + 1)] + ' kundan keyin</small></button></div>';
            var fc = $('#fc');
            var flip = function () {
                fc.classList.toggle('flipped');
                if (fc.classList.contains('flipped')) { $('#fcBtns').classList.remove('hidden'); say(w.en); }
            };
            fc.addEventListener('click', function (e) { if (e.target.closest('.say-btn')) return; flip(); });
            if (S.settings.dir === 'en-uz') say(w.en);
            $$('#fcBtns button').forEach(function (b) { b.addEventListener('click', function () { answer(+b.getAttribute('data-g')); }); });
        }
        function answer(g) {
            var w = queue.shift();
            grade(w.key, g);
            if (g === 0) queue.splice(Math.min(3, queue.length), 0, w); else done++;
            showCard();
        }
        // Klaviatura: Space — aylantiriş, 1/2/3 — baholaş
        document.onkeydown = function (e) {
            if (!$('#fc') || /input|select|textarea/i.test(e.target.tagName)) return;
            if (e.code === 'Space' || e.key === 'Enter') { e.preventDefault(); $('#fc').click(); }
            if (!$('#fcBtns').classList.contains('hidden') && /^[123]$/.test(e.key)) answer(+e.key - 1);
        };
        startSession();
        return 'Kartalar';
    }

    function viewPhrases() {
        var html = '<div class="page-head"><span class="eyebrow">Gapiriş</span><h1>Kundalik iboralar</h1><p>Real vaziyatlarda eng köp kerak böladigan tayyor gaplar. Har birini tinglab, ovoz çiqarib takrorlang — iboralarni butunligiça yodlaş grammatikadan ham tezroq natija beradi.</p></div>';
        html += '<div class="grid grid-3">' + PHRASES.map(function (p) {
            return '<a class="card topic-card" href="#/iboralar/' + p.id + '">' + Ikon.cube(p.ico, 24) + '<h3>' + esc(p.t) + '</h3><p>' + esc(p.en) + ' · ' + p.list.length + ' ibora' + (p.dialog ? ' · dialog' : '') + '</p></a>';
        }).join('') + '</div>';
        app.innerHTML = html;
        return 'Iboralar';
    }
    function phraseQuiz(p) {
        var items = pick(p.list, Math.min(6, p.list.length));
        return items.map(function (x, i) {
            if (i % 2 === 0) {
                var others = pick(p.list.filter(function (y) { return y !== x; }), 2).map(function (y) { return y.en; });
                return { kind: 'mc', q: '«' + esc(x.uz) + '» — inglizça qanday aytiladi?', opts: [x.en].concat(others), ans: x.en, sayAfter: x.en };
            }
            var short = x.en.split(/\s+/).length <= 9;
            return short ? { kind: 'ord', ans: x.en, uz: x.uz } : { kind: 'lis', text: x.en, hint: x.uz };
        });
    }
    function viewPhraseTopic(id) {
        var p = PHRASE_BY_ID[id];
        if (!p) return viewNotFound();
        var html = '<div class="page-head"><a href="#/iboralar" class="small">← Barça vaziyatlar</a>' + Ikon.cube(p.ico, 30) + '<h1>' + esc(p.t) + '</h1><p>' + esc(p.en) + (p.tip ? ' — ' + p.tip : '') + '</p></div>';
        html += '<div class="card" style="padding:8px 16px">' + p.list.map(function (x) {
            return '<div class="phrase">' + sayBtn(x.en) + '<div><div class="p-en">' + esc(x.en) + '</div><div class="p-uz">' + esc(x.uz) + '</div>' + (x.note ? '<span class="p-note">' + esc(x.note) + '</span>' : '') + '</div></div>';
        }).join('') + '</div>';
        if (p.dialog) {
            var full = p.dialog.map(function (d) { return d[1]; }).join(' ');
            html += '<h2>Namunaviy dialog</h2><div class="card"><div class="btn-row"><button type="button" class="btn btn-sm" data-say="' + esc(full) + '">' + '▶ Butun dialogni tinglaş</button></div><div class="dialog">' +
                p.dialog.map(function (d, i) { return '<div class="bubble' + (i % 2 ? ' b' : '') + '"><span class="who">' + esc(d[0]) + '</span><span class="say" data-t="' + esc(d[1]) + '">' + esc(d[1]) + '</span></div>'; }).join('') + '</div></div>';
        }
        html += '<div class="practice-head"><h2>Maşq</h2></div><div id="phHost"></div>';
        app.innerHTML = html;
        renderExercises($('#phHost'), phraseQuiz(p), { regen: function () { return phraseQuiz(p); } });
        return p.t;
    }

    function soundQuiz(snd) {
        var out = [];
        for (var i = 0; i < 6; i++) {
            var pair = snd.pairs[i % snd.pairs.length];
            var w = pair[Math.random() < .5 ? 0 : 1];
            out.push({ kind: 'mc', audio: w, q: 'Qaysi sözni eşitdingiz?', opts: pair.slice(), ans: w, note: 'Ikkalasini ham tinglab soliştiring: ' + pair.map(function (x) { return sayBtn(x) + ' ' + esc(x); }).join(' · ') });
        }
        return shuffle(out);
    }
    function viewSounds() {
        var html = '<div class="page-head"><span class="eyebrow">Talaffuz</span><h1>Talaffuz</h1><p>Özbek tilida yöq yoki boşqaça aytiladigan inglizça tovuşlar. Juft sözlarni (minimal pairs) tinglang, farqini seziş uçun «Qaysi sözni eşitdingiz?» maşqini bajaring.</p></div>';
        html += '<div class="card" style="margin-bottom:18px"><b>Ovoz sozlamalari:</b> <span class="muted">urğu (aksent) va tezlikni </span><a href="#/natijalar#sozlamalar">Natijalar → Sozlamalar</a><span class="muted"> böğlimida özgartiring. Eng yaxşi ovoz uçun Chrome yoki Edge tavsiya etiladi.</span></div>';
        html += '<div class="grid grid-4" style="margin-bottom:10px">' + SOUNDS.map(function (s) { return '<a class="card tile" href="#/talaffuz#' + s.id + '" style="padding:14px"><span class="tile-ico" style="width:auto;padding:0 10px;font:700 1rem var(--mono);color:var(--primary)">' + esc(s.ipa) + '</span><span><h3 style="font-size:.98rem">' + esc(s.t) + '</h3></span></a>'; }).join('') + '</div>';
        SOUNDS.forEach(function (s) {
            html += '<section class="card" id="' + s.id + '" style="margin-top:18px"><span class="ipa">' + esc(s.ipa) + '</span><h2 style="margin-top:4px">' + esc(s.t) + '</h2>' + s.b;
            if (s.words) html += '<h3>Sözlar</h3><div class="pairs">' + s.words.map(function (w) { return '<span class="pair">' + esc(w) + sayBtn(w) + '</span>'; }).join('') + '</div>';
            if (s.pairs) html += '<h3>Juft sözlar</h3><div class="pairs">' + s.pairs.map(function (p) { return '<span class="pair">' + esc(p[0]) + sayBtn(p[0]) + '<span class="vs">vs</span>' + esc(p[1]) + sayBtn(p[1]) + '</span>'; }).join('') + '</div>';
            if (s.sent) html += '<h3>Gaplar</h3><div class="examples">' + s.sent.map(function (x) { return '<div class="example">' + sayBtn(x) + '<div class="en-line">' + esc(x) + '</div></div>'; }).join('') + '</div>';
            if (s.pairs && s.pairs.length) html += '<div class="btn-row" style="margin-top:14px"><button type="button" class="btn btn-primary btn-sm" data-quiz="' + s.id + '">🎧 Eşitiş maşqini boşlaş</button></div><div class="quiz-host" id="q-' + s.id + '"></div>';
            html += '</section>';
        });
        app.innerHTML = html;
        $$('[data-quiz]', app).forEach(function (b) {
            b.addEventListener('click', function () {
                var s = SOUNDS.filter(function (x) { return x.id === b.getAttribute('data-quiz'); })[0];
                b.remove();
                var host = $('#q-' + s.id);
                host.style.marginTop = '14px';
                renderExercises(host, soundQuiz(s), { regen: function () { return soundQuiz(s); } });
            });
        });
        return 'Talaffuz';
    }

    function viewProgress() {
        var st = lessonStats();
        var html = '<div class="page-head"><span class="eyebrow">Statistika</span><h1>Natijalar</h1><p>Barça ma\'lumotlar faqat şu brauzerda (localStorage) saqlanadi. Boşqa qurilmaga ötkaziş uçun pastdagi «Eksport» va «Import» tugmalaridan foydalaning.</p></div>';
        var studied = Object.keys(S.srs).length;
        html += '<div class="grid grid-4">' +
            '<div class="stat card"><b>' + st.done + '/' + st.total + '</b><span>dars tugallangan</span></div>' +
            '<div class="stat card"><b>' + learnedCount() + '</b><span>söz örganilgan · ' + studied + ' tasi kartalarda</span></div>' +
            '<div class="stat card"><b>' + dueCount() + '</b><span>karta bugun takrorlaşga</span></div>' +
            '<div class="stat card"><b>' + streak() + '</b><span>kun ketma-ket · bugun ' + (S.days[dayKey()] || 0) + ' ta faollik</span></div></div>';

        // Oxirgi 28 kun faolligi
        var cells = '';
        for (var i = 27; i >= 0; i--) {
            var d = new Date(Date.now() - i * DAY), n = S.days[dayKey(d)] || 0;
            cells += '<i class="' + (n >= 40 ? 'l3' : n >= 15 ? 'l2' : n > 0 ? 'l1' : '') + '" title="' + dayKey(d) + ': ' + n + '"></i>';
        }
        html += '<div class="grid grid-2" style="margin-top:16px"><div class="card"><h3 style="margin-top:0">Oxirgi 28 kun</h3><p class="muted small" style="margin:0">Har bir katak — bir kun. Qança töq bölsa, şunça köp maşq bajarilgan.</p><div class="heat">' + cells + '</div></div>';
        html += '<div class="card"><h3 style="margin-top:0">Darajalar böyiça</h3>' + ['A1', 'A2', 'B1', 'B2'].map(function (lv) {
            var s = lessonStats(lv);
            return '<div style="margin-bottom:12px"><div class="bar-label" style="margin:0 0 4px"><span><span class="level-tag lv-' + lv + '" style="height:20px;min-width:30px;font-size:.72rem">' + lv + '</span> ' + LEVELS[lv].name + '</span><span>' + s.done + ' / ' + s.total + '</span></div><div class="bar"><i style="width:' + pct(s.done, s.total) + '%"></i></div></div>';
        }).join('') + '</div></div>';

        html += '<div class="grid grid-2" style="margin-top:16px"><div class="card"><h3 style="margin-top:0">Darslar natijasi</h3>' + LESSONS.map(function (l) {
            var r = S.lessons[l.id];
            return '<div class="prog-row"><a href="#/dars/' + l.id + '"><span class="muted">' + l.lv + ' · ' + l.n + '.</span> ' + esc(l.t) + '</a><span class="sc' + (r && r.done ? ' ok' : '') + '">' + (r ? (r.done ? '✓ ' : '') + r.best + '%' : '—') + '</span></div>';
        }).join('') + '</div>';
        html += '<div class="card"><h3 style="margin-top:0">Luğat mavzulari</h3>' + VOCAB.map(function (t) {
            var lc = learnedCount(t.list);
            return '<div class="prog-row"><a href="#/lugat/' + t.id + '">' + Ikon(t.ico, 18) + ' ' + esc(t.t) + '</a><span class="sc' + (lc === t.list.length ? ' ok' : '') + '">' + lc + ' / ' + t.list.length + '</span></div>';
        }).join('') + '</div></div>';

        var accOpts = [['en-US', 'Amerika (en-US)'], ['en-GB', 'Britaniya (en-GB)']];
        var rateOpts = [[0.7, 'Sekin (0.7)'], [0.9, 'Örtaça (0.9)'], [1, 'Tabiiy (1.0)']];
        html += '<div class="card" id="sozlamalar" style="margin-top:16px"><h3 style="margin-top:0">⚙️ Sozlamalar</h3>' +
            '<div class="setting"><span>Ovoz aksenti</span><select class="sel" id="setAccent">' + accOpts.map(function (o) { return '<option value="' + o[0] + '"' + (S.settings.accent === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
            '<div class="setting"><span>Öqiş tezligi</span><select class="sel" id="setRate">' + rateOpts.map(function (o) { return '<option value="' + o[0] + '"' + (+S.settings.rate === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
            '<div class="setting"><span>Kuniga yangi kartalar</span><select class="sel" id="setNew">' + [5, 10, 15, 20, 30].map(function (n) { return '<option' + (+S.settings.newPerDay === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></div>' +
            '<div class="setting"><span>Ovozni sinab köriş</span><button type="button" class="btn btn-sm" data-say="Hello! This is how I sound. Practice a little every day.">🔊 Sinaş</button></div>' +
            '<div class="setting"><span>Ma\'lumotlar</span><span class="btn-row"><button type="button" class="btn btn-sm" id="expBtn">⬇ Eksport</button><label class="btn btn-sm" for="impFile" style="cursor:pointer">⬆ Import</label><input type="file" id="impFile" accept="application/json,.json" class="sr-only"><button type="button" class="btn btn-sm" id="resetBtn" style="color:var(--danger)">🗑 Tozalaş</button></span></div>' +
            '<p class="muted small" id="voiceInfo" style="margin:10px 0 0"></p></div>';
        app.innerHTML = html;

        var vi = $('#voiceInfo');
        if (vi) { loadVoices(); var v = synth ? pickVoice() : null; vi.textContent = !synth ? 'Bu brauzerda ovozli öqiş yöq.' : v ? 'Tanlangan ovoz: ' + v.name + ' (' + v.lang + ')' : 'Inglizça ovoz hali yuklanmagan — brauzer standart ovozidan foydalanadi.'; }
        $('#setAccent').addEventListener('change', function () { S.settings.accent = this.value; save(); say('Hello, how are you?'); });
        $('#setRate').addEventListener('change', function () { S.settings.rate = +this.value; save(); say('This is my new speed.'); });
        $('#setNew').addEventListener('change', function () { S.settings.newPerDay = +this.value; save(); toast('Saqlandi'); });
        $('#expBtn').addEventListener('click', function () {
            var blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
            var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'ingliz-tili-progress-' + dayKey() + '.json';
            document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
        });
        $('#impFile').addEventListener('change', function () {
            var f = this.files[0]; if (!f) return;
            var rd = new FileReader();
            rd.onload = function () {
                try {
                    var d = JSON.parse(rd.result);
                    if (!d || typeof d !== 'object' || !d.lessons) throw new Error('bad');
                    localStorage.setItem(KEY, JSON.stringify(d)); load(); applyTheme(); updateStreak(); route(); toast('Progress tiklandi ✓');
                } catch (e) { toast('Fayl notöğri formatda'); }
            };
            rd.readAsText(f);
        });
        $('#resetBtn').addEventListener('click', function () {
            if (!confirm("Barça natijalar, kartalar va faollik tarixi öçiriladi. Davom etasizmi?")) return;
            var keep = S.settings; localStorage.removeItem(KEY); load(); S.settings = keep; save(); updateStreak(); route(); toast('Progress tozalandi');
        });
        return 'Natijalar';
    }

    // Qidiruv uçun: «örganmoq», «organmoq» va «o'rganmoq» bir xil topilsin
    function fold(s) {
        return String(s || '').toLowerCase()
            .replace(/ş/g, 'sh').replace(/ç/g, 'ch').replace(/ö/g, 'o').replace(/ğ/g, 'g')
            .replace(/['‘’ʻʼ`´]/g, '');
    }
    function viewSearch(q) {
        var input = $('#searchInput');
        if (input && input.value !== q && document.activeElement !== input) input.value = q;
        var html = '<div class="page-head"><span class="eyebrow">Qidiruv</span><h1>«' + esc(q) + '»</h1></div>';
        var nq = fold(q.trim());
        if (nq.length < 2) { app.innerHTML = html + '<div class="card empty"><span class="big"></span>Kamida 2 ta harf yozing.</div>'; return 'Qidiruv'; }
        var res = [];
        LESSONS.forEach(function (l) {
            var hay = fold((l.t + ' ' + l.uz + ' ' + stripTags(l.s) + ' ' + stripTags(l.b) + ' ' + (l.ex || []).map(function (e) { return e.join(' '); }).join(' ')));
            var score = fold(l.t + ' ' + l.uz).indexOf(nq) >= 0 ? 3 : hay.indexOf(nq) >= 0 ? 1 : 0;
            if (score) res.push({ s: score, h: '<a class="result" href="#/dars/' + l.id + '"><span class="result-kind">' + l.lv + ' · Dars</span><b> ' + esc(l.t) + '</b><small>' + esc(l.uz) + '</small></a>' });
        });
        ALL_WORDS.forEach(function (w) {
            var en = fold(w.en), uz = fold(w.uz);
            var score = en === nq || uz === nq ? 4 : en.indexOf(nq) === 0 || uz.indexOf(nq) === 0 ? 2.5 : (en.indexOf(nq) >= 0 || uz.indexOf(nq) >= 0) ? 2 : fold(w.ex).indexOf(nq) >= 0 ? 0.5 : 0;
            if (score) res.push({ s: score, h: '<div class="result" style="display:flex;gap:10px;align-items:center">' + sayBtn(w.en) + '<a href="#/lugat/' + w.topic + '" style="text-decoration:none;color:inherit;flex:1"><span class="result-kind">Söz · ' + esc(VOCAB_BY_ID[w.topic].t) + '</span><b> ' + esc(w.en) + '</b> — ' + esc(w.uz) + (w.ex ? '<small>' + esc(w.ex) + '</small>' : '') + '</a></div>' });
        });
        PHRASES.forEach(function (p) {
            p.list.forEach(function (x) {
                if (fold(x.en + ' ' + x.uz).indexOf(nq) >= 0) res.push({ s: 1.5, h: '<div class="result" style="display:flex;gap:10px;align-items:center">' + sayBtn(x.en) + '<a href="#/iboralar/' + p.id + '" style="text-decoration:none;color:inherit;flex:1"><span class="result-kind">Ibora · ' + esc(p.t) + '</span><b> ' + esc(x.en) + '</b><small>' + esc(x.uz) + '</small></a></div>' });
            });
        });
        SOUNDS.forEach(function (s) {
            if (fold(s.t + ' ' + s.ipa + ' ' + stripTags(s.b) + ' ' + (s.words || []).join(' ') + ' ' + (s.pairs || []).map(function (p) { return p.join(' '); }).join(' ')).indexOf(nq) >= 0)
                res.push({ s: 1.2, h: '<a class="result" href="#/talaffuz#' + s.id + '"><span class="result-kind">Talaffuz</span><b> ' + esc(s.ipa) + ' — ' + esc(s.t) + '</b></a>' });
        });
        res.sort(function (a, b) { return b.s - a.s; });
        html += res.length ? '<p class="muted">' + res.length + ' ta natija' + (res.length > 80 ? ' (birinçi 80 tasi)' : '') + '</p><div class="card" style="padding:4px 0">' + res.slice(0, 80).map(function (r) { return r.h; }).join('') + '</div>'
            : '<div class="card empty"><span class="big"></span>Heç narsa topilmadi. Boşqa söz bilan urinib köring (inglizça yoki özbekça).</div>';
        app.innerHTML = html;
        return 'Qidiruv';
    }

    function viewNotFound() {
        app.innerHTML = '<div class="card empty"><span class="big"></span><h2 style="margin-top:0">Sahifa topilmadi</h2><p>Bunday sahifa yöq yoki manzil özgargan.</p><a class="btn btn-primary" href="#/">Boş sahifaga qaytiş</a></div>';
        return 'Topilmadi';
    }

    /* ---------------- Mavzu, menyu, qidiruv ---------------- */
    function applyTheme() {
        var t = S.settings.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        document.documentElement.setAttribute('data-theme', t);
    }
    function init() {
        load(); applyTheme(); updateStreak(); $$('[data-ik]').forEach(function (a) { a.insertAdjacentHTML('afterbegin', Ikon(a.dataset.ik, 17)); });
        $('#themeToggle').addEventListener('click', function () {
            var cur = document.documentElement.getAttribute('data-theme');
            S.settings.theme = cur === 'dark' ? 'light' : 'dark'; save(); applyTheme();
        });
        $('#menuBtn').addEventListener('click', function () {
            var nav = $('#mainNav'); var open = nav.classList.toggle('open');
            this.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        var si = $('#searchInput'), st;
        // Telefonda qidiruv ikonkaga yiğilgan: bosilganda butun sarlavha enini egallaydi
        var hd = $('.header-inner'), sb = $('#searchBtn');
        function searchOpen(on, back) { hd.classList.toggle('searching', on); sb.setAttribute('aria-expanded', on ? 'true' : 'false'); if (on) si.focus(); else if (back) sb.focus(); }
        sb.addEventListener('click', function () { $('#mainNav').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false'); searchOpen(true); });
        $('#searchX').addEventListener('click', function () { si.value = ''; clearTimeout(st); searchOpen(false, true); });
        window.addEventListener('hashchange', function () { if (location.hash.indexOf('#/qidiruv') !== 0) { if (document.activeElement === si) si.blur(); si.value = ''; searchOpen(false); } });
        si.addEventListener('input', function () {
            clearTimeout(st);
            st = setTimeout(function () {
                var v = si.value.trim();
                if (v) { var target = '#/qidiruv?q=' + encodeURIComponent(v); if (location.hash !== target) location.replace(target); }
            }, 220);
        });
        si.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var was = hd.classList.contains('searching') && sb.offsetParent === null; si.value = ''; clearTimeout(st); si.blur(); searchOpen(false, was); } });
        window.addEventListener('hashchange', function () { document.onkeydown = null; route(); });
        route();
    }
    // Imtihon bölimi (imtihon.js) uçun
    window.APP = {
        S: function () { return S; }, save: save, esc: esc, toast: toast, dayKey: dayKey, logActivity: logActivity, app: app, LESSONS: LESSONS,
        dueCount: function () { return dueCount(); }, newLeftToday: newLeftToday, sayBtn: sayBtn, pickVoice: pickVoice, voices: function () { loadVoices(); return voices; }, route: route, notFound: viewNotFound
    };
    init();
})();
