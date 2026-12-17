# Why van Luijk stalled, and the Galois-module cut to \(\rho=10\)

Date: 17 December 2026 (America/Denver).

## Negative result for classical van Luijk

Van Luijk's method, as used in iteration 600, compares two good reductions of
equal geometric Picard number whose Néron–Severi discriminants lie in
different square classes. For \(S_3\) those reductions are \(p=7\) and
\(p=17\), both of Picard number 14, with
\[
\mathrm{Disc}_7\equiv -1,\qquad \mathrm{Disc}_{17}\equiv -17
\]
in \(\mathbb Q^\times/(\mathbb Q^\times)^2\). The output is
\(\rho(S_3/\mathbb C)\le 13\).

This cannot be improved by more primes of Picard number 14. Geometric Picard
numbers of K3 reductions in odd characteristic are even, so specialization
from a rank-14 reduction never excludes the odd integer 13. A van Luijk pair
of rank-12 reductions would exclude 13 by specialization at either prime
alone (\(\rho\le 12\)) and would exclude 12 if the discriminants differed.
Traces at 19, 23, and 29 look like further +4 Picard jumps, not like
\(\rho_p=12\). If the extra block at every good reduction is four-dimensional,
no such pair exists, and classical van Luijk stops at 13.

Elsenhans–Jahnel's torsion-free cokernel (ANT 2011) upgrades equal-rank
specializations from “discriminants agree up to squares” to “discriminants
are equal”. That refines the exclusion of 14, already obtained, and does not
touch 13, where the ranks 13 and 14 are unequal.

## What Elsenhans–Jahnel does instead

Their Cambridge 2011 refinement uses the Galois module structure: geometric
Néron–Severi over \(\overline{\mathbb Q}\) injects as a Frobenius-stable
subspace of geometric Néron–Severi over \(\overline{\mathbb F}_p\). The extra
four algebraic eigenvalues at \(p=11\) have characteristic polynomial
\(T^4+11^4\), irreducible over \(\mathbb Q\). The trivial lattice is a
10-dimensional Frobenius-stable subspace already present over \(\mathbb C\),
so the extra rank over \(\mathbb C\) is 0 or 4. Van Luijk excludes 14.
Therefore
\[
\rho(S_3/\mathbb C)=10.
\]
The same extra polynomial at \(p=7\) allows extra ranks 0, 2, 4 and would
leave 12 open; \(p=11\) closes it. The extra polynomial at \(p=17\) is
\((T-17)^4\) and allows any extra rank 0 through 4, which is why a
\(p=17\)-style prime cannot cut 13 by Galois modules.

## Lower bound

No extra curve was found, and none exists: Mordell–Weil rank over
\(\mathbb C(u)\) is 0, and the intersection matrix of the trivial lattice is
the full geometric Néron–Severi lattice (rank 10, discriminant \(-64\)).

## One hypothesis for the next iteration

Compute the isometry of the rank-12 transcendental lattice induced, or not
induced, by the dihedral correspondence, and test the Rosati identity on that
lattice. That is the remaining obstruction to real multiplication on all of
\(T\) and to naming the Hodge classes on \(S_3\times S_3\) in \(T\boxtimes T\).
The unrestricted rational Hodge conjecture stays open either way.
