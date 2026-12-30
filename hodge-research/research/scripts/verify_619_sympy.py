#!/usr/bin/env python3
"""Iteration 619 sympy: Matrix rank of new Weil planes; product formula.

Does not claim the Hodge conjecture or disc-64 MW=0.
"""

from __future__ import annotations

import sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.higher_cm_family import HDG_D4XF, HDG_D4XS3, HDG_D4XD4  # noqa: E402
from hodge_lab.product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1  # noqa: E402
from hodge_lab.weil_type import weil_plane  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def ranks() -> None:
    for d in (7, 11, 1, 2, 5):
        plane = weil_plane(d)
        m = sp.Matrix([plane["re"], plane["im"]])
        if m.rank() != 2:
            fail(f"rank d={d}")
        if list(plane["hodge_type"]) != [2, 2]:
            fail(f"type d={d}")
    print("sympy: Matrix rank 2 for d=1,2,5,7,11")


def products() -> None:
    rho, end = 14, 2
    if 2 + rho * rho + end != HDG_D4XD4 or HDG_D4XD4 != 200:
        fail("200")
    if 2 + 14 * 10 + 0 != HDG_D4XS3 or HDG_D4XS3 != 142:
        fail("142")
    if 2 + 14 * 20 + 0 != HDG_D4XF or HDG_D4XF != 282:
        fail("282")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked")
    print("sympy: 200 = 2+14^2+2; 142 = 2+14*10; 282 = 2+14*20")


def main() -> None:
    ranks()
    products()
    print("ALL_619_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
