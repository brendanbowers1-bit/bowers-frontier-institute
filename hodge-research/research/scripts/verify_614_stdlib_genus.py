#!/usr/bin/env python3
"""Third independent verifier: discriminant-form genus / Nikulin.

Stdlib only. No sympy. Imports only hodge_lab.nikulin_genus, which does
not import type13_cm, type13_embedding, remaining_mt, or van_geemen.

Covers the three remaining Weil members and the even type-(1,3) models
of discs 64, 4, 2500. Does not claim the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.nikulin_genus import (  # noqa: E402
    LOCKED_EVEN_DISCS,
    LOCKED_RESIDUE,
    correspondence_barriers,
    even_cm_invariants,
    hilbert_locks_ok,
    hilbert_symbol,
    iteration_614_genus_bundle,
    quaternion_of,
    remaining_genus_table,
)


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def hilbert_and_quaternion() -> None:
    if not hilbert_locks_ok():
        fail("Hilbert locks")
    if quaternion_of(1, 1)["split"] is not True:
        fail("disc-1 control should split")
    rows = remaining_genus_table()
    if [r["field"] for r in rows] != ["Q(sqrt(-2))", "Q(i)", "Q(sqrt(-5))"]:
        fail("roster")
    if [r["hermitian_det"] for r in rows] != [5, 3, 2]:
        fail("dets")
    if [r["residue_prime"] for r in rows] != [5, 3, 5]:
        fail("residue")
    for r in rows:
        if r["B_split"] or r["lab_cycle"] or r["even_is_weil_22"]:
            fail(r["field"])
        expected = LOCKED_RESIDUE[(r["d"], r["hermitian_det"])]
        if r["residue_prime"] != expected:
            fail("residue lock")
        if r["poincare_square_class"] != r["d"]:
            fail("Poincaré square-class is d")
        # Independent Hilbert of B=(-d, det) at the residue prime is -1.
        p = r["residue_prime"]
        if hilbert_symbol(-r["d"], r["hermitian_det"], p) != -1:
            fail(f"Hilbert at {p}")
        if hilbert_symbol(-r["d"], r["hermitian_det"], 2) != -1:
            fail("Hilbert at 2")
    print("independent Hilbert: remaining B non-split at 2 and residue primes")


def even_nikulin() -> None:
    locked = LOCKED_EVEN_DISCS
    if locked != {2: 64, 1: 4, 5: 2500}:
        fail("locked discs")
    for d in (1, 2, 5):
        model = even_cm_invariants(d)
        if not model["even"] or abs(model["abs_disc"]) != locked[d]:
            fail(f"even disc {d}")
        if model["signature"] != [2, 6]:
            fail("signature")
        if not model["nikulin_embeds"] or not model["nikulin_unique"]:
            fail("Nikulin")
        if model["is_remaining_weil"] or model["lab_cycle"]:
            fail("Weil leak")
    rows = remaining_genus_table()
    if [r["even_abs_disc"] for r in rows] != [64, 4, 2500]:
        fail("remaining even discs")
    if not all(r["nikulin_embeds"] and r["nikulin_unique"] for r in rows):
        fail("remaining Nikulin")
    barriers = correspondence_barriers()
    if not barriers["hilbert_locks"] or not barriers["none_B_split"]:
        fail("genus barriers Hilbert")
    if not barriers["all_nikulin"] or not barriers["even_discs_match_lock"]:
        fail("genus Nikulin lock")
    if barriers["lab_cycle"] or barriers["produces_weil_22_cycle"]:
        fail("cycle")
    bundle = iteration_614_genus_bundle()
    if bundle["unrestricted_HC"] != "open" or bundle["lab_cycle"]:
        fail("bundle")
    if bundle["even_discs"] != [64, 4, 2500]:
        fail("bundle discs")
    print("independent Nikulin: discs 64/4/2500, unique embeddings, not Weil (2,2)")


def main() -> None:
    hilbert_and_quaternion()
    even_nikulin()
    print("ALL_614_STDLIB_GENUS_CHECKS_PASSED")


if __name__ == "__main__":
    main()
