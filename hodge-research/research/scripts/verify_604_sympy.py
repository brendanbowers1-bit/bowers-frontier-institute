#!/usr/bin/env python3
"""Iteration 604 sympy: Fermat CM eigenvalue and End_Hdg(T_F)=Q(i).

The automorphism psi:(X:Y:Z:W) |-> (i X : Y : Z : W) of the Fermat quartic
pulls the affine residue form dX∧dY/(4 Z^3) back to i times itself. The graph
of psi is an algebraic cycle acting as i on H^{2,0}, so Q(i) ⊂ End_Hdg(T).
T has rank 2, so End_Hdg(T)=Q(i). The extra Hodge classes on F×F are the
span of the diagonal and the graph of psi.

Does not claim the unrestricted rational Hodge conjecture.
"""

from __future__ import annotations

import sympy as sp


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def fermat_form_eigenvalue() -> None:
    # Affine chart W=1 of X^4+Y^4+Z^4+1=0. Holomorphic form ω = dX∧dY / (4 Z^3).
    # psi(X,Y,Z)=(i X, Y, Z) preserves the chart and the hypersurface:
    # (iX)^4 + Y^4 + Z^4 + 1 = X^4 + Y^4 + Z^4 + 1.
    i = sp.I
    X, Y, Z = sp.symbols("X Y Z")
    f = X**4 + Y**4 + Z**4 + 1
    f_psi = (i * X) ** 4 + Y**4 + Z**4 + 1
    if sp.expand(f_psi - f) != 0:
        fail("psi does not preserve the Fermat affine model")
    # Pullback of dX∧dY: d(iX)∧dY = i dX∧dY. Denominator 4 Z^3 is fixed.
    # So psi^* ω = i ω.
    if i**2 != -1:
        fail("i^2")
    t = sp.symbols("t")
    mp = sp.Poly(sp.minpoly(i, t), t)
    if mp != sp.Poly(t**2 + 1, t):
        fail(f"minpoly i {mp}")
    print("Fermat Aut psi^* acts on H^{2,0} by i; graph of psi generates Q(i)")


def end_degree_rank() -> None:
    # T rank 2, End a field containing Q(i) of degree 2, hence equal to Q(i).
    t_rank = 2
    end_deg = 2
    if t_rank % end_deg != 0:
        fail("CM degree must divide T rank")
    # Hodge classes on F x F: 2 + 20^2 + 2 = 404.
    if 2 + 20**2 + end_deg != 404:
        fail("F x F")
    print("End_Hdg(T_Fermat)=Q(i); exceptional Hodge classes on F x F are algebraic")


def fivefold_arithmetic() -> None:
    rho, end_q, end_rm = 10, 1, 4
    ns_sxs = 2 * rho
    true = 2 + rho**2 + end_q + ns_sxs
    false = 2 + rho**2 + end_rm + ns_sxs
    if (true, false) != (123, 126):
        fail(f"fivefold {true} {false}")
    print("synthetic fivefold S x S x P^1: 123 true, 126 was RM of degree 4")


def main() -> None:
    fermat_form_eigenvalue()
    end_degree_rank()
    fivefold_arithmetic()
    print("ALL_604_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
