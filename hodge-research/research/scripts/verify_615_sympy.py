#!/usr/bin/env python3
"""Iteration 615 sympy: Δ of the disc-4 Weierstrass, binomials, locked counts.

Does not claim the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1
from hodge_lab.type13_embedding import even_ns
from hodge_lab.weierstrass import mw0_frames


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def disc4_delta() -> None:
    t = sp.symbols("t")
    a = t**6
    b = t**5
    delta = -16 * (4 * a**3 + 27 * b**2)
    delta = sp.expand(delta)
    pdelta = sp.Poly(delta, t)
    v0 = min(k[0] for k in pdelta.as_dict())
    if v0 != 10:
        fail("v0(Δ)")
    # Δ = -16 t^{10} (4 t^8 + 27)
    expected = -16 * t**10 * (4 * t**8 + 27)
    if sp.expand(delta - expected) != 0:
        fail("Δ closed form")
    a_inf = sp.Poly(t**8 * a.subs(t, 1 / t), t)
    b_inf = sp.Poly(t**12 * b.subs(t, 1 / t), t)
    if a_inf.degree() != 2 or int(a_inf.LC()) != 1:
        fail("A_∞")
    if b_inf.degree() != 7:
        fail("B_∞")
    print("sympy: Δ = -16 t^{10}(4t^8+27); v0=10; A_∞ degree 2")


def frames_and_ns() -> None:
    if ("D4", "E8") not in mw0_frames(12, 4):
        fail("E8+D4")
    if mw0_frames(12, 2500):
        fail("2500")
    g = sp.Matrix(even_ns())
    if int(g.det()) not in (4, -4) or g.shape != (14, 14):
        fail("even NS")
    print("sympy: ADE frame E8+D4; NS rank 14 det ±4; no det-2500 frame")


def counts() -> None:
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked counts")
    if int(sp.binomial(8, 4)) != 70 or int(sp.binomial(8, 3)) != 56:
        fail("Betti")
    if int(sp.binomial(4, 3) * sp.binomial(4, 0) + sp.binomial(4, 2) * sp.binomial(4, 1)) != 28:
        fail("J^2")
    print("sympy: 103/123/404/202; b4=70; J^2=28")


def main() -> None:
    disc4_delta()
    frames_and_ns()
    counts()
    print("ALL_615_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
