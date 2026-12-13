// build_results.mjs SITE_DIR  -> SITE_DIR/results.json   (lane SITE-PRES-1; every DOI below is on the site already)
import fs from 'fs';
const site = process.argv[2];
const bmv = JSON.parse(fs.readFileSync(site + '/data/bmv_table1.json', 'utf8')).pairs.map(p => [p.v, p.k, p.lambda, p.mu]);
const Z = id => '10.5281/zenodo.' + id;
const R = [];
const add = o => R.push(o);
const K = 'A. Kovaľ';
// ---- nonexistence, one row each
const no = (id, row, date, datePrec, doi, concept, method, badges, bDate, bNote, summary, page, extra = {}) => add(Object.assign({
  id, title: `No srg(${row.join(',')})`, type: 'nonexistence', authors: [K], rows: [row], parameters: `srg(${row.join(',')})`,
  date, date_precision: datePrec, doi: Z(doi), concept_doi: concept ? Z(concept) : null, method_tag: method, badges,
  status_current: 'excluded-by-us', brouwer: { mark: '–', date: bDate, note: bNote }, page, summary }, extra));
no('srg69', [69,20,7,5], '2026-10-07', 'deposit', 23209705, 23209704, 'lattice-classification', ['computer-assisted','two-programs','checked-unsat-proofs','ai-referee'], '2026-10-07', 'seen “–” on 7 Oct 2026',
   'The vertices span an even lattice of rank 24; its hosts are the Niemeier lattices and one genus of determinant 8, and the finite cases that remain are decided by two independent programs.', 'srg69.html');
no('srg99_42', [99,42,21,15], '2026-10-07', 'deposit', 23210773, 23210772, 'lattice-classification', ['computer-assisted','three-programs'], '2026-10-07', 'seen “–” on 7 Oct 2026',
   'Four discriminant forms; gluing leaves two unimodular hosts, and a certified enumeration of their norm-11 vectors finds no candidate.', 'srg99_42.html');
no('srg105', [105,52,21,30], '2026-10-07', 'deposit', 23210908, 23210907, 'lattice-classification', ['computer-assisted','two-derivations','ai-referee'], '2026-10-07', '“–” since 7 Oct 2026',
   'Two genera: 291 hosts each with a forbidden dual vector, and 49 glue lattices excluded by a frame identity, two enumerations and a Leech-lattice argument.', 'srg105.html');
no('srg154', [154,72,26,40], '2026-10-07', 'deposit', 23210954, 23210953, 'lattice-classification', ['hand-proof','two-derivations','lean'], '2026-10-07', '“–” since 7 Oct 2026',
   'By hand, plus a printed table: one genus dies on a dodecad of the Niemeier lattice A₁²⁴, the other on the frame identity or a spherical 7-design. The arithmetic core is checked in Lean 4.', 'srg154.html', { code_url: 'https://github.com/tonykoval/srg154-lean' });
no('srg162', [162,69,36,24], '2026-10-07', 'deposit', 23211005, 23211004, 'lattice-classification', ['computer-assisted','independent-audit','standalone-checker'], '2026-10-07', 'seen “–” on 7 Oct 2026',
   'Two forms of determinant 12: 2,968 hosts with a forbidden dual vector, 7,795 hosts where a certified enumeration finds no candidate.', 'srg162.html');
no('srg196', [196,81,42,27], '2026-10-12', 'deposit', 23296112, 23296111, 'lattice-theta-series', ['computer-assisted','hand-proof-part','farkas','blind-audit','ai-referee'], '2026-10-12', '“–” (Kovaľ + AI)',
   'Four discriminant forms by hand; odd unimodular lattices of rank 27 and 28 with their shadows give theta-series equations that are infeasible by exact Farkas certificates. Hence no partial geometry pg(6,18,4).', 'srg196.html');
no('srg288_105', [288,105,52,30], '2026-10-09', 'deposit', 23263506, 23263505, 'lattice-theta-series', ['computer-assisted','farkas','independent-audit','ai-referee'], '2026-10-11', 'seen “–” on 11 Oct 2026',
   'Four discriminant forms, each glued to an even unimodular lattice of rank 32; 1,297 exact theta-series equations force a negative root count or too few norm-4 vectors. Hence no pg(7,25,5).', 'srg288.html');
no('srg300_117', [300,117,60,36], '2026-11-08', 'deposit', 24056552, 24056551, 'lattice-theta-series', ['computer-assisted','hand-proof-part','farkas','two-generators','blind-referee','lean','same-model-control'], '2026-11-30', '“–” (ref. Koval26r, Kovaľ + AI), seen 30 Nov 2026',
   'Exactly eight discriminant forms, found by hand; each glues to an even unimodular lattice of rank 32, and every theta-series system is infeasible by exact Farkas certificates from two independent generators. The finite core is checked by the Lean 4 kernel.', 'srg300.html', { flagship: true });
no('srg405', [405,132,63,33], '2026-10-09', 'deposit', 23281574, 23263683, 'lattice-theta-series', ['computer-assisted','hand-proof-part','farkas','blind-audit','ai-referee'], '2026-10-11', 'seen “–” on 11 Oct 2026',
   'A new elementary counting lemma contradicts six printed theta-series equations for the main form; three further forms fall to exact certificates. Hence no pg(8,33,6).', 'srg405.html', { versions: 'v1.0 of 9 Oct 2026; v1.1 of 11 Oct 2026 (cited)' });
no('srg476', [476,133,60,28], '2026-10-12', 'deposit', 23295959, 23295958, 'lattice-theta-series', ['computer-assisted','hand-proof-part','farkas','blind-audit','ai-referee'], '2026-10-12', '“–” (Kovaľ + AI)',
   'Two discriminant forms and a counting lemma by hand; with the theta series of even unimodular lattices of rank 40 the systems are infeasible by two exact Farkas certificates.', 'srg476.html');
// ---- joint nonexistence
add({ id: 'srg232_77', title: 'No srg(232,77,36,20)', type: 'joint', kind: 'nonexistence', authors: [K, 'D. Plummer'], rows: [[232,77,36,20]], parameters: 'srg(232,77,36,20)',
  date: '2026-12-02', date_precision: 'public since', doi: Z(24731839), concept_doi: null, method_tag: 'lattice-theta-series',
  badges: ['computer-assisted','hand-proof-part','farkas','lrat','two-checkers','blind-rederivation','same-model-control','ai-referee','replayed-by-both-authors'],
  status_current: 'joint', map_status: 'joint', brouwer: { mark: '?', date: '2026-12-02', note: '“?” at deposit; reported to A. E. Brouwer on 2 Dec 2026' }, page: 'srg232.html', flagship: true,
  credit: 'The paper states that the nonexistence is the result of D. Plummer: the step that decides the row, a reduction of the coupled equations of all gluings by a stabiliser, is his.',
  summary: 'Two discriminant forms by hand; the theta-series equations of all gluings are coupled and reduced by the stabiliser of the class of the vertex sum; both systems are infeasible by exact Farkas certificates, and every vanishing condition has an LRAT proof accepted by two checkers.' });
add({ id: 'srg225_261', title: 'No srg(225,96,51,33) and no srg(261,84,39,21)', type: 'joint', kind: 'nonexistence', authors: [K, 'D. Plummer'], rows: [[225,96,51,33],[261,84,39,21]], parameters: 'srg(225,96,51,33) and srg(261,84,39,21)',
  date: '2026-12-07', date_precision: 'published (record dated 6 Dec 2026)', doi: Z(24905903), concept_doi: null, method_tag: 'lattice-theta-series',
  badges: ['computer-assisted','hand-proof-part','farkas','lrat','two-checkers','blind-rederivation','same-model-control','both-authors-independent-programs','replayed-by-both-authors','blind-referee'],
  status_current: 'joint', map_status: 'joint', brouwer: { mark: '–', date: '2026-12-08', note: '“?” at deposit; “–” (Kovaľ–Plummer) since 8 December 2026' }, page: 'srg225_261.html', flagship: true,
  credit: 'The paper states that the nonexistence of srg(225,96,51,33) is the result of D. Plummer, through his change of representation A + 3I + cJ with odd c > 1; for srg(261,84,39,21) the exclusions were found independently on both sides (D. Plummer all eight forms, with the translation relations; A. Kovaľ seven of eight forms in the original representation), and the paper gives both.',
  summary: 'Eight discriminant forms for each parameter set by hand; with the change of representation A + 3I + cJ (odd c > 1, form determined through a Witt-class argument) and, for 261, translations by the vertex vectors, every theta-series system is infeasible by exact Farkas certificates, and every vanishing condition beyond elementary inequalities has an LRAT proof accepted by two checkers. Hence also no partial geometry pg(8,21,6).' });
// ---- the uniform condition
add({ id: 'bmv70', title: '70 open pairs excluded by one lattice condition', type: 'nonexistence', authors: [K], rows: bmv, parameters: '70 complementary pairs, v = 96 … 1288',
  date: '2026-10-10', date_precision: 'paper date (v1.1 deposited 11 Oct 2026; v1.2 of 22 Nov 2026)', doi: Z(24449397), concept_doi: Z(23275432), other_dois: { 'v1.1': Z(23281359) }, method_tag: 'lattice-discriminant-form',
  badges: ['hand-proof-part','computer-assisted','two-programs','lean','same-model-control'], status_current: 'excluded-by-us',
  brouwer: { mark: '–', date: '2026-10-11', note: 'all 70 pairs “–” (11 Oct 2026)' }, page: 'bmv.html', flagship: true,
  credit: 'Version 1.2 records that the odd-determinant (parity) case was found first by D. Obata (Zenodo, 9 September 2026) and independently by D. Djematene.',
  code_url: 'https://github.com/tonykoval/srg-parity-lean',
  summary: 'The Bannai–Munemasa–Venkov lattice method, extended to every strongly regular graph with integral eigenvalues, gives a test on the parameters alone; 70 open complementary pairs fail it: 28 by hand, 42 by enumerations repeated by at least two programs.' });
// ---- uniqueness
add({ id: 'twographs126_176', title: 'The regular two-graphs on 126 and 176 points are unique', type: 'classification', authors: [K], rows: [[125,52,15,26],[175,72,20,36]], parameters: 'srg(125,52,15,26), srg(175,72,20,36) and complements',
  date: '2026-10-11', date_precision: 'deposit', doi: Z(23279444), concept_doi: Z(23279443), method_tag: 'lattice-leech-enumeration', badges: ['computer-assisted','ai-referee'],
  status_current: 'unique-by-us', map_status: 'unique-by-us', brouwer: { mark: '!', date: '2026-10-11', note: '“!” (unique by Kovaľ + AI) since 11 Oct 2026' }, page: 'twographs.html',
  summary: 'Milgram’s formula leaves eight discriminant forms; gluing excludes five or forces the Leech lattice, where an exhaustive enumeration finds only the two known two-graphs. Four parameter sets have exactly one graph.' });
add({ id: 'uniq243_253', title: 'srg(243,110,37,60) and srg(253,112,36,60) are unique', type: 'classification', authors: [K], rows: [[243,110,37,60],[253,112,36,60]], parameters: 'srg(243,110,37,60), srg(253,112,36,60) and complements',
  date: '2026-10-12', date_precision: 'deposit', doi: Z(23296040), concept_doi: Z(23296039), method_tag: 'lattice-leech-enumeration', badges: ['computer-assisted','two-audits','ai-referee','standalone-checker'],
  status_current: 'unique-by-us', map_status: 'unique-by-us', brouwer: { mark: '!', date: '2026-10-11', note: '“!” (unique by Kovaľ + AI) since 11 Oct 2026, as the site states' }, page: 'uniq243_253.html',
  summary: 'The Delsarte graph and the M₂₃ graph are the only graphs with their parameters, with no symmetry assumed: the lines are forced into the 276-line system of a norm-6 Leech vector, where a group-free enumeration gives only the known graph.' });
// ---- constructions
const yes = (id, title, rows, date, datePrec, doi, concept, method, badges, bDate, bNote, summary, page, extra = {}) => add(Object.assign({
  id, title, type: 'construction', authors: [K], rows, parameters: rows.map(r => `(${r.join(',')})`).join(', '), date, date_precision: datePrec, doi: Z(doi), concept_doi: Z(concept),
  method_tag: method, badges, status_current: 'realised-by-us', brouwer: { mark: '+', date: bDate, note: bNote }, page, summary }, extra));
yes('newgraphs9', 'New graphs on nine open parameter sets (250, 300, 320, 324, 486 vertices)', [[250,81,24,27],[300,69,18,15],[320,87,22,24],[320,88,24,24],[324,114,36,42],[324,133,52,56],[324,136,58,56],[486,97,16,20],[486,100,22,20]],
  '2026-10-07', 'deposit (rows reported from 29 Sep 2026)', 23210829, 23210828, 'orbital-fusion', ['graph6-verifier','computer-assisted','hand-proof-part'], '2026-09-30', '250, 300, 320, 486: “+” since 30 Sep 2026; 324: “+” seen 6 Oct 2026; (324,136,58,56) was already listed as existing',
  'Unions of orbitals of coset actions, and exact searches for partial difference sets on 324 vertices; several graphs have a proof of strong regularity by hand.', 'graphs.html');
yes('multiorbit5', 'Graphs on 306, 400, 576, 784 and 1296 vertices', [[306,55,4,11],[400,171,74,72],[576,253,112,110],[784,351,158,156],[1296,595,274,272]],
  '2026-10-12', 'deposit (v1.0); v1.1 of 29 Nov 2026 cited', 24653995, 23296157, 'two-orbit-fusion+bush-hadamard', ['graph6-verifier','computer-assisted','hand-proof-part'], '2026-10-11', '“+” since 11 Oct 2026; comments “OA(n, n/2−1)?” remain',
  'A Bush-type Hadamard graph with two orthogonal spreads of Delsarte cliques deleted (an infinite family), and a pseudo-GQ(5,10) graph on the non-square points of Q(4,5).', 'graphs.html#two-h', { other_dois: { 'v1.0': Z(23296158) } });
yes('twoorbit4', 'Graphs on 160, 232, 261 and 280 vertices', [[160,54,18,18],[232,63,14,18],[261,64,14,16],[280,63,14,14]],
  '2026-10-12', 'deposit (v1.0); v1.1 of 29 Nov 2026 cited', 24653649, 23313399, 'multi-orbit-fusion', ['graph6-verifier','computer-assisted','ai-referee'], '2026-10-12', '“?” until 12 Oct 2026, “+” since (Kovaľ + AI); comments on partial geometries remain',
  'Fusions of orbitals of PΓL(2,8) and 2⁴:(S₃×S₃) with two or three orbits; short descriptions by cross ratios over PG(1,8). None is geometric.', 'graphs.html#three-h', { other_dois: { 'v1.0': Z(23313400) } });
yes('srg217', 'A strongly regular graph with parameters (217,66,15,22)', [[217,66,15,22]], '2026-10-18', 'paper and deposit', 23454170, 23454169, 'block-cyclotomy',
  ['hand-proof','graph6-verifier','second-build','two-canonicalisers','ai-referee'], '2026-10-18', '“+” since 18 Oct 2026 (ref. Koval26o); comment “pg(6,10,2)?” kept',
  'The first graph on its row: a 7 × 7 block-circulant graph over ℤ₃₁ whose connection sets are unions of {0} and cosets of the index-6 subgroup of 𝔽₃₁*; strong regularity from the cyclotomic numbers of order 6.', 'srg217.html', { flagship: true });
yes('srg833', 'A strongly regular graph with parameters (833,416,207,208)', [[833,416,207,208]], '2026-10-29', 'deposit (v1.0); v1.2 of 30 Oct 2026', 23771335, 23771334, 'signed-cover-fibres',
  ['hand-proof','graph6-verifier','second-build','two-canonicalisers','blind-audit','ai-referee'], '2026-10-30', '“+” since 30 Oct 2026 (ref. Koval26p, Kovaľ + AI)',
  'The first graph on its row, a conference graph: 17 fibres Paley(49) over Paley(17), joined by line incidences along a signed four-cycle cover of K₁₇; hence a symmetric conference matrix of order 834.', 'srg833.html', { flagship: true, other_dois: { 'v1.2': Z(23811118) }, credit: 'The template is due to J. Yip.' });
yes('srg288_112', 'A strongly regular graph with parameters (288,112,36,48)', [[288,112,36,48]], '2026-11-02', 'deposit (graph found 1 Nov 2026); v1.1 of 29 Nov 2026 cited', 24653571, 23870796, 'two-orbit-fusion',
  ['graph6-verifier','computer-assisted','second-build','two-canonicalisers','blind-referee'], '2026-11-02', '“+” since 2 Nov 2026 (ref. Koval26q, Kovaľ + AI); comment “pg(7,15,3)?” remains',
  'The first graph on its row: the 64 points of 𝔽₈² and 224 cosets of a cyclic subgroup of order 12 in the affine group 2⁶:(7:6), the full automorphism group. Version 1.1 adds a second graph.', 'srg288_112.html', { flagship: true, other_dois: { 'v1.0': Z(23870797) } });
yes('srg381', 'A Steiner system S(2,7,127) and a strongly regular graph with parameters (381,140,55,49)', [[381,140,55,49]], '2026-12-09', 'published', 25012500, 25012499, 'kramer-mesner-prescribed-group',
  ['graph6-verifier','computer-assisted','two-programs','two-canonicalisers','blind-audit','same-model-control'], '2026-12-09', '“?” at deposit; “+” (S(2,7,127)) since 9 December 2026',
  'The first graph on its row: the block graph of a new Steiner system S(2,7,127), found by a Kramer–Mesner search with a prescribed automorphism group; the full automorphism group, of the design and of the graph, is SmallGroup(112,41) ≅ C₂ × AGL(1,8), with point orbits 7, 8, 56, 56. No cyclic S(2,7,127) exists.', 'srg381.html', { flagship: true, brouwer: { mark: '?', date: '2026-12-09', note: '“?” at deposit; “+” (S(2,7,127)) since 9 December 2026' } });
add({ id: 'srg243_22', title: 'Three graphs with parameters (243,22,1,2) found again by subgroup lifts', type: 'construction', kind: 'independent rediscovery', authors: [K], rows: [], parameters: '(243,22,1,2)',
  date: '2026-10-20', date_precision: 'deposit (v1.0); corrected v1.1 of 29 Nov 2026 cited', doi: Z(24653818), concept_doi: Z(23491894), other_dois: { 'v1.0': Z(23491895) }, method_tag: 'orbit-matrix-lift',
  badges: ['graph6-verifier','computer-assisted','correction-published'], status_current: 'realised-by-others', brouwer: { mark: '+', date: null, note: 'the row was already “+”' }, page: 'srg243_22.html',
  credit: 'The three graphs were found earlier by D. Djematene (public repository, 13 Oct 2026); the note is an independent rediscovery, as its corrected version 1.1 says.',
  summary: 'Three of the eight known graphs on this row, found again independently by lifting orbit matrices under prescribed subgroups. No new row and no new graph.' });
// ---- joint work
add({ id: 'srg442', title: 'Strongly regular graphs on 442 points from line pieces in two conference two-graphs', type: 'joint', kind: 'classification', authors: ['D. Plummer', K], rows: [[442,210,99,100]], parameters: '(442,210,99,100) and (442,231,120,121)',
  date: '2026-11-23', date_precision: 'deposit (paper dated 19 Nov 2026)', doi: Z(24480463), concept_doi: Z(24479238), method_tag: 'two-graph-line-pieces', badges: ['two-sides-independent-programs','two-canonicalisers','computer-assisted'],
  status_current: 'joint', map_status: 'joint', brouwer: { mark: '+', date: null, note: '“+” (Plummer; 2-graph)' }, page: 'srg442.html', flagship: true, code_url: 'https://github.com/dylan-plummer/srg442-line-pieces',
  credit: 'The first srg(442,210,99,100) is due to D. Plummer; the census is joint.',
  summary: 'A complete census of the line-piece regular members of two conference two-graphs on 442 points: 2356 pairwise non-isomorphic strongly regular graphs.' });
add({ id: 'drg_frame_test', title: 'Distance-regular graphs and Q-polynomial schemes excluded by the 2-adic frame test', type: 'joint', kind: 'nonexistence (beyond strongly regular graphs)', authors: ['D. Plummer', K], rows: [], parameters: 'distance-regular arrays and Q-polynomial schemes',
  date: '2026-12-02', date_precision: 'public since (note dated 1 Dec 2026)', doi: null, url: 'https://github.com/dylan-plummer/2-adic-frame-test', concept_doi: null, method_tag: '2-adic-frame-test', badges: ['both-authors-independent-programs','blind-recount','computer-assisted'],
  status_current: 'joint', brouwer: { mark: null, date: null, note: 'outside Brouwer’s table of strongly regular graphs' }, page: 'drg.html',
  summary: 'No distance-regular graph with intersection array {50,42,9; 1,2,42}; 101 antipodal covers of Kₙ with n ≤ 1300 fail the test, 63 of them new as far as known; six open entries of Williford’s tables fail.' });
add({ id: 'srg1296_nl13', title: 'New strongly regular graphs of negative Latin square type NL₁₃(36)', type: 'joint', kind: 'construction', authors: ['D. Plummer', K], rows: [[1296,481,172,182]], parameters: '(1296,481,172,182) and (1296,814,514,506)',
  date: '2026-12-02', date_precision: 'public since', doi: Z(24760712), concept_doi: Z(24760711), method_tag: 'amorphic-scheme-lift', badges: ['hand-proof-part','computer-assisted','second-build','two-sides-independent-programs','two-canonicalisers'],
  status_current: 'joint', map_status: 'joint', brouwer: { mark: '?', date: '2026-12-02', note: '“?” when the note was deposited (checked 2 Dec 2026)' }, page: 'srg1296_nl13.html', flagship: true, code_url: 'https://github.com/dylan-plummer/nl13-36',
  credit: 'The construction and the family enumeration are D. Plummer’s result, proposed by GPT-6.2 Astra on his side; A. Kovaľ verified them independently from the text, without running the construction code, and searched the analogous routes to NL₁₁(36) and NL₁₂(36).',
  summary: '38 pairwise non-isomorphic srg(1296,481,172,182), none vertex-transitive: a new spread of twelve 12-cliques in the M₁₂:2 graph srg(144,66,30,30) gives an amorphic scheme of type (1,1,1,5,5) on 144 points, which lifts to 1296 points with the four parallel classes of AG(2,3).' });
add({ id: 'lm_line_matching', title: 'Line-matching strongly regular graphs over GF(Q)²: uniformity, obstructions, and Cayley graphs on the Frobenius group 2⁸:3', type: 'joint', kind: 'theory and Cayley graphs (no row decided)', authors: [K, 'D. Plummer'], rows: [], parameters: 'LM model; graphs on (768,312,136,120) and (1024,660,428,420), both rows realised before',
  date: '2026-12-05', date_precision: 'public since (record dated 4 Dec 2026)', doi: Z(24841496), concept_doi: Z(24841495), method_tag: 'fourier-flat-sets', badges: ['hand-proof-part','computer-assisted','two-programs','blind-audit','two-canonicalisers'],
  status_current: 'joint', brouwer: { mark: null, date: '2026-12-04', note: 'no row decided; (768,312,136,120) and (1024,363,122,132) were already “+” (read 4 Dec 2026)' }, page: 'lm.html',
  credit: 'The results of Sections 3–7 and their first implementations are from A. Kovaľ’s side; the template and the prime-field case are from D. Plummer’s srg(768,312,136,120) paper, and D. Plummer’s side audited the paper blind and contributed corrections and independent computations.',
  summary: 'An LM strongly regular graph with a non-trivial cross set is uniform, so the LM parameter sets form two arithmetic series; none with a non-trivial cross set exists over GF(64)², and the five open rows of the series up to 1300 vertices have no LM realisation. New Cayley graphs srg(768,312,136,120) on the Frobenius group 2⁸:3, one with automorphism group 2⁸:D₃₀ of order 7680.' });
add({ id: 'yip_conference_units', title: 'Conference graphs from signed weighing-matrix units', type: 'joint', kind: 'construction (orders above the table, no row decided)', authors: [K, 'J. Yip'], rows: [], parameters: 'conference graphs on q²(3q+4) vertices; on 51,313, 426,337 and 10,338,689 vertices',
  date: '2026-12-11', date_precision: 'published', doi: Z(25087381), concept_doi: Z(25087380), method_tag: 'weighing-matrix-units', badges: ['hand-proof-part','computer-assisted','two-programs','independent-audit','blind-referee'],
  status_current: 'joint', brouwer: { mark: null, date: null, note: 'no row decided: every new order is above 1300; the only order up to 1300 is 833, realised before' }, page: 'conference_units.html',
  credit: 'The template, Paley fibres over a conference graph joined by line incidences, is due to J. Yip.',
  summary: 'J. Yip’s template in general form: every decomposition of the base conference graph into signed weighing-matrix units of weight d gives a conference graph on q²P vertices. For d = 3 a conference graph on q²(3q+4) vertices for every prime power q ≡ 7 (mod 8) with 3q+4 prime (a Weil-bound argument above a cutoff, 12,401 checked certificates below it); explicit units give conference graphs on 51,313, 426,337 and 10,338,689 vertices.' });
add({ id: 'steiner22_hetman', title: 'Twenty-two Steiner systems S(2,8,v) and S(2,9,v) from recent designs', type: 'joint', kind: 'construction (Steiner systems, no row of the table)', authors: [K, 'I. Hetman'], rows: [], parameters: 'S(2,8,v) for v = 1793, 1961, 2577, 2913; S(2,9,v) for eighteen orders from 873 to 16497',
  date: '2026-12-13', date_precision: 'published', doi: Z(25137352), concept_doi: null, method_tag: 'recursive-steiner-constructions', badges: ['computer-assisted','two-programs','standalone-checker','blind-referee'],
  status_current: 'joint', brouwer: { mark: null, date: null, note: 'no row decided: the block graphs have at least 10,573 vertices, beyond the table (v ≤ 1300)' }, page: 'steiner22.html',
  credit: 'The main ingredients are I. Hetman’s designs S(2,8,225), S(2,9,289) and S(2,9,369).',
  summary: 'Explicit block lists of Steiner systems at 22 orders listed as undecided in the sources that reflect the Handbook of Combinatorial Designs (2007): S(2,8,v) for v = 1793, 1961, 2577, 2913 and S(2,9,v) for eighteen orders from 873 to 16497. The order 873 comes from twelve relative difference starters; the other twenty-one from standard recursive constructions whose main ingredients are I. Hetman’s S(2,8,225), S(2,9,289) and S(2,9,369) and MOLS published since 2019. Every block list checked by two independent programs.' });
// ---- restrictions
const res = (id, title, date, doi, concept, method, badges, bnote, summary, page, extra = {}) => add(Object.assign({ id, title, type: 'restriction', authors: [K], rows: [], parameters: extra.parameters || '', date, date_precision: 'deposit',
  doi: Z(doi), concept_doi: Z(concept), method_tag: method, badges, status_current: 'no row decided', brouwer: { mark: null, date: null, note: bnote }, page, summary }, extra));
res('aut_orders', 'Prime-order automorphisms: an isotypic eigenlattice discriminant obstruction', '2026-11-29', 24653415, 24653414, 'eigenlattice-discriminant', ['hand-proof','blind-audit','ai-referee','same-model-control'], 'not a statement about existence; the rows stay as they are',
  'One large prime order of automorphisms is excluded for each of nine open parameter sets and their complements, and order 11 for srg(88,27,6,9). No nonexistence is claimed.', 'aut_orders.html', { parameters: 'nine open sets and (88,27,6,9)' });
res('cayley_conference', 'Cayley conference graphs of nonsquare order have prime-power order', '2026-11-29', 24658580, 24658579, 'galois-parity', ['hand-proof','two-or-three-methods','checked-unsat-proofs'], 'not a statement about existence; the rows stay “?”',
  'None of the 64 open nonsquare conference rows up to 1300 vertices has a Cayley graph; no srg(171,60,15,24) and no srg(100,33,8,12) is a Cayley graph.', 'cayley_conference.html', { parameters: '64 open conference rows' });
res('gq65', 'Generalized quadrangles excluded by two discriminant conditions', '2026-11-29', 24658670, 24658669, 'discriminant-conditions', ['hand-proof','two-programs','blind-audit'], 'outside the range of Brouwer’s table',
  '65 generalized quadrangle orders with s, t ≤ 400 excluded by a uniform statement; each case is an instance of published conditions of D. Djematene and D. Plummer.', 'gq.html', { parameters: '65 GQ orders (s,t), s, t ≤ 400' });
R.sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0);
const badgeLabels = {
  'hand-proof': 'proof by hand', 'hand-proof-part': 'parts by hand', 'computer-assisted': 'computer-assisted', 'farkas': 'exact Farkas certificates', 'lrat': 'LRAT proofs',
  'two-checkers': 'two proof checkers', 'checked-unsat-proofs': 'UNSAT proofs checked', 'lean': 'core checked in Lean 4', 'two-programs': 'two independent programs', 'three-programs': 'three independent programs',
  'two-generators': 'two independent generators', 'two-derivations': 'derived twice', 'blind-audit': 'blind audit', 'two-audits': 'two audits', 'independent-audit': 'independent audit', 'blind-referee': 'blind referee', 'blind-rederivation': 'blind re-derivation',
  'ai-referee': 'referee session, own code', 'same-model-control': 'controls on graphs that exist', 'graph6-verifier': 'graph6 + verifier', 'second-build': 'rebuilt from the definition', 'two-canonicalisers': 'two canonical-labelling programs',
  'standalone-checker': 'standalone checker', 'replayed-by-both-authors': 'replayed by both authors', 'two-sides-independent-programs': 'independent programs on two sides', 'both-authors-independent-programs': 'computed independently by both authors',
  'blind-recount': 'blind recount', 'two-or-three-methods': 'two or three methods per group', 'correction-published': 'correction published' };
const out = { title: 'Public results of the programme on open cases of Brouwer’s table of strongly regular graphs', updated: '2026-12-13',
  note: 'One record per public paper or note. rows = one member (the smaller k) of each complementary pair of Brouwer’s table the result settles; restrictions and results outside the table have none. All results are preprints, not peer-reviewed; the papers are the authoritative versions.',
  types: ['construction', 'nonexistence', 'classification', 'joint', 'restriction'], badge_labels: badgeLabels, results: R };
fs.writeFileSync(site + '/results.json', JSON.stringify(out, null, 1).replace(/\[\n\s+(\d+),\n\s+(\d+),\n\s+(-?\d+),\n\s+(\d+)\n\s+\]/g, '[$1,$2,$3,$4]') + '\n');
const used = new Set(R.flatMap(r => r.badges)); for (const b of used) if (!badgeLabels[b]) console.log('NO LABEL', b);
console.log(R.length, 'results;', R.reduce((s, r) => s + r.rows.length, 0), 'rows');
