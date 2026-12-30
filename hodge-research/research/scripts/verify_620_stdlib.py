#!/usr/bin/env python3
"""Iteration 620 stdlib: four-factor Künneth support of W_K.

Unrestricted Hodge is not claimed. Disc-64 MW=0 is not claimed.
Remaining W_K is not a lab cycle. HC-619 and HC-620 stay open.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.literature import literature_locks, registry_consistent  # noqa: E402
from hodge_lab.weil_type import disc1_identity  # noqa: E402
from hodge_lab.wk_kuneth_support import (  # noqa: E402
    LOCKED_N_TERMS,
    SEARCH_BOUND,
    certificate_matches_store,
    correspondence_barriers,
    iteration_620_bundle,
)


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def lemma() -> None:
    bundle = iteration_620_bundle()
    if not bundle["all_full_support"] or not bundle["remaining_full_support"]:
        fail("support")
    if not bundle["n_terms_locked"] or LOCKED_N_TERMS != 8:
        fail("n_terms")
    if not bundle["search_ok"] or SEARCH_BOUND != 70:
        fail("search")
    if bundle["search"]["counterexample_found"]:
        fail("counterexample")
    if bundle["search"]["vectors_scanned"] != 70 * 6 * 2:
        fail("scanned")
    if not bundle["hom_cups_full"] or bundle["lemma"]["separates_remaining_from_disc1"]:
        fail("honesty cups")
    if not bundle["remaining_untouched"]:
        fail("remaining")
    b = correspondence_barriers()
    if b["lab_cycle"] or b["cycle_constructed"] or b["mw_rank_proved_zero"]:
        fail("barriers")
    if b["separates_remaining_from_disc1"] or b["counterexample_found"]:
        fail("barriers honesty")
    print("lemma: W_K full 4-factor support d=1,2,3,5,7,11; 8 terms; proj=0; no counterexample in 70")


def literature_and_regression() -> None:
    if not registry_consistent():
        fail("literature registry")
    locks = literature_locks()
    if locks["unrestricted_HC"] != "open" or locks["lab_cycle_remaining_weil"] is not False:
        fail("scope")
    ident = disc1_identity()
    if not ident["vectors_equal"] or ident["rank"] != 2:
        fail("disc=1")
    bundle = iteration_620_bundle()
    if bundle["unrestricted_HC"] != "open" or bundle["lab_cycle"]:
        fail("bundle scope")
    if bundle["regression"]["S3xS3"] != 103 or bundle["regression"]["S3xF"] != 202:
        fail("locked counts")
    if bundle["regression"]["S3xS3xP1"] != 123 or bundle["regression"]["FxF"] != 404:
        fail("123/404")
    if not certificate_matches_store():
        fail("certificate")
    stored = json.loads(
        (ROOT / "research" / "certificates" / "iteration_620" / "wk_kuneth_support.json").read_text()
    )
    if stored["mw_rank_proved_zero"] is not False or stored["lab_cycle"] is not False:
        fail("certificate MW/cycle")
    if stored["counterexample_found"] is not False or stored["n_terms"] != 8:
        fail("certificate lemma")
    if stored["unrestricted_HC"] != "open":
        fail("certificate HC")
    barrier = json.loads((ROOT / "research" / "registries" / "barriers.json").read_text())
    ids = [e["id"] for e in barrier["entries"]]
    if "wk-kuneth-support-not-a-cycle" not in ids:
        fail("support barrier")
    if any(e.get("counterexample_to_HC") for e in barrier["entries"]):
        fail("barrier HC")
    preg619 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_619.json").read_text()
    )
    if preg619["id"] != "HC-619-disc64-second-charpoly-wk-cycle" or preg619["status"] != "open":
        fail("preregistration 619 lock")
    preg620 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_620.json").read_text()
    )
    if preg620["id"] != "HC-620-wk-kuneth-support" or preg620["status"] != "open":
        fail("preregistration 620 lock")
    if preg620["cycle_constructed"] is not False:
        fail("620 cycle")
    preg621 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_621.json").read_text()
    )
    if preg621["id"] != "HC-621-hilbert-norm-crosscheck" or preg621["status"] != "open":
        fail("preregistration 621")
    ledger = (ROOT / "research" / "notes" / "theorem_gap_ledger.md").read_text().lower()
    if "künneth" not in ledger and "kunneth" not in ledger:
        fail("ledger")
    if "four-factor" not in ledger and "4-factor" not in ledger:
        fail("ledger support")
    print("literature: Künneth support lemma; 103/123/404/202; HC-619 and HC-620 stay open")


def main() -> None:
    lemma()
    literature_and_regression()
    print("ALL_620_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
