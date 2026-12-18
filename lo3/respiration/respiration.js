/* Behaviour used only by the respiration pages. */
(function () {
  'use strict';
  /* ---- cell map on "Four stages, three places" ---- */
  var map = document.getElementById('cellmap');
  if (map) {
    var info = {
      cytosol: '<p><b>Cytosol: glycolysis.</b> Glucose (6C) is split into two pyruvate (3C). The enzymes for glycolysis are dissolved in the cytosol. No oxygen is needed here.</p>',
      space: '<p><b>Intermembrane space.</b> The narrow space between the outer and inner membranes. During the last stage, protons (H<sup>+</sup>) are moved into it and build up to a high concentration.</p>',
      matrix: '<p><b>Matrix: link reaction and Krebs cycle.</b> Pyruvate enters the mitochondrion. Its carbon atoms are released as carbon dioxide and its hydrogen is collected by NAD and FAD. The enzymes for both stages are in the matrix.</p>',
      cristae: '<p><b>Cristae (inner membrane): electron transport chain.</b> Reduced NAD and reduced FAD deliver hydrogen to protein carriers in the membrane. Most of the ATP is made here. The folds give a large surface area for the carriers and for ATP synthase.</p>'
    };
    var out = document.getElementById('mapinfo'), zones = map.querySelectorAll('.hot');
    var pick = function (z) {
      zones.forEach(function (x) { x.classList.toggle('sel', x === z); });
      out.innerHTML = info[z.getAttribute('data-k')];
    };
    zones.forEach(function (z) {
      z.addEventListener('click', function (e) { e.stopPropagation(); pick(z); });
      z.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(z); } });
    });
  }

  /* ---- virtual respirometer (simulated values for practice only) ---- */
  var lab = document.getElementById('lab');
  if (lab) {
    var SEEDS = { 10: 9, 20: 16, 30: 24, 40: 31 }, BEADS = { 10: 1, 20: 2, 30: 4, 40: 4 };
    var drop = document.getElementById('drop'), rows = document.getElementById('runs'), msg = document.getElementById('labmsg'), n = 0;
    document.getElementById('run').addEventListener('click', function () {
      var t = +lab.querySelector('[name=temp]').value, what = lab.querySelector('[name=tube]').value, soda = lab.querySelector('[name=soda]').value === 'yes';
      var d = what === 'seeds' ? SEEDS[t] : BEADS[t];
      if (!soda && what === 'seeds') d = 1;
      drop.style.transition = 'none'; drop.style.transform = 'translateX(0)';
      void drop.getBoundingClientRect();
      drop.style.transition = ''; drop.style.transform = 'translateX(' + (-6 * d) + 'px)';
      n++;
      var tr = document.createElement('tr');
      tr.innerHTML = '<td>' + n + '</td><td>' + (what === 'seeds' ? 'Germinating seeds, 2.0 g' : 'Glass beads') + '</td><td>' + t + '</td><td>' + (soda ? 'Yes' : 'No') + '</td><td>' + d + '</td>';
      rows.appendChild(tr);
      msg.textContent = 'After 5 minutes the drop has moved ' + d + ' mm towards the tube.' + (!soda && what === 'seeds' ? ' With no soda lime, the carbon dioxide released replaces most of the oxygen used, so the gas volume hardly changes.' : '');
    });
    document.getElementById('clear').addEventListener('click', function () { rows.innerHTML = ''; n = 0; msg.textContent = ''; drop.style.transform = 'translateX(0)'; });
  }
  var calc = document.getElementById('calc');
  if (calc) {
    document.getElementById('work').addEventListener('click', function () {
      var v = function (k) { return parseFloat(calc.querySelector('[name=' + k + ']').value); };
      var s = v('s'), c = v('c'), r = v('r'), t = v('t'), m = v('m'), out = document.getElementById('working');
      if ([s, c, r, t, m].some(isNaN) || t <= 0 || m <= 0 || r <= 0) { out.innerHTML = '<p>Enter a number in every box. Time, mass and radius must be greater than zero.</p>'; return; }
      var d = s - c, a = Math.PI * r * r, vol = d * a, rate = vol / t, per = rate / m;
      var f = function (x) { return Number(x.toPrecision(3)); };
      out.innerHTML = '<ol><li>Corrected distance = ' + s + ' − ' + c + ' = <b>' + f(d) + ' mm</b></li>' +
        '<li>Cross-sectional area = π × ' + r + '² = <b>' + f(a) + ' mm²</b></li>' +
        '<li>Volume of oxygen = ' + f(d) + ' × ' + f(a) + ' = <b>' + f(vol) + ' mm³</b></li>' +
        '<li>Rate = ' + f(vol) + ' ÷ ' + t + ' = <b>' + f(rate) + ' mm³ min⁻¹</b></li>' +
        '<li>Rate for each gram = ' + f(rate) + ' ÷ ' + m + ' = <b>' + f(per) + ' mm³ g⁻¹ min⁻¹</b></li></ol>';
    });
  }

  /* ---- reset progress (Start here page) ---- */
  var reset = document.getElementById('reset');
  if (reset) reset.addEventListener('click', function () {
    try { var p = JSON.parse(localStorage.getItem('bio.progress')) || {}; delete p[window.MODULE.id]; localStorage.setItem('bio.progress', JSON.stringify(p)); } catch (e) {}
    location.reload();
  });
})();
