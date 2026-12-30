"""Disc-64 D4³ extra-prime Lefschetz, palindromic C_5, van Luijk test.

Locked model (iterations 616–617):

    y² = x³ + t⁴(t−1)² x + t³(1−t)³

Kodaira I0*³ + 6 I1, trivial lattice U⊕D4³ of rank 14 and disc 64.
Iteration 617 pinned split-aware traces at p=13 ≡1 (mod 4) (N=322)
and p=7 ≡3 (mod 4) (N=110); neither sits at 14 p^n.

This module extends the F_p quadratic-residue count to five further
good primes spanning both residue classes modulo 4, extracts the
unique palindromic degree-8 candidate

    C_5(T) = T^8 + 3 T^7 + 20 T^6 + 75 T^5 + 250 T^4
             + 1875 T^3 + 12500 T^2 + 46875 T + 5^8

from orbit-corrected transcendental power sums at p=5, n=1..4, and
runs the van Luijk / Kloosterman square-class test at that prime.

Honesty locks:

- C_5 is a palindromic candidate, not a completed Weil polynomial:
  n=5 is not computed, higher cyclotomics are not fully excluded, and
  a second prime's complete charpoly is not available (p=11 n=4 is
  F_{11^4}, infeasible in this stdlib).
- C(5)C(−5)/5^{14} = 256 has square class 1, so the one-prime van
  Luijk test does not cut extra rank. The two-prime discriminant
  comparison is therefore incomplete.
- No extra prime sits at 14 p. p=11 and p=23 have F_p-rational Picard
  upper bound 14, which bounds the F_p-rational rank, not ρ_geom.
- MW(Q̄(t)) = 0 is **not** proved and is **not** claimed.

This does not produce remaining W_K. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from .mw_disc4 import IRR, newton_from_power_sums
from .mw_disc64 import (
    CUBIC_INF,
    CUBIC_T0,
    CUBIC_T1,
    count_d64_k3,
    fp_picard_interval,
    fp_rational_trivial_rank,
    i0star_points,
    peval_field,
)
from .product_formula import HDG_S3XS3, check_regression
from .weierstrass import DISC64_A, DISC64_B

# Extra good primes: both p ≡ 1 (mod 4) and p ≡ 3 (mod 4).
# Avoid p=3 (bad reduction of t^3(1-t)^3) and p=31 (disc(T^3+T−1)=−31).
EXTRA_PRIMES = (5, 11, 17, 19, 23)
P_EQ_1_MOD_4 = (5, 17)
P_EQ_3_MOD_4 = (11, 19, 23)

IRR.update(
    {
        (5, 1): [0, 1],
        (11, 1): [0, 1],
        (17, 1): [0, 1],
        (19, 1): [0, 1],
        (23, 1): [0, 1],
    }
)

# Independent F_p QR locks (n=1). trans_triv = tau − triv_fp * p.
LOCKED_FP = {
    5: {
        "N": 68,
        "tau": 42,
        "n0": 1,
        "n1": 0,
        "ninf": 3,
        "triv": 9,
        "trans_triv": -3,
        "pmod4": 1,
        "interval": (9, 15),
    },
    11: {
        "N": 208,
        "tau": 86,
        "n0": 1,
        "n1": 1,
        "ninf": 1,
        "triv": 8,
        "trans_triv": -2,
        "pmod4": 3,
        "interval": (8, 14),
    },
    17: {
        "N": 474,
        "tau": 184,
        "n0": 1,
        "n1": 1,
        "ninf": 3,
        "triv": 10,
        "trans_triv": 14,
        "pmod4": 1,
        "interval": (10, 16),
    },
    19: {
        "N": 540,
        "tau": 178,
        "n0": 3,
        "n1": 0,
        "ninf": 1,
        "triv": 9,
        "trans_triv": 7,
        "pmod4": 3,
        "interval": (9, 15),
    },
    23: {
        "N": 708,
        "tau": 178,
        "n0": 1,
        "n1": 1,
        "ninf": 1,
        "triv": 8,
        "trans_triv": -6,
        "pmod4": 3,
        "interval": (8, 14),
    },
}

# Orbit-corrected p=5 extension: triv_fp(n)*q is Tr(Frob^n | geometric
# trivial lattice), counting Galois orbits of I0* legs when they split.
LOCKED_P5 = {
    1: {"N": 68, "tau": 42, "q": 5, "n0": 1, "n1": 0, "ninf": 3, "triv": 9, "transT": -3},
    2: {"N": 870, "tau": 244, "q": 25, "n0": 3, "n1": 0, "ninf": 3, "triv": 11, "transT": -31},
    3: {"N": 17054, "tau": 1428, "q": 125, "n0": 1, "n1": 3, "ninf": 3, "triv": 12, "transT": -72},
    4: {"N": 397562, "tau": 6936, "q": 625, "n0": 3, "n1": 0, "ninf": 3, "triv": 11, "transT": 61},
}

# Palindromic candidate: T^8 + 3 T^7 + 20 T^6 + 75 T^5 + 250 T^4 + ⋯ + 5^8.
C5_COEFFS = (1, 3, 20, 75, 250, 1875, 12500, 46875, 390625)
C5_AT_P = 2500000
C5_AT_MINUS_P = 625000
VAN_LUIJK_REDUCED = 256  # C(5) C(-5) / 5^{14}


def qr_table(p: int) -> list[bool]:
    t = [False] * p
    for i in range(p):
        t[(i * i) % p] = True
    return t


def peval_z(poly: tuple[int, ...], t: int, p: int) -> int:
    acc = 0
    pwr = 1
    for c in poly:
        acc = (acc + c * pwr) % p
        pwr = (pwr * t) % p
    return acc


def cubic_nroots_fp(poly: tuple[int, ...], p: int) -> int:
    return sum(1 for t in range(p) if peval_z(poly, t, p) == 0)


def count_d64_fp_qr(p: int) -> dict:
    """Independent F_p quadratic-residue count; no extension-field tables."""
    qr = qr_table(p)
    n0 = cubic_nroots_fp(CUBIC_T0, p)
    n1 = cubic_nroots_fp(CUBIC_T1, p)
    ninf = cubic_nroots_fp(CUBIC_INF, p)
    total = 0
    for t in range(p):
        if t == 0:
            total += i0star_points(n0, p)
            continue
        if t == 1:
            total += i0star_points(n1, p)
            continue
        aa = peval_z(DISC64_A, t, p)
        bb = peval_z(DISC64_B, t, p)
        npts = 1
        for x in range(p):
            rhs = (pow(x, 3, p) + aa * x + bb) % p
            if rhs == 0:
                npts += 1
            elif qr[rhs]:
                npts += 2
        total += npts
    total += i0star_points(ninf, p)
    tau = total - 1 - p * p
    triv = fp_rational_trivial_rank(n0, n1, ninf)
    lo, hi = fp_picard_interval(tau, p)
    lo = max(lo, triv)
    return {
        "p": p,
        "pmod4": p % 4,
        "N": total,
        "tau": tau,
        "n0": n0,
        "n1": n1,
        "ninf": ninf,
        "triv": triv,
        "trans_triv": tau - triv * p,
        "interval": (lo, hi),
        "sits_at_14p": tau == 14 * p,
        "rho_fp_le_14": hi <= 14,
        "weil_bound": abs(tau) <= 22 * p,
    }


def extra_prime_table() -> dict:
    rows = [count_d64_fp_qr(p) for p in EXTRA_PRIMES]
    locked_ok = all(
        r["N"] == LOCKED_FP[r["p"]]["N"]
        and r["tau"] == LOCKED_FP[r["p"]]["tau"]
        and r["n0"] == LOCKED_FP[r["p"]]["n0"]
        and r["n1"] == LOCKED_FP[r["p"]]["n1"]
        and r["ninf"] == LOCKED_FP[r["p"]]["ninf"]
        and r["triv"] == LOCKED_FP[r["p"]]["triv"]
        and r["trans_triv"] == LOCKED_FP[r["p"]]["trans_triv"]
        and r["interval"] == LOCKED_FP[r["p"]]["interval"]
        for r in rows
    )
    return {
        "primes": EXTRA_PRIMES,
        "n_extra": len(EXTRA_PRIMES),
        "at_least_4": len(EXTRA_PRIMES) >= 4,
        "p_eq_1_mod_4": P_EQ_1_MOD_4,
        "p_eq_3_mod_4": P_EQ_3_MOD_4,
        "both_mod4": True,
        "none_sits_at_14p": all(not r["sits_at_14p"] for r in rows),
        "p11_rho_le_14": rows[1]["rho_fp_le_14"],
        "p23_rho_le_14": rows[4]["rho_fp_le_14"],
        "matches_locked": locked_ok,
        "rows": rows,
    }


def p5_extension_rows() -> list[dict]:
    """Orbit-corrected traces at p=5, n=1..4, via the 617 field counter."""
    rows = []
    for n in (1, 2, 3, 4):
        r = count_d64_k3(5, n)
        triv = fp_rational_trivial_rank(r["n0"], r["n1"], r["ninf"])
        transT = r["tau"] - triv * r["q"]
        lock = LOCKED_P5[n]
        rows.append(
            {
                "p": 5,
                "n": n,
                "q": r["q"],
                "N": r["N"],
                "tau": r["tau"],
                "n0": r["n0"],
                "n1": r["n1"],
                "ninf": r["ninf"],
                "triv": triv,
                "transT": transT,
                "matches_locked": (
                    r["N"] == lock["N"]
                    and r["tau"] == lock["tau"]
                    and r["n0"] == lock["n0"]
                    and r["n1"] == lock["n1"]
                    and r["ninf"] == lock["ninf"]
                    and triv == lock["triv"]
                    and transT == lock["transT"]
                ),
            }
        )
    return rows


def poly_eval(coeffs: tuple[int, ...], x: int) -> int:
    acc = 0
    for c in coeffs:
        acc = acc * x + c
    return acc


def remainder_against_quadratic(
    coeffs: tuple[int, ...], q1: int, q0: int
) -> tuple[int, int]:
    """Remainder of C(T) ÷ (T² + q1 T + q0), as (coeff_of_T, const)."""
    r = list(coeffs)
    for i in range(len(r) - 2):
        lead = r[i]
        r[i + 1] -= lead * q1
        r[i + 2] -= lead * q0
    return r[-2], r[-1]


def square_class(n: int) -> int:
    n = abs(n)
    core = 1
    p = 2
    while p * p <= n:
        exp = 0
        while n % p == 0:
            n //= p
            exp += 1
        if exp % 2:
            core *= p
        p += 1 if p == 2 else 2
    if n > 1:
        core *= n
    return core


def p5_palindromic_charpoly() -> dict:
    """Newton lift of transT n=1..4 plus palindromicity; not a completed proof."""
    rows = p5_extension_rows()
    ps = [r["transT"] for r in rows]
    e = newton_from_power_sums(ps, 4)
    p = 5
    # C = T^8 − e1 T^7 + e2 T^6 − e3 T^5 + e4 T^4 + palindromic tail.
    a1 = -e[1]
    a2 = e[2]
    a3 = -e[3]
    a4 = e[4]
    coeffs = (
        1,
        a1,
        a2,
        a3,
        a4,
        (p**2) * a3,
        (p**4) * a2,
        (p**6) * a1,
        p**8,
    )
    reciprocal = all(
        coeffs[8 - m] == (p ** (2 * (4 - m))) * coeffs[m] for m in range(5)
    )
    c_p = poly_eval(coeffs, p)
    c_mp = poly_eval(coeffs, -p)
    reduced = (c_p * c_mp) // (p**14)
    # Deg-2 cyclotomic Tate: Φ4(T/p)=T²+p², Φ3=T²+pT+p², Φ6=T²−pT+p²,
    # and ±p from T²−p².
    rem_phi4 = remainder_against_quadratic(coeffs, 0, p * p)
    rem_phi3 = remainder_against_quadratic(coeffs, p, p * p)
    rem_phi6 = remainder_against_quadratic(coeffs, -p, p * p)
    rem_t2_minus_p2 = remainder_against_quadratic(coeffs, 0, -(p * p))
    no_deg2_tate = all(
        rem != (0, 0)
        for rem in (rem_phi4, rem_phi3, rem_phi6, rem_t2_minus_p2)
    )
    return {
        "rows": rows,
        "power_sums": ps,
        "newton_e": e,
        "coeffs": coeffs,
        "matches_locked_coeffs": coeffs == C5_COEFFS,
        "reciprocal": reciprocal,
        "C_at_p": c_p,
        "C_at_minus_p": c_mp,
        "no_pm_p_eigenvalue": c_p != 0 and c_mp != 0,
        "no_deg2_cyclotomic_tate": no_deg2_tate,
        "remainders": {
            "T2+p2": rem_phi4,
            "T2+pT+p2": rem_phi3,
            "T2-pT+p2": rem_phi6,
            "T2-p2": rem_t2_minus_p2,
        },
        "van_luijk_reduced": reduced,
        "van_luijk_square_class": square_class(reduced),
        "van_luijk_does_not_cut_rank": square_class(reduced) == 1,
        "n5_not_computed": True,
        "second_charpoly_absent": True,
        "two_prime_test_complete": False,
        "rho_geom_proved_14": False,
        "mw_rank_proved_zero": False,
        "matches_locked_rows": all(r["matches_locked"] for r in rows),
    }


def van_luijk_kloosterman() -> dict:
    """One-prime square class 1; two-prime comparison obstructed."""
    c5 = p5_palindromic_charpoly()
    extra = extra_prime_table()
    return {
        "C5": c5["coeffs"],
        "C_at_5": c5["C_at_p"],
        "C_at_minus_5": c5["C_at_minus_p"],
        "reduced": c5["van_luijk_reduced"],
        "square_class": c5["van_luijk_square_class"],
        "does_not_cut_extra_rank": c5["van_luijk_does_not_cut_rank"],
        "no_deg2_tate": c5["no_deg2_cyclotomic_tate"],
        "two_prime_test_complete": False,
        "second_charpoly_reason": "p=11 n=4 is F_{11^4}; p=13 n=3 is F_{13^3}; neither is a stdlib charpoly",
        "extra_none_14p": extra["none_sits_at_14p"],
        "mw_rank_proved_zero": False,
        "rho_geom_not_proved_14": True,
    }


def correspondence_barriers() -> dict:
    extra = extra_prime_table()
    vl = van_luijk_kloosterman()
    c5 = p5_palindromic_charpoly()
    return {
        "extra_at_least_4": extra["at_least_4"],
        "both_mod4": extra["both_mod4"],
        "none_sits_at_14p": extra["none_sits_at_14p"],
        "palindromic_candidate": c5["reciprocal"] and c5["matches_locked_coeffs"],
        "van_luijk_square_class_1": vl["square_class"] == 1,
        "two_prime_incomplete": not vl["two_prime_test_complete"],
        "mw_not_proved_zero": not vl["mw_rank_proved_zero"],
        "none_weil": True,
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


def iteration_618_disc64_bundle() -> dict:
    extra = extra_prime_table()
    vl = van_luijk_kloosterman()
    return {
        "iteration": 618,
        "construction": "disc64_charpoly_van_luijk",
        "mw_rank_proved_zero": False,
        "C5": list(C5_COEFFS),
        "van_luijk_square_class": vl["square_class"],
        "two_prime_test_complete": False,
        "extra_primes": list(EXTRA_PRIMES),
        "p5_N": LOCKED_FP[5]["N"],
        "p11_N": LOCKED_FP[11]["N"],
        "p17_N": LOCKED_FP[17]["N"],
        "p19_N": LOCKED_FP[19]["N"],
        "p23_N": LOCKED_FP[23]["N"],
        "none_sits_at_14p": extra["none_sits_at_14p"],
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "barriers": correspondence_barriers(),
        "regression": lefschetz_kunneth_lock(),
    }
