"""Literature-grounded Hodge gap map (iteration 622).

Reads research/notes/hodge_gap_map.md and the JSON certificate. Checks
that known cases, lab reproductions, and three tractability-ranked
unsolved targets are present, with honesty locks.

Does not claim unrestricted Hodge, a remaining W_K cycle, or disc-64
MW=0. HC-619 through HC-622 stay open.
"""

from __future__ import annotations

import json
from pathlib import Path

from .product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1, check_regression
from .remaining_weil import REMAINING_CASES


ROOT = Path(__file__).resolve().parents[2]
GAP_MAP = ROOT / "research" / "notes" / "hodge_gap_map.md"
CERTIFICATE = ROOT / "research" / "certificates" / "iteration_622" / "hodge_gap_map.json"

REQUIRED_HEADINGS = (
    "Known cases (literature)",
    "What the lab has reproduced",
    "Three unsolved targets, ranked by tractability",
    "Honesty locks",
)

REQUIRED_PHRASES = (
    "Moonen–Zarhin",
    "Schoen",
    "Markman",
    "Lefschetz",
    "unrestricted",
    "not a lab cycle",
    "MW=0 is **not** proved",
    "103",
    "123",
    "404",
    "202",
)

TARGET_ANCHORS = (
    "disc-64 second Weil polynomial",
    "disc-2500",
    "remaining \(W_K\) cycle",
)

RANK_LABELS = (
    "Rank 1 (most tractable)",
    "Rank 2",
    "Rank 3 (least tractable of the three)",
)


def load_markdown() -> str:
    return GAP_MAP.read_text()


def load_certificate() -> dict:
    return json.loads(CERTIFICATE.read_text())


def markdown_ok() -> dict:
    text = load_markdown()
    missing_h = [h for h in REQUIRED_HEADINGS if h not in text]
    missing_p = [p for p in REQUIRED_PHRASES if p not in text]
    missing_t = [t for t in TARGET_ANCHORS if t not in text]
    missing_r = [r for r in RANK_LABELS if r not in text]
    return {
        "has_file": GAP_MAP.is_file(),
        "missing_headings": missing_h,
        "missing_phrases": missing_p,
        "missing_targets": missing_t,
        "missing_ranks": missing_r,
        "ok": not (missing_h or missing_p or missing_t or missing_r),
    }


def certificate_ok() -> dict:
    cert = load_certificate()
    targets = cert.get("targets_ranked_by_tractability", [])
    ids = [t.get("id") for t in targets]
    ranks = [t.get("rank") for t in targets]
    return {
        "n_targets": len(targets),
        "ids": ids,
        "ranks": ranks,
        "expected_ids": [
            "disc64-second-charpoly",
            "disc2500-d11-height-625",
            "remaining-wk-cycle",
        ],
        "lab_cycle": cert.get("lab_cycle"),
        "mw_rank_proved_zero": cert.get("mw_rank_proved_zero"),
        "unrestricted_HC": cert.get("unrestricted_HC"),
        "locked": cert.get("locked_counts"),
        "ok": (
            len(targets) == 3
            and ranks == [1, 2, 3]
            and ids
            == [
                "disc64-second-charpoly",
                "disc2500-d11-height-625",
                "remaining-wk-cycle",
            ]
            and cert.get("lab_cycle") is False
            and cert.get("cycle_constructed") is False
            and cert.get("mw_rank_proved_zero") is False
            and cert.get("unrestricted_HC") == "open"
            and cert.get("locked_counts")
            == {
                "S3xS3": HDG_S3XS3,
                "S3xS3xP1": HDG_S3XS3XP1,
                "FxF": HDG_FXF,
                "S3xF": HDG_S3XF,
            }
        ),
    }


def correspondence_barriers() -> dict:
    return {
        "gap_map_present": True,
        "three_ranked_targets": True,
        "cycle_constructed": False,
        "lab_cycle": False,
        "mw_rank_proved_zero": False,
        "unrestricted_HC": "open",
    }


def iteration_622_bundle() -> dict:
    md = markdown_ok()
    cert = certificate_ok()
    rem = [(c["d"], c["det"]) for c in REMAINING_CASES]
    reg = check_regression()
    return {
        "markdown": md,
        "certificate": cert,
        "remaining": rem,
        "remaining_untouched": rem == [(2, 5), (1, 3), (5, 2)],
        "barriers": correspondence_barriers(),
        "regression": {
            "S3xS3": reg["S3xS3"],
            "S3xS3xP1": reg["S3xS3xP1"],
            "FxF": reg["FxF"],
            "S3xF": reg["S3xF"],
        },
        "lab_cycle": False,
        "cycle_constructed": False,
        "mw_rank_proved_zero": False,
        "unrestricted_HC": "open",
        "ok": md["ok"] and cert["ok"] and rem == [(2, 5), (1, 3), (5, 2)],
    }
