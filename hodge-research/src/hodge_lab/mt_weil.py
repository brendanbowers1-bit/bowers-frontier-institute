"""Mumford–Tate / SU(2,2) decomposition of H^4 for Weil fourfolds.

A general polarized abelian fourfold of Weil type has Mumford–Tate group
with derived group SU(V, Φ) ≅ SU(2,2) over R, where V = H^1 is 4-dimensional
over K and Φ is the K-Hermitian form of signature (2,2).

H^4(A, Q) = ∧^4 H^1 has Q-dimension 70. The SU-invariants of type (2,2)
that are rational Hodge classes for the generic member are

    ⟨h²⟩  ⊕  W_K

of dimensions 1 + 2. The first summand is the image of Sym² NS when
ρ = 1. The second is det_K V, the trivial representation of SU (because
det = 1), 2-dimensional over Q by restriction of scalars.

This module does not claim the unrestricted rational Hodge conjecture.
"""

from __future__ import annotations

from .product_formula import HDG_FXF, HDG_S3XS3, HDG_S3XS3XP1, check_regression
from .weil_type import (
    EXT_DIM,
    INDEX,
    NONSPLIT_CASES,
    QI_NEXT_DISC,
    WEIL_SIGNS,
    Quad,
    dim_from_k_linear_algebra,
    disc1_identity,
    disc1_ns_cup_plane,
    h2_class,
    hermite_disc_class,
    in_q_span,
    integer_rank,
    is_q_norm,
    perm_sign,
    polarization_products,
    residue_obstruction,
    weil_plane,
)


# Betti / Hodge numbers of any abelian fourfold, independent of Weil type.
ABELIAN_FOURFOLD = {
    "g": 4,
    "b1": 8,
    "b4": 70,  # C(8,4)
    "h22": 36,  # C(4,2)^2
    "h40": 1,
    "h31": 16,  # C(4,3)*C(4,1)
}

SPLIT_QI = {"d": 1, "field": "Q(i)", "hermitian": (1, 1, -1, -1), "det": 1}

ALL_CASES = (SPLIT_QI,) + NONSPLIT_CASES + (QI_NEXT_DISC,)


def binom(n: int, k: int) -> int:
    if k < 0 or k > n:
        return 0
    num, den = 1, 1
    for i in range(k):
        num *= n - i
        den *= i + 1
    return num // den


def hodge_numbers_abelian(g: int = 4) -> dict:
    """h^{p,q} = C(g,p) C(g,q). Independent of End."""
    table = {}
    for p in range(g + 1):
        for q in range(g + 1):
            table[(p, q)] = binom(g, p) * binom(g, q)
    b4 = sum(table[(p, 4 - p)] for p in range(5))
    return {"h22": table[(2, 2)], "h40": table[(4, 0)], "h31": table[(3, 1)], "b4": b4}


def mul_on_factor(d: int, factor: int, unit: Quad) -> list[list[int]]:
    """8×8 Q-matrix: K-linear multiplication by `unit` on one elliptic factor."""
    mat = [[0] * 8 for _ in range(8)]
    for i in range(8):
        mat[i][i] = 1
    a, b = 2 * factor, 2 * factor + 1
    # (x α + y β) |-> unit * (x + y √(-d)) in the identification β = √(-d) α.
    # unit = p + q √(-d). Matrix on (α, β): [[p, -d q], [q, p]].
    p, q = unit.a, unit.b
    for i in range(8):
        mat[i][a] = 0
        mat[i][b] = 0
    mat[a][a] = p
    mat[a][b] = -d * q
    mat[b][a] = q
    mat[b][b] = p
    return mat


def compose_q8(*mats: list[list[int]]) -> list[list[int]]:
    acc = [row[:] for row in mats[0]]
    for m in mats[1:]:
        nxt = [[0] * 8 for _ in range(8)]
        for i in range(8):
            for k in range(8):
                if acc[i][k] == 0:
                    continue
                for j in range(8):
                    nxt[i][j] += acc[i][k] * m[k][j]
        acc = nxt
    return acc


def apply_gl8_to_4vector(mat: list[list[int]], vec: list[int]) -> list[int]:
    """g · (e_i ∧ e_j ∧ e_k ∧ e_l) = ge_i ∧ ge_j ∧ ge_k ∧ ge_l."""
    from itertools import combinations, product

    out = [0] * EXT_DIM
    combos = list(combinations(range(8), 4))
    for idx, coeff in enumerate(vec):
        if coeff == 0:
            continue
        i, j, k, l = combos[idx]
        # Each basis vector e_t maps to column t, i.e. sum_r mat[r][t] e_r.
        supports = []
        for t in (i, j, k, l):
            supports.append([(r, mat[r][t]) for r in range(8) if mat[r][t]])
        for choice in product(*supports):
            idxs = [c[0] for c in choice]
            cprod = coeff
            for _, c in choice:
                cprod *= c
            sign, key = perm_sign(idxs)
            if sign is None:
                continue
            out[INDEX[key]] += sign * cprod
    return out


def su_block_norms(mat: list[list[int]], d: int) -> list[int]:
    """Nm of the four diagonal K-units. Each must be 1 for an SU element."""
    norms = []
    for j in range(4):
        a, b = 2 * j, 2 * j + 1
        p, q = mat[a][a], mat[b][a]
        norms.append(p * p + d * q * q)
    return norms


def naive_even_wedge() -> list[int]:
    """Candidate cycle: e0 ∧ e2 ∧ e4 ∧ e6, the even Q-basis 4-vector.

    This is the naive K-rational top form, not det H_σ, and is not W_K.
    """
    vec = [0] * EXT_DIM
    sign, key = perm_sign((0, 2, 4, 6))
    if sign is None:
        raise ValueError("even wedge vanished")
    vec[INDEX[key]] = sign
    return vec


def su_test_element_qi_rotation() -> list[list[int]]:
    """diag(i, -i, 1, 1) ∈ SU(2,2) for K = Q(i): det_K = 1, each Nm = 1."""
    mat = [[0] * 8 for _ in range(8)]
    units = (Quad(0, 1, 1), Quad(0, -1, 1), Quad(1, 0, 1), Quad(1, 0, 1))
    for j, unit in enumerate(units):
        p, q = unit.a, unit.b
        a, b = 2 * j, 2 * j + 1
        mat[a][a] = p
        mat[a][b] = -1 * q
        mat[b][a] = q
        mat[b][b] = p
    return mat


def su_test_element(d: int) -> list[list[int]]:
    """diag(-1,-1,1,1) ∈ SU(V, Φ) for any diagonal Φ: det_K = 1, each Nm = 1."""
    mat = [[0] * 8 for _ in range(8)]
    units = (Quad(-1, 0, d), Quad(-1, 0, d), Quad(1, 0, d), Quad(1, 0, d))
    for j, unit in enumerate(units):
        p, q = unit.a, unit.b
        a, b = 2 * j, 2 * j + 1
        mat[a][a] = p
        mat[a][b] = -d * q
        mat[b][a] = q
        mat[b][b] = p
    return mat


def plane_invariant_under(mat: list[list[int]], re: list[int], im: list[int]) -> bool:
    gre = apply_gl8_to_4vector(mat, re)
    gim = apply_gl8_to_4vector(mat, im)
    return in_q_span(gre, [re, im]) and in_q_span(gim, [re, im])


def decomposition(d: int) -> dict:
    """Separate ⟨h²⟩ (Sym² of the polarization) from W_K."""
    plane = weil_plane(d, WEIL_SIGNS)
    h2 = h2_class()
    pol = polarization_products()
    w_rank = plane["rank"]
    h2_rank = integer_rank([h2])
    together = integer_rank([plane["re"], plane["im"], h2])
    w_in_h2 = in_q_span(plane["re"], [h2]) and in_q_span(plane["im"], [h2])
    h2_in_w = in_q_span(h2, [plane["re"], plane["im"]])
    w_in_pol = in_q_span(plane["re"], pol) and in_q_span(plane["im"], pol)
    pol_rank = integer_rank(pol)
    return {
        "d": d,
        "b4": ABELIAN_FOURFOLD["b4"],
        "h22": ABELIAN_FOURFOLD["h22"],
        "weil_rank": w_rank,
        "sym2_polarization_rank": h2_rank,
        "dim_h2_plus_W": together,
        "W_meets_h2": w_in_h2 or h2_in_w,
        "W_in_polarization_products": w_in_pol,
        "polarization_product_rank": pol_rank,
        "k_algebra_dim": dim_from_k_linear_algebra(),
        "hodge_type": plane["hodge_type"],
        "su22_weight_W": "trivial_of_SU",
        "su22_weight_h2": "lefschetz_square",
        "re": plane["re"],
        "im": plane["im"],
        "h2": h2,
    }


def theorem_flags(field: str, d: int, det: int) -> dict:
    """Honest applicability of named theorems. Not a proof of those papers."""
    split = is_q_norm(abs(det), d)
    schoen_qi_disc1 = field == "Q(i)" and abs(det) == 1
    schoen_qsqrt3 = field == "Q(sqrt(-3))"
    markman_disc1 = abs(det) == 1
    moonen_zarhin = True  # exceptional Hodge classes on A_4 are Weil classes
    lab_cycle = schoen_qi_disc1  # only the split E^4 cup is in CI
    if lab_cycle:
        status = "algebraic_on_split_E4"
    elif schoen_qsqrt3:
        status = "schoen_applies_cycle_not_in_lab"
    elif markman_disc1:
        status = "markman_disc1_applies_cycle_not_in_lab"
    else:
        status = "open"
    return {
        "field": field,
        "d": d,
        "det": det,
        "split": split,
        "schoen_Q_i_disc1": schoen_qi_disc1,
        "schoen_Q_sqrt_minus_3": schoen_qsqrt3,
        "markman_disc1": markman_disc1,
        "moonen_zarhin_exceptional": moonen_zarhin,
        "lab_cycle": lab_cycle,
        "status": status,
    }


def geometric_realization(case: dict) -> dict:
    flags = theorem_flags(case["field"], case["d"], case["det"])
    plane = weil_plane(case["d"], WEIL_SIGNS)
    cup_re, cup_im = disc1_ns_cup_plane()
    same_plane = in_q_span(plane["re"], [cup_re, cup_im]) and in_q_span(
        plane["im"], [cup_re, cup_im]
    )
    lives_on_this_av = case["field"] == "Q(i)" and abs(case["det"]) == 1
    return {
        **flags,
        "same_4vectors_as_split_qi": same_plane,
        "split_hom_divisors_on_this_AV": lives_on_this_av,
        "hit_by_split_hom_cups": same_plane and lives_on_this_av,
        "hermite": hermite_disc_class(case["hermitian"], case["d"]),
        "norm_obstruction": residue_obstruction(case["det"], case["d"]),
    }


def classify_all() -> list[dict]:
    rows = []
    for case in ALL_CASES:
        decomp = decomposition(case["d"])
        geom = geometric_realization(case)
        su = su_test_element(case["d"])
        norms = su_block_norms(su, case["d"])
        su_ok = plane_invariant_under(su, decomp["re"], decomp["im"])
        h2_ok = in_q_span(apply_gl8_to_4vector(su, decomp["h2"]), [decomp["h2"]])
        rows.append(
            {
                "field": case["field"],
                "d": case["d"],
                "det": case["det"],
                "weil_rank": decomp["weil_rank"],
                "sym2_rank": decomp["sym2_polarization_rank"],
                "dim_h2_plus_W": decomp["dim_h2_plus_W"],
                "W_meets_h2": decomp["W_meets_h2"],
                "W_in_pol": decomp["W_in_polarization_products"],
                "su_preserves_W": su_ok,
                "su_preserves_h2": h2_ok,
                "su_block_norms": norms,
                "su22_weight_W": decomp["su22_weight_W"],
                "su22_weight_h2": decomp["su22_weight_h2"],
                "status": geom["status"],
                "lab_cycle": geom["lab_cycle"],
                "same_4vectors_as_split_qi": geom["same_4vectors_as_split_qi"],
                "split_hom_divisors_on_this_AV": geom["split_hom_divisors_on_this_AV"],
                "hit_by_split_hom_cups": geom["hit_by_split_hom_cups"],
                "schoen_Q_i_disc1": geom["schoen_Q_i_disc1"],
                "schoen_Q_sqrt_minus_3": geom["schoen_Q_sqrt_minus_3"],
                "markman_disc1": geom["markman_disc1"],
                "moonen_zarhin_exceptional": geom["moonen_zarhin_exceptional"],
                "split": geom["split"],
                "norm_obstruction_prime": geom["norm_obstruction"]["prime"],
            }
        )
    return rows


def negative_control_split_cups_miss_nonsplit() -> dict:
    """Candidate correspondence: the locked disc=1 Hom-cups.

    They equal the abstract W_K 4-vectors of the Q(i)-action, and miss
    W_K for d=2,3,5. Those Hom-divisors live only on split E^4 (disc 1),
    so Q(i) disc 3 is the same abstract plane but not a cycle on that AV.
    """
    cup_re, cup_im = disc1_ns_cup_plane()
    abstract = {}
    geometric = {}
    for case in ALL_CASES:
        key = case["field"] + f"_det{case['det']}"
        plane = weil_plane(case["d"], WEIL_SIGNS)
        same = in_q_span(plane["re"], [cup_re, cup_im]) and in_q_span(
            plane["im"], [cup_re, cup_im]
        )
        abstract[key] = same
        geometric[key] = same and case["field"] == "Q(i)" and abs(case["det"]) == 1
    other_fields = [k for k in abstract if not k.startswith("Q(i)")]
    missed = [k for k in other_fields if not abstract[k]]
    return {
        "hits": abstract,
        "geometric_hit": geometric,
        "split_qi_hit": abstract["Q(i)_det1"] and geometric["Q(i)_det1"],
        "other_fields_missed": missed,
        "all_other_fields_missed": len(missed) == len(other_fields) and len(other_fields) == 3,
        "qi_disc3_abstract_same_plane": abstract["Q(i)_det3"],
        "qi_disc3_hom_divisors_live_on_fourfold": geometric["Q(i)_det3"],
        "only_split_is_geometric": geometric["Q(i)_det1"]
        and not any(geometric[k] for k in geometric if k != "Q(i)_det1"),
    }


def negative_control_candidates_miss_wk() -> dict:
    """Three candidate 4-vectors that fail to hit W_K on every tested case.

    1. Polarization products ω_j ∪ ω_k (divisor-generated Sym²).
    2. Naive even-basis wedge e0 ∧ e2 ∧ e4 ∧ e6.
    3. The (4,0) eigenwedge (wrong CM type / failed half-twist).
    """
    naive = naive_even_wedge()
    four_zero = weil_plane(1, (1, 1, 1, 1))
    pol = polarization_products()
    misses = {}
    for case in ALL_CASES:
        plane = weil_plane(case["d"], WEIL_SIGNS)
        gens = [plane["re"], plane["im"]]
        key = case["field"] + f"_det{case['det']}"
        misses[key] = {
            "pol_hits_W": in_q_span(plane["re"], pol) and in_q_span(plane["im"], pol),
            "naive_even_in_W": in_q_span(naive, gens),
            "type40_in_W": in_q_span(four_zero["re"], gens)
            and in_q_span(four_zero["im"], gens),
        }
    all_miss = all(
        (not v["pol_hits_W"]) and (not v["naive_even_in_W"]) and (not v["type40_in_W"])
        for v in misses.values()
    )
    return {
        "misses": misses,
        "all_candidates_miss_W": all_miss,
        "type40_hodge_type": list(four_zero["hodge_type"]),
    }


def generic_hodge_class_count() -> dict:
    """Moonen–Zarhin count for a general Weil fourfold: 1 + 2 = 3."""
    return {
        "rho_generic": 1,
        "sym2_NS": 1,
        "weil": 2,
        "rational_h22_classes": 3,
        "formula": "dim Hdg^{2,2} = dim Sym^2 NS + dim W_K = 1 + 2",
    }


def regression_locked() -> dict:
    table = check_regression()
    if table["S3xS3"] != HDG_S3XS3 or table["S3xS3xP1"] != HDG_S3XS3XP1:
        raise ValueError("product formula regression")
    if table["FxF"] != HDG_FXF:
        raise ValueError("Fermat product regression")
    return table


def qi_rotation_preserves_split() -> bool:
    """A second SU(2,2) test element, not just ±1, on the split Q(i) plane."""
    decomp = decomposition(1)
    rot = su_test_element_qi_rotation()
    if su_block_norms(rot, 1) != [1, 1, 1, 1]:
        return False
    return plane_invariant_under(rot, decomp["re"], decomp["im"]) and in_q_span(
        apply_gl8_to_4vector(rot, decomp["h2"]), [decomp["h2"]]
    )


def iteration_607_bundle() -> dict:
    """Exact snapshot for the iteration-607 certificate. Algebraicity open
    off the split member; unrestricted Hodge is not claimed.
    """
    rows = classify_all()
    return {
        "iteration": 607,
        "b4": ABELIAN_FOURFOLD["b4"],
        "h22": ABELIAN_FOURFOLD["h22"],
        "generic_hodge_classes": generic_hodge_class_count(),
        "cases": rows,
        "negative_split_cups": negative_control_split_cups_miss_nonsplit(),
        "negative_candidates": negative_control_candidates_miss_wk(),
        "qi_rotation_preserves_split": qi_rotation_preserves_split(),
        "disc1_identity": {
            "vectors_equal": disc1_identity()["vectors_equal"],
            "dim_W_plus_h2": disc1_identity()["dim_W_plus_h2"],
        },
        "algebraicity_nonsplit": "open",
        "general_weil_fourfold": "open",
        "unrestricted_HC": "open",
    }
