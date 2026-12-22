# Iteration 605 — the product formula for Hodge classes on K3 × K3

The unrestricted rational Hodge conjecture is not claimed.

## Statement

Let \(S\) and \(S'\) be complex projective K3 surfaces, with Néron–Severi
ranks \(\rho,\rho'\) and transcendental Hodge structures \(T,T'\). Then

\[
\dim_{\mathbb Q}H^{2,2}(S\times S',\mathbb Q)
= 2 + \rho\rho' + \operatorname{rank}_{\mathbb Q}\operatorname{Hom}_{\mathrm{Hdg}}(T,T').
\]

## Proof of the formula

K3 surfaces have vanishing \(H^1\). Künneth therefore gives
\(H^2(S\times S')=H^2(S)\oplus H^2(S')\) and

\[
H^4(S\times S')
= H^4(S)\oplus\bigl(H^2(S)\otimes H^2(S')\bigr)\oplus H^4(S').
\]

The two point classes span the \(H^4(S)\oplus H^4(S')\) Hodge summand of
type \((2,2)\). On the middle Künneth factor, Lefschetz \((1,1)\) splits
\(H^2= \mathrm{NS}\oplus T\), and mixed Hom-spaces
\(\operatorname{Hom}_{\mathrm{Hdg}}(\mathrm{NS},T')\) and
\(\operatorname{Hom}_{\mathrm{Hdg}}(T,\mathrm{NS}')\) vanish because
\(T_{\mathbb Q}\cap H^{1,1}=0\). What remains is
\(\mathrm{NS}\boxtimes\mathrm{NS}'\) of dimension \(\rho\rho'\) and
\(\operatorname{Hom}_{\mathrm{Hdg}}(T,T')\).

Zarhin: \(\mathrm{End}_{\mathrm{Hdg}}(T)\) is a field \(E\), totally real
or CM, and \(T\) is irreducible as an \(E\)-Hodge structure. A morphism of
irreducibles is zero or an isomorphism, so
\(\operatorname{Hom}_{\mathrm{Hdg}}(T,T')\) is zero unless \(T\simeq T'\),
in which case it equals \(E\) and has \(\mathbb Q\)-rank \([E:\mathbb Q]\).
Real multiplication and CM are the two possibilities for \(E\); both are
fed into the formula as this degree.

## Regression integers

| Variety | \(\rho\) | \(\mathrm{End}\) | Hom rank | Hodge classes |
| --- | --- | --- | --- | --- |
| \(S_3\times S_3\) | 10 | \(\mathbb Q\) | 1 | \(2+10^2+1=103\) |
| \(S_3\times S_3\times\mathbb P^1\) | 10 | \(\mathbb Q\) | 1 | \(103+20=123\) |
| same, false RM by \(\mathbb Q(\mu)\) | 10 | degree 4 | 4 | \(106+20=126\) |
| Fermat \(\times\) Fermat | 20 | \(\mathbb Q(i)\) | 2 | \(2+20^2+2=404\) |

The difference \(126-123=3\) is the three non-identity embeddings of
\(\mathbb Q(\mu)\). The library `src/hodge_lab/product_formula.py` recomputes
these four integers and the error-3 identity. A change that reintroduces
degree-4 RM on \(S_3\), or that hard-codes 126 as the fivefold count, fails
CI.

On \(S\times S\times\mathbb P^1\) the extra summand is
\(\mathrm{NS}(S\times S)=\mathrm{NS}(S)\oplus\mathrm{NS}(S)\) of rank
\(2\rho\), because odd cohomology of \(S\times S\) vanishes.

## Algebraicity

Lefschetz \((1,1)\) supplies the point classes and \(\mathrm{NS}\boxtimes\mathrm{NS}\).
The identity correspondence supplies \(\mathrm{End}_{\mathrm{Hdg}}=\mathbb Q\)
on \(S_3\times S_3\). The graph of \((X:Y:Z:W)\mapsto(iX:Y:Z:W)\) supplies
\(\mathbb Q(i)\) on Fermat \(\times\) Fermat. Buskin's theorem (not proved
here) says every Hodge isometry of K3 transcendental lattices is algebraic;
the laboratory uses it only as a citation, not as a verified claim.

## Discriminant 1 on the split fourfold \(E^4\)

Let \(E:y^2=x^3-x\), so \(\mathrm{End}(E)=\mathbb Z[i]\), and let
\(A=E^4\) with Weil action \(\varphi(i)=(i,i,-i,-i)\). This is of Weil
type for \(K=\mathbb Q(i)\) with Hermitian discriminant \(1\). The
\(+\mathrm i\)-eigenspace \(H_\sigma\) is four-dimensional over \(\mathbb C\),
split as two of type \((1,0)\) and two of type \((0,1)\). The determinant
\(\det H_\sigma\) is therefore of type \((2,2)\). Its real and imaginary
parts span a rank-\(2\) \(\mathbb Q\)-plane \(W_K\subset H^4(A,\mathbb Q)\).

The same plane is equal, as spanning \(4\)-vectors in \(\bigwedge^4\mathbb Q^8\),
to the cup-product combination of Hom-divisors
\[
\begin{aligned}
w_{\mathrm{re}}
&= -[\mathrm{id}_{01}]\cup[\mathrm{id}_{23}]
+[\mathrm i_{01}]\cup[\mathrm i_{23}]
-2[\mathrm{id}_{02}]\cup[\mathrm{id}_{13}],\\
w_{\mathrm{im}}
&= [\mathrm{id}_{01}]\cup[\mathrm i_{23}]
+[\mathrm i_{01}]\cup[\mathrm{id}_{23}]
+2[\mathrm{id}_{02}]\cup[\mathrm i_{13}].
\end{aligned}
\]
Each factor is the class of a graph of an endomorphism of \(E\), hence
algebraic. Thus \(W_K\) is algebraic on this split model. It does not lie
in the span of the six polarization products \(\omega_j\wedge\omega_k\).
Together with \(h^2\) it is three-dimensional, matching the Hodge number of
a general Weil fourfold.

This is Schoen's / Markman's discriminant-\(1\) algebraicity on one
explicit split member. It is not the general member of the family, and it
is not the unrestricted Hodge conjecture.

## Verifiers

```text
python3 research/scripts/verify_605.py
```
