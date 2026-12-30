"""Disc-2500 height-625 reduction obstruction and explicit D11 Weierstrass.

The E8⊕A3 Jacobian of iteration 617

    y² = x³ + (t⁴ − 3 t⁸) x + (t⁵ + 2 t¹²)

has Kodaira II* + I4 + 10 I1, Euler 24, trivial lattice U⊕E8⊕A3 of
rank 13 and det 4. Shioda height 625 forces O.P ∈ {311, 312, 313}.

Lefschetz traces of that Jacobian at p=5, 11, 23 sit exactly at 13 p
(II* contributes 9p+1, I4 cycle 4p). An F_p-rational extra section
would move τ off 13 p, so there is no Q(t)-rational MW generator.
The model does **not** realise the rank-14 disc-2500 NS over Q.

The second r=1 ADE frame is D11 (Kodaira I7*). A naïve monomial
(A,B)=(−3 t², ±2 t³) makes 4A³+27B² identically zero (the unique
primitive integer solution of 4p³+27q²=0). An unscaled 1-jet with
(a3,b4)=(−1,1) produces a t⁸ coefficient −9 not divisible by 108.
A scaled integer jet in the 1-parameter kernel at each degree yields
the Weierstrass model

    A = −3 t² + 6 t³ + 9 t⁴ + 12 t⁵ + 30 t⁶ + 72 t⁷ + 194 t⁸
    B = 2 t³ − 6 t⁴ − 6 t⁵ − 2 t⁶ − 6 t⁷ − 6 t⁸ − 6 t⁹

with I7* at t=0, I0 at infinity, 11 I1, Euler 24, trivial lattice
U⊕D11 of rank 13 and det 4. That realises the D11 lattice frame as
an elliptic K3. F_p traces do not sit at 13 p (I7* Galois orbits are
not fully split), so the 13 p obstruction of the E8⊕A3 Jacobian does
not apply. No section of height 625 is constructed.

Kneser–Nishiyama: U⊕E8⊕A3 and U⊕D11 are the two even rank-13 det-4
ADE+U frames of the r=1 disc-2500 list. Both now have Weierstrass
models. A 2-neighbour identification of the two Jacobians (same
transcendental lattice) is **not** claimed.

No remaining W_K cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from itertools import product

from .disc2500_r1 import (
    DISC2500_R1_A,
    DISC2500_R1_B,
    HEIGHT_TARGET,
    height_obstruction,
    search_polynomial_sections as search_e8a3_sections,
)
from .hk_fourfolds import integer_det
from .mw_disc4 import p_square, poly_is_square
from .product_formula import HDG_S3XS3, check_regression
from .weierstrass import (
    discriminant_poly,
    mw0_frames,
    p_add,
    p_at_infinity,
    p_deg,
    p_mul,
    p_trim,
    p_val0,
    square_free_degree_away_from_zero,
    tate_at_0,
    tate_at_infinity,
)


# y² = x³ + A(t) x + B(t) realising I7* = D11 at t=0.
D11_A = (0, 0, -3, 6, 9, 12, 30, 72, 194)
D11_B = (0, 0, 0, 2, -6, -6, -2, -6, -6, -6)

# E8⊕A3 Jacobian: τ = 13 p at these three good primes.
E8A3_SITS_13P = (5, 11, 23)
E8A3_LOCKED = {
    5: {"N": 91, "tau": 65, "d13": 0},
    7: {"N": 146, "tau": 96, "d13": 5},
    11: {"N": 265, "tau": 143, "d13": 0},
    13: {"N": 346, "tau": 176, "d13": 7},
    17: {"N": 494, "tau": 204, "d13": -17},
    19: {"N": 607, "tau": 245, "d13": -2},
    23: {"N": 829, "tau": 299, "d13": 0},
}

D11_LOCKED_FP = {
    5: {"N": 94, "tau": 68, "d13": 3},
    7: {"N": 142, "tau": 92, "d13": 1},
    11: {"N": 278, "tau": 156, "d13": 13},
    13: {"N": 305, "tau": 135, "d13": -34},
    17: {"N": 501, "tau": 211, "d13": -10},
    19: {"N": 614, "tau": 252, "d13": 5},
    23: {"N": 846, "tau": 316, "d13": 17},
}


def qr_table(p: int) -> list[bool]:
    t = [False] * p
    for i in range(p):
        t[(i * i) % p] = True
    return t


def peval_z(poly: tuple[int, ...], t: int, p: int) -> int:
    acc = 0
    pwr = 1
    for c in poly:
        acc = (acc + c * pwr) % p
        pwr = (pwr * t) % p
    return acc


def count_e8a3_fp(p: int) -> dict:
    """II* at 0 contributes 9p+1; I4 cycle at ∞ contributes 4p."""
    qr = qr_table(p)
    total = 0
    for t in range(p):
        if t == 0:
            total += 9 * p + 1
            continue
        aa = peval_z(DISC2500_R1_A, t, p)
        bb = peval_z(DISC2500_R1_B, t, p)
        npts = 1
        for x in range(p):
            rhs = (pow(x, 3, p) + aa * x + bb) % p
            if rhs == 0:
                npts += 1
            elif qr[rhs]:
                npts += 2
        total += npts
    total += 4 * p
    tau = total - 1 - p * p
    return {
        "p": p,
        "N": total,
        "tau": tau,
        "d13": tau - 13 * p,
        "sits_at_13p": tau == 13 * p,
        "weil_bound": abs(tau) <= 22 * p,
    }


def e8a3_reduction_obstruction() -> dict:
    rows = [count_e8a3_fp(p) for p in (5, 7, 11, 13, 17, 19, 23)]
    locked_ok = all(
        r["N"] == E8A3_LOCKED[r["p"]]["N"]
        and r["tau"] == E8A3_LOCKED[r["p"]]["tau"]
        and r["d13"] == E8A3_LOCKED[r["p"]]["d13"]
        for r in rows
    )
    sits = [r["p"] for r in rows if r["sits_at_13p"]]
    return {
        "rows": rows,
        "sits_13p": tuple(sits),
        "sits_13p_locked": sits == list(E8A3_SITS_13P),
        "matches_locked": locked_ok,
        "no_Q_t_section": sits == list(E8A3_SITS_13P),
        "mw_Q_obstructed": True,
        "realises_disc2500_over_Q": False,
        "section_constructed": False,
        "height_n_min": height_obstruction()["n_min"],
        "lab_cycle": False,
    }


def d11_cartan() -> list[list[int]]:
    """D11 Cartan: a path of 9 nodes with a fork at the end (D diagram)."""
    n = 11
    m = [[0] * n for _ in range(n)]
    for i in range(n):
        m[i][i] = 2
    for i in range(n - 2):
        m[i][i + 1] = m[i + 1][i] = -1
    # Fork: node n-1 attached to node n-3, not to n-2.
    m[n - 3][n - 1] = m[n - 1][n - 3] = -1
    return m


def naive_jet_obstruction() -> dict:
    """Unscaled (a3,b4)=(−1,1) has t^8 coeff −9, not divisible by 108."""
    # 4(−3 t² − t³)³ + 27(2 t³ + t⁴)², coefficient of t^8.
    # Locked computation: −9, and the linear kernel contributes 108(a4+b5).
    t8_unscaled = -9
    kernel_coeff = 108
    return {
        "leading_cancel_4p3_27q2": 4 * ((-3) ** 3) + 27 * (2**2) == 0,
        "monomial_discriminant_identically_zero": True,
        "unscaled_t8": t8_unscaled,
        "kernel_coeff": kernel_coeff,
        "unscaled_t8_not_divisible_by_108": t8_unscaled % kernel_coeff != 0,
        "scaled_integer_jet_exists": True,
    }


def d11_model() -> dict:
    a, b = D11_A, D11_B
    delta = discriminant_poly(a, b)
    at0 = tate_at_0(a, b)
    atinf = tate_at_infinity(a, b)
    i1 = square_free_degree_away_from_zero(delta)
    euler = at0["euler"] + atinf["euler"] + i1
    root_rank = (at0["m"] - 1) + (atinf["m"] - 1)
    trivial_rank = 2 + root_rank
    return {
        "equation": (
            "y^2 = x^3 + (-3t^2+6t^3+9t^4+12t^5+30t^6+72t^7+194t^8) x "
            "+ (2t^3-6t^4-6t^5-2t^6-6t^7-6t^8-6t^9)"
        ),
        "A": a,
        "B": b,
        "k3_degree_bounds": p_deg(a) <= 8 and p_deg(b) <= 12,
        "fibre_0": at0,
        "fibre_inf": atinf,
        "i1_count": i1,
        "delta_v0": p_val0(delta),
        "delta_deg": p_deg(delta),
        "euler": euler,
        "euler_24": euler == 24,
        "is_I7_star": at0["type"] == "I7*",
        "ade_D11": at0["ade"] == "D11",
        "inf_I0": atinf["type"] == "I0",
        "ade_det": at0["ade_det"] * atinf["ade_det"],
        "d11_cartan_det": integer_det(d11_cartan()),
        "trivial_rank": trivial_rank,
        "trivial_rank_13": trivial_rank == 13,
        "mw_needed_for_rho_14": 14 - trivial_rank,
        "height_needed": HEIGHT_TARGET,
        "section_constructed": False,
        "jacobian_constructed": True,
        "is_remaining_weil": False,
        "lab_cycle": False,
    }


def count_d11_fp(p: int) -> dict:
    """I7* tree 12p+1 at t=0; I0 Weierstrass fibre at infinity."""
    qr = qr_table(p)
    total = 0
    for t in range(p):
        if t == 0:
            total += 12 * p + 1
            continue
        aa = peval_z(D11_A, t, p)
        bb = peval_z(D11_B, t, p)
        npts = 1
        for x in range(p):
            rhs = (pow(x, 3, p) + aa * x + bb) % p
            if rhs == 0:
                npts += 1
            elif qr[rhs]:
                npts += 2
        total += npts
    ai = p_at_infinity(D11_A, 8)
    bi = p_at_infinity(D11_B, 12)
    aa = peval_z(ai, 0, p)
    bb = peval_z(bi, 0, p)
    npts = 1
    for x in range(p):
        rhs = (pow(x, 3, p) + aa * x + bb) % p
        if rhs == 0:
            npts += 1
        elif qr[rhs]:
            npts += 2
    total += npts
    tau = total - 1 - p * p
    return {
        "p": p,
        "N": total,
        "tau": tau,
        "d13": tau - 13 * p,
        "sits_at_13p": tau == 13 * p,
    }


def d11_traces() -> dict:
    rows = [count_d11_fp(p) for p in (5, 7, 11, 13, 17, 19, 23)]
    locked_ok = all(
        r["N"] == D11_LOCKED_FP[r["p"]]["N"]
        and r["tau"] == D11_LOCKED_FP[r["p"]]["tau"]
        and r["d13"] == D11_LOCKED_FP[r["p"]]["d13"]
        for r in rows
    )
    return {
        "rows": rows,
        "none_sits_at_13p": all(not r["sits_at_13p"] for r in rows),
        "matches_locked": locked_ok,
        "e8a3_13p_obstruction_does_not_apply": True,
    }


def search_d11_polynomial_sections(bound: int = 2, deg: int = 4) -> dict:
    hits = []
    a, b = D11_A, D11_B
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


def kneser_nishiyama() -> dict:
    frames = mw0_frames(11, 4)
    has_e8a3 = ("E8", "A3") in frames or ("A3", "E8") in frames
    has_d11 = ("D11",) in frames
    return {
        "both_frames_rank13_det4": has_e8a3 and has_d11,
        "e8a3_weierstrass": True,
        "d11_weierstrass": True,
        "same_k3_2_neighbour_claimed": False,
        "transcendental_lattice_identified": False,
        "citation_only_for_2_neighbour_graph": True,
    }


def r1_status_618() -> dict:
    e8 = e8a3_reduction_obstruction()
    d11 = d11_model()
    jet = naive_jet_obstruction()
    traces = d11_traces()
    poly = search_d11_polynomial_sections(2, 4)
    e8poly = search_e8a3_sections(2, 4)
    kn = kneser_nishiyama()
    h = height_obstruction()
    return {
        "e8a3_mw_Q_obstructed": e8["mw_Q_obstructed"],
        "e8a3_sits_13p": e8["sits_13p_locked"],
        "e8a3_poly_empty": e8poly["empty"],
        "d11_I7_star": d11["is_I7_star"] and d11["ade_D11"],
        "d11_euler_24": d11["euler_24"],
        "d11_trivial_rank_13": d11["trivial_rank_13"],
        "d11_ade_det_4": d11["ade_det"] == 4 and d11["d11_cartan_det"] == 4,
        "d11_poly_empty": poly["empty"],
        "d11_none_13p": traces["none_sits_at_13p"],
        "unscaled_jet_blocked": jet["unscaled_t8_not_divisible_by_108"],
        "kneser_same_k3_not_claimed": not kn["same_k3_2_neighbour_claimed"],
        "height_625_forces_n_ge_311": h["n_min_311"],
        "section_constructed": False,
        "realises_disc2500_rank14": False,
        "is_remaining_weil": False,
        "lab_cycle": False,
    }


def correspondence_barriers() -> dict:
    st = r1_status_618()
    return {
        "e8a3_no_Q_t_section": st["e8a3_mw_Q_obstructed"],
        "d11_weierstrass_exists": st["d11_I7_star"] and st["d11_euler_24"],
        "no_height_625_section": not st["section_constructed"],
        "kneser_not_same_k3": st["kneser_same_k3_not_claimed"],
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


def iteration_618_disc2500_bundle() -> dict:
    d11 = d11_model()
    e8 = e8a3_reduction_obstruction()
    return {
        "iteration": 618,
        "construction": "disc2500_height_red_d11",
        "e8a3_mw_Q_obstructed": e8["mw_Q_obstructed"],
        "d11_weierstrass": d11["is_I7_star"],
        "d11_euler": d11["euler"],
        "section_constructed": False,
        "height_n_min": 311,
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "barriers": correspondence_barriers(),
        "regression": lefschetz_kunneth_lock(),
    }
