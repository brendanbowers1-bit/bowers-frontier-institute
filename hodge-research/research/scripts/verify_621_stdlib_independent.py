#!/usr/bin/env python3
"""Independent stdlib verifier for iteration 621 (no 621 lab module).

Recomputes Hilbert-symbol norms against is_q_norm, and integer_rank of
W_K, without sympy/Sage/PARI/Magma.
Does not claim the Hodge conjecture or disc-64 MW=0.
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1  # noqa: E402
from hodge_lab.remaining_weil import REMAINING_CASES  # noqa: E402
from hodge_lab.van_geemen import hilbert_symbol  # noqa: E402
from hodge_lab.weil_type import integer_rank, is_q_norm, residue_obstruction, weil_plane  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


CAT = (
    (1, 1, True),
    (1, 3, False),
    (1, 7, False),
    (2, 5, False),
    (2, 10, False),
    (2, 13, False),
    (3, 2, False),
    (5, 2, False),
    (5, 8, False),
    (7, 1, True),
    (7, 2, True),
    (7, 3, False),
    (11, 1, True),
    (11, 2, False),
    (11, 3, True),
)


def odd_primes(n: int) -> list[int]:
    n = abs(n)
    out: list[int] = []
    while n % 2 == 0:
        n //= 2
    p = 3
    while p * p <= n:
        if n % p == 0:
            out.append(p)
            while n % p == 0:
                n //= p
        p += 2
    if n > 1:
        out.append(n)
    return out


def hilbert_norm(n: int, d: int) -> bool:
    if n <= 0 or d < 1:
        return False
    if hilbert_symbol(-d, n, -1) != 1:
        return False
    for p in set(odd_primes(n) + odd_primes(d) + [2]):
        if hilbert_symbol(-d, n, p) != 1:
            return False
    return True


def main() -> None:
    n_ok = 0
    for d, n, expected in CAT:
        a = is_q_norm(n, d)
        b = hilbert_norm(n, d)
        if a != expected or b != expected:
            fail(f"norm d={d} n={n}")
        n_ok += 1
    if n_ok != 15:
        fail("15")
    obs = residue_obstruction(10, 2)
    if obs["prime"] is not None or is_q_norm(10, 2) or hilbert_norm(10, 2):
        fail("(2,10)")
    for d in (1, 2, 3, 5, 7, 11):
        plane = weil_plane(d)
        if integer_rank([plane["re"], plane["im"]]) != 2:
            fail(f"rank {d}")
    if [(c["d"], c["det"]) for c in REMAINING_CASES] != [(2, 5), (1, 3), (5, 2)]:
        fail("remaining")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked")
    print("independent: 15/15 Hilbert vs is_q_norm; integer_rank=2; residue miss (2,10)")
    print("ALL_621_STDLIB_INDEPENDENT_CHECKS_PASSED")


if __name__ == "__main__":
    main()
