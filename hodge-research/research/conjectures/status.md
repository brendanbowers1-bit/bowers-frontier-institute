# Conjecture status

The rational Hodge conjecture for a smooth complex projective variety is open.
Nothing in this laboratory is a proof of the unrestricted statement.

## Proved in iteration 595

- The quartic \(E=\mathbb Q[t]/(t^4-4t^2+2)\) is totally real and cyclic.
- The displayed dihedral formulas define an algebraic correspondence on the
  Weierstrass K3 family \(S_s\). On \(H^{2,0}\) it acts by
  \(\zeta_{16}+\zeta_{16}^{-1}\), which is the negative of the previously
  stated eigenvalue.
- For \(s^3\notin\{0,1\}\) the minimal resolution of \(S_s\) is an elliptic K3
  surface with fibers \(I_0^*+4I_2+8I_1+II\), and its trivial lattice has
  rank 10.
- The flop graph of the base-changed \(A_1\) singularity specializes to a
  reflection and is not a Čech transition isomorphism.

## Corrected in iteration 597

The count \(\#X(\mathbb F_{7^4})=5796137\) in iteration 596 is 24 too large.
The corrected value is \(5796113\). The quotient of \(H^2\) by the rank-10
trivial lattice then has a unique weight-2 Weil polynomial,
\[
(T^2+49)^2(T^8-154T^6+10633T^4-369754T^2+5764801).
\]
Together with the trivial lattice, exactly 14 Frobenius eigenvalues are \(7\)
times a root of unity. The geometric Picard number of the reduction of \(S_3\)
at \(p=7\) is 14, so the geometric Picard number over \(\mathbb C\) lies
between 10 and 14. Details are in `research/audits/iteration_597.md`.

## Computed in iteration 622

Literature-grounded Hodge gap map: known cases versus lab
reproductions, with three unsolved targets ranked by tractability
(disc-64 second charpoly, disc-2500 D11 height-625, remaining \(W_K\)
cycle). Not a cycle. `HC-619`–`HC-622` stay **open**. Pre-registered
next test `HC-623-disc64-second-charpoly-wk-cycle`. Details in
`research/notes/hodge_gap_map.md`.

## Computed in iteration 621

Magma-free dual-method CI: exhaustive `is_q_norm` agrees with the
Hilbert-symbol product on 15 pairs \((d,n)\); `integer_rank` agrees
with sympy `Matrix.rank` on \(W_K\). Residue obstruction misses
\((d,n)=(2,10)\) (even kernel) while both methods report non-split.
`HC-619`, `HC-620`, and `HC-621-hilbert-norm-crosscheck` stay **open**.
Pre-registered next test `HC-622-hodge-gap-map`. Details in
`research/proofs/iteration_621_hilbert_norm_crosscheck.md`.

## Computed in iteration 620

Künneth four-factor support lemma for \(W_K\): \(d=1,2,3,5,7,11\),
exactly 8 nonzero terms, projection to any omitted factor is zero,
exhaustive bound \(C(8,4)=70\), no counterexample. Hom-cups of disc 1
have the same support; remaining \(W_K\) is **not** a lab cycle.
`HC-619` and `HC-620-wk-kuneth-support` stay **open**. Pre-registered
next test `HC-621-hilbert-norm-crosscheck`. Details in
`research/proofs/iteration_620_wk_kuneth_support.md`.

## Computed in iteration 619

New Weil members \(\mathbb Q(\sqrt{-7})\) disc 3 (residue 3) and
\(\mathbb Q(\sqrt{-11})\) disc 2 (residue 11): rank-2 type-(2,2)
planes; Hom-cups miss; **not** lab cycles. Higher Hermitian discs
7 / 13 / 8 of \(\mathbb Q(i)\) / \(\mathbb Q(\sqrt{-2})\) /
\(\mathbb Q(\sqrt{-5})\) are non-split. Disc-4 K3 products:
\(D_4\times D_4=200\), \(D_4\times S_3=142\), \(D_4\times F=282\);
extra Hom on the square not proved algebraic. Remaining triple
unchanged. `HC-619-disc64-second-charpoly-wk-cycle` stays **open**.
Pre-registered next test `HC-620-wk-kuneth-support`. Details in
`research/proofs/iteration_619_higher_cm_family.md`.

## Computed in iteration 618

Extra-prime Lefschetz of the disc-64 \(D_4^3\) Weierstrass at
\(p=5,11,17,19,23\) does not sit at \(14p\). The palindromic candidate
\(C_5=T^8+3T^7+20T^6+75T^5+250T^4+1875T^3+12500T^2+46875T+5^8\) has
van Luijk square class 1; the two-prime test is incomplete; MW=0 is
**not** proved. The E8\(\oplus\)A3 Jacobian has \(\tau=13p\) at
\(p=5,11,23\), so MW\((\mathbb Q(t))=0\) on that model. An explicit
\(D_{11}\) Weierstrass is \(\mathrm{I}_7^*+11\mathrm{I}_1\), Euler 24;
no height-625 section. Schoen fibre products are CY3; Prym and Hom-cups
miss remaining \(W_K\). Carlson Ext\(^1_{\mathrm{MHS}}\) / GGV
singularity rank 2 at every scanned SU\((2,2)\) cusp; certificate in
CI. Pre-registered next test
`HC-619-disc64-second-charpoly-wk-cycle`. Details in
`research/proofs/iteration_618_vl_d11_wk_ext.md`.

## Computed in iteration 617

Split-aware Lefschetz traces of the disc-64 \(D_4^3\) Weierstrass at
\(p=13\) (\(N=322\)) and \(p=7\) (\(N=110\)) do not sit at \(14p^n\),
so MW=0 is not proved; 2-torsion over \(\mathbb C(t)\) is empty.
The model \(y^2=x^3+(t^4-3t^8)x+(t^5+2t^{12})\) is
\(\mathrm{II}^*+\mathrm{I}_4+10\mathrm{I}_1\), Euler 24, trivial
lattice \(U\oplus E_8\oplus A_3\); Shioda height 625 forces
\(O.P\ge 311\) and no such section is constructed. Kuga–Satake of
rank-8 \(T\) has dimension 64 \(\neq 4\); a 5-isogeny of the
\(\mathbb Q(\sqrt{-5})\) fourfold preserves \(W_K\). Remaining \(W_K\)
is Kerr–Pearlstein non-admissible at every scanned SU\((2,2)\)
Baily–Borel stratum \(r=1..4\). Pre-registered next test
`HC-618-disc64-charpoly-height-section`. Details in
`research/proofs/iteration_617_mw_r1_ks_bb.md`.

## Computed in iteration 616

Mordell–Weil of \(y^2=x^3+t^6 x+t^5\) is 0: Shioda–Tate plus Lefschetz
point-counts at \(p=5\) (Weil polynomial \(T^8-750T^4+5^8\), no
cyclotomic Tate classes, \(\rho_{\mathrm{geom}}=14\)) and compatible
traces at \(p=13\). The Q(i) even type-(1,3) NS of disc 4 is therefore
the Néron–Severi lattice of this K3. Explicit disc-64 Weierstrass
\(y^2=x^3+t^4(t-1)^2 x+t^3(t-1)^3\) has Kodaira
\(\mathrm{I}_0^{*3}+6\mathrm{I}_1\) and is not classical Shioda–Inose
and not the \(\mathbb Q(i)\) remaining-Weil member. Disc 2500 has
positive-MW ADE frames; 5-isogeny and SI sandwiches fail because \(T\)
has rank 8. The LMHS of Picard–Lefschetz \(N\) on \(H^4\) is graded
\(20/30/20\); remaining \(W_K\) is a Kerr–Pearlstein non-admissible
singularity of rank 2, which blocks degeneration along this \(N\) and
does not algebraize the interior class. Pre-registered next test
`HC-617-disc64-mw-disc2500-geometry`. Details in
`research/proofs/iteration_616_mw_d43_lmhs.md`.

## Computed in iteration 615

Explicit Weierstrass \(y^2=x^3+t^6 x+t^5\) realizes Kodaira
\(\mathrm{II}^*+\mathrm{I}_0^*+8\mathrm{I}_1\) with Euler 24 and
trivial lattice \(U\oplus E_8\oplus D_4\) of disc 4, matching the
\(\mathbb Q(i)\) even type-(1,3) NS when MW=0 (not proved). Disc 64
admits the MW=0 frame \(D_4^3\). Disc 2500 admits no MW=0 ADE frame of
rank 12: a Jacobian elliptic K3 with MW=0 cannot realize that NS.
Griffiths \(J^2\) of a smooth abelian fourfold has dimension 28;
remaining \(W_K\) has topological monodromy \(N(W_K)\) of rank 2, so
the transcendental Abel–Jacobi obstruction is not engaged. The Brauer
class of \(B=(-d,\det)_{\mathbb Q}\) has order 2, splits over \(K\),
and does not yield a twisted Fourier–Mukai cycle. Pre-registered next
test `HC-616-disc4-mw-sections`. Details in
`research/proofs/iteration_615_weierstrass_aj_brauer.md`,
`research/notes/iteration_615_weierstrass_aj_brauer.md`, and
`research/notes/theorem_gap_ledger.md`.

## Computed in iteration 614

Remaining Weil members have generic Mumford–Tate derived group
\(\mathrm{SU}(2,2)\) and Hodge tensors \(\langle h^2\rangle\oplus W_K\).
Quaternion algebras \(B=(-d,\det)_{\mathbb Q}\) are non-split; twisted
Kuga–Satake does not realize \(W_K\). Picard–Lefschetz \(N\) on one
elliptic factor preserves \(h^2\) and moves remaining \(W_K\); the
lifting obstruction is Abel–Jacobi in Griffiths \(J^2\). An independent
stdlib genus / Nikulin verifier recomputes discs \(64,4,2500\).
Moonen–Zarhin, van Geemen–Voisin, and Markman’s Torelli/monodromy
survey are citations and do not algebraize remaining members.
Pre-registered next test `HC-615-ns-weierstrass`. Details in
`research/proofs/iteration_614_remaining_mt_ks_cs.md`,
`research/notes/iteration_614_remaining_mt_ks_cs.md`, and
`research/notes/theorem_gap_ledger.md`.

## Computed in iteration 613

Integral CM on even type-(1,3) models of discs 64, 4, 2500, each with
a unique Nikulin embedding into \(\mathrm{II}_{3,19}\). \(\mathbb Q(i)\)
matches the disc-4 lattice of iteration 612. Type (1,3) is not Weil
type. Literature cross-check: Schoen, Markman, and Kuga–Satake are
citations and do not cover remaining Weil members. Pre-registered next
test `HC-614-ns-weierstrass`. Details in
`research/proofs/iteration_613_type13_cm.md`,
`research/notes/iteration_613_type13_cm.md`, and
`research/notes/literature_crosscheck.md`.

## Computed in iteration 612

Type (1,3) even model \(T=U^2\oplus D_4(-1)\) has disc \(4\) and
discriminant group \((\mathbb Z/2)^2\). Nikulin gives a unique
primitive embedding into \(\mathrm{II}_{3,19}\); NS is
\(U\oplus E_8(-1)\oplus D_4(-1)\). Type (1,3) is not Weil type.
Remaining Weil half-twists of Hodge \((2,4,2)\) and signature
\((4,4)\) match no IHS (OG6 has \(b_2=8\) but signature \((3,5)\)
disc \(3\); Weil HT is not isometric over \(\mathbb Q_2\) to
\(U^4\)). Kuga–Satake dimension 64 is a citation, not a lab cycle.
Pre-registered next test `HC-613-type13-cm-endomorphism`. Details
are in `research/proofs/iteration_612_type13_embedding.md` and
`research/notes/iteration_612_type13_embedding.md`.

## Computed in iteration 611

van Geemen half-twist of the remaining Weil members has Hodge numbers
\((2,4,2)\) and signature \((4,4)\): not K3 type. The trace form is not
isometric over \(\mathbb Q\) to \(T(S_3)\), \(T(F)\), \(K3^{[2]}\), or
\(K_2\). A square-\(6\) hyperplane has the coarse invariants of \(K_2\)
but \(c_2=+1\neq-1\). Type \((1,3)\) is K3 type of rank \(8\) and is
not Weil type. Pre-registered next test
`HC-612-type13-k3-embedding`. Details are in
`research/proofs/iteration_611_van_geemen.md` and
`research/notes/iteration_611_van_geemen.md`.

## Computed in iteration 610

Remaining Weil members \(\mathbb Q(\sqrt{-2})\) disc \(5\),
\(\mathbb Q(i)\) disc \(3\), \(\mathbb Q(\sqrt{-5})\) disc \(2\) have
residue primes \(5,\ 3,\ 5\) and no lab cycle. Poincaré Gram of
\(\langle h^2\rangle\oplus W_K\) is \(\mathrm{diag}(24,8d^2,8d)\);
square-class of \(\det W_K\) is \(d\). Hermitian disc, Poincaré
square-class, and BBF discs \(2\) and \(6\) are distinct. Naive
half-twists miss \(W_K\). Executed next test
`HC-611-van-geemen-half-twist`. Details are in
`research/proofs/iteration_610_remaining_weil.md` and
`research/notes/iteration_610_remaining_weil.md`.

## Computed in iteration 609

The Schoen field is \(\mathbb Q(\sqrt{-3})\), not \(\mathbb Q(\sqrt{3})\).
Hom-divisor cups realize \(W_K\) for \(\mathbb Q(i)\) and miss for
\(\mathbb Q(\sqrt{-3})\) even on the split member. Poincaré pairing Gram
\(\mathrm{diag}(24,8,8)\) and \(\mathrm{diag}(24,72,24)\). \(\mu_3\)
preserves \(W_K\). Schoen’s theorem remains a citation. Executed next
test `HC-610-remaining-weil`. Details are in
`research/proofs/iteration_609_schoen_qsqrt3.md` and
`research/notes/iteration_609_schoen_qsqrt3.md`.

## Computed in iteration 608

Mumford–Tate of \(S_3\) is \(\mathrm{SO}(T)\); of Fermat, \(U(1)\).
\(\dim H^{2,2}(S_3\times F)=202\), all algebraic. BBF lattices of
\(K3^{[2]}\) and \(K_2(A)\) have discs \(2\) and \(6\). Non-split Weil
classes do not lift through those hyperkähler correspondences in this
lab. Pre-registered next test `HC-609-schoen-qsqrt3`. Details are in
`research/proofs/iteration_608_k3_mt_and_kummer.md` and
`research/notes/iteration_608_k3_mt_kummer.md`.

## Computed in iteration 607

The generic SU\((2,2)\)-invariant Hodge classes on a Weil fourfold split
as \(\langle h^2\rangle\oplus W_K\) (dimensions \(1+2=3\)) for the split
disc-\(1\) member and the non-split cases of iteration 606. Split
Hom-cups miss \(W_K\) on \(\mathbb Q(\sqrt{-2})\), \(\mathbb Q(\sqrt{-3})\),
\(\mathbb Q(\sqrt{-5})\). \(\mathbb Q(\sqrt{-3})\) is flagged as a Schoen
case with no cycle in this lab. Pre-registered next test
`HC-608-k3-mt-and-kummer`. Details are in
`research/proofs/iteration_607_mt_decomposition.md` and
`research/notes/iteration_607_mt_and_obstruction.md`.

## Computed in iteration 606

Non-split Weil-type fourfolds for \(\mathbb Q(\sqrt{-2})\), \(\mathbb Q(\sqrt{-3})\),
\(\mathbb Q(\sqrt{-5})\) have \(W_K\) of rank \(2\) and type \((2,2)\). Those
Hermitian classes are not norms, so the disc-\(1\) Hom-divisor cup cannot
start. Sixteen wrong Hodge signatures are rejected. Pre-registered test
`HC-606-nonsplit` remains open. Details are in
`research/proofs/iteration_606_nonsplit_weil.md` and
`research/notes/iteration_606_weil_and_open_cases.md`.

## Computed in iteration 605

The product formula
\(\dim H^{2,2}(S\times S')=2+\rho\rho'+\operatorname{rank Hom}_{\mathrm{Hdg}}(T,T')\)
is a tested library covering \(\mathrm{End}=\mathbb Q\), real multiplication,
and CM. Regression tests lock 103, 123, the falsified 126, 404, and the
error-3 identity. On the split fourfold \(E^4\) with \(K=\mathbb Q(i)\)
and Hermitian discriminant \(1\), the Weil plane equals an explicit
Hom-divisor cup (two methods). The general Weil fourfold remains open.
Details are in `research/proofs/iteration_605_product_formula.md`.

## Computed in iteration 604

Self-contained account of \(\rho(S_3)=10\), \(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q\),
and \(103\) algebraic Hodge classes on \(S_3\times S_3\). The archived
fivefold count 126 is \(S_3\times S_3\times\mathbb P^1\) under false
degree-4 RM and corrects to 123. The Fermat quartic product \(F\times F\)
has \(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q(i)\) and 404 Hodge classes,
all algebraic. A Weil class on a general abelian fourfold of Weil type is
pre-registered as open. Details are in
`research/proofs/iteration_604_s3xs3_and_fivefold.md`.

## Computed in iteration 603

The dihedral correspondence equals its transpose, is defined over
\(\mathbb Q(\mu)\), and preserves \(\mathrm{NS}\) and \(T\). It is Rosati
self-adjoint. Frobenius at \(p=11\) forces
\(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q\): there is no real multiplication
by \(\mathbb Q(\mu)\) on \(T_{\mathbb Q}\). Rational Hodge classes on
\(S_3\times S_3\) have dimension 103 and are all algebraic (point classes,
\(\mathrm{NS}\boxtimes\mathrm{NS}\), and the diagonal). Details are in
`research/proofs/iteration_603_end_hdg_is_q.md` and
`research/audits/iteration_603.md`. The unrestricted rational Hodge
conjecture remains open.

## Computed in iteration 602

Classical van Luijk cannot exclude 13: every unique reduction has even
geometric Picard number 14. Elsenhans–Jahnel Galois modules at \(p=11\) give
extra Frob-rank \(0\) or \(4\). Combined with van Luijk,
\[
\rho(S_3/\mathbb C)=10.
\]
Néron–Severi is the trivial lattice, discriminant \(-64\). The dihedral
correspondence is still known only on \(H^{2,0}\). The unrestricted rational
Hodge conjecture remains open. Details are in
`research/audits/iteration_602.md` and
`research/notes/iteration_602_van_luijk_stall.md`.

## Computed in iteration 601

The van Luijk interval \(10\le\rho(S_3/\mathbb C)\le 13\) is re-verified from
scratch. Point counts at the good primes \(19,23,29,31,37,41\) are recorded.
Weil candidates at \(19,23,29\) are compatible with geometric Picard number 14
at those reductions, but the middle coefficient is not unique from the traces
in hand, so 13 and 12 are not excluded. The trivial lattice has discriminant
\(-64\). There is no polynomial Mordell–Weil section of degree \(\le 3\) and no
monic degree-4 section. Details are in `research/audits/iteration_601.md` and
`research/notes/iteration_601_picard_of_S3.md`.

## Computed in iteration 600

The reductions at \(7\), \(11\), and \(17\) all have geometric Picard number 14.
Artin–Tate puts \(\mathrm{Disc}\,\mathrm{NS}\) at \(p=7\) and at \(p=17\) in the
square classes of \(-1\) and \(-17\). Van Luijk's comparison therefore yields
\[
10\le\rho(S_3/\mathbb C)\le 13.
\]
The integer is not identified. Details are in `research/audits/iteration_600.md`.

## Computed in iteration 599

At the good prime \(17\) the characteristic polynomial of Frobenius on \(H^2\)
is uniquely determined. The rank-10 trivial lattice contributes nine
eigenvalues \(+17\) and one eigenvalue \(-17\). The degree-12 quotient is
\((T-17)^4\) times an irreducible degree-8 factor with no root \(17\zeta\).
Exactly 14 roots are \(17\) times a root of unity, so this reduction also has
geometric Picard number 14. The interval over \(\mathbb C\) remains
\(10\) through \(14\). Two even counts recorded in iteration 596 were 24 too
large; the corrected values are what this polynomial uses. Details are in
`research/audits/iteration_599.md`.

## Computed in iteration 598

At the good prime \(11\) the characteristic polynomial of Frobenius on \(H^2\)
is uniquely determined. Exactly 14 roots are \(11\) times a root of unity, four
of them coming from \(T^4+11^4\) beyond the rank-10 trivial lattice. The
geometric Picard number of this reduction is 14. The interval over
\(\mathbb C\) is unchanged. Details are in `research/audits/iteration_598.md`.

## Open, in the order that blocks further claims

1. Construct a cycle for a Weil class on a special abelian fourfold of Weil
   type, or keep `HC-604-Weil` and `HC-606-nonsplit` open. Do not announce
   a counterexample. Schoen applies to \(\mathbb Q(\sqrt{-3})\) by citation;
   that cycle is not in this lab.
2. Construct a cycle for the remaining Weil families
   (`HC-610-remaining-weil`), or keep them open. The van Geemen
   half-twist of those members is not K3 type
  (`HC-611-van-geemen-half-twist`). The type-\((1,3)\) even
   lattice embeds in \(\mathrm{II}_{3,19}\)
   (`HC-612-type13-k3-embedding`) and is not Weil type. Integral
   CM on even models of discs 64, 4, 2500
   (`HC-613-type13-cm-endomorphism`) is not a \(W_K\) cycle. Test
   Weierstrass models of those NS lattices
   (`HC-614-ns-weierstrass`) or keep it open. Schoen’s
  \(\mathbb Q(\sqrt{-3})\) cycle is still not in this lab. Do not
  announce a counterexample.
3. The unrestricted rational Hodge conjecture remains open.
