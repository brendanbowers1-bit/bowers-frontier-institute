#!/usr/bin/env python3
"""Iteration 608 stdlib: K3 MT groups, BBF lattices, Weil lifts.

Mumford–Tate data of S_3 and the Fermat quartic from End_Hdg already in
CI. BBF lattices of K3^{[2]} and K_2(A). Two methods for
dim Hdg^{2,2}(S_3 × F) = 202. Negative controls reject wrong BBF
signatures and the claim that a BBF disc is a Hermitian Weil class.

Does not claim algebraicity of non-split W_K, and does not claim the
unrestricted rational Hodge conjecture.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.hk_fourfolds import (  # noqa: E402
    BAD_BBF,
    HDG_S3XF,
    K3HILB2_DISC,
    KUMMER2_DISC,
    fermat_hilb2,
    fermat_mt,
    iteration_608_bundle,
    k2_exee,
    k3_unimodular_disc,
    k3hilb2_bbf,
    kummer2_bbf,
    negative_control_bbf_not_hermitian,
    regression_locked,
    reject_bad_bbf,
    s3_hilb2,
    s3_mt,
    s3xf_hodge,
    weil_lift_table,
)
from hodge_lab.mt_weil import classify_all  # noqa: E402
from hodge_lab.weil_type import disc1_identity  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def mt_groups() -> None:
    s3 = s3_mt()
    if s3["rho"] != 10 or s3["t_rank"] != 12 or s3["end_field"] != "Q":
        fail(f"S3 MT {s3}")
    if s3["t_signature"] != (2, 10) or s3["mt_der"] != "SO(T)":
        fail("S3 SO(T)")
    if s3["ns_disc"] != -64 or s3["t_disc_abs"] != 64:
        fail("S3 discs")
    f = fermat_mt()
    if f["rho"] != 20 or f["t_rank"] != 2 or f["end_field"] != "Q(i)":
        fail(f"Fermat MT {f}")
    if f["t_signature"] != (2, 0) or f["mt_real"] != "U(1)":
        fail("Fermat torus")
    print("MT: S_3 is SO(T) ≅ SO(2,10); Fermat is U(1) of Q(i)")


def product_s3xf() -> None:
    data = s3xf_hodge()
    if data["hom"] != 0:
        fail("Hom(T(S3), T(F)) must vanish")
    if data["method_a_product_formula"] != HDG_S3XF:
        fail("method A")
    if data["method_b_kunneth_lefschetz"] != HDG_S3XF:
        fail("method B")
    if data["dim"] != 202 or data["b4"] != 486:
        fail("202 / 486")
    if not data["all_algebraic"] or not data["generated_by_divisors"]:
        fail("S3 x F Hodge classes are NS⊠NS plus points")
    print("S_3 × F: 202 Hodge classes, two methods, Hom=0, all algebraic")


def bbf_lattices() -> None:
    if k3_unimodular_disc() not in (1, -1):
        fail("K3 lattice not unimodular")
    h2 = k3hilb2_bbf()
    if h2["b2"] != 23 or h2["delta2"] != -2 or h2["signature"] != (3, 20):
        fail(f"K3^[2] BBF {h2}")
    if h2["disc"] != K3HILB2_DISC or h2["fujiki"] != 3:
        fail("K3^[2] disc/Fujiki")
    if h2["b4"] != 276 or h2["h22"] != 232 or h2["h11"] != 21:
        fail("K3^[2] Hodge numbers")
    if h2["b4"] != 2 + 2 * h2["h31"] + h2["h22"]:
        fail("K3^[2] b4 Hodge sum")
    k2 = kummer2_bbf()
    if k2["b2"] != 7 or k2["delta2"] != -6 or k2["signature"] != (3, 4):
        fail(f"Kummer BBF {k2}")
    if k2["disc"] != KUMMER2_DISC or k2["fujiki"] != 9:
        fail("Kummer disc/Fujiki")
    if k2["b4"] != 108 or k2["h22"] != 96 or k2["h11"] != 5:
        fail("Kummer Hodge numbers")
    if k2["b3"] != 8 or k2["euler"] != 108:
        fail("Kummer Betti")
    if k2["b4"] != 2 + 2 * k2["h31"] + k2["h22"]:
        fail("Kummer b4 Hodge sum")
    print("BBF: K3^[2] rank 23 disc 2 (δ,δ)=-2; K_2 rank 7 disc 6 (δ,δ)=-6")


def members() -> None:
    k2 = k2_exee()
    if k2["rho_K2"] != 5 or k2["t_K2"] != 2 or k2["end_T"] != "Q(i)":
        fail(f"K2(E×E) {k2}")
    if k2["weil_fourfold_cycle"]:
        fail("K_2(E×E) must not be claimed as a Weil-fourfold cycle")
    fh = fermat_hilb2()
    if fh["rho"] != 21 or fh["t_rank"] != 2:
        fail("F^{[2]}")
    if fh["lab_cycle_to_weil_fourfold"]:
        fail("F^{[2]} Markman correspondence is not in this lab")
    s3h = s3_hilb2()
    if s3h["markman_weil"] or s3h["t_rank"] != 12:
        fail("S3^{[2]} is not Weil type")
    print("K_2(E×E): ρ=5, T rank 2, End Q(i); not a non-split Weil cycle")


def lifts_and_negatives() -> None:
    lifts = weil_lift_table()
    if len(lifts) != 5:
        fail("lift table")
    by = {(r["field"], r["det"]): r for r in lifts}
    split = by[("Q(i)", 1)]
    if not split["markman_k3hilb2"] or not split["kummer_K2_ExE"] or not split["lab_cycle"]:
        fail("disc 1 should lift by citation and lab cycle")
    if split["bbf_disc_equals_hermitian"]:
        fail("BBF disc is not the Hermitian class")
    for key in (("Q(sqrt(-2))", 5), ("Q(sqrt(-5))", 2), ("Q(i)", 3)):
        row = by[key]
        if row["kummer_K2_ExE"] or row["markman_k3hilb2"] or row["lab_cycle"]:
            fail(f"non-split {key} falsely lifted")
        if row["status"] != "open":
            fail(f"status {key}")
    q3 = by[("Q(sqrt(-3))", 2)]
    if q3["status"] != "schoen_applies_cycle_not_in_lab":
        fail("Schoen flag")
    if not q3["integer_coincidence_not_a_lift"]:
        fail("disc 2 vs BBF disc 2 coincidence")
    print(
        "Weil lifts: disc 1 via Markman/Kummer citation and E^4 cups; "
        "non-split remain open; BBF disc ≠ Hermitian class"
    )
    bads = [reject_bad_bbf(c) for c in BAD_BBF]
    if len(bads) != 10 or not all(b["rejected"] for b in bads):
        fail(f"BBF negatives {bads}")
    print("negative controls: 10 wrong BBF signatures/discs rejected")
    neg = negative_control_bbf_not_hermitian()
    if neg["k2_produces_weil_fourfold_cycle"]:
        fail("Kummer BBF claimed as Weil cycle")
    if not neg["non_split_Q_sqrt_minus_2_still_obstructed"]:
        fail("det 5 obstruction lost")
    if not neg["bbf_6_does_not_clear_det_5"]:
        fail("BBF 6 cleared det 5")
    print("negative control: BBF disc 6 does not clear Hermitian det 5")


def prior_invariants() -> None:
    data = disc1_identity()
    if not data["vectors_equal"] or data["rank"] != 2:
        fail("disc=1 identity")
    rows = classify_all()
    statuses = {(r["field"], r["det"]): r["status"] for r in rows}
    if statuses[("Q(i)", 1)] != "algebraic_on_split_E4":
        fail("607 split status")
    if statuses[("Q(sqrt(-2))", 5)] != "open":
        fail("607 open status")
    print("prior: disc=1 identity and 607 statuses preserved")


def certificate() -> None:
    path = ROOT / "research" / "certificates" / "iteration_608" / "k3_mt_kummer.json"
    stored = json.loads(path.read_text())
    if stored["s3xf"] != 202 or stored["k3hilb2_disc"] != 2 or stored["kummer2_disc"] != 6:
        fail("certificate integers")
    if stored["bad_bbf_rejected"] != 10:
        fail("certificate negatives")
    if stored["algebraicity_nonsplit"] != "open" or stored["unrestricted_HC"] != "open":
        fail("open flags")
    preg = json.loads(
        (ROOT / "research" / "registries" / "preregistration_609.json").read_text()
    )
    if preg["id"] != "HC-609-schoen-qsqrt3" or preg["status"] != "open":
        fail("preregistration 609")
    if preg["counterexample_to_HC"] is not False:
        fail("609 counterexample flag")
    bundle = iteration_608_bundle()
    if bundle["unrestricted_HC"] != "open":
        fail("bundle HC")
    if bundle["s3xf"]["dim"] != 202:
        fail("bundle 202")
    print("608 certificate: 202, BBF discs 2 and 6, algebraicity open")


def regression() -> None:
    table = regression_locked()
    if table["S3xS3"] != 103 or table["S3xS3xP1"] != 123 or table["FxF"] != 404:
        fail("product-formula regression")
    if table["S3xF"] != 202:
        fail("S3 x F regression")
    print("product formula still 103 / 123 / 404; S_3 × F = 202")


def main() -> None:
    mt_groups()
    product_s3xf()
    bbf_lattices()
    members()
    lifts_and_negatives()
    prior_invariants()
    certificate()
    regression()
    print("ALL_608_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
