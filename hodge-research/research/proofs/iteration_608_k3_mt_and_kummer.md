# Iteration 608 — K3 Mumford–Tate groups and generalized Kummer BBF lattices

The unrestricted rational Hodge conjecture is not claimed. Markman and
O'Grady are applicability flags, not proofs reproduced here.

## Mumford–Tate of the laboratory K3 surfaces

Zarhin: \(\mathrm{End}_{\mathrm{Hdg}}(T)\) is a field \(E\), and \(T\) is
irreducible as an \(E\)-Hodge structure. For a projective K3 the cup
product gives signature \((3,19)\) on \(H^2\), split as
\(\mathrm{NS}\) of signature \((1,\rho-1)\) and \(T\) of signature
\((2,20-\rho)\).

On \(S_3\), \(\rho=10\) and \(E=\mathbb Q\). Then \(T\) has rank 12 and
signature \((2,10)\). The derived Mumford–Tate group is the special
orthogonal group of this quadratic space; over \(\mathbb R\) it is
\(\mathrm{SO}(2,10)\). The Néron–Severi discriminant \(-64\) is the
iteration-602 value; \(|\mathrm{disc}\,T|=64\) because \(H^2\) is
unimodular.

On the Fermat quartic, \(\rho=20\) and \(E=\mathbb Q(i)\). Then \(T\) has
rank 2 and signature \((2,0)\), a one-dimensional Hermitian space over
\(\mathbb Q(i)\). The derived Mumford–Tate group is the norm-1 torus,
real points \(U(1)\).

## The product \(S_3\times F\)

The transcendental Hodge structures are not isomorphic: ranks \(12\neq 2\)
and endomorphism fields \(\mathbb Q\neq\mathbb Q(i)\). Hence
\(\mathrm{Hom}_{\mathrm{Hdg}}(T,T')=0\). The product formula gives
\[
\dim H^{2,2}(S_3\times F)=2+\rho\rho'+0=2+10\cdot 20=202.
\]
Künneth plus Lefschetz \((1,1)\) is the same count: two point classes and
\(\mathrm{NS}\boxtimes\mathrm{NS}\). There are no extra correspondences.
All 202 classes are algebraic. Betti number
\(b_4=1+22\cdot 22+1=486\).

## BBF lattices

For a hyperkähler fourfold the Beauville–Bogomolov–Fujiki form is an
integral quadratic form on \(H^2\).

On \(S^{[2]}\),
\[
H^2(S^{[2]},\mathbb Z)\simeq H^2(S,\mathbb Z)\oplus\langle\delta\rangle,
\qquad(\delta,\delta)=-2(n-1)=-2\quad(n=2).
\]
The K3 lattice is \(U^3\oplus E_8(-1)^2\), even unimodular of signature
\((3,19)\). Gram determinants: \(\det U=-1\), \(\det E_8=1\), product
\(-1\). Orthogonal sum with \(\langle-2\rangle\) has absolute discriminant
\(2\). Signature \((3,20)\), rank 23. Fujiki constant
\((2n)!/(n!\,2^n)=3\). Hodge numbers:
\(h^{1,1}=21\), \(h^{2,2}=232\), \(b_4=276\).

On \(K_2(A)\),
\[
H^2(K_2(A),\mathbb Z)\simeq H^2(A,\mathbb Z)\oplus\langle\delta\rangle,
\qquad(\delta,\delta)=-2(n+1)=-6\quad(n=2).
\]
\(H^2(A,\mathbb Z)\simeq U^3\) of signature \((3,3)\). The \(7\times 7\)
Gram determinant is \(6\). Signature \((3,4)\). Fujiki constant \(9\).
Hodge numbers: \(h^{1,1}=5\), \(h^{2,1}=4\), \(h^{2,2}=96\), \(b_3=8\),
\(b_4=108\), Euler number \(108\).

For \(A=E\times E\) with \(E:y^2=x^3-x\), \(\rho(A)=4\) and
\(T(A)\) has rank 2 with \(\mathrm{End}=\mathbb Q(i)\). Then
\(K_2(A)\) has Picard rank \(5\) and the same transcendental lattice.
The exceptional class \(\delta\) is algebraic. This geometry lives on a
hyperkähler fourfold and does not supply a cycle on a non-split abelian
fourfold of Weil type.

## Weil lifts

Markman's theorem (citation) produces algebraic cycles for Weil classes
of Hermitian discriminant \(1\) from \(K3^{[2]}\) geometry. The split
member \(E^4\) is already algebraic in this laboratory by Hom-divisor
cups. \(K_2(E\times E)\) starts from a split abelian surface and likewise
cannot produce a non-norm Hermitian class.

A BBF discriminant is an integer invariant of an IHS lattice. It is not
a class in \(\mathbb Q^\times/N_{K/\mathbb Q}(K^\times)\). Disc \(2\) of
\(K3^{[2]}\) coinciding with Hermitian det \(2\) is not a lift. Disc
\(6\) of \(K_2\) does not clear Hermitian det \(5\) on
\(\mathbb Q(\sqrt{-2})\).

## Negative controls

Ten wrong BBF inputs are rejected: Kummer \((\delta,\delta)=-6\) or rank
\(7\) or disc \(6\) or signature \((3,4)\) placed on \(K3^{[2]}\), and
the reverse; K3-surface signature \((3,19)\) on a fourfold; unimodular
fourfold lattice; \((\delta,\delta)=-4\) for \(K_2\).

## Verifiers

```text
python3 research/scripts/verify_608.py
```
