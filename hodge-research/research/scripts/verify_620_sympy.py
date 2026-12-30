#!/usr/bin/env python3
"""Iteration 620 sympy: Matrix rank of W_K; support count via nonzero entries.

Does not claim the Hodge conjecture or disc-64 MW=0.
"""

from __future__ import annotations

import sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1  # noqa: E402
from hodge_lab.weil_type import COMBOS, weil_plane  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def main() -> None:
    all4 = frozenset({0, 1, 2, 3})
    for d in (1, 2, 3, 5, 7, 11):
        plane = weil_plane(d)
        m = sp.Matrix([plane["re"], plane["im"]])
        if m.rank() != 2:
            fail(f"rank {d}")
        for vec in (plane["re"], plane["im"]):
            nz = [c for c in vec if c]
            if len(nz) != 8:
                fail(f"nterms {d}")
            for combo, coeff in zip(COMBOS, vec):
                if coeff and frozenset(i // 2 for i in combo) != all4:
                    fail(f"support {d}")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked")
    print("sympy: rank 2 and 8 four-factor terms for d=1,2,3,5,7,11")
    print("ALL_620_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
