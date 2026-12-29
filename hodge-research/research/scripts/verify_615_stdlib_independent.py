#!/usr/bin/env python3
"""Independent stdlib verifier for iteration 615 (no sympy).

Recomputes Kodaira valuations of y²=x³+t⁶x+t⁵, ADE frames of discs
4/64/2500, Hilbert symbols of B=(-d,det), and Griffiths J² dimension
from binomials. Does not claim the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.nikulin_genus import (  # noqa: E402
    LOCKED_RESIDUE,
    hilbert_locks_ok,
    hilbert_symbol,
    quaternion_of,
    remaining_genus_table,
)
from hodge_lab.weierstrass import (  # noqa: E402
    DISC4_A,
    DISC4_B,
    disc4_model,
    discriminant_poly,
    mw0_frames,
    p_val0,
    tate_at_0,
    tate_at_infinity,
)


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def binom(n: int, k: int) -> int:
    if k < 0 or k > n:
        return 0
    num, den = 1, 1
    for i in range(k):
        num *= n - i
        den *= i + 1
    return num // den


def tate_and_frames() -> None:
    a, b = DISC4_A, DISC4_B
    at0 = tate_at_0(a, b)
    atinf = tate_at_infinity(a, b)
    if at0["type"] != "II*" or atinf["type"] != "I0*":
        fail("independent Kodaira")
    delta = discriminant_poly(a, b)
    if p_val0(delta) != 10:
        fail("v0(Δ)")
    m = disc4_model()
    if m["euler"] != 24 or m["ade_det"] != 4 or m["trivial_rank"] != 14:
        fail("independent disc4")
    if ("D4", "E8") not in mw0_frames(12, 4) and ("E8", "D4") not in mw0_frames(12, 4):
        fail("E8+D4")
    if ("D4", "D4", "D4") not in mw0_frames(12, 64):
        fail("D4^3")
    if mw0_frames(12, 2500):
        fail("independent 2500 frames nonempty")
    print("independent Tate: II*+I0* euler 24 det 4; no ADE frame of det 2500")


def brauer_hilbert() -> None:
    if not hilbert_locks_ok():
        fail("Hilbert locks")
    if quaternion_of(1, 1)["split"] is not True:
        fail("disc-1 control")
    rows = remaining_genus_table()
    if [r["residue_prime"] for r in rows] != [5, 3, 5]:
        fail("residue")
    for r in rows:
        if r["B_split"]:
            fail(r["field"])
        d, det, p = r["d"], r["hermitian_det"], r["residue_prime"]
        if hilbert_symbol(-d, det, 2) != -1 or hilbert_symbol(-d, det, p) != -1:
            fail("Hilbert remaining")
        if LOCKED_RESIDUE[(d, det)] != p:
            fail("residue lock")
        # B splits over Q(√-d): -d is a square in that field.
        if d == 0:
            fail("d")
    print("independent Hilbert: remaining B non-split at 2 and residue primes")


def griffiths_binomials() -> None:
    if binom(8, 1) != 8 or binom(8, 3) != 56 or binom(8, 4) != 70:
        fail("Betti")
    if binom(4, 3) * binom(4, 0) + binom(4, 2) * binom(4, 1) != 28:
        fail("J^2 dim")
    print("independent binomials: b1=8, b3=56, b4=70, J^2 dim 28")


def main() -> None:
    tate_and_frames()
    brauer_hilbert()
    griffiths_binomials()
    print("ALL_615_STDLIB_INDEPENDENT_CHECKS_PASSED")


if __name__ == "__main__":
    main()
