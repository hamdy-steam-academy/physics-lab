/* ============================================================
   Electricity: Ohm's law + resistors in series + the oscilloscope
   ============================================================ */
(function () {
  'use strict';
  var U = window.U, LABS = window.LABS;
  function debounce(fn, ms) { var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; }

  /* ---------- simple circuit drawing ---------- */
  function circuit(w, o) {
    var H = 276, x0 = 40, x1 = w - 40, y0 = 98, y1 = 220;
    var s = '<defs>' +
      '<linearGradient id="brd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14283c"/><stop offset="1" stop-color="#0b1826"/></linearGradient>' +
      '<linearGradient id="cop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a94a"/><stop offset="0.5" stop-color="#b8862c"/><stop offset="1" stop-color="#8a6320"/></linearGradient>' +
      '<radialGradient id="mf" cx="0.5" cy="0.35" r="0.8"><stop offset="0" stop-color="#f7f2e4"/><stop offset="1" stop-color="#cfc6ae"/></radialGradient>' +
      '</defs>';
    // bench board
    s += '<rect x="0" y="0" width="' + w + '" height="' + H + '" fill="url(#brd)"/>';
    s += '<rect x="10" y="10" width="' + (w - 20) + '" height="' + (H - 20) + '" rx="10" fill="none" stroke="#1e3a55"/>';
    // copper leads with rounded corners
    var lead = 'fill="none" stroke="url(#cop)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
    s += '<path d="M' + (x0) + ' ' + (y0) + ' H' + (x1) + ' V' + (y1) + ' H' + (x0) + ' V' + (y0) + '" ' + lead + '/>';
    // cell on the left edge
    var by = (y0 + y1) / 2;
    s += '<rect x="' + (x0 - 9) + '" y="' + (by - 30) + '" width="18" height="60" rx="3" fill="#0d1a27"/>';
    s += '<rect x="' + (x0 - 6) + '" y="' + (by - 26) + '" width="12" height="52" rx="2" fill="#22384f" stroke="#3d5876"/>';
    s += '<rect x="' + (x0 - 3) + '" y="' + (by - 22) + '" width="6" height="44" rx="1.5" fill="#2f4d6b"/>';
    s += '<line x1="' + (x0 - 12) + '" y1="' + (by - 16) + '" x2="' + (x0 + 12) + '" y2="' + (by - 16) + '" stroke="#e3c66d" stroke-width="3.4"/>';
    s += '<line x1="' + (x0 - 12) + '" y1="' + (by + 16) + '" x2="' + (x0 + 12) + '" y2="' + (by + 16) + '" stroke="#e3c66d" stroke-width="3.4"/>';
    s += '<line x1="' + (x0 - 7) + '" y1="' + (by - 2) + '" x2="' + (x0 + 7) + '" y2="' + (by - 2) + '" stroke="#c9a227" stroke-width="2"/>';
    s += '<line x1="' + (x0 - 7) + '" y1="' + (by + 6) + '" x2="' + (x0 + 7) + '" y2="' + (by + 6) + '" stroke="#c9a227" stroke-width="2"/>';
    s += '<text x="' + (x0 - 18) + '" y="' + (by + 4) + '" font-size="11" fill="#e3c66d" text-anchor="end">' + o.vsupply + ' V</text>';
    s += '<text x="' + (x0 - 18) + '" y="' + (by + 17) + '" font-size="8.5" fill="#7f93a8" text-anchor="end">cell</text>';

    // resistors on the top edge
    var cx = w / 2;
    var n = o.res.length, rw = 58, gap = 24;
    var totalW = n * rw + (n - 1) * gap;
    var sx = cx - totalW / 2;
    var bands = ['#6b4a1f', '#2c2c2c', '#8a2f22', '#c9a227'];
    o.res.forEach(function (r, i) {
      var x = sx + i * (rw + gap);
      s += '<rect x="' + x + '" y="' + (y0 - 14) + '" width="' + rw + '" height="28" rx="9" fill="#efe6cf" stroke="#b9ac8d"/>';
      for (var bi = 0; bi < 4; bi++) {
        var bc = r.bands ? r.bands[bi] : bands[(bi + i) % 4];
        s += '<rect x="' + (x + 8 + bi * 9) + '" y="' + (y0 - 14) + '" width="5" height="28" fill="' + bc + '" opacity="0.85"/>';
      }
      s += '<rect x="' + x + '" y="' + (y0 - 14) + '" width="' + rw + '" height="28" rx="9" fill="none" stroke="#b9ac8d"/>';
      s += '<text x="' + (x + rw / 2) + '" y="' + (y0 + 27) + '" font-size="10.5" fill="#e3c66d" text-anchor="middle">' + r.label + '</text>';
      s += '<text x="' + (x + rw / 2) + '" y="' + (y0 + 42) + '" font-size="9.5" fill="#8fa4b9" text-anchor="middle">' + (r.sub || '') + '</text>';
    });

    // meter face helper
    function meter(mx, my, letter, reading, tint, pos, needle) {
      var g = '';
      g += '<circle cx="' + mx + '" cy="' + my + '" r="21" fill="url(#mf)" stroke="#8d8672" stroke-width="1.4"/>';
      g += '<circle cx="' + mx + '" cy="' + my + '" r="17" fill="none" stroke="#b9ac8d" stroke-width="0.8"/>';
      g += '<path d="M' + (mx - 13) + ' ' + (my + 4) + ' A 15 15 0 0 1 ' + (mx + 13) + ' ' + (my + 4) + '" fill="none" stroke="' + tint + '" stroke-width="1.6" opacity="0.75"/>';
      for (var k = 0; k <= 4; k++) {
        var ang = Math.PI * (1 + k / 4);
        var r1 = 13, r2 = k % 2 ? 10.5 : 8.5;
        g += '<line x1="' + (mx + r1 * Math.cos(ang)) + '" y1="' + (my + 4 + r1 * Math.sin(ang) * -1 * -1) + '" x2="' + (mx + r2 * Math.cos(ang)) + '" y2="' + (my + 4 + r2 * Math.sin(ang)) + '" stroke="#6b6552" stroke-width="0.8"/>';
      }
      var na = Math.PI * (1.75 - 1.5 * Math.max(0, Math.min(1, needle)));
      g += '<line x1="' + mx + '" y1="' + (my + 4) + '" x2="' + (mx + 14 * Math.cos(na)) + '" y2="' + (my + 4 + 14 * Math.sin(na)) + '" stroke="' + tint + '" stroke-width="1.5" stroke-linecap="round"/>';
      g += '<circle cx="' + mx + '" cy="' + (my + 4) + '" r="1.8" fill="' + tint + '"/>';
      g += '<text x="' + mx + '" y="' + (my - 8) + '" font-size="9" fill="#4b4636" text-anchor="middle" font-weight="700">' + letter + '</text>';
      g += '<text x="' + mx + '" y="' + (my + (pos === 'above' ? -28 : 36)) + '" font-size="11" fill="' + tint + '" text-anchor="middle">' + reading + '</text>';
      return g;
    }

    // ammeter in the right lead
    var ay = (y0 + y1) / 2;
    s += '<rect x="' + (x1 - 24) + '" y="' + (ay - 24) + '" width="48" height="48" fill="url(#brd)"/>';
    s += meter(x1, ay - 2, 'A', o.amp, '#7fb2e5', 'below', o.needleA != null ? o.needleA : 0.5);

    // voltmeter across the resistors
    var vy = y0 - 44;
    var tapL = sx + 6, tapR = sx + totalW - 6;
    var vlead = 'fill="none" stroke="#6ee7a8" stroke-width="1.6" stroke-linecap="round" opacity="0.85"';
    s += '<path d="M' + tapL + ' ' + y0 + ' V' + vy + ' H' + (cx - 24) + '" ' + vlead + '/>';
    s += '<path d="M' + tapR + ' ' + y0 + ' V' + vy + ' H' + (cx + 24) + '" ' + vlead + '/>';
    s += '<circle cx="' + tapL + '" cy="' + y0 + '" r="3" fill="#6ee7a8"/>';
    s += '<circle cx="' + tapR + '" cy="' + y0 + '" r="3" fill="#6ee7a8"/>';
    s += '<rect x="' + (cx - 24) + '" y="' + (vy - 22) + '" width="48" height="48" fill="url(#brd)"/>';
    s += meter(cx, vy - 2, 'V', o.volt, '#6ee7a8', 'above', o.needleV != null ? o.needleV : 0.5);
    return U.svg(w, H, s);
  }

  /* ============================================================
     Ohm's law
     ============================================================ */
  LABS.ohm = {
    aim: 'Verify Ohm\'s law and find the value of an unknown resistance.',
    intro:
      '<p>Ohm\'s law: the current through a resistor is proportional to the voltage across it, provided the temperature stays constant. The ratio V/I is constant, and that constant is the resistance R.</p>' +
      '<p>You have a box of unknown resistance and an adjustable supply. Change the voltage, read the voltmeter and the ammeter, compute R = V/I each time, then plot V against I: the slope of the line is R.</p>' +
      '<div class="formula">V = I R , R = V / I , Slope S = V / I = R<small>Voltage on the vertical axis, current on the horizontal one; a straight line proves R is constant</small></div>' +
      '<p>Change the box and the current changes at once, which shows the current depends on the resistance as well as on the voltage.</p>'+
      '<p class="arn">التيار يتناسب طرديًا مع الجهد عند ثبات المقاومة، والنسبة V ÷ I هي المقاومة.</p>',
    quiz: [
      { q: 'A voltage of 6 V drives a current of 0.24 A. What is the resistance?', a: ['25 Ω', '0.04 Ω', '6.24 Ω', '4 Ω'], c: 0, e: 'R = V/I = 6 &divide; 0.24 = 25 &Omega;.' },
      { q: 'If you double the voltage across the same resistor, the current...', a: ['doubles', 'halves', 'stays the same', 'goes up four times'], c: 0, e: 'I = V/R, so doubling V at constant R doubles I. That is exactly what the straight V-I line shows.' },
      { q: 'The slope of the V-I line is 40 Ω. What current does 12 V drive?', a: ['0.30 A', '3.33 A', '480 A', '0.03 A'], c: 0, e: 'I = V/R = 12 &divide; 40 = 0.30 A.' },
      { q: 'How is the ammeter connected in the circuit?', a: ['in series with the resistor', 'in parallel with the resistor', 'in parallel after the battery', 'it is not connected'], c: 0, e: 'The ammeter measures the current flowing through it, so it must sit in the same path, in series. It is the voltmeter that goes in parallel.' }
    ],
    mount: function (host) {
      var BOXES = { a: 10, b: 25, c: 40 };
      var SUP = [2, 4, 6, 10];
      var st = { box: 'b', R: 25, sup: 2, rec: {} };

      host.innerHTML =
        '<div class="sim"><div class="stage"></div><div class="ctrls" id="oc"></div>' +
        '<div class="readout" id="or"></div><div class="btns" id="ob"></div></div>' +
        '<div id="ot"></div>' +
        '<div class="graphbox" id="og" style="display:none"></div>' +
        '<div class="ansrow" id="oa" style="display:none">' +
        '<div class="field"><label>Slope S from the graph</label><div class="in"><input id="os" type="text" inputmode="decimal"><em>&Omega;</em></div></div>' +
        '<div class="field"><label>Resistance R</label><div class="in"><input id="orr" type="text" inputmode="decimal"><em>&Omega;</em></div></div>' +
        '</div>' +
        '<div class="btns" id="ob2" style="display:none"><button class="btn" id="ochk" type="button">Check R</button></div>' +
        '<div class="fb" id="ofb"></div>';

      var stage = host.querySelector('.stage');
      var fbEl = host.querySelector('#ofb');
      function show(ok, msg, why) { fbEl.className = 'fb show ' + (ok ? 'ok' : 'bad'); fbEl.innerHTML = '<b>' + msg + '</b>' + (why ? '<span class="why">' + why + '</span>' : ''); }

      var tbl = U.table([{ t: 'Supply', s: 'volt' }, { t: 'V', s: 'volt' }, { t: 'I', s: 'ampere' }, { t: 'R = V/I', s: 'ohm' }], { rows: 4 });
      SUP.forEach(function (v, i) { tbl.cell(i, 0).textContent = String(v); });
      host.querySelector('#ot').appendChild(tbl.node);

      var boxSel = U.select({
        label: 'Unknown resistance box', value: 'b',
        options: [{ v: 'a', t: 'Box A' }, { v: 'b', t: 'Box B' }, { v: 'c', t: 'Box C' }],
        onChange: function (v) {
          st.box = v; st.R = BOXES[v]; st.rec = {}; tbl.clear();
          SUP.forEach(function (s, i) { tbl.cell(i, 0).textContent = String(s); });
          host.querySelector('#oa').style.display = 'none';
          host.querySelector('#ob2').style.display = 'none';
          host.querySelector('#og').style.display = 'none';
          draw(); show(true, 'New box selected — start the readings again', '');
        }
      });
      var supSel = U.select({
        label: 'Supply voltage', value: '2',
        options: SUP.map(function (v) { return { v: String(v), t: v + ' V' }; }),
        onChange: function (v) { st.sup = +v; draw(); }
      });
      host.querySelector('#oc').appendChild(boxSel.node);
      host.querySelector('#oc').appendChild(supSel.node);

      var roI = U.ro('Ammeter I', 'A'), roV = U.ro('Voltmeter V', 'V');
      host.querySelector('#or').appendChild(roI.node);
      host.querySelector('#or').appendChild(roV.node);

      host.querySelector('#ob').appendChild(U.btn('Record reading', '', function () {
        var I = st.sup / st.R;
        var i = SUP.indexOf(st.sup);
        tbl.set(i, 1, U.f(st.sup, 0)); tbl.set(i, 2, U.f(I, 2)); tbl.set(i, 3, U.f(st.sup / I, 1));
        st.rec[st.sup] = I;
        show(true, 'Recorded: V = ' + st.sup + ' V, I = ' + U.f(I, 2) + ' A, R = ' + U.f(st.sup / I, 1) + ' &Omega;', 'R = V &divide; I.');
        if (Object.keys(st.rec).length === 4) {
          host.querySelector('#oa').style.display = 'grid';
          host.querySelector('#ob2').style.display = 'flex';
          drawGraph();
        }
      }));

      function drawGraph() {
        var pts = SUP.map(function (v) { return [st.rec[v], v]; });   // x=I, y=V
        var box = host.querySelector('#og');
        box.style.display = 'block';
        box.innerHTML = '<div style="font-size:12.5px;color:#42505f;padding:4px 6px 0">V against I — the slope is the resistance</div>' +
          U.plot({ w: 400, h: 250, xmin: 0, xmax: 1.1, ymin: 0, ymax: 12, xlab: 'I (A)', ylab: 'V (volt)', pts: pts, line: U.linfit(pts) });
      }

      host.querySelector('#ochk').addEventListener('click', function () {
        var s = U.num(host.querySelector('#os').value), r = U.num(host.querySelector('#orr').value);
        if (!isFinite(s) || !isFinite(r)) { show(false, 'Enter the slope and R', ''); return; }
        if (Math.abs(s - st.R) / st.R < 0.05 && Math.abs(r - st.R) / st.R < 0.05) {
          show(true, 'Correct &check;  R = ' + st.R + ' &Omega;',
            'Slope from the graph = &Delta;V/&Delta;I = ' + st.R + ' &Omega;, and every row gives the same R = V/I. This box is ' + st.R + ' &Omega;.');
          U.store.set('ohm', { touched: true, solved: true });
        } else {
          show(false, 'Not yet', 'Take two points on the line and divide &Delta;V by &Delta;I. It should come out as ' + st.R + ' &Omega; (any row also gives R = V/I).');
        }
      });

      function draw() {
        var w = Math.max(300, stage.clientWidth || 340);
        var I = st.sup / st.R;
        stage.innerHTML = circuit(w, {
          vsupply: st.sup,
          res: [{ label: 'R?', sub: 'unknown' }],
          amp: U.f(I, 2) + ' A',
          volt: U.f(st.sup, 1) + ' V',
          needleA: Math.min(1, I / 1),
          needleV: Math.min(1, st.sup / 12)
        });
        roI.set(U.f(I, 2)); roV.set(U.f(st.sup, 1));
      }
      window.addEventListener('resize', debounce(draw, 150));
      draw();
    }
  };

  /* ============================================================
     Resistors in series — 10 + 15 = 25 ohm
     ============================================================ */
  LABS.resistors = {
    aim: 'Find the equivalent resistance of two resistors in series and compare it with their sum.',
    intro:
      '<p>In series the same current passes through both resistors, and the supply voltage divides between them. The equivalent resistance is their sum: R<sub>s</sub> = R<sub>1</sub> + R<sub>2</sub>.</p>' +
      '<p>To measure it: put the two in series, change the supply voltage, read the total V and the current I, compute R<sub>s</sub> = V/I each time and take the mean. Compare that with the sum printed on the two resistors.</p>' +
      '<div class="formula">R<sub>s</sub> = R<sub>1</sub> + R<sub>2</sub> = V / I<small>V is the total voltage across both resistors and I is the current through them</small></div>' +
      '<p>Notice that the current falls as the total resistance rises at the same voltage, which is what the table shows.</p>'+
      '<p class="arn">على التوالي التيار واحد، والمقاومة المكافئة = مجموع المقاومتين، والمتوسط V ÷ I لازم يساوي المجموع.</p>',
    quiz: [
      { q: 'Two resistors, 10 Ω and 15 Ω, in series. What is the equivalent resistance?', a: ['25 Ω', '6 Ω', '5 Ω', '150 Ω'], c: 0, e: 'In series you add: R<sub>s</sub> = 10 + 15 = 25 &Omega;.' },
      { q: '12 V across a pair whose total is 25 Ω. What is the current?', a: ['0.48 A', '2.08 A', '300 A', '0.80 A'], c: 0, e: 'I = V/R = 12 &divide; 25 = 0.48 A, the same current in both resistors.' },
      { q: 'If the same two were in parallel instead, what would the equivalent resistance be?', a: ['6 Ω', '25 Ω', '12.5 Ω', '0.17 Ω'], c: 0, e: 'In parallel: 1/R = 1/10 + 1/15 = 0.1667, so R = 6 &Omega;, smaller than the smaller resistor.' },
      { q: 'In series, the voltage across the larger resistor is...', a: ['larger', 'smaller', 'the same', 'zero'], c: 0, e: 'V = IR and the current is the same, so the larger resistance carries the larger voltage.' }
    ],
    mount: function (host) {
      var R1 = 10, R2 = 15, RS = R1 + R2;
      var SUP = [4, 12, 16, 20];
      var st = { sup: 4, rec: {} };

      host.innerHTML =
        '<div class="sim"><div class="stage"></div><div class="ctrls" id="rc"></div>' +
        '<div class="readout" id="rr"></div><div class="btns" id="rb"></div></div>' +
        '<div id="rt"></div>' +
        '<div class="ansrow" id="ra" style="display:none">' +
        '<div class="field"><label>Equivalent resistance R<sub>s</sub></label><div class="in"><input id="rsv" type="text" inputmode="decimal"><em>&Omega;</em></div></div>' +
        '<div class="field"><label>Sum of the two</label><div class="in"><input id="rsum" type="text" inputmode="decimal"><em>&Omega;</em></div></div>' +
        '</div>' +
        '<div class="btns" id="rb2" style="display:none"><button class="btn" id="rchk" type="button">Check</button></div>' +
        '<div class="fb" id="rfb"></div>';

      var stage = host.querySelector('.stage');
      var fbEl = host.querySelector('#rfb');
      function show(ok, msg, why) { fbEl.className = 'fb show ' + (ok ? 'ok' : 'bad'); fbEl.innerHTML = '<b>' + msg + '</b>' + (why ? '<span class="why">' + why + '</span>' : ''); }

      var tbl = U.table([{ t: 'Supply', s: 'volt' }, { t: 'V', s: 'volt' }, { t: 'I', s: 'ampere' }, { t: 'R<sub>s</sub> = V/I', s: 'ohm' }], { rows: 4, meanRow: 'Mean' });
      SUP.forEach(function (v, i) { tbl.cell(i, 0).textContent = String(v); });
      host.querySelector('#rt').appendChild(tbl.node);

      var supSel = U.select({
        label: 'Supply voltage', value: '4',
        options: SUP.map(function (v) { return { v: String(v), t: v + ' V' }; }),
        onChange: function (v) { st.sup = +v; draw(); }
      });
      host.querySelector('#rc').appendChild(supSel.node);

      var roI = U.ro('Current I', 'A'), roV = U.ro('Voltage V', 'V');
      host.querySelector('#rr').appendChild(roI.node);
      host.querySelector('#rr').appendChild(roV.node);

      host.querySelector('#rb').appendChild(U.btn('Record reading', '', function () {
        var I = st.sup / RS, i = SUP.indexOf(st.sup);
        tbl.set(i, 1, String(st.sup)); tbl.set(i, 2, U.f(I, 2)); tbl.set(i, 3, U.f(st.sup / I, 1));
        st.rec[st.sup] = st.sup / I;
        var vals = Object.keys(st.rec).map(function (k) { return st.rec[k]; });
        if (vals.length) tbl.set(4, 3, U.f(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length, 1));
        show(true, 'Recorded: V = ' + st.sup + ' V, I = ' + U.f(I, 2) + ' A, R<sub>s</sub> = ' + U.f(st.sup / I, 1) + ' &Omega;', '');
        if (vals.length === 4) {
          host.querySelector('#ra').style.display = 'grid';
          host.querySelector('#rb2').style.display = 'flex';
        }
      }));

      host.querySelector('#rchk').addEventListener('click', function () {
        var a = U.num(host.querySelector('#rsv').value), b = U.num(host.querySelector('#rsum').value);
        if (!isFinite(a) || !isFinite(b)) { show(false, 'Enter both values', ''); return; }
        if (Math.abs(a - RS) < 1.2 && Math.abs(b - RS) < 0.2) {
          show(true, 'Correct &check;  R<sub>s</sub> = ' + RS + ' &Omega; = ' + R1 + ' + ' + R2,
            'The mean V/I from the table is ' + RS + ' &Omega;, the same as the sum of the two resistors, which is what series connection predicts.');
          U.store.set('resistors', { touched: true, solved: true });
        } else {
          show(false, 'Not yet', 'The mean should be ' + RS + ' &Omega;, and the two add up to ' + R1 + ' + ' + R2 + ' = ' + RS + ' &Omega;.');
        }
      });

      function draw() {
        var w = Math.max(300, stage.clientWidth || 340);
        var I = st.sup / RS;
        stage.innerHTML = circuit(w, {
          vsupply: st.sup,
          res: [{ label: 'R₁', sub: R1 + ' Ω', bands: ['#6b4a1f', '#1c1c1c', '#1c1c1c', '#c9a227'] },
                { label: 'R₂', sub: R2 + ' Ω', bands: ['#6b4a1f', '#2f6b3a', '#1c1c1c', '#c9a227'] }],
          amp: U.f(I, 2) + ' A',
          volt: U.f(st.sup, 1) + ' V',
          needleA: Math.min(1, I / 1),
          needleV: Math.min(1, st.sup / 12)
        });
        roI.set(U.f(I, 2)); roV.set(U.f(st.sup, 1));
      }
      window.addEventListener('resize', debounce(draw, 150));
      draw();
    }
  };

  /* ============================================================
     The oscilloscope
     ============================================================ */
  LABS.oscilloscope = {
    aim: 'Measure the amplitude, the period and the frequency of a wave on the oscilloscope.',
    intro:
      '<p>The oscilloscope draws voltage against time on a screen divided into squares. Two controls matter: <b>volts/div</b> sets the value of one vertical square and <b>time/div</b> sets the time of one horizontal square.</p>' +
      '<p>Amplitude = squares from the centre line to the peak &times; volts/div. Period = squares for one whole wave &times; time/div. Frequency = 1 &divide; period.</p>' +
      '<div class="formula">A = (div) &times; (volts/div) , T = (div) &times; (time/div)<br>f = 1 / T<small>Watch the time unit: 1 ms = 0.001 s</small></div>' +
      '<p>Adjust the two controls until one or two whole waves sit clearly on the screen, then read.</p>'+
      '<p class="arn">السعة = المربعات من الخط الأوسط للقمة × الفولت/قسمة، والزمن الدوري = مربعات الموجة الكاملة × الزمن/قسمة.</p>',
    quiz: [
      { q: 'The peak sits 2.5 squares above the centre line and volts/div = 2 V. What is the amplitude?', a: ['5 V', '2.5 V', '1.25 V', '10 V'], c: 0, e: 'A = squares &times; volts/div = 2.5 &times; 2 = 5 V.' },
      { q: 'One whole wave spans 4 squares and time/div = 0.5 ms. What is the period?', a: ['2 ms', '0.5 ms', '4 ms', '8 ms'], c: 0, e: 'T = 4 &times; 0.5 ms = 2 ms = 0.002 s.' },
      { q: 'If the period is 2 ms, what is the frequency?', a: ['500 Hz', '50 Hz', '2000 Hz', '0.5 Hz'], c: 0, e: 'f = 1/T = 1 &divide; 0.002 = 500 Hz.' },
      { q: 'If you increase time/div, what happens to the trace?', a: ['it stretches horizontally and fewer waves fit', 'it grows vertically', 'nothing changes', 'it disappears'], c: 0, e: 'Time/div stretches the horizontal axis, so one cycle covers more squares and fewer cycles fit on the same screen.' }
    ],
    mount: function (host) {
      var SIGS = [{ A: 3, f: 250 }, { A: 2, f: 500 }, { A: 4, f: 200 }, { A: 2.5, f: 1000 }];
      var VPD = [0.5, 1, 2, 5], TPD = [0.1, 0.2, 0.5, 1, 2];
      var st = { sig: 0, vpd: 2, tpd: 1 };

      host.innerHTML =
        '<div class="sim"><div class="stage"></div><div class="ctrls" id="sc"></div>' +
        '<div class="btns" id="sb"></div>' +
        '<div class="ansrow" id="sa">' +
        '<div class="field"><label>Amplitude A</label><div class="in"><input id="sA" type="text" inputmode="decimal"><em>V</em></div></div>' +
        '<div class="field"><label>Period T</label><div class="in"><input id="sT" type="text" inputmode="decimal"><em>ms</em></div></div>' +
        '<div class="field"><label>Frequency f</label><div class="in"><input id="sF" type="text" inputmode="decimal"><em>Hz</em></div></div>' +
        '</div>' +
        '<div class="btns"><button class="btn" id="schk" type="button">Check the reading</button>' +
        '<button class="btn ghost" id="snew" type="button">New signal</button></div></div>' +
        '<div class="fb" id="sfb"></div>';

      var stage = host.querySelector('.stage');
      var fbEl = host.querySelector('#sfb');
      function show(ok, msg, why) { fbEl.className = 'fb show ' + (ok ? 'ok' : 'bad'); fbEl.innerHTML = '<b>' + msg + '</b>' + (why ? '<span class="why">' + why + '</span>' : ''); }

      var vsel = U.select({
        label: 'Volts / div', value: '2',
        options: VPD.map(function (v) { return { v: String(v), t: v + ' V/div' }; }),
        onChange: function (v) { st.vpd = +v; draw(); }
      });
      var tsel = U.select({
        label: 'Time / div', value: '1',
        options: TPD.map(function (v) { return { v: String(v), t: v + ' ms/div' }; }),
        onChange: function (v) { st.tpd = +v; draw(); }
      });
      host.querySelector('#sc').appendChild(vsel.node);
      host.querySelector('#sc').appendChild(tsel.node);
      host.querySelector('#sb').appendChild(U.btn('AUTO set-up', 'ghost', function () {
        var sg = SIGS[st.sig];
        var best = 0.5, bestScore = 1e9;
        TPD.forEach(function (t) {
          var per = (1 / sg.f) * 1000 / t;   // div per period
          var sc = Math.abs(per - 4);
          if (sc < bestScore) { bestScore = sc; best = t; }
        });
        st.tpd = best; tsel.set(String(best));
        var vbest = 0.5, vScore = 1e9;
        VPD.forEach(function (v) {
          var amp = sg.A / v;
          var sc = Math.abs(amp - 2);
          if (sc < vScore) { vScore = sc; vbest = v; }
        });
        st.vpd = vbest; vsel.set(String(vbest));
        draw();
      }));

      host.querySelector('#snew').addEventListener('click', function () {
        st.sig = (st.sig + 1) % SIGS.length;
        draw();
        show(true, 'A new signal is on the screen', 'Set both controls from the start.');
      });

      host.querySelector('#schk').addEventListener('click', function () {
        var sg = SIGS[st.sig];
        var T = 1000 / sg.f;   // ms
        var a = U.num(host.querySelector('#sA').value), t = U.num(host.querySelector('#sT').value), f = U.num(host.querySelector('#sF').value);
        if (!isFinite(a) || !isFinite(t) || !isFinite(f)) { show(false, 'Complete all three readings', ''); return; }
        var ok = Math.abs(a - sg.A) / sg.A < 0.12 && Math.abs(t - T) / T < 0.12 && Math.abs(f - sg.f) / sg.f < 0.12;
        if (ok) {
          show(true, 'Correct &check;  A = ' + U.g(sg.A, 2) + ' V, T = ' + U.g(T, 3) + ' ms, f = ' + sg.f + ' Hz',
            'Amplitude = ' + U.g(sg.A / st.vpd, 2) + ' squares &times; ' + st.vpd + ' V = ' + U.g(sg.A, 2) + ' V. Period = ' + U.g(T / st.tpd, 2) + ' squares &times; ' + st.tpd + ' ms = ' + U.g(T, 3) + ' ms, so f = 1 &divide; ' + U.g(T / 1000, 4) + ' = ' + sg.f + ' Hz.');
          U.store.set('oscilloscope', { touched: true, solved: true });
        } else {
          show(false, 'That does not match',
            'The answer: amplitude ' + U.g(sg.A, 2) + ' V, period ' + U.g(T, 3) + ' ms, frequency ' + sg.f + ' Hz. Check that you multiplied the squares by the right control value.');
        }
      });

      function draw() {
        var w = Math.max(300, stage.clientWidth || 340);
        var sg = SIGS[st.sig];
        var cols = 10, rows = 8, pad = 8;
        var gw = w - pad * 2, gh = Math.min(300, gw * 0.8);
        var cw = gw / cols, ch = gh / rows;
        var s = '<rect x="0" y="0" width="' + w + '" height="' + (gh + pad * 2) + '" fill="#08111c"/>';
        s += '<rect x="' + pad + '" y="' + pad + '" width="' + gw + '" height="' + gh + '" fill="#0a1a12" stroke="#2b435e"/>';
        for (var i = 1; i < cols; i++) s += '<line x1="' + (pad + i * cw) + '" y1="' + pad + '" x2="' + (pad + i * cw) + '" y2="' + (pad + gh) + '" stroke="#1d3a2c"/>';
        for (var j = 1; j < rows; j++) s += '<line x1="' + pad + '" y1="' + (pad + j * ch) + '" x2="' + (pad + gw) + '" y2="' + (pad + j * ch) + '" stroke="#1d3a2c"/>';
        for (var i2 = 0; i2 <= cols; i2 += 5) s += '<line x1="' + (pad + i2 * cw) + '" y1="' + pad + '" x2="' + (pad + i2 * cw) + '" y2="' + (pad + gh) + '" stroke="#2b5540"/>';
        // trace
        var mid = pad + gh / 2;
        var ampDiv = sg.A / st.vpd, perDiv = (1000 / sg.f) / st.tpd;
        var d = '';
        for (var x = 0; x <= gw; x += 1.5) {
          var divx = x / cw;
          var y = mid - ampDiv * ch * Math.sin(2 * Math.PI * divx / perDiv);
          if (y < pad) y = pad; if (y > pad + gh) y = pad + gh;
          d += (d ? ' L' : 'M') + (pad + x).toFixed(1) + ' ' + y.toFixed(1);
        }
        s += '<path d="' + d + '" fill="none" stroke="#6ee7a8" stroke-width="1.8" stroke-linejoin="round"/>';
        s += '<text x="' + (pad + 4) + '" y="' + (pad + gh - 6) + '" font-size="10" fill="#4e8a68">' + st.vpd + ' V/div · ' + st.tpd + ' ms/div</text>';
        s += '<text x="' + (w - pad - 4) + '" y="' + (pad + 13) + '" font-size="10" fill="#4e8a68" text-anchor="end">CH1</text>';
        stage.innerHTML = U.svg(w, gh + pad * 2, s);
      }
      window.addEventListener('resize', debounce(draw, 150));
      draw();
    }
  };
})();
