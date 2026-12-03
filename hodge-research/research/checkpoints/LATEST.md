# Checkpoint 599

Date: 3 December 2026 (America/Denver).

## Proved, and still in force from iteration 595

- Theorem A. The dihedral cycle acts on \(H^{2,0}\) by
  \(\mu=\zeta_{16}+\zeta_{16}^{-1}\).
- Theorem B. The minimal resolution is an elliptic K3 with fibers
  \(I_0^*+4I_2+8I_1+II\) and trivial lattice of rank 10. Picard rank 10 is
  not proved.
- Theorem C. The flop graph is not a Čech transition isomorphism.

## Frobenius at the good prime 17

The resolved counts of \(S_3\) over \(\mathbb F_{17^k}\) for \(k=1,\ldots,6\) are
\[
454,\ 86584,\ 24211270,\ 6976621080,\ 2016012436614,\ 582622674825784.
\]
Audit 596 recorded the \(k=2\) and \(k=4\) values as \(86608\) and
\(6976621104\). Each of those is 24 too large.

The quotient of \(H^2\) by the rank-10 trivial lattice has characteristic
polynomial \((T-17)^4 C(T)\), where
\[
C(T)=\mathrm{Norm}_{E/\mathbb Q}(T^2-\alpha T+17^2)
\]
and \(\alpha=-6\mu^3+4\mu^2+10\mu-18\) in
\(E=\mathbb Q(\mu)\), \(\mu=\zeta_{16}+\zeta_{16}^{-1}\). The count over
\(\mathbb F_{17^6}\) was not used to choose the middle coefficient, and it
matches this polynomial. Exactly 14 of the 22 Frobenius eigenvalues are \(17\)
times a root of unity, so the reduction at \(17\) has geometric Picard number
14. Over \(\mathbb C\) the geometric Picard number of \(S_3\) remains an
integer between 10 and 14.

The same upper bound was already obtained at the good primes \(7\) and \(11\).

## Verifiers

```text
python3 research/scripts/verify_595.py
python3 research/scripts/verify_596_pointcount.py
python3 research/scripts/verify_597_weil.py
python3 research/scripts/verify_598_weil.py
python3 research/scripts/verify_599_weil.py
```

## Conjecture

The unrestricted rational Hodge conjecture remains open.
