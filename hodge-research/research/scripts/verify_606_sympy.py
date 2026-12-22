#!/usr/bin/env python3
"""Iteration 606 sympy: quadratic fields Q(√(-d)) for d=2,3,5 and Legendre.

Second-method cross-check of the residue obstructions. Does not claim
the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.weil_type import (  # noqa: E402
    NONSPLIT_CASES,
    QI_NEXT_DISC,
    legendre,
    residue_obstruction,
)


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def field_minpolys() -> None:
    t = sp.symbols("t")
    for d in (1, 2, 3, 5):
        mp = sp.Poly(t**2 + d, t)
        if not mp.is_irreducible:
            fail(f"t^2+{d} reducible over Q")
        if mp.degree() != 2:
            fail("degree")
        # sqrt(-d) satisfies this polynomial.
        val = sp.sqrt(-d)
        if sp.simplify(val**2 + d) != 0:
            fail(f"sqrt(-{d})^2")
    print("Q(i), Q(sqrt(-2)), Q(sqrt(-3)), Q(sqrt(-5)): minpoly t^2+d, degree 2")


def sympy_legendre_matches() -> None:
    for p, a, expected in (
        (3, -1, -1),
        (3, 2, -1),
        (5, -2, -1),
        (5, 2, -1),
        (5, 1, 1),
        (7, -1, -1),
    ):
        sy = int(sp.legendre_symbol(a, p))
        ours = legendre(a, p)
        if sy != expected or ours != expected:
            fail(f"({a}/{p}) sympy={sy} ours={ours} expected={expected}")
    print("Legendre symbols match sympy: (-1/3)=(-2/5)=(2/3)=(2/5)=-1")


def obstructions_agree_with_legendre() -> None:
    for case in NONSPLIT_CASES + (QI_NEXT_DISC,):
        obst = residue_obstruction(case["det"], case["d"])
        if obst["prime"] is None:
            fail(f"missing obstruction {case}")
        p = obst["prime"]
        if obst["kind"] == "divides_n":
            if int(sp.legendre_symbol(-case["d"], p)) != -1:
                fail(f"sympy Legendre for divides_n {case}")
        elif obst["kind"] == "divides_d":
            if int(sp.legendre_symbol(case["det"], p)) != -1:
                fail(f"sympy Legendre for divides_d {case}")
        else:
            fail(f"unexpected kind {obst}")
    print("residue obstructions agree with sympy Legendre symbols")


def main() -> None:
    field_minpolys()
    sympy_legendre_matches()
    obstructions_agree_with_legendre()
    print("ALL_606_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
