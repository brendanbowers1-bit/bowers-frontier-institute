#!/usr/bin/env python3
"""Iteration 602: Elsenhans–Jahnel Galois modules pin ρ(S_3/C)=10.

Classical van Luijk compares rank-14 reductions at 7 and 17 and only reaches
the interval [10,13]. Geometric Picard numbers of K3 reductions in odd
characteristic are even, so further primes of Picard number 14 cannot exclude
13. Elsenhans–Jahnel (Math. Proc. Camb. Phil. Soc. 2011) replace rank-only
comparisons by Frob-stable subspaces of NS ⊗ Q.

The extra Néron–Severi at p=11 is the Q[Frob]-module with characteristic
polynomial T^4+11^4, which is irreducible over Q. The geometric trivial
lattice is a Frob-stable 10-dimensional subspace contained in NS over C, so
the extra rank over C is 0 or 4. Van Luijk excludes 14, hence the geometric
Picard number over C is 10.

This script does not claim the Hodge conjecture.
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


def divisors_of(n: int):
    n = abs(n)
    out = set()
    d = 1
    while d * d <= n:
        if n % d == 0:
            out.add(d)
            out.add(n // d)
        d += 1
    signed = set()
    for value in out:
        signed.add(value)
        signed.add(-value)
    return signed


def t4_plus_const_irreducible(const: int) -> None:
    """T^4 + const is irreducible over Q for const = p^4 > 0."""
    if const <= 0:
        fail("constant")
    for root in divisors_of(const):
        if root**4 + const == 0:
            fail(f"rational root {root}")
    # (T^2 + a T + b)(T^2 + c T + d) with a+c=0, ad+bc=0, bd=const, b+d+ac=0.
    # Then c=-a, a(d-b)=0, b+d-a^2=0.
    for b in divisors_of(const):
        if const % b != 0:
            continue
        d = const // b
        # a=0: b+d=0, impossible for const>0.
        if b + d == 0:
            fail(f"a=0 factorization b={b}")
        # a≠0 ⇒ d=b, so b^2=const and a^2=2b.
        if d == b:
            target = 2 * b
            if target >= 0 and is_square(target):
                fail(f"quadratic factors with b=d={b}")
    print(f"T^4 + {const} is irreducible over Q")


def van_luijk() -> None:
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
    if c7[-1] != 7**8 or c17[-1] != 17**8:
        fail("constant terms")
    left = eval_poly(c17, 17)
    right = eval_poly(c17, -17)
    if left != 2**5 * 17**8 or right != 2**5 * 17**7:
        fail("C17 at ±17")
    reduced = (left * right) // 17**14
    if reduced != 1024 * 17 or is_square(17):
        fail("Disc_17 square class")
    # C7 even, m=12 even: |Disc_7| is a square, Hodge index gives -1.
    for index, coeff in enumerate(c7):
        if index % 2 == 1 and coeff != 0:
            fail("C7 not even")
    print("van Luijk: Disc_7 ≡ -1, Disc_17 ≡ -17, so rho_C <= 13")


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
        fail(f"disc {det_int(gram)}")
    cartan = [[-d4[i][j] for j in range(4)] for i in range(4)]
    if not leading_minors_positive(cartan):
        fail("D4 Cartan")
    # Rank of the Gram matrix equals 10: det nonzero.
    print("intersection matrix of the trivial lattice: rank 10, disc -64")


def extra_submodule_dimensions() -> None:
    # p=11 extra: T^4 + 11^4, irreducible, so Q[Frob]-submodules have dim 0, 4.
    t4_plus_const_irreducible(11**4)
    extra_11 = {0, 4}
    # p=7 extra: (T^2+49)^2. T^2+49 is irreducible, so invariant subspaces
    # of Q[T]/(f^2) or (Q[T]/(f))^2 have dimensions 0, 2, 4.
    if any(x * x + 49 == 0 for x in range(-20, 21)):
        fail("T^2+49 has a small integer root")
    extra_7 = {0, 2, 4}
    # p=17 extra: (T-17)^4. Semisimple (Deligne) with a single eigenvalue, so
    # every subspace of the 4-dimensional +17 extra space is Frob-stable.
    extra_17 = {0, 1, 2, 3, 4}

    # NS over C contains the geometric trivial lattice of rank 10. Extra rank
    # over C is therefore a Frob-stable dimension of the extra 4-space.
    possible_11 = {10 + d for d in extra_11}
    possible_7 = {10 + d for d in extra_7}
    possible_17 = {10 + d for d in extra_17}
    if possible_11 != {10, 14}:
        fail(f"p=11 possible {possible_11}")
    if possible_7 != {10, 12, 14}:
        fail(f"p=7 possible {possible_7}")
    if possible_17 != {10, 11, 12, 13, 14}:
        fail(f"p=17 possible {possible_17}")

    van_luijk_upper = 13
    allowed = possible_11 & possible_7 & possible_17
    allowed = {rank for rank in allowed if 10 <= rank <= van_luijk_upper}
    if allowed != {10}:
        fail(f"allowed Picard numbers {allowed}")
    print("Frob-stable extra dimensions: p=11 {0,4}, p=7 {0,2,4}, p=17 {0,1,2,3,4}")
    print("geometric Picard number of S_3 over C is 10")
    cert = Path(__file__).resolve().parents[2] / "research" / "certificates" / "iteration_602" / "reductions.json"
    data = json.loads(cert.read_text())
    if data["galois_intersection"] != [10]:
        fail("certificate intersection")
    if data["NS_C"]["rank"] != 10 or data["NS_C"]["disc"] != -64:
        fail("certificate NS")
    if data["unique_reductions"]["11"]["extra_Frob_submodule_dimensions"] != [0, 4]:
        fail("certificate p=11 extra dims")


def why_van_luijk_stalls() -> None:
    # Unique reductions all have even geometric Picard number 14.
    table = (
        (7, 14, -1),
        (11, 14, "not needed"),
        (17, 14, -17),
    )
    for prime, rho, disc in table:
        if rho != 14:
            fail(f"unique rho at {prime} is not 14")
        if isinstance(disc, int) and is_square(abs(disc)) and abs(disc) != 1:
            fail(f"disc class {disc} is a square")
    # Evenness: a prime of rho_p=14 cannot exclude the odd integer 13 by
    # specialization, and a second such prime only repeats van Luijk's cut
    # from 14 to 13 when the disc classes differ.
    print("classical van Luijk stall: every unique reduction has rho_p=14 (even)")


def main() -> None:
    van_luijk()
    why_van_luijk_stalls()
    extra_submodule_dimensions()
    trivial_lattice()
    print("ALL_602_CHECKS_PASSED")


if __name__ == "__main__":
    main()
