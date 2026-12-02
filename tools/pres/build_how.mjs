import fs from 'fs';
import { NAV, HEAD, FOOT } from './common.mjs';
const site = process.argv[2];
const css = `/* page-specific: how we work */
section>*,header>*{min-width:0}
.grades{display:grid;gap:8px}
.gr{display:grid;grid-template-columns:54px minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start;background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:8px;padding:12px 14px}
.gr .g{font:600 26px/1 var(--mono)}
.gr .lab{font:500 12px/1.4 var(--body);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);display:block;margin-bottom:2px}
.gr.lock{border-left-color:var(--ok)}.gr.lock .g{color:var(--ok)}
.gr.eng{border-left-color:var(--hand)}.gr.eng .g{color:var(--hand)}
.gr.adv{border-left-color:var(--comp)}.gr.adv .g{color:var(--comp)}
.gr.void{border-left-color:var(--kill)}.gr.void .g{color:var(--kill)}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.box{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:14px;display:grid;gap:8px;align-content:start;min-width:0}
.box ul,.box ol{margin:0;padding-left:20px;display:grid;gap:4px}
.three{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.flow{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:10px;overflow-x:auto}
.flow svg{display:block;width:100%;min-width:720px;height:auto}
.flow .b{fill:var(--bg);stroke:var(--line)}
.flow .bh{fill:var(--hand-soft);stroke:none}
.flow .bc{fill:var(--comp-soft);stroke:none}
.flow .bo{fill:var(--ok-soft);stroke:none}
.flow text{font:500 13px var(--body);fill:var(--fg)}
.flow text.s{font:12px var(--body);fill:var(--muted)}
.flow .ar{stroke:var(--muted);stroke-width:1.5;fill:none}
.flow .ah{fill:var(--muted)}
.prose{display:grid;gap:12px}
@media (max-width:720px){.two{grid-template-columns:1fr}.gr{grid-template-columns:40px minmax(0,1fr)}.gr>div:last-child{grid-column:2}}`;
const arrow = (x1, y, x2) => `<path class="ar" d="M${x1} ${y}H${x2 - 6}"/><path class="ah" d="M${x2} ${y}l-8 -4v8z"/>`;
const box = (x, y, w, cls, t1, t2) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="58" rx="8"/><text x="${x + w / 2}" y="${y + 25}" text-anchor="middle">${t1}</text><text class="s" x="${x + w / 2}" y="${y + 43}" text-anchor="middle">${t2}</text>`;
const flow = `<svg viewBox="0 0 960 190" role="img" aria-label="Flow of one result: ledger query, derivation by hand, engine with a positive control, search or proof with a certificate, blind audit by a different model family, referee with own code, deposit by the author. A failed control or an audit finding sends the work back.">
${box(8, 20, 118, 'b', 'Ledger query', 'tried before?')}${arrow(126, 49, 142)}
${box(142, 20, 118, 'bh', 'Derivation', 'by hand, written')}${arrow(260, 49, 276)}
${box(276, 20, 126, 'bc', 'Positive control', 'same model, unseeded')}${arrow(402, 49, 418)}
${box(418, 20, 126, 'bc', 'Search or proof', 'exact, certificate')}${arrow(544, 49, 560)}
${box(560, 20, 118, 'bh', 'Blind audit', 'other model family')}${arrow(678, 49, 694)}
${box(694, 20, 118, 'bh', 'Referee', 'own code')}${arrow(812, 49, 828)}
${box(828, 20, 124, 'bo', 'Deposit', 'by the author')}
<path class="ar" d="M339 78V128H201V84"/><path class="ah" d="M201 78l-4 8h8z"/><text class="s" x="270" y="146" text-anchor="middle">control not found: the engine is not used</text>
<path class="ar" d="M619 78V128H481V84"/><path class="ah" d="M481 78l-4 8h8z"/><text class="s" x="550" y="146" text-anchor="middle">gap or error: back to the proof</text>
<text class="s" x="890" y="100" text-anchor="middle">DOI, data, reports</text>
<text class="s" x="67" y="100" text-anchor="middle">a complete verdict</text><text class="s" x="67" y="116" text-anchor="middle">is not repeated</text>
</svg>`;
let h = HEAD('How we work', 'How the results on this site are produced and checked: AI-assisted research with a programme ledger, evidence grades A to F, positive controls in the same model, blind audits by a different model family, the rule of no method twice, machine-checkable certificates, and a clear split between what AI systems did and what the author did.', css);
h += NAV('how.html') + `
<header>
  <div class="eyebrow">How we work</div>
  <h1>AI-assisted research, with checks</h1>
  <p class="lead">Every result on this site was produced by one author directing several AI systems. AI systems make mistakes that look convincing, so nothing here is believed because a model said it. A claim counts only when it is a proof written out in the paper, or a computation that anyone can rerun, and when a separate check has confirmed it. This page states the rules in short form; the <a href="method.html">Method</a> page describes roles, pipeline and lessons in detail.</p>
  <div class="chips">
    <span class="chip hand">every claim: a written proof or a rerunnable computation</span>
    <span class="chip comp">no zero without a control</span>
    <span class="chip ok">only complete, controlled verdicts close a question</span>
    <span class="chip">AI systems are not authors</span>
  </div>
</header>

<section aria-labelledby="flow-h">
  <div class="eyebrow">In one picture</div>
  <h2 id="flow-h">The path of one result</h2>
  <div class="flow">${flow}</div>
  <p class="muted">Teal steps are reasoning, amber steps are computation, green is the only step that makes anything public. The two return arrows are the common outcomes: most attempts end there, and the failure is recorded with its exact scope.</p>
</section>

<section aria-labelledby="led-h">
  <div class="eyebrow">1 · Record</div>
  <h2 id="led-h">The programme ledger</h2>
  <div class="prose">
    <p>The ledger is one table for the whole programme. Each record says: this method was applied to this parameter set, at this level (the whole row, or one family of graphs such as “Cayley graphs of abelian groups”), with this verdict, on this date, from this source. On 2 December 2026 it held about 81,000 records, covering every open row of Brouwer's table up to 1300 vertices and every row we touched.</p>
    <p>Before any search or proof attempt starts, the ledger is queried for that row. The answer lists what has been tried, what it decided and how far the verdict reaches. A record about a family never closes the row: “no graph with a regular abelian group” says nothing about graphs without such a group. After each piece of work its results are added, the ledger is rebuilt, and a set of consistency checks must pass.</p>
  </div>
</section>

<section aria-labelledby="gr-h">
  <div class="eyebrow">2 · Evidence</div>
  <h2 id="gr-h">Evidence grades A to F</h2>
  <p>Every record carries a grade for the evidence behind it, and the grade decides what the record is allowed to stop. Only the first three grades close anything.</p>
  <div class="grades">
    <div class="gr lock"><div class="g">A</div><div><span class="lab">evidence</span>A proof by hand that was audited blind, or a published proof.</div><div><span class="lab">effect</span>Locks: the same method at the same level is not run again.</div></div>
    <div class="gr lock"><div class="g">B</div><div><span class="lab">evidence</span>A complete exact computation, with a positive control found in the same model, and either a second independent implementation or a certificate that was checked.</div><div><span class="lab">effect</span>Locks, as for A. A computed result must reach this grade before a paper quotes it as the last obstacle on a row.</div></div>
    <div class="gr eng"><div class="g">C</div><div><span class="lab">evidence</span>A complete computation with a same-model control, but only one implementation.</div><div><span class="lab">effect</span>Locks that program only. A different program or encoding of the same question is allowed, and wanted.</div></div>
    <div class="gr adv"><div class="g">D</div><div><span class="lab">evidence</span>No control in the same model, a control that the model cannot contain, or a single derivation that nobody audited.</div><div><span class="lab">effect</span>Advisory. It stops nothing.</div></div>
    <div class="gr void"><div class="g">E</div><div><span class="lab">evidence</span>The program was later found defective, or the run predates a fix and was not repeated.</div><div><span class="lab">effect</span>Void. Shown as unknown, with the re-run it needs.</div></div>
    <div class="gr"><div class="g">F</div><div><span class="lab">evidence</span>Unknown, timeout, a capped search, not run, a failed gate, an estimate of the odds, a decision about budget.</div><div><span class="lab">effect</span>Open. It is tried again when a tool that was not used on it passes its control.</div></div>
  </div>
  <p class="muted">A grade can fall. When a defect is found in a program, every record it produced drops to E the same day. When somebody constructs a graph on a row, every “nothing found” record of a family on that row is checked again against the new graph.</p>
</section>

<section aria-labelledby="ctl-h">
  <div class="eyebrow">3 · Controls</div>
  <h2 id="ctl-h">Positive controls in the same model</h2>
  <div class="two">
    <div class="box"><h3>The rule</h3>
      <p>A program that reports “no object exists” is trusted only after it has found a known object of exactly the shape it searches, in the same configuration, without being given the answer. Only then does a zero count.</p>
      <p>The control must exist inside the model. A known graph that does not have the symmetry the program assumes is not a control for it, however famous the graph is.</p>
    </div>
    <div class="box"><h3>Why it is there</h3>
      <ul>
        <li>A generator of ours reported “nothing found” on parameter sets where graphs are known. Five separate defects were found in it over one summer.</li>
        <li>A feasibility program reported nonexistence for graphs that exist; all of its verdicts were withdrawn.</li>
        <li>Twice a control named in our own instructions was itself impossible. The agents stopped at the failed control, as the rule requires.</li>
      </ul>
      <p class="muted">The incidents and the rule each produced are listed on the <a href="method.html">Method</a> page.</p>
    </div>
  </div>
  <p>On this site the same idea appears in every paper: the lattice conditions are run on parameter sets where graphs exist and must let them through, and the uniform condition of the <a href="bmv.html">70 pairs</a> accepts every existing parameter set of the table with integral eigenvalues.</p>
</section>

<section aria-labelledby="aud-h">
  <div class="eyebrow">4 · Audits</div>
  <h2 id="aud-h">Blind audits by a different model family</h2>
  <div class="prose">
    <p>The session that produces a result never checks it. An auditor is a fresh session that receives the statement and the data, not the derivation and not the code. It derives the claim independently, writes its verdict (proved, a gap stated exactly, or false), and only then compares with the original. Where the claim is a theorem or a nonexistence, the auditor runs on a different model, so that a systematic error of one model is less likely to be repeated by its own checker.</p>
    <p>After the audit, a referee session reads the finished paper, re-derives the proofs and reproduces the computations with code of its own. Its report is deposited with the paper. The papers name which system derived, audited and refereed each part, and say where independent review was incomplete.</p>
    <p>These are AI referees, not human ones. The papers are preprints and have not been peer-reviewed; the audits make them checkable, they do not replace review by mathematicians.</p>
  </div>
</section>

<section aria-labelledby="nmt-h">
  <div class="eyebrow">5 · Economy</div>
  <h2 id="nmt-h">No method twice</h2>
  <div class="two">
    <div class="box"><h3>What is not repeated</h3>
      <p>A method that returned a complete, controlled verdict on a target is not run on it again. The ledger makes this a lookup, not a matter of memory, and a script checks it.</p>
      <p>An undecided case is not relaunched with a longer time limit on the same model. The next attempt needs a new idea: a different formulation, a reduction, a different tool.</p>
    </div>
    <div class="box"><h3>What is repeated on purpose</h3>
      <p>The rule covers complete cells only. A timeout, an uncontrolled zero, a result from a program that was later fixed, and a verdict of the form “the AI could not do it” close nothing, and are tried again when the tools change.</p>
      <p>“Unknown” from one formulation is a reason to reformulate, with a named next step, and not a reason to stop.</p>
    </div>
  </div>
</section>

<section aria-labelledby="cert-h">
  <div class="eyebrow">6 · Certificates</div>
  <h2 id="cert-h">Certificates a reader can check</h2>
  <p>Where a proof ends in a computation, the computation leaves a certificate: a small object whose correctness can be checked by a short program, without trusting the program that found it.</p>
  <div class="three">
    <div class="box"><h3>Farkas certificates</h3><p>A system of linear equations and inequalities has no solution if some combination of its rows gives a contradiction such as 0 ≥ 1. The combination is a list of exact rational numbers; checking it needs only multiplication and addition, and no solver.</p><p class="muted">Used for <a href="srg196.html">196</a>, <a href="srg232.html">232</a>, <a href="srg288.html">288</a>, <a href="srg300.html">300</a>, <a href="srg405.html">405</a> and <a href="srg476.html">476</a>.</p></div>
    <div class="box"><h3>DRAT and LRAT proofs</h3><p>When a SAT solver reports that a formula has no solution, it can write a proof of that. Proof checkers that are far simpler than the solver, one of them formally verified, then accept or reject the proof.</p><p class="muted">Used for <a href="srg69.html">69</a>; for <a href="srg232.html">232</a> all 1782 proofs are accepted by two checkers; also in the searches of the <a href="cayley_conference.html">Cayley</a> note.</p></div>
    <div class="box"><h3>Lean 4</h3><p>A proof assistant whose small kernel checks every step of a formal proof. We use it for finite cores and arithmetic parts, and say exactly what is formalised and what is not.</p><p class="muted">The core of <a href="srg154.html">154</a>; the parity part of the <a href="bmv.html">70 pairs</a>, from the library's own definition of a strongly regular graph; the finite core of <a href="srg300.html">300</a>.</p></div>
  </div>
  <p>For the constructions the certificate is the graph itself: a graph6 file and a thirty-line program that checks A² = kI + λA + μ(J − I − A) for every pair of vertices. <a href="verify.html">Verify it yourself</a> lists the command for each result.</p>
</section>

<section aria-labelledby="who-h">
  <div class="eyebrow">7 · Roles</div>
  <h2 id="who-h">What AI did, and what the author did</h2>
  <div class="two">
    <div class="box"><h3>AI systems</h3>
      <ul>
        <li><strong>Claude</strong> (Anthropic), working under the author's direction, wrote most of the code, ran the computations and controls, derived and checked arguments, searched for the new graphs and drafted the papers.</li>
        <li><strong>Claude Fable</strong>, a different Claude model, did blind audits and referee reports with its own code.</li>
        <li><strong>Codex</strong> (OpenAI) contributed derivations and independent implementations, and acted as auditor and referee in separate sessions.</li>
        <li><strong>JetBrains Junie</strong> (running OpenAI's GPT-6.2 Astra) produced derivations and independent searches for some papers and audited statements blind.</li>
        <li>For srg(69,20,7,5) and srg(99,42,21,15), suggestions from OpenAI's gpt-6-astra and from Junie entered the lattice method; those papers state exactly which.</li>
      </ul>
    </div>
    <div class="box"><h3>The author</h3>
      <ul>
        <li>chooses the problems and the priorities, and stops lines of work that are not paying;</li>
        <li>decides what is claimed, and reads every paper before it is deposited;</li>
        <li>sends every message, makes every deposit and publishes every change of this site: no AI system publishes anything;</li>
        <li>settles credit with other mathematicians before anything is public;</li>
        <li>is responsible for all content. AI systems are not authors; each paper has a section “Use of AI systems” that names which system did what.</li>
      </ul>
    </div>
  </div>
  <p>Several wrong turns were stopped by a one-line remark from a person: a priority rule, a pointer to the literature, a question about a reference. The method does not make AI reasoning trustworthy by itself; it makes it checkable.</p>
</section>

<section aria-labelledby="dir-h">
  <div class="eyebrow">8 · Direction</div>
  <h2 id="dir-h">Where new graphs came from</h2>
  <div class="prose">
    <p>Looking back at the constructions on this site, each came from a new ingredient tried early on many rows: unions of orbitals of groups with two or three orbits (<a href="graphs.html">160 to 1296 vertices</a>, <a href="srg288_112.html">288</a>), cyclotomic classes in blocks (<a href="srg217.html">217</a>), fibres joined along a signed cover (<a href="srg833.html">833</a>). None came from more computing time on an old template.</p>
    <p>So the search is run at the level of constructions, not of graphs: a small space chosen by a person and reduced by symmetry, an exact check written separately from the search, and the rediscovery of a known graph of the same shape before any open row is attempted. Few lines of work, each followed in depth, with every prediction stated together with its cheapest test.</p>
  </div>
</section>

<section aria-labelledby="lim-h">
  <div class="eyebrow">Limits</div>
  <h2 id="lim-h">What this does not give</h2>
  <p>It does not make an open problem easy: most attempts end in a recorded exclusion of a family or in “unknown”. It does not replace peer review: all results here are preprints. And it has failed in public once: a note of 20 October 2026 presented three graphs as new that D. Djematene had found a few days earlier; the <a href="srg243_22.html">correction</a> is on this site and in version 1.1 of the note.</p>
</section>

` + FOOT;
fs.writeFileSync(site + '/how.html', h);
console.log('how ok');
