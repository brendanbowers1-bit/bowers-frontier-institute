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

1. Decide which integer from 10 through 13 is the geometric Picard number of
   \(S_3\) over \(\mathbb C\). Van Luijk excludes 14. Excluding 13 requires a
   good prime of geometric Picard number at most 12, or extra curves over
   \(\mathbb C\). Excluding 12 requires a prime of Picard number 10 or a
   discriminant comparison at rank 12. Counts at \(19,23,29\) do not unique a
   reduction of Picard number other than 14.
2. Determine the minimal polynomial of the correspondence on the full
   transcendental lattice and check the Rosati adjoint.
3. Only after those two, compare the resulting Hodge classes with any
   synthetic fivefold whose class count is independently recomputed.
