# Theorem versus open obstruction — remaining Weil members

Date: 29 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed. No algebraic cycle is constructed
on a remaining Weil fourfold.

Machine lock: `research/scripts/verify_622.py`.

The three remaining members are abelian fourfolds of Weil type

| Field | Hermitian disc | Residue prime | Poincaré square-class of \(W_K\) |
| --- | --- | --- | --- |
| \(\mathbb Q(\sqrt{-2})\) | 5 | 5 | 2 |
| \(\mathbb Q(i)\) | 3 | 3 | 1 |
| \(\mathbb Q(\sqrt{-5})\) | 2 | 5 | 5 |

Hermitian disc, Poincaré square-class, and BBF discs \(2\) and \(6\) are
distinct invariants.

## Status table

| Claim | Status | What is actually locked |
| --- | --- | --- |
| Product formula \(\dim H^{2,2}(S\times S')=2+\rho\rho'+\mathrm{rank\,Hom}(T,T')\) | **proved in lab** | 103 / 123 / 404 / \(S_3\times F=202\) |
| Hom-cups realize \(W_K\) on \(E^4\), \(K=\mathbb Q(i)\), disc 1 | **proved in lab** | exact 4-vector identity |
| Remaining \(W_K\) is rank 2 of type \((2,2)\) | **verified computational lemma** | `weil_plane` for \(d=1,2,5\) |
| Residue obstruction primes \(5,3,5\) | **verified computational lemma** | Legendre / 2-adic non-norm |
| Poincaré Gram \(\mathrm{diag}(24,8d^2,8d)\) | **verified computational lemma** | two methods |
| Generic \(\mathrm{MT}^{\mathrm{der}}=\mathrm{SU}(2,2)\), Lefschetz \(=\mathrm{GU}(V,\Phi)\), Sato–Tate compact form \(\mathrm{U}(2)\times\mathrm{U}(2)\) | **formalized; representation-theoretic** | Hodge tensors \(\langle h^2\rangle\oplus W_K\) dim \(1+2=3\); \(W_K\) is not Lefschetz |
| Quaternion algebra \(B=(-d,\det)_{\mathbb Q}\) | **verified computational lemma** | Hilbert symbols; remaining members non-split at \(2\) and the residue prime; disc-1 control **does** split |
| Twisted / generalized Kuga–Satake over non-split \(B\) realizes remaining \(W_K\) | **obstruction recorded** | \(B\) non-split \(\Leftrightarrow\) det not a norm; a \(B\)-linear spinor is QM, not generic \(\mathrm{End}=K\) |
| van Geemen half-twist of remaining Weil | **verified computational lemma** | Hodge \((2,4,2)\), signature \((4,4)\): **not K3 type** |
| Type \((1,3)\) half-twist | **verified computational lemma** | Hodge \((1,6,1)\), even discs \(64,4,2500\), unique Nikulin into \(\mathrm{II}_{3,19}\): **K3 type, not Weil type** |
| Independent genus / Nikulin (stdlib, no sympy) | **verified computational lemma** | third verifier recomputes Hilbert, Smith, even discs, Nikulin 1.12.4 |
| Hermitian disc constant in polarized families | **formalized** | remaining discs \(5,3,2\) cannot degenerate to disc 1 keeping \(K\) |
| Picard–Lefschetz \(N\) on one elliptic factor | **verified computational lemma** | \(N^2=0\); \(h^2\in\ker N\); remaining \(W_K\not\subset\ker N\); \(N(W_K)\) rank 2 |
| Schoen: \(W_K\) algebraic for \(K=\mathbb Q(\sqrt{-3})\) | **citation only** | wrong field |
| Markman: algebraic Weil classes of disc 1 via \(K3^{[2]}\) | **citation only** | discs \(5,3,2\) |
| Moonen–Zarhin: exceptional Hodge classes on abelian fourfolds are Weil classes | **citation only** | **identifies** remaining \(W_K\); does **not** algebraize them |
| van Geemen–Voisin on Matsushita / HK fourfolds | **citation only** | IHS, not remaining abelian Weil fourfolds |
| Kuga–Satake of a projective K3 (Deligne, André) | **citation only** | type \((1,3)\) KS dimension 64 is not a remaining Weil fourfold |
| Weierstrass \(y^2=x^3+t^6 x+t^5\) | **verified computational lemma** | Kodaira \(\mathrm{II}^*+\mathrm{I}_0^*+8\mathrm{I}_1\), Euler 24, trivial lattice \(U\oplus E_8\oplus D_4\) disc 4; **MW=0** by Shioda–Tate + Lefschetz at \(p=5,13\) |
| MW=0 ADE frames of rank 12 | **verified computational lemma** | disc 4: \(E_8\oplus D_4\) and \(D_{12}\); disc 64 includes \(D_4^3\); **disc 2500: empty** |
| Griffiths \(J^2\) of a smooth abelian fourfold | **verified computational lemma** | \(\dim_{\mathbb C}=28=h^{3,0}+h^{2,1}\); \(N\) on \(H^4\) has \(\mathrm{im}=20\), \(\ker=50\) |
| Infinitesimal invariant of remaining \(W_K\) along \(N\) | **verified computational lemma** | topological: \(N(W_K)\) rank 2; interior Hodge-flat; transcendental AJ **not engaged** |
| Brauer class of \(B=(-d,\det)_{\mathbb Q}\) | **verified computational lemma** | order 2 in \(\mathrm{Br}(\mathbb Q)\); splits over \(K\) and \(\mathbb Q(\sqrt{\det})\); twisted FM / Mukai \(v^2=2\) miss remaining discs |
| Voisin normal functions (LNM 1594, 1994) | **citation only** | names the infinitesimal invariant; does **not** algebraize remaining \(W_K\) |
| Huybrechts–Stellari twisted K3 (Math. Ann. 332, 2005) | **citation only** | twisted Mukai lattices; **not** remaining Weil fourfolds |
| O'Grady moduli of sheaves / EPW sextics (Duke 134, 2006) | **citation only** | IHS fourfolds, not remaining abelian Weil |
| Algebraicity of remaining \(W_K\) | **open** | no lab cycle |
| MW rank of \(y^2=x^3+t^6 x+t^5\) | **verified computational lemma** | rank 0; \(\rho_{\mathrm{geom}}(\mathbb F_5)=14\); charpoly \(T^8-750T^4+5^8\); status of `HC-616-disc4-mw-sections` stays **open** because remaining \(W_K\) is not a cycle |
| Explicit Weierstrass for disc 64 (\(D_4^3\)) | **verified computational lemma** | \(y^2=x^3+t^4(t-1)^2 x+t^3(t-1)^3\), \(\mathrm{I}_0^{*3}+6\mathrm{I}_1\); Lefschetz at \(p=13,7\) **not** \(14p^n\); MW **not** proved 0; **not** classical SI; **not** \(\mathbb Q(i)\) remaining Weil |
| Disc-64 MW via two-prime Lefschetz | **traces pinned; MW=0 not proved** | \(p=13\) \(N=322\), \(p=7\) \(N=110\); \(\rho(\mathbb F_{13})\in[12,16]\); 2-torsion empty; status of `HC-617-disc64-mw-disc2500-geometry` stays **open** |
| Disc-64 extra primes and \(C_5\) | **charpoly candidate; MW=0 not proved** | extra \(p=5,11,17,19,23\) none at \(14p\); \(C_5=T^8+3T^7+20T^6+75T^5+250T^4+\cdots+5^8\); van Luijk square class 1; two-prime test incomplete; status of `HC-618-disc64-charpoly-height-section` stays **open** |
| Disc 2500 \(E_8\oplus A_3\) Jacobian | **verified computational lemma** | \(y^2=x^3+(t^4-3t^8)x+(t^5+2t^{12})\), \(\mathrm{II}^*+\mathrm{I}_4+10\mathrm{I}_1\), Euler 24, trivial rank 13 det 4; \(\tau=13p\) at \(p=5,11,23\) so no \(\mathbb Q(t)\)-section |
| Height-625 section on that Jacobian | **obstruction recorded** | \(4+2n-c=625\) with \(c\le 5\) forces \(O.P\in\{311,312,313\}\); no section constructed |
| Disc 2500 \(D_{11}\) Weierstrass | **verified computational lemma** | \(A=-3t^2+6t^3+\cdots+194t^8\), \(B=2t^3-6t^4-\cdots-6t^9\), \(\mathrm{I}_7^*+11\mathrm{I}_1\), Euler 24, trivial rank 13 det 4; no height-625 section; Kneser–Nishiyama same-K3 not claimed |
| Intrinsic cycle attack for \(\mathbb Q(\sqrt{-5})\) | **obstruction recorded** | Schoen fibre product is a CY3; Prym misses remaining discs; Hom-cups project \(W_K\) to 0; MT-drop extra classes are not generic \(W_K\); required input is a cycle on \(A\) |
| Carlson Ext\(^1_{\mathrm{MHS}}\) / GGV singularity | **verified computational lemma** | Ext class \(=N(W_K)\) rank 2 for \(r=1..4\); GGV singularity rank 2; NF not admissible; JSON certificate in CI with dual stdlib verifiers |
| Kuga–Satake / 5-isogeny of remaining \(\mathbb Q(\sqrt{-5})\) | **obstruction recorded** | KS dimension \(64\neq 4\); 5-isogeny preserves \(W_K\); required input is a cycle on \(A\) |
| Kerr–Pearlstein admissible NF along \(N(W_K)\) | **verified computational lemma** | LMHS graded \(20/30/20\); singularity rank 2; NF **not** admissible; interior algebraicity still open |
| Global SU(2,2) Baily–Borel NF | **verified computational lemma** | \(N_r(W_K)\) rank 2 for \(r=1..4\); graded \(20/30/20\), \(28/14/28\), \(34/2/34\), \(34/2/34\); singularity locus is the scanned boundary |
| Higher-disc CM abelian fourfolds \(\mathbb Q(\sqrt{-7})\) disc 3, \(\mathbb Q(\sqrt{-11})\) disc 2 | **verified computational lemma** | rank 2 type (2,2); residue primes 3, 11; Hom-cups miss; **not a lab cycle** |
| Higher Hermitian discs 7 / 13 / 8 of \(\mathbb Q(i)\) / \(\mathbb Q(\sqrt{-2})\) / \(\mathbb Q(\sqrt{-5})\) | **verified computational lemma** | non-split; Hom-cups of \(E^4\) still hit only \(\mathbb Q(i)\); algebraicity on a generic member **open** |
| Disc-4 K3 product Hodge counts | **verified computational lemma** | \(D_4\times D_4=200\), \(D_4\times S_3=142\), \(D_4\times F=282\); algebraic lower bound 198 on the square by Lefschetz (1,1); extra 2 Hom classes **not proved algebraic** |
| Künneth four-factor support of \(W_K\) | **verified computational lemma** | 8 terms, all four elliptic factors, projection zero; exhaustive bound 70; Hom-cups of disc 1 have the same support; **not a lab cycle** |
| Magma-free Hilbert vs `is_q_norm` cross-check | **verified computational lemma** | 15/15 agreement; `integer_rank` = sympy `Matrix.rank` = 2; residue miss \((2,10)\) documented; **not a lab cycle** |
| Literature-grounded Hodge gap map | **survey locked in CI** | known cases vs lab reproductions; three ranked targets (disc-64 charpoly, D11 height-625, remaining \(W_K\)); **not a lab cycle** |
| Unrestricted rational Hodge conjecture | **open** | never claimed |

## Exact open gaps

1. Produce an algebraic cycle spanning remaining \(W_K\), or a theorem
   that names a Hodge-theoretic obstruction beyond the local non-norm of
   \(\det\Phi\) (already locked), the monodromy / Abel–Jacobi of the
   Picard–Lefschetz degeneration (already locked for \(N_r\), \(r=1..4\)),
   and the KS-dimension / 5-isogeny pathway (already locked).
2. A twisted Kuga–Satake correspondence defined over \(\mathbb Q\) for
   non-split \(B\) would have to produce a motive of an abelian fourfold
   with \(\mathrm{End}=K\), not \(B\), and of dimension 4, not 64. No
   such module is in this lab.
3. Disc-4 MW is 0. Disc-64 \(D_4^3\) has a palindromic candidate \(C_5\)
   whose van Luijk square class is 1; the two-prime test is incomplete
   and MW=0 is not proved. Disc 2500 has an \(E_8\oplus A_3\) Jacobian
   with no \(\mathbb Q(t)\)-section (\(\tau=13p\) at \(p=5,11,23\)) and
   a \(D_{11}\) Weierstrass; height 625 still needs \(O.P\ge 311\) and
   is not constructed.
4. A degree-2 cover that splits \(B\) is \(\mathrm{Spec}\,K\), not a
   geometric Fourier–Mukai cycle on a remaining member.

Zero overclaiming: Moonen–Zarhin says what the remaining classes **are**.
Schoen, Markman, van Geemen–Voisin, and Kuga–Satake do not cover them.
