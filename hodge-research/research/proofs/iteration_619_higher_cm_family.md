# Iteration 619 — higher-disc CM abelian fourfolds and disc-4 K3 products

Date: 29 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed. Remaining \(W_K\) is not a lab
cycle. Disc-64 MW=0 is not proved. `HC-619-disc64-second-charpoly-wk-cycle`
stays open.

## 1. New imaginary quadratic Weil members

On the split model \(A=E^4\), \(W_K=\bigwedge^4_K H^1(A)\) is a rank-2
plane of Hodge type \((2,2)\) for every imaginary quadratic
\(K=\mathbb Q(\sqrt{-d})\). The lab previously locked \(d=1,2,3,5\).
This iteration adds \(d=7\) and \(d=11\).

| Field | Hermitian form | disc | residue prime | Hom-cups of \(E^4\) | algebraic in lab |
| --- | --- | --- | --- | --- | --- |
| \(\mathbb Q(\sqrt{-7})\) | \((1,1,-1,-3)\) | 3 | 3 | miss | **no** |
| \(\mathbb Q(\sqrt{-11})\) | \((1,1,-1,-2)\) | 2 | 11 | miss | **no** |

The residue primes are local square-class obstructions to the Hermitian
determinant being a \(\mathbb Q\)-norm from \(K\). Split controls
(disc 1 always; disc 2 from \(\mathbb Q(\sqrt{-7})\); disc 3 from
\(\mathbb Q(\sqrt{-11})\)) do split, so the non-split choice is sharp.

These members are **not** the three remaining Weil fourfolds
(\(\mathbb Q(\sqrt{-2})\) disc 5, \(\mathbb Q(i)\) disc 3,
\(\mathbb Q(\sqrt{-5})\) disc 2). Moonen–Zarhin still identifies the
classes as exceptional Hodge classes; that citation does not produce a
cycle.

## 2. Higher Hermitian discs of already-studied fields

The \(W_K\) plane on \(E^4\) depends only on the field, not on the
polarisation. Higher discs are polarisation data of a generic member.

| Field | disc | residue | Hom-cups on \(E^4\) | algebraic on a generic member |
| --- | --- | --- | --- | --- |
| \(\mathbb Q(i)\) | 7 | 7 | hit (same plane as disc 1) | **not claimed** |
| \(\mathbb Q(\sqrt{-2})\) | 13 | 13 | miss | **no** |
| \(\mathbb Q(\sqrt{-5})\) | 8 | 5 | miss | **no** |

Hitting Hom-cups on the split model for \(\mathbb Q(i)\) disc 7 does
**not** algebraize the generic disc-7 fourfold: the correspondences live
on \(E^4\), whose Hermitian disc is 1.

## 3. Disc-4 type-(1,3) K3 products

The even model of the type-(1,3) half-twist has NS of rank 14 and
disc 4, \(T\) of rank 8, and End containing \(\mathbb Q(i)\)
(iteration 613). The product formula
\(\dim H^{2,2}(S\times S')=2+\rho\rho'+\mathrm{rank\,Hom}_{\mathrm{Hdg}}(T,T')\)
then gives:

| Product | Hom | Hodge number | algebraic in lab |
| --- | --- | --- | --- |
| disc-4 \(\times\) disc-4 | 2 (if \(T\) is irreducible over \(\mathbb Q(i)\)) | **200** | 198 by Lefschetz (1,1); extra 2 **not** proved |
| disc-4 \(\times S_3\) | 0 (\(8\neq 12\)) | **142** | NS\(\boxtimes\)NS + points |
| disc-4 \(\times\) Fermat | 0 (\(8\neq 2\); common CM field is not enough) | **282** | NS\(\boxtimes\)NS + points |

Locked 103 / 123 / 404 / 202 are unchanged.

## 4. What is and is not proved

Proved: the numerical table above, with dual stdlib verifiers and a
sympy Matrix-rank check, stored as
`research/certificates/iteration_619/higher_cm_family.json`.

Not proved: algebraicity of any new \(W_K\); algebraicity of the extra
Hom classes on the disc-4 square; unrestricted Hodge; disc-64 MW=0; a
cycle spanning remaining \(W_K\).
