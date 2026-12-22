#!/usr/bin/env python3
"""Iteration 609 stdlib: Schoen field Q(√(-3)), pairings, μ_3, failed Hom-cups.

The Hom-divisor identity of Q(i) does not extend to Q(√(-3)), even on
the split member. Schoen's algebraicity theorem is a citation. Disc 2
is not a norm. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.schoen_qsqrt3 import (  # noqa: E402
    GRAM_D1,
    GRAM_D3,
    decomposition_qomega,
    gram_h2_wk,
    hom_cups_hit_wk,
    iteration_609_bundle,
    lefschetz_kunneth_lock,
    mu3_cube_is_eight,
    mu3_det_k,
    mu3_preserves_wk,
    negative_controls,
    qi_cups_hit_wk,
    schoen_status_table,
)
from hodge_lab.weil_type import disc1_identity  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def field_and_discs() -> None:
    neg = negative_controls()
    if neg["eisenstein_minpoly"] != (1, 1, 1):
        fail("Eisenstein minpoly")
    if neg["real_quadratic_minpoly"] != (1, 0, -3):
        fail("real quadratic minpoly")
    if neg["real_quadratic_is_weil_field"]:
        fail("Q(sqrt(3)) is not a Weil field")
    if not neg["split_det1_is_norm"] or neg["nonsplit_det2_is_norm"]:
        fail("norm classes")
    print("K=Q(sqrt(-3)), Φ_3=t^2+t+1; Q(sqrt(3)) rejected; disc 1 split, disc 2 not")


def failed_hom_cups() -> None:
    if not hom_cups_hit_wk(1):
        fail("Q(i) Hom-cups must still hit W_K")
    if hom_cups_hit_wk(3):
        fail("Q(sqrt(-3)) Hom-cups must miss W_K — Schoen is not the Q(i) identity")
    if hom_cups_hit_wk(2) or hom_cups_hit_wk(5):
        fail("Hom-cups leaked to other fields")
    if qi_cups_hit_wk(3):
        fail("Q(i) cups must miss Q(sqrt(-3))")
    print("negative control: Hom-cups hit Q(i) and miss Q(sqrt(-3)), even split")


def pairing_and_mu3() -> None:
    if gram_h2_wk(1) != GRAM_D1:
        fail(f"Gram d=1 {gram_h2_wk(1)}")
    if gram_h2_wk(3) != GRAM_D3:
        fail(f"Gram d=3 {gram_h2_wk(3)}")
    if GRAM_D1[0][1] != 0 or GRAM_D3[0][1] != 0:
        fail("h^2 not orthogonal to W_K")
    if GRAM_D1[1][1] <= 0 or GRAM_D3[1][1] <= 0:
        fail("W_K pairing not positive on re")
    if not mu3_cube_is_eight():
        fail("μ_3 cube")
    if not mu3_preserves_wk():
        fail("μ_3 does not preserve W_K")
    if mu3_det_k() % 3 != 0:
        fail("det_K not a power of ω")
    print("Poincaré Gram diag(24,8,8) and diag(24,72,24); μ_3 preserves W_K")


def decomposition_and_status() -> None:
    decomp = decomposition_qomega()
    if decomp["weil_rank"] != 2 or decomp["dim_h2_plus_W"] != 3:
        fail(f"decomposition {decomp}")
    if decomp["hodge_type"] != (2, 2) or decomp["W_in_pol"]:
        fail("type / pol")
    if decomp["b4"] != 70 or decomp["h22"] != 36:
        fail("Hodge numbers")
    rows = schoen_status_table()
    if len(rows) != 2:
        fail("status rows")
    if rows[0]["split"] is not True or rows[1]["split"] is not False:
        fail("split flags")
    for row in rows:
        if row["lab_cycle"] or not row["schoen_citation"]:
            fail("must not claim a lab cycle")
        if row["status"] != "schoen_applies_cycle_not_in_lab":
            fail(row["status"])
    print("decomposition 1+2=3; Schoen citation; no lab cycle on either disc")


def prior_and_regression() -> None:
    data = disc1_identity()
    if not data["vectors_equal"] or data["rank"] != 2:
        fail("disc=1 identity")
    table = lefschetz_kunneth_lock()
    if table["S3xS3"] != 103 or table["S3xS3xP1"] != 123 or table["FxF"] != 404:
        fail("locked product counts")
    if table["S3xF"] != 202:
        fail("S3 x F")
    if table["abelian_b4"] != 70:
        fail("b4")
    print("prior locks: disc=1 identity; 103 / 123 / 404 / 202; b4=70")


def certificate() -> None:
    path = ROOT / "research" / "certificates" / "iteration_609" / "schoen_qsqrt3.json"
    stored = json.loads(path.read_text())
    if stored["hom_cups_fail_on_schoen_field"] is not True:
        fail("certificate Hom-cups")
    if stored["lab_cycle"] is not False:
        fail("certificate lab cycle")
    if stored["unrestricted_HC"] != "open":
        fail("unrestricted HC")
    if stored["gram_d1"] != [list(r) for r in GRAM_D1]:
        fail("certificate Gram d1")
    if stored["gram_d3"] != [list(r) for r in GRAM_D3]:
        fail("certificate Gram d3")
    barrier = json.loads(
        (ROOT / "research" / "registries" / "barriers.json").read_text()
    )
    if barrier["entries"][0]["id"] != "hom-cups-fail-qomega":
        fail("barrier id")
    if barrier["entries"][0]["counterexample_to_HC"] is not False:
        fail("barrier HC")
    preg = json.loads(
        (ROOT / "research" / "registries" / "preregistration_610.json").read_text()
    )
    if preg["id"] != "HC-610-remaining-weil" or preg["status"] != "open":
        fail("preregistration 610")
    if preg["counterexample_to_HC"] is not False:
        fail("610 counterexample")
    bundle = iteration_609_bundle()
    if bundle["unrestricted_HC"] != "open" or bundle["lab_cycle"]:
        fail("bundle")
    print("609 certificate: Hom-cups fail, Gram locked, algebraicity open")


def main() -> None:
    field_and_discs()
    failed_hom_cups()
    pairing_and_mu3()
    decomposition_and_status()
    prior_and_regression()
    certificate()
    print("ALL_609_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
