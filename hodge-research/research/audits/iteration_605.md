# Audit 605

Date: 17 December 2026 (America/Denver).

The K3 product formula
\(\dim H^{2,2}(S\times S')=2+\rho\rho'+\operatorname{rank}\operatorname{Hom}_{\mathrm{Hdg}}(T,T')\)
is in `src/hodge_lab/product_formula.py`. It covers End \(=\mathbb Q\), real
multiplication, and CM by taking the \(\mathbb Q\)-degree of the
endomorphism field. Regression tests lock 103, 123, the falsified 126, 404,
and the error-3 identity. Mixed Hom between \(S_3\) and the Fermat quartic
is zero, giving 202.

The unrestricted rational Hodge conjecture remains open.

## Verifier

```text
python3 research/scripts/verify_605.py
```
