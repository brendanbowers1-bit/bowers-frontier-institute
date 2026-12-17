#!/usr/bin/env python3
"""Iteration 603: number-field factorizations of the transcendental Weil octics.

If a field D of Hodge endomorphisms of T commutes with Frobenius, it embeds
in the Frob algebra at every good prime. The degree-12 characteristic
polynomial of Frob on T_et at p=11 is (T^4+11^4) C11, both factors
irreducible, so T_et = V4 ⊕ V8 and D embeds in Q(zeta_8) and in Q[T]/(C11).
The only field that does so, and likewise at p=7 and p=17, is Q.

Does not claim the unrestricted rational Hodge conjecture.
"""

from __future__ import annotations

import sympy as sp


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


T = sp.symbols("T")
C7 = T**8 - 154 * T**6 + 10633 * T**4 - 369754 * T**2 + 7**8
C11 = T**8 + 3993 * T**4 + 11**8
C17 = (
    T**8
    + 40 * T**7
    + 1292 * T**6
    + 25432 * T**5
    + 501126 * T**4
    + 7349848 * T**3
    + 107909132 * T**2
    + 965502760 * T
    + 6975757441
)
EXTRA11 = T**4 + 11**4


def degs(poly, generator) -> list:
    domain = sp.QQ.algebraic_field(generator)
    factors = sp.Poly(poly, T, domain=domain).factor_list()[1]
    return sorted(f.degree() for f, _ in factors)


def must_be(poly, generator, expected, label: str) -> None:
    got = degs(poly, generator)
    if got != expected:
        fail(f"{label}: got {got}, expected {expected}")


def main() -> None:
    for name, poly in (("C7", C7), ("C11", C11), ("C17", C17), ("extra11", EXTRA11)):
        if not sp.Poly(poly, T, domain=sp.ZZ).is_irreducible:
            fail(f"{name} reducible over Q")
    print("C7, C11, C17, T^4+11^4 are irreducible over Q")

    mu = sp.sqrt(2 + sp.sqrt(2))
    mp = sp.Poly(sp.minpoly(mu, T), T)
    if mp != sp.Poly(T**4 - 4 * T**2 + 2, T):
        fail(f"minpoly of mu {mp}")

    # Subfields of Q(zeta_8) = Q(i, sqrt(2)): none except Q embed in K11.
    must_be(C11, sp.sqrt(2), [8], "C11 / Q(sqrt(2))")
    must_be(C11, sp.I, [8], "C11 / Q(i)")
    must_be(C11, sp.sqrt(-2), [8], "C11 / Q(sqrt(-2))")
    must_be(C11, sp.sqrt(2) + sp.I, [8], "C11 / Q(i,sqrt(2))")
    must_be(C11, mu, [8], "C11 / Q(mu)")
    print("C11 stays degree 8 over Q(sqrt(2)), Q(i), Q(sqrt(-2)), Q(zeta_8), and Q(mu)")

    # K11 contains Q(sqrt(-11)) and Q(sqrt(-19)); K7 contains neither.
    must_be(C11, sp.sqrt(-19), [4, 4], "C11 / Q(sqrt(-19))")
    must_be(C11, sp.sqrt(-11), [4, 4], "C11 / Q(sqrt(-11))")
    must_be(C7, sp.sqrt(-19), [8], "C7 / Q(sqrt(-19))")
    must_be(C7, sp.sqrt(-11), [8], "C7 / Q(sqrt(-11))")
    must_be(C17, sp.sqrt(-19), [8], "C17 / Q(sqrt(-19))")
    must_be(C17, sp.sqrt(-11), [8], "C17 / Q(sqrt(-11))")
    print("K11 contains Q(sqrt(-11)) and Q(sqrt(-19)); K7 and K17 contain neither")

    # The degree-4 subfield Q(beta^2) of K11 is Q(sqrt(-11), sqrt(-19)).
    g = sp.sqrt(-11) + sp.sqrt(-19)
    if sp.degree(sp.minpoly(g)) != 4:
        fail("compositum degree")
    must_be(C11, g, [2, 2, 2, 2], "C11 / Q(sqrt(-11),sqrt(-19))")
    must_be(C7, g, [8], "C7 / Q(sqrt(-11),sqrt(-19))")
    must_be(C17, g, [8], "C17 / Q(sqrt(-11),sqrt(-19))")
    print("the unique biquadratic in K11 does not embed in K7 or K17")

    # Degree-4 subfield Q(T^2) of K7, the V-quartic, does not split C11.
    q7 = T**4 - 154 * T**3 + 10633 * T**2 - 369754 * T + 7**8
    # Use a root of the scaled monic V^4 - 22 V^3 + ... from C7 / 7-powers.
    # Factor C11 over Q[V]/(V^4-154 V^3+...) via algebraic_field of a RootOf.
    r = sp.RootOf(sp.Poly(q7, T), 0)
    must_be(C11, r, [8], "C11 / Q(T^2) of C7")
    print("the degree-4 subfield Q(T^2) of K7 does not embed in K11")

    # C7 and C17 do split over Q(sqrt(2)) and over E, which is why p=7 and
    # p=17 alone cannot kill RM by E; p=11 does.
    must_be(C7, sp.sqrt(2), [4, 4], "C7 / Q(sqrt(2))")
    must_be(C17, sp.sqrt(2), [4, 4], "C17 / Q(sqrt(2))")
    must_be(C7, mu, [4, 4], "C7 / Q(mu)")
    must_be(C17, mu, [2, 2, 2, 2], "C17 / Q(mu)")
    print("C7 and C17 split over Q(sqrt(2)) and Q(mu); C11 does not")

    print("End_Hdg(T) contains no field other than Q commuting with Frob at 7,11,17")
    print("ALL_603_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
