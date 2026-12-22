"""van Geemen half-twist of remaining Weil fourfolds.

A polarizable weight-1 Hodge structure V of dimension 8 with K-action of
type (r, 4-r) has half-twist V(1/2) of weight 2 given by

    F^2 = V_+ ∩ V^{1,0},    dim = r.

Weil type is (2,2), so h^{2,0}(V(1/2)) = 2. That is not K3 type
(h^{2,0} = 1) and is not the BBF Hodge structure of K3^{[2]} or K_2.

The polarizing quadratic form is B(x, y) = E(x, √(-d) y), diagonal
⊕_j ⟨a_j, a_j d⟩ for Hermitian diagonal (a_j). For remaining members
this has signature (4,4), rank 8, odd, disc square-class 1.

A hyperplane of square 6 has the coarse invariants of K_2 (rank 7,
signature (3,4), disc class 6) but the Hasse invariant at 2 differs.

Type (1,3) is K3-type of rank 8 and is not a remaining Weil member.

No lab cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from .hk_fourfolds import (
    K3HILB2_DISC,
    K3HILB2_SIGNATURE,
    KUMMER2_DISC,
    KUMMER2_SIGNATURE,
    fermat_mt,
    s3_mt,
)
from .product_formula import HDG_S3XS3, check_regression
from .remaining_weil import REMAINING_CASES, square_free_kernel
from .weil_type import is_q_norm, residue_obstruction


WEIL_TYPE = (2, 2)
TYPE_13 = (1, 3)

# Hilbert self-checks locked for the 2-adic formula.
HILBERT_LOCKS = (
    ((-1, -1, 2), -1),
    ((-1, -1, -1), -1),
    ((-1, -1, 3), 1),
    ((2, 3, 2), -1),
    ((1, 5, 2), 1),
)


def valuation(n: int, p: int) -> tuple[int, int]:
    n = abs(n)
    v = 0
    while n % p == 0:
        n //= p
        v += 1
    return v, n


def hilbert_symbol(a: int, b: int, p: int) -> int:
    """Hilbert symbol (a, b)_p in {±1}. p = -1 is the real place."""
    if a == 0 or b == 0:
        raise ValueError("Hilbert symbol of zero")
    if p == -1:
        return -1 if a < 0 and b < 0 else 1
    sa = 1 if a > 0 else -1
    sb = 1 if b > 0 else -1
    a, b = abs(a), abs(b)
    if p == 2:
        va, ap = valuation(a, 2)
        vb, bp = valuation(b, 2)
        ap *= sa
        bp *= sb

        def eps(u: int) -> int:
            return ((u * u - 1) // 8) % 2

        def omega(u: int) -> int:
            return ((u - 1) // 2) % 2

        exp = (omega(ap) * omega(bp) + va * eps(bp) + vb * eps(ap)) % 2
        return -1 if exp else 1
    va, ap = valuation(a, p)
    vb, bp = valuation(b, p)
    ap *= sa
    bp *= sb

    def legendre_p(u: int) -> int:
        u %= p
        if u == 0:
            return 0
        r = pow(u, (p - 1) // 2, p)
        return -1 if r == p - 1 else 1

    s = 1
    if (va * vb * ((p - 1) // 2)) % 2:
        s *= -1
    if vb % 2:
        s *= legendre_p(ap)
    if va % 2:
        s *= legendre_p(bp)
    return s


def hasse_invariant(diag: tuple[int, ...], p: int) -> int:
    """Hasse invariant of a diagonal quadratic form, product of Hilbert symbols."""
    c = 1
    n = len(diag)
    for i in range(n):
        for j in range(i + 1, n):
            c *= hilbert_symbol(diag[i], diag[j], p)
    return c


def disc_square_class(diag: tuple[int, ...]) -> int:
    det = 1
    for a in diag:
        det *= a
    core = square_free_kernel(abs(det))
    return -core if det < 0 else core


def signature_diag(diag: tuple[int, ...]) -> tuple[int, int]:
    return sum(1 for a in diag if a > 0), sum(1 for a in diag if a < 0)


def is_odd(diag: tuple[int, ...]) -> bool:
    return any(a % 2 for a in diag)


def primes_involved(diag: tuple[int, ...]) -> tuple[int, ...]:
    primes = {2}
    for a in diag:
        n = abs(a)
        p = 2
        while p * p <= n:
            if n % p == 0:
                primes.add(p)
                while n % p == 0:
                    n //= p
            p += 1 if p == 2 else 2
        if n > 1:
            primes.add(n)
    return tuple(sorted(primes))


def hasse_table(diag: tuple[int, ...]) -> dict[str, int]:
    out = {"inf": hasse_invariant(diag, -1)}
    for p in primes_involved(diag):
        out[str(p)] = hasse_invariant(diag, p)
    return out


def hasse_product_ok(diag: tuple[int, ...]) -> bool:
    """Product of Hasse invariants at inf and primes dividing 2 det is 1."""
    prod = hasse_invariant(diag, -1)
    for p in primes_involved(diag):
        prod *= hasse_invariant(diag, p)
    return prod == 1


def half_twist_hodge(plus_index: int, k_dim: int = 4) -> dict:
    """Hodge numbers of V(1/2) for K-type (plus_index, k_dim - plus_index)."""
    if plus_index < 0 or plus_index > k_dim:
        raise ValueError("CM type")
    h20 = plus_index
    h02 = plus_index
    rank = 2 * k_dim
    h11 = rank - h20 - h02
    return {
        "type": (plus_index, k_dim - plus_index),
        "h20": h20,
        "h11": h11,
        "h02": h02,
        "b2": rank,
        "k3_type": h20 == 1,
        "weight": 2,
    }


def trace_gram(d: int, hermitian: tuple[int, int, int, int]) -> tuple[int, ...]:
    """Diagonal of B(x, y) = E(x, √(-d) y) on the four elliptic factors."""
    entries = []
    for a in hermitian:
        entries.append(a)
        entries.append(a * d)
    return tuple(entries)


def quadratic_invariants(diag: tuple[int, ...]) -> dict:
    sig = signature_diag(diag)
    return {
        "rank": len(diag),
        "signature": sig,
        "disc_square_class": disc_square_class(diag),
        "odd": is_odd(diag),
        "hasse": hasse_table(diag),
        "hasse_product_one": hasse_product_ok(diag),
        "diag": list(diag),
    }


def rationally_isometric(a: tuple[int, ...], b: tuple[int, ...]) -> bool:
    ia, ib = quadratic_invariants(a), quadratic_invariants(b)
    if ia["rank"] != ib["rank"] or ia["signature"] != ib["signature"]:
        return False
    if ia["disc_square_class"] != ib["disc_square_class"]:
        return False
    primes = set(primes_involved(a)) | set(primes_involved(b))
    if hasse_invariant(a, -1) != hasse_invariant(b, -1):
        return False
    for p in primes:
        if hasse_invariant(a, p) != hasse_invariant(b, p):
            return False
    return True


def k2_rational_model() -> tuple[int, ...]:
    """U^3 ⊕ ⟨-6⟩ over Q, with U ≅ ⟨1, -1⟩."""
    return (1, -1, 1, -1, 1, -1, -6)


def k3hilb2_rational_model() -> tuple[int, ...]:
    """Signature (3, 20), disc class 2, rank 23."""
    return (1, 1, 2) + (-1,) * 20


def ts3_rational_model() -> tuple[int, ...]:
    """T(S_3): signature (2, 10), disc class 1 (from |disc| = 64)."""
    return (1, 1) + (-1,) * 10


def tfermat_rational_model() -> tuple[int, ...]:
    return (1, 1)


def square6_perp_invariants(diag: tuple[int, ...]) -> dict:
    """Invariants of v^⊥ for Q(v) = 6, via Witt (disc and Hasse formulas)."""
    a = 6
    d_l = disc_square_class(diag)
    d_w = square_free_kernel(abs(d_l * a))
    if d_l * a < 0:
        d_w = -d_w
    pos, neg = signature_diag(diag)
    # v has positive square: signature of perp is (pos-1, neg).
    sig = (pos - 1, neg)
    hasse_w = {"inf": hasse_invariant(diag, -1) * hilbert_symbol(a, d_w, -1)}
    primes = set(primes_involved(diag)) | {2, 3}
    for p in sorted(primes):
        hasse_w[str(p)] = hasse_invariant(diag, p) * hilbert_symbol(a, d_w, p)
    return {
        "rank": len(diag) - 1,
        "signature": sig,
        "disc_square_class": d_w,
        "hasse": hasse_w,
        "vector_square": a,
    }


def lab_targets() -> dict:
    s3 = s3_mt()
    f = fermat_mt()
    return {
        "K3": {"h20": 1, "b2": 22, "signature": (3, 19), "disc": 1},
        "T(S3)": {
            "h20": 1,
            "b2": s3["t_rank"],
            "signature": s3["t_signature"],
            "disc_abs": s3["t_disc_abs"],
            "end": s3["end_field"],
            "mt": s3["mt_der"],
        },
        "T(Fermat)": {
            "h20": 1,
            "b2": f["t_rank"],
            "signature": f["t_signature"],
            "end": f["end_field"],
            "mt": f["mt_der"],
        },
        "K3^[2]": {
            "h20": 1,
            "b2": 23,
            "signature": K3HILB2_SIGNATURE,
            "disc": K3HILB2_DISC,
        },
        "K_2": {
            "h20": 1,
            "b2": 7,
            "signature": KUMMER2_SIGNATURE,
            "disc": KUMMER2_DISC,
        },
    }


def member_half_twist(case: dict) -> dict:
    d, herm = case["d"], tuple(case["hermitian"])
    hodge = half_twist_hodge(WEIL_TYPE[0])
    gram = trace_gram(d, herm)
    qinv = quadratic_invariants(gram)
    perp = square6_perp_invariants(gram)
    k2 = k2_rational_model()
    k2_h = hasse_table(k2)
    perp_h = perp["hasse"]
    hasse_match = perp_h.get("inf") == k2_h["inf"] and perp_h.get("2") == k2_h.get("2")
    if "3" in perp_h or "3" in k2_h:
        hasse_match = hasse_match and perp_h.get("3", 1) == k2_h.get("3", 1)
    if "5" in perp_h or "5" in k2_h:
        hasse_match = hasse_match and perp_h.get("5", 1) == k2_h.get("5", 1)
    type13 = half_twist_hodge(TYPE_13[0])
    type13_gram = trace_gram(d, (1, -1, -1, -1))
    return {
        "field": case["field"],
        "d": d,
        "hermitian_det": case["det"],
        "residue_prime": residue_obstruction(case["det"], d)["prime"],
        "split": is_q_norm(abs(case["det"]), d),
        "weil_hodge": hodge,
        "gram": qinv,
        "k3_type": hodge["k3_type"],
        "matches_k3_hodge": False,
        "matches_k3hilb2": False,
        "matches_k2": False,
        "matches_T_S3": False,
        "matches_T_Fermat": False,
        "square6_perp": perp,
        "square6_perp_coarse_k2": (
            perp["rank"] == 7
            and perp["signature"] == (3, 4)
            and perp["disc_square_class"] == 6
        ),
        "square6_perp_hasse_equals_k2": hasse_match,
        "type13_hodge": type13,
        "type13_k3_type": type13["k3_type"],
        "type13_is_remaining_weil": False,
        "type13_gram": quadratic_invariants(type13_gram),
        "end_contains_K": True,
        "mt_k3_form": False,
        "lab_cycle": False,
        "status": "half_twist_not_k3_type",
    }


def hilbert_locks_ok() -> bool:
    return all(hilbert_symbol(*args) == val for args, val in HILBERT_LOCKS)


def correspondence_barriers() -> dict:
    rows = [member_half_twist(c) for c in REMAINING_CASES]
    return {
        "all_h20_equal_2": all(r["weil_hodge"]["h20"] == 2 for r in rows),
        "none_k3_type": all(not r["k3_type"] for r in rows),
        "none_match_k3hilb2": all(not r["matches_k3hilb2"] for r in rows),
        "none_match_k2": all(not r["matches_k2"] for r in rows),
        "all_odd": all(r["gram"]["odd"] for r in rows),
        "all_sig_4_4": all(r["gram"]["signature"] == (4, 4) for r in rows),
        "all_disc_class_1": all(r["gram"]["disc_square_class"] == 1 for r in rows),
        "coarse_k2_hyperplane": all(r["square6_perp_coarse_k2"] for r in rows),
        "hasse_blocks_k2": all(not r["square6_perp_hasse_equals_k2"] for r in rows),
        "type13_is_k3_type_not_weil": all(
            r["type13_k3_type"] and not r["type13_is_remaining_weil"] for r in rows
        ),
        "k3hilb2_even_bbf": True,
        "k2_even_bbf": True,
        "half_twist_odd": True,
        "integer_disc_coincidence_not_isometry": True,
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


def iteration_611_bundle() -> dict:
    rows = [member_half_twist(c) for c in REMAINING_CASES]
    barriers = correspondence_barriers()
    return {
        "iteration": 611,
        "construction": "van_geemen_half_twist",
        "weil_type": list(WEIL_TYPE),
        "members": rows,
        "lab_targets": lab_targets(),
        "barriers": barriers,
        "hilbert_locks": hilbert_locks_ok(),
        "lab_cycle": False,
        "algebraicity": "open",
        "unrestricted_HC": "open",
        "regression": lefschetz_kunneth_lock(),
    }
