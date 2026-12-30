#!/usr/bin/env python3
"""Iteration 618 stdlib: disc-64 charpoly, D11 Weierstrass, W_K cycle, Ext¹_MHS.

Unrestricted Hodge is not claimed. Disc-64 MW=0 is not claimed.
Remaining W_K is not a lab cycle.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.disc2500_height_red import (  # noqa: E402
    correspondence_barriers as d2500_barriers,
    d11_model,
    e8a3_reduction_obstruction,
    iteration_618_disc2500_bundle,
    naive_jet_obstruction,
    r1_status_618,
)
from hodge_lab.literature import literature_locks, registry_consistent  # noqa: E402
from hodge_lab.mw_disc64_vl import (  # noqa: E402
    C5_AT_MINUS_P,
    C5_AT_P,
    C5_COEFFS,
    EXTRA_PRIMES,
    VAN_LUIJK_REDUCED,
    correspondence_barriers as vl_barriers,
    extra_prime_table,
    iteration_618_disc64_bundle,
    p5_palindromic_charpoly,
    van_luijk_kloosterman,
)
from hodge_lab.su22_ext_certificate import (  # noqa: E402
    certificate_matches_store,
    correspondence_barriers as ext_barriers,
    iteration_618_ext_bundle,
)
from hodge_lab.weil_cycle_qsqrtm5 import (  # noqa: E402
    correspondence_barriers as wk_barriers,
    cycle_attack_table,
    iteration_618_wk_bundle,
)
from hodge_lab.weil_type import disc1_identity  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def disc64_charpoly() -> None:
    extra = extra_prime_table()
    if not extra["at_least_4"] or extra["n_extra"] != 5:
        fail("extra primes")
    if extra["primes"] != EXTRA_PRIMES:
        fail("prime list")
    if not extra["both_mod4"] or not extra["none_sits_at_14p"]:
        fail("14p / mod4")
    if not extra["p11_rho_le_14"] or not extra["p23_rho_le_14"]:
        fail("rho le 14")
    if not extra["matches_locked"]:
        fail("extra locked")
    c5 = p5_palindromic_charpoly()
    if not c5["matches_locked_rows"] or not c5["matches_locked_coeffs"]:
        fail("C5 locked")
    if c5["coeffs"] != C5_COEFFS or not c5["reciprocal"]:
        fail("C5 palindrome")
    if c5["C_at_p"] != C5_AT_P or c5["C_at_minus_p"] != C5_AT_MINUS_P:
        fail("C(±5)")
    if not c5["no_pm_p_eigenvalue"] or not c5["no_deg2_cyclotomic_tate"]:
        fail("Tate deg2")
    if c5["van_luijk_reduced"] != VAN_LUIJK_REDUCED:
        fail("van Luijk reduced")
    if c5["van_luijk_square_class"] != 1:
        fail("square class")
    if c5["mw_rank_proved_zero"] or c5["rho_geom_proved_14"] or c5["two_prime_test_complete"]:
        fail("MW overclaim")
    vl = van_luijk_kloosterman()
    if vl["mw_rank_proved_zero"] or vl["two_prime_test_complete"]:
        fail("VL overclaim")
    b = vl_barriers()
    if not b["mw_not_proved_zero"] or not b["two_prime_incomplete"] or b["lab_cycle"]:
        fail("VL barriers")
    print("D4^3: extra p=5,11,17,19,23 none at 14p; C5 palindromic; VL class 1; MW not proved 0")


def disc2500() -> None:
    e8 = e8a3_reduction_obstruction()
    if not e8["sits_13p_locked"] or not e8["mw_Q_obstructed"] or e8["realises_disc2500_over_Q"]:
        fail("E8+A3 13p")
    if e8["section_constructed"] or e8["lab_cycle"]:
        fail("E8 section")
    d11 = d11_model()
    if not d11["is_I7_star"] or not d11["ade_D11"] or not d11["euler_24"]:
        fail("D11 Kodaira")
    if d11["trivial_rank"] != 13 or d11["ade_det"] != 4 or not d11["k3_degree_bounds"]:
        fail("D11 rank/det")
    if d11["section_constructed"] or d11["lab_cycle"]:
        fail("D11 section")
    jet = naive_jet_obstruction()
    if not jet["unscaled_t8_not_divisible_by_108"] or not jet["scaled_integer_jet_exists"]:
        fail("I7* jet")
    st = r1_status_618()
    if not st["e8a3_mw_Q_obstructed"] or not st["d11_I7_star"]:
        fail("r1 status")
    if st["section_constructed"] or st["realises_disc2500_rank14"] or st["lab_cycle"]:
        fail("r1 overclaim")
    b = d2500_barriers()
    if not b["d11_weierstrass_exists"] or not b["e8a3_no_Q_t_section"] or b["lab_cycle"]:
        fail("2500 barriers")
    print("disc 2500: E8+A3 tau=13p at 5,11,23 so MW(Q(t))=0; D11 I7*+11I1 Euler 24; no height-625 section")


def wk_cycle() -> None:
    t = cycle_attack_table()
    if not t["schoen_is_cy3_not_a4"] or not t["schoen_misses_qsqrtm5"]:
        fail("Schoen")
    if not t["prym_misses_remaining"] or not t["hom_cups_projection_zero"]:
        fail("Prym/cups")
    if not t["disc_cannot_jump_to_1"] or not t["wk_not_in_ker_N"]:
        fail("disc/ker")
    if t["cycle_constructed"] or t["lab_cycle"] or not t["required_input_absent"]:
        fail("cycle")
    b = wk_barriers()
    if b["produces_weil_22_cycle"] or b["lab_cycle"] or b["cycle_constructed"]:
        fail("WK barriers")
    print("W_K: Schoen is CY3; Prym/Hom-cups miss d=5; MT-drop is not generic W_K; cycle absent")


def su22_ext() -> None:
    if not certificate_matches_store():
        fail("Ext certificate")
    b = ext_barriers()
    if not b["all_ext1_nonzero"] or not b["all_ggv_rank_2"] or not b["none_admissible"]:
        fail("Ext/GGV")
    if not b["zero_and_one_dim"] or not b["certificate_matches"] or b["lab_cycle"]:
        fail("Ext barriers")
    print("SU(2,2): Ext^1_MHS nonzero; GGV singularity rank 2; NF not admissible r=1..4")


def literature_and_regression() -> None:
    if not registry_consistent():
        fail("literature registry")
    locks = literature_locks()
    if locks["unrestricted_HC"] != "open" or locks["lab_cycle_remaining_weil"] is not False:
        fail("scope")
    ident = disc1_identity()
    if not ident["vectors_equal"] or ident["rank"] != 2:
        fail("disc=1")
    bundles = (
        iteration_618_disc64_bundle(),
        iteration_618_disc2500_bundle(),
        iteration_618_wk_bundle(),
        iteration_618_ext_bundle(),
    )
    for bundle in bundles:
        if bundle["unrestricted_HC"] != "open" or bundle["lab_cycle"]:
            fail("bundle scope")
        if bundle["regression"]["S3xS3"] != 103 or bundle["regression"]["S3xF"] != 202:
            fail("locked counts")
        if bundle["regression"]["S3xS3xP1"] != 123 or bundle["regression"]["FxF"] != 404:
            fail("123/404")
    path = ROOT / "research" / "certificates" / "iteration_618" / "vl_d11_wk_ext.json"
    stored = json.loads(path.read_text())
    if stored["mw_rank_proved_zero"] is not False:
        fail("certificate MW")
    if stored["C5_coeffs"] != list(C5_COEFFS):
        fail("certificate C5")
    if stored["van_luijk_square_class"] != 1 or stored["two_prime_test_complete"] is not False:
        fail("certificate VL")
    if stored["d11_weierstrass"] is not True or stored["section_constructed"] is not False:
        fail("certificate D11")
    if stored["e8a3_mw_Q_obstructed"] is not True or stored["cycle_constructed"] is not False:
        fail("certificate 2500/WK")
    if stored["all_ext1_nonzero"] is not True or stored["none_admissible"] is not True:
        fail("certificate Ext")
    if stored["lab_cycle"] is not False or stored["unrestricted_HC"] != "open":
        fail("certificate scope")
    barrier = json.loads((ROOT / "research" / "registries" / "barriers.json").read_text())
    ids = [e["id"] for e in barrier["entries"]]
    for needed in (
        "disc64-van-luijk-incomplete",
        "disc2500-e8a3-13p-no-section",
        "disc2500-d11-no-height-625",
        "wk-qsqrtm5-intrinsic-cycle-absent",
        "su22-ext1-ggv-nonadmissible",
    ):
        if needed not in ids:
            fail(needed)
    if any(e.get("counterexample_to_HC") for e in barrier["entries"]):
        fail("barrier HC")
    preg618 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_618.json").read_text()
    )
    if preg618["id"] != "HC-618-disc64-charpoly-height-section" or preg618["status"] != "open":
        fail("preregistration 618 lock")
    if preg618["cycle_constructed"] is not False:
        fail("618 cycle")
    preg619 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_619.json").read_text()
    )
    if preg619["id"] != "HC-619-disc64-second-charpoly-wk-cycle" or preg619["status"] != "open":
        fail("preregistration 619")
    if preg619["cycle_constructed"] is not False:
        fail("619 cycle")
    ledger = ROOT / "research" / "notes" / "theorem_gap_ledger.md"
    text = ledger.read_text()
    if "height 625" not in text or "van Luijk" not in text or "Carlson Ext" not in text:
        fail("ledger")
    lit = json.loads(
        (ROOT / "research" / "registries" / "literature_crosscheck.json").read_text()
    )
    lit_ids = {e["id"] for e in lit["entries"]}
    for needed in (
        "van-luijk-k3",
        "kneser-nishiyama",
        "prym-weil",
        "carlson-ext1-mhs",
        "griffiths-green-voisin",
        "kerr-pearlstein-admissible-nf",
        "baily-borel-su22",
        "shioda-height-pairing",
    ):
        if needed not in lit_ids:
            fail(needed)
        if any(
            e["id"] == needed and e.get("covers_remaining_weil") for e in lit["entries"]
        ):
            fail(f"{needed} overclaim")
    print("literature: van Luijk / Kneser–Nishiyama / Prym–Weil / Carlson / GGV; 103/123/404/202")


def main() -> None:
    disc64_charpoly()
    disc2500()
    wk_cycle()
    su22_ext()
    literature_and_regression()
    print("ALL_618_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
