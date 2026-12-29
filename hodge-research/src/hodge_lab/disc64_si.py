"""Disc-64 D4³ Weierstrass versus Shioda–Inose and remaining Weil.

The explicit model y² = x³ + t⁴(t−1)² x + t³(t−1)³ has Kodaira fibres
I0* + I0* + I0* + 6 I1, Euler 24, trivial lattice U⊕D4³ of discriminant
64. That is the MW=0 ADE frame of the Q(√(−2)) even type-(1,3) NS
lattice of iteration 613.

Honest identifications that fail:

- Disc 64 is **not** the Q(i) remaining-Weil member (that member has
  Hermitian disc 3; the Q(i) even type-(1,3) NS has disc 4).
- Classical Shioda–Inose requires two E8's in NS, hence ρ ≥ 18 and
  transcendental rank ≤ 4 (or a Kummer, T of rank ≤ 6). A rank-8
  transcendental lattice of type (1,3) is outside that range.
- Remaining W_K lives on an abelian fourfold, not on this K3.

MW rank of this model is not proved 0: low-degree sections are empty,
but Lefschetz traces do not sit at 14p. Extra MW would shrink T and
miss type (1,3). No lab cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from itertools import product

from .mw_disc4 import p_square, poly_is_square
from .product_formula import HDG_S3XS3, check_regression
from .type13_cm import locked_even_discs
from .weierstrass import (
    DISC64_A,
    DISC64_B,
    disc64_model,
    mw0_frames,
    p_add,
    p_mul,
    p_trim,
)


def search_d64_polynomial_sections(bound: int = 2, deg: int = 4) -> dict:
    hits = []
    a, b = DISC64_A, DISC64_B
    rng = range(-bound, bound + 1)
    tried = 0
    for coeffs in product(rng, repeat=deg + 1):
        tried += 1
        if all(c == 0 for c in coeffs):
            continue
        x = p_trim(coeffs)
        rhs = p_add(p_add(p_mul(p_square(x), x), p_mul(a, x)), b)
        ok, _ = poly_is_square(rhs)
        if ok:
            hits.append(x)
    return {"bound": bound, "deg": deg, "tried": tried, "hits": hits, "empty": not hits}


def shioda_inose_obstruction() -> dict:
    """Classical SI / Kummer / remaining-Weil identifications all fail."""
    model = disc64_model()
    discs = locked_even_discs()
    return {
        "classical_SI_needs_two_E8": True,
        "classical_SI_T_rank_le_4": True,
        "kummer_T_rank_le_6": True,
        "this_trivial_rank": model["trivial_rank"],
        "this_T_rank_if_mw0": 22 - model["trivial_rank"],
        "this_T_rank_8": 22 - model["trivial_rank"] == 8,
        "classical_SI": False,
        "is_kummer_of_abelian_surface": False,
        "even_disc_of_Qsqrtm2": discs[2],
        "even_disc_of_Qi": discs[1],
        "matches_Qsqrtm2_even_ns_frame": discs[2] == 64 and model["ade_det"] == 64,
        "matches_Qi_even_ns": discs[1] == 4,
        "matches_Qi_remaining_weil": False,
        "hermitian_disc_of_Qi_remaining": 3,
        "is_remaining_weil": False,
        "lab_cycle": False,
    }


def correspondence_barriers() -> dict:
    model = disc64_model()
    si = shioda_inose_obstruction()
    sec = search_d64_polynomial_sections(2, 4)
    frames = mw0_frames(12, 64)
    return {
        "three_i0star": model["three_i0star"],
        "euler_24": model["euler_24"],
        "ade_det_64": model["ade_det"] == 64,
        "frame_D4_3": ("D4", "D4", "D4") in frames,
        "poly_sections_empty": sec["empty"],
        "not_classical_SI": not si["classical_SI"],
        "not_Qi_remaining_weil": not si["matches_Qi_remaining_weil"],
        "matches_Qsqrtm2_frame": si["matches_Qsqrtm2_even_ns_frame"],
        "mw_not_proved_zero": model["mw_rank_not_proved_zero"],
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


def iteration_616_disc64_bundle() -> dict:
    model = disc64_model()
    return {
        "iteration": 616,
        "construction": "disc64_D4_3_weierstrass",
        "equation": model["equation"],
        "three_i0star": model["three_i0star"],
        "classical_SI": False,
        "matches_Qi_remaining_weil": False,
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "barriers": correspondence_barriers(),
        "regression": lefschetz_kunneth_lock(),
    }
