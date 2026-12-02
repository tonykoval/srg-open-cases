import fs from 'fs';
import { NAV, HEAD, FOOT, doiA } from './common.mjs';
const site = process.argv[2];
const Z = id => '10.5281/zenodo.' + id;
const css = `/* page-specific: verify */
section>*,header>*{min-width:0}
.vl{display:grid;gap:10px}
.cmd{min-width:0;max-width:100%}
.vc{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:8px;padding:14px;display:grid;gap:8px;min-width:0}
.vc.no{border-left-color:var(--kill)}
.vc.ok{border-left-color:var(--ok)}
.vc.un{border-left-color:var(--ok);border-left-style:double;border-left-width:6px}
.vc.re{border-left-color:var(--comp)}
.vc h3{font-size:18px}
.vc h3 a{color:inherit;text-decoration:none}
.vc h3 a:hover{color:var(--hand);text-decoration:underline}
.vd{display:grid;gap:6px;margin:0;font-size:14.5px}
.vd div{display:grid;grid-template-columns:104px minmax(0,1fr);gap:10px}
.vd dt{font:500 12px/1.9 var(--mono);color:var(--muted)}
.vd dd{margin:0;min-width:0}
.cmd{position:relative}
.cmd pre{margin:0;font:13px/1.5 var(--mono);background:var(--bg);border:1px solid var(--line);border-radius:6px;padding:8px 64px 8px 10px;overflow-x:auto;white-space:pre}
.cmd button{position:absolute;top:5px;right:5px;font:500 12px/1 var(--body);padding:6px 8px;border-radius:6px;border:1px solid var(--line);background:var(--surface);color:var(--fg);cursor:pointer}
.out{font:13px/1.5 var(--mono);overflow-wrap:anywhere}
.lvl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.lvl .box{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:14px;display:grid;gap:6px;align-content:start;min-width:0}
.lvl .t{font:600 22px/1.1 var(--mono)}
.jump{display:flex;flex-wrap:wrap;gap:8px}
@media (max-width:720px){.lvl{grid-template-columns:1fr}.vd div{grid-template-columns:minmax(0,1fr);gap:0}}`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const cmd = c => `<div class="cmd"><pre>${esc(c)}</pre><button type="button" class="cp" aria-label="Copy the command">copy</button></div>`;
const card = (cls, id, page, title, rows) => `    <div class="vc ${cls}" id="${id}"><h3><a href="${page}">${title}</a></h3><dl class="vd">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>\n`;
const SEE = 'see the README of the record';
let h = HEAD('Verify it yourself', 'For each public result on open cases of Brouwer\'s table of strongly regular graphs: what to download, the command that checks it, the output to expect and roughly how long it takes.', css);
h += NAV('verify.html') + `
<header>
  <div class="eyebrow">Verify it yourself</div>
  <h1>Check the results on your own machine</h1>
  <p class="lead">Nothing on this site has to be taken on trust. Every new graph is a file you can test in under a minute with a thirty-line program, and every nonexistence proof that ends in a computation comes with certificates and a script that re-checks them. For each result this page says what to download, which command to run, what you should see and roughly how long it takes.</p>
  <p class="muted">Where a command, its output or its running time is not stated on this site, the entry says “${SEE}” and nothing is guessed. Times are for one core of an ordinary computer.</p>
  <div class="jump"><a class="chip" href="#g-h">new graphs</a><a class="chip" href="#n-h">nonexistence proofs</a><a class="chip" href="#u-h">uniqueness</a><a class="chip" href="#j-h">joint work</a><a class="chip" href="#r-h">restrictions</a></div>
</header>

<section aria-labelledby="lv-h">
  <div class="eyebrow">Start here</div>
  <h2 id="lv-h">Three levels of effort</h2>
  <div class="lvl">
    <div class="box"><span class="eyebrow">a new graph</span><span class="t">under 1 min</span><p class="muted">Python 3, no packages. The graph files of the single-row papers are in this site's <a href="https://github.com/tonykoval/srg-open-cases/tree/main/data">data</a> folder; the verifier checks every pair of vertices.</p></div>
    <div class="box"><span class="eyebrow">a certificate replay</span><span class="t">minutes to 2 h</span><p class="muted">Download the data archive from Zenodo and run its checking script. Standard-library Python; no solver is needed to check a certificate.</p></div>
    <div class="box"><span class="eyebrow">a formal proof</span><span class="t">minutes to hours</span><p class="muted">Build the Lean 4 projects. The kernel re-checks every step of the formalised parts.</p></div>
  </div>
  <p>The quickest check of all, from a copy of <a href="https://github.com/tonykoval/srg-open-cases">this site's repository</a>:</p>
  ${cmd('python3 data/verify_srg.py data/srg217_66_15_22_8c81bbd8e812ace3.g6 217 66 15 22')}
  <p>It prints <span class="out">data/srg217_66_15_22_8c81bbd8e812ace3.g6: 1/1 OK</span>. The program decodes each line of a graph6 file and checks that every vertex has k neighbours and that every pair of distinct vertices has λ common neighbours if adjacent and μ if not. That is the definition of a strongly regular graph, so an “OK” is a complete check of existence.</p>
</section>

<section aria-labelledby="g-h">
  <div class="eyebrow">Constructions</div>
  <h2 id="g-h">New graphs</h2>
  <div class="vl">
` +
card('ok', 'v217', 'srg217.html', 'srg(217,66,15,22)', [
  ['Download', `<a href="data/srg217_66_15_22_8c81bbd8e812ace3.g6">graph6 file</a>, <a href="data/verify_srg.py">verify_srg.py</a>, <a href="data/construct_srg217.py">construct_srg217.py</a> (this site), or the record ${doiA(Z(23454170))}`],
  ['Command', cmd('python3 data/verify_srg.py data/srg217_66_15_22_8c81bbd8e812ace3.g6 217 66 15 22\npython3 data/construct_srg217.py')],
  ['Expect', '<span class="out">… 1/1 OK</span> from the verifier; <span class="out">srg(217,66,15,22) verified</span> from the construction program, which builds the graph from the table of the paper and counts the common neighbours of all pairs'],
  ['Time', 'under a second each'],
  ['Also', `hashes: <span class="mono">sha256sum -c</span> on the two lines of <a href="data/SHA256SUMS">SHA256SUMS</a>; the record also holds the program that checks the cyclotomic proof`]]) +
card('ok', 'v833', 'srg833.html', 'srg(833,416,207,208)', [
  ['Download', `<a href="data/srg833_416_207_208.g6">graph6 file</a>, <a href="data/verify_srg.py">verify_srg.py</a>, <a href="data/construct_srg833.py">construct_srg833.py</a> (this site), or the record ${doiA(Z(23771335))}`],
  ['Command', cmd('python3 data/verify_srg.py data/srg833_416_207_208.g6 833 416 207 208\npython3 data/construct_srg833.py')],
  ['Expect', '<span class="out">… 1/1 OK</span>; the construction program prints <span class="out">srg(833,416,207,208): all degrees 416, every pair checked (207 / 208)</span> and writes a graph6 file whose SHA-256 begins <span class="out">4b6d5592</span>, the hash listed in SHA256SUMS'],
  ['Time', 'one to two seconds each'],
  ['Also', 'the construction program contains the 34 four-cycles of the cover, so it rebuilds the graph from the definition and not from the file']]) +
card('ok', 'v288', 'srg288_112.html', 'srg(288,112,36,48)', [
  ['Download', `<a href="data/srg288_112_36_48_e576d4d44ade6646.g6">first graph</a>, <a href="data/srg288_112_36_48_191b9dea6ce8238a.g6">second graph</a>, <a href="data/verify_srg.py">verify_srg.py</a> (this site), or the record ${doiA(Z(24653571))}`],
  ['Command', cmd('python3 data/verify_srg.py data/srg288_112_36_48_e576d4d44ade6646.g6 288 112 36 48\npython3 data/verify_srg.py data/srg288_112_36_48_191b9dea6ce8238a.g6 288 112 36 48')],
  ['Expect', '<span class="out">… 1/1 OK</span> for each file'],
  ['Time', 'under a second each'],
  ['Also', `the record holds construction programs in Python and in GAP that build the graph from its definition; ${SEE} for their commands`]]) +
card('ok', 'v9', 'graphs.html', 'Nine parameter sets on 250, 300, 320, 324 and 486 vertices', [
  ['Download', `the eleven graph6 files in this site's <a href="https://github.com/tonykoval/srg-open-cases/tree/main/data">data</a> folder (listed on <a href="graphs.html#files-h">New graphs</a>), or the record ${doiA(Z(23210829))}`],
  ['Command', cmd('cd data\npython3 verify_srg.py srg324_136_58_56.g6 324 136 58 56\npython3 verify_srg.py srg320_88_24_24.g6 320 88 24 24')],
  ['Expect', 'one “OK” line per graph and a last line such as <span class="out">srg324_136_58_56.g6: 93/93 OK</span> or <span class="out">srg320_88_24_24.g6: 95/95 OK</span>; the verifier passes on all 264 lines of the eleven files'],
  ['Time', 'about ten seconds for the largest files'],
  ['Also', 'the parameters to pass for each file are in its name; <a href="data/README.txt">README.txt</a> lists the files and their hashes']]) +
card('ok', 'v4', 'graphs.html#three-h', 'Four parameter sets on 160, 232, 261 and 280 vertices', [
  ['Download', `<span class="mono">G160.g6</span> … <span class="mono">G280b.g6</span> in this site's <a href="https://github.com/tonykoval/srg-open-cases/tree/main/data">data</a> folder, or the record ${doiA(Z(24653649))}`],
  ['Command', cmd('cd data\npython3 verify_srg.py G261b.g6 261 64 14 16\npython3 verify_srg.py G280b.g6 280 63 14 14')],
  ['Expect', '<span class="out">… 1/1 OK</span> for each of the eight files'],
  ['Time', 'under a second each'],
  ['Also', `hashes in <a href="data/SHA256SUMS_twoorbit">SHA256SUMS_twoorbit</a>; for the further graphs of version 1.1, ${SEE}`]]) +
card('ok', 'v5', 'graphs.html#two-h', 'Five parameter sets on 306, 400, 576, 784 and 1296 vertices', [
  ['Download', `the data archive of the record ${doiA(Z(24653995))} (one graph per file, with a standalone standard-library verifier); the graphs are not copied to this site, except <a href="data/srg400_171_74_72_2f5e8c0d6d124206.g6">one srg(400,171,74,72)</a>`],
  ['Command', cmd('python3 data/verify_srg.py data/srg400_171_74_72_2f5e8c0d6d124206.g6 400 171 74 72') + `for the archive: ${SEE}`],
  ['Expect', '<span class="out">… 1/1 OK</span> for the file on this site'],
  ['Time', 'about a second for the file on this site']]) +
`  </div>
</section>

<section aria-labelledby="n-h">
  <div class="eyebrow">Nonexistence</div>
  <h2 id="n-h">Proofs that no graph exists</h2>
  <p>A nonexistence proof cannot be checked by looking at one file. Each paper splits its proof into statements proved in the text and finite computations; the commands below re-check the computations. The page of each result says which parts are by hand.</p>
  <div class="vl">
` +
card('no', 'v300', 'srg300.html', 'No srg(300,117,60,36)', [
  ['Download', `the data archive of the record ${doiA(Z(24056552))}`],
  ['Command', cmd('python3 -I verify_all.py            # full run\npython3 -I verify_all.py --quick    # skips the paper-number checks and two certificates')],
  ['Expect', 'last line <span class="out">ALL 51 CHECKS PASSED</span>. The script checks every SHA-256 of the manifest, runs the 125 exact paper-side checks, re-checks the 13 + 12 Farkas certificates of the two generators and rejects their sign-reversed multipliers, and re-decides the pins'],
  ['Time', 'about 9 minutes and 1.3 GB of memory; about 4 minutes with <span class="mono">--quick</span>'],
  ['Needs', 'Python 3.8 or later, standard library only'],
  ['Also', 'the Lean 4 project in the archive checks the finite core with the kernel; its build steps are in the archive (<span class="mono">lean/HOW_TO_CHECK.md</span>). The recorded builds took about an hour for the core layer on two cores, with up to about 11 GB of memory, and longer for the further layers']]) +
card('no', 'v232', 'srg232.html', 'No srg(232,77,36,20) · joint with D. Plummer', [
  ['Download', `the two tar files of the replay package from the record ${doiA(Z(24731839))} (the record is 6.7 GB in all)`],
  ['Command', cmd('tar xf srg232_replay_2026_11_21.tar && tar xf srg232_proofs_2026_11_21.tar   # into one directory\npython3 -I code/replay232.py . --regen-cnf')],
  ['Expect', `the script reaches its final message only if every certificate, every one of the 1782 LRAT proofs and every file passes; for the wording of that message, ${SEE}`],
  ['Time', 'about 1 h 45 min on one core; it was run in full by both authors'],
  ['Also', 'the package contains the two proof checkers with their sources and a SHA-256 manifest']]) +
card('no', 'vbmv', 'bmv.html', '70 open pairs excluded by one lattice condition', [
  ['Download', `nothing for the 28 pairs proved by hand: the arithmetic is in the “reason” column of the <a href="bmv.html#t1-h">table</a>, and the <a href="bmv.html#chk-h">parity checker</a> on that page tests any parameter set in the browser. For the 42 computer-assisted pairs: the scripts and scan outputs of the record ${doiA(Z(24449397))}`],
  ['Command', `${SEE}; the Lean 4 formalisation of the parity part is the public project <a href="https://github.com/tonykoval/srg-parity-lean">srg-parity-lean</a>, built as its README says`],
  ['Expect', 'each of the 42 pairs excluded by at least two independent programs; the Lean project builds with no <span class="mono">sorry</span> and standard axioms only'],
  ['Time', 'the Lean project builds in about two minutes after the library cache is downloaded; for the scans, ' + SEE]]) +
card('no', 'v154', 'srg154.html', 'No srg(154,72,26,40)', [
  ['Download', `the paper ${doiA(Z(23210954))} (the proof is by hand, plus a printed table) and the Lean 4 project <a href="https://github.com/tonykoval/srg154-lean">srg154-lean</a>`],
  ['Command', 'build the Lean project as its README says'],
  ['Expect', 'a clean build: no <span class="mono">sorry</span>, no <span class="mono">native_decide</span>, no added axioms. This is a formalisation of the arithmetic core, not a formal proof from the graph'],
  ['Time', 'about a minute after the library cache is downloaded']]) +
card('no', 'v288n', 'srg288.html', 'No srg(288,105,52,30)', [
  ['Download', `the exact checker and its thirteen input files, in the record ${doiA(Z(23263506))}`],
  ['Command', SEE],
  ['Expect', 'the checker rebuilds the types and every coefficient from first principles and confirms the four certificates; no linear-programming or constraint solver is used'],
  ['Time', 'about three seconds']]) +
card('no', 'v476', 'srg476.html', 'No srg(476,133,60,28)', [
  ['Download', `the data archive of the record ${doiA(Z(23295959))}`],
  ['Command', `the paper-side checks and the two certificate checks are listed on the <a href="srg476.html">476 page</a> and in the archive; they need only Python 3 and its standard library`],
  ['Expect', 'both Farkas certificates accepted'],
  ['Time', SEE]]) +
card('no', 'v196', 'srg196.html', 'No srg(196,81,42,27)', [
  ['Download', `the data archive of the record ${doiA(Z(23296112))}`],
  ['Command', `the paper's checker (Python 3, standard library) is described on the <a href="srg196.html">196 page</a>; ${SEE}`],
  ['Expect', 'the Farkas certificates for determinants 70, 630 and 1470 accepted. Without the rebuilt model of the audit, the checker tests the stored determinant-1470 relations for the Farkas condition only and reports PARTIAL'],
  ['Time', SEE]]) +
card('no', 'vrest', 'papers.html#no-h', 'No srg(69,20,7,5), srg(99,42,21,15), srg(105,52,21,30), srg(162,69,36,24), srg(405,132,63,33)', [
  ['Download', `the records ${[23209705, 23210773, 23210908, 23211005, 23281574].map(x => doiA(Z(x))).join(', ')}`],
  ['Command', SEE],
  ['Expect', 'for 69 and 162 a standalone plain-Python checker re-verifies the certificates that are not SAT proofs; for 405 the main case can be checked by hand from six printed equations and one counting lemma; the pages <a href="srg69.html">69</a>, <a href="srg99_42.html">99</a>, <a href="srg105.html">105</a>, <a href="srg162.html">162</a> and <a href="srg405.html">405</a> say what each checker covers and what it does not'],
  ['Time', SEE]]) +
`  </div>
</section>

<section aria-labelledby="u-h">
  <div class="eyebrow">Uniqueness</div>
  <h2 id="u-h">Exactly one graph</h2>
  <div class="vl">
` +
card('un', 'vu243', 'uniq243_253.html', 'srg(243,110,37,60) and srg(253,112,36,60) are unique', [
  ['Download', `the data archive of the record ${doiA(Z(23296040))}`],
  ['Command', `the standalone checker <span class="mono">check_uniq243_253.py</span> of the archive (Python 3 standard library, exact rational arithmetic); ${SEE} for its path`],
  ['Expect', 'the finite lattice-theoretic claims re-verified. The Leech-lattice enumerations (128,800 and 48,600 subsystems) are documented by their logs and are not re-run by the checker'],
  ['Time', 'under a minute']]) +
card('un', 'vutg', 'twographs.html', 'The regular two-graphs on 126 and 176 points are unique', [
  ['Download', `the record ${doiA(Z(23279444))}`],
  ['Command', SEE],
  ['Expect', 'the <a href="twographs.html">Two-graphs</a> page describes the checks: every hand step re-derived, 83 numerical items re-checked in plain Python, and the enumeration repeated by a referee session'],
  ['Time', SEE]]) +
`  </div>
</section>

<section aria-labelledby="j-h">
  <div class="eyebrow">Joint work</div>
  <h2 id="j-h">With D. Plummer</h2>
  <p class="muted">The joint proof for (232,77,36,20) is listed with the nonexistence proofs above.</p>
  <div class="vl">
` +
card('ok', 'v442', 'srg442.html', '2356 graphs on 442 points', [
  ['Download', `the repository <a href="https://github.com/dylan-plummer/srg442-line-pieces">github.com/dylan-plummer/srg442-line-pieces</a>, archived as ${doiA(Z(24480463))}`],
  ['Command', cmd('bash plummer/reproduce.sh /path/to/scratch          # D. Plummer\'s checks\npython3 -I koval/scripts/checks/check_numbers.py   # A. Kovaľ\'s number checks')],
  ['Expect', `${SEE}; the census is four graph6 files with 575, 603, 575 and 603 graphs`],
  ['Time', 'about 10 minutes for the first script'],
  ['Needs', 'Python 3 with numpy, python-igraph, matplotlib and pynauty (OR-Tools for the CP-SAT programs); gcc for the C programs']]) +
card('no', 'vdrg', 'drg.html', 'Distance-regular graphs and Q-polynomial schemes: the 2-adic frame test', [
  ['Download', 'the repository <a href="https://github.com/dylan-plummer/2-adic-frame-test">github.com/dylan-plummer/2-adic-frame-test</a> (note, scripts and tables)'],
  ['Command', 'see the README of the repository'],
  ['Expect', 'the tables of the note; the list of 101 antipodal covers was computed independently by both authors and recounted blind a third time'],
  ['Time', 'see the README of the repository']]) +
`  </div>
</section>

<section aria-labelledby="r-h">
  <div class="eyebrow">Restrictions</div>
  <h2 id="r-h">Automorphisms, Cayley graphs, quadrangles</h2>
  <div class="vl">
` +
card('re', 'vgq', 'gq.html', '65 generalized quadrangle orders excluded', [
  ['Download', `the data archive (370 KB) of the record ${doiA(Z(24658670))}`],
  ['Command', cmd('cd programs\npython3 -I scan2.py 400               # second implementation, controls + scan\npython3 -I gqcmp.py 400               # first implementation\npython3 -I compare.py gqcmp.py 400    # pair-by-pair comparison')],
  ['Expect', 'the comparison reports 0 disagreements on 7843 pairs'],
  ['Time', SEE],
  ['Needs', 'Python 3, standard library only; exact integer arithmetic']]) +
card('re', 'vcay', 'cayley_conference.html', 'Cayley conference graphs of nonsquare order', [
  ['Download', `the data archive (about 1 MB) of the record ${doiA(Z(24658580))}, and Brouwer's 26 table pages in a folder DIR`],
  ['Command', cmd('python3 -I rows/conf_rows_brouwer.py DIR')],
  ['Expect', 'the counts <span class="out">65 / 64 / 23 / 41</span>. The theorems are proved by hand; the archive holds the results of the three searches, and its further checks need pynauty and GAP 4'],
  ['Time', SEE]]) +
card('re', 'vaut', 'aut_orders.html', 'Prime-order automorphisms excluded', [
  ['Download', `the data archive (46 MB) of the record ${doiA(Z(24653415))}`],
  ['Command', 'the cheap checks are listed in <span class="mono">REPRODUCE.md</span> of the archive and on the <a href="aut_orders.html">Automorphisms</a> page (Python 3 standard library and PARI/GP)'],
  ['Expect', 'replayed logs byte-identical to the stored ones; the two PARI/GP control runs end in <span class="out">ALL CHECKS PASS</span>. The order exclusions themselves are proved by hand'],
  ['Time', 'the full control runs, which were not replayed for the deposit, take up to several hours and 6 GB each']]) +
`  </div>
</section>

<section aria-labelledby="w-h">
  <div class="eyebrow">If something fails</div>
  <h2 id="w-h">Reporting a problem</h2>
  <p>A check that fails is the most useful thing a reader can send. The address for corrections is in each paper; one correction is already on record on the <a href="srg243_22.html">243 (k = 22)</a> page. How the checks were designed is described on <a href="how.html">How we work</a> and <a href="method.html">Method</a>; all records with their versions are on <a href="papers.html">Papers</a>.</p>
</section>

` + FOOT.replace('</div>\n</body>', `</div>
<script>
(function(){
  [].forEach.call(document.querySelectorAll('.cp'),function(b){b.addEventListener('click',function(){
    var t=b.parentNode.querySelector('pre').textContent;
    function done(){b.textContent='copied';setTimeout(function(){b.textContent='copy';},1500);}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,function(){});}
    else{var r=document.createRange();r.selectNodeContents(b.parentNode.querySelector('pre'));var s=getSelection();s.removeAllRanges();s.addRange(r);}
  });});
})();
</script>
</body>`);
fs.writeFileSync(site + '/verify.html', h);
console.log('verify ok');
