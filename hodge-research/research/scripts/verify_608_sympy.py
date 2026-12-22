#!/usr/bin/env python3
"""Iteration 608 sympy: Hodge binomials, E8/U determinants, Fujiki, CM torus.

Second-method cross-check of BBF discs and K3 Hodge numbers. Does not
claim the Hodge conjecture.
"""

from __future__ import annotations

import math
import sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.hk_fourfolds import (  # noqa: E402
    e8_cartan,
    integer_det,
    k3_unimodular_disc,
    k3hilb2_bbf,
    kummer2_bbf,
    scale_gram,
    u_gram,
)
from hodge_lab.product_formula import FERMAT_END_DEGREE, HDG_S3XF, S3_RHO, FERMAT_RHO


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def lattice_dets() -> None:
    e8 = sp.Matrix(e8_cartan())
    if e8.det() != 1 or integer_det(e8_cartan()) != 1:
        fail(f"E8 det {e8.det()}")
    if sp.Matrix(scale_gram(e8_cartan(), -1)).det() != 1:
        fail("E8(-1)")
    if sp.Matrix(u_gram()).det() != -1:
        fail("U")
    k3 = k3_unimodular_disc()
    if abs(k3) != 1:
        fail(f"K3 disc {k3}")
    product = int(sp.Matrix(u_gram()).det()) ** 3 * int(e8.det()) ** 2
    if product != k3:
        fail(f"block product {product} vs {k3}")
    print("sympy dets: E8=1, U=-1, II_{3,19} unimodular")


def hodge_binomials() -> None:
    h2 = k3hilb2_bbf()
    k2 = kummer2_bbf()
    if h2["h11"] != h2["b2"] - 2 or k2["h11"] != k2["b2"] - 2:
        fail("h11")
    if int(sp.binomial(4, 2)) ** 2 != 36:
        fail("abelian h22 sanity")
    # Fujiki of K3^{[2]}: (2n)! / (n! 2^n) at n=2.
    n = 2
    fujiki = math.factorial(2 * n) // (math.factorial(n) * 2**n)
    if fujiki != 3 or h2["fujiki"] != 3:
        fail(f"Fujiki {fujiki}")
    if k2["fujiki"] != (n + 1) ** 2:
        fail("Kummer Fujiki 9")
    if h2["b4"] != 276 or k2["b4"] != 108:
        fail("b4")
    print("sympy: K3^[2] Fujiki 3, h11=21, b4=276; K_2 Fujiki 9, h11=5, b4=108")


def s3xf_and_cm() -> None:
    t = sp.symbols("t")
    mp = sp.Poly(sp.minpoly(sp.I, t), t)
    if mp != sp.Poly(t**2 + 1, t) or mp.degree() != FERMAT_END_DEGREE:
        fail("Q(i) minpoly")
    if 2 + S3_RHO * FERMAT_RHO != HDG_S3XF:
        fail("202")
    # Hom vanishes because transcendental ranks 12 ≠ 2.
    if (22 - S3_RHO) == (22 - FERMAT_RHO):
        fail("ranks should differ")
    print("sympy: Q(i) degree 2; S3×F = 2+10·20 = 202; T-ranks 12 ≠ 2")


def main() -> None:
    lattice_dets()
    hodge_binomials()
    s3xf_and_cm()
    print("ALL_608_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
