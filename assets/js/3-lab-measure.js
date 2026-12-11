/* ============================================================
   Measurement experiments: vernier caliper + micrometer
   ============================================================ */
(function () {
  'use strict';
  var U = window.U, LABS = window.LABS;

  function debounce(fn, ms) {
    var t;
    return function () { clearTimeout(t); t = setTimeout(fn, ms); };
  }

  /* ============================================================
     1) القدمة ذات الورنية  —  L.C = 0.01 cm
     ============================================================ */
  LABS.vernier = {
    aim: 'Measure the length, width and height of a rectangular block with the vernier caliper, then compute its volume and density.',
    intro:
      '<p>The caliper reads a fraction of a millimetre. The main scale is graduated in millimetres (one small line = 1&nbsp;mm) and the vernier carries 10 divisions that cover 9&nbsp;mm, so one vernier division is 0.1&nbsp;mm shorter than one main-scale division. The least count is therefore <b>0.1&nbsp;mm = 0.01&nbsp;cm</b>.</p>' +
      '<p>To read it: note where the vernier zero falls on the main scale, that is the <b>MSR</b>. Then find the one vernier line that lines up exactly with a line on the main scale, its number is the <b>VSR</b>. The reading is MSR + (VSR &times; L.C).</p>' +
      '<div class="formula">L = MSR + (VSR &times; L.C) , L.C = 0.01 cm<br>V = l &times; b &times; h , &rho; = m / V<small>Lengths in cm, volume in cm&sup3;, density in g/cm&sup3;</small></div>' +
      '<p>Slide the jaw until it just touches the block, then read. A wrong reading gives a wrong volume and density, exactly as it would in the lab.</p>'+
      '<p class="arn">اسحب الفك لحد ما يلمس الجسم ثم اقرأ المقياس الرئيسي والورنية، والقراءة = MSR + (VSR × 0.01).</p>',
    quiz: [
      { q: 'The vernier zero stops just past 6.3 cm and vernier line 4 coincides with a main-scale line. With L.C = 0.01 cm, what is the reading?', a: ['6.34 cm', '6.4 cm', '6.43 cm', '6.3 cm'], c: 0, e: 'Reading = MSR + (VSR &times; L.C) = 6.3 + (4 &times; 0.01) = 6.34 cm.' },
      { q: 'Ten vernier divisions cover 9 mm of the main scale. What is the least count?', a: ['0.1 mm', '1 mm', '0.9 mm', '0.01 mm'], c: 0, e: 'L.C = (smallest main-scale division) &divide; (vernier divisions) = 1 mm &divide; 10 = 0.1 mm = 0.01 cm.' },
      { q: 'The block measures l = 6.34 cm, b = 4.12 cm, h = 2.87 cm. What is its volume?', a: ['74.97 cm³', '26.12 cm³', '13.33 cm³', '74.90 cm³'], c: 0, e: 'V = l &times; b &times; h = 6.34 &times; 4.12 &times; 2.87 = 74.97 cm&sup3;.' },
      { q: 'The block has mass 202.5 g and volume 74.97 cm&sup3;. What is its density?', a: ['2.70 g/cm³', '7.85 g/cm³', '1.00 g/cm³', '0.37 g/cm³'], c: 0, e: '&rho; = m &divide; V = 202.5 &divide; 74.97 = 2.70 g/cm&sup3;, which is the density of aluminium.' }
    ],
    mount: function (host) {
      var DIM = { l: { v: 6.34, ar: 'Length (l)' }, b: { v: 4.12, ar: 'Width (b)' }, h: { v: 2.87, ar: 'Height (h)' } };
      var MASS = 202.5;
      var st = { dim: 'l', gap: 0, rec: {} };

      host.innerHTML =
        '<div class="sim"><div class="stage"></div>' +
        '<div class="ctrls" id="vc"></div>' +
        '<div class="btns" id="vb"></div></div>' +
        '<div id="vt"></div>' +
        '<div class="ansrow" id="va" style="display:none">' +
        '<div class="field"><label>Volume V</label><div class="in"><input id="vvol" type="text" inputmode="decimal" placeholder=""><em>cm&sup3;</em></div></div>' +
        '<div class="field"><label>Density &rho; (mass ' + MASS + ' g)</label><div class="in"><input id="vrho" type="text" inputmode="decimal" placeholder=""><em>g/cm³</em></div></div>' +
        '</div>' +
        '<div class="btns" id="vb2" style="display:none"><button class="btn" id="vchk2" type="button">Check volume and density</button></div>' +
        '<div class="fb" id="vfb"></div>';

      var stage = host.querySelector('.stage');
      var ctrls = host.querySelector('#vc');
      var fbEl = host.querySelector('#vfb');
      var fb = { node: fbEl };
      function show(ok, msg, why) { fbEl.className = 'fb show ' + (ok ? 'ok' : 'bad'); fbEl.innerHTML = '<b>' + msg + '</b>' + (why ? '<span class="why">' + why + '</span>' : ''); }

      /* ---- table ---- */
      var cols = [
        { t: 'Dimension', s: 'Dimension' }, { t: 'MSR', s: 'cm' }, { t: 'VSR', s: 'div' },
        { t: 'VSR × L.C', s: 'cm' }, { t: 'Total reading', s: 'cm' }
      ];
      var tbl = U.table(cols, { rows: 3 });
      ['l', 'b', 'h'].forEach(function (k, i) { tbl.cell(i, 0).textContent = DIM[k].ar; });
      host.querySelector('#vt').appendChild(tbl.node);

      /* ---- controls ---- */
      var sel = U.select({
        label: 'Dimension you are measuring',
        value: 'l',
        options: [{ v: 'l', t: 'Length (l)' }, { v: 'b', t: 'Width (b)' }, { v: 'h', t: 'Height (h)' }],
        onChange: function (v) { st.dim = v; st.gap = 0; sl.set(8); draw(); }
      });
      var sl = U.slider({
        label: 'Open / close the jaw', min: 0, max: 8, step: 0.01, value: 8, unit: 'cm',
        fmt: function (v) { return U.f(v, 2); },
        onInput: function (v) { st.gap = v > DIM[st.dim].v ? v : (v > 0.08 ? DIM[st.dim].v : v); draw(); }
      });
      ctrls.appendChild(sel.node);
      ctrls.appendChild(sl.node);

      var msr = U.field({ label: 'MSR (main scale)', unit: 'cm' });
      var vsr = U.field({ label: 'VSR (vernier division)', unit: 'div' });
      var ansRow = U.el('div', 'ansrow');
      ansRow.appendChild(msr.node); ansRow.appendChild(vsr.node);
      host.querySelector('#vb').parentNode.insertBefore(ansRow, host.querySelector('#vb'));
      var recBtn = U.btn('Record reading', '', function () { record(); });
      host.querySelector('#vb').appendChild(recBtn);

      /* ---- drawing ---- */
      function draw() {
        var w = Math.max(300, stage.clientWidth || 340);
        var dim = DIM[st.dim].v;
        var gap = st.gap;
        var closed = gap > 0.08 && Math.abs(gap - dim) < 1e-9;
        var shown = closed ? dim : gap;

        /* overview */
        var H1 = 172, jx = 34, beamY = 100, beamH = 20;
        var px = (w - 130) / 8;             // px per cm on the beam
        var jawX = jx + 20 + shown * px;
        var oh = 20 + (DIM[st.dim].v / 6.34) * 14;
        var s1 = '<rect x="0" y="0" width="' + w + '" height="' + H1 + '" fill="#08111c"/>';
        s1 += '<rect x="' + jx + '" y="' + beamY + '" width="' + (w - jx - 24) + '" height="' + beamH + '" rx="4" fill="#1b3550" stroke="#2b435e"/>';
        for (var i = 0; i <= 8; i++) {
          var x = jx + 10 + i * px;
          s1 += '<line x1="' + x + '" y1="' + beamY + '" x2="' + x + '" y2="' + (beamY + 8) + '" stroke="#8fa4b9"/>';
          s1 += '<text x="' + x + '" y="' + (beamY + 32) + '" font-size="9.5" fill="#8fa4b9" text-anchor="middle">' + i + '</text>';
        }
        // object first, then the jaws clamp over its faces
        if (closed) {
          var ow = Math.max(2, shown * px);
          s1 += '<rect x="' + (jx + 10) + '" y="' + (beamY - oh) + '" width="' + ow + '" height="' + oh + '" rx="2" fill="#8a6f1e" stroke="#e3c66d" stroke-width="1"/>';
          s1 += '<text x="' + (jx + 10 + ow / 2) + '" y="' + (beamY - oh / 2 + 4) + '" font-size="10.5" fill="#f4e3b0" text-anchor="middle">' + U.f(shown, 2) + ' cm</text>';
        }
        // fixed jaw
        s1 += '<path d="M' + jx + ' ' + (beamY - 58) + ' h10 v58 h-10 z" fill="#dbe4ee"/>';
        s1 += '<path d="M' + jx + ' ' + (beamY - 58) + ' h10 v7 h16 v7 h-26 z" fill="#dbe4ee"/>';
        // sliding jaw
        s1 += '<g><path d="M' + jawX + ' ' + (beamY - 58) + ' h-10 v58 h10 z" fill="#e3c66d"/>' +
          '<path d="M' + jawX + ' ' + (beamY - 58) + ' h-10 v7 h-16 v7 h26 z" fill="#e3c66d"/>' +
          '<rect x="' + (jawX - 10) + '" y="' + (beamY + 3) + '" width="26" height="' + (beamH - 6) + '" rx="2" fill="#c9a227"/></g>';
        s1 += '<text x="' + (w - 22) + '" y="' + (beamY + 58) + '" font-size="10.5" fill="#8fa4b9" text-anchor="end">Main scale — centimetres</text>';
        if (!closed) s1 += '<text x="' + (w / 2) + '" y="22" font-size="11.5" fill="#9fb3c8" text-anchor="middle">Slide the jaw until it touches the block</text>';
        else s1 += '<text x="' + (w / 2) + '" y="22" font-size="11.5" fill="#6ee7a8" text-anchor="middle">Jaw in contact — read the main scale and the vernier</text>';

        /* zoom band */
        var H2 = 176, pxmm = w / 14.4, startmm = Math.floor(shown * 10) - 2;
        var xof = function (mm) { return 16 + (mm - startmm) * pxmm; };
        var s2 = '<rect x="0" y="0" width="' + w + '" height="' + H2 + '" fill="#08111c"/>';
        s2 += '<text x="16" y="15" font-size="11" fill="#9fb3c8">Main scale — millimetres</text>';
        // main scale: numbers above, ticks rising from the beam edge
        var baseY = 84;
        s2 += '<line x1="0" y1="' + baseY + '" x2="' + w + '" y2="' + baseY + '" stroke="#3a5570"/>';
        for (var m = startmm; m <= startmm + 13; m++) {
          if (m < 0) continue;
          var X = xof(m), big = (m % 10 === 0), mid = (m % 5 === 0);
          var len = big ? 30 : mid ? 24 : 18;
          s2 += '<line x1="' + X + '" y1="' + (baseY - len) + '" x2="' + X + '" y2="' + baseY + '" stroke="' + (big ? '#e6edf5' : '#93a7bb') + '" stroke-width="' + (big ? 1.8 : 1) + '"/>';
          s2 += '<text x="' + X + '" y="' + (baseY - len - 7) + '" font-size="' + (big ? 11 : 9.5) + '" fill="' + (big ? '#e6edf5' : '#93a7bb') + '" text-anchor="middle">' + m + '</text>';
        }
        // vernier sits right under the beam edge
        var v0 = xof(shown * 10), vw = 9 * pxmm;
        s2 += '<rect x="' + (v0 - 4) + '" y="' + (baseY + 2) + '" width="' + (vw + 8) + '" height="42" rx="3" fill="#1a2f45" stroke="#c9a227" stroke-width="1.2"/>';
        for (var k = 0; k <= 10; k++) {
          var vx = v0 + k * 0.9 * pxmm;
          s2 += '<line x1="' + vx + '" y1="' + (baseY + 5) + '" x2="' + vx + '" y2="' + (baseY + (k % 5 === 0 ? 36 : 30)) + '" stroke="' + (k % 5 === 0 ? '#e3c66d' : '#c9a227') + '" stroke-width="' + (k % 5 === 0 ? 1.6 : 1) + '"/>';
          if (k % 5 === 0) s2 += '<text x="' + vx + '" y="' + (baseY + 56) + '" font-size="10" fill="#e3c66d" text-anchor="middle">' + k + '</text>';
        }
        s2 += '<line x1="' + v0 + '" y1="' + (baseY - 34) + '" x2="' + v0 + '" y2="' + (baseY + 44) + '" stroke="#6ee7a8" stroke-width="1" stroke-dasharray="3 3" opacity="0.8"/>';
        s2 += '<text x="' + (w - 16) + '" y="' + (baseY + 76) + '" font-size="10.5" fill="#c9a227" text-anchor="end">Vernier — 10 divisions</text>';
        s2 += '<text x="16" y="' + (baseY + 76) + '" font-size="10.5" fill="#8fa4b9">Read where the vernier zero falls</text>';

        stage.innerHTML = U.svg(w, H1, s1) + U.svg(w, H2, s2, 'margin-top:6px');
      }

      function record() {
        var dim = DIM[st.dim].v;
        if (st.gap < 0.08) { show(false, 'Jaw still open', 'Slide the jaw until it touches the block first, then read.'); return; }
        var m = msr.val(), v = vsr.val();
        if (!isFinite(m) || !isFinite(v)) { show(false, 'Enter both readings', 'Enter MSR in cm and VSR as the vernier division number.'); return; }
        var msrTrue = Math.floor(dim * 10 + 1e-9) / 10;
        var vsrTrue = Math.round((dim - msrTrue) * 100 + 1e-9);
        if (Math.abs(m - msrTrue) > 0.001 || Math.round(v) !== vsrTrue) {
          show(false, 'That does not match the instrument',
            'Look at the main scale: the vernier zero falls just past ' + U.f(msrTrue, 1) + ' cm, and the coinciding vernier line is number ' + vsrTrue + '.');
          return;
        }
        var total = m + Math.round(v) * 0.01;
        var idx = ['l', 'b', 'h'].indexOf(st.dim);
        tbl.set(idx, 1, U.f(m, 2)); tbl.set(idx, 2, String(Math.round(v)));
        tbl.set(idx, 3, U.f(Math.round(v) * 0.01, 2)); tbl.set(idx, 4, U.f(total, 2));
        st.rec[st.dim] = total;
        msr.set(''); vsr.set('');
        show(true, 'Correct — ' + DIM[st.dim].ar + ' = ' + U.f(total, 2) + ' cm',
          'Reading = ' + U.f(m, 2) + ' + (' + Math.round(v) + ' × 0.01) = ' + U.f(total, 2) + ' cm.');
        if (Object.keys(st.rec).length === 3) {
          host.querySelector('#va').style.display = 'grid';
          host.querySelector('#vb2').style.display = 'flex';
          U.store.set('vernier', { touched: true, dims: st.rec });
        }
      }

      host.querySelector('#vchk2').addEventListener('click', function () {
        var V = host.querySelector('#vvol'), R = host.querySelector('#vrho');
        var vol = U.num(V.value), rho = U.num(R.value);
        var vTrue = st.rec.l * st.rec.b * st.rec.h, rTrue = MASS / vTrue;
        if (!isFinite(vol) || !isFinite(rho)) { show(false, 'Enter the volume and density', ''); return; }
        var ok1 = Math.abs(vol - vTrue) / vTrue < 0.01, ok2 = Math.abs(rho - rTrue) / rTrue < 0.015;
        if (ok1 && ok2) {
          show(true, 'Correct &check;  V = ' + U.f(vTrue, 2) + ' cm&sup3;, &rho; = ' + U.f(rTrue, 2) + ' g/cm³',
            'V = ' + U.f(st.rec.l, 2) + ' × ' + U.f(st.rec.b, 2) + ' × ' + U.f(st.rec.h, 2) + ' = ' + U.f(vTrue, 2) + ' cm&sup3;, and &rho; = ' + MASS + ' ÷ ' + U.f(vTrue, 2) + ' = ' + U.f(rTrue, 2) + ' g/cm³.');
          U.store.set('vernier', { touched: true, solved: true });
        } else {
          show(false, 'Not yet',
            'Volume = l &times; b &times; h = ' + U.f(vTrue, 2) + ' cm&sup3;, density = mass &divide; volume = ' + U.f(rTrue, 2) + ' g/cm&sup3;. Check your arithmetic.');
        }
      });

      var redraw = debounce(draw, 150);
      window.addEventListener('resize', redraw);
      draw();
    }
  };

  /* ============================================================
     2) الميكرومتر  —  L.C = 0.01 mm
     ============================================================ */
  LABS.micrometer = {
    aim: 'Measure the diameter of a steel sphere five times with the micrometer, then compute its volume and density.',
    intro:
      '<p>The micrometer is finer than the caliper: its least count is <b>0.01&nbsp;mm</b>. The sleeve is graduated in millimetres and half millimetres, and the thimble carries 50 divisions. One full turn of the thimble moves the spindle 0.5&nbsp;mm, so one division = 0.5 &divide; 50 = 0.01&nbsp;mm.</p>' +
      '<p>To read it: the <b>PSR</b> is the last graduation showing on the sleeve, in millimetres and including the half-millimetre mark, and the <b>HSR</b> is the number of the thimble division that sits on the reading line. Diameter = PSR + (HSR &times; 0.01).</p>' +
      '<div class="formula">d = PSR + (HSR &times; 0.01) mm<br>V = (&pi;/6) d&sup3; , &rho; = m / V<small>The volume formula needs d in cm, so convert from mm to cm before you compute</small></div>' +
      '<p>Close the micrometer on the sphere gently, never force it. Measure the diameter five times in different directions and use the mean.</p>'+
      '<p class="arn">اقفل على الكرة براحة من غير زيادة، وقِس القطر ٥ مرات في اتجاهات مختلفة واستخدم المتوسط.</p>',
    quiz: [
      { q: 'The sleeve reads 11.5 mm and thimble division 48 sits on the reading line. What is the diameter?', a: ['11.98 mm', '11.48 mm', '12.48 mm', '11.53 mm'], c: 0, e: 'd = PSR + (HSR &times; 0.01) = 11.5 + (48 &times; 0.01) = 11.98 mm.' },
      { q: 'The mean diameter is 11.984 mm. What is it in centimetres?', a: ['1.1984 cm', '11.984 cm', '0.11984 cm', '119.84 cm'], c: 0, e: '1 cm = 10 mm, so divide by ten: 11.984 &divide; 10 = 1.1984 cm.' },
      { q: 'A sphere of diameter 1.1984 cm. What is its volume? (V = &pi;d&sup3;/6)', a: ['0.901 cm³', '1.80 cm³', '7.22 cm³', '0.225 cm³'], c: 0, e: 'd&sup3; = 1.7214, so V = &pi; &times; 1.7214 &divide; 6 = 0.901 cm&sup3;.' },
      { q: 'The sphere has mass 7.07 g and volume 0.901 cm&sup3;. What is its density?', a: ['7.84 g/cm³', '2.70 g/cm³', '1.00 g/cm³', '0.13 g/cm³'], c: 0, e: '&rho; = 7.07 &divide; 0.901 = 7.84 g/cm&sup3;, the density of steel.' }
    ],
    mount: function (host) {
      var D = [11.98, 11.99, 12.00, 11.98, 11.97];   // mm
      var MASS = 7.07;
      var st = { trial: 0, spin: 0, locked: false, rec: [] };

      host.innerHTML =
        '<div class="sim"><div class="stage"></div><div class="ctrls" id="mc"></div><div class="btns" id="mb"></div></div>' +
        '<div id="mt"></div>' +
        '<div class="ansrow" id="ma" style="display:none">' +
        '<div class="field"><label>Mean diameter d</label><div class="in"><input id="md" type="text" inputmode="decimal"><em>cm</em></div></div>' +
        '<div class="field"><label>Volume V</label><div class="in"><input id="mv" type="text" inputmode="decimal"><em>cm&sup3;</em></div></div>' +
        '<div class="field"><label>Density &rho; (m = ' + MASS + ' g)</label><div class="in"><input id="mr" type="text" inputmode="decimal"><em>g/cm³</em></div></div>' +
        '</div>' +
        '<div class="btns" id="mb2" style="display:none"><button class="btn" id="mchk" type="button">Check the calculations</button></div>' +
        '<div class="fb" id="mfb"></div>';

      var stage = host.querySelector('.stage');
      var fbEl = host.querySelector('#mfb');
      function show(ok, msg, why) { fbEl.className = 'fb show ' + (ok ? 'ok' : 'bad'); fbEl.innerHTML = '<b>' + msg + '</b>' + (why ? '<span class="why">' + why + '</span>' : ''); }

      var tbl = U.table([
        { t: 'Trial', s: 'S.No' }, { t: 'PSR', s: 'mm' }, { t: 'HSR', s: 'div' },
        { t: 'HSR × 0.01', s: 'mm' }, { t: 'Diameter d', s: 'mm' }
      ], { rows: 5 });
      for (var i = 0; i < 5; i++) tbl.cell(i, 0).textContent = String(i + 1);
      host.querySelector('#mt').appendChild(tbl.node);

      var psr = U.field({ label: 'PSR (sleeve)', unit: 'mm' });
      var hsr = U.field({ label: 'HSR (thimble division)', unit: 'div' });
      var row = U.el('div', 'ansrow');
      row.appendChild(psr.node); row.appendChild(hsr.node);
      host.querySelector('#mb').parentNode.insertBefore(row, host.querySelector('#mb'));

      var sl = U.slider({
        label: 'Turn the thimble', min: 0, max: 50, step: 0.01, value: 50,
        fmt: function (v) { return U.g(v, 2) + ' div'; },
        onInput: function (v) { st.spin = v; draw(); }
      });
      var btnNext = U.btn('Next trial', 'ghost', function () {
        st.trial = (st.trial + 1) % 5; st.spin = 50; sl.set(50); draw();
        show(true, 'Trial ' + (st.trial + 1), 'Turn the thimble until it touches the sphere, then read.');
      });
      host.querySelector('#mc').appendChild(sl.node);
      host.querySelector('#mb').appendChild(U.btn('Record reading', '', record));
      host.querySelector('#mb').appendChild(btnNext);

      function draw() {
        var w = Math.max(300, stage.clientWidth || 340);
        var trueD = D[st.trial];
        var lastHalf = Math.floor(trueD / 0.5) * 0.5;
        var frac = trueD - lastHalf;
        var spin = st.spin;
        var closed = spin <= frac / 0.01 + 0.001;
        var pos = closed ? trueD : lastHalf + spin * 0.01;
        var curFrac = pos - lastHalf;

        var H = 200, pxmm = w / 15.5, startmm = Math.max(0, Math.floor(pos / 0.5) * 0.5 - 5.5);
        var X = function (mm) { return 16 + (mm - startmm) * pxmm; };
        var s = '<rect x="0" y="0" width="' + w + '" height="' + H + '" fill="#08111c"/>';
        s += '<text x="16" y="17" font-size="11" fill="#9fb3c8">Sleeve — mm and half mm</text>';
        s += '<text x="' + (w - 16) + '" y="17" font-size="10.5" fill="#e3c66d" text-anchor="end">Reading line below</text>';
        s += '<rect x="10" y="26" width="' + (w - 20) + '" height="50" rx="5" fill="#16283c" stroke="#2b435e"/>';
        for (var m = startmm; m <= startmm + 15; m += 0.5) {
          if (m > pos + 1e-9) continue;
          var x = X(m), isMM = Math.abs(m - Math.round(m)) < 1e-6;
          s += '<line x1="' + x + '" y1="' + (isMM ? 52 : 60) + '" x2="' + x + '" y2="74" stroke="' + (isMM ? '#e6edf5' : '#93a7bb') + '" stroke-width="' + (isMM ? 1.5 : 1) + '"/>';
          if (isMM) s += '<text x="' + x + '" y="47" font-size="9.5" fill="#c3d0de" text-anchor="middle">' + m + '</text>';
        }
        s += '<line x1="10" y1="76" x2="' + (w - 10) + '" y2="76" stroke="#e3c66d" stroke-width="1.6"/>';

        // thimble drum (50 divisions)
        var bx0 = 16, bx1 = w - 16, bw = bx1 - bx0;
        s += '<text x="16" y="100" font-size="11" fill="#e3c66d">Thimble — 50 divisions, 0.01 mm each</text>';
        s += '<rect x="' + bx0 + '" y="108" width="' + bw + '" height="44" rx="4" fill="#16283c" stroke="#2b435e"/>';
        for (var k = 0; k <= 50; k++) {
          var tx = bx0 + k / 50 * bw;
          var big = (k % 5 === 0);
          s += '<line x1="' + tx + '" y1="110" x2="' + tx + '" y2="' + (big ? 140 : 130) + '" stroke="' + (big ? '#e3c66d' : '#c9a227') + '" stroke-width="' + (big ? 1.4 : 0.9) + '"/>';
          if (big) s += '<text x="' + tx + '" y="152" font-size="8.5" fill="#c9a227" text-anchor="middle">' + k + '</text>';
        }
        var drumX = bx0 + (curFrac / 0.01) / 50 * bw;
        s += '<line x1="' + drumX + '" y1="102" x2="' + drumX + '" y2="160" stroke="#6ee7a8" stroke-width="1.6"/>';
        s += '<path d="M' + (drumX - 4.5) + ' 102 L' + (drumX + 4.5) + ' 102 L' + drumX + ' 109 z" fill="#6ee7a8"/>';
        s += '<text x="' + (w / 2) + '" y="' + (H - 8) + '" font-size="11" fill="' + (closed ? '#6ee7a8' : '#9fb3c8') + '" text-anchor="middle">' +
          (closed ? 'Spindle touching the sphere — read both scales' : 'Turn the thimble until the spindle touches the sphere') + '</text>';
        stage.innerHTML = U.svg(w, H, s);
      }

      function record() {
        var trueD = D[st.trial];
        var lastHalf = Math.floor(trueD / 0.5) * 0.5;
        var frac = trueD - lastHalf;
        if (st.spin > frac / 0.01 + 0.001) { show(false, 'The spindle is not touching yet', 'Turn a little more until it touches, then read.'); return; }
        var p = psr.val(), h = hsr.val();
        if (!isFinite(p) || !isFinite(h)) { show(false, 'Enter both readings', 'Enter PSR in mm and HSR as the division number.'); return; }
        if (Math.abs(p - lastHalf) > 0.001 || Math.round(h) !== Math.round(frac * 100)) {
          show(false, 'That does not match',
            'The sleeve stops at ' + U.g(lastHalf, 1) + ' mm, and the division on the reading line is ' + Math.round(frac * 100) + '.');
          return;
        }
        var d = p + Math.round(h) * 0.01;
        tbl.set(st.trial, 1, U.g(p, 1)); tbl.set(st.trial, 2, String(Math.round(h)));
        tbl.set(st.trial, 3, U.f(Math.round(h) * 0.01, 2)); tbl.set(st.trial, 4, U.f(d, 2));
        st.rec[st.trial] = d;
        psr.set(''); hsr.set('');
        show(true, 'Correct — trial ' + (st.trial + 1) + ': d = ' + U.f(d, 2) + ' mm',
          'd = ' + U.g(p, 1) + ' + (' + Math.round(h) + ' × 0.01) = ' + U.f(d, 2) + ' mm.');
        if (Object.keys(st.rec).length === 5) {
          host.querySelector('#ma').style.display = 'grid';
          host.querySelector('#mb2').style.display = 'flex';
        }
      }

      host.querySelector('#mchk').addEventListener('click', function () {
        var mean = D.reduce(function (a, b) { return a + b; }, 0) / 5;   // mm
        var dcm = mean / 10;
        var V = Math.PI * Math.pow(dcm, 3) / 6;
        var rho = MASS / V;
        var a = U.num(host.querySelector('#md').value), b = U.num(host.querySelector('#mv').value), c = U.num(host.querySelector('#mr').value);
        if (!isFinite(a) || !isFinite(b) || !isFinite(c)) { show(false, 'Finish the calculations', ''); return; }
        var ok = Math.abs(a - dcm) / dcm < 0.01 && Math.abs(b - V) / V < 0.02 && Math.abs(c - rho) / rho < 0.03;
        if (ok) {
          show(true, 'Correct &check;  d = ' + U.f(dcm, 4) + ' cm, V = ' + U.f(V, 3) + ' cm&sup3;, &rho; = ' + U.f(rho, 2) + ' g/cm³',
            'Mean = ' + U.f(mean, 3) + ' mm = ' + U.f(dcm, 4) + ' cm. V = &pi;d&sup3;/6 = ' + U.f(V, 3) + ' cm&sup3;. &rho; = ' + MASS + ' ÷ ' + U.f(V, 3) + ' = ' + U.f(rho, 2) + ' g/cm³.');
          U.store.set('micrometer', { touched: true, solved: true });
        } else {
          show(false, 'Not yet',
            'Mean = ' + U.f(mean, 3) + ' mm = ' + U.f(dcm, 4) + ' cm, volume = ' + U.f(V, 3) + ' cm&sup3;, density = ' + U.f(rho, 2) + ' g/cm&sup3;. Check that you converted mm to cm before the volume.');
        }
      });

      window.addEventListener('resize', debounce(draw, 150));
      draw();
    }
  };
})();
