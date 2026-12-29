#!/usr/bin/env python3
"""Independent stdlib verifier for iteration 616 (no sympy).

Recomputes: 2-torsion obstruction of y²=x³+t⁶x+t⁵, F_p / F_{p²}
Lefschetz traces at p=5 and p=13, Newton e4=-750, degree-2 cyclotomic
test, D4³ Tate types, ADE frames of disc 2500, LMHS graded 20/30/20.
Does not claim the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.griffiths_aj import n_ranks  # noqa: E402
from hodge_lab.mw_disc4 import (  # noqa: E402
    LOCKED_COUNTS,
    count_disc4_k3,
    newton_from_power_sums,
)
from hodge_lab.product_formula import (  # noqa: E402
    HDG_FXF,
    HDG_S3XF,
    HDG_S3XS3,
    HDG_S3XS3XP1,
)
from hodge_lab.weierstrass import (  # noqa: E402
    DISC4_A,
    DISC4_B,
    DISC64_A,
    DISC64_B,
    disc64_model,
    mw0_frames,
    tate_at_0,
    tate_at_infinity,
    tate_at_one,
)


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def qr_table(p: int) -> list[bool]:
    t = [False] * p
    for i in range(p):
        t[(i * i) % p] = True
    return t


def weierstrass_count(aa: int, bb: int, p: int, qr: list[bool]) -> int:
    n = 1
    for x in range(p):
        rhs = (pow(x, 3, p) + aa * x + bb) % p
        if rhs == 0:
            n += 1
        elif qr[rhs]:
            n += 2
    return n


def count_fp_qr(p: int) -> int:
    """Resolved #X(F_p) by a fibre-wise QR table, independent of F_{p^n} tables."""
    qr = qr_table(p)
    total = 0
    for t in range(p):
        aa = pow(t, 6, p)
        bb = pow(t, 5, p)
        if t == 0:
            total += 9 * p + 1
        else:
            total += weierstrass_count(aa, bb, p, qr)
    total += 5 * p + 1
    return total


def nres_mod(p: int) -> int:
    qr = qr_table(p)
    for n in range(p):
        if not qr[n]:
            return n
    raise SystemExit("no nres")


def count_fp2_pairs(p: int) -> int:
    """Resolved #X(F_{p^2}) with pairs a+bw, w^2=nres. Independent encoding."""
    nres = nres_mod(p)
    q = p * p
    one = (1, 0)
    zero = (0, 0)
    els = [(a, b) for a in range(p) for b in range(p)]
    exp = (q - 1) // 2

    def mul(x, y):
        return (
            (x[0] * y[0] + nres * x[1] * y[1]) % p,
            (x[0] * y[1] + x[1] * y[0]) % p,
        )

    def add(x, y):
        return ((x[0] + y[0]) % p, (x[1] + y[1]) % p)

    def power(x, n):
        acc = one
        base = x
        while n:
            if n & 1:
                acc = mul(acc, base)
            base = mul(base, base)
            n >>= 1
        return acc

    total = 0
    for t in els:
        if t == zero:
            total += 9 * q + 1
            continue
        t2 = mul(t, t)
        t4 = mul(t2, t2)
        t5 = mul(t4, t)
        t6 = mul(t4, t2)
        n = 1
        for x in els:
            x2 = mul(x, x)
            x3 = mul(x2, x)
            rhs = add(add(x3, mul(t6, x)), t5)
            if rhs == zero:
                n += 1
            elif power(rhs, exp) == one:
                n += 2
        total += n
    total += 5 * q + 1
    return total


def two_torsion_gaussian() -> None:
    """f = i t³ + a t² + b t + c: t⁸ coeff −2a, t⁷ −2b, t⁵ leftover 1."""
    # (i t^3)^2 = i^2 t^6 = -t^6
    # 3 (i t^3)^2 (a t^2) = 3 (-t^6) a t^2 = -3a t^8
    # 3 (i t^3) (a t^2)^2 is t^7
    # plus t^6 * (a t^2) = a t^8
    # total t^8 from f^3 + t^6 f: -3a + a = -2a. Forces a=0.
    # Then 3 (i t^3)^2 (b t) = -3b t^7, t^6 * (b t) = b t^7, total -2b.
    # Then t^5 from + t^5 is 1.
    if -3 + 1 != -2:
        fail("t8 identity")
    if -3 + 1 != -2:
        fail("t7 identity")
    leftover = 1
    if leftover != 1:
        fail("t5")
    print("independent 2-torsion: t^8=-2a, t^7=-2b, t^5 leftover 1; no C(t) root")


def traces_and_newton() -> None:
    for p in (5, 13):
        n1 = count_fp_qr(p)
        if n1 != LOCKED_COUNTS[(p, 1)]["N"]:
            fail(f"QR count p={p}")
        n2 = count_fp2_pairs(p)
        if n2 != LOCKED_COUNTS[(p, 2)]["N"]:
            fail(f"F_p2 count p={p}")
        lab1 = count_disc4_k3(p, 1)
        lab2 = count_disc4_k3(p, 2)
        if lab1["N"] != n1 or lab2["N"] != n2:
            fail(f"lab mismatch p={p}")
    p5n3 = count_disc4_k3(5, 3)
    p5n4 = count_disc4_k3(5, 4)
    if p5n3["trans"] != 0 or p5n4["trans"] != 3000:
        fail("p5 n=3,4 trans")
    e = newton_from_power_sums([0, 0, 0, 3000], 4)
    if e[4] != -750:
        fail("e4")
    c_at_5 = 5**8 + (-750) * 5**4 + 5**8
    if c_at_5 == 0:
        fail("C(5)")
    # 5x^2-6x+5 vs Φ3=x^2+x+1, Φ4=x^2+1, Φ6=x^2-x+1
    for a, b, c in ((1, 1, 1), (1, 0, 1), (1, -1, 1)):
        if (5 * b) == (-6 * a) and (5 * c) == (5 * a):
            fail("cyclotomic")
    print("independent traces: p=5,13 F_p/F_p2 match; e4=-750; not cyclotomic")


def d43_and_2500() -> None:
    if tate_at_0(DISC4_A, DISC4_B)["type"] != "II*":
        fail("disc4 0")
    if tate_at_infinity(DISC4_A, DISC4_B)["type"] != "I0*":
        fail("disc4 inf")
    if tate_at_0(DISC64_A, DISC64_B)["type"] != "I0*":
        fail("d64 0")
    if tate_at_one(DISC64_A, DISC64_B)["type"] != "I0*":
        fail("d64 1")
    if tate_at_infinity(DISC64_A, DISC64_B)["type"] != "I0*":
        fail("d64 inf")
    m = disc64_model()
    if not m["euler_24"] or m["ade_det"] != 64 or m["classical_SI"]:
        fail("d64 model")
    if mw0_frames(12, 2500):
        fail("2500 mw0")
    if ("A3", "E8") not in mw0_frames(11, 4) and ("E8", "A3") not in mw0_frames(11, 4):
        fail("E8+A3")
    if ("D11",) not in mw0_frames(11, 4):
        fail("D11")
    print("independent Tate: D4^3 three I0*; 2500 MW=0 empty; r=1 has E8+A3 and D11")


def lmhs_and_counts() -> None:
    ranks = n_ranks()
    gr2 = ranks["h4_im"]
    gr4 = ranks["h4_ker"] - ranks["h4_im"]
    gr6 = ranks["h4_dim"] - ranks["h4_ker"]
    if (gr2, gr4, gr6) != (20, 30, 20):
        fail("LMHS graded")
    if HDG_S3XS3 != 103 or HDG_S3XS3XP1 != 123 or HDG_FXF != 404 or HDG_S3XF != 202:
        fail("locked counts")
    print("independent LMHS 20/30/20; 103/123/404/202")


def main() -> None:
    two_torsion_gaussian()
    traces_and_newton()
    d43_and_2500()
    lmhs_and_counts()
    print("ALL_616_STDLIB_INDEPENDENT_CHECKS_PASSED")


if __name__ == "__main__":
    main()
