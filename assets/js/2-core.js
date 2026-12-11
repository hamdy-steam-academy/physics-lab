/* ============================================================
   Virtual Physics Lab — shared helpers
   Created by Dr. Mohamed Hamdy
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'phl.progress.v1';

  function readAll() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function writeAll(o) {
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }

  var U = {};

  /* ---------- DOM ---------- */
  U.h = function (html) {
    var d = document.createElement('div');
    d.innerHTML = String(html).trim();
    return d.firstElementChild;
  };
  U.el = function (tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  U.q = function (sel, root) { return (root || document).querySelector(sel); };
  U.qa = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- numbers ---------- */
  U.f = function (x, n) {
    n = (n == null) ? 2 : n;
    if (!isFinite(x)) return '—';
    return Number(x).toFixed(n);
  };
  U.g = function (x, n) { // trim trailing zeros
    if (!isFinite(x)) return '—';
    var s = Number(x).toFixed(n == null ? 2 : n);
    return s.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
  };
  U.num = function (v) {
    if (v == null) return NaN;
    var s = String(v).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
      .replace(/[,\s]/g, '').replace(/−/g, '-').trim();
    if (!s) return NaN;
    return parseFloat(s);
  };
  U.near = function (a, b, tol) { return Math.abs(a - b) <= (tol == null ? 1e-9 : tol); };
  U.deg = function (d) { return d * Math.PI / 180; };

  /* ---------- progress ---------- */
  U.store = {
    get: function (id) { return readAll()[id] || {}; },
    set: function (id, patch) {
      var all = readAll();
      all[id] = Object.assign({}, all[id] || {}, patch, { t: Date.now() });
      writeAll(all);
    },
    all: readAll,
    status: function (id) {
      var r = readAll()[id];
      if (!r) return { key: 'new', label: 'Not started' };
      if (r.quizDone) return { key: 'done', label: 'Complete' };
      return { key: 'go', label: 'In progress' };
    },
    clear: function (id) {
      var all = readAll();
      delete all[id];
      writeAll(all);
    },
    reset: function () { writeAll({}); }
  };

  /* ---------- controls ---------- */
  U.slider = function (o) {
    var id = 's' + Math.random().toString(36).slice(2, 8);
    var node = U.h(
      '<div class="ctrl">' +
      '<label for="' + id + '"><span>' + o.label + '</span><b></b></label>' +
      '<input type="range" id="' + id + '" min="' + o.min + '" max="' + o.max + '" step="' + (o.step || 1) + '" value="' + o.value + '">' +
      '</div>'
    );
    var input = node.querySelector('input');
    var out = node.querySelector('b');
    function paint() {
      var v = parseFloat(input.value);
      out.textContent = (o.fmt ? o.fmt(v) : U.g(v, 2)) + (o.unit ? ' ' + o.unit : '');
    }
    input.addEventListener('input', function () { paint(); if (o.onInput) o.onInput(parseFloat(input.value)); });
    paint();
    return {
      node: node, input: input,
      val: function () { return parseFloat(input.value); },
      set: function (v) { input.value = v; paint(); }
    };
  };

  U.select = function (o) {
    var opts = o.options.map(function (x) {
      return '<option value="' + x.v + '"' + (String(x.v) === String(o.value) ? ' selected' : '') + '>' + x.t + '</option>';
    }).join('');
    var node = U.h('<div class="ctrl"><label><span>' + o.label + '</span></label><select>' + opts + '</select></div>');
    var sel = node.querySelector('select');
    sel.addEventListener('change', function () {
      if (o.onChange) o.onChange(sel.value);
    });
    return { node: node, sel: sel, val: function () { return sel.value; }, set: function (v) { sel.value = v; } };
  };

  U.btn = function (text, cls, onClick) {
    var b = U.el('button', 'btn ' + (cls || ''), text);
    b.type = 'button';
    if (onClick) b.addEventListener('click', onClick);
    return b;
  };

  U.ro = function (label, unit) {
    var node = U.h('<div class="ro"><span>' + label + (unit ? ' (' + unit + ')' : '') + '</span><b>—</b></div>');
    var b = node.querySelector('b');
    return {
      node: node,
      set: function (v, ok) { b.textContent = v; b.className = ok ? 'ok' : ''; }
    };
  };

  U.field = function (o) {
    var node = U.h(
      '<div class="field"><label>' + o.label + '</label><div class="in">' +
      '<input type="text" inputmode="decimal" autocomplete="off" placeholder="' + (o.ph || '') + '">' +
      (o.unit ? '<em>' + o.unit + '</em>' : '') +
      '</div></div>'
    );
    var input = node.querySelector('input');
    return {
      node: node, input: input,
      val: function () { return U.num(input.value); },
      raw: function () { return input.value; },
      set: function (v) { input.value = v; }
    };
  };

  U.fb = function () {
    var node = U.el('div', 'fb');
    return {
      node: node,
      show: function (ok, msg, why) {
        node.className = 'fb show ' + (ok ? 'ok' : 'bad');
        node.innerHTML = '<b>' + msg + '</b>' + (why ? '<span class="why">' + why + '</span>' : '');
        node.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      },
      hide: function () { node.className = 'fb'; }
    };
  };

  /* ---------- table ---------- */
  U.table = function (cols, opts) {
    opts = opts || {};
    var head = '<tr>' + cols.map(function (c) {
      return '<th>' + c.t + (c.s ? '<small>' + c.s + '</small>' : '') + '</th>';
    }).join('') + '</tr>';
    var body = '';
    for (var i = 0; i < opts.rows; i++) {
      body += '<tr>' + cols.map(function (c, j) {
        return j === 0
          ? '<td class="lbl">' + (c.vals ? c.vals[i] : '') + '</td>'
          : '<td class="blank">—</td>';
      }).join('') + '</tr>';
    }
    if (opts.meanRow) {
      body += '<tr class="mean"><td class="lbl">' + opts.meanRow + '</td>' +
        cols.slice(1).map(function () { return '<td class="blank">—</td>'; }).join('') + '</tr>';
    }
    var node = U.h('<div class="tblwrap"><table class="tbl"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>');
    var rows = U.qa('tbody tr', node);
    return {
      node: node,
      row: function (i) { return rows[i]; },
      cell: function (r, c) { return rows[r].children[c]; },
      set: function (r, c, v, cls) {
        var td = rows[r].children[c];
        td.textContent = v;
        td.className = 'filled' + (cls ? ' ' + cls : '');
      },
      setRow: function (r, vals) {
        vals.forEach(function (v, k) { if (v != null) this.set(r, k + 1, v); }, this);
      },
      clear: function () {
        U.qa('td', node).forEach(function (td) {
          if (!td.classList.contains('lbl')) { td.textContent = '—'; td.className = 'blank'; }
        });
      }
    };
  };

  /* ---------- quiz ---------- */
  U.quiz = function (questions, labId) {
    var wrap = U.el('div', 'quiz');
    var answered = {};
    var st = U.store.get(labId);
    if (st.quiz && st.quiz.length === questions.length) answered = st.quiz.reduce(function (a, v, i) { a[i] = v; return a; }, {});

    questions.forEach(function (q, qi) {
      var box = U.el('div', 'q');
      box.appendChild(U.el('div', 'qt', (qi + 1) + '. ' + q.q));
      var opts = U.el('div', 'opts');
      q.a.forEach(function (txt, oi) {
        var b = U.el('button', 'opt', txt);
        b.type = 'button';
        b.addEventListener('click', function () {
          U.qa('.opt', opts).forEach(function (x) { x.disabled = true; });
          var right = oi === q.c;
          b.classList.add(right ? 'correct' : 'wrong');
          if (!right) U.qa('.opt', opts)[q.c].classList.add('correct');
          exp.classList.add('show');
          answered[qi] = right ? 1 : 0;
          var arr = [];
          for (var k = 0; k < questions.length; k++) arr[k] = answered[k] || 0;
          var allDone = arr.filter(function (x) { return x !== undefined; }).length === questions.length;
          U.store.set(labId, { quiz: arr, quizDone: allDone && arr.every(function (x) { return x === 1; }), touched: true });
          if (allDone) renderStrip();
        });
        opts.appendChild(b);
      });
      var exp = U.el('div', 'exp', '<b>Why?</b> ' + q.e);
      box.appendChild(opts);
      box.appendChild(exp);
      wrap.appendChild(box);
    });

    var strip = U.el('div', 'done-strip');
    function renderStrip() {
      var right = Object.keys(answered).filter(function (k) { return answered[k]; }).length;
      var total = questions.length;
      strip.innerHTML = '<span>Your score: <b>' + right + ' / ' + total + '</b></span>' +
        (right === total
          ? '<span>Experiment complete &check;</span>'
          : '<span>Try again: pick the correct answer.</span>');
    }
    if (Object.keys(answered).length) { renderStrip(); }
    wrap.appendChild(strip);
    return wrap;
  };

  /* ---------- svg helpers ---------- */
  U.svg = function (w, h, inner, style) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;' + (style || '') + '">' + inner + '</svg>';
  };
  U.polar = function (cx, cy, r, deg) {
    var a = U.deg(deg);
    return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) };
  };
  U.arrowDefs = function (id, color) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker></defs>';
  };

  /* ---------- plot ---------- */
  /* Plot: draws axes + points + optional best-fit line.
     o = {w,h,xmin,xmax,ymin,ymax,xlab,ylab,pts:[[x,y]],line:{a,b}|null,grid} */
  U.plot = function (o) {
    var w = o.w || 380, h = o.h || 260;
    var L = 52, R = 14, T = 14, B = 40;
    var pw = w - L - R, ph = h - T - B;
    var xmin = o.xmin, xmax = o.xmax, ymin = o.ymin, ymax = o.ymax;
    function X(x) { return L + (x - xmin) / (xmax - xmin) * pw; }
    function Y(y) { return T + ph - (y - ymin) / (ymax - ymin) * ph; }
    var s = '';
    s += '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fffdf7"/>';
    // grid
    var gx = o.xticks || 5, gy = o.yticks || 5;
    for (var i = 0; i <= gx; i++) {
      var x = xmin + (xmax - xmin) * i / gx;
      s += '<line x1="' + X(x) + '" y1="' + T + '" x2="' + X(x) + '" y2="' + (T + ph) + '" stroke="#e9dfc9" stroke-width="1"/>';
      s += '<text x="' + X(x) + '" y="' + (T + ph + 16) + '" font-size="10" fill="#6b7787" text-anchor="middle">' + U.g(x, 2) + '</text>';
    }
    for (var j = 0; j <= gy; j++) {
      var y = ymin + (ymax - ymin) * j / gy;
      s += '<line x1="' + L + '" y1="' + Y(y) + '" x2="' + (L + pw) + '" y2="' + Y(y) + '" stroke="#e9dfc9" stroke-width="1"/>';
      s += '<text x="' + (L - 6) + '" y="' + (Y(y) + 3) + '" font-size="10" fill="#6b7787" text-anchor="end">' + U.g(y, 2) + '</text>';
    }
    s += '<line x1="' + L + '" y1="' + (T + ph) + '" x2="' + (L + pw) + '" y2="' + (T + ph) + '" stroke="#17212f" stroke-width="1.4"/>';
    s += '<line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (T + ph) + '" stroke="#17212f" stroke-width="1.4"/>';
    s += '<text x="' + (L + pw / 2) + '" y="' + (h - 6) + '" font-size="10.5" fill="#17212f" text-anchor="middle">' + o.xlab + '</text>';
    s += '<text x="12" y="' + (T + ph / 2) + '" font-size="10.5" fill="#17212f" text-anchor="middle" transform="rotate(-90 12 ' + (T + ph / 2) + ')">' + o.ylab + '</text>';
    if (o.line) {
      var x1 = xmin, x2 = xmax;
      s += '<line x1="' + X(x1) + '" y1="' + Y(o.line.a * x1 + o.line.b) + '" x2="' + X(x2) + '" y2="' + Y(o.line.a * x2 + o.line.b) + '" stroke="#c9a227" stroke-width="2"/>';
    }
    (o.pts || []).forEach(function (p) {
      s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="3.6" fill="#0b1a2b" stroke="#e3c66d" stroke-width="1.4"/>';
    });
    return U.svg(w, h, s, 'max-height:300px');
  };

  U.linfit = function (pts) {
    var n = pts.length;
    if (n < 2) return null;
    var sx = 0, sy = 0, sxx = 0, sxy = 0;
    pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
    var d = n * sxx - sx * sx;
    if (Math.abs(d) < 1e-12) return null;
    var a = (n * sxy - sx * sy) / d;
    var b = (sy - a * sx) / n;
    return { a: a, b: b };
  };

  window.U = U;
  window.LABS = window.LABS || {};
})();
