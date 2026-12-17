# Iteration 604 — self-contained account of \(S_3\times S_3\), the fivefold count, and a CM product

The unrestricted rational Hodge conjecture is not claimed.

## 1. The Néron–Severi lattice of \(S_3\)

Let \(P(z)=z^4-4z^2+2\) and
\[
S_3:\quad y^2=x^3-3\cdot 3^2 u^2 x+u^3\bigl(P(u-2)^2-2\cdot 3^3\bigr),
\]
the minimal resolution of this Weierstrass model. Theorem B of iteration 595
gives Kodaira fibres \(I_0^*+4I_2+8I_1+II\) and a trivial lattice
\[
\mathrm{NS}_{\mathrm{triv}}=U\oplus D_4(-1)\oplus A_1(-1)^4
\]
of rank 10 and discriminant \(-64\). The Gram matrix of this lattice is
checked in CI (leading minors of the \(D_4\) Cartan matrix, \(\det=-64\)).

Good reductions at \(p=7,11,17\) each have geometric Picard number 14
(iterations 597–599). Van Luijk comparison of Artin–Tate discriminants
\(\mathrm{Disc}_7\equiv -1\) and \(\mathrm{Disc}_{17}\equiv -17\) yields
\(\rho(S_3/\mathbb C)\le 13\) (iteration 600). Elsenhans–Jahnel Galois
modules at \(p=11\), whose extra characteristic polynomial \(T^4+11^4\) is
irreducible over \(\mathbb Q\), restrict the extra rank over \(\mathbb C\) to
\(\{0,4\}\). Van Luijk excludes 14, so
\[
\rho(S_3/\mathbb C)=10.
\]
The trivial lattice is the full geometric Néron–Severi lattice. The
transcendental lattice \(T=\mathrm{NS}^\perp\subset H^2(S_3,\mathbb Q)\) has
rank \(22-10=12\) and signature \((2,10)\).

These integers are re-checked by `verify_602.py` and by the rank table of
this iteration.

## 2. \(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q\)

Zarhin: the Hodge endomorphism algebra of a Hodge structure of K3 type is a
field, totally real or CM. André, *Publ. IHÉS* **83** (1996): Hodge classes
on K3 surfaces and motivated classes on their products are absolute Hodge,
so \(\mathrm{End}_{\mathrm{Hdg}}(T)\) commutes with Frobenius on
\(T_{\mathrm{\acute et}}\).

At \(p=11\) the characteristic polynomial of Frobenius on the rank-12
lattice \(T_{\mathrm{\acute et}}\) is
\[
(T^4+11^4)\,C_{11}(T),\qquad C_{11}=T^8+3993\,T^4+11^8,
\]
both factors irreducible and coprime. Thus \(T_{\mathrm{\acute et}}=V_4\oplus V_8\)
as \(\mathbb Q[\mathrm{Frob}]\)-modules. A field \(D\subset\mathrm{End}_{\mathrm{Hdg}}(T)\)
acts invertibly on both summands, hence embeds in
\(\mathbb Q(\zeta_8)=\mathbb Q(i,\sqrt{2})\) and in \(K_{11}=\mathbb Q[T]/(C_{11})\).
Over every proper subfield of \(\mathbb Q(\zeta_8)\), and over
\(\mathbb Q(\mu)\), \(\mu=\zeta_{16}+\zeta_{16}^{-1}\), the octic \(C_{11}\)
remains irreducible. Therefore \(D=\mathbb Q\).

In particular there is no real multiplication by \(\mathbb Q(\mu)\) on
\(T_{\mathbb Q}\). The dihedral correspondence of Theorem A is defined over
\(\mathbb Q(\mu)\) and acts on \(H^{2,0}\) by \(\mu\); after extending
scalars it is the scalar \(\mu\) on \(T\), not a \(\mathbb Q\)-linear
endomorphism of degree 4.

This is re-checked by `verify_603.py`.

## 3. Hodge classes on \(S_3\times S_3\)

K3 surfaces have vanishing \(H^1\). Künneth therefore gives
\[
H^2(S\times S)=H^2(S)\oplus H^2(S),
\]
so \(\mathrm{NS}(S\times S)=\mathrm{NS}(S)\oplus\mathrm{NS}(S)\) of rank 20,
and
\[
H^{2,2}(S\times S,\mathbb Q)
=\mathbb Q[\mathrm{pt}\times S]\oplus\mathbb Q[S\times\mathrm{pt}]
\oplus(\mathrm{NS}\boxtimes\mathrm{NS})
\oplus\mathrm{End}_{\mathrm{Hdg}}(T).
\]
Mixed terms \(\mathrm{Hom}_{\mathrm{Hdg}}(\mathrm{NS},T)\) vanish because
\(T_{\mathbb Q}\cap H^{1,1}=0\). With \(\rho=10\) and
\(\dim\mathrm{End}_{\mathrm{Hdg}}(T)=1\),
\[
\dim_{\mathbb Q}H^{2,2}(S\times S,\mathbb Q)=2+10^2+1=103.
\]
The two point classes, the \(100\) products of curves, and the diagonal are
algebraic. There is no remaining rational Hodge class on \(S_3\times S_3\).
This is the Hodge conjecture for this fourfold. It is not the unrestricted
conjecture.

## 4. The synthetic fivefold count 126

Iteration 595 recorded an unreproduced count \(\dim\mathrm{Hdg}^4=126\) on a
synthetic fivefold from the missing archives 526–594. The unique product
fivefold built from \(S_3\times S_3\) that produces this integer under a
degree-4 real-multiplication hypothesis is \(X=S_3\times S_3\times\mathbb P^1\).

Odd cohomology of \(S\times S\) vanishes, so
\[
H^4(X)=H^4(S\times S)\oplus H^2(S\times S)\otimes H^2(\mathbb P^1).
\]
Hodge classes of type \((2,2)\) in \(H^4(X)\) are therefore
\[
H^{2,2}(S\times S,\mathbb Q)\;\oplus\;\mathrm{NS}(S\times S),
\]
of dimension \(103+20=123\) once \(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q\).

If instead \(\dim\mathrm{End}_{\mathrm{Hdg}}(T)=4\), the same formula yields
\(106+20=126\). That was the archived count. It assumed real multiplication
by \(\mathbb Q(\mu)\), which Section 2 falsifies. The three extra classes
are the non-identity embeddings of \(\mathbb Q(\mu)\); they are not rational
Hodge classes. The falsification registry records \(126\to 123\).

## 5. A CM product: the Fermat quartic

Let \(F\subset\mathbb P^3\) be \(X^4+Y^4+Z^4+W^4=0\). This is a K3 surface.
It contains 48 lines, one for each pairing of the four coordinates into two
pairs and each pair of fourth roots of \(-1\). Each line meets 14 others.
The \(48\times 48\) Gram matrix with \(-2\) on the diagonal and \(1\) at
incidences has rank 20, so these lines span \(\mathrm{NS}(F)\) of rank 20
and \(T(F)\) has rank 2.

The automorphism \(\psi:(X:Y:Z:W)\mapsto(iX:Y:Z:W)\) preserves \(F\). In the
chart \(W=1\) the residue form \(\omega=dX\wedge dY/(4Z^3)\) satisfies
\(\psi^*\omega=i\,\omega\). The graph of \(\psi\) is an algebraic cycle
acting as \(i\) on \(H^{2,0}\), so \(\mathbb Q(i)\subset\mathrm{End}_{\mathrm{Hdg}}(T(F))\).
A field of degree 2 acting on a rank-2 Hodge structure is the whole
endomorphism algebra:
\[
\mathrm{End}_{\mathrm{Hdg}}(T(F))=\mathbb Q(i).
\]
On \(F\times F\),
\[
\dim H^{2,2}(F\times F,\mathbb Q)=2+20^2+2=404.
\]
The extra two dimensions are spanned by the diagonal and the graph of
\(\psi\), both algebraic. Exceptional Hodge classes coming from CM are
generated by known algebraic cycles on this product.

## 6. Pre-registered test, not a counterexample

The class \(w_K\) on a general abelian fourfold of Weil type for
\(K=\mathbb Q(i)\) is a Hodge class of type \((2,2)\) which, by the
definition of Weil type, does not lie in the span of products of divisor
classes. No cycle representing \(w_K\) is constructed here. The test
`HC-604-Weil` is pre-registered as open. It is not a counterexample to the
Hodge conjecture.

## Verifiers

```text
python3 research/scripts/verify_604.py
```

Stdlib checks recompute the \(S_3\) lattice, the \(103/123/126\) arithmetic,
the Fermat line Gram rank, the rank table, and the two registries. Sympy
checks the Fermat pullback \(\psi^*\omega=i\omega\). The table script
recomputes the Hodge-number/rank table for iterations 595–604 and fails on
regression.
