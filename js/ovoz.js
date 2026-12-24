/* =====================================================================
   SPEAKING VA OVOZ YORDAMÇISI
   - tayyor javoblarni tabiiy ovozda öqiydi (ovoz/*.mp3), gapni yoritib boradi
   - gapma-gap takrorlaş: qaysi söz tuşunilmaganini körsatadi
   - imtihon oluvçi bilan suhbat: savol, tayyorlaniş, yozib oliş, tahlil
   Nutqni taniş qurilmaning özida işlaydi (ovoz-worker.js). imtihon.js dan keyin yuklanadi.
   ===================================================================== */
(function () {
    'use strict';
    var H = window.IMT.h, A = function () { return window.APP; }, esc = H.esc, st = H.st, fmt = H.fmt;
    var MODELS = { base: ['onnx-community/whisper-base.en', 'Aniq', 81], tiny: ['onnx-community/whisper-tiny.en', 'Yengil', 45] };
    var SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';

    /* ---------- Tayyor ovozni ijro etiş ---------- */
    var cur = null;
    function stop() { if (!cur) return; var c = cur; cur = null; c.au.pause(); clearInterval(c.t); if (c.end) c.end(false); }
    // from/to — gap raqamlari; berilmasa butun fayl. end(true) — oxirigaça öqildi
    function play(f, o) {
        o = o || {}; H.stopAudio(); stop();
        var V = window.OVOZ[f]; if (!V) { o.end && o.end(false); return; }
        var au = new Audio('ovoz/' + f + '.mp3?v=' + V[0]), at = V.slice(1), me = cur = { au: au, end: o.end };
        var a = o.i != null ? Math.max(0, at[o.i] - .06) : 0, b = o.i != null ? at[o.i + 1] - .2 : 0;
        au.playbackRate = o.rate || 1; au.preservesPitch = true;
        var fin = function (ok) { if (cur !== me) return; cur = null; clearInterval(me.t); au.pause(); o.end && o.end(ok); };
        var go = function () {
            if (cur !== me) return;
            if (a) au.currentTime = a;
            au.play().then(function () {
                me.t = setInterval(function () {
                    var t = au.currentTime; if (b && t >= b) return fin(true);
                    if (o.tick) { var k = 0; while (k + 2 < at.length && t >= at[k + 1] - .1) k++; o.tick(k); }
                }, 60);
            }, function (e) { if (cur === me) A().toast(e.name === 'NotAllowedError' ? 'Ovoz uçun tugmani yana bir marta bosing' : 'Ovozni yuklab bölmadi. Internetni tekşiring'); fin(false); });
        };
        au.onended = function () { fin(true); };
        au.onerror = function () { if (cur === me) A().toast('Ovozni yuklab bölmadi. Internetni tekşiring'); fin(false); };
        if (a && au.readyState < 1) au.onloadedmetadata = go; else go();
    }
    function ovBtn(f, label) { return '<button type="button" class="say-btn" data-ov="' + f + '" aria-label="Tinglaş: ' + esc(label) + '" title="Tinglaş">' + SPK + '</button>'; }

    /* ---------- Nutqni taniş (mahalliy model) ---------- */
    var W = null, wait = {}, seq = 0, ready = false, loading = null, bar = {};
    function mkey() { var k = st().exam.asr; return MODELS[k] ? k : (window.matchMedia('(pointer: coarse)').matches ? 'tiny' : 'base'); }
    function ask(msg, tr) { return new Promise(function (ok, no) { msg.id = ++seq; wait[msg.id] = [ok, no]; W.postMessage(msg, tr || []); }); }
    function kill(why) { Object.keys(wait).forEach(function (k) { wait[k][1](new Error(why)); }); wait = {}; if (W) W.terminate(); W = null; ready = false; loading = null; }
    function loadModel(k, onP) {
        if (ready) return Promise.resolve();
        if (loading) { loading.cb = onP || loading.cb; return loading.p; }
        bar = {}; loading = { cb: onP };
        W = new Worker('js/ovoz-worker.js', { type: 'module' });
        W.onmessage = function (e) {
            var d = e.data;
            if (d.file) { bar[d.file] = [d.loaded, d.total]; var s = 0; Object.keys(bar).forEach(function (f) { s += bar[f][0]; }); if (loading && loading.cb) loading.cb(Math.min(99, Math.round(s / (MODELS[k][2] * 1e4)))); return; }
            var w = wait[d.id]; if (!w) return; delete wait[d.id]; d.error ? w[1](new Error(d.error)) : w[0](d.text != null ? d.text : true);
        };
        W.onerror = function () { kill('worker'); };
        loading.p = ask({ type: 'load', model: MODELS[k][0] }).then(function () { ready = true; loading = null; st().exam.asr = k; st().exam.asrOn = 1; A().save(); }, function (e) { kill('load'); throw e; });
        return loading.p;
    }
    function toPcm(blob) {
        return blob.arrayBuffer().then(function (b) {
            var C = window.AudioContext || window.webkitAudioContext, c = new C();
            return c.decodeAudioData(b).then(function (d) {
                c.close();
                var o = new OfflineAudioContext(1, Math.max(1, Math.ceil(d.duration * 16000)), 16000), s = o.createBufferSource();
                s.buffer = d; s.connect(o.destination); s.start(); return o.startRendering();
            }, function (e) { c.close(); throw e; });
        }).then(function (r) { return r.getChannelData(0); });
    }
    function hear(pcm) { var c = pcm.slice(); return ask({ type: 'asr', audio: c }, [c.buffer]).then(function (t) { return t.replace(/\[[^\]]*\]|\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim(); }); }
    function vad(pcm) {              // gapirilgan vaqt va uzun pauzalar
        var n = 480, e = [], i, j, s; for (i = 0; i + n <= pcm.length; i += n) { for (s = 0, j = i; j < i + n; j++) s += pcm[j] * pcm[j]; e.push(Math.sqrt(s / n)); }
        var hi = e.slice().sort(function (a, b) { return a - b; })[Math.floor(e.length * .95)] || 0, th = Math.max(.006, hi * .12);
        if (hi < .008) return { first: 0, talk: 0, pauses: 0, longest: 0 };
        var on = e.map(function (x) { return x > th; }), f = on.indexOf(true), l = on.lastIndexOf(true), run = 0, P = 0, L = 0;
        for (i = f; i <= l; i++) { if (on[i]) { if (run * .03 >= 1.2) P++; L = Math.max(L, run * .03); run = 0; } else run++; }
        return { first: f * .03, talk: (l - f + 1) * .03, pauses: P, longest: L };
    }

    /* ---------- Tahlil ---------- */
    var toks = function (t) { return (t.toLowerCase().replace(/’/g, "'").match(/[a-z0-9]+(?:'[a-z]+)?/g) || []); };
    var LINK = ['because', 'however', 'for example', 'for instance', 'although', 'besides', 'moreover', 'in addition', 'on the other hand', 'on the one hand', 'as a result', 'that\'s why', 'therefore', 'first of all', 'firstly', 'secondly', 'finally', 'in my opinion', 'in my view', 'i think', 'i believe', 'in conclusion', 'to sum up', 'overall', 'whereas', 'while', 'if ', 'when ', 'instead', 'also', 'such as', 'so '];
    var ERR = [[/\b(?:i am|i'm|he is|she is|they are|we are|are) agree\b/, 'I agree (am kerak emas)'], [/\b(he|she|it) (don't|have|go|like|want|need|do|think|say|know|live|work)\b/, 'he / she / it bilan fe\'lga -s: he likes, she has, it doesn\'t'], [/\bpeople (is|was|has|likes|wants|thinks|needs)\b/, 'people köplikda: people are, people have'], [/\bmore (better|easier|cheaper|faster|bigger|healthier|happier|worse)\b/, 'more ortiqça: better, easier, cheaper'], [/\b(informations|advices|homeworks|knowledges|equipments|furnitures|peoples|childrens)\b/, 'köplik qöşimçasi ortiqça: information, advice, homework, people'], [/\bdepends? (from|of)\b/, 'depend on'], [/\b(can|must|should|will|could|would) to\b/, 'can, must, should, will dan keyin to kelmaydi'], [/\bi (very|too) (like|love)\b/, 'I like it very much'], [/\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\b/, 'hafta kunlari bilan on: on Monday'], [/\b(didn't|did not) (went|had|was|saw|came|got|made|took|knew|bought)\b/, "didn't dan keyin fe'lning 1-şakli: didn't go"], [/\b(enjoy|avoid|finish) to\b/, 'enjoy, avoid, finish dan keyin -ing: enjoy reading'], [/\bi (was|am) (born|live) in .{0,20}\bsince\b/, 'since bilan Present Perfect: I have lived here since ...'], [/\baccording to me\b/, 'In my opinion'], [/\bexplain me\b/, 'explain to me'], [/\bmarried with\b/, 'married to'], [/\b(discuss|discussed) about\b/, 'discuss dan keyin about kelmaydi']];
    var STOP = {}; 'the a an and or but so to of in on at for from with by is are was were be been am i you he she it we they my your his her our their me him them this that these those there here not no yes do does did have has had can could will would should as if when than then because what which who how just very really more most some any all one two about into out up my it\'s i\'m don\'t that\'s'.split(' ').forEach(function (w) { STOP[w] = 1; });
    function analyse(text, v, sec, vocab) {
        var w = toks(text), low = ' ' + w.join(' ') + ' ', long = sec > 60, R = [], add = function (ok, t, d) { R.push([ok, t, d]); };
        if (w.length < 3 || !v.talk) return { n: w.length, rows: [[0, 'Nutq eşitilmadi', 'Mikrofonga yaqinroq gapiring yoki qurilma sozlamasini tekşiring.']] };
        var lo = long ? 150 : 30, hi = long ? 180 : 40;
        add(w.length >= hi ? 2 : w.length >= lo ? 1 : 0, w.length + ' söz', w.length >= hi ? 'Yetarli hajm.' : 'Maqsad: ' + (long ? '180–220' : '40–55') + ' söz. Yana bitta sabab yoki misol qöşing.');
        var use = Math.round(v.talk / sec * 100);
        add(use >= 75 ? 2 : use >= 50 ? 1 : 0, Math.round(v.talk) + ' soniya gapirdingiz', use >= 75 ? 'Vaqtdan yaxşi foydalandingiz.' : 'Berilgan vaqtning ' + use + '% i. Vaqt tugaguniça gapirişga harakat qiling.');
        var pace = Math.round(w.length / Math.max(v.talk, 1) * 60);
        add(pace >= 95 && pace <= 170 ? 2 : pace >= 75 && pace <= 190 ? 1 : 0, 'Daqiqasiga ' + pace + ' söz', pace < 95 ? 'Sekinroq. Tayyor javobni gapma-gap takrorlab, ravonlikni oşiring.' : pace > 170 ? 'Juda tez. Gaplar orasida qisqa töxtang.' : 'Tuşunarli tezlik.');
        add(v.pauses <= (long ? 3 : 1) ? 2 : v.pauses <= (long ? 6 : 2) ? 1 : 0, v.pauses ? v.pauses + ' ta uzun pauza' : 'Uzun pauza yöq', v.pauses ? 'Eng uzuni ' + v.longest.toFixed(1).replace('.', ',') + ' soniya. Jim qolmang: Let me think for a moment.' : 'Ravon gapirdingiz.');
        var L = LINK.filter(function (x) { return low.indexOf(' ' + x.trim() + ' ') >= 0; }), need = long ? 5 : 2;
        add(L.length >= need ? 2 : L.length ? 1 : 0, L.length + ' xil boğlovçi', (L.length ? L.slice(0, 7).map(function (x) { return x.trim(); }).join(', ') + '. ' : '') + (L.length < need ? 'Qöşing: ' + (long ? 'however, for example, as a result, in my opinion' : 'because, for example') + '.' : ''));
        var c = {}; w.forEach(function (x) { if (!STOP[x] && x.length > 2) c[x] = (c[x] || 0) + 1; });
        var rep = Object.keys(c).filter(function (x) { return c[x] >= (long ? 5 : 4); }).sort(function (a, b) { return c[b] - c[a]; }).slice(0, 3);
        if (rep.length) add(1, 'Köp takrorlangan söz', rep.map(function (x) { return x + ' (' + c[x] + ')'; }).join(', ') + '. Sinonim topib köring.');
        ERR.forEach(function (e) { var m = low.match(e[0]); if (m) add(0, '«' + m[0].trim() + '»', 'Töğrisi: ' + e[1] + '.'); });
        var used = (vocab || []).filter(function (x) { return low.indexOf(' ' + x[0].toLowerCase()) >= 0; });
        if (used.length) add(2, 'Mavzu iboralari', used.map(function (x) { return x[0]; }).join(', ') + ' işlatildi.');
        return { n: w.length, rows: R };
    }
    function report(r) { return '<ul class="rep">' + r.rows.map(function (x) { return '<li class="' + ['bad', 'mid', 'good'][x[0]] + '"><b>' + esc(x[1]) + '</b><span>' + esc(x[2]) + '</span></li>'; }).join('') + '</ul>'; }
    // Eng uzun umumiy ketma-ketlik: aytilişi kerak bölgan sözlardan qaysilari eşitildi
    function match(want, got) {
        var NUM = { '0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine', '10': 'ten', '11': 'eleven', '15': 'fifteen', '16': 'sixteen', '20': 'twenty', '30': 'thirty', '40': 'forty', ok: 'okay' };
        var S = { "i'm": 'i am', "it's": 'it is', "don't": 'do not', "didn't": 'did not', "doesn't": 'does not', "isn't": 'is not', "can't": 'cannot', "that's": 'that is', "i've": 'i have', "i'd": 'i would', "there's": 'there is', "they're": 'they are', "you're": 'you are', "we're": 'we are', "she's": 'she is', "he's": 'he is' };
        var nz = function (x) { x = NUM[x] || S[x] || x; return x.replace(/our(ite|ites|s|ed|ful|hood|hoods|ing)?$/, 'or$1').replace(/(cent|theat|met)re(s?)$/, '$1er$2').replace(/^programme/, 'program').replace(/is(e|ed|es|ing)$/, 'iz$1'); };
        var a = [], own = []; toks(want).forEach(function (x, i) { nz(x).split(' ').forEach(function (y) { a.push(y); own.push(i); }); });
        var b = []; toks(got).forEach(function (x) { nz(x).split(' ').forEach(function (y) { b.push(y); }); });
        var n = a.length, m = b.length, T = [], i, j; for (i = 0; i <= n; i++) T.push(new Uint16Array(m + 1));
        for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) T[i][j] = a[i] === b[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
        var hit = [], tot = toks(want).length; for (i = 0; i < tot; i++) hit.push(true); var seen = {};
        for (i = 0, j = 0; i < n;) { if (j < m && a[i] === b[j]) { seen[i] = 1; i++; j++; } else if (j < m && T[i][j + 1] >= T[i + 1][j]) j++; else i++; }
        for (i = 0; i < n; i++) if (!seen[i]) hit[own[i]] = false;
        return hit;
    }

    /* ---------- Yozib oliş ---------- */
    var rec = null;
    function cancelRec() { if (rec) { var r = rec; rec = null; r.dead = true; clearInterval(r.t); if (r.mr && r.mr.state !== 'inactive') { r.mr.onstop = null; r.mr.stop(); } if (r.own && r.stream) r.stream.getTracks().forEach(function (x) { x.stop(); }); if (r.el) { r.el.onclick = null; r.el.innerHTML = ''; } } }
    function mic() { return navigator.mediaDevices && window.MediaRecorder ? navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 } }) : Promise.reject(new Error('mic')); }
    // o: {sec, prep, stream, before(cb), auto}; done(blob|null)
    function record(el, o, done) {
        cancelRec();
        var me = rec = { el: el, stream: o.stream, own: !o.stream && !o.nomic, t: 0 };
        function tick(cls, label, s, btn, next) {
            var end = Date.now() + s * 1000, fired = false, fire = function () { if (fired || rec !== me) return; fired = true; clearInterval(me.t); el.onclick = null; next(); };
            var paint = function () { var r = (end - Date.now()) / 1000; if (r <= 0) return fire(); var b = el.querySelector('b.rt'); if (b) b.textContent = label + ' ' + fmt(r); else el.innerHTML = '<b class="rt ' + cls + '">' + label + ' ' + fmt(r) + '</b><button type="button" class="btn btn-sm">' + btn + '</button>'; };
            el.innerHTML = ''; clearInterval(me.t); paint(); me.t = setInterval(paint, 250);
            el.onclick = function (e) { if (e.target.closest('button')) fire(); };
        }
        function talk() {
            if (rec !== me) return;
            var ch = [];
            if (me.stream) { try { me.mr = new MediaRecorder(me.stream); me.mr.ondataavailable = function (e) { if (e.data.size) ch.push(e.data); }; me.mr.start(); } catch (e) { me.mr = null; } }
            tick('on', me.mr ? 'Yozilyapti' : 'Gapiring', o.sec, 'Tugatdim', function () {
                var end = function (b) { if (me.own && me.stream) me.stream.getTracks().forEach(function (x) { x.stop(); }); if (rec === me) rec = null; el.innerHTML = ''; done(b); };
                if (me.mr) { me.mr.onstop = function () { end(new Blob(ch, { type: me.mr.mimeType })); }; me.mr.stop(); } else end(null);
            });
        }
        var mid = function () { if (o.before) o.before(talk); else talk(); };
        var go = function () { if (rec !== me) return; o.prep ? tick('prep', 'Öylang', o.prep, 'Tayyorman', mid) : mid(); };
        if (!me.own) return go();
        el.innerHTML = '<span class="muted">Mikrofonga ruxsat bering…</span>';
        mic().then(function (s) { if (rec !== me) return s.getTracks().forEach(function (x) { x.stop(); }); me.stream = s; go(); }, function () { if (rec === me) { A().toast('Mikrofonsiz davom etamiz: faqat vaqt sanaladi'); go(); } });
    }

    /* ---------- Yordamçini yoqiş ---------- */
    function helperCard() {
        var k = mkey();
        if (ready) return '<p class="vh vh-ok" id="vh"><b>Ovoz yordamçisi yoqilgan.</b> Nutqingiz şu qurilmaning özida matnga aylantiriladi.</p>';
        return '<details class="card vh" id="vh"><summary><b>Ovoz yordamçisi</b> <span class="vh-p" role="status">' + (loading ? 'işga tuşmoqda…' : 'öçiq') + '</span></summary><p>Gapirganingizni matnga aylantirib, söz soni, tezlik, pauza, boğlovçi va köp uçraydigan xatolarni körsatadi. Ovozingiz heç qayerga yuborilmaydi.</p>' +
            (st().exam.asrOn ? '' : '<p class="muted small">Birinçi marta model yuklanadi, keyin brauzer xotirasidan oçiladi. Wi-Fi orqali yuklagan ma\'qul.</p>') +
            '<div class="btn-row"><label class="vh-sel">Model <select class="sel" data-vh="m">' + Object.keys(MODELS).map(function (x) { return '<option value="' + x + '"' + (x === k ? ' selected' : '') + '>' + MODELS[x][1] + ', ' + MODELS[x][2] + ' MB</option>'; }).join('') + '</select></label><button type="button" class="btn btn-primary" data-vh="on">Yordamçini yoqiş</button></div></details>';
    }
    function turnOn(after) {
        var box = document.getElementById('vh'), sel = box && box.querySelector('select'), k = sel ? sel.value : mkey(), p = box && box.querySelector('.vh-p'), b = box && box.querySelector('[data-vh="on"]');
        if (b) b.disabled = true; if (sel) sel.disabled = true; if (p) p.textContent = 'model tayyorlanmoqda…';
        return loadModel(k, function (n) { var q = document.querySelector('#vh .vh-p'); if (q) q.textContent = n >= 99 ? 'model işga tuşmoqda…' : 'yuklanmoqda: ' + n + '%'; }).then(function () {
            var x = document.getElementById('vh'); if (x) x.outerHTML = helperCard(); A().toast('Ovoz yordamçisi tayyor'); if (after) after(); return true;
        }, function () { var x = document.getElementById('vh'); if (x) { x.outerHTML = helperCard(); document.getElementById('vh').open = true; document.querySelector('#vh .vh-p').textContent = 'Model yuklanmadi. Internetni tekşirib, qayta urining yoki yengil modelni tanlang.'; } return false; });
    }

    function auto() { if (!ready && st().exam.asrOn) turnOn(runJobs); }      // model xotirada: özi yoqiladi

    /* ---------- Javob bloklari ---------- */
    function sents(f, text) { var k = 0; return '<div class="sents" data-f="' + f + '">' + window.EXAM_SENT(text).map(function (p) { return '<p>' + p.map(function (s) { return '<span class="sn" data-i="' + (k++) + '" tabindex="0" role="button">' + esc(s) + '</span>'; }).join(' ') + '</p>'; }).join('') + '</div>'; }
    function answer(f, text) {
        return '<details class="scr ans"><summary>Tayyor javob</summary><div class="ans-bar"><button type="button" class="btn btn-sm btn-primary" data-ovp="' + f + '">Tinglaş</button><button type="button" class="btn btn-sm" data-ovp="' + f + '" data-rate="0.8">Sekin</button><button type="button" class="btn btn-sm" data-sh="' + f + '">Gapma-gap takrorlaş</button><span class="muted small">Gap ustiga bossangiz, faqat şu gap öqiladi.</span></div>' + sents(f, text) + '<div class="shb"></div></details>';
    }
    function flat(id) {              // "3-a10" -> matn, vaqt, savol
        var m = id.match(/^(\d+)-a(\d)(\d?)$/), v = window.EXAM_SPEAK[+m[1]];
        return m[2] === '1' ? v.p1[+m[3]][1] : m[2] === '2' ? v.p12.q[+m[3]][1] : m[2] === '3' ? v.p2.a : v.p3.a;
    }
    function showAnswer(el, blob, id, sec) {
        var i = +id.split('-')[0]; el.innerHTML = '';
        if (!blob) { el.innerHTML = '<p class="muted">Vaqt tugadi. Mikrofon yoqilmagani uçun yozuv yöq.</p>'; return Promise.resolve(null); }
        var url = URL.createObjectURL(blob); urls.push(url);
        el.innerHTML = '<audio controls src="' + url + '"></audio><div class="an"></div>';
        var an = el.querySelector('.an');
        if (!ready) { an.innerHTML = '<p class="muted small">Matn va tahlil uçun <a href="#vh" data-vh="go">ovoz yordamçisini yoqing</a>.</p>'; an._job = function () { return job(); }; return Promise.resolve(null); }
        return job();
        function job() {
            an.innerHTML = '<p class="muted" role="status">Nutqingiz matnga aylantirilyapti…</p>';
            var v; return toPcm(blob).then(function (p) { v = vad(p); return v.talk ? hear(p) : ''; }).then(function (t) {
                var r = analyse(t, v, sec, window.EXAM_SPEAK[i].v); an.innerHTML = (t ? '<p class="heard"><b>Eşitilgani:</b> ' + esc(t) + '</p>' : '') + report(r); return r;
            }).catch(function () { an.innerHTML = '<p class="muted">Tahlil qilib bölmadi. Yozuvni özingiz tinglab köring.</p>'; return null; });
        }
    }
    var urls = [];
    function runJobs() { var L = [].slice.call(document.querySelectorAll('.an')).filter(function (x) { return x._job; }); return L.reduce(function (p, x) { return p.then(function () { var j = x._job; x._job = null; return document.contains(x) ? j() : null; }); }, Promise.resolve()); }

    /* ---------- Variant sahifasi ---------- */
    function pics(v) { return '<div class="pics"><p><b>1-rasm</b>' + esc(v.p12.a) + '</p><p><b>2-rasm</b>' + esc(v.p12.b) + '</p></div>'; }
    function sides(v) { var u = function (n, l) { return '<div><b>' + n + '</b><ul>' + l.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }; return '<div class="pics">' + u('For', v.p3.f) + u('Against', v.p3.g) + '</div>'; }
    var keep = { n: -1, k: '1' };          // özgargan tab şu variant uçun eslab qolinadi
    function viewSpeak(n) {
        n = +n; if (keep.n !== n) keep = { n: n, k: '1' }; var v = window.EXAM_SPEAK[n], F = window.EXAM_TASKS.frames.speaking; if (!v) return A().notFound();
        var item = function (q, id, sec, prep, text) { return '<div class="sq">' + q + '<div class="sr"><button type="button" class="btn btn-sm" data-rec="' + id + '" data-sec="' + sec + '" data-prep="' + (prep || 0) + '">Javob beriş, ' + (sec >= 60 ? sec / 60 + ' daqiqa' : sec + ' soniya') + '</button><span class="so"></span></div><div class="res"></div>' + answer(id, text) + '</div>'; };
        var q = function (t, f) { return '<p>' + esc(t) + (f ? ' ' + ovBtn(f, t) : '') + '</p>'; };
        var sf = function (k) { return '<details class="scr"><summary>Tayyor struktura</summary>' + H.frameHtml(F[k]) + '</details>'; };
        var nx = (n + 1) % window.EXAM_SPEAK.length;
        A().app.innerHTML = H.head('', 'Gapiriş: ' + esc(v.t), 'Avval özingiz javob bering, keyin tayyor javobni tinglang va gapma-gap takrorlang.') +
            '<div class="btn-row vtop"><a class="btn btn-primary" href="#/imtihon/gapirish/' + n + '/suhbat">Imtihondagidek topşiriş</a><span class="muted small">Imtihon oluvçi savol beradi, vaqt özi sanaladi, 15 daqiqa</span></div>' + helperCard() +
            H.tabs([
                ['1', '1.1', 'özingiz', '<h2>1.1. Özingiz haqingizda</h2><p class="muted small">Tayyorlaniş yöq. Uç-tört gap: javob, sabab, misol.</p>' + sf(0) + v.p1.map(function (x, j) { return item(q(x[0], n + '-q1' + j), n + '-a1' + j, 30, 0, x[1]); }).join('') + '<div class="btn-row xnav"><button type="button" class="btn" data-go="2">Keyingisi: 1.2. Ikki rasm</button></div>'],
                ['2', '1.2', 'rasmlar', '<h2>1.2. Ikki rasm</h2><p class="muted small">Imtihonda rasmlar beriladi. Bu yerda ularni tasavvur qiling.</p>' + sf(1) + pics(v) + v.p12.q.map(function (x, j) { return item(q(x[0], n + '-q2' + j), n + '-a2' + j, 30, 0, x[1]); }).join('') + '<div class="btn-row xnav"><button type="button" class="btn" data-go="3">Keyingisi: 2. Uzun javob</button></div>'],
                ['3', '2', 'hikoya', '<h2>2. Uzun javob</h2><p class="muted small">Uçala savolga bitta nutqda javob bering.</p>' + sf(2) + item(v.p2.q.map(function (x, j) { return q(x, j ? '' : n + '-q3'); }).join(''), n + '-a3', 120, 60, v.p2.a) + '<div class="btn-row xnav"><button type="button" class="btn" data-go="4">Keyingisi: 3. Tarafdor va qarşi</button></div>'],
                ['4', '3', 'bahs', '<h2>3. Tarafdor va qarşi</h2>' + sf(3) + item('<p><b>' + esc(v.p3.t) + '</b> ' + ovBtn(n + '-q4', v.p3.t) + '</p>' + sides(v), n + '-a4', 120, 60, v.p3.a) + '<div class="btn-row xnav"><button type="button" class="btn" data-go="5">Keyingisi: Mavzu iboralari</button></div>'],
                ['5', 'Sözlar', 'va yakun', '<h2>Mavzu iboralari</h2><dl class="voc">' + v.v.map(function (x) { return '<div><dt><span class="say">' + esc(x[0]) + '</span></dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl><details class="scr"><summary>Umumiy tayyor iboralar</summary>' + H.phraseHtml() + '</details><div class="btn-row"><button type="button" class="btn btn-primary" id="sdone">Tugatdim</button><a class="btn" href="#/imtihon/gapirish/' + nx + '">Keyingi variant</a></div>']
            ], keep.n === n ? keep.k : '1', 'Speaking qismlari');
        document.getElementById('sdone').onclick = function () { save(n); location.hash = '#/imtihon'; };
        auto();
        return 'Gapiriş';
    }
    function save(n) { st().exam.speak[n] = { at: Date.now() }; A().logActivity(15); A().toast('Saqlandi'); }

    /* ---------- Gapma-gap takrorlaş ---------- */
    var sh = 0;
    function shadow(f, box) {
        var me = ++sh, L = [].concat.apply([], window.EXAM_SENT(flat(f))), i = 0, sum = [], stream = null;
        if (!ready) { A().toast('Avval ovoz yordamçisini yoqing'); toHelper(); return; }
        box.innerHTML = '<p class="muted">Mikrofonga ruxsat bering…</p>';
        mic().then(function (s) { if (me !== sh || !document.contains(box)) return s.getTracks().forEach(function (x) { x.stop(); }); stream = s; streams.push(s); step(); }, function () { box.innerHTML = '<p class="muted">Bu maşq uçun mikrofon kerak. Brauzer sozlamasidan ruxsat bering.</p>'; });
        function dead() { return me !== sh || !document.contains(box); }
        function step() {
            if (dead()) return off(stream);
            box.innerHTML = '<div class="shc"><p class="muted small">' + (i + 1) + ' / ' + L.length + '</p><p class="shs">' + esc(L[i]) + '</p><div class="so"></div><div class="btn-row"><button type="button" class="btn btn-sm" data-s="again">Qayta</button><button type="button" class="btn btn-sm btn-primary" data-s="next">' + (i + 1 < L.length ? 'Keyingi gap' : 'Yakunlaş') + '</button></div></div>';
            box.onclick = function (e) { var b = e.target.closest('[data-s]'); if (!b) return; cancelRec(); stop(); if (b.dataset.s === 'next') i++; i < L.length ? step() : finish(); };
            var so = box.querySelector('.so'); so.innerHTML = '<span class="muted">Tinglang…</span>';
            var V = window.OVOZ[f], dur = V[i + 2] - V[i + 1], at = i;
            play(f, { i: i, end: function (ok) {
                if (!ok || dead() || at !== i) return;
                record(so, { sec: Math.ceil(dur * 1.5 + 2), stream: stream }, function (b) {
                    if (!b || dead() || at !== i) return; so.innerHTML = '<span class="muted" role="status">Tekşirilyapti…</span>';
                    toPcm(b).then(function (p) { return vad(p).talk ? hear(p) : ''; }).then(function (t) {
                        if (dead() || at !== i || !document.contains(so)) return;
                        var hit = match(L[at], t), k = 0, ok = hit.filter(Boolean).length, pc = Math.round(ok / hit.length * 100); sum[at] = pc;
                        box.querySelector('.shs').innerHTML = esc(L[at]).replace(/&[a-z#0-9]+;|[A-Za-z0-9]+(?:['’][A-Za-z]+)?/g, function (w) { return w[0] === '&' ? w : '<span class="' + (hit[k++] ? 'w-ok' : 'w-no') + '">' + w + '</span>'; });
                        so.innerHTML = '<b>' + pc + '%</b> <span class="muted">' + (!t ? 'Ovoz eşitilmadi. Qayta urining.' : pc >= 85 ? 'Aniq aytdingiz.' : pc >= 60 ? 'Yaxşi. Belgilangan sözlarni tinglab, qayta ayting.' : 'Sekinroq qayta urinib köring.') + '</span>';
                    }).catch(function () { if (document.contains(so)) so.innerHTML = '<span class="muted">Tekşirib bölmadi, qayta urining.</span>'; });
                });
            } });
        }
        function finish() { off(stream); var d = sum.filter(function (x) { return x != null; }); box.onclick = null; box.innerHTML = '<p><b>' + (d.length ? 'Örtaça ' + Math.round(d.reduce(function (a, b) { return a + b; }, 0) / d.length) + '%' : 'Tugadi') + '</b>. Endi matnga qaramay, öz sözingiz bilan aytib köring.</p>'; }
    }
    var streams = [];
    function off(s) { if (s) s.getTracks().forEach(function (x) { x.stop(); }); }
    function toHelper() { var x = document.getElementById('vh'); if (x) { x.open = true; x.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }

    /* ---------- Imtihon oluvçi bilan suhbat ---------- */
    var talkId = 0;
    function viewTalk(n) {
        n = +n; var v = window.EXAM_SPEAK[n]; if (!v) return A().notFound();
        var S = [], add = function (part, say, id, sec, prep, html, title) { S.push({ part: part, say: say, id: id, sec: sec, prep: prep, html: html, q: title }); };
        v.p1.forEach(function (x, j) { add('1.1', (j ? [] : ['s-start']).concat(n + '-q1' + j), n + '-a1' + j, 30, 0, '<p class="tq">' + esc(x[0]) + '</p>', x[0]); });
        v.p12.q.forEach(function (x, j) { add('1.2', (j ? [] : ['s-pics']).concat(n + '-q2' + j), n + '-a2' + j, 30, 0, pics(v) + '<p class="tq">' + esc(x[0]) + '</p>', x[0]); });
        add('2', ['s-two', n + '-q3'], n + '-a3', 120, 60, v.p2.q.map(function (x) { return '<p class="tq">' + esc(x) + '</p>'; }).join(''), v.p2.q[0]);
        add('3', ['s-three', n + '-q4'], n + '-a4', 120, 60, '<p class="tq">' + esc(v.p3.t) + '</p>' + sides(v), v.p3.t);
        var app = A().app, out = [], stream = null, me = ++talkId, dead = function () { return me !== talkId; };
        app.innerHTML = H.head('', 'Suhbat: ' + esc(v.t), 'Imtihon oluvçi savollarni ovoz bilan beradi. Signaldan keyin emas, savol tugaşi bilan gapiring.') + helperCard() +
            '<section class="card"><p>Sakkizta savol, taxminan 15 daqiqa. Tayyor javoblar va tahlil oxirida oçiladi. Quloqçin taqsangiz, yozuv toza çiqadi.</p><button type="button" class="btn btn-primary" id="tgo">Boşlaş</button></section>';
        document.getElementById('tgo').onclick = function () {
            this.disabled = true;
            mic().then(function (s) { if (dead()) return off(s); stream = s; streams.push(s); step(0); }, function () { if (dead()) return; A().toast('Mikrofonsiz davom etamiz: yozuv va tahlil bölmaydi'); step(0); });
        };
        var turn = 0;           // ötkazib yuborilsa, navbatdagi gap ham öqilmaydi
        function sayAll(L, cb, my) { my = my || ++turn; if (dead() || my !== turn) return; if (!L.length) return cb(); play(L[0], { end: function () { sayAll(L.slice(1), cb, my); } }); }
        function step(i) {
            if (dead()) return;
            if (i >= S.length) { off(stream); app.innerHTML = '<div class="card"><p>Suhbat tugadi.</p></div>'; return sayAll(['s-end'], result); }
            var s = S[i];
            app.innerHTML = '<div class="xbar"><b>Speaking, ' + s.part + '-qism</b><span>' + (i + 1) + ' / ' + S.length + '</span></div><section class="card talk"><div class="tq-box">' + s.html + '</div><div class="so"></div></section><div class="btn-row"><button type="button" class="btn btn-sm" id="tstop">Töxtatiş</button></div>';
            document.getElementById('tstop').onclick = function () { if (confirm('Suhbatni töxtatamizmi?')) location.hash = '#/imtihon/gapirish/' + n; };
            var so = app.querySelector('.so'); so.innerHTML = '<span class="muted">Imtihon oluvçi gapiryapti…</span><button type="button" class="btn btn-sm" id="tskip">Ötkazib yuboriş</button>';
            var gone = false, go = function () { if (gone || dead()) return; gone = true; record(so, { sec: s.sec, prep: s.prep, stream: stream, nomic: !stream, before: s.prep ? function (cb) { so.innerHTML = '<span class="muted">Boşlang…</span>'; play('s-go', { end: function () { if (!dead()) cb(); } }); } : null }, function (b) { out[i] = b; step(i + 1); }); };
            document.getElementById('tskip').onclick = function () { if (!gone) { turn++; stop(); setTimeout(go, 0); } };   // bosiş «Tugatdim»ga ham yetib bormasin
            sayAll(s.say, go);
        }
        function result() {
            save(n);
            app.innerHTML = H.head('', 'Suhbat natijasi: ' + esc(v.t), 'Har bir javobingizni tinglang, tahlilni öqing va tayyor javob bilan soliştiring.') + helperCard() + S.map(function (s, i) { return '<section class="card"><h2>' + s.part + '. ' + esc(s.q) + '</h2><div class="res" data-r="' + i + '"></div>' + answer(s.id, flat(s.id)) + '</section>'; }).join('') +
                '<p class="muted small">Bu ball emas: tahlil faqat sanab böladigan narsalarni köradi. Talaffuz va grammatikani töliq baholaş uçun yozuvni öqituvçiga eşittiring.</p><div class="btn-row"><a class="btn btn-primary" href="#/imtihon/gapirish/' + ((n + 1) % window.EXAM_SPEAK.length) + '/suhbat">Keyingi variant</a><a class="btn" href="#/imtihon">Imtihon bölimi</a></div>';
            window.scrollTo(0, 0);
            var R = app.querySelectorAll('.res');
            S.reduce(function (p, s, i) { return p.then(function () { return dead() ? null : showAnswer(R[i], out[i], s.id, s.sec); }); }, Promise.resolve());
        }
        auto();
        return 'Suhbat';
    }

    /* ---------- Bosişlar ---------- */
    document.addEventListener('click', function (e) {
        var b, t = e.target;
        if ((b = t.closest('[data-ov]'))) { if (b.classList.contains('speaking')) return stop(); cancelRec(); play(b.dataset.ov, { end: function () { b.classList.remove('speaking'); } }); b.classList.add('speaking'); }
        else if ((b = t.closest('[data-ovp]'))) {
            if (b.classList.contains('playing')) return stop();
            cancelRec(); sh++; var S = b.closest('.ans').querySelector('.sents'), lab = b.textContent, on = null;
            play(b.dataset.ovp, { rate: +b.dataset.rate || 1, tick: function (k) { var x = S.querySelector('[data-i="' + k + '"]'); if (x !== on) { if (on) on.classList.remove('on'); on = x; if (x) x.classList.add('on'); } }, end: function () { if (on) on.classList.remove('on'); b.classList.remove('playing'); b.textContent = lab; } });
            b.classList.add('playing'); b.textContent = 'Töxtatiş';
        }
        else if ((b = t.closest('.sn'))) { cancelRec(); play(b.closest('.sents').dataset.f, { i: +b.dataset.i, end: function () { b.classList.remove('on'); } }); b.classList.add('on'); }
        else if ((b = t.closest('[data-sh]'))) { cancelRec(); stop(); shadow(b.dataset.sh, b.closest('.ans').querySelector('.shb')); }
        else if ((b = t.closest('[data-rec]'))) {
            H.stopAudio(); stop(); sh++; var it = b.closest('.sq'), res = it.querySelector('.res'); res.innerHTML = '';
            record(it.querySelector('.so'), { sec: +b.dataset.sec, prep: +b.dataset.prep }, function (blob) { showAnswer(res, blob, b.dataset.rec, +b.dataset.sec); });
        }
        else if ((b = t.closest('[data-go]'))) { H.pickTab(document.getElementById('xt-' + b.dataset.go), true); document.querySelector('.xtabs').scrollIntoView({ block: 'start' }); }
        else if ((b = t.closest('[data-vh]'))) { if (b.dataset.vh === 'on') turnOn(runJobs); else if (b.dataset.vh === 'go') { e.preventDefault(); toHelper(); } }
    });
    document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('sn')) { e.preventDefault(); e.target.click(); } });

    window.OVZ = {
        speak: viewSpeak, talk: viewTalk, stop: stop,
        tab: function (k) { keep.k = k; sh++; stop(); cancelRec(); streams.forEach(off); streams = []; document.querySelectorAll('.shb').forEach(function (x) { x.onclick = null; x.innerHTML = ''; }); },   // yaşirin qismda yozuv davom etmasin
        clean: function () { talkId++; sh++; stop(); cancelRec(); streams.forEach(off); streams = []; urls.forEach(function (u) { URL.revokeObjectURL(u); }); urls = []; },
        _t: { analyse: analyse, match: match, vad: vad, toPcm: toPcm, hear: hear, load: loadModel }
    };
})();
