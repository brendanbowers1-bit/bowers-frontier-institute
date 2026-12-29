# Literature cross-check

Date: 29 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed.

Machine lock: `research/registries/literature_crosscheck.json`, checked
by `verify_613.py`.

## How to read this table

- **Proved in this lab** means a verifier in CI checks an exact identity.
- **Citation** means the lab uses a named theorem and does not reproduce
  the cycle or the analytic existence proof.
- **Not applicable** means the hypotheses fail for the three remaining
  Weil members \(\mathbb Q(\sqrt{-2})\) disc 5, \(\mathbb Q(i)\) disc 3,
  \(\mathbb Q(\sqrt{-5})\) disc 2.

| Result | Lab status | Remaining Weil members |
| --- | --- | --- |
| Hom-cups on \(E^4\), \(K=\mathbb Q(i)\), disc 1 (iteration 605) | proved | not applicable |
| van Geemen half-twist: \(h^{2,0}=r\) for CM type \((r,4-r)\) | definition verified | Weil type gives \(h^{2,0}=2\), **not K3** |
| Nikulin 1.12.4 length criterion | length verified | type (1,3) embeds; **not Weil type** |
| Schoen: \(W_K\) algebraic for \(K=\mathbb Q(\sqrt{-3})\) | citation only | **not applicable** |
| Markman: disc-1 Weil classes via \(K3^{[2]}\) | citation only | **not applicable** (discs 5, 3, 2) |
| Kuga–Satake algebraicity for projective K3s (Deligne, André 1996) | citation only | KS of type (1,3) has dimension 64; **not** a remaining Weil fourfold |
| Period-map surjectivity / Torelli for K3s | citation only | supplies a complex K3 for type (1,3), **not** a \(W_K\) cycle |

## Remaining members, honest verdicts

Schoen requires the Eisenstein field. Markman requires Hermitian disc 1.
Split Hom-cups require \(K=\mathbb Q(i)\) and disc 1. None of those
hypotheses hold here. van Geemen’s half-twist of Weil type is weight 2
of Hodge numbers \((2,4,2)\), which is not an IHS Hodge structure.
Type (1,3) **is** K3 type and **is not** Weil type.

## References used as citations (not reproduced)

- Nikulin, *Integer symmetric bilinear forms and some of their applications*, Math. USSR Izv. **14** (1980), Theorem 1.12.4.
- Deligne, *La conjecture de Weil pour les surfaces K3*, Invent. Math. **15** (1972).
- André, *Pour une théorie inconditionnelle des motifs*, Publ. Math. IHÉS **83** (1996).
- Bayer-Fluckiger–van Geemen–Schütt, arXiv:2401.04072 (degree-4 RM; not used for remaining Weil).
- van Geemen–Schütt, Forum of Mathematics, Sigma **13** (2025), e2 (dihedral families; \(n=16\) not quoted unless the statement includes it).

Schoen and Markman are recorded as applicability flags, as in iterations
608–610. This file does not upgrade those citations to lab cycles.
