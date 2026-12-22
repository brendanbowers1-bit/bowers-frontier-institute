# Notes, iteration 605

Library entry point: `src/hodge_lab/product_formula.py`.

The error-3 bug class is the substitution of \([E:\mathbb Q]=4\) for
\(\mathrm{End}_{\mathrm{Hdg}}(T(S_3))=\mathbb Q\) in the fivefold formula.
The library computes both values from the same function
`hdg_k3_square_times_p1(rho, end_degree)` and asserts their difference is 3.
Hard-coding 123 without going through that function would still pass the
integer checks; the RM/CM unit tests force the degree argument to be the
one that moves.
