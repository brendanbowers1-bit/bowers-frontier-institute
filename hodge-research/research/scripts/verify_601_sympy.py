#!/usr/bin/env python3
"""Iteration 601, sympy: no monic degree-4 polynomial MW section.

The Weierstrass cubic of S_3 is irreducible over Q(u). Coefficient matching
for a monic polynomial section of degree 4 produces six remainder polynomials
in four variables. Their Gröbner basis over F_19 is (1), so there is no such
section over Q. This does not rule out sections of degree 6 or higher, and it
does not prove that the Mordell–Weil rank over C(u) is zero.
"""

from __future__ import annotations

import sympy as sp


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def remainder_polys():
    u = sp.symbols("u")
    z = u - 2
    p_poly = sp.expand(z**4 - 4 * z**2 + 2)
    a_coeff = -27 * u**2
    b_coeff = sp.expand(u**3 * (p_poly**2 - 54))
    a0, a1, a2, a3 = sp.symbols("a0 a1 a2 a3")
    b0, b1, b2, b3, b4, b5 = sp.symbols("b0 b1 b2 b3 b4 b5")
    x_poly = u**4 + a3 * u**3 + a2 * u**2 + a1 * u + a0
    y_poly = u**6 + b5 * u**5 + b4 * u**4 + b3 * u**3 + b2 * u**2 + b1 * u + b0
    diff = sp.Poly(
        sp.expand(y_poly**2 - (x_poly**3 + a_coeff * x_poly + b_coeff)), u
    )
    known = {}
    rest = []
    for degree in range(diff.degree(), -1, -1):
        equation = sp.expand(diff.coeff_monomial(u**degree).subs(known))
        if equation == 0:
            continue
        solved = False
        for var in (b5, b4, b3, b2, b1, b0):
            if var in known or not equation.has(var):
                continue
            if sp.Poly(equation, var).degree() == 1:
                known[var] = sp.together(sp.solve(equation, var)[0])
                solved = True
                break
        if not solved:
            rest.append(equation)
    polys = []
    for equation in rest:
        numer, _denom = sp.fraction(sp.together(equation.subs(known)))
        numer = sp.expand(numer)
        if numer != 0:
            polys.append(numer)
    return polys, (a0, a1, a2, a3)


def main() -> None:
    u, x = sp.symbols("u x")
    z = u - 2
    p_poly = sp.expand(z**4 - 4 * z**2 + 2)
    cubic = sp.expand(x**3 - 27 * u**2 * x + u**3 * (p_poly**2 - 54))
    factors = sp.factor_list(cubic, x)
    if factors[0] != 1 or len(factors[1]) != 1 or factors[1][0][1] != 1:
        fail(f"cubic factored: {factors}")
    if sp.degree(cubic, x) != 3:
        fail("cubic degree")
    print("Weierstrass cubic is irreducible over Q(u) as a cubic in x")

    polys, gens = remainder_polys()
    if len(polys) != 6:
        fail(f"expected 6 remainders, got {len(polys)}")
    basis = list(sp.groebner(polys, *gens, order="grlex", modulus=19))
    if basis != [1]:
        fail(f"Gröbner basis over F_19 is {basis}, not (1)")
    print("no monic degree-4 polynomial MW section (Gröbner basis 1 over F_19)")
    print("ALL_601_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
