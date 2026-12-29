# Theorem versus open obstruction — remaining Weil members

Date: 29 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed. No algebraic cycle is constructed
on a remaining Weil fourfold.

Machine lock: `research/scripts/verify_614.py`.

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
| Picard–Lefschetz \(N\) on one elliptic factor | **verified computational lemma** | \(N^2=0\); \(h^2\in\ker N\); remaining \(W_K\not\subset\ker N\); Abel–Jacobi in Griffiths \(J^2\) |
| Schoen: \(W_K\) algebraic for \(K=\mathbb Q(\sqrt{-3})\) | **citation only** | wrong field |
| Markman: algebraic Weil classes of disc 1 via \(K3^{[2]}\) | **citation only** | discs \(5,3,2\) |
| Moonen–Zarhin: exceptional Hodge classes on abelian fourfolds are Weil classes | **citation only** | **identifies** remaining \(W_K\); does **not** algebraize them |
| van Geemen–Voisin on Matsushita / HK fourfolds | **citation only** | IHS, not remaining abelian Weil fourfolds |
| Kuga–Satake of a projective K3 (Deligne, André) | **citation only** | type \((1,3)\) KS dimension 64 is not a remaining Weil fourfold |
| Algebraicity of remaining \(W_K\) | **open** | no lab cycle |
| Weierstrass models of even-CM NS lattices of discs \(4,64,2500\) | **open** | `HC-614-ns-weierstrass` / `HC-615-ns-weierstrass` |
| Unrestricted rational Hodge conjecture | **open** | never claimed |

## Exact open gaps

1. Produce an algebraic cycle spanning remaining \(W_K\), or a theorem
   that names a Hodge-theoretic obstruction beyond the local non-norm of
   \(\det\Phi\) (already locked) and the monodromy / Abel–Jacobi of the
   Picard–Lefschetz degeneration (already locked for one explicit \(N\)).
2. A twisted Kuga–Satake correspondence defined over \(\mathbb Q\) for
   non-split \(B\) would have to produce a motive of an abelian fourfold
   with \(\mathrm{End}=K\), not \(B\). No such module is in this lab.
3. Weierstrass models of the three even type-\((1,3)\) NS lattices remain
   a separate K3 question and do not algebraize remaining Weil type
   \((2,2)\).

Zero overclaiming: Moonen–Zarhin says what the remaining classes **are**.
Schoen, Markman, van Geemen–Voisin, and Kuga–Satake do not cover them.
