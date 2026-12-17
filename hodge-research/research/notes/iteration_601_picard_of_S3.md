# Picard number of \(S_3\): what is proved, what is known, what remains

Date: 17 December 2026 (America/Denver).

This note records the state of the geometric Picard number of the elliptic
K3 surface \(S_3\) after iteration 601. It is not a proof of the Hodge
conjecture.

## What is new here

- The van Luijk comparison of Artin–Tate discriminants at \(p=7\) and \(p=17\)
  is re-checked from scratch in CI, and yields
  \(10\le\rho(S_3/\mathbb C)\le 13\).
- Resolved point counts of \(S_3\) at the good primes \(19,23,29,31,37,41\)
  are stored, with every prime, field polynomial, and integer \(N\) in
  `research/certificates/iteration_601/frobenius.json`. The counting program
  is `research/scripts/s3_pointcount.c`.
- Weil-polynomial *candidates* at \(19,23,29\) all have 14 algebraic
  eigenvalues, matching the pattern at \(7,11,17\). None of those three
  polynomials is unique from the traces computed so far.
- The trivial lattice \(U\oplus D_4(-1)\oplus A_1(-1)^4\) has Gram determinant
  \(-64\) and signature \((1,9)\). There is no polynomial Mordell–Weil section
  of degree \(\le 3\), no 2-torsion over \(\mathbb Q(u)\), and no monic
  degree-4 polynomial section.

The upper bound is still 13. The lower bound is still 10.

## What is known in the literature

Tate's conjecture for K3 surfaces in odd characteristic is a theorem
(Madapusi Pera, Charles, Kim–Madapusi Pera). For an elliptic K3 it identifies
the geometric Picard number of a reduction with the number of Frobenius
eigenvalues of the form \(p\zeta\). Artin–Tate (Milne, after Tate) then gives
the square class of \(\mathrm{Disc}\,\mathrm{NS}\) up to the square
\(\#\mathrm{Br}\) (Lorenzini–Liu–Raynaud). Van Luijk's method compares those
square classes at two primes of equal Picard number; if they differ, the
complex Picard number is strictly smaller. The method was introduced to
produce K3 surfaces of Picard number 1 over \(\mathbb Q\), and has been used
extensively by Elsenhans–Jahnel and others.

The Shioda–Tate formula writes \(\rho=10+\mathrm{rank}\,\mathrm{MW}\) for this
Kodaira configuration \(I_0^*+4I_2+8I_1+II\). Lefschetz \((1,1)\) settles the
Hodge conjecture in codimension 1 on any K3, independently of \(\rho\).
Real multiplication of degree 4 on a K3 transcendental lattice is discussed
by Bayer-Fluckiger–van Geemen–Schütt, arXiv:2401.04072; that paper is not
quoted here for an \(n=16\) family.

## The honest gap to the unrestricted conjecture

The remaining obstruction on this particular surface is the integer
\(\rho(S_3/\mathbb C)\in\{10,11,12,13\}\). Ruling out 13 requires a good prime
with geometric Picard number at most 12, or extra independent curves over
\(\mathbb C\). Ruling out 12 requires a prime of Picard number 10, or a
discriminant comparison at rank 12. The traces at \(19,23,29\) are compatible
with Picard number 14 at those reductions, which cannot cut 13.

Even if that integer were 10, two further gaps would remain: the action of
the dihedral correspondence on the whole transcendental lattice (proved only
on \(H^{2,0}\)), and the Hodge conjecture in codimension greater than 1 on
varieties other than this K3. A product \(S_3\times S_3\) would become
accessible only after the transcendental lattice of \(S_3\) is known. The
unrestricted rational Hodge conjecture for smooth complex projective varieties
is open.
