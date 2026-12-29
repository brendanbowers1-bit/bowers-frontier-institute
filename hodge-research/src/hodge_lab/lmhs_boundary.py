"""Limiting MHS and Kerr–Pearlstein singularity along N(W_K).

Picard–Lefschetz N of iteration 614 satisfies N²=0 on H⁴ (dim 70).
The monodromy weight filtration of a nilpotent N with N²=0 on a pure
weight-4 Hodge structure is

    W2 = im N,   W4 = ker N,   W6 = H⁴,

with graded pieces of dimensions

    dim Gr2 = 20,   dim Gr4 = 30,   dim Gr6 = 20.

A class defines an *admissible* normal function in the sense of
Kerr–Pearlstein only if it lies in W_w = ker N. Remaining W_K has
N(W_K) of rank 2, so its image in Gr6 is 2-dimensional and nonzero.
The associated normal function is therefore **not admissible**: it has
a nontrivial singularity invariant along this boundary divisor of the
SU(2,2) Shimura variety.

That is a degeneration obstruction, not an interior algebraicity
obstruction. Along the interior, W_K is Hodge-flat and the Griffiths
infinitesimal invariant vanishes (iteration 615). Griffiths J² of the
smooth fourfold still has dimension 28 and is not engaged.

No lab cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from .clemens_schmid import remaining_degeneration_table
from .griffiths_aj import griffiths_j2_smooth, infinitesimal_of, n_ranks
from .product_formula import HDG_S3XS3, check_regression
from .remaining_weil import REMAINING_CASES
from .clemens_schmid import apply_N_to_4vector, picard_lefschetz_N
from .weil_type import integer_rank, weil_plane


def weight_graded_h4() -> dict:
    ranks = n_ranks()
    im = ranks["h4_im"]
    ker = ranks["h4_ker"]
    dim = ranks["h4_dim"]
    gr2 = im
    gr4 = ker - im
    gr6 = dim - ker
    return {
        "h4_dim": dim,
        "im_N": im,
        "ker_N": ker,
        "Gr2": gr2,
        "Gr4": gr4,
        "Gr6": gr6,
        "N2_zero": ranks["N2_zero"],
        "graded_20_30_20": (gr2, gr4, gr6) == (20, 30, 20),
    }


def wk_image_in_gr6() -> list[dict]:
    n_mat = picard_lefschetz_N()
    rows = []
    for case in REMAINING_CASES:
        plane = weil_plane(case["d"])
        imgs = [
            apply_N_to_4vector(n_mat, plane["re"]),
            apply_N_to_4vector(n_mat, plane["im"]),
        ]
        rank = integer_rank(imgs)
        inf = infinitesimal_of(case["d"])
        rows.append(
            {
                "field": case["field"],
                "d": case["d"],
                "hermitian_det": case["det"],
                "N_W_rank": rank,
                "image_in_Gr6_rank": rank,
                "in_ker_N": inf["W_in_ker_N"],
                "admissible_NF": inf["W_in_ker_N"],
                "kerr_pearlstein_singularity": rank > 0 and not inf["W_in_ker_N"],
                "interior_hodge_flat": inf["interior_hodge_flat"],
                "lab_cycle": False,
            }
        )
    return rows


def kerr_pearlstein_barriers() -> dict:
    graded = weight_graded_h4()
    rows = wk_image_in_gr6()
    j2 = griffiths_j2_smooth()
    deg = remaining_degeneration_table()
    return {
        "graded_20_30_20": graded["graded_20_30_20"],
        "all_singularity_rank_2": all(r["image_in_Gr6_rank"] == 2 for r in rows),
        "none_admissible": all(not r["admissible_NF"] for r in rows),
        "all_KP_singularity": all(r["kerr_pearlstein_singularity"] for r in rows),
        "all_interior_flat": all(r["interior_hodge_flat"] for r in rows),
        "j2_dim_28": j2["j2_complex_dim"] == 28,
        "none_specialize": all(not d["specializes_to_rational_hodge"] for d in deg),
        "boundary_blocks_degeneration": True,
        "interior_algebraicity_still_open": True,
        "lab_cycle": False,
        "produces_weil_22_cycle": False,
        "graded": graded,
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


def iteration_616_lmhs_bundle() -> dict:
    return {
        "iteration": 616,
        "construction": "lmhs_kerr_pearlstein",
        "graded": (20, 30, 20),
        "all_KP_singularity": True,
        "none_admissible": True,
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "barriers": kerr_pearlstein_barriers(),
        "regression": lefschetz_kunneth_lock(),
    }
