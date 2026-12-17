# Audit 602

Date: 17 December 2026 (America/Denver).

Classical van Luijk, using two rank-14 reductions whose Néron–Severi
discriminants lie in different square classes, proves only
\[
10\le\rho(S_3/\mathbb C)\le 13.
\]
Elsenhans–Jahnel's Galois-module refinement, applied to the extra four
algebraic eigenvalues at \(p=11\), excludes 11, 12, and 13. Combined with the
trivial lattice of rank 10,
\[
\rho(S_3/\mathbb C)=10.
\]
The Néron–Severi lattice is the trivial lattice
\(U\oplus D_4(-1)\oplus A_1(-1)^4\), of discriminant \(-64\) and signature
\((1,9)\). The transcendental lattice has rank 12 and signature \((2,10)\).

This does not prove the Hodge conjecture. Lefschetz \((1,1)\) already gives
the Hodge conjecture in codimension 1 on a K3.

## Why van Luijk stalled

Geometric Picard numbers of K3 surfaces in odd characteristic are even. The
three unique characteristic polynomials (iterations 597–599) all have
geometric Picard number 14:

| Prime | \(\rho_p\) | Upper bound on \(\rho_{\mathbb C}\) | \(\mathrm{Disc}\,\mathrm{NS}\) in \(\mathbb Q^\times/(\mathbb Q^\times)^2\) |
|------:|----------:|------------------------------------:|:---|
| 7 | 14 | 14 | \(-1\) |
| 11 | 14 | 14 | unused |
| 17 | 14 | 14 | \(-17\) |

Specialization gives \(\rho_{\mathbb C}\le 14\). Van Luijk's comparison of
square classes at 7 and 17 cuts this to 13. A third, fourth, or fifth prime
of Picard number 14 cannot cut further: 13 is odd, and every reduction Picard
number is even. To exclude 13 by specialization one would need a prime with
\(\rho_p\le 12\). Traces at 19, 23, and 29 are compatible with another
Picard jump of +4 (candidates \(T^4+p^4\) or \((T^2+p^2)^2\)), not with
\(\rho_p=12\). Searching for a van Luijk pair of rank-12 reductions is the
wrong tool if every good reduction jumps by four extra classes.

## Elsenhans–Jahnel Galois modules

Elsenhans–Jahnel, *Math. Proc. Camb. Phil. Soc.* **151** (2011), observe that
\(\mathrm{NS}(S_{\overline{\mathbb Q}})\otimes\mathbb Q\) injects as a
Frobenius-stable subspace of \(\mathrm{NS}(S_{\overline{\mathbb F}_p})\otimes\mathbb Q\).
The possible ranks are the dimensions of \(\mathbb Q[\mathrm{Frob}]\)-submodules
of the geometric Néron–Severi of the reduction.

The geometric trivial lattice is a Frobenius-stable 10-dimensional subspace
contained in \(\mathrm{NS}(S_{\mathbb C})\). The extra rank over \(\mathbb C\)
is therefore a Frobenius-stable dimension of the complementary 4-space at each
reduction.

- At \(p=11\) the extra characteristic polynomial is \(T^4+11^4\), irreducible
  over \(\mathbb Q\). Extra dimensions \(\{0,4\}\), so \(\rho\in\{10,14\}\).
- At \(p=7\) the extra polynomial is \((T^2+49)^2\) with \(T^2+49\) irreducible.
  Extra dimensions \(\{0,2,4\}\), so \(\rho\in\{10,12,14\}\).
- At \(p=17\) the extra polynomial is \((T-17)^4\). Extra dimensions
  \(\{0,1,2,3,4\}\), so this prime alone still allows 13.

Van Luijk excludes 14. The intersection is \(\{10\}\).

The same argument shows that a prime of geometric Picard number 12 is not
required, and that one should not expect to find one if the extra block at
every reduction is 4-dimensional and irreducible or of type \((T^2+p^2)^2\).

Artin–Tate over \(\mathbb F_p\) versus \(\mathbb F_{p^2}\) (the other
Elsenhans–Jahnel field-extension condition) constrains which algebraic
eigenvalues are defined over \(\mathbb F_p\). At \(p=11\) the extra classes
are \(11\zeta_8^{\mathrm{odd}}\), defined over \(\mathbb F_{11^4}\), already
visible from the characteristic polynomial. Geometric Néron–Severi uses
\(\overline{\mathbb F}_p\), so that comparison does not cut the geometric
rank further.

## Lower bound

A systematic search for polynomial Mordell–Weil sections of degree \(\le 4\)
(iteration 601) found none. That is consistent with Mordell–Weil rank 0 over
\(\mathbb C(u)\). The intersection matrix checked in CI is the Gram matrix of
the trivial lattice: rank 10, discriminant \(-64\). With \(\rho=10\) that
matrix is the full geometric Néron–Severi lattice. No extra generator exists.

## Néron–Severi and \(S_3\times S_3\)

Proved: \(\mathrm{NS}(S_3/\mathbb C)\cong U\oplus D_4(-1)\oplus A_1(-1)^4\),
discriminant \(-64\), signature \((1,9)\). The transcendental lattice \(T\) has
rank 12 and signature \((2,10)\), and \(\lvert\mathrm{Disc}\,T\rvert=64\) if
the embedding is primitive.

Lefschetz \((1,1)\) gives the Hodge conjecture in codimension 1 on \(S_3\).
On \(S_3\times S_3\), classes in \(\mathrm{NS}\boxtimes\mathrm{NS}\) are
algebraic. Hodge classes in \(T\boxtimes T\) correspond to Hodge
endomorphisms of \(T\). The dihedral correspondence is known on \(H^{2,0}\),
not on all of \(T\). Those \((2,2)\) classes are not proved algebraic here.
The unrestricted rational Hodge conjecture remains open.

## Next hypothesis

Decide whether the dihedral correspondence preserves \(T\) and is Rosati
self-adjoint there. If it does, \(T\) has real multiplication by
\(\mathbb Q(\mu)\) and the extra Hodge classes on \(S_3\times S_3\) become
explicit. If it does not, there is no RM Hodge class from this correspondence.

## Verifier

```text
python3 research/scripts/verify_602.py
```
