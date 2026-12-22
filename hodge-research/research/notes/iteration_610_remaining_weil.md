# What is proved, what is verified, and what remains open

Date: 22 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed.

## Remaining Weil members (not Schoen, not Markman disc 1, not Hom-cups)

| Field | Hermitian disc | Residue prime | Lab cycle |
| --- | --- | --- | --- |
| \(\mathbb Q(\sqrt{-2})\) | 5 | 5 | no |
| \(\mathbb Q(i)\) | 3 | 3 | no |
| \(\mathbb Q(\sqrt{-5})\) | 2 | 5 | no |

\(\mathbb Q(\sqrt{-3})\) is the Schoen field (iteration 609): citation only.

## Proved in this laboratory (machine-checked)

- Each remaining \(W_K\) is still rank \(2\) of type \((2,2)\). None of
  the Hermitian classes is a rational norm.
- Poincaré Gram of \(\langle h^2\rangle\oplus W_K\) depends only on the
  field \(K=\mathbb Q(\sqrt{-d})\), not on the Hermitian disc:
  \(\mathrm{diag}(24, 8d^2, 8d)\). The square-class of \(\det W_K = 64d^3\)
  is \(d\).
- Hermitian disc, Poincaré square-class of \(W_K\), and BBF discs \(2\)
  and \(6\) are three different invariants. For \(d=2\) the Poincaré
  square-class equals the \(K3^{[2]}\) BBF disc as integers; that match
  is not a correspondence.
- Naive CM-type half-twists (signs producing types \((4,0)\), \((3,1)\),
  \((1,3)\), \((0,4)\)) are rank-\(2\) planes outside \(W_K\) of type
  \((2,2)\).
- Product formula locks 103 / 123 / 404 / 202.

## Open

- A cycle for any remaining member (`HC-610-remaining-weil`).
- The actual van Geemen half-twist correspondence (`HC-611-van-geemen-half-twist`).
- `HC-604-Weil`, `HC-606-nonsplit`, unrestricted Hodge.

## Next target (pre-registered)

`HC-611-van-geemen-half-twist`: encode van Geemen’s half-twist as an
exact map from a remaining Weil plane to a Hodge class on another
fourfold, or record why it does not yet sit in this laboratory.
