#!/usr/bin/env python3
"""Iteration 605 stdlib: product formula library and 103/123/126/404 regression.

Does not claim the unrestricted rational Hodge conjecture.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import (  # noqa: E402
    ERROR_3,
    FALSE_RM_DEGREE,
    FERMAT,
    HDG_FALSE_RM_FIVEFOLD,
    HDG_FXF,
    HDG_S3XS3,
    HDG_S3XS3XP1,
    S3,
    S3_END_DEGREE,
    S3_RHO,
    HodgeLabError,
    check_regression,
    hdg_k3_product,
    hdg_k3_square,
    hdg_k3_square_times_p1,
    hom_hdg_rank,
    ns_of_k3_product,
)


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def formula_identities() -> None:
    if hdg_k3_product(10, 10, 1) != 103:
        fail("S3 x S3 identity")
    if hdg_k3_square(10, 1) != 103:
        fail("square identity")
    if ns_of_k3_product(10, 10) != 20:
        fail("NS(S x S)")
    if hdg_k3_square_times_p1(10, 1) != 123:
        fail("fivefold identity")
    if hdg_k3_square_times_p1(10, 4) != 126:
        fail("false RM fivefold identity")
    if hdg_k3_square(20, 2) != 404:
        fail("F x F identity")
    print("formula identities: 103, 123, 126, 404")


def rm_and_cm() -> None:
    # RM of degree 4 on a rank-12 transcendental lattice (the false S_3 case).
    rm = hom_hdg_rank(
        t_rank_a=12,
        t_rank_b=12,
        end_degree_a=4,
        end_degree_b=4,
        isomorphic=True,
    )
    if rm != 4:
        fail(f"RM Hom rank {rm}")
    if hdg_k3_square(10, 4) != 2 + 100 + 4:
        fail("RM square")
    # CM of degree 2 on a rank-2 lattice (Fermat).
    cm2 = hom_hdg_rank(
        t_rank_a=2,
        t_rank_b=2,
        end_degree_a=2,
        end_degree_b=2,
        isomorphic=True,
    )
    if cm2 != 2:
        fail(f"CM Hom rank {cm2}")
    # CM of degree 4 on a rank-4 lattice (e.g. Kummer of a simple quartic CM
    # abelian surface): End = E, [E:Q]=4, Hom_Hdg = E.
    cm4 = hom_hdg_rank(
        t_rank_a=4,
        t_rank_b=4,
        end_degree_a=4,
        end_degree_b=4,
        isomorphic=True,
    )
    if cm4 != 4:
        fail(f"CM4 Hom rank {cm4}")
    if hdg_k3_square(18, 4) != 2 + 18 * 18 + 4:
        fail("CM4 square")
    # Distinct Hodge structures: Hom = 0, even if one is CM.
    zero = hom_hdg_rank(
        t_rank_a=12,
        t_rank_b=2,
        end_degree_a=1,
        end_degree_b=2,
        isomorphic=False,
    )
    if zero != 0:
        fail("Hom of non-isomorphic structures")
    if S3.hdg_product(FERMAT, isomorphic=False) != 2 + 10 * 20:
        fail("S3 x F")
    print("RM degree 4 and CM degrees 2 and 4: Hom ranks 4, 2, 4; mixed Hom 0")


def rejects_bad_input() -> None:
    try:
        hdg_k3_product(10, 20, 1)
        fail("nonzero Hom with unequal T ranks must raise")
    except HodgeLabError:
        pass
    try:
        hom_hdg_rank(
            t_rank_a=12,
            t_rank_b=12,
            end_degree_a=5,
            end_degree_b=5,
            isomorphic=True,
        )
        fail("degree not dividing T rank must raise")
    except HodgeLabError:
        pass
    try:
        hdg_k3_square(10, 0)
        fail("end degree 0 must raise")
    except HodgeLabError:
        pass
    print("bad inputs rejected")


def surfaces() -> None:
    if S3.t_rank != 12 or FERMAT.t_rank != 2:
        fail("T ranks")
    if S3.end_type != "Q" or FERMAT.end_type != "CM":
        fail("end types")
    if S3.hdg_square() != HDG_S3XS3:
        fail("S3 square via surface")
    if FERMAT.hdg_square() != HDG_FXF:
        fail("Fermat square via surface")
    if S3.hdg_square_times_p1() != HDG_S3XS3XP1:
        fail("fivefold via surface")
    print("lab surfaces S3 and Fermat agree with 103 / 123 / 404")


def regression_and_certificate() -> None:
    table = check_regression()
    if table["error_3"] != ERROR_3:
        fail("error_3")
    path = ROOT / "research" / "certificates" / "iteration_605" / "regression.json"
    stored = json.loads(path.read_text())
    for key in ("S3xS3", "S3xS3xP1", "false_RM_fivefold", "FxF", "error_3"):
        if stored[key] != table[key]:
            fail(f"certificate {key}")
    if stored["formula"] != "2 + rho * rho_prime + rank Hom_Hdg(T, T')":
        fail("stored formula")
    if stored["false_RM_fivefold"] - stored["S3xS3xP1"] != 3:
        fail("certificate error-3")
    print("regression certificate: 103 / 123 / 126 / 404, error 3")


def falsification_still_126() -> None:
    path = ROOT / "research" / "registries" / "falsification.json"
    data = json.loads(path.read_text())
    entry = data["entries"][0]
    if entry["claimed"] != HDG_FALSE_RM_FIVEFOLD:
        fail("falsification claimed")
    if entry["corrected"] != HDG_S3XS3XP1:
        fail("falsification corrected")
    if entry["error"] != ERROR_3:
        fail("falsification error")
    if hdg_k3_square_times_p1(S3_RHO, S3_END_DEGREE) != entry["corrected"]:
        fail("library disagrees with falsification registry")
    if hdg_k3_square_times_p1(S3_RHO, FALSE_RM_DEGREE) != entry["claimed"]:
        fail("library disagrees with false RM count")
    print("falsification registry still 126 -> 123 via the library")


def main() -> None:
    formula_identities()
    rm_and_cm()
    rejects_bad_input()
    surfaces()
    regression_and_certificate()
    falsification_still_126()
    print("ALL_605_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
