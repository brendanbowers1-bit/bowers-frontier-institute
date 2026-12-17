# Checkpoint 602

Date: 17 December 2026 (America/Denver).

## Proved, and still in force from iteration 595

- Theorem A. The dihedral cycle acts on \(H^{2,0}\) by
  \(\mu=\zeta_{16}+\zeta_{16}^{-1}\).
- Theorem B. The minimal resolution is an elliptic K3 with fibers
  \(I_0^*+4I_2+8I_1+II\) and trivial lattice of rank 10.
- Theorem C. The flop graph is not a Čech transition isomorphism.

## Picard number

Elsenhans–Jahnel Galois modules at \(p=11\), together with van Luijk's
exclusion of 14, give
\[
\rho(S_3/\mathbb C)=10.
\]
Néron–Severi is the trivial lattice, discriminant \(-64\), signature
\((1,9)\). Classical van Luijk alone cannot exclude 13, because every unique
reduction has even Picard number 14.

The unrestricted rational Hodge conjecture remains open. Lefschetz \((1,1)\)
already gives the Hodge conjecture in codimension 1 on this K3.

## Verifiers

```text
python3 research/scripts/verify_595.py
python3 research/scripts/verify_600_vanluijk.py
python3 research/scripts/verify_601.py
python3 research/scripts/verify_602.py
```

## Conjecture

The unrestricted rational Hodge conjecture remains open.
