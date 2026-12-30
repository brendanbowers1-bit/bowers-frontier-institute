#!/usr/bin/env python3
"""Iteration 617 stdlib: D4³ Lefschetz, disc-2500 r=1, KS pathway, SU(2,2) BB.

Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.disc2500_r1 import (  # noqa: E402
    correspondence_barriers as d2500_barriers,
    e8_a3_model,
    height_obstruction,
    iteration_617_disc2500_bundle,
    r1_status,
)
from hodge_lab.ks_pathway import (  # noqa: E402
    correspondence_barriers as ks_barriers,
    iteration_617_ks_bundle,
    pathway_table,
)
from hodge_lab.literature import literature_locks, registry_consistent  # noqa: E402
from hodge_lab.mw_disc64 import (  # noqa: E402
    LOCKED_COUNTS,
    correspondence_barriers as mw_barriers,
    iteration_617_mw_bundle,
    p13_traces,
    p7_traces,
    shioda_tate_mw,
    two_torsion_obstruction,
)
from hodge_lab.su22_boundary import (  # noqa: E402
    correspondence_barriers as bb_barriers,
    global_boundary_barriers,
    iteration_617_boundary_bundle,
)
from hodge_lab.weil_type import disc1_identity  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def disc64_mw() -> None:
    tors = two_torsion_obstruction()
    if not tors["no_2_torsion_over_C_t"] or not tors["mw_torsion_free"]:
        fail("2-torsion")
    p13 = p13_traces()
    p7 = p7_traces()
    if p13["pmod4"] != 1 or p7["pmod4"] != 3:
        fail("mod 4")
    if p13["sits_at_14q"] or p7["sits_at_14q"]:
        fail("traces sit at 14q (would overclaim MW=0)")
    if not p13["matches_locked"] or not p7["matches_locked"]:
        fail("locked traces")
    if LOCKED_COUNTS[(13, 1)]["N"] != 322 or LOCKED_COUNTS[(7, 1)]["N"] != 110:
        fail("N lock")
    st = shioda_tate_mw()
    if st["mw_rank_proved_zero"] or st["lab_cycle"] or st["is_remaining_weil"]:
        fail("MW overclaim")
    if st["rho_F13_interval"] != (12, 16):
        fail("Picard interval")
    if not st["poly_sections_empty"]:
        fail("poly sections")
    b = mw_barriers()
    if not b["mw_not_proved_zero"] or not b["two_primes_one_each_mod4"] or b["lab_cycle"]:
        fail("MW barriers")
    print("D4^3: p=13 N=322; p=7 N=110; traces not 14q; MW not proved 0")


def disc2500() -> None:
    m = e8_a3_model()
    if not m["is_II_star"] or not m["is_I4"] or not m["euler_24"]:
        fail("Kodaira")
    if not m["matches_E8_A3"] or m["ade_det"] != 4 or not m["leading"]["cancels"]:
        fail("E8+A3")
    if m["trivial_rank"] != 13 or m["section_constructed"] or m["lab_cycle"]:
        fail("section/rank")
    h = height_obstruction()
    if not h["n_min_311"] or h["section_constructed"]:
        fail("height")
    st = r1_status()
    if not st["height_625_forces_n_ge_311"] or st["section_constructed"]:
        fail("r1 status")
    b = d2500_barriers()
    if not b["jacobian_exists"] or not b["height_obstruction"] or b["lab_cycle"]:
        fail("2500 barriers")
    print("disc 2500: II*+I4+10I1 Euler 24; height 625 forces O.P>=311; no section")


def ks() -> None:
    t = pathway_table()
    if not t["ks_dim_64_not_4"] or not t["five_isogeny_preserves_W_K"]:
        fail("KS/isogeny")
    if not t["moonen_zarhin_citation_only"] or not t["B_nonsplit"]:
        fail("MZ/B")
    if t["lab_cycle"] or not t["required_input_absent"]:
        fail("KS cycle")
    b = ks_barriers()
    if not b["ks_not_fourfold"] or b["produces_weil_22_cycle"]:
        fail("KS barriers")
    print("KS: dim 64 != 4; 5-isogeny preserves W_K; required cycle on A absent")


def su22() -> None:
    b = global_boundary_barriers()
    if not b["graded_match_locked"] or not b["r1_matches_616"]:
        fail("graded")
    if not b["none_admissible"] or not b["all_singularity_rank_2"]:
        fail("KP")
    if not b["one_dim_cusps_obstructed"] or not b["zero_dim_cusps_obstructed"]:
        fail("0-dim/1-dim")
    if not b["interior_algebraicity_still_open"] or b["lab_cycle"]:
        fail("scope")
    if b["n_rows"] != 12:
        fail("n_rows")
    bb = bb_barriers()
    if not bb["none_admissible"] or bb["lab_cycle"]:
        fail("BB barriers")
    print("SU(2,2): r=1..4 all N(W_K) rank 2; NF not admissible on any scanned cusp")


def literature_and_regression() -> None:
    if not registry_consistent():
        fail("literature registry")
    locks = literature_locks()
    if locks["unrestricted_HC"] != "open" or locks["lab_cycle_remaining_weil"] is not False:
        fail("scope")
    ident = disc1_identity()
    if not ident["vectors_equal"] or ident["rank"] != 2:
        fail("disc=1")
    mw = iteration_617_mw_bundle()
    d25 = iteration_617_disc2500_bundle()
    ks_b = iteration_617_ks_bundle()
    bb = iteration_617_boundary_bundle()
    for bundle in (mw, d25, ks_b, bb):
        if bundle["unrestricted_HC"] != "open" or bundle["lab_cycle"]:
            fail("bundle scope")
        if bundle["regression"]["S3xS3"] != 103 or bundle["regression"]["S3xF"] != 202:
            fail("locked counts")
        if bundle["regression"]["S3xS3xP1"] != 123 or bundle["regression"]["FxF"] != 404:
            fail("123/404")
    path = ROOT / "research" / "certificates" / "iteration_617" / "mw_r1_ks_bb.json"
    stored = json.loads(path.read_text())
    if stored["mw_rank_proved_zero"] is not False:
        fail("certificate MW")
    if stored["p13_N"] != 322 or stored["p7_N"] != 110:
        fail("certificate traces")
    if stored["jacobian_E8_A3"] is not True or stored["section_constructed"] is not False:
        fail("certificate 2500")
    if stored["height_n_min"] != 311:
        fail("certificate height")
    if stored["ks_dimension"] != 64 or stored["five_isogeny_creates_cycle"] is not False:
        fail("certificate KS")
    if stored["none_admissible"] is not True or stored["singularity_locus_global"] is not True:
        fail("certificate BB")
    if stored["lab_cycle"] is not False or stored["unrestricted_HC"] != "open":
        fail("certificate scope")
    barrier = json.loads((ROOT / "research" / "registries" / "barriers.json").read_text())
    ids = [e["id"] for e in barrier["entries"]]
    for needed in (
        "disc64-traces-not-14q",
        "disc2500-height-625-obstruction",
        "ks-dim64-not-fourfold",
        "su22-global-nf-nonadmissible",
    ):
        if needed not in ids:
            fail(needed)
    if any(e.get("counterexample_to_HC") for e in barrier["entries"]):
        fail("barrier HC")
    preg617 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_617.json").read_text()
    )
    if preg617["id"] != "HC-617-disc64-mw-disc2500-geometry" or preg617["status"] != "open":
        fail("preregistration 617 lock")
    if preg617["cycle_constructed"] is not False:
        fail("617 cycle")
    preg618 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_618.json").read_text()
    )
    if preg618["id"] != "HC-618-disc64-charpoly-height-section" or preg618["status"] != "open":
        fail("preregistration 618")
    ledger = ROOT / "research" / "notes" / "theorem_gap_ledger.md"
    text = ledger.read_text()
    if "height 625" not in text or "Baily–Borel" not in text:
        fail("ledger")
    lit = json.loads(
        (ROOT / "research" / "registries" / "literature_crosscheck.json").read_text()
    )
    lit_ids = {e["id"] for e in lit["entries"]}
    for needed in (
        "shioda-height-pairing",
        "tate-i0star-splitting",
        "baily-borel-su22",
        "brosnan-pearlstein-singularity",
        "moonen-zarhin-weil-exceptional",
        "kuga-satake",
        "kerr-pearlstein-admissible-nf",
    ):
        if needed not in lit_ids:
            fail(needed)
        if any(
            e["id"] == needed and e.get("covers_remaining_weil") for e in lit["entries"]
        ):
            fail(f"{needed} overclaim")
    print("literature: Tate I0* / Shioda height / KS / Baily-Borel; 103/123/404/202")


def main() -> None:
    disc64_mw()
    disc2500()
    ks()
    su22()
    literature_and_regression()
    print("ALL_617_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
