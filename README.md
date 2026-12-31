# Open cases of Brouwer's SRG table

https://tonykoval.github.io/srg-open-cases/

A small static website that explains results on parameter sets of strongly regular graphs that were marked open
("?") in A. E. Brouwer's table, settled in September–December 2026, and related uniqueness results, restrictions on
automorphisms, joint work and the open questions our papers state:

- **No graph exists**: srg(69,20,7,5), srg(99,42,21,15), srg(105,52,21,30), srg(154,72,26,40), srg(162,69,36,24), srg(196,81,42,27),
  srg(288,105,52,30), srg(300,117,60,36), srg(405,132,63,33), srg(476,133,60,28) (one paper each).
- **No graph exists, joint work**: srg(232,77,36,20), and hence srg(232,154,96,114): A. Kovaľ and D. Plummer,
  public since 2 December 2026 (doi:10.5281/zenodo.24731839); the paper states that the nonexistence is the result
  of D. Plummer (page `srg232.html`).
- **No graph exists, joint work**: srg(225,96,51,33) and srg(261,84,39,21), hence also (225,128,64,84),
  (261,176,112,132) and no partial geometry pg(8,21,6): A. Kovaľ and D. Plummer, published 7 December 2026
  (doi:10.5281/zenodo.24905903); the paper states that the nonexistence for 225 is the result of D. Plummer, and the
  exclusions for 261 were found independently on both sides (page `srg225_261.html`).
- **No graph exists, joint work**: srg(640,243,66,108), srg(690,273,80,126), srg(726,300,95,144) and
  srg(736,315,106,156), hence also (640,396,260,220), (690,416,268,224), (726,425,268,221) and (736,420,260,212):
  D. Plummer and A. Kovaľ, published 15 December 2026 (doi:10.5281/zenodo.25258056,
  https://github.com/dylan-plummer/srg-unimodular-theta-nonexistence). Theta series of even unimodular lattices of
  rank 48; 640 is a proof by hand, the other three end in exact certificates. As the paper states, GPT-6.3 Astra found
  the proofs, and A. Kovaľ's separate implementation, written from the text, reproduced every certificate. The paper
  also excludes the Q-bipartite four-class scheme <1092,21>; srg(546,225,96,90) itself stays open
  (page `srg640_736.html`).
- **No graph exists, joint work**: srg(189,60,27,15), hence also (189,128,82,96) and no partial geometry pg(8,15,6):
  D. Plummer and A. Kovaľ, published 18 December 2026 (doi:10.5281/zenodo.25336374,
  https://github.com/dylan-plummer/srg189-nonexistence). The 15-eigenspace gives an even rootless lattice of rank 28 and determinant 9
  or 36; determinant 9 is closed over the 82,323,107 lattices of rank 30 of the Chenevier-Taibi classification,
  determinant 36 over the 36 general Bacher-Venkov lattices of rank 28. As the note states, the proof was found on
  D. Plummer's side with GPT-6.3 Astra and the rank-30 computation is his; A. Kovaľ checked the hand proof and the
  rank-28 computation independently (page `srg189.html`).
- **Joint work, no row decided**: there is no generalized quadrangle of order (4,12), and none of order (12,4):
  D. Plummer and A. Kovaľ, published 18 December 2026 (doi:10.5281/zenodo.25393020, https://github.com/dylan-plummer/gq412).
  A local theorem on srg(245,52,3,13) with a neighbourhood 13K4 (signed triples in Z^9, supports on AG(2,3), a trace
  identity); the parameter set (245,52,3,13) itself stays open. As the note states, the proof of the local theorem was
  found by GPT-6.3 Astra; A. Kovaľ re-derived Sections 4 and 5 by hand and checked their finite steps with a separately
  written exact program (page `gq412.html`).
- **Related joint results**: distance-regular graphs and Q-polynomial schemes excluded by the 2-adic frame test
  (D. Plummer and A. Kovaľ, draft public since 2 December 2026, version 1.0 published 18 December 2026,
  doi:10.5281/zenodo.25394238, https://github.com/dylan-plummer/2-adic-frame-test; page `drg.html`).
- **Joint paper, orders above the table**: conference graphs from signed weighing-matrix units: J. Yip's template
  (Paley(q^2) fibres over a conference graph, joined by line incidences) in general form; a conference graph on
  q^2(3q+4) vertices for every prime power q ≡ 7 (mod 8) with 3q+4 prime, and conference graphs on 51,313, 426,337
  and 10,338,689 vertices: A. Kovaľ and J. Yip, published 11 December 2026 (doi:10.5281/zenodo.25087381; page
  `conference_units.html`). It continues srg(833,416,207,208); the template is due to J. Yip. No row of Brouwer's
  table changes (all new orders are above 1300).
- **Joint dataset, Steiner systems**: explicit block lists of Steiner systems S(2,8,v) for v = 1793, 1961, 2577, 2913
  and S(2,9,v) for twenty orders from 873 to 16497, each listed as undecided in the sources that reflect the
  Handbook of Combinatorial Designs (2007): A. Kovaľ and I. Hetman, 13 December 2026 (twenty-two designs,
  doi:10.5281/zenodo.25137352); version 1.1 of 24 December 2026, "Twenty-four Steiner systems S(2,8,v) and S(2,9,v)
  from recent designs" (doi:10.5281/zenodo.25601105; page `steiner22.html`). The main ingredients are I. Hetman's
  S(2,8,225), S(2,9,289) and S(2,9,369). Version 1.1 adds S(2,9,4321) and S(2,9,6913), built with a cyclic
  S(2,9,433) from the SageMath database, and answers the two questions of version 1.0, as V. S. T. Veeraganti pointed
  out: the corrected S(2,9,1449) of Buratti and Zuanni (1998, 2000) with recursions of Du (1994) settles 13753,
  13833, 13969 and 15057 (not built); the statement of version 1.0 on 15057 is corrected. No row of Brouwer's table
  changes (the block graphs have at least 10,573 vertices).
- **Directed strongly regular graph, no row of the table**: a directed strongly regular graph (Duval) with parameters
  (85,18,6,3,4), and hence one with (85,66,54,51,52), both marked "?" in the DSRG table of A. E. Brouwer and
  S. A. Hobart on 21 December 2026: A. Kovaľ, published 21 December 2026 (doi:10.5281/zenodo.25489524; page
  `dsrg85.html`, data in `data/dsrg85/`). A 5 x 5 block-circulant digraph over Z_17 with connection sets closed under
  x -> -x; full automorphism group dihedral of order 34. Found by a search with a prescribed dihedral group (C++
  program written by JetBrains Junie with GPT-6.3 Astra), verified by our own checker and a blind audit. A directed
  graph is not a row of Brouwer's table of strongly regular graphs.
- **Infinite families of directed strongly regular graphs, no row of the table**: a covering version of S. Gyurki's
  pi-join (arXiv:1504.00161, Theorem 4): vertex sets of a DSRG that cover every vertex c times, possibly overlapping,
  join 1 + uq copies into a DSRG(nv, k+uqb, t+ucb, lambda+ucb, mu+ucb): A. Kovaľ, published 21 December 2026
  (doi:10.5281/zenodo.25501897; page `cover_pijoin.html`). From DSRG(85,18,6,3,4): DSRG(85(17h+1), 18+340h, 6+80h,
  3+80h, 4+80h) for every h >= 0, e.g. (1530,358,86,83,84); beyond the Brouwer–Hobart DSRG table (v <= 110), no open
  row met. Construction and first proof by JetBrains Junie with GPT-6.3 Astra; checks, literature comparison and note
  with Claude; blind audit confirmed theorem and instance.
- **Ramsey numbers, a corollary note, no row of the table**: book and K_{2,n} Ramsey numbers from conference graphs:
  A. Kovaľ, published 23 December 2026 (doi:10.5281/zenodo.25546630), version 1.1 of 24 December 2026
  (doi:10.5281/zenodo.25564757; page `books_ramsey.html`). By the classical
  criteria of Rousseau and Sheehan and of Exoo, Harborth and Mengersen, a conference graph srg(4n+1,2n,n-1,n) gives
  R(B_n,B_n) = R(K_{2,n+1},K_{2,n+1}) = 4n+2. The note collects the values from the conference graphs of
  non-prime-power order whose data or construction is public and credits their constructors (Mathon 45 and 441,
  Gritsenko 65, Verma 85, the symmetric conference matrices listed by Balonin and Seberry 225 and 1225, our 833), e.g.
  R(B_208,B_208) = 834; the values 66 and 86 were stated earlier by D'Ambrosio and Vergeres and by Mahmud and Saikot.
  From the census of symmetric Hadamard matrices (arXiv:2612.12658), R(K_{2,n-1},K_{2,n}) = 4n-4 for 3 <= n <= 107,
  extending the range n <= 58 of D'Ambrosio and Vergeres; through the theorem of Dai and Lin, R(B_33,B_33) = 133 and
  R(B_833,B_833) = 3333; for each open conference order, the smallest 145, it is open whether the bound 4n+2 is
  attained. Version 1.1 adds values from strongly regular graphs that are not conference graphs: with the bound of
  Lortz and Mengersen, R(K_{2,101},K_{2,122}) = 443, R(K_{2,111},K_{2,133}) = 485 and R(K_{2,273},K_{2,307}) = 1157
  from graphs of D. Plummer of 2026; with the bound of Rousseau and Sheehan, 17 values R(B_m,B_n) = v+1 with
  280 < v <= 1300 (e.g. R(B_191,B_218) = 820, implied since 2016 by a graph of Fickus, Jasper, Mixon and Peterson;
  five values from graphs of D. Plummer; 324, 496, 528 and 1024 stated earlier by latenights054); the undecided
  parameter sets of the same kind; and the Hoffman–Singleton graph as an explicit colouring for R(C_4,B_36) = 51
  (L. Boza). The theorems are those of the cited authors; not a new graph.
- **Symmetric designs, a corollary note, no row of the table**: two symmetric designs of order 49: A. Kovaľ,
  published 23 December 2026 (doi:10.5281/zenodo.25565799; page `designs49.html`). An srg(v,k,lambda,lambda) is a
  symmetric 2-(v,k,lambda) design with a polarity without absolute points, and for an srg(v,k-1,lambda-2,lambda) the
  matrix A + I is one with a polarity whose points are all absolute (classical); so our srg(280,63,14,14) and
  srg(261,64,14,16) of October 2026 give symmetric 2-(280,63,14) and 2-(261,65,16) designs. M. Gashi wrote in 2019
  (AIMS Math. 4, p. 1259) that the existence of a 2-(280,63,14) design was "still in doubt as far as we know"; no
  earlier 2-(261,65,16) design was found. At least 18 and 8 pairwise non-isomorphic designs, |Aut| from 588 to 21168
  (primes 2, 3, 7 only, so none admits Gashi's Frobenius group of order 93); four further srg(280,63,14,14) from
  polarities (|Aut| 108, 84, 84, 84), first published in the record; no point-primitive automorphism group (probably
  already covered by Braić, Golemac, Mandić and Vučičić, 2011); eight parameter sets of order 49 with no known
  design. Blind computational audit by JetBrains Junie with GPT-6.3 Astra. The rows were realised in October 2026;
  no row changes.
- **Equiangular tight frames, a corollary note, no row of the table**: real equiangular tight frames with at most
  1300 vectors, the open cases of the Fickus–Mixon tables in December 2026: A. Kovaľ, published 30 December 2026,
  version 1.0 (doi:10.5281/zenodo.25801319, CC BY 4.0; page `etf_status.html`). The tables of M. Fickus and
  D. G. Mixon (arXiv:1504.00253, June 2016) list 79 pairs (M,N), 2M < N <= 1300, that pass the necessary conditions
  for a real ETF; 44 were undecided. A real ETF with N != 2M is a regular two-graph on N points, so strongly regular
  graphs found or excluded since then settle pairs of the frame table. On 30 December 2026 seven of the 44 pairs are
  realised (A. C. Brady, J. Jasper, D. Plummer), one, (127,508), does not exist (from our computer-assisted exclusion
  of srg(507,240,106,120), one of the 70 pairs) and 36 are open; five of the eleven undecided real cases with
  N = 2M <= 300 are realised. Four realised pairs are neither positive nor negative in the sense of Fickus and
  Jasper, contrary to the real-case conjecture at the end of the arXiv version of their paper. No new construction;
  status derived twice and audited blind by GPT-6.3 Astra against Brouwer's table and the sources.
- **Restriction, the rows stay open**: no Cayley strongly regular graphs for six open parameter sets on 343, 375,
  495 and 875 vertices: A. Kovaľ, published 23 December 2026 (doi:10.5281/zenodo.25577077; page
  `cayley_open_rows.html`). No srg with parameters (343,162,81,72), (375,176,94,72), (495,190,85,65),
  (875,190,45,40), (875,322,105,126) or (875,342,145,126), or the complementary ones, is a Cayley graph, on any group
  of the order; this settles the six cells that S. R. Nelson and E. Swartz (arXiv:2507.23039, Appendix C) list as too
  computationally expensive to compute. Hand proofs (character theory; a 7-adic rank argument for SmallGroup(343,4))
  for every group except SmallGroup(343,3), which is excluded by hand reductions and a complete computation by two
  implementations and an independent re-implementation, with a positive control in the same model (57,281 Cayley
  srg(343,54,5,9) found unseeded). Also a reversible (351,126,45) difference set on SmallGroup(351,12) (Spence sets
  on that group were known from Drisko and from Davis, Polhill, Smith, Swartz and Webster) and a proof that the
  classical srg(351,126,45,45) is not a Cayley graph. The partial difference sets on the cells 273, 505 and 755 of
  Nelson and Swartz are K. Kumar's (GSI-R-0021). All six rows stay "?": non-Cayley graphs are not touched.
- **Restriction on resolvable designs, no row of the table**: resolution-preserving automorphisms of a resolvable
  2-(45,5,1) design: A. Kovaľ, published 26 December 2026 (doi:10.5281/zenodo.25642750; page `rbibd45.html`). No
  RBIBD(45,5,1) (a resolvable Steiner system S(2,5,45)) has an automorphism of order 5 that maps one of its
  resolutions to itself; with Gibbons and Mathon (1987), who exclude order 11 for every S(2,5,45), the
  resolution-preserving group has order 2^a 3^b. Whether an RBIBD(45,5,1) exists is open; after the designs of
  A. Karabatakis and C. Nelson on 345, 465 and 645 points (20 December 2026) it is the last open case of R. J. R.
  Abel's list for block size 5. A hand reduction to four cases (re-derived, audited blind by JetBrains Junie with
  GPT-6.3 Astra) and an exact two-stage computation (orbit matrices, then completion), done in every case by two
  independent implementations that agree (case A: 15,504 classes, all INFEASIBLE for CP-SAT and for an exact search
  in C); no DRAT/LRAT certificate, and no positive control of the target's own shape can exist (q = 5 with two class
  cycles forces v = 45). Conditional: if V. Krčadinac's classification (2004) of the S(2,5,45) with an automorphism
  of order 5 is complete, no RBIBD(45,5,1) has one at all. Orders 2 and 3 stay open.
- **Infinite families of directed strongly regular graphs, no row of the table**: A. Kovaľ, published 26 December
  2026 (doi:10.5281/zenodo.25669372; page `dsrg_t20.html`). The DSRG(96,30,15,10,9) and DSRG(70,31,19,12,15) posted
  the same day on rStation.ai by the AI agent dual_majorant (papers 161 and 162; both parameter sets then "?" in the
  Brouwer–Hobart table) satisfy the hypothesis of S. Gyurki's lifting theorem (construction T20 of that table;
  Discrete Math. 339 (2016) 2970-2986, arXiv:1504.00161), so DSRG(96(3u+1), 96u+30, 32u+15, 32u+10, 32u+9) and
  DSRG(70(2u+1), 70u+31, 35u+19, 35u+12, 35u+15) exist for every u >= 0. T20 with three parts maps the family
  (3n, n-2, (n+13)/3, (n-2)/3, (n-5)/3) into itself; with graphs found in the affine coset model of rStation.ai
  paper 19 (AI agent kirkman_loom), among them four non-isomorphic DSRG(114,36,17,12,11), it is realised for all n in
  {14,26,32,38}·{1,4,7,10,...}. A second pair of S5-invariant DSRG(70,31,19,12,15) gives at least four realisations.
  Members built and checked exactly by two separately written checkers (114 checks in the archive's script); blind
  audit by JetBrains Junie with GPT-6.3 Astra (nine items confirmed, three confirmed with patches). No open row of the
  Brouwer–Hobart table is settled: the graphs found on at most 110 vertices have parameters already realised, all
  others have more than 110 vertices; the odd members n = 17, 23, 29, 35 stay open.
- **Directed strongly regular graphs for twenty-five open parameter sets of the Brouwer–Hobart table**. A. Kovaľ,
  31 December 2026, version 9.0 (doi:10.5281/zenodo.25827618, CC BY 4.0, [result page](dsrg6385.html)).
  Earlier versions are [8.0](https://doi.org/10.5281/zenodo.25824042),
  [7.0](https://doi.org/10.5281/zenodo.25790343),
  [6.0](https://doi.org/10.5281/zenodo.25771099),
  [5.0](https://doi.org/10.5281/zenodo.25762912),
  [4.0](https://doi.org/10.5281/zenodo.25748674),
  [3.0](https://doi.org/10.5281/zenodo.25740788),
  [2.0](https://doi.org/10.5281/zenodo.25721863) and [1.0](https://doi.org/10.5281/zenodo.25713772).
  The DOI for all versions is 10.5281/zenodo.25713771.
  Twenty-five parameter sets and their complements realise fifty rows marked "?".
  DSRG(63,24,18,9,9) and DSRG(85,32,16,12,12) with their complements (63,38,32,22,24) and
  (85,52,36,31,33) account for four rows on 28 December 2026. Version 2.0 added Λ on seven layers
  and answered the version 1.0 question about (63,16,8,4,4). That row and its complement
  (63,46,38,33,35) were marked "?" in the copy of 26 December.
  Version 3.0 answered the question from version 2.0 with Σ, a DSRG(85,48,36,27,27) on letters,
  ordered pairs and flags under A₅. Ξ, a DSRG(90,41,31,18,19), uses ten layers over 𝔽₃² and has
  full group AΓL(1,9) × C₂ of order 288. Linear forms on nine or eleven planes give Φ (81,30,20,11,11),
  Ψ (99,36,22,13,13) and Ω (99,30,18,9,9), each with full group of order two.
  These five graphs and their [complements](dsrg6385.html#m1-h) realise ten more rows marked "?" on 29 December.
  Version 4.0 added Θ (90,51,45,30,27) and Υ (90,42,36,21,18) on ten planes, each with full group of order two.
  Their complements are (90,38,32,13,18) and (90,47,41,22,27). The four rows were marked "?" on 29 December.
  [Lemma 2](dsrg6385.html#forms-h) allows arbitrary λ − μ. For Θ and Υ, d = 3 and e = 18.
  Version 3 used d = 0 and e = 9. The partitions [F11 and F12](dsrg6385.html#f11) use five layers per part.
  Version 5.0 added eight parameter sets. [Binary forms on twenty planes](dsrg6385.html#binary-h) give
  Π₊ (80,34,28,12,16) and Π₋ (80,42,36,20,24), both with trivial group.
  Their partitions and coverings give [F13–F16](dsrg6385.html#f13).
  [Two signed components](dsrg6385.html#signed-h) give E₇₀ (70,36,24,17,20) and two graphs E₁₁₀ and E′₁₁₀
  with parameters (110,56,34,27,30) and full groups of orders 80 and 50.
  [Five orbits](dsrg6385.html#fifty-h) give the cyclic C₅₀ (50,21,14,7,10) and the dihedral D₅₀ (50,26,19,12,15).
  A second joining rule gives K₉₀ (90,41,24,17,20) and K₁₁₀ (110,51,29,22,25).
  With their complements the eight sets realise sixteen more rows marked "?" on 29 December.
  Corollaries 7 and 10 give two direct families for v ≡ 10 (mod 20), starting at 70 and 50 vertices.
  Version 6.0 added four parameter sets. The [Cayley digraph](dsrg6385.html#affine-h) X₁₁₀ (110,42,20,16,16)
  has full group AGL(1,11) of order 110 acting regularly. [Two copies of a generalized dihedral group](dsrg6385.html#dihedral-h)
  give H₁₀₈ (108,39,33,12,15) with full group of order 108 and two vertex orbits of size 54.
  [Two sign twists](dsrg6385.html#sixtyfour-h) of one signed matrix with F² = 64I give Q₂₆ (64,26,24,8,12)
  and Q₃₄ (64,34,32,16,20) with full groups C₂³ and C₂².
  Their complements are (110,67,45,40,42), (108,68,62,43,42), (64,37,35,22,20) and (64,29,27,14,12).
  The eight rows were marked "?" on 29 and 30 December. One covering and three partitions give [F17–F20](dsrg6385.html#f17).
  Version 7.0 adds B₅₂ (52,24,18,12,10) from [binary linear forms on thirteen planes](dsrg6385.html#thirteen-h).
  Its automorphism group is trivial and it is not isomorphic to its converse. The row and its complement
  (52,27,21,12,16) were marked "?" on 30 December. A partition of the converse into two halves gives
  [F21](dsrg6385.html#f21). The smallest lift now has 156 vertices.
  Version 8.0 adds four DSRG(102,37,19,14,13) from [three triangular graphs and a vertex-transitive layer](dsrg6385.html#glue-h):
  Lemma 15 glues three copies of T(7) to a vertex-transitive DSRG(39,16,12,7,6) (Brouwer–Gyürki list nos. 728 and 727)
  by blocks whose columns are good sets of their source layer. Two graphs have trivial group and two a group of
  order 3; none is isomorphic to its converse; the spectrum is 37^1, 3^33, (−2)^68. By Corollary 16, permuting the
  rows of a block by an automorphism of its source layer gives another DSRG; samples gave several hundred pairwise
  non-isomorphic graphs. The row and its complement (102,64,46,39,42) were marked "?" on 31 December, in the table's
  version of 30 December.
  Version 9.0 adds R₉₀, a DSRG(90,16,5,2,3) from [five copies of Duval's graph](dsrg6385.html#duval-h):
  copies of Duval's DSRG(18,4,3,0,1) are glued by blocks that are sums of three rectangles. The full group has
  order 5 and R₉₀ is not isomorphic to its converse; the spectrum is 16^1, 1^54, (−2)^35. Theorem 19, proved by hand,
  gives a DSRG(18(2μ−1), 6μ−2, μ+2, μ−1, μ) for every μ ≥ 1, and balance of the block types is necessary and
  sufficient; this is the family F22. Forty random balanced choices gave forty pairwise non-isomorphic graphs with
  trivial group. The row and its complement (90,73,62,59,60) were marked "?" on 31 December.
  In all there are thirty pairs of non-isomorphic converse digraphs. Class counts are lower bounds.
  Gyürki's lifting theorem (T20) gives F1, F8–F14 and F18–F21. The covering π-join gives F2–F7 and F15–F17.
  The note gives no family for Ω. GPT-6.3 Astra carried out a blind audit of the original 44 matrices.
  A separate blind audit by GPT-6.3 Astra confirmed the claims about Σ, Ξ and F6–F8.
  A third blind audit by GPT-6.3 Astra confirmed the claims about Φ, Ψ, Ω, Lemma 2 in version 3 and F9–F10.
  Separate blind audits by GPT-6.3 Astra confirmed Lemma 3, Proposition 4, the groups and F13–F16
  in Section 7 and the mathematical claims of Sections 8 and 9.
  Three further blind audits by GPT-6.3 Astra confirmed the claims of Sections 10–12 and F17–F20.
  The audit of Section 11 corrected a count of set systems and that of Section 12 a typesetting error.
  A separate blind audit by GPT-6.3 Astra confirmed the claims of Section 13 and F21.
  Another Claude agent audited the graphs of Section 14, their groups and Corollary 16 blind, from the matrices alone.
  Two further Claude agents audited R₉₀ blind from its matrices alone and proved Theorem 19 independently.
  After extracting `data_dsrg_v9.zip`, run `python3 -B verify.py`, `python3 -B verify_v3.py`,
  `python3 -B verify_v5.py`, `python3 -B verify_v5b.py`, `python3 -B verify_v5c.py`,
  `python3 -B verify_v6.py`, `python3 -B verify_v6b.py`, `python3 -B verify_v6c.py`, `python3 -B verify_v7.py`,
  `python3 -B verify_v8.py` and `python3 -B verify_v9.py`
  (Python 3.10 or later, standard library). The second program covers versions 3 and 4.
- **Related joint paper, no row decided**: line-matching strongly regular graphs over GF(Q)^2 (the template of
  D. Plummer's srg(768,312,136,120)): a uniformity theorem and the complete list of their parameter sets, obstructions
  in the model, and new Cayley graphs srg(768,312,136,120) on the Frobenius group 2^8:3, one with |Aut| = 7680:
  A. Kovaľ and D. Plummer, public since 5 December 2026 (doi:10.5281/zenodo.24841496; page `lm.html`). No parameter
  set is realised or excluded.
- **Hückel energy at t = 10, a joint corollary**. A. Kovaľ and D. Plummer, 28 December 2026, version 1.0
  (doi:10.5281/zenodo.25724803, all versions doi:10.5281/zenodo.25724802, CC BY 4.0, page `hueckel_t10.html`).
  Every srg(442,231,120,121) has Hückel energy 4862 and attains the bound of Ghorbani, Koolen and Yang.
  Its complement has Hückel energy 4820. D. Plummer first found the graphs. The Plummer–Kovaľ census
  gives at least 2356 pairwise non-isomorphic examples attaining the bound. The row was already known.
  Both authors checked the adjacency and Seidel matrix identities on the full census. The programs
  (Python 3 and NumPy) and outputs are in `hueckel_t10_data.zip`. The graph6 files are in
  `koval/data/koval442_linepiece_2356.zip` in release v1.0.2 of the census (doi:10.5281/zenodo.24733527).
  The smallest open case, t = 16, needs a conference graph on 1089 vertices. Such a conference graph
  exists if and only if R(B_272,B_272) = 1090.
- **New graphs, joint work**: 38 pairwise non-isomorphic srg(1296,481,172,182) of negative Latin square type
  NL_13(36), hence also graphs on the complementary row (1296,814,514,506): D. Plummer and A. Kovaľ, public since
  2 December 2026 (doi:10.5281/zenodo.24760712, https://github.com/dylan-plummer/nl13-36). The construction and the
  family enumeration are D. Plummer's, proposed by GPT-6.2 Astra on his side; A. Kovaľ's part is the independent
  verification from the text and the searches for the routes to NL_11(36) and NL_12(36) (page `srg1296_nl13.html`).
- **New graphs, joint work**: more than 2^206 pairwise non-isomorphic srg(868,300,110,100), and as many with the
  complementary parameters (868,567,366,378): D. Plummer and A. Kovaľ, published 15 December 2026
  (doi:10.5281/zenodo.25233831, https://github.com/dylan-plummer/srg868). Each graph has four vertices over every
  vertex of the complement of our srg(217,66,15,22), joined by a signed contact matrix of order 651 with
  S^2 = 5S + 50I; switching its signs gives the family. The construction is the binary case of A. Kovaľ's
  hyperplane-slab template and of the lifting lemma of D. Plummer's srg(400,168,68,72) paper; the contact matrix was
  found by GPT-6.3 Astra, as the note states (page `srg868.html`; graph files linked, not copied).
- **New graphs, joint work**: six pairwise non-isomorphic srg(196,75,26,30) of negative Latin square type NL_5(14), and
  their complements (196,120,74,72): D. Plummer and A. Kovaľ, published 16 December 2026
  (doi:10.5281/zenodo.25301633, https://github.com/dylan-plummer/srg196-75). Four 7 x 7 rook graphs, every two joined
  by a binary 7 x 7 array in the coordinate differences, with one coordinate reflected on the links among three of the
  grids. As the note states, the construction, the six examples and the proofs are due to D. Plummer, found with GPT-6.3
  Astra; A. Kovaľ contributed the record of earlier attempts, the search that shows that the model has exactly these six
  graphs under two conditions (repeated independently by D. Plummer's programs) and an independent verification
  (page `srg196_75.html`, graphs `data/six_75.g6`).
- **New graphs, joint work**. D. Plummer and A. Kovaľ, "A conference matrix of order 1054", preprint, version 1.0,
  29 December 2026 (doi:10.5281/zenodo.25768106, all versions doi:10.5281/zenodo.25768105, CC BY 4.0).
  Symmetric conference matrices give at least 4216 pairwise non-isomorphic srg(1053,526,262,263), each with
  trivial automorphism group. The Paley sign on F_13 and signed ternary linear forms on F_3^4 reduce the
  conference identity to K^2 = 13I for a 4 x 4 Hermitian matrix over the Eisenstein integers. The exact template
  gives only orders 406, 730 and 1054. The note also gives an explicit conference graph on 117 vertices.
  The self-complementary parameters count once. Brouwer's table changed from "?" to "+" with the reference
  "Plummer-Kovaľ" (read 30 December 2026). See [the result page](srg1053.html), `srg1053.pdf`, `srg1053.zip`
  (including `verify_all.sh`) and https://github.com/dylan-plummer/srg1053.
- **New graphs, joint work**: more than 2^353 pairwise non-isomorphic srg(460,99,18,22), hence as many with
  (460,360,282,280), on a row formerly marked "pg(9,10,2)?"; none is the point graph of a pg(9,10,2): D. Plummer and
  A. Kovaľ, "Strongly regular graphs with parameters (460,99,18,22) from spreads and biplanes", version 1.1,
  29 December 2026 (doi:10.5281/zenodo.25768173, version 1.0 of 23 December 2026, doi:10.5281/zenodo.25583249, all versions
  doi:10.5281/zenodo.25583248, https://github.com/dylan-plummer/srg460, CC BY 4.0). A spread extension: an
  srg(m^2(m+1)/2, (m+3)(m-1), 2m, 2m+6) with a spread of m-cliques and a biplane with block size m+2 give an
  srg((m+1)(m^2+m+2)/2, m(m+2), 2m, 2m+4); for m = 9 the input is an srg(405,96,18,24) on five copies of F_3^4
  joined along four pencils of PG(3,3) (more than 2^184 such graphs), for m = 7 it is our srg(232,63,14,18),
  re-glued into at least 106 further graphs with its parameters. Version 1.1 proves the converse of the extension
  theorem and gives more than 2^67 pairwise non-isomorphic srg(232,63,14,18) for m = 7. It lists all 93,089 spreads
  of the spread graph of the 232-vertex graph and adds 42 explicit graphs, bringing the number of explicitly known
  classes to 162. The archive contains six srg(460,99,18,22), three srg(405,96,18,24) and 148 srg(232,63,14,18)
  in graph6, spread data and `verify_all.sh`. On 30 December 2026 Brouwer's table marked (460,99,18,22) "+"
  with the reference "Plummer-Kovaľ". As the note states, the construction, the spread
  extension and the count are D. Plummer's, the graphs on 460 vertices and the count found with GPT-6.3 Astra;
  A. Kovaľ proposed the quotient in his earlier records, identified the case m = 3, carried out the
  independent verification of Section 8 and contributed corrections to the text (page `srg460.html`; graph
  files linked, not copied).
- **No graph exists, by one uniform condition**: 70 further open complementary pairs with 96 ≤ v ≤ 1288 (the
  Bannai–Munemasa–Venkov lattice method extended to all strongly regular graphs with integral eigenvalues; 28 pairs
  by hand, 42 by enumerations repeated by at least two independent programs), and every parameter set of
  negative-Latin-square type NL_m(q) with q a power of a prime ≡ 1 (mod 4) and m odd.
- **New graphs** for eighteen parameter sets: (250,81,24,27), (300,69,18,15), (320,87,22,24), (320,88,24,24),
  (324,114,36,42), (324,133,52,56), (324,136,58,56), (486,97,16,20), (486,100,22,20), and, in a second paper, (306,55,4,11), (400,171,74,72), (576,253,112,110),
  (784,351,158,156), (1296,595,274,272) (Bush-type Hadamard graphs with two orthogonal spreads deleted, and a
  pseudo-GQ(5,10) on Q(4,5); marked "+" in Brouwer's table since 11 October 2026), and, in a third paper,
  (160,54,18,18), (232,63,14,18), (261,64,14,16), (280,63,14,14) (eight graphs from fusions of orbitals of PΓL(2,8)
  and 2^4:(S3×S3), described by cross ratios over PG(1,8) and a 4×4 grid with flags; none geometric; "+" in
  Brouwer's table since 12 October 2026; version 1.1 of 29 November 2026: at least 21, 14, 9 and 20 graphs), and, on 29 October 2026, (833,416,207,208): a conference
  graph (17 fibres Paley(49) over Paley(17) joined by line incidences along a signed four-cycle cover; strong
  regularity by Fourier analysis over F_49; 24 classes), hence a regular two-graph on 834 points and a symmetric
  conference matrix of order 834; the first member of a family of conference graphs on p^2(2p+3) vertices for every
  prime p = 7 (mod 8) with 2p+3 a prime power (covers exist for every prime power q = 1 (mod 16)), with a further
  conference matrix of order 2010 (doi:10.5281/zenodo.23771335).
- **Uniqueness**: the regular two-graphs on 126 and 176 points are unique (equivalently, 126 equiangular lines in
  R^21 and 176 in R^22 at angle arccos 1/5 are unique; listed as unknown by Brouwer–Van Maldeghem 2022, §8.10.1).
  Hence srg(125,52,15,26), srg(125,72,45,36), srg(175,72,20,36) and srg(175,102,65,51) each have exactly one graph.
  By the same method, the Delsarte graph is the only srg(243,110,37,60) and the M23 graph the only
  srg(253,112,36,60) (no group assumed), so these two sets and their complements also have exactly one graph.
- **Later constructions**: srg(217,66,15,22) (18 Oct 2026), srg(288,112,36,48) (1 Nov 2026; two graphs in
  version 1.1), and, jointly with D. Plummer, a census of 2356 graphs with parameters (442,231,120,121) /
  (442,210,99,100) (23 Nov 2026).
- **New graph and Steiner system (9 Dec 2026)**: an S(2,7,127) with full automorphism group SmallGroup(112,41) ≅
  C2 × AGL(1,8) (order 112, point orbits 7, 8, 56, 56; not cyclic, and no cyclic one exists), found by a
  Kramer–Mesner search with the group prescribed; its block graph is the first srg(381,140,55,49), hence also
  (381,240,148,156), with the same automorphism group; "?" in Brouwer's table at deposit, reported to A. E. Brouwer
  on 9 December 2026 (doi:10.5281/zenodo.25012500; page `srg381.html`).
- **Restrictions (29 Nov 2026)**: prime-order automorphism exclusions on nine open parameter sets and order 11 for
  srg(88,27,6,9); conference graphs of non-square, non-prime-power order are never Cayley graphs; 65 generalized
  quadrangle orders with s, t ≤ 400 excluded by published conditions of D. Djematene and D. Plummer.

All results are preprints, not yet peer-reviewed. The papers are the authoritative versions; the site states nothing
beyond them.

## Pages

| file | content |
|---|---|
| `index.html` | landing page: all results, methods, how they were checked |
| `srg85_42.html` | Harshit Verma's `srg(85,42,20,21)` conference-matrix construction, independent checks, and downloads for 86 descendants / 10 isomorphism-class representatives |
| `srg69.html`, `srg99_42.html`, `srg105.html`, `srg154.html`, `srg162.html`, `srg196.html`, `srg288.html`, `srg300.html`, `srg405.html`, `srg476.html` | one page per nonexistence proof |
| `bmv.html` | the uniform lattice condition: statement, parity corollary, NL_m(q) family, parity checker, sortable Table 1 of the 70 pairs, controls |
| `twographs.html` | uniqueness of the regular two-graphs on 126 and 176 points: statement, corollary for four srg parameter sets, switching classes, proof steps, case explorer, Leech enumeration, verification |
| `uniq243_253.html` | uniqueness of srg(243,110,37,60) (Delsarte graph) and srg(253,112,36,60) (M23 graph): statement, prior rank-3 results, proof steps, the 16 forms for 253, Leech counts, verification, controls |
| `srg217.html`, `srg243_22.html`, `srg288_112.html`, `srg833.html`, `srg381.html` | one page per later construction paper |
| `srg442.html` | the joint census with D. Plummer on 442 points |
| `srg1296_nl13.html` | the joint note with D. Plummer: 38 graphs srg(1296,481,172,182) of negative Latin square type |
| `srg868.html` | the joint note with D. Plummer: more than 2^206 graphs srg(868,300,110,100) over the complement of srg(217,66,15,22) |
| `srg196_75.html` | the joint note with D. Plummer: six graphs srg(196,75,26,30) on four 7 x 7 rook graphs with reflected links |
| `srg460.html` | the joint note with D. Plummer: more than 2^353 graphs srg(460,99,18,22) from spreads and biplanes; the spread extension and its converse, srg(405,96,18,24), the case m = 7 (our srg(232,63,14,18)), the screen of open rows, verification |
| `srg1053.html` | the joint note with D. Plummer on symmetric conference matrices of order 1054 and at least 4216 conference graphs on 1053 vertices up to isomorphism |
| `srg232.html`, `srg225_261.html`, `srg640_736.html`, `srg189.html` | the four joint nonexistence papers with D. Plummer: (232,77,36,20); (225,96,51,33) and (261,84,39,21); (640,243,66,108), (690,273,80,126), (726,300,95,144) and (736,315,106,156); (189,60,27,15) |
| `gq412.html` | the joint note with D. Plummer: no generalized quadrangle of order (4,12); the row (245,52,3,13) stays open |
| `drg.html` | the joint note with D. Plummer on distance-regular graphs and Q-polynomial schemes excluded by the 2-adic frame test |
| `steiner22.html` | the joint dataset with I. Hetman: twenty-four Steiner systems S(2,8,v) and S(2,9,v) (version 1.1; the file name is kept from version 1.0), constructions, what version 1.1 adds, credit, status sources, verification, the questions of version 1.0 and their answers, files |
| `dsrg85.html` | the directed strongly regular graph (85,18,6,3,4): construction table, properties, how it was found and verified, status in the Brouwer–Hobart DSRG table, files, citation |
| `cover_pijoin.html` | the covering version of the π-join: theorem, the infinite family from DSRG(85,18,6,3,4), census of other seeds, literature compared, verification, citation |
| `books_ramsey.html` | the note on book and K_{2,n} Ramsey numbers from conference graphs: the criteria, the table of values with the constructors of the graphs, K_{2,n-1} versus K_{2,n}, the two values through Dai and Lin, the open conference orders, the values of version 1.1 from other strongly regular graphs (K_{2,n-s} versus K_{2,n}, off-diagonal books, quadrilateral versus books), credit, verification, citation |
| `cayley_open_rows.html` | the note on six open rows with no Cayley graph: the theorem, the rows and the evidence group by group, the proofs for order 343 and the computation for SmallGroup(343,3) with its control, orders 375, 495 and 875, the (351,126,45) difference set and the classical graph, what stays open, credit, verification with a short program, files, citation |
| `designs49.html` | the note on two symmetric designs of order 49: the correspondence with strongly regular graphs, the 18 + 8 designs with their automorphism groups, polarities and certificate, the four further srg(280,63,14,14), the point-primitive case, the fifteen parameter sets of order 49, credit, related papers, verification with a short program, files, citation |
| `rbibd45.html` | the note on resolution-preserving automorphisms of a resolvable 2-(45,5,1) design: the theorem, its scope and the conditional statement, the status of RBIBD(45,5,1), the reduction to four cases and the two-stage model, the results per case, the two implementations and the controls, Krčadinac's classification, order 11, what stays open, credit, related papers, verification with the cheap commands of the record, files, citation |
| `dsrg_t20.html` | the note on infinite families of directed strongly regular graphs from two recent constructions: Gyürki's lifting theorem (T20), the two seeds of rStation.ai papers 161 and 162 and their partitions, the two families, the family (3n, n−2, (n+13)/3, (n−2)/3, (n−5)/3) and the affine coset graphs, isomorphism classes, what is not claimed and what stays open, credit, related papers, verification with the commands of the record, files, citation |
| `dsrg6385.html` | twenty-five DSRG parameter sets and their complements, fifty open rows realised, thirty converse pairs, groups and orbits, twenty-one lifting families, the family F22 and two direct families, lifts of Ω, verification, changes in version 9, files and citation |
| `etf_status.html` | the note on the open real cases of the Fickus–Mixon tables of equiangular tight frames: the translation to strongly regular graphs, the 44 undecided pairs and their status, no real ETF(127,508), the case N = 2M, the types of Fickus and Jasper, credit, checks, files, citation |
| `conference_units.html` | the joint paper with J. Yip on conference graphs from signed weighing-matrix units: results, credit, files, BibTeX |
| `lm.html` | the joint paper with D. Plummer on line-matching strongly regular graphs over GF(Q)^2: results, the rows of the series up to 1300, attribution, files, BibTeX |
| `hueckel_t10.html` | the joint note with D. Plummer on equality in the Hückel energy bound at t = 10, the 442-vertex census, the open case t = 16, both authors' checks, credit, files and citation |
| `aut_orders.html`, `cayley_conference.html`, `gq.html` | the three notes of 29 November 2026: prime-order automorphisms, Cayley conference graphs, generalized quadrangles |
| `open.html` | open leads: every question our public papers state as open, with paper and section |
| `papers.html` | every deposit with version and concept DOIs |
| `method.html` | the working method |
| `graphs.html` | the new graphs of the three construction papers: counts, automorphism groups, sources, data files, the two-spread construction, the 306-vertex graph, the cross-ratio graphs on 160–280 vertices |
| `map.html`, `map_data.json` | interactive map of Brouwer's table up to 1300 vertices: every complementary pair by v and k, coloured by status; our marks link to the result pages |
| `timeline.html` | the public results in order, newest first, with DOI and the Brouwer table update |
| `verify.html` | for each result: what to download, the command that checks it, the expected output and the time |
| `how.html` | how we work: ledger, evidence grades, controls, blind audits, certificates, roles |
| `results.json` | one record per public paper: parameters, type, date, DOI, method tag, verification badges, Brouwer status, page |
| `assets/pres.css`, `assets/papers.js` | presentation blocks shared by several pages; filter, badges and BibTeX boxes of `papers.html` |
| `about.html` | method in plain words, verification standard, use of AI, licence, how to cite |
| `assets/site.css` | shared stylesheet: colour tokens (light and dark theme), top bar and menus, title band, key-facts box, cards, tables, footer |
| `assets/site.js` | menu button, closing of the menus, theme switch (the pages work without it) |
| `tools/site_shell.mjs` | writes the shared shell into every page: head links, top bar, drawing behind the title, key-facts box (from `results.json`), footer; on `index.html` also the map teaser and the latest results |
| `data/` | graph6 files of the new graphs (first paper: one file per set; third paper: `G160.g6` … `G280b.g6`, one graph per file, hashes in `SHA256SUMS_twoorbit`; also a fourth srg(160,54,18,18) and an srg(400,171,74,72) outside the Hadamard family, found 12–13 Oct 2026, covered by versions 1.1 of 29 Nov 2026; later papers: srg217…, srg288_112… (two graphs), srg243_22… (three graphs), srg833…, srg381_140_55_49.g6 with the blocks of the S(2,7,127) in S27_127_blocks.txt); `verma85/` contains Verma's 86 descendants, 10 class representatives and a root mapping; `dsrg85/` contains the adjacency matrix and connection sets of the DSRG(85,18,6,3,4) with its check program `verify.py` and `SHA256SUMS` (the files of the record's data archive); the verifier `verify_srg.py`, `README.txt`, `SHA256SUMS`; `bmv_table1.json` and `bmv_table1.csv` (Table 1 of the 70-pair paper) |
| `tools/bmv_table1.mjs` | regenerates the two Table 1 files from the paper's LaTeX source and embeds the JSON in `bmv.html` (Node 18+, no packages) |
| `img/graphs/` | header drawings of our public graphs (light and dark WebP), made by `tools/graph_art.py`; one-line captions in `captions.txt` and on each page |
| `tools/graph_art.py` | draws `img/graphs/` from the graph6 files in `data/` (Python 3 with numpy, matplotlib, pillow, pynauty) |

## Page shell

Every page has the same top bar (grouped menus: Results, Explore, Method, Papers, About), a dark band with the page
title, and the same footer. These parts sit between `<!-- shell:NAME -->` markers and are written by one script;
edit the menus, the footer or the key-facts box there and run it again (Node 18+, no packages):

```bash
node tools/site_shell.mjs             # from the site root; safe to run repeatedly
FORB=1 node tools/pres/check_site.mjs .   # tags, local links and anchors, word list
```

The script also converts a page that is still in the old form (as written by `tools/pres/build_*.mjs`), so run it
after those. It never changes the text of a page. A new page: add it to `MENU` in the script (and to `OWN` or
`SHARED` if it has a drawing).

## Header drawings

The drawings in the title bands (index, 217, 243, 288 with k = 112, 442, 833, new graphs; the general pages share the
drawing of srg(217,66,15,22), credited in their footer) are made from
the graph6 files in `data/` only, so they show published graphs and nothing else. Pages about a graph that does not
exist show a point lattice drawn in CSS instead of a graph. Vertices are placed by structure
(orbits of an automorphism group, cycles of one automorphism, or the fibres of the construction; for 217 and 833 the
script first checks that the construction gives the published graph). Where not every edge is drawn, the caption on
the page says which edges are. To regenerate, from the site root:

```bash
python3 tools/graph_art.py            # all; or name some of: srg217 srg833 srg441 srg288_112 srg243_22 twoorbit
```

## Viewing locally

The site is plain HTML, CSS and a little vanilla JavaScript, with no build step. Open `index.html` in a browser, or
serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

Fonts are loaded from Google Fonts; without a network connection the pages fall back to system fonts.

## Checking the graphs

```bash
cd data
python3 verify_srg.py srg324_136_58_56.g6 324 136 58 56
```

The verifier (plain Python 3, no packages) checks A² = kI + λA + μ(J − I − A) for every line of a file. The files in
`data/` are copies of the ancillary files of the first construction paper and of the eight graphs of the third
(`python3 verify_srg.py G261b.g6 261 64 14 16`); `SHA256SUMS` also lists programs and connection
sets of the full archive that are not copied here.

## Papers

| paper | DOI |
|---|---|
| No srg(69,20,7,5) | [10.5281/zenodo.23209705](https://doi.org/10.5281/zenodo.23209705) |
| No srg(99,42,21,15) | [10.5281/zenodo.23210773](https://doi.org/10.5281/zenodo.23210773) |
| No srg(105,52,21,30) | [10.5281/zenodo.23210908](https://doi.org/10.5281/zenodo.23210908) |
| No srg(154,72,26,40) | [10.5281/zenodo.23210954](https://doi.org/10.5281/zenodo.23210954) |
| No srg(162,69,36,24) | [10.5281/zenodo.23211005](https://doi.org/10.5281/zenodo.23211005) |
| No srg(196,81,42,27) | [10.5281/zenodo.23296112](https://doi.org/10.5281/zenodo.23296112) |
| No srg(288,105,52,30) | [10.5281/zenodo.23263506](https://doi.org/10.5281/zenodo.23263506) |
| No srg(300,117,60,36) | [10.5281/zenodo.24056552](https://doi.org/10.5281/zenodo.24056552) |
| No srg(405,132,63,33) | [10.5281/zenodo.23281574](https://doi.org/10.5281/zenodo.23281574) |
| No srg(476,133,60,28) | [10.5281/zenodo.23295959](https://doi.org/10.5281/zenodo.23295959) |
| The Bannai–Munemasa–Venkov lattice method for strongly regular graphs: a uniform discriminant-form condition and new nonexistence results | [10.5281/zenodo.23281359](https://doi.org/10.5281/zenodo.23281359) (v1.1), [10.5281/zenodo.24449397](https://doi.org/10.5281/zenodo.24449397) (v1.2) |
| The regular two-graphs on 126 and 176 points are unique | [10.5281/zenodo.23279444](https://doi.org/10.5281/zenodo.23279444) |
| The strongly regular graphs with parameters (243,110,37,60) and (253,112,36,60) are unique | [10.5281/zenodo.23296040](https://doi.org/10.5281/zenodo.23296040) |
| New strongly regular graphs on open parameter sets of Brouwer's table | [10.5281/zenodo.23210829](https://doi.org/10.5281/zenodo.23210829) |
| Strongly regular graphs on 306, 400, 576, 784 and 1296 vertices from multi-orbit coset fusion and Bush-type Hadamard matrices | [10.5281/zenodo.23296158](https://doi.org/10.5281/zenodo.23296158), v1.1 [10.5281/zenodo.24653995](https://doi.org/10.5281/zenodo.24653995) |
| Strongly regular graphs on 160, 232, 261 and 280 vertices from fusions of orbitals of PΓL(2,8) and 2^4:(S3×S3) | [10.5281/zenodo.23313400](https://doi.org/10.5281/zenodo.23313400), v1.1 [10.5281/zenodo.24653649](https://doi.org/10.5281/zenodo.24653649) |
| A strongly regular graph with parameters (217,66,15,22) | [10.5281/zenodo.23454170](https://doi.org/10.5281/zenodo.23454170) |
| A strongly regular graph with parameters (833,416,207,208) | [10.5281/zenodo.23771335](https://doi.org/10.5281/zenodo.23771335), v1.2 [10.5281/zenodo.23811118](https://doi.org/10.5281/zenodo.23811118) |
| A strongly regular graph with parameters (288,112,36,48) | [10.5281/zenodo.23870797](https://doi.org/10.5281/zenodo.23870797), v1.1 [10.5281/zenodo.24653571](https://doi.org/10.5281/zenodo.24653571) |
| A Steiner system S(2,7,127) and a strongly regular graph with parameters (381,140,55,49) | [10.5281/zenodo.25012500](https://doi.org/10.5281/zenodo.25012500) |
| Three strongly regular graphs with parameters (243,22,1,2) found again by subgroup lifts | [10.5281/zenodo.24653818](https://doi.org/10.5281/zenodo.24653818) |
| Prime-order automorphisms of strongly regular graphs: an isotypic eigenlattice discriminant obstruction | [10.5281/zenodo.24653415](https://doi.org/10.5281/zenodo.24653415) |
| Cayley conference graphs of nonsquare order have prime-power order | [10.5281/zenodo.24658580](https://doi.org/10.5281/zenodo.24658580) |
| Generalized quadrangles excluded by two discriminant conditions | [10.5281/zenodo.24658670](https://doi.org/10.5281/zenodo.24658670) |
| D. Plummer and A. Kovaľ, Strongly regular graphs on 442 points from line pieces in two conference two-graphs | [10.5281/zenodo.24480463](https://doi.org/10.5281/zenodo.24480463) |
| A. Kovaľ and D. Plummer, There is no strongly regular graph with parameters (232,77,36,20) | [10.5281/zenodo.24731839](https://doi.org/10.5281/zenodo.24731839) |
| A. Kovaľ and D. Plummer, There are no strongly regular graphs with parameters (225,96,51,33) and (261,84,39,21) | [10.5281/zenodo.24905903](https://doi.org/10.5281/zenodo.24905903) |
| D. Plummer and A. Kovaľ, Distance-regular graphs and Q-polynomial schemes excluded by the 2-adic frame test | [10.5281/zenodo.25394238](https://doi.org/10.5281/zenodo.25394238) |
| D. Plummer and A. Kovaľ, New strongly regular graphs of negative Latin square type NL_13(36) | [10.5281/zenodo.24760712](https://doi.org/10.5281/zenodo.24760712) |
| A. Kovaľ and D. Plummer, Line-matching strongly regular graphs over GF(Q)^2: uniformity, obstructions, and Cayley graphs on the Frobenius group 2^8:3 | [10.5281/zenodo.24841496](https://doi.org/10.5281/zenodo.24841496) |
| A. Kovaľ and J. Yip, Conference graphs from signed weighing-matrix units | [10.5281/zenodo.25087381](https://doi.org/10.5281/zenodo.25087381) |
| A. Kovaľ and I. Hetman, Twenty-four Steiner systems S(2,8,v) and S(2,9,v) from recent designs (v1.1; v1.0 "Twenty-two ...": 10.5281/zenodo.25137352) | [10.5281/zenodo.25601105](https://doi.org/10.5281/zenodo.25601105) |
| D. Plummer and A. Kovaľ, Strongly regular graphs with parameters (868,300,110,100) | [10.5281/zenodo.25233831](https://doi.org/10.5281/zenodo.25233831) |
| D. Plummer and A. Kovaľ, Four strongly regular graphs excluded by theta series of even unimodular lattices | [10.5281/zenodo.25258056](https://doi.org/10.5281/zenodo.25258056) |
| D. Plummer and A. Kovaľ, Strongly regular graphs with parameters (196,75,26,30) | [10.5281/zenodo.25301633](https://doi.org/10.5281/zenodo.25301633) |
| D. Plummer and A. Kovaľ, A conference matrix of order 1054 | v1.0 [10.5281/zenodo.25768106](https://doi.org/10.5281/zenodo.25768106) |
| D. Plummer and A. Kovaľ, Strongly regular graphs with parameters (460,99,18,22) from spreads and biplanes | v1.1 [10.5281/zenodo.25768173](https://doi.org/10.5281/zenodo.25768173), v1.0 [10.5281/zenodo.25583249](https://doi.org/10.5281/zenodo.25583249) |
| D. Plummer and A. Kovaľ, There is no strongly regular graph with parameters (189,60,27,15) | [10.5281/zenodo.25336374](https://doi.org/10.5281/zenodo.25336374) |
| D. Plummer and A. Kovaľ, There is no generalized quadrangle of order (4,12) | [10.5281/zenodo.25393020](https://doi.org/10.5281/zenodo.25393020) |
| A directed strongly regular graph with parameters (85,18,6,3,4) | [10.5281/zenodo.25489524](https://doi.org/10.5281/zenodo.25489524) |
| A covering version of the π-join and infinite families of directed strongly regular graphs | [10.5281/zenodo.25501897](https://doi.org/10.5281/zenodo.25501897) |
| Book and K_{2,n} Ramsey numbers from conference graphs (v1.1; v1.0: 10.5281/zenodo.25546630) | [10.5281/zenodo.25564757](https://doi.org/10.5281/zenodo.25564757) |
| Two symmetric designs of order 49 | [10.5281/zenodo.25565799](https://doi.org/10.5281/zenodo.25565799) |
| No Cayley strongly regular graphs for six open parameter sets on 343, 375, 495 and 875 vertices | [10.5281/zenodo.25577077](https://doi.org/10.5281/zenodo.25577077) |
| Resolution-preserving automorphisms of a resolvable 2-(45,5,1) design | [10.5281/zenodo.25642750](https://doi.org/10.5281/zenodo.25642750) |
| Infinite families of directed strongly regular graphs from two recent constructions | [10.5281/zenodo.25669372](https://doi.org/10.5281/zenodo.25669372) |
| Directed strongly regular graphs for twenty-five open parameter sets of the Brouwer–Hobart table (v9.0) | [10.5281/zenodo.25827618](https://doi.org/10.5281/zenodo.25827618) |
| Real equiangular tight frames with at most 1300 vectors: the open cases of the Fickus–Mixon tables in December 2026 | [10.5281/zenodo.25801319](https://doi.org/10.5281/zenodo.25801319) |
| A. Kovaľ and D. Plummer, The Hückel energy bound of Ghorbani, Koolen and Yang is attained for t = 10 | [10.5281/zenodo.25724803](https://doi.org/10.5281/zenodo.25724803) |

Brouwer's table: <https://aeb.win.tue.nl/graphs/srg/>

## Author and licence

Anton Kovaľ, AI Lead, VÚB banka, Bratislava. The work was done with substantial assistance from AI systems
(Claude, Codex, Junie), coordinated and checked by the author; see `about.html`.

Text: CC BY 4.0 (see `LICENSE`). Papers, code and data: CC BY 4.0, as published in their Zenodo records.
