#!/usr/bin/env python3
"""Iteration 605 sympy: RM and CM field degrees used by the product formula.

Confirms that the degrees plugged into Hom_Hdg are the degrees of the
named fields: Q, Q(i), Q(μ), Q(ζ5). Does not claim the Hodge conjecture.
"""

from __future__ import annotations

import sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import (  # noqa: E402
    FALSE_RM_DEGREE,
    FERMAT_END_DEGREE,
    S3_END_DEGREE,
    hdg_k3_square,
    hdg_k3_square_times_p1,
    hom_hdg_rank,
)


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def field_degrees() -> None:
    t = sp.symbols("t")
    i = sp.I
    mp_i = sp.Poly(sp.minpoly(i, t), t)
    if mp_i != sp.Poly(t**2 + 1, t):
        fail(f"minpoly i {mp_i}")
    if mp_i.degree() != FERMAT_END_DEGREE:
        fail("Q(i) degree")

    # μ = ζ_16 + ζ_16^{-1} is a root of T^4 - 4 T^2 + 2.
    mu_poly = sp.Poly(t**4 - 4 * t**2 + 2, t)
    if not mu_poly.is_irreducible:
        fail("Q(mu) poly")
    if mu_poly.degree() != FALSE_RM_DEGREE:
        fail("Q(mu) degree")

    zeta5 = sp.exp(2 * sp.pi * sp.I / 5)
    mp5 = sp.Poly(sp.minpoly(zeta5, t), t)
    if mp5 != sp.Poly(t**4 + t**3 + t**2 + t + 1, t):
        fail(f"cyclotomic 5 {mp5}")
    if mp5.degree() != 4:
        fail("Q(zeta5) degree")

    if S3_END_DEGREE != 1:
        fail("Q degree")
    print("field degrees: Q=1, Q(i)=2, Q(mu)=4, Q(zeta5)=4")


def degrees_feed_formula() -> None:
    if hom_hdg_rank(
        t_rank_a=2,
        t_rank_b=2,
        end_degree_a=FERMAT_END_DEGREE,
        end_degree_b=FERMAT_END_DEGREE,
        isomorphic=True,
    ) != FERMAT_END_DEGREE:
        fail("CM2 Hom")
    if hdg_k3_square(20, FERMAT_END_DEGREE) != 404:
        fail("F x F from minpoly degree")
    if hdg_k3_square_times_p1(10, FALSE_RM_DEGREE) != 126:
        fail("false RM from minpoly degree")
    if hdg_k3_square_times_p1(10, S3_END_DEGREE) != 123:
        fail("true fivefold from Q")
    if hdg_k3_square(18, 4) != 330:
        fail("CM by Q(zeta5) square")
    print("field degrees plug into 404 / 126 / 123 / 330")


def disc1_eigenwedge_over_i() -> None:
    """Independent expansion of det H_σ with sympy Gaussian integers."""
    from itertools import combinations, product

    combos = list(combinations(range(8), 4))
    index = {c: i for i, c in enumerate(combos)}

    def perm_sign(idxs):
        vals = list(idxs)
        sign = 1
        for a in range(4):
            m = min(range(a, 4), key=lambda t: vals[t])
            if m != a:
                vals[a], vals[m] = vals[m], vals[a]
                sign = -sign
            if a and vals[a] == vals[a - 1]:
                return None, None
        return sign, tuple(vals)

    i = sp.I
    # u_j = α_j - i β_j on + factors, α_j + i β_j on - factors.
    vecs = []
    signs = (1, 1, -1, -1)
    for j, s in enumerate(signs):
        v = [sp.Integer(0)] * 8
        v[2 * j] = sp.Integer(1)
        v[2 * j + 1] = -s * i
        vecs.append(v)
    re = [0] * 70
    im = [0] * 70
    supports = [[(k, v[k]) for k in range(8) if v[k] != 0] for v in vecs]
    for choice in product(*supports):
        idxs = [c[0] for c in choice]
        coeff = sp.Integer(1)
        for _, c in choice:
            coeff *= c
        sign, key = perm_sign(idxs)
        if sign is None:
            continue
        coeff = sp.expand(sign * coeff)
        re[index[key]] += int(sp.re(coeff))
        im[index[key]] += int(sp.im(coeff))
    from hodge_lab.weil_type import disc1_identity

    data = disc1_identity()
    if re != data["re"] or im != data["im"]:
        fail("sympy eigenwedge disagrees with stdlib identity")
    print("sympy Gaussian expansion matches the disc=1 identity")


def main() -> None:
    field_degrees()
    degrees_feed_formula()
    disc1_eigenwedge_over_i()
    print("ALL_605_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
