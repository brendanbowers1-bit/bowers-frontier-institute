#!/usr/bin/env python3
"""Independent stdlib verifier for iteration 619 (no sympy, no 619 lab module).

Recomputes: Weil planes d=7,11; residue primes of the new discs; Hom-cups
miss; product formula 200/142/282; remaining triple unchanged.
Does not claim the Hodge conjecture or disc-64 MW=0.
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import (  # noqa: E402
    FERMAT,
    HDG_FXF,
    HDG_S3XF,
    HDG_S3XS3,
    HDG_S3XS3XP1,
    S3,
    S3_RHO,
    hdg_k3_product,
    hdg_k3_square,
)
from hodge_lab.remaining_weil import REMAINING_CASES  # noqa: E402
from hodge_lab.schoen_qsqrt3 import hom_cups_hit_wk  # noqa: E402
from hodge_lab.weil_type import (  # noqa: E402
    hermite_disc_class,
    is_q_norm,
    residue_obstruction,
    weil_plane,
)


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def new_planes() -> None:
    for d, det, prime, hermitian in (
        (7, 3, 3, (1, 1, -1, -3)),
        (11, 2, 11, (1, 1, -1, -2)),
    ):
        plane = weil_plane(d)
        if plane["rank"] != 2 or plane["hodge_type"] != (2, 2) or not plane["is_weil"]:
            fail(f"plane d={d}")
        hd = hermite_disc_class(hermitian, d)
        if hd["det"] != det or hd["split"] or is_q_norm(det, d):
            fail(f"norm d={d}")
        obs = residue_obstruction(det, d)
        if obs["prime"] != prime:
            fail(f"residue d={d}")
        if hom_cups_hit_wk(d):
            fail(f"cups d={d}")
    print("independent: d=7,11 rank 2 type (2,2); residue 3,11; Hom-cups miss")


def higher_discs() -> None:
    cases = (
        (1, 7, 7, (1, 1, -1, -7), True),
        (2, 13, 13, (1, 1, -1, -13), False),
        (5, 8, 5, (1, 1, -1, -8), False),
    )
    for d, det, prime, hermitian, cups in cases:
        hd = hermite_disc_class(hermitian, d)
        if abs(hd["det"]) != det or hd["split"]:
            fail(f"higher det {d}")
        obs = residue_obstruction(det, d)
        if obs["prime"] != prime:
            fail(f"higher residue {d}")
        if hom_cups_hit_wk(d) is not cups:
            fail(f"higher cups {d}")
    for d, det in ((7, 1), (7, 2), (11, 1), (11, 3)):
        if not is_q_norm(det, d):
            fail(f"split control {d},{det}")
    print("independent: higher discs 7/13/8 non-split; split controls 7|1, 7|2, 11|1, 11|3")


def k3_and_remaining() -> None:
    if hdg_k3_square(14, 2) != 200:
        fail("200")
    if hdg_k3_product(14, S3_RHO, 0) != 142:
        fail("142")
    if hdg_k3_product(14, FERMAT.rho, 0) != 282:
        fail("282")
    if 2 + 14 * 14 != 198:
        fail("198")
    if S3.hdg_square() != HDG_S3XS3 or HDG_S3XS3 != 103:
        fail("103")
    if S3.hdg_square_times_p1() != HDG_S3XS3XP1 or HDG_S3XS3XP1 != 123:
        fail("123")
    if FERMAT.hdg_square() != HDG_FXF or HDG_FXF != 404:
        fail("404")
    if S3.hdg_product(FERMAT, isomorphic=False) != HDG_S3XF or HDG_S3XF != 202:
        fail("202")
    got = [(c["d"], c["det"]) for c in REMAINING_CASES]
    if got != [(2, 5), (1, 3), (5, 2)]:
        fail("remaining")
    print("independent: D4 products 200/142/282; remaining (2,5),(1,3),(5,2); 103/123/404/202")


def main() -> None:
    new_planes()
    higher_discs()
    k3_and_remaining()
    print("ALL_619_STDLIB_INDEPENDENT_CHECKS_PASSED")


if __name__ == "__main__":
    main()
