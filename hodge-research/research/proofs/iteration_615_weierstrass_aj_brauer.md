# Iteration 615 — Weierstrass, \(J^2\), Brauer

The unrestricted rational Hodge conjecture is not claimed. No algebraic
cycle is constructed on a remaining Weil fourfold.

## Disc-4 Weierstrass

Let \(A=t^6\), \(B=t^5\). Then
\[
\Delta=-16(4A^3+27B^2)=-16 t^{10}(4t^8+27).
\]
Tate at \(0\): \(v(A)=6\), \(v(B)=5\), \(v(\Delta)=10\) gives
\(\mathrm{II}^*\) (\(E_8\)). At infinity, \(A_\infty=s^2\), \(B_\infty=s^7\),
\(v(\Delta_\infty)=6\) gives \(\mathrm{I}_0^*\) (\(D_4\)). The factor
\(4t^8+27\) is square-free of degree 8 and coprime to \(A,B\), hence eight
geometric \(\mathrm{I}_1\). Euler number \(10+6+8=24\). Shioda–Tate trivial
lattice \(U\oplus E_8\oplus D_4\) has rank 14 and det 4, matching
`even_ns()` of iteration 612. If MW has rank \(>0\) then \(\rho>14\) and
\(T\) drops below rank 8, missing type \((1,3)\). MW=0 is not proved
(`HC-616-disc4-mw-sections`).

## ADE frames

An MW=0 Jacobian elliptic K3 of NS rank 14 has root lattice of rank 12
whose discriminant equals \(\lvert\det\mathrm{NS}\rvert\). Enumeration of
ADE tuples:

- det 4: \(E_8\oplus D_4\) and \(D_{12}\).
- det 64: includes \(D_4^3\) (three \(\mathrm{I}_0^*\)) and others.
- det 2500: **empty**. No product of \(A_n,D_n,E_6,E_7,E_8\) discriminants
  of total rank 12 equals \(2^2 5^4\). A Jacobian MW=0 model cannot realize
  the \(\mathbb Q(\sqrt{-5})\) even NS.

## Griffiths infinitesimal invariant

\(J^2=H^3_{\mathbb C}/(F^2 H^3+H^3_{\mathbb Z})\) has dimension
\(h^{3,0}+h^{2,1}=4+24=28\). Picard–Lefschetz \(N\) has ranks
\(\mathrm{im}\,N|_{H^1}=1\), \(\mathrm{im}\,N|_{\bigwedge^3}=15\),
\(\mathrm{im}\,N|_{\bigwedge^4}=20\). For each remaining field,
\(N(W_K)\) has rank 2, so \(W_K\notin\ker N\): topological monodromy.
On the interior of the Weil Shimura variety \(W_K\) is Hodge-flat
(infinitesimal invariant 0). The class never defines a holomorphic
normal function on the nearby \(J^2\), so the transcendental Abel–Jacobi
obstruction is not engaged for this \(N\).

## Brauer class and Mukai

\(B=(-d,\det)_{\mathbb Q}\) is non-split of order 2 in \(\mathrm{Br}(\mathbb Q)\).
Over \(\mathbb Q(\sqrt{-d})\) the slot \(-d\) is a square, so \(B\) splits;
similarly over \(\mathbb Q(\sqrt{\det})\). That cover is \(\mathrm{Spec}\,K\).
A 2-isogeny does not make \(\det\) a norm from \(K\). Mukai pairing
\(\langle(r,c,s),(r,c,s)\rangle=c^2-2rs\) equals 2 for \(v=(1,0,-1)\), the
spherical class of Markman disc 1, not discs 5, 3, 2.

Huybrechts–Stellari (twisted K3 equivalences) and O'Grady (moduli of
sheaves / EPW sextics) are citations and do not cover remaining Weil.

## Verifiers

```text
python3 research/scripts/verify_615.py
```
