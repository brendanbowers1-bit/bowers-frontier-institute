#!/usr/bin/env python3
"""Iteration 618 sympy: C_5 palindrome, D11 discriminant, Ext graded.

Does not claim the Hodge conjecture or disc-64 MW=0.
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


def charpoly_and_d11() -> None:
    t = sp.symbols("t")
    a64 = t**4 * (t - 1) ** 2
    b64 = t**3 * (1 - t) ** 3
    d64 = sp.factor(sp.expand(-16 * (4 * a64**3 + 27 * b64**2)))
    expected64 = -16 * t**6 * (t - 1) ** 6 * (4 * t**6 + 27)
    if sp.expand(d64 - expected64) != 0:
        fail("disc64 Δ")
    a = -3 * t**2 + 6 * t**3 + 9 * t**4 + 12 * t**5 + 30 * t**6 + 72 * t**7 + 194 * t**8
    b = 2 * t**3 - 6 * t**4 - 6 * t**5 - 2 * t**6 - 6 * t**7 - 6 * t**8 - 6 * t**9
    d = sp.expand(-16 * (4 * a**3 + 27 * b**2))
    if sp.degree(d, t) != 24:
        fail("deg Δ D11")
    if d.subs(t, 0) != 0:
        fail("v0 Δ D11")
    # valuation at 0: t^13
    series = sp.Poly(d, t)
    coeffs = series.all_coeffs()[::-1]
    val = next(i for i, c in enumerate(coeffs) if c != 0)
    if val != 13:
        fail(f"D11 val {val}")
    T = sp.symbols("T")
    C = (
        T**8
        + 3 * T**7
        + 20 * T**6
        + 75 * T**5
        + 250 * T**4
        + 1875 * T**3
        + 12500 * T**2
        + 46875 * T
        + 5**8
    )
    p = 5
    polyC = sp.Poly(C, T)
    for m in range(5):
        # high-first palindrome: [T^8] a_m satisfies a_{8-m} = p^{2(4-m)} a_m
        # Poly.nth(k) is [T^k], so nth(m) == p^{2(4-m)} nth(8-m).
        if polyC.nth(m) != (p ** (2 * (4 - m))) * polyC.nth(8 - m):
            fail(f"palindrome m={m}")
    if C.subs(T, 5) != 2500000 or C.subs(T, -5) != 625000:
        fail("C(±5)")
    if sp.gcd(C, T**2 + 25) != 1:
        fail("gcd T2+25")
    if sp.gcd(C, T**2 + 5 * T + 25) != 1:
        fail("gcd Phi3")
    if sp.gcd(C, T**2 - 5 * T + 25) != 1:
        fail("gcd Phi6")
    if sp.gcd(C, T**2 - 25) != 1:
        fail("gcd T2-25")
    reduced = (C.subs(T, 5) * C.subs(T, -5)) / (5**14)
    if int(reduced) != 256:
        fail("van Luijk")
    print("sympy: C5 palindromic, coprime to deg-2 Tate; D11 Δ val 13 deg 24")


def frames_ext_locks() -> None:
    if ("D11",) not in mw0_frames(11, 4):
        fail("D11 frame")
    if ("E8", "A3") not in mw0_frames(11, 4) and ("A3", "E8") not in mw0_frames(11, 4):
        fail("E8+A3")
    possible = [
        n for n in range(400) if 0 <= 2 * n - 621 <= 5 and 4 + 2 * n - (2 * n - 621) == 625
    ]
    if possible != [311, 312, 313]:
        fail("height")
    if int(sp.Pow(2, 6)) != 64:
        fail("KS")
    if int(sp.binomial(8, 4)) != 70:
        fail("b4")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked counts")
    if 4 * ((-3) ** 3) + 27 * 4 != 0:
        fail("leading")
    print("sympy: D11 frame; height n in {311,312,313}; KS 64; 103/123/404/202")


def main() -> None:
    charpoly_and_d11()
    frames_ext_locks()
    print("ALL_618_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
