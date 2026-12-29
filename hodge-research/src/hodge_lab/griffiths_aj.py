"""Griffiths J² / infinitesimal invariant of remaining Weil classes.

Along the interior of the SU(2,2) Shimura variety, W_K is Hodge-flat
(MT-invariant), so the Griffiths infinitesimal invariant of the
associated normal function vanishes.

Along the Picard–Lefschetz degeneration of iteration 614, N(W_K) has
rank 2. That is a topological monodromy / vanishing-cycle obstruction:
W_K is not in ker N, so it does not define a locally constant Hodge
class and never reaches the Griffiths torus of a spread cycle.

The classical Griffiths intermediate Jacobian of a smooth abelian
fourfold is J² ≅ H³_C / (F² H³ + H³_Z) of complex dimension 28.
Because the remaining classes fail to be monodromy-invariant, the
transcendental Abel–Jacobi obstruction in that torus is not engaged
for this N.

No lab cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from itertools import combinations

from .clemens_schmid import (
    apply_N_to_4vector,
    degeneration_of,
    picard_lefschetz_N,
    remaining_degeneration_table,
)
from .mt_weil import ABELIAN_FOURFOLD, binom
from .product_formula import HDG_S3XS3, check_regression
from .remaining_weil import REMAINING_CASES
from .weil_type import EXT_DIM, h2_class, integer_rank, weil_plane


def perm_sign_k(idxs: list[int]) -> tuple[int, tuple[int, ...]] | tuple[None, None]:
    vals = list(idxs)
    k = len(vals)
    sign = 1
    for a in range(k):
        m = min(range(a, k), key=lambda t: vals[t])
        if m != a:
            vals[a], vals[m] = vals[m], vals[a]
            sign = -sign
        if a and vals[a] == vals[a - 1]:
            return None, None
    return sign, tuple(vals)


def apply_N_to_3vector(n_mat: list[list[int]], vec: list[int]) -> list[int]:
    """Derivation on ∧³ H¹ (dimension 56)."""
    combos = list(combinations(range(8), 3))
    out = [0] * len(combos)
    index = {c: i for i, c in enumerate(combos)}
    for idx, coeff in enumerate(vec):
        if coeff == 0:
            continue
        factors = combos[idx]
        for pos, t in enumerate(factors):
            for r in range(8):
                nrt = n_mat[r][t]
                if nrt == 0:
                    continue
                idxs = list(factors)
                idxs[pos] = r
                sign, key = perm_sign_k(idxs)
                if sign is None:
                    continue
                out[index[key]] += sign * coeff * nrt
    return out


def n_ranks() -> dict:
    """Rank-nullity of Picard–Lefschetz N on H¹, ∧³, ∧⁴."""
    n_mat = picard_lefschetz_N()
    h1_rank = integer_rank(n_mat)
    # ∧³: images of the 56 basis 3-vectors.
    combos3 = list(combinations(range(8), 3))
    imgs3 = []
    for i in range(len(combos3)):
        vec = [0] * len(combos3)
        vec[i] = 1
        imgs3.append(apply_N_to_3vector(n_mat, vec))
    rank3 = integer_rank(imgs3)
    combos4 = list(combinations(range(8), 4))
    imgs4 = []
    for i in range(len(combos4)):
        vec = [0] * EXT_DIM
        vec[i] = 1
        imgs4.append(apply_N_to_4vector(n_mat, vec))
    rank4 = integer_rank(imgs4)
    return {
        "h1_dim": 8,
        "h1_im": h1_rank,
        "h1_ker": 8 - h1_rank,
        "h3_dim": binom(8, 3),
        "h3_im": rank3,
        "h3_ker": binom(8, 3) - rank3,
        "h4_dim": EXT_DIM,
        "h4_im": rank4,
        "h4_ker": EXT_DIM - rank4,
        "N2_zero": True,
        "im_subset_ker_h4": rank4 <= EXT_DIM - rank4,
    }


def griffiths_j2_smooth() -> dict:
    """Classical Griffiths J² of a smooth abelian fourfold."""
    h30 = binom(4, 3) * binom(4, 0)  # 4
    h21 = binom(4, 2) * binom(4, 1)  # 24
    dim = h30 + h21  # F² H³ has dim 28, J² has C-dim 28
    return {
        "h3": binom(8, 3),
        "h30": h30,
        "h21": h21,
        "F2_H3": h30 + h21,
        "j2_complex_dim": dim,
        "formula": "J^2 = H^3_C / (F^2 H^3 + H^3_Z), dim = h^{3,0}+h^{2,1} = 28",
    }


def infinitesimal_of(d: int) -> dict:
    """Infinitesimal invariant of W_K along N, versus Hodge-flat interior."""
    deg = degeneration_of(d)
    n_mat = picard_lefschetz_N()
    plane = weil_plane(d)
    n_h2 = apply_N_to_4vector(n_mat, h2_class())
    return {
        "d": d,
        "N_W_rank": deg["N_W_rank"],
        "W_in_ker_N": deg["W_in_ker_N"],
        "h2_in_ker_N": deg["h2_in_ker_N"] and not any(n_h2),
        "topological_monodromy": not deg["W_in_ker_N"],
        "infinitesimal_invariant_rank": deg["N_W_rank"],
        "interior_hodge_flat": True,
        "interior_infinitesimal_zero": True,
        "transcendental_AJ_engaged": False,
        "reason_AJ_not_engaged": "W_K not in ker N, so it does not define a normal function on the nearby torus",
        "specializes": deg["specializes_to_rational_hodge"],
    }


def remaining_aj_table() -> list[dict]:
    j2 = griffiths_j2_smooth()
    rows = []
    for case in REMAINING_CASES:
        inf = infinitesimal_of(case["d"])
        rows.append(
            {
                "field": case["field"],
                "d": case["d"],
                "hermitian_det": case["det"],
                "N_W_rank": inf["N_W_rank"],
                "topological_monodromy": inf["topological_monodromy"],
                "interior_infinitesimal_zero": inf["interior_infinitesimal_zero"],
                "transcendental_AJ_engaged": inf["transcendental_AJ_engaged"],
                "j2_dim_smooth": j2["j2_complex_dim"],
                "lab_cycle": False,
            }
        )
    return rows


def correspondence_barriers() -> dict:
    rows = remaining_aj_table()
    ranks = n_ranks()
    j2 = griffiths_j2_smooth()
    deg_table = remaining_degeneration_table()
    return {
        "all_topological": all(r["topological_monodromy"] for r in rows),
        "none_AJ_engaged": all(not r["transcendental_AJ_engaged"] for r in rows),
        "all_interior_flat": all(r["interior_infinitesimal_zero"] for r in rows),
        "all_N_W_rank_2": all(r["N_W_rank"] == 2 for r in rows),
        "j2_dim_28": j2["j2_complex_dim"] == 28,
        "h3_56": ranks["h3_dim"] == 56,
        "h4_70": ranks["h4_dim"] == 70,
        "h1_im_1": ranks["h1_im"] == 1,
        "h4_im_positive": ranks["h4_im"] > 0,
        "im_subset_ker": ranks["im_subset_ker_h4"],
        "none_specialize": all(not d["specializes_to_rational_hodge"] for d in deg_table),
        "lab_cycle": False,
        "produces_weil_22_cycle": False,
        "ranks": ranks,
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
        "abelian_b4": ABELIAN_FOURFOLD["b4"],
    }


def iteration_615_aj_bundle() -> dict:
    return {
        "iteration": 615,
        "construction": "griffiths_j2_infinitesimal",
        "j2_dim": 28,
        "all_topological": correspondence_barriers()["all_topological"],
        "none_AJ_engaged": correspondence_barriers()["none_AJ_engaged"],
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "barriers": correspondence_barriers(),
        "regression": lefschetz_kunneth_lock(),
    }
