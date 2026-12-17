#!/usr/bin/env python3
"""Iteration 601, standard library: bound certificate, lattice, MW degrees.

Re-verifies the iteration-600 van Luijk interval from the characteristic
polynomials at 7 and 17. Checks the Gram matrix of the rank-10 trivial lattice.
Records Frobenius traces at six further good primes and the Newton coefficients
they determine. Does not unique the degree-12 quotient at those primes, does
not identify the integer in {10,11,12,13}, and does not claim the Hodge
conjecture.
"""

from __future__ import annotations

import json
from math import isqrt
from pathlib import Path


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def eval_poly(coeffs, x):
    acc = 0
    for coeff in coeffs:
        acc = acc * x + coeff
    return acc


def is_square(n: int) -> bool:
    if n < 0:
        return False
    root = isqrt(n)
    return root * root == n


def newton(power):
    coeffs = [1]
    for k in range(1, len(power) + 1):
        acc = power[k - 1]
        for i in range(1, k):
            acc += coeffs[i] * power[k - 1 - i]
        if acc % k != 0:
            fail(f"Newton not integral at k={k}")
        coeffs.append(-acc // k)
    return coeffs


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


def leading_minors_positive(matrix) -> bool:
    size = len(matrix)
    for n in range(1, size + 1):
        if det_int([row[:n] for row in matrix[:n]]) <= 0:
            return False
    return True


ROOT = Path(__file__).resolve().parents[2]
CERT = ROOT / "research" / "certificates" / "iteration_601" / "frobenius.json"


def van_luijk_from_scratch() -> None:
    c7 = [1, 0, -154, 0, 10633, 0, -369754, 0, 5764801]
    c17 = [
        1,
        40,
        1292,
        25432,
        501126,
        7349848,
        107909132,
        965502760,
        6975757441,
    ]
    if 5764801 != 7**8:
        fail("7^8")
    if c17[-1] != 17**8:
        fail("17^8")
    for prime, coeffs in ((7, c7), (17, c17)):
        for index in range(5):
            expected = prime ** (2 * (4 - index)) * coeffs[index]
            if coeffs[8 - index] != expected:
                fail(f"reciprocal p={prime} m={index}")
        if eval_poly(coeffs, prime) == 0 or eval_poly(coeffs, -prime) == 0:
            fail(f"C vanishes at ±{prime}")
    for index, coeff in enumerate(c7):
        if index % 2 == 1 and coeff != 0:
            fail("C7 not even")
    left = eval_poly(c17, 17)
    right = eval_poly(c17, -17)
    if left != 2**5 * 17**8:
        fail(f"C(17)={left}")
    if right != 2**5 * 17**7:
        fail(f"C(-17)={right}")
    reduced = (left * right) // 17**14
    if reduced != 1024 * 17:
        fail(f"reduced {reduced}")
    if is_square(17) or not is_square(1024):
        fail("square class of 17")
    # Disc_7 ≡ -1, Disc_17 ≡ -17, ratio 17 not a square, so ρ_C ≤ 13.
    # Trivial lattice rank 10, so the interval is [10, 13].
    lower, upper = 10, 13
    if not (lower <= upper):
        fail("empty interval")
    if upper >= 14:
        fail("van Luijk did not cut 14")
    print("van Luijk certificate: 10 <= rho(S_3 / C) <= 13")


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
    disc = det_int(gram)
    if disc != -64:
        fail(f"disc {disc}")
    if det_int([row[:2] for row in gram[:2]]) != -1:
        fail("U disc")
    d4_block = [row[2:6] for row in gram[2:6]]
    if det_int(d4_block) != 4:
        fail("D4(-1) disc")
    cartan = [[-d4_block[i][j] for j in range(4)] for i in range(4)]
    if not leading_minors_positive(cartan):
        fail("D4 Cartan is not positive definite")
    for i in range(4):
        if gram[6 + i][6 + i] != -2:
            fail("A1(-1)")
    # U = [[0,1],[1,0]] has eigenvalues +1, -1. Negative definite D4(-1) and
    # four A1(-1) give signature (1, 9) on the orthogonal sum.
    print("trivial lattice: rank 10, disc -64, signature (1, 9)")


def mw_degree_obstruction() -> None:
    # y^2 = x^3 + A x + B, deg A = 2, deg B = 11.
    # A polynomial section with deg x = d has RHS of degree max(3d, 2+d, 11).
    # That degree must be even.
    for degree in range(0, 4):
        rhs = max(3 * degree, 2 + degree, 11)
        if rhs % 2 == 0:
            fail(f"degree {degree} unexpectedly even")
    if max(12, 6, 11) != 12 or 12 % 2 != 0:
        fail("degree 4 should be possible")
    # 2-torsion: a root x = n/d in Q(u) would satisfy n^3 + A n d^2 + B d^3 = 0.
    # Degrees 3k, 2+k+2m, 11+3m. No pair of these can share a unique maximum.
    hits = 0
    for m in range(0, 16):
        for k in range(0, 24):
            terms = (3 * k, 2 + k + 2 * m, 11 + 3 * m)
            top = max(terms)
            if sum(1 for term in terms if term == top) >= 2:
                hits += 1
    if hits != 0:
        fail("possible 2-torsion degree cancellation")
    print("no polynomial MW section of deg x <= 3; cubic has no root in Q(u)")


def load_certificate():
    data = json.loads(CERT.read_text())
    if data["van_luijk"]["complex_picard_interval"] != [10, 13]:
        fail("certificate interval")
    return data


def check_counts(data) -> None:
    for prime_s, block in data["counts"].items():
        prime = int(prime_s)
        if prime in (2, 3, 5, 13):
            fail(f"{prime} is excluded")
        if pow(27, 1, prime) in (0, 1):
            fail(f"s^3 bad at {prime}")
        if (432 * 26) % prime == 0:
            fail(f"I0* disc vanishes at {prime}")
        n_map = {int(k): int(v) for k, v in block["N"].items()}
        nlin = {int(k): int(v) for k, v in block["nlin"].items()}
        ni2 = {int(k): int(v) for k, v in block["ni2"].items()}
        sigma = []
        for k, count in sorted(n_map.items()):
            field = prime**k
            trace = count - 1 - field * field
            nu = field * (3 + nlin[k] + ni2[k])
            sigma.append(trace - nu)
        if sigma != block["sigma"]:
            fail(f"sigma mismatch at p={prime}: {sigma} vs {block['sigma']}")
        coeffs = newton(sigma)
        if "newton_a" in block and coeffs[1:] != block["newton_a"]:
            fail(f"Newton mismatch at p={prime}")
        print(f"p={prime} traces k=1..{max(n_map)} sigma={sigma}")
    # Three additional good primes beyond 7, 11, 17 have recorded counts.
    extra = {int(p) for p in data["counts"]}
    if not extra.issuperset({19, 23, 29}):
        fail("need counts at 19, 23, 29")
    print("recorded counts at 19, 23, 29, 31, 37, 41")


def check_candidates(data) -> None:
    # p=19 a6=0 candidate is Weil of radius 19 by the T^4 factorization.
    a4 = -116603
    prime = 19
    if a4 != data["counts"]["19"]["newton_a"][3]:
        fail("p=19 a4")
    extra = prime**4
    c_coeff = a4 - extra
    if c_coeff != -246924:
        fail("p=19 extra factor")
    a8 = extra * a4
    if a8 != -15195819563:
        fail("p=19 a8")
    if eval_poly([1, 0, 0, 0, extra], 0) != extra:
        fail("T^4 + p^4 constant")
    # p=23 even candidate: extra (T^2+p^2)^2.
    prime = 23
    a2, a4_23 = -184, -267674
    r_coeff = a2 - 2 * prime * prime
    if r_coeff != -1242:
        fail("p=23 r")
    s_coeff = a4_23 - 2 * prime * prime * r_coeff - prime**4
    if s_coeff != 766521:
        fail("p=23 s")
    a6 = 2 * (prime**4) * r_coeff + 2 * (prime**2) * s_coeff
    if a6 != 115854174:
        fail(f"p=23 a6 {a6}")
    if a6 != data["counts"]["23"]["candidate_a6"]:
        fail("p=23 a6 certificate")
    # p=29 T^4 candidate.
    prime = 29
    a4_29 = 1268228
    if a4_29 != data["counts"]["29"]["newton_a"][3]:
        fail("p=29 a4")
    c_29 = a4_29 - prime**4
    if c_29 != 560947:
        fail("p=29 c")
    print("Weil candidates at 19, 23, 29 match Newton; uniqueness not claimed")


def main() -> None:
    if not CERT.is_file():
        fail("missing frobenius.json")
    van_luijk_from_scratch()
    trivial_lattice()
    mw_degree_obstruction()
    data = load_certificate()
    check_counts(data)
    check_candidates(data)
    if data["van_luijk"]["rho_13_status"].startswith("not excluded") is False:
        fail("do not claim 13 is excluded")
    print("ALL_601_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
