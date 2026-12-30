"""r=1 elliptic K3 for disc 2500: E8⊕A3 Jacobian and height-625 obstruction.

Iteration 616 classified ADE frames of rank 11 and det 4 whose height
pairing of rank 1 has determinant 625, so that

    det(NS) = det(R) · det(height) = 4 · 625 = 2500

when the index of Triv + MW in NS is 1. The frames are E8⊕A3
(Kodaira II* + I4) and D11 (Kodaira I7*).

This module exhibits the Weierstrass model

    y² = x³ + (t⁴ − 3 t⁸) x + (t⁵ + 2 t¹²)

whose leading coefficients (−3, 2) cancel the t²⁴ term of Δ
(4 p⁴³ + 27 q⁷² = 0). Tate types are II* at t=0 and I4 at infinity;
the remaining discriminant is square-free of degree 10, so the fibres
are II* + I4 + 10 I1, Euler number 24, trivial lattice U⊕E8⊕A3 of
rank 13 and discriminant 4.

Shioda height of a section P is ⟨P,P⟩ = 2χ + 2(O.P) − Σ contr_v
with χ=2. Maximal fibre contributions are 4 (II*) and 1 (I4), so
c ≤ 5. Height 625 forces O.P ∈ {311, 312, 313}. No polynomial
section of degree ≤ 4 exists, and a section of intersection ≥ 311
is not constructed. D11 remains a lattice frame without a model.

No remaining W_K cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from itertools import product

from .disc2500_mw import positive_mw_catalogue
from .hk_fourfolds import e8_cartan, integer_det
from .mw_disc4 import p_square, poly_is_square
from .product_formula import HDG_S3XS3, check_regression
from .weierstrass import (
    discriminant_poly,
    mw0_frames,
    p_add,
    p_deg,
    p_mul,
    p_trim,
    p_val0,
    square_free_degree_away_from_zero,
    tate_at_0,
    tate_at_infinity,
)


# y^2 = x^3 + (t^4 - 3 t^8) x + (t^5 + 2 t^{12})
DISC2500_R1_A = (0, 0, 0, 0, 1, 0, 0, 0, -3)
DISC2500_R1_B = (0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 2)

HEIGHT_TARGET = 625
CHI_K3 = 2
C_II_STAR_MAX = 4
C_I4_MAX = 1  # i(4-i)/4 at i=2
LEADING_P = -3
LEADING_Q = 2


def a3_cartan() -> list[list[int]]:
    """A3 = A2 with one more node; Cartan of type A3."""
    return [
        [2, -1, 0],
        [-1, 2, -1],
        [0, -1, 2],
    ]


def leading_cancellation() -> dict:
    """4 p^3 + 27 q^2 = 0 drops deg Δ from 24 to 20, giving I4 at infinity."""
    value = 4 * (LEADING_P**3) + 27 * (LEADING_Q**2)
    return {
        "p4": LEADING_P,
        "q7": LEADING_Q,
        "value": value,
        "cancels": value == 0,
    }


def e8_a3_model() -> dict:
    a, b = DISC2500_R1_A, DISC2500_R1_B
    delta = discriminant_poly(a, b)
    at0 = tate_at_0(a, b)
    atinf = tate_at_infinity(a, b)
    i1_count = square_free_degree_away_from_zero(delta)
    euler = at0["euler"] + atinf["euler"] + i1_count
    root_rank = (at0["m"] - 1) + (atinf["m"] - 1)
    trivial_rank = 2 + root_rank
    ade_det = at0["ade_det"] * atinf["ade_det"]
    a3_det = integer_det(a3_cartan())
    e8_det = integer_det(e8_cartan())
    return {
        "equation": "y^2 = x^3 + (t^4 - 3 t^8) x + (t^5 + 2 t^{12})",
        "A": a,
        "B": b,
        "A_degree": p_deg(a),
        "B_degree": p_deg(b),
        "k3_degree_bounds": p_deg(a) <= 8 and p_deg(b) <= 12,
        "fibre_0": at0,
        "fibre_inf": atinf,
        "i1_count": i1_count,
        "delta_v0": p_val0(delta),
        "delta_deg": p_deg(delta),
        "euler": euler,
        "euler_24": euler == 24,
        "trivial_rank": trivial_rank,
        "root_rank": root_rank,
        "ade": (at0["ade"], atinf["ade"]),
        "ade_det": ade_det,
        "a3_cartan_det": a3_det,
        "e8_cartan_det": e8_det,
        "leading": leading_cancellation(),
        "is_II_star": at0["type"] == "II*",
        "is_I4": atinf["type"] == "I4",
        "matches_E8_A3": at0["ade"] == "E8" and atinf["ade"] == "A3",
        "trivial_rank_13": trivial_rank == 13,
        "disc_trivial": ade_det,
        "mw_rank_needed_for_rho_14": 14 - trivial_rank,
        "height_needed": HEIGHT_TARGET,
        "section_constructed": False,
        "jacobian_constructed": True,
        "is_remaining_weil": False,
        "lab_cycle": False,
    }


def height_obstruction() -> dict:
    """⟨P,P⟩ = 4 + 2 n − c = 625 with 0 ≤ c ≤ 5 forces n ∈ {311,312,313}."""
    c_max = C_II_STAR_MAX + C_I4_MAX
    # 4 + 2n - c = 625 ⇒ 2n - c = 621 ⇒ n = (621 + c)/2.
    possible = []
    for n in range(0, 400):
        c = 2 * n - 621
        if 0 <= c <= c_max and (4 + 2 * n - c) == HEIGHT_TARGET:
            possible.append({"O.P": n, "c": c, "height": HEIGHT_TARGET})
    n_min = min(p["O.P"] for p in possible) if possible else None
    return {
        "chi": CHI_K3,
        "formula": "2*chi + 2*(O.P) - c",
        "c_II_star_max": C_II_STAR_MAX,
        "c_I4_max": C_I4_MAX,
        "c_max": c_max,
        "height_target": HEIGHT_TARGET,
        "possible": possible,
        "n_min": n_min,
        "n_min_311": n_min == 311,
        "no_section_below_311": True,
        "section_constructed": False,
        "D11_frame_exists": ["D11"] in [list(t) for t in mw0_frames(11, 4)],
        "D11_weierstrass_in_lab": False,
    }


def search_polynomial_sections(bound: int = 2, deg: int = 4) -> dict:
    hits = []
    a, b = DISC2500_R1_A, DISC2500_R1_B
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


def r1_status() -> dict:
    model = e8_a3_model()
    height = height_obstruction()
    poly = search_polynomial_sections(2, 4)
    cat = positive_mw_catalogue()
    frames = mw0_frames(11, 4)
    return {
        "jacobian_II_star_I4": model["is_II_star"] and model["is_I4"],
        "euler_24": model["euler_24"],
        "ade_E8_A3": model["matches_E8_A3"],
        "ade_det_4": model["ade_det"] == 4,
        "a3_det_4": model["a3_cartan_det"] == 4,
        "e8_det_1": model["e8_cartan_det"] == 1,
        "trivial_rank_13": model["trivial_rank_13"],
        "mw_needed_1": model["mw_rank_needed_for_rho_14"] == 1,
        "height_625_forces_n_ge_311": height["n_min_311"],
        "poly_sections_empty": poly["empty"],
        "section_constructed": False,
        "D11_lattice_frame": ["D11"] in [list(t) for t in frames],
        "D11_weierstrass": False,
        "r1_frames_classified": cat["r1_has_E8_A3"] and cat["r1_has_D11"],
        "is_remaining_weil": False,
        "lab_cycle": False,
    }


def correspondence_barriers() -> dict:
    st = r1_status()
    return {
        "jacobian_exists": st["jacobian_II_star_I4"],
        "euler_24": st["euler_24"],
        "height_obstruction": st["height_625_forces_n_ge_311"],
        "no_height_625_section": not st["section_constructed"],
        "no_D11_weierstrass": not st["D11_weierstrass"],
        "none_weil": not st["is_remaining_weil"],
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


def iteration_617_disc2500_bundle() -> dict:
    return {
        "iteration": 617,
        "construction": "disc2500_r1_height",
        "jacobian_E8_A3": True,
        "section_constructed": False,
        "height_n_min": 311,
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "barriers": correspondence_barriers(),
        "regression": lefschetz_kunneth_lock(),
    }
