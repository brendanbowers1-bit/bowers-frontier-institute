#!/usr/bin/env python3
"""Iteration 612 sympy: Gram dets, Smith forms, Hodge sums, locked counts.

Does not claim the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

import sympy as sp
from sympy.matrices.normalforms import smith_normal_form

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.hk_fourfolds import e8_cartan, integer_det, u_gram
from hodge_lab.product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1
from hodge_lab.remaining_weil import REMAINING_CASES
from hodge_lab.type13_embedding import (
    TYPE13_HERMITIAN,
    d4_cartan,
    even_ns,
    even_transcendental,
    k3_lattice,
    og10_bbf_gram,
    og6_bbf_gram,
    type13_hodge,
)
from hodge_lab.van_geemen import disc_square_class, signature_diag, trace_gram


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def smith_diag(gram: list[list[int]]) -> tuple[int, ...]:
    s = smith_normal_form(sp.Matrix(gram))
    return tuple(int(s[i, i]) for i in range(s.rows))


def lattice_dets_and_smith() -> None:
    if int(sp.Matrix(d4_cartan()).det()) != 4:
        fail("D4 det")
    if int(sp.Matrix(u_gram()).det()) != -1:
        fail("U")
    if int(sp.Matrix(e8_cartan()).det()) != 1:
        fail("E8")
    t = even_transcendental()
    ns = even_ns()
    k3 = k3_lattice()
    if int(sp.Matrix(t).det()) != 4 or integer_det(t) != 4:
        fail("T det")
    if int(sp.Matrix(ns).det()) != -4 or integer_det(ns) != -4:
        fail("NS det")
    if abs(int(sp.Matrix(k3).det())) != 1:
        fail("K3 det")
    if smith_diag(t) != (1, 1, 1, 1, 1, 1, 2, 2):
        fail(f"sympy T smith {smith_diag(t)}")
    if smith_diag(d4_cartan()) != (1, 1, 2, 2):
        fail("sympy D4 smith")
    og6 = og6_bbf_gram()
    og10 = og10_bbf_gram()
    if abs(int(sp.Matrix(og6).det())) != 3:
        fail("OG6 det")
    if abs(int(sp.Matrix(og10).det())) != 3:
        fail("OG10 det")
    if len(og6) != 8 or len(og10) != 24 or len(k3) != 22:
        fail("IHS ranks")
    print("sympy: T det 4 smith (1^6,2,2); NS det -4; OG6/OG10 disc 3")


def hodge_and_type13_grams() -> None:
    h = type13_hodge()
    t13, weil = h["type13"], h["weil_ht"]
    if t13["h20"] + t13["h11"] + t13["h02"] != 8:
        fail("type13 Hodge sum")
    if weil["h20"] + weil["h11"] + weil["h02"] != 8:
        fail("Weil HT Hodge sum")
    if not t13["k3_type"] or weil["k3_type"]:
        fail("k3 type flags")
    for case in REMAINING_CASES:
        t13g = trace_gram(case["d"], TYPE13_HERMITIAN)
        mat = sp.Matrix.diag(*t13g)
        if mat.det() == 0:
            fail("singular type13")
        if signature_diag(t13g) != (2, 6) or disc_square_class(t13g) != 1:
            fail(f"type13 {case['field']}")
        eigs = mat.eigenvals()
        pos = sum(mult for val, mult in eigs.items() if val > 0)
        neg = sum(mult for val, mult in eigs.items() if val < 0)
        if pos != 2 or neg != 6:
            fail(f"type13 eigs {eigs}")
        weilg = trace_gram(case["d"], tuple(case["hermitian"]))
        wmat = sp.Matrix.diag(*weilg)
        wpos = sum(mult for val, mult in wmat.eigenvals().items() if val > 0)
        wneg = sum(mult for val, mult in wmat.eigenvals().items() if val < 0)
        if wpos != 4 or wneg != 4:
            fail("Weil HT eigs")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked counts")
    if int(sp.binomial(8, 1)) != 8:
        fail("dim H^1")
    print("sympy: type13 (2,6) vs Weil HT (4,4); 103/123/404/202")


def main() -> None:
    lattice_dets_and_smith()
    hodge_and_type13_grams()
    print("ALL_612_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
