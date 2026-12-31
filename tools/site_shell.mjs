// site_shell.mjs [SITE_DIR]: writes the shared shell into every page of the site.
//   node tools/site_shell.mjs            (from the site root; Node 18+, no packages)
// Shared parts, each between <!-- shell:NAME --> and <!-- /shell:NAME --> markers and rewritten on every run:
//   head   fonts, stylesheets, theme start-up script, assets/site.js
//   top    skip link, top bar with grouped menus, theme switch
//   art    the drawing behind the page title (img/graphs/, made by tools/graph_art.py)
//   facts  the key-facts box of a result page, from results.json
//   foot   the site footer
//   teaser, latest (index.html only): map teaser from map_data.json, newest results from results.json
// A page still in the old form (<div class="wrap"><nav class="site-nav">…<header>…</header>…<footer>…</footer></div>,
// as written by tools/pres/build_*.mjs) is converted first: the title goes into a band, the lead and chips into an
// intro section, the page's own footer lines into the site footer. Text inside the pages is never changed.
import fs from 'fs'; import path from 'path';
const site = process.argv[2] || '.';
const rd = f => fs.readFileSync(path.join(site, f), 'utf8');
const RES = JSON.parse(rd('results.json')); const MAP = JSON.parse(rd('map_data.json'));
const MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const fmt = d => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${MON[m - 1]} ${y}`; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- drawings ----------
const OWN = { 'index.html': 'srg217', 'srg217.html': 'srg217', 'srg243_22.html': 'srg243_22', 'srg288_112.html': 'srg288_112', 'srg442.html': 'srg441', 'srg833.html': 'srg833', 'graphs.html': 'twoorbit' };
// general pages share the drawing of srg(217,66,15,22); the footer says so. Pages about a graph that does not
// exist, and the notes on restrictions, get no graph drawing: their band shows a point lattice drawn in CSS.
const SHARED = new Set(['papers.html', 'map.html', 'timeline.html', 'about.html', 'how.html', 'method.html', 'verify.html', 'open.html']);
const artOf = f => OWN[f] || (SHARED.has(f) ? 'srg217' : null);

// ---------- menus ----------
const P = (h, pm, small) => [h, pm, small, true];
const L = (h, t, small) => [h, t, small, false];
const MENU = [
  { t: 'Results', mega: true, cols: [
    { h: 'New graphs', items: [P('srg217.html', '(217, 66, 15, 22)'), P('srg288_112.html', '(288, 112, 36, 48)'), P('srg833.html', '(833, 416, 207, 208)'), P('srg381.html', '(381, 140, 55, 49)', 'and S(2,7,127)'), L('graphs.html', 'Eighteen further sets', '160 to 1296 vertices'), P('srg243_22.html', '(243, 22, 1, 2)', 'found again'), L('dsrg85.html', 'Directed srg (85, 18, 6, 3, 4)', 'not a row of the table'), L('cover_pijoin.html', 'Covering π-join', 'infinite families of directed srg'), L('dsrg_t20.html', 'Directed srg by T20 lifts', 'infinite families from graphs on 96 and 70 vertices; no open row settled'), L('dsrg6385.html', 'Directed srg · twenty-four parameter sets', 'forty-eight open rows of the Brouwer–Hobart table')] },
    { h: 'No graph exists', wide: true, items: [P('srg69.html', '(69, 20, 7, 5)'), P('srg99_42.html', '(99, 42, 21, 15)'), P('srg105.html', '(105, 52, 21, 30)'), P('srg154.html', '(154, 72, 26, 40)'), P('srg162.html', '(162, 69, 36, 24)'), P('srg196.html', '(196, 81, 42, 27)'), P('srg288.html', '(288, 105, 52, 30)'), P('srg300.html', '(300, 117, 60, 36)'), P('srg405.html', '(405, 132, 63, 33)'), P('srg476.html', '(476, 133, 60, 28)'), L('bmv.html', '70 pairs', 'one lattice condition')] },
    { h: 'Uniqueness and restrictions', items: [L('twographs.html', 'Two-graphs on 126 and 176 points'), L('uniq243_253.html', 'srg on 243 and 253 vertices'), L('aut_orders.html', 'Prime-order automorphisms'), L('cayley_conference.html', 'Cayley conference graphs'), L('cayley_open_rows.html', 'No Cayley graph on six open rows', '343, 375, 495 and 875 vertices; the rows stay open'), L('gq.html', 'Generalized quadrangles'), L('rbibd45.html', 'Resolvable 2-(45,5,1) designs', 'no automorphism of order 5 preserving a resolution; no row of the table')], h2: 'Corollaries', items2: [L('books_ramsey.html', 'Book and K<sub>2,n</sub> Ramsey numbers', 'from conference graphs; no row of the table'), L('designs49.html', 'Symmetric designs of order 49', '2-(280,63,14) and 2-(261,65,16); no row of the table'), L('etf_status.html', 'Real equiangular tight frames', 'open cases of the Fickus–Mixon tables; no row of the table')] },
    { h: 'Joint work', items: [P('srg232.html', '(232, 77, 36, 20)', 'no graph'), P('srg225_261.html', '(225, 96, 51, 33)', 'and (261, 84, 39, 21): no graph'), P('srg640_736.html', '(640, 243, 66, 108)', 'and three on 690, 726, 736: no graph'), P('srg189.html', '(189, 60, 27, 15)', 'no graph, no pg(8,15,6)'), L('gq412.html', 'No GQ(4,12)', 'srg(245,52,3,13) stays open'), P('srg196_75.html', '(196, 75, 26, 30)', 'six graphs'), P('srg460.html', '(460, 99, 18, 22)', 'more than 2³⁵³ graphs'), P('srg868.html', '(868, 300, 110, 100)', 'more than 2²⁰⁶ graphs'), P('srg1053.html', '(1053, 526, 262, 263)', 'at least 4216 graphs'), P('srg1296_nl13.html', '(1296, 481, 172, 182)', '38 graphs'), L('srg442.html', '442 points', 'census'), L('drg.html', 'Distance-regular graphs'), L('lm.html', 'Line-matching graphs', 'theory, 768 and 1024'), L('hueckel_t10.html', 'Hückel energy at t = 10', '442 vertices · with D. Plummer'), L('conference_units.html', 'Conference graphs from weighing-matrix units', 'with J. Yip'), L('steiner22.html', 'Twenty-four Steiner systems', 'k = 8 and 9, with I. Hetman')], h2: 'Settled by another author', items2: [P('srg85_42.html', '(85, 42, 20, 21)', 'confirmed')] },
  ], all: [['papers.html', 'All papers and data'], ['index.html#glance-h', 'Results at a glance']] },
  { t: 'Explore', items: [L('map.html', 'Map of Brouwer\'s table'), L('timeline.html', 'Timeline'), L('open.html', 'Open leads'), L('https://tonykoval.github.io/srg-database/', 'SRG Library', 'external')] },
  { t: 'Method', items: [L('how.html', 'How we work'), L('method.html', 'Method'), L('verify.html', 'Verify it yourself')] },
];
const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="none" stroke="var(--hand)" stroke-width="1.5"><path d="M16 3 28.4 12 23.6 26.5H8.4L3.6 12Z"/><path d="M16 3 23.6 26.5 3.6 12H28.4L8.4 26.5Z" stroke="var(--comp)" stroke-width="1.2"/></g><g fill="var(--fg)"><circle cx="16" cy="3" r="2.3"/><circle cx="28.4" cy="12" r="2.3"/><circle cx="23.6" cy="26.5" r="2.3"/><circle cx="8.4" cy="26.5" r="2.3"/><circle cx="3.6" cy="12" r="2.3"/></g></svg>';
const link = (it, cur) => { const [h, t, small, mono] = it; return `<a href="${h}"${h === cur ? ' aria-current="page"' : ''}>${mono ? `<span class="pm">${t}</span>` : t}${small ? `<small>${small}</small>` : ''}</a>`; };
const TOP = cur => {
  let h = `<a class="skip-link" href="#main">Skip to content</a>\n<header class="site-header">\n<div class="bar">\n<a class="brand" href="index.html"${cur === 'index.html' ? ' aria-current="page"' : ''}>${LOGO}<span class="bt"><b>Open SRG Cases</b><small>Anton Kovaľ<span class="bt2"> · Brouwer's table</span></small></span></a>\n`;
  h += '<button class="icon-btn nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>\n';
  h += '<nav class="site-nav" id="site-nav" aria-label="Site">\n';
  for (const m of MENU) {
    const all = m.mega ? m.cols.flatMap(c => [...c.items, ...(c.items2 || [])]) : m.items;
    const isCur = all.some(it => it[0] === cur);
    h += `<details class="menu${m.mega ? ' mega' : ''}${isCur ? ' cur' : ''}" name="site-menu"><summary>${m.t}</summary><div class="panel">`;
    if (m.mega) {
      for (const c of m.cols) h += `<div class="col${c.wide ? ' wide' : ''}"><div class="gh">${c.h}</div>${c.items.map(it => link(it, cur)).join('')}${c.h2 ? `<div class="gh">${c.h2}</div>${c.items2.map(it => link(it, cur)).join('')}` : ''}</div>`;
      h += `<div class="all">${m.all.map(([u, t]) => `<a href="${u}"${u === cur ? ' aria-current="page"' : ''}>${t} →</a>`).join('')}</div>`;
    } else h += m.items.map(it => link(it, cur)).join('');
    h += '</div></details>\n';
  }
  h += `<a href="papers.html"${cur === 'papers.html' ? ' aria-current="page"' : ''}>Papers</a>\n<a href="about.html"${cur === 'about.html' ? ' aria-current="page"' : ''}>About</a>\n</nav>\n`;
  h += '<button class="icon-btn theme-toggle" type="button" aria-label="Switch between light and dark theme" title="Light or dark theme"><svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg><svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg></button>\n';
  return h + '</div>\n</header>';
};

// ---------- head ----------
const FONTS = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap';
const HEAD = f => {
  const art = artOf(f);
  return ['<meta name="color-scheme" content="light dark">',
    '<link rel="preconnect" href="https://fonts.googleapis.com">', '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    `<link rel="stylesheet" href="${FONTS}">`,
    art ? `<link rel="preload" as="image" type="image/webp" href="img/graphs/${art}-dark.webp"${f === 'index.html' ? ' fetchpriority="high"' : ''}>` : '',
    '<link rel="stylesheet" href="assets/site.css">', '<link rel="stylesheet" href="assets/pres.css">',
    `<script>(function(){var r=document.documentElement;r.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')r.setAttribute('data-theme',t)}catch(e){}})()</script>`,
    '<script src="assets/site.js" defer></script>'].filter(Boolean).join('\n');
};
const ART = f => { const a = artOf(f); return a ? `<figure class="band-art" aria-hidden="true"><img src="img/graphs/${a}-dark.webp" alt="" width="760" height="760" decoding="async"${f === 'index.html' ? ' fetchpriority="high"' : ''}></figure>` : ''; };

// ---------- key facts ----------
const TYPE = { nonexistence: 'Nonexistence', construction: 'Construction', classification: 'Classification', restriction: 'Restriction', joint: 'Joint work', corollary: 'Corollary' };
// colour class of a result: no (red), res (restriction), cor (corollary, neutral), yes (green)
const CLS = (r, kind) => /nonexistence/.test(kind) ? 'no' : r.type === 'restriction' ? 'res' : r.type === 'corollary' ? 'cor' : 'yes';
const VER = { srg217: 'v217', srg833: 'v833', srg288_112: 'v288', srg381: 'v381', srg300_117: 'v300', srg232_77: 'v232', srg225_261: 'v225', srg640_736: 'v640', srg189: 'v189', gq412: 'vgq412', dsrg85: 'vdsrg85', cover_pijoin: 'vcover', dsrg_t20: 'vdsrgt20', dsrg6385: 'vdsrg6385', books_ramsey: 'vbooks', designs49: 'vdesigns49', bmv70: 'vbmv', srg154: 'v154', srg288_105: 'v288n', srg476: 'v476', srg196: 'v196', srg69: 'vrest', srg99_42: 'vrest', srg105: 'vrest', srg162: 'vrest', srg405: 'vrest', uniq243_253: 'vu243', twographs126_176: 'vutg', srg442: 'v442', srg1296_nl13: 'v1296nl', srg868: 'v868', srg196_75: 'v196_75', srg460: 'v460', srg1053: 'v1053', lm_line_matching: 'vlm', hueckel_t10: 'vhueckel', yip_conference_units: 'vyip', steiner22_hetman: 'vsteiner22', drg_frame_test: 'vdrg', gq65: 'vgq', cayley_conference: 'vcay', cayley_open_rows: 'vcayrows', rbibd45: 'vrbibd45', aut_orders: 'vaut' };
const papers = rd('papers.html'); const verify = rd('verify.html');
const citeAnchor = doi => {   // the section of papers.html that lists this DOI
  if (!doi) return ''; const i = papers.indexOf('doi.org/' + doi); if (i < 0) return '';
  const m = [...papers.slice(0, i).matchAll(/<section aria-labelledby="([^"]+)"/g)].pop(); return m ? '#' + m[1] : '';
};
const FACTS = f => {
  const rs = RES.results.filter(r => r.page === f); if (rs.length !== 1) return '';
  const r = rs[0]; const kind = r.kind || r.type;
  const cls = CLS(r, kind);
  const row = (dt, dd, c) => `<div><dt>${dt}</dt><dd${c ? ` class="${c}"` : ''}>${dd}</dd></div>`;
  let h = `<aside class="facts f-${cls}" aria-labelledby="facts-h">\n<h2 id="facts-h">Key facts</h2>\n<dl>\n`;
  if (r.parameters) h += row('Parameters', esc(r.parameters), 'pm') + '\n';
  h += row('Result', esc(TYPE[r.type] || r.type) + (r.kind ? ' · ' + esc(r.kind) : '')) + '\n';
  h += row(r.authors.length > 1 ? 'Authors' : 'Author', esc(r.authors.join(', '))) + '\n';
  h += row('Date', esc(fmt(r.date)) + (r.date_precision ? ` <span class="muted">· ${esc(r.date_precision)}</span>` : '')) + '\n';
  if (r.doi) h += row('DOI', `<a href="https://doi.org/${r.doi}">${r.doi}</a>`) + '\n';
  if (r.brouwer && r.brouwer.note) h += row('Brouwer\'s table', esc(r.brouwer.note)) + '\n';
  if (r.badges && r.badges.length) h += row('Checked by', `<span class="chips">${r.badges.map(b => `<span class="chip">${esc(RES.badge_labels[b] || b)}</span>`).join('')}</span>`) + '\n';
  h += '</dl>\n<div class="acts">';
  if (r.doi) h += `<a href="https://doi.org/${r.doi}">Paper and data</a>`;
  h += `<a href="papers.html${citeAnchor(r.doi)}">Cite</a>`;
  const v = VER[r.id]; if (v && !verify.includes(`id="${v}"`)) throw new Error('verify anchor ' + v);
  h += `<a href="verify.html${v ? '#' + v : ''}">Verify</a></div>\n</aside>`;
  return h;
};

// ---------- footer ----------
const FOOT = f => `<div class="foot-grid">
<div class="who"><b>Open SRG Cases</b><span>Last updated ${fmt(RES.updated)}</span><span>ORCID <a href="https://orcid.org/0009-0009-3182-6626">0009-0009-3182-6626</a> · <a href="https://zenodo.org/search?q=creators.name%3A%22Kova%C4%BE%2C%20Anton%22&amp;l=list&amp;p=1&amp;s=25&amp;sort=newest">Zenodo</a> · <a href="https://github.com/tonykoval/srg-open-cases">GitHub</a></span></div>
<div><div class="fh">Results</div><ul><li><a href="papers.html">All papers and data</a></li><li><a href="graphs.html">New graphs</a></li><li><a href="bmv.html">70 pairs, one condition</a></li><li><a href="open.html">Open leads</a></li></ul></div>
<div><div class="fh">Explore</div><ul><li><a href="map.html">Map of Brouwer's table</a></li><li><a href="timeline.html">Timeline</a></li><li><a href="https://tonykoval.github.io/srg-database/">SRG Library</a></li><li><a href="https://aeb.win.tue.nl/graphs/srg/">Brouwer's table</a></li></ul></div>
<div><div class="fh">Method</div><ul><li><a href="how.html">How we work</a></li><li><a href="method.html">Method</a></li><li><a href="verify.html">Verify it yourself</a></li><li><a href="about.html">About</a></li></ul></div>
</div>
<div class="foot-note"><p>All results are preprints, not yet peer-reviewed; the papers are the authoritative versions. The work was done with substantial assistance from AI systems, coordinated and checked by the author, who is responsible for all content (<a href="about.html">About</a>). Text CC BY 4.0.</p>${SHARED.has(f) ? `\n<p>Drawing behind the page title: srg(217,66,15,22) (<a href="srg217.html">page</a>), the 7 orbits of its cyclic automorphism group C<sub>31</sub> as 7 rings of 31 vertices, all 7161 edges; <a href="tools/graph_art.py">drawn from the graph6 file</a>.</p>` : ''}</div>`;

// ---------- index: map teaser and latest results ----------
const TEASER = () => {
  const W = 640, H = 300, ML = 34, MB = 24, MT = 8, MR = 8, X = v => (ML + v / 1300 * (W - ML - MR)).toFixed(1), Y = k => (H - MB - k / 650 * (H - MT - MB)).toFixed(1);
  const grp = { other: [], open: [], no: [], yes: [], joint: [] };
  for (const r of MAP.rows) grp[r[4] === 0 ? 'open' : r[4] === 2 ? 'no' : r[4] === 3 ? 'joint' : (r[4] === 1 || r[4] === 6) ? 'yes' : 'other'].push(`M${X(r[0])} ${Y(r[1])}h0`);
  const c = MAP.counts, n = MAP.rows.length; let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Small copy of the map: ${n} complementary pairs of Brouwer's table by number of vertices and smaller degree, with the pairs settled by our papers marked."><g fill="none" stroke-linecap="round">`;
  s += `<path class="mt-ax" d="M${ML} ${MT}V${H - MB}H${W - MR}"/>`;
  for (const [k, w] of [['other', 2], ['open', 2.4], ['no', 6], ['yes', 7], ['joint', 8]]) s += `<path class="mt-${k}" stroke-width="${w}" d="${grp[k].join('')}"/>`;
  s += '</g>';
  for (const v of [0, 500, 1000]) s += `<text x="${X(v)}" y="${H - 7}" text-anchor="middle">${v}</text>`;
  s += `<text x="${W - MR}" y="${H - 7}" text-anchor="end">vertices v</text><text x="${ML - 6}" y="${+Y(600) + 4}" text-anchor="end">600</text><text x="${ML - 6}" y="${+Y(300) + 4}" text-anchor="end">300</text></svg>`;
  return `<a class="teaser" href="map.html">${s}<span class="tt"><span class="eyebrow">Status of ${fmt(MAP.generated)}</span><span class="lead">${n} complementary pairs with at most 1300 vertices, each one point; ${c[0]} are still open.</span><span class="tk"><span><i style="background:var(--ok)"></i>${c[1]} realised by us, ${c[6]} with exactly one graph</span><span><i style="background:var(--kill)"></i>${c[2]} excluded by us</span><span><i style="background:var(--comp)"></i>${c[3]} joint work</span></span><span class="go">Open the interactive map →</span></span></a>`;
};
const LATEST = () => '<ul class="latest">\n' + [...RES.results].sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0).slice(0, 6).map(r => {
  const kind = r.kind || r.type, cls = CLS(r, kind);
  return `<li><a class="l-${cls}" href="${r.page}"><time datetime="${r.date}">${fmt(r.date)}</time><b>${esc(r.title)}</b><span>${esc(TYPE[r.type] || r.type)}${r.kind ? ' · ' + esc(r.kind) : ''} · ${esc(r.authors.join(', '))}</span></a></li>`;
}).join('\n') + '\n</ul>';

// flagship cards of the index: a crop of the drawing where the page has one; a point lattice with a struck-out
// triangle for a graph that does not exist
const THUMB = href => { const a = OWN[href];
  return a ? `<span class="th th-${a}"><img src="img/graphs/${a}-dark.webp" alt="" width="760" height="760" loading="lazy" decoding="async"></span>`
    : '<span class="th lat"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 12 52 48H12Z" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2"/><g fill="#fff"><circle cx="32" cy="12" r="4.5"/><circle cx="52" cy="48" r="4.5"/><circle cx="12" cy="48" r="4.5"/></g><path d="M9 57 55 7" stroke="#f07a8a" stroke-width="3.5" stroke-linecap="round"/></svg></span>'; };

// ---------- conversion of an old-form page ----------
const blk = (name, body) => `<!-- shell:${name} -->\n${body}\n<!-- /shell:${name} -->`;
const INDEX_BAND = `<p class="tagline">Results on parameter sets marked “?” in A. E. Brouwer's table of strongly regular graphs: new graphs, nonexistence proofs and joint work, each with data and checks you can run.</p>
<div class="cta"><a class="btn primary" href="#glance-h">Results</a><a class="btn" href="map.html">Map</a><a class="btn" href="verify.html">Verify</a></div>`;
const INDEX_INTRO = `<p class="lead">A. E. Brouwer's table lists every feasible parameter set of strongly regular graphs and marks with “?” those for which nobody knows whether a graph exists. This site explains the rows settled from September to December 2026: what was proved or constructed, how it was checked, and where the papers and data are. All results are preprints, not yet peer-reviewed.</p>`;
function convert(f, s) {
  const m = s.match(/<body>\s*<div class="wrap">\s*<nav class="site-nav"[\s\S]*?<\/nav>\s*<header[^>]*>([\s\S]*?)<\/header>/);
  if (!m) throw new Error(f + ': old-form body not found');
  const inner = m[1].replace(/\s*<figure class="graph-art[\s\S]*?<\/figure>/, '');
  const h = inner.match(/^\s*(<div class="eyebrow">[\s\S]*?<\/div>)\s*(<h1>[\s\S]*?<\/h1>)([\s\S]*)$/);
  if (!h) throw new Error(f + ': header parts');
  let rest = h[3].trim(), extra = '', after = '';
  const isIndex = f === 'index.html';
  if (isIndex) {   // the long lead and the chips stay on the page, as a section of their own; the art caption stays in the intro
    const cap = rest.match(/<p class="art-cap">[\s\S]*?<\/p>/); if (!cap) throw new Error('index art-cap');
    after = `\n<section aria-labelledby="sum-h">\n  <div class="eyebrow">Summary</div>\n  <h2 id="sum-h">The results in full</h2>\n  ${rest.replace(cap[0], '').trim().replace('<p class="lead">', '<p>')}\n</section>\n`;
    rest = INDEX_INTRO + '\n  ' + cap[0]; extra = '\n' + INDEX_BAND;
  }
  const facts = FACTS(f);
  const body = `<body>\n${blk('top', '')}\n<main id="main">\n<header class="band${isIndex ? ' hero' : ''}${artOf(f) ? ' has-art' : ' no-art'}">\n${blk('art', '')}\n<div class="band-in">\n${h[1]}\n${h[2]}${extra}\n</div>\n</header>\n<div class="wrap">\n<section class="intro${facts ? ' has-facts' : ''}" aria-label="Overview">\n<div class="intro-main">\n  ${rest}\n</div>\n${blk('facts', '')}\n</section>`;
  s = s.replace(m[0], () => body);
  if (isIndex) {
    const g = s.match(/<section aria-labelledby="glance-h">[\s\S]*?<\/section>\n/); if (!g) throw new Error('index glance');
    const add = `\n<section aria-labelledby="teaser-h">\n  <div class="eyebrow">Map</div>\n  <h2 id="teaser-h">Our marks on Brouwer's table</h2>\n  ${blk('teaser', '')}\n</section>\n\n<section aria-labelledby="latest-h">\n  <div class="eyebrow">Latest results</div>\n  <h2 id="latest-h">Newest first</h2>\n  ${blk('latest', '')}\n  <p class="muted">The full list, with dates and Brouwer's table updates, is on the <a href="timeline.html">timeline</a>.</p>\n</section>\n${after}`;
    s = s.replace(g[0], () => g[0] + add);
    // flagship cards: thumbnail on top (a crop of the drawing where the page has one, a point lattice otherwise)
    s = s.replace(/<div class="fl">([\s\S]*?)<\/div>/, (all, cards) => '<div class="fl">' + cards.replace(/<a class="(f[ny])" href="([^"]+)">([\s\S]*?)<\/a>/g, (x, c, href, inn) => {
      return `<a class="${c}" href="${href}"><span class="th"></span><span class="bd">${inn}</span></a>`;
    }) + '</div>');
  }
  const ft = s.match(/<footer>([\s\S]*?)<\/footer>\s*<\/div>/); if (!ft) throw new Error(f + ': footer');
  s = s.replace(ft[0], () => `</div>\n</main>\n<footer class="site-foot">\n<div class="wrap">\n<div class="page-foot">${ft[1].replace(/\s+$/, '')}\n</div>\n${blk('foot', '')}\n</div>\n</footer>`);
  // head: drop the old font and stylesheet links, put the shared block where the first of them stood
  let placed = false;
  s = s.replace(/[ \t]*<link rel="(?:preconnect|stylesheet)" href="(?:https:\/\/fonts\.g[^"]*|assets\/(?:site|pres)\.css)"[^>]*>\n/g, () => { if (placed) return ''; placed = true; return blk('head', '') + '\n'; });
  if (!placed) throw new Error(f + ': head links');
  return s;
}

// ---------- run ----------
const files = fs.readdirSync(site).filter(f => f.endsWith('.html')); let conv = 0;
for (const f of files) {
  const raw = rd(f), crlf = raw.includes('\r\n'); let s = raw.replace(/\r\n/g, '\n');   // work on LF, write back the file's own line ends
  if (!s.includes('<!-- shell:top -->')) { s = convert(f, s); conv++; }
  const parts = { head: HEAD(f), top: TOP(f), art: ART(f), facts: FACTS(f), foot: FOOT(f) };
  if (f === 'index.html') {
    parts.teaser = TEASER(); parts.latest = LATEST();
    s = s.replace(/(<a class="f[ny]" href="([^"]+)">)<span class="th[^>]*>[\s\S]*?<\/span>(?=<span class="bd">)/g, (x, a, href) => a + THUMB(href));
  }
  for (const [k, v] of Object.entries(parts)) {
    const re = new RegExp(`<!-- shell:${k} -->[\\s\\S]*?<!-- /shell:${k} -->`);
    if (!re.test(s)) throw new Error(`${f}: no shell:${k} block`);
    s = s.replace(re, () => blk(k, v));
  }
  if (crlf) s = s.replace(/\n/g, '\r\n');
  if (s !== raw) fs.writeFileSync(path.join(site, f), s);
}
console.log(files.length, 'pages,', conv, 'converted from the old form');
