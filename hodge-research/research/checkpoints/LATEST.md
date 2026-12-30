# Checkpoint 622

Date: 29 December 2026 (America/Denver).

## Literature-grounded Hodge gap map

Known Hodge cases (Lefschetz (1,1), Moonen–Zarhin, Schoen, Markman,
Fermat/Shioda, K3 products) versus lab reproductions (103 / 123 / 404
/ 202, Hom-cups disc 1, disc-4 MW=0). Three unsolved targets ranked
by tractability: (1) disc-64 second Weil polynomial / van Luijk
two-prime; (2) disc-2500 \(D_{11}\) height-625 section; (3) remaining
\(W_K\) cycle. The gap map is not a cycle. Disc-64 MW=0 not proved.
Locks 103 / 123 / 404 / 202. Unrestricted Hodge open. `HC-619`–`HC-622`
stay open. Next: `HC-623-disc64-second-charpoly-wk-cycle`.

## Verifiers

```text
python3 research/scripts/verify_622.py
```

# Checkpoint 621

Date: 29 December 2026 (America/Denver).

## Magma-free Hilbert-norm and rank cross-check

Exhaustive `is_q_norm` agrees with the Hilbert-symbol product
\((-d,n)_p=1\) for all places on **15** pairs \((d,n)\), including
remaining discs, new CM fields, split controls, and the even-kernel
pair \((2,10)\) where `residue_obstruction` returns no prime but both
methods correctly report non-split. Stdlib `integer_rank` agrees with
sympy `Matrix.rank` (=2) on \(W_K\) for \(d=1,2,3,5,7,11\). No Sage,
PARI, or Magma. No lab cycle. Disc-64 MW=0 not proved. Locks 103 /
123 / 404 / 202. Unrestricted Hodge open. `HC-619`–`HC-621` stay open.
Next: `HC-622-hodge-gap-map`.

## Verifiers

```text
python3 research/scripts/verify_621.py
```

# Checkpoint 620

Date: 29 December 2026 (America/Denver).

## Künneth four-factor support of \(W_K\)

Lemma: for \(d\in\{1,2,3,5,7,11\}\), every nonzero coordinate of both
spanning 4-vectors of \(W_K\) uses all four elliptic factors; each
vector has exactly 8 nonzero terms; projection onto any omitted-factor
span is zero. Exhaustive search over \(C(8,4)=70\) monomials
(\(840\) vector-entries) finds no counterexample. Hom-cups of
\(\mathbb Q(i)\) disc 1 have the same support, so the lemma does
**not** algebraize remaining \(W_K\) and does not separate remaining
members from disc 1. No lab cycle. Disc-64 MW=0 not proved. Locks
103 / 123 / 404 / 202. Unrestricted Hodge open. `HC-619` and
`HC-620-wk-kuneth-support` stay open. Next:
`HC-621-hilbert-norm-crosscheck`.

## Verifiers

```text
python3 research/scripts/verify_620.py
```

# Checkpoint 619

Date: 29 December 2026 (America/Denver).

## Higher-disc CM abelian fourfolds and disc-4 K3 products

New Weil members \(\mathbb Q(\sqrt{-7})\) Hermitian disc 3 (residue 3)
and \(\mathbb Q(\sqrt{-11})\) disc 2 (residue 11) have rank-2 type-(2,2)
planes; Hom-cups of \(E^4\) miss both. Higher discs of already-studied
fields: \(\mathbb Q(i)\) det 7 (residue 7), \(\mathbb Q(\sqrt{-2})\)
det 13 (residue 13), \(\mathbb Q(\sqrt{-5})\) det 8 (residue 5) are
non-split. Disc-4 type-(1,3) K3 products lock numerical Hodge counts
\(D_4\times D_4=200\), \(D_4\times S_3=142\), \(D_4\times F=282\);
NS\(\boxtimes\)NS + points give 198 algebraic classes on the square;
the extra 2 Hom classes are **not** proved algebraic. Remaining triple
unchanged. No lab cycle. Disc-64 MW=0 not proved. Locks 103 / 123 /
404 / 202. Unrestricted Hodge open. `HC-619-disc64-second-charpoly-wk-cycle`
stays open. Next: `HC-620-wk-kuneth-support`.

## Verifiers

```text
python3 research/scripts/verify_619.py
```

# Checkpoint 618

Date: 29 December 2026 (America/Denver).

## Disc-64 charpoly / D11 Weierstrass / \(W_K\) cycle / Ext¹_MHS

Extra-prime Lefschetz of \(y^2=x^3+t^4(t-1)^2 x+t^3(1-t)^3\) at
\(p=5,11,17,19,23\) (both residue classes mod 4) does **not** sit at
\(14p\). Orbit-corrected traces at \(p=5\), \(n=1..4\), give the
palindromic candidate \(C_5=T^8+3T^7+20T^6+75T^5+250T^4+\cdots+5^8\)
with no deg-2 cyclotomic Tate factor; van Luijk
\(C(5)C(-5)/5^{14}=256\) has square class 1, so the two-prime test is
incomplete and MW=0 is **not** proved. The E8\(\oplus\)A3 Jacobian has
\(\tau=13p\) at \(p=5,11,23\), hence no \(\mathbb Q(t)\)-section.
Explicit D11 Weierstrass \(\mathrm{I}_7^*+11\mathrm{I}_1\), Euler 24;
height 625 still forces \(O.P\ge 311\). Schoen fibre products are CY3;
Prym and Hom-cups miss remaining \(W_K\); MT-drop extra classes are
not generic \(W_K\). Carlson Ext\(^1_{\mathrm{MHS}}\) is nonzero and
the GGV singularity has rank 2 at every scanned SU\((2,2)\) cusp
\(r=1..4\) (certificate in CI). Locks 103 / 123 / 404 / 202.
Unrestricted Hodge open. Next: `HC-619-disc64-second-charpoly-wk-cycle`.

## Verifiers

```text
python3 research/scripts/verify_618.py
```

# Checkpoint 617

Date: 29 December 2026 (America/Denver).

## D4³ Lefschetz / disc-2500 r=1 / KS pathway / SU(2,2) Baily–Borel

Split-aware Lefschetz traces of \(y^2=x^3+t^4(t-1)^2 x+t^3(1-t)^3\) at
\(p=13\equiv 1\pmod 4\) (\(N=322\), \(\tau=152\)) and \(p=7\equiv 3\pmod 4\)
(\(N=110\), \(\tau=60\)) do **not** sit at \(14p^n\); MW=0 is not
proved. 2-torsion over \(\mathbb C(t)\) is empty. Explicit
\(E_8\oplus A_3\) Jacobian \(y^2=x^3+(t^4-3t^8)x+(t^5+2t^{12})\) is
\(\mathrm{II}^*+\mathrm{I}_4+10\mathrm{I}_1\), Euler 24; height 625
forces \(O.P\ge 311\) and no such section is constructed. Kuga–Satake
of rank-8 \(T\) has dimension 64, not 4; a 5-isogeny preserves \(W_K\).
Remaining \(W_K\) is Kerr–Pearlstein non-admissible along every scanned
SU\((2,2)\) Baily–Borel stratum \(r=1..4\) (graded \(20/30/20\),
\(28/14/28\), \(34/2/34\), \(34/2/34\)). Locks 103 / 123 / 404 / 202.
Unrestricted Hodge open. Next: `HC-618-disc64-charpoly-height-section`.

## Verifiers

```text
python3 research/scripts/verify_617.py
```

# Checkpoint 616

Date: 29 December 2026 (America/Denver).

## Disc-4 MW / \(D_4^3\) Weierstrass / disc-2500 frames / LMHS

Mordell–Weil of \(y^2=x^3+t^6 x+t^5\) is **0**: torsion-free (no
2-torsion over \(\mathbb C(t)\), \(\Phi(\mathrm{II}^*)=1\)), and
Lefschetz traces at \(p=5\) give the transcendental Weil polynomial
\(T^8-750T^4+5^8\) with no cyclotomic Tate classes, so
\(\rho_{\mathrm{geom}}=14=\rho_{\mathbb C}\). The second good prime
\(p=13\) has traces \(t_1=14p\), \(t_2=14p^2\). Explicit disc-64 model
\(y^2=x^3+t^4(t-1)^2 x+t^3(t-1)^3\) is \(\mathrm{I}_0^{*3}+6\mathrm{I}_1\),
not classical Shioda–Inose, not \(\mathbb Q(i)\) remaining Weil.
Disc 2500 has positive-MW ADE frames (including \(E_8\oplus A_3\) and
\(D_{11}\) with height 625); 5-isogeny / SI sandwiches fail for \(T\)
of rank 8. LMHS of \(N\) on \(H^4\) is graded \(20/30/20\); remaining
\(W_K\) is a Kerr–Pearlstein non-admissible singularity of rank 2.
Locks 103 / 123 / 404 / 202. Unrestricted Hodge open. Next:
`HC-617-disc64-mw-disc2500-geometry`.

## Verifiers

```text
python3 research/scripts/verify_616.py
```

# Checkpoint 615

Date: 29 December 2026 (America/Denver).

## Weierstrass / Griffiths \(J^2\) / Brauer–Mukai

Explicit \(y^2=x^3+t^6 x+t^5\) has Kodaira \(\mathrm{II}^*+\mathrm{I}_0^*+8\mathrm{I}_1\),
Euler 24, trivial lattice \(U\oplus E_8\oplus D_4\) of disc 4. Disc 64
has MW=0 frame \(D_4^3\); no explicit Weierstrass in this lab. Disc 2500
has no MW=0 ADE frame of rank 12. Remaining \(W_K\): \(N(W_K)\) rank 2
is topological monodromy; Griffiths \(J^2\) has dimension 28 and is not
engaged. \(B=(-d,\det)_{\mathbb Q}\) has order 2 in \(\mathrm{Br}(\mathbb Q)\),
splits over \(K\), and twisted FM misses \(W_K\). Voisin / Huybrechts–Stellari
/ O'Grady are citations. Locks 103 / 123 / 404 / 202. Unrestricted Hodge
open. Next: `HC-616-disc4-mw-sections`.

## Verifiers

```text
python3 research/scripts/verify_615.py
```

# Checkpoint 614

Date: 29 December 2026 (America/Denver).

## Remaining Weil MT / quaternion KS / Clemens–Schmid

Generic \(\mathrm{MT}^{\mathrm{der}}=\mathrm{SU}(2,2)\), Lefschetz
\(\mathrm{GU}(V,\Phi)\), Sato–Tate compact form
\(\mathrm{U}(2)\times\mathrm{U}(2)\). Hodge tensors
\(\langle h^2\rangle\oplus W_K\) of dimensions \(1+2=3\). Quaternion
\(B=(-d,\det)_{\mathbb Q}\) is non-split for remaining members (Hilbert
\(-1\) at \(2\) and the residue prime) and split for disc 1. Twisted
Kuga–Satake does not realize remaining \(W_K\). Picard–Lefschetz \(N\)
on one elliptic factor: \(N^2=0\), \(h^2\in\ker N\), remaining
\(W_K\not\subset\ker N\); Abel–Jacobi in Griffiths \(J^2\). Independent
stdlib genus / Nikulin verifier locks even discs \(64,4,2500\).
Moonen–Zarhin / van Geemen–Voisin / Markman survey are citations and
miss remaining members. Locks 103 / 123 / 404 / 202. Unrestricted Hodge
open. Weierstrass of even-CM NS stays open as `HC-615-ns-weierstrass`.

## Verifiers

```text
python3 research/scripts/verify_614.py
```

# Checkpoint 613

Date: 29 December 2026 (America/Denver).

## Type (1,3) CM; literature cross-check

Integral \(\iota\) with \(\iota^2=-d\) on even models of discs 64, 4,
2500. Each uniquely Nikulin-embeds in \(\mathrm{II}_{3,19}\).
\(\mathbb Q(i)\) matches disc 4 of iteration 612. Not Weil type.
Schoen / Markman / Kuga–Satake are citations and miss remaining Weil
members. Locks 103 / 123 / 404 / 202. Unrestricted Hodge open.

## Verifiers

```text
python3 research/scripts/verify_613.py
```

# Checkpoint 612

Date: 29 December 2026 (America/Denver).

## Type (1,3) Nikulin embedding; Weil HT is not IHS

Even model \(T=U^2\oplus D_4(-1)\) of the type-(1,3) half-twist has
signature \((2,6)\), disc \(4\), \(A=(\mathbb Z/2)^2\). Unique primitive
embedding into \(\mathrm{II}_{3,19}\). NS signature \((1,13)\). Type
(1,3) is not Weil type. Remaining Weil half-twists have Hodge
\((2,4,2)\) and signature \((4,4)\): not IHS. \(c_2=-1\neq c_2(U^4)\).
OG6 has \(b_2=8\) but signature \((3,5)\) disc \(3\). No lab cycle.
Locks 103 / 123 / 404 / 202. Unrestricted Hodge open.

## Verifiers

```text
python3 research/scripts/verify_612.py
```

# Checkpoint 611

Date: 22 December 2026 (America/Denver).

## van Geemen half-twist of remaining Weil members

Hodge numbers \((2,4,2)\), rank \(8\), signature \((4,4)\), disc class
\(1\), odd, \(c_2=-1\). Not K3 type. Square-\(6\) hyperplane matches
coarse \(K_2\) invariants and fails Hasse at \(2\). Type \((1,3)\) is
K3 type and is not Weil type. No lab cycle. Locks 103 / 123 / 404 /
202. Unrestricted Hodge open.

## Verifiers

```text
python3 research/scripts/verify_611.py
```

# Checkpoint 610

Date: 22 December 2026 (America/Denver).

## Remaining Weil members

\(\mathbb Q(\sqrt{-2})\) disc \(5\), \(\mathbb Q(i)\) disc \(3\),
\(\mathbb Q(\sqrt{-5})\) disc \(2\). Residue primes \(5,\ 3,\ 5\).
Poincaré Gram \(\mathrm{diag}(24,8d^2,8d)\); square-class of
\(\det W_K\) is \(d\). Hermitian / Poincaré / BBF discs are distinct.
Naive half-twists miss \(W_K\). No lab cycle. Locks 103 / 123 / 404 /
202. Unrestricted Hodge open.

## Verifiers

```text
python3 research/scripts/verify_610.py
```

# Checkpoint 609

Date: 22 December 2026 (America/Denver).

## Schoen field \(\mathbb Q(\sqrt{-3})\)

Not \(\mathbb Q(\sqrt{3})\). Hom-cups that work for \(\mathbb Q(i)\) miss
\(W_K\) here, even split. Poincaré Gram \(\mathrm{diag}(24,72,24)\).
\(\mu_3\) preserves \(W_K\). Schoen is a citation; no lab cycle. Locks
103 / 123 / 404 / 202. Unrestricted Hodge open.

## Verifiers

```text
python3 research/scripts/verify_609.py
```

# Checkpoint 608

Date: 21 December 2026 (America/Denver).

## K3 Mumford–Tate and generalized Kummer BBF

\(S_3\): \(\mathrm{MT}^{\mathrm{der}}=\mathrm{SO}(T)\simeq\mathrm{SO}(2,10)\).
Fermat: norm-1 torus of \(\mathbb Q(i)\). \(S_3\times F\) has 202 Hodge
classes, all algebraic (\(\mathrm{Hom}=0\)). BBF: \(K3^{[2]}\) rank 23
disc 2; \(K_2(A)\) rank 7 disc 6. Ten wrong BBF inputs rejected.
Non-split Weil classes do not lift through \(K_2(E\times E)\). Product
formula 103 / 123 / 404 still holds. Algebraicity of non-split \(W_K\)
is open.

## Verifiers

```text
python3 research/scripts/verify_608.py
```

# Checkpoint 607

Date: 21 December 2026 (America/Denver).

## SU(2,2) decomposition

On a general Weil fourfold the SU-invariant rational Hodge classes of
type \((2,2)\) are \(\langle h^2\rangle\oplus W_K\), dimensions
\(1+2=3\). The same split holds for disc \(1\) and for the non-split
discs \(5,2,2\) and \(\mathbb Q(i)\) disc \(3\). A test element of
\(\mathrm{SU}(2,2)\) preserves both summands. Split Hom-cups realize
\(W_K\) only on \(E^4\); they miss the three other fields, and they do
not live on \(\mathbb Q(i)\) disc \(3\). Polarization products, the
naive even wedge, and the \((4,0)\) eigenwedge miss \(W_K\). Schoen
applies to \(\mathbb Q(\sqrt{-3})\) (cycle not in CI). Non-split
algebraicity is open. Product formula 103 / 123 / 404 still holds.

## Verifiers

```text
python3 research/scripts/verify_607.py
```

# Checkpoint 606

Date: 21 December 2026 (America/Denver).

## Non-split Weil type

For \(K=\mathbb Q(\sqrt{-2})\), \(\mathbb Q(\sqrt{-3})\), \(\mathbb Q(\sqrt{-5})\)
the plane \(W_K\) has rank \(2\) and Hodge type \((2,2)\). Hermitian
discriminants \(5\), \(2\), \(2\) are not norms. The split \(E^4\) method
breaks. Sixteen wrong signatures are rejected. Product formula 103 / 123 /
404 still holds. Algebraicity of the non-split class is open.

## Verifiers

```text
python3 research/scripts/verify_606.py
```

# Checkpoint 605

Date: 17 December 2026 (America/Denver).

## Product formula

\[
\dim H^{2,2}(S\times S')=2+\rho\rho'+\operatorname{rank Hom}_{\mathrm{Hdg}}(T,T').
\]

Library: `src/hodge_lab/product_formula.py`. Regression: 103, 123, 126
(falsified), 404, error 3. Covers RM and CM by the degree of End.

## Discriminant 1, split \(E^4\)

The Weil plane \(W_K\) on \(A=E^4\), \(K=\mathbb Q(i)\), is the rank-\(2\)
type-\((2,2)\) space cut out by \(\det H_\sigma\). It equals an explicit
cup of Hom-divisors (exact vector identity, two methods). Algebraic on
this split model. The general Weil fourfold remains open.

## Still settled from 604

- \(\rho(S_3)=10\), \(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q\), 103 classes
  on \(S_3\times S_3\), all algebraic.
- Fivefold \(S_3\times S_3\times\mathbb P^1\): 123.
- Fermat \(\times\) Fermat: 404.

## Open

- Weil class on a general abelian fourfold of Weil type (pre-registered).
- The unrestricted rational Hodge conjecture.

## Verifiers

```text
python3 research/scripts/verify_605.py
```

# Checkpoint 604

Date: 17 December 2026 (America/Denver).

## Settled for \(S_3\)

- \(\rho=10\), \(T\) rank 12, \(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q\).
- Hodge classes on \(S_3\times S_3\): dimension 103, all algebraic.
- Fivefold \(S_3\times S_3\times\mathbb P^1\): dimension 123. The count 126
  assumed false degree-4 RM.

## Fermat CM product

- \(\rho(F)=20\), \(T\) rank 2, \(\mathrm{End}_{\mathrm{Hdg}}=\mathbb Q(i)\).
- Hodge classes on \(F\times F\): 404, generated by lines and the graph of
  \((X:Y:Z:W)\mapsto(iX:Y:Z:W)\).

## Open

- Weil class on a general abelian fourfold of Weil type (pre-registered).
- The unrestricted rational Hodge conjecture.

## Verifiers

```text
python3 research/scripts/verify_604.py
```
