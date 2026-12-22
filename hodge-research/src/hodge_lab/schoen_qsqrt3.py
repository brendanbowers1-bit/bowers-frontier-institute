"""Schoen-type cohomology for Weil fourfolds of type Q(√(-3)).

Schoen’s theorem (citation, not reproduced as a cycle) says that W_K is
algebraic for every Hermitian discriminant when K = Q(√(-3)). This
module formalizes the split E_ω^4 model, the μ_3 automorphism, the
Poincaré pairing on ⟨h²⟩ ⊕ W_K, and the exact obstruction that the
Hom-divisor cups which work for Q(i) fail for Q(√(-3)) even on the
split member.

The real quadratic field Q(√3) is not a Weil field. Non-split disc 2
remains without a lab cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from itertools import combinations

from .mt_weil import ABELIAN_FOURFOLD, apply_gl8_to_4vector, plane_invariant_under
from .product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1, check_regression
from .weil_type import (
    COMBOS,
    WEIL_SIGNS,
    bivector_id,
    cup_bivectors,
    disc1_ns_cup_plane,
    h2_class,
    in_q_span,
    integer_rank,
    is_q_norm,
    polarization_products,
    residue_obstruction,
    weil_plane,
)


SCHOEN_FIELD = "Q(sqrt(-3))"
SCHOEN_D = 3
SPLIT_QOMEGA = {"d": 3, "field": SCHOEN_FIELD, "hermitian": (1, 1, -1, -1), "det": 1}
NONSPLIT_QOMEGA = {"d": 3, "field": SCHOEN_FIELD, "hermitian": (1, 1, -1, -2), "det": 2}

# Poincaré Gram of (h², re W_K, im W_K), locked after the 8-index pairing.
GRAM_D1 = ((24, 0, 0), (0, 8, 0), (0, 0, 8))
GRAM_D3 = ((24, 0, 0), (0, 72, 0), (0, 0, 24))


def eisenstein_minpoly() -> tuple[int, int, int]:
    """t² + t + 1, the cyclotomic polynomial Φ_3. Disc of Z[ω] is −3."""
    return (1, 1, 1)


def real_quadratic_minpoly() -> tuple[int, int, int]:
    """t² − 3. Totally real; not a Weil CM field."""
    return (1, 0, -3)


def bivector_rho(j: int, k: int, d: int, sign_k: int):
    """Graph of multiplication by √(-d)."""
    return [(2 * j, 2 * k + 1, sign_k), (2 * j + 1, 2 * k, -d * sign_k)]


def hom_ns_bivectors(d: int) -> list[list[tuple[int, int, int]]]:
    """Polarizations plus Hom-graphs id and √(-d) on every pair of factors."""
    bivs = [[(2 * j, 2 * j + 1, 1)] for j in range(4)]
    for j, k in combinations(range(4), 2):
        bivs.append(bivector_id(j, k))
        bivs.append(bivector_rho(j, k, d, WEIL_SIGNS[k]))
    return bivs


def ns_cup_span(d: int) -> list[list[int]]:
    bivs = hom_ns_bivectors(d)
    cups = []
    for i in range(len(bivs)):
        for j in range(i, len(bivs)):
            cups.append(cup_bivectors(bivs[i], bivs[j]))
    return cups


def hom_cups_hit_wk(d: int) -> bool:
    plane = weil_plane(d)
    cups = ns_cup_span(d)
    return in_q_span(plane["re"], cups) and in_q_span(plane["im"], cups)


def qi_cups_hit_wk(d: int) -> bool:
    plane = weil_plane(d)
    cup_re, cup_im = disc1_ns_cup_plane()
    return in_q_span(plane["re"], [cup_re, cup_im]) and in_q_span(
        plane["im"], [cup_re, cup_im]
    )


def perm_sign_n(idxs: tuple[int, ...], n: int) -> int:
    vals = list(idxs)
    if len(vals) != n or sorted(vals) != list(range(n)):
        return 0
    sign = 1
    for a in range(n):
        m = min(range(a, n), key=lambda t: vals[t])
        if m != a:
            vals[a], vals[m] = vals[m], vals[a]
            sign = -sign
    return sign


def poincare_pairing(u: list[int], v: list[int]) -> int:
    """⟨u, v⟩ = coefficient of e0 ∧ ⋯ ∧ e7 in u ∧ v on ∧^4 Q^8."""
    total = 0
    for i, cu in enumerate(u):
        if not cu:
            continue
        a = COMBOS[i]
        for j, cv in enumerate(v):
            if not cv:
                continue
            b = COMBOS[j]
            total += perm_sign_n(a + b, 8) * cu * cv
    return total


def gram_h2_wk(d: int) -> tuple[tuple[int, int, int], ...]:
    plane = weil_plane(d)
    vecs = (h2_class(), plane["re"], plane["im"])
    return tuple(tuple(poincare_pairing(x, y) for y in vecs) for x in vecs)


def mu3_sigma_proxy() -> list[list[int]]:
    """diag(2ω, 2ω, 2ω², 2ω²) on H^1. True σ uses ω = 2ω/2; (2ω)³ = 8 I."""
    d = SCHOEN_D
    units = ((-1, 1), (-1, 1), (-1, -1), (-1, -1))
    mat = [[0] * 8 for _ in range(8)]
    for j, (p, q) in enumerate(units):
        a, b = 2 * j, 2 * j + 1
        mat[a][a] = p
        mat[a][b] = -d * q
        mat[b][a] = q
        mat[b][b] = p
    return mat


def mat_mul(a: list[list[int]], b: list[list[int]]) -> list[list[int]]:
    n = len(a)
    out = [[0] * n for _ in range(n)]
    for i in range(n):
        for k in range(n):
            if a[i][k] == 0:
                continue
            for j in range(n):
                out[i][j] += a[i][k] * b[k][j]
    return out


def mu3_cube_is_eight() -> bool:
    m = mu3_sigma_proxy()
    m3 = mat_mul(mat_mul(m, m), m)
    return all(m3[i][j] == (8 if i == j else 0) for i in range(8) for j in range(8))


def mu3_preserves_wk() -> bool:
    plane = weil_plane(SCHOEN_D)
    return plane_invariant_under(mu3_sigma_proxy(), plane["re"], plane["im"])


def mu3_det_k() -> int:
    """det_K diag(ω, ω, ω², ω²) = ω^6 = 1, recorded as the exponent of ω."""
    return 6  # ω^6 = 1


def decomposition_qomega() -> dict:
    plane = weil_plane(SCHOEN_D)
    h2 = h2_class()
    pol = polarization_products()
    together = integer_rank([plane["re"], plane["im"], h2])
    return {
        "weil_rank": plane["rank"],
        "hodge_type": plane["hodge_type"],
        "dim_h2_plus_W": together,
        "W_in_pol": in_q_span(plane["re"], pol) and in_q_span(plane["im"], pol),
        "b4": ABELIAN_FOURFOLD["b4"],
        "h22": ABELIAN_FOURFOLD["h22"],
    }


def schoen_status_table() -> list[dict]:
    """Applicability vs lab cycles. Schoen is a citation for every disc."""
    rows = []
    for case in (SPLIT_QOMEGA, NONSPLIT_QOMEGA):
        split = is_q_norm(abs(case["det"]), case["d"])
        obst = residue_obstruction(case["det"], case["d"])
        rows.append(
            {
                "field": case["field"],
                "det": case["det"],
                "split": split,
                "hom_cups_hit": hom_cups_hit_wk(case["d"]),
                "qi_cups_hit": qi_cups_hit_wk(case["d"]),
                "schoen_citation": True,
                "lab_cycle": False,
                "obstruction_prime": obst["prime"],
                "status": "schoen_applies_cycle_not_in_lab",
            }
        )
    return rows


def negative_controls() -> dict:
    """Failed candidate correspondences and the wrong real-quadratic field."""
    return {
        "hom_cups_hit_Q_i": hom_cups_hit_wk(1),
        "hom_cups_hit_Q_sqrt_minus_3": hom_cups_hit_wk(3),
        "hom_cups_hit_Q_sqrt_minus_2": hom_cups_hit_wk(2),
        "hom_cups_hit_Q_sqrt_minus_5": hom_cups_hit_wk(5),
        "qi_cups_hit_Q_sqrt_minus_3": qi_cups_hit_wk(3),
        "real_quadratic_is_weil_field": False,
        "eisenstein_minpoly": eisenstein_minpoly(),
        "real_quadratic_minpoly": real_quadratic_minpoly(),
        "split_det1_is_norm": is_q_norm(1, 3),
        "nonsplit_det2_is_norm": is_q_norm(2, 3),
    }


def lefschetz_kunneth_lock() -> dict:
    table = check_regression()
    hn = ABELIAN_FOURFOLD
    if hn["h40"] + hn["h31"] + hn["h22"] + hn["h31"] + hn["h40"] != hn["b4"]:
        raise ValueError("Hodge diamond row 4")
    return {
        "S3xS3": table["S3xS3"],
        "S3xS3xP1": table["S3xS3xP1"],
        "FxF": table["FxF"],
        "S3xF": table["S3xF"],
        "abelian_b4": hn["b4"],
        "abelian_h22": hn["h22"],
    }


def iteration_609_bundle() -> dict:
    gram1 = gram_h2_wk(1)
    gram3 = gram_h2_wk(3)
    decomp = decomposition_qomega()
    neg = negative_controls()
    return {
        "iteration": 609,
        "field": SCHOEN_FIELD,
        "eisenstein_minpoly": list(eisenstein_minpoly()),
        "split": schoen_status_table()[0],
        "nonsplit": schoen_status_table()[1],
        "decomposition": decomp,
        "mu3_cube_eight": mu3_cube_is_eight(),
        "mu3_preserves_W": mu3_preserves_wk(),
        "mu3_det_k_exponent": mu3_det_k(),
        "gram_d1": [list(row) for row in gram1],
        "gram_d3": [list(row) for row in gram3],
        "hom_cups_fail_on_schoen_field": not neg["hom_cups_hit_Q_sqrt_minus_3"],
        "hom_cups_succeed_on_Q_i": neg["hom_cups_hit_Q_i"],
        "real_quadratic_rejected": not neg["real_quadratic_is_weil_field"],
        "lab_cycle": False,
        "schoen_citation": True,
        "algebraicity_nonsplit": "open",
        "unrestricted_HC": "open",
        "regression": lefschetz_kunneth_lock(),
    }
