/* ============================================================
   Optics: focal length of a convex lens (u-v method)
   ============================================================ */
(function () {
  'use strict';
  var U = window.U, LABS = window.LABS;
  function debounce(fn, ms) { var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; }

  LABS.lens = {
    aim: 'Measure the focal length of a convex lens by the u-v method and compute its power.',
    intro:
      '<p>A convex lens converges light. Put an object at distance u from the lens and a real image forms at distance v on the other side, with 1/f = 1/u + 1/v.</p>' +
      '<p>To find the image, slide the screen back and forth until the image is as sharp as it gets; that screen distance is v. Repeat for several values of u, compute f each time and take the mean.</p>' +
      '<div class="formula">1/f = 1/u + 1/v , f = u v / (u + v)<br>P = 100 / f (cm)  [dioptre]<small>At u = 2F the image is the same size as the object and v = 2F</small></div>' +
      '<p>Notice: beyond 2F the image is smaller and falls between F and 2F; between F and 2F the image is larger and beyond 2F.</p>'+
      '<p class="arn">العدسة المحدبة تجمع الأشعة: ١/f = ١/u + ١/v، والصورة تبقى حادة لما الحاجز يقف عند v.</p>',
    quiz: [
      { q: 'u = 20 cm and v = 20 cm. What is the focal length?', a: ['10 cm', '20 cm', '40 cm', '5 cm'], c: 0, e: '1/f = 1/20 + 1/20 = 0.1, so f = 10 cm. Note that u = v = 2f.' },
      { q: 'u = 16 cm and v = 26.7 cm. What is f?', a: ['10.0 cm', '42.7 cm', '13.4 cm', '5.0 cm'], c: 0, e: 'f = uv/(u+v) = (16 &times; 26.7) &divide; 42.7 = 427.2 &divide; 42.7 = 10.0 cm.' },
      { q: 'A lens of focal length 10 cm. What is its power?', a: ['10 dioptre', '0.1 dioptre', '100 dioptre', '1 dioptre'], c: 0, e: 'P = 100/f(cm) = 100/10 = 10 dioptre, which is also 1/f in metres = 1/0.1.' },
      { q: 'If the object moves very far away (u &rarr; &infin;), where does the image form?', a: ['At the focus (v = f)', 'At 2f', 'At the lens', 'No image forms'], c: 0, e: 'From 1/f = 1/u + 1/v, as u &rarr; &infin; the term 1/u &rarr; 0, so v &rarr; f. That is the definition of the focus.' }
    ],
    mount: function (host) {
      var F = 10, BENCH = 56;
      var US = [16, 18, 20, 22, 24];
      var st = { u: 16, v: 10, rec: {} };

      host.innerHTML =
        '<div class="sim"><div class="stage"></div><div class="ctrls" id="lc"></div>' +
        '<div class="readout" id="lr"></div><div class="btns" id="lb"></div></div>' +
        '<div id="lt"></div>' +
        '<div class="ansrow" id="la" style="display:none">' +
        '<div class="field"><label>Mean f</label><div class="in"><input id="lF" type="text" inputmode="decimal"><em>cm</em></div></div>' +
        '<div class="field"><label>Lens power P</label><div class="in"><input id="lP" type="text" inputmode="decimal"><em>dioptre</em></div></div>' +
        '</div>' +
        '<div class="btns" id="lb2" style="display:none"><button class="btn" id="lchk" type="button">Check f and P</button></div>' +
        '<div class="fb" id="lfb"></div>';

      var stage = host.querySelector('.stage');
      var fbEl = host.querySelector('#lfb');
      function show(ok, msg, why) { fbEl.className = 'fb show ' + (ok ? 'ok' : 'bad'); fbEl.innerHTML = '<b>' + msg + '</b>' + (why ? '<span class="why">' + why + '</span>' : ''); }

      var tbl = U.table([
        { t: 'Position', s: 'u vs 2F' }, { t: 'u', s: 'cm' }, { t: 'v', s: 'cm' },
        { t: '1/u', s: 'cm⁻¹' }, { t: '1/v', s: 'cm⁻¹' }, { t: '1/f', s: 'cm⁻¹' }, { t: 'f', s: 'cm' }
      ], { rows: 5, meanRow: 'Mean (f)' });
      var POSLBL = ['u < 2F', 'u < 2F', 'u = 2F', 'u > 2F', 'u > 2F'];
      US.forEach(function (u, i) { tbl.cell(i, 0).textContent = POSLBL[i]; tbl.cell(i, 1).textContent = String(u); });
      host.querySelector('#lt').appendChild(tbl.node);

      var usl = U.slider({
        label: 'Object distance u', min: 14, max: 30, step: 0.5, value: 16, unit: 'cm',
        fmt: function (v) { return U.f(v, 1); },
        onInput: function (v) { st.u = v; draw(); }
      });
      var vsl = U.slider({
        label: 'Screen distance v', min: 8, max: 40, step: 0.1, value: 10, unit: 'cm',
        fmt: function (v) { return U.f(v, 1); },
        onInput: function (v) { st.v = v; draw(); }
      });
      host.querySelector('#lc').appendChild(usl.node);
      host.querySelector('#lc').appendChild(vsl.node);

      var roS = U.ro('Image', '');
      var roV = U.ro('Required distance', 'cm');
      host.querySelector('#lr').appendChild(roS.node);
      host.querySelector('#lr').appendChild(roV.node);

      host.querySelector('#lb').appendChild(U.btn('Record reading', '', function () {
        var vTrue = F * st.u / (st.u - F);
        if (Math.abs(st.v - vTrue) > 0.2) {
          show(false, 'The image is not sharp at that distance',
            'Slide the screen until the image is as sharp as it gets. (The right distance is about ' + U.f(vTrue, 1) + ' cm, but find it yourself.)');
          return;
        }
        var i = US.indexOf(st.u);
        if (i < 0) { show(false, 'Pick u from the table', 'The table has u = ' + US.join(', ') + ' cm. Move the object to one of them.'); return; }
        var v = vTrue;
        var f = (st.u * v) / (st.u + v);
        tbl.set(i, 2, U.f(v, 1)); tbl.set(i, 3, U.f(1 / st.u, 4)); tbl.set(i, 4, U.f(1 / v, 4));
        tbl.set(i, 5, U.f(1 / st.u + 1 / v, 4)); tbl.set(i, 6, U.f(f, 2));
        st.rec[st.u] = f;
        var vals = Object.keys(st.rec).map(function (k) { return st.rec[k]; });
        if (vals.length) tbl.set(5, 6, U.f(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length, 2));
        show(true, 'Recorded: u = ' + U.f(st.u, 1) + ' cm, v = ' + U.f(v, 1) + ' cm, f = ' + U.f(f, 2) + ' cm', 'f = uv/(u+v).');
        if (vals.length === 5) {
          host.querySelector('#la').style.display = 'grid';
          host.querySelector('#lb2').style.display = 'flex';
        }
      }));

      host.querySelector('#lchk').addEventListener('click', function () {
        var f = U.num(host.querySelector('#lF').value), p = U.num(host.querySelector('#lP').value);
        if (!isFinite(f) || !isFinite(p)) { show(false, 'Enter f and P', ''); return; }
        if (Math.abs(f - F) < 0.6 && Math.abs(p - 100 / F) < 0.8) {
          show(true, 'Correct &check;  f = ' + F + ' cm, P = ' + (100 / F) + ' dioptre',
            'The mean f from the table is ' + F + ' cm, so P = 100 &divide; ' + F + ' = ' + (100 / F) + ' dioptre.');
          U.store.set('lens', { touched: true, solved: true });
        } else {
          show(false, 'Not yet', 'The mean should come out as ' + F + ' cm, with P = 100/f = ' + (100 / F) + ' dioptre.');
        }
      });

      function draw() {
        var w = Math.max(300, stage.clientWidth || 340), H = 312;
        var ppc = (w - 40) / BENCH;
        var xL = 20 + 26 * ppc;                       // lens position on bench
        var u = st.u, vTrue = F * u / (u - F);
        var xO = xL - u * ppc, xS = xL + st.v * ppc;
        var axisY = 168, objH = 42;
        var m = vTrue / u;
        var imgH = Math.min(120, objH * m);
        var yImg = axisY - imgH;

        var s = '<rect x="0" y="0" width="' + w + '" height="' + H + '" fill="#08111c"/>';
        // bench
        s += '<rect x="10" y="' + (axisY + 2) + '" width="' + (w - 20) + '" height="8" rx="3" fill="#24384f"/>';
        for (var c = 0; c <= BENCH; c += 4) {
          var x = 20 + c * ppc;
          if (x > w - 12) break;
          s += '<line x1="' + x + '" y1="' + (axisY + 10) + '" x2="' + x + '" y2="' + (axisY + 15) + '" stroke="#3d5876"/>';
        }
        // axis
        s += '<line x1="14" y1="' + axisY + '" x2="' + (w - 14) + '" y2="' + axisY + '" stroke="#2b435e" stroke-dasharray="4 4"/>';
        // rays
        var yTip = axisY - objH;
        s += '<line x1="' + xO + '" y1="' + yTip + '" x2="' + xL + '" y2="' + yTip + '" stroke="#c9a227" stroke-width="1" opacity="0.75"/>';
        s += '<line x1="' + xL + '" y1="' + yTip + '" x2="' + (xL + vTrue * ppc) + '" y2="' + yImg + '" stroke="#c9a227" stroke-width="1" opacity="0.75"/>';
        s += '<line x1="' + xO + '" y1="' + yTip + '" x2="' + (xL + vTrue * ppc) + '" y2="' + yImg + '" stroke="#c9a227" stroke-width="0.9" opacity="0.45"/>';
        // object (candle)
        s += '<rect x="' + (xO - 4) + '" y="' + yTip + '" width="8" height="' + objH + '" rx="3" fill="#e3c66d"/>';
        s += '<ellipse cx="' + xO + '" cy="' + (yTip - 6) + '" rx="4" ry="7" fill="#f0a04b"/>';
        s += '<text x="' + xO + '" y="' + (axisY + 30) + '" font-size="10" fill="#9fb3c8" text-anchor="middle">Object</text>';
        // lens
        s += '<path d="M' + xL + ' ' + (axisY - 70) + ' q 26 70 0 140 q -26 -70 0 -140 z" fill="#7fb2e5" opacity="0.22" stroke="#7fb2e5" stroke-width="1.6"/>';
        s += '<text x="' + xL + '" y="' + (axisY + 30) + '" font-size="10" fill="#7fb2e5" text-anchor="middle">Lens</text>';
        // screen
        var sharp = Math.abs(st.v - vTrue) <= 0.2;
        s += '<defs><filter id="lblur"><feGaussianBlur stdDeviation="' + Math.min(7, Math.abs(st.v - vTrue) * 1.6).toFixed(2) + '"/></filter></defs>';
        s += '<rect x="' + (xS - 4) + '" y="' + (axisY - 100) + '" width="8" height="200" rx="3" fill="#e9e3d3" opacity="0.9"/>';
        var shownH = Math.min(110, objH * (st.v / u));
        s += '<g filter="url(#lblur)"><line x1="' + xS + '" y1="' + axisY + '" x2="' + xS + '" y2="' + (axisY - shownH) + '" stroke="#6ee7a8" stroke-width="5" stroke-linecap="round"/></g>';
        s += '<text x="' + xS + '" y="' + (axisY + 134) + '" font-size="10" fill="' + (sharp ? '#6ee7a8' : '#9fb3c8') + '" text-anchor="middle">Screen</text>';
        // measures
        s += '<line x1="' + xO + '" y1="' + (axisY + 18) + '" x2="' + xL + '" y2="' + (axisY + 18) + '" stroke="#9fb3c8" stroke-width="1"/>';
        s += '<text x="' + ((xO + xL) / 2) + '" y="' + (axisY + 50) + '" font-size="10.5" fill="#c3d0de" text-anchor="middle">u = ' + U.f(u, 1) + ' cm</text>';
        s += '<line x1="' + xL + '" y1="' + (axisY + 18) + '" x2="' + xS + '" y2="' + (axisY + 18) + '" stroke="#9fb3c8" stroke-width="1"/>';
        s += '<text x="' + ((xL + xS) / 2) + '" y="' + (axisY + 108) + '" font-size="10.5" fill="#c3d0de" text-anchor="middle">v = ' + U.f(st.v, 1) + ' cm</text>';
        s += '<text x="' + (w / 2) + '" y="22" font-size="11.5" fill="' + (sharp ? '#6ee7a8' : '#9fb3c8') + '" text-anchor="middle">' +
          (sharp ? 'Image is sharp &check; — record the reading' : 'Slide the screen until the image is sharp') + '</text>';
        stage.innerHTML = U.svg(w, H, s);
        roS.set(sharp ? 'sharp' : 'blurred', sharp);
        roV.set(U.f(vTrue, 1));
      }
      window.addEventListener('resize', debounce(draw, 150));
      draw();
    }
  };
})();
