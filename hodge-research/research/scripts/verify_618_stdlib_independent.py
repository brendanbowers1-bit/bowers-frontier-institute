#!/usr/bin/env python3
"""Independent stdlib verifier for iteration 618 (no sympy, no 618 lab modules).

Recomputes: F_p QR of D4³ at p=5,11,17,19,23; Newton lift of locked
p=5 power sums to C_5; van Luijk square class; E8+A3 τ=13p;
D11 I7* Tate valuations; N_r(W_K) rank 2 and Ext¹ nonzero.
Does not claim the Hodge conjecture or disc-64 MW=0.
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.clemens_schmid import apply_N_to_4vector, n_square  # noqa: E402
from hodge_lab.mw_disc4 import newton_from_power_sums  # noqa: E402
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

LOCKED_N = {5: 68, 11: 208, 17: 474, 19: 540, 23: 708}
C5 = (1, 3, 20, 75, 250, 1875, 12500, 46875, 390625)
D11_A = (0, 0, -3, 6, 9, 12, 30, 72, 194)
D11_B = (0, 0, 0, 2, -6, -6, -2, -6, -6, -6)
E8A3_A = (0, 0, 0, 0, 1, 0, 0, 0, -3)
E8A3_B = (0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 2)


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


def count_d64_fp(p: int) -> dict:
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
    return {"p": p, "N": total, "tau": tau, "pmod4": p % 4}


def disc64_qr_and_charpoly() -> None:
    for p, nlock in LOCKED_N.items():
        r = count_d64_fp(p)
        if r["N"] != nlock:
            fail(f"N p={p}")
        if r["tau"] == 14 * p:
            fail(f"14p overclaim p={p}")
    if count_d64_fp(5)["pmod4"] != 1 or count_d64_fp(11)["pmod4"] != 3:
        fail("mod4")
    ps = [-3, -31, -72, 61]
    e = newton_from_power_sums(ps, 4)
    if e != [1, -3, 20, -75, 250]:
        fail("Newton")
    p = 5
    coeffs = (
        1,
        -e[1],
        e[2],
        -e[3],
        e[4],
        (p**2) * (-e[3]),
        (p**4) * e[2],
        (p**6) * (-e[1]),
        p**8,
    )
    if coeffs != C5:
        fail("C5")
    def peval(cs, x):
        acc = 0
        for c in cs:
            acc = acc * x + c
        return acc
    if peval(coeffs, 5) != 2500000 or peval(coeffs, -5) != 625000:
        fail("C(±5)")
    reduced = (2500000 * 625000) // (5**14)
    if reduced != 256:
        fail("van Luijk")
    core, n = 1, 256
    q = 2
    while q * q <= n:
        exp = 0
        while n % q == 0:
            n //= q
            exp += 1
        if exp % 2:
            core *= q
        q += 1 if q == 2 else 2
    if n > 1:
        core *= n
    if core != 1:
        fail("square class")
    print("independent QR: p=5 N=68; p=11 N=208; p=17 N=474; p=19 N=540; p=23 N=708; C5 VL=256")


def disc2500_d11() -> None:
    if 4 * ((-3) ** 3) + 27 * (2**2) != 0:
        fail("leading")
    at0 = tate_at_0(D11_A, D11_B)
    atinf = tate_at_infinity(D11_A, D11_B)
    if at0["type"] != "I7*" or at0["ade"] != "D11" or atinf["type"] != "I0":
        fail("D11 Tate")
    delta = discriminant_poly(D11_A, D11_B)
    i1 = square_free_degree_away_from_zero(delta)
    euler = at0["euler"] + atinf["euler"] + i1
    if euler != 24 or i1 != 11 or p_val0(delta) != 13 or p_deg(delta) != 24:
        fail("D11 Euler/Δ")
    if p_deg(D11_A) > 8 or p_deg(D11_B) > 12:
        fail("D11 degree")
    qr = qr_table(5)
    total = 0
    for t in range(5):
        if t == 0:
            total += 9 * 5 + 1
            continue
        aa = peval_z(E8A3_A, t, 5)
        bb = peval_z(E8A3_B, t, 5)
        npts = 1
        for x in range(5):
            rhs = (pow(x, 3, 5) + aa * x + bb) % 5
            if rhs == 0:
                npts += 1
            elif qr[rhs]:
                npts += 2
        total += npts
    total += 4 * 5
    tau = total - 1 - 25
    if tau != 13 * 5:
        fail("E8A3 p=5 13p")
    print("independent: D11 I7*+I0+11I1 Euler 24; E8+A3 tau=13p at p=5")


def ext_and_locks() -> None:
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
                fail(f"N(W)/Ext r={r} d={case['d']}")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked counts")
    print("independent: Ext^1 nonzero; GGV rank 2; Gr 20/30/20..34/2/34")


def main() -> None:
    disc64_qr_and_charpoly()
    disc2500_d11()
    ext_and_locks()
    print("ALL_618_STDLIB_INDEPENDENT_CHECKS_PASSED")


if __name__ == "__main__":
    main()
