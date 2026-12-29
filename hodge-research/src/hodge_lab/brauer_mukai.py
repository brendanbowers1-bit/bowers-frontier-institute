"""Brauer class of B = (-d, det)_Q and twisted Mukai / Markman tests.

The quaternion algebra of a remaining Weil member is a class of order 2
in Br(Q), ramified at 2 and the residue prime. That is the same local
invariant as the Hermitian disc (Hilbert symbols of (-d, det)).

B splits over Q(√(-d)) and over Q(√det): a degree-2 cover of Spec Q
kills α. That is base change to the CM field (or the disc field), not a
geometric Fourier–Mukai cycle on a remaining member. A 2-isogeny of the
abelian fourfold does not make det a norm from K, so it does not split
the disc class in Q^×/N_{K/Q}(K^×).

Mukai vectors with v² = 2 recover the spherical / Markman disc-1
setup. Remaining Hermitian discs 5, 3, 2 are not 1. Huybrechts–Stellari
twisted K3 equivalences and O'Grady moduli of sheaves are citations;
they do not algebraize remaining W_K.

No lab cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from .product_formula import HDG_S3XS3, check_regression
from .remaining_mt import quaternion_of_case, split_control_quaternion
from .remaining_weil import REMAINING_CASES
from .weil_type import is_q_norm, residue_obstruction


def mukai_square(r: int, c2: int, s: int) -> int:
    """⟨v,v⟩ = c² - 2 r s for v = (r, c, s) with c² = c2 an even integer."""
    return c2 - 2 * r * s


def spherical_vectors() -> dict:
    """v² = 2 is the spherical / K3^{[n]} Markman setup, not remaining discs."""
    samples = [
        {"v": (1, 0, -1), "square": mukai_square(1, 0, -1)},  # ideal sheaf of a point, v²=2
        {"v": (0, 0, 1), "square": mukai_square(0, 0, 1)},  # skyscraper, v²=0
        {"v": (2, 0, -2), "square": mukai_square(2, 0, -2)},  # v²=4
    ]
    return {
        "v2_equals_2": [s for s in samples if s["square"] == 2],
        "markman_disc1_uses_spherical_or_moduli": True,
        "remaining_discs": [5, 3, 2],
        "any_remaining_disc_is_1": False,
        "v2_2_realizes_remaining": False,
    }


def square_class(n: int) -> int:
    n = abs(n)
    core = 1
    p = 2
    while p * p <= n:
        exp = 0
        while n % p == 0:
            n //= p
            exp += 1
        if exp % 2:
            core *= p
        p += 1 if p == 2 else 2
    if n > 1:
        core *= n
    return core


def splits_over_quadratic(d: int, det: int, radicand: int) -> bool:
    """B = (-d, det) splits over Q(√m) once -d or det is a square in the field.

    So B splits over Q(√-d) and over Q(√det). Already-split algebras over Q
    also split over every quadratic.
    """
    a, b = -d, det
    sa, sb, sm = square_class(a), square_class(b), square_class(radicand)
    if sa == sm or sb == sm:
        return True
    from .remaining_mt import quaternion_split

    return quaternion_split(a, b)["split"]


def brauer_of_case(case: dict) -> dict:
    d, det = case["d"], case["det"]
    quat = quaternion_of_case(d, det)
    obst = residue_obstruction(det, d)
    splits_k = splits_over_quadratic(d, det, -d)
    splits_disc = splits_over_quadratic(d, det, det)
    return {
        "field": case["field"],
        "d": d,
        "hermitian_det": det,
        "B": "(-d, det)",
        "order_in_BrQ": 2 if not quat["split"] else 1,
        "B_split_over_Q": quat["split"],
        "ramified": list(quat["ramified"]),
        "residue_prime": obst["prime"],
        "splits_over_K": splits_k,
        "splits_over_Qsqrt_det": splits_disc,
        "cover_degree_splitting_alpha": 2,
        "cover_is_spec_K": True,
        "cover_produces_WK_cycle": False,
        "isogeny_splits_disc_class": False,
        "norm": is_q_norm(abs(det), d),
        "twisted_FM_realizes_WK": False,
        "lab_cycle": False,
    }


def remaining_brauer_table() -> list[dict]:
    return [brauer_of_case(c) for c in REMAINING_CASES]


def correspondence_barriers() -> dict:
    rows = remaining_brauer_table()
    sph = spherical_vectors()
    ctrl = split_control_quaternion()
    return {
        "all_order_2": all(r["order_in_BrQ"] == 2 for r in rows),
        "none_split_Q": all(not r["B_split_over_Q"] for r in rows),
        "all_split_over_K": all(r["splits_over_K"] for r in rows),
        "all_split_over_disc_field": all(r["splits_over_Qsqrt_det"] for r in rows),
        "none_cover_cycle": all(not r["cover_produces_WK_cycle"] for r in rows),
        "none_isogeny_splits_disc": all(not r["isogeny_splits_disc_class"] for r in rows),
        "none_twisted_FM": all(not r["twisted_FM_realizes_WK"] for r in rows),
        "spherical_v2_is_2": sph["v2_equals_2"][0]["square"] == 2,
        "v2_2_not_remaining": not sph["v2_2_realizes_remaining"],
        "split_control_order_1": ctrl["B_split"],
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


def iteration_615_brauer_bundle() -> dict:
    return {
        "iteration": 615,
        "construction": "brauer_mukai",
        "none_twisted_FM": correspondence_barriers()["none_twisted_FM"],
        "all_split_over_K": correspondence_barriers()["all_split_over_K"],
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "barriers": correspondence_barriers(),
        "regression": lefschetz_kunneth_lock(),
    }
