# Iteration 618 — disc-64 charpoly, D11 Weierstrass, \(W_K\) cycle, Ext¹_MHS

Date: 29 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed. Remaining \(W_K\) is not a lab
cycle. Disc-64 MW=0 is not proved.

## 1. Extra-prime Lefschetz and the palindromic candidate \(C_5\)

The locked Weierstrass model is
\[
y^2 = x^3 + t^4(t-1)^2 x + t^3(1-t)^3,
\]
with Kodaira fibres \(\mathrm{I}_0^{*3}+6\mathrm{I}_1\) and trivial lattice
\(U\oplus D_4^3\) of rank 14 and discriminant 64. Iteration 617 pinned
split-aware traces at \(p=13\equiv 1\pmod 4\) (\(N=322\)) and
\(p=7\equiv 3\pmod 4\) (\(N=110\)). This iteration extends the
independent \(\mathbb F_p\) quadratic-residue count to five further good
primes spanning both residue classes modulo 4.

| \(p\) | \(p\bmod 4\) | \(N\) | \(\tau\) | \(\mathrm{triv}_{\mathbb F_p}\) | \(\tau-\mathrm{triv}\,p\) | Picard interval |
| --- | --- | --- | --- | --- | --- | --- |
| 5 | 1 | 68 | 42 | 9 | −3 | [9, 15] |
| 11 | 3 | 208 | 86 | 8 | −2 | [8, 14] |
| 17 | 1 | 474 | 184 | 10 | 14 | [10, 16] |
| 19 | 3 | 540 | 178 | 9 | 7 | [9, 15] |
| 23 | 3 | 708 | 178 | 8 | −6 | [8, 14] |

None sit at \(14p\). At \(p=11\) and \(p=23\) the Weil bound forces the
\(\mathbb F_p\)-rational Picard number to be at most 14. That bounds the
rational rank, not \(\rho_{\mathrm{geom}}\).

Orbit-corrected traces at \(p=5\), \(n=1..4\), using
\(\mathrm{Tr}(\mathrm{Frob}^n\mid NS_{\mathrm{triv}})=\mathrm{triv}(n)\cdot q\),
give transcendental power sums \(-3,-31,-72,61\). Newton's identities
produce \(e=(1,-3,20,-75,250)\). Palindromicity of a degree-8 K3 Weil
polynomial then yields
\[
C_5(T)=T^8+3T^7+20T^6+75T^5+250T^4+1875T^3+12500T^2+46875T+5^8.
\]
\(C_5(5)=2500000\neq 0\), \(C_5(-5)=625000\neq 0\), and \(C_5\) is coprime
to \(T^2\pm 25\) and \(T^2\pm 5T+25\), so there is no degree-2 cyclotomic
Tate class at this prime. The van Luijk quantity
\(C_5(5)C_5(-5)/5^{14}=256\) has square class 1 and does not cut extra
rank. A second complete charpoly is not computed (\(p=11\), \(n=4\) is
\(\mathbb F_{11^4}\)). The two-prime discriminant test is therefore
incomplete. MW=0 is **not** proved.

## 2. Disc-2500 reduction obstruction and D11 Weierstrass

The E8\(\oplus\)A3 Jacobian
\[
y^2 = x^3 + (t^4-3t^8)x + (t^5+2t^{12})
\]
has Kodaira \(\mathrm{II}^*+\mathrm{I}_4+10\mathrm{I}_1\), Euler 24,
trivial lattice of rank 13 and det 4. Resolved counts are II* \(9p+1\)
and I4 cycle \(4p\). Lefschetz traces sit at \(13p\) exactly for
\(p=5,11,23\). A \(\mathbb Q(t)\)-rational section would reduce to an
extra \(\mathbb F_p\)-class and move \(\tau\). Hence this Jacobian has
MW\((\mathbb Q(t))=0\) and does not realise the rank-14 disc-2500 NS
over \(\mathbb Q\). Height 625 still forces \(O.P\in\{311,312,313\}\);
no such section is constructed.

The second r=1 ADE frame is \(D_{11}\) (Kodaira \(\mathrm{I}_7^*\)).
The unique primitive integer solution of \(4p^3+27q^2=0\) is
\((p,q)=(-3,\pm 2)\); the monomial model \(A=-3t^2\), \(B=2t^3\) has
discriminant identically zero. An unscaled 1-jet with
\((a_3,b_4)=(-1,1)\) produces a \(t^8\) coefficient \(-9\), not
divisible by the linear kernel coefficient 108. A scaled integer jet
in that kernel yields
\begin{align*}
A &= -3t^2+6t^3+9t^4+12t^5+30t^6+72t^7+194t^8,\\
B &= 2t^3-6t^4-6t^5-2t^6-6t^7-6t^8-6t^9,
\end{align*}
with \(\mathrm{I}_7^*\) at \(t=0\), \(\mathrm{I}_0\) at infinity, 11
\(\mathrm{I}_1\), Euler 24, trivial lattice \(U\oplus D_{11}\) of rank
13 and det 4. This realises the \(D_{11}\) lattice frame as an elliptic
K3. F_p traces do not sit at \(13p\), so the 13p obstruction of the
E8\(\oplus\)A3 Jacobian does not apply. No height-625 section is
constructed. Kneser–Nishiyama 2-neighbour identification of the two
Jacobians (same transcendental lattice) is not claimed.

## 3. Intrinsic cycle attack for \(\mathbb Q(\sqrt{-5})\)

Kuga–Satake dimension 64 \(\neq 4\) and 5-isogenies preserving \(W_K\)
remain as 617 negative controls. Additionally:

- A Schoen-style fibre product of rational elliptic surfaces is a
  Calabi–Yau threefold, not an abelian fourfold. Schoen's correspondence
  is a citation for \(K=\mathbb Q(\sqrt{-3})\) and does not cover
  \(\mathbb Q(\sqrt{-5})\) disc 2.
- A Prym of a curve cover is weight 1 of dimension \(g-g'\). No Prym in
  this lab has Weil type \(\mathbb Q(\sqrt{-5})\) at Hermitian disc 2.
- Hom-divisor cups miss \(W_K\) for \(d=5\) (locked since 609); the
  projection of remaining \(W_K\) onto that span is zero. The disc-1
  control still hits.
- Hermitian disc is constant in polarised families, so disc 2 cannot
  specialise to the split disc-1 Hom-cup member while keeping \(K\).
- Special CM fibres and 1-dimensional Baily–Borel strata, where the
  Mumford–Tate group drops, produce extra Hodge tensors on the special
  fibre. Those extra classes are not a cycle spanning generic \(W_K\):
  \(N(W_K)\) has rank 2 on every 1-dimensional cusp, so \(W_K\notin\ker N\).

The required geometric input is still an algebraic cycle on \(A\)
spanning \(W_K\). `cycle_constructed` is false.

## 4. Ext¹_MHS / Griffiths–Green–Voisin certificate

The LMHS of \(N_r\) with \(N_r^2=0\) has graded pieces locked as
\(20/30/20\), \(28/14/28\), \(34/2/34\), \(34/2/34\) for \(r=1..4\).
Carlson: \(\mathrm{Ext}^1_{\mathrm{MHS}}(\mathrm{Gr}_4,\mathrm{Gr}_2(-1))\)
is the morphism \(N\). Restricting to remaining \(W_K\), the class is
nonzero iff \(N(W_K)\neq 0\). That rank is 2 at every scanned 1-dim and
0-dim cusp (12 rows: 4 values of \(r\) times 3 remaining fields).
Griffiths–Green–Voisin: the singularity of a normal function is
\(N(W_K)\) in the vanishing cohomology, rank 2. Kerr–Pearlstein
admissible-NF therefore fails on the entire scanned boundary.

The machine-checkable certificate is
`research/certificates/iteration_618/su22_ext_ggv.json`, compared by
the 618 stdlib verifier and recomputed from scratch by the independent
stdlib verifier (no 618 lab imports). This is a boundary obstruction,
not an interior algebraicity obstruction, and not a lab cycle.

Locks 103 / 123 / 404 / 202. Pre-registered next test
`HC-619-disc64-second-charpoly-wk-cycle`. Status of
`HC-618-disc64-charpoly-height-section` stays **open**.
