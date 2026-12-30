# Audit, iteration 619

Date: 29 December 2026 (America/Denver).

Narrow claims: Weil planes of \(\mathbb Q(\sqrt{-7})\) disc 3 and
\(\mathbb Q(\sqrt{-11})\) disc 2 are rank 2 of type (2,2) with residue
primes 3 and 11; Hom-cups miss; higher Hermitian discs 7, 13, 8 of
\(\mathbb Q(i)\), \(\mathbb Q(\sqrt{-2})\), \(\mathbb Q(\sqrt{-5})\) are
non-split; disc-4 K3 products have numerical Hodge numbers 200, 142,
282 with algebraic lower bound 198 on the square.

Not claimed: unrestricted Hodge; a remaining \(W_K\) cycle; algebraicity
of the new \(W_K\); algebraicity of extra Hom on \(D_4\times D_4\);
MW=0 of the disc-64 model. `HC-619-disc64-second-charpoly-wk-cycle`
stays open.

Independent stdlib verifier recomputes Weil planes, residue primes,
Hom-cups, and the product formula without importing
`higher_cm_family`. Sympy checks Matrix rank 2.

Locks 103 / 123 / 404 / 202.
