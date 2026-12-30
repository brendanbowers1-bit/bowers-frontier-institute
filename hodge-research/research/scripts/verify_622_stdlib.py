#!/usr/bin/env python3
"""Iteration 622 stdlib: Hodge gap map with three ranked targets.

Unrestricted Hodge is not claimed. Disc-64 MW=0 is not claimed.
Remaining W_K is not a lab cycle. HC-619 through HC-622 stay open.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.hodge_gap_map import correspondence_barriers, iteration_622_bundle  # noqa: E402
from hodge_lab.literature import literature_locks, registry_consistent  # noqa: E402
from hodge_lab.weil_type import disc1_identity  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def gap_map() -> None:
    bundle = iteration_622_bundle()
    if not bundle["markdown"]["ok"]:
        fail(f"markdown {bundle['markdown']}")
    if not bundle["certificate"]["ok"]:
        fail(f"certificate {bundle['certificate']}")
    if not bundle["remaining_untouched"] or not bundle["ok"]:
        fail("remaining")
    b = correspondence_barriers()
    if b["lab_cycle"] or b["cycle_constructed"] or b["mw_rank_proved_zero"]:
        fail("barriers")
    if b["unrestricted_HC"] != "open":
        fail("HC")
    print("gap map: 3 ranked targets (disc-64 charpoly, D11 height-625, remaining W_K); honesty locks")


def literature_and_regression() -> None:
    if not registry_consistent():
        fail("literature registry")
    locks = literature_locks()
    if locks["unrestricted_HC"] != "open" or locks["lab_cycle_remaining_weil"] is not False:
        fail("scope")
    ident = disc1_identity()
    if not ident["vectors_equal"] or ident["rank"] != 2:
        fail("disc=1")
    bundle = iteration_622_bundle()
    if bundle["unrestricted_HC"] != "open" or bundle["lab_cycle"]:
        fail("bundle scope")
    if bundle["regression"]["S3xS3"] != 103 or bundle["regression"]["S3xF"] != 202:
        fail("locked counts")
    if bundle["regression"]["S3xS3xP1"] != 123 or bundle["regression"]["FxF"] != 404:
        fail("123/404")
    stored = json.loads(
        (ROOT / "research" / "certificates" / "iteration_622" / "hodge_gap_map.json").read_text()
    )
    if stored["mw_rank_proved_zero"] is not False or stored["lab_cycle"] is not False:
        fail("certificate MW/cycle")
    if stored["unrestricted_HC"] != "open":
        fail("certificate HC")
    if len(stored["targets_ranked_by_tractability"]) != 3:
        fail("3 targets")
    barrier = json.loads((ROOT / "research" / "registries" / "barriers.json").read_text())
    ids = [e["id"] for e in barrier["entries"]]
    if "hodge-gap-map-not-a-cycle" not in ids:
        fail("gap-map barrier")
    if any(e.get("counterexample_to_HC") for e in barrier["entries"]):
        fail("barrier HC")
    for name, expected in (
        ("preregistration_619.json", "HC-619-disc64-second-charpoly-wk-cycle"),
        ("preregistration_620.json", "HC-620-wk-kuneth-support"),
        ("preregistration_621.json", "HC-621-hilbert-norm-crosscheck"),
        ("preregistration_622.json", "HC-622-hodge-gap-map"),
    ):
        preg = json.loads((ROOT / "research" / "registries" / name).read_text())
        if preg["id"] != expected or preg["status"] != "open":
            fail(name)
        if preg.get("cycle_constructed") is not False:
            fail(f"{name} cycle")
    preg623 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_623.json").read_text()
    )
    if preg623["id"] != "HC-623-disc64-second-charpoly-wk-cycle" or preg623["status"] != "open":
        fail("preregistration 623")
    ledger = (ROOT / "research" / "notes" / "theorem_gap_ledger.md").read_text().lower()
    if "gap map" not in ledger and "gap-map" not in ledger:
        fail("ledger")
    print("literature: gap map locked; 103/123/404/202; HC-619..622 stay open")


def main() -> None:
    gap_map()
    literature_and_regression()
    print("ALL_622_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
