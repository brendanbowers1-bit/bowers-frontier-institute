# Iteration 620 — Künneth four-factor support of \(W_K\)

Date: 29 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed. Remaining \(W_K\) is not a lab
cycle. Disc-64 MW=0 is not proved. `HC-619` and `HC-620` stay open.

## Lemma

Let \(A=E_0\times E_1\times E_2\times E_3\) and
\(H^1(A,\mathbb Q)=\bigoplus_{j=0}^3 H^1(E_j)\). The standard monomial
basis of \(\bigwedge^4 H^1\) has \(C(8,4)=70\) elements. Each 4-tuple
determines a set of elliptic factors \(\{\lfloor i/2\rfloor\}\).

For every \(d\in\{1,2,3,5,7,11\}\) and both content-cleared spanning
4-vectors of \(W_K=\bigwedge^4_K H^1\):

1. every nonzero coordinate is supported on all four factors;
2. the projection of \(W_K\) onto the span of monomials that omit any
   given factor is zero;
3. each spanning vector has exactly 8 nonzero coordinates.

**Proof sketch (machine-checked).** Expand \(\det H_\sigma\) by the
locked `weil_plane` 4-vector. For each of the 70 monomials, if the
coefficient is nonzero, test that the factor set equals \(\{0,1,2,3\}\).
The omitted-factor L1 mass is then identically zero. The search is
exhaustive (bound 70); 840 vector-entries are scanned; no counterexample
is found. Dual stdlib and sympy verifiers recompute the same identities.

## What the lemma does not prove

Hom-cups of the split \(\mathbb Q(i)\) disc-1 model also have full
four-factor support and 8 terms. The lemma therefore does **not**
separate remaining members from the algebraic disc-1 case, and it does
not produce a cycle. It rules out a naive construction in which \(W_K\)
is pulled back from a threefold, surface, or curve factor of \(A\).

Locked 103 / 123 / 404 / 202 are unchanged. The remaining triple
\((d,\det)=(2,5),(1,3),(5,2)\) is unchanged.
