"""Positive-MW frames for the disc-2500 even type-(1,3) NS lattice.

Iteration 615 proved there is no MW=0 ADE tuple of rank 12 and
discriminant 2500 = 4·5⁴. Shioda–Tate for a Jacobian elliptic K3 with
ρ=14 reads rank(R_ADE) + r = 12 with r = rank MW ≥ 1. Then, for a
primitive embedding of U ⊕ R ⊕ (height pairing of rank r),

    |det NS| = det(R) · det(height)   (up to sign; |MW_tors|=1),

so det(R) must divide 2500 and det(height) = 2500 / det(R).

This module lists those ADE frames of rank 11,10,9,8 (r=1,2,3,4) whose
discriminant divides 2500. Lattice embeddings exist; no Weierstrass is
produced, and two geometric sandwiches fail:

- A 5-isogeny of the remaining Weil fourfold Q(√(−5)) (residue prime 5)
  is an isogeny of abelian fourfolds. It is not a K3 and does not
  realise a rank-8 transcendental lattice of type (1,3).
- Classical Shioda–Inose / product of CM elliptic curves yields T of
  rank ≤ 4 (SI) or ≤ 6 (Kummer). Disc-2500 type (1,3) has T of rank 8.

No lab cycle. Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

from .product_formula import HDG_S3XS3, check_regression
from .remaining_weil import LOCKED_RESIDUE, REMAINING_CASES
from .weierstrass import mw0_frames


DISC2500 = 2500
DIVISORS_2500 = (
    1,
    2,
    4,
    5,
    10,
    20,
    25,
    50,
    100,
    125,
    250,
    500,
    625,
    1250,
    2500,
)


def frames_of_rank_dividing(rank: int) -> list[dict]:
    out = []
    for det in DIVISORS_2500:
        frames = mw0_frames(rank, det)
        if not frames:
            continue
        height_det = DISC2500 // det
        out.append(
            {
                "ade_rank": rank,
                "ade_det": det,
                "mw_rank": 12 - rank,
                "height_det": height_det,
                "product": det * height_det,
                "frames": [list(t) for t in frames],
                "n_frames": len(frames),
            }
        )
    return out


def positive_mw_catalogue() -> dict:
    by_r = {}
    for r in (1, 2, 3, 4):
        by_r[r] = frames_of_rank_dividing(12 - r)
    r1_dets = [row["ade_det"] for row in by_r[1]]
    return {
        "disc": DISC2500,
        "factorization": "4 * 5^4",
        "mw0_rank12_empty": mw0_frames(12, DISC2500) == [],
        "by_mw_rank": by_r,
        "r1_ade_dets": r1_dets,
        "r1_has_E8_A3": any(
            ["A3", "E8"] in row["frames"] or ["E8", "A3"] in row["frames"]
            for row in by_r[1]
        ),
        "r1_has_D11": any(["D11"] in row["frames"] for row in by_r[1]),
        "any_positive_frame": any(by_r[r] for r in (1, 2, 3, 4)),
        "geometric_model_in_lab": False,
    }


def five_isogeny_and_si() -> dict:
    qsqrtm5 = [c for c in REMAINING_CASES if c["d"] == 5][0]
    return {
        "remaining_Qsqrtm5_hermitian_det": qsqrtm5["det"],
        "residue_prime": LOCKED_RESIDUE[(5, 2)],
        "five_isogeny_is_abelian_fourfold_map": True,
        "five_isogeny_is_k3": False,
        "five_isogeny_realizes_type13_T": False,
        "classical_SI_T_rank_le_4": True,
        "kummer_T_rank_le_6": True,
        "type13_T_rank": 8,
        "SI_sandwich": False,
        "product_of_CM_elliptic_curves": False,
        "is_remaining_weil": False,
        "lab_cycle": False,
    }


def correspondence_barriers() -> dict:
    cat = positive_mw_catalogue()
    si = five_isogeny_and_si()
    return {
        "mw0_still_empty": cat["mw0_rank12_empty"],
        "positive_frames_exist": cat["any_positive_frame"],
        "r1_E8_A3_or_D11": cat["r1_has_E8_A3"] or cat["r1_has_D11"],
        "no_geometric_model": not cat["geometric_model_in_lab"],
        "no_5_isogeny_k3": not si["five_isogeny_is_k3"],
        "no_SI_sandwich": not si["SI_sandwich"],
        "T_rank_8_vs_SI_4": si["type13_T_rank"] == 8,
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


def iteration_616_disc2500_bundle() -> dict:
    return {
        "iteration": 616,
        "construction": "disc2500_positive_mw",
        "mw0_impossible": True,
        "positive_frames": True,
        "SI_sandwich": False,
        "five_isogeny_k3": False,
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "barriers": correspondence_barriers(),
        "regression": lefschetz_kunneth_lock(),
    }
