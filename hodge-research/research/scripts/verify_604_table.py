#!/usr/bin/env python3
"""Recompute the Hodge-number/rank table for every iteration.

Fails if a stored row violates the K3 or product formulae, or if a later
iteration regresses a settled integer (rho, End degree, Hodge counts).
"""

from __future__ import annotations

import json
from pathlib import Path


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


ROOT = Path(__file__).resolve().parents[2]
TABLE = ROOT / "research" / "certificates" / "iteration_604" / "hodge_rank_table.json"


def hdg_product(rho: int, end_degree: int) -> int:
    return 2 + rho * rho + end_degree


def hdg_fivefold(rho: int, end_degree: int) -> int:
    return hdg_product(rho, end_degree) + 2 * rho


def main() -> None:
    table = json.loads(TABLE.read_text())
    betti = table["k3_betti"]
    if betti["b2"] != 22 or betti["h20"] != 1 or betti["h11"] != 20 or betti["h10"] != 0:
        fail("K3 Hodge numbers")

    rows = {row["n"]: row for row in table["iterations"]}
    expected_ids = [595, 597, 598, 599, 600, 601, 602, 603, 604]
    if sorted(rows) != expected_ids:
        fail(f"iteration ids {sorted(rows)}")

    # Upper bounds may only drop.
    highs = []
    for n in expected_ids:
        high = rows[n].get("rho_high", rows[n].get("rho"))
        if high is not None:
            highs.append((n, high))
    for (n0, h0), (n1, h1) in zip(highs, highs[1:]):
        if h1 > h0:
            fail(f"rho_high rose from {n0}:{h0} to {n1}:{h1}")

    # Settled rho=10 from 602 onward.
    for n in (602, 603, 604):
        row = rows[n]
        if row.get("rho") != 10 or row.get("T_rank") != 12:
            fail(f"settled Picard at {n}")
        if row["rho"] + row["T_rank"] != betti["b2"]:
            fail(f"rho + T != 22 at {n}")

    for n in (603, 604):
        row = rows[n]
        if row.get("End_Hdg") != "Q" or row.get("end_degree") != 1:
            fail(f"End_Hdg at {n}")
        if row["hdg_SxS"] != hdg_product(10, 1):
            fail(f"SxS at {n}")
        if row["hdg_SxSxP1"] != hdg_fivefold(10, 1):
            fail(f"fivefold at {n}")

    row = rows[604]
    if row["false_RM_fivefold"] != hdg_fivefold(10, 4):
        fail("false RM fivefold")
    if row["false_RM_fivefold"] - row["hdg_SxSxP1"] != 3:
        fail("fivefold error term")
    if row["fermat_rho"] + row["fermat_T"] != 22:
        fail("Fermat rho + T")
    if row["hdg_FxF"] != hdg_product(20, 2):
        fail("F x F")
    if row["fermat_End_degree"] != 2:
        fail("Fermat End degree")

    # 597-599 recorded rho_p=14; 600 cut the complex upper bound to 13.
    if rows[597]["rho_high"] != 14 or rows[600]["rho_high"] != 13:
        fail("van Luijk window")
    if rows[595]["rho_low"] != 10:
        fail("trivial lattice lower bound")

    print("recomputed Hodge-number/rank table: no regression")
    print("ALL_604_TABLE_CHECKS_PASSED")


if __name__ == "__main__":
    main()
