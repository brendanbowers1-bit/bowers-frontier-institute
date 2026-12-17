# Checkpoint 600

Date: 17 December 2026 (America/Denver).

## Proved, and still in force from iteration 595

- Theorem A. The dihedral cycle acts on \(H^{2,0}\) by
  \(\mu=\zeta_{16}+\zeta_{16}^{-1}\).
- Theorem B. The minimal resolution is an elliptic K3 with fibers
  \(I_0^*+4I_2+8I_1+II\) and trivial lattice of rank 10. Picard rank 10 is
  not proved.
- Theorem C. The flop graph is not a Čech transition isomorphism.

## Van Luijk bound

The reductions of \(S_3\) at \(7\), \(11\), and \(17\) have geometric Picard
number 14. Artin–Tate gives
\[
\mathrm{Disc}\,\mathrm{NS}_{\overline{\mathbb F}_7}\equiv -1,\qquad
\mathrm{Disc}\,\mathrm{NS}_{\overline{\mathbb F}_{17}}\equiv -17
\]
in \(\mathbb Q^\times/(\mathbb Q^\times)^2\). Van Luijk's comparison therefore
yields
\[
10\le\rho(S_3/\mathbb C)\le 13.
\]
The integer is not identified. The unrestricted rational Hodge conjecture
remains open.

## Verifiers

```text
python3 research/scripts/verify_595.py
python3 research/scripts/verify_596_pointcount.py
python3 research/scripts/verify_597_weil.py
python3 research/scripts/verify_598_weil.py
python3 research/scripts/verify_599_weil.py
python3 research/scripts/verify_600_vanluijk.py
```

## Conjecture

The unrestricted rational Hodge conjecture remains open.
