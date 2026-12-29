#!/usr/bin/env python3
"""Iteration 614 sympy: N^2=0, SU-invariants, locked counts.

Does not claim the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.clemens_schmid import apply_N_to_4vector, picard_lefschetz_N
from hodge_lab.nikulin_genus import even_cm_invariants, quaternion_of
from hodge_lab.product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1
from hodge_lab.weil_type import h2_class, weil_plane


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def monodromy() -> None:
    n = sp.Matrix(picard_lefschetz_N())
    if n * n != sp.zeros(8):
        fail("N^2 on H^1")
    if n.rank() != 1:
        fail("im N")
    n_mat = picard_lefschetz_N()
    h2 = h2_class()
    n_h2 = apply_N_to_4vector(n_mat, h2)
    if any(n_h2):
        fail("N(h^2)")
    for d in (1, 2, 5):
        plane = weil_plane(d)
        n_re = apply_N_to_4vector(n_mat, plane["re"])
        n_im = apply_N_to_4vector(n_mat, plane["im"])
        n2_re = apply_N_to_4vector(n_mat, n_re)
        n2_im = apply_N_to_4vector(n_mat, n_im)
        if not any(n_re) or not any(n_im):
            fail(f"N(W) zero {d}")
        if any(n2_re) or any(n2_im):
            fail(f"N^2(W) {d}")
    print("sympy: N^2=0 on H^1 and W_K; h^2 in ker; W_K not in ker")


def quaternion_and_even() -> None:
    if quaternion_of(1, 1)["split"] is not True:
        fail("split control")
    for d, det in ((2, 5), (1, 3), (5, 2)):
        if quaternion_of(d, det)["split"]:
            fail(f"remaining split {d}")
    discs = {d: even_cm_invariants(d)["abs_disc"] for d in (1, 2, 5)}
    if discs != {1: 4, 2: 64, 5: 2500}:
        fail(f"even discs {discs}")
    print("sympy: remaining B non-split; even discs 64/4/2500")


def counts() -> None:
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked counts")
    if int(sp.binomial(8, 4)) != 70:
        fail("dim H^4")
    if int(sp.binomial(4, 2) ** 2) != 36:
        fail("h22")
    print("sympy: 103/123/404/202; b4=70")


def main() -> None:
    monodromy()
    quaternion_and_even()
    counts()
    print("ALL_614_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
