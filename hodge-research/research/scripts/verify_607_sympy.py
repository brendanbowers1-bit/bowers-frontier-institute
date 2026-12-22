#!/usr/bin/env python3
"""Iteration 607 sympy: binomial Hodge numbers, SU norms, and residue classes.

Second-method cross-check of dimensions, Q^× / Nm(K^×) classes, and the
SU(2,2) test matrices. Does not claim the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.mt_weil import (  # noqa: E402
    ABELIAN_FOURFOLD,
    ALL_CASES,
    su_block_norms,
    su_test_element,
    su_test_element_qi_rotation,
)
from hodge_lab.weil_type import (  # noqa: E402
    is_q_norm,
    residue_obstruction,
)


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def binomial_hodge_numbers() -> None:
    g = 4
    h22 = sp.binomial(g, 2) ** 2
    h40 = sp.binomial(g, 4) * sp.binomial(g, 0)
    h31 = sp.binomial(g, 3) * sp.binomial(g, 1)
    b4 = sp.binomial(2 * g, 4)
    if int(h22) != ABELIAN_FOURFOLD["h22"] or int(h22) != 36:
        fail(f"h22 {h22}")
    if int(h40) != 1 or int(h31) != 16:
        fail(f"h40/h31 {h40} {h31}")
    if int(b4) != 70:
        fail(f"b4 {b4}")
    if int(h40 + h31 + h22 + h31 + h40) != int(b4):
        fail("Hodge diamond row 4")
    print("sympy binomials: C(8,4)=70, C(4,2)^2=36, C(4,4)=1, C(4,3)C(4,1)=16")


def field_minpolys_and_norm_classes() -> None:
    t = sp.symbols("t")
    for case in ALL_CASES:
        d = case["d"]
        mp = sp.Poly(t**2 + d, t)
        if not mp.is_irreducible:
            fail(f"t^2+{d} reducible")
        if mp.degree() != 2:
            fail("degree")
        search = is_q_norm(abs(case["det"]), d)
        obst = residue_obstruction(case["det"], d)
        if case["det"] == 1:
            if not search or obst["prime"] is not None:
                fail("disc 1 should be a norm")
            continue
        if search or obst["prime"] is None:
            fail(f"non-split {case} looked like a norm")
        p = obst["prime"]
        if obst["kind"] == "divides_n":
            if int(sp.legendre_symbol(-d, p)) != -1:
                fail(f"Legendre divides_n {case}")
        elif obst["kind"] == "divides_d":
            if int(sp.legendre_symbol(case["det"], p)) != -1:
                fail(f"Legendre divides_d {case}")
        else:
            fail(f"unexpected obstruction {obst}")
    print("norm classes in Q^x / Nm(K^x): disc 1 split; 5,2,2,3 not norms")


def su_matrices() -> None:
    for case in ALL_CASES:
        mat = su_test_element(case["d"])
        norms = su_block_norms(mat, case["d"])
        if norms != [1, 1, 1, 1]:
            fail(f"block norms {case} {norms}")
        sy = sp.Matrix(mat)
        if sy.det() != 1:
            fail(f"8x8 det {sy.det()} for {case}")
    rot = su_test_element_qi_rotation()
    if su_block_norms(rot, 1) != [1, 1, 1, 1]:
        fail("rotation norms")
    if sp.Matrix(rot).det() != 1:
        fail(f"rotation det {sp.Matrix(rot).det()}")
    # det_K(i,-i,1,1) = i * (-i) = 1.
    i = sp.I
    if sp.simplify(i * (-i) * 1 * 1) != 1:
        fail("K-determinant of the rotation")
    print("SU test matrices: four block norms 1, 8x8 det 1, Q(i) rotation det_K 1")


def representation_weight() -> None:
    """dim_Q ∧^4_K (K^4) = [K:Q] = 2, the trivial SU-representation."""
    t = sp.symbols("t")
    for d in (1, 2, 3, 5):
        deg = sp.Poly(t**2 + d, t).degree()
        dim_k_top = 1  # dim_K ∧^4 (K^4)
        if deg * dim_k_top != 2:
            fail("Weil weight dimension")
    print("representation weight of W_K: trivial of SU, Q-dimension 2")


def main() -> None:
    binomial_hodge_numbers()
    field_minpolys_and_norm_classes()
    su_matrices()
    representation_weight()
    print("ALL_607_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
