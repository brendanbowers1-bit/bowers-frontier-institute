#!/usr/bin/env python3
"""Iteration 619 stdlib: new CM fields, higher Hermitian discs, disc-4 products.

Unrestricted Hodge is not claimed. Disc-64 MW=0 is not claimed.
Remaining W_K is not a lab cycle. HC-619 second-charpoly stays open.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.higher_cm_family import (  # noqa: E402
    ALG_LOWER_D4XD4,
    EXTRA_HODGE_D4XD4,
    HDG_D4XF,
    HDG_D4XS3,
    HDG_D4XD4,
    certificate_matches_store,
    correspondence_barriers,
    iteration_619_bundle,
)
from hodge_lab.literature import literature_locks, registry_consistent  # noqa: E402
from hodge_lab.weil_type import disc1_identity  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def new_family() -> None:
    bundle = iteration_619_bundle()
    if not bundle["all_new_fields_ok"]:
        fail("new fields")
    if not bundle["all_next_ok"]:
        fail("next hermitian")
    if not bundle["all_split_ok"]:
        fail("split controls")
    if not bundle["remaining_untouched"]:
        fail("remaining")
    if not bundle["k3_ok"]:
        fail("k3 products")
    if not bundle["support_ok"]:
        fail("support")
    if not bundle["distinct_from_disc1"]["all_distinct_from_disc1"]:
        fail("distinct")
    k3 = bundle["k3_products"]
    if k3["D4xD4"] != HDG_D4XD4 or HDG_D4XD4 != 200:
        fail("200")
    if k3["D4xS3"] != HDG_D4XS3 or HDG_D4XS3 != 142:
        fail("142")
    if k3["D4xF"] != HDG_D4XF or HDG_D4XF != 282:
        fail("282")
    if k3["algebraic_lower_D4xD4"] != ALG_LOWER_D4XD4 or ALG_LOWER_D4XD4 != 198:
        fail("198")
    if k3["extra_hodge_D4xD4"] != EXTRA_HODGE_D4XD4 or k3["extra_algebraic_in_lab"]:
        fail("extra Hom")
    fields = {r["d"]: r for r in bundle["new_fields"]}
    if fields[7]["residue"] != 3 or fields[7]["hom_cups"] or fields[7]["split"]:
        fail("d=7")
    if fields[11]["residue"] != 11 or fields[11]["hom_cups"] or fields[11]["split"]:
        fail("d=11")
    nexts = {(r["d"], r["det"]): r for r in bundle["next_hermitian"]}
    if nexts[(1, 7)]["residue"] != 7 or not nexts[(1, 7)]["hom_cups_on_E4"]:
        fail("Qi det 7")
    if nexts[(1, 7)]["algebraic_on_generic"] or nexts[(1, 7)]["split"]:
        fail("Qi det 7 generic")
    if nexts[(2, 13)]["hom_cups_on_E4"] or nexts[(5, 8)]["hom_cups_on_E4"]:
        fail("higher remaining cups")
    b = correspondence_barriers()
    if b["lab_cycle"] or b["cycle_constructed"] or b["mw_rank_proved_zero"]:
        fail("barriers overclaim")
    if b["extra_d4_hom_algebraic_in_lab"] or b["unrestricted_HC"] != "open":
        fail("barriers scope")
    print("new family: Q(sqrt(-7)) disc 3 residue 3; Q(sqrt(-11)) disc 2 residue 11; D4 products 200/142/282")


def literature_and_regression() -> None:
    if not registry_consistent():
        fail("literature registry")
    locks = literature_locks()
    if locks["unrestricted_HC"] != "open" or locks["lab_cycle_remaining_weil"] is not False:
        fail("scope")
    ident = disc1_identity()
    if not ident["vectors_equal"] or ident["rank"] != 2:
        fail("disc=1")
    bundle = iteration_619_bundle()
    if bundle["unrestricted_HC"] != "open" or bundle["lab_cycle"]:
        fail("bundle scope")
    if bundle["regression"]["S3xS3"] != 103 or bundle["regression"]["S3xF"] != 202:
        fail("locked counts")
    if bundle["regression"]["S3xS3xP1"] != 123 or bundle["regression"]["FxF"] != 404:
        fail("123/404")
    if not certificate_matches_store():
        fail("certificate")
    stored = json.loads(
        (ROOT / "research" / "certificates" / "iteration_619" / "higher_cm_family.json").read_text()
    )
    if stored["mw_rank_proved_zero"] is not False or stored["lab_cycle"] is not False:
        fail("certificate MW/cycle")
    if stored["k3_products"]["D4xD4"] != 200 or stored["k3_products"]["extra_algebraic_in_lab"]:
        fail("certificate 200")
    if stored["unrestricted_HC"] != "open":
        fail("certificate HC")
    barrier = json.loads((ROOT / "research" / "registries" / "barriers.json").read_text())
    ids = [e["id"] for e in barrier["entries"]]
    if "higher-cm-not-remaining-cycle" not in ids:
        fail("higher-cm barrier")
    if any(e.get("counterexample_to_HC") for e in barrier["entries"]):
        fail("barrier HC")
    preg619 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_619.json").read_text()
    )
    if preg619["id"] != "HC-619-disc64-second-charpoly-wk-cycle" or preg619["status"] != "open":
        fail("preregistration 619 lock")
    if preg619["cycle_constructed"] is not False:
        fail("619 cycle")
    preg620 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_620.json").read_text()
    )
    if preg620["id"] != "HC-620-wk-kuneth-support" or preg620["status"] != "open":
        fail("preregistration 620")
    if preg620["cycle_constructed"] is not False:
        fail("620 cycle")
    ledger = ROOT / "research" / "notes" / "theorem_gap_ledger.md"
    text = ledger.read_text()
    low = text.lower()
    if "higher-disc" not in low or "disc-4 k3 product" not in low:
        fail("ledger")
    if "200" not in text or "142" not in text or "282" not in text:
        fail("ledger counts")
    if "not a lab cycle" not in low:
        fail("ledger honesty")
    print("literature: new CM fields / disc-4 products; 103/123/404/202; HC-619 stays open")


def main() -> None:
    new_family()
    literature_and_regression()
    print("ALL_619_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
