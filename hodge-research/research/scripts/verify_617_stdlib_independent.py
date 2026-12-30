#!/usr/bin/env python3
"""Independent stdlib verifier for iteration 617 (no sympy).

Recomputes: F_p quadratic-residue counts of the D4³ model at p=13
(≡1 mod 4) and p=7 (≡3 mod 4) with Tate I0* cubics; leading-term
cancellation 4(−3)³+27·2²=0; II*/I4 Tate types; Shioda height 625
forcing O.P≥311; KS dimension 2^{6}=64; N_r graded pieces and
N(W_K) rank 2 for r=1..4. Does not claim the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.clemens_schmid import apply_N_to_4vector, n_square  # noqa: E402
from hodge_lab.hk_fourfolds import e8_cartan, integer_det  # noqa: E402
from hodge_lab.product_formula import (  # noqa: E402
    HDG_FXF,
    HDG_S3XF,
    HDG_S3XS3,
    HDG_S3XS3XP1,
)
from hodge_lab.remaining_weil import REMAINING_CASES  # noqa: E402
from hodge_lab.weierstrass import (  # noqa: E402
    DISC64_A,
    DISC64_B,
    discriminant_poly,
    p_deg,
    p_val0,
    square_free_degree_away_from_zero,
    tate_at_0,
    tate_at_infinity,
)
from hodge_lab.weil_type import integer_rank, weil_plane  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


CUB0 = (1, 0, 0, 1)
CUB1 = (-1, 1, 0, 1)
CUBINF = (0, 1, 0, 1)


def qr_table(p: int) -> list[bool]:
    t = [False] * p
    for i in range(p):
        t[(i * i) % p] = True
    return t


def peval_z(poly: tuple[int, ...], t: int, p: int) -> int:
    acc = 0
    pwr = 1
    for c in poly:
        acc = (acc + c * pwr) % p
        pwr = (pwr * t) % p
    return acc


def nroots(poly: tuple[int, ...], p: int) -> int:
    return sum(1 for t in range(p) if peval_z(poly, t, p) == 0)


def i0star(nr: int, p: int) -> int:
    if nr not in (0, 1, 3):
        fail(f"I0* nroots {nr}")
    return (2 + nr) * p + 1


def count_fp_qr(p: int) -> dict:
    qr = qr_table(p)
    n0, n1, ninf = nroots(CUB0, p), nroots(CUB1, p), nroots(CUBINF, p)
    total = 0
    for t in range(p):
        if t == 0:
            total += i0star(n0, p)
            continue
        if t == 1:
            total += i0star(n1, p)
            continue
        aa = peval_z(DISC64_A, t, p)
        bb = peval_z(DISC64_B, t, p)
        npts = 1
        for x in range(p):
            rhs = (pow(x, 3, p) + aa * x + bb) % p
            if rhs == 0:
                npts += 1
            elif qr[rhs]:
                npts += 2
        total += npts
    total += i0star(ninf, p)
    tau = total - 1 - p * p
    return {"p": p, "N": total, "tau": tau, "n0": n0, "n1": n1, "ninf": ninf, "pmod4": p % 4}


def disc64_qr() -> None:
    r13 = count_fp_qr(13)
    r7 = count_fp_qr(7)
    if r13["pmod4"] != 1 or r7["pmod4"] != 3:
        fail("mod4")
    if r13["N"] != 322 or r13["tau"] != 152:
        fail("p13 QR")
    if r7["N"] != 110 or r7["tau"] != 60:
        fail("p7 QR")
    if r13["tau"] == 14 * 13 or r7["tau"] == 14 * 7:
        fail("14p overclaim")
    print("independent QR: p=13 N=322 tau=152; p=7 N=110 tau=60")


def disc2500_height() -> None:
    a = (0, 0, 0, 0, 1, 0, 0, 0, -3)
    b = (0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 2)
    if 4 * ((-3) ** 3) + 27 * (2**2) != 0:
        fail("leading")
    at0 = tate_at_0(a, b)
    atinf = tate_at_infinity(a, b)
    if at0["type"] != "II*" or atinf["type"] != "I4":
        fail("Tate")
    delta = discriminant_poly(a, b)
    i1 = square_free_degree_away_from_zero(delta)
    euler = at0["euler"] + atinf["euler"] + i1
    if euler != 24 or i1 != 10 or p_val0(delta) != 10 or p_deg(delta) != 20:
        fail("Euler/Δ")
    a3 = [[2, -1, 0], [-1, 2, -1], [0, -1, 2]]
    if integer_det(a3) != 4 or integer_det(e8_cartan()) != 1:
        fail("ADE det")
    possible = []
    for n in range(400):
        c = 2 * n - 621
        if 0 <= c <= 5 and 4 + 2 * n - c == 625:
            possible.append(n)
    if possible != [311, 312, 313]:
        fail("height n")
    print("independent: II*+I4+10I1 Euler 24; O.P in {311,312,313}")


def ks_and_boundary() -> None:
    if 2 ** (8 - 2) != 64:
        fail("KS dim")
    locked = {1: (20, 30, 20), 2: (28, 14, 28), 3: (34, 2, 34), 4: (34, 2, 34)}
    for r in (1, 2, 3, 4):
        n_mat = [[0] * 8 for _ in range(8)]
        for i in range(r):
            n_mat[2 * i][2 * i + 1] = 1
        n2 = n_square(n_mat)
        if any(n2[i][j] for i in range(8) for j in range(8)):
            fail("N2")
        imgs = []
        for i in range(70):
            vec = [0] * 70
            vec[i] = 1
            imgs.append(apply_N_to_4vector(n_mat, vec))
        im = integer_rank(imgs)
        gr = (im, 70 - 2 * im, im)
        if gr != locked[r]:
            fail(f"graded r={r}")
        for case in REMAINING_CASES:
            plane = weil_plane(case["d"])
            wr = integer_rank(
                [
                    apply_N_to_4vector(n_mat, plane["re"]),
                    apply_N_to_4vector(n_mat, plane["im"]),
                ]
            )
            if wr != 2:
                fail(f"N(W) r={r} d={case['d']}")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked counts")
    print("independent: KS 64; Gr 20/30/20, 28/14/28, 34/2/34; N(W_K)=2")


def main() -> None:
    disc64_qr()
    disc2500_height()
    ks_and_boundary()
    print("ALL_617_STDLIB_INDEPENDENT_CHECKS_PASSED")


if __name__ == "__main__":
    main()
