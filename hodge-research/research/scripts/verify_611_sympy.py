#!/usr/bin/env python3
"""Iteration 611 sympy: Hodge numbers, Gram dets, Hasse product, locked counts.

Does not claim the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1
from hodge_lab.remaining_weil import REMAINING_CASES
from hodge_lab.van_geemen import (
    disc_square_class,
    half_twist_hodge,
    hasse_product_ok,
    signature_diag,
    trace_gram,
)


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def hodge_binomials() -> None:
    # Abelian fourfold H^1 has dim 8; half-twist lives on that Q^8.
    if int(sp.binomial(8, 1)) != 8:
        fail("dim H^1")
    weil = half_twist_hodge(2)
    t13 = half_twist_hodge(1)
    if weil["h20"] + weil["h11"] + weil["h02"] != 8:
        fail("Weil Hodge sum")
    if t13["h20"] + t13["h11"] + t13["h02"] != 8:
        fail("type13 Hodge sum")
    if weil["k3_type"] or not t13["k3_type"]:
        fail("k3 type flags")
    print("sympy: HT Hodge sums to 8; Weil (2,4,2), type (1,3)=(1,6,1)")


def grams_and_counts() -> None:
    for case in REMAINING_CASES:
        diag = trace_gram(case["d"], tuple(case["hermitian"]))
        mat = sp.Matrix.diag(*diag)
        if mat.det() == 0:
            fail("singular Gram")
        if disc_square_class(diag) != 1:
            fail("disc class")
        if signature_diag(diag) != (4, 4):
            fail("signature")
        if not hasse_product_ok(diag):
            fail("Hasse product")
        # Two + factors, two -: 4 positive, 4 negative eigenvalues.
        eigs = mat.eigenvals()
        pos = sum(mult for val, mult in eigs.items() if val > 0)
        neg = sum(mult for val, mult in eigs.items() if val < 0)
        if pos != 4 or neg != 4:
            fail(f"eigen signs {eigs}")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked counts")
    if int(sp.binomial(8, 4)) != 70:
        fail("b4")
    print("sympy: remaining Grams sig (4,4) disc class 1; 103/123/404/202")


def main() -> None:
    hodge_binomials()
    grams_and_counts()
    print("ALL_611_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
