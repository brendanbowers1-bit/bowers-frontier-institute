#!/usr/bin/env python3
"""Iteration 615 stdlib: Weierstrass/Kodaira, Griffiths J², Brauer/Mukai.

Disc-4 Weierstrass y²=x³+t⁶x+t⁵ is II*+I0*+8I1. Disc 2500 has no MW=0
ADE frame. Remaining W_K has topological monodromy N(W) rank 2; AJ in
J² is not engaged. B splits over K, not over Q; twisted FM misses W_K.
Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.brauer_mukai import (  # noqa: E402
    correspondence_barriers as brauer_barriers,
    iteration_615_brauer_bundle,
    remaining_brauer_table,
)
from hodge_lab.griffiths_aj import (  # noqa: E402
    correspondence_barriers as aj_barriers,
    griffiths_j2_smooth,
    iteration_615_aj_bundle,
    n_ranks,
    remaining_aj_table,
)
from hodge_lab.literature import literature_locks, registry_consistent  # noqa: E402
from hodge_lab.weierstrass import (  # noqa: E402
    correspondence_barriers as w_barriers,
    disc4_model,
    frame_table,
    iteration_615_weierstrass_bundle,
    lefschetz_kunneth_lock,
    remaining_weierstrass_table,
)
from hodge_lab.weil_type import disc1_identity  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def weierstrass() -> None:
    m = disc4_model()
    if m["fibre_0"]["type"] != "II*" or m["fibre_inf"]["type"] != "I0*":
        fail("Kodaira")
    if not m["euler_24"] or not m["matches_disc4"] or m["i1_count"] != 8:
        fail("disc4 model")
    if not m["k3_degree_bounds"] or m["lab_cycle"]:
        fail("bounds/cycle")
    frames = frame_table()
    if not frames["disc4_has_E8_D4"] or not frames["disc64_has_D4_3"]:
        fail("ADE frames 4/64")
    if not frames["disc2500_mw0_impossible"] or frames["disc2500_frames"]:
        fail("disc 2500 should have no MW=0 frame")
    rows = remaining_weierstrass_table()
    if [r["even_ns_disc"] for r in rows] != [64, 4, 2500]:
        fail("NS discs")
    if rows[1]["equation"] != "y^2 = x^3 + t^6 x + t^5":
        fail("Q(i) equation")
    if rows[2]["mw0_frame_exists"] or rows[2]["status"] != "mw0_jacobian_impossible":
        fail("disc 2500 obstruction")
    if any(r["produces_weil_22_cycle"] or r["lab_cycle"] for r in rows):
        fail("Weil leak")
    b = w_barriers()
    if not b["disc4_matches"] or not b["disc2500_mw0_impossible"] or b["lab_cycle"]:
        fail("Weierstrass barriers")
    print("Weierstrass: II*+I0*+8I1 disc 4; D4^3 frame disc 64; MW=0 impossible for 2500")


def griffiths() -> None:
    j2 = griffiths_j2_smooth()
    if j2["j2_complex_dim"] != 28 or j2["h3"] != 56:
        fail("J^2")
    ranks = n_ranks()
    if ranks["h1_im"] != 1 or ranks["h4_dim"] != 70 or ranks["h4_im"] <= 0:
        fail("N ranks")
    if not ranks["im_subset_ker_h4"]:
        fail("N^2=0 rank-nullity")
    rows = remaining_aj_table()
    if [r["field"] for r in rows] != ["Q(sqrt(-2))", "Q(i)", "Q(sqrt(-5))"]:
        fail("AJ roster")
    for r in rows:
        if r["N_W_rank"] != 2 or not r["topological_monodromy"]:
            fail(r["field"])
        if r["transcendental_AJ_engaged"] or not r["interior_infinitesimal_zero"]:
            fail("AJ engagement")
    b = aj_barriers()
    if not b["all_topological"] or not b["none_AJ_engaged"] or not b["j2_dim_28"]:
        fail("AJ barriers")
    print("Griffiths: J^2 dim 28; N(W_K) rank 2 topological; AJ not engaged")


def brauer() -> None:
    rows = remaining_brauer_table()
    if [r["hermitian_det"] for r in rows] != [5, 3, 2]:
        fail("Brauer dets")
    for r in rows:
        if r["order_in_BrQ"] != 2 or r["B_split_over_Q"]:
            fail("order")
        if not r["splits_over_K"] or not r["splits_over_Qsqrt_det"]:
            fail("quadratic splitting")
        if r["cover_produces_WK_cycle"] or r["twisted_FM_realizes_WK"]:
            fail("FM leak")
        if r["isogeny_splits_disc_class"] or r["lab_cycle"]:
            fail("isogeny/cycle")
    b = brauer_barriers()
    if not b["all_split_over_K"] or not b["none_twisted_FM"] or not b["v2_2_not_remaining"]:
        fail("Brauer barriers")
    print("Brauer: B order 2, splits over K and Q(√det), twisted FM misses W_K")


def literature_and_regression() -> None:
    if not registry_consistent():
        fail("literature registry")
    locks = literature_locks()
    if locks["unrestricted_HC"] != "open" or locks["lab_cycle_remaining_weil"] is not False:
        fail("scope")
    if locks["voisin_nf_covers_remaining"] or locks["huybrechts_covers_remaining"]:
        fail("Voisin/Huybrechts overclaim")
    if locks["ogrady_covers_remaining"] or locks["schoen_covers_remaining"]:
        fail("O'Grady/Schoen overclaim")
    ident = disc1_identity()
    if not ident["vectors_equal"] or ident["rank"] != 2:
        fail("disc=1")
    table = lefschetz_kunneth_lock()
    if table["S3xS3"] != 103 or table["S3xS3xP1"] != 123 or table["FxF"] != 404:
        fail("locked counts")
    if table["S3xF"] != 202:
        fail("S3 x F")
    path = ROOT / "research" / "certificates" / "iteration_615" / "weierstrass_aj_brauer.json"
    stored = json.loads(path.read_text())
    if stored["lab_cycle"] is not False or stored["unrestricted_HC"] != "open":
        fail("certificate scope")
    if stored["disc4_equation"] != "y^2 = x^3 + t^6 x + t^5":
        fail("certificate equation")
    if stored["disc2500_mw0_impossible"] is not True or stored["none_AJ_engaged"] is not True:
        fail("certificate 2500/AJ")
    barrier = json.loads(
        (ROOT / "research" / "registries" / "barriers.json").read_text()
    )
    ids = [e["id"] for e in barrier["entries"]]
    if "disc2500-mw0-no-ade" not in ids or "brauer-cover-not-cycle" not in ids:
        fail("barrier ids")
    if any(e.get("counterexample_to_HC") for e in barrier["entries"]):
        fail("barrier HC")
    preg615 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_615.json").read_text()
    )
    if preg615["id"] != "HC-615-ns-weierstrass" or preg615["status"] != "open":
        fail("preregistration 615 lock")
    if preg615["cycle_constructed"] is not False:
        fail("615 cycle")
    preg616 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_616.json").read_text()
    )
    if preg616["id"] != "HC-616-disc4-mw-sections" or preg616["status"] != "open":
        fail("preregistration 616")
    ledger = ROOT / "research" / "notes" / "theorem_gap_ledger.md"
    if not ledger.is_file() or "2500" not in ledger.read_text():
        fail("ledger")
    w = iteration_615_weierstrass_bundle()
    aj = iteration_615_aj_bundle()
    br = iteration_615_brauer_bundle()
    if w["unrestricted_HC"] != "open" or aj["lab_cycle"] or br["lab_cycle"]:
        fail("bundles")
    print("literature: Voisin NF / Huybrechts–Stellari / O'Grady citations; 103/123/404/202")


def main() -> None:
    weierstrass()
    griffiths()
    brauer()
    literature_and_regression()
    print("ALL_615_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
