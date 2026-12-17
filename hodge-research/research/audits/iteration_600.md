# Audit 600

Date: 17 December 2026 (America/Denver).

The reductions of \(S_3\) at the good primes \(7\), \(11\), and \(17\) all have
geometric Picard number 14. Artin–Tate, which follows from Tate for elliptic
K3 surfaces in odd characteristic, puts the discriminants of the geometric
Néron–Severi lattices at \(p=7\) and at \(p=17\) in different square classes.
Van Luijk's comparison then forces
\[
10\le \rho(S_3/\mathbb C)\le 13.
\]
The integer is not identified. The unrestricted rational Hodge conjecture
remains open.

## Geometric Picard number 14 at three primes

Iterations 597, 598, and 599 determine the characteristic polynomial of
Frobenius on \(H^2\) at \(p=7\), \(11\), and \(17\). In each case exactly 14 of
the 22 eigenvalues are \(p\) times a root of unity. Tate for K3 surfaces in
odd characteristic identifies that count with the geometric Picard number of
the reduction. Specialization does not decrease Néron–Severi rank, and the
trivial lattice already has rank 10, so
\[
10\le \rho(S_3/\mathbb C)\le 14
\]
was the interval after those three computations.

## Artin–Tate square classes

Let \(C_p(T)\) be the degree-8 characteristic polynomial of Frobenius on the
orthogonal of geometric Néron–Severi. After passing to an extension
\(\mathbb F_q=\mathbb F_{p^m}\) on which every algebraic class is defined, the
Artin–Tate formula (Milne, following Tate) reads
\[
\lvert\mathrm{Disc}\,\mathrm{NS}\rvert
=\frac{L(q)}{q^{21-\rho}\,\#\mathrm{Br}},
\]
with \(\rho=14\) and
\[
L(q)=\prod_{i=1}^{8}(q-\lambda_i^m).
\]
Lorenzini–Liu–Raynaud says that \(\#\mathrm{Br}\) is a square. Thus
\(\lvert\mathrm{Disc}\rvert\) is the class of \(L(q)/q^7\) in
\(\mathbb Q^\times/(\mathbb Q^\times)^2\).

At \(p=7\) one may take \(m=12\), because the algebraic eigenvalues involve
roots of unity of orders \(1,2,3,4\). The polynomial \(C_7\) is even, so the
transcendental eigenvalues come in \(\pm\) pairs and \(L(7^{12})\) is a square.
The denominator \(7^{84}\) is a square. Hence \(\lvert\mathrm{Disc}_7\rvert\) is
a square. The Hodge index theorem gives signature \((1,13)\), so
\[
\mathrm{Disc}_7\equiv -1\in\mathbb Q^\times/(\mathbb Q^\times)^2.
\]

At \(p=17\) one may take \(m=2\), because the algebraic eigenvalues are
\(\pm 17\). Then \(L(17^2)=C_{17}(17)\,C_{17}(-17)\). Direct evaluation gives
\[
C_{17}(17)=2^5\cdot 17^8,\qquad C_{17}(-17)=2^5\cdot 17^7,
\]
so
\[
\frac{L(17^2)}{17^{14}}=2^{10}\cdot 17.
\]
The power of \(2\) is a square and \(17\) is not, hence
\[
\mathrm{Disc}_{17}\equiv -17\in\mathbb Q^\times/(\mathbb Q^\times)^2.
\]

## Van Luijk

If \(\rho(S_3/\mathbb C)\) equalled 14, the geometric Néron–Severi lattice over
\(\mathbb C\) would inject with finite index into both \(\mathrm{NS}_{\overline{\mathbb F}_7}\)
and \(\mathrm{NS}_{\overline{\mathbb F}_{17}}\), and those two discriminants would
lie in the same square class. They do not: their ratio is \(17\). Therefore
\[
\rho(S_3/\mathbb C)\le 13.
\]
The trivial lattice still has rank 10, so the remaining possibilities are
\(10,11,12,13\).

A prime of geometric Picard number \(10\) would force equality with \(10\). A
prime of geometric Picard number \(12\), compared with a second such prime or
with this discriminant obstruction at rank \(14\), would cut the interval
further. Neither computation is in this iteration. The extra four eigenvalues
\(+17\) at \(p=17\) do not lift, because a lift would produce complex Picard
number at least \(14\).

The action of the dihedral correspondence on the whole transcendental lattice,
the Rosati identity off \(H^{2,0}\), and the unrestricted rational Hodge
conjecture remain open.

## Verifier

```text
python3 research/scripts/verify_600_vanluijk.py
```
