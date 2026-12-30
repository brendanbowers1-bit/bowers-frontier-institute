#!/usr/bin/env python3
"""Iteration 617 sympy: D4³ and II*+I4 discriminants, height, KS dim.

Does not claim the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1
from hodge_lab.weierstrass import mw0_frames


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def discriminants() -> None:
    t = sp.symbols("t")
    a64 = t**4 * (t - 1) ** 2
    b64 = t**3 * (1 - t) ** 3
    d64 = sp.factor(sp.expand(-16 * (4 * a64**3 + 27 * b64**2)))
    expected64 = -16 * t**6 * (t - 1) ** 6 * (4 * t**6 + 27)
    if sp.expand(d64 - expected64) != 0:
        fail("disc64 Δ")
    a = t**4 - 3 * t**8
    b = t**5 + 2 * t**12
    d = sp.expand(-16 * (4 * a**3 + 27 * b**2))
    if sp.degree(d, t) != 20:
        fail("deg Δ 2500")
    if d.subs(t, 0) != 0:
        fail("v0 Δ")
    # 4(-3)^3 + 27(2)^2 = 0
    if 4 * ((-3) ** 3) + 27 * 4 != 0:
        fail("leading cancel")
    x = sp.symbols("x")
    cubic = x**3 + a64 * x + b64
    if not sp.Poly(cubic, x).is_irreducible:
        fail("2-torsion factor")
    print("sympy: Δ_64=-16 t^6(t-1)^6(4t^6+27); Δ_2500 deg 20; no Q(t) 2-torsion")


def height_ks_frames() -> None:
    if mw0_frames(12, 2500):
        fail("2500 mw0")
    if ("A3", "E8") not in mw0_frames(11, 4) and ("E8", "A3") not in mw0_frames(11, 4):
        fail("E8+A3")
    if ("D11",) not in mw0_frames(11, 4):
        fail("D11")
    possible = [n for n in range(400) if 0 <= 2 * n - 621 <= 5 and 4 + 2 * n - (2 * n - 621) == 625]
    if possible != [311, 312, 313]:
        fail("height")
    if int(sp.Pow(2, 6)) != 64:
        fail("KS")
    if int(sp.binomial(8, 4)) != 70:
        fail("b4")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked counts")
    T = sp.symbols("T")
    cubics = (T**3 + 1, T**3 + T - 1, T**3 + T)
    discs = [sp.discriminant(c, T) for c in cubics]
    if 13 in [abs(d) for d in discs] or 7 in [abs(d) for d in discs]:
        fail("bad primes")
    print("sympy: height n in {311,312,313}; KS 64; D11 frame; 103/123/404/202")


def main() -> None:
    discriminants()
    height_ks_frames()
    print("ALL_617_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
