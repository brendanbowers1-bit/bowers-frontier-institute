#!/usr/bin/env python3
"""Iteration 614 stdlib: remaining-Weil MT/KS/Clemens–Schmid.

Mumford–Tate SU(2,2), Hodge tensors ⟨h²⟩⊕W_K, non-split quaternion
B=(-d,det), Picard–Lefschetz N(W_K)≠0. Literature citations do not
cover remaining members. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.clemens_schmid import (  # noqa: E402
    correspondence_barriers as cs_barriers,
    degeneration_of,
    iteration_614_cs_bundle,
    remaining_degeneration_table,
)
from hodge_lab.literature import literature_locks, registry_consistent  # noqa: E402
from hodge_lab.nikulin_genus import iteration_614_genus_bundle  # noqa: E402
from hodge_lab.remaining_mt import (  # noqa: E402
    correspondence_barriers as mt_barriers,
    iteration_614_mt_bundle,
    lefschetz_kunneth_lock,
    remaining_mt_table,
    split_control_quaternion,
)
from hodge_lab.weil_type import disc1_identity  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def mt_and_ks() -> None:
    rows = remaining_mt_table()
    if [r["field"] for r in rows] != ["Q(sqrt(-2))", "Q(i)", "Q(sqrt(-5))"]:
        fail("roster")
    if [r["hermitian_det"] for r in rows] != [5, 3, 2]:
        fail("dets")
    for r in rows:
        if r["mt_derived"] != "SU(2,2)" or r["lefschetz"] != "GU(V, Phi)":
            fail("MT/Lefschetz")
        if r["sato_tate_compact"] != "U(2) x U(2)":
            fail("Sato–Tate")
        if r["hodge_tensor_dim"] != 3 or r["weil_is_lefschetz"] or r["B_split"]:
            fail(r["field"])
        if r["ks_realizes_WK"] or r["lab_cycle"]:
            fail("KS leak")
        if not r["hilbert_product_ok"] or not r["norm_equals_split"]:
            fail("Hilbert/norm")
    ctrl = split_control_quaternion()
    if not ctrl["B_split"] or ctrl["this_is_a_remaining_member"]:
        fail("split control")
    barriers = mt_barriers()
    if not barriers["none_B_split"] or not barriers["none_ks_realizes"]:
        fail("MT barriers")
    if not barriers["all_tensor_dim_3"] or barriers["lab_cycle"]:
        fail("tensor/cycle")
    print("MT/KS: SU(2,2), tensors 1+2=3, remaining B non-split, KS misses W_K")


def clemens_schmid() -> None:
    rows = remaining_degeneration_table()
    if len(rows) != 3:
        fail("CS roster")
    for r in rows:
        if r["W_in_ker_N"] or not r["h2_in_ker_N"] or not r["pol_in_ker_N"]:
            fail(r["field"])
        if not r["N2_zero_on_W"] or not r["abel_jacobi_obstruction"]:
            fail("N / AJ")
        if r["specializes_to_rational_hodge"] or r["can_reach_disc1"]:
            fail("specialization")
        if r["N_W_rank"] != 2:
            fail("N(W) rank")
    # Explicit member: Q(sqrt(-2)) disc 5.
    deg = degeneration_of(2)
    if deg["W_in_ker_N"] or not deg["h2_in_ker_N"] or not deg["abel_jacobi_obstruction"]:
        fail("explicit d=2")
    barriers = cs_barriers()
    if not barriers["N2_zero_on_H1"] or barriers["im_rank"] != 1:
        fail("LMHS")
    if barriers["ker_dim"] != 7 or barriers["index_of_unipotency"] != 2:
        fail("weight filtration")
    if not barriers["none_W_in_ker"] or not barriers["disc_constancy"]:
        fail("CS barriers")
    if not barriers["id_action_ok"]:
        fail("id action")
    print("Clemens–Schmid: N^2=0, h^2 in ker, W_K not in ker, AJ in J^2")


def literature_and_regression() -> None:
    if not registry_consistent():
        fail("literature registry")
    locks = literature_locks()
    if locks["unrestricted_HC"] != "open" or locks["lab_cycle_remaining_weil"] is not False:
        fail("scope")
    if locks["schoen_covers_remaining"] or locks["markman_covers_remaining"]:
        fail("Schoen/Markman")
    if locks["moonen_zarhin_covers_remaining"] or locks["moonen_zarhin_algebraizes"]:
        fail("Moonen–Zarhin overclaim")
    if locks["vg_voisin_covers_remaining"] or locks["vg_voisin_applies_to_remaining_abelian"]:
        fail("van Geemen–Voisin overclaim")
    if locks["markman_survey_covers_remaining"] or locks["markman_survey_kummer_is_remaining"]:
        fail("Markman survey overclaim")
    ident = disc1_identity()
    if not ident["vectors_equal"] or ident["rank"] != 2:
        fail("disc=1")
    table = lefschetz_kunneth_lock()
    if table["S3xS3"] != 103 or table["S3xS3xP1"] != 123 or table["FxF"] != 404:
        fail("locked counts")
    if table["S3xF"] != 202:
        fail("S3 x F")
    path = ROOT / "research" / "certificates" / "iteration_614" / "remaining_mt_ks_cs.json"
    stored = json.loads(path.read_text())
    if stored["lab_cycle"] is not False or stored["unrestricted_HC"] != "open":
        fail("certificate scope")
    if stored["hermitian_dets"] != [5, 3, 2] or stored["none_ks_realizes"] is not True:
        fail("certificate KS")
    if stored["none_W_in_ker_N"] is not True or stored["even_discs"] != [64, 4, 2500]:
        fail("certificate CS/genus")
    barrier = json.loads(
        (ROOT / "research" / "registries" / "barriers.json").read_text()
    )
    ids = [e["id"] for e in barrier["entries"]]
    if "quaternion-ks-nonsplit" not in ids or "clemens-schmid-N-not-ker" not in ids:
        fail("barrier ids")
    if any(e.get("counterexample_to_HC") for e in barrier["entries"]):
        fail("barrier HC")
    preg614 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_614.json").read_text()
    )
    if preg614["id"] != "HC-614-ns-weierstrass" or preg614["status"] != "open":
        fail("preregistration 614 Weierstrass lock")
    if preg614["counterexample_to_HC"] is not False:
        fail("614 counterexample")
    preg615 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_615.json").read_text()
    )
    if preg615["id"] != "HC-615-ns-weierstrass" or preg615["status"] != "open":
        fail("preregistration 615")
    if preg615["cycle_constructed"] is not False:
        fail("615 cycle")
    ledger = ROOT / "research" / "notes" / "theorem_gap_ledger.md"
    if not ledger.is_file():
        fail("theorem-gap ledger missing")
    text = ledger.read_text()
    if "open" not in text.lower() or "Unrestricted" not in text:
        fail("ledger scope")
    mt = iteration_614_mt_bundle()
    cs = iteration_614_cs_bundle()
    genus = iteration_614_genus_bundle()
    if mt["unrestricted_HC"] != "open" or cs["lab_cycle"] or genus["lab_cycle"]:
        fail("bundles")
    if not mt["barriers"]["none_ks_realizes"] or not cs["barriers"]["none_W_in_ker"]:
        fail("bundle barriers")
    if not genus["barriers"]["all_nikulin"]:
        fail("genus Nikulin")
    print("literature: Moonen–Zarhin / van Geemen–Voisin / Markman citations; 103/123/404/202")


def main() -> None:
    mt_and_ks()
    clemens_schmid()
    literature_and_regression()
    print("ALL_614_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
