import fs from 'fs';
import { NAV, HEAD, FOOT, MON, fmt, doiA } from './common.mjs';
const site = process.argv[2];
const J = JSON.parse(fs.readFileSync(site + '/results.json', 'utf8'));
const CLS = r => r.type === 'construction' ? 'yes' : r.type === 'classification' ? 'uniq' : r.type === 'joint' ? (r.kind && r.kind.startsWith('nonexistence') ? 'no' : 'yes') : r.type === 'restriction' ? 'res' : 'no';
const TYPE = r => r.type === 'joint' ? 'joint work · ' + r.kind.replace(/ \(.*/, '') : r.type === 'classification' ? 'uniqueness' : r.kind || r.type;
const css = `/* page-specific: timeline */
section>*,header>*{min-width:0}
.tl{display:grid;gap:0;margin:0;padding:0;list-style:none}
.tl li{display:grid;grid-template-columns:118px 22px minmax(0,1fr);gap:0 10px;align-items:start}
.tl .when{font:500 13px/1.4 var(--mono);color:var(--muted);text-align:right;padding-top:16px}
.tl .rail{position:relative;align-self:stretch}
.tl .rail::before{content:"";position:absolute;left:10px;top:0;bottom:0;width:2px;background:var(--line)}
.tl li:first-child .rail::before{top:20px}
.tl li:last-child .rail::before{bottom:calc(100% - 24px)}
.tl .rail i{position:absolute;left:4px;top:17px;width:14px;height:14px;border-radius:50%;border:2px solid var(--surface);background:var(--muted)}
.tl li.t-no .rail i{background:var(--kill)}
.tl li.t-yes .rail i{background:var(--ok)}
.tl li.t-uniq .rail i{background:var(--surface);border:3px solid var(--ok)}
.tl li.t-res .rail i{background:var(--comp)}
.ev{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:8px;padding:12px 14px;display:grid;gap:6px;margin:6px 0;min-width:0}
.tl li.t-no .ev{border-left-color:var(--kill)}
.tl li.t-yes .ev{border-left-color:var(--ok)}
.tl li.t-uniq .ev{border-left-color:var(--ok);border-left-style:double;border-left-width:6px}
.tl li.t-res .ev{border-left-color:var(--comp)}
.ev h3{font-size:18px}
.ev h3 a{color:inherit;text-decoration:none}
.ev h3 a:hover{color:var(--hand);text-decoration:underline}
.ev p{font-size:14.5px}
.ev .meta{display:flex;flex-wrap:wrap;gap:6px}
.ev .meta .chip{font-size:12px;padding:5px 8px;line-height:1.3;border-radius:12px}
.ev .doi{font:12.5px/1.5 var(--mono);color:var(--muted);overflow-wrap:anywhere}
.ev .doi a{color:inherit}
.month{font:600 20px/1.2 var(--display);margin:18px 0 4px}
.jump{display:flex;flex-wrap:wrap;gap:8px}
@media (max-width:640px){.tl li{grid-template-columns:22px minmax(0,1fr)}.tl .when{grid-column:2;grid-row:1;text-align:left;padding-top:10px}.tl .rail{grid-column:1;grid-row:1 / span 2}.tl .ev{grid-column:2}}`;
let h = HEAD('Timeline of the results', 'Every public result of the programme on open cases of Brouwer\'s table of strongly regular graphs, October to December 2026, newest first: date, one sentence, DOI and the date Brouwer\'s table was updated.', css);
h += NAV('timeline.html') + `
<header>
  <div class="eyebrow">Timeline · October–December 2026</div>
  <h1>The results, in order</h1>
  <p class="lead">One entry for each public paper or note, newest first: the date it became public, what it shows in one sentence, its DOI, and what Brouwer's table says about the row. The dates are deposit dates on Zenodo unless an entry says otherwise. The first papers were written in late September 2026 and deposited on 7 October.</p>
  <div class="legend"><span><i style="background:var(--kill)"></i>no graph exists</span><span><i style="background:var(--ok)"></i>graphs constructed</span><span><i style="background:var(--surface);border:2px solid var(--ok);border-radius:50%"></i>exactly one graph</span><span><i style="background:var(--comp)"></i>restriction, no row decided</span></div>
  <div class="jump"><a class="chip" href="#m12">December</a><a class="chip" href="#m11">November</a><a class="chip" href="#m10">October</a><a class="chip" href="map.html">the same results on the map</a><a class="chip" href="papers.html">all papers with versions</a></div>
</header>
`;
const byMonth = {};
for (const r of J.results) (byMonth[r.date.slice(0, 7)] ||= []).push(r);
for (const m of Object.keys(byMonth).sort().reverse()) {
  const mm = +m.slice(5);
  h += `\n<section aria-labelledby="m${mm}">\n  <h2 class="month" id="m${mm}">${MON[mm - 1]} 2026</h2>\n  <ol class="tl">\n`;
  for (const r of byMonth[m]) {
    const b = r.brouwer, chips = [];
    chips.push(`<span class="chip${r.type === 'joint' ? ' comp' : ''}">${TYPE(r)}</span>`);
    if (r.type === 'joint') chips.push(`<span class="chip">${r.authors.join(' and ')}</span>`);
    chips.push(`<span class="chip">Brouwer's table: ${b.note}</span>`);
    const src = r.doi ? doiA(r.doi) + (r.other_dois ? ' · ' + Object.entries(r.other_dois).map(([v, d]) => `${v}: <a href="https://doi.org/${d}">${d.replace('10.5281/zenodo.', '')}</a>`).join(' · ') : '') : `<a href="${r.url}">${r.url.replace('https://', '')}</a>`;
    h += `    <li class="t-${CLS(r)}" id="${r.id}"><div class="when"><time datetime="${r.date}">${fmt(r.date)}</time></div><div class="rail"><i></i></div><div class="ev"><h3><a href="${r.page}">${r.title}</a></h3><p>${r.summary}${r.credit ? ' ' + r.credit : ''}</p><div class="meta">${chips.join('')}</div><div class="doi">${src} · ${r.date_precision} · <a href="${r.page}">result page</a></div></div></li>\n`;
  }
  h += '  </ol>\n</section>\n';
}
h += `
<section aria-labelledby="note-h">
  <div class="eyebrow">Notes</div>
  <h2 id="note-h">Reading the dates</h2>
  <p>A result is listed on the day its record became public. Where a paper has several versions, the entry links the version this site cites and names the others; the <a href="papers.html">Papers</a> page gives the concept DOI that always resolves to the latest version. “Brouwer's table” quotes the mark of the row and the day the change was made or first seen by us; the <a href="https://aeb.win.tue.nl/graphs/srg/">table itself</a> is the authority. All results are preprints, not yet peer-reviewed. The same records, in machine-readable form: <a href="results.json">results.json</a>.</p>
</section>

` + FOOT;
fs.writeFileSync(site + '/timeline.html', h);
console.log('timeline', J.results.length);
