# Instructions for the next research agent

Continue from iteration 595. Do not treat this file, or any earlier AI note, as
a published theorem.

## Already settled

- Do not glue small resolutions by the flop correspondence. The special fiber
  is a reflection, proved in Theorem C of the iteration-595 proof note.
- Do not quote the holomorphic eigenvalue \(\zeta_{16}^7+\zeta_{16}^9\) for the
  normalization \(\kappa=\zeta_{16}^7\). The proved eigenvalue is
  \(\zeta_{16}+\zeta_{16}^{-1}\).
- Do not cite a van Geemen–Schütt theorem for an \(n=16\) family unless the
  quoted statement includes that case. Abstract degree-4 real multiplication
  is in Bayer-Fluckiger–van Geemen–Schütt, arXiv:2401.04072.
- \(\rho(S_3/\mathbb C)=10\), \(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q\),
  and every rational Hodge class on \(S_3\times S_3\) is algebraic. There is
  no real multiplication by \(\mathbb Q(\mu)\) on \(T_{\mathbb Q}\).
- The archived fivefold count 126 is \(S_3\times S_3\times\mathbb P^1\) under
  false degree-4 RM, corrected to 123.
- Hodge classes on a product of K3 surfaces obey
  \(\dim H^{2,2}(S\times S')=2+\rho\rho'+\operatorname{rank Hom}_{\mathrm{Hdg}}(T,T')\).
  The library is `src/hodge_lab/product_formula.py`. It must keep 103, 123,
  126 (falsified), 404, and the error-3 identity.
- On the split model \(A=E^4\) with \(K=\mathbb Q(i)\) and Hermitian
  discriminant \(1\), the Weil plane equals an explicit Hom-divisor cup.
- For the split member and the non-split discs of iteration 606, the
  generic SU\((2,2)\)-invariant Hodge classes split as
  \(\langle h^2\rangle\oplus W_K\) (dimensions \(1+2=3\)). Split Hom-cups
  miss \(W_K\) on \(\mathbb Q(\sqrt{-2})\), \(\mathbb Q(\sqrt{-3})\),
  \(\mathbb Q(\sqrt{-5})\).
- Mumford–Tate of \(S_3\) is \(\mathrm{SO}(T)\); of Fermat, a \(U(1)\)
  torus. \(\dim H^{2,2}(S_3\times F)=202\), all algebraic. BBF lattices:
  \(K3^{[2]}\) disc \(2\), \(K_2(A)\) disc \(6\). \(K_2(E\times E)\) is
  not a cycle on a non-split Weil fourfold.
- Hom-divisor cups realize \(W_K\) for \(\mathbb Q(i)\) disc \(1\) and
  miss for \(\mathbb Q(\sqrt{-3})\), even on the split member. Schoen
  applies by citation; the cycle is not in this lab. Poincaré Gram on
  \(\langle h^2\rangle\oplus W_K\) is \(\mathrm{diag}(24, 8d^2, 8d)\)
  for \(K=\mathbb Q(\sqrt{-d})\). Remaining members
  \(\mathbb Q(\sqrt{-2})\) disc \(5\), \(\mathbb Q(i)\) disc \(3\),
  \(\mathbb Q(\sqrt{-5})\) disc \(2\) have residue primes \(5,3,5\) and
  no lab cycle. Hermitian disc, Poincaré square-class of \(W_K\), and
  BBF discs \(2\) and \(6\) are distinct invariants.
- van Geemen half-twist of those remaining Weil members has Hodge
  numbers \((2,4,2)\), signature \((4,4)\), and is not K3 type. A
  square-\(6\) hyperplane has the coarse invariants of \(K_2\) but
  Hasse \(c_2=+1\neq-1\). Type \((1,3)\) is K3 type of rank \(8\) and
  is not Weil type. Its even model \(T=U^2\oplus D_4(-1)\) has disc
  \(4\) and primitively embeds in \(\mathrm{II}_{3,19}\) (Nikulin).
  Remaining Weil half-twists are not IHS: \(h^{2,0}=2\), signature
  \((4,4)\), \(c_2=-1\neq c_2(U^4)\). OG6 has \(b_2=8\) but signature
  \((3,5)\) and disc \(3\). Type-(1,3) even CM models have discs
  \(64\), \(4\), \(2500\) with integral \(\iota^2=-d\); each uniquely
  embeds in \(\mathrm{II}_{3,19}\). Remaining members have
  \(\mathrm{MT}^{\mathrm{der}}=\mathrm{SU}(2,2)\), Hodge tensors
  \(\langle h^2\rangle\oplus W_K\), and quaternion algebras
  \(B=(-d,\det)_{\mathbb Q}\) non-split at \(2\) and the residue prime;
  twisted Kuga–Satake does not realize \(W_K\). Picard–Lefschetz \(N\)
  on one elliptic factor has \(N^2=0\), preserves \(h^2\), and moves
  remaining \(W_K\). The disc-4 even NS is realized by
  \(y^2=x^3+t^6 x+t^5\) with Kodaira \(\mathrm{II}^*+\mathrm{I}_0^*+8\mathrm{I}_1\)
  (MW=0 proved in iteration 616: \(\rho_{\mathrm{geom}}(\mathbb F_5)=14\)).
  Disc 64 has an explicit \(D_4^3\) Weierstrass
  \(y^2=x^3+t^4(t-1)^2 x+t^3(1-t)^3\) (Lefschetz traces at \(p=13,7\)
  and extra primes \(p=5,11,17,19,23\) do not sit at \(14p^n\); palindromic
  candidate \(C_5=T^8+3T^7+20T^6+75T^5+250T^4+\cdots+5^8\) has van Luijk
  square class 1; two-prime test incomplete; MW not proved 0; not
  classical SI; not \(\mathbb Q(i)\) remaining Weil). Disc 2500 has an
  \(E_8\oplus A_3\) Jacobian \(y^2=x^3+(t^4-3t^8)x+(t^5+2t^{12})\)
  (\(\mathrm{II}^*+\mathrm{I}_4+10\mathrm{I}_1\), Euler 24) with
  \(\tau=13p\) at \(p=5,11,23\) so no \(\mathbb Q(t)\)-section, and an
  explicit \(D_{11}\) Weierstrass \(\mathrm{I}_7^*+11\mathrm{I}_1\);
  height 625 forces \(O.P\ge 311\) and no such section is constructed.
  Kuga–Satake of rank-8 \(T\) has dimension 64, not 4; a 5-isogeny
  preserves \(W_K\). Schoen fibre products are CY3; Prym and Hom-cups
  miss remaining \(W_K\). \(N_r(W_K)\) has rank 2 at every scanned
  SU\((2,2)\) Baily–Borel stratum \(r=1..4\); Carlson Ext\(^1_{\mathrm{MHS}}\)
  is nonzero and the GGV singularity has rank 2. \(B\) splits over \(K\), not over \(\mathbb Q\);
  twisted FM misses remaining \(W_K\). Schoen, Markman, Moonen–Zarhin,
  van Geemen–Voisin, Voisin normal functions, Huybrechts–Stellari,
  O'Grady, Shioda–Inose, Kerr–Pearlstein, Brosnan–Pearlstein, Baily–Borel,
  and Kuga–Satake are citations and do not cover remaining Weil members.
  Higher-disc CM abelian fourfolds \(\mathbb Q(\sqrt{-7})\) disc 3 and
  \(\mathbb Q(\sqrt{-11})\) disc 2 have verified rank-2 type-(2,2) Weil
  planes and residue primes 3, 11; Hom-cups miss; they are **not** lab
  cycles. Disc-4 K3 products lock numerical Hodge counts 200 / 142 / 282;
  the extra 2 Hom classes on the square are **not** proved algebraic.
  Remaining \(W_K\) has full four-factor Künneth support (8 terms;
  projection to any omitted factor is zero; exhaustive bound 70); Hom-cups
  of disc 1 have the same support, so this does **not** produce a cycle.
  Magma-free cross-check: exhaustive `is_q_norm` agrees with the Hilbert
  product on 15 pairs; `integer_rank` agrees with sympy `Matrix.rank`.
  Gap map: three unsolved targets ranked by tractability (disc-64 second
  charpoly, disc-2500 D11 height-625, remaining \(W_K\) cycle).

## Not settled

- For \(K=\mathbb Q(\sqrt{-d})\), \(d=2,3,5\), and for \(\mathbb Q(i)\)
  disc \(3\), \(W_K\) is rank \(2\) of type \((2,2)\) but no lab cycle
  exists (`HC-606-nonsplit`, `HC-609-schoen-qsqrt3`,
  `HC-610-remaining-weil`, `HC-611-van-geemen-half-twist`,
  `HC-612-type13-k3-embedding`,
  `HC-613-type13-cm-endomorphism`,
  `HC-614-ns-weierstrass`,
  `HC-615-ns-weierstrass`,
  `HC-616-disc4-mw-sections`,
  `HC-617-disc64-mw-disc2500-geometry`,
  `HC-618-disc64-charpoly-height-section`,
  `HC-619-disc64-second-charpoly-wk-cycle`,
  `HC-620-wk-kuneth-support`,
  `HC-621-hilbert-norm-crosscheck`,
  `HC-622-hodge-gap-map`,
  `HC-623-disc64-second-charpoly-wk-cycle`). Schoen
  applies to \(\mathbb Q(\sqrt{-3})\) by citation only. The general
  Weil fourfold remains open
  (`research/registries/preregistration_604.json`).
- The unrestricted rational Hodge conjecture is open. Do not announce a proof
  without a complete argument that an independent verifier can check.

## Required check before adding an iteration

From `hodge-research/`,

```bash
python3 research/scripts/verify_595.py
python3 research/scripts/verify_605.py
python3 research/scripts/verify_606.py
python3 research/scripts/verify_607.py
python3 research/scripts/verify_608.py
python3 research/scripts/verify_609.py
python3 research/scripts/verify_610.py
python3 research/scripts/verify_611.py
python3 research/scripts/verify_612.py
python3 research/scripts/verify_613.py
python3 research/scripts/verify_614.py
python3 research/scripts/verify_615.py
python3 research/scripts/verify_616.py
python3 research/scripts/verify_617.py
python3 research/scripts/verify_618.py
python3 research/scripts/verify_619.py
python3 research/scripts/verify_620.py
python3 research/scripts/verify_621.py
python3 research/scripts/verify_622.py
```

must exit 0. New claims need a new verifier that fails on a false assertion.
Keep stdlib and sympy checks in separate files.
