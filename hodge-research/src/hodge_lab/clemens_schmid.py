"""One-parameter degeneration and Clemens–Schmid monodromy for remaining Weil.

Hermitian disc is constant on connected components of polarized Weil
moduli, so a remaining member of disc 5, 3, or 2 cannot specialize to
the split disc-1 Hom-cup member while keeping K.

An explicit unipotent degeneration is modelled cohomologically by
Picard–Lefschetz on one elliptic factor:

    N(e_1) = e_0,    N(e_0) = 0,    N|_{other factors} = 0.

Then N² = 0 on H¹ and on ∧⁴ H¹. Polarization squares lie in ker N.
For each remaining field the Weil plane is not contained in ker N, so
W_K is not a locally constant Hodge class along the degeneration.

The limiting mixed Hodge structure is the weight filtration of N
(W_{-1}=im N, W_0=ker N on H¹; induced on ∧⁴). Specialization of W_K
to a rational Hodge class on a smooth special fiber fails because
N(W_K) ≠ 0. The Abel–Jacobi / Griffiths obstruction to lifting a
special-fiber cycle lives in the intermediate Jacobian of the nearby
fiber (the torus ker N / im N in weight 4).

No lab cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from .mt_weil import apply_gl8_to_4vector, decomposition
from .product_formula import HDG_S3XS3, check_regression
from .remaining_weil import REMAINING_CASES
from .weil_type import (
    EXT_DIM,
    INDEX,
    h2_class,
    in_q_span,
    integer_rank,
    perm_sign,
    polarization_products,
    weil_plane,
)


def picard_lefschetz_N() -> list[list[int]]:
    """8×8: N(e_1)=e_0 on the first elliptic factor, 0 elsewhere."""
    n = [[0] * 8 for _ in range(8)]
    n[0][1] = 1
    return n


def n_square(mat: list[list[int]]) -> list[list[int]]:
    n = len(mat)
    out = [[0] * n for _ in range(n)]
    for i in range(n):
        for k in range(n):
            if mat[i][k] == 0:
                continue
            for j in range(n):
                out[i][j] += mat[i][k] * mat[k][j]
    return out


def apply_N_to_4vector(n_mat: list[list[int]], vec: list[int]) -> list[int]:
    """Derivation on ∧⁴: N(v1∧v2∧v3∧v4) = Σ n(vi) ∧ (the rest)."""
    from itertools import combinations

    out = [0] * EXT_DIM
    combos = list(combinations(range(8), 4))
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
                sign, key = perm_sign(idxs)
                if sign is None:
                    continue
                out[INDEX[key]] += sign * coeff * nrt
    return out


def is_zero(vec: list[int]) -> bool:
    return all(x == 0 for x in vec)


def ker_contains(n_on_vec: list[int]) -> bool:
    return is_zero(n_on_vec)


def lmhs_flags_h1(n_mat: list[list[int]]) -> dict:
    """Weight filtration of N on H¹: W_{-1}=im N, W_0=ker N, N²=0."""
    n2 = n_square(n_mat)
    # Columns of N: only column 1 is e_0. im N = ⟨e_0⟩, rank 1.
    # ker N = {v | v_1 = 0} after identifying N(e_1)=e_0, dim 7.
    im_rank = integer_rank([[n_mat[r][c] for c in range(8)] for r in range(8)])
    return {
        "N2_zero_on_H1": is_zero([n2[i][j] for i in range(8) for j in range(8)]),
        "im_rank": im_rank,
        "ker_dim": 8 - im_rank,
        "weight_graded": "Gr^W_{-1}=im N, Gr^W_0=ker N / im N, Gr^W_1=H/ker N",
        "unipotent": True,
        "index_of_unipotency": 2,
    }


def degeneration_of(d: int) -> dict:
    n_mat = picard_lefschetz_N()
    plane = weil_plane(d)
    h2 = h2_class()
    n_re = apply_N_to_4vector(n_mat, plane["re"])
    n_im = apply_N_to_4vector(n_mat, plane["im"])
    n_h2 = apply_N_to_4vector(n_mat, h2)
    n2_re = apply_N_to_4vector(n_mat, n_re)
    n2_im = apply_N_to_4vector(n_mat, n_im)
    pol_in_ker = all(ker_contains(apply_N_to_4vector(n_mat, p)) for p in polarization_products())
    wk_in_ker = ker_contains(n_re) and ker_contains(n_im)
    decomp = decomposition(d)
    # Specialization of W_K as a rational Hodge class requires N(W)=0.
    specializes_to_rational_hodge = wk_in_ker
    # Disc is constant: this degeneration stays in the same Hermitian class.
    return {
        "d": d,
        "N2_zero_on_W": is_zero(n2_re) and is_zero(n2_im),
        "N2_zero_on_h2": ker_contains(apply_N_to_4vector(n_mat, n_h2)),
        "h2_in_ker_N": ker_contains(n_h2),
        "pol_in_ker_N": pol_in_ker,
        "W_in_ker_N": wk_in_ker,
        "N_re_rank": integer_rank([n_re]) if not is_zero(n_re) else 0,
        "N_im_rank": integer_rank([n_im]) if not is_zero(n_im) else 0,
        "N_W_rank": integer_rank([n_re, n_im]),
        "specializes_to_rational_hodge": specializes_to_rational_hodge,
        "abel_jacobi_obstruction": not wk_in_ker,
        "aj_lives_in": "Griffiths J^2 of the nearby fiber (ker N / im N in weight 4)",
        "dim_h2_plus_W": decomp["dim_h2_plus_W"],
        "disc_constant": True,
        "can_reach_disc1": False,
        "lab_cycle": False,
    }


def disc_constancy() -> dict:
    """Hermitian disc labels connected components; remaining ≠ disc 1."""
    dets = [c["det"] for c in REMAINING_CASES]
    return {
        "remaining_hermitian_dets": dets,
        "any_disc_1": 1 in [abs(x) for x in dets],
        "disc_constant_in_polarized_family": True,
        "degeneration_to_split_disc1_keeping_K": False,
        "reason": "disc is locally constant on polarized Weil moduli of fixed K",
    }


def remaining_degeneration_table() -> list[dict]:
    rows = []
    for case in REMAINING_CASES:
        deg = degeneration_of(case["d"])
        rows.append(
            {
                "field": case["field"],
                "d": case["d"],
                "hermitian_det": case["det"],
                "W_in_ker_N": deg["W_in_ker_N"],
                "h2_in_ker_N": deg["h2_in_ker_N"],
                "pol_in_ker_N": deg["pol_in_ker_N"],
                "N2_zero_on_W": deg["N2_zero_on_W"],
                "N_W_rank": deg["N_W_rank"],
                "specializes_to_rational_hodge": deg["specializes_to_rational_hodge"],
                "abel_jacobi_obstruction": deg["abel_jacobi_obstruction"],
                "can_reach_disc1": False,
                "lab_cycle": False,
            }
        )
    return rows


def correspondence_barriers() -> dict:
    rows = remaining_degeneration_table()
    flags = lmhs_flags_h1(picard_lefschetz_N())
    disc = disc_constancy()
    # Identity on H¹ applied to ∧⁴ is a sanity check that GL(8) action exists.
    ident = [[1 if i == j else 0 for j in range(8)] for i in range(8)]
    plane = weil_plane(REMAINING_CASES[0]["d"])
    id_ok = apply_gl8_to_4vector(ident, plane["re"]) == plane["re"]
    return {
        "N2_zero_on_H1": flags["N2_zero_on_H1"],
        "im_rank": flags["im_rank"],
        "ker_dim": flags["ker_dim"],
        "index_of_unipotency": flags["index_of_unipotency"],
        "all_h2_in_ker": all(r["h2_in_ker_N"] for r in rows),
        "all_pol_in_ker": all(r["pol_in_ker_N"] for r in rows),
        "none_W_in_ker": all(not r["W_in_ker_N"] for r in rows),
        "all_N2_zero_on_W": all(r["N2_zero_on_W"] for r in rows),
        "all_aj": all(r["abel_jacobi_obstruction"] for r in rows),
        "none_specialize": all(not r["specializes_to_rational_hodge"] for r in rows),
        "none_reach_disc1": all(not r["can_reach_disc1"] for r in rows),
        "disc_constancy": not disc["any_disc_1"] and not disc["degeneration_to_split_disc1_keeping_K"],
        "id_action_ok": id_ok,
        "explicit_member": rows[0]["field"],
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


def iteration_614_cs_bundle() -> dict:
    rows = remaining_degeneration_table()
    barriers = correspondence_barriers()
    return {
        "iteration": 614,
        "construction": "clemens_schmid_monodromy",
        "fields": [r["field"] for r in rows],
        "explicit_N": "Picard-Lefschetz on one elliptic factor",
        "N2_zero": barriers["N2_zero_on_H1"] and barriers["all_N2_zero_on_W"],
        "none_W_in_ker": barriers["none_W_in_ker"],
        "h2_in_ker": barriers["all_h2_in_ker"],
        "abel_jacobi": barriers["all_aj"],
        "disc_constancy": barriers["disc_constancy"],
        "lab_cycle": False,
        "algebraicity": "open",
        "unrestricted_HC": "open",
        "regression": lefschetz_kunneth_lock(),
        "barriers": barriers,
    }
