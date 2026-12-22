#!/usr/bin/env python3
"""Iteration 610 stdlib: remaining Weil members, Poincaré Gram, failed half-twists.

Hermitian disc, Poincaré disc of W_K, and BBF discs 2 and 6 are distinct.
No lab cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.remaining_weil import (  # noqa: E402
    LOCKED_RESIDUE,
    gram_h2_w_formula,
    gram_identity_holds,
    gram_w_formula,
    half_twist_misses,
    iteration_610_bundle,
    lefschetz_kunneth_lock,
    negative_controls,
    poincare_square_class,
    remaining_status_table,
)
from hodge_lab.weil_type import disc1_identity  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def remaining_roster() -> None:
    rows = remaining_status_table()
    if len(rows) != 3:
        fail(f"expected 3 remaining members, got {len(rows)}")
    fields = [r["field"] for r in rows]
    if fields != ["Q(sqrt(-2))", "Q(i)", "Q(sqrt(-5))"]:
        fail(f"fields {fields}")
    dets = [r["hermitian_det"] for r in rows]
    if dets != [5, 3, 2]:
        fail(f"dets {dets}")
    for row in rows:
        key = (row["d"], row["hermitian_det"])
        if row["obstruction_prime"] != LOCKED_RESIDUE[key]:
            fail(f"residue {row}")
        if row["split"] or row["lab_cycle"] or row["schoen_applies"] or row["markman_disc1"]:
            fail(f"flags {row}")
        if row["weil_rank"] != 2 or tuple(row["hodge_type"]) != (2, 2):
            fail("type")
        if row["geometric_hom_cups"]:
            fail("geometric Hom-cups on remaining")
        if row["field"] == "Q(i)" and not row["abstract_hom_cups_hit"]:
            fail("Q(i) abstract plane should match Hom-cups")
        if row["field"] != "Q(i)" and row["abstract_hom_cups_hit"]:
            fail("Hom-cups leaked")
    print("remaining: Q(sqrt(-2)) det 5, Q(i) det 3, Q(sqrt(-5)) det 2; primes 5, 3, 5")


def gram_identity() -> None:
    for d in (1, 2, 3, 5):
        if not gram_identity_holds(d):
            fail(f"Gram identity d={d}")
        if poincare_square_class(d) != d:
            fail(f"square-class d={d} got {poincare_square_class(d)}")
        g = gram_w_formula(d)
        if g != ((8 * d * d, 0), (0, 8 * d)):
            fail(f"formula {d}")
        h = gram_h2_w_formula(d)
        if h[0][0] != 24 or h[1][1] != 8 * d * d or h[2][2] != 8 * d:
            fail(f"h2W {d}")
        if h[0][1] != 0 or h[0][2] != 0:
            fail("not orthogonal")
    print("Poincaré Gram diag(24, 8d^2, 8d); disc(W_K) square-class = d")


def half_twists() -> None:
    for d in (1, 2, 5):
        data = half_twist_misses(d)
        if not data["all_miss_W22"]:
            fail(f"half-twist leaked d={d}")
        types = [tuple(t["hodge_type"]) for t in data["twists"]]
        if types != [(4, 0), (3, 1), (1, 3), (0, 4)]:
            fail(f"types {types}")
        if any(t["is_weil"] or t["in_W22"] or t["rank"] != 2 for t in data["twists"]):
            fail("twist flags")
    print("naive half-twists (4,0)/(3,1)/(1,3)/(0,4) miss W_K of type (2,2)")


def barriers_and_regression() -> None:
    neg = negative_controls()
    if neg["any_remaining_is_norm"] or neg["poincare_equals_hermitian"]:
        fail("disc confusion")
    if not neg["numerical_poincare_d2_equals_bbf2"]:
        fail("record the numerical coincidence Poincaré(d=2)=BBF 2")
    if neg["that_numerical_match_is_a_cycle"]:
        fail("numerical match is not a cycle")
    if neg["schoen_applies_to_remaining"] or neg["markman_applies_to_remaining"]:
        fail("applicability")
    if not neg["disc1_identity_still_holds"]:
        fail("disc=1 identity")
    if neg["qi_disc3_hom_divisors_live_on_fourfold"]:
        fail("disc 3 geometry")
    table = lefschetz_kunneth_lock()
    if table["S3xS3"] != 103 or table["S3xS3xP1"] != 123 or table["FxF"] != 404:
        fail("locked product counts")
    if table["S3xF"] != 202:
        fail("S3 x F")
    if table["abelian_b4"] != 70:
        fail("b4")
    ident = disc1_identity()
    if not ident["vectors_equal"] or ident["rank"] != 2:
        fail("disc=1")
    print("negative controls: discs distinct; 103 / 123 / 404 / 202 locked")


def certificate() -> None:
    path = ROOT / "research" / "certificates" / "iteration_610" / "remaining_weil.json"
    stored = json.loads(path.read_text())
    if stored["lab_cycle"] is not False or stored["unrestricted_HC"] != "open":
        fail("certificate scope")
    if stored["residue_primes"] != [5, 3, 5]:
        fail("certificate primes")
    if stored["poincare_square_class"] != {"1": 1, "2": 2, "3": 3, "5": 5}:
        fail("certificate Poincaré")
    if stored["negative"]["that_numerical_match_is_a_cycle"] is not False:
        fail("certificate coincidence")
    barrier = json.loads(
        (ROOT / "research" / "registries" / "barriers.json").read_text()
    )
    ids = [e["id"] for e in barrier["entries"]]
    if "poincare-disc-not-hermitian" not in ids:
        fail("barrier id")
    if any(e.get("counterexample_to_HC") for e in barrier["entries"]):
        fail("barrier HC")
    preg = json.loads(
        (ROOT / "research" / "registries" / "preregistration_611.json").read_text()
    )
    if preg["id"] != "HC-611-van-geemen-half-twist" or preg["status"] != "open":
        fail("preregistration 611")
    if preg["counterexample_to_HC"] is not False:
        fail("611 counterexample")
    bundle = iteration_610_bundle()
    if bundle["unrestricted_HC"] != "open" or bundle["lab_cycle"]:
        fail("bundle")
    if not bundle["gram_identity_holds"]:
        fail("bundle Gram")
    print("610 certificate: Gram locked, residue 5/3/5, algebraicity open")


def main() -> None:
    remaining_roster()
    gram_identity()
    half_twists()
    barriers_and_regression()
    certificate()
    print("ALL_610_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
