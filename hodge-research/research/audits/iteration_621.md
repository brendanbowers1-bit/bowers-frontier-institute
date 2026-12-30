# Audit, iteration 621

Date: 29 December 2026 (America/Denver).

Narrow claims: exhaustive `is_q_norm` agrees with the Hilbert-symbol
product on 15 pairs; stdlib `integer_rank` agrees with sympy
`Matrix.rank` on \(W_K\) for \(d=1,2,3,5,7,11\); residue obstruction
misses \((2,10)\) while both methods report non-split.

Not claimed: unrestricted Hodge; a remaining \(W_K\) cycle; disc-64
MW=0; a Sage/PARI/Magma computation. `HC-619`–`HC-621` stay open.

Independent stdlib verifier recomputes Hilbert vs `is_q_norm` without
importing `hilbert_norm_crosscheck`. Locks 103 / 123 / 404 / 202.
