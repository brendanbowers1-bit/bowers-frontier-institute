#!/usr/bin/env python3
"""Iteration 616 sympy: both Weierstrass discriminants, cyclotomic test, counts.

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


def disc4_and_disc64_delta() -> None:
    t = sp.symbols("t")
    a4 = t**6
    b4 = t**5
    d4 = sp.expand(-16 * (4 * a4**3 + 27 * b4**2))
    if sp.expand(d4 - (-16 * t**10 * (4 * t**8 + 27))) != 0:
        fail("disc4 Δ")
    a64 = t**4 * (t - 1) ** 2
    b64 = t**3 * (t - 1) ** 3
    d64 = sp.factor(sp.expand(-16 * (4 * a64**3 + 27 * b64**2)))
    expected = -16 * t**6 * (t - 1) ** 6 * (4 * t**6 + 27)
    if sp.expand(d64 - expected) != 0:
        fail("disc64 Δ")
    # 4t^6+27 square-free over Q: gcd with derivative.
    f = 4 * t**6 + 27
    g = sp.gcd(f, sp.diff(f, t))
    if g != 1:
        fail("4t^6+27 square-free")
    print("sympy: Δ_4=-16 t^{10}(4t^8+27); Δ_64=-16 t^6(t-1)^6(4t^6+27)")


def newton_and_cyclotomic() -> None:
    T = sp.symbols("T")
    C = T**8 - 750 * T**4 + 5**8
    if sp.expand(C.subs(T, 5)) == 0 or sp.expand(C.subs(T, -5)) == 0:
        fail("C(±5)")
    z = sp.symbols("z")
    minpoly = 5 * z**2 - 6 * z + 5
    for phi in (z**2 + z + 1, z**2 + 1, z**2 - z + 1):
        if sp.expand(minpoly - 5 * phi) == 0:
            fail("cyclotomic multiple")
    disc = sp.discriminant(minpoly, z)
    if disc != -64:
        fail("unit disc")
    print("sympy: C(T)=T^8-750 T^4+5^8; 5z^2-6z+5 not cyclotomic")


def frames_and_counts() -> None:
    if mw0_frames(12, 2500):
        fail("2500 mw0")
    if ("D4", "D4", "D4") not in mw0_frames(12, 64):
        fail("D4^3")
    if ("A3", "E8") not in mw0_frames(11, 4) and ("E8", "A3") not in mw0_frames(11, 4):
        fail("r=1 E8+A3")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked counts")
    if int(sp.binomial(8, 4)) != 70:
        fail("b4")
    print("sympy: D4^3 frame; r=1 E8+A3; 103/123/404/202")


def main() -> None:
    disc4_and_disc64_delta()
    newton_and_cyclotomic()
    frames_and_counts()
    print("ALL_616_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
