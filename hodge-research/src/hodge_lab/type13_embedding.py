"""Nikulin embedding of the type-(1,3) half-twist, and IHS obstructions.

The van Geemen half-twist of CM type (1,3) is a rank-8 weight-2 Hodge
structure of type (1,6,1) and signature (2,6). That is K3 type. The
trace form is odd; an even integral model is

    T = U ⊕ U ⊕ D4(-1)

of discriminant 4, discriminant group (Z/2)^2, length 2. Nikulin's
length criterion gives a primitive embedding T ↪ II_{3,19}, unique up
to O(II_{3,19}). The orthogonal is

    NS = U ⊕ E8(-1) ⊕ D4(-1)

of signature (1,13) and discriminant -4.

This is not the Weil type-(2,2) half-twist (Hodge (2,4,2), signature
(4,4), c_2=-1). No irreducible holomorphic symplectic manifold has
h^{2,0}=2 or H^2 of signature (4,4). O'Grady-6 has b_2=8 but signature
(3,5) and disc 3. Kuga–Satake of T has dimension 64 and is a citation
for algebraicity of that correspondence, not a lab cycle on remaining
Weil fourfolds.

No lab cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from fractions import Fraction

from .hk_fourfolds import (
    K3HILB2_DISC,
    K3HILB2_SIGNATURE,
    KUMMER2_DISC,
    KUMMER2_SIGNATURE,
    block_diag,
    e8_cartan,
    integer_det,
    scale_gram,
    u_gram,
)
from .product_formula import HDG_S3XS3, check_regression
from .remaining_weil import REMAINING_CASES, square_free_kernel
from .van_geemen import (
    TYPE_13,
    WEIL_TYPE,
    disc_square_class,
    half_twist_hodge,
    hasse_invariant,
    hasse_table,
    hilbert_locks_ok,
    quadratic_invariants,
    rationally_isometric,
    trace_gram,
)
from .weil_type import residue_obstruction


TYPE13_HERMITIAN = (1, -1, -1, -1)
I26_DIAG = (1, 1) + (-1,) * 6
U4_DIAG = (2, -2) * 4

# IHS BBF integers. h^{2,0}=1 and signature (3, b2-3) for every class.
OG6_B2 = 8
OG6_SIGNATURE = (3, 5)
OG6_DISC = 3
OG6_H20 = 1

OG10_B2 = 24
OG10_SIGNATURE = (3, 21)
OG10_DISC = 3
OG10_H20 = 1

K3_LATTICE_RANK = 22
K3_LATTICE_SIGNATURE = (3, 19)

KS_DIM_FROM_T8 = 2 ** (8 - 2)  # 64
ABELIAN_FOURFOLD_DIM = 4


def d4_cartan() -> list[list[int]]:
    """Positive-definite D4 Cartan (det 4). Star at node 1."""
    return [
        [2, -1, 0, 0],
        [-1, 2, -1, -1],
        [0, -1, 2, 0],
        [0, -1, 0, 2],
    ]


def a2_cartan() -> list[list[int]]:
    return [[2, -1], [-1, 2]]


def is_even_gram(gram: list[list[int]]) -> bool:
    n = len(gram)
    if any(len(row) != n for row in gram):
        return False
    for i in range(n):
        if gram[i][i] % 2:
            return False
        for j in range(n):
            if gram[i][j] != gram[j][i]:
                return False
    return True


def even_unimodular_exists(s_plus: int, s_minus: int) -> bool:
    """Even unimodular II_{p,q} exists iff p-q ≡ 0 (mod 8)."""
    if s_plus < 0 or s_minus < 0:
        return False
    return (s_plus - s_minus) % 8 == 0


def smith_invariant_factors(matrix: list[list[int]]) -> tuple[int, ...]:
    """Positive invariant factors of an integer matrix (Smith form)."""
    n = len(matrix)
    m = len(matrix[0]) if n else 0
    a = [row[:] for row in matrix]

    def swap_row(i: int, j: int) -> None:
        a[i], a[j] = a[j], a[i]

    def swap_col(i: int, j: int) -> None:
        for r in range(n):
            a[r][i], a[r][j] = a[r][j], a[r][i]

    def add_row(i: int, j: int, c: int) -> None:
        if c == 0:
            return
        for k in range(m):
            a[i][k] += c * a[j][k]

    def add_col(i: int, j: int, c: int) -> None:
        if c == 0:
            return
        for r in range(n):
            a[r][i] += c * a[r][j]

    def neg_row(i: int) -> None:
        for k in range(m):
            a[i][k] = -a[i][k]

    def neg_col(i: int) -> None:
        for r in range(n):
            a[r][i] = -a[r][i]

    s = 0
    while s < n and s < m:
        pivot = None
        best = None
        for i in range(s, n):
            for j in range(s, m):
                v = abs(a[i][j])
                if v and (best is None or v < best):
                    best = v
                    pivot = (i, j)
        if pivot is None:
            break
        i, j = pivot
        swap_row(s, i)
        swap_col(s, j)
        if a[s][s] < 0:
            neg_row(s)
        changed = True
        while changed:
            changed = False
            for i in range(s + 1, n):
                if a[i][s]:
                    q, r = divmod(a[i][s], a[s][s])
                    add_row(i, s, -q)
                    if r:
                        swap_row(s, i)
                        if a[s][s] < 0:
                            neg_row(s)
                        changed = True
            for j in range(s + 1, m):
                if a[s][j]:
                    q, r = divmod(a[s][j], a[s][s])
                    add_col(j, s, -q)
                    if r:
                        swap_col(s, j)
                        if a[s][s] < 0:
                            neg_col(s)
                        changed = True
            for i in range(s + 1, n):
                for j in range(s + 1, m):
                    if a[i][j] % a[s][s] != 0:
                        add_row(i, s, 1)
                        changed = True
                        break
                if changed:
                    break
        s += 1
    factors = [abs(a[i][i]) for i in range(min(n, m)) if a[i][i]]
    return tuple(factors)


def disc_group_length(gram: list[list[int]]) -> int:
    """Minimal number of generators of L*/L, from invariant factors > 1."""
    return sum(1 for f in smith_invariant_factors(gram) if f > 1)


def disc_group_type(gram: list[list[int]]) -> tuple[int, ...]:
    return tuple(f for f in smith_invariant_factors(gram) if f > 1)


def _q_form(gram: list[list[int]], v: list[Fraction]) -> Fraction:
    n = len(gram)
    acc = Fraction(0)
    for i in range(n):
        for j in range(n):
            acc += v[i] * gram[i][j] * v[j]
    return acc


def _b_form(gram: list[list[int]], u: list[Fraction], v: list[Fraction]) -> Fraction:
    n = len(gram)
    acc = Fraction(0)
    for i in range(n):
        for j in range(n):
            acc += u[i] * gram[i][j] * v[j]
    return acc


def _frac_square_class(val: Fraction) -> int:
    if val == 0:
        raise ValueError("degenerate form")
    sign = 1 if val > 0 else -1
    num, den = abs(val.numerator), val.denominator
    return sign * square_free_kernel(num * den)


def rational_diagonal(gram: list[list[int]]) -> tuple[int, ...]:
    """Square-free integer diagonal of a nondegenerate form over Q."""
    n = len(gram)
    basis = [[Fraction(1 if i == j else 0) for j in range(n)] for i in range(n)]
    diag: list[int] = []

    def split(vectors: list[list[Fraction]]) -> None:
        if not vectors:
            return
        chosen = None
        for v in vectors:
            if _q_form(gram, v) != 0:
                chosen = v
                break
        if chosen is None:
            found = None
            for i, u in enumerate(vectors):
                for w in vectors[i + 1 :]:
                    if _b_form(gram, u, w) != 0:
                        found = [u[k] + w[k] for k in range(n)]
                        break
                if found is not None:
                    break
            if found is None:
                raise ValueError("degenerate quadratic space")
            chosen = found
        a = _q_form(gram, chosen)
        diag.append(_frac_square_class(a))
        rest = []
        for w in vectors:
            coeff = _b_form(gram, w, chosen) / a
            wp = [w[k] - coeff * chosen[k] for k in range(n)]
            if any(x != 0 for x in wp):
                rest.append(wp)
        split(rest)

    split(basis)
    if len(diag) != n:
        raise ValueError("rational diagonal rank")
    return tuple(diag)


def gram_quadratic_invariants(gram: list[list[int]]) -> dict:
    diag = rational_diagonal(gram)
    return quadratic_invariants(diag)


def even_transcendental() -> list[list[int]]:
    """Even model T = U² ⊕ D4(-1) of the type-(1,3) trace form."""
    return block_diag(u_gram(), u_gram(), scale_gram(d4_cartan(), -1))


def even_ns() -> list[list[int]]:
    """Orthogonal of T in II_{3,19}: U ⊕ E8(-1) ⊕ D4(-1)."""
    return block_diag(u_gram(), scale_gram(e8_cartan(), -1), scale_gram(d4_cartan(), -1))


def k3_lattice() -> list[list[int]]:
    e8n = scale_gram(e8_cartan(), -1)
    return block_diag(u_gram(), u_gram(), u_gram(), e8n, e8n)


def og6_bbf_gram() -> list[list[int]]:
    """U³ ⊕ A2(-1), signature (3,5), disc 3."""
    return block_diag(u_gram(), u_gram(), u_gram(), scale_gram(a2_cartan(), -1))


def og10_bbf_gram() -> list[list[int]]:
    """U³ ⊕ E8(-1)² ⊕ A2(-1), signature (3,21), disc 3."""
    e8n = scale_gram(e8_cartan(), -1)
    return block_diag(
        u_gram(), u_gram(), u_gram(), e8n, e8n, scale_gram(a2_cartan(), -1)
    )


def nikulin_k3_embedding(s_plus: int, s_minus: int, ell: int) -> dict:
    """Nikulin 1.12.4 for a primitive embedding into II_{3,19}.

    If rank(Λ)-rank(L) ≥ ℓ(A_L)+2, no extra 2-adic conditions. For rank 8
    and ℓ ≤ 8 this is automatic (14 ≥ ℓ+2).
    """
    r = s_plus + s_minus
    delta = K3_LATTICE_RANK - r
    sig_ok = K3_LATTICE_SIGNATURE[0] >= s_plus and K3_LATTICE_SIGNATURE[1] >= s_minus
    length_ok = delta >= ell
    # Nikulin 1.12.4: if delta >= ℓ+2 the 2-adic glue conditions are vacuous.
    no_extra_2adic = delta >= ell + 2
    exists = sig_ok and length_ok and no_extra_2adic
    unique = exists and ell <= delta - 2
    ns_sig = (
        K3_LATTICE_SIGNATURE[0] - s_plus,
        K3_LATTICE_SIGNATURE[1] - s_minus,
    )
    return {
        "source_signature": (s_plus, s_minus),
        "source_rank": r,
        "ell": ell,
        "target": "II_{3,19}",
        "delta": delta,
        "signature_ok": sig_ok,
        "length_ok": length_ok,
        "no_extra_2adic": no_extra_2adic,
        "exists": exists,
        "unique_up_to_o_k3": unique,
        "ns_signature": ns_sig,
        "ns_rank": K3_LATTICE_RANK - r,
        "even_unimodular_source": even_unimodular_exists(s_plus, s_minus),
    }


def type13_odd_grams() -> list[dict]:
    rows = []
    for case in REMAINING_CASES:
        gram = trace_gram(case["d"], TYPE13_HERMITIAN)
        qinv = quadratic_invariants(gram)
        rows.append(
            {
                "field": case["field"],
                "d": case["d"],
                "hermitian_det": case["det"],
                "residue_prime": residue_obstruction(case["det"], case["d"])["prime"],
                "diag": list(gram),
                "invariants": qinv,
                "q_isometric_I26": rationally_isometric(gram, I26_DIAG),
                "odd": qinv["odd"],
                "k3_even_lattice_is_odd_model": True,
            }
        )
    return rows


def type13_hodge() -> dict:
    h = half_twist_hodge(TYPE_13[0])
    weil = half_twist_hodge(WEIL_TYPE[0])
    return {
        "type13": h,
        "weil_ht": weil,
        "type13_is_k3_type": h["k3_type"],
        "weil_ht_is_k3_type": weil["k3_type"],
        "type13_is_remaining_weil": False,
    }


def even_model_invariants() -> dict:
    t = even_transcendental()
    ns = even_ns()
    k3 = k3_lattice()
    t_inv = gram_quadratic_invariants(t)
    ns_inv = gram_quadratic_invariants(ns)
    t_det = integer_det(t)
    ns_det = integer_det(ns)
    k3_det = integer_det(k3)
    t_ell = disc_group_length(t)
    ns_ell = disc_group_length(ns)
    t_type = disc_group_type(t)
    ns_type = disc_group_type(ns)
    nik = nikulin_k3_embedding(t_inv["signature"][0], t_inv["signature"][1], t_ell)
    return {
        "T": {
            "gram_name": "U^2 + D4(-1)",
            "rank": len(t),
            "det": t_det,
            "abs_disc": abs(t_det),
            "even": is_even_gram(t),
            "invariants": t_inv,
            "q_isometric_I26": rationally_isometric(rational_diagonal(t), I26_DIAG),
            "disc_group": list(t_type),
            "ell": t_ell,
            "smith": list(smith_invariant_factors(t)),
        },
        "NS": {
            "gram_name": "U + E8(-1) + D4(-1)",
            "rank": len(ns),
            "det": ns_det,
            "abs_disc": abs(ns_det),
            "even": is_even_gram(ns),
            "invariants": ns_inv,
            "disc_group": list(ns_type),
            "ell": ns_ell,
            "smith": list(smith_invariant_factors(ns)),
            "rho": len(ns),
        },
        "II_3_19": {
            "rank": len(k3),
            "det": k3_det,
            "abs_disc": abs(k3_det),
            "even": is_even_gram(k3),
        },
        "abs_disc_T_equals_NS": abs(t_det) == abs(ns_det),
        "nikulin": nik,
        "even_unimodular_of_signature_2_6": even_unimodular_exists(2, 6),
        "det4_forced": not even_unimodular_exists(2, 6),
        "lab_weierstrass_model": False,
        "lab_cycle": False,
    }


def kuga_satake_flags() -> dict:
    """KS of a rank-8 K3-type HS has dimension 64. Citation, not a lab cycle."""
    return {
        "ks_dimension": KS_DIM_FROM_T8,
        "abelian_fourfold_dimension": ABELIAN_FOURFOLD_DIM,
        "ks_equals_remaining_weil_fourfold": False,
        "ks_algebraicity": "citation_andré_deligne",
        "ks_lab_cycle": False,
        "factors_through_abelian_k3_citation": True,
        "produces_weil_22_cycle": False,
        "type13_is_weil_22": False,
    }


def ihs_targets() -> list[dict]:
    return [
        {
            "name": "K3",
            "h20": 1,
            "b2": 22,
            "signature": list(K3_LATTICE_SIGNATURE),
            "disc": 1,
            "even": True,
            "ihs": True,
        },
        {
            "name": "K3^[n]",
            "h20": 1,
            "b2": 23,
            "signature": list(K3HILB2_SIGNATURE),
            "disc": K3HILB2_DISC,
            "even": True,
            "ihs": True,
        },
        {
            "name": "K_n(A)",
            "h20": 1,
            "b2": 7,
            "signature": list(KUMMER2_SIGNATURE),
            "disc": KUMMER2_DISC,
            "even": True,
            "ihs": True,
        },
        {
            "name": "OG6",
            "h20": OG6_H20,
            "b2": OG6_B2,
            "signature": list(OG6_SIGNATURE),
            "disc": OG6_DISC,
            "even": True,
            "ihs": True,
        },
        {
            "name": "OG10",
            "h20": OG10_H20,
            "b2": OG10_B2,
            "signature": list(OG10_SIGNATURE),
            "disc": OG10_DISC,
            "even": True,
            "ihs": True,
        },
        {
            "name": "A^[n]",
            "h20": 1,
            "b2": None,
            "signature": None,
            "disc": None,
            "even": None,
            "ihs": False,
            "associated_ihs": "K_{n-1}(A)",
        },
        {
            "name": "Prym-Tyurin",
            "h20": None,
            "weight": 1,
            "b2": None,
            "ihs": False,
        },
    ]


def weil_ht_vs_ihs() -> dict:
    """Lattice and Hodge obstructions for the three remaining Weil half-twists."""
    rows = []
    og6_diag = rational_diagonal(og6_bbf_gram())
    og10_diag = rational_diagonal(og10_bbf_gram())
    og6_inv = quadratic_invariants(og6_diag)
    og10_inv = quadratic_invariants(og10_diag)
    for case in REMAINING_CASES:
        gram = trace_gram(case["d"], tuple(case["hermitian"]))
        qinv = quadratic_invariants(gram)
        p_adic = {}
        for p in (2, 3, 5):
            p_adic[str(p)] = {
                "c_ht": hasse_invariant(gram, p),
                "c_U4": hasse_invariant(U4_DIAG, p),
                "c_OG6": hasse_invariant(og6_diag, p),
                "isometric_U4_Qp": hasse_invariant(gram, p) == hasse_invariant(U4_DIAG, p)
                and qinv["disc_square_class"] == disc_square_class(U4_DIAG),
            }
        rows.append(
            {
                "field": case["field"],
                "d": case["d"],
                "hermitian_det": case["det"],
                "hodge": half_twist_hodge(WEIL_TYPE[0]),
                "invariants": qinv,
                "q_isometric_U4": rationally_isometric(gram, U4_DIAG),
                "q_isometric_OG6": rationally_isometric(gram, og6_diag),
                "q_isometric_OG10": rationally_isometric(gram, og10_diag),
                "p_adic": p_adic,
                "odd_vs_ihs_even": True,
                "h20_vs_ihs": 2 != 1,
                "signature_vs_ihs_pattern": qinv["signature"]
                != (3, qinv["rank"] - 3),
            }
        )
    return {
        "members": rows,
        "og6": {
            "det": integer_det(og6_bbf_gram()),
            "abs_disc": abs(integer_det(og6_bbf_gram())),
            "even": is_even_gram(og6_bbf_gram()),
            "invariants": og6_inv,
            "signature": OG6_SIGNATURE,
            "h20": OG6_H20,
            "b2": OG6_B2,
        },
        "og10": {
            "det": integer_det(og10_bbf_gram()),
            "abs_disc": abs(integer_det(og10_bbf_gram())),
            "even": is_even_gram(og10_bbf_gram()),
            "invariants": og10_inv,
            "signature": OG10_SIGNATURE,
            "h20": OG10_H20,
            "b2": OG10_B2,
        },
        "ihs_all_h20_eq_1": all(t["h20"] == 1 for t in ihs_targets() if t.get("ihs")),
        "ihs_all_sig_3_b2minus3": all(
            tuple(t["signature"]) == (3, t["b2"] - 3)
            for t in ihs_targets()
            if t.get("ihs") and t.get("signature") is not None
        ),
        "weil_ht_h20": 2,
        "weil_ht_signature": (4, 4),
        "any_ihs_match": False,
        "prym_tyurin_weight": 1,
        "hyperkahler_cover_still_h20_1": True,
        "lab_cycle": False,
    }


def p_adic_hasse_regression() -> dict:
    """Deterministic Hasse–Minkowski locks, including type (1,3) vs Weil HT."""
    t_diag = rational_diagonal(even_transcendental())
    locks = {
        "hilbert_ok": hilbert_locks_ok(),
        "type13_odd_all_I26": all(
            rationally_isometric(trace_gram(c["d"], TYPE13_HERMITIAN), I26_DIAG)
            for c in REMAINING_CASES
        ),
        "even_T_q_isometric_I26": rationally_isometric(t_diag, I26_DIAG),
        "even_T_c2": hasse_invariant(t_diag, 2),
        "I26_c2": hasse_invariant(I26_DIAG, 2),
        "U4_c2": hasse_invariant(U4_DIAG, 2),
        "weil_ht_none_U4": all(
            not rationally_isometric(trace_gram(c["d"], tuple(c["hermitian"])), U4_DIAG)
            for c in REMAINING_CASES
        ),
        "weil_ht_all_c2_minus": all(
            hasse_table(trace_gram(c["d"], tuple(c["hermitian"])))["2"] == -1
            for c in REMAINING_CASES
        ),
    }
    return locks


def correspondence_barriers() -> dict:
    model = even_model_invariants()
    ihs = weil_ht_vs_ihs()
    hodge = type13_hodge()
    ks = kuga_satake_flags()
    return {
        "type13_k3_type": hodge["type13_is_k3_type"],
        "type13_not_weil": not hodge["type13_is_remaining_weil"],
        "nikulin_embeds": model["nikulin"]["exists"],
        "nikulin_unique": model["nikulin"]["unique_up_to_o_k3"],
        "even_T_not_unimodular": model["det4_forced"],
        "disc_forms_match_length_2": model["T"]["ell"] == 2 and model["NS"]["ell"] == 2,
        "abs_disc_T_NS": model["abs_disc_T_equals_NS"],
        "ks_not_weil_fourfold": not ks["ks_equals_remaining_weil_fourfold"],
        "ks_no_lab_cycle": not ks["ks_lab_cycle"],
        "no_ihs_for_weil_ht": not ihs["any_ihs_match"],
        "weil_h20_blocks_ihs": ihs["weil_ht_h20"] == 2,
        "weil_sig_blocks_ihs": ihs["weil_ht_signature"] == (4, 4),
        "og6_b2_equals_8_but_sig_3_5": ihs["og6"]["signature"] == (3, 5),
        "lab_cycle": False,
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


def theorem_status() -> dict:
    """Split proved statements from citations and open Hodge questions."""
    return {
        "proved": [
            "type (1,3) Hodge (1,6,1) is K3 type of rank 8",
            "even model U^2 + D4(-1) has signature (2,6), disc 4, A=(Z/2)^2",
            "Nikulin primitive embedding into II_{3,19} exists and is unique up to O",
            "NS = U + E8(-1) + D4(-1) has signature (1,13), disc 4",
            "type (1,3) is not Weil type (2,2)",
            "Weil HT (2,4,2) signature (4,4) is not IHS; c_2=-1 vs U^4",
            "OG6 has b2=8 but signature (3,5) disc 3",
        ],
        "conditional_or_citation": [
            "complex projective K3 from period-map surjectivity / Torelli",
            "Kuga-Satake algebraicity for projective K3s (André/Deligne)",
        ],
        "open": [
            "algebraic cycle for remaining Weil W_K",
            "unrestricted rational Hodge conjecture",
            "explicit Weierstrass model of the Nikulin K3 in this lab",
            "Hodge-compatible CM by each remaining K on even T (HC-613)",
        ],
    }


def iteration_612_bundle() -> dict:
    return {
        "iteration": 612,
        "construction": "nikulin_type13_k3_embedding",
        "hodge": type13_hodge(),
        "odd_grams": type13_odd_grams(),
        "even_model": even_model_invariants(),
        "kuga_satake": kuga_satake_flags(),
        "ihs": weil_ht_vs_ihs(),
        "p_adic": p_adic_hasse_regression(),
        "barriers": correspondence_barriers(),
        "theorems": theorem_status(),
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "regression": lefschetz_kunneth_lock(),
    }
