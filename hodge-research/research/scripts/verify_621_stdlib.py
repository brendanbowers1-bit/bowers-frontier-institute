#!/usr/bin/env python3
"""Iteration 621 stdlib: Hilbert vs exhaustive-norm; integer_rank vs sympy.

Unrestricted Hodge is not claimed. Disc-64 MW=0 is not claimed.
Remaining W_K is not a lab cycle. HC-619 through HC-621 stay open.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.hilbert_norm_crosscheck import (  # noqa: E402
    LOCKED_AGREEMENTS,
    certificate_matches_store,
    correspondence_barriers,
    iteration_621_bundle,
)
from hodge_lab.literature import literature_locks, registry_consistent  # noqa: E402
from hodge_lab.weil_type import disc1_identity  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def crosscheck() -> None:
    bundle = iteration_621_bundle()
    if not bundle["all_norms_agree"] or bundle["n_agreements"] != LOCKED_AGREEMENTS:
        fail("norms")
    if LOCKED_AGREEMENTS != 15:
        fail("15")
    if not bundle["all_ranks_agree"]:
        fail("ranks")
    if not bundle["residue_miss"]:
        fail("residue miss (2,10)")
    if bundle["sage_used"] or bundle["pari_used"] or bundle["magma_used"]:
        fail("CAS")
    if not bundle["remaining_untouched"]:
        fail("remaining")
    b = correspondence_barriers()
    if b["lab_cycle"] or b["cycle_constructed"] or b["mw_rank_proved_zero"]:
        fail("barriers")
    if b["sage_used"] or b["pari_used"] or b["magma_used"]:
        fail("barriers CAS")
    print("cross-check: 15/15 Hilbert vs is_q_norm; rank 2 vs sympy; (2,10) residue miss documented")


def literature_and_regression() -> None:
    if not registry_consistent():
        fail("literature registry")
    locks = literature_locks()
    if locks["unrestricted_HC"] != "open" or locks["lab_cycle_remaining_weil"] is not False:
        fail("scope")
    ident = disc1_identity()
    if not ident["vectors_equal"] or ident["rank"] != 2:
        fail("disc=1")
    bundle = iteration_621_bundle()
    if bundle["unrestricted_HC"] != "open" or bundle["lab_cycle"]:
        fail("bundle scope")
    if bundle["regression"]["S3xS3"] != 103 or bundle["regression"]["S3xF"] != 202:
        fail("locked counts")
    if bundle["regression"]["S3xS3xP1"] != 123 or bundle["regression"]["FxF"] != 404:
        fail("123/404")
    if not certificate_matches_store():
        fail("certificate")
    stored = json.loads(
        (
            ROOT
            / "research"
            / "certificates"
            / "iteration_621"
            / "hilbert_norm_crosscheck.json"
        ).read_text()
    )
    if stored["mw_rank_proved_zero"] is not False or stored["lab_cycle"] is not False:
        fail("certificate MW/cycle")
    if stored["n_agreements"] != 15 or stored["magma_used"] is not False:
        fail("certificate methods")
    if stored["unrestricted_HC"] != "open":
        fail("certificate HC")
    barrier = json.loads((ROOT / "research" / "registries" / "barriers.json").read_text())
    ids = [e["id"] for e in barrier["entries"]]
    if "hilbert-norm-crosscheck-not-a-cycle" not in ids:
        fail("crosscheck barrier")
    if any(e.get("counterexample_to_HC") for e in barrier["entries"]):
        fail("barrier HC")
    for name, expected in (
        ("preregistration_619.json", "HC-619-disc64-second-charpoly-wk-cycle"),
        ("preregistration_620.json", "HC-620-wk-kuneth-support"),
        ("preregistration_621.json", "HC-621-hilbert-norm-crosscheck"),
    ):
        preg = json.loads((ROOT / "research" / "registries" / name).read_text())
        if preg["id"] != expected or preg["status"] != "open":
            fail(name)
        if preg.get("cycle_constructed") is not False:
            fail(f"{name} cycle")
    preg622 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_622.json").read_text()
    )
    if preg622["id"] != "HC-622-hodge-gap-map" or preg622["status"] != "open":
        fail("preregistration 622")
    ledger = (ROOT / "research" / "notes" / "theorem_gap_ledger.md").read_text().lower()
    if "hilbert" not in ledger or "is_q_norm" not in ledger:
        fail("ledger")
    print("literature: Hilbert vs exhaustive-norm 15/15; 103/123/404/202; HC-619..621 stay open")


def main() -> None:
    crosscheck()
    literature_and_regression()
    print("ALL_621_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
