# What is proved, what is verified, and what remains open

Date: 21 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed.

Iteration 606 already occupies `verify_606.py` (pull request 58). This
note is iteration 607, stacked on that work. The user-facing request
named `verify_606.py`; the successor script is `verify_607.py`.

## Proved in this laboratory (machine-checked)

- Product formula integers 103 / 123 / 404, and the exact Hom-divisor
  identity for split \(E^4\), \(K=\mathbb Q(i)\), disc \(1\).
- For every abelian fourfold, \(b_4=70\) and \(h^{2,2}=36\).
- On a general polarized Weil fourfold the rational Hodge classes of
  type \((2,2)\) that are SU\((2,2)\)-invariant decompose as
  \(\langle h^2\rangle\oplus W_K\), dimensions \(1+2=3\). The two
  summands are disjoint. \(W_K\) is not in the span of polarization
  products.
- The same numerical decomposition holds for the five cases of
  iterations 605–606: split disc \(1\); non-split discs \(5,2,2\); and
  \(\mathbb Q(i)\) disc \(3\).
- A diagonal test element of \(\mathrm{SU}(V,\Phi)\) with block norms
  \(1\), and a second element \(\mathrm{diag}(i,-i,1,1)\) on
  \(\mathbb Q(i)\), preserve both summands.
- Discriminant classes in \(\mathbb Q^\times/N_{K/\mathbb Q}(K^\times)\):
  \(1\) is a norm; \(5,2,2,3\) are not.

## Classified against named theorems (citations, not proofs)

| Case | Lab cycle | Schoen | Markman disc \(1\) | Status in this lab |
| --- | --- | --- | --- | --- |
| \(\mathbb Q(i)\), disc \(1\) | yes, Hom-cups on \(E^4\) | applies | applies | algebraic on this member |
| \(\mathbb Q(\sqrt{-3})\), disc \(2\) | no | applies (any disc) | no | theorem applies, cycle not in CI |
| \(\mathbb Q(\sqrt{-2})\), disc \(5\) | no | no | no | open |
| \(\mathbb Q(\sqrt{-5})\), disc \(2\) | no | no | no | open |
| \(\mathbb Q(i)\), disc \(3\) | no | no (Schoen is disc \(1\)) | no | open |

Moonen–Zarhin: exceptional Hodge classes on abelian fourfolds of Weil
type are the Weil classes. Used here only as the reason the generic
count is \(1+2\), not as a verified proof.

Van Geemen half-twists and Markman \(K3^{[2]}\) / generalized Kummer
deformations are not constructed in this laboratory.

## Geometric realization and the obstruction

The locked Hom-divisor cups of iteration 605 are a correspondence on
split \(E^4\). They hit the abstract \(W_K\) 4-vectors of the
\(\mathbb Q(i)\)-action and miss \(W_K\) for \(K=\mathbb Q(\sqrt{-2})\),
\(\mathbb Q(\sqrt{-3})\), \(\mathbb Q(\sqrt{-5})\). That miss is the
explicit negative control: a candidate correspondence that fails to hit
\(W_K\).

For \(\mathbb Q(i)\) disc \(3\) the abstract 4-vectors coincide with
disc \(1\) (same \(K\)-action). The Hom-divisors still do not live on
that fourfold: disc \(3\) is not a norm, so the variety is not isogenous
to \(E^4\).

Two further candidates also miss \(W_K\) on every tested case:
polarization products, and the naive even-basis wedge
\(e_0\wedge e_2\wedge e_4\wedge e_6\). The \((4,0)\) eigenwedge (wrong
CM type) is type \((4,0)\), not \((2,2)\).

## Open

- Algebraicity of \(W_K\) on a general disc-\(1\) fourfold (Markman and
  Schoen prove it; this lab has only the split member).
- Algebraicity for \(\mathbb Q(\sqrt{-3})\) at disc \(2\) (Schoen;
  cycle not in this lab).
- Algebraicity for \(\mathbb Q(\sqrt{-2})\) disc \(5\),
  \(\mathbb Q(\sqrt{-5})\) disc \(2\), and \(\mathbb Q(i)\) disc \(3\).
  These non-split \(d\neq 1\) cases remain open here, and the last three
  are the genuine remaining obstruction in this list.
- `HC-604-Weil`, `HC-606-nonsplit`, and the unrestricted rational Hodge
  conjecture.

## Next target (pre-registered)

`HC-608-k3-mt-and-kummer`: Mumford–Tate groups of \(S_3\) and the Fermat
quartic, the Hodge ring of \(S_3\times F\), and Hodge classes on a
generalized Kummer fourfold \(K_2(E\times E)\). No computation of that
target is claimed in this iteration.
