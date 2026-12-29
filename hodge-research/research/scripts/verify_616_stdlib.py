#!/usr/bin/env python3
"""Iteration 616 stdlib: disc-4 MW=0, D4³ Weierstrass, disc-2500 frames, LMHS.

Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.disc2500_mw import (  # noqa: E402
    correspondence_barriers as d2500_barriers,
    iteration_616_disc2500_bundle,
    positive_mw_catalogue,
)
from hodge_lab.disc64_si import (  # noqa: E402
    correspondence_barriers as d64_barriers,
    iteration_616_disc64_bundle,
    shioda_inose_obstruction,
)
from hodge_lab.literature import literature_locks, registry_consistent  # noqa: E402
from hodge_lab.lmhs_boundary import (  # noqa: E402
    iteration_616_lmhs_bundle,
    kerr_pearlstein_barriers,
    weight_graded_h4,
)
from hodge_lab.mw_disc4 import (  # noqa: E402
    correspondence_barriers as mw_barriers,
    iteration_616_mw_bundle,
    p13_traces,
    p5_transcendental_charpoly,
    shioda_tate_mw,
    two_torsion_obstruction,
)
from hodge_lab.weierstrass import disc4_model, disc64_model  # noqa: E402
from hodge_lab.weil_type import disc1_identity  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def mw() -> None:
    m = disc4_model()
    if m["fibre_0"]["type"] != "II*" or m["fibre_inf"]["type"] != "I0*":
        fail("Kodaira")
    tors = two_torsion_obstruction()
    if not tors["no_2_torsion_over_C_t"] or not tors["mw_torsion_free"]:
        fail("2-torsion")
    p5 = p5_transcendental_charpoly()
    if not p5["e4_is_minus_750"] or not p5["reciprocal"]:
        fail("p5 charpoly")
    if not p5["no_pm_p_eigenvalue"] or not p5["unit_not_deg2_cyclotomic"]:
        fail("Tate classes")
    if p5["rho_geom_p5"] != 14 or not p5["matches_locked"]:
        fail("rho_geom p5")
    p13 = p13_traces()
    if not p13["t1_eq_14p"] or not p13["t2_eq_14p2"] or not p13["matches_locked"]:
        fail("p13 traces")
    st = shioda_tate_mw()
    if not st["mw_rank_zero"] or st["rho_C"] != 14 or st["lab_cycle"]:
        fail("MW rank")
    if not st["poly_sections_empty"] or st["is_remaining_weil"]:
        fail("sections/Weil")
    print("MW: rank 0; ρ_geom(F_5)=14; T^8-750 T^4+5^8; p=13 traces 14p, 14p^2")


def disc64() -> None:
    m = disc64_model()
    if not m["three_i0star"] or not m["euler_24"] or m["ade_det"] != 64:
        fail("D4^3 Kodaira")
    if m["matches_Qi_remaining_weil"] or m["classical_SI"] or m["lab_cycle"]:
        fail("D4^3 overclaim")
    si = shioda_inose_obstruction()
    if si["classical_SI"] or si["matches_Qi_remaining_weil"]:
        fail("SI")
    if not si["matches_Qsqrtm2_even_ns_frame"] or si["this_T_rank_if_mw0"] != 8:
        fail("disc64 lattice")
    b = d64_barriers()
    if not b["three_i0star"] or not b["poly_sections_empty"] or b["lab_cycle"]:
        fail("D4^3 barriers")
    print("D4^3: I0*+I0*+I0*+6I1 Euler 24 det 64; not classical SI; not Q(i) Weil")


def disc2500() -> None:
    cat = positive_mw_catalogue()
    if not cat["mw0_rank12_empty"] or not cat["any_positive_frame"]:
        fail("2500 frames")
    if not cat["r1_has_E8_A3"] or not cat["r1_has_D11"]:
        fail("r=1 ADE")
    b = d2500_barriers()
    if not b["no_5_isogeny_k3"] or not b["no_SI_sandwich"] or b["lab_cycle"]:
        fail("2500 sandwiches")
    print("disc 2500: positive-MW ADE frames exist; 5-isogeny/SI sandwiches fail")


def lmhs() -> None:
    g = weight_graded_h4()
    if not g["graded_20_30_20"] or g["Gr2"] != 20 or g["Gr6"] != 20:
        fail("LMHS graded")
    b = kerr_pearlstein_barriers()
    if not b["all_KP_singularity"] or not b["none_admissible"]:
        fail("Kerr–Pearlstein")
    if not b["boundary_blocks_degeneration"] or not b["interior_algebraicity_still_open"]:
        fail("scope")
    if b["lab_cycle"] or not b["j2_dim_28"]:
        fail("cycle/J2")
    print("LMHS: Gr 20/30/20; KP singularity rank 2; NF not admissible")


def literature_and_regression() -> None:
    if not registry_consistent():
        fail("literature registry")
    locks = literature_locks()
    if locks["unrestricted_HC"] != "open" or locks["lab_cycle_remaining_weil"] is not False:
        fail("scope")
    ident = disc1_identity()
    if not ident["vectors_equal"] or ident["rank"] != 2:
        fail("disc=1")
    mw = iteration_616_mw_bundle()
    d64 = iteration_616_disc64_bundle()
    d25 = iteration_616_disc2500_bundle()
    lm = iteration_616_lmhs_bundle()
    for bundle in (mw, d64, d25, lm):
        if bundle["unrestricted_HC"] != "open" or bundle["lab_cycle"]:
            fail("bundle scope")
        if bundle["regression"]["S3xS3"] != 103 or bundle["regression"]["S3xF"] != 202:
            fail("locked counts")
        if bundle["regression"]["S3xS3xP1"] != 123 or bundle["regression"]["FxF"] != 404:
            fail("123/404")
    path = ROOT / "research" / "certificates" / "iteration_616" / "mw_d43_lmhs.json"
    stored = json.loads(path.read_text())
    if stored["mw_rank"] != 0 or stored["rho_geom_p5"] != 14:
        fail("certificate MW")
    if stored["disc64_three_i0star"] is not True:
        fail("certificate D64")
    if stored["disc64_classical_SI"] is not False or stored["matches_Qi_remaining_weil"] is not False:
        fail("certificate SI/Weil")
    if stored["disc2500_mw0_impossible"] is not True or stored["SI_sandwich"] is not False:
        fail("certificate 2500")
    if stored["graded"] != [20, 30, 20] or stored["none_admissible"] is not True:
        fail("certificate LMHS")
    if stored["lab_cycle"] is not False or stored["unrestricted_HC"] != "open":
        fail("certificate scope")
    barrier = json.loads((ROOT / "research" / "registries" / "barriers.json").read_text())
    ids = [e["id"] for e in barrier["entries"]]
    if "disc4-mw-zero-not-weil" not in ids or "kerr-pearlstein-nonadmissible" not in ids:
        fail("barrier ids")
    if "si-rank8-not-classical" not in ids or "disc2500-positive-mw-not-si" not in ids:
        fail("barrier ids 2")
    if any(e.get("counterexample_to_HC") for e in barrier["entries"]):
        fail("barrier HC")
    preg616 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_616.json").read_text()
    )
    if preg616["id"] != "HC-616-disc4-mw-sections" or preg616["status"] != "open":
        fail("preregistration 616 lock")
    if preg616["cycle_constructed"] is not False:
        fail("616 cycle")
    preg617 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_617.json").read_text()
    )
    if preg617["id"] != "HC-617-disc64-mw-disc2500-geometry" or preg617["status"] != "open":
        fail("preregistration 617")
    ledger = ROOT / "research" / "notes" / "theorem_gap_ledger.md"
    if not ledger.is_file() or "Kerr–Pearlstein" not in ledger.read_text():
        fail("ledger")
    lit = json.loads(
        (ROOT / "research" / "registries" / "literature_crosscheck.json").read_text()
    )
    lit_ids = {e["id"] for e in lit["entries"]}
    for needed in (
        "shioda-tate",
        "artin-tate-lefschetz",
        "shioda-inose",
        "kerr-pearlstein-admissible-nf",
    ):
        if needed not in lit_ids:
            fail(needed)
        if any(
            e["id"] == needed and e.get("covers_remaining_weil") for e in lit["entries"]
        ):
            fail(f"{needed} overclaim")
    print("literature: Shioda–Tate / Artin–Tate / SI / Kerr–Pearlstein; 103/123/404/202")


def main() -> None:
    mw()
    disc64()
    disc2500()
    lmhs()
    literature_and_regression()
    print("ALL_616_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
