# Notes — iteration 619

Date: 29 December 2026 (America/Denver).

New fields \(d=7,11\) are the smallest imaginary quadratic fields whose
Weil planes were not already in CI. Hermitian discs are the first
non-norm determinants for which `residue_obstruction` returns an odd
prime (disc 2 from \(\mathbb Q(\sqrt{-7})\) *is* a norm:
\(1^2+7\cdot 1^2=8=2\cdot 2^2\)).

Hom-cups of \(E^4\) depend only on the field. They hit every
\(\mathbb Q(i)\) disc, including 7, and miss every other field in the
table. That is why disc 7 is recorded as “Hom-cups on \(E^4\), not
algebraic on a generic member”.

The disc-4 square count 200 assumes \(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q(i)\)
of \(\mathbb Q\)-rank 2. If End were \(\mathbb Q\), the count would be
199. Iteration 613 supplies \(\iota^2=-1\) on the even lattice; the lab
does not upgrade the extra 2 Hodge classes to algebraic cycles.

`HC-619-disc64-second-charpoly-wk-cycle` is a leftover of iteration 618
and stays open. This iteration does not extract a second charpoly and
does not claim disc-64 MW=0.
