/**
 * Jonli kod: dasturni qadamma-qadam körsatadigan 3D pleyer.
 * Sahna: { c: kod, s: [[qator, izoh, xotira | 0, ekranga qöşilgan matn, tur], ...] }
 * Xotira: [[funksiya nomi, [[özgaruvçi, qiymat], ...]], ...]
 * Qiymat: ['s', matn] | ['l', tur, elementlar, soni, id, {ptr, hl, dim, lab}] | ['d', tur, juftlar, soni, id]
 *         ['o', sinf, atributlar, 0, id] | ['t', jadval, ustunlar, qatorlar] | ['p', manzil, nişon]
 *         ['b', bitlar, izohlar] | ['m', tur, qatorlar, [q, u]] | ['f', bosqiçlar, faol]
 */
(function () {
  'use strict';
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var rich = function (s) {
    return esc(s).split('`').map(function (p, i) { return i % 2 ? '<code>' + p + '</code>' : p.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }).join('');
  };
  var KW = {
    py: 'False None True and as assert break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case',
    c: 'auto bool break case catch char class const continue default delete do double else enum false float for if int long namespace new nullptr operator override private protected public return short signed sizeof static string struct switch template this throw true try typedef typename union unsigned using vector virtual void while'
  };
  Object.keys(KW).forEach(function (k) { KW[k] = new Set(KW[k].split(' ')); });
  function paint(line, lang) {
    var re = lang === 'py' ? /(#.*$)|("(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?)|(\b\d[\w.]*)|([^\W\d][\wÀ-ɏ]*)|([\s\S])/g
      : /(\/\/.*$|\/\*.*?\*\/|^\s*#.*$)|("(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?)|(\b\d[\w.]*)|([A-Za-z_]\w*)|([\s\S])/g;
    return line.replace(re, function (t, com, str, num, id) {
      var c = com ? 'com' : str ? 'str' : num ? 'num' : id && KW[lang].has(id) ? 'kw' : '';
      return c ? '<span class="jt-' + c + '">' + esc(t) + '</span>' : esc(t);
    });
  }

  /* ---------- Qiymatlarni çiziş: DOM saqlanadi, faqat özgargani yangilanadi ---------- */
  function E(cls, html) { var e = document.createElement('div'); e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function move(el, frames, ms, still) { if (!still && !calm.matches && el.animate) return el.animate(frames, { duration: ms, easing: 'cubic-bezier(.2,.8,.3,1.1)' }); }
  var drop = [{ transform: 'translateY(-26px) rotateX(50deg)', opacity: 0 }, { transform: 'none', opacity: 1 }];
  var flip = [{ transform: 'rotateX(-90deg)' }, { transform: 'none' }];

  function cube(txt) { var c = E('jq'); c.appendChild(E('jq-f', esc(txt))); c._t = txt; return c; }
  function setCube(c, txt, still) {
    c.classList.remove('hot');
    if (c._t === txt) return;
    c._t = txt; c.firstChild.textContent = txt; c.classList.add('hot'); move(c, flip, 340, still);
  }
  /* Ketma-ket elementlarni moslaştiriş */
  function sync(box, items, make, set, still) {
    var kids = [].slice.call(box.children);
    items.forEach(function (it, i) {
      if (kids[i]) set(kids[i], it, i, still);
      else { var n = make(it, i); box.appendChild(n); if (!box._new) { n.classList.add('hot'); move(n, drop, 380, still); } }
    });
    kids.slice(items.length).forEach(function (k) { k.remove(); });
    box._new = false;
  }
  var KIND = {
    s: { make: function (v) { return cube(v[1]); }, set: function (e, v, st) { setCube(e, v[1], st); } },
    p: {
      make: function (v) { var e = E('jp', '<span></span><b></b>'); e._new = 1; this.set(e, v, 1); return e; },
      set: function (e, v, st) { var k = v[1] + v[2]; if (e._k === k) { e.classList.remove('hot'); return; } e._k = k; e.firstChild.textContent = v[1]; e.lastChild.textContent = v[2]; if (!e._new) { e.classList.add('hot'); move(e, flip, 340, st); } e._new = 0; }
    },
    l: {
      make: function (v) { var e = E('jl', '<div class="jl-row"></div><div class="jl-more"></div>'); e.firstChild._new = true; this.set(e, v, 1); return e; },
      set: function (e, v, st) {
        var x = v[5] || {}, tie = x.ptr || {}, at = {};
        Object.keys(tie).forEach(function (k) { (at[tie[k]] = at[tie[k]] || []).push(k); });
        var set = v[1] === 'set' || v[1] === 'frozenset';
        sync(e.firstChild, v[2], function (t, i) { var c = E('jc'); c.appendChild(cube(t)); c.appendChild(E('jc-i')); c.appendChild(E('jc-p')); return c; }, function (c, t, i, s) { setCube(c.firstChild, t, s); }, st);
        [].forEach.call(e.firstChild.children, function (c, i) {
          c.children[1].textContent = set ? '' : x.lab ? x.lab[i] : i;
          var p = (at[i] || []).join(' '); if (c.children[2].textContent !== p) c.children[2].textContent = p;
          c.classList.toggle('dim', !!x.dim && (i < x.dim[0] || i > x.dim[1]));
          c.classList.toggle('pick', !!x.hl && x.hl.indexOf(i) >= 0);
          c.classList.toggle('good', !!x.ok && x.ok.indexOf(i) >= 0);
        });
        e.lastChild.textContent = v[3] > v[2].length ? 'yana ' + (v[3] - v[2].length) + ' ta' : v[3] ? '' : 'böş';
      }
    },
    d: {
      make: function (v) { var e = E('jd', '<div class="jd-rows"></div><div class="jl-more"></div>'); e.firstChild._new = true; this.set(e, v, 1); return e; },
      set: function (e, v, st) {
        sync(e.firstChild, v[2], function (r) { var q = E('jd-r', '<span>' + esc(r[0]) + '</span>'); q.appendChild(cube(r[1])); return q; }, function (q, r, i, s) { if (q.firstChild.textContent !== r[0]) q.firstChild.textContent = r[0]; setCube(q.lastChild, r[1], s); }, st);
        e.lastChild.textContent = v[3] > v[2].length ? 'yana ' + (v[3] - v[2].length) + ' ta' : v[2].length ? '' : 'böş';
      }
    },
    t: {
      make: function (v) { var e = E('jtb', '<table><thead></thead><tbody></tbody></table>'); this.set(e, v, 1); return e; },
      set: function (e, v, st) {
        var tb = e.querySelector('tbody'), old = {}, first = !e._k; if (e._k === JSON.stringify(v)) { [].forEach.call(tb.children, function (r) { r.classList.remove('hot'); }); return; }
        [].forEach.call(tb.children, function (r) { old[r.dataset.k] = 1; });
        e._k = JSON.stringify(v);
        e.querySelector('thead').innerHTML = '<tr>' + v[2].map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr>';
        tb.innerHTML = v[3].map(function (r) { return '<tr data-k="' + esc(r.join('|')) + '">' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') || '<tr><td colspan="' + v[2].length + '">böş jadval</td></tr>';
        if (!first) [].forEach.call(tb.children, function (r) { if (r.dataset.k && !old[r.dataset.k]) { r.classList.add('hot'); move(r, [{ opacity: 0, transform: 'translateX(-18px)' }, { opacity: 1, transform: 'none' }], 320, st); } });
      }
    },
    b: {
      make: function (v) { var e = E('jb'); e._new = true; this.set(e, v, 1); return e; },
      set: function (e, v, st) {
        var lab = v[2] || [], off = v[3] || [];
        sync(e, v[1].split(''), function (t) { var c = E('jbit'); c.appendChild(E('jbit-l')); c.appendChild(cube(t)); return c; }, function (c, t, i, s) { setCube(c.lastChild, t, s); }, st);
        [].forEach.call(e.children, function (c, i) { c.firstChild.textContent = lab[i] == null ? '' : lab[i]; c.classList.toggle('on', v[1][i] === '1'); c.classList.toggle('pick', off.indexOf(i) >= 0); });
      }
    },
    m: {
      make: function (v) { var e = E('jm'); this.set(e, v, 1); return e; },
      set: function (e, v, st) {
        var n = v[2][0].length, flat = [].concat.apply([], v[2]), at = v[3] || [], first = !e._n; e.style.gridTemplateColumns = 'repeat(' + n + ',auto)';
        if (e._n !== n || e.children.length !== flat.length) { e.innerHTML = ''; flat.forEach(function (t) { e.appendChild(cube(t)); }); e._n = n; }
        flat.forEach(function (t, i) { var c = e.children[i]; setCube(c, t, st || first); c.classList.toggle('pick', (at[0] === (i / n | 0) || at[0] === '*') && (at[1] === i % n || at[1] === '*') || at === 'diag' && (i / n | 0) === i % n); });
      }
    },
    f: {
      make: function (v) { var e = E('jf'); this.set(e, v, 1); return e; },
      set: function (e, v, st) {
        var k = v[1].join('|'); if (e._k !== k) { e._k = k; e.innerHTML = v[1].map(function (t) { return '<div class="jf-n"><i></i><span>' + rich(t) + '</span></div>'; }).join(''); }
        [].forEach.call(e.children, function (c, i) { var on = i === v[2]; if (on && !c.classList.contains('on')) move(c, [{ transform: 'translateZ(0) scale(.94)' }, { transform: 'none' }], 300, st); c.classList.toggle('on', on); c.classList.toggle('was', i < v[2]); });
      }
    }
  };
  /* Dastur oynasi: vidjetlar öz joyiga siljib boradi. ['w', sarlavha, [[nom, x, y, en, böyi, tur], ...]] (foizda) */
  KIND.w = {
    make: function (v) { var e = E('jw', '<div class="jw-t"><span></span><i></i><i></i><i></i></div><div class="jw-b"></div>'); e._w = {}; this.set(e, v, 1); return e; },
    set: function (e, v, st) {
      e.querySelector('span').textContent = v[1]; var b = e.lastChild, seen = {};
      v[2].forEach(function (q, i) {
        var k = q[6] || i, n = e._w[k]; seen[k] = 1;
        if (!n) { n = e._w[k] = E('jw-i'); b.appendChild(n); if (e._ready) move(n, drop, 360, st); }
        n.className = 'jw-i ' + (q[5] || ''); if (n.textContent !== q[0]) { n.textContent = q[0]; }
        n.style.cssText = 'left:' + q[1] + '%;top:' + q[2] + '%;width:' + q[3] + '%;height:' + q[4] + '%';
      });
      Object.keys(e._w).forEach(function (k) { if (!seen[k]) { e._w[k].remove(); delete e._w[k]; } });
      e._ready = 1;
    }
  };
  /* Gap: sözlar siljib joyini almaştiradi. ['g', [[söz, rol], ...]] */
  KIND.g = {
    make: function (v) { var e = E('jg'); this.set(e, v, 1); return e; },
    set: function (e, v, st) {
      var old = {}, pool = {};
      [].forEach.call(e.children, function (c) { var k = c._w; (pool[k] = pool[k] || []).push(c); old[k] = 1; c._r = c.getBoundingClientRect(); });
      var had = e.children.length, keep = [];
      v[1].forEach(function (w) {
        var k = w[0].toLowerCase().replace(/[.,?!]/g, ''), c = pool[k] && pool[k].shift();
        if (!c) { c = cube(w[0]); c._w = k; c._n = 1; } else c._n = 0;
        c._t = w[0]; c.firstChild.textContent = w[0]; c.className = 'jq r-' + w[1]; keep.push(c);
      });
      e.replaceChildren.apply(e, keep);
      if (st || !had) return;
      keep.forEach(function (c) {
        if (c._n) { c.classList.add('hot'); move(c, drop, 420); return; }
        var r = c.getBoundingClientRect(), dx = c._r.left - r.left, dy = c._r.top - r.top;
        if (Math.abs(dx) + Math.abs(dy) > 2) move(c, [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'translate(' + dx / 2 + 'px,' + (dy / 2 - 34) + 'px)' }, { transform: 'none' }], 560);
      });
    }
  };
  /* Vaqt çiziği: ['v', nuqtalar (%), [boşi, oxiri] | 0] ; 50 = hozir */
  KIND.v = {
    make: function (v) { var e = E('jt', '<span style="left:12%">ötmiş</span><span class="now" style="left:50%">hozir</span><span style="left:88%">kelasi</span><u></u><div></div>'); this.set(e, v, 1); return e; },
    set: function (e, v) {
      var u = e.querySelector('u'), d = e.lastChild; u.style.left = (v[2] ? v[2][0] : 50) + '%'; u.style.width = (v[2] ? v[2][1] - v[2][0] : 0) + '%';
      d.innerHTML = v[1].map(function (p) { return '<i style="left:' + p + '%"></i>'; }).join('');
    }
  };
  KIND.o = KIND.d;
  var HUE = ['#d42a3c', '#148a5b', '#b26b00', '#7a3fc4', '#0f8ea8'];

  function drawMemory(stage, frames, still) {
    var seen = {};
    var had = stage.children.length;
    frames.forEach(function (fr, fi) {
      var key = fi + ':' + fr[0], el = stage._f[key];
      seen[key] = 1;
      if (!el) {
        el = stage._f[key] = E('jfr' + (fr[0] === '#db' ? ' db' : fr[0] === '#' ? ' bare' : ''), (fr[0] === '#' ? '' : '<div class="jfr-n">' + (fr[0] === '#db' ? 'Ma\'lumotlar bazasi' : fr[0] ? esc(fr[0]) + '()' : stage._main) + '</div>') + '<div class="jfr-v"></div>');
        el._v = {}; stage.appendChild(el);
        if (had) move(el, [{ transform: 'translateY(-34px) rotateX(28deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], 420, still);
      }
      el.classList.toggle('top', fi === frames.length - 1 || frames[fi + 1][0][0] === '#');
      var box = el.lastChild, names = {};
      fr[1].forEach(function (kv) {
        var name = kv[0], v = kv[1], slot = el._v[name], sig = v[0] + (v[0] === 's' ? '' : v[1]);
        names[name] = 1;
        if (!slot || slot._sig.charAt(0) !== v[0]) {
          var n = E('jv j-' + v[0], '<div class="jv-n"></div>');
          n.appendChild(KIND[v[0]].make(v));
          if (slot) { slot.replaceWith(n); } else box.appendChild(n);
          el._v[name] = n; slot = n; if (el._ready) { n.classList.add('new'); move(n, drop, 380, still); }
        } else { slot.classList.remove('new'); KIND[v[0]].set(slot.lastChild, v, still); }
        slot._sig = sig;
        var link = v[0] === 'l' || v[0] === 'd' || v[0] === 'o' ? v[4] : 0;
        var type = v[0] === 'l' || v[0] === 'd' || v[0] === 'm' ? v[1] : v[0] === 'o' ? v[1] : '';
        var html = '<b>' + esc(name) + '</b>' + (type ? '<span>' + esc(type) + '</span>' : '') + (link ? '<i style="--h:' + HUE[link % 5] + '">bitta obyekt</i>' : '');
        if (slot._h !== html) { slot._h = html; slot.firstChild.innerHTML = html; }
      });
      Object.keys(el._v).forEach(function (n) { if (!names[n]) { el._v[n].remove(); delete el._v[n]; } });
      el._ready = 1;
      box.classList.toggle('none', !fr[1].length);
    });
    Object.keys(stage._f).forEach(function (k) {
      if (seen[k]) return;
      var e = stage._f[k]; delete stage._f[k];
      var a = move(e, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-30px) rotateX(24deg)' }], 220, still);
      if (a) setTimeout(function () { e.remove(); }, 210); else e.remove();
    });
  }

  /* Özgargan joy (yoki eng yangi taxtaça) körinib tursin */
  function follow(stage) {
    var hot = stage.querySelectorAll('.hot, .jv.new, .jfr.top, .jf-n.on'), el = hot[hot.length - 1];
    var b = stage.querySelectorAll('.jfr.top .hot, .jfr.top .new'); if (b.length) el = b[b.length - 1];
    if (!el || stage.scrollHeight <= stage.clientHeight + 2) return;
    var s = stage.getBoundingClientRect(), r = el.getBoundingClientRect();
    if (r.bottom > s.bottom - 10) stage.scrollTop += r.bottom - s.bottom + 26;
    else if (r.top < s.top + 26) stage.scrollTop -= s.top - r.top + 44;
  }

  var IC = { play: 'M7 5l12 7-12 7z', stop: 'M7 5h4v14H7zM13 5h4v14h-4z', prev: 'M15 5l-8 7 8 7', next: 'M9 5l8 7-8 7', first: 'M18 5l-8 7 8 7M6 5v14' };
  var svg = function (k) { var line = k === 'prev' || k === 'next' || k === 'first'; return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="' + IC[k] + '" ' + (line ? 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"' : 'fill="currentColor"') + '/></svg>'; };

  function create(scene, opt) {
    opt = opt || {};
    var S = scene.s, lang = opt.lang || 'py', at = 0, timer = 0, mem = [], cur = [[opt.main || '', []]];
    S.forEach(function (s) { if (s[2]) cur = s[2]; mem.push(cur); });
    var hasMem = mem.some(function (m) { return m.some(function (f) { return f[1].length; }); });
    var hasOut = S.some(function (s) { return s[3]; });
    var root = E('jonli' + (scene.c ? '' : ' nocode') + (hasMem ? '' : ' nomem'));
    root.innerHTML =
      '<div class="j-head"><h3>' + esc(opt.title || 'Kod qanday işlaydi') + '</h3><span class="j-n" aria-hidden="true"></span></div>' +
      '<div class="j-body">' + (scene.c ? '<div class="j-code" tabindex="0" aria-label="Dastur kodi"><ol>' + scene.c.split('\n').map(function (l) { return '<li>' + (paint(l, lang) || ' ') + '</li>'; }).join('') + '</ol></div>' : '') +
      '<div class="j-side"><div class="j-stage" aria-hidden="true"></div>' + (hasOut ? '<div class="j-out"><span>Ekran</span><pre></pre></div>' : '') + '</div></div>' +
      '<p class="j-note" aria-live="polite"></p>' +
      '<div class="j-ctl"><button type="button" data-a="first" aria-label="Boşidan">' + svg('first') + '</button><button type="button" data-a="prev" aria-label="Oldingi qadam">' + svg('prev') + '</button>' +
      '<button type="button" class="j-play" data-a="play">' + svg('play') + '<span>Avto</span></button><button type="button" class="j-next" data-a="next">Keyingi ' + svg('next') + '</button>' +
      '<input type="range" min="0" max="' + (S.length - 1) + '" value="0" aria-label="Qadam"></div>';
    var q = function (s) { return root.querySelector(s); };
    var stage = q('.j-stage'), note = q('.j-note'), out = q('.j-out pre'), rng = q('input'), num = q('.j-n'), code = q('.j-code'), lis = scene.c ? code.querySelectorAll('li') : [], play = q('.j-play');
    stage._f = {}; stage._main = esc(opt.mainLabel || 'Xotira');
    function show(i, still) {
      i = Math.max(0, Math.min(S.length - 1, i));
      var s = S[i], back = i < at; at = i;
      note.innerHTML = rich(s[1]); note.className = 'j-note' + (s[4] === 3 ? ' err' : '');
      num.textContent = (i + 1) + ' / ' + S.length;
      rng.value = i; rng.style.setProperty('--p', S.length > 1 ? i / (S.length - 1) * 100 + '%' : '100%');
      var hl = [].concat(s[0]);
      [].forEach.call(lis, function (l, k) { l.classList.toggle('on', hl.indexOf(k + 1) >= 0); });
      if (code && lis[hl[0] - 1]) { var l = lis[hl[0] - 1], y = l.offsetTop - code.clientHeight / 2 + 12; if (l.offsetTop < code.scrollTop + 8 || l.offsetTop > code.scrollTop + code.clientHeight - 44) code.scrollTop = Math.max(0, y); }
      if (hasMem) { drawMemory(stage, mem[i], still || back); follow(stage); }
      if (out) { out.textContent = S.slice(0, i + 1).map(function (x) { return x[3]; }).join(''); out.scrollTop = out.scrollHeight; out.parentNode.classList.toggle('hot', !!s[3]); }
      q('[data-a=prev]').disabled = q('[data-a=first]').disabled = i === 0;
      q('.j-next').disabled = i === S.length - 1;
    }
    function stop() { clearTimeout(timer); timer = 0; play.innerHTML = svg('play') + '<span>Avto</span>'; }
    function tick() { if (at >= S.length - 1 || !root.isConnected || document.hidden) return stop(); show(at + 1); timer = setTimeout(tick, Math.min(3200, 900 + S[at][1].length * 17)); }
    function toggle() { if (timer) return stop(); if (at === S.length - 1) show(0, true); play.innerHTML = svg('stop') + '<span>Töxtatiş</span>'; timer = setTimeout(tick, 500); }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      if (b.dataset.a === 'play') return toggle();
      stop(); show(b.dataset.a === 'first' ? 0 : at + (b.dataset.a === 'next' ? 1 : -1), b.dataset.a === 'first');
    });
    rng.addEventListener('input', function () { stop(); show(+rng.value, true); });
    if (window.IntersectionObserver) new IntersectionObserver(function (en) { if (!en[0].isIntersecting && timer) stop(); }).observe(root);
    show(0, true);
    root.jonli = { show: show, steps: S.length };
    return root;
  }
  window.Jonli = { create: create };
})();
