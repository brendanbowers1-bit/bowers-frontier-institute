#!/usr/bin/env python3
"""Independent stdlib verifier for iteration 622 (no 622 lab module).

Re-reads the gap map markdown and JSON certificate for required
headings, three ranked targets, and honesty locks.
Does not claim the Hodge conjecture or disc-64 MW=0.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1  # noqa: E402
from hodge_lab.remaining_weil import REMAINING_CASES  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def main() -> None:
    text = (ROOT / "research" / "notes" / "hodge_gap_map.md").read_text()
    for heading in (
        "Known cases (literature)",
        "What the lab has reproduced",
        "Three unsolved targets, ranked by tractability",
        "Honesty locks",
    ):
        if heading not in text:
            fail(heading)
    for phrase in (
        "Moonen–Zarhin",
        "Schoen",
        "Markman",
        "Lefschetz",
        "Rank 1 (most tractable)",
        "Rank 2",
        "Rank 3 (least tractable of the three)",
        "disc-64 second Weil polynomial",
        "disc-2500",
        "unrestricted",
    ):
        if phrase not in text:
            fail(phrase)
    if "103" not in text or "123" not in text or "404" not in text or "202" not in text:
        fail("locked counts")
    cert = json.loads(
        (ROOT / "research" / "certificates" / "iteration_622" / "hodge_gap_map.json").read_text()
    )
    ids = [t["id"] for t in cert["targets_ranked_by_tractability"]]
    if ids != [
        "disc64-second-charpoly",
        "disc2500-d11-height-625",
        "remaining-wk-cycle",
    ]:
        fail("target ids")
    if cert["lab_cycle"] or cert["mw_rank_proved_zero"] or cert["unrestricted_HC"] != "open":
        fail("honesty")
    if cert["locked_counts"] != {
        "S3xS3": HDG_S3XS3,
        "S3xS3xP1": HDG_S3XS3XP1,
        "FxF": HDG_FXF,
        "S3xF": HDG_S3XF,
    }:
        fail("cert counts")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked")
    if [(c["d"], c["det"]) for c in REMAINING_CASES] != [(2, 5), (1, 3), (5, 2)]:
        fail("remaining")
    print("independent: gap map headings, 3 ranked targets, 103/123/404/202, honesty locks")
    print("ALL_622_STDLIB_INDEPENDENT_CHECKS_PASSED")


if __name__ == "__main__":
    main()
