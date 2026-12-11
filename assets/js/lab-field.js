/* ============================================================
   Fields and fluids: equipotential lines + viscosity + surface tension
   ============================================================ */
(function () {
  'use strict';
  var U = window.U, LABS = window.LABS;
  function debounce(fn, ms) { var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; }

  /* ============================================================
     Equipotential lines
     ============================================================ */
  LABS.equipotential = {
    aim: 'Map the equipotential lines in the electric field between two electrodes.',
    intro:
      '<p>Between two electrodes in a water tank the potential varies from point to point. An <b>equipotential line</b> joins the points that share one potential: slide the probe along it and the voltmeter does not change.</p>' +
      '<p>The lines crowd together near the electrodes and spread out in the middle, and the field lines always cross them at right angles.</p>' +
      '<div class="formula">V = constant along an equipotential line<br>E &perp; equipotential line<small>The step between neighbouring lines is fixed, so the field is strongest where the lines crowd together</small></div>' +
      '<p>Drag the probe inside the tank, watch the voltmeter, and record four points on each potential level.</p>'+
      '<p class="arn">خط الجهد المتساوي كل نقطه عليه لها نفس القراءة، وخطوط المجال تقطعه بزاوية قائمة.</p>',
    quiz: [
      { q: 'If you slide the probe along an equipotential line, the voltmeter reading...', a: ['does not change', 'increases', 'decreases', 'reads zero'], c: 0, e: 'That is the definition of an equipotential line: every point on it has the same potential, so the difference is zero.' },
      { q: 'At what angle do equipotential lines cross the field lines?', a: ['a right angle', '45&deg;', 'they run parallel', 'they never cross'], c: 0, e: 'The field points along the fastest change of potential, which is perpendicular to the line of constant potential.' },
      { q: 'Where the equipotential lines crowd together, the field...', a: ['is stronger', 'is weaker', 'is unchanged', 'is zero'], c: 0, e: 'E = &Delta;V/&Delta;x, so the same potential step over a shorter distance means a larger field, which is what happens near the electrodes.' },
      { q: 'What is the potential halfway between two identical electrodes at +5 V and &minus;5 V?', a: ['zero', '+5 V', '&minus;5 V', '10 V'], c: 0, e: 'The midpoint is equidistant from both electrodes, so its potential is zero: that is the zero-potential line.' }
    ],
    mount: function (host) {
      var LEVELS = [1, 2, 3, 4];
      var RE = 1.5, XE = 7, V0 = 5;
      var K = V0 / (1 / RE - 1 / (2 * XE - RE));
      var st = { lvl: 1, px: 0, py: 0, rec: {}, cur: { x: 0, y: 0 } };

      host.innerHTML =
        '<div class="sim"><div class="stage" id="eqstage"></div><div class="ctrls" id="ec"></div>' +
        '<div class="readout" id="er"></div><div class="btns" id="eb"></div></div>' +
        '<div id="et"></div><div class="fb" id="efb"></div>';

      var stage = host.querySelector('.stage');
      var fbEl = host.querySelector('#efb');
      function show(ok, msg, why) { fbEl.className = 'fb show ' + (ok ? 'ok' : 'bad'); fbEl.innerHTML = '<b>' + msg + '</b>' + (why ? '<span class="why">' + why + '</span>' : ''); }

      var tbl = U.table([
        { t: 'V', s: 'Volt' }, { t: 'X₁ , Y₁', s: 'cm' }, { t: 'X₂ , Y₂', s: 'cm' }, { t: 'X₃ , Y₃', s: 'cm' }, { t: 'X₄ , Y₄', s: 'cm' }
      ], { rows: 4 });
      LEVELS.forEach(function (l, i) { tbl.cell(i, 0).textContent = String(l); });
      host.querySelector('#et').appendChild(tbl.node);

      var lsel = U.select({
        label: 'Target potential level', value: '1',
        options: LEVELS.map(function (l) { return { v: String(l), t: l + ' V' }; }),
        onChange: function (v) { st.lvl = +v; draw(); }
      });
      host.querySelector('#ec').appendChild(lsel.node);

      var roV = U.ro('Voltmeter', 'V'), roP = U.ro('Position', 'cm');
      host.querySelector('#er').appendChild(roV.node);
      host.querySelector('#er').appendChild(roP.node);

      host.querySelector('#eb').appendChild(U.btn('Record the point', '', function () {
        var V = potential(st.cur.x, st.cur.y);
        var got = (st.rec[st.lvl] || []).length;
        if (got >= 4) { show(false, 'That level is complete', 'Pick another potential level.'); return; }
        if (Math.abs(V - st.lvl) > 0.3) {
          show(false, 'The probe is not on the line', 'The voltmeter reads ' + U.f(V, 2) + ' V and you need ' + st.lvl + ' V. Move the probe until the reading comes close to ' + st.lvl + '.');
          return;
        }
        st.rec[st.lvl] = (st.rec[st.lvl] || []).concat([[st.cur.x, st.cur.y]]);
        tbl.set(st.lvl - 1, got + 1, '(' + U.f(st.cur.x, 1) + ' , ' + U.f(st.cur.y, 1) + ')');
        draw();
        var total = LEVELS.reduce(function (a, l) { return a + (st.rec[l] || []).length; }, 0);
        show(true, 'Point recorded on the ' + st.lvl + ' V line (' + total + '/16)', total === 16 ? 'All four lines are done, look at the map.' : '');
        if (total === 16) U.store.set('equipotential', { touched: true, solved: true });
      }));

      function potential(x, y) {
        var rA = Math.hypot(x - XE, y), rB = Math.hypot(x + XE, y);
        rA = Math.max(rA, RE); rB = Math.max(rB, RE);
        return K * (1 / rA - 1 / rB);
      }

      var W = 0, H = 0;
      function geom() {
        W = Math.max(280, stage.clientWidth || 340);
        H = W * 0.62;
      }
      function toPx(x, y) { return { x: (x + 10) / 20 * W, y: (7 - y) / 14 * H }; }
      function toCm(px, py) { return { x: px / W * 20 - 10, y: 7 - py / H * 14 }; }

      function draw() {
        geom();
        var s = '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#071019"/>';
        // tank
        s += '<rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="6" fill="#0c2233" stroke="#2b435e"/>';
        // grid every 2 cm
        for (var gx = -8; gx <= 8; gx += 2) {
          var p = toPx(gx, 0);
          s += '<line x1="' + p.x + '" y1="2" x2="' + p.x + '" y2="' + (H - 2) + '" stroke="#16324a"/>';
        }
        for (var gy = -6; gy <= 6; gy += 2) {
          var q = toPx(0, gy);
          s += '<line x1="2" y1="' + q.y + '" x2="' + (W - 2) + '" y2="' + q.y + '" stroke="#16324a"/>';
        }
        // electrodes
        [-XE, XE].forEach(function (ex) {
          var e = toPx(ex, 0);
          s += '<circle cx="' + e.x + '" cy="' + e.y + '" r="' + (RE / 20 * W) + '" fill="' + (ex > 0 ? '#c9a227' : '#7fb2e5') + '" opacity="0.85"/>';
          s += '<text x="' + e.x + '" y="' + (e.y - (RE / 20 * W) - 5) + '" font-size="9.5" fill="' + (ex > 0 ? '#e3c66d' : '#7fb2e5') + '" text-anchor="middle">' + (ex > 0 ? '+5 V' : '−5 V') + '</text>';
        });
        // recorded curves
        LEVELS.forEach(function (l) {
          var pts = st.rec[l] || [];
          if (!pts.length) return;
          pts.forEach(function (pt) {
            var p = toPx(pt[0], pt[1]);
            s += '<circle cx="' + p.x + '" cy="' + p.y + '" r="3.4" fill="#6ee7a8" stroke="#0b1a2b"/>';
          });
          if (pts.length >= 2) {
            var sorted = pts.slice().sort(function (a, b) { return b[1] - a[1]; });
            var d = '';
            sorted.forEach(function (pt, i) {
              var p = toPx(pt[0], pt[1]);
              d += (i ? ' L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1);
            });
            s += '<path d="' + d + '" fill="none" stroke="#6ee7a8" stroke-width="1.6" opacity="0.75"/>';
            var mid = toPx(sorted[0][0], sorted[0][1]);
            s += '<text x="' + (mid.x) + '" y="' + (mid.y - 8) + '" font-size="9.5" fill="#6ee7a8" text-anchor="middle">' + l + ' V</text>';
          }
        });
        // probe
        var pp = toPx(st.cur.x, st.cur.y);
        s += '<line x1="' + pp.x + '" y1="' + (pp.y - 14) + '" x2="' + pp.x + '" y2="' + (pp.y + 14) + '" stroke="#fff" stroke-width="1.2"/>';
        s += '<line x1="' + (pp.x - 14) + '" y1="' + pp.y + '" x2="' + (pp.x + 14) + '" y2="' + pp.y + '" stroke="#fff" stroke-width="1.2"/>';
        s += '<circle cx="' + pp.x + '" cy="' + pp.y + '" r="4" fill="#fff"/>';
        s += '<text x="' + (W - 8) + '" y="' + (H - 8) + '" font-size="9" fill="#5c7187" text-anchor="end">Drag the probe</text>';
        stage.innerHTML = U.svg(W, H, s);

        var V = potential(st.cur.x, st.cur.y);
        roV.set(U.f(V, 2), Math.abs(V - st.lvl) <= 0.3);
        roP.set('(' + U.f(st.cur.x, 1) + ' , ' + U.f(st.cur.y, 1) + ')');
      }

      var dragging = false;
      function move(ev) {
        var svg = stage.querySelector('svg');
        if (!svg) return;
        var r = svg.getBoundingClientRect();
        var t = (ev.touches && ev.touches[0]) || ev;
        var px = (t.clientX - r.left) / r.width * W;
        var py = (t.clientY - r.top) / r.height * H;
        var c = toCm(px, py);
        c.x = Math.max(-9.6, Math.min(9.6, Math.round(c.x * 10) / 10));
        c.y = Math.max(-6.6, Math.min(6.6, Math.round(c.y * 10) / 10));
        st.cur = c;
        draw();
      }
      stage.addEventListener('pointerdown', function (e) { dragging = true; try { stage.setPointerCapture(e.pointerId); } catch (err) {} move(e); e.preventDefault(); });
      stage.addEventListener('pointermove', function (e) { if (dragging) { move(e); e.preventDefault(); } });
      stage.addEventListener('pointerup', function () { dragging = false; });
      stage.addEventListener('pointercancel', function () { dragging = false; });

      window.addEventListener('resize', debounce(draw, 150));
      draw();
    }
  };

  /* ============================================================
     Viscosity — Stokes method
     ============================================================ */
  LABS.viscosity = {
    aim: 'Find the coefficient of viscosity of glycerine by Stokes&rsquo; method.',
    intro:
      '<p>A ball falling in a viscous liquid speeds up until it reaches a steady <b>terminal velocity</b>, where its weight equals the upthrust plus the viscous drag given by Stokes&rsquo; law.</p>' +
      '<div class="formula">v = D / t , F = 6&pi;&eta; r v<br>&eta; = 2 g (&rho;<sub>s</sub> &minus; &rho;<sub>L</sub>) / (9 S) , S = v / r&sup2;<small>&eta; in poise when r is in cm, v in cm/s, densities in g/cm&sup3; and g = 980 cm/s&sup2;</small></div>' +
      '<p>Time the ball between two marks a distance D apart. Repeat with balls of different radius and plot v against r&sup2;: you get a straight line through the origin whose slope S gives &eta;.</p>' +
      '<p>The upper mark sits well below the surface so the ball has reached terminal velocity before you start timing.</p>'+
      '<p class="arn">قِس زمن السقوط بين العلامتين، والسرعة الحدية تتناسب مع مربع نصف القطر.</p>',
    quiz: [
      { q: 'A ball of radius 0.1 cm falls 50 cm in 29.6 s. What is its terminal velocity?', a: ['1.69 cm/s', '29.6 cm/s', '0.17 cm/s', '169 cm/s'], c: 0, e: 'v = D/t = 50 &divide; 29.6 = 1.69 cm/s.' },
      { q: 'In the same liquid, doubling the radius makes the terminal velocity...', a: ['four times larger', 'twice as large', 'half as large', 'unchanged'], c: 0, e: 'Stokes gives v &prop; r&sup2;, so twice the radius means four times the velocity, which is why v against r&sup2; is a straight line.' },
      { q: 'The time for a larger ball to fall the same distance is...', a: ['shorter', 'longer', 'the same', 'zero'], c: 0, e: 'A larger ball falls faster (v &prop; r&sup2;), so it covers the same distance in less time.' },
      { q: 'Why is r&sup2; plotted horizontally instead of r?', a: ['because v &prop; r&sup2; gives a straight line of constant slope', 'because r&sup2; is easier to draw', 'because the time &prop; r&sup2;', 'there is no difference'], c: 0, e: 'v and r&sup2; are linearly related, so the slope is constant at 2g&Delta;&rho;/9&eta; and &eta; follows from it. Plotting v against r would give a curve, not a line.' }
    ],
    mount: function (host) {
      var D = 50, RHOS = 7.86, RHOL = 1.26, G = 980, ETA = 8.5;
      var BALLS = [0.10, 0.225, 0.325];
      var st = { ball: 0, y: 0, running: false, speed: 1, t: 0, tDone: null, rec: {} };

      host.innerHTML =
        '<div class="sim"><div class="stage"></div><div class="ctrls" id="vc"></div>' +
        '<div class="readout" id="vr"></div><div class="btns" id="vb"></div></div>' +
        '<div id="vt"></div>' +
        '<div class="graphbox" id="vg" style="display:none"></div>' +
        '<div class="ansrow" id="va" style="display:none">' +
        '<div class="field"><label>Slope S from the graph</label><div class="in"><input id="vS" type="text" inputmode="decimal"><em>cm&#8315;&sup1;s&#8315;&sup1;</em></div></div>' +
        '<div class="field"><label>Viscosity &eta;</label><div class="in"><input id="vE" type="text" inputmode="decimal"><em>poise</em></div></div>' +
        '</div>' +
        '<div class="btns" id="vb2" style="display:none"><button class="btn" id="vchk" type="button">Check &eta;</button></div>' +
        '<div class="fb" id="vfb"></div>';

      var stage = host.querySelector('.stage');
      var fbEl = host.querySelector('#vfb');
      function show(ok, msg, why) { fbEl.className = 'fb show ' + (ok ? 'ok' : 'bad'); fbEl.innerHTML = '<b>' + msg + '</b>' + (why ? '<span class="why">' + why + '</span>' : ''); }

      var tbl = U.table([
        { t: 'Ball', s: 'no' }, { t: 'r', s: 'cm' }, { t: 'r&sup2;', s: 'cm&sup2;' }, { t: 't', s: 's' }, { t: 'v = D/t', s: 'cm/s' }
      ], { rows: 3 });
      BALLS.forEach(function (r, i) { tbl.cell(i, 0).textContent = String(i + 1); tbl.cell(i, 1).textContent = U.g(r, 3); });
      host.querySelector('#vt').appendChild(tbl.node);

      var bsel = U.select({
        label: 'Ball radius', value: '0',
        options: BALLS.map(function (r, i) { return { v: String(i), t: 'r = ' + U.g(r, 3) + ' cm' }; }),
        onChange: function (v) { st.ball = +v; reset(); }
      });
      var spd = U.select({
        label: 'Playback speed', value: '1',
        options: [{ v: '1', t: '1&times;' }, { v: '2', t: '2&times;' }, { v: '4', t: '4&times;' }],
        onChange: function (v) { st.speed = +v; }
      });
      host.querySelector('#vc').appendChild(bsel.node);
      host.querySelector('#vc').appendChild(spd.node);

      var roT = U.ro('Stopwatch', 's'), roVv = U.ro('Velocity', 'cm/s');
      host.querySelector('#vr').appendChild(roT.node);
      host.querySelector('#vr').appendChild(roVv.node);

      host.querySelector('#vb').appendChild(U.btn('Release the ball', '', function () { reset(); st.running = true; st.t = 0; st.tDone = null; last = 0; requestAnimationFrame(loop); }));
      host.querySelector('#vb').appendChild(U.btn('Record the time', 'ghost', function () {
        if (st.tDone == null) { show(false, 'The stopwatch is still running', 'Wait until the ball passes the second mark.'); return; }
        var r = BALLS[st.ball], v = D / st.tDone;
        var i = st.ball;
        tbl.set(i, 2, U.f(r * r, 4)); tbl.set(i, 3, U.f(st.tDone, 2)); tbl.set(i, 4, U.f(v, 2));
        st.rec[r] = v;
        show(true, 'Recorded: r = ' + U.g(r, 3) + ' cm, t = ' + U.f(st.tDone, 2) + ' s, v = ' + U.f(v, 2) + ' cm/s', 'v = D &divide; t.');
        if (Object.keys(st.rec).length === 3) {
          host.querySelector('#va').style.display = 'grid';
          host.querySelector('#vb2').style.display = 'flex';
          drawGraph();
        }
      }));

      function reset() { st.y = 0; st.t = 0; st.running = false; st.tDone = null; roT.set('—'); roVv.set('—'); draw(); }

      function drawGraph() {
        var pts = BALLS.map(function (r) { return [r * r, st.rec[r]]; });
        var box = host.querySelector('#vg');
        box.style.display = 'block';
        box.innerHTML = '<div style="font-size:12.5px;color:#42505f;padding:4px 6px 0">v against r&sup2; — the slope S gives &eta;</div>' +
          U.plot({ w: 400, h: 250, xmin: 0, xmax: 0.12, ymin: 0, ymax: 20, xlab: 'r² (cm²)', ylab: 'v (cm/s)', pts: pts, line: U.linfit(pts) });
      }

      host.querySelector('#vchk').addEventListener('click', function () {
        var S = 2 * G * (RHOS - RHOL) / (9 * ETA);
        var s = U.num(host.querySelector('#vS').value), e = U.num(host.querySelector('#vE').value);
        if (!isFinite(s) || !isFinite(e)) { show(false, 'Enter the slope and &eta;', ''); return; }
        if (Math.abs(s - S) / S < 0.06 && Math.abs(e - ETA) / ETA < 0.08) {
          show(true, 'Correct &check;  S = ' + U.f(S, 1) + ' cm&#8315;&sup1;s&#8315;&sup1;, &eta; = ' + U.f(ETA, 1) + ' poise',
            'η = 2g(ρs − ρL)/(9S) = 2×980×6.6 ÷ (9×' + U.f(S, 1) + ') = ' + U.f(ETA, 1) + ' poise = ' + U.f(ETA / 10, 2) + ' Pa·s.');
          U.store.set('viscosity', { touched: true, solved: true });
        } else {
          show(false, 'Not yet',
            'The slope should be ' + U.f(S, 1) + ' cm&#8315;&sup1;s&#8315;&sup1; and &eta; = 2g(&rho;<sub>s</sub> &minus; &rho;<sub>L</sub>)/(9S) = ' + U.f(ETA, 1) + ' poise. Check that v was divided by r&sup2; in cm, not in mm.');
        }
      });

      var last = 0;
      function loop(ts) {
        if (!st.running) return;
        if (!last) last = ts || 0;
        var dt = Math.min(0.05, ((ts || 0) - last) / 1000) * st.speed;
        last = ts || 0;
        if (dt < 0) dt = 0;
        var r = BALLS[st.ball];
        var v = 2 * r * r * G * (RHOS - RHOL) / (9 * ETA);   // cm/s
        var tStart = 5, tEnd = tStart + 50 / v;               // 5 cm to reach mark A, then 50 cm to B
        st.t += dt;
        if (st.t >= tEnd) {
          st.t = tEnd; st.running = false; st.tDone = 50 / v; st.y = 55;
          roT.set(U.f(st.tDone, 2)); roVv.set(U.f(v, 2));
          draw(); return;
        }
        st.y = v * st.t;
        if (st.t >= tStart) roT.set(U.f(st.t - tStart, 2));
        draw();
        requestAnimationFrame(loop);
      }

      function draw() {
        var w = Math.max(300, stage.clientWidth || 340), H = 320;
        var tubeTop = 26, tubeBot = H - 40, tubeH = tubeBot - tubeTop;
        var cmToPx = tubeH / 60;              // tube 0..60 cm
        var cx = w * 0.42, tw = Math.min(70, w * 0.22);
        var s = '<defs>' +
          '<linearGradient id="glass" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0" stop-color="#8fb9a6" stop-opacity="0.35"/><stop offset="0.22" stop-color="#e8f5ee" stop-opacity="0.55"/>' +
          '<stop offset="0.55" stop-color="#7fb09a" stop-opacity="0.4"/><stop offset="1" stop-color="#33574a" stop-opacity="0.55"/></linearGradient>' +
          '<linearGradient id="gly" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0" stop-color="#2f6b4d"/><stop offset="0.3" stop-color="#5fa37c"/><stop offset="1" stop-color="#265741"/></linearGradient>' +
          '<radialGradient id="steel" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#f4f7fa"/><stop offset="0.6" stop-color="#b9c4cf"/><stop offset="1" stop-color="#6f7d8b"/></radialGradient>' +
          '</defs>';
        s += '<rect x="0" y="0" width="' + w + '" height="' + H + '" fill="#08111c"/>';
        // stand
        s += '<rect x="' + (cx - tw / 2 - 26) + '" y="' + (tubeTop + 4) + '" width="26" height="8" rx="3" fill="#22384f" stroke="#3d5876"/>';
        s += '<rect x="' + (cx - tw / 2 - 20) + '" y="' + (tubeTop + 10) + '" width="6" height="' + (tubeH - 20) + '" fill="#1a2c3f"/>';
        s += '<rect x="' + (cx - tw / 2 - 34) + '" y="' + (tubeBot - 6) + '" width="60" height="9" rx="4" fill="#22384f" stroke="#3d5876"/>';
        // glass tube with glycerine
        s += '<rect x="' + (cx - tw / 2) + '" y="' + tubeTop + '" width="' + tw + '" height="' + tubeH + '" rx="7" fill="url(#gly)" stroke="#3d5876"/>';
        s += '<rect x="' + (cx - tw / 2) + '" y="' + tubeTop + '" width="' + tw + '" height="' + tubeH + '" rx="7" fill="url(#glass)" stroke="#9fc4b4" stroke-opacity="0.6"/>';
        s += '<ellipse cx="' + cx + '" cy="' + (tubeTop + 5) + '" rx="' + (tw / 2 - 3) + '" ry="4" fill="#7fb09a" opacity="0.55"/>';
        s += '<rect x="' + (cx - tw / 2 + 5) + '" y="' + (tubeTop + 8) + '" width="4" height="' + (tubeH - 16) + '" rx="2" fill="#e8f5ee" opacity="0.22"/>';
        // marks at 5 and 55 cm
        [5, 55].forEach(function (cm, i) {
          var y = tubeTop + cm * cmToPx;
          s += '<line x1="' + (cx - tw / 2 - 8) + '" y1="' + y + '" x2="' + (cx + tw / 2 + 8) + '" y2="' + y + '" stroke="#e3c66d" stroke-width="1.6"/>';
          s += '<text x="' + (cx + tw / 2 + 12) + '" y="' + (y + 4) + '" font-size="9.5" fill="#e3c66d">' + (i === 0 ? 'A' : 'B') + '</text>';
        });
        // ball
        var r = BALLS[st.ball];
        var by = tubeTop + Math.min(59, st.y) * cmToPx;
        var br = Math.max(4, r * 26);
        s += '<circle cx="' + cx + '" cy="' + by + '" r="' + br + '" fill="url(#steel)" stroke="#5c6b7c"/>';
        s += '<circle cx="' + (cx - br * 0.3) + '" cy="' + (by - br * 0.3) + '" r="' + (br * 0.3) + '" fill="#ffffff" opacity="0.55"/>';
        // ruler
        var rx = w - 54;
        s += '<rect x="' + rx + '" y="' + tubeTop + '" width="26" height="' + tubeH + '" fill="#16283c" stroke="#2b435e" rx="3"/>';
        for (var c = 0; c <= 60; c += 10) {
          var yy = tubeTop + c * cmToPx;
          s += '<line x1="' + rx + '" y1="' + yy + '" x2="' + (rx + 12) + '" y2="' + yy + '" stroke="#93a7bb"/>';
          s += '<text x="' + (rx + 13) + '" y="' + (yy + 3) + '" font-size="8" fill="#93a7bb">' + c + '</text>';
        }
        s += '<text x="' + (rx + 13) + '" y="' + (tubeTop - 8) + '" font-size="9" fill="#9fb3c8">cm</text>';
        s += '<text x="' + (w / 2) + '" y="' + (H - 10) + '" font-size="10" fill="#7f93a8" text-anchor="middle">D = 50 cm, measured between the marks A and B</text>';
        stage.innerHTML = U.svg(w, H, s);
      }
      window.addEventListener('resize', debounce(draw, 150));
      draw();
    }
  };

  /* ============================================================
     Surface tension — capillary rise
     ============================================================ */
  LABS.surface = {
    aim: 'Find the surface tension of a liquid from its rise in a capillary tube.',
    intro:
      '<p>Dip a narrow capillary tube in a liquid and the liquid rises inside it to a height h: surface tension acting round the tube pulls the column up and its weight pulls it down, until the two balance.</p>' +
      '<p>The narrower the tube the higher the column, because the same force lifts less liquid, and a liquid with lower surface tension, such as soap solution, rises less.</p>' +
      '<div class="formula">T = h r &rho; g / (2 cos &theta;)<small>T in dyne/cm, h and r in cm, &rho; in g/cm&sup3;, g = 980 cm/s&sup2;, and &theta; the contact angle (about 0 for water)</small></div>' +
      '<p>Dip the tube three times, read h off the ruler each time and take the mean.</p>'+
      '<p class="arn">الأنبوب الأضيق يرفع السائل أعلى، والسائل الأقل توترًا يرتفع أقل، و T = h r ρ g ÷ 2.</p>',
    quiz: [
      { q: 'Water rises 7.4 cm in a tube of radius 0.02 cm. What is the surface tension? (&rho; = 1, &theta; = 0, g = 980)', a: ['72.5 dyne/cm', '145 dyne/cm', '36 dyne/cm', '7.4 dyne/cm'], c: 0, e: 'T = h&rho;gr/2 = 7.4 &times; 1 &times; 980 &times; 0.02 &divide; 2 = 72.5 dyne/cm, close to the accepted 72.8 for water.' },
      { q: 'With a wider tube (larger radius), the rise...', a: ['is smaller', 'is larger', 'is unchanged', 'is zero'], c: 0, e: 'From h = 2T/(&rho;gr) the relation with r is inverse: a wider tube lifts a shorter column.' },
      { q: 'With soap solution (lower surface tension), the rise...', a: ['is smaller', 'is larger', 'is unchanged', 'equals the water value'], c: 0, e: 'Soap lowers the surface tension, so the lifting force and the height both fall.' },
      { q: 'Why take three readings of h?', a: ['to reduce reading error and get a better mean', 'because the liquid changes each time', 'because the tube changes', 'not needed, one reading is enough'], c: 0, e: 'A ruler reading carries random error, and the mean reduces its effect on the result.' }
    ],
    mount: function (host) {
      var G = 980;
      var LIQ = {
        water: { ar: 'Water', rho: 1.0, T: 72.8, th: 0 },
        soap: { ar: 'Soap solution', rho: 1.01, T: 30.0, th: 0 }
      };
      var RADII = [0.02, 0.03, 0.04, 0.05];
      var st = { liq: 'water', r: 0.02, trial: 0, h: [], cur: null };

      host.innerHTML =
        '<div class="sim"><div class="stage"></div><div class="ctrls" id="tc"></div>' +
        '<div class="readout" id="tr"></div><div class="btns" id="tb"></div></div>' +
        '<div id="tt"></div>' +
        '<div class="ansrow" id="ta" style="display:none">' +
        '<div class="field"><label>Mean h</label><div class="in"><input id="th_" type="text" inputmode="decimal"><em>cm</em></div></div>' +
        '<div class="field"><label>Surface tension T</label><div class="in"><input id="tT" type="text" inputmode="decimal"><em>dyne/cm</em></div></div>' +
        '</div>' +
        '<div class="btns" id="tb2" style="display:none"><button class="btn" id="tchk" type="button">Check T</button></div>' +
        '<div class="fb" id="tfb"></div>';

      var stage = host.querySelector('.stage');
      var fbEl = host.querySelector('#tfb');
      function show(ok, msg, why) { fbEl.className = 'fb show ' + (ok ? 'ok' : 'bad'); fbEl.innerHTML = '<b>' + msg + '</b>' + (why ? '<span class="why">' + why + '</span>' : ''); }

      var tbl = U.table([{ t: 'h<sub>1</sub>', s: 'cm' }, { t: 'h<sub>2</sub>', s: 'cm' }, { t: 'h<sub>3</sub>', s: 'cm' }, { t: 'Mean', s: 'cm' }], { rows: 1 });
      host.querySelector('#tt').appendChild(tbl.node);

      var lsel = U.select({
        label: 'Liquid', value: 'water',
        options: [{ v: 'water', t: 'Water' }, { v: 'soap', t: 'Soap solution' }],
        onChange: function (v) { st.liq = v; resetAll(); }
      });
      var rsel = U.select({
        label: 'Tube radius', value: '0.02',
        options: RADII.map(function (r) { return { v: String(r), t: r + ' cm' }; }),
        onChange: function (v) { st.r = +v; resetAll(); }
      });
      host.querySelector('#tc').appendChild(lsel.node);
      host.querySelector('#tc').appendChild(rsel.node);

      var roH = U.ro('h read', 'cm'), roN = U.ro('Trial', '');
      host.querySelector('#tr').appendChild(roH.node);
      host.querySelector('#tr').appendChild(roN.node);

      function resetAll() { st.h = []; st.trial = 0; st.cur = null; tbl.clear(); host.querySelector('#ta').style.display = 'none'; host.querySelector('#tb2').style.display = 'none'; roH.set('—'); draw(); }

      host.querySelector('#tb').appendChild(U.btn('Dip the tube and read h', '', function () {
        if (st.trial >= 3) { show(false, 'All three trials are done', 'Change the tube or the liquid to measure again.'); return; }
        var L = LIQ[st.liq];
        var hTrue = 2 * L.T * Math.cos(U.deg(L.th)) / (L.rho * G * st.r);
        var jit = [0, 0.07, -0.03][st.trial];
        var hRead = Math.round((hTrue + jit) * 10) / 10;
        st.cur = hRead;
        st.h.push(hRead);
        tbl.set(0, st.trial + 1, U.f(hRead, 1));
        st.trial++;
        if (st.h.length === 3) {
          var avg = st.h.reduce(function (a, b) { return a + b; }, 0) / 3;
          tbl.set(0, 4, U.f(avg, 2));
          host.querySelector('#ta').style.display = 'grid';
          host.querySelector('#tb2').style.display = 'flex';
        }
        roH.set(U.f(hRead, 1));
        roN.set(st.trial + ' / 3');
        draw();
        show(true, 'Trial ' + st.trial + ': h = ' + U.f(hRead, 1) + ' cm', 'Read the ruler at the liquid surface inside the tube.');
      }));

      host.querySelector('#tchk').addEventListener('click', function () {
        var L = LIQ[st.liq];
        var hAvg = st.h.reduce(function (a, b) { return a + b; }, 0) / 3;
        var T = hAvg * st.r * L.rho * G / (2 * Math.cos(U.deg(L.th)));
        var hv = U.num(host.querySelector('#th_').value), tv = U.num(host.querySelector('#tT').value);
        if (!isFinite(hv) || !isFinite(tv)) { show(false, 'Enter h and T', ''); return; }
        if (Math.abs(hv - hAvg) < 0.1 && Math.abs(tv - T) / T < 0.05) {
          show(true, 'Correct &check;  h = ' + U.f(hAvg, 2) + ' cm, T = ' + U.f(T, 1) + ' dyne/cm',
            'T = h r ρ g / 2 = ' + U.f(hAvg, 2) + ' × ' + st.r + ' × ' + L.rho + ' × 980 ÷ 2 = ' + U.f(T, 1) + ' dyne/cm = ' + U.f(T / 1000, 3) + ' N/m.');
          U.store.set('surface', { touched: true, solved: true });
        } else {
          show(false, 'Not yet', 'The mean is ' + U.f(hAvg, 2) + ' cm and T = ' + U.f(T, 1) + ' dyne/cm. Check that r was used in cm.');
        }
      });

      function draw() {
        var w = Math.max(300, stage.clientWidth || 340), H = 300;
        var L = LIQ[st.liq];
        var hTrue = 2 * L.T / (L.rho * G * st.r);
        var hShow = st.cur != null ? st.cur : hTrue;
        var baseY = 236, topY = 40, maxH = 12;      // ruler 0..12 cm
        var ppc = (baseY - topY) / maxH;
        var cx = w * 0.4;
        var s = '<rect x="0" y="0" width="' + w + '" height="' + H + '" fill="#08111c"/>';
        // beaker
        s += '<path d="M' + (cx - 80) + ' 150 v70 a8 8 0 0 0 8 8 h144 a8 8 0 0 0 8 -8 v-70 z" fill="#0e2637" stroke="#3d5876"/>';
        s += '<rect x="' + (cx - 78) + '" y="182" width="156" height="46" fill="#1f5d7a" opacity="0.75"/>';
        s += '<line x1="' + (cx - 80) + '" y1="182" x2="' + (cx + 80) + '" y2="182" stroke="#7fb2e5"/>';
        s += '<text x="' + (cx - 60) + '" y="' + (H - 12) + '" font-size="10" fill="#5c7187">' + L.ar + '</text>';
        // tube
        var tw = Math.max(10, st.r * 260);
        s += '<rect x="' + (cx - tw / 2) + '" y="30" width="' + tw + '" height="' + (baseY - 12 - 30) + '" fill="none" stroke="#c3d0de" stroke-width="1.6"/>';
        // liquid column
        var colTop = baseY - hShow * ppc;
        s += '<rect x="' + (cx - tw / 2 + 1) + '" y="' + colTop + '" width="' + (tw - 2) + '" height="' + (baseY - 12 - colTop) + '" fill="#7fb2e5" opacity="0.85"/>';
        // meniscus
        s += '<path d="M' + (cx - tw / 2) + ' ' + colTop + ' q ' + (tw / 2) + ' 8 ' + tw + ' 0" fill="none" stroke="#cfe3f5" stroke-width="1.4"/>';
        // ruler
        var rx = w - 62;
        s += '<rect x="' + rx + '" y="' + topY + '" width="30" height="' + (baseY - topY) + '" fill="#16283c" stroke="#2b435e" rx="3"/>';
        for (var c = 0; c <= maxH; c++) {
          var yy = baseY - c * ppc;
          s += '<line x1="' + rx + '" y1="' + yy + '" x2="' + (rx + (c % 2 ? 8 : 14)) + '" y2="' + yy + '" stroke="#93a7bb"/>';
          if (c % 2 === 0) s += '<text x="' + (rx + 16) + '" y="' + (yy + 3) + '" font-size="8.5" fill="#93a7bb">' + c + '</text>';
        }
        s += '<text x="' + (rx + 15) + '" y="' + (topY - 6) + '" font-size="9" fill="#9fb3c8">cm</text>';
        s += '<line x1="' + (cx + tw / 2 + 4) + '" y1="' + colTop + '" x2="' + (rx - 4) + '" y2="' + colTop + '" stroke="#6ee7a8" stroke-dasharray="3 3"/>';
        s += '<text x="' + (cx + tw / 2 + 8) + '" y="' + (colTop - 5) + '" font-size="10" fill="#6ee7a8">h</text>';
        stage.innerHTML = U.svg(w, H, s);
      }
      window.addEventListener('resize', debounce(draw, 150));
      draw();
    }
  };
})();
