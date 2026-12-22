#!/usr/bin/env python3
"""Iteration 609 sympy: Eisenstein Φ_3, real-quadratic contrast, Gram dets.

Does not claim the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1
from hodge_lab.schoen_qsqrt3 import GRAM_D1, GRAM_D3, eisenstein_minpoly, real_quadratic_minpoly


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def cyclotomic_versus_real() -> None:
    t = sp.symbols("t")
    phi3 = sp.Poly(sp.cyclotomic_poly(3, t), t)
    if phi3 != sp.Poly(t**2 + t + 1, t):
        fail(f"Phi_3 {phi3}")
    a, b, c = eisenstein_minpoly()
    if sp.Poly(a * t**2 + b * t + c, t) != phi3:
        fail("Eisenstein lock")
    if not phi3.is_irreducible:
        fail("Phi_3 reducible")
    omega = sp.exp(2 * sp.pi * sp.I / 3)
    if sp.Poly(sp.minpoly(omega, t), t) != sp.Poly(t**2 + t + 1, t):
        fail("omega minpoly")
    if sp.simplify(omega**3) != 1:
        fail("order 3")
    realp = sp.Poly(t**2 - 3, t)
    ra, rb, rc = real_quadratic_minpoly()
    if sp.Poly(ra * t**2 + rb * t + rc, t) != realp:
        fail("real quadratic")
    if not realp.is_irreducible:
        fail("t^2-3")
    # Totally real: both roots real.
    if sp.sqrt(3).is_real is not True:
        fail("sqrt(3) real")
    if (sp.I * sp.sqrt(3)).is_real:
        fail("sqrt(-3) should not be real")
    print("sympy: Φ_3=t^2+t+1, ω^3=1; t^2-3 totally real, not a Weil field")


def gram_dets_and_hodge() -> None:
    g1 = sp.Matrix(GRAM_D1)
    g3 = sp.Matrix(GRAM_D3)
    if g1.det() != 24 * 8 * 8:
        fail(f"det Gram d=1 {g1.det()}")
    if g3.det() != 24 * 72 * 24:
        fail(f"det Gram d=3 {g3.det()}")
    if g1[0, 1] != 0 or g3[0, 1] != 0:
        fail("off-diagonal h2-W")
    if int(sp.binomial(8, 4)) != 70:
        fail("b4")
    if int(sp.binomial(4, 2)) ** 2 != 36:
        fail("h22")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked counts")
    print("sympy: Gram dets 1536 and 41472; binomials 70/36; 103/123/404/202")


def main() -> None:
    cyclotomic_versus_real()
    gram_dets_and_hodge()
    print("ALL_609_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
