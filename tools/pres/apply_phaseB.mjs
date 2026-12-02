// apply_phaseB.mjs SITE [--write-snippets DIR]   (idempotent: every block carries a marker comment)
import fs from 'fs'; import path from 'path';
const site = process.argv[2];
// files are edited with LF in memory and written back with the line ending they had
const EOL = {};
const rd = f => { const t = fs.readFileSync(path.join(site, f), 'utf8'); EOL[f] = t.includes('\r\n'); return t.replace(/\r\n/g, '\n'); };
const wr = (f, s) => fs.writeFileSync(path.join(site, f), EOL[f] ? s.replace(/\n/g, '\r\n') : s);
const log = []; const NEW = ['map.html', 'timeline.html', 'how.html', 'verify.html'];
function once(s, anchor, repl, what, f) { const i = s.indexOf(anchor); if (i < 0) { log.push(`!! ${f}: anchor not found for ${what}`); return s; } log.push(`ok ${f}: ${what}`); return s.slice(0, i) + repl + s.slice(i + anchor.length); }

/* ---------- flow diagram helper ---------- */
function flow(steps, label) { // steps: [cls, title, line1, line2]
  const n = steps.length, W = 960, gap = 18, bw = (W - 16 - gap * (n - 1)) / n, H = 96; let x = 8, o = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">`;
  steps.forEach(([c, a, b, d], i) => {
    const mx = (x + bw / 2).toFixed(1);
    o += `<rect class="${c}" x="${x.toFixed(1)}" y="12" width="${bw.toFixed(1)}" height="72" rx="8"/><text x="${mx}" y="${d ? 36 : 44}" text-anchor="middle">${a}</text><text class="s" x="${mx}" y="${d ? 54 : 62}" text-anchor="middle">${b}</text>` + (d ? `<text class="s" x="${mx}" y="70" text-anchor="middle">${d}</text>` : '');
    if (i < n - 1) o += `<path class="ln" d="M${(x + bw + 2).toFixed(1)} 48h${gap - 9}"/><path class="ah" d="M${(x + bw + gap - 1).toFixed(1)} 48l-7 -4v8z"/>`;
    x += bw + gap;
  });
  return o + '</svg>';
}
const m1 = (wide, title, rows, fig, cap) => `<!-- pres:m1 -->
<section aria-labelledby="m1-h">
  <div class="eyebrow">In one minute</div>
  <h2 id="m1-h">${title}</h2>
  <div class="m1${wide ? ' wide' : ''}">
    <div class="txt"><dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
    <figure><div class="fig">${fig}</div><figcaption>${cap}</figcaption></figure>
  </div>
</section>
`;
/* ---------- figures ---------- */
function fig217() { // 7 blocks x 31 columns (drawn: 13 columns, then dots)
  let o = '<svg viewBox="0 0 420 250" role="img" aria-label="Seven rows of 31 vertices. The top row, block 0, is a coclique. Every column is a clique of seven vertices; the 31 columns partition the vertex set.">';
  const cols = 13, x0 = 74, dx = 22, y0 = 44, dy = 28, hc = 5;
  o += `<rect class="bo" x="${x0 - 12}" y="${y0 - 12}" width="${(cols - 1) * dx + 58}" height="24" rx="12"/><rect class="bh" x="${x0 + hc * dx - 11}" y="${y0 - 14}" width="22" height="${6 * dy + 28}" rx="11" fill-opacity=".85"/>`;
  for (let j = 0; j < 7; j++) { o += `<text class="s" x="8" y="${y0 + j * dy + 4}">block ${j}</text>`; for (let i = 0; i < cols; i++) o += `<circle class="nd" cx="${x0 + i * dx}" cy="${y0 + j * dy}" r="5"/>`; o += `<text class="s" x="${x0 + cols * dx - 4}" y="${y0 + j * dy + 4}">…</text>`; }
  o += `<text class="s" x="${x0 + hc * dx}" y="${y0 + 6 * dy + 32}" text-anchor="middle">a clique of 7</text><text class="s" x="${x0 + (cols - 1) * dx + 46}" y="${y0 - 22}" text-anchor="end">block 0: a coclique of 31</text><text class="s" x="${x0 - 8}" y="${y0 + 6 * dy + 32}">x = 0</text><text class="s" x="${x0 + (cols - 1) * dx + 46}" y="${y0 + 6 * dy + 32}" text-anchor="end">… x = 30</text>`;
  return o + '</svg>';
}
function fig288() {
  return `<svg viewBox="0 0 420 230" role="img" aria-label="Two orbits of the automorphism group: 64 points and 224 cosets. A point has 28 neighbours among the points and 84 among the cosets; a coset has 24 neighbours among the points and 88 among the cosets.">
<circle class="bo" cx="105" cy="122" r="62"/><circle class="bh" cx="300" cy="122" r="92"/>
<text class="m" x="105" y="116" text-anchor="middle">64 points</text><text class="s" x="105" y="134" text-anchor="middle">of 𝔽₈²</text>
<text class="m" x="300" y="116" text-anchor="middle">224 cosets</text><text class="s" x="300" y="134" text-anchor="middle">of C₁₂ in 2⁶:(7:6)</text>
<path class="ln" d="M150 80Q190 44 232 64"/><path class="ln" d="M150 164Q190 200 232 180"/>
<text class="s" x="186" y="46" text-anchor="middle">84 per point</text><text class="s" x="186" y="214" text-anchor="middle">24 per coset</text>
<text class="s" x="105" y="164" text-anchor="middle">28 inside</text><text class="s" x="300" y="164" text-anchor="middle">88 inside</text>
<text class="s" x="210" y="16" text-anchor="middle">every vertex: 28 + 84 = 24 + 88 = 112 neighbours</text></svg>`;
}
function fig833() {
  let o = '<svg viewBox="0 0 420 270" role="img" aria-label="Seventeen fibres arranged in a circle, each a copy of Paley(49). One four-cycle of the cover is drawn: two opposite vertices are marked positive and two negative.">';
  const cx = 140, cy = 135, R = 104, P = []; for (let i = 0; i < 17; i++) { const a = 2 * Math.PI * i / 17 - Math.PI / 2; P.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
  const cyc = [0, 4, 8, 13], pt = i => P[i].map(z => z.toFixed(1)).join(' ');
  o += `<path class="lp" d="M${pt(cyc[0])}L${pt(cyc[1])}M${pt(cyc[2])}L${pt(cyc[3])}M${pt(cyc[3])}L${pt(cyc[0])}"/><path class="lm" d="M${pt(cyc[1])}L${pt(cyc[2])}"/>`;
  P.forEach((p, i) => { const k = cyc.indexOf(i); o += `<circle class="${k < 0 ? 'nd' : k % 2 === 0 ? 'nk' : 'nh'}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${k < 0 ? 7 : 9}"/>`; });
  o += `<text class="s" x="${cx}" y="${cy - 4}" text-anchor="middle">17 fibres,</text><text class="s" x="${cx}" y="${cy + 12}" text-anchor="middle">each Paley(49)</text>`;
  o += `<path class="lp" d="M276 60h28"/><text class="s" x="310" y="64">edge of Paley(17)</text><path class="lm" d="M276 84h28"/><text class="s" x="310" y="88">non-edge</text><circle class="nk" cx="290" cy="112" r="7"/><text class="s" x="310" y="116">positive side</text><circle class="nh" cx="290" cy="138" r="7"/><text class="s" x="310" y="142">negative side</text><text class="s" x="276" y="176">34 four-cycles cover</text><text class="s" x="276" y="192">all 136 pairs of fibres;</text><text class="s" x="276" y="208">each cycle has an odd</text><text class="s" x="276" y="224">number of Paley(17) edges</text>`;
  return o + '</svg>';
}
/* ---------- the seven boxes ---------- */
const M1 = {
 'srg217.html': m1(false, 'A graph on 217 vertices from one table over ℤ₃₁', [
   ['Result', 'The first graph with parameters (217,66,15,22), and so also (217,150,105,100). The row was marked “?” in Brouwer\'s table until 18 October 2026.'],
   ['Idea', 'Take seven copies of ℤ₃₁. Whether (x, i) and (y, j) are adjacent depends only on the difference y − x and on the pair of blocks, and each rule is a union of {0} and cosets of the subgroup of index 6 of 𝔽₃₁*.'],
   ['Proof', 'By hand: the products of these cosets are given by the cyclotomic numbers of order 6, a 6 × 6 table, and symmetry reduces 49 identities to six.'],
   ['Check', 'A thirty-line program confirms the file in under a second: <a href="verify.html#v217">verify it yourself</a>.']],
   fig217(), 'The vertices are ℤ₃₁ × {0, …, 6}. Block 0 is a coclique; each column is a clique of seven vertices, and the 31 columns partition the graph. There are no other 7-cliques, so the graph is not geometric.'),
 'srg288_112.html': m1(false, 'A graph on 288 vertices with two kinds of vertices', [
   ['Result', 'The first graph with parameters (288,112,36,48), and so also (288,175,110,100). The row was “?” in Brouwer\'s table on 1 November 2026; version 1.1 of the paper adds a second graph.'],
   ['Idea', 'A group of order 2688 acts on the 64 points of the plane 𝔽₈² and on the 224 cosets of a cyclic subgroup of order 12. The graph is a union of orbits of the group on pairs.'],
   ['Found', 'By a search over groups with two orbits: the computer tries the unions of orbits with the right degree and keeps those that satisfy the equation of a strongly regular graph.'],
   ['Check', 'Strong regularity is a computer result. A blind referee rebuilt the graph from the text of the definition and obtained the same canonical form: <a href="verify.html#v288">verify it yourself</a>.']],
   fig288(), 'The two orbits of the automorphism group 2⁶:(7:6). The partition is equitable: the numbers of neighbours in each part do not depend on the vertex chosen.'),
 'srg833.html': m1(false, 'A conference graph on 833 vertices from a signed cover', [
   ['Result', 'The first graph with parameters (833,416,207,208). It is a conference graph, so a symmetric conference matrix of order 834 exists; none was known.'],
   ['Idea', 'Take 17 copies of the Paley graph on 49 points, one for each point of Paley(17). Two copies are joined by a rule on the lines of the plane 𝔽₇². Which lines are used is governed by a partition of the 136 pairs of copies into 34 four-cycles with signs.'],
   ['Proof', 'By hand, by Fourier analysis over 𝔽₄₉: for each character the matrix splits into one 4 × 4 block per four-cycle, and each block squares to 17 exactly when the cycle has an odd number of Paley(17) edges.'],
   ['Check', 'A 60-line program rebuilds the graph from the table of cycles and checks all pairs in about a second: <a href="verify.html#v833">verify it yourself</a>. The template is due to J. Yip.']],
   fig833(), 'A four-cycle of the kind the cover uses (schematic). In each cycle two opposite fibres are positive and two negative; every fibre is positive in four cycles and negative in four.'),
 'srg300.html': m1(true, 'Why no graph with parameters (300,117,60,36) exists', [
   ['Result', 'No strongly regular graph has parameters (300,117,60,36) or (300,182,100,126). No symmetry is assumed. With it, all twelve parameter sets of Koolen and Gebremichel\'s Table 1 are excluded.'],
   ['Idea', 'A graph with these parameters would give 300 vectors in a space of 27 dimensions, and these span a lattice. The proof shows that no lattice can hold them.'],
   ['Check', 'One script re-checks all certificates in about nine minutes, and the finite core is checked by the Lean 4 kernel: <a href="verify.html#v300">verify it yourself</a>.']],
   flow([['bx', 'Graph', '300 vertices', ''], ['bh', 'Lattice', 'A + 3I + J has rank 27;', 'vertices are short vectors'], ['bh', '8 forms', 'discriminant forms,', 'found by hand'], ['bc', 'Gluing', 'even unimodular', 'lattice of rank 32'], ['bc', 'Equations', 'theta series, pinned', 'types, lower bounds'], ['bk', 'Infeasible', 'Farkas certificates,', 'two generators'], ['bx', 'No graph', 'all 8 forms', 'excluded']],
     'Proof flow: the graph gives a lattice of rank 27; eight discriminant forms are possible; each glues to an even unimodular lattice of rank 32; its theta series give linear equations; exact Farkas certificates show every system is infeasible; so no graph exists.'),
   'Teal steps are proved by hand, amber steps are exact computation, and the red step is checked by certificates that need no solver.'),
 'srg232.html': m1(true, 'Why no graph with parameters (232,77,36,20) exists', [
   ['Result', 'No strongly regular graph has parameters (232,77,36,20) or (232,154,96,114). Joint paper of A. Kovaľ and D. Plummer; the paper states that the nonexistence is the result of D. Plummer.'],
   ['Idea', 'As for 300 vertices, the graph would give a lattice, and only two kinds of lattice are possible. One falls to the earlier method. For the other, the equations of all gluings are imposed on the same unknowns and reduced by a symmetry; that step, due to D. Plummer, decides the row.'],
   ['Check', 'Exact Farkas certificates for both cases, and 1782 machine-checked proofs for the conditions they use. The replay takes under two hours: <a href="verify.html#v232">verify it yourself</a>.']],
   flow([['bx', 'Graph', '232 vertices', ''], ['bh', 'Lattice', 'A + 3I + J', 'has rank 29'], ['bh', '2 forms', 'orders 156, 18876,', 'found by hand'], ['bc', 'All gluings', 'rank 32, equations on', 'shared unknowns'], ['bo', 'Reduction', 'by a stabiliser', '(D. Plummer)'], ['bk', 'Infeasible', 'Farkas certificates,', '1782 LRAT proofs'], ['bx', 'No graph', 'both forms', 'excluded']],
     'Proof flow: the graph gives a lattice of rank 29; exactly two discriminant forms are possible; the equations of all gluings to even unimodular lattices of rank 32 are imposed on shared unknowns and reduced by a stabiliser, the step due to D. Plummer; exact Farkas certificates with LRAT proofs show both systems are infeasible; so no graph exists.'),
   'Teal steps are proved by hand, amber steps are exact computation; the green step is the reduction due to D. Plummer that decides the form of order 18876.'),
 'srg442.html': m1(true, '2356 graphs on 442 points, counted completely', [
   ['Result', 'A complete census of one natural family: 2356 pairwise non-isomorphic strongly regular graphs with parameters (442,231,120,121) or, after complementing, (442,210,99,100). Joint paper of D. Plummer and A. Kovaľ; the first graph on the row is due to D. Plummer.'],
   ['Idea', 'A regular two-graph on 442 points contains many graphs, one for each suitable way of switching a set of points. The paper finds every switching set that meets each of the nine fibres in a union of parallel lines, in two two-graphs.'],
   ['Check', 'The census was computed on both sides with independently written programs, and isomorphism was tested with two canonical labelings: <a href="verify.html#v442">verify it yourself</a>.']],
   flow([['bx', '2 two-graphs', 'Mathon\'s, and one with', 'Paley(49) fibres'], ['bh', 'Line pieces', 'switching sets made', 'of parallel lines'], ['bc', '5145 members', '15 frames of 7³, per', 'two-graph and degree'], ['bc', '575 + 603', 'isomorphism classes', 'in each two-graph'], ['bo', '2356 graphs', 'pairwise', 'non-isomorphic']],
     'Flow of the census: two conference two-graphs on 442 points; switching sets made of parallel lines; 5145 members in 15 frames for each two-graph and degree; 575 plus 603 isomorphism classes in each two-graph; 2356 pairwise non-isomorphic graphs.'),
   '2 · (575 + 603) = 2356. Of these graphs 2256 have a trivial automorphism group, and 29 were known before the census.'),
 'bmv.html': m1(true, 'One test on the parameters, seventy open pairs excluded', [
   ['Result', 'For 70 complementary pairs of parameter sets that were open in Brouwer\'s table, from 96 to 1288 vertices, no strongly regular graph exists.'],
   ['Idea', 'The vertices of a graph with integral eigenvalues span a lattice. A fingerprint of that lattice, its discriminant form, must satisfy three exact conditions. For these 70 pairs no fingerprint satisfies all three, so there is no lattice and no graph. Only the four numbers (v, k, λ, μ) are used.'],
   ['Check', '28 pairs have proofs by hand, the simplest by a parity argument that is formalised in Lean 4; 42 rest on finite enumerations repeated by at least two independent programs: <a href="verify.html#vbmv">verify it yourself</a>.']],
   flow([['bx', 'Parameters', '(v, k, λ, μ), integral', 'eigenvalues'], ['bh', 'Vertex lattice', 'a maximal even', 'overlattice'], ['bh', 'Three conditions', 'anisotropic, Milgram,', 'vertex-sum identity'], ['bc', 'List the forms', 'a finite search, by', 'hand or by program'], ['bk', 'None exists', 'for 70 open pairs', ''], ['bx', 'No graph', '28 by hand,', '42 by two programs']],
     'Flow of the test: from the parameters to the vertex lattice; its discriminant form must be anisotropic, satisfy Milgram\'s formula and an identity for the vertex sum; the possible forms are listed; for 70 open pairs none exists; so no graph exists.'),
   'The test accepts every parameter set of the table with integral eigenvalues for which a graph is known. Version 1.2 of the paper records that the parity case was found first by D. Obata and independently by D. Djematene.'),
};

const GLANCE = `<!-- pres:glance -->
<section aria-labelledby="glance-h">
  <div class="eyebrow">Results at a glance</div>
  <h2 id="glance-h">What has been settled</h2>
  <div class="glance">
    <a class="g gn" href="#no-h"><b>81</b><span class="k">open pairs with no graph</span><span class="d">10 proofs of our own, 1 joint proof, and 70 pairs by one lattice condition</span></a>
    <a class="g gy" href="#yes-h"><b>21</b><span class="k">parameter sets realised</span><span class="d">new graphs on 160 to 1296 vertices; every graph can be checked from its file</span></a>
    <a class="g gy" href="#uq-h"><b>8</b><span class="k">sets with exactly one graph</span><span class="d">two regular two-graphs and two classical graphs proved unique</span></a>
    <a class="g" href="papers.html"><b>27</b><span class="k">preprints and notes</span><span class="d">each with a DOI or a public repository, data and programs; not yet peer-reviewed</span></a>
  </div>
  <div class="fl">
    <a class="fy" href="srg833.html"><span class="tag">new graph · 29 Oct 2026</span><span class="p">srg(833, 416, 207, 208)</span><span class="w">The first graph on its row, and a symmetric conference matrix of order 834. First member of an infinite family.</span><span class="meta"><span class="chip hand">proof by hand</span><span class="chip">Brouwer: “+”</span></span><span class="go">Read the construction →</span></a>
    <a class="fy" href="srg288_112.html"><span class="tag">new graph · 1 Nov 2026</span><span class="p">srg(288, 112, 36, 48)</span><span class="w">The first graph on its row: 64 points of a plane over 𝔽₈ and 224 cosets, under a group of order 2688.</span><span class="meta"><span class="chip comp">computer-assisted</span><span class="chip">Brouwer: “+”</span></span><span class="go">Read the construction →</span></a>
    <a class="fn" href="srg300.html"><span class="tag">no graph · 8 Nov 2026</span><span class="p">srg(300, 117, 60, 36)</span><span class="w">Excluded by lattices and theta series, with exact certificates from two generators and a finite core checked in Lean 4.</span><span class="meta"><span class="chip ok">Farkas certificates</span><span class="chip ok">Lean 4</span><span class="chip">Brouwer: “–”</span></span><span class="go">Read the proof →</span></a>
    <a class="fn" href="bmv.html"><span class="tag">no graph · 70 pairs</span><span class="p">v = 96 … 1288</span><span class="w">One test on the parameters alone excludes 70 open pairs: 28 by hand, 42 by enumerations repeated by at least two programs.</span><span class="meta"><span class="chip hand">28 by hand</span><span class="chip ok">parity part in Lean 4</span><span class="chip">Brouwer: “–”</span></span><span class="go">See all 70 →</span></a>
    <a class="fn" href="srg232.html"><span class="tag">no graph · joint · 2 Dec 2026</span><span class="p">srg(232, 77, 36, 20)</span><span class="w">Joint paper with D. Plummer, whose reduction decides the row. Every condition the certificates use has a machine-checked proof.</span><span class="meta"><span class="chip">joint with D. Plummer</span><span class="chip ok">1782 LRAT proofs</span></span><span class="go">Read the proof →</span></a>
  </div>
  <p>Also on open rows: the first <a href="srg217.html">srg(217,66,15,22)</a>, graphs on <a href="graphs.html">eighteen further parameter sets</a>, and a joint census of <a href="srg442.html">2356 graphs on 442 points</a>.</p>
  <div class="quick"><a class="chip" href="map.html">Map: our marks on Brouwer's table</a><a class="chip" href="timeline.html">Timeline of the results</a><a class="chip" href="verify.html">Verify it yourself</a><a class="chip" href="how.html">How we work</a></div>
</section>
`;
const COLLAB = `<!-- pres:collab -->
<section aria-labelledby="col-h">
  <div class="eyebrow">Collaborations</div>
  <h2 id="col-h">Joint work, and credit to others</h2>
  <p>This site shows our own results and joint work that has been released. Results of other authors are listed in the <a href="https://tonykoval.github.io/srg-database/">SRG Library</a>.</p>
  <div class="collab">
    <div class="box"><h3>Joint papers with Dylan Plummer</h3>
      <ul>
        <li><a href="srg442.html">Strongly regular graphs on 442 points</a> (D. Plummer and A. Kovaľ, 23 November 2026): a census of 2356 graphs. The first srg(442,210,99,100) is due to D. Plummer.</li>
        <li><a href="srg232.html">There is no srg(232,77,36,20)</a> (A. Kovaľ and D. Plummer, public since 2 December 2026). The paper states that the nonexistence is the result of D. Plummer.</li>
        <li><a href="drg.html">Distance-regular graphs and Q-polynomial schemes excluded by the 2-adic frame test</a> (D. Plummer and A. Kovaľ, public note, 2 December 2026).</li>
      </ul>
    </div>
    <div class="box"><h3>Credit recorded in our papers</h3>
      <ul>
        <li><strong>D. Obata</strong> and <strong>D. Djematene</strong>: the parity case of the <a href="bmv.html">uniform lattice condition</a> was found first by D. Obata (Zenodo, 9 September 2026) and independently by D. Djematene; version 1.2 of our paper records this.</li>
        <li><strong>D. Djematene</strong>: seven graphs with parameters <a href="srg243_22.html">(243,22,1,2)</a>, three of which we found again later; the order-three argument that our <a href="aut_orders.html">automorphism note</a> generalises; a 2-adic condition used in the <a href="gq.html">quadrangle note</a>.</li>
        <li><strong>J. Yip</strong>: the template behind the graph on <a href="srg833.html">833 vertices</a>.</li>
        <li><strong>H. Verma</strong>: the existence of <a href="srg85_42.html">srg(85,42,20,21)</a>, which we confirmed independently.</li>
        <li><strong>A. E. Brouwer</strong> maintains the table of parameters and enters the results.</li>
      </ul>
    </div>
  </div>
</section>
`;
if (process.argv[3] === '--write-snippets') {
  const d = process.argv[4]; fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, 'index_glance.html'), GLANCE); fs.writeFileSync(path.join(d, 'about_collaborations.html'), COLLAB);
  for (const f in M1) fs.writeFileSync(path.join(d, 'one_minute_' + f), M1[f]);
  fs.writeFileSync(path.join(d, 'nav_entries.html'), 'after the "Open leads" link:\n<a href="map.html">Map</a><a href="timeline.html">Timeline</a><a href="verify.html">Verify</a>\nafter the "Method" link:\n<a href="how.html">How we work</a>\n');
  console.log('snippets written'); process.exit(0);
}
/* ---------- 1. navigation on every existing page ---------- */
let navN = 0;
for (const f of fs.readdirSync(site).filter(x => x.endsWith('.html') && !NEW.includes(x))) {
  let s = rd(f); if (s.includes('href="map.html">Map</a>')) continue;
  const a = s.match(/<a href="open\.html"[^>]*>Open leads<\/a>/), b = s.match(/<a href="method\.html"[^>]*>Method<\/a><\/nav>/);
  if (!a || !b) { log.push(`!! ${f}: nav anchors not found`); continue; }
  s = s.replace(a[0], a[0] + '<a href="map.html">Map</a><a href="timeline.html">Timeline</a><a href="verify.html">Verify</a>').replace(b[0], b[0].replace('</nav>', '<a href="how.html">How we work</a></nav>'));
  wr(f, s); navN++;
}
log.push(`ok nav entries added on ${navN} pages`);
const CSSLINK = '<link rel="stylesheet" href="assets/site.css">';
const addCss = (s, f) => s.includes('assets/pres.css') ? s : once(s, CSSLINK, CSSLINK + '\n<link rel="stylesheet" href="assets/pres.css">', 'pres.css link', f);
/* ---------- 2. index ---------- */
{ const f = 'index.html'; let s = rd(f);
  if (!s.includes('<!-- pres:glance -->')) {
    s = addCss(s, f);
    s = once(s, '</header>\n', '</header>\n\n' + GLANCE, 'results at a glance', f);
    s = once(s, '<div class="eyebrow">At a glance</div>', '<div class="eyebrow">By number of vertices</div>', 'rename the old eyebrow', f);
    s = once(s, 'See <a href="about.html">About</a><a href="method.html">Method</a>.', 'See <a href="about.html">About</a>, <a href="method.html">Method</a> and <a href="how.html">How we work</a>; every result can be re-checked with the commands on <a href="verify.html">Verify it yourself</a>.', 'last sentence of the checks section', f);
    if (s.includes('<!-- pres:glance -->')) wr(f, s); else log.push('!! index.html left unchanged'); } }
/* ---------- 3. papers ---------- */
{ const f = 'papers.html'; let s = rd(f);
  if (!s.includes('assets/papers.js')) {
    s = addCss(s, f);
    s = once(s, '.pp .t{font:600 17px/1.3 var(--head)}', '.pp .t{font:600 17px/1.3 var(--display)}', 'undefined font variable', f);
    s = once(s, '</div>\n</body>', '</div>\n<script src="assets/papers.js" defer></script>\n</body>', 'papers.js', f);
    wr(f, s); } }
/* ---------- 4. one-minute boxes ---------- */
for (const f in M1) { let s = rd(f); if (s.includes('<!-- pres:m1 -->')) continue; s = addCss(s, f); s = once(s, '</header>\n', '</header>\n\n' + M1[f], 'one-minute box', f); if (s.includes('<!-- pres:m1 -->')) wr(f, s); else log.push('!! ' + f + ' left unchanged'); }
/* ---------- 5. about: collaborations ---------- */
{ const f = 'about.html'; let s = rd(f);
  if (!s.includes('<!-- pres:collab -->')) { s = addCss(s, f); s = once(s, '<section aria-labelledby="au-h">', COLLAB + '\n<section aria-labelledby="au-h">', 'collaborations section', f);
    s = once(s, 'Last updated 30 November 2026.', 'Last updated 2 December 2026.', 'date', f); wr(f, s); } }
/* ---------- 6. README ---------- */
{ const f = 'README.md'; let s = rd(f);
  if (!s.includes('`map.html`')) { s = once(s, '| `about.html` |', '| `map.html`, `map_data.json` | interactive map of Brouwer\'s table up to 1300 vertices: every complementary pair by v and k, coloured by status; our marks link to the result pages |\n| `timeline.html` | the public results in order, newest first, with DOI and the Brouwer table update |\n| `verify.html` | for each result: what to download, the command that checks it, the expected output and the time |\n| `how.html` | how we work: ledger, evidence grades, controls, blind audits, certificates, roles |\n| `results.json` | one record per public paper: parameters, type, date, DOI, method tag, verification badges, Brouwer status, page |\n| `assets/pres.css`, `assets/papers.js` | presentation blocks shared by several pages; filter, badges and BibTeX boxes of `papers.html` |\n| `about.html` |', 'page table', f); wr(f, s); } }
console.log(log.join('\n'));
