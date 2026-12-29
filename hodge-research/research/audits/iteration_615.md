# Audit 615

Date: 29 December 2026 (America/Denver).

Scope: HC-615-ns-weierstrass, Griffiths \(J^2\), Brauer/Mukai of remaining
Weil members \(\mathbb Q(\sqrt{-2})\) disc 5, \(\mathbb Q(i)\) disc 3,
\(\mathbb Q(\sqrt{-5})\) disc 2.

## What was computed

- Kodaira types of \(y^2=x^3+t^6 x+t^5\): \(\mathrm{II}^*+\mathrm{I}_0^*+8\mathrm{I}_1\), Euler 24, disc 4.
- ADE frames of rank 12: det 4 and 64 exist; det 2500 empty.
- \(N(W_K)\) rank 2 topological; \(J^2\) dim 28; AJ not engaged.
- \(B\) order 2, splits over \(K\); twisted FM misses \(W_K\).
- Literature: Voisin LNM 1594; Huybrechts–Stellari Math. Ann. 332; O'Grady Duke 134. All `covers_remaining_weil: false`.

## What was not claimed

- MW=0 for the disc-4 Weierstrass.
- An explicit disc-64 Weierstrass.
- Algebraicity of remaining \(W_K\).
- Unrestricted rational Hodge.

## Regression

103 / 123 / 404 / 202 still hold.

## Verifier

```text
python3 research/scripts/verify_615.py
```
