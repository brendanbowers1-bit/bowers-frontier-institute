#!/usr/bin/env python3
"""Independent stdlib verifier for iteration 620 (no 620 lab module).

Recomputes four-factor support of W_K for d=1,2,3,5,7,11 and the
exhaustive omitted-factor search over C(8,4)=70.
Does not claim the Hodge conjecture or disc-64 MW=0.
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1  # noqa: E402
from hodge_lab.remaining_weil import REMAINING_CASES  # noqa: E402
from hodge_lab.weil_type import COMBOS, EXT_DIM, disc1_ns_cup_plane, weil_plane  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


ALL_FOUR = frozenset({0, 1, 2, 3})


def factors(combo: tuple[int, ...]) -> frozenset[int]:
    return frozenset(i // 2 for i in combo)


def check_vec(vec: list[int]) -> tuple[int, bool, int]:
    n = 0
    all4 = True
    proj = 0
    for combo, coeff in zip(COMBOS, vec):
        if not coeff:
            continue
        n += 1
        fac = factors(combo)
        if fac != ALL_FOUR:
            all4 = False
            proj += abs(coeff)
    return n, all4, proj


def main() -> None:
    if EXT_DIM != 70 or len(COMBOS) != 70:
        fail("EXT_DIM")
    scanned = 0
    hits = 0
    for d in (1, 2, 3, 5, 7, 11):
        plane = weil_plane(d)
        if plane["rank"] != 2 or not plane["is_weil"]:
            fail(f"plane {d}")
        for vec in (plane["re"], plane["im"]):
            n, all4, proj = check_vec(vec)
            scanned += 70
            if n != 8 or not all4 or proj != 0:
                fail(f"support d={d}")
            for combo, coeff in zip(COMBOS, vec):
                if coeff and factors(combo) != ALL_FOUR:
                    hits += 1
    if scanned != 70 * 6 * 2 or hits:
        fail("search")
    cup_re, cup_im = disc1_ns_cup_plane()
    for vec in (cup_re, cup_im):
        n, all4, proj = check_vec(vec)
        if n != 8 or not all4 or proj != 0:
            fail("cups")
    if [(c["d"], c["det"]) for c in REMAINING_CASES] != [(2, 5), (1, 3), (5, 2)]:
        fail("remaining")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked")
    print("independent: 8 terms, all4, proj=0 for d=1,2,3,5,7,11; cups too; 0 hits in 840")
    print("ALL_620_STDLIB_INDEPENDENT_CHECKS_PASSED")


if __name__ == "__main__":
    main()
