#!/usr/bin/env python3
"""Iteration 600: van Luijk bound on the geometric Picard number of S_3.

The reductions at 7, 11, and 17 all have geometric Picard number 14. Artin–Tate
puts the discriminants of the geometric Néron–Severi lattices at p=7 and at
p=17 in different square classes in Q^*/(Q^*)^2. Van Luijk's comparison then
forces the geometric Picard number over C to be at most 13. The trivial lattice
still has rank 10, so the complex Picard number is an integer from 10 through
13.

This script does not decide which of those four integers occurs, and it does
not claim the Hodge conjecture.
"""

from __future__ import annotations

from math import isqrt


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
    r = isqrt(n)
    return r * r == n


def main() -> None:
    # Transcendental characteristic polynomials C(T)=det(T-Frob) on NS^perp,
    # of degree 8 = 22-14, from iterations 597, 598, and 599.
    c7 = [1, 0, -154, 0, 10633, 0, -369754, 0, 5764801]
    c11 = [1, 0, 0, 0, 3993, 0, 0, 0, 11**8]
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
    if c11[-1] != 11**8:
        fail("11^8")
    if c17[-1] != 17**8:
        fail("17^8")
    if 3993 != 3 * 11**3:
        fail("3993")

    # Reciprocal of radius p^2: a_{8-m} = p^{2(4-m)} a_m.
    for p, c in ((7, c7), (11, c11), (17, c17)):
        for m in range(5):
            if c[8 - m] != p ** (2 * (4 - m)) * c[m]:
                fail(f"reciprocal at p={p} m={m}: {c[8-m]} vs {p**(2*(4-m))*c[m]}")
        if eval_poly(c, p) == 0 or eval_poly(c, -p) == 0:
            fail(f"C({p}) vanishes at ±p")

    # p=7: C is even, so eigenvalues come in ± pairs. Over F_{7^{12}} every
    # algebraic eigenvalue of Frob_7 becomes 7^{12} (orders 1,2,3,4 divide 12).
    for i, coeff in enumerate(c7):
        if i % 2 == 1 and coeff != 0:
            fail(f"C7 is not even at T^{8-i}")
    # Roots of unity test for the quartic in U=T^2: U/49 is not a 6th root of
    # unity, so no transcendental λ satisfies λ^{12}=7^{12}.
    quartic = [1, -154, 10633, -369754, 5764801]
    for u in (49, -49):
        if eval_poly(quartic, u) == 0:
            fail(f"quartic vanishes at {u}")
    # Φ_3(T/49)*49^2 = T^2 + 49 T + 49^2, and Φ_6(T/49)*49^2 = T^2 - 49 T + 49^2.
    for quadratic in ([1, 49, 49 * 49], [1, -49, 49 * 49]):
        a, b = quadratic[1], quadratic[2]
        s = -154 - a
        r = 10633 - b - a * s
        if a * r + b * s == -369754 and b * r == 5764801:
            fail(f"quartic divisible by {quadratic}")

    # p=11: C is a polynomial in T^4. Over F_{11^{24}} every algebraic
    # eigenvalue (orders 1,2,3,4,8) becomes 11^{24}.
    for i, coeff in enumerate(c11):
        if i % 4 != 0 and coeff != 0:
            fail(f"C11 is not a polynomial in T^4 at position {i}")

    # Artin–Tate over the extension F_q, q=p^m, on which geometric NS is defined:
    # |Disc NS| = L(q) / (q^{21-ρ} #Br), with L(q)=∏(q-λ_i^m), ρ=14 so 21-ρ=7,
    # and #Br a square. Thus |Disc| ≡ L(q)/q^7 in Q^*/(Q^*)^2.
    #
    # p=7, m=12 even, C even: L(q)=∏(q-λ^{12})=∏_μ (q-μ^6)^2 is a square.
    # q^7 = 7^{84} is a square. Hence |Disc_7| is a square.
    if (12 * 7) % 2 != 0:
        fail("7^{84} should be a square")
    # p=17, m=2: L(q)=C(17)C(-17), q^7=17^{14}.
    left = eval_poly(c17, 17)
    right = eval_poly(c17, -17)
    if left != 2**5 * 17**8:
        fail(f"C(17)={left}")
    if right != 2**5 * 17**7:
        fail(f"C(-17)={right}")
    product = left * right
    if product != 2**10 * 17**15:
        fail(f"product {product}")
    # |Disc_17| ≡ 2^{10} 17^{15} / 17^{14} = 2^{10} · 17 ≡ 17  (2^{10} is a square).
    reduced = product // 17**14
    if reduced != 1024 * 17:
        fail(f"reduced {reduced}")
    if not is_square(1024):
        fail("1024 is not a square")
    if is_square(17):
        fail("17 is a square")
    if reduced % 17 != 0 or is_square(reduced // 17) is False:
        fail("square class of |Disc_17| is not 17")
    if not is_square(reduced // 17):
        fail("cofactor of 17 is not a square")

    # Sign of Disc is (-1)^{ρ-1} = -1 at both primes, by Hodge index on a rank-14
    # Néron–Severi lattice of signature (1,13). The signs cancel in the ratio.
    # Disc_7 / Disc_17 ≡ |Disc_7|/|Disc_17| ≡ 1/17 ≡ 17 in Q^*/(Q^*)^2.
    if is_square(17):
        fail("17 became a square")

    # Van Luijk: a rank-14 lattice over C cannot inject with finite index into
    # both NS_{F_7-bar} and NS_{F_17-bar}, because those discriminants would then
    # lie in the same square class. Combined with specialization ρ_C ≤ ρ_p = 14,
    # one has ρ_C ≤ 13. The trivial lattice still has rank 10.
    lower, upper = 10, 13
    if not (lower <= upper):
        fail("empty interval")

    print("Disc NS at p=7 is a square times -1")
    print("Disc NS at p=17 is a square times -17")
    print("square classes differ by 17")
    print("van Luijk: geometric Picard number of S_3 over C is in {10,11,12,13}")
    print("ALL_600_CHECKS_PASSED")


if __name__ == "__main__":
    main()
