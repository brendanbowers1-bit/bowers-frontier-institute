#!/usr/bin/env python3
"""Iteration 611 stdlib: van Geemen half-twist is not K3 type for remaining Weil.

Hodge numbers (2,4,2), signature (4,4). A square-6 hyperplane has the
coarse K_2 invariants but fails Hasse at 2. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.van_geemen import (  # noqa: E402
    correspondence_barriers,
    half_twist_hodge,
    hilbert_locks_ok,
    hilbert_symbol,
    iteration_611_bundle,
    k2_rational_model,
    k3hilb2_rational_model,
    lefschetz_kunneth_lock,
    member_half_twist,
    rationally_isometric,
    tfermat_rational_model,
    trace_gram,
    ts3_rational_model,
)
from hodge_lab.remaining_weil import REMAINING_CASES  # noqa: E402
from hodge_lab.weil_type import disc1_identity  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def hilbert_and_hodge() -> None:
    if not hilbert_locks_ok():
        fail("Hilbert locks")
    if hilbert_symbol(-1, -1, 2) != -1:
        fail("(-1,-1)_2")
    weil = half_twist_hodge(2)
    if weil != {
        "type": (2, 2),
        "h20": 2,
        "h11": 4,
        "h02": 2,
        "b2": 8,
        "k3_type": False,
        "weight": 2,
    }:
        fail(f"Weil Hodge {weil}")
    t13 = half_twist_hodge(1)
    if t13["h20"] != 1 or not t13["k3_type"] or t13["b2"] != 8:
        fail("type (1,3) Hodge")
    print("Hilbert locks; Weil HT Hodge (2,4,2) not K3 type; (1,3) is K3 type")


def remaining_half_twists() -> None:
    rows = [member_half_twist(c) for c in REMAINING_CASES]
    if [r["field"] for r in rows] != ["Q(sqrt(-2))", "Q(i)", "Q(sqrt(-5))"]:
        fail("roster")
    if [r["hermitian_det"] for r in rows] != [5, 3, 2]:
        fail("dets")
    if [r["residue_prime"] for r in rows] != [5, 3, 5]:
        fail("primes")
    for r in rows:
        if r["weil_hodge"]["h20"] != 2 or r["k3_type"] or r["lab_cycle"]:
            fail(f"k3 type leaked {r['field']}")
        if r["gram"]["signature"] != (4, 4) or r["gram"]["disc_square_class"] != 1:
            fail(f"quadratic {r['field']}")
        if not r["gram"]["odd"] or not r["gram"]["hasse_product_one"]:
            fail("odd / product")
        if r["gram"]["hasse"]["2"] != -1:
            fail("c_2")
        if r["matches_k3hilb2"] or r["matches_k2"] or r["matches_T_S3"]:
            fail("lab match")
        if not r["square6_perp_coarse_k2"] or r["square6_perp_hasse_equals_k2"]:
            fail("K_2 Hasse should block")
        if r["square6_perp"]["hasse"]["2"] != 1:
            fail("perp c_2")
        if not r["type13_k3_type"] or r["type13_is_remaining_weil"]:
            fail("type 13")
        if r["mt_k3_form"]:
            fail("MT")
    print("remaining HT: (4,4) disc 1 odd; square-6 hyperplane fails Hasse vs K_2")


def not_isometric_to_lab() -> None:
    grams = [trace_gram(c["d"], tuple(c["hermitian"])) for c in REMAINING_CASES]
    for g in grams:
        if rationally_isometric(g, k2_rational_model()):
            fail("isometric to K_2")
        if rationally_isometric(g, k3hilb2_rational_model()):
            fail("isometric to K3^[2]")
        if rationally_isometric(g, ts3_rational_model()):
            fail("isometric to T(S3)")
        if rationally_isometric(g, tfermat_rational_model()):
            fail("isometric to T(Fermat)")
    barriers = correspondence_barriers()
    if not barriers["none_k3_type"] or not barriers["hasse_blocks_k2"]:
        fail("barriers")
    if not barriers["coarse_k2_hyperplane"]:
        fail("coarse")
    print("Hasse–Minkowski: HT not isometric to K3^[2], K_2, T(S3), T(Fermat)")


def regression_and_certificate() -> None:
    ident = disc1_identity()
    if not ident["vectors_equal"] or ident["rank"] != 2:
        fail("disc=1")
    table = lefschetz_kunneth_lock()
    if table["S3xS3"] != 103 or table["S3xS3xP1"] != 123 or table["FxF"] != 404:
        fail("locked counts")
    if table["S3xF"] != 202:
        fail("S3 x F")
    path = ROOT / "research" / "certificates" / "iteration_611" / "van_geemen.json"
    stored = json.loads(path.read_text())
    if stored["lab_cycle"] is not False or stored["unrestricted_HC"] != "open":
        fail("certificate scope")
    if stored["h20"] != 2 or stored["k3_type"] is not False:
        fail("certificate Hodge")
    if stored["square6_perp_hasse_equals_k2"] is not False:
        fail("certificate Hasse")
    barrier = json.loads(
        (ROOT / "research" / "registries" / "barriers.json").read_text()
    )
    ids = [e["id"] for e in barrier["entries"]]
    if "half-twist-not-k3-type" not in ids:
        fail("barrier id")
    if any(e.get("counterexample_to_HC") for e in barrier["entries"]):
        fail("barrier HC")
    preg = json.loads(
        (ROOT / "research" / "registries" / "preregistration_612.json").read_text()
    )
    if preg["id"] != "HC-612-type13-k3-embedding" or preg["status"] != "open":
        fail("preregistration 612")
    if preg["counterexample_to_HC"] is not False:
        fail("612 counterexample")
    bundle = iteration_611_bundle()
    if bundle["unrestricted_HC"] != "open" or bundle["lab_cycle"]:
        fail("bundle")
    if not bundle["hilbert_locks"]:
        fail("bundle Hilbert")
    print("611 certificate: h^{2,0}=2, Hasse blocks K_2, 103/123/404/202 locked")


def main() -> None:
    hilbert_and_hodge()
    remaining_half_twists()
    not_isometric_to_lab()
    regression_and_certificate()
    print("ALL_611_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
