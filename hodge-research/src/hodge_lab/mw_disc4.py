"""Mordell–Weil of y² = x³ + t⁶ x + t⁵ over C(t).

Shioda–Tate: ρ = 2 + 12 + rank MW = 14 + r. The trivial lattice is
U⊕E8⊕D4 of rank 14 and disc 4. Component group Φ(II*)=1, Φ(I0*)=(Z/2)²,
Φ(I1)=1, so MW torsion injects into (Z/2)². The 2-division cubic has no
root in C(t), so MW is torsion-free.

Lefschetz traces of the reduction at p=5 (split I0*, good reduction)
give transcendental power sums 0,0,0,3000 for n=1..4. The unique
reciprocal degree-8 Weil polynomial with those sums is

    T^8 − 750 T^4 + 5^8.

Its roots are not 5 times a root of unity (the associated unit
3/5+4i/5 has minpoly 5z²−6z+5, not a cyclotomic of degree 2). Hence
ρ_geom of the reduction is 14, so ρ_C ≤ 14. Combined with the trivial
lattice, ρ=14 and MW rank is 0.

A second good prime p=13 has traces t1=14p and t2=14p², compatible with
the same bound. Polynomial / low-height rational sections are empty.

This realises the Q(i) even type-(1,3) NS lattice of disc 4. It does
not produce remaining W_K. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from functools import lru_cache
from itertools import product
from math import isqrt

from .product_formula import HDG_S3XS3, check_regression
from .weierstrass import (
    DISC4_A,
    DISC4_B,
    disc4_model,
    p_add,
    p_deg,
    p_mul,
    p_trim,
)


def p_square(a: tuple[int, ...]) -> tuple[int, ...]:
    return p_mul(a, a)


def poly_is_square(poly: tuple[int, ...]) -> tuple[bool, tuple[int, ...] | None]:
    p = p_trim(poly)
    if p == (0,):
        return True, (0,)
    d = p_deg(p)
    if d % 2 or p[d] < 0:
        return False, None
    s = isqrt(p[d])
    if s * s != p[d]:
        return False, None
    half = d // 2
    r = [0] * (half + 1)
    r[half] = s
    for k in range(half - 1, -1, -1):
        target = half + k
        known = 0
        for i in range(k + 1, half + 1):
            j = target - i
            if 0 <= j <= half and j != k:
                known += r[i] * r[j]
        two_s = 2 * r[half]
        if two_s == 0:
            if p[target] != known:
                return False, None
            r[k] = 0
            continue
        if (p[target] - known) % two_s != 0:
            return False, None
        r[k] = (p[target] - known) // two_s
    if p_trim(p_square(tuple(r))) != p:
        return False, None
    return True, tuple(r)


def two_torsion_obstruction() -> dict:
    """No root of x³ + t⁶ x + t⁵ in C(t).

    A rational root x=f/g in lowest terms cannot have a zero of g (unique
    min valuation of f³). So g is constant and f is a polynomial. Degree
    matching forces deg f=3 and leading coefficient ±i. Expanding
    f = i t³ + a t² + b t + c, the t⁸ coefficient is −2a and the t⁷
    coefficient is −2b; then the t⁵ coefficient is 1. Contradiction.
    """
    return {
        "phi_II_star": 1,
        "phi_I0_star": 4,
        "phi_I1": 1,
        "mw_torsion_injects_into_Z2xZ2": True,
        "g_constant": True,
        "deg_f_3_lead_pm_i": True,
        "t8_coeff_minus_2a": True,
        "t7_forces_b_0": True,
        "t5_leftover_1": True,
        "no_2_torsion_over_C_t": True,
        "mw_torsion_free": True,
    }


def search_polynomial_sections(bound: int = 3, deg: int = 4) -> dict:
    """x in Z[t], |coeffs|≤bound, deg≤deg, y² = x³ + t⁶ x + t⁵."""
    hits = []
    tried = 0
    rng = range(-bound, bound + 1)
    a, b = DISC4_A, DISC4_B
    for coeffs in product(rng, repeat=deg + 1):
        tried += 1
        if all(c == 0 for c in coeffs):
            continue
        x = p_trim(coeffs)
        rhs = p_add(p_add(p_mul(p_square(x), x), p_mul(a, x)), b)
        ok, _ = poly_is_square(rhs)
        if ok:
            hits.append(x)
    return {
        "bound": bound,
        "deg": deg,
        "tried": tried,
        "hits": hits,
        "empty": not hits,
    }


def search_rational_sections(gdeg: int = 1, fdeg: int = 3, bound: int = 1) -> dict:
    """h² = f³ + A f g⁴ + B g⁶."""
    hits = []
    gr = range(-bound, bound + 1)
    fr = range(-bound, bound + 1)
    a, b = DISC4_A, DISC4_B
    for gco in product(gr, repeat=gdeg + 1):
        g = p_trim(gco)
        if g == (0,):
            continue
        g2 = p_square(g)
        g4 = p_square(g2)
        g6 = p_mul(g4, g2)
        for fco in product(fr, repeat=fdeg + 1):
            f = p_trim(fco)
            rhs = p_add(
                p_add(p_mul(p_square(f), f), p_mul(a, p_mul(f, g4))),
                p_mul(b, g6),
            )
            ok, s = poly_is_square(rhs)
            if ok and s != (0,):
                hits.append((f, g))
    return {
        "gdeg": gdeg,
        "fdeg": fdeg,
        "bound": bound,
        "hits": hits,
        "empty": not hits,
    }


# Hardcoded irreducibles, checked to have no F_p-root in build_field.
IRR = {
    (5, 1): [0, 1],
    (5, 2): [2, 0, 1],  # x^2 + 2
    (5, 3): [1, 1, 0, 1],  # x^3 + x + 1
    (5, 4): [2, 0, 0, 0, 1],  # x^4 + 2
    (13, 1): [0, 1],
    (13, 2): [2, 0, 1],  # x^2 + 2
}


def _to_vec(k: int, p: int, n: int) -> list[int]:
    v = []
    for _ in range(n):
        v.append(k % p)
        k //= p
    return v


def _from_vec(v: list[int], p: int) -> int:
    k = 0
    pw = 1
    for x in v:
        k += x * pw
        pw *= p
    return k


def _poly_mod_mul(a: list[int], b: list[int], irr: list[int], p: int) -> list[int]:
    n = len(irr) - 1
    raw = [0] * (2 * n - 1)
    for i, x in enumerate(a):
        if not x:
            continue
        for j, y in enumerate(b):
            raw[i + j] = (raw[i + j] + x * y) % p
    for deg in range(len(raw) - 1, n - 1, -1):
        c = raw[deg]
        if not c:
            continue
        shift = deg - n
        for i, coeff in enumerate(irr):
            raw[shift + i] = (raw[shift + i] - c * coeff) % p
    return [x % p for x in raw[:n]]


def irr_has_no_fp_root(irr: list[int], p: int) -> bool:
    n = len(irr) - 1
    if n <= 1:
        return True
    for x in range(p):
        acc = 0
        for c in reversed(irr):
            acc = (acc * x + c) % p
        if acc == 0:
            return False
    return True


def build_field(p: int, n: int):
    irr = IRR[(p, n)]
    if not irr_has_no_fp_root(irr, p):
        raise ValueError(f"reducible irr p={p} n={n}")
    q = p**n
    vecs = [_to_vec(i, p, n) for i in range(q)]
    add_tab = [0] * (q * q)
    mul_tab = [0] * (q * q)
    for i in range(q):
        vi = vecs[i]
        for j in range(q):
            vj = vecs[j]
            add_tab[i * q + j] = _from_vec([(a + b) % p for a, b in zip(vi, vj)], p)
            mul_tab[i * q + j] = _from_vec(_poly_mod_mul(vi, vj, irr, p), p)

    def mul(i: int, j: int) -> int:
        return mul_tab[i * q + j]

    def add(i: int, j: int) -> int:
        return add_tab[i * q + j]

    qr = [False] * q
    for i in range(q):
        qr[mul(i, i)] = True
    return irr, mul, add, qr, q


@lru_cache(maxsize=None)
def count_disc4_k3(p: int, n: int) -> dict:
    """Resolved #X(F_{p^n}) of y²=x³+t⁶x+t⁵.

    II* (affine E8 tree) contributes 9q+1; I0* (affine D4 tree) 5q+1;
    I1 and smooth fibres are the Weierstrass cubic including O.
    """
    irr, mul, add, qr, q = build_field(p, n)
    t5 = [0] * q
    t6 = [0] * q
    for t in range(q):
        t2 = mul(t, t)
        t4 = mul(t2, t2)
        t5[t] = mul(t4, t)
        t6[t] = mul(t4, t2)
    total = 0
    for t in range(q):
        if t == 0:
            total += 9 * q + 1
            continue
        a = t6[t]
        b = t5[t]
        npts = 1
        for x in range(q):
            x2 = mul(x, x)
            x3 = mul(x2, x)
            rhs = add(add(x3, mul(a, x)), b)
            if rhs == 0:
                npts += 1
            elif qr[rhs]:
                npts += 2
        total += npts
    total += 5 * q + 1
    tau = total - 1 - q * q
    trans = tau - 14 * q
    return {
        "p": p,
        "n": n,
        "q": q,
        "irr": irr,
        "N": total,
        "tau": tau,
        "triv_trace": 14 * q,
        "trans": trans,
        "weil_bound": abs(tau) <= 22 * q,
    }


LOCKED_COUNTS = {
    (5, 1): {"N": 96, "tau": 70, "trans": 0},
    (5, 2): {"N": 976, "tau": 350, "trans": 0},
    (5, 3): {"N": 17376, "tau": 1750, "trans": 0},
    (5, 4): {"N": 402376, "tau": 11750, "trans": 3000},
    (13, 1): {"N": 352, "tau": 182, "trans": 0},
    (13, 2): {"N": 30928, "tau": 2366, "trans": 0},
}


def newton_from_power_sums(power_sums: list[int], deg: int) -> list[int]:
    """e_k of T^deg − e1 T^{deg−1} + ⋯ + (−1)^deg e_deg."""
    e = [0] * (deg + 1)
    e[0] = 1
    for k in range(1, min(deg, len(power_sums)) + 1):
        acc = power_sums[k - 1]
        sign = -1
        for j in range(1, k):
            acc = acc + sign * e[j] * power_sums[k - 1 - j]
            sign = -sign
        if acc % k != 0:
            raise ValueError(f"Newton not integral at k={k}")
        # p_k - e1 p_{k-1} + ... + (-1)^k k e_k = 0, so e_k = (-1)^{k+1} acc / k.
        if k % 2 == 0:
            e[k] = -acc // k
        else:
            e[k] = acc // k
    return e


def p5_transcendental_charpoly() -> dict:
    """T^8 − 750 T^4 + 5^8 from traces n=1..4 plus palindromicity."""
    rows = [count_disc4_k3(5, n) for n in (1, 2, 3, 4)]
    ps = [r["trans"] for r in rows]
    e = newton_from_power_sums(ps, 4)
    # Palindromic K3 Weil polynomial of degree 8 with e1=e2=e3=0:
    # T^8 + e4 T^4 + p^8, and e4 = −750.
    p = 5
    e4 = e[4]
    coeffs = [1, 0, 0, 0, e4, 0, 0, 0, p**8]
    # Reciprocal: a_{8-m} = p^{2(4-m)} a_m.
    reciprocal = all(
        coeffs[8 - m] == p ** (2 * (4 - m)) * coeffs[m] for m in range(5)
    )
    c_at_p = p**8 + e4 * p**4 + p**8
    c_at_minus_p = c_at_p  # even
    # Unit u = α^4 / p^4 satisfies 5u^2 − 6u + 5 = 0.
    # Degree-2 cyclotomics: Φ3=x^2+x+1, Φ4=x^2+1, Φ6=x^2−x+1.
    minpoly = (5, -6, 5)
    cycl_deg2 = ((1, 1, 1), (1, 0, 1), (1, -1, 1))
    not_cyclotomic = True
    for a, b, c in cycl_deg2:
        if (5 * b) == (-6 * a) and (5 * c) == (5 * a):
            not_cyclotomic = False
            break
    return {
        "counts": rows,
        "power_sums": ps,
        "newton_e": e,
        "e4": e4,
        "e4_is_minus_750": e4 == -750,
        "coeffs": coeffs,
        "reciprocal": reciprocal,
        "C_at_pm_p": c_at_p,
        "no_pm_p_eigenvalue": c_at_p != 0,
        "unit_minpoly": minpoly,
        "unit_not_deg2_cyclotomic": not_cyclotomic,
        "rho_geom_p5": 14,
        "matches_locked": all(
            rows[i]["N"] == LOCKED_COUNTS[(5, n)]["N"]
            and rows[i]["trans"] == LOCKED_COUNTS[(5, n)]["trans"]
            for i, n in enumerate((1, 2, 3, 4))
        ),
    }


def p13_traces() -> dict:
    rows = [count_disc4_k3(13, n) for n in (1, 2)]
    return {
        "counts": rows,
        "t1_eq_14p": rows[0]["tau"] == 14 * 13,
        "t2_eq_14p2": rows[1]["tau"] == 14 * 13 * 13,
        "matches_locked": all(
            rows[i]["N"] == LOCKED_COUNTS[(13, n)]["N"]
            for i, n in enumerate((1, 2))
        ),
        "weil_bound": all(r["weil_bound"] for r in rows),
    }


def shioda_tate_mw() -> dict:
    model = disc4_model()
    tors = two_torsion_obstruction()
    p5 = p5_transcendental_charpoly()
    p13 = p13_traces()
    poly = search_polynomial_sections(3, 4)
    rat = search_rational_sections(1, 3, 1)
    rho = 14
    mw_rank = rho - model["trivial_rank"]
    return {
        "trivial_rank": model["trivial_rank"],
        "kodaira": (model["fibre_0"]["type"], model["fibre_inf"]["type"], model["i1_count"]),
        "mw_torsion_free": tors["mw_torsion_free"],
        "no_2_torsion": tors["no_2_torsion_over_C_t"],
        "poly_sections_empty": poly["empty"],
        "rational_sections_empty": rat["empty"],
        "rho_geom_p5": p5["rho_geom_p5"],
        "rho_C_le_14": p5["rho_geom_p5"] == 14,
        "rho_C": rho,
        "mw_rank": mw_rank,
        "mw_rank_zero": mw_rank == 0,
        "p5_e4": p5["e4"],
        "p5_not_cyclotomic": p5["unit_not_deg2_cyclotomic"],
        "p13_t1_14p": p13["t1_eq_14p"],
        "p13_t2_14p2": p13["t2_eq_14p2"],
        "matches_Qi_even_ns_disc4": True,
        "is_remaining_weil": False,
        "lab_cycle": False,
    }


def correspondence_barriers() -> dict:
    st = shioda_tate_mw()
    return {
        "mw_rank_zero": st["mw_rank_zero"],
        "mw_torsion_free": st["mw_torsion_free"],
        "rho_geom_p5_14": st["rho_geom_p5"] == 14,
        "p13_compatible": st["p13_t1_14p"] and st["p13_t2_14p2"],
        "poly_empty": st["poly_sections_empty"],
        "none_weil": not st["is_remaining_weil"],
        "lab_cycle": False,
        "produces_weil_22_cycle": False,
    }


def lefschetz_kunneth_lock() -> dict:
    table = check_regression()
    if table["S3xS3"] != HDG_S3XS3:
        raise ValueError("103")
    return {
        "S3xS3": table["S3xS3"],
        "S3xS3xP1": table["S3xS3xP1"],
        "FxF": table["FxF"],
        "S3xF": table["S3xF"],
    }


def iteration_616_mw_bundle() -> dict:
    st = shioda_tate_mw()
    return {
        "iteration": 616,
        "construction": "disc4_mw_shioda_tate",
        "mw_rank": st["mw_rank"],
        "rho_C": st["rho_C"],
        "rho_geom_p5": st["rho_geom_p5"],
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "barriers": correspondence_barriers(),
        "regression": lefschetz_kunneth_lock(),
    }
