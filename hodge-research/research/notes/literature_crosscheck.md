# Literature cross-check

Date: 29 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed.

Machine lock: `research/registries/literature_crosscheck.json`, checked
by `verify_619.py` (and still by `verify_613.py` through `verify_618.py`).

## How to read this table

- **Proved in this lab** means a verifier in CI checks an exact identity.
- **Citation** means the lab uses a named theorem and does not reproduce
  the cycle or the analytic existence proof.
- **Not applicable** means the hypotheses fail for the three remaining
  Weil members \(\mathbb Q(\sqrt{-2})\) disc 5, \(\mathbb Q(i)\) disc 3,
  \(\mathbb Q(\sqrt{-5})\) disc 2.

| Result | Lab status | Remaining Weil members |
| --- | --- | --- |
| Hom-cups on \(E^4\), \(K=\mathbb Q(i)\), disc 1 (iteration 605) | proved | not applicable |
| van Geemen half-twist: \(h^{2,0}=r\) for CM type \((r,4-r)\) | definition verified | Weil type gives \(h^{2,0}=2\), **not K3** |
| Nikulin 1.12.4 length criterion | length verified | type (1,3) embeds; **not Weil type** |
| Schoen: \(W_K\) algebraic for \(K=\mathbb Q(\sqrt{-3})\) | citation only | **not applicable** |
| Markman: disc-1 Weil classes via \(K3^{[2]}\) | citation only | **not applicable** (discs 5, 3, 2) |
| Kuga–Satake algebraicity for projective K3s (Deligne, André 1996) | citation only | KS of type (1,3) has dimension 64; **not** a remaining Weil fourfold |
| Period-map surjectivity / Torelli for K3s | citation only | supplies a complex K3 for type (1,3), **not** a \(W_K\) cycle |
| Moonen–Zarhin: exceptional Hodge classes on abelian fourfolds are Weil classes (Math. Ann. 315, 1999) | citation only | **identifies** remaining \(W_K\); does **not** algebraize discs 5, 3, 2 |
| van Geemen–Voisin: Matsushita conjecture for hyperkähler fourfolds (IMRN 2016) | citation only | IHS Lagrangian fibrations; **not** remaining abelian Weil fourfolds |
| Markman: Torelli/monodromy of IHS, including generalized Kummers (2011 survey) | citation only | disc-1 and BBF of \(K_n\); **not** remaining discs 5, 3, 2 |
| Voisin: infinitesimal invariant of normal functions (LNM 1594, 1994) | citation only | remaining \(N(W_K)\) is topological; **not** an algebraicity theorem |
| Huybrechts–Stellari: equivalences of twisted K3s (Math. Ann. 332, 2005) | citation only | twisted Mukai lattices; **not** remaining abelian Weil fourfolds |
| O'Grady: moduli of sheaves / EPW sextics (Duke 134, 2006) | citation only | IHS fourfolds; **not** remaining Weil |
| Shioda–Tate (J. Math. Soc. Japan 24, 1972; CMU St. Pauli 39, 1990) | used for disc-4 MW | elliptic K3 formula; **not** remaining Weil |
| Artin–Tate / Lefschetz trace formula | used for disc-4 reductions | \(\rho_{\mathbb C}\le\rho_{\mathrm{geom}}\); **not** remaining Weil |
| Shioda–Inose (1977) | citation only | wants \(T\) of rank \(\le 4\); type (1,3) has rank 8 |
| Kerr–Pearlstein admissible normal functions | citation only | remaining NF is **not** admissible along this \(N\) |
| van Luijk / Kloosterman two-prime discriminant test | one-prime square class 1; two-prime incomplete | does **not** prove disc-64 MW=0; **not** remaining Weil |
| Kneser / Nishiyama 2-neighbours of elliptic K3 frames | both rank-13 det-4 frames have Weierstrass | same-K3 2-neighbour **not** claimed; **not** remaining Weil |
| Prym–Weil abelian varieties | citation only | weight 1; **not** \(\mathbb Q(\sqrt{-5})\) disc 2 |
| Carlson Ext\(^1_{\mathrm{MHS}}\) of LMHS | used for SU(2,2) certificate | class \(=N(W_K)\) rank 2; does **not** algebraize remaining \(W_K\) |
| Griffiths–Green–Voisin singularity of normal functions | used for SU(2,2) certificate | singularity rank 2; **not** an algebraicity theorem |
| Weil type for \(\mathbb Q(\sqrt{-7})\), \(\mathbb Q(\sqrt{-11})\) (Moonen–Zarhin exceptional classes) | numerical Hodge data proved | rank 2 type (2,2); **not** a cycle; **not** remaining discs 5, 3, 2 |
| Disc-4 type-(1,3) K3 \(\times\) K3 product formula | numerical count proved | 200 / 142 / 282; extra Hom **not** proved algebraic |

## Remaining members, honest verdicts

Schoen requires the Eisenstein field. Markman requires Hermitian disc 1.
Split Hom-cups require \(K=\mathbb Q(i)\) and disc 1. None of those
hypotheses hold here. van Geemen’s half-twist of Weil type is weight 2
of Hodge numbers \((2,4,2)\), which is not an IHS Hodge structure.
Type (1,3) **is** K3 type and **is not** Weil type.
Moonen–Zarhin identifies remaining \(W_K\) as exceptional Hodge classes
and does not construct cycles. van Geemen–Voisin is about hyperkähler
fourfolds. Markman’s survey does not extend disc-1 algebraicity to
discs \(5,3,2\).

## References used as citations (not reproduced)

- Nikulin, *Integer symmetric bilinear forms and some of their applications*, Math. USSR Izv. **14** (1980), Theorem 1.12.4.
- Deligne, *La conjecture de Weil pour les surfaces K3*, Invent. Math. **15** (1972).
- André, *Pour une théorie inconditionnelle des motifs*, Publ. Math. IHÉS **83** (1996).
- B. Moonen, Yu. G. Zarhin, *Hodge classes on abelian varieties of low dimension*, Math. Ann. **315** (1999), 711–733.
- B. van Geemen, C. Voisin, *On a conjecture of Matsushita*, Int. Math. Res. Not. IMRN 2016, no. 10, 3111–3123.
- E. Markman, *A survey of Torelli and monodromy results for holomorphic-symplectic varieties*, Complex and Differential Geometry, Springer Proc. Math. **8** (2011), 257–322; arXiv:1101.4606.
- C. Voisin, *Transcendental methods in the study of algebraic cycles*, Algebraic Cycles and Hodge Theory, Lecture Notes in Math. **1594**, Springer 1994, 153–222.
- D. Huybrechts, P. Stellari, *Equivalences of twisted K3 surfaces*, Math. Ann. **332** (2005), 901–936.
- K. G. O'Grady, *Irreducible symplectic 4-folds and Eisenbud–Popescu–Walter sextics*, Duke Math. J. **134** (2006), 99–137.
- T. Shioda, *On elliptic modular surfaces*, J. Math. Soc. Japan **24** (1972), 20–59; *On the Mordell–Weil lattices*, Comment. Math. Univ. St. Pauli **39** (1990), 211–240.
- T. Shioda, H. Inose, *On singular K3 surfaces*, Complex analysis and algebraic geometry, Iwanami, 1977, 119–136.
- M. Kerr, G. Pearlstein, *An exponential history of functions with logarithmic growth*, Topology of Stratified Spaces, MSRI Publ. **58**, 2011, 281–374; *Boundary components of Mumford–Tate domains*, Duke Math. J. **165** (2016), 661–736.
- R. van Luijk, *K3 surfaces with Picard number one and infinitely many rational points*, Algebra Number Theory **1** (2007), 1–15; R. Kloosterman, *Elliptic K3 surfaces with geometric Mordell–Weil rank 15*, Canad. Math. Bull. **50** (2007), 215–226.
- M. Kneser, *Klassenzahlen definiter quadratischer Formen*, Arch. Math. **8** (1957), 241–250; K. Nishiyama, *The Jacobian fibrations on some K3 surfaces and their Mordell–Weil groups*, Japan. J. Math. **22** (1996), 293–347.
- J. Carlson, *Extensions of mixed Hodge structures*, Journées de géométrie algébrique d'Angers, Sijthoff & Noordhoff, 1980, 107–127.
- P. A. Griffiths, *A theorem concerning the differential equations satisfied by normal functions associated to algebraic cycles*, Amer. J. Math. **101** (1979), 94–131; M. Green and C. Voisin in LNM **1594** (1994).
- Bayer-Fluckiger–van Geemen–Schütt, arXiv:2401.04072 (degree-4 RM; not used for remaining Weil).
- van Geemen–Schütt, Forum of Mathematics, Sigma **13** (2025), e2 (dihedral families; \(n=16\) not quoted unless the statement includes it).

Schoen and Markman are recorded as applicability flags, as in iterations
608–610. This file does not upgrade those citations to lab cycles.
