# What is proved, what is open, and the next target

Date: 21 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed.

## Proved in this laboratory (machine-checked)

- \(\rho(S_3)=10\), \(\mathrm{End}_{\mathrm{Hdg}}(T(S_3))=\mathbb Q\).
- \(\dim H^{2,2}(S_3\times S_3)=103\), all algebraic. Fivefold
  \(S_3\times S_3\times\mathbb P^1\): \(123\). The count \(126\) was
  false degree-\(4\) RM (error \(3\)).
- Fermat quartic: \(\rho=20\), \(\mathrm{End}=\mathbb Q(i)\),
  \(\dim H^{2,2}(F\times F)=404\), extra classes algebraic.
- Product formula
  \(\dim H^{2,2}(S\times S')=2+\rho\rho'+\mathrm{rank}\,\mathrm{Hom}_{\mathrm{Hdg}}(T,T')\),
  with RM and CM, locked against 103 / 123 / 126 / 404.
- Split Weil fourfold \(A=E^4\), \(K=\mathbb Q(i)\), Hermitian disc \(1\):
  \(W_K\) is rank \(2\), type \((2,2)\), equal as \(4\)-vectors to an
  explicit Hom-divisor cup, hence algebraic on this member.
- For \(K=\mathbb Q(\sqrt{-d})\), \(d=2,3,5\), and for \(\mathbb Q(i)\)
  disc \(3\): \(W_K\) is still rank \(2\) of type \((2,2)\). Those
  Hermitian classes are not norms, so the \(E^4\) cup cannot start.
- The harness rejects sixteen wrong signatures (can say no).

## Open

- Algebraicity of \(W_K\) on a general disc-\(1\) fourfold (Markman/Schoen
  proved it; this lab reproduced only the split member).
- Algebraicity of \(W_K\) for the three non-split discriminants above
  (`HC-606-nonsplit`). Pre-registered, not a counterexample.
- `HC-604-Weil`, the general Weil fourfold.
- The unrestricted rational Hodge conjecture.

## Tractability of known open fourfold tests

1. **K3 × K3** (including CM/RM). Formula in the library. Buskin implies
   algebraicity of Hom; the lab treats that as a citation, not a proof.
   Computationally closed for the surfaces in the lab.
2. **Weil type, disc 1, split member.** Done. General disc-1 member needs
   a hyperkähler correspondence, not yet in CI.
3. **Weil type, non-split disc.** Dimension and type are in CI. Cycles
   are not. Schoen's \(\mathbb Q(\sqrt{-3})\) argument is the most
   documented next construction; Markman secant sheaves are heavier.
4. **Generalized Kummer fourfolds \(K_2(A)\).** Hodge classes from \(A\)
   plus exceptional. Tractable when \(A\) is a product of elliptic curves.
5. **Hyperkähler fourfolds of \(K3^{[2]}\) type.** \(H^{2,2}\) is large.
   Fermat\(^{[2]}\) is the most explicit lab candidate.

## Next three iterations

- **607.** Done in the successor note: SU\((2,2)\) decomposition of the
  Weil fourfolds already in CI, plus a geometric obstruction map.
  See `research/notes/iteration_607_mt_and_obstruction.md`.
- **608.** Mumford–Tate groups of the lab K3 surfaces; Hodge classes on
  \(S_3\times F\) and on \(K_2(E\times E)\). Pre-registered as
  `HC-608-k3-mt-and-kummer`.
- **609.** Two pre-registered Hodge-class counts (e.g. \(S_3\times F=202\),
  and a degree-\(4\) CM Kummer square), each with a lattice method and a
  point-count method.

Pre-registered next target: `HC-608-k3-mt-and-kummer`.
