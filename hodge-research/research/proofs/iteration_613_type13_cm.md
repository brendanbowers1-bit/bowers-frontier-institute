# Iteration 613 — CM on even type-(1,3) models

The unrestricted rational Hodge conjecture is not claimed. No algebraic
cycle is constructed on a remaining Weil fourfold.

## The operator

Let \(B=\mathrm{diag}(1,d,-1,-d,-1,-d,-1,-d)\) be the type-(1,3) trace
form. In the paired basis,
\[
\iota(e_{2k})=e_{2k+1},\qquad \iota(e_{2k+1})=-d\,e_{2k}.
\]
Then \(\iota^2=-d\) and \(\iota^t B\iota=d B\). The second identity is
the Rosati condition for multiplication by \(\sqrt{-d}\).

The even sublattice \(L_0=\{x\mid B(x,x)\text{ even}\}\) has index 2.
Because \(B(\iota x,\iota x)=d\,B(x,x)\), evenness is preserved for
every remaining \(d\in\{1,2,5\}\), and \(\iota\) restricts to an
integer operator on \(L_0\) with the same identities.

## Discriminants

Smith forms of the even Gram matrices give
\(\lvert\det L_0\rvert=64,4,2500\) for \(d=2,1,5\), with lengths
\(\ell=6,2,4\). Each has signature \((2,6)\). Nikulin 1.12.4: the
complement in \(\mathrm{II}_{3,19}\) has rank 14 and
\(\delta=14\ge\ell+2\), so a unique primitive embedding exists. The
\(\mathbb Q(i)\) model has disc 4, matching \(T=U^2\oplus D_4(-1)\) of
iteration 612.

Over \(\mathbb Q\) all three odd forms (and the disc-4 model of 612)
are isometric to \(I_{2,6}\). The integral even models are **not**
isometric: the discriminants differ.

## Not Weil type

Hodge numbers remain \((1,6,1)\). Remaining Weil members are type
\((2,2)\) with half-twist \((2,4,2)\). An endomorphism of a type-(1,3)
K3-type Hodge structure is not a cycle on \(W_K\).

Schoen and Markman do not apply (wrong field / wrong Hermitian disc).
Kuga–Satake is a citation of dimension 64.

## Verifiers

```text
python3 research/scripts/verify_613.py
```
