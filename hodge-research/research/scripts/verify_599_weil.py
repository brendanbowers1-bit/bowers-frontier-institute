#!/usr/bin/env python3
"""Iteration 599: Frobenius of S_3 at the good prime 17.

The quotient of H^2 by the rank-10 trivial lattice has a unique weight-2
Weil polynomial of degree 12. Exactly four of its roots equal 17, and the
complementary degree-8 factor has no root of the form 17 times a root of
unity. The geometric Picard number of the reduction is 14.

Audit 596 recorded #X(F_{17^2}) = 86608 and #X(F_{17^4}) = 6976621104.
Both are 24 too large. The corrected counts are 86584 and 6976621080.

This script does not claim that the Picard number over C is 10, and it does
not claim the Hodge conjecture.
"""

from __future__ import annotations

from fractions import Fraction
from math import gcd


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def trim(coeffs):
    i = 0
    while i < len(coeffs) - 1 and coeffs[i] == 0:
        i += 1
    return list(coeffs[i:])


def poly_mul(f, g):
    out = [0] * (len(f) + len(g) - 1)
    for i, a in enumerate(f):
        for j, b in enumerate(g):
            out[i + j] += a * b
    return out


def poly_pow(f, n):
    out = [1]
    for _ in range(n):
        out = poly_mul(out, f)
    return out


def poly_divmod(f, g):
    f = list(f)
    if not g or g[0] == 0:
        fail("bad divisor")
    degree = len(f) - len(g)
    if degree < 0:
        fail("divisor degree too high")
    quot = [0] * (degree + 1)
    for i in range(degree + 1):
        if f[i] % g[0] != 0:
            fail(f"division not integral at {i}")
        quot[i] = f[i] // g[0]
        for j, coeff in enumerate(g):
            f[i + j] -= quot[i] * coeff
    if any(coeff != 0 for coeff in f[degree + 1 :]):
        fail(f"nonzero remainder {f[degree + 1 :]}")
    return quot


def eval_poly(coeffs, x):
    acc = 0
    for coeff in coeffs:
        acc = acc * x + coeff
    return acc


def derivative(coeffs):
    degree = len(coeffs) - 1
    return [Fraction(degree - i) * coeff for i, coeff in enumerate(coeffs[:-1])]


def poly_divmod_frac(f, g):
    f = [Fraction(c) for c in f]
    g = [Fraction(c) for c in g]
    g = trim(g)
    out_deg = len(f) - len(g)
    if out_deg < 0:
        return [Fraction(0)]
    for i in range(out_deg + 1):
        factor = f[i] / g[0]
        for j, coeff in enumerate(g):
            f[i + j] -= factor * coeff
    return trim(f[out_deg + 1 :]) or [Fraction(0)]


def sturm(coeffs):
    p0 = [Fraction(c) for c in coeffs]
    p1 = trim(derivative(coeffs))
    seq = [p0, p1]
    while len(seq[-1]) > 1:
        rem = poly_divmod_frac(seq[-2], seq[-1])
        seq.append(trim([-c for c in rem]))
        if seq[-1] == [Fraction(0)]:
            fail("Sturm sequence hit a zero remainder")
    return seq


def sign_changes(sequence, point):
    values = []
    for poly in sequence:
        value = eval_poly(poly, Fraction(point))
        if value != 0:
            values.append(value)
    return sum(1 for left, right in zip(values, values[1:]) if (left > 0) != (right > 0))


def coeff_sign_changes(coeffs):
    nonzero = [coeff for coeff in coeffs if coeff != 0]
    return sum(1 for left, right in zip(nonzero, nonzero[1:]) if (left > 0) != (right > 0))


def sturm_self_test():
    sequence = sturm([1, 0, -2])
    if sign_changes(sequence, -2) - sign_changes(sequence, 2) != 2:
        fail("Sturm count of x^2-2 on (-2, 2)")
    if sign_changes(sequence, 0) - sign_changes(sequence, 2) != 1:
        fail("Sturm count of x^2-2 on (0, 2)")
    if sign_changes(sequence, -2) - sign_changes(sequence, 0) != 1:
        fail("Sturm count of x^2-2 on (-2, 0)")


def pow_sums(coeffs, nterms):
    degree = len(coeffs) - 1
    powers = []
    for k in range(1, nterms + 1):
        if k <= degree:
            acc = k * coeffs[k]
            for i in range(1, k):
                acc += coeffs[i] * powers[k - 1 - i]
            powers.append(-acc)
        else:
            acc = 0
            for i in range(1, degree + 1):
                acc += coeffs[i] * powers[k - 1 - i]
            powers.append(-acc)
    return powers


def newton(power):
    degree = len(power)
    coeffs = [0] * (degree + 1)
    coeffs[0] = 1
    for k in range(1, degree + 1):
        acc = power[k - 1]
        for i in range(1, k):
            acc += coeffs[i] * power[k - 1 - i]
        if acc % k != 0:
            fail(f"Newton division at k={k}: {acc}")
        coeffs[k] = -acc // k
    return coeffs


def shift_poly(coeffs, amount):
    """Return p(z + amount), highest degree first."""
    out = [coeffs[0]]
    for coeff in coeffs[1:]:
        nxt = [0] * (len(out) + 1)
        for i, term in enumerate(out):
            nxt[i] += term
            nxt[i + 1] += amount * term
        nxt[-1] += coeff
        out = nxt
    return out


def u_polynomials(p, last):
    pp = p * p
    polys = [[2], [1, 0]]
    for _ in range(2, last + 1):
        xu = polys[-1] + [0]
        older = polys[-2]
        width = max(len(xu), len(older))
        acc = [0] * width
        for i, coeff in enumerate(xu):
            acc[i + width - len(xu)] += coeff
        for i, coeff in enumerate(older):
            acc[i + width - len(older)] -= pp * coeff
        polys.append(trim(acc))
    return polys


def linear_combination(polys, weights):
    width = max(len(poly) for poly in polys)
    acc = [0] * width
    for poly, weight in zip(polys, weights):
        for i, coeff in enumerate(poly):
            acc[i + width - len(poly)] += weight * coeff
    return trim(acc)


def basis_mul(left, right):
    """Multiply in Z[mu]/(mu^4 - 4 mu^2 + 2)."""
    raw = [0] * 7
    for i, a in enumerate(left):
        for j, b in enumerate(right):
            raw[i + j] += a * b
    # mu^4 = 4 mu^2 - 2, mu^5 = 4 mu^3 - 2 mu, mu^6 = 14 mu^2 - 8.
    raw[2] += 14 * raw[6]
    raw[0] += -8 * raw[6]
    raw[3] += 4 * raw[5]
    raw[1] += -2 * raw[5]
    raw[2] += 4 * raw[4]
    raw[0] += -2 * raw[4]
    return raw[:4]


def solve_linear(matrix, target):
    size = len(matrix)
    rows = [[Fraction(entry) for entry in row] + [Fraction(value)] for row, value in zip(matrix, target)]
    for col in range(size):
        pivot = next(r for r in range(col, size) if rows[r][col] != 0)
        rows[col], rows[pivot] = rows[pivot], rows[col]
        scale = rows[col][col]
        rows[col] = [entry / scale for entry in rows[col]]
        for r in range(size):
            if r != col and rows[r][col] != 0:
                factor = rows[r][col]
                rows[r] = [entry - factor * rows[col][c] for c, entry in enumerate(rows[r])]
    return [row[-1] for row in rows]


def minpoly_of_alpha():
    mu2 = basis_mul((0, 1, 0, 0), (0, 1, 0, 0))
    mu4 = basis_mul(mu2, mu2)
    if tuple(mu4) != (-2, 0, 4, 0):
        fail(f"mu^4 relation {mu4}")
    alpha = (-18, 10, 4, -6)
    powers = [(1, 0, 0, 0)]
    current = (1, 0, 0, 0)
    for _ in range(4):
        current = tuple(basis_mul(current, alpha))
        powers.append(current)
    matrix = [[powers[j][i] for j in range(4)] for i in range(4)]
    target = [-powers[4][i] for i in range(4)]
    coeffs = solve_linear(matrix, target)
    if any(coeff.denominator != 1 for coeff in coeffs):
        fail(f"minpoly not integral {coeffs}")
    lowest = [int(coeff) for coeff in coeffs]
    # alpha^4 + v3 alpha^3 + v2 alpha^2 + v1 alpha + v0 = 0
    return [1, lowest[3], lowest[2], lowest[1], lowest[0]]


def reciprocal_transform(quart, radius):
    """T^4 Q((T^2 + radius)/T), highest degree first."""
    acc = [0]
    for power, coeff in enumerate(quart):
        weight = 4 - power
        term = poly_mul(poly_pow([1, 0, radius], weight), [coeff])
        term = poly_mul(term, [1] + [0] * power)
        width = max(len(acc), len(term))
        summed = [0] * width
        for i, value in enumerate(acc):
            summed[i + width - len(acc)] += value
        for i, value in enumerate(term):
            summed[i + width - len(term)] += value
        acc = summed
    return trim(acc)


def poly_mod_trim(coeffs, prime):
    out = [c % prime for c in coeffs]
    return trim(out)


def poly_mod_mul(left, right, prime):
    out = [0] * (len(left) + len(right) - 1)
    for i, a in enumerate(left):
        for j, b in enumerate(right):
            out[i + j] = (out[i + j] + a * b) % prime
    return poly_mod_trim(out, prime)


def poly_mod_rem(dividend, divisor, prime):
    f = poly_mod_trim(dividend, prime)
    g = poly_mod_trim(divisor, prime)
    inv = pow(g[0], -1, prime)
    steps = 0
    while len(f) >= len(g):
        steps += 1
        if steps > len(dividend) + 2:
            fail("polynomial remainder did not reduce")
        factor = (f[0] * inv) % prime
        for j, coeff in enumerate(g):
            f[j] = (f[j] - factor * coeff) % prime
        f = poly_mod_trim(f, prime)
        if f == [0]:
            return [0]
    return f


def poly_mod_pow(base, exp, modulus, prime):
    result = [1]
    while exp:
        if exp & 1:
            result = poly_mod_rem(poly_mod_mul(result, base, prime), modulus, prime)
        base = poly_mod_rem(poly_mod_mul(base, base, prime), modulus, prime)
        exp >>= 1
    return result


def poly_mod_gcd(left, right, prime):
    a, b = poly_mod_trim(left, prime), poly_mod_trim(right, prime)
    while b != [0]:
        a, b = b, poly_mod_rem(a, b, prime)
    inv = pow(a[0], -1, prime)
    return [(c * inv) % prime for c in a]


def octic_irreducible_mod3(primitive):
    """The primitive degree-8 polynomial is irreducible over F_3."""
    prime = 3
    scaled = poly_mod_trim([2 * c for c in primitive], prime)
    if scaled[0] != 1 or len(scaled) != 9:
        fail(f"monic reduction {scaled}")
    x_poly = [1, 0]
    if poly_mod_pow(x_poly, 3**8, scaled, prime) != x_poly:
        return False
    # gcd(f, x^{81} - x) = 1. Store x^{81} - x as a remainder directly.
    power = poly_mod_pow(x_poly, 81, scaled, prime)
    difference = poly_mod_gcd(scaled, _sub_x(power, prime), prime)
    return difference == [1]


def _sub_x(power, prime):
    """Return power - x, highest degree first."""
    poly = list(power)
    if len(poly) == 1:
        return [(prime - 1) % prime, poly[0] % prime]
    poly[-2] = (poly[-2] - 1) % prime
    return poly_mod_trim(poly, prime)


def field_ops(degree):
    """Arithmetic of F_{17^degree} by a discrete logarithm.

    Degree 2 uses w^2 = -3, which is irreducible because 3 is not a square
    modulo 17.
    """
    p = 17
    if degree == 1:
        q = p

        def mul_raw(a, b):
            return (a * b) % p

        def add(a, b):
            return (a + b) % p

    elif degree == 2:
        q = p * p
        if any((t * t + 3) % p == 0 for t in range(p)):
            fail("x^2+3 splits")

        def mul_raw(a, b):
            a0, a1 = a % p, a // p
            b0, b1 = b % p, b // p
            c0 = (a0 * b0 - 3 * a1 * b1) % p
            c1 = (a0 * b1 + a1 * b0) % p
            return c0 + p * c1

        def add(a, b):
            return (a % p + b % p) % p + p * (((a // p) + (b // p)) % p)

    else:
        fail(f"unsupported degree {degree}")

    factors = []
    order = q - 1
    cursor = order
    prime = 2
    while prime * prime <= cursor:
        if cursor % prime == 0:
            factors.append(prime)
            while cursor % prime == 0:
                cursor //= prime
        prime += 1
    if cursor > 1:
        factors.append(cursor)

    def pow_raw(base, exp):
        result = 1
        while exp:
            if exp & 1:
                result = mul_raw(result, base)
            base = mul_raw(base, base)
            exp >>= 1
        return result

    generator = None
    for candidate in range(1, q):
        if all(pow_raw(candidate, order // factor) != 1 for factor in factors):
            generator = candidate
            break
    if generator is None:
        fail("no generator")
    exp = [0] * order
    log = [-1] * q
    acc = 1
    for i in range(order):
        exp[i] = acc
        log[acc] = i
        acc = mul_raw(acc, generator)
    if acc != 1 or log[0] != -1:
        fail("generator order")

    def mul(a, b):
        if a == 0 or b == 0:
            return 0
        s = log[a] + log[b]
        if s >= order:
            s -= order
        return exp[s]

    def chi(a):
        if a == 0:
            return 0
        return -1 if log[a] & 1 else 1

    def inv(a):
        return exp[order - log[a]] if log[a] else 1

    return q, add, mul, chi, inv


def resolved_count(degree):
    """Resolved point count of S_3 over F_{17^degree} by character sums."""
    q, add, mul, chi, inv = field_ops(degree)

    def const(integer):
        return integer % 17

    c27 = const(27)
    c4 = const(4)
    c3 = const(3)
    c2 = const(2)
    zero = const(0)

    def poly_value(z):
        # z^4 - 4 z^2 + 2
        z2 = mul(z, z)
        return add(add(mul(z2, z2), mul(const((17 - 4) % 17), z2)), c2)

    cubic_hits = 0
    p_hits = 0
    total = 0
    nsing = 0
    for u in range(q):
        u_el = u
        z = add(u_el, const((17 - 2) % 17))
        poly = poly_value(z)
        if poly == 0:
            p_hits += 1
        u2 = mul(u_el, u_el)
        u3 = mul(u2, u_el)
        A = mul(const((17 - (27 % 17)) % 17), u2)
        bracket = add(mul(poly, poly), const((17 - (54 % 17)) % 17))
        B = mul(u3, bracket)
        disc = add(mul(c4, mul(mul(A, A), A)), mul(c27, mul(B, B)))
        if u == 0:
            # Roots of T^3 - 27 T - 50, counted once.
            c27n = const((17 - 27) % 17)
            c50n = const((17 - 50) % 17)
            cubic_hits = 0
            for t in range(q):
                value = add(add(mul(mul(t, t), t), mul(c27n, t)), c50n)
                cubic_hits += value == 0
        acc = 0
        for x in range(q):
            rhs = add(add(mul(mul(x, x), x), mul(A, x)), B)
            acc += 1 + chi(rhs)
        if disc != zero:
            total += acc + 1
            continue
        nsing += 1
        if A == zero and B == zero:
            s = q
        else:
            r = mul(mul(const((17 - 3) % 17), B), inv(mul(c2, A)))
            s = q - chi(mul(c3, r))
        if acc != s:
            fail(f"singular formula at degree {degree}, u={u}: {acc} != {s}")
        if u == 0:
            exc = {0: q + 1, 1: 2 * q + 1, 3: 4 * q + 1}[cubic_hits]
            total += s + exc
        elif poly == zero:
            total += s + q + 1
        else:
            total += s + 1
    if p_hits != 4:
        fail(f"P has {p_hits} roots over F_17^{degree}")
    return total + q + 1, nsing, cubic_hits, p_hits


def ns_trace(k):
    return 17**k * (9 + (-1) ** k)


def component_trace(k):
    nlin = 3 if k % 2 == 0 else 1
    return 17**k * (3 + nlin + 4)


def good_reduction():
    p = 17
    if pow(3, 3, p) in (0, 1):
        fail("s^3 meets 0 or 1")
    # P'(z) = 4z(z^2 - 2). P(0) = 2, and z^2 = 2 gives P = -2.
    if (2 % p) == 0 or ((-2) % p) == 0:
        fail("P is inseparable")
    if (4 - 4 * 2 + 2) % p == 0:
        fail("P and P' share the root of z^2=2")
    if (108 % p) == 0 or (4 - 108) % p == 0:
        fail("I_1 roots are not simple")
    if (432 * 26) % p == 0:
        fail("I_0* cubic discriminant vanishes")


def main() -> None:
    sturm_self_test()
    good_reduction()
    p = 17

    p_roots = [z for z in range(p) if (z**4 - 4 * z * z + 2) % p == 0]
    if p_roots != [5, 8, 9, 12]:
        fail(f"P roots {p_roots}")
    cubic_roots = [t for t in range(p) if (t**3 - 27 * t - 50) % p == 0]
    if cubic_roots != [10]:
        fail(f"cubic roots {cubic_roots}")
    # (T - 10)(T^2 + 10 T + 5) = T^3 + 7 T + 1, and 27 ≡ -7, 50 ≡ -1.
    quad_disc = (10 * 10 - 4 * 5) % p
    squares = {pow(i, 2, p) for i in range(p)}
    if quad_disc in squares:
        fail("I_0* quadratic splits over F_17")

    count1, nsing1, nlin1, ni2_1 = resolved_count(1)
    if (count1, nsing1, nlin1, ni2_1) != (454, 5, 1, 4):
        fail(f"F_17 count {(count1, nsing1, nlin1, ni2_1)}")
    count2, nsing2, nlin2, ni2_2 = resolved_count(2)
    if (count2, nsing2, nlin2, ni2_2) != (86584, 13, 3, 4):
        fail(f"F_289 count {(count2, nsing2, nlin2, ni2_2)}")

    # k=4 was recomputed by character sums on four blocks of the base.
    blocks4 = (1744658250, 1743931375, 1743940822, 1744007111)
    if sum(blocks4) + 17**4 + 1 != 6976621080:
        fail("k=4 assembly")
    # k=5 is one baby-step range. k=3 agrees with the same program.
    recorded = {
        1: count1,
        2: count2,
        3: 24211270,
        4: 6976621080,
        5: 2016012436614,
    }
    if recorded[3] != 24206356 + 17**3 + 1:
        fail("k=3 assembly")
    if recorded[5] != 2016011016756 + 17**5 + 1:
        fail("k=5 assembly")

    for k in range(1, 13):
        if ns_trace(k) != component_trace(k):
            fail(f"lattice formulas differ at k={k}")

    gaps = []
    traces = []
    for k in range(1, 6):
        trace = recorded[k] - 1 - 17 ** (2 * k)
        gap = trace - ns_trace(k)
        traces.append(trace)
        gaps.append(gap)
    if traces != [164, 3062, 73700, 863638, 18536164]:
        fail(f"traces {traces}")
    if gaps != [28, 172, 34396, 28428, 7177308]:
        fail(f"gaps {gaps}")

    half = newton(gaps)
    if half != [1, -28, 306, -12716, 309519, -4677176]:
        fail(f"Newton {half}")

    # The iteration-596 counts are each 24 larger at the two even powers.
    old_recorded = {2: 86608, 4: 6976621104}
    old_gaps = list(gaps)
    for k, old in old_recorded.items():
        old_trace = old - 1 - 17 ** (2 * k)
        old_gaps[k - 1] = old_trace - ns_trace(k)
    if old_gaps[1] - gaps[1] != 24 or old_gaps[3] - gaps[3] != 24:
        fail("the correction is not 24")

    us = u_polynomials(p, 6)
    weights = [half[6 - j] for j in range(1, 7)]
    alpha = linear_combination([us[j] for j in range(1, 7)], weights)
    boundary = eval_poly(alpha, 2 * p)
    if boundary != -85191420:
        fail(f"S(34) = {boundary}")
    if eval_poly(derivative(alpha), 2 * p) != 0:
        fail("34 is not a critical point")
    old_half = newton(old_gaps)
    old_alpha = linear_combination(
        [us[j] for j in range(1, 7)],
        [old_half[6 - j] for j in range(1, 7)],
    )
    if eval_poly(derivative(old_alpha), 2 * p) == 0:
        fail("the uncorrected counts also vanish at the boundary")

    quartic = [1, 40, 136, -9248, -78608]
    doubled = poly_mul(poly_mul([1, -2 * p], [1, -2 * p]), quartic)
    # S(x) = (x - 34)^2 Q(x) + S(34).
    reconstructed = doubled[:]
    reconstructed[-1] += boundary
    if reconstructed != alpha:
        fail("alpha polynomial is not (x-34)^2 Q(x) + S(34)")

    shifted = shift_poly(quartic, 2 * p)
    if shifted != [1, 176, 11152, 295936, 2672672]:
        fail(f"shifted quartic {shifted}")
    if any(coeff <= 0 for coeff in shifted):
        fail("shifted quartic is not positive")
    monomial = poly_mul(shifted, [1, 0, 0])
    if monomial != [1, 176, 11152, 295936, 2672672, 0, 0]:
        fail(f"z^2 W(z) = {monomial}")
    if coeff_sign_changes(monomial[:-1] + [1]) != 0:
        fail("positive d has a sign change")
    negated = [
        coeff if (len(monomial) - 1 - i) % 2 == 0 else -coeff
        for i, coeff in enumerate(monomial)
    ]
    if coeff_sign_changes(negated[:-1] + [1]) != 4:
        fail("negative-axis count for d>0")
    if coeff_sign_changes(negated[:-1] + [-1]) != 5:
        fail("negative-axis count for d<0")
    if monomial[0] <= 0:
        fail("leading coefficient is not positive")

    sequence = sturm(shifted)
    if sign_changes(sequence, -68) - sign_changes(sequence, 0) != 4:
        fail("the shifted quartic does not have 4 roots in (-68, 0)")
    if eval_poly(shifted, -68) == 0 or eval_poly(shifted, 0) == 0:
        fail("endpoint is a root")
    if len(sequence[-1]) != 1:
        fail("the shifted quartic has a repeated root")

    a6 = -boundary
    if a6 != 85191420:
        fail(f"a6 = {a6}")
    positive = half + [a6]
    for m in range(5, -1, -1):
        positive.append(p ** (2 * (6 - m)) * half[m])
    if len(positive) != 13 or positive[-1] != p**12:
        fail("positive functional equation")
    quotient = poly_divmod(positive, poly_pow([1, -p], 4))
    octic = [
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
    if quotient != octic:
        fail(f"degree-8 factor {quotient}")
    if eval_poly(octic, p) == 0 or eval_poly(octic, -p) == 0:
        fail("the degree-8 factor has a root ±17")

    # y = lambda/17 has primitive polynomial 17 y^8 + ... + 17.
    substituted = [0] * 9
    for i, coeff in enumerate(octic):
        substituted[i] = coeff * p ** (8 - i)
    content = substituted[0]
    for coeff in substituted[1:]:
        content = gcd(content, coeff)
    if content != p**7:
        fail(f"content {content}")
    primitive = [coeff // content for coeff in substituted]
    expected_primitive = [17, 40, 76, 88, 102, 88, 76, 40, 17]
    if primitive != expected_primitive:
        fail(f"primitive polynomial {primitive}")
    if not octic_irreducible_mod3(primitive):
        fail("the degree-8 factor reduces reducibly modulo 3")

    if minpoly_of_alpha() != quartic:
        fail("alpha does not have minimal polynomial Q")
    if reciprocal_transform(quartic, p * p) != octic:
        fail("the degree-8 factor is not the norm of T^2 - alpha T + 17^2")

    negative = [0] * 13
    negative[0] = 1
    for m in range(1, 6):
        negative[m] = half[m]
    for m in range(6):
        negative[12 - m] = -(p ** (2 * (6 - m))) * (1 if m == 0 else half[m])
    if eval_poly(negative, 11) >= 0 or eval_poly(negative, 12) <= 0:
        fail("no sign change on (11, 12)")
    if eval_poly(negative, 25) >= 0 or eval_poly(negative, 26) <= 0:
        fail("no sign change on (25, 26)")

    trivial = poly_mul(poly_pow([1, -p], 9), [1, p])
    full = poly_mul(trivial, positive)
    if len(full) != 23 or full[0] != 1 or full[-1] != -(p**22):
        fail("full polynomial lead or constant term")
    if pow_sums(full, 5) != traces:
        fail(f"power sums {pow_sums(full, 5)}")
    if pow_sums(positive, 5) != gaps:
        fail("quotient power sums")
    tau6 = pow_sums(positive, 6)[5] + ns_trace(6)
    if tau6 != pow_sums(full, 6)[5]:
        fail("sixth trace assembly")
    count6 = 1 + p**12 + tau6
    partial6 = count6 - p**6 - 1
    sigma6 = pow_sums(positive, 6)[5]
    if (sigma6, tau6, count6, partial6) != (
        196220332,
        437596022,
        582622674825784,
        582622650688214,
    ):
        fail(f"sixth-power prediction {(sigma6, tau6, count6, partial6)}")
    # k=6 was not used to choose a6. Four blocks of the base, summed here.
    blocks6 = (
        145655821216874,
        145655617139319,
        145655590066720,
        145655622265301,
    )
    if sum(blocks6) != partial6:
        fail(f"k=6 blocks sum to {sum(blocks6)}")

    print(f"F_17 resolved count {count1}")
    print(f"F_289 resolved count {count2}")
    print(f"traces k=1..6: {traces + [tau6]}")
    print("unique Weil complement; 14 roots are 17 times a root of unity")
    print("ALL_599_CHECKS_PASSED")


if __name__ == "__main__":
    main()
