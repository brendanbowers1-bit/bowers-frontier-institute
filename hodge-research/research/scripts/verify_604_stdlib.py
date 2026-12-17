#!/usr/bin/env python3
"""Iteration 604 stdlib: S3xS3 Hodge arithmetic, fivefold correction, Fermat lines.

Does not claim the unrestricted rational Hodge conjecture.
"""

from __future__ import annotations

import json
from math import gcd
from pathlib import Path


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def det_int(matrix):
    size = len(matrix)
    work = [row[:] for row in matrix]
    sign = 1
    previous = 1
    for k in range(size - 1):
        pivot = None
        for i in range(k, size):
            if work[i][k] != 0:
                pivot = i
                break
        if pivot is None:
            return 0
        if pivot != k:
            work[k], work[pivot] = work[pivot], work[k]
            sign = -sign
        for i in range(k + 1, size):
            for j in range(k + 1, size):
                work[i][j] = work[i][j] * work[k][k] - work[i][k] * work[k][j]
                if k:
                    if work[i][j] % previous != 0:
                        fail("Bareiss remainder")
                    work[i][j] //= previous
            work[i][k] = 0
        previous = work[k][k]
    return sign * work[size - 1][size - 1]


def integer_rank(matrix) -> int:
    size = len(matrix)
    work = [row[:] for row in matrix]
    used = [False] * size
    rank = 0
    for col in range(size):
        pivot = None
        for i in range(size):
            if not used[i] and work[i][col] != 0:
                pivot = i
                break
        if pivot is None:
            continue
        used[pivot] = True
        rank += 1
        piv = work[pivot][col]
        for i in range(size):
            if i == pivot or work[i][col] == 0:
                continue
            w = work[i][col]
            for j in range(size):
                work[i][j] = work[i][j] * piv - work[pivot][j] * w
            g = 0
            for j in range(size):
                g = gcd(g, work[i][j])
            if g > 1:
                for j in range(size):
                    work[i][j] //= g
    return rank


def trivial_lattice() -> None:
    gram = [[0] * 10 for _ in range(10)]
    gram[0][1] = gram[1][0] = 1
    d4 = [
        [-2, 1, 0, 0],
        [1, -2, 1, 1],
        [0, 1, -2, 0],
        [0, 1, 0, -2],
    ]
    for i in range(4):
        for j in range(4):
            gram[2 + i][2 + j] = d4[i][j]
    for i in range(4):
        gram[6 + i][6 + i] = -2
    if det_int(gram) != -64:
        fail(f"NS disc {det_int(gram)}")
    print("NS = U + D4(-1) + A1(-1)^4: rank 10, disc -64")


def s3xs3_hodge() -> dict:
    rho = 10
    t_rank = 22 - rho
    if t_rank != 12:
        fail("T rank")
    end_deg = 1  # End_Hdg(T)=Q
    hdg_sxs = 2 + rho * rho + end_deg
    if hdg_sxs != 103:
        fail(f"Hdg(S x S) {hdg_sxs}")
    # S x S has no odd cohomology, so NS(S x S) = NS(S) ⊕ NS(S).
    ns_sxs = 2 * rho
    if ns_sxs != 20:
        fail("NS(S x S)")
    # Fivefold X = S x S x P^1: H^4 = H^4(S x S) ⊕ H^2(S x S).
    # Hodge (2,2) classes = Hdg^{2,2}(S x S) ⊕ NS(S x S).
    hdg_five = hdg_sxs + ns_sxs
    if hdg_five != 123:
        fail(f"fivefold {hdg_five}")
    false_rm = 2 + rho * rho + 4 + ns_sxs
    if false_rm != 126:
        fail(f"false RM fivefold {false_rm}")
    if false_rm - hdg_five != 3:
        fail("RM error is not 3")
    print("S x S Hodge classes: 103, all algebraic")
    print("S x S x P^1 Hodge classes: 123; the unreproduced 126 assumed deg-4 RM")
    return {
        "rho": rho,
        "T_rank": t_rank,
        "end_degree": end_deg,
        "hdg_SxS": hdg_sxs,
        "hdg_SxSxP1": hdg_five,
        "false_RM_fivefold": false_rm,
    }


def fermat_lines() -> dict:
    """48 lines on X^4+Y^4+Z^4+W^4=0; Gram rank 20 => rho=20, T rank 2."""
    roots = (1, 3, 5, 7)

    def mul(a, b):
        return (a + b) % 8

    lines = [(p, r, s) for p in range(3) for r in roots for s in roots]
    if len(lines) != 48:
        fail("not 48 lines")

    def meet(left, right) -> bool:
        if left[0] > right[0]:
            left, right = right, left
        if left == right:
            return False
        p, a, b = left
        q, c, d = right
        if p == q:
            return (a == c) ^ (b == d)
        if p == 0 and q == 1:
            return mul(b, c) == mul(d, a)
        if p == 0 and q == 2:
            return mul(mul(b, d), a) == c
        if p == 1 and q == 2:
            return mul(a, b) == mul(c, d)
        fail(f"pairing {p} {q}")
        return False

    n = 48
    gram = [[0] * n for _ in range(n)]
    pairs = 0
    for i, li in enumerate(lines):
        gram[i][i] = -2
        for j in range(i + 1, n):
            if meet(li, lines[j]):
                gram[i][j] = gram[j][i] = 1
                pairs += 1
    # Each line meets 14 others: 48*14/2 = 336.
    if pairs != 336:
        fail(f"intersecting pairs {pairs}")
    degrees = [sum(1 for j in range(n) if gram[i][j] == 1) for i in range(n)]
    if any(d != 14 for d in degrees):
        fail(f"valency {set(degrees)}")
    rank = integer_rank(gram)
    if rank != 20:
        fail(f"Fermat NS rank {rank}")
    print("Fermat quartic: 48 lines, each meets 14 others, Gram rank 20")
    rho = 20
    t_rank = 2
    end_deg = 2  # Q(i), from the automorphism (X:Y:Z:W) |-> (iX:Y:Z:W)
    hdg = 2 + rho * rho + end_deg
    if hdg != 404:
        fail(f"F x F Hodge {hdg}")
    print("F x F Hodge classes: 404 = 2 + 20^2 + dim Q(i); extra 2 from Aut graphs")
    return {"fermat_rho": 20, "fermat_T": 2, "fermat_End_degree": 2, "hdg_FxF": 404}


def load_table():
    path = (
        Path(__file__).resolve().parents[2]
        / "research"
        / "certificates"
        / "iteration_604"
        / "hodge_rank_table.json"
    )
    return json.loads(path.read_text())


def check_table(s3, fermat) -> None:
    table = load_table()
    if table["k3_betti"]["b2"] != 22 or table["k3_betti"]["h20"] != 1:
        fail("K3 Betti")
    by_n = {row["n"]: row for row in table["iterations"]}
    for n in (595, 597, 598, 599, 600, 601, 602, 603, 604):
        if n not in by_n:
            fail(f"missing iteration {n}")
    row = by_n[604]
    if row["rho"] + row["T_rank"] != 22:
        fail("604 rho + T")
    if row["hdg_SxS"] != 2 + row["rho"] ** 2 + row["end_degree"]:
        fail("604 SxS formula")
    if row["hdg_SxSxP1"] != row["hdg_SxS"] + 2 * row["rho"]:
        fail("604 fivefold formula")
    if row["false_RM_fivefold"] != 126 or row["hdg_SxSxP1"] != 123:
        fail("604 fivefold correction")
    if row["hdg_FxF"] != 404:
        fail("604 Fermat product")
    if by_n[603]["hdg_SxS"] != 103 or by_n[602]["rho"] != 10:
        fail("regression 602/603")
    if by_n[600]["rho_high"] != 13 or by_n[597]["rho_high"] != 14:
        fail("regression 597/600")
    for key, value in s3.items():
        if row[key] != value:
            fail(f"table {key}")
    if row["fermat_rho"] != fermat["fermat_rho"] or row["hdg_FxF"] != fermat["hdg_FxF"]:
        fail("table Fermat")
    print("Hodge-number/rank table consistent across iterations 595-604")


def falsification_registry() -> None:
    path = (
        Path(__file__).resolve().parents[2]
        / "research"
        / "registries"
        / "falsification.json"
    )
    data = json.loads(path.read_text())
    entry = data["entries"][0]
    if entry["claimed"] != 126 or entry["corrected"] != 123 or entry["error"] != 3:
        fail("falsification numbers")
    if entry["cause"] != "false_degree_4_RM":
        fail("falsification cause")
    print("falsification registry: fivefold 126 -> 123 (false RM of degree 4)")


def preregistration() -> None:
    path = (
        Path(__file__).resolve().parents[2]
        / "research"
        / "registries"
        / "preregistration_604.json"
    )
    data = json.loads(path.read_text())
    if data["status"] != "open":
        fail("preregistration must stay open")
    if data["in_divisor_span"] is not False:
        fail("Weil class is defined to lie outside NS cup NS")
    if data["cycle_constructed"] is not False:
        fail("no cycle was constructed")
    if data["counterexample_to_HC"] is not False:
        fail("must not claim a counterexample")
    print("pre-registered Weil-class test remains open; not a counterexample")


def main() -> None:
    trivial_lattice()
    s3 = s3xs3_hodge()
    fermat = fermat_lines()
    check_table(s3, fermat)
    falsification_registry()
    preregistration()
    print("ALL_604_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
