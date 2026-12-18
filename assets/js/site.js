/* IFY Biology learning sites: shared behaviour.
   A page only needs <body data-page="..."> plus a module.js that sets window.MODULE.
   Everything below wires itself up from the HTML. */
(function () {
  'use strict';
  var store = {
    get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode: carry on without saving */ } }
  };
  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    for (var k in (attrs || {})) n.setAttribute(k, attrs[k]);
    if (html != null) n.innerHTML = html;
    return n;
  }
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var M = window.MODULE, body = document.body, pageId = body.getAttribute('data-page');

  /* ---------- frame: header, pathway rail, footer ---------- */
  if (M && pageId) {
    var progress = store.get('bio.progress', {});
    var mine = progress[M.id] || {};
    var idx = M.pages.findIndex(function (p) { return p.id === pageId; });
    var main = document.querySelector('main');

    var top = el('header', { 'class': 'top' },
      '<a href="' + M.root + 'index.html">IFY Biology</a><span class="crumb">' + M.title + '</span>' +
      '<button class="menu" aria-expanded="false">Stages</button>');
    var rail = el('nav', { 'class': 'rail', 'aria-label': 'Stages in this topic' });
    var layout = el('div', { 'class': 'layout' });
    body.insertBefore(top, body.firstChild);
    body.insertBefore(layout, main);
    layout.appendChild(rail);
    var col = el('div');
    layout.appendChild(col);
    col.appendChild(main);

    function drawRail() {
      rail.innerHTML = '<h2>' + M.railTitle + '</h2><ol>' + M.pages.map(function (p) {
        var cls = (p.id === pageId ? 'here ' : '') + (mine[p.id] ? 'done' : '');
        return (p.group ? '<li class="group">' + p.group + '</li>' : '') + '<li class="' + cls + '"><a href="' + p.file + '"' + (p.id === pageId ? ' aria-current="page"' : '') + '>' +
          p.title + (p.where ? '<span class="where">' + p.where + '</span>' : '') +
          (mine[p.id] ? '<span class="where">Done</span>' : '') + '</a></li>';
      }).join('') + '</ol>';
    }
    drawRail();
    top.querySelector('.menu').addEventListener('click', function () {
      var open = rail.classList.toggle('open');
      this.setAttribute('aria-expanded', open);
    });

    /* lens bar on pages that ask for it */
    if (body.hasAttribute('data-lenses')) {
      var names = { all: 'All four', carbon: 'Carbon', energy: 'Energy', hydrogen: 'Hydrogen and electrons', location: 'Location' };
      var bar = el('div', { 'class': 'lensbar', role: 'group', 'aria-label': 'Choose what to trace' }, '<span>Trace one thing at a time:</span>');
      Object.keys(names).forEach(function (k) {
        var b = el('button', { 'data-l': k, 'aria-pressed': 'false' }, names[k]);
        b.addEventListener('click', function () { setLens(k); });
        bar.appendChild(b);
      });
      col.insertBefore(bar, main);
      var setLens = function (k) {
        if (k === 'all') body.removeAttribute('data-lens'); else body.setAttribute('data-lens', k);
        all('button', bar).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-l') === k); });
        store.set('bio.lens', k);
      };
      setLens(store.get('bio.lens', 'all'));
    }

    /* footer: mark done, previous, next */
    var foot = el('div', { 'class': 'pagefoot' });
    var prev = M.pages[idx - 1], next = M.pages[idx + 1];
    if (prev) foot.appendChild(el('a', { 'class': 'btn ghost', href: prev.file }, 'Back: ' + prev.title));
    var done = el('button', { 'class': 'btn' + (mine[pageId] ? ' done' : '') }, mine[pageId] ? 'Marked as done' : 'Mark this stage as done');
    done.addEventListener('click', function () {
      mine[pageId] = !mine[pageId];
      progress[M.id] = mine; store.set('bio.progress', progress);
      done.textContent = mine[pageId] ? 'Marked as done' : 'Mark this stage as done';
      done.classList.toggle('done', !!mine[pageId]);
      drawRail();
    });
    foot.appendChild(done);
    if (next) foot.appendChild(el('a', { 'class': 'btn next', href: next.file }, 'Next: ' + next.title));
    main.appendChild(foot);
    main.appendChild(el('p', { 'class': 'credit' }, M.credit));
  }

  /* ---------- carbon dots: <span class="c" data-c="6" data-p="2"> ---------- */
  all('.c[data-c]').forEach(function (s) {
    var c = +s.getAttribute('data-c'), p = +(s.getAttribute('data-p') || 0), h = '';
    for (var i = 0; i < c; i++) h += '<i></i>';
    for (var j = 0; j < p; j++) h += '<i class="p l-energy" title="phosphate"></i>';
    s.innerHTML = h;
    s.classList.add('l-carbon');
    s.setAttribute('role', 'img');
    s.setAttribute('aria-label', c + ' carbon atoms' + (p ? ' and ' + p + ' phosphate group' + (p > 1 ? 's' : '') : ''));
  });

  /* ---------- step-through ---------- */
  all('.stepper').forEach(function (st) {
    var items = all('.stepper-text > li', st), n = items.length, step = 1;
    var ctl = el('div', { 'class': 'stepper-ctl' });
    var back = el('button', { 'class': 'btn ghost' }, 'Back'), fwd = el('button', { 'class': 'btn' }, 'Next step'), count = el('span', { 'class': 'count', 'aria-live': 'polite' });
    ctl.appendChild(back); ctl.appendChild(fwd); ctl.appendChild(count); st.appendChild(ctl);
    function draw() {
      items.forEach(function (li, i) { li.classList.toggle('current', i === step - 1); });
      all('[data-from]', st).forEach(function (e) { e.classList.toggle('off', step < +e.getAttribute('data-from')); });
      all('[data-at]', st).forEach(function (e) { e.classList.toggle('now', step === +e.getAttribute('data-at')); });
      back.disabled = step === 1; fwd.disabled = step === n;
      count.textContent = 'Step ' + step + ' of ' + n;
    }
    back.addEventListener('click', function () { if (step > 1) { step--; draw(); } });
    fwd.addEventListener('click', function () { if (step < n) { step++; draw(); } });
    draw();
  });

  /* ---------- quick check (one right answer, feedback on every option) ---------- */
  all('.check').forEach(function (c) {
    var fb = el('p', { 'class': 'check-fb', 'aria-live': 'polite' });
    c.appendChild(fb);
    all('button', c).forEach(function (b) {
      b.addEventListener('click', function () {
        var ok = b.hasAttribute('data-ok');
        all('button', c).forEach(function (x) { x.classList.remove('right', 'wrong'); });
        b.classList.add(ok ? 'right' : 'wrong');
        fb.innerHTML = '<b>' + (ok ? 'Correct. ' : 'Not this one. ') + '</b>' + (b.getAttribute('data-why') || '');
      });
    });
  });

  /* ---------- fill-in tables: <input data-a="2"> ---------- */
  all('table.fill').forEach(function (t) {
    var ctl = el('div', { 'class': 'fill-ctl' }), go = el('button', { 'class': 'btn' }, 'Check my table'), show = el('button', { 'class': 'btn ghost' }, 'Show the answers'), out = el('span', { 'aria-live': 'polite' });
    ctl.appendChild(go); ctl.appendChild(show); ctl.appendChild(out);
    t.parentNode.insertBefore(ctl, t.nextSibling);
    var ins = all('input', t);
    go.addEventListener('click', function () {
      var right = 0;
      ins.forEach(function (i) {
        var ok = i.value.trim() === i.getAttribute('data-a');
        i.classList.toggle('right', ok); i.classList.toggle('wrong', !ok); if (ok) right++;
      });
      out.textContent = right + ' of ' + ins.length + ' correct';
    });
    show.addEventListener('click', function () {
      ins.forEach(function (i) { i.value = i.getAttribute('data-a'); i.classList.remove('wrong'); i.classList.add('right'); });
      out.textContent = '';
    });
  });

  /* ---------- put in order: write the <li> items in the correct order ---------- */
  all('.order').forEach(function (o) {
    var src = all('.order-src > li', o).map(function (li, i) { return { t: li.innerHTML, i: i }; });
    o.querySelector('.order-src').remove();
    var mix = src.slice().sort(function (a, b) { return ((a.i * 7 + 3) % src.length) - ((b.i * 7 + 3) % src.length); });
    var pool = el('ul', { 'class': 'pool' }), line = el('ol', { 'class': 'line', 'aria-label': 'Your order' });
    var ctl = el('div', { 'class': 'fill-ctl' }), go = el('button', { 'class': 'btn' }, 'Check my order'), reset = el('button', { 'class': 'btn ghost' }, 'Start again'), out = el('span', { 'aria-live': 'polite' });
    function start() {
      pool.innerHTML = ''; line.innerHTML = ''; out.textContent = '';
      mix.forEach(function (m) {
        var li = el('li'), b = el('button', { 'class': 'item' }, m.t);
        b.addEventListener('click', function () { li.remove(); line.appendChild(el('li', { 'data-i': m.i }, m.t)); });
        li.appendChild(b); pool.appendChild(li);
      });
    }
    go.addEventListener('click', function () {
      var placed = all('li', line), right = 0;
      placed.forEach(function (li, k) { var ok = +li.getAttribute('data-i') === k; li.className = ok ? 'right' : 'wrong'; if (ok) right++; });
      out.textContent = placed.length < src.length ? 'Place every step first.' : right + ' of ' + src.length + ' in the right place';
    });
    reset.addEventListener('click', start);
    o.appendChild(el('p', { 'class': 'small' }, 'Tap the steps in the order they happen.'));
    o.appendChild(pool); o.appendChild(line); ctl.appendChild(go); ctl.appendChild(reset); ctl.appendChild(out); o.appendChild(ctl);
    start();
  });

  /* ---------- two-way or three-way switches: <div class="switch" data-target="#id"> ---------- */
  all('.switch').forEach(function (s) {
    var target = document.querySelector(s.getAttribute('data-target'));
    var btns = all('button', s);
    function pick(b) {
      btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      if (target) target.setAttribute('data-mode', b.getAttribute('data-mode'));
      all('[data-show]', target).forEach(function (e) { e.toggleAttribute('hidden', e.getAttribute('data-show').split(' ').indexOf(b.getAttribute('data-mode')) < 0); });
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { pick(b); }); });
    pick(btns[0]);
  });

  /* ---------- hub page: list of sites from registry.js ---------- */
  var hub = document.getElementById('sites');
  if (hub && window.SITES) {
    hub.innerHTML = window.SITES.map(function (s) {
      var p = store.get('bio.progress', {})[s.id] || {}, n = Object.keys(p).filter(function (k) { return p[k]; }).length;
      return '<li><span class="lo">' + s.lo + '</span><div>' +
        (s.href ? '<a href="' + s.href + '">' + s.title + '</a>' : '<b>' + s.title + '</b>') +
        '<p>' + s.about + '</p></div><span class="soon">' +
        (s.href ? (n ? n + ' of ' + s.pages + ' stages done' : s.pages + ' stages') : 'Not built yet') + '</span></li>';
    }).join('');
  }
})();
