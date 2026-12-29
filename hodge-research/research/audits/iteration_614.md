# Audit 614

Date: 29 December 2026 (America/Denver).

Scope: remaining Weil members
\(\mathbb Q(\sqrt{-2})\) disc 5, \(\mathbb Q(i)\) disc 3,
\(\mathbb Q(\sqrt{-5})\) disc 2.

## What was computed

- Mumford–Tate / Lefschetz / Sato–Tate and Hodge tensor ring
  \(\langle h^2\rangle\oplus W_K\).
- Quaternion algebras \(B=(-d,\det)_{\mathbb Q}\); remaining non-split;
  twisted KS does not realize \(W_K\).
- Picard–Lefschetz \(N\) on one elliptic factor; \(W_K\not\subset\ker N\);
  Abel–Jacobi obstruction; disc constancy.
- Independent stdlib genus / Nikulin verifier (no sympy).
- Literature: Moonen–Zarhin, van Geemen–Voisin, Markman survey; all
  `covers_remaining_weil: false`.

## What was not claimed

- Algebraicity of remaining \(W_K\).
- Unrestricted rational Hodge conjecture.
- Weierstrass models of even-CM type-(1,3) NS lattices
  (`HC-614-ns-weierstrass` stays open; next id `HC-615-ns-weierstrass`).

## Regression

103 / 123 / 404 / 202 still hold.

## Verifier

```text
python3 research/scripts/verify_614.py
```
