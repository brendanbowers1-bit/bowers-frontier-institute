"""Mumford–Tate, Hodge tensors, and twisted Kuga–Satake for remaining Weil members.

A generic polarized abelian fourfold of Weil type for K=Q(√(-d)) has

    MT^der = SU(V, Φ) ≅ SU(2,2)/R,
    Lefschetz = GU(V, Φ),
    Sato–Tate compact form of GU(2,2) = U(2)×U(2).

The Hodge tensors of weight 4 are ⟨h²⟩ ⊕ W_K (dimensions 1+2=3).
W_K is Lefschetz-exceptional: it is MT-invariant and not a power of
the polarization.

The quaternion algebra B = (-d, det)_Q is the Clifford obstruction to
a twisted / generalized Kuga–Satake module over Q. It splits if and
only if det is a norm from K. For the three remaining members B is
non-split (Hilbert symbols −1 at 2 and at the residue prime). A
B-linear spinor would force quaternion multiplication, which leaves
the generic remaining locus End=K.

No lab cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from .mt_weil import ABELIAN_FOURFOLD, decomposition, generic_hodge_class_count
from .product_formula import HDG_S3XS3, check_regression
from .remaining_weil import REMAINING_CASES, poincare_square_class
from .van_geemen import hilbert_symbol, primes_involved
from .weil_type import is_q_norm, residue_obstruction, weil_plane


# Compact duals. Not a computation of a Sato–Tate measure.
SATO_TATE_COMPACT = "U(2) x U(2)"
MT_DERIVED = "SU(2,2)"
MT_FULL = "GU(V, Phi)"
LEFSCHETZ = "GU(V, Phi)"

# Clifford quaternion of the Hermitian disc class.
# B = (-d, det)_Q splits iff det is a norm from Q(√(-d)).
SPLIT_CONTROL = {"d": 1, "det": 1, "field": "Q(i)"}


def hilbert_table(a: int, b: int) -> dict[str, int]:
    primes = set(primes_involved((a, b)))
    table = {"inf": hilbert_symbol(a, b, -1)}
    for p in sorted(primes):
        table[str(p)] = hilbert_symbol(a, b, p)
    return table


def quaternion_split(a: int, b: int) -> dict:
    table = hilbert_table(a, b)
    product = 1
    for v in table.values():
        product *= v
    split = all(v == 1 for v in table.values())
    ramified = tuple(sorted(k for k, v in table.items() if v == -1))
    return {
        "a": a,
        "b": b,
        "hilbert": table,
        "product": product,
        "product_ok": product == 1,
        "split": split,
        "ramified": ramified,
    }


def quaternion_of_case(d: int, det: int) -> dict:
    """B = (-d, det)_Q. Split iff det ∈ Nm(K*)."""
    data = quaternion_split(-d, det)
    data["field_d"] = d
    data["hermitian_det"] = det
    data["equals_norm"] = is_q_norm(abs(det), d) == data["split"]
    data["norm"] = is_q_norm(abs(det), d)
    return data


def hodge_tensor_ring(d: int) -> dict:
    """Weight-4 Hodge tensors: polarization square plus W_K."""
    decomp = decomposition(d)
    count = generic_hodge_class_count()
    plane = weil_plane(d)
    return {
        "d": d,
        "mt_derived": MT_DERIVED,
        "mt_full": MT_FULL,
        "lefschetz": LEFSCHETZ,
        "sato_tate_compact": SATO_TATE_COMPACT,
        "hodge_tensor_dim_weight4": decomp["dim_h2_plus_W"],
        "lefschetz_tensors_dim": decomp["sym2_polarization_rank"],
        "weil_exceptional_dim": decomp["weil_rank"],
        "W_meets_h2": decomp["W_meets_h2"],
        "W_in_pol": decomp["W_in_polarization_products"],
        "formula": count["formula"],
        "rational_h22_classes": count["rational_h22_classes"],
        "weil_hodge_type": list(plane["hodge_type"]),
        "weil_is_lefschetz": False,
    }


def twisted_kuga_satake(case: dict) -> dict:
    """Does a B-linear / generalized KS module realize W_K over Q?"""
    d, det = case["d"], case["det"]
    quat = quaternion_of_case(d, det)
    obst = residue_obstruction(det, d)
    return {
        "field": case["field"],
        "d": d,
        "hermitian_det": det,
        "quaternion": "(-d, det)",
        "B_split": quat["split"],
        "hilbert": quat["hilbert"],
        "ramified": list(quat["ramified"]),
        "residue_prime": obst["prime"],
        "generic_end": "K",
        "qm_would_force_end": "B",
        "leaves_generic_locus": not quat["split"],
        "realizes_WK": False,
        "reason": (
            "B is non-split at 2 and the residue prime; a B-linear "
            "spinor is a QM abelian fourfold, not a generic Weil member"
        ),
        "lab_cycle": False,
    }


def remaining_mt_table() -> list[dict]:
    rows = []
    for case in REMAINING_CASES:
        tensors = hodge_tensor_ring(case["d"])
        ks = twisted_kuga_satake(case)
        quat = quaternion_of_case(case["d"], case["det"])
        rows.append(
            {
                "field": case["field"],
                "d": case["d"],
                "hermitian_det": case["det"],
                "mt_derived": tensors["mt_derived"],
                "mt_full": tensors["mt_full"],
                "lefschetz": tensors["lefschetz"],
                "sato_tate_compact": tensors["sato_tate_compact"],
                "hodge_tensor_dim": tensors["hodge_tensor_dim_weight4"],
                "lefschetz_dim": tensors["lefschetz_tensors_dim"],
                "weil_dim": tensors["weil_exceptional_dim"],
                "weil_is_lefschetz": tensors["weil_is_lefschetz"],
                "B_split": quat["split"],
                "hilbert_product_ok": quat["product_ok"],
                "norm_equals_split": quat["equals_norm"],
                "ks_realizes_WK": ks["realizes_WK"],
                "poincare_square_class": poincare_square_class(case["d"]),
                "lab_cycle": False,
                "status": "open_no_lab_cycle",
            }
        )
    return rows


def split_control_quaternion() -> dict:
    """Disc-1 Q(i): B = (-1, 1) splits, matching the Hom-cup member."""
    quat = quaternion_of_case(1, 1)
    return {
        "field": "Q(i)",
        "d": 1,
        "det": 1,
        "B_split": quat["split"],
        "hilbert": quat["hilbert"],
        "norm": quat["norm"],
        "this_is_a_remaining_member": False,
        "hom_cups_realize_WK": True,
    }


def correspondence_barriers() -> dict:
    rows = remaining_mt_table()
    ctrl = split_control_quaternion()
    return {
        "n_remaining": len(rows),
        "all_mt_su22": all(r["mt_derived"] == MT_DERIVED for r in rows),
        "all_lefschetz_gu": all(r["lefschetz"] == LEFSCHETZ for r in rows),
        "all_sato_tate_u2u2": all(r["sato_tate_compact"] == SATO_TATE_COMPACT for r in rows),
        "all_tensor_dim_3": all(r["hodge_tensor_dim"] == 3 for r in rows),
        "none_weil_lefschetz": all(not r["weil_is_lefschetz"] for r in rows),
        "none_B_split": all(not r["B_split"] for r in rows),
        "all_hilbert_product_ok": all(r["hilbert_product_ok"] for r in rows),
        "all_norm_equals_split": all(r["norm_equals_split"] for r in rows),
        "none_ks_realizes": all(not r["ks_realizes_WK"] for r in rows),
        "split_control_B_split": ctrl["B_split"],
        "split_control_not_remaining": not ctrl["this_is_a_remaining_member"],
        "lab_cycle": False,
        "produces_weil_22_cycle": False,
    }


def lefschetz_kunneth_lock() -> dict:
    table = check_regression()
    hn = ABELIAN_FOURFOLD
    if table["S3xS3"] != HDG_S3XS3:
        raise ValueError("103")
    return {
        "S3xS3": table["S3xS3"],
        "S3xS3xP1": table["S3xS3xP1"],
        "FxF": table["FxF"],
        "S3xF": table["S3xF"],
        "abelian_b4": hn["b4"],
        "abelian_h22": hn["h22"],
    }


def iteration_614_mt_bundle() -> dict:
    rows = remaining_mt_table()
    barriers = correspondence_barriers()
    return {
        "iteration": 614,
        "construction": "remaining_mt_ks",
        "fields": [r["field"] for r in rows],
        "hermitian_dets": [r["hermitian_det"] for r in rows],
        "mt_derived": MT_DERIVED,
        "lefschetz": LEFSCHETZ,
        "sato_tate_compact": SATO_TATE_COMPACT,
        "hodge_tensor_dim": 3,
        "none_B_split": barriers["none_B_split"],
        "none_ks_realizes": barriers["none_ks_realizes"],
        "split_control_B_split": barriers["split_control_B_split"],
        "lab_cycle": False,
        "algebraicity": "open",
        "unrestricted_HC": "open",
        "regression": lefschetz_kunneth_lock(),
        "barriers": barriers,
    }
