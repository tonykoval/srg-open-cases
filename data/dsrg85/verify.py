"""Stand-alone check (stdlib only): build the DSRG(85,18,6,3,4) from connection_sets.txt, compare with
dsrg_85_18_6_3_4.txt, and check A^2 = tI + lambda A + mu (J - I - A) for the graph and its complement.
Usage: python3 verify.py [dir]"""
import sys, os, ast
d = sys.argv[1] if len(sys.argv) > 1 else '.'
p, m = 17, 5
S = [None] * m
for line in open(os.path.join(d, 'connection_sets.txt')):
    if line.startswith('S['):
        a = int(line[2]); S[a] = [ast.literal_eval(x.strip()) for x in line.split('=', 1)[1].split(';')]
n = m * p
B = [[1 if ((y - x) % p) in S[a][b] else 0 for b in range(m) for y in range(p)] for a in range(m) for x in range(p)]
F = [list(map(int, l.strip())) for l in open(os.path.join(d, 'dsrg_85_18_6_3_4.txt')) if l.strip()]
assert B == F, 'connection sets and adjacency file differ'
def check(A, k, t, lam, mu):
    assert all(A[i][i] == 0 for i in range(n))
    assert all(sum(r) == k for r in A) and all(sum(A[i][j] for i in range(n)) == k for j in range(n))
    for i in range(n):
        for j in range(n):
            s = sum(A[i][h] * A[h][j] for h in range(n))
            want = t if i == j else (lam if A[i][j] else mu)
            assert s == want, (i, j, s, want)
    return True
C = [[0 if i == j else 1 - F[i][j] for j in range(n)] for i in range(n)]
print('graph      DSRG(85,18,6,3,4):', check(F, 18, 6, 3, 4))
print('complement DSRG(85,66,54,51,52):', check(C, 66, 54, 51, 52))
print('PASS')
