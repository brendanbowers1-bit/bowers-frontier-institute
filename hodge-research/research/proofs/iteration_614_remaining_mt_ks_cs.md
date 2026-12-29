# Iteration 614 — remaining Weil obstruction analysis

The unrestricted rational Hodge conjecture is not claimed. No algebraic
cycle is constructed on a remaining Weil fourfold.

## Mumford–Tate, Lefschetz, Sato–Tate

Let \(A\) be a generic polarized abelian fourfold of Weil type for
\(K=\mathbb Q(\sqrt{-d})\) with Hermitian form \(\Phi\) of signature
\((2,2)\). Then \(\mathrm{End}^0(A)=K\), the Lefschetz group is the
centralizer \(\mathrm{GU}(V,\Phi)\subset\mathrm{GSp}(H^1)\), and the
generic Mumford–Tate derived group is \(\mathrm{SU}(V,\Phi)\simeq
\mathrm{SU}(2,2)/\mathbb R\). The compact form of \(\mathrm{GU}(2,2)\)
is \(\mathrm{U}(2)\times\mathrm{U}(2)\).

Invariants of \(\mathrm{SU}(2,2)\) in \(H^{2,2}\) that are rational Hodge
classes are
\[
\langle h^2\rangle\oplus W_K,\qquad \dim_{\mathbb Q}=1+2=3.
\]
The first summand is Lefschetz (powers of the polarization). The second
is \(\det_K V\), exceptional in the sense of Moonen–Zarhin. This
decomposition is locked in CI for \(d=1,2,5\).

## Quaternion algebra and twisted Kuga–Satake

Write \(\mathrm{disc}(\Phi)=\det\in\mathbb Q^\times/N_{K/\mathbb Q}(K^\times)\).
The quaternion algebra
\[
B=(-d,\det)_{\mathbb Q}
\]
splits if and only if \(\det\) is a norm from \(K\). Hilbert symbols:

| Member | \(B\) | \((\ ,\ )_\infty\) | \((\ ,\ )_2\) | odd ramification |
| --- | --- | --- | --- | --- |
| \(\mathbb Q(\sqrt{-2})\), det 5 | \((-2,5)\) | \(+1\) | \(-1\) | \(5\) |
| \(\mathbb Q(i)\), det 3 | \((-1,3)\) | \(+1\) | \(-1\) | \(3\) |
| \(\mathbb Q(\sqrt{-5})\), det 2 | \((-5,2)\) | \(+1\) | \(-1\) | \(5\) |
| Split control \(\mathbb Q(i)\), det 1 | \((-1,1)\) | \(+1\) | \(+1\) | none |

A generalized Kuga–Satake module linear over non-split \(B\) is a rank-2
left \(B\)-module of \(\mathbb Q\)-dimension 8, i.e. an abelian fourfold
with quaternion multiplication. The generic remaining member has
\(\mathrm{End}=K\), not \(B\). Hilbert non-split is the same invariant as
the residue obstruction already locked. No \(W_K\) cycle is produced.

## Clemens–Schmid degeneration

The Hermitian disc labels connected components of polarized Weil moduli
of fixed \(K\). A 1-parameter family cannot change discs \(5,3,2\) into
disc 1.

Cohomological model of an explicit unipotent degeneration: Picard–Lefschetz
on the first elliptic factor,
\[
N(e_1)=e_0,\qquad N(e_0)=0,\qquad N|_{\text{other factors}}=0.
\]
Then \(N^2=0\) on \(H^1\) and on \(\bigwedge^4 H^1\). Every polarization
product \(\omega_j\cup\omega_k\) lies in \(\ker N\), so \(h^2\in\ker N\).
For each remaining field, \(N(W_K)\) has rank 2, so \(W_K\not\subset\ker N\).
The class is not locally constant, does not specialize to a rational Hodge
class of a smooth special fiber, and the obstruction to lifting a
special-fiber cycle along the family is Abel–Jacobi in the Griffiths
intermediate Jacobian \(J^2\) of the nearby fiber (\(\ker N/\mathrm{im}\,N\)
in weight 4).

The limiting mixed Hodge structure on \(H^1\) is the weight filtration of
\(N\): \(\mathrm{im}\,N=\langle e_0\rangle\) in weight \(-1\),
\(\ker N\) of dimension 7 in weight \(0\), with graded piece
\(H^1/\ker N\) of dimension 1 in weight \(1\). Index of unipotency is 2.

## Independent genus / Nikulin

A third verifier, stdlib only, recomputes Hilbert symbols (including the
locked 2-adic formula), Smith forms, even sublattices of the type-\((1,3)\)
trace forms, absolute discs \(64,4,2500\), lengths \(6,2,4\), and Nikulin
1.12.4 uniqueness into \(\mathrm{II}_{3,19}\). Those even models remain
K3 type, not Weil type \((2,2)\).

## Literature (no overclaim)

Moonen–Zarhin, Math. Ann. **315** (1999): exceptional Hodge classes on
abelian fourfolds are Weil classes. This **names** remaining \(W_K\); it
does not construct cycles.

van Geemen–Voisin, IMRN 2016: Matsushita’s conjecture on Lagrangian
fibrations of projective hyperkähler fourfolds. Not a theorem about
abelian fourfolds of Weil type.

Markman, Springer Proc. Math. **8** (2011): Torelli and monodromy of IHS
manifolds, including generalized Kummers. Algebraic Weil classes of
Hermitian disc 1 are already recorded as a citation; discs \(5,3,2\) lie
outside that construction.

## Verifiers

```text
python3 research/scripts/verify_614.py
```
