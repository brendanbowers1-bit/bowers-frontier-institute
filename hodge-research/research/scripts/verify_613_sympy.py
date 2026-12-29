#!/usr/bin/env python3
"""Iteration 613 sympy: CM matrix identities, minpolys, locked counts.

Does not claim the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1
from hodge_lab.type13_cm import diag_gram, odd_cm_operator, type13_odd_diag
from hodge_lab.type13_embedding import type13_hodge


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def cm_matrices() -> None:
    t = sp.symbols("t")
    for d in (1, 2, 5):
        m = sp.Matrix(odd_cm_operator(d))
        g = sp.Matrix(diag_gram(type13_odd_diag(d)))
        if m * m != -d * sp.eye(8):
            fail(f"iota^2 {d}")
        if m.T * g * m != d * g:
            fail(f"similitude {d}")
        mp = sp.Poly(sp.minpoly(sp.sqrt(-d), t), t)
        if mp != sp.Poly(t**2 + d, t):
            fail(f"minpoly {d}")
        if int(g.det()) == 0:
            fail("odd singular")
    h = type13_hodge()
    if not h["type13_is_k3_type"] or h["weil_ht_is_k3_type"]:
        fail("hodge flags")
    if h["type13"]["h20"] != 1 or h["weil_ht"]["h20"] != 2:
        fail("h20")
    print("sympy: ι²=-d and similitude d; minpoly t^2+d; (1,6,1) vs (2,4,2)")


def counts() -> None:
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked counts")
    if int(sp.binomial(8, 1)) != 8:
        fail("dim H^1")
    print("sympy: 103/123/404/202")


def main() -> None:
    cm_matrices()
    counts()
    print("ALL_613_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
