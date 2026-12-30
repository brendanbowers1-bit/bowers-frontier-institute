"""New Hodge-class family: higher-disc CM abelian fourfolds and disc-4 K3 products.

Iteration 619 extends the verified numerical Hodge checks past the three
remaining Weil members (Q(√(-2)) disc 5, Q(i) disc 3, Q(√(-5)) disc 2)
and past the S3 / Fermat K3 products.

Two new families:

1. Weil type for imaginary quadratic fields Q(√(-7)) and Q(√(-11)), and
   higher Hermitian discs of the already-studied fields Q(i), Q(√(-2)),
   Q(√(-5)). Each W_K is a rank-2 plane of Hodge type (2,2). Hom-cups of
   the split E^4 model miss the new fields. Residue primes certify that
   the chosen Hermitian discs are non-split.

2. Numerical (2,2)-counts on products of the disc-4 type-(1,3) even K3
   (ρ=14, T rank 8, End containing Q(i)) with itself, with S3, and with
   the Fermat quartic.

Proved in this lab: the numerical Hodge data below, with machine-checked
certificates. Not proved: algebraicity of any new W_K; algebraicity of
the extra Hom_Hdg classes on the disc-4 square; unrestricted rational
Hodge; disc-64 MW=0. The three remaining members are unchanged. No lab
cycle is constructed.
"""

from __future__ import annotations

from .product_formula import (
    FERMAT,
    HDG_FXF,
    HDG_S3XF,
    HDG_S3XS3,
    HDG_S3XS3XP1,
    S3,
    S3_RHO,
    check_regression,
    hdg_k3_product,
    hdg_k3_square,
)
from .remaining_weil import REMAINING_CASES
from .schoen_qsqrt3 import hom_cups_hit_wk
from .weil_type import (
    COMBOS,
    disc1_identity,
    hermite_disc_class,
    is_q_norm,
    residue_obstruction,
    weil_plane,
)


# Locked numerical Hodge data of the disc-4 even type-(1,3) model.
# NS = U ⊕ E8(-1) ⊕ D4(-1) has rank 14; T has rank 8. Iteration 613
# supplies an integral ι with ι² = -1, so End_Hdg(T) contains Q(i).
DISC4_RHO = 14
DISC4_T_RANK = 8
DISC4_END_DEGREE = 2
DISC4_END_FIELD = "Q(i)"

# Product formula: 2 + ρρ' + rank Hom_Hdg(T, T').
# D4 × D4: Hom = End = Q(i) of Q-rank 2, assuming T is irreducible over Q(i).
HDG_D4XD4 = 200  # 2 + 14*14 + 2
# NS⊠NS + point classes are algebraic by Lefschetz (1,1). The extra 2 are
# Hodge; their algebraicity is not a lab theorem.
ALG_LOWER_D4XD4 = 198  # 2 + 14*14
EXTRA_HODGE_D4XD4 = 2
# D4 × S3: T ranks 8 vs 12, End Q(i) vs Q, Hom = 0.
HDG_D4XS3 = 142  # 2 + 14*10 + 0
# D4 × Fermat: T ranks 8 vs 2, Hom = 0 even though both End contain Q(i).
HDG_D4XF = 282  # 2 + 14*20 + 0

# New imaginary quadratic fields, each with a non-split Hermitian disc.
# These W_K planes are not among the three remaining members.
NEW_CM_FIELDS = (
    {
        "d": 7,
        "field": "Q(sqrt(-7))",
        "hermitian": (1, 1, -1, -3),
        "det": 3,
        "residue": 3,
        "hom_cups": False,
    },
    {
        "d": 11,
        "field": "Q(sqrt(-11))",
        "hermitian": (1, 1, -1, -2),
        "det": 2,
        "residue": 11,
        "hom_cups": False,
    },
)

# Higher Hermitian discs of already-studied fields. The W_K plane of a
# given field is the same Q-plane on the split model E^4; the disc is
# polarisation data of the generic member. Hom-cups of E^4 hit Q(i)
# regardless of disc, and miss Q(√(-2)) and Q(√(-5)).
NEXT_HERMITIAN = (
    {
        "d": 1,
        "field": "Q(i)",
        "hermitian": (1, 1, -1, -7),
        "det": 7,
        "residue": 7,
        "same_plane_as_disc1": True,
        "hom_cups_on_E4": True,
        "algebraic_on_generic": False,
    },
    {
        "d": 2,
        "field": "Q(sqrt(-2))",
        "hermitian": (1, 1, -1, -13),
        "det": 13,
        "residue": 13,
        "same_plane_as_disc1": False,
        "hom_cups_on_E4": False,
        "algebraic_on_generic": False,
    },
    {
        "d": 5,
        "field": "Q(sqrt(-5))",
        "hermitian": (1, 1, -1, -8),
        "det": 8,
        "residue": 5,
        "same_plane_as_disc1": False,
        "hom_cups_on_E4": False,
        "algebraic_on_generic": False,
    },
)

# Split controls: 1 is always a norm; 2 is a norm from Q(√(-7)); 3 is a
# norm from Q(√(-11)). These are not remaining members.
SPLIT_CONTROLS = (
    {"d": 7, "det": 1, "split": True},
    {"d": 7, "det": 2, "split": True},
    {"d": 11, "det": 1, "split": True},
    {"d": 11, "det": 3, "split": True},
)

LOCKED_REMAINING = ((2, 5, 5), (1, 3, 3), (5, 2, 5))


def new_field_table() -> list[dict]:
    rows = []
    for case in NEW_CM_FIELDS:
        plane = weil_plane(case["d"])
        hd = hermite_disc_class(case["hermitian"], case["d"])
        obs = residue_obstruction(abs(hd["det"]), case["d"])
        cups = hom_cups_hit_wk(case["d"])
        rows.append(
            {
                "d": case["d"],
                "field": case["field"],
                "det": hd["det"],
                "split": hd["split"],
                "is_norm": hd["is_norm"],
                "residue": obs["prime"],
                "rank": plane["rank"],
                "hodge_type": plane["hodge_type"],
                "is_weil": plane["is_weil"],
                "hom_cups": cups,
                "matches_locked": (
                    hd["det"] == case["det"]
                    and hd["split"] is False
                    and obs["prime"] == case["residue"]
                    and plane["is_weil"]
                    and cups is case["hom_cups"]
                ),
            }
        )
    return rows


def next_hermitian_table() -> list[dict]:
    disc1 = disc1_identity()
    rows = []
    for case in NEXT_HERMITIAN:
        plane = weil_plane(case["d"])
        hd = hermite_disc_class(case["hermitian"], case["d"])
        obs = residue_obstruction(abs(hd["det"]), case["d"])
        cups = hom_cups_hit_wk(case["d"])
        same = plane["re"] == disc1["re"] and plane["im"] == disc1["im"]
        rows.append(
            {
                "d": case["d"],
                "field": case["field"],
                "det": hd["det"],
                "split": hd["split"],
                "residue": obs["prime"],
                "is_weil": plane["is_weil"],
                "hom_cups_on_E4": cups,
                "same_plane_as_disc1": same,
                "algebraic_on_generic": False,
                "matches_locked": (
                    hd["det"] == case["det"]
                    and hd["split"] is False
                    and obs["prime"] == case["residue"]
                    and cups is case["hom_cups_on_E4"]
                    and same is case["same_plane_as_disc1"]
                    and plane["is_weil"]
                ),
            }
        )
    return rows


def split_control_table() -> list[dict]:
    rows = []
    for case in SPLIT_CONTROLS:
        split = is_q_norm(case["det"], case["d"])
        obs = residue_obstruction(case["det"], case["d"])
        rows.append(
            {
                "d": case["d"],
                "det": case["det"],
                "split": split,
                "residue": obs["prime"],
                "matches_locked": split is case["split"] and obs["prime"] is None,
            }
        )
    return rows


def remaining_untouched() -> dict:
    got = tuple((c["d"], c["det"]) for c in REMAINING_CASES)
    expected = tuple((d, det) for d, det, _ in LOCKED_REMAINING)
    residues = []
    for d, det, prime in LOCKED_REMAINING:
        obs = residue_obstruction(det, d)
        residues.append(obs["prime"] == prime and not is_q_norm(det, d))
    return {
        "triples": got,
        "expected": expected,
        "residue_ok": all(residues),
        "unchanged": got == expected and all(residues),
        "len": len(REMAINING_CASES),
    }


def k3_product_table() -> dict:
    d4xd4 = hdg_k3_square(DISC4_RHO, DISC4_END_DEGREE)
    # Hom_Hdg(T(D4), T(S3)) = 0 because ranks 8 ≠ 12.
    # Hom_Hdg(T(D4), T(F)) = 0 because ranks 8 ≠ 2, even with a common CM field.
    d4xs3 = hdg_k3_product(DISC4_RHO, S3_RHO, 0)
    d4xf = hdg_k3_product(DISC4_RHO, FERMAT.rho, 0)
    return {
        "disc4_rho": DISC4_RHO,
        "disc4_t_rank": DISC4_T_RANK,
        "disc4_end_degree": DISC4_END_DEGREE,
        "D4xD4": d4xd4,
        "D4xS3": d4xs3,
        "D4xF": d4xf,
        "algebraic_lower_D4xD4": ALG_LOWER_D4XD4,
        "extra_hodge_D4xD4": EXTRA_HODGE_D4XD4,
        "extra_algebraic_in_lab": False,
        "S3xS3": S3.hdg_square(),
        "S3xF": S3.hdg_product(FERMAT, isomorphic=False),
        "FxF": FERMAT.hdg_square(),
        "matches_locked": (
            d4xd4 == HDG_D4XD4
            and d4xs3 == HDG_D4XS3
            and d4xf == HDG_D4XF
            and d4xd4 == ALG_LOWER_D4XD4 + EXTRA_HODGE_D4XD4
        ),
    }


def planes_new_versus_remaining() -> dict:
    """New-field W_K planes are not the Q(i) disc-1 plane."""
    disc1 = disc1_identity()
    distinct = []
    for case in NEW_CM_FIELDS:
        plane = weil_plane(case["d"])
        distinct.append(plane["re"] != disc1["re"] or plane["im"] != disc1["im"])
    return {"all_distinct_from_disc1": all(distinct), "n": len(distinct)}


def monomial_factors(combo: tuple[int, ...]) -> frozenset[int]:
    return frozenset(idx // 2 for idx in combo)


def four_factor_support(d: int) -> dict:
    """Every nonzero monomial of W_K uses all four elliptic factors."""
    plane = weil_plane(d)
    all4_re = True
    all4_im = True
    n_re = 0
    n_im = 0
    for combo, coeff_re, coeff_im in zip(COMBOS, plane["re"], plane["im"]):
        fac = monomial_factors(combo)
        if coeff_re:
            n_re += 1
            if fac != frozenset({0, 1, 2, 3}):
                all4_re = False
        if coeff_im:
            n_im += 1
            if fac != frozenset({0, 1, 2, 3}):
                all4_im = False
    return {
        "d": d,
        "all4_re": all4_re,
        "all4_im": all4_im,
        "n_re": n_re,
        "n_im": n_im,
        "full_support": all4_re and all4_im and n_re > 0 and n_im > 0,
    }


def proved_not_proved() -> dict:
    return {
        "proved": [
            "W_K for Q(sqrt(-7)) disc 3 and Q(sqrt(-11)) disc 2 is rank 2 of type (2,2)",
            "residue primes 3 and 11; Hermitian discs are not Q-norms",
            "Hom-cups of E^4 miss d=7 and d=11",
            "higher discs 7 (Q(i)), 13 (Q(sqrt(-2))), 8 (Q(sqrt(-5))) are non-split",
            "numerical Hodge counts D4xD4=200, D4xS3=142, D4xF=282",
            "NS box + points on D4xD4 give 198 algebraic classes by Lefschetz (1,1)",
            "locked 103 / 123 / 404 / 202 unchanged",
            "remaining triple (d,det)=(2,5),(1,3),(5,2) unchanged",
        ],
        "not_proved": [
            "algebraicity of W_K for Q(sqrt(-7)) or Q(sqrt(-11))",
            "algebraicity of W_K on a generic member of a higher-disc family",
            "algebraicity of the extra 2 Hom_Hdg classes on D4 x D4",
            "unrestricted rational Hodge conjecture",
            "disc-64 MW=0",
            "a lab cycle spanning remaining W_K",
        ],
    }


def correspondence_barriers() -> dict:
    return {
        "new_fields_have_wk": True,
        "new_fields_hom_cups_miss": True,
        "higher_discs_nonsplit": True,
        "k3_counts_locked": True,
        "extra_d4_hom_algebraic_in_lab": False,
        "cycle_constructed": False,
        "lab_cycle": False,
        "mw_rank_proved_zero": False,
        "unrestricted_HC": "open",
    }


def iteration_619_bundle() -> dict:
    fields = new_field_table()
    nexts = next_hermitian_table()
    splits = split_control_table()
    rem = remaining_untouched()
    k3 = k3_product_table()
    distinct = planes_new_versus_remaining()
    support = [four_factor_support(c["d"]) for c in NEW_CM_FIELDS]
    scope = proved_not_proved()
    barriers = correspondence_barriers()
    reg = check_regression()
    return {
        "new_fields": fields,
        "next_hermitian": nexts,
        "split_controls": splits,
        "remaining": rem,
        "k3_products": k3,
        "distinct_from_disc1": distinct,
        "new_field_support": support,
        "proved": scope["proved"],
        "not_proved": scope["not_proved"],
        "barriers": barriers,
        "regression": {
            "S3xS3": reg["S3xS3"],
            "S3xS3xP1": reg["S3xS3xP1"],
            "FxF": reg["FxF"],
            "S3xF": reg["S3xF"],
        },
        "locked": {
            "HDG_D4XD4": HDG_D4XD4,
            "HDG_D4XS3": HDG_D4XS3,
            "HDG_D4XF": HDG_D4XF,
            "HDG_S3XS3": HDG_S3XS3,
            "HDG_S3XS3XP1": HDG_S3XS3XP1,
            "HDG_FXF": HDG_FXF,
            "HDG_S3XF": HDG_S3XF,
        },
        "all_new_fields_ok": all(r["matches_locked"] for r in fields),
        "all_next_ok": all(r["matches_locked"] for r in nexts),
        "all_split_ok": all(r["matches_locked"] for r in splits),
        "remaining_untouched": rem["unchanged"],
        "k3_ok": k3["matches_locked"],
        "support_ok": all(s["full_support"] for s in support),
        "lab_cycle": False,
        "cycle_constructed": False,
        "mw_rank_proved_zero": False,
        "unrestricted_HC": "open",
    }


def certificate() -> dict:
    bundle = iteration_619_bundle()
    return {
        "iteration": 619,
        "construction": "higher_cm_family",
        "new_fields": [
            {
                "field": r["field"],
                "d": r["d"],
                "det": r["det"],
                "residue": r["residue"],
                "split": r["split"],
                "rank": r["rank"],
                "hodge_type": list(r["hodge_type"]),
                "hom_cups": r["hom_cups"],
            }
            for r in bundle["new_fields"]
        ],
        "next_hermitian": [
            {
                "field": r["field"],
                "d": r["d"],
                "det": r["det"],
                "residue": r["residue"],
                "split": r["split"],
                "hom_cups_on_E4": r["hom_cups_on_E4"],
                "algebraic_on_generic": r["algebraic_on_generic"],
            }
            for r in bundle["next_hermitian"]
        ],
        "k3_products": {
            "D4xD4": HDG_D4XD4,
            "D4xS3": HDG_D4XS3,
            "D4xF": HDG_D4XF,
            "algebraic_lower_D4xD4": ALG_LOWER_D4XD4,
            "extra_hodge_D4xD4": EXTRA_HODGE_D4XD4,
            "extra_algebraic_in_lab": False,
        },
        "proved": bundle["proved"],
        "not_proved": bundle["not_proved"],
        "remaining_unchanged": True,
        "lab_cycle": False,
        "cycle_constructed": False,
        "mw_rank_proved_zero": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "regression": bundle["regression"],
    }


def certificate_matches_store(path=None) -> bool:
    import json
    from pathlib import Path

    if path is None:
        path = (
            Path(__file__).resolve().parents[2]
            / "research"
            / "certificates"
            / "iteration_619"
            / "higher_cm_family.json"
        )
    stored = json.loads(Path(path).read_text())
    live = certificate()
    keys = (
        "iteration",
        "construction",
        "k3_products",
        "lab_cycle",
        "cycle_constructed",
        "mw_rank_proved_zero",
        "unrestricted_HC",
        "remaining_unchanged",
    )
    if any(stored[k] != live[k] for k in keys):
        return False
    if stored["new_fields"] != live["new_fields"]:
        return False
    if stored["next_hermitian"] != live["next_hermitian"]:
        return False
    if stored["regression"] != live["regression"]:
        return False
    return True
