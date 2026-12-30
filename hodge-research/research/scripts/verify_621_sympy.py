#!/usr/bin/env python3
"""Iteration 621 sympy: Matrix.rank agrees with integer_rank on W_K.

Does not claim the Hodge conjecture or disc-64 MW=0.
"""

from __future__ import annotations

import sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1  # noqa: E402
from hodge_lab.weil_type import integer_rank, weil_plane  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def main() -> None:
    for d in (1, 2, 3, 5, 7, 11):
        plane = weil_plane(d)
        std = integer_rank([plane["re"], plane["im"]])
        sy = int(sp.Matrix([plane["re"], plane["im"]]).rank())
        if std != 2 or sy != 2 or std != sy:
            fail(f"rank d={d} std={std} sy={sy}")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked")
    print("sympy: Matrix.rank == integer_rank == 2 for d=1,2,3,5,7,11")
    print("ALL_621_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
