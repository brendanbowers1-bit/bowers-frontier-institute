# Iteration 617 — D4³ Lefschetz, disc-2500 r=1, KS pathway, SU(2,2) boundary

Date: 29 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed. Remaining \(W_K\) is not a lab
cycle.

## 1. Mordell–Weil of the disc-64 \(D_4^3\) model

The locked Weierstrass model is
\[
y^2 = x^3 + t^4(t-1)^2 x + t^3(1-t)^3,
\]
with Kodaira fibres \(\mathrm{I}_0^{*3}+6\mathrm{I}_1\) and trivial lattice
\(U\oplus D_4^3\) of rank 14 and discriminant 64. Shioda–Tate reads
\(\rho=14+r\). Component groups \(\Phi(\mathrm{I}_0^*)=(\mathbb Z/2)^2\)
inject MW torsion into \((\mathbb Z/2)^6\). The 2-division cubic has no
root in \(\mathbb C(t)\): a rational root \(x=f/g\) forces \(g\) constant,
degree matching forces \(\deg f\le 3\), and the case \(\deg f=3\) requires
leading coefficient \(\pm i\) with no solution for the lower coefficients.
MW is torsion-free.

Tate cubics of the three \(\mathrm{I}_0^*\) fibres are \(T^3+1\) (\(t=0\)),
\(T^3+T-1\) (\(t=1\)), and \(T(T^2+1)\) (\(\infty\)). Resolved affine \(D_4\)
trees contribute \((2+n_{\mathrm{roots}})q+1\) points. Lefschetz traces at
two good primes, one of each residue class modulo 4, are

| \(p\) | \(p\bmod 4\) | \(n\) | \(\#X(\mathbb F_{p^n})\) | \(\tau\) | \(\tau-14q\) |
| --- | --- | --- | --- | --- | --- |
| 13 | 1 | 1 | 322 | 152 | −30 |
| 13 | 1 | 2 | 31204 | 2642 | 276 |
| 7 | 3 | 1 | 110 | 60 | −38 |
| 7 | 3 | 2 | 2978 | 576 | −110 |
| 7 | 3 | 3 | 122348 | 4698 | −104 |

Traces do **not** sit at \(14p^n\), so \(\rho_{\mathrm{geom}}=14\) is not
proved and MW rank 0 is not claimed. The Weil bound at \(p=13\) places
\(\rho(\mathbb F_{13})\) in \(\{12,\dots,16\}\) (using the
\(\mathbb F_{13}\)-rational trivial rank 12 as a lower bound). An
independent quadratic-residue count of the same \(\mathbb F_p\) fibres
matches. Polynomial sections of degree \(\le 4\) and coefficient bound 2
are empty.

## 2. Disc 2500: \(E_8\oplus A_3\) Jacobian and height 625

The model
\[
y^2 = x^3 + (t^4-3t^8)x + (t^5+2t^{12})
\]
has leading coefficients \((-3,2)\) satisfying \(4p^3+27q^2=0\), so
\(\deg\Delta=20\). Tate types are \(\mathrm{II}^*\) at \(t=0\) and
\(\mathrm{I}_4\) at infinity; the remaining discriminant is square-free of
degree 10. Fibres \(\mathrm{II}^*+\mathrm{I}_4+10\mathrm{I}_1\), Euler
number 24, trivial lattice \(U\oplus E_8\oplus A_3\) of rank 13 and
discriminant 4 (Cartan determinants \(1\cdot 4\)). Shioda–Tate needs
\(r=1\) for \(\rho=14\).

Shioda height \(\langle P,P\rangle=2\chi+2(O.P)-\sum\mathrm{contr}_v\)
with \(\chi=2\). Maximal contributions are 4 (\(\mathrm{II}^*\)) and 1
(\(\mathrm{I}_4\)), so \(c\le 5\). Height 625 forces
\(O.P\in\{311,312,313\}\). No polynomial section of degree \(\le 4\)
exists, and a section of intersection \(\ge 311\) is not constructed.
\(D_{11}\) remains a lattice frame without a Weierstrass model in this
lab.

## 3. Kuga–Satake / 5-isogeny pathway for \(\mathbb Q(\sqrt{-5})\)

Kuga–Satake of a rank-8 weight-2 Hodge structure has dimension
\(2^{8-2}=64\), not 4. A 5-isogeny of the remaining Weil fourfold
induces a \(\mathbb Q\)-isomorphism of \(H^1\) and of \(\bigwedge^4 H^1\),
so it preserves \(W_K\) rather than creating a cycle. Moonen–Zarhin
identifies remaining exceptional classes as Weil classes and does not
algebraize them. van Geemen's remaining-Weil half-twist has
\(h^{2,0}=2\), not K3 type. The quaternion \(B=(-5,2)_{\mathbb Q}\) is
non-split. The geometric input that would actually be required is an
algebraic cycle on the abelian fourfold \(A\) spanning \(W_K\).

## 4. Global SU(2,2) Baily–Borel normal-function check

Picard–Lefschetz sums \(N_r\) for \(r=1,2,3,4\) (1-dimensional versus
0-dimensional Baily–Borel strata) all satisfy \(N_r^2=0\). The induced
LMHS on \(H^4\) is graded

| \(r\) | stratum | \(\mathrm{Gr}_2/\mathrm{Gr}_4/\mathrm{Gr}_6\) |
| --- | --- | --- |
| 1 | 1-dim | 20/30/20 |
| 2 | 0-dim | 28/14/28 |
| 3 | 0-dim | 34/2/34 |
| 4 | 0-dim | 34/2/34 |

For every remaining field, \(N_r(W_K)\) has rank 2. Kerr–Pearlstein
admissibility fails at every scanned cusp. The Brosnan–Pearlstein
singularity locus is the entire scanned boundary. Interior algebraicity
of \(W_K\) remains open.

## Honesty

No lab cycle. Unrestricted Hodge is open. Status of
`HC-617-disc64-mw-disc2500-geometry` stays **open** because remaining
\(W_K\) is not a cycle (616 CI lock). Next:
`HC-618-disc64-charpoly-height-section`.
