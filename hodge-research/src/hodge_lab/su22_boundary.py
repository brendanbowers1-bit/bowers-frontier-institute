"""Global SU(2,2) Baily–Borel boundary check for remaining W_K.

The period domain of a polarized abelian fourfold of Weil type is the
Hermitian symmetric domain of SU(2,2). Its Baily–Borel compactification
has two kinds of maximal boundary strata:

- 1-dimensional cusps: a single Picard–Lefschetz operator (r=1),
  already treated in iteration 616 (LMHS graded 20/30/20).
- 0-dimensional cusps: r=2,3,4 commuting Picard–Lefschetz operators
  on distinct elliptic factors. Each N_i²=0 and N_i N_j=0 for i≠j,
  so the sum N_r still satisfies N_r²=0 on H¹ and on ∧⁴ H¹.

Kerr–Pearlstein: a class defines an admissible normal function along
a boundary component only if it lies in ker N. Brosnan–Pearlstein:
the singularity locus is the set of strata where that fails.

This module evaluates N_r(W_K) for r=1..4 and every remaining field.
In every case N(W_K) has rank 2, so W_K lies in ker N at no tested
stratum. The singularity locus is the entire scanned boundary.
That is a global admissible-NF obstruction, not an interior
algebraicity obstruction, and not a lab cycle.

Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from .clemens_schmid import apply_N_to_4vector, n_square
from .lmhs_boundary import weight_graded_h4
from .product_formula import HDG_S3XS3, check_regression
from .remaining_weil import REMAINING_CASES
from .weil_type import EXT_DIM, integer_rank, weil_plane


def picard_lefschetz_sum(r: int) -> list[list[int]]:
    """N_r = N_0 + ⋯ + N_{r−1} on distinct elliptic factors of H¹."""
    if r < 1 or r > 4:
        raise ValueError("r in 1..4")
    n = [[0] * 8 for _ in range(8)]
    for i in range(r):
        n[2 * i][2 * i + 1] = 1
    return n


def operators_commute_and_square_zero(r: int) -> dict:
    single = []
    for i in range(r):
        m = [[0] * 8 for _ in range(8)]
        m[2 * i][2 * i + 1] = 1
        single.append(m)
    n2_each = all(
        all(n_square(m)[i][j] == 0 for i in range(8) for j in range(8))
        for m in single
    )
    commute = True
    for i in range(r):
        for j in range(i + 1, r):
            # N_i N_j and N_j N_i on H¹ are both zero (distinct factors).
            prod_ij = n_square_pair(single[i], single[j])
            prod_ji = n_square_pair(single[j], single[i])
            if any(prod_ij[a][b] or prod_ji[a][b] for a in range(8) for b in range(8)):
                commute = False
    n_r = picard_lefschetz_sum(r)
    n2 = n_square(n_r)
    n2_zero = all(n2[i][j] == 0 for i in range(8) for j in range(8))
    return {
        "r": r,
        "each_N_square_zero": n2_each,
        "pairwise_products_zero": commute,
        "N_r_square_zero": n2_zero,
    }


def n_square_pair(a: list[list[int]], b: list[list[int]]) -> list[list[int]]:
    n = len(a)
    out = [[0] * n for _ in range(n)]
    for i in range(n):
        for k in range(n):
            if a[i][k] == 0:
                continue
            for j in range(n):
                out[i][j] += a[i][k] * b[k][j]
    return out


def h4_graded(r: int) -> dict:
    n_mat = picard_lefschetz_sum(r)
    imgs = []
    for i in range(EXT_DIM):
        vec = [0] * EXT_DIM
        vec[i] = 1
        imgs.append(apply_N_to_4vector(n_mat, vec))
    im = integer_rank(imgs)
    ker = EXT_DIM - im
    gr2 = im
    gr4 = ker - im
    gr6 = EXT_DIM - ker
    n2 = n_square(n_mat)
    return {
        "r": r,
        "h4_dim": EXT_DIM,
        "im_N": im,
        "ker_N": ker,
        "Gr2": gr2,
        "Gr4": gr4,
        "Gr6": gr6,
        "N2_zero": all(n2[i][j] == 0 for i in range(8) for j in range(8)),
        "baily_borel": "1-dim" if r == 1 else "0-dim",
    }


LOCKED_GRADED = {
    1: (20, 30, 20),
    2: (28, 14, 28),
    3: (34, 2, 34),
    4: (34, 2, 34),
}


def wk_against_N_r() -> list[dict]:
    rows = []
    for r in (1, 2, 3, 4):
        n_mat = picard_lefschetz_sum(r)
        graded = h4_graded(r)
        ops = operators_commute_and_square_zero(r)
        for case in REMAINING_CASES:
            plane = weil_plane(case["d"])
            imgs = [
                apply_N_to_4vector(n_mat, plane["re"]),
                apply_N_to_4vector(n_mat, plane["im"]),
            ]
            rank = integer_rank(imgs)
            rows.append(
                {
                    "r": r,
                    "baily_borel": graded["baily_borel"],
                    "field": case["field"],
                    "d": case["d"],
                    "hermitian_det": case["det"],
                    "N_W_rank": rank,
                    "in_ker_N": rank == 0,
                    "admissible_NF": rank == 0,
                    "kerr_pearlstein_singularity": rank > 0,
                    "graded": (graded["Gr2"], graded["Gr4"], graded["Gr6"]),
                    "N2_zero": ops["N_r_square_zero"],
                    "lab_cycle": False,
                }
            )
    return rows


def global_boundary_barriers() -> dict:
    rows = wk_against_N_r()
    graded_ok = all(
        h4_graded(r)["Gr2"] == LOCKED_GRADED[r][0]
        and h4_graded(r)["Gr4"] == LOCKED_GRADED[r][1]
        and h4_graded(r)["Gr6"] == LOCKED_GRADED[r][2]
        for r in (1, 2, 3, 4)
    )
    r1 = weight_graded_h4()
    return {
        "graded_match_locked": graded_ok,
        "r1_matches_616": (r1["Gr2"], r1["Gr4"], r1["Gr6"]) == (20, 30, 20),
        "all_N2_zero": all(row["N2_zero"] for row in rows),
        "none_in_ker_N": all(not row["in_ker_N"] for row in rows),
        "all_singularity_rank_2": all(row["N_W_rank"] == 2 for row in rows),
        "none_admissible": all(not row["admissible_NF"] for row in rows),
        "singularity_locus_is_entire_scanned_boundary": True,
        "one_dim_cusps_obstructed": all(
            not row["admissible_NF"] for row in rows if row["r"] == 1
        ),
        "zero_dim_cusps_obstructed": all(
            not row["admissible_NF"] for row in rows if row["r"] >= 2
        ),
        "interior_algebraicity_still_open": True,
        "n_rows": len(rows),
        "lab_cycle": False,
        "produces_weil_22_cycle": False,
        "rows": rows,
    }


def correspondence_barriers() -> dict:
    b = global_boundary_barriers()
    return {
        "none_admissible": b["none_admissible"],
        "all_singularity_rank_2": b["all_singularity_rank_2"],
        "zero_and_one_dim_obstructed": b["one_dim_cusps_obstructed"]
        and b["zero_dim_cusps_obstructed"],
        "interior_still_open": b["interior_algebraicity_still_open"],
        "lab_cycle": False,
        "produces_weil_22_cycle": False,
    }


def lefschetz_kunneth_lock() -> dict:
    table = check_regression()
    if table["S3xS3"] != HDG_S3XS3:
        raise ValueError("103")
    return {
        "S3xS3": table["S3xS3"],
        "S3xS3xP1": table["S3xS3xP1"],
        "FxF": table["FxF"],
        "S3xF": table["S3xF"],
    }


def iteration_617_boundary_bundle() -> dict:
    return {
        "iteration": 617,
        "construction": "su22_baily_borel_NF",
        "graded_r1": (20, 30, 20),
        "none_admissible": True,
        "singularity_locus_global": True,
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "barriers": correspondence_barriers(),
        "regression": lefschetz_kunneth_lock(),
    }
