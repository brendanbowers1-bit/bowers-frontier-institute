# Iteration 611 — van Geemen half-twist of remaining Weil fourfolds

The unrestricted rational Hodge conjecture is not claimed. No algebraic
cycle is constructed.

## The construction

Let \(V=H^1(A,\mathbb Q)\) for a polarized abelian fourfold of Weil type
for \(K=\mathbb Q(\sqrt{-d})\). Then \(\dim_{\mathbb Q}V=8\). After
extending scalars, \(V_{\mathbb C}=V_+\oplus V_-\) are the
\(\pm\sqrt{-d}\) eigenspaces, each of complex dimension \(4\). Weil type
means
\[
\dim(V_+\cap V^{1,0})=2.
\]
van Geemen’s half-twist is the weight-2 Hodge structure on the same
underlying \(\mathbb Q\)-space with
\[
F^2V(1/2)=V_+\cap V^{1,0}.
\]
Hence \(h^{2,0}=2\), \(h^{0,2}=2\), \(h^{1,1}=4\).

A K3 surface, a hyperkähler fourfold of \(K3^{[2]}\) type, and a
generalized Kummer fourfold \(K_2(A)\) all have \(h^{2,0}=1\). The
half-twist of a remaining Weil member is therefore not of those types.

## Polarization

The Riemann form \(E\) of a diagonal Hermitian polarization
\((a_0,a_1,a_2,a_3)\) and the action \(\iota=\sqrt{-d}\) give the
symmetric form \(B(x,y)=E(x,\iota y)\). On each elliptic factor this is
\(\langle a_j, a_j d\rangle\). For every remaining member (Hermitian
signatures \((2,2)\)) one obtains a rank-\(8\) form of signature
\((4,4)\), disc square-class \(1\), odd, Hasse \(c_2=-1\).

Hilbert symbols are the standard ones, including
\((-1,-1)_2=-1\) and \((-1,-1)_p=1\) for odd \(p\). The product of Hasse
invariants at infinity and the primes dividing \(2\det B\) is \(1\).

## Comparison with lab lattices

Quadratic spaces over \(\mathbb Q\) are classified by rank, signature,
disc square-class, and Hasse invariants. The remaining half-twist spaces
match none of \(T(S_3)\), \(T(F)\), the BBF lattice of \(K3^{[2]}\), or
the BBF lattice of \(K_2\).

## The \(K_2\) hyperplane

An indefinite form of rank \(\ge 5\) represents \(6\). For a vector of
square \(6\), Witt’s formula gives \(v^\perp\) of rank \(7\), signature
\((3,4)\), disc class \(6\). Those are the coarse invariants of \(K_2\).
The Hasse invariant at \(2\) is \(+1\) on \(v^\perp\) and \(-1\) on
\(U^3\oplus\langle-6\rangle\). The spaces are not isometric over
\(\mathbb Q\). Integer discriminant coincidence is not an isometry.

The BBF lattices of \(K3^{[2]}\) and \(K_2\) are even. The trace form
above is odd. That is an integral obstruction in addition to the
rational one.

## Type \((1,3)\)

If instead \(\dim(V_+\cap V^{1,0})=1\), the half-twist has \(h^{2,0}=1\)
and signature \((2,6)\). That is K3 type of rank \(8\), with
\(\mathrm{End}\supset K\) and Mumford–Tate of unitary type \(U(1,3)\).
It is not the Hodge structure of a remaining Weil fourfold, and it does
not match \(T(S_3)\) or \(T(F)\).

## Scope

Algebraicity of remaining \(W_K\) is open. The half-twist is not a
correspondence onto a lab K3 or IHS fourfold.

## Verifiers

```text
python3 research/scripts/verify_611.py
```
