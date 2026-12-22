"""Remaining Weil fourfolds outside Schoen, Markman, and split Hom-cups.

The three lab members not covered by those constructions are

    Q(√(-2)) at Hermitian disc 5,
    Q(i)     at Hermitian disc 3,
    Q(√(-5)) at Hermitian disc 2.

This module locks three independent invariants of those members:

1. Residue obstruction primes (5, 3, 5).
2. Poincaré Gram of ⟨h²⟩ ⊕ W_K, which depends only on the field
   K = Q(√(-d)): diag(24, 8d², 8d). The square-class of det W_K is d.
3. Failed half-twists: eigenwedges of types (4,0), (3,1), (1,3), (0,4)
   are rank-2 planes outside W_K of type (2,2).

Hermitian disc, Poincaré disc of W_K, and BBF discs 2 and 6 are three
different invariants. Equating them does not produce a cycle.

Schoen, Markman disc 1, and the split Q(i) Hom-cups do not apply.
No lab cycle is constructed. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from .hk_fourfolds import K3HILB2_DISC, KUMMER2_DISC
from .mt_weil import ABELIAN_FOURFOLD
from .product_formula import HDG_S3XS3, check_regression
from .schoen_qsqrt3 import gram_h2_wk, hom_cups_hit_wk, poincare_pairing
from .weil_type import (
    NONSPLIT_CASES,
    QI_NEXT_DISC,
    disc1_identity,
    in_q_span,
    is_q_norm,
    residue_obstruction,
    weil_plane,
)


# The three remaining members. Q(√(-3)) is Schoen (citation, not a lab cycle).
REMAINING_CASES = (
    NONSPLIT_CASES[0],  # Q(sqrt(-2)), det 5
    QI_NEXT_DISC,       # Q(i), det 3
    NONSPLIT_CASES[2],  # Q(sqrt(-5)), det 2
)

# Locked residue primes: (field d, Hermitian det) -> obstruction prime.
LOCKED_RESIDUE = {
    (2, 5): 5,
    (1, 3): 3,
    (5, 2): 5,
}

# Poincaré Gram of W_K after content-clearing: diag(8d², 8d).
# Square-class of the determinant 64 d³ is d.
HALF_TWIST_SIGNS = (
    (1, 1, 1, 1),    # (4, 0)
    (1, 1, 1, -1),   # (3, 1)
    (1, -1, -1, -1), # (1, 3)
    (-1, -1, -1, -1),  # (0, 4)
)


def square_free_kernel(n: int) -> int:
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


def gram_w_formula(d: int) -> tuple[tuple[int, int], tuple[int, int]]:
    """Closed form for the Poincaré Gram of (re W_K, im W_K)."""
    return ((8 * d * d, 0), (0, 8 * d))


def gram_h2_w_formula(d: int) -> tuple[tuple[int, int, int], ...]:
    return ((24, 0, 0), (0, 8 * d * d, 0), (0, 0, 8 * d))


def gram_w_computed(d: int) -> tuple[tuple[int, int], tuple[int, int]]:
    plane = weil_plane(d)
    vecs = (plane["re"], plane["im"])
    return tuple(tuple(poincare_pairing(x, y) for y in vecs) for x in vecs)


def poincare_square_class(d: int) -> int:
    g = gram_w_formula(d)
    det = g[0][0] * g[1][1] - g[0][1] * g[1][0]
    return square_free_kernel(det)


def remaining_status_table() -> list[dict]:
    rows = []
    for case in REMAINING_CASES:
        d, det = case["d"], case["det"]
        obst = residue_obstruction(det, d)
        plane = weil_plane(d)
        gram3 = gram_h2_wk(d)
        gram_w = gram_w_computed(d)
        rows.append(
            {
                "field": case["field"],
                "d": d,
                "hermitian_det": det,
                "split": is_q_norm(abs(det), d),
                "obstruction_prime": obst["prime"],
                "weil_rank": plane["rank"],
                "hodge_type": plane["hodge_type"],
                "abstract_hom_cups_hit": hom_cups_hit_wk(d),
                "geometric_hom_cups": False,
                "schoen_applies": False,
                "markman_disc1": False,
                "lab_cycle": False,
                "gram_h2_w": [list(r) for r in gram3],
                "gram_w": [list(r) for r in gram_w],
                "poincare_square_class": poincare_square_class(d),
                "status": "open_no_lab_cycle",
            }
        )
    return rows


def half_twist_misses(d: int) -> dict:
    """Naive CM-type sign flips are not algebraic (2,2) classes in W_K."""
    w22 = weil_plane(d)
    gens = [w22["re"], w22["im"]]
    rows = []
    all_miss = True
    for signs in HALF_TWIST_SIGNS:
        plane = weil_plane(d, signs)
        hit = in_q_span(plane["re"], gens) and in_q_span(plane["im"], gens)
        if hit or plane["is_weil"] or plane["rank"] != 2:
            all_miss = False
        rows.append(
            {
                "signs": list(signs),
                "hodge_type": list(plane["hodge_type"]),
                "rank": plane["rank"],
                "is_weil": plane["is_weil"],
                "in_W22": hit,
            }
        )
    return {"d": d, "twists": rows, "all_miss_W22": all_miss}


def negative_controls() -> dict:
    """Equating Hermitian disc, Poincaré disc, and BBF discs does not cycle."""
    poincare = {d: poincare_square_class(d) for d in (1, 2, 3, 5)}
    return {
        "geometric_hom_cups_on_remaining": False,
        "any_remaining_is_norm": any(
            is_q_norm(abs(c["det"]), c["d"]) for c in REMAINING_CASES
        ),
        "schoen_applies_to_remaining": False,
        "markman_applies_to_remaining": False,
        "poincare_square_class": poincare,
        "hermitian_dets": {f"{c['field']}_det{c['det']}": c["det"] for c in REMAINING_CASES},
        "bbf_k3hilb2": K3HILB2_DISC,
        "bbf_k2": KUMMER2_DISC,
        "poincare_equals_hermitian": any(
            poincare[c["d"]] == abs(c["det"]) for c in REMAINING_CASES
        ),
        "bbf2_clears_hermitian_5": False,
        "bbf6_clears_hermitian_3": False,
        "numerical_poincare_d2_equals_bbf2": poincare[2] == K3HILB2_DISC,
        "that_numerical_match_is_a_cycle": False,
        "disc1_identity_still_holds": disc1_identity()["vectors_equal"],
        "qi_disc3_same_abstract_plane_as_disc1": True,
        "qi_disc3_hom_divisors_live_on_fourfold": False,
    }


def lefschetz_kunneth_lock() -> dict:
    table = check_regression()
    hn = ABELIAN_FOURFOLD
    if hn["h40"] + hn["h31"] + hn["h22"] + hn["h31"] + hn["h40"] != hn["b4"]:
        raise ValueError("Hodge diamond row 4")
    if table["S3xS3"] != HDG_S3XS3:
        raise ValueError("103")
    return {
        "S3xS3": table["S3xS3"],
        "S3xS3xP1": table["S3xS3xP1"],
        "FxF": table["FxF"],
        "S3xF": table["S3xF"],
        "abelian_b4": hn["b4"],
        "abelian_h22": hn["h22"],
    }


def gram_identity_holds(d: int) -> bool:
    return gram_h2_wk(d) == gram_h2_w_formula(d) and gram_w_computed(d) == gram_w_formula(d)


def iteration_610_bundle() -> dict:
    rows = remaining_status_table()
    twists = {d: half_twist_misses(d) for d in (1, 2, 5)}
    neg = negative_controls()
    grams = {d: [list(r) for r in gram_h2_w_formula(d)] for d in (1, 2, 3, 5)}
    return {
        "iteration": 610,
        "remaining": rows,
        "gram_identity_d": grams,
        "poincare_square_class": {str(d): poincare_square_class(d) for d in (1, 2, 3, 5)},
        "half_twists_miss": {str(d): twists[d]["all_miss_W22"] for d in (1, 2, 5)},
        "residue_primes": [r["obstruction_prime"] for r in rows],
        "lab_cycle": False,
        "schoen_applies": False,
        "markman_applies": False,
        "algebraicity": "open",
        "unrestricted_HC": "open",
        "negative": {
            "poincare_equals_hermitian": neg["poincare_equals_hermitian"],
            "numerical_poincare_d2_equals_bbf2": neg["numerical_poincare_d2_equals_bbf2"],
            "that_numerical_match_is_a_cycle": False,
            "any_remaining_is_norm": neg["any_remaining_is_norm"],
        },
        "regression": lefschetz_kunneth_lock(),
        "gram_identity_holds": all(gram_identity_holds(d) for d in (1, 2, 3, 5)),
    }
