/* =====================================================================
   CEFR IMTIHONIGA TAYYORGARLIK — maqsad, kunlik reja, daraja testi,
   Listening / Reading maşqlari, sinov imtihoni, Writing, Speaking.
   app.js dagi APP orqali işlaydi. Katta ma'lumotlar kerak bölganda yuklanadi.
   ===================================================================== */
(function () {
    'use strict';
    var A = function () { return window.APP; };
    var DAY = 86400000;
    var WIN = { from: '2027-02-06', to: '2027-02-19', reg: '2027-01-09' };   // 2027-yil fevral mavsumi
    var NEED = 51;
    var PARTS = {
        L1: ['Qisqa savol va javob', 8, 'Gapni eşitib, unga mos javobni tanlang.'],
        L2: ['Eslatmani töldiriş', 6, 'Nutqni eşitib, böş joyga bitta söz yoki raqam yozing.'],
        L3: ['Törtta sözlovçi', 4, 'Har bir sözlovçiga mos gapni tanlang. Ikkita gap ortiqça.'],
        L4: ['Moslaştiriş', 5, 'Nutqqa qarab moslaştiring. Uçta variant ortiqça.'],
        L5: ['Uçta suhbat', 6, 'Har bir suhbat böyiça ikkita savolga javob bering.'],
        L6: ["Ma'ruza", 6, "Ma'ruzani eşitib, böş joyga bitta söz yoki raqam yozing."],
        R1: ['Matnni töldiriş', 6, 'Har bir böş joyga bitta söz yozing.'],
        R2: ["E'lonlar", 8, "Har bir e'longa mos gapni tanlang. Ikkita gap ortiqça."],
        R3: ['Sarlavhalar', 6, 'Har bir paragrafga sarlavha tanlang. Ikkita sarlavha ortiqça.'],
        R4: ['Katta maqola', 9, "Savollarga javob bering, keyin gaplar matnga mosligini belgilang."],
        R5: ['Batafsil öqiş', 6, 'Matndan bitta söz yozing, keyin ikkita savolga javob bering.']
    };
    var KEYS = Object.keys(PARTS);
    var loaded = {}, timer = 0, player = null;

    /* ---------- Yordamçilar ---------- */
    function esc(s) { return A().esc(s); }
    function st() { return A().S(); }
    function need(files, cb) {
        var v = (document.querySelector('script[src*="js/imtihon.js"]').src.match(/\?v=\w+/) || [''])[0];
        var left = files.filter(function (f) { return !loaded[f]; });
        if (!left.length) return cb();
        A().app.innerHTML = '<div class="card empty">Yuklanmoqda…</div>';
        var n = left.length, from = location.hash;
        left.forEach(function (f) {
            var s = document.createElement('script');
            s.src = 'js/' + f + '.js' + v;
            s.onload = function () { loaded[f] = 1; if (--n === 0 && location.hash === from) cb(); };
            s.onerror = function () { s.remove(); A().app.innerHTML = '<div class="card empty">Yuklab bölmadi. Internetni tekşirib, sahifani yangilang.</div>'; };
            document.head.appendChild(s);
        });
    }
    function mix(arr, seed) {           // har safar bir xil aralaşma
        var h = function (t) { var x = 7; for (var i = 0; i < t.length; i++) x = (x * 31 + t.charCodeAt(i)) >>> 0; return (x * 2654435761) >>> 0; };
        return arr.slice().sort(function (a, b) { return h(seed + a) - h(seed + b); });
    }
    function fmt(sec) { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); }
    function dateOf(k) { var p = k.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
    var OY = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
    function human(k) { var d = dateOf(k); return d.getDate() + '-' + OY[d.getMonth()]; }
    function today() { return A().dayKey(); }
    function examDay() { return st().goal.date || WIN.from; }
    function daysLeft() { return Math.round((dateOf(examDay()) - dateOf(today())) / DAY); }
    function isToday(at) { return !!at && A().dayKey(new Date(at)) === today(); }
    function words(t) { return (String(t).match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g) || []).length; }
    function clean() { clearInterval(timer); timer = 0; stopAudio(); if (rec) rec.cancel(); }

    /* ---------- Kunlik reja ---------- */
    var ORDER = ['A1', 'A2', 'B1', 'B2'];
    function planLessons() {
        var from = ORDER.indexOf(st().diag.start || 'A1');
        return A().LESSONS.filter(function (l) { return ORDER.indexOf(l.lv) >= from; });
    }
    function phase(left) { return left > 26 ? 0 : left > 12 ? 1 : 2; }
    var PHASES = [['Poydevor', 'grammatika va luğat'], ['Imtihon qismlari', 'har kuni bitta qism'], ['Sinov', 'töliq imtihon va xatolar']];
    function nextPart() {
        var P = st().exam.parts, best = null;
        KEYS.forEach(function (k) {
            var r = P['1-' + k], v = r ? r.best / PARTS[k][1] + 1 : 0;
            if (r && isToday(r.at)) return;
            if (!best || v < best.v) best = { k: k, v: v };
        });
        return best ? best.k : 'L1';
    }
    function todayTasks() {
        var s = st(), left = daysLeft(), T = [];
        if (left <= 0) return T;
        var ph = phase(left), wd = new Date().getDay();
        if (!s.diag.start) T.push({ t: 'Daraja testi', d: '24 savol, 10 daqiqa. Reja natijaga qarab moslaşadi.', h: '#/daraja-testi', ok: false });
        // Grammatika: qolgan darslar qolgan kunlarga taqsimlanadi
        var L = planLessons(), rec_ = function (l) { return s.lessons[l.id] || {}; };
        var doneNow = L.filter(function (l) { return rec_(l).done && isToday(rec_(l).at); }).length;
        var open = L.filter(function (l) { return !rec_(l).done; });
        if (open.length + doneNow && left > 1) {
            var days = Math.max(1, ph === 0 ? left - 26 : left - 7), n = Math.min(4, Math.ceil((open.length + doneNow) / days));
            var nx = open[0];
            T.push({ t: 'Grammatika: ' + n + ' ta dars', d: nx ? 'Navbatdagi: ' + nx.lv + ', ' + nx.t : 'Hammasi tugadi', h: nx ? '#/dars/' + nx.id : '#/darslar', ok: doneNow >= n || !nx, c: doneNow + '/' + n });
        }
        var due = A().dueCount(), fresh = A().newLeftToday();
        T.push({ t: 'Sözlar', d: due + ' ta takrorlaş, ' + fresh + ' ta yangi', h: '#/kartalar', ok: !due && !fresh });
        var E = s.exam, mock = ph === 2 && left > 1 ? (!E.mocks[2] ? 2 : left <= 6 && !E.mocks[3] ? 3 : 0) : 0;
        var mockNow = [2, 3].some(function (k) { return E.mocks[k] && isToday(E.mocks[k].at); });
        if (mock || mockNow) T.push({ t: 'Sinov imtihoni', d: 'Listening va Reading, 1 soat 45 daqiqa', h: '#/imtihon/sinov/' + (mock || 2), ok: mockNow });
        else if (left > 1 && (ph > 0 || new Date().getDate() % 2 === 0)) {
            var did = KEYS.filter(function (k) { return E.parts['1-' + k] && isToday(E.parts['1-' + k].at); }), k = did[0] || nextPart();
            T.push({ t: (k[0] === 'L' ? 'Listening' : 'Reading') + ', ' + k[1] + '-qism', d: PARTS[k][0], h: '#/imtihon/qism/' + k, ok: !!did.length });
        }
        var writeDay = left > 1 && (ph === 1 ? wd === 1 || wd === 3 || wd === 5 : ph === 2 ? wd === 4 : wd === 0);
        if (writeDay) {
            var w = 0; while (w < 7 && E.write[w] && !isToday(E.write[w].at)) w++;
            T.push({ t: 'Yozma iş', d: '2 ta xat va maqola, 60 daqiqa', h: '#/imtihon/yozma/' + w, ok: Object.keys(E.write).some(function (i) { return isToday(E.write[i].at); }) });
        }
        if (!writeDay && (ph > 0 || wd === 2 || wd === 4 || wd === 6)) {
            var sp = Object.keys(E.speak).length % 8;
            T.push({ t: 'Gapiriş', d: 'Tört qism, 10 daqiqa', h: '#/imtihon/gapirish/' + sp, ok: Object.keys(E.speak).some(function (i) { return isToday(E.speak[i].at); }) });
        }
        return T;
    }
    function panel() {
        var left = daysLeft(), s = st();
        if (left <= 0) {
            var over = today() > WIN.to;
            return '<section class="goal over"><div class="goal-main"><h2>' + (over ? 'Imtihon mavsumi tugadi' : 'Imtihon kunlari boşlandi') + '</h2><p>' + (over ? 'Natijani kiritib, yangi maqsad sanasini belgilang.' : 'Omad! Bugun yangi mavzu boşlamang, yaxşi dam oling.') + ' <a href="#/imtihon">Imtihon bölimi</a></p></div></section>';
        }
        var ph = phase(left), T = todayTasks(), done = T.filter(function (t) { return t.ok; }).length;
        var h = '<section class="goal" aria-label="Maqsad"><div class="goal-side"><p class="goal-num"><b>' + left + '</b><span>kun qoldi</span></p>' +
            '<p class="goal-aim"><strong>CEFR B2</strong> uçun ' + NEED + ' ball<br><span class="muted">' + (s.goal.date ? human(s.goal.date) : '6–19-fevral') + '</span></p></div><div class="goal-main">' +
            '<ol class="goal-ph">' + PHASES.map(function (p, i) { return '<li class="' + (i === ph ? 'now' : i < ph ? 'was' : '') + '"' + (i === ph ? ' aria-current="step"' : '') + '><b>' + p[0] + '</b><span>' + p[1] + '</span></li>'; }).join('') + '</ol>';
        if (!s.exam.reg && today() <= WIN.reg) {
            var rl = Math.round((dateOf(WIN.reg) - dateOf(today())) / DAY);
            h += '<div class="goal-reg"><span>Imtihonga röyxatdan ötiş <b>' + human(WIN.reg) + 'gaça</b>' + (rl ? ' (' + rl + ' kun)' : ' (bugun oxirgi kun)') + ', <a href="https://my.gov.uz" target="_blank" rel="noopener">my.gov.uz</a> orqali.</span><button type="button" class="btn btn-sm" data-imt="reg">Ötib böldim</button></div>';
        }
        h += '<h2>Bugungi reja <span class="muted">' + done + '/' + T.length + '</span></h2><ul class="goal-list">' + T.map(function (t) {
            return '<li class="' + (t.ok ? 'ok' : '') + '"><a href="' + t.h + '"><i aria-hidden="true">' + (t.ok ? '✓' : '') + '</i><span><b>' + esc(t.t) + '</b><small>' + esc(t.d) + '</small></span>' + (t.ok ? '<em>bajarildi</em>' : t.c ? '<em>' + t.c + '</em>' : '') + '</a></li>';
        }).join('') + '</ul></div></section>';
        return h;
    }

    /* ---------- Ovoz: gapma-gap öqiydi, suhbatda ikki xil ovoz ---------- */
    function stopAudio() { if (player) { player.dead = true; player = null; } try { speechSynthesis.cancel(); } catch (e) { } }
    function voicePair() {
        var v = A().voices().filter(function (x) { return /^en/i.test(x.lang); });
        var W = /female|zira|jenny|aria|samantha|susan|hazel|sonia|libby|michelle|ana\b/i, M = /\bmale|david|mark|guy|george|ryan|daniel|james|alex|christopher|eric/i;
        var nice = function (l) { return l.filter(function (x) { return /natural|online|google/i.test(x.name); })[0] || l[0]; };
        var w = nice(v.filter(function (x) { return W.test(x.name); })) || A().pickVoice(), m = nice(v.filter(function (x) { return M.test(x.name) && !W.test(x.name); }));
        return { W: w, M: m || w, low: !m || m === w };
    }
    function speak(text, onEnd) {
        stopAudio();
        if (!window.speechSynthesis) { A().toast('Bu brauzer ovozli öqişni qöllamaydi'); return null; }
        var P = voicePair(), q = [];
        text.split('\n').forEach(function (line) {
            var m = line.match(/^([MW]): (.*)$/), who = m ? m[1] : '';
            ((m ? m[2] : line).match(/[^.!?]+[.!?]+["”]?|[^.!?]+$/g) || []).forEach(function (s) { if (s.trim()) q.push([who, s.trim()]); });
        });
        var me = player = { dead: false }, i = 0;
        (function next() {
            if (me.dead) return;
            if (i >= q.length) { player = null; return onEnd && onEnd(true); }
            var u = new SpeechSynthesisUtterance(q[i][1]), w = q[i][0];
            var v = w ? P[w] : A().pickVoice();
            if (v) u.voice = v; u.lang = v ? v.lang : 'en-US'; u.rate = 0.95; u.pitch = w === 'M' && P.low ? 0.7 : 1;
            var t0 = Date.now(), began = false; u.onstart = function () { began = true; };
            u.onend = function () {
                if (!began && Date.now() - t0 < 60) { if (!me.dead) { me.dead = true; player = null; onEnd && onEnd(false); } return; }   // brauzerda ovoz yöq
                i++; setTimeout(next, w && q[i] && q[i][0] !== w ? 350 : 90); };
            u.onerror = function () { if (!me.dead) { me.dead = true; player = null; onEnd && onEnd(false); } };
            speechSynthesis.speak(u);
        })();
        return me;
    }
    function audioBox(id, text, label) {
        return '<div class="aud" data-aud="' + id + '" data-text="' + esc(text) + '"><button type="button" class="btn btn-sm btn-primary" data-imt="play">Tinglaş' + (label ? ': ' + label : '') + '</button><span class="muted small" data-n></span></div>';
    }

    /* ---------- Savollarni çiziş ---------- */
    // Har bir savol: {id, right: [qabul qilinadigan javoblar], kind}
    function buildPart(set, k) {
        var d = EXAM_SETS[set][k], Q = [], base = set + '-' + k + '-', h = '';
        function radio(q, right, all, aud) {
            var id = base + Q.length; Q.push({ id: id, right: [right] });
            return '<fieldset class="xq" data-q="' + id + '"><legend>' + (aud ? '' : '<b>' + Q.length + '.</b> ' + esc(q)) + (aud ? '<b>' + Q.length + '.</b>' : '') + '</legend>' + (aud ? audioBox(id, q) : '') +
                all.map(function (o) { return '<label class="xo"><input type="radio" name="' + id + '" value="' + esc(o) + '"><span>' + esc(o) + '</span></label>'; }).join('') + '</fieldset>';
        }
        function gap(q, ans) {
            var id = base + Q.length; Q.push({ id: id, right: ans.split('|'), text: 1 });
            var p = q.split('___');
            return '<p class="xq gap" data-q="' + id + '"><b>' + Q.length + '.</b> ' + esc(p[0]) + '<input type="text" name="' + id + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + Q.length + '-javob">' + esc(p[1] || '') + '</p>';
        }
        function match(label, right, opts) {
            var id = base + Q.length; Q.push({ id: id, right: [right] });
            return '<div class="xq mat" data-q="' + id + '"><label><b>' + Q.length + '.</b> ' + label + '<select name="' + id + '"><option value="">Tanlang…</option>' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></label></div>';
        }
        function mc(q, seed) { var o = q[1].split('|'); return radio(q[0], o[0], mix(o, seed || q[0])); }
        var title = d.title ? '<h3>' + esc(d.title) + '</h3>' : '';
        if (k === 'L1') h = d.map(function (q) { var o = q[1].split('|'); return radio(q[0], o[0], mix(o, q[0]), true); }).join('');
        else if (k === 'L2' || k === 'L6') h = title + audioBox(k, d.audio) + '<div class="notes">' + d.q.map(function (q) { return gap(q[0], q[1]); }).join('') + '</div>';
        else if (k === 'L3') {
            var o3 = mix(d.ans.concat(d.extra), 'x' + set);
            h = title + d.speakers.map(function (t, i) { return audioBox(k + i, t, (i + 1) + '-sözlovçi') + match('Speaker ' + (i + 1), d.ans[i], o3); }).join('');
        } else if (k === 'L4') {
            var o4 = mix(d.items.map(function (x) { return x[1]; }).concat(d.extra), 'x' + set);
            h = title + audioBox(k, d.audio) + d.items.map(function (x) { return match(esc(x[0]), x[1], o4); }).join('');
        } else if (k === 'L5') h = d.map(function (c, i) { return audioBox(k + i, c.audio, (i + 1) + '-suhbat') + c.q.map(function (q) { return mc(q); }).join(''); }).join('');
        else if (k === 'R1') {
            h = title + '<div class="xtext inline">' + d.text.split('\n\n').map(function (p) {
                return '<p>' + esc(p).replace(/\((\d)\)___/g, function (_, n) {
                    var id = base + (n - 1); Q.push({ id: id, right: d.q[n - 1].split('|'), text: 1 });
                    return '<span class="xq in" data-q="' + id + '"><b>' + n + '</b><input type="text" name="' + id + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + n + '-javob"></span>';
                }) + '</p>';
            }).join('') + '</div>';
        } else if (k === 'R2') {
            var o2 = mix(d.items.map(function (x) { return x[1]; }).concat(d.extra), 'x' + set);
            h = title + d.items.map(function (x) { return '<div class="xad"><p>' + esc(x[0]) + '</p>' + match('', x[1], o2) + '</div>'; }).join('');
        } else if (k === 'R3') {
            var oh = mix(d.paras.map(function (x) { return x[1]; }).concat(d.extra), 'x' + set);
            h = title + d.paras.map(function (x) { return '<div class="xad">' + match('', x[1], oh) + '<p>' + esc(x[0]) + '</p></div>'; }).join('');
        } else {
            h = title + '<div class="xsplit"><div class="xtext">' + d.text.split('\n\n').map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div><div>';
            if (k === 'R5') h += d.gap.map(function (q) { return gap(q[0], q[1]); }).join('');
            h += d.mc.map(function (q) { return mc(q); }).join('');
            if (k === 'R4') h += '<p class="muted small">True: matnda bor. False: matnga zid. Not given: matnda aytilmagan.</p>' + d.tf.map(function (q) { return radio(q[0], { T: 'True', F: 'False', NG: 'Not given' }[q[1]], ['True', 'False', 'Not given']); }).join('');
            h += '</div></div>';
        }
        return { html: h, Q: Q, k: k };
    }
    function valueOf(root, id) {
        var el = root.querySelector('[name="' + id + '"]:checked') || root.querySelector('select[name="' + id + '"], input[type=text][name="' + id + '"]');
        return el ? el.value : '';
    }
    function right(q, v) {
        var n = function (x) { return String(x).toLowerCase().replace(/[.,!?£$%'’]/g, '').replace(/é/g, 'e').trim(); };
        return !!v && q.right.some(function (r) { return n(r) === n(v); });
    }
    function mark(root, Q) {
        var ok = 0;
        Q.forEach(function (q) {
            var v = valueOf(root, q.id), box = root.querySelector('[data-q="' + q.id + '"]'), good = right(q, v);
            if (good) ok++;
            box.classList.add(good ? 'good' : 'bad');
            box.querySelectorAll('input,select').forEach(function (i) { i.disabled = true; if (i.type === 'radio' && right(q, i.value)) i.closest('label').classList.add('isright'); });
            if (!good && !box.querySelector('[type=radio]')) box.insertAdjacentHTML('beforeend', '<span class="ans">' + esc(q.right.join(' / ')) + '</span>');
        });
        root.querySelectorAll('.aud').forEach(function (a) { a.insertAdjacentHTML('afterend', '<details class="scr"><summary>Matnini öqiş</summary>' + a.dataset.text.split('\n').map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</details>'); });
        return ok;
    }

    /* ---------- Sahifalar ---------- */
    function head(eyebrow, h1, p) { return '<div class="page-head"><a href="#/imtihon" class="small">Imtihon bölimi</a><h1>' + h1 + '</h1>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }

    function viewHub() {
        var s = st(), E = s.exam, app = A().app;
        function row(k) {
            var r = E.parts['1-' + k], n = PARTS[k][1];
            return '<a class="xrow" href="#/imtihon/qism/' + k + '"><b>' + k[1] + '-qism</b><span>' + PARTS[k][0] + '</span><em class="' + (r && r.best / n >= .7 ? 'ok' : '') + '">' + (r ? r.best + ' / ' + n : n + ' savol') + '</em></a>';
        }
        var h = '<div class="page-head"><h1>CEFR imtihoni</h1><p>Maqsad: fevralda B2, ya\'ni ' + NEED + ' ball va undan yuqori. Imtihonda tört bölim bor, har biri 75 ballgaça. Umumiy ball ularning örtaçasi, şuning uçun birorta bölimni taşlab bölmaydi.</p></div>' +
            '<div class="xcols"><section class="card"><h2>Listening</h2><p class="muted small">6 qism, 35 savol, 45 daqiqa. Imtihonda har bir matn ikki marta eşittiriladi.</p>' + KEYS.slice(0, 6).map(row).join('') + '</section>' +
            '<section class="card"><h2>Reading</h2><p class="muted small">5 qism, 35 savol, 60 daqiqa.</p>' + KEYS.slice(6).map(row).join('') + '</section>' +
            '<section class="card"><h2>Writing</h2><p class="muted small">Döstga xat (50 söz), rasmiy xat (120–150 söz), maqola yoki post (180–200 söz). Jami 60 daqiqa.</p>' + EXAM_TASKS.writing.map(function (w, i) { var r = E.write[i]; return '<a class="xrow" href="#/imtihon/yozma/' + i + '"><b>' + (i + 1) + '</b><span>' + esc(w.t) + '</span><em class="' + (r ? 'ok' : '') + '">' + (r ? r.w + ' söz' : '') + '</em></a>'; }).join('') + '</section>' +
            '<section class="card"><h2>Speaking</h2><p class="muted small">Tört qism. Oxirgi ikki qismda bir daqiqa öylab, ikki daqiqa gapirasiz.</p>' + EXAM_TASKS.speaking.map(function (w, i) { var r = E.speak[i]; return '<a class="xrow" href="#/imtihon/gapirish/' + i + '"><b>' + (i + 1) + '</b><span>' + esc(w.t) + '</span><em class="ok">' + (r ? human(A().dayKey(new Date(r.at))) : '') + '</em></a>'; }).join('') + '</section></div>' +
            '<section class="card" style="margin-top:18px"><h2>Sinov imtihoni</h2><p class="muted">Listening va Reading, imtihondagidek vaqt bilan. Ikkitasi bor, ularni oxirgi ikki haftaga saqlang.</p><div class="btn-row">' + [2, 3].map(function (n) { var r = E.mocks[n]; return '<a class="btn" href="#/imtihon/sinov/' + n + '">' + (n - 1) + '-sinov' + (r ? ': ' + (r.L + r.R) + ' / 70' : '') + '</a>'; }).join('') + '<a class="btn" href="#/daraja-testi">Daraja testi' + (s.diag.start ? ': ' + s.diag.lv : '') + '</a></div></section>' +
            '<section class="card" style="margin-top:18px"><h2>Maqsad sozlamasi</h2><div class="setting"><label for="xDate">Imtihon kuni (aniq kun e\'lon qilingaç özgartiring)</label><input type="date" class="sel" id="xDate" value="' + examDay() + '"></div>' +
            '<div class="setting"><span>Röyxatdan ötiş ' + human(WIN.reg) + 'gaça, tölov 10-yanvargaça</span><button type="button" class="btn btn-sm" data-imt="reg">' + (E.reg ? 'Ötganman ✓' : 'Ötib böldim') + '</button></div>' +
            '<p class="muted small" style="margin-bottom:0">Format: <a href="https://gov.uz/oz/uzbmb/sections/view/49512" target="_blank" rel="noopener">Bilim va malakalarni baholaş agentligi</a>. Sayt rasmiy ball qöymaydi: Listening va Reading\'da savol qiyinligi ham hisobga olinadi, Writing va Speaking\'ni esa ekspert baholaydi.</p></section>';
        app.innerHTML = h;
        document.getElementById('xDate').addEventListener('change', function () { if (this.value) { st().goal.date = this.value; A().save(); A().toast('Saqlandi, reja qayta hisoblandi'); } });
        return 'CEFR imtihoni';
    }

    function viewPart(k) {
        if (!PARTS[k]) return A().notFound();
        var P = buildPart(1, k), app = A().app, i = KEYS.indexOf(k), nx = KEYS[i + 1];
        app.innerHTML = head('', (k[0] === 'L' ? 'Listening' : 'Reading') + ', ' + k[1] + '-qism', PARTS[k][2]) + '<form class="exam card" id="xf">' + P.html + '<div class="btn-row xend"><button class="btn btn-primary">Tekşiriş</button></div></form>';
        var f = document.getElementById('xf');
        f.addEventListener('submit', function (e) {
            e.preventDefault(); stopAudio();
            var ok = mark(f, P.Q), n = P.Q.length, E = st().exam.parts, id = '1-' + k, old = E[id] || { best: 0 };
            E[id] = { best: Math.max(old.best, ok), last: ok, at: Date.now() }; A().logActivity(n);
            f.querySelector('.xend').innerHTML = '<p class="xres"><b>' + ok + ' / ' + n + '</b> ' + (ok / n >= .7 ? 'B2 uçun yaxşi natija.' : 'Xatolarni matn bilan soliştiring va ertaga qayta uriniş qiling.').replace('uriniş qiling', 'urinib köring') + '</p>' + (nx ? '<a class="btn btn-primary" href="#/imtihon/qism/' + nx + '">Keyingi qism</a>' : '') + '<button type="button" class="btn" data-imt="again">Qayta işlaş</button>';
            f.querySelector('.xend').scrollIntoView({ block: 'center' });
        });
        return PARTS[k][0];
    }

    /* Sinov: javoblar va vaqt saqlanib boradi, sahifa yangilansa davom etadi */
    function viewMock(n) {
        n = +n; if (n !== 2 && n !== 3) return A().notFound();
        var app = A().app, E = st().exam, run = E.run && E.run.set === n ? E.run : null;
        if (!run) {
            app.innerHTML = head('', (n - 1) + '-sinov imtihoni') + '<div class="card"><p>Listening 45 daqiqa, keyin Reading 60 daqiqa. Har bir audioni faqat ikki marta tinglay olasiz. Luğatdan foydalanmang, tinç joy toping.</p><p class="muted">Sahifani yopib qoysangiz, javoblar saqlanadi, lekin vaqt töxtamaydi.</p><button type="button" class="btn btn-primary" id="xgo">Boşlaş</button></div>'.replace('yopib qoysangiz', 'yopib qöysangiz');
            document.getElementById('xgo').onclick = function () { E.run = { set: n, stage: 'L', end: Date.now() + 45 * 60000, a: {}, plays: {} }; A().save(); viewMock(n); window.scrollTo(0, 0); };
            return 'Sinov imtihoni';
        }
        var ks = KEYS.filter(function (k) { return k[0] === run.stage; }), parts = ks.map(function (k) { return buildPart(n, k); });
        app.innerHTML = '<div class="xbar"><b>' + (run.stage === 'L' ? 'Listening' : 'Reading') + '</b><span id="xt" role="timer"></span></div><form class="exam mock" id="xf">' + parts.map(function (p) { return '<section class="card" data-part="' + p.k + '"><h2>' + p.k[1] + '-qism</h2><p class="muted">' + PARTS[p.k][2] + '</p>' + p.html + '</section>'; }).join('') + '<div class="btn-row xend"><button class="btn btn-primary">' + (run.stage === 'L' ? 'Tugatdim, Reading\'ga ötiş' : 'Tugatiş va natija') + '</button></div></form>';
        var f = document.getElementById('xf');
        Object.keys(run.a).forEach(function (id) {
            var r = f.querySelectorAll('[name="' + id + '"]');
            r.forEach(function (el) { if (el.type === 'radio') el.checked = el.value === run.a[id]; else el.value = run.a[id]; });
        });
        f.querySelectorAll('.aud').forEach(function (a) { a.dataset.max = 2; showPlays(a, run); });
        f.addEventListener('input', function (e) { if (e.target.name) { run.a[e.target.name] = e.target.value; A().save(); } });
        function finish() {
            clean();
            run.score = run.score || {};
            parts.forEach(function (p) { run.score[p.k] = p.Q.filter(function (q) { return right(q, run.a[q.id]); }).length; });
            if (run.stage === 'L') { run.stage = 'R'; run.end = Date.now() + 60 * 60000; A().save(); viewMock(n); window.scrollTo(0, 0); return; }
            var sum = function (c) { return KEYS.filter(function (k) { return k[0] === c; }).reduce(function (x, k) { return x + (run.score[k] || 0); }, 0); };
            E.mocks[n] = { L: sum('L'), R: sum('R'), parts: run.score, at: Date.now(), a: run.a }; delete E.run; A().logActivity(70); viewResult(n); window.scrollTo(0, 0);
        }
        f.addEventListener('submit', function (e) {
            e.preventDefault();
            var empty = parts.reduce(function (x, p) { return x + p.Q.filter(function (q) { return !run.a[q.id]; }).length; }, 0);
            if (empty && !confirm(empty + ' ta savolga javob berilmagan. Baribir tugatasizmi?')) return;
            finish();
        });
        var tick = function () { var s = (run.end - Date.now()) / 1000, t = document.getElementById('xt'); if (!t) return clearInterval(timer); t.textContent = fmt(s); t.classList.toggle('low', s < 300); if (s <= 0) { A().toast('Vaqt tugadi'); finish(); } };
        clearInterval(timer); timer = setInterval(tick, 1000); tick();
        return 'Sinov imtihoni';
    }
    function viewResult(n) {
        var m = st().exam.mocks[n], app = A().app;
        if (!m) return viewMock(n);
        var weak = KEYS.slice().sort(function (a, b) { return m.parts[a] / PARTS[a][1] - m.parts[b] / PARTS[b][1]; }).slice(0, 3);
        app.innerHTML = head('', (n - 1) + '-sinov natijasi') + '<div class="card"><div class="xscore"><p><b>' + m.L + '</b> / 35<span>Listening</span></p><p><b>' + m.R + '</b> / 35<span>Reading</span></p></div>' +
            '<p>Bu töğri javoblar soni, rasmiy ball emas. Öziga işonç uçun har bölimda kamida 25 ta töğri javobni möljal qiling.</p>'.replace('Öziga işonç uçun har', 'Har') +
            '<h3>Avval şularni maşq qiling</h3>' + weak.map(function (k) { return '<a class="xrow" href="#/imtihon/qism/' + k + '"><b>' + (k[0] === 'L' ? 'Listening' : 'Reading') + ' ' + k[1] + '</b><span>' + PARTS[k][0] + '</span><em>' + m.parts[k] + ' / ' + PARTS[k][1] + '</em></a>'; }).join('') +
            '<div class="btn-row" style="margin-top:18px"><a class="btn btn-primary" href="#/imtihon/yozma/' + (n + 4) + '">Endi yozma iş</a><button type="button" class="btn" id="xrev">Javoblarni köriş</button><button type="button" class="btn" id="xre">Qayta topşiriş</button></div></div><div id="xr"></div>';
        document.getElementById('xre').onclick = function () { delete st().exam.mocks[n]; A().save(); viewMock(n); };
        document.getElementById('xrev').onclick = function () {
            this.remove();
            var r = document.getElementById('xr');
            r.innerHTML = KEYS.map(function (k) { return '<section class="card exam" style="margin-top:18px" data-r="' + k + '"><h2>' + (k[0] === 'L' ? 'Listening ' : 'Reading ') + k[1] + '</h2>' + buildPart(n, k).html + '</section>'; }).join('');
            KEYS.forEach(function (k) {
                var box = r.querySelector('[data-r="' + k + '"]'), P = buildPart(n, k);
                P.Q.forEach(function (q) { box.querySelectorAll('[name="' + q.id + '"]').forEach(function (el) { if (el.type === 'radio') el.checked = el.value === m.a[q.id]; else el.value = m.a[q.id] || ''; }); });
                mark(box, P.Q);
            });
            r.scrollIntoView({ behavior: 'smooth' });
        };
        return 'Sinov natijasi';
    }

    /* ---------- Daraja testi ---------- */
    function viewDiag() {
        var D = EXAM_TASKS.diag, i = 0, ok = { A2: 0, B1: 0, B2: 0 }, app = A().app;
        function show() {
            stopAudio();
            if (i >= D.length) return finish();
            var d = D[i], o = d[2].split('|'), aud = d[1].charAt(0) === '\uD83D', q = aud ? d[1].slice(2).trim().split('|') : [null, d[1]];
            app.innerHTML = '<div class="page-head"><h1>Daraja testi</h1><p>Bilmasangiz, taxmin qilmang: «Bilmayman» ni bosing, reja aniqroq çiqadi.</p></div><div class="card diag"><div class="bar"><i style="width:' + i / D.length * 100 + '%"></i></div><p class="muted small">' + (i + 1) + ' / ' + D.length + '</p>' +
                (aud ? audioBox('d' + i, q[0]) : '') + '<p class="dq">' + esc(q[1]) + '</p><div class="dopts">' + mix(o, d[1]).map(function (x) { return '<button type="button" class="btn" data-v="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '<button type="button" class="btn dunno" data-v="">Bilmayman</button></div></div>';
            app.querySelector('.dopts').onclick = function (e) { var b = e.target.closest('[data-v]'); if (!b) return; if (b.dataset.v === o[0]) ok[d[0]]++; i++; show(); };
        }
        function finish() {
            var tot = {}; D.forEach(function (d) { tot[d[0]] = (tot[d[0]] || 0) + 1; });
            var good = function (l) { return ok[l] / tot[l] >= .7; };
            var start = !good('A2') ? 'A1' : !good('B1') ? 'B1' : 'B2', lv = !good('A2') ? 'A1–A2' : !good('B1') ? 'A2–B1' : !good('B2') ? 'B1' : 'B2';
            st().diag = { start: start, lv: lv, ok: ok, at: Date.now() }; A().logActivity(24);
            var say = { A1: 'Fevralgaça B2 olişi juda qiyin. Avval B1 (38 ball) ni möljal qiling, qolgan kuçni luğat va sodda gaplarga qarating.'.replace('olişi', 'oliş'), B1: 'B2 ga yetiş mumkin, lekin har kuni kamida bir soat kerak. Eng kamida B1 (38 ball) kafolatli bölsin.', B2: lv === 'B2' ? 'Siz B2 darajasiga yaqinsiz. Endi asosiysi imtihon formati, Writing va Speaking.' : 'B2 real maqsad. B2 darslarini tugatib, imtihon qismlariga ertaroq öting.' }[start];
            app.innerHTML = '<div class="page-head"><h1>Taxminiy daraja: ' + lv + '</h1><p>' + say + '</p></div><div class="card">' + ['A2', 'B1', 'B2'].map(function (l) { return '<div class="bar-label"><span>' + l + '</span><span>' + ok[l] + ' / ' + tot[l] + '</span></div><div class="bar" style="margin-bottom:14px"><i style="width:' + ok[l] / tot[l] * 100 + '%"></i></div>'; }).join('') +
                '<p>Reja endi <b>' + start + '</b> darslaridan boşlanadi: jami ' + planLessons().length + ' ta dars.</p><p class="muted small">Test qisqa, natija taxminiy.</p><div class="btn-row"><a class="btn btn-primary" href="#/">Bugungi reja</a><a class="btn" href="#/imtihon">Imtihon bölimi</a></div></div>';
        }
        show();
        return 'Daraja testi';
    }

    /* ---------- Writing ---------- */
    var WT = [['1.1. Döstga xat', 45, 65, 'taxminan 50 söz', 'a'], ['1.2. Rasmiy xat', 120, 150, '120–150 söz', 'b'], ['2. Maqola yoki post', 180, 200, '180–200 söz', 'c']];
    var CHECK = ['Hamma savolga javob berdim', 'Döstga xatda qisqartma bor, rasmiy xatda yöq', 'Har bir fikrga sabab yoki misol keltirdim', 'However, therefore, in addition kabi boğlovçilar bor', 'Fe\'l zamonlari va -s qöşimçasini tekşirdim', 'Bir sözni qayta-qayta takrorlamadim'];
    function viewWrite(i) {
        var w = EXAM_TASKS.writing[+i], app = A().app; if (!w) return A().notFound();
        var E = st().exam, D = (E.draft = E.draft || {}), d = D[i] = D[i] || ['', '', ''];
        app.innerHTML = head('', 'Yozma iş: ' + esc(w.t)) + '<div class="card"><div class="xmail">' + w.ctx.split('\n').map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div><div class="btn-row"><button type="button" class="btn btn-primary" id="wt">60 daqiqani boşlaş</button><b id="wtime" role="timer"></b></div></div>' +
            WT.map(function (t, k) { return '<section class="card wr"><h2>' + t[0] + '</h2><p>' + esc(w[t[4]]) + '</p><textarea data-k="' + k + '" rows="' + [6, 11, 14][k] + '" spellcheck="false" aria-label="' + t[0] + '">' + esc(d[k]) + '</textarea><p class="wc" data-c="' + k + '"></p>' + (w.m ? '<details class="scr"><summary>Namuna javob (avval özingiz yozing)</summary>' + w.m[k].split('\n').map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</details>' : '') + '</section>'; }).join('') +
            '<section class="card"><h2>Topşirişdan oldin tekşiring</h2>' + CHECK.map(function (c) { return '<label class="xo"><input type="checkbox"><span>' + c + '</span></label>'; }).join('') + '<p class="muted small">Sayt inşoga ball qöymaydi. Matnni nusxalab, öqituvçingizga yuboring.</p><div class="btn-row"><button type="button" class="btn btn-primary" id="wdone">Tugatdim</button><button type="button" class="btn" id="wcopy">Matnni nusxalaş</button></div></section>';
        var count = function (k) { var n = words(d[k]), t = WT[k], c = app.querySelector('[data-c="' + k + '"]'); c.textContent = n + ' söz, kerak: ' + t[3]; c.className = 'wc ' + (n >= t[1] && n <= t[2] ? 'ok' : n > t[2] ? 'over' : ''); };
        [0, 1, 2].forEach(count);
        app.querySelectorAll('textarea').forEach(function (a) { a.addEventListener('input', function () { d[a.dataset.k] = a.value; count(a.dataset.k); A().save(); }); });
        document.getElementById('wt').onclick = function () {
            var end = Date.now() + 3600000, el = document.getElementById('wtime'); this.disabled = true;
            clearInterval(timer); timer = setInterval(function () { var s = (end - Date.now()) / 1000; el.textContent = fmt(s); el.classList.toggle('low', s < 300); if (s <= 0) { clearInterval(timer); el.textContent = 'Vaqt tugadi'; } }, 1000);
        };
        document.getElementById('wdone').onclick = function () {
            var n = words(d.join(' ')); if (n < 60) return A().toast('Avval kamida bitta matnni yozing');
            E.write[i] = { at: Date.now(), w: n }; A().logActivity(30); A().toast('Saqlandi'); location.hash = '#/imtihon';
        };
        document.getElementById('wcopy').onclick = function () {
            var t = w.ctx + '\n\n' + WT.map(function (x, k) { return x[0] + '\n' + w[x[4]] + '\n\n' + d[k]; }).join('\n\n----\n\n');
            navigator.clipboard ? navigator.clipboard.writeText(t).then(function () { A().toast('Nusxalandi'); }, function () { A().toast('Nusxalab bölmadi'); }) : A().toast('Brauzer nusxalaşga ruxsat bermadi');
        };
        return 'Yozma iş';
    }

    /* ---------- Speaking ---------- */
    var rec = null;
    function record(sec, prep, el, done) {
        var me = rec = {}, stream = null, mr = null, chunks = [], t = 0;
        me.cancel = function () { clearInterval(t); if (mr && mr.state !== 'inactive') { mr.onstop = null; mr.stop(); } if (stream) stream.getTracks().forEach(function (x) { x.stop(); }); rec = null; el.innerHTML = ''; };
        function run(label, s, next) {
            var end = Date.now() + s * 1000, paint = function () { var r = (end - Date.now()) / 1000; if (r <= 0) { clearInterval(t); next(); } else el.innerHTML = '<b class="' + label[0] + '">' + label[1] + ' ' + fmt(r) + '</b><button type="button" class="btn btn-sm">' + label[2] + '</button>'; };
            clearInterval(t); paint(); t = setInterval(paint, 500);
            el.onclick = function (e) { if (e.target.closest('button')) { clearInterval(t); next(); } };
        }
        function talk() {
            if (mr) mr.start();
            run(['on', mr ? 'Yozilyapti' : 'Gapiring', 'Tugatdim'], sec, function () {
                el.onclick = null;
                var end = function (url) { if (stream) stream.getTracks().forEach(function (x) { x.stop(); }); rec = null; el.innerHTML = url ? '<audio controls src="' + url + '"></audio>' : '<span class="muted">Vaqt tugadi</span>'; done(); };
                if (mr) { mr.onstop = function () { end(URL.createObjectURL(new Blob(chunks, { type: mr.mimeType }))); }; mr.stop(); } else end('');
            });
        }
        function go() { prep ? run(['prep', 'Öylang', 'Tayyorman'], prep, talk) : talk(); }
        if (navigator.mediaDevices && window.MediaRecorder) {
            el.innerHTML = '<span class="muted">Mikrofonga ruxsat bering…</span>';
            navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) { if (rec !== me) return s.getTracks().forEach(function (x) { x.stop(); }); stream = s; mr = new MediaRecorder(s); mr.ondataavailable = function (e) { chunks.push(e.data); }; go(); }, function () { if (rec === me) { A().toast('Mikrofonsiz davom etamiz: faqat vaqt sanaladi'); go(); } });
        } else go();
    }
    function viewSpeak(i) {
        var w = EXAM_TASKS.speaking[+i], app = A().app; if (!w) return A().notFound();
        var item = function (q, sec, prep) { return '<div class="sq"><div>' + q + '</div><div class="sr" data-sec="' + sec + '" data-prep="' + (prep || 0) + '"><button type="button" class="btn btn-sm" data-imt="rec">Javob beriş, ' + (sec >= 60 ? sec / 60 + ' daqiqa' : sec + ' soniya') + '</button><span class="so"></span></div></div>'; };
        var q = function (t) { return '<p>' + esc(t) + ' ' + A().sayBtn(t) + '</p>'; };
        app.innerHTML = head('', 'Gapiriş: ' + esc(w.t), 'Javobingiz şu qurilmada yoziladi va heç qayerga yuborilmaydi. Sahifadan çiqsangiz, yozuv öçadi.') +
            '<section class="card"><h2>1.1. Özingiz haqingizda</h2><p class="muted small">Tayyorlaniş yöq. Uç-tört gap: javob, sabab, misol.</p>' + w.p1.map(function (x) { return item(q(x), 30); }).join('') + '</section>' +
            '<section class="card"><h2>1.2. Ikki rasm</h2><p class="muted small">Imtihonda rasmlar beriladi. Bu yerda ularni tasavvur qiling.</p><div class="pics"><p><b>1-rasm</b>' + esc(w.p12[0]) + '</p><p><b>2-rasm</b>' + esc(w.p12[1]) + '</p></div>' + w.p12.slice(2).map(function (x) { return item(q(x), 30); }).join('') + '</section>' +
            '<section class="card"><h2>2. Uzun javob</h2><p class="muted small">Uçala savolga bitta nutqda javob bering.</p>' + item(w.p2.map(q).join(''), 120, 60) + '</section>' +
            '<section class="card"><h2>3. Tarafdor va qarşi</h2>' + item('<p><b>' + esc(w.p3[0]) + '</b> ' + A().sayBtn(w.p3[0]) + '</p><div class="pics"><div><b>For</b><ul>' + w.p3[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div><div><b>Against</b><ul>' + w.p3[2].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>', 120, 60) + '</section>' +
            '<section class="card"><h2>Tayyor iboralar</h2>' + Object.keys(EXAM_TASKS.phrases).map(function (k) { return '<h3>' + k + '</h3><p class="phr">' + EXAM_TASKS.phrases[k].map(function (x) { return '<span class="say">' + esc(x) + '</span>'; }).join('') + '</p>'; }).join('') + '<div class="btn-row"><button type="button" class="btn btn-primary" id="sdone">Tugatdim</button></div></section>';
        document.getElementById('sdone').onclick = function () { st().exam.speak[i] = { at: Date.now() }; A().logActivity(15); A().toast('Saqlandi'); location.hash = '#/imtihon'; };
        return 'Gapiriş';
    }

    /* ---------- Bosişlar ---------- */
    function showPlays(a, run) { var n = run ? run.plays[a.dataset.aud] || 0 : +(a.dataset.done || 0); a.querySelector('[data-n]').textContent = a.dataset.max ? (n >= 2 ? 'Ikki marta tinglandi' : (2 - n) + ' marta qoldi') : n ? n + ' marta tinglandi' : ''; a.querySelector('button').disabled = !!a.dataset.max && n >= 2; }
    document.addEventListener('click', function (e) {
        var b = e.target.closest('[data-imt]'); if (!b) return;
        var k = b.dataset.imt;
        if (k === 'reg') { st().exam.reg = !st().exam.reg; A().save(); A().route(); }
        else if (k === 'again') A().route();
        else if (k === 'rec') { stopAudio(); if (rec) rec.cancel(); var r = b.closest('.sr'); record(+r.dataset.sec, +r.dataset.prep, r.querySelector('.so'), function () { }); }
        else if (k === 'play') {
            var a = b.closest('.aud'), run = a.dataset.max ? st().exam.run : null;
            if (a.classList.contains('playing') && !run) { stopAudio(); a.classList.remove('playing'); b.textContent = b.dataset.t; return; }
            document.querySelectorAll('.aud.playing').forEach(function (x) { x.classList.remove('playing'); var y = x.querySelector('button'); y.textContent = y.dataset.t; showPlays(x, run); });
            b.dataset.t = b.dataset.t || b.textContent;
            if (run) { run.plays[a.dataset.aud] = (run.plays[a.dataset.aud] || 0) + 1; A().save(); } else a.dataset.done = +(a.dataset.done || 0) + 1;
            a.classList.add('playing'); if (!run) b.textContent = 'Töxtatiş';
            var p = speak(a.dataset.text, function (ok) { a.classList.remove('playing'); b.textContent = b.dataset.t; if (!ok && run) { run.plays[a.dataset.aud]--; A().save(); } showPlays(a, run); if (!ok) A().toast('Ovozni ijro etib bölmadi. Boşqa brauzerda sinab köring'); });
            showPlays(a, run); if (run && p) b.disabled = true; if (!p) { a.classList.remove('playing'); b.textContent = b.dataset.t; }
        }
    });

    window.IMT = {
        clean: clean, panel: panel, tasks: todayTasks, left: daysLeft,
        route: function (p) {
            if (p[0] === 'daraja-testi') { need(['imtihon-topshiriq'], viewDiag); return 'Daraja testi'; }
            if (p[1] === 'qism') { need(['imtihon-1'], function () { viewPart(p[2]); }); return PARTS[p[2]] ? PARTS[p[2]][0] : 'Imtihon'; }
            if (p[1] === 'sinov') { need(['imtihon-' + (p[2] === '3' ? 3 : 2)], function () { st().exam.mocks[p[2]] ? viewResult(+p[2]) : viewMock(p[2]); }); return 'Sinov imtihoni'; }
            if (p[1] === 'yozma') { need(['imtihon-topshiriq'], function () { viewWrite(p[2]); }); return 'Yozma iş'; }
            if (p[1] === 'gapirish') { need(['imtihon-topshiriq'], function () { viewSpeak(p[2]); }); return 'Gapiriş'; }
            need(['imtihon-topshiriq'], viewHub); return 'CEFR imtihoni';
        }
    };
})();
