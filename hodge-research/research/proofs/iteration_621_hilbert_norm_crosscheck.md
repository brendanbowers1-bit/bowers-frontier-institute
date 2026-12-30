# Iteration 621 — Magma-free Hilbert-norm and rank cross-check

Date: 29 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed. Remaining \(W_K\) is not a lab
cycle. Disc-64 MW=0 is not proved. `HC-619`–`HC-621` stay open.

## Two methods for norms

An integer \(n>0\) is a norm from \(K=\mathbb Q(\sqrt{-d})\) if and only
if \(n\in \mathrm{Nm}_{K/\mathbb Q}(K^\times)\).

- **A.** Exhaustive search: \(n t^2 = x^2 + d y^2\) for integers
  \(x,y,t\) with \(t\neq 0\) (`is_q_norm`).
- **B.** Hilbert-symbol product: \((-d,n)_p=1\) at every place \(p\),
  including the real place. The 2-adic formula is the lab's
  `van_geemen.hilbert_symbol`. No Sage, PARI/gp, or Magma.

On the 15-pair catalogue (remaining discs, new CM fields, higher discs,
split controls, even-kernel \((d,n)=(2,10)\)) the two methods **agree
15/15**.

`residue_obstruction` returns `prime=None` for \((2,10)\) because its
odd-prime factorisation does not strip 2 before appending a leftover.
Both A and B still correctly report non-split. That miss is documented,
not silently patched in `weil_type` (locked remaining tests).

## Two methods for rank

- **A.** Stdlib Gaussian elimination `integer_rank`.
- **B.** sympy `Matrix.rank`.

Both return 2 for \(W_K\) at \(d=1,2,3,5,7,11\).

## What this does not prove

Agreement of two computational methods is not a cycle. Remaining
\(W_K\) stays open. Unrestricted Hodge stays open. Disc-64 MW=0 is not
proved. Locked 103 / 123 / 404 / 202 are unchanged.
