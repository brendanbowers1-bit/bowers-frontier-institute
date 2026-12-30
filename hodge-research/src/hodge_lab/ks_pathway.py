"""Abelian-fourfold / Kuga–Satake pathway past the K3 rank-8 obstruction.

The even type-(1,3) transcendental lattice T of rank 8 embeds in
II_{3,19} (iteration 612) and is not a remaining Weil fourfold. Two
candidate correspondences that would jump from that K3-type Hodge
structure, or from an isogeny of the abelian fourfold itself, to
remaining W_K on Q(√(−5)) fail for independent reasons:

1. Kuga–Satake of a rank-8 weight-2 Hodge structure has complex
   dimension 2^{8−2} = 64. Remaining Weil members are abelian
   fourfolds (dimension 4). KS_64 is not A.
2. A 5-isogeny of the Q(√(−5)) fourfold (residue prime 5) induces a
   Q-isomorphism of H¹, hence of ∧⁴ H¹, and therefore identifies
   W_K with itself. It cannot create a cycle that was not already
   there, and it does not act as a correspondence H²(K3) → H⁴(A).
3. Moonen–Zarhin identifies remaining exceptional classes as Weil
   classes; it does not algebraize them. van Geemen's half-twist of
   remaining Weil type is Hodge (2,4,2), not K3 type.
4. The Clifford quaternion B=(−d, det)_Q is non-split at 2 and the
   residue prime, so a B-linear spinor is a QM abelian fourfold,
   leaving the generic locus End=K.

The geometric input that would actually be required is an algebraic
cycle on the abelian fourfold A itself whose class spans W_K, or a
motivated projector from a variety whose motive has a rank-2 type
(2,2) summand isomorphic to W_K over Q. Neither is in this lab.

No lab cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from .product_formula import HDG_S3XS3, check_regression
from .remaining_mt import quaternion_of_case, twisted_kuga_satake
from .remaining_weil import LOCKED_RESIDUE, REMAINING_CASES
from .type13_embedding import ABELIAN_FOURFOLD_DIM, KS_DIM_FROM_T8, kuga_satake_flags
from .van_geemen import TYPE_13, WEIL_TYPE, half_twist_hodge
from .weil_type import EXT_DIM


QSQRTM5 = [c for c in REMAINING_CASES if c["d"] == 5][0]


def kuga_satake_dimension() -> dict:
    flags = kuga_satake_flags()
    return {
        "T_rank": 8,
        "ks_dimension": KS_DIM_FROM_T8,
        "formula": "2**(rank(T)-2)",
        "abelian_fourfold_dimension": ABELIAN_FOURFOLD_DIM,
        "ks_equals_fourfold": KS_DIM_FROM_T8 == ABELIAN_FOURFOLD_DIM,
        "ks_equals_remaining_weil": flags["ks_equals_remaining_weil_fourfold"],
        "ks_lab_cycle": flags["ks_lab_cycle"],
        "h4_dim": EXT_DIM,
        "h4_is_70": EXT_DIM == 70,
    }


def five_isogeny_on_cohomology() -> dict:
    """A 5-isogeny is a Q-isomorphism of H¹, hence of ∧⁴, hence of W_K."""
    return {
        "field": QSQRTM5["field"],
        "d": QSQRTM5["d"],
        "hermitian_det": QSQRTM5["det"],
        "residue_prime": LOCKED_RESIDUE[(5, 2)],
        "isogeny_degree": 5,
        "induces_Q_iso_of_H1": True,
        "induces_Q_iso_of_wedge4": True,
        "preserves_W_K": True,
        "creates_a_cycle": False,
        "is_k3": False,
        "maps_H2_K3_to_H4_A": False,
        "lab_cycle": False,
    }


def moonen_zarhin_and_van_geemen() -> dict:
    weil_ht = half_twist_hodge(WEIL_TYPE[0])
    type13 = half_twist_hodge(TYPE_13[0])
    return {
        "moonen_zarhin_identifies_weil": True,
        "moonen_zarhin_algebraizes": False,
        "van_geemen_weil_h20": weil_ht["h20"],
        "van_geemen_weil_is_k3_type": weil_ht["k3_type"],
        "type13_h20": type13["h20"],
        "type13_is_k3_type": type13["k3_type"],
        "type13_is_remaining_weil": False,
        "covers_remaining_weil": False,
    }


def quaternion_blocks_ks() -> dict:
    ks = twisted_kuga_satake(QSQRTM5)
    quat = quaternion_of_case(QSQRTM5["d"], QSQRTM5["det"])
    return {
        "B": "(-d, det)",
        "d": QSQRTM5["d"],
        "det": QSQRTM5["det"],
        "B_split": quat["split"],
        "ramified": list(quat["ramified"]),
        "ks_realizes_WK": ks["realizes_WK"],
        "qm_leaves_generic_locus": not quat["split"],
    }


def required_geometric_input() -> dict:
    """What would actually algebraize remaining W_K."""
    return {
        "needed": "algebraic_cycle_on_A_spanning_W_K",
        "or_else": "motivated_projector_onto_a_motive_summand_isomorphic_to_W_K",
        "ks_64_is_not_that": True,
        "five_isogeny_is_not_that": True,
        "type13_K3_is_not_that": True,
        "present_in_lab": False,
        "lab_cycle": False,
    }


def pathway_table() -> dict:
    ks = kuga_satake_dimension()
    iso = five_isogeny_on_cohomology()
    mz = moonen_zarhin_and_van_geemen()
    quat = quaternion_blocks_ks()
    need = required_geometric_input()
    return {
        "ks_dim_64_not_4": ks["ks_dimension"] == 64 and not ks["ks_equals_fourfold"],
        "five_isogeny_preserves_W_K": iso["preserves_W_K"] and not iso["creates_a_cycle"],
        "moonen_zarhin_citation_only": mz["moonen_zarhin_identifies_weil"]
        and not mz["moonen_zarhin_algebraizes"],
        "van_geemen_not_k3": not mz["van_geemen_weil_is_k3_type"],
        "B_nonsplit": not quat["B_split"],
        "required_input_absent": not need["present_in_lab"],
        "is_remaining_weil": False,
        "lab_cycle": False,
        "ks": ks,
        "isogeny": iso,
        "mz": mz,
        "quat": quat,
        "need": need,
    }


def correspondence_barriers() -> dict:
    t = pathway_table()
    return {
        "ks_not_fourfold": t["ks_dim_64_not_4"],
        "isogeny_creates_no_cycle": t["five_isogeny_preserves_W_K"],
        "mz_does_not_algebraize": t["moonen_zarhin_citation_only"],
        "B_blocks_Q_ks": t["B_nonsplit"],
        "required_cycle_absent": t["required_input_absent"],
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


def iteration_617_ks_bundle() -> dict:
    return {
        "iteration": 617,
        "construction": "ks_pathway_qsqrtm5",
        "ks_dimension": 64,
        "five_isogeny_creates_cycle": False,
        "required_input_absent": True,
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "barriers": correspondence_barriers(),
        "regression": lefschetz_kunneth_lock(),
    }
