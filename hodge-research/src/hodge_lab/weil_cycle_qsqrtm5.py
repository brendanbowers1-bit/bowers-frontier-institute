"""Intrinsic abelian-fourfold cycle attack for remaining Q(√−5) W_K.

Iteration 617 proved that Kuga–Satake of the rank-8 type-(1,3) lattice
has dimension 64 ≠ 4 and that a 5-isogeny of the Q(√−5) fourfold is a
Q-isomorphism of H¹ and of ∧⁴ H¹, so preserves W_K rather than
creating it. The geometric input that would algebraize remaining W_K
is still an algebraic cycle on the abelian fourfold A itself.

This module tests the intrinsic constructions that could produce that
cycle without leaving the abelian fourfold / SU(2,2) family:

1. Schoen-style fibre product of rational elliptic surfaces. The fibre
   product is a Calabi–Yau threefold, not an abelian fourfold. Schoen's
   correspondence is a citation for K=Q(√−3) and does not cover
   Q(√−5) disc 2.
2. Prym–Weil: a Prym of a curve cover is an abelian variety of
   dimension g−g'. No Prym in this lab has Weil type Q(√−5) at
   Hermitian disc 2.
3. Hom-divisor cups on E^4 miss W_K for d=5 (locked since 609).
4. Hermitian disc is constant in polarised families, so disc 2 cannot
   specialise to the split disc-1 Hom-cup member while keeping K.
5. Special CM fibres and 1-dimensional Baily–Borel strata, where the
   Mumford–Tate group drops, produce extra Hodge tensors on the special
   fibre. Those extra classes are not a cycle spanning generic W_K:
   the projection of remaining W_K into the Hom-cup span is zero, and
   N(W_K) has rank 2 on every 1-dimensional cusp, so W_K is not in
   ker N.

Required input remains a cycle on A. cycle_constructed is false.
Remaining W_K is not a lab cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from .ks_pathway import (
    five_isogeny_on_cohomology,
    kuga_satake_dimension,
    required_geometric_input,
)
from .product_formula import HDG_S3XS3, check_regression
from .remaining_mt import MT_DERIVED, hodge_tensor_ring, quaternion_of_case
from .remaining_weil import LOCKED_RESIDUE, REMAINING_CASES
from .schoen_qsqrt3 import hom_cups_hit_wk, qi_cups_hit_wk
from .su22_boundary import LOCKED_GRADED, h4_graded, wk_against_N_r
from .van_geemen import TYPE_13, WEIL_TYPE, half_twist_hodge
from .weil_type import is_q_norm, weil_plane


QSQRTM5 = [c for c in REMAINING_CASES if c["d"] == 5][0]


def schoen_fibre_product() -> dict:
    """Schoen fibre product is a CY3; the citation is Q(√−3), not Q(√−5)."""
    return {
        "construction": "fibre_product_of_rational_elliptic_surfaces",
        "variety_type": "Calabi-Yau threefold",
        "is_abelian_fourfold": False,
        "is_remaining_weil_fourfold": False,
        "schoen_field": "Q(sqrt(-3))",
        "target_field": QSQRTM5["field"],
        "target_disc": QSQRTM5["det"],
        "covers_Q_sqrt_minus_5_disc_2": False,
        "lab_cycle": False,
        "citation_only": True,
    }


def prym_weil() -> dict:
    """Prym of a curve cover is weight 1; remaining discs are not produced."""
    return {
        "prym_weight": 1,
        "abelian_dimension_formula": "g - g_prime",
        "weil_type_h22_rank2": True,
        "produces_Q_sqrt_minus_5_disc_2": False,
        "produces_Q_sqrt_minus_2_disc_5": False,
        "produces_Q_i_disc_3": False,
        "covers_remaining_weil": False,
        "lab_cycle": False,
        "citation_only": True,
    }


def hom_cup_projection() -> dict:
    """Symbolic projection of remaining W_K onto the Hom-cup span."""
    hit_d5 = hom_cups_hit_wk(5)
    hit_d1 = hom_cups_hit_wk(1)
    qi_hit = qi_cups_hit_wk(5)
    plane = weil_plane(5)
    return {
        "field": QSQRTM5["field"],
        "d": 5,
        "hermitian_det": QSQRTM5["det"],
        "wk_rank": 2,
        "hom_cups_hit_d5": hit_d5,
        "hom_cups_hit_d1_control": hit_d1,
        "qi_cups_hit_d5": qi_hit,
        "projection_to_hom_cups_is_zero": (not hit_d5) and (not qi_hit),
        "disc1_control_hits": hit_d1,
        "plane_re_len": len(plane["re"]),
        "lab_cycle": False,
    }


def disc_constancy_and_mt() -> dict:
    tensors = hodge_tensor_ring(5)
    quat = quaternion_of_case(5, 2)
    split = is_q_norm(2, 5)
    return {
        "hermitian_disc": QSQRTM5["det"],
        "residue_prime": LOCKED_RESIDUE[(5, 2)],
        "disc_is_norm": split,
        "cannot_specialise_to_disc_1": QSQRTM5["det"] != 1,
        "mt_der_generic": MT_DERIVED,
        "mt_generic_locks": tensors["mt_derived"] == MT_DERIVED,
        "hodge_tensor_dim": tensors["hodge_tensor_dim_weight4"],
        "B_split": quat["split"],
        "hodge_tensors_generic": "<h^2> ⊕ W_K",
        "lab_cycle": False,
    }


def cm_fibre_and_boundary_projection() -> dict:
    """MT-drop extra classes live on the special fibre; generic W_K is not in ker N."""
    rows = [row for row in wk_against_N_r() if row["d"] == 5]
    one_dim = [row for row in rows if row["r"] == 1]
    weil_ht = half_twist_hodge(WEIL_TYPE[0])
    type13 = half_twist_hodge(TYPE_13[0])
    graded = h4_graded(1)
    return {
        "one_dim_cusps": len(one_dim),
        "N_W_rank_one_dim": one_dim[0]["N_W_rank"] if one_dim else None,
        "in_ker_N_one_dim": one_dim[0]["in_ker_N"] if one_dim else None,
        "admissible_NF": one_dim[0]["admissible_NF"] if one_dim else None,
        "graded_r1": (graded["Gr2"], graded["Gr4"], graded["Gr6"]),
        "graded_r1_locked": (graded["Gr2"], graded["Gr4"], graded["Gr6"])
        == LOCKED_GRADED[1],
        "extra_CM_classes_are_generic_W_K": False,
        "mt_drop_produces_generic_cycle": False,
        "van_geemen_weil_h20": weil_ht["h20"],
        "van_geemen_is_k3": weil_ht["k3_type"],
        "type13_is_weil": type13["h20"] == 2,
        "ks_dim": kuga_satake_dimension()["ks_dimension"],
        "five_isogeny_creates_cycle": five_isogeny_on_cohomology()["creates_a_cycle"],
        "lab_cycle": False,
    }


def cycle_attack_table() -> dict:
    sch = schoen_fibre_product()
    prym = prym_weil()
    cups = hom_cup_projection()
    disc = disc_constancy_and_mt()
    cm = cm_fibre_and_boundary_projection()
    need = required_geometric_input()
    return {
        "schoen_is_cy3_not_a4": not sch["is_abelian_fourfold"],
        "schoen_misses_qsqrtm5": not sch["covers_Q_sqrt_minus_5_disc_2"],
        "prym_misses_remaining": not prym["covers_remaining_weil"],
        "hom_cups_projection_zero": cups["projection_to_hom_cups_is_zero"],
        "disc_cannot_jump_to_1": disc["cannot_specialise_to_disc_1"],
        "wk_not_in_ker_N": cm["in_ker_N_one_dim"] is False,
        "mt_drop_not_generic_cycle": not cm["mt_drop_produces_generic_cycle"],
        "ks_still_64": cm["ks_dim"] == 64,
        "five_isogeny_still_preserves": not cm["five_isogeny_creates_cycle"],
        "required_input_absent": not need["present_in_lab"],
        "cycle_constructed": False,
        "is_remaining_weil": False,
        "lab_cycle": False,
        "schoen": sch,
        "prym": prym,
        "cups": cups,
        "disc": disc,
        "cm": cm,
        "need": need,
    }


def correspondence_barriers() -> dict:
    t = cycle_attack_table()
    return {
        "schoen_not_fourfold": t["schoen_is_cy3_not_a4"],
        "prym_misses": t["prym_misses_remaining"],
        "hom_cups_zero": t["hom_cups_projection_zero"],
        "disc_constancy": t["disc_cannot_jump_to_1"],
        "boundary_not_ker": t["wk_not_in_ker_N"],
        "required_cycle_absent": t["required_input_absent"],
        "cycle_constructed": False,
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


def iteration_618_wk_bundle() -> dict:
    t = cycle_attack_table()
    return {
        "iteration": 618,
        "construction": "weil_cycle_qsqrtm5",
        "cycle_constructed": False,
        "schoen_covers_remaining": False,
        "prym_covers_remaining": False,
        "required_input_absent": t["required_input_absent"],
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "barriers": correspondence_barriers(),
        "regression": lefschetz_kunneth_lock(),
    }
