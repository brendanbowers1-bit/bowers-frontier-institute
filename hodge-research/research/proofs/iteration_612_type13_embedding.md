# Iteration 612 — Nikulin embedding of type (1,3) and IHS barriers

The unrestricted rational Hodge conjecture is not claimed. No algebraic
cycle is constructed on a remaining Weil fourfold.

## Type (1,3) Hodge structure

Let \(V=H^1(A,\mathbb Q)\) have dimension 8 and a \(K\)-action of type
\((1,3)\). van Geemen’s half-twist has
\[
h^{2,0}=\dim(V_+\cap V^{1,0})=1,
\]
so Hodge numbers \((1,6,1)\) on rank 8. The trace form
\(B(x,y)=E(x,\sqrt{-d}\,y)\) with Hermitian signature \((1,3)\) is
\(\mathrm{diag}(1,d,-1,-d,-1,-d,-1,-d)\). For \(d=1,2,5\) this is
odd of signature \((2,6)\) and disc square-class 1, and is isometric
over \(\mathbb Q\) to \(I_{2,6}\).

## Even model

The even sublattice of an odd unimodular lattice of this signature has
index 2 and determinant 4. An explicit even lattice in the same
\(\mathbb Q\)-class is
\[
T=U\oplus U\oplus D_4(-1).
\]
Smith form \((1^6,2,2)\): \(A_T\simeq(\mathbb Z/2)^2\), \(\ell(A_T)=2\).
Even unimodular lattices of signature \((2,6)\) do not exist, because
\(2-6\not\equiv 0\pmod 8\).

## Nikulin embedding

Let \(\Lambda=\mathrm{II}_{3,19}\). For an even lattice of signature
\((2,6)\) one has \(\delta=22-8=14\). Nikulin’s criterion (1979,
Theorem 1.12.4) gives a primitive embedding once
\(\delta\ge\ell(A_T)+2\). Here \(14\ge 4\), so the 2-adic glue
conditions are vacuous. The embedding is unique up to
\(O(\Lambda)\) because \(\ell\le\delta-2\). The orthogonal complement
has signature \((1,13)\) and the same absolute discriminant 4; it is
realized as
\[
\mathrm{NS}=U\oplus E_8(-1)\oplus D_4(-1).
\]
Both \(T\) and \(\mathrm{NS}\) are even; \(\lvert\det T\rvert=\lvert\det\mathrm{NS}\rvert=4\).

Period-map surjectivity (global Torelli) would supply a complex
projective K3 with this transcendental lattice. That existence is a
citation, not a Weierstrass equation in this laboratory. Kuga–Satake of
\(T\) is an abelian variety of dimension \(2^{8-2}=64\). Algebraicity of
Kuga–Satake for projective K3s is a citation (André, Deligne). Neither
statement produces a cycle on a remaining Weil fourfold of type (2,2).

## Remaining Weil members, not IHS

The three remaining members of iteration 610 still have Weil type
(2,2). Their half-twists have Hodge numbers \((2,4,2)\) and signature
\((4,4)\), Hasse \(c_2=-1\). Irreducible holomorphic symplectic
manifolds have \(h^{2,0}=1\) and Beauville–Bogomolov–Fujiki lattice of
signature \((3,b_2-3)\). In particular:

- OG6 has \(b_2=8\) but signature \((3,5)\) and disc 3
  (\(U^3\oplus A_2(-1)\)).
- OG10 has \(b_2=24\), signature \((3,21)\), disc 3.
- \(K3^{[n]}\) has \(b_2=23\); \(K_n(A)\) has \(b_2=7\).
- \(\mathrm{II}_{4,4}=U^4\) has signature \((4,4)\) and \(c_2=+1\), so
  is not isometric over \(\mathbb Q\) or \(\mathbb Q_2\) to the Weil
  half-twist. Residue primes contribute further Hasse mismatches
  (\(c_3=-1\) for \(\mathbb Q(i)\); \(c_5=-1\) for the other two).
- \(A^{[n]}\) is not IHS; the associated IHS is a generalized Kummer.
- Prym–Tyurin varieties are weight 1.
- A cover of an IHS that remains IHS still has \(h^{2,0}=1\).

Integer discriminant coincidence is not an isometry. Odd versus even is
a \(\mathbb Z_2\) obstruction in addition to Hasse–Minkowski.

## Scope

Algebraicity of remaining \(W_K\) is open. The type-(1,3) embedding
does not settle Weil type (2,2).

## Verifiers

```text
python3 research/scripts/verify_612.py
```
