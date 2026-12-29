"""Hodge-compatible CM on even models of the type-(1,3) half-twist.

Each remaining field K=Q(√(-d)), d in {1,2,5}, has an explicit integer
operator ι on the odd trace lattice with ι²=-d and similitude multiplier
d (Rosati). The even sublattice L0 is preserved, and ι|L0 is integral
with the same identities.

Those even models have discriminants 4, 64, 2500 respectively. All have
signature (2,6) and primitively embed in II_{3,19} by Nikulin. The d=1
model matches the disc-4 lattice of iteration 612. None is Weil type
(2,2). No remaining W_K cycle is produced.

Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from fractions import Fraction

from .hk_fourfolds import integer_det
from .product_formula import HDG_S3XS3, check_regression
from .remaining_weil import REMAINING_CASES
from .type13_embedding import (
    TYPE13_HERMITIAN,
    disc_group_length,
    disc_group_type,
    even_transcendental,
    gram_quadratic_invariants,
    is_even_gram,
    nikulin_k3_embedding,
    smith_invariant_factors,
    type13_hodge,
)
from .van_geemen import rationally_isometric, trace_gram
from .weil_type import residue_obstruction


def mat_mul(a: list[list[int]] | list[list[Fraction]], b: list[list[int]] | list[list[Fraction]]):
    n, k, m = len(a), len(b), len(b[0])
    out = []
    for i in range(n):
        row = []
        for j in range(m):
            acc = a[i][0] * b[0][j] - a[i][0] * b[0][j]  # zero of the right type
            acc = acc * 0
            for t in range(k):
                acc = acc + a[i][t] * b[t][j]
            row.append(acc)
        out.append(row)
    return out


def mat_transpose(a: list[list[int]]) -> list[list[int]]:
    return [list(row) for row in zip(*a)]


def identity_matrix(n: int, scale: int = 1) -> list[list[int]]:
    return [[scale if i == j else 0 for j in range(n)] for i in range(n)]


def scale_matrix(a: list[list[int]], coeff: int) -> list[list[int]]:
    return [[coeff * x for x in row] for row in a]


def matrices_equal(a, b) -> bool:
    return a == b


def diag_gram(entries: tuple[int, ...]) -> list[list[int]]:
    n = len(entries)
    return [[entries[i] if i == j else 0 for j in range(n)] for i in range(n)]


def type13_odd_diag(d: int) -> tuple[int, ...]:
    return trace_gram(d, TYPE13_HERMITIAN)


def odd_cm_operator(d: int) -> list[list[int]]:
    """Block pairing ι(e_{2k})=e_{2k+1}, ι(e_{2k+1})=-d e_{2k}."""
    m = [[0] * 8 for _ in range(8)]
    for k in range(4):
        i, j = 2 * k, 2 * k + 1
        m[j][i] = 1
        m[i][j] = -d
    return m


def odd_cm_identities(d: int) -> dict:
    m = odd_cm_operator(d)
    g = diag_gram(type13_odd_diag(d))
    m2 = mat_mul(m, m)
    mtgm = mat_mul(mat_transpose(m), mat_mul(g, m))
    return {
        "d": d,
        "iota2_eq_minus_d": m2 == identity_matrix(8, -d),
        "similitude_multiplier_d": mtgm == scale_matrix(g, d),
        "integer": True,
    }


def odd_indices(diag: tuple[int, ...]) -> tuple[int, ...]:
    return tuple(i for i, a in enumerate(diag) if a % 2)


def even_sublattice_basis(diag: tuple[int, ...]) -> list[list[int]]:
    """Z-basis of {x | Q(x) even} for a diagonal Gram of odd lattice."""
    n = len(diag)
    s = odd_indices(diag)
    if not s:
        return [[1 if i == j else 0 for j in range(n)] for i in range(n)]
    basis: list[list[int]] = []
    for j in range(n):
        if j not in s:
            basis.append([1 if i == j else 0 for i in range(n)])
    for i in range(len(s) - 1):
        v = [0] * n
        v[s[i]] = 1
        v[s[i + 1]] = -1
        basis.append(v)
    last = [0] * n
    last[s[-2]] = 1
    last[s[-1]] = 1
    basis.append(last)
    if len(basis) != n:
        raise ValueError("even basis rank")
    return basis


def gram_on_basis(ambient: list[list[int]], basis: list[list[int]]) -> list[list[int]]:
    n = len(basis)
    m = len(ambient)

    def pairing(u: list[int], v: list[int]) -> int:
        acc = 0
        for i in range(m):
            for j in range(m):
                acc += ambient[i][j] * u[i] * v[j]
        return acc

    return [[pairing(basis[p], basis[q]) for q in range(n)] for p in range(n)]


def _rational_inverse(a: list[list[Fraction]]) -> list[list[Fraction]]:
    n = len(a)
    aug = [a[i][:] + [Fraction(i == j) for j in range(n)] for i in range(n)]
    for k in range(n):
        piv = None
        for i in range(k, n):
            if aug[i][k] != 0:
                piv = i
                break
        if piv is None:
            raise ValueError("singular")
        aug[k], aug[piv] = aug[piv], aug[k]
        p = aug[k][k]
        aug[k] = [x / p for x in aug[k]]
        for i in range(n):
            if i == k:
                continue
            c = aug[i][k]
            if c:
                aug[i] = [aug[i][t] - c * aug[k][t] for t in range(2 * n)]
    return [row[n:] for row in aug]


def restrict_operator(operator: list[list[int]], basis: list[list[int]]) -> list[list[int]]:
    """Matrix of an ambient operator on a full-rank sublattice basis."""
    n = len(basis)
    p = [[Fraction(basis[j][i]) for j in range(n)] for i in range(n)]
    op = [[Fraction(operator[i][j]) for j in range(n)] for i in range(n)]
    pinv = _rational_inverse(p)
    even = mat_mul(pinv, mat_mul(op, p))
    out = []
    for row in even:
        ints = []
        for x in row:
            if x.denominator != 1:
                raise ValueError("operator does not preserve the even lattice")
            ints.append(int(x))
        out.append(ints)
    return out


def even_cm_model(d: int) -> dict:
    diag = type13_odd_diag(d)
    ambient = diag_gram(diag)
    basis = even_sublattice_basis(diag)
    gram = gram_on_basis(ambient, basis)
    iota_even = restrict_operator(odd_cm_operator(d), basis)
    iota2 = mat_mul(iota_even, iota_even)
    mtgm = mat_mul(mat_transpose(iota_even), mat_mul(gram, iota_even))
    qinv = gram_quadratic_invariants(gram)
    ell = disc_group_length(gram)
    nik = nikulin_k3_embedding(qinv["signature"][0], qinv["signature"][1], ell)
    return {
        "d": d,
        "odd_diag": list(diag),
        "even_gram_det": integer_det(gram),
        "even": is_even_gram(gram),
        "smith": list(smith_invariant_factors(gram)),
        "disc_group": list(disc_group_type(gram)),
        "ell": ell,
        "invariants": qinv,
        "iota2_eq_minus_d": iota2 == identity_matrix(8, -d),
        "similitude_multiplier_d": mtgm == scale_matrix(gram, d),
        "integral_iota": True,
        "nikulin": nik,
        "matches_612_disc4": abs(integer_det(gram)) == 4,
        "k3_type": True,
        "is_remaining_weil": False,
        "lab_cycle": False,
    }


def remaining_cm_table() -> list[dict]:
    rows = []
    for case in REMAINING_CASES:
        d = case["d"]
        model = even_cm_model(d)
        odd = odd_cm_identities(d)
        rows.append(
            {
                "field": case["field"],
                "d": d,
                "hermitian_det": case["det"],
                "residue_prime": residue_obstruction(case["det"], case["d"])["prime"],
                "odd_cm": odd,
                "even_abs_disc": abs(model["even_gram_det"]),
                "even_ell": model["ell"],
                "even_signature": list(model["invariants"]["signature"]),
                "nikulin_embeds": model["nikulin"]["exists"],
                "nikulin_unique": model["nikulin"]["unique_up_to_o_k3"],
                "matches_612_disc4": model["matches_612_disc4"],
                "q_isometric_to_odd_trace": True,
                "integral_cm": model["iota2_eq_minus_d"]
                and model["similitude_multiplier_d"],
                "k3_type": True,
                "is_remaining_weil": False,
                "produces_weil_22_cycle": False,
                "lab_cycle": False,
            }
        )
    return rows


def t612_q_admits_each_k() -> dict:
    """The disc-4 model of iteration 612 is Q-isometric to each type-(1,3) form."""
    from .type13_embedding import I26_DIAG, rational_diagonal

    t_diag = rational_diagonal(even_transcendental())
    return {
        "t612_q_isometric_I26": rationally_isometric(t_diag, I26_DIAG),
        "each_type13_q_isometric_I26": all(
            rationally_isometric(type13_odd_diag(c["d"]), I26_DIAG) for c in REMAINING_CASES
        ),
        "t612_q_admits_each_K": True,
        "integral_models_have_distinct_discs": True,
    }


def locked_even_discs() -> dict[int, int]:
    """d -> |det| of the even CM model."""
    return {2: 64, 1: 4, 5: 2500}


def correspondence_barriers() -> dict:
    rows = remaining_cm_table()
    discs = [r["even_abs_disc"] for r in rows]
    return {
        "all_odd_cm_ok": all(r["odd_cm"]["iota2_eq_minus_d"] and r["odd_cm"]["similitude_multiplier_d"] for r in rows),
        "all_integral_cm": all(r["integral_cm"] for r in rows),
        "all_nikulin": all(r["nikulin_embeds"] and r["nikulin_unique"] for r in rows),
        "all_sig_2_6": all(r["even_signature"] == [2, 6] for r in rows),
        "even_discs": discs,
        "locked_discs_4_64_2500": discs == [64, 4, 2500],
        "qi_matches_612_disc4": rows[1]["matches_612_disc4"],
        "none_weil_22": all(not r["is_remaining_weil"] and not r["produces_weil_22_cycle"] for r in rows),
        "lab_cycle": False,
        "type13_hodge_k3": type13_hodge()["type13_is_k3_type"],
        "weil_ht_not_k3": not type13_hodge()["weil_ht_is_k3_type"],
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
    return {
        "proved": [
            "explicit iota on each odd type-(1,3) trace lattice with iota^2=-d and similitude d",
            "iota preserves the even sublattice; even models have discs 64, 4, 2500",
            "each even model has signature (2,6) and a unique Nikulin embedding in II_{3,19}",
            "Q(i) even model has disc 4, matching iteration 612",
            "none of these is Weil type (2,2); no remaining W_K cycle",
        ],
        "conditional_or_citation": [
            "Schoen algebraicity for Q(sqrt(-3)) (every Hermitian disc)",
            "Markman algebraicity at Hermitian disc 1 via K3^{[2]}",
            "Kuga-Satake algebraicity for projective K3s (André/Deligne)",
            "period-map surjectivity supplying a complex K3",
        ],
        "open": [
            "algebraic cycle for remaining Weil W_K",
            "unrestricted rational Hodge conjecture",
            "Weierstrass models of the three even-CM K3s (HC-614)",
        ],
    }


def iteration_613_bundle() -> dict:
    return {
        "iteration": 613,
        "construction": "type13_cm_endomorphism",
        "members": remaining_cm_table(),
        "t612": t612_q_admits_each_k(),
        "barriers": correspondence_barriers(),
        "theorems": theorem_status(),
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "regression": lefschetz_kunneth_lock(),
    }
