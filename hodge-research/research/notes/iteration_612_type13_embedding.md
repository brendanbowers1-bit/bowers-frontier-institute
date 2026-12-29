# What is proved, what is verified, and what remains open

Date: 29 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed.

## Type (1,3) even model and Nikulin embedding (proved in this lab)

CM type (1,3) has van Geemen half-twist Hodge numbers
\[
(h^{2,0},h^{1,1},h^{0,2})=(1,6,1),\qquad b_2=8,\qquad\text{signature }(2,6).
\]
That **is** K3 type. The trace form is odd and Q-isometric to
\(I_{2,6}\) for all three remaining fields. An even integral model is
\[
T=U\oplus U\oplus D_4(-1),
\]
rank 8, signature (2,6), \(\det T=4\), discriminant group
\((\mathbb Z/2)^2\), length \(\ell=2\). There is no even unimodular
lattice of signature (2,6) (\(2-6\not\equiv 0\pmod 8\)), so
\(\lvert\det T\rvert=4\) is forced.

Nikulin 1.12.4: \(\delta=22-8=14\ge\ell+2=4\), so a primitive embedding
\(T\hookrightarrow\mathrm{II}_{3,19}\) exists and is unique up to
\(O(\mathrm{II}_{3,19})\). The orthogonal is
\[
\mathrm{NS}=U\oplus E_8(-1)\oplus D_4(-1),
\]
rank 14, signature (1,13), \(\lvert\det\rvert=4\).

This is **not** Weil type (2,2). No lab Weierstrass model is constructed.

## Kuga–Satake (citation / conditional)

Kuga–Satake of a rank-8 K3-type Hodge structure is an abelian variety of
dimension \(2^{6}=64\). Algebraicity of that correspondence for
projective K3s is a citation (André / Deligne), not a cycle in this lab.
Dimension 64 is not a remaining Weil fourfold (dimension 4, type (2,2)).

## Remaining Weil half-twists are not IHS (proved)

Weil type (2,2) half-twists still have Hodge (2,4,2), signature (4,4),
odd, \(c_2=-1\). Every IHS has \(h^{2,0}=1\) and H² of signature
\((3,b_2-3)\).

| Target | \(h^{2,0}\) | rank | signature | disc | even |
| --- | --- | --- | --- | --- | --- |
| Weil HT | 2 | 8 | (4,4) | class 1 | no |
| type (1,3) \(T\) | 1 | 8 | (2,6) | 4 | yes |
| OG6 | 1 | 8 | (3,5) | 3 | yes |
| OG10 | 1 | 24 | (3,21) | 3 | yes |
| \(K3^{[n]}\) | 1 | 23 | (3,20) | 2 | yes |
| \(K_n(A)\) | 1 | 7 | (3,4) | 6 | yes |
| \(U^4=\mathrm{II}_{4,4}\) | — | 8 | (4,4) | 1 | yes |

Hasse–Minkowski: Weil HT is **not** isometric over \(\mathbb Q\) (nor
over \(\mathbb Q_2\)) to \(U^4\); \(c_2=-1\neq +1\). Extra Hasse at the
residue primes 5, 3, 5. OG6 matches \(b_2=8\) and fails signature,
discriminant, and Hodge numbers. Hilbert schemes of abelian surfaces are
not IHS; the associated IHS is \(K_{n-1}(A)\) with \(b_2=7\). Prym–Tyurin
varieties are weight 1. A hyperkähler cover that remains IHS still has
\(h^{2,0}=1\).

## Open

- A cycle for remaining Weil \(W_K\).
- Hodge-compatible CM by each remaining \(K\) on even \(T\)
  (`HC-613-type13-cm-endomorphism`).
- Unrestricted Hodge.

## Next target (pre-registered)

`HC-613-type13-cm-endomorphism`: an isometry of \(T_{\mathbb Q}\) of
square \(-d\) compatible with type (1,3), or a local obstruction. Does
not settle Weil type (2,2).
