#!/usr/bin/env python3
"""build_map_data.py - map_data.json for map.html of srg-open-cases (lane SITE-PRES-1).
Universe: every complementary pair of Brouwer's table (snapshot folder given as argv[2]), one point per pair
(the member with the smaller k). Our rows and their page links: results.json (argv[3]); every other row: the table's own mark in the snapshot.
The ledger is used as a cross-check only.
  wsl python3 -I build_map_data.py LEDGER.tsv SNAPSHOT_DIR results.json OUT.json
"""
import glob, html, json, os, re, sys
TAG = re.compile(r'<[^>]+>')
def cells(tr):
    return [html.unescape(TAG.sub('', c)).replace('\xa0', ' ').strip() for c in re.findall(r'<td[^>]*>(.*?)</td>', tr, re.S)]
def parse(d):
    out = {}
    pages = sorted(glob.glob(os.path.join(d, 'srgtab*-*.html')), key=lambda p: int(re.search(r'srgtab(\d+)-', p).group(1)))
    for p in pages:
        txt = open(p, encoding='utf-8', errors='replace').read()
        v = st = None
        for tr in re.findall(r'<tr bgcolor[^>]*>(.*?)</tr>', txt, re.S):
            c = cells(tr)
            if len(c) < 5: continue
            if c[1]: v, st = int(c[1]), c[0]
            try: k, lam, mu = int(c[2]), int(c[3]), int(c[4])
            except ValueError: continue
            out[(v, k, lam, mu)] = st
    return out
def canon(v, k, l, m):
    kc = v - k - 1
    comp = (v, kc, v - 2 - 2 * k + m, v - 2 * k + l)
    if k < kc or (k == kc and (v, k, l, m) <= comp): return (v, k, l, m)
    return comp
led, snap, resj, outp = sys.argv[1:5]
T = parse(snap)
pairs = {}
for (v, k, l, m), st in T.items():
    c = canon(v, k, l, m)
    cls = 'open' if st == '?' else ('no' if st == '-' else 'yes')
    pairs.setdefault(c, cls)
L = {}
hdr = None
for ln in open(led, encoding='utf-8'):
    if ln.startswith('#'): continue
    q = ln.rstrip('\n').split('\t')
    if hdr is None: hdr = q; continue
    d = dict(zip(hdr, q))
    if not d['v']: continue
    c = canon(int(d['v']), int(d['k']), int(d['lam']), int(d['mu']))
    L[c] = d['status_current']
R = json.load(open(resj, encoding='utf-8'))
page = {}; ours = {}
MS = {'realised-by-us': 1, 'excluded-by-us': 2, 'joint': 3, 'unique-by-us': 6}
for r in R['results']:
    for ps in r.get('rows', []):
        c = canon(*ps)
        page[c] = r['page']
        ours[c] = MS[r.get('map_status') or r['status_current']]
# codes: 0 open, 1 realised by us, 2 excluded by us, 3 joint, 4 exists (others), 5 no graph (others), 6 unique by us
# PUBLIC RULE: our rows come from results.json (public papers only); every other row carries the mark of Brouwer's
# table in the snapshot, never the ledger's status (the ledger may know of results that are not public).
rows = []; stats = {}; hidden = []
for c in sorted(pairs):
    if c[0] > 1300: continue
    code = ours.get(c, {'open': 0, 'yes': 4, 'no': 5}[pairs[c]])
    s = L.get(c)
    if s in ('realised-by-us', 'excluded-by-us') and c not in ours: print('LEDGER OURS, NOT IN results.json:', c, s)
    if c in ours and code in (1, 2) and s != {1: 'realised-by-us', 2: 'excluded-by-us'}[code]: print('results.json OURS, LEDGER DIFFERS:', c, s)
    if c not in ours and s and s != 'open' and pairs[c] == 'open': hidden.append(c)
    stats[code] = stats.get(code, 0) + 1
    rows.append(list(c) + [code])
print('rows shown open by the table mark although the ledger has them decided by others:', len(hidden))
nopage = [c for c in page if c not in pairs]; ours_nopage = []
pg = {'%d_%d_%d_%d' % c: p for c, p in page.items() if c in pairs}
nopage = [c for c in page if c not in pairs]
ours_nopage = [r[:4] for r in rows if r[4] in (1, 2, 3, 6) and tuple(r[:4]) not in page]
json.dump({'note': 'One point per complementary pair of Brouwer\'s table (v <= 1300), the member with the smaller k. Our rows: the public papers listed in results.json. All other rows: the mark of that table in the snapshot of ' + os.path.basename(snap.rstrip('/')) + '.',
           'snapshot': os.path.basename(snap.rstrip('/')), 'generated': R.get('updated', ''),
           'codes': ['open', 'realised by us', 'excluded by us', 'joint work', 'exists (other authors)', 'no graph (other authors)', 'exactly one graph (uniqueness by us)'],
           'counts': [stats.get(i, 0) for i in range(7)], 'pages': pg, 'rows': rows},
          open(outp, 'w', encoding='utf-8'), separators=(',', ':'))
print('pairs', len(rows), 'counts', stats)
print('result rows not in the table:', nopage)
print('our rows without a page:', ours_nopage)
print('ledger rows not in the table snapshot:', [c for c in L if c not in pairs][:20])
