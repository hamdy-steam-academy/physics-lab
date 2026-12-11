/* ============================================================
   Mechanics: Hooke's law + simple pendulum + force table
   ============================================================ */
(function () {
  'use strict';
  var U = window.U, LABS = window.LABS;
  function debounce(fn, ms) { var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; }

  /* ============================================================
     Hooke's law — k = 24.5 N/m
     ============================================================ */
  LABS.hooke = {
    aim: 'Verify Hooke&rsquo;s law for a simple spring and find its spring constant k.',
    intro:
      '<p>Hooke&rsquo;s law: the extension is proportional to the applied force, as long as the spring stays within its elastic limit. The force here is the weight of the mass, F = m g, and the extension is the loaded length minus the natural length.</p>' +
      '<p>Plot the extension &Delta;L vertically against the mass m horizontally and you get a straight line of slope <b>S = &Delta;L / &Delta;m</b> in cm per gram. Since F = m g and F = k &Delta;L, the spring constant follows from k = g / S once the units are consistent.</p>' +
      '<div class="formula">F = k &Delta;L , F = m g<br>S = &Delta;L / &Delta;m (cm/g) , k = 0.98 / S (N/m)<small>The 0.98 comes from g/1000 when &Delta;L is in cm and m in grams; in SI units k = F / x</small></div>' +
      '<p>Hang the masses one at a time, read the pointer against the ruler and record it. Then plot and take the slope.</p>'+
      '<p class="arn">الاستطالة تتناسب طرديًا مع الوزن، وميل الخط (سم/جرام) يعطيك ثابت النابض k.</p>',
    quiz: [
      { q: 'A mass of 80 g extends a spring by 3.2 cm. What is k?', a: ['24.5 N/m', '0.25 N/m', '245 N/m', '2.45 N/m'], c: 0, e: 'F = mg = 0.08 &times; 9.8 = 0.784 N and x = 3.2 cm = 0.032 m, so k = F/x = 0.784 &divide; 0.032 = 24.5 N/m.' },
      { q: 'If the slope S = 0.04 cm/g, what is k?', a: ['24.5 N/m', '0.04 N/m', '40 N/m', '0.98 N/m'], c: 0, e: 'k = 0.98 &divide; S = 0.98 &divide; 0.04 = 24.5 N/m.' },
      { q: 'Inside the elastic limit, doubling the mass makes the extension...', a: ['double', 'halve', 'stay the same', 'grow four times'], c: 0, e: '&Delta;L = mg/k, so doubling m at constant k doubles the extension, which is what the straight line means.' },
      { q: '40 g stretches the spring 1.6 cm. What extension would 100 g give, still within the elastic limit?', a: ['4.0 cm', '2.5 cm', '1.6 cm', '6.4 cm'], c: 0, e: 'The relation is linear: 1.6 &times; (100/40) = 4.0 cm.' }
    ],
    mount: function (host) {
      var K = 24.5, G = 9.8;
      var LOADS = [0, 20, 40, 60, 80];
      var st = { load: 0, rec: {} };

      host.innerHTML =
        '<div class="sim"><div class="stage"></div><div class="ctrls" id="hc"></div>' +
        '<div class="ansrow" id="hin"></div><div class="btns" id="hb"></div></div>' +
        '<div id="ht"></div>' +
        '<div class="graphbox" id="hg" style="display:none"></div>' +
        '<div class="ansrow" id="ha" style="display:none">' +
        '<div class="field"><label>Slope S</label><div class="in"><input id="hs" type="text" inputmode="decimal"><em>cm/g</em></div></div>' +
        '<div class="field"><label>Spring constant k</label><div class="in"><input id="hk" type="text" inputmode="decimal"><em>N/m</em></div></div>' +
        '</div>' +
        '<div class="btns" id="hb2" style="display:none"><button class="btn" id="hchk" type="button">Check k</button></div>' +
        '<div class="fb" id="hfb"></div>';

      var stage = host.querySelector('.stage');
      var fbEl = host.querySelector('#hfb');
      function show(ok, msg, why) { fbEl.className = 'fb show ' + (ok ? 'ok' : 'bad'); fbEl.innerHTML = '<b>' + msg + '</b>' + (why ? '<span class="why">' + why + '</span>' : ''); }

      var tbl = U.table([{ t: 'Mass m', s: 'gram' }, { t: 'Extension &Delta;L', s: 'cm' }], { rows: 5 });
      LOADS.forEach(function (m, i) { tbl.cell(i, 0).textContent = String(m); });
      host.querySelector('#ht').appendChild(tbl.node);

      var loadSel = U.select({
        label: 'Hanging mass',
        value: '0',
        options: LOADS.map(function (m) { return { v: String(m), t: m + ' g' }; }),
        onChange: function (v) { st.load = +v; draw(); }
      });
      host.querySelector('#hc').appendChild(loadSel.node);

      var extIn = U.field({ label: 'Read the extension off the ruler', unit: 'cm' });
      host.querySelector('#hin').appendChild(extIn.node);
      host.querySelector('#hb').appendChild(U.btn('Record', '', function () {
        var m = st.load, trueExt = (m / 1000) * G / K * 100;   // cm
        var v = extIn.val();
        if (!isFinite(v)) { show(false, 'Enter the extension reading', 'Look at the pointer against the ruler.'); return; }
        if (Math.abs(v - trueExt) > 0.12) {
          show(false, 'That does not match the ruler', 'The pointer is at about ' + U.g(trueExt, 1) + ' cm. Watch the zero mark, the position before any load.');
          return;
        }
        var i = LOADS.indexOf(m);
        tbl.set(i, 1, U.f(trueExt, 1));
        st.rec[m] = trueExt;
        extIn.set('');
        show(true, 'Recorded: m = ' + m + ' g, &Delta;L = ' + U.f(trueExt, 1) + ' cm', 'The extension is the displacement from the zero position.');
        if (Object.keys(st.rec).length === 5) {
          host.querySelector('#ha').style.display = 'grid';
          host.querySelector('#hb2').style.display = 'flex';
          drawGraph();
        }
      }));

      function drawGraph() {
        var pts = LOADS.map(function (m) { return [m, st.rec[m]]; });
        var fit = U.linfit(pts);
        var box = host.querySelector('#hg');
        box.style.display = 'block';
        box.innerHTML = '<div style="font-size:12.5px;color:#42505f;padding:4px 6px 0">Extension against mass — a straight line means Hooke&rsquo;s law holds</div>' +
          U.plot({ w: 400, h: 250, xmin: 0, xmax: 90, ymin: 0, ymax: 4, xlab: 'm (g)', ylab: 'ΔL (cm)', pts: pts, line: fit });
      }

      host.querySelector('#hchk').addEventListener('click', function () {
        var S = 0.98 / K;   // 0.04 cm/g
        var s = U.num(host.querySelector('#hs').value), k = U.num(host.querySelector('#hk').value);
        if (!isFinite(s) || !isFinite(k)) { show(false, 'Enter the slope and k', ''); return; }
        if (Math.abs(s - S) < 0.004 && Math.abs(k - K) < 1.2) {
          show(true, 'Correct &check;  S = ' + U.f(S, 3) + ' cm/g, k = ' + U.f(K, 1) + ' N/m',
            'From the graph S = &Delta;L/&Delta;m = ' + U.f(S, 3) + ' cm/g, so k = 0.98 &divide; ' + U.f(S, 3) + ' = ' + U.f(K, 1) + ' N/m, or directly k = F/x = 0.784 &divide; 0.032.');
          U.store.set('hooke', { touched: true, solved: true });
        } else {
          show(false, 'Not yet', 'The slope is 3.2 &divide; 80 = ' + U.f(S, 3) + ' cm/g and k = 0.98 &divide; S = ' + U.f(K, 1) + ' N/m.');
        }
      });

      function draw() {
        var w = Math.max(300, stage.clientWidth || 340), H = 280;
        var ext = (st.load / 1000) * G / K * 100;     // cm
        var L0 = 62, ppc = 34;
        var top = 26, len = L0 + ext * ppc;
        var cx = w * 0.34;
        var s = '<rect x="0" y="0" width="' + w + '" height="' + H + '" fill="#08111c"/>';
        // stand
        s += '<rect x="' + (cx - 70) + '" y="10" width="120" height="9" rx="3" fill="#33475e"/>';
        s += '<rect x="' + (cx - 70) + '" y="10" width="9" height="' + (H - 30) + '" fill="#24384f"/>';
        s += '<rect x="' + (cx - 74) + '" y="' + (H - 26) + '" width="120" height="8" rx="3" fill="#24384f"/>';
        // spring zigzag
        var coils = 11, d = '';
        d += 'M' + cx + ' ' + top;
        for (var i = 0; i < coils; i++) {
          var y1 = top + len * (i + 0.5) / coils, y2 = top + len * (i + 1) / coils;
          d += ' L' + (cx + (i % 2 === 0 ? 17 : -17)) + ' ' + y1 + ' L' + cx + ' ' + y2;
        }
        s += '<path d="' + d + '" fill="none" stroke="#e3c66d" stroke-width="2.4" stroke-linejoin="round"/>';
        // mass
        var my = top + len + 6;
        s += '<rect x="' + (cx - 26) + '" y="' + my + '" width="52" height="26" rx="5" fill="#1b3550" stroke="#4a6b8a" stroke-width="1"/>';
        s += '<text x="' + cx + '" y="' + (my + 18) + '" font-size="11.5" fill="#e3c66d" text-anchor="middle">' + st.load + ' g</text>';
        // ruler
        var rx = w - 74, ry0 = top, rpp = ppc;
        s += '<rect x="' + rx + '" y="' + (ry0 - 12) + '" width="34" height="' + (4.55 * rpp) + '" fill="#16283c" stroke="#2b435e" rx="3"/>';
        for (var c = 0; c <= 4; c++) {
          var yy = ry0 + c * rpp;
          s += '<line x1="' + rx + '" y1="' + yy + '" x2="' + (rx + (c === 0 ? 22 : 12)) + '" y2="' + yy + '" stroke="#93a7bb"/>';
          s += '<text x="' + (rx + 26) + '" y="' + (yy + 4) + '" font-size="9" fill="#93a7bb">' + c + '</text>';
        }
        // pointer
        var py = ry0 + ext * rpp;
        s += '<line x1="' + (cx + 22) + '" y1="' + py + '" x2="' + (rx - 4) + '" y2="' + py + '" stroke="#6ee7a8" stroke-width="1.4" stroke-dasharray="4 3"/>';
        s += '<text x="' + (cx + 30) + '" y="' + (py + 16) + '" font-size="10.5" fill="#6ee7a8">ΔL = ' + U.g(ext, 1) + ' cm</text>';
        s += '<text x="' + (rx + 17) + '" y="' + (ry0 + 4.55 * rpp + 16) + '" font-size="10" fill="#9fb3c8" text-anchor="middle">cm</text>';
        stage.innerHTML = U.svg(w, H, s);
      }
      window.addEventListener('resize', debounce(draw, 150));
      draw();
    }
  };

  /* ============================================================
     Simple pendulum — g = 980 cm/s2
     ============================================================ */
  LABS.pendulum = {
    aim: 'Find the acceleration of free fall g with a simple pendulum.',
    intro:
      '<p>A simple pendulum is a thread of length L with a small bob. Its period depends on the length only, not on the mass: T = 2&pi;&radic;(L/g). That is why we time ten oscillations and divide by ten, since timing one oscillation carries a large error.</p>' +
      '<p>Plot T&sup2; vertically against L horizontally: the slope is S = T&sup2;/L and g = 4&pi;&sup2;/S.</p>' +
      '<div class="formula">T = T<sub>10</sub> / 10 , T = 2&pi;&radic;(L/g)<br>S = T&sup2; / L , g = 4&pi;&sup2; / S<small>T<sub>10</sub> in seconds, L in cm, so g comes out in cm/s&sup2;</small></div>' +
      '<p>The timer here is computed from the pendulum equation, so a correct reading gives the same g.</p>'+
      '<p class="arn">الزمن الدوري يعتمد على الطول فقط، ومن ميل منحنى T² ضد L نحسب g.</p>',
    quiz: [
      { q: 'Ten oscillations take 12.69 s with a length of 40 cm. What is the period T?', a: ['1.269 s', '12.69 s', '0.127 s', '2.538 s'], c: 0, e: 'T = T<sub>10</sub> &divide; 10 = 12.69 &divide; 10 = 1.269 s.' },
      { q: 'If the slope S = T&sup2;/L = 0.0403 s&sup2;/cm, what is g?', a: ['980 cm/s&sup2;', '9.8 cm/s&sup2;', '39.5 cm/s&sup2;', '9800 cm/s&sup2;'], c: 0, e: 'g = 4&pi;&sup2; &divide; S = 39.48 &divide; 0.0403 = 980 cm/s&sup2;, which is 9.8 m/s&sup2;.' },
      { q: 'If you double the mass and keep the length, the period...', a: ['does not change', 'doubles', 'halves', 'grows by 1.4 times'], c: 0, e: 'T = 2&pi;&radic;(L/g) contains no mass at all, so a heavier bob swings in the same time.' },
      { q: 'If the length is made four times longer, T grows by...', a: ['two times', 'four times', 'eight times', 'it does not change'], c: 0, e: 'T &prop; &radic;L, so four times the length means twice the period.' }
    ],
    mount: function (host) {
      var G = 980;
      var LS = [20, 40, 60, 80];
      var st = { L: 20, running: false, t: 0, speed: 1, rec: {}, t10: null };

      host.innerHTML =
        '<div class="sim"><div class="stage"></div><div class="ctrls" id="pc"></div>' +
        '<div class="readout" id="pr"></div><div class="btns" id="pb"></div>' +
        '<div class="ansrow" id="pin"></div></div>' +
        '<div id="pt"></div>' +
        '<div class="graphbox" id="pg" style="display:none"></div>' +
        '<div class="ansrow" id="pa" style="display:none">' +
        '<div class="field"><label>Slope S</label><div class="in"><input id="ps" type="text" inputmode="decimal"><em>s&sup2;/cm</em></div></div>' +
        '<div class="field"><label>Gravity g</label><div class="in"><input id="pgg" type="text" inputmode="decimal"><em>cm/s&sup2;</em></div></div>' +
        '</div>' +
        '<div class="btns" id="pb2" style="display:none"><button class="btn" id="pchk" type="button">Check g</button></div>' +
        '<div class="fb" id="pfb"></div>';

      var stage = host.querySelector('.stage');
      var fbEl = host.querySelector('#pfb');
      function show(ok, msg, why) { fbEl.className = 'fb show ' + (ok ? 'ok' : 'bad'); fbEl.innerHTML = '<b>' + msg + '</b>' + (why ? '<span class="why">' + why + '</span>' : ''); }

      var tbl = U.table([{ t: 'Length L', s: 'cm' }, { t: 'T<sub>10</sub>', s: 's' }, { t: 'T = T<sub>10</sub>/10', s: 's' }, { t: 'T&sup2;', s: 's&sup2;' }], { rows: 4 });
      LS.forEach(function (l, i) { tbl.cell(i, 0).textContent = String(l); });
      host.querySelector('#pt').appendChild(tbl.node);

      var lsel = U.select({
        label: 'Pendulum length', value: '20',
        options: LS.map(function (l) { return { v: String(l), t: l + ' cm' }; }),
        onChange: function (v) { st.L = +v; st.t = 0; st.running = false; st.t10 = null; roT.set('—'); build(); }
      });
      var spd = U.select({
        label: 'Playback speed (the timer keeps real time)', value: '1',
        options: [{ v: '1', t: '1&times;' }, { v: '2', t: '2&times;' }, { v: '4', t: '4&times;' }],
        onChange: function (v) { st.speed = +v; }
      });
      host.querySelector('#pc').appendChild(lsel.node);
      host.querySelector('#pc').appendChild(spd.node);

      var roT = U.ro('Stopwatch T<sub>10</sub>', 's');
      var roN = U.ro('Oscillations', '');
      host.querySelector('#pr').appendChild(roT.node);
      host.querySelector('#pr').appendChild(roN.node);

      var t10in = U.field({ label: 'Enter T<sub>10</sub> from the stopwatch', unit: 's' });
      host.querySelector('#pin').appendChild(t10in.node);

      var btnGo = U.btn('Release the pendulum', '', function () {
        st.t = 0; st.running = true; st.t10 = null; roT.set('…'); loop();
      });
      host.querySelector('#pb').appendChild(btnGo);
      host.querySelector('#pb').appendChild(U.btn('Record reading', 'ghost', function () {
        if (st.t10 == null) { show(false, 'The stopwatch has not stopped yet', 'Release the pendulum and wait for ten full oscillations.'); return; }
        var v = t10in.val();
        if (!isFinite(v) || Math.abs(v - st.t10) > 0.06) {
          show(false, 'That does not match the stopwatch', 'It stopped at ' + U.f(st.t10, 2) + ' s. Read the number on the display.');
          return;
        }
        var T = st.t10 / 10;
        var i = LS.indexOf(st.L);
        tbl.set(i, 1, U.f(st.t10, 2)); tbl.set(i, 2, U.f(T, 3)); tbl.set(i, 3, U.f(T * T, 3));
        st.rec[st.L] = T * T;
        t10in.set('');
        show(true, 'Recorded: L = ' + st.L + ' cm, T<sub>10</sub> = ' + U.f(st.t10, 2) + ' s, T&sup2; = ' + U.f(T * T, 3) + ' s&sup2;', 'T = T<sub>10</sub> &divide; 10.');
        if (Object.keys(st.rec).length === 4) {
          host.querySelector('#pa').style.display = 'grid';
          host.querySelector('#pb2').style.display = 'flex';
          drawGraph();
        }
      }));

      function drawGraph() {
        var pts = LS.map(function (l) { return [l, st.rec[l]]; });
        var box = host.querySelector('#pg');
        box.style.display = 'block';
        box.innerHTML = '<div style="font-size:12.5px;color:#42505f;padding:4px 6px 0">T&sup2; against L — the slope gives 4&pi;&sup2;/g</div>' +
          U.plot({ w: 400, h: 250, xmin: 0, xmax: 90, ymin: 0, ymax: 3.4, xlab: 'L (cm)', ylab: 'T² (s²)', pts: pts, line: U.linfit(pts) });
      }

      host.querySelector('#pchk').addEventListener('click', function () {
        var S = 4 * Math.PI * Math.PI / G;
        var s = U.num(host.querySelector('#ps').value), g = U.num(host.querySelector('#pgg').value);
        if (!isFinite(s) || !isFinite(g)) { show(false, 'Enter the slope and g', ''); return; }
        if (Math.abs(s - S) < 0.004 && Math.abs(g - G) / G < 0.04) {
          show(true, 'Correct &check;  S = ' + U.f(S, 4) + ' s&sup2;/cm, g = ' + U.f(g, 0) + ' cm/s&sup2;',
            'S = T&sup2;/L = ' + U.f(S, 4) + ' s&sup2;/cm and g = 4&pi;&sup2; &divide; S = ' + U.f(G, 0) + ' cm/s&sup2; = 9.8 m/s&sup2;.');
          U.store.set('pendulum', { touched: true, solved: true });
        } else {
          show(false, 'Not yet', 'The slope is 4&pi;&sup2; &divide; 980 = ' + U.f(S, 4) + ' s&sup2;/cm and g = 4&pi;&sup2; &divide; slope = ' + U.f(G, 0) + ' cm/s&sup2;.');
        }
      });

      var svgEl = null, raf = null, last = 0;
      function build() {
        var w = Math.max(300, stage.clientWidth || 340), H = 290;
        var s = '<rect x="0" y="0" width="' + w + '" height="' + H + '" fill="#08111c"/>';
        s += '<line x1="20" y1="26" x2="' + (w - 20) + '" y2="26" stroke="#33475e" stroke-width="3"/>';
        s += '<g id="pgrp"><line x1="' + (w / 2) + '" y1="26" x2="' + (w / 2) + '" y2="26" stroke="#c9d3de" stroke-width="1.5"/>' +
          '<circle cx="' + (w / 2) + '" cy="26" r="9" fill="#c9a227" stroke="#e3c66d"/></g>';
        s += '<text x="14" y="' + (H - 12) + '" font-size="10.5" fill="#5c7187">L = ' + st.L + ' cm</text>';
        stage.innerHTML = U.svg(w, H, s);
        svgEl = stage.querySelector('svg');
      }
      function paint(theta) {
        if (!svgEl) return;
        var w = stage.clientWidth || 340;
        var px = w / 2, py = 26;
        var lenPx = Math.min(230, 40 + st.L * 2.2);
        var g = svgEl.querySelector('#pgrp');
        var line = g.querySelector('line'), bob = g.querySelector('circle');
        var bx = px + lenPx * Math.sin(theta), by = py + lenPx * Math.cos(theta);
        line.setAttribute('x1', px); line.setAttribute('y1', py);
        line.setAttribute('x2', bx); line.setAttribute('y2', by);
        bob.setAttribute('cx', bx); bob.setAttribute('cy', by);
      }
      function loop(ts) {
        if (!st.running) return;
        if (!last) last = ts || 0;
        var dt = Math.min(0.05, ((ts || 0) - last) / 1000) * st.speed;
        last = ts || 0;
        if (dt < 0) dt = 0;
        st.t += dt;
        var T = 2 * Math.PI * Math.sqrt(st.L / G);
        var total = 10 * T;
        var theta = 0.14 * Math.cos(2 * Math.PI * st.t / T);
        paint(theta);
        roN.set(String(Math.min(10, Math.floor(st.t / T))) + ' / 10');
        if (st.t >= total) {
          st.running = false;
          st.t10 = total;
          roT.set(U.f(total, 2));
          roN.set('10 / 10');
          paint(0.14 * Math.cos(2 * Math.PI * 10));
          last = 0;
          return;
        }
        raf = requestAnimationFrame(loop);
      }
      window.addEventListener('resize', debounce(function () { build(); paint(0); }, 150));
      build(); paint(0.14);
    }
  };

  /* ============================================================
     Force table — F1 = 2.94 N, F2 = 3.92 N, angle 40 deg
     ============================================================ */
  LABS.forcetable = {
    aim: 'Add two forces on the force table and compare the measured resultant with the theory.',
    intro:
      '<p>The force table lets you add two forces that are not along the same line. Here they are the weights of two hanging masses over pulleys, F = m g. You set their angles and balance the ring in the middle with a third string.</p>' +
      '<p>The force that balances the other two is the <b>equilibrant</b>. It equals the resultant in size and points the opposite way, so an equilibrant of 6.46 N at 203&deg; means a resultant of 6.46 N at 23&deg;.</p>' +
      '<div class="formula">F<sub>R</sub> = &radic;(F<sub>1</sub>&sup2; + F<sub>2</sub>&sup2; + 2F<sub>1</sub>F<sub>2</sub> cos &theta;)<small>&theta; is the angle between the two forces; the same result comes from the triangle or parallelogram construction</small></div>' +
      '<p>Balance the ring on the pin, read the mass and the angle, then compute the theoretical resultant and compare.</p>'+
      '<p class="arn">وازِن الحلقة في النص، والقوة اللي توازن القوتين تساوي المحصلة في المقدار وتعكسها في الاتجاه.</p>',
    quiz: [
      { q: 'F<sub>1</sub> = 2.94 N, F<sub>2</sub> = 3.92 N, angle 40&deg;. What is the theoretical resultant?', a: ['6.46 N', '6.86 N', '4.90 N', '3.43 N'], c: 0, e: 'F<sub>R</sub> = &radic;(2.94&sup2; + 3.92&sup2; + 2&times;2.94&times;3.92&times;cos40&deg;) = &radic;(8.64 + 15.37 + 17.66) = &radic;41.67 = 6.46 N.' },
      { q: 'If the angle between the forces becomes 0&deg; (same direction), the resultant is...', a: ['6.86 N', '6.46 N', '0.98 N', '2.42 N'], c: 0, e: 'At 0&deg; the resultant is F<sub>1</sub> + F<sub>2</sub> = 2.94 + 3.92 = 6.86 N, the largest possible value.' },
      { q: 'At 180&deg; the resultant is...', a: ['0.98 N', '6.86 N', '6.46 N', 'zero'], c: 0, e: 'At 180&deg; the forces oppose each other, so the resultant is 3.92 &minus; 2.94 = 0.98 N.' },
      { q: 'How does the equilibrant relate to the resultant?', a: ['same size, opposite direction', 'same size, same direction', 'larger than it', 'always smaller than it'], c: 0, e: 'The equilibrant cancels the resultant, so it has the same size and points 180&deg; away from it.' }
    ],
    mount: function (host) {
      var G = 9.8, M1 = 0.3, M2 = 0.4, TH = 40;
      var F1 = M1 * G, F2 = M2 * G;
      var RX = F1 + F2 * Math.cos(U.deg(TH)), RY = F2 * Math.sin(U.deg(TH));
      var FR = Math.hypot(RX, RY), RANG = Math.atan2(RY, RX) * 180 / Math.PI;
      var st = { m3: 300, a3: 150, balanced: false };

      host.innerHTML =
        '<div class="sim"><div class="stage"></div><div class="ctrls" id="fc"></div>' +
        '<div class="readout" id="fr"></div><div class="btns" id="fb"></div>' +
        '<div class="fb" id="ffb"></div></div>' +
        '<div class="ansrow" id="fa">' +
        '<div class="field"><label>Measured resultant</label><div class="in"><input id="fex" type="text" inputmode="decimal"><em>N</em></div></div>' +
        '<div class="field"><label>Resultant direction</label><div class="in"><input id="fan" type="text" inputmode="decimal"><em>&deg;</em></div></div>' +
        '<div class="field"><label>Theoretical resultant</label><div class="in"><input id="fth" type="text" inputmode="decimal"><em>N</em></div></div>' +
        '</div>' +
        '<div class="btns"><button class="btn" id="fchk" type="button">Check the results</button></div>' +
        '<div class="fb" id="ffb2"></div>';

      var stage = host.querySelector('.stage');
      var fbEl = host.querySelector('#ffb');
      function show(ok, msg, why) { fbEl.className = 'fb show ' + (ok ? 'ok' : 'bad'); fbEl.innerHTML = '<b>' + msg + '</b>' + (why ? '<span class="why">' + why + '</span>' : ''); }

      var m3s = U.slider({ label: 'Third string mass', min: 0, max: 800, step: 5, value: 300, unit: 'g', onInput: function (v) { st.m3 = v; draw(); } });
      var a3s = U.slider({ label: 'Third string angle', min: 0, max: 359, step: 1, value: 150, unit: '°', onInput: function (v) { st.a3 = v; draw(); } });
      host.querySelector('#fc').appendChild(m3s.node);
      host.querySelector('#fc').appendChild(a3s.node);

      var roR = U.ro('Unbalanced resultant', 'N');
      var roS = U.ro('Ring', '');
      host.querySelector('#fr').appendChild(roR.node);
      host.querySelector('#fr').appendChild(roS.node);

      host.querySelector('#fb').appendChild(U.btn('Balance automatically', 'ghost', function () {
        var need = FR / G * 1000;
        m3s.set(Math.round(need / 5) * 5);
        st.m3 = Math.round(need / 5) * 5;
        a3s.set(Math.round(((RANG + 180) % 360)));
        st.a3 = Math.round(((RANG + 180) % 360));
        draw();
      }));

      host.querySelector('#fchk').addEventListener('click', function () {
        var ex = U.num(host.querySelector('#fex').value), an = U.num(host.querySelector('#fan').value), th = U.num(host.querySelector('#fth').value);
        var out = host.querySelector('#ffb2');
        if (!isFinite(ex) || !isFinite(an) || !isFinite(th)) { out.className = 'fb show bad'; out.innerHTML = '<b>Fill in all three boxes</b>'; return; }
        var ok = Math.abs(ex - FR) < 0.2 && Math.abs(th - FR) < 0.2 && (Math.abs(an - RANG) < 4 || Math.abs(an - RANG + 360) < 4);
        if (ok) {
          out.className = 'fb show ok';
          out.innerHTML = '<b>Correct &check;</b> The resultant is ' + U.f(FR, 2) + ' N at ' + U.f(RANG, 1) + '&deg; from F<sub>1</sub>.' +
            '<span class="why">The equilibrant you balanced with is ' + U.f(FR, 2) + ' N at ' + U.f(RANG + 180, 1) + '&deg;, and the resultant is opposite to it. Theory: &radic;(2.94&sup2; + 3.92&sup2; + 2&times;2.94&times;3.92&times;cos40&deg;) = ' + U.f(FR, 2) + ' N.</span>';
          U.store.set('forcetable', { touched: true, solved: true });
        } else {
          out.className = 'fb show bad';
          out.innerHTML = '<b>Not yet</b><span class="why">The resultant is ' + U.f(FR, 2) + ' N at ' + U.f(RANG, 1) + '&deg; from F<sub>1</sub>, so the equilibrant sits at ' + U.f(RANG + 180, 1) + '&deg;. Try the arithmetic again.</span>';
        }
      });

      function draw() {
        var w = Math.max(300, stage.clientWidth || 340), H = 330;
        var cx = w / 2, cy = H / 2 + 6, R = Math.min(120, w * 0.36);
        var F3 = st.m3 / 1000 * G;
        var netx = RX + F3 * Math.cos(U.deg(st.a3));
        var nety = RY + F3 * Math.sin(U.deg(st.a3));
        var net = Math.hypot(netx, nety);
        var off = Math.min(1, net / 2) * 16;
        var ang = Math.atan2(nety, netx);
        var rx = cx + off * Math.cos(ang), ry = cy - off * Math.sin(ang);
        var balanced = net < 0.06;
        st.balanced = balanced;

        var s = '<defs><radialGradient id="tbl" cx="0.5" cy="0.35" r="0.75"><stop offset="0" stop-color="#1d3a55"/><stop offset="1" stop-color="#0c1c2b"/></radialGradient>' +
          '<linearGradient id="pul" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd8e2"/><stop offset="1" stop-color="#7d8b9b"/></linearGradient></defs>';
        s += '<rect x="0" y="0" width="' + w + '" height="' + H + '" fill="#08111c"/>';
        // table top with a machined rim
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 10) + '" fill="#0a1622" stroke="#22405c" stroke-width="2"/>';
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="url(#tbl)" stroke="#2b435e"/>';
        for (var a = 0; a < 360; a += 10) {
          var p1 = U.polar(cx, cy, R, a), p2 = U.polar(cx, cy, R - (a % 30 === 0 ? 11 : 6), a);
          s += '<line x1="' + p1.x + '" y1="' + p1.y + '" x2="' + p2.x + '" y2="' + p2.y + '" stroke="' + (a % 90 === 0 ? '#4a6a8a' : '#33475e') + '" stroke-width="' + (a % 30 === 0 ? 1.2 : 1) + '"/>';
          if (a % 90 === 0 && a !== 0) {
            var lp = U.polar(cx, cy, R - 30, a);
            s += '<text x="' + lp.x + '" y="' + (lp.y + 3.5) + '" font-size="8" fill="#6b86a3" text-anchor="middle">' + a + '°</text>';
          }
        }
        // pin in the centre
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="#0a1622" stroke="#4a6a8a"/>';
        function str(deg, label, color, mass) {
          var p = U.polar(rx, ry, R, deg);
          var g = '<line x1="' + rx + '" y1="' + ry + '" x2="' + p.x + '" y2="' + p.y + '" stroke="' + color + '" stroke-width="1.6"/>';
          var pl = U.polar(cx, cy, R + 2, deg);
          g += '<circle cx="' + pl.x + '" cy="' + pl.y + '" r="7.5" fill="url(#pul)" stroke="#5c7187" stroke-width="1.2"/>';
          g += '<circle cx="' + pl.x + '" cy="' + pl.y + '" r="2" fill="#3a4d61"/>';
          var lx = U.polar(cx, cy, R + 34, deg);
          g += '<text x="' + lx.x + '" y="' + (lx.y + 4) + '" font-size="10.5" fill="' + color + '" text-anchor="middle">' + label + '</text>';
          var wx = U.polar(cx, cy, R - 16, deg);
          g += '<rect x="' + (wx.x - 11) + '" y="' + (wx.y - 8) + '" width="22" height="16" rx="3" fill="#12283c" stroke="' + color + '"/>';
          g += '<text x="' + wx.x + '" y="' + (wx.y + 4) + '" font-size="8.5" fill="' + color + '" text-anchor="middle">' + mass + '</text>';
          return g;
        }
        s += str(0, 'F₁', '#e3c66d', M1.toFixed(1));
        s += str(TH, 'F₂', '#7fb2e5', M2.toFixed(1));
        s += str(st.a3, 'F₃', '#6ee7a8', (st.m3 / 1000).toFixed(2));
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#5c7187"/>';
        s += '<circle cx="' + rx + '" cy="' + ry + '" r="9" fill="none" stroke="' + (balanced ? '#6ee7a8' : '#e38b6d') + '" stroke-width="2.2"/>';
        s += '<text x="' + (w / 2) + '" y="' + (H - 8) + '" font-size="11" fill="' + (balanced ? '#6ee7a8' : '#9fb3c8') + '" text-anchor="middle">' +
          (balanced ? 'Ring balanced on the pin &check;' : 'Ring is off centre — adjust the mass or the angle') + '</text>';
        stage.innerHTML = U.svg(w, H, s);
        roR.set(U.f(net, 2), balanced);
        roS.set(balanced ? 'balanced' : 'off centre', balanced);
      }
      window.addEventListener('resize', debounce(draw, 150));
      draw();
    }
  };
})();
