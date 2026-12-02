#!/usr/bin/env python3
"""Draws the background images of the site (img/graphs/) from the graph6 files in data/.

Every drawing is made from the published graph6 file itself; when a layout uses a construction (217, 833), the
script first rebuilds the graph from the construction and checks that it is the published graph (identical
adjacency, or the same pynauty certificate) before using the construction's coordinates; for 441 it checks that
every block of 49 consecutive vertices induces Paley(49) in the coordinates used.  Vertex placement only
shows structure (orbits of automorphisms, fibres); no edge is invented.  When not every edge is drawn, the sampled
fraction is printed in the caption list (img/graphs/captions.txt) and in the page caption.

usage (from the site root): python3 tools/graph_art.py [name ...]
needs numpy, matplotlib, pillow (WebP), pynauty.  Output: img/graphs/<name>-light.webp and <name>-dark.webp,
transparent background, colours = the site's tokens --hand / --comp / --fg (assets/site.css).
"""
import sys, os, io, math, random, importlib.util
import numpy as np
import pynauty
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.collections import LineCollection
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'data')
OUT = os.path.join(ROOT, 'img', 'graphs')

# the site's colour tokens (assets/site.css)
THEMES = {
    'light': {'a': '#0e6e63', 'b': '#a8620a', 'v': '#17212b'},   # --hand, --comp, --fg
    'dark':  {'a': '#5cc7b5', 'b': '#e3a14a', 'v': '#e4e9ed'},
}
ALPHA_CAP = 0.85          # no pixel of an image is more opaque than this (keeps text over it readable)
PX = 760                  # output size in pixels (square)
QUALITY = 60              # WebP quality of the colour channels
ALPHA_Q = 45              # WebP quality of the alpha channel (the drawing is mostly alpha); files near 150 KB


# ---------------------------------------------------------------- graph6, automorphisms

def read_g6(name):
    s = open(os.path.join(DATA, name)).readline().strip()
    b = [ord(c) - 63 for c in s]
    if b[0] == 63:
        n = (b[1] << 12) | (b[2] << 6) | b[3]; b = b[4:]
    else:
        n = b[0]; b = b[1:]
    bits = np.unpackbits(np.array(b, dtype=np.uint8)[:, None], axis=1)[:, 2:].ravel()
    A = np.zeros((n, n), dtype=np.uint8)
    iu = [(i, j) for j in range(1, n) for i in range(j)]
    ii = np.array([p[0] for p in iu]); jj = np.array([p[1] for p in iu])
    m = bits[:len(iu)].astype(bool)
    A[ii[m], jj[m]] = 1; A[jj[m], ii[m]] = 1
    return A


def nauty_graph(A):
    n = len(A)
    return pynauty.Graph(n, adjacency_dict={i: [int(j) for j in np.nonzero(A[i])[0]] for i in range(n)})


def cycles(p):
    n = len(p); seen = [False] * n; cs = []
    for i in range(n):
        if not seen[i]:
            c = []; j = i
            while not seen[j]:
                seen[j] = True; c.append(j); j = p[j]
            cs.append(c)
    return cs


def find_element(A, want, tries=4000, seed=1):
    """A random walk in Aut(A) (pynauty generators) until a permutation whose sorted set of cycle lengths is `want`
    (for example (1, 7)).  Returns (perm, orbits of Aut)."""
    gens, order, _, orbits, norb = pynauty.autgrp(nauty_graph(A))
    rnd = random.Random(seed); n = len(A); p = list(range(n))
    for _ in range(tries):
        g = rnd.choice(gens); p = [g[p[i]] for i in range(n)]
        if tuple(sorted({len(c) for c in cycles(p)})) == tuple(want):
            return p, list(orbits), order
    raise SystemExit('no element with cycle lengths %s found' % (want,))


# ---------------------------------------------------------------- drawing

def edges_of(A):
    i, j = np.nonzero(np.triu(A, 1)); return list(zip(i.tolist(), j.tolist()))


def render(name, pos, groups, vsize=3.0, vertices=None, extent=1.08, quality=QUALITY):
    """groups: list of (edge list, colour key 'a'|'b', line alpha, line width).  Writes the two WebP files."""
    sizes = {}
    for theme, col in THEMES.items():
        fig = plt.figure(figsize=(6, 6), dpi=PX / 6)
        ax = fig.add_axes([0, 0, 1, 1]); ax.set_axis_off()
        ax.set_xlim(-extent, extent); ax.set_ylim(-extent, extent); ax.set_aspect('equal')
        for E, key, alpha, lw in groups:
            segs = [(pos[u], pos[v]) for u, v in E]
            ax.add_collection(LineCollection(segs, colors=col[key], alpha=alpha, linewidths=lw, antialiased=True))
        V = list(pos) if vertices is None else vertices
        xy = np.array([pos[v] for v in V])
        ax.scatter(xy[:, 0], xy[:, 1], s=vsize, c=col['v'], alpha=0.85, linewidths=0, zorder=3)
        buf = io.BytesIO(); fig.savefig(buf, format='png', transparent=True); plt.close(fig)
        im = Image.open(buf).convert('RGBA')
        r, g, b, a = im.split()
        a = a.point(lambda x: min(x, int(255 * ALPHA_CAP)))
        im = Image.merge('RGBA', (r, g, b, a))
        path = os.path.join(OUT, '%s-%s.webp' % (name, theme))
        im.save(path, 'WEBP', quality=quality, alpha_quality=ALPHA_Q, method=6)
        sizes[theme] = os.path.getsize(path)
    return sizes


def ring(n, r, phase=0.0):
    return [(r * math.cos(phase + 2 * math.pi * t / n), r * math.sin(phase + 2 * math.pi * t / n)) for t in range(n)]


def place_by_cycles(vertex_lists, perm, radii):
    """Each list of vertices goes on its own ring; inside a ring the vertices of one cycle of `perm` are spread
    evenly round the whole ring, the cycles interleaved, so that perm acts (on equal-length cycles) as a rotation."""
    pos = {}
    for verts, r in zip(vertex_lists, radii):
        S = set(verts)
        cs = [c for c in cycles(perm) if c[0] in S]
        if r == 0:
            for v in verts: pos[v] = (0.0, 0.0)
            continue
        m = len(cs)
        for j, c in enumerate(cs):
            L = len(c)
            for t, v in enumerate(c):
                ang = 2 * math.pi * (t + j / m) / L + math.pi / 2
                pos[v] = (r * math.cos(ang), r * math.sin(ang))
    return pos


def sample(E, frac, seed=7):
    if frac >= 1: return E
    rnd = random.Random(seed); return [e for e in E if rnd.random() < frac]


# ---------------------------------------------------------------- the graphs

CAPTIONS = {}


def art_217():
    """Construction of the paper: vertices (j, x), j in 0..6, x in Z_31; the data file is checked to be the same
    graph (pynauty certificate)."""
    A = read_g6('srg217_66_15_22_8c81bbd8e812ace3.g6')
    C = lambda r: {(r * c) % 31 for c in (1, 2, 4, 8, 16)}
    Z = {0}; S = {}
    S[0,1] = Z|C(5)|C(15); S[0,2] = Z|C(7)|C(11); S[0,3] = Z|C(1)|C(3)
    S[1,1] = C(1)|C(15); S[1,2] = Z|C(7); S[1,3] = Z|C(11)
    S[1,4] = Z|C(3)|C(7); S[1,5] = Z|C(3)|C(5); S[1,6] = Z|C(5)|C(15)
    S[2,2] = C(5)|C(11); S[2,3] = Z|C(1); S[2,4] = Z|C(7)|C(11)
    S[2,5] = Z|C(1)|C(15); S[2,6] = Z|C(7)|C(15)
    S[3,3] = C(3)|C(7); S[3,4] = Z|C(1)|C(11); S[3,5] = Z|C(1)|C(3); S[3,6] = Z|C(5)|C(11)
    for j in (1, 2, 3): S[0, j + 3] = S[0, j]
    for i, j in [(1,1),(1,2),(1,3),(2,2),(2,3),(3,3)]: S[i + 3, j + 3] = S[i, j]
    S[0, 0] = set()
    for (i, j), s in list(S.items()):
        if i != j: S[j, i] = {(-d) % 31 for d in s}
    B = np.zeros((217, 217), dtype=np.uint8)
    for u in range(217):
        for v in range(217):
            if u != v and (v % 31 - u % 31) % 31 in S[u // 31, v // 31]: B[u, v] = 1
    assert (B == B.T).all() and pynauty.certificate(nauty_graph(A)) == pynauty.certificate(nauty_graph(B)), '217'
    # block 0 in the centre, blocks 1..6 on a hexagon, j opposite j+3 (the central involution swaps them)
    centres = {0: (0.0, 0.0)}
    for j in range(1, 7):
        ang = math.pi / 2 + 2 * math.pi * ((j - 1) % 3) / 6 + (math.pi if j > 3 else 0)
        centres[j] = (0.66 * math.cos(ang), 0.66 * math.sin(ang))
    pos = {}
    for v in range(217):
        j, x = divmod(v, 31); cx, cy = centres[j]; a = math.pi / 2 + 2 * math.pi * x / 31
        pos[v] = (cx + 0.27 * math.cos(a), cy + 0.27 * math.sin(a))
    E = edges_of(B)
    inside = [e for e in E if e[0] // 31 == e[1] // 31]; between = [e for e in E if e[0] // 31 != e[1] // 31]
    s = render('srg217', pos, [(between, 'a', 0.05, 0.45), (inside, 'b', 0.45, 0.6)], vsize=4)
    CAPTIONS['srg217'] = ('srg(217,66,15,22): the 7 orbits of the cyclic automorphism group C31 as 7 rings of 31 '
                          'vertices; all 7161 edges, those inside an orbit in the second colour.')
    return s


def fibre_disc(r):
    """Positions of F_49 = F_7[w]/(w^2-3), u = x + y w at index 7x + y: 0 in the centre, the 48 non-zero elements on
    a ring in the order of their discrete logarithm, so that multiplication by a square is a rotation."""
    P = 7
    mul = lambda a, b: ((a[0] * b[0] + 3 * a[1] * b[1]) % P, (a[0] * b[1] + a[1] * b[0]) % P)
    for g in [(x, y) for x in range(P) for y in range(P)]:
        if g == (0, 0): continue
        seq = [(1, 0)]
        while True:
            nxt = mul(seq[-1], g)
            if nxt == (1, 0): break
            seq.append(nxt)
        if len(seq) == 48: break
    off = {(0, 0): (0.0, 0.0)}
    for t, u in enumerate(seq):
        a = math.pi / 2 + 2 * math.pi * t / 48; off[u] = (r * math.cos(a), r * math.sin(a))
    return {7 * x + y: off[(x, y)] for (x, y) in off}


def fibre_layout(nf, R, r):
    disc = fibre_disc(r); pos = {}
    for i in range(nf):
        a = math.pi / 2 - 2 * math.pi * i / nf; cx, cy = R * math.cos(a), R * math.sin(a)
        for k, (dx, dy) in disc.items(): pos[49 * i + k] = (cx + dx, cy + dy)
    return pos


def is_paley49_blocks(A, nf):
    """True if every block of 49 consecutive vertices induces Paley(49) in the coordinates 7x + y of fibre_disc."""
    P = 7
    mul = lambda a, b: ((a[0] * b[0] + 3 * a[1] * b[1]) % P, (a[0] * b[1] + a[1] * b[0]) % P)
    els = [(x, y) for x in range(P) for y in range(P)]
    sq = {mul(e, e) for e in els if e != (0, 0)}
    Pal = np.zeros((49, 49), dtype=np.uint8)
    for u in els:
        for w in els:
            if u != w and ((u[0] - w[0]) % P, (u[1] - w[1]) % P) in sq: Pal[7 * u[0] + u[1], 7 * w[0] + w[1]] = 1
    return all((A[49 * i:49 * i + 49, 49 * i:49 * i + 49] == Pal).all() for i in range(nf))


def art_833():
    A = read_g6('srg833_416_207_208.g6')
    spec = importlib.util.spec_from_file_location('c833', os.path.join(DATA, 'construct_srg833.py'))
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    adj = mod.build()
    B = np.array([[(adj[i] >> j) & 1 for j in range(833)] for i in range(833)], dtype=np.uint8)
    assert (A == B).all(), '833: data file differs from the construction'
    assert is_paley49_blocks(A, 17)
    pos = fibre_layout(17, 0.86, 0.135)
    E = edges_of(A)
    inside = [e for e in E if e[0] // 49 == e[1] // 49]; between = [e for e in E if e[0] // 49 != e[1] // 49]
    frac = 0.015
    sb = sample(between, frac)
    s = render('srg833', pos, [(sb, 'a', 0.09, 0.35), (inside, 'b', 0.09, 0.3)], vsize=0.8)
    CAPTIONS['srg833'] = ('srg(833,416,207,208): the 17 fibres Paley(49) on a circle (index i of Z17), each drawn in '
                          'full (%d edges); of the %d edges between fibres a random 1.5%% (%d) is drawn.'
                          % (len(inside), len(between), len(sb)))
    return s


def art_441():
    A = read_g6('srg441_220_109_110_lines_z9.g6')
    ok = is_paley49_blocks(A, 9)
    assert ok, '441: blocks are not Paley(49) in the expected coordinates'
    pos = fibre_layout(9, 0.76, 0.22)
    E = edges_of(A)
    inside = [e for e in E if e[0] // 49 == e[1] // 49]; between = [e for e in E if e[0] // 49 != e[1] // 49]
    frac = 0.05
    sb = sample(between, frac)
    s = render('srg441', pos, [(sb, 'a', 0.09, 0.35), (inside, 'b', 0.1, 0.35)], vsize=1.2)
    CAPTIONS['srg441'] = ('srg(441,220,109,110), the base graph of the two-graph on 442 points: 9 fibres Paley(49), '
                          'each drawn in full (%d edges); of the %d edges between fibres a random 5%% (%d) is drawn.'
                          % (len(inside), len(between), len(sb)))
    return s


def art_288():
    A = read_g6('srg288_112_36_48_e576d4d44ade6646.g6')
    p, orbits, order = find_element(A, (1, 7))
    orb = {}
    for v, o in enumerate(orbits): orb.setdefault(o, []).append(v)
    small, big = sorted(orb.values(), key=len)
    assert (len(small), len(big)) == (64, 224)
    fixed = [c[0] for c in cycles(p) if len(c) == 1]
    assert len(fixed) == 1 and fixed[0] in small
    rest = [v for v in small if v != fixed[0]]
    pos = place_by_cycles([fixed, rest, big], p, [0, 0.45, 1.0])
    E = edges_of(A)
    S = set(small)
    pts = [e for e in E if e[0] in S and e[1] in S]
    cyc = set(min((c for c in cycles(p) if c[0] in set(big)), key=min))
    star = [e for e in E if (e[0] in cyc or e[1] in cyc) and not (e[0] in S and e[1] in S)]
    s = render('srg288_112', pos, [(star, 'a', 0.22, 0.4), (pts, 'b', 0.28, 0.45)], vsize=3.2)
    CAPTIONS['srg288_112'] = ('srg(288,112,36,48): one point of F8^2 in the centre, the other 63 points on the inner '
                              'ring, the 224 cosets on the outer ring, placed along the cycles of an automorphism of '
                              'order 7; drawn are the %d edges among the 64 points and the %d edges at the 7 cosets '
                              'of one cycle (%d of 16128 edges).' % (len(pts), len(star), len(pts) + len(star)))
    return s


def art_243():
    A = read_g6('srg243_22_1_2_563151de03542769.g6')
    p, orbits, order = find_element(A, (9,))
    cs = cycles(p); assert len(cs) == 27
    pos = {}
    for j, c in enumerate(cs):
        a0 = math.pi / 2 - 2 * math.pi * j / 27; cx, cy = 0.9 * math.cos(a0), 0.9 * math.sin(a0)
        for t, v in enumerate(c):
            a = a0 + 2 * math.pi * t / 9; pos[v] = (cx + 0.1 * math.cos(a), cy + 0.1 * math.sin(a))
    E = edges_of(A)
    cyc_of = {v: j for j, c in enumerate(cs) for v in c}
    inside = [e for e in E if cyc_of[e[0]] == cyc_of[e[1]]]
    between = [e for e in E if cyc_of[e[0]] != cyc_of[e[1]]]
    s = render('srg243_22', pos, [(between, 'a', 0.16, 0.4), (inside, 'b', 0.6, 0.6)], vsize=4)
    CAPTIONS['srg243_22'] = ('srg(243,22,1,2), the graph Γ5 of this page: the 27 cycles of an automorphism of order 9 '
                             'as small 9-gons on a circle; all 2673 edges.')
    return s


def art_twoorbit():
    """The four rows of the third paper in one 2 x 2 image.  Rings = orbits of Aut, vertices along the cycles of one
    automorphism; drawn: all edges inside the smaller orbits, and the edges at one cycle of the largest orbit."""
    spec = [('G160.g6', '(160,54,18,18)', (4, 12)), ('G232.g6', '(232,63,14,18)', (1, 7, 14)),
            ('G261a.g6', '(261,64,14,16)', (9, 18)), ('G280a.g6', '(280,63,14,14)', (1, 9, 18))]
    centres = [(-0.5, 0.5), (0.5, 0.5), (-0.5, -0.5), (0.5, -0.5)]
    pos = {}; inner_all = []; star_all = []; parts = []
    for (f, par, want), (cx, cy) in zip(spec, centres):
        A = read_g6(f)
        p, orbits, order = find_element(A, want)
        orb = {}
        for v, o in enumerate(orbits): orb.setdefault(o, []).append(v)
        lists = sorted(orb.values(), key=len)
        radii = [0.4, 1.0] if len(lists) == 2 else [0.25, 0.6, 1.0]
        pl = place_by_cycles(lists, p, radii)
        for v, (x, y) in pl.items(): pos[(f, v)] = (cx + 0.44 * x, cy + 0.44 * y)
        E = edges_of(A); big = set(lists[-1])
        inner = [e for e in E if e[0] not in big and e[1] not in big]
        cyc = set(min((c for c in cycles(p) if c[0] in big), key=min))
        inner_set = set(inner)
        star = [e for e in E if (e[0] in cyc or e[1] in cyc) and e not in inner_set]
        inner_all += [((f, u), (f, v)) for u, v in inner]; star_all += [((f, u), (f, v)) for u, v in star]
        parts.append('%s %s: orbits %s, |Aut| = %d, element of order %d, %d + %d of %d edges'
                     % (f, par, '+'.join(str(len(x)) for x in lists), int(order), math.lcm(*want),
                        len(inner), len(star), len(E)))
    s = render('twoorbit', pos, [(star_all, 'a', 0.2, 0.35), (inner_all, 'b', 0.2, 0.35)], vsize=1.6)
    CAPTIONS['twoorbit'] = ('the four rows of the third paper (G160, G232, G261a, G280a): orbits of Aut as concentric '
                            'rings, vertices along the cycles of one automorphism; drawn are the edges inside the '
                            'smaller orbits and the edges at one cycle of the largest orbit. ' + '; '.join(parts))
    return s


JOBS = {'srg217': art_217, 'srg833': art_833, 'srg441': art_441, 'srg288_112': art_288, 'srg243_22': art_243,
        'twoorbit': art_twoorbit}

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    names = sys.argv[1:] or list(JOBS)
    for nm in names:
        print(nm, JOBS[nm](), flush=True)
    capfile = os.path.join(OUT, 'captions.txt')
    old = {}
    if os.path.exists(capfile):
        for line in open(capfile, encoding='utf-8'):
            if '\t' in line: k, v = line.rstrip('\n').split('\t', 1); old[k] = v
    old.update(CAPTIONS)
    with open(capfile, 'w', encoding='utf-8', newline='\n') as fh:
        for k in sorted(old): fh.write('%s\t%s\n' % (k, old[k]))
    for k in sorted(CAPTIONS): print(k, ':', CAPTIONS[k])
