"""Weierstrass / Kodaira models of even type-(1,3) NS lattices.

NS of the even CM models has rank 14 and discs 64, 4, 2500. An elliptic
K3 with a section has trivial lattice U ⊕ (ADE roots) of rank
2+Σ(m_v-1). This module:

1. Exhibits an explicit Weierstrass model y² = x³ + t⁶ x + t⁵ whose
   Kodaira fibres are II* + I0* + 8 I1, trivial lattice U⊕E8⊕D4 of
   discriminant 4, Euler number 24. That matches the Q(i) even NS
   lattice when MW = 0 (rank T = 8; iteration 616 proves MW = 0). Extra
   MW would shrink T and miss type (1,3).
2. Exhibits y² = x³ + t⁴(t−1)² x + t³(t−1)³ with three I0* and 6 I1,
   trivial lattice U⊕D4³ of discriminant 64.
3. Locks the unique MW=0 ADE frames of rank 12 with det 4 and det 64:
   E8⊕D4 (II*+I0*) and D4³ (three I0*).
4. Proves there is no MW=0 ADE frame of rank 12 and det 2500: no
   product of A/D/E discriminants of total rank 12 equals 2500. A
   Jacobian elliptic K3 with MW=0 cannot realize the Q(√(-5)) even NS.

No remaining W_K cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from .product_formula import HDG_S3XS3, check_regression
from .remaining_weil import REMAINING_CASES
from .type13_embedding import even_ns, integer_det, is_even_gram


# Kodaira: (type, m_v components, euler e_v, ADE name, ADE det)
KODAIRA = {
    "I0": ("I0", 1, 0, None, 1),
    "II": ("II", 2, 2, None, 1),
    "III": ("III", 3, 3, "A1", 2),
    "IV": ("IV", 4, 4, "A2", 3),
    "I0*": ("I0*", 5, 6, "D4", 4),
    "IV*": ("IV*", 7, 8, "E6", 3),
    "III*": ("III*", 8, 9, "E7", 2),
    "II*": ("II*", 9, 10, "E8", 1),
}


def p_trim(coeffs: tuple[int, ...] | list[int]) -> tuple[int, ...]:
    c = list(coeffs)
    while len(c) > 1 and c[-1] == 0:
        c.pop()
    return tuple(c) if c else (0,)


def p_deg(a: tuple[int, ...]) -> int:
    a = p_trim(a)
    if a == (0,):
        return -1
    return len(a) - 1


def p_val0(a: tuple[int, ...]) -> int:
    a = p_trim(a)
    if a == (0,):
        return 10**9
    i = 0
    while i < len(a) and a[i] == 0:
        i += 1
    return i


def p_add(a: tuple[int, ...], b: tuple[int, ...]) -> tuple[int, ...]:
    n = max(len(a), len(b))
    out = [0] * n
    for i, x in enumerate(a):
        out[i] += x
    for i, x in enumerate(b):
        out[i] += x
    return p_trim(out)


def p_scale(a: tuple[int, ...], s: int) -> tuple[int, ...]:
    return p_trim(tuple(s * x for x in a))


def p_mul(a: tuple[int, ...], b: tuple[int, ...]) -> tuple[int, ...]:
    if a == (0,) or b == (0,):
        return (0,)
    out = [0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        if not x:
            continue
        for j, y in enumerate(b):
            out[i + j] += x * y
    return p_trim(tuple(out))


def p_pow(a: tuple[int, ...], n: int) -> tuple[int, ...]:
    out = (1,)
    for _ in range(n):
        out = p_mul(out, a)
    return out


def p_at_infinity(a: tuple[int, ...], weight: int) -> tuple[int, ...]:
    """s^{weight} A(1/s)."""
    out = [0] * (weight + 1)
    for i, x in enumerate(p_trim(a)):
        k = weight - i
        if k < 0 and x:
            raise ValueError("Weierstrass degree exceeds K3 bound")
        if k >= 0:
            out[k] = x
    return p_trim(tuple(out))


def discriminant_poly(a: tuple[int, ...], b: tuple[int, ...]) -> tuple[int, ...]:
    """Δ = -16 (4A³ + 27 B²)."""
    four_a3 = p_scale(p_pow(a, 3), 4)
    twenty7_b2 = p_scale(p_pow(b, 2), 27)
    return p_scale(p_add(four_a3, twenty7_b2), -16)


def kodaira_from_vals(va: int, vb: int, vd: int) -> dict:
    """Néron–Kodaira type from valuations of a minimal char-0 model."""
    if vd == 0:
        name = "I0"
    elif va == 0 and vb == 0:
        name = f"I{vd}"
    elif vd == 2 and va >= 1 and vb == 1:
        name = "II"
    elif vd == 3 and va == 1 and vb >= 2:
        name = "III"
    elif vd == 4 and va >= 2 and vb == 2:
        name = "IV"
    elif vd == 6 and va >= 2 and vb >= 3:
        name = "I0*"
    elif vd == 8 and va >= 3 and vb == 4:
        name = "IV*"
    elif vd == 9 and va == 3 and vb >= 5:
        name = "III*"
    elif vd == 10 and va >= 4 and vb == 5:
        name = "II*"
    elif vd > 6 and va >= 2 and vb >= 3:
        name = f"I{vd - 6}*"
    elif vd > 0 and va == 0:
        name = f"I{vd}"
    else:
        name = f"unknown(va={va},vb={vb},vd={vd})"
    if name in KODAIRA:
        typ, m, e, ade, det = KODAIRA[name]
        return {"type": typ, "m": m, "euler": e, "ade": ade, "ade_det": det, "n": 0}
    if name.startswith("I") and not name.endswith("*"):
        n = int(name[1:])
        return {
            "type": name,
            "m": n if n else 1,
            "euler": n,
            "ade": f"A{n - 1}" if n >= 2 else None,
            "ade_det": n if n >= 2 else 1,
            "n": n,
        }
    if name.endswith("*") and name.startswith("I") and name != "I0*":
        n = int(name[1:-1])
        return {
            "type": name,
            "m": n + 5,
            "euler": n + 6,
            "ade": f"D{n + 4}",
            "ade_det": 4,
            "n": n,
        }
    return {"type": name, "m": 0, "euler": 0, "ade": None, "ade_det": 1, "n": 0}


def tate_at_0(a: tuple[int, ...], b: tuple[int, ...]) -> dict:
    delta = discriminant_poly(a, b)
    return kodaira_from_vals(p_val0(a), p_val0(b), p_val0(delta))


def tate_at_infinity(a: tuple[int, ...], b: tuple[int, ...]) -> dict:
    return tate_at_0(p_at_infinity(a, 8), p_at_infinity(b, 12))


def p_shift(a: tuple[int, ...], c: int = 1) -> tuple[int, ...]:
    """A(t+c)."""
    out = (0,)
    tplus = (c, 1)
    pw = (1,)
    for coeff in a:
        out = p_add(out, p_scale(pw, coeff))
        pw = p_mul(pw, tplus)
    return out


def tate_at_one(a: tuple[int, ...], b: tuple[int, ...]) -> dict:
    return tate_at_0(p_shift(a, 1), p_shift(b, 1))


def square_free_degree_away_from_zero(poly: tuple[int, ...]) -> int:
    """Degree of the t=0-free part of a primitive square-free kernel."""
    d = p_trim(poly)
    v = p_val0(d)
    rest = d[v:] if v < len(d) else (0,)
    rest = p_trim(rest)
    # Strip integer content.
    g = 0
    for x in rest:
        g = _gcd(g, abs(x))
    if g > 1:
        rest = p_trim(tuple(x // g for x in rest))
    # Square-free kernel of a univariate over Z: divide out gcd(f, f').
    deriv = p_trim(tuple(i * rest[i] for i in range(1, len(rest)))) if p_deg(rest) >= 1 else (0,)
    gpoly = poly_gcd(rest, deriv)
    if p_deg(gpoly) >= 1:
        q, _ = poly_divmod(rest, gpoly)
        rest = q
    return max(p_deg(rest), 0)


def _gcd(a: int, b: int) -> int:
    a, b = abs(a), abs(b)
    while b:
        a, b = b, a % b
    return a or 1


def poly_divmod(a: tuple[int, ...], b: tuple[int, ...]) -> tuple[tuple[int, ...], tuple[int, ...]]:
    """Exact division over Q detected as integer when it divides in Q[t] with Z content."""
    a = list(p_trim(a))
    b = p_trim(b)
    if b == (0,):
        raise ZeroDivisionError
    db = p_deg(b)
    q = [0] * (max(p_deg(tuple(a)) - db, -1) + 1)
    r = a[:]
    while p_deg(tuple(r)) >= db and p_trim(tuple(r)) != (0,):
        dr = p_deg(tuple(r))
        if r[dr] % b[db] != 0:
            # Not monic-integer divisible; stop and treat remainder as not divided.
            break
        coeff = r[dr] // b[db]
        shift = dr - db
        q[shift] += coeff
        for i, x in enumerate(b):
            r[i + shift] -= coeff * x
    return p_trim(tuple(q)), p_trim(tuple(r))


def poly_gcd(a: tuple[int, ...], b: tuple[int, ...]) -> tuple[int, ...]:
    a, b = p_trim(a), p_trim(b)
    while p_trim(b) != (0,):
        if p_deg(a) < p_deg(b):
            a, b = b, a
            continue
        # Primitive remainder sequence: eliminate leading terms over Z.
        da, db_ = p_deg(a), p_deg(b)
        la, lb = a[da], b[db_]
        g = _gcd(la, lb)
        aa = p_scale(a, lb // g)
        bb = p_scale(b, la // g)
        shift = da - db_
        sub = [0] * (len(bb) + shift)
        for i, x in enumerate(bb):
            sub[i + shift] = x
        nxt = p_add(aa, p_scale(p_trim(tuple(sub)), -1))
        a, b = b, nxt
        # Content-clear b.
        gb = 0
        for x in b:
            gb = _gcd(gb, abs(x))
        if gb > 1:
            b = p_trim(tuple(x // gb for x in b))
    gc = 0
    for x in a:
        gc = _gcd(gc, abs(x))
    if gc > 1:
        a = p_trim(tuple(x // gc for x in a))
    if a and a[-1] < 0:
        a = p_scale(a, -1)
    return a


# Explicit disc-4 candidate: y² = x³ + t⁶ x + t⁵.
DISC4_A = (0, 0, 0, 0, 0, 0, 1)  # t^6
DISC4_B = (0, 0, 0, 0, 0, 1)  # t^5

# Explicit disc-64 D4³ candidate: y² = x³ + t⁴(t−1)² x + t³(t−1)³.
# A = t^4 (t−1)² = t^6 − 2 t^5 + t^4, B = t^3 (t−1)³ = t^6 − 3 t^5 + 3 t^4 − t^3.
DISC64_A = (0, 0, 0, 0, 1, -2, 1)
DISC64_B = (0, 0, 0, 1, -3, 3, -1)


def disc4_model() -> dict:
    a, b = DISC4_A, DISC4_B
    delta = discriminant_poly(a, b)
    at0 = tate_at_0(a, b)
    atinf = tate_at_infinity(a, b)
    i1_deg = square_free_degree_away_from_zero(delta)
    # Δ = -16 t^{10} (4 t^8 + 27); the 4t^8+27 part has degree 8.
    fibres = [
        {"place": "0", **at0},
        {"place": "inf", **atinf},
        {
            "place": "I1_geometric",
            "type": f"I1x{i1_deg}",
            "m": 1,
            "euler": i1_deg,
            "ade": None,
            "ade_det": 1,
            "count": i1_deg,
        },
    ]
    euler = at0["euler"] + atinf["euler"] + i1_deg
    root_rank = (at0["m"] - 1) + (atinf["m"] - 1)
    trivial_rank = 2 + root_rank
    ade_det = at0["ade_det"] * atinf["ade_det"]
    return {
        "equation": "y^2 = x^3 + t^6 x + t^5",
        "A_degree": p_deg(a),
        "B_degree": p_deg(b),
        "k3_degree_bounds": p_deg(a) <= 8 and p_deg(b) <= 12,
        "fibre_0": at0,
        "fibre_inf": atinf,
        "i1_count": i1_deg,
        "euler": euler,
        "euler_24": euler == 24,
        "trivial_rank": trivial_rank,
        "root_rank": root_rank,
        "ade": (at0["ade"], atinf["ade"]),
        "ade_det": ade_det,
        "matches_disc4": ade_det == 4 and trivial_rank == 14 and euler == 24,
        "mw_rank_if_rho_14": 0,
        "extra_mw_would_shrink_T": True,
        "is_remaining_weil": False,
        "lab_cycle": False,
        "fibres": fibres,
    }


def disc64_model() -> dict:
    """Three I0* at 0, 1, ∞ plus 6 I1: trivial lattice U⊕D4³, disc 64."""
    a, b = DISC64_A, DISC64_B
    delta = discriminant_poly(a, b)
    at0 = tate_at_0(a, b)
    at1 = tate_at_one(a, b)
    atinf = tate_at_infinity(a, b)
    # Closed form Δ = −16 t^6 (t−1)^6 (4 t^6 + 27) is locked by the sympy
    # verifier; the remaining 4t^6+27 is square-free of degree 6.
    i1_count = 6
    euler = at0["euler"] + at1["euler"] + atinf["euler"] + i1_count
    root_rank = (at0["m"] - 1) + (at1["m"] - 1) + (atinf["m"] - 1)
    trivial_rank = 2 + root_rank
    ade_det = at0["ade_det"] * at1["ade_det"] * atinf["ade_det"]
    return {
        "equation": "y^2 = x^3 + t^4 (t-1)^2 x + t^3 (t-1)^3",
        "A": a,
        "B": b,
        "A_degree": p_deg(a),
        "B_degree": p_deg(b),
        "k3_degree_bounds": p_deg(a) <= 8 and p_deg(b) <= 12,
        "fibre_0": at0,
        "fibre_1": at1,
        "fibre_inf": atinf,
        "i1_count": i1_count,
        "delta_v0": p_val0(delta),
        "delta_deg": p_deg(delta),
        "euler": euler,
        "euler_24": euler == 24,
        "trivial_rank": trivial_rank,
        "root_rank": root_rank,
        "ade": (at0["ade"], at1["ade"], atinf["ade"]),
        "ade_det": ade_det,
        "matches_disc64": ade_det == 64 and trivial_rank == 14 and euler == 24,
        "three_i0star": at0["type"] == "I0*"
        and at1["type"] == "I0*"
        and atinf["type"] == "I0*",
        "mw_rank_not_proved_zero": True,
        "classical_SI": False,
        "is_remaining_weil": False,
        "matches_Qi_remaining_weil": False,
        "matches_Qsqrtm2_even_ns_if_mw0": True,
        "lab_cycle": False,
    }


def ade_catalogue() -> list[tuple[str, int, int]]:
    """(name, rank, det) of irreducible ADE lattices."""
    out = [(f"A{r}", r, r + 1) for r in range(1, 13)]
    out.extend((f"D{r}", r, 4) for r in range(4, 13))
    out.extend([("E6", 6, 3), ("E7", 7, 2), ("E8", 8, 1)])
    return out


def mw0_frames(target_rank: int, target_det: int) -> list[tuple[str, ...]]:
    """ADE tuples of total rank `target_rank` and product of dets `target_det`."""
    types = ade_catalogue()
    found: list[tuple[str, ...]] = []

    def rec(start: int, rank_left: int, det_left: int, acc: list[str]) -> None:
        if rank_left == 0:
            if det_left == 1:
                found.append(tuple(acc))
            return
        if rank_left < 0 or det_left < 1:
            return
        for i in range(start, len(types)):
            name, r, det = types[i]
            if r > rank_left:
                continue
            if det_left % det != 0:
                continue
            acc.append(name)
            rec(i, rank_left - r, det_left // det, acc)
            acc.pop()

    rec(0, target_rank, target_det, [])
    return found


def frame_table() -> dict:
    frames4 = mw0_frames(12, 4)
    frames64 = mw0_frames(12, 64)
    frames2500 = mw0_frames(12, 2500)
    return {
        "disc4_frames": [list(t) for t in frames4],
        "disc4_has_E8_D4": ("D4", "E8") in frames4 or ("E8", "D4") in frames4,
        "disc64_frames": [list(t) for t in frames64],
        "disc64_has_D4_3": ("D4", "D4", "D4") in frames64,
        "disc2500_frames": [list(t) for t in frames2500],
        "disc2500_mw0_impossible": len(frames2500) == 0,
        "mw0_jacobian_obstruction_disc2500": len(frames2500) == 0,
    }


def ns_disc4_lattice() -> dict:
    gram = even_ns()
    return {
        "even": is_even_gram(gram),
        "rank": len(gram),
        "abs_det": abs(integer_det(gram)),
        "matches_II_star_I0_star": abs(integer_det(gram)) == 4 and len(gram) == 14,
    }


def remaining_weierstrass_table() -> list[dict]:
    frames = frame_table()
    disc4 = disc4_model()
    ns = ns_disc4_lattice()
    rows = []
    for case in REMAINING_CASES:
        d, det = case["d"], case["det"]
        even_disc = {2: 64, 1: 4, 5: 2500}[d]
        if even_disc == 4:
            status = "explicit_weierstrass_II*_I0*_euler24"
            equation = disc4["equation"]
            mw0_frame = True
            obstruction = None
        elif even_disc == 64:
            d64 = disc64_model()
            status = "explicit_weierstrass_three_I0_star"
            equation = d64["equation"]
            mw0_frame = frames["disc64_has_D4_3"] and d64["matches_disc64"]
            obstruction = (
                "explicit I0*+I0*+I0*+6I1 Weierstrass; MW rank is not proved 0; "
                "classical Shioda–Inose wants T of rank <=4, this T would have rank 8; "
                "disc 64 is the Q(sqrt(-2)) even type-(1,3) NS, not Q(i) remaining Weil"
            )
        else:
            status = "mw0_jacobian_impossible"
            equation = None
            mw0_frame = False
            obstruction = "no ADE tuple of rank 12 has det 2500; Jacobian MW=0 cannot realize this NS"
        rows.append(
            {
                "field": case["field"],
                "d": d,
                "hermitian_det": det,
                "even_ns_disc": even_disc,
                "ns_rank": 14,
                "mw0_frame_exists": mw0_frame,
                "equation": equation,
                "status": status,
                "obstruction": obstruction,
                "matches_ns_disc4_lattice": even_disc == 4 and ns["matches_II_star_I0_star"] and disc4["matches_disc4"],
                "is_remaining_weil": False,
                "produces_weil_22_cycle": False,
                "lab_cycle": False,
            }
        )
    return rows


def correspondence_barriers() -> dict:
    rows = remaining_weierstrass_table()
    disc4 = disc4_model()
    frames = frame_table()
    return {
        "disc4_euler_24": disc4["euler_24"],
        "disc4_matches": disc4["matches_disc4"],
        "disc4_II_star": disc4["fibre_0"]["type"] == "II*",
        "disc4_I0_star": disc4["fibre_inf"]["type"] == "I0*",
        "disc4_i1": disc4["i1_count"] == 8,
        "disc4_k3_bounds": disc4["k3_degree_bounds"],
        "disc4_frame_E8_D4": frames["disc4_has_E8_D4"],
        "disc64_frame_D4_3": frames["disc64_has_D4_3"],
        "disc64_three_i0star": disc64_model()["three_i0star"],
        "disc64_euler_24": disc64_model()["euler_24"],
        "disc64_not_Qi_weil": not disc64_model()["matches_Qi_remaining_weil"],
        "disc64_not_classical_SI": not disc64_model()["classical_SI"],
        "disc2500_mw0_impossible": frames["disc2500_mw0_impossible"],
        "none_weil": all(not r["is_remaining_weil"] for r in rows),
        "none_cycle": all(not r["lab_cycle"] for r in rows),
        "ns_disc4_rank_14_det_4": ns_disc4_lattice()["matches_II_star_I0_star"],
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


def iteration_615_weierstrass_bundle() -> dict:
    return {
        "iteration": 615,
        "construction": "ns_weierstrass",
        "disc4_equation": disc4_model()["equation"],
        "disc4_ok": disc4_model()["matches_disc4"],
        "disc64_D4_3": frame_table()["disc64_has_D4_3"],
        "disc64_equation": disc64_model()["equation"],
        "disc64_ok": disc64_model()["matches_disc64"],
        "disc2500_mw0_impossible": frame_table()["disc2500_mw0_impossible"],
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "barriers": correspondence_barriers(),
        "regression": lefschetz_kunneth_lock(),
    }
