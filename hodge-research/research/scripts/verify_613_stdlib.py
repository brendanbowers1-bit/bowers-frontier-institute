#!/usr/bin/env python3
"""Iteration 613 stdlib: CM on even type-(1,3) models; literature locks.

Integral ι with ι²=-d on even lattices of discs 64, 4, 2500. Each
Nikulin-embeds in II_{3,19}. Schoen/Markman/KS remain citations and do
not cover remaining Weil members. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.literature import literature_locks, registry_consistent  # noqa: E402
from hodge_lab.type13_cm import (  # noqa: E402
    correspondence_barriers,
    even_cm_model,
    iteration_613_bundle,
    lefschetz_kunneth_lock,
    locked_even_discs,
    odd_cm_identities,
    remaining_cm_table,
    t612_q_admits_each_k,
)
from hodge_lab.weil_type import disc1_identity  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def odd_and_even_cm() -> None:
    locked = locked_even_discs()
    if locked != {2: 64, 1: 4, 5: 2500}:
        fail(f"locked discs {locked}")
    for d in (1, 2, 5):
        odd = odd_cm_identities(d)
        if not odd["iota2_eq_minus_d"] or not odd["similitude_multiplier_d"]:
            fail(f"odd CM {d}")
        model = even_cm_model(d)
        if not model["even"] or not model["integral_iota"]:
            fail(f"even {d}")
        if not model["iota2_eq_minus_d"] or not model["similitude_multiplier_d"]:
            fail(f"even iota {d}")
        if abs(model["even_gram_det"]) != locked[d]:
            fail(f"disc {d}")
        if model["invariants"]["signature"] != (2, 6):
            fail("signature")
        if not model["nikulin"]["exists"] or not model["nikulin"]["unique_up_to_o_k3"]:
            fail("Nikulin")
        if model["is_remaining_weil"] or model["lab_cycle"]:
            fail("Weil leak")
    if not even_cm_model(1)["matches_612_disc4"]:
        fail("Q(i) should match disc 4")
    print("odd+even CM: ι²=-d, discs 64/4/2500, unique Nikulin embeddings")


def remaining_and_barriers() -> None:
    rows = remaining_cm_table()
    if [r["field"] for r in rows] != ["Q(sqrt(-2))", "Q(i)", "Q(sqrt(-5))"]:
        fail("roster")
    if [r["hermitian_det"] for r in rows] != [5, 3, 2]:
        fail("dets")
    if [r["even_abs_disc"] for r in rows] != [64, 4, 2500]:
        fail("even discs")
    for r in rows:
        if not r["integral_cm"] or not r["nikulin_embeds"] or r["produces_weil_22_cycle"]:
            fail(r["field"])
    barriers = correspondence_barriers()
    if not barriers["locked_discs_4_64_2500"] or not barriers["none_weil_22"]:
        fail("barriers")
    if not barriers["qi_matches_612_disc4"] or barriers["lab_cycle"]:
        fail("Q(i) / cycle")
    t612 = t612_q_admits_each_k()
    if not t612["t612_q_isometric_I26"] or not t612["each_type13_q_isometric_I26"]:
        fail("T_612 Q-class")
    print("remaining CM: Q-actions exist; even discs distinct; not Weil (2,2)")


def literature_and_regression() -> None:
    if not registry_consistent():
        fail("literature registry")
    locks = literature_locks()
    if locks["unrestricted_HC"] != "open" or locks["lab_cycle_remaining_weil"] is not False:
        fail("scope")
    if locks["schoen_covers_remaining"] or locks["markman_covers_remaining"]:
        fail("Schoen/Markman leaked onto remaining")
    if locks["van_geemen_weil_h20"] != 2 or locks["ks_produces_weil"]:
        fail("van Geemen / KS")
    if not locks["nikulin_embeds"] or not locks["vg_none_k3"]:
        fail("612 locks")
    ident = disc1_identity()
    if not ident["vectors_equal"] or ident["rank"] != 2:
        fail("disc=1")
    table = lefschetz_kunneth_lock()
    if table["S3xS3"] != 103 or table["S3xS3xP1"] != 123 or table["FxF"] != 404:
        fail("locked counts")
    if table["S3xF"] != 202:
        fail("S3 x F")
    path = ROOT / "research" / "certificates" / "iteration_613" / "type13_cm.json"
    stored = json.loads(path.read_text())
    if stored["lab_cycle"] is not False or stored["unrestricted_HC"] != "open":
        fail("certificate scope")
    if stored["even_discs"] != [64, 4, 2500] or stored["produces_weil_22_cycle"] is not False:
        fail("certificate discs")
    if stored["schoen_covers_remaining"] is not False:
        fail("certificate Schoen")
    barrier = json.loads(
        (ROOT / "research" / "registries" / "barriers.json").read_text()
    )
    ids = [e["id"] for e in barrier["entries"]]
    if "cm-even-not-weil" not in ids:
        fail("barrier id")
    if any(e.get("counterexample_to_HC") for e in barrier["entries"]):
        fail("barrier HC")
    preg = json.loads(
        (ROOT / "research" / "registries" / "preregistration_614.json").read_text()
    )
    if preg["id"] != "HC-614-ns-weierstrass" or preg["status"] != "open":
        fail("preregistration 614")
    if preg["counterexample_to_HC"] is not False:
        fail("614 counterexample")
    preg613 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_613.json").read_text()
    )
    if preg613["id"] != "HC-613-type13-cm-endomorphism":
        fail("613 id")
    if preg613["cycle_constructed"] is not False:
        fail("613 cycle")
    bundle = iteration_613_bundle()
    if bundle["unrestricted_HC"] != "open" or bundle["lab_cycle"]:
        fail("bundle")
    if not bundle["barriers"]["all_nikulin"]:
        fail("bundle Nikulin")
    print("literature: Schoen/Markman/KS citations; 103/123/404/202 locked")


def main() -> None:
    odd_and_even_cm()
    remaining_and_barriers()
    literature_and_regression()
    print("ALL_613_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
