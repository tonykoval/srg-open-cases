// check_site.mjs SITE [files...]: tag balance, local links/images/anchors, forbidden words
import fs from 'fs'; import path from 'path';
const site = process.argv[2]; let files = process.argv.slice(3); if (!files.length) files = fs.readdirSync(site).filter(f => f.endsWith('.html'));
const VOID = new Set(['meta','link','br','hr','img','input','col','source','path','circle','rect','line','ellipse','polygon','polyline','use','stop','area','base','wbr']);
const ids = {}; const getIds = f => ids[f] ||= new Set([...fs.readFileSync(path.join(site, f), 'utf8').matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
const FORB = /conway|\(225,(?! ?96, ?51, ?33\)| ?128, ?64, ?84\))|\(261,80|GQ\(4,12\)|lane |scratchpad|C:\\|\/mnt\/|@[a-z0-9-]+\.(sk|com|org)|SITE-|docs\/|scripts\//i;
let bad = 0;
for (const f of files) {
  const s0 = fs.readFileSync(path.join(site, f), 'utf8');
  const s = s0.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<!--[\s\S]*?-->/g, '');
  const st = []; let errs = [];
  for (const m of s.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*)>/g)) {
    const t = m[2].toLowerCase(); if (t === '!doctype' || VOID.has(t) && !m[1] || m[3].endsWith('/')) continue;
    if (!m[1]) st.push(t); else { const top = st.pop(); if (top !== t) { errs.push(`close </${t}> but open <${top}> near ${s.slice(Math.max(0, m.index - 60), m.index + 20).replace(/\n/g, ' ')}`); if (errs.length > 3) break; } }
  }
  if (st.length) errs.push('unclosed: ' + st.join(','));
  for (const m of s0.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1]; if (/^(https?:|mailto:|data:|#$)/.test(u)) continue;
    const [p, a] = u.split('#'); const tf = p || f;
    if (!fs.existsSync(path.join(site, tf))) { errs.push('missing ' + u); continue; }
    if (a && tf.endsWith('.html') && !getIds(tf).has(a) && !/^(cp\d|p\d)/.test(a)) errs.push('no anchor ' + u);
  }
  const idl = [...s.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]); const dup = idl.filter((x, i) => idl.indexOf(x) !== i); if (dup.length) errs.push('dup ids ' + [...new Set(dup)].join(','));
  if (process.env.FORB) { const txt = s.replace(/<[^>]+>/g, ' '); const mm = txt.match(FORB); if (mm) errs.push('FORBIDDEN? "' + txt.slice(Math.max(0, mm.index - 40), mm.index + 40) + '"'); }
  if (errs.length) { bad++; console.log(f + ':\n  ' + errs.join('\n  ')); }
}
console.log(files.length, 'files,', bad, 'with findings');
