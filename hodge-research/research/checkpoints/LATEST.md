# Checkpoint 603

Date: 17 December 2026 (America/Denver).

## Proved, and still in force from iteration 595

- Theorem A. The dihedral cycle acts on \(H^{2,0}\) by
  \(\mu=\zeta_{16}+\zeta_{16}^{-1}\).
- Theorem B. The minimal resolution is an elliptic K3 with fibers
  \(I_0^*+4I_2+8I_1+II\) and trivial lattice of rank 10.
- Theorem C. The flop graph is not a Čech transition isomorphism.

## Picard number

\(\rho(S_3/\mathbb C)=10\). Néron–Severi is the trivial lattice,
discriminant \(-64\), signature \((1,9)\). Transcendental lattice rank 12,
signature \((2,10)\).

## Endomorphisms and \(S_3\times S_3\)

The dihedral correspondence is Rosati self-adjoint and defined over
\(\mathbb Q(\mu)\). It preserves \(\mathrm{NS}\) and \(T\). Frobenius at
\(p=11\), together with Zarhin and André's motivated cycles, gives
\(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q\). There is no real multiplication
by \(\mathbb Q(\mu)\) on \(T_{\mathbb Q}\). Every rational Hodge class on
\(S_3\times S_3\) is algebraic (dimension 103). The unrestricted rational
Hodge conjecture remains open.

## Verifiers

```text
python3 research/scripts/verify_595.py
python3 research/scripts/verify_600_vanluijk.py
python3 research/scripts/verify_601.py
python3 research/scripts/verify_602.py
python3 research/scripts/verify_603.py
```

## Conjecture

The unrestricted rational Hodge conjecture remains open.
