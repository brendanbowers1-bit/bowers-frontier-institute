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

## Verifiers

```text
python3 research/scripts/verify_605.py
```
