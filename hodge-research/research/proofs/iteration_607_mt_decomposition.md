# Iteration 607 — SU(2,2) decomposition of \(H^4\) for Weil fourfolds

The unrestricted rational Hodge conjecture is not claimed. Algebraicity
of \(W_K\) off the split discriminant-\(1\) model is not claimed.
Named theorems of Schoen, Moonen–Zarhin, and Markman are used as
applicability flags, not as proofs reproduced here.

## Hodge numbers of an abelian fourfold

Let \(A\) be a complex abelian fourfold. Then
\(H^1(A,\mathbb Q)\) has dimension \(8\), and
\[
\dim H^4(A,\mathbb Q)=\binom{8}{4}=70,\qquad
h^{2,2}=\binom{4}{2}^2=36,\qquad
h^{4,0}=1,\qquad h^{3,1}=\binom{4}{3}\binom{4}{1}=16.
\]
These integers are independent of End and of Weil type.

## Mumford–Tate group and the two summands

A general polarized abelian fourfold of Weil type for an imaginary
quadratic field \(K\) has Mumford–Tate group with derived group
\(\mathrm{SU}(V,\Phi)\simeq\mathrm{SU}(2,2)\) over \(\mathbb R\), where
\(V=H^1\) is four-dimensional over \(K\) and \(\Phi\) is a \(K\)-Hermitian
form of signature \((2,2)\).

The Lefschetz class \(h\) is the class of \(\Phi\). Its square \(h^2\)
spans the image of \(\mathrm{Sym}^2\mathrm{NS}\) when \(\rho=1\). The
Weil plane \(W_K=\bigwedge^4_K V\) is the restriction of scalars of the
top exterior power. Because \(\det\mathrm{SU}=1\), this is the trivial
representation of \(\mathrm{SU}(V,\Phi)\), two-dimensional over
\(\mathbb Q\).

On the generic member the rational Hodge classes of type \((2,2)\) that
are invariant under the derived Mumford–Tate group are therefore
\[
\langle h^2\rangle\oplus W_K
\]
of dimensions \(1+2=3\). Moonen–Zarhin identify the exceptional classes
on abelian fourfolds of Weil type with this Weil plane; that
identification is a citation.

## Exact checks in this laboratory

For each of \(d\in\{1,2,3,5\}\) the eigenwedge expansion of
\(\det H_\sigma\) produces a rank-\(2\) plane of type \((2,2)\). The
polarization square \(h^2\) is rank \(1\) and is not in that plane, so
the sum has dimension \(3\). Polarization products
\(\omega_j\cup\omega_k\) do not contain \(W_K\).

A diagonal element \(\mathrm{diag}(-1,-1,1,1)\) of \(\mathrm{SU}(V,\Phi)\)
has four block norms \(1\) and acts on \(\bigwedge^4\mathbb Q^8\)
preserving both summands. For \(K=\mathbb Q(i)\) a second element
\(\mathrm{diag}(i,-i,1,1)\) does the same; its \(K\)-determinant is
\(i\cdot(-i)=1\).

The Hermitian discriminant class in
\(\mathbb Q^\times/N_{K/\mathbb Q}(K^\times)\) is a rational norm if and
only if the type is split. Search for \(x^2+dy^2=n t^2\) and a
Legendre-symbol descent agree: disc \(1\) is a norm, discs \(5,2,2,3\)
are not.

## Geometric realization

On split \(E^4\), \(K=\mathbb Q(i)\), disc \(1\), the Hom-divisor identity
of iteration 605 exhibits \(W_K\) as an algebraic cycle. That is the
only cycle constructed in this laboratory.

Schoen's theorem applies to \(\mathbb Q(i)\) at disc \(1\) and to
\(\mathbb Q(\sqrt{-3})\) at every disc. Markman's theorem applies at
disc \(1\) (via \(K3^{[2]}\) / hyperkähler deformations). Neither
construction is reproduced here except the split Hom-cups.

The same Hom-cups, viewed as 4-vectors in \(\bigwedge^4\mathbb Q^8\),
fail to lie in \(W_K\) for \(K=\mathbb Q(\sqrt{-2})\),
\(\mathbb Q(\sqrt{-3})\), and \(\mathbb Q(\sqrt{-5})\). That is an
explicit negative control. Two further candidates — polarization
products and the naive even-basis wedge \(e_0\wedge e_2\wedge e_4\wedge e_6\)
— also miss. The all-plus eigenwedge is type \((4,0)\), not Weil type.

For \(\mathbb Q(i)\) disc \(3\) the abstract 4-vectors coincide with
disc \(1\), because they depend on the \(K\)-action, not on \(\Phi\).
The Hom-divisors of \(E^4\) are not cycles on a non-isogenous fourfold
of discriminant \(3\).

## Verifiers

```text
python3 research/scripts/verify_607.py
```
