# Iteration 606 — non-split Weil discriminants and negative controls

The unrestricted rational Hodge conjecture is not claimed. Algebraicity of
the Weil class off the split discriminant-\(1\) model is not claimed.

## Dimension and Hodge type

Let \(K=\mathbb Q(\sqrt{-d})\) and let \(H\) be a four-dimensional
\(K\)-vector space (eight-dimensional over \(\mathbb Q\)). Then
\[
\dim_{\mathbb Q}W_K
=\dim_{\mathbb Q}\bigwedge{}^4_K H
=[K:\mathbb Q]\cdot 1=2.
\]
This is method B. Method A expands \(\det H_\sigma\) in \(\bigwedge^4\mathbb Q^8\)
and computes the rank of the real and imaginary parts; the rank is \(2\)
for \(d=1,2,3,5\).

A choice of Weil signs \((\varepsilon_0,\varepsilon_1,\varepsilon_2,\varepsilon_3)\in\{\pm1\}^4\)
puts the \(+\sqrt{-d}\)-eigenspace of factor \(j\) in Hodge type \((1,0)\)
or \((0,1)\) according to the sign. The bidegree of the determinant is
\((p,q)\) with \(p=\#\{j:\varepsilon_j=+1\}\) and \(q=4-p\). Weil type is
exactly \((2,2)\). The laboratory signs are \((+,+,-,-)\).

## Three non-split discriminants

A diagonal \(K\)-Hermitian form \(\mathrm{diag}(1,1,-1,-\delta)\) has
discriminant \(\delta\) in \(\mathbb Q^\times/\mathrm{Nm}(K^\times)\). The
class is split if and only if \(\delta\) is a rational norm from \(K\).

| Field | Hermitian | \(\delta\) | Split? | Residue obstruction |
| --- | --- | --- | --- | --- |
| \(\mathbb Q(\sqrt{-2})\) | \((1,1,-1,-5)\) | \(5\) | no | \((-2/5)=-1\), \(p=5\) divides \(\delta\) |
| \(\mathbb Q(\sqrt{-3})\) | \((1,1,-1,-2)\) | \(2\) | no | \((2/3)=-1\), \(p=3\mid d\) |
| \(\mathbb Q(\sqrt{-5})\) | \((1,1,-1,-2)\) | \(2\) | no | \((2/5)=-1\), \(p=5\mid d\) |

Two methods that \(\delta\) is not a norm: exhaustive search for
\(x^2+d y^2=\delta t^2\), and a Legendre-symbol descent. They agree.

On each of these, \(W_K\) is still rank \(2\) of type \((2,2)\), and still
outside the span of the six polarization products \(\omega_j\wedge\omega_k\).
The Hom-divisor cup of iteration 605 cannot start: a product of CM elliptic
curves with this \(K\)-action has Hermitian discriminant a norm.

The same break occurs for \(K=\mathbb Q(i)\) at the next class \(\delta=3\)
(\(3\equiv 3\pmod 4\), \((-1/3)=-1\)).

## Negative controls

The signatures \((4,0)\), \((3,1)\), \((1,3)\), \((0,4)\) produce a
rank-\(2\) plane of the wrong Hodge type. The harness rejects all sixteen
combinations of these signatures with \(d\in\{1,2,3,5\}\). The genuine
Weil signature on discriminant \(1\) is still accepted.

## Verifiers

```text
python3 research/scripts/verify_606.py
```
