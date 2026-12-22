"""K3 Mumford–Tate groups, BBF lattices of IHS fourfolds, Weil lifts.

Laboratory K3 surfaces: S_3 (End = Q) and the Fermat quartic F (End = Q(i)).
Hyperkähler fourfolds: S^{[2]} of K3 type and K_2(A) of generalized Kummer
type. Beauville–Bogomolov–Fujiki (BBF) data are lattice ranks, signatures,
and Gram determinants.

This module does not claim the unrestricted rational Hodge conjecture.
Markman and O'Grady statements are applicability flags, not proofs
reproduced here. Non-split Weil algebraicity remains open.
"""

from __future__ import annotations

from .mt_weil import classify_all, theorem_flags
from .product_formula import (
    FERMAT,
    FERMAT_END_DEGREE,
    FERMAT_RHO,
    HDG_FXF,
    HDG_S3XF,
    HDG_S3XS3,
    HDG_S3XS3XP1,
    S3,
    S3_END_DEGREE,
    S3_RHO,
    check_regression,
    hdg_k3_product,
    hom_hdg_rank,
)
from .weil_type import NONSPLIT_CASES, QI_NEXT_DISC, is_q_norm, residue_obstruction


class HodgeLabError(ValueError):
    """Invalid hyperkähler / K3 Hodge input."""


def binom(n: int, k: int) -> int:
    if k < 0 or k > n:
        return 0
    num, den = 1, 1
    for i in range(k):
        num *= n - i
        den *= i + 1
    return num // den


def integer_det(matrix: list[list[int]]) -> int:
    """Exact determinant by Bareiss elimination over Z."""
    n = len(matrix)
    if n == 0:
        return 1
    if any(len(row) != n for row in matrix):
        raise HodgeLabError("determinant needs a square matrix")
    m = [row[:] for row in matrix]
    sign = 1
    prev = 1
    for k in range(n):
        pivot = None
        for i in range(k, n):
            if m[i][k] != 0:
                pivot = i
                break
        if pivot is None:
            return 0
        if pivot != k:
            m[k], m[pivot] = m[pivot], m[k]
            sign = -sign
        for i in range(k + 1, n):
            for j in range(k + 1, n):
                val = m[i][j] * m[k][k] - m[i][k] * m[k][j]
                if prev != 1 and val % prev != 0:
                    raise HodgeLabError("Bareiss division failed")
                m[i][j] = val // prev
        prev = m[k][k]
    return sign * m[n - 1][n - 1]


def u_gram() -> list[list[int]]:
    return [[0, 1], [1, 0]]


def e8_cartan() -> list[list[int]]:
    """Positive-definite E8 Cartan matrix (det 1).

    Dynkin: path 0–1–2–3–4–5–6 with an extra node 7 attached to 2.
    """
    return [
        [2, -1, 0, 0, 0, 0, 0, 0],
        [-1, 2, -1, 0, 0, 0, 0, 0],
        [0, -1, 2, -1, 0, 0, 0, -1],
        [0, 0, -1, 2, -1, 0, 0, 0],
        [0, 0, 0, -1, 2, -1, 0, 0],
        [0, 0, 0, 0, -1, 2, -1, 0],
        [0, 0, 0, 0, 0, -1, 2, 0],
        [0, 0, -1, 0, 0, 0, 0, 2],
    ]


def block_diag(*blocks: list[list[int]]) -> list[list[int]]:
    sizes = [len(b) for b in blocks]
    n = sum(sizes)
    out = [[0] * n for _ in range(n)]
    off = 0
    for block, size in zip(blocks, sizes):
        for i in range(size):
            for j in range(size):
                out[off + i][off + j] = block[i][j]
        off += size
    return out


def scale_gram(gram: list[list[int]], coeff: int) -> list[list[int]]:
    return [[coeff * x for x in row] for row in gram]


# Settled S_3 Néron–Severi discriminant from iteration 602.
S3_NS_DISC = -64

# K3^{[2]} and K_2 BBF integers.
K3HILB2_B2 = 23
K3HILB2_DELTA2 = -2
K3HILB2_SIGNATURE = (3, 20)
K3HILB2_DISC = 2
K3HILB2_FUJIKI = 3
K3HILB2_B4 = 276
K3HILB2_H22 = 232
K3HILB2_H11 = 21

KUMMER2_B2 = 7
KUMMER2_DELTA2 = -6
KUMMER2_SIGNATURE = (3, 4)
KUMMER2_DISC = 6
KUMMER2_FUJIKI = 9
KUMMER2_B4 = 108
KUMMER2_H22 = 96
KUMMER2_H11 = 5
KUMMER2_H21 = 4
KUMMER2_B3 = 8

# Product abelian surface E×E, E: y^2 = x^3 - x, End = Z[i].
EXEE_NS_RANK = 4
EXEE_T_RANK = 2
EXEE_B2 = 6


def k3_mt(surface) -> dict:
    """Zarhin Mumford–Tate data of a projective K3, from End_Hdg already in CI.

    T has signature (2, 20-ρ). If End = Q the derived MT is SO(T); if CM
    of degree 2 it is the norm-1 torus of that imaginary quadratic field.
    """
    t_rank = surface.t_rank
    ns_sig = (1, surface.rho - 1)
    t_sig = (2, 20 - surface.rho)
    if ns_sig[0] + ns_sig[1] != surface.rho:
        raise HodgeLabError("NS signature")
    if t_sig[0] + t_sig[1] != t_rank:
        raise HodgeLabError("T signature")
    if ns_sig[0] + t_sig[0] != 3 or ns_sig[1] + t_sig[1] != 19:
        raise HodgeLabError("H^2(K3) is II_{3,19}")
    if surface.end_type == "Q":
        mt = "SO(T)"
        mt_real = f"SO(2,{t_sig[1]})"
    elif surface.end_type == "CM" and surface.end_degree == 2:
        mt = f"U(T/{surface.end_field})"
        mt_real = "U(1)"
    else:
        raise HodgeLabError(f"unsupported End type {surface.end_type}")
    return {
        "name": surface.name,
        "rho": surface.rho,
        "t_rank": t_rank,
        "end_field": surface.end_field,
        "end_degree": surface.end_degree,
        "end_type": surface.end_type,
        "ns_signature": ns_sig,
        "t_signature": t_sig,
        "h20": 1,
        "mt_der": mt,
        "mt_real": mt_real,
    }


def s3_mt() -> dict:
    data = k3_mt(S3)
    data["ns_disc"] = S3_NS_DISC
    data["t_disc_abs"] = abs(S3_NS_DISC)  # unimodular H^2 ⇒ |disc T| = |disc NS|
    return data


def fermat_mt() -> dict:
    return k3_mt(FERMAT)


def s3xf_hodge() -> dict:
    """Two methods for dim Hdg^{2,2}(S_3 × F) = 202. Hom_Hdg(T,T') = 0."""
    hom = hom_hdg_rank(
        t_rank_a=S3.t_rank,
        t_rank_b=FERMAT.t_rank,
        end_degree_a=S3_END_DEGREE,
        end_degree_b=FERMAT_END_DEGREE,
        isomorphic=False,
    )
    method_a = hdg_k3_product(S3_RHO, FERMAT_RHO, hom)
    method_b = 2 + S3_RHO * FERMAT_RHO + hom
    b4 = 1 + 22 * 22 + 1
    generated_by_divisors = hom == 0
    return {
        "hom": hom,
        "method_a_product_formula": method_a,
        "method_b_kunneth_lefschetz": method_b,
        "dim": method_a,
        "expected": HDG_S3XF,
        "b4": b4,
        "generated_by_divisors": generated_by_divisors,
        "all_algebraic": generated_by_divisors,
    }


def k3_unimodular_disc() -> int:
    """disc(U^3 ⊕ E8(-1)^2) = 1, the even unimodular K3 lattice."""
    e8 = e8_cartan()
    e8n = scale_gram(e8, -1)
    gram = block_diag(u_gram(), u_gram(), u_gram(), e8n, e8n)
    return integer_det(gram)


def k3hilb2_bbf() -> dict:
    """H^2(S^{[2]}, Z) ≅ H^2(S, Z) ⊕ ⟨δ⟩, (δ,δ) = -2(n-1) = -2 for n=2."""
    k3_disc = k3_unimodular_disc()
    # Unimodular even lattice of rank 22 has det ±1; ⊕ ⟨-2⟩ has |det| = 2.
    abs_disc = abs(k3_disc * K3HILB2_DELTA2)
    fujiki_formula = 24 // (2 * 4)  # (2n)! / (n! 2^n) at n=2
    h11 = K3HILB2_B2 - 2
    h22 = K3HILB2_B4 - 2 - 2 * h11
    return {
        "kind": "K3^[2]",
        "n": 2,
        "b2": K3HILB2_B2,
        "b3": 0,
        "b4": K3HILB2_B4,
        "h11": h11,
        "h20": 1,
        "h21": 0,
        "h31": h11,
        "h22": h22,
        "h40": 1,
        "delta2": K3HILB2_DELTA2,
        "signature": K3HILB2_SIGNATURE,
        "disc": abs_disc,
        "k3_lattice_disc": k3_disc,
        "fujiki": fujiki_formula,
        "ns_rank_formula": "rho(S)+1",
        "t_equals": "T(S)",
    }


def kummer2_bbf() -> dict:
    """H^2(K_2(A), Z) ≅ H^2(A, Z) ⊕ ⟨δ⟩, (δ,δ) = -2(n+1) = -6 for n=2."""
    h2a = block_diag(u_gram(), u_gram(), u_gram())
    gram = block_diag(h2a, [[KUMMER2_DELTA2]])
    disc = integer_det(gram)
    h11 = KUMMER2_B2 - 2
    h31 = h11
    h22 = KUMMER2_B4 - 2 - 2 * h31
    b3 = 2 * KUMMER2_H21
    euler = 1 - 0 + KUMMER2_B2 - b3 + KUMMER2_B4 - b3 + KUMMER2_B2 - 0 + 1
    return {
        "kind": "K_2(A)",
        "n": 2,
        "b2": KUMMER2_B2,
        "b3": b3,
        "b4": KUMMER2_B4,
        "h11": h11,
        "h20": 1,
        "h21": KUMMER2_H21,
        "h31": h31,
        "h22": h22,
        "h40": 1,
        "delta2": KUMMER2_DELTA2,
        "signature": KUMMER2_SIGNATURE,
        "disc": abs(disc),
        "gram_det": disc,
        "fujiki": KUMMER2_FUJIKI,
        "euler": euler,
        "ns_rank_formula": "rho(A)+1",
        "t_equals": "T(A)",
    }


def k2_exee() -> dict:
    """Generalized Kummer K_2(E × E) for E : y^2 = x^3 − x."""
    bbf = kummer2_bbf()
    ns = EXEE_NS_RANK + 1
    t_rank = EXEE_T_RANK
    if ns + t_rank != bbf["b2"]:
        raise HodgeLabError("K_2(E×E) Hodge decomposition of H^2")
    return {
        "A": "E x E",
        "end_A": "Q(i)",
        "rho_A": EXEE_NS_RANK,
        "t_A": EXEE_T_RANK,
        "rho_K2": ns,
        "t_K2": t_rank,
        "end_T": "Q(i)",
        "delta2": bbf["delta2"],
        "bbf_disc": bbf["disc"],
        "h22": bbf["h22"],
        "sym2_ns_dim": binom(ns + 1, 2),
        "lab_cycles": "NS(A) plus exceptional delta; not a cycle on a non-split Weil fourfold",
        "weil_fourfold_cycle": False,
    }


def fermat_hilb2() -> dict:
    """F^{[2]} is of K3^{[2]} type. Markman disc-1 is a citation, not a lab cycle."""
    bbf = k3hilb2_bbf()
    rho = FERMAT_RHO + 1
    t_rank = FERMAT.t_rank
    if rho + t_rank != bbf["b2"]:
        raise HodgeLabError("F^{[2]} H^2 split")
    return {
        "S": "Fermat",
        "rho": rho,
        "t_rank": t_rank,
        "end_T": FERMAT.end_field,
        "delta2": bbf["delta2"],
        "bbf_disc": bbf["disc"],
        "h22": bbf["h22"],
        "markman_disc1_citation": True,
        "lab_cycle_to_weil_fourfold": False,
    }


def s3_hilb2() -> dict:
    bbf = k3hilb2_bbf()
    rho = S3_RHO + 1
    t_rank = S3.t_rank
    if rho + t_rank != bbf["b2"]:
        raise HodgeLabError("S3^{[2]} H^2 split")
    return {
        "S": "S3",
        "rho": rho,
        "t_rank": t_rank,
        "end_T": "Q",
        "delta2": bbf["delta2"],
        "bbf_disc": bbf["disc"],
        "markman_weil": False,
        "reason": "T has End Q, not an imaginary quadratic Weil action",
    }


BAD_BBF = (
    {"kind": "K3^[2]", "field": "delta2", "value": -6, "reason": "Kummer delta on K3^[2]"},
    {"kind": "K_2(A)", "field": "delta2", "value": -2, "reason": "K3^[2] delta on Kummer"},
    {"kind": "K3^[2]", "field": "b2", "value": 7, "reason": "Kummer rank on K3^[2]"},
    {"kind": "K_2(A)", "field": "b2", "value": 23, "reason": "K3^[2] rank on Kummer"},
    {"kind": "K3^[2]", "field": "signature", "value": (3, 19), "reason": "K3 surface signature"},
    {"kind": "K_2(A)", "field": "signature", "value": (3, 20), "reason": "K3^[2] signature on Kummer"},
    {"kind": "K3^[2]", "field": "disc", "value": 6, "reason": "Kummer disc on K3^[2]"},
    {"kind": "K_2(A)", "field": "disc", "value": 2, "reason": "K3^[2] disc on Kummer"},
    {"kind": "K3^[2]", "field": "disc", "value": 1, "reason": "unimodular fourfold lattice"},
    {"kind": "K_2(A)", "field": "delta2", "value": -4, "reason": "wrong n in -2(n+1)"},
)


def _bbf_truth(kind: str) -> dict:
    if kind == "K3^[2]":
        return k3hilb2_bbf()
    if kind == "K_2(A)":
        return kummer2_bbf()
    raise HodgeLabError(kind)


def reject_bad_bbf(case: dict) -> dict:
    """Negative control: a wrong BBF signature or discriminant is rejected."""
    truth = _bbf_truth(case["kind"])
    field = case["field"]
    bad = case["value"]
    good = truth[field]
    if isinstance(good, list):
        good = tuple(good)
    rejected = bad != good
    return {
        "kind": case["kind"],
        "field": field,
        "bad": bad if not isinstance(bad, tuple) else list(bad),
        "good": good if not isinstance(good, tuple) else list(good),
        "reason": case["reason"],
        "rejected": rejected,
    }


def weil_lift_table() -> list[dict]:
    """Where a K3^{[2]} / Kummer correspondence can start, versus open discs.

    Markman applies at Hermitian disc 1 (citation). K_2(E×E) is built from a
    split abelian surface and does not produce a non-norm Hermitian class.
    The BBF discriminant of an IHS fourfold is not the Hermitian class of a
    Weil fourfold.
    """
    split = {"d": 1, "field": "Q(i)", "hermitian": (1, 1, -1, -1), "det": 1}
    rows = []
    for case in (split,) + NONSPLIT_CASES + (QI_NEXT_DISC,):
        flags = theorem_flags(case["field"], case["d"], case["det"])
        kummer_starts = case["field"] == "Q(i)" and abs(case["det"]) == 1
        markman = flags["markman_disc1"]
        bbf_disc_k2 = KUMMER2_DISC
        bbf_disc_h2 = K3HILB2_DISC
        hermite_is_bbf = abs(case["det"]) in (bbf_disc_k2, bbf_disc_h2) and not kummer_starts
        # Integer coincidence of 2 with a non-split disc is not a lift.
        rows.append(
            {
                "field": case["field"],
                "det": case["det"],
                "split": flags["split"],
                "markman_k3hilb2": markman,
                "kummer_K2_ExE": kummer_starts,
                "lab_cycle": flags["lab_cycle"],
                "bbf_disc_equals_hermitian": False,
                "integer_coincidence_not_a_lift": hermite_is_bbf,
                "status": flags["status"],
                "norm": is_q_norm(abs(case["det"]), case["d"]),
                "obstruction_prime": residue_obstruction(case["det"], case["d"])["prime"],
            }
        )
    return rows


def negative_control_bbf_not_hermitian() -> dict:
    """BBF discs 2 and 6 are not Hermitian classes in Q^x / Nm(K^x)."""
    k2 = k2_exee()
    # 6 is a norm from Q(√-2) and is not a norm from Q(i). Neither fact
    # moves a non-split Weil fourfold into the split locus.
    norms = {
        "6_from_Q_i": is_q_norm(6, 1),
        "6_from_Q_sqrt_minus_2": is_q_norm(6, 2),
        "2_from_Q_i": is_q_norm(2, 1),
        "5_from_Q_sqrt_minus_2": is_q_norm(5, 2),
    }
    return {
        "k2_bbf_disc": k2["bbf_disc"],
        "k3hilb2_bbf_disc": K3HILB2_DISC,
        "k2_produces_weil_fourfold_cycle": k2["weil_fourfold_cycle"],
        "norms": norms,
        "non_split_Q_sqrt_minus_2_still_obstructed": not norms["5_from_Q_sqrt_minus_2"],
        "bbf_6_does_not_clear_det_5": True,
    }


def regression_locked() -> dict:
    table = check_regression()
    if table["S3xS3"] != HDG_S3XS3 or table["S3xS3xP1"] != HDG_S3XS3XP1:
        raise HodgeLabError("product formula regression")
    if table["FxF"] != HDG_FXF:
        raise HodgeLabError("Fermat product regression")
    if table["S3xF"] != HDG_S3XF:
        raise HodgeLabError("S3 x F regression")
    return table


def iteration_608_bundle() -> dict:
    lifts = weil_lift_table()
    bads = [reject_bad_bbf(c) for c in BAD_BBF]
    return {
        "iteration": 608,
        "s3_mt": s3_mt(),
        "fermat_mt": fermat_mt(),
        "s3xf": s3xf_hodge(),
        "k3hilb2": k3hilb2_bbf(),
        "kummer2": kummer2_bbf(),
        "k2_exee": k2_exee(),
        "fermat_hilb2": fermat_hilb2(),
        "s3_hilb2": s3_hilb2(),
        "weil_lifts": lifts,
        "bad_bbf_rejected": all(b["rejected"] for b in bads),
        "n_bad_bbf": len(bads),
        "bbf_not_hermitian": negative_control_bbf_not_hermitian(),
        "weil_607": [
            {"field": r["field"], "det": r["det"], "status": r["status"]}
            for r in classify_all()
        ],
        "algebraicity_nonsplit": "open",
        "unrestricted_HC": "open",
    }
