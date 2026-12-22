#!/usr/bin/env python3
"""Iteration 607 stdlib: SU(2,2) decomposition and geometric obstruction map.

Separates ⟨h²⟩ (Sym² of the polarization) from the 2-dimensional Weil
plane W_K for the split disc=1 member and the non-split cases of
iteration 606. Classifies each case against named theorems as
applicability flags, not as proofs of those papers.

Does not claim algebraicity of W_K off the split E^4 model, and does
not claim the unrestricted rational Hodge conjecture.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.mt_weil import (  # noqa: E402
    ABELIAN_FOURFOLD,
    ALL_CASES,
    classify_all,
    generic_hodge_class_count,
    hodge_numbers_abelian,
    iteration_607_bundle,
    negative_control_candidates_miss_wk,
    negative_control_split_cups_miss_nonsplit,
    qi_rotation_preserves_split,
    regression_locked,
)
from hodge_lab.weil_type import (  # noqa: E402
    disc1_identity,
    hermite_disc_class,
    is_q_norm,
    residue_obstruction,
)


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def hodge_numbers() -> None:
    hn = hodge_numbers_abelian()
    if hn["b4"] != ABELIAN_FOURFOLD["b4"] or hn["b4"] != 70:
        fail(f"b4 {hn['b4']}")
    if hn["h22"] != 36 or hn["h40"] != 1 or hn["h31"] != 16:
        fail(f"hodge numbers {hn}")
    if hn["h40"] + hn["h31"] + hn["h22"] + hn["h31"] + hn["h40"] != hn["b4"]:
        fail("h^{p,4-p} sum")
    print("abelian fourfold Hodge numbers: b4=70, h22=36, h40=1, h31=16")


def disc1_and_generic() -> None:
    data = disc1_identity()
    if not data["vectors_equal"] or data["rank"] != 2:
        fail("disc=1 identity regressed")
    if data["dim_W_plus_h2"] != 3:
        fail("dim ⟨h²⟩ ⊕ W_K")
    gen = generic_hodge_class_count()
    if gen["rational_h22_classes"] != 3 or gen["sym2_NS"] != 1 or gen["weil"] != 2:
        fail(f"generic count {gen}")
    print("generic Hodge classes 1+2=3; disc=1 identity still exact")


def decomposition_and_theorems() -> list[dict]:
    rows = classify_all()
    if len(rows) != 5:
        fail(f"expected 5 cases, got {len(rows)}")
    expected_status = {
        ("Q(i)", 1): "algebraic_on_split_E4",
        ("Q(sqrt(-2))", 5): "open",
        ("Q(sqrt(-3))", 2): "schoen_applies_cycle_not_in_lab",
        ("Q(sqrt(-5))", 2): "open",
        ("Q(i)", 3): "open",
    }
    for row in rows:
        if row["weil_rank"] != 2 or row["sym2_rank"] != 1:
            fail(f"ranks {row}")
        if row["dim_h2_plus_W"] != 3 or row["W_meets_h2"]:
            fail(f"direct sum failed {row['field']} det {row['det']}")
        if row["W_in_pol"]:
            fail(f"W_K fell into Sym^2 polarization {row['field']}")
        if not row["su_preserves_W"] or not row["su_preserves_h2"]:
            fail(f"SU test element failed {row['field']}")
        if row["su_block_norms"] != [1, 1, 1, 1]:
            fail(f"SU norms {row['su_block_norms']}")
        if row["su22_weight_W"] != "trivial_of_SU":
            fail("W_K weight")
        if row["su22_weight_h2"] != "lefschetz_square":
            fail("h^2 weight")
        key = (row["field"], row["det"])
        if expected_status[key] != row["status"]:
            fail(f"status {key} {row['status']}")
        case = next(c for c in ALL_CASES if c["field"] == row["field"] and c["det"] == row["det"])
        herm = hermite_disc_class(case["hermitian"], case["d"])
        if herm["det"] != row["det"]:
            fail("hermitian det")
        search = is_q_norm(abs(row["det"]), row["d"])
        obst = residue_obstruction(row["det"], row["d"])
        if search != row["split"]:
            fail(f"norm class {row['field']} {row['det']}")
        if (obst["prime"] is None) == (not row["split"]):
            fail(f"residue obstruction {row['field']}")
        if row["norm_obstruction_prime"] != obst["prime"]:
            fail("obstruction prime mismatch")
        print(
            f"{row['field']} det {row['det']}: ⟨h²⟩⊕W_K = 1+2, "
            f"SU-invariant, status={row['status']}"
        )
    if not qi_rotation_preserves_split():
        fail("Q(i) rotation diag(i,-i,1,1) failed to preserve the split plane")
    print("Q(i) SU rotation diag(i,-i,1,1) preserves ⟨h²⟩ and W_K")
    return rows


def geometric_map_and_negatives() -> None:
    cups = negative_control_split_cups_miss_nonsplit()
    if not cups["split_qi_hit"]:
        fail("split Hom-cups missed Q(i) disc 1")
    if not cups["all_other_fields_missed"]:
        fail(f"Hom-cups leaked to {cups['other_fields_missed']}")
    if cups["other_fields_missed"] != [
        "Q(sqrt(-2))_det5",
        "Q(sqrt(-3))_det2",
        "Q(sqrt(-5))_det2",
    ]:
        fail(f"missed list {cups['other_fields_missed']}")
    if not cups["qi_disc3_abstract_same_plane"]:
        fail("Q(i) disc 3 should share the abstract Q(i) plane")
    if cups["qi_disc3_hom_divisors_live_on_fourfold"]:
        fail("Hom-divisors must not live on the non-split Q(i) fourfold")
    if not cups["only_split_is_geometric"]:
        fail("geometric hit leaked off split E^4")
    print(
        "negative control: split Hom-cups hit Q(i) disc 1, miss d=2,3,5, "
        "and do not live on Q(i) disc 3"
    )
    cand = negative_control_candidates_miss_wk()
    if not cand["all_candidates_miss_W"]:
        fail(f"a candidate hit W_K: {cand['misses']}")
    if cand["type40_hodge_type"] != [4, 0]:
        fail("type (4,0) control lost its type")
    print(
        "negative control: polarization products, naive even wedge, "
        "and (4,0) eigenwedge all miss W_K"
    )


def certificate(rows: list[dict]) -> None:
    path = ROOT / "research" / "certificates" / "iteration_607" / "mt_decomposition.json"
    stored = json.loads(path.read_text())
    if stored["b4"] != 70 or stored["h22"] != 36:
        fail("certificate Hodge numbers")
    if stored["generic_hodge_classes"]["rational_h22_classes"] != 3:
        fail("certificate generic count")
    if len(stored["cases"]) != 5:
        fail("certificate case count")
    for row, rec in zip(rows, stored["cases"]):
        if rec["field"] != row["field"] or rec["det"] != row["det"]:
            fail(f"certificate case {rec}")
        if rec["weil_rank"] != 2 or rec["sym2_rank"] != 1:
            fail("certificate ranks")
        if rec["dim_h2_plus_W"] != 3:
            fail("certificate direct sum")
        if rec["status"] != row["status"]:
            fail("certificate status")
        if rec["hit_by_split_hom_cups"] != row["hit_by_split_hom_cups"]:
            fail("certificate geometric hit")
    if stored["algebraicity_nonsplit"] != "open":
        fail("must not claim nonsplit algebraicity")
    if stored["unrestricted_HC"] != "open":
        fail("unrestricted HC")
    if stored["negative_controls"]["qi_disc3_hom_divisors_live_on_fourfold"] is not False:
        fail("certificate disc-3 geometry")
    if stored["qi_rotation_preserves_split"] is not True:
        fail("certificate rotation")
    preg = json.loads(
        (ROOT / "research" / "registries" / "preregistration_608.json").read_text()
    )
    if preg["id"] != "HC-608-k3-mt-and-kummer":
        fail("preregistration id")
    if preg["status"] != "open" or preg["counterexample_to_HC"] is not False:
        fail("preregistration")
    neg = json.loads(
        (ROOT / "research" / "registries" / "negative_controls_607.json").read_text()
    )
    if "can_say_no" not in neg["purpose"]:
        fail("607 negative-control purpose")
    if neg["split_hom_cups"]["Q_i_det3_cycles_live_on_that_AV"] is not False:
        fail("registry disc-3")
    if neg["other_candidates"]["naive_even_wedge_in_W"] is not False:
        fail("registry naive wedge")
    print("607 certificate: 5 cases, geometric map, algebraicity open")


def bundle_consistency() -> None:
    bundle = iteration_607_bundle()
    if bundle["unrestricted_HC"] != "open":
        fail("bundle claimed unrestricted HC")
    if not bundle["qi_rotation_preserves_split"]:
        fail("bundle rotation")
    if bundle["b4"] != 70:
        fail("bundle b4")


def regression() -> None:
    table = regression_locked()
    if table["S3xS3"] != 103 or table["S3xS3xP1"] != 123 or table["FxF"] != 404:
        fail("product-formula regression")
    print("product formula still 103 / 123 / 404")


def main() -> None:
    hodge_numbers()
    disc1_and_generic()
    rows = decomposition_and_theorems()
    geometric_map_and_negatives()
    certificate(rows)
    bundle_consistency()
    regression()
    print("ALL_607_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
