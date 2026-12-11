/* ============================================================
   App — home page and routing between experiments
   Created by Dr. Mohamed Hamdy
   ============================================================ */
(function () {
  'use strict';

  var META = [
    { id: 'equipotential', en: 'Mapping of Equipotential Lines', ar: 'خطوط الجهد المتساوي',
      ds: 'Probe a water tank between two electrodes and mark the points that share one potential.',
      arn: 'مسح الحوض بإلكترودين وتحديد نقاط لها نفس الجهد.' },
    { id: 'viscosity', en: "Viscosity of Glycerine by Stokes' Method", ar: 'لزوجة الجليسرين',
      ds: 'Drop a steel ball through glycerine, time it over a fixed distance, get the viscosity from the slope.',
      arn: 'كرة تسقط في الجليسرين: قِس الزمن واحسب معامل اللزوجة.' },
    { id: 'oscilloscope', en: 'The Cathode-Ray Oscilloscope', ar: 'الأوسيلوسكوب',
      ds: 'Set volts/div and time/div, then read amplitude, period and frequency off the screen.',
      arn: 'اضبط الفولت/قسمة والزمن/قسمة واقرأ الموجة.' },
    { id: 'resistors', en: 'Resistors in Series', ar: 'مقاومات على التوالي',
      ds: 'Measure the current and the voltage across the pair, then compare with the sum of the two.',
      arn: 'قِس وقارن المقاومة الكلية بمجموع المقاومتين.' },
    { id: 'lens', en: 'Focal Length of a Convex Lens (u&ndash;v method)', ar: 'البعد البؤري لعدسة محدبة',
      ds: 'Move the object and the screen until the image is sharp, then get f from u and v.',
      arn: 'حرّك الحاجز لحد الصورة الحادة ثم احسب f.' },
    { id: 'forcetable', en: 'The Force Table', ar: 'طاولة القوى',
      ds: 'Two forces at a known angle; balance the third string and compare with the resultant.',
      arn: 'قوتان بزاوية، وازِن الثالثة وقارن بالمحصلة.' },
    { id: 'vernier', en: 'Vernier Caliper', ar: 'القدمة ذات الورنية',
      ds: 'Close the jaws on the block and read the main scale and the vernier to 0.01 cm.',
      arn: 'اقرأ المقياس الرئيسي والورنية بدقة 0.01 cm.' },
    { id: 'micrometer', en: 'Micrometer Screw Gauge', ar: 'الميكرومتر',
      ds: 'Measure the sphere five times to 0.01 mm, then get its volume and density.',
      arn: 'قِطْر الكرة خمس مرات ثم الحجم والكثافة.' },
    { id: 'hooke', en: "Hooke's Law", ar: 'قانون هوك',
      ds: 'Hang masses, read the extension off the ruler, and take k from the slope.',
      arn: 'علّق أوزانًا وراقب الاستطالة، والميل يعطيك k.' },
    { id: 'pendulum', en: 'Simple Pendulum', ar: 'البندول البسيط',
      ds: 'Time ten oscillations at several lengths and get g from the T&sup2;&ndash;L graph.',
      arn: 'قِس زمن ١٠ ذبذبات لعدة أطوال ثم احسب g.' },
    { id: 'surface', en: 'Surface Tension by Capillary Rise', ar: 'التوتر السطحي',
      ds: 'A capillary tube in a liquid; read the height of the column and compute T.',
      arn: 'أنبوب شعري في سائل: اقرأ ارتفاع العمود واحسب T.' },
    { id: 'ohm', en: "Ohm's Law", ar: 'قانون أوم',
      ds: 'Change the voltage, watch the current, and build the V&ndash;I line whose slope is R.',
      arn: 'غيّر الجهد وراقب التيار، وميل V–I هو المقاومة.' }
  ];

  var GUIDE = {
    equipotential: {
      start: 'Drag the probe inside the tank, then set the target level and record four points on that line.',
      mid: 'Keep going round the same level: notice that the voltmeter barely moves as you slide along the line.',
      done: 'All sixteen points are in. Look at the map: the lines crowd near the electrodes, where the field is strongest.'
    },
    viscosity: {
      start: 'Release a ball and watch the stopwatch: it starts only when the ball crosses the upper mark.',
      mid: 'Record the time, then change the radius and repeat. Watch how much faster the larger ball falls.',
      done: 'Plot v against r squared: if your points lie on a straight line through the origin, Stokes law is holding.'
    },
    oscilloscope: {
      start: 'Turn volts/div and time/div until one or two whole waves sit clearly on the screen.',
      mid: 'Count the squares from the centre line to the peak, then the squares in one whole wave.',
      done: 'Check your reading: amplitude = squares x volts/div, period = squares x time/div, and f = 1/T.'
    },
    resistors: {
      start: 'Change the supply voltage, then read the total voltage and the current.',
      mid: 'Record a few rows and watch V/I: it should stay the same as you change the voltage.',
      done: 'Compare the mean of V/I with 10 + 15: they should agree, which is what series connection predicts.'
    },
    lens: {
      start: 'Slide the screen back and forth until the image on it is as sharp as it can be.',
      mid: 'Record that pair, change the object distance to another u from the table, and find the sharp image again.',
      done: 'Look at the f column: it should stay near 10 cm whatever u is. That is the point of the method.'
    },
    forcetable: {
      start: 'Set the third string mass and angle until the ring sits centred on the pin.',
      mid: 'Note where the equilibrant sits, then work out the resultant, which points the opposite way.',
      done: 'Compare your measured resultant with the formula: they should agree to within a few hundredths of a newton.'
    },
    vernier: {
      start: 'Close the jaw on the block, then read the main scale and the vernier to 0.01 cm.',
      mid: 'Record the length, then switch the dimension and measure the width and the height the same way.',
      done: 'With l, b and h in, compute the volume and the density and check them.'
    },
    micrometer: {
      start: 'Turn the thimble until the spindle just touches the sphere, then read the sleeve and the thimble.',
      mid: 'Record the trial, back the spindle off and measure again in a different direction.',
      done: 'Take the mean of the five readings, convert to cm, then get the volume and the density.'
    },
    hooke: {
      start: 'Hang the 20 g mass and read the extension off the ruler at the pointer.',
      mid: 'Add masses one at a time. Notice the extension growing by the same amount each time.',
      done: 'Take the slope of extension against mass and convert it to k: that is the spring constant.'
    },
    pendulum: {
      start: 'Choose a length, release the bob and let the stopwatch run for ten whole oscillations.',
      mid: 'Record T10, then change the length. Notice that a longer pendulum takes longer.',
      done: 'Plot T squared against L: the slope gives g = 4 pi squared over the slope.'
    },
    surface: {
      start: 'Dip the tube and read the height of the column against the ruler at the meniscus.',
      mid: 'Repeat for three trials, then try a narrower tube and watch the column rise.',
      done: 'Average the three heights and compute T = h r rho g / 2, then try soap solution and compare.'
    },
    ohm: {
      start: 'Change the supply voltage, then read the voltmeter and the ammeter.',
      mid: 'Record each pair and watch the V-I plot: the points should fall on one straight line.',
      done: 'Take the slope of the line and compare it with V/I from the table: both give R.'
    }
  };

  function labById(id) {
    for (var i = 0; i < META.length; i++) if (META[i].id === id) return META[i];
    return null;
  }

  /* ---------------- home ---------------- */
  function renderHome(root) {
    var cards = META.map(function (m, i) {
      var st = U.store.status(m.id);
      return '<a class="card" href="#/lab/' + m.id + '">' +
        '<span class="no">' + (i + 1 < 10 ? '0' + (i + 1) : i + 1) + '</span>' +
        '<div class="en">' + m.en + '</div>' +
        '<div class="ar">' + m.ar + '</div>' +
        '<div class="ds">' + m.ds + '</div>' +
        '<span class="chip ' + (st.key === 'done' ? 'on' : '') + '">' + st.label + '</span>' +
        '</a>';
    }).join('');

    root.innerHTML =
      '<section class="hero">' +
      '<span class="kicker">Virtual lab &middot; 12 experiments</span>' +
      '<h2>Run the experiment yourself before the exam</h2>' +
      '<p class="lead">Every experiment here follows the steps you take in the lab: you drive the apparatus, read the numbers off the instruments, do the calculation, and check your answer straight away. The readings you take here are the readings you would write on the experiment sheet.</p>' +
      '<p class="arn">كل تجربة هنا بنفس خطوات المعمل: تقيس، تقرأ الأرقام من الأجهزة، وتحسب — والأرقام اللي تطلع لك هي اللي تكتبها في ورقة التجربة.</p>' +
      '</section>' +
      '<div class="how">' +
      '<div><b>1 &middot; Read the idea</b><span>Two minutes on what the experiment measures and why the formula works.</span></div>' +
      '<div><b>2 &middot; Work it yourself</b><span>Drag the apparatus, take the readings, and the calculation appears step by step.</span></div>' +
      '<div><b>3 &middot; Check yourself</b><span>Short questions that mark themselves and explain the reason. Progress is saved on your device.</span></div>' +
      '</div>' +
      '<div class="sec-h"><h3>Experiments</h3><i></i><small>Start anywhere</small></div>' +
      '<div class="grid">' + cards + '</div>' +
      '<div class="block" style="margin-top:22px">' +
      '<h3>Before you start</h3>' +
      '<p>The instruments here are computed from the physics itself, so a correct reading leads to the same result as the experiment sheet. A wrong reading gives a wrong calculation &mdash; exactly as it does in the lab.</p>' +
      '<p>Your progress and answers are saved in this browser, so you can stop and continue later. No sign-in needed.</p>' +
      '<p class="arn">القراءات محسوبة بقوانين الفيزياء نفسها، فلو قرأت الجهاز صح هتوصل لنفس النتيجة. تقدّمك محفوظ على جهازك من غير تسجيل دخول.</p>' +
      '</div>';
  }

  /* ---------------- lab ---------------- */
  function renderLab(root, id) {
    var m = labById(id);
    var lab = window.LABS[id];
    if (!m || !lab) {
      root.innerHTML = '<div class="block"><h3>Experiment not found</h3><p>Go back to the home page and pick an experiment.</p></div>';
      return;
    }
    U.store.set(id, { touched: true });

    var i = META.indexOf(m);
    var prev = META[i - 1], next = META[i + 1];

    root.innerHTML =
      '<div class="labbar"><a class="back" href="#/">&larr; All experiments</a>' +
      '<span class="chip">Experiment ' + (i + 1) + ' of ' + META.length + '</span>' +
      '<button class="back reset-b" type="button" id="labReset">Start over</button></div>' +
      '<header class="lab-h">' +
      '<div class="en">Experiment ' + (i + 1) + '</div>' +
      '<h2>' + m.en + '</h2>' +
      '<p class="arh">' + m.ar + '</p>' +
      '<p class="aim">' + (lab.aim || m.ds) + '</p>' +
      '</header>' +
      '<section class="block"><h3>The idea in brief</h3>' + lab.intro + '</section>' +
      '<section class="block"><h3>Try it yourself</h3>' +
      '<div class="prompt" id="promptBar"><b>Next</b><span id="promptTxt"></span></div>' +
      '<div id="labhost"></div></section>' +
      '<section class="block"><h3>Practice questions</h3>' +
      '<p class="sub">Answer, and see the mark and the reason straight away.' +
      '<button class="back reset-b" type="button" id="quizReset" style="margin-inline-start:10px">Clear answers</button></p>' +
      '<div id="quizhost"></div></section>' +
      '<div class="labbar" style="justify-content:space-between;padding-bottom:10px">' +
      (prev ? '<a class="back" href="#/lab/' + prev.id + '">&larr; ' + prev.en + '</a>' : '<span></span>') +
      (next ? '<a class="back" href="#/lab/' + next.id + '">' + next.en + ' &rarr;</a>' : '<span></span>') +
      '</div>';

    var rst = document.getElementById('labReset');
    if (rst) {
      var armed = false;
      rst.addEventListener('click', function () {
        if (!armed) {
          armed = true;
          rst.textContent = 'Tap again to clear';
          rst.classList.add('armed');
          setTimeout(function () { armed = false; rst.textContent = 'Start over'; rst.classList.remove('armed'); }, 3000);
          return;
        }
        U.store.clear(id);
        renderLab(root, id);
      });
    }
    var host = document.getElementById('labhost');
    try {
      lab.mount(host);
    } catch (err) {
      host.innerHTML = '<p style="color:#a8332b">The simulation failed to load: ' + (err && err.message) + '</p>';
    }
    var qhost = document.getElementById('quizhost');
    qhost.appendChild(U.quiz(lab.quiz || [], id));

    var qr = document.getElementById('quizReset');
    if (qr) qr.addEventListener('click', function () {
      var cur = U.store.get(id);
      U.store.set(id, { quiz: [], quizDone: false });
      qhost.innerHTML = '';
      qhost.appendChild(U.quiz(lab.quiz || [], id));
    });

    /* guided prompt: follows the student's progress in the simulation */
    var g = GUIDE[id], ptxt = document.getElementById('promptTxt');
    function refreshPrompt() {
      if (!g || !ptxt) return;
      var cells = document.querySelectorAll('#labhost table.tbl td');
      var filled = document.querySelectorAll('#labhost table.tbl td.filled').length;
      var dataCells = 0;
      for (var c = 0; c < cells.length; c++) if (!cells[c].classList.contains('lbl')) dataCells++;
      var ros = document.querySelectorAll('#labhost .ro b');
      var touched = false;
      for (var k = 0; k < ros.length; k++) if (ros[k].textContent.trim() !== '\u2014') touched = true;
      var msg;
      if (dataCells > 0) msg = filled === 0 ? g.start : (filled >= dataCells ? g.done : g.mid);
      else msg = touched ? g.mid : g.start;
      if (ptxt.textContent !== msg) ptxt.textContent = msg;
    }
    refreshPrompt();
    if (window.MutationObserver) {
      var mo = new MutationObserver(function () { refreshPrompt(); });
      var lh = document.getElementById('labhost');
      if (lh) mo.observe(lh, { childList: true, subtree: true, characterData: true });
    }
    window.scrollTo(0, 0);
  }

  /* ---------------- router ---------------- */
  function route() {
    var root = document.getElementById('app');
    var hash = location.hash || '#/';
    var m = hash.match(/^#\/lab\/([a-z]+)/i);
    if (m) renderLab(root, m[1]);
    else renderHome(root);
  }

  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', route);
  if (document.readyState !== 'loading') route();
})();
