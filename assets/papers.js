/* papers.html: search and filter bar, verification badges from results.json, "Cite this" BibTeX boxes.
   Progressive enhancement: without this script the page is the plain list. */
(function () {
  var cards = [].slice.call(document.querySelectorAll('.pp'));
  if (!cards.length) return;
  function text(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function field(card, name) {
    var r = '';
    [].forEach.call(card.querySelectorAll('.pd div'), function (d) { if (text(d.querySelector('dt')) === name) r = text(d.querySelector('dd')); });
    return r;
  }
  var KIND = { no: 'No graph', yes: 'New graphs', uniq: 'Exactly one graph', res: 'Restrictions', cor: 'Corollaries', joint: 'Joint work' };
  cards.forEach(function (c) {
    var sec = c.closest('section'), sid = sec ? sec.getAttribute('aria-labelledby') : '';
    var k = c.classList.contains('uniq') ? 'uniq' : c.classList.contains('yes') ? 'yes' : c.classList.contains('cor') ? 'cor' : 'no';
    if (sid === 'aut-h') k = 'res';
    var kinds = [k];
    if (/\band\b|,/.test(field(c, 'Authors'))) kinds.push('joint');   /* any card with a co-author (Plummer, Yip, ...) */
    c.setAttribute('data-kinds', kinds.join(' '));
    c._hay = text(c).toLowerCase();
    var a = c.querySelector('.d a[href*="doi.org/"]');
    c._doi = a ? a.getAttribute('href').replace(/^https?:\/\/doi\.org\//, '') : '';
    c._dois = [].map.call(c.querySelectorAll('.d a[href*="doi.org/"]'), function (x) { return x.getAttribute('href').replace(/^https?:\/\/doi\.org\//, ''); });
    var u = c.querySelector('.d a'); c._url = u ? u.getAttribute('href') : '';
  });

  /* ---- filter bar ---- */
  var first = document.querySelector('section[aria-labelledby="no-h"]');
  var bar = document.createElement('div'); bar.className = 'pf'; bar.setAttribute('role', 'search');
  var h = '<div class="row"><label class="n" for="pq">Search the papers</label><input type="search" id="pq" placeholder="a number of vertices, a method, a name: 288, Farkas, Lean, Plummer" autocomplete="off"></div><div class="row" id="pk"><button type="button" data-k="" aria-pressed="true">All</button>';
  Object.keys(KIND).forEach(function (k) { h += '<button type="button" data-k="' + k + '" aria-pressed="false">' + KIND[k] + '</button>'; });
  h += '<span class="n" id="pn" role="status" aria-live="polite"></span></div>';
  bar.innerHTML = h;
  if (first) first.parentNode.insertBefore(bar, first);
  var q = document.getElementById('pq'), kind = '';
  function apply() {
    var words = q.value.toLowerCase().split(/\s+/).filter(Boolean), n = 0;
    cards.forEach(function (c) {
      var ok = (!kind || c.getAttribute('data-kinds').split(' ').indexOf(kind) >= 0) && words.every(function (w) { return c._hay.indexOf(w) >= 0; });
      c.hidden = !ok; if (ok) n++;
    });
    [].forEach.call(document.querySelectorAll('section'), function (s) {
      var cs = s.querySelectorAll('.pp'); if (!cs.length) return;
      s.hidden = ![].some.call(cs, function (c) { return !c.hidden; });
    });
    document.getElementById('pn').textContent = n + ' of ' + cards.length + ' papers';
  }
  q.addEventListener('input', apply);
  document.getElementById('pk').addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return; kind = b.getAttribute('data-k');
    [].forEach.call(this.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    apply();
  });
  apply();

  /* ---- Cite this ---- */
  function bibKey(title) {
    var m = title.match(/\((\d+),(\d+),/); if (m) return 'koval2026srg' + m[1] + '_' + m[2];
    var w = title.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter(function (x) { return x.length > 3; });
    return 'koval2026' + (w[0] || 'srg') + (w[1] || '');
  }
  function tex(s) {
    return s.replace(/ľ/g, "{\\v{l}}").replace(/\bK2,n\b/g, '{$K_{2,n}$}').replace(/–/g, '--').replace(/Γ/g, '$\\Gamma$').replace(/[₀-₉]/g, function (ch) { return '$_' + (ch.charCodeAt(0) - 0x2080) + '$'; })
      .replace(/⁴/g, '$^4$').replace(/\^(\d+)/g, '$^{$1}$').replace(/×/g, '$\\times$').replace(/&/g, '\\&');
  }
  function bibtex(c) {
    var title = text(c.querySelector('.t')), au = field(c, 'Authors').replace(/\s+and\s+/g, ' and ');
    var names = au.split(' and ').map(function (n) { n = n.trim(); return n === 'A. Kovaľ' ? 'Kovaľ, Anton' : n === 'D. Plummer' ? 'Plummer, Dylan' : n; }).join(' and ');
    var ver = (text(c.querySelector('.d')).match(/\((v[0-9.]+)/) || [])[1] || '';
    var L = ['@misc{' + bibKey(title) + ',', '  author = {' + tex(names) + '},', '  title  = {' + tex(title) + '},', '  year   = {2026},'];
    if (c._doi) { L.push('  doi    = {' + c._doi + '},'); L.push('  url    = {https://doi.org/' + c._doi + '},'); L.push('  note   = {Preprint, Zenodo' + (ver ? ', version ' + ver.slice(1) : '') + '}'); }
    else { L.push('  url    = {' + c._url + '},'); L.push('  note   = {Public note with scripts and data}'); }
    L.push('}'); return L.join('\n');
  }
  function plain(c) {
    return field(c, 'Authors') + ', ' + text(c.querySelector('.t')) + ', preprint, 2026, ' + (c._doi ? 'doi:' + c._doi : c._url) + '.';
  }
  function copy(btn, s) {
    function done() { var o = btn.textContent; btn.textContent = 'copied'; setTimeout(function () { btn.textContent = o; }, 1500); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done, function () {});
  }
  cards.forEach(function (c, i) {
    var act = document.createElement('div'); act.className = 'act';
    var pre = document.createElement('pre'); pre.className = 'bib'; pre.id = 'bib' + i; pre.hidden = true; pre.tabIndex = 0; pre.textContent = bibtex(c);
    var b1 = document.createElement('button'); b1.type = 'button'; b1.textContent = 'Cite this'; b1.setAttribute('aria-expanded', 'false'); b1.setAttribute('aria-controls', pre.id);
    var b2 = document.createElement('button'); b2.type = 'button'; b2.textContent = 'copy BibTeX'; b2.hidden = true;
    var b3 = document.createElement('button'); b3.type = 'button'; b3.textContent = 'copy as text'; b3.hidden = true;
    b1.addEventListener('click', function () { var o = pre.hidden; pre.hidden = !o; b2.hidden = !o; b3.hidden = !o; b1.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    b2.addEventListener('click', function () { copy(b2, pre.textContent); });
    b3.addEventListener('click', function () { copy(b3, plain(c)); });
    act.appendChild(b1); act.appendChild(b2); act.appendChild(b3);
    c._act = act; c.appendChild(act); c.appendChild(pre);
  });

  /* ---- verification badges and verify links from results.json ---- */
  var CLS = { 'hand-proof': 'hand', 'hand-proof-part': 'hand', 'computer-assisted': 'comp', 'lean': 'ok', 'farkas': 'ok', 'exact-certificates': 'ok', 'lrat': 'ok', 'checked-unsat-proofs': 'ok', 'graph6-verifier': 'ok' };
  var VER = { srg217: 'v217', srg833: 'v833', srg288_112: 'v288', srg381: 'v381', newgraphs9: 'v9', twoorbit4: 'v4', multiorbit5: 'v5', srg300_117: 'v300', srg232_77: 'v232', srg225_261: 'v225', srg640_736: 'v640', srg189: 'v189', gq412: 'vgq412', dsrg85: 'vdsrg85', cover_pijoin: 'vcover', dsrg_t20: 'vdsrgt20', dsrg6385: 'vdsrg6385', books_ramsey: 'vbooks', designs49: 'vdesigns49', srg196_75: 'v196_75', srg460: 'v460', srg1053: 'v1053', bmv70: 'vbmv', srg154: 'v154', srg288_105: 'v288n', srg476: 'v476', srg196: 'v196',
    srg69: 'vrest', srg99_42: 'vrest', srg105: 'vrest', srg162: 'vrest', srg405: 'vrest', uniq243_253: 'vu243', twographs126_176: 'vutg', srg442: 'v442', lm_line_matching: 'vlm', hueckel_t10: 'vhueckel', drg_frame_test: 'vdrg', gq65: 'vgq', cayley_conference: 'vcay', cayley_open_rows: 'vcayrows', rbibd45: 'vrbibd45', aut_orders: 'vaut' };
  fetch('results.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (J) {
    if (!J) return;
    cards.forEach(function (c) {
      var r = null;
      J.results.forEach(function (x) {
        var ds = [x.doi, x.concept_doi].concat(x.other_dois ? Object.keys(x.other_dois).map(function (k) { return x.other_dois[k]; }) : []);
        if (ds.some(function (d) { return d && c._dois.indexOf(d) >= 0; }) || (x.url && x.url === c._url)) r = x;
      });
      if (!r) return;
      var d = document.createElement('div'); d.className = 'bdg'; d.setAttribute('aria-label', 'How it was checked');
      d.innerHTML = r.badges.map(function (b) { return '<span class="chip ' + (CLS[b] || '') + '">' + (J.badge_labels[b] || b) + '</span>'; }).join('');
      c.insertBefore(d, c.querySelector('.pd'));
      c._hay += ' ' + text(d).toLowerCase();
      if (VER[r.id]) { var a = document.createElement('a'); a.className = 'btn'; a.href = 'verify.html#' + VER[r.id]; a.textContent = 'Verify it yourself'; c._act.appendChild(a); }
    });
  }).catch(function () {});
})();
