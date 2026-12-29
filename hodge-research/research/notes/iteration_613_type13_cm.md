# What is proved, what is verified, and what remains open

Date: 29 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed.

## Type (1,3) CM (proved in this lab)

On the odd trace lattice of Hermitian type (1,3), the pairing
\[
\iota(e_{2k})=e_{2k+1},\qquad \iota(e_{2k+1})=-d\,e_{2k}
\]
is an integer operator with \(\iota^2=-d\) and similitude multiplier
\(d\). It preserves the even sublattice. The even models have

| Field | \(d\) | even \(\lvert\det\rvert\) | \(\ell(A)\) | Nikulin in \(\mathrm{II}_{3,19}\) |
| --- | --- | --- | --- | --- |
| \(\mathbb Q(\sqrt{-2})\) | 2 | 64 | 6 | unique |
| \(\mathbb Q(i)\) | 1 | **4** | 2 | unique (matches iteration 612) |
| \(\mathbb Q(\sqrt{-5})\) | 5 | 2500 | 4 | unique |

All have signature \((2,6)\) and Hodge numbers \((1,6,1)\). That is K3
type. It is **not** Weil type (2,2). No remaining \(W_K\) cycle.

## Literature (citations, not lab cycles)

Schoen covers \(\mathbb Q(\sqrt{-3})\) only. Markman covers Hermitian
disc 1 only. Kuga–Satake of a rank-8 K3-type structure has dimension 64
and is a citation. Details: `research/notes/literature_crosscheck.md`.

## Open

- A cycle for remaining Weil \(W_K\).
- Weierstrass models of these three even-CM K3s (`HC-614-ns-weierstrass`).
- Unrestricted Hodge.

## Next target (pre-registered)

`HC-614-ns-weierstrass`: an elliptic K3 with NS the orthogonal of one of
the three even models, or a fibre-configuration obstruction. Does not
settle Weil type (2,2).
