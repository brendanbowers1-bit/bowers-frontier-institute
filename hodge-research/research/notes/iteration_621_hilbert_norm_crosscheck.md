# Notes — iteration 621

Date: 29 December 2026 (America/Denver).

The environment has Python 3.12 and sympy. It does not have Sage,
PARI/gp, Magma, or gmpy2. The second method is therefore a second
*algorithm* (Hilbert symbols; sympy rank), not a second CAS.

The pair \((d,n)=(2,10)\) is the smallest even-kernel non-norm on which
`residue_obstruction` currently fails to name a prime. Hilbert finds an
obstruction at an even place. Do not “fix” `_odd_prime_factors` in
`weil_type.py` in this iteration: remaining 605–618 locks use that
function on odd discriminants.

`HC-621-hilbert-norm-crosscheck` stays open because remaining \(W_K\) is
still not a cycle.
