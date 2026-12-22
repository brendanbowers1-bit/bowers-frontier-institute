#!/usr/bin/env python3
"""Iteration 610 sympy: minpoly of remaining fields, Gram dets, locked counts.

Does not claim the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1
from hodge_lab.remaining_weil import gram_h2_w_formula, gram_w_formula, poincare_square_class


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def remaining_fields() -> None:
    t = sp.symbols("t")
    for d, label in ((2, "Q(sqrt(-2))"), (1, "Q(i)"), (5, "Q(sqrt(-5))")):
        poly = sp.Poly(t**2 + d, t)
        if not poly.is_irreducible:
            fail(f"{label} reducible")
        if poly.degree() != 2:
            fail(f"{label} degree")
        # Imaginary quadratic: t^2 + d has no real root.
        if any(rt.is_real for rt in sp.solve(t**2 + d, t)):
            fail(f"{label} should be imaginary")
    realp = sp.Poly(t**2 - 2, t)
    if not realp.is_irreducible:
        fail("t^2-2")
    if not all(rt.is_real for rt in sp.solve(t**2 - 2, t)):
        fail("Q(sqrt(2)) is totally real, not a Weil field")
    print("sympy: t^2+2, t^2+1, t^2+5 imaginary quadratic; t^2-2 rejected")


def gram_dets_and_hodge() -> None:
    for d in (1, 2, 3, 5):
        gw = sp.Matrix(gram_w_formula(d))
        expected = 64 * d**3
        if gw.det() != expected:
            fail(f"det W d={d} {gw.det()}")
        if poincare_square_class(d) != d:
            fail(f"square-class {d}")
        g3 = sp.Matrix(gram_h2_w_formula(d))
        if g3.det() != 24 * 8 * d * d * 8 * d:
            fail(f"det h2W d={d}")
        if g3[0, 1] != 0:
            fail("off-diagonal")
    if int(sp.binomial(8, 4)) != 70:
        fail("b4")
    if int(sp.binomial(4, 2)) ** 2 != 36:
        fail("h22")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked counts")
    print("sympy: det W_K = 64 d^3; binomials 70/36; 103/123/404/202")


def main() -> None:
    remaining_fields()
    gram_dets_and_hodge()
    print("ALL_610_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
