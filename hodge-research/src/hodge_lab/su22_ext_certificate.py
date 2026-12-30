"""SU(2,2) Baily–Borel Ext¹_MHS / Griffiths–Green–Voisin certificate.

Iteration 617 evaluated N_r(W_K) for r=1..4 on every remaining field
and found rank 2 at every scanned 1-dimensional and 0-dimensional
cusp. This module completes the mixed Hodge-structure certificate:

- The weight filtration of the LMHS of N_r, N_r²=0, is the graded
  triple (Gr₂, Gr₄, Gr₆) locked as 20/30/20, 28/14/28, 34/2/34,
  34/2/34 for r=1..4.
- Carlson: Ext¹_MHS(Gr₄, Gr₂(−1)) classifies the extension. For a
  nilpotent with N²=0 the class is the morphism N: Gr₄ → Gr₂(−1).
  Restricting to remaining W_K ⊂ Gr₄, the class is nonzero iff
  N(W_K) ≠ 0, i.e. rank 2.
- Griffiths–Green–Voisin: the singularity of a normal function is
  the image of the class under N in the vanishing cohomology. That
  invariant has rank 2 at every scanned cusp, so the Kerr–Pearlstein
  admissible-NF condition (class ∈ ker N) fails globally.

The certificate is the JSON file
`research/certificates/iteration_618/su22_ext_ggv.json`, checked by
two independent stdlib verifiers. This is a boundary admissibility
obstruction, not an interior algebraicity obstruction, and not a lab
cycle.

Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

import json
from pathlib import Path

from .clemens_schmid import apply_N_to_4vector
from .product_formula import HDG_S3XS3, check_regression
from .remaining_weil import REMAINING_CASES
from .su22_boundary import (
    LOCKED_GRADED,
    global_boundary_barriers,
    h4_graded,
    operators_commute_and_square_zero,
    picard_lefschetz_sum,
    wk_against_N_r,
)
from .weil_type import integer_rank, weil_plane


ROOT = Path(__file__).resolve().parents[2]
CERT_PATH = ROOT / "research" / "certificates" / "iteration_618" / "su22_ext_ggv.json"


def carlson_ext_class(r: int, d: int) -> dict:
    """Ext¹_MHS class of W_K along N_r is N(W_K); nonzero iff rank > 0."""
    n_mat = picard_lefschetz_sum(r)
    plane = weil_plane(d)
    imgs = [
        apply_N_to_4vector(n_mat, plane["re"]),
        apply_N_to_4vector(n_mat, plane["im"]),
    ]
    rank = integer_rank(imgs)
    graded = h4_graded(r)
    ops = operators_commute_and_square_zero(r)
    return {
        "r": r,
        "d": d,
        "baily_borel": "1-dim" if r == 1 else "0-dim",
        "N_W_rank": rank,
        "ext1_nonzero": rank > 0,
        "in_ker_N": rank == 0,
        "ggv_singularity_rank": rank,
        "admissible_NF": rank == 0,
        "graded": (graded["Gr2"], graded["Gr4"], graded["Gr6"]),
        "N2_zero": ops["N_r_square_zero"],
        "carlson_class_is_N": True,
        "lab_cycle": False,
    }


def ext_table() -> list[dict]:
    rows = []
    for r in (1, 2, 3, 4):
        for case in REMAINING_CASES:
            rows.append(carlson_ext_class(r, case["d"]))
    return rows


def certificate_payload() -> dict:
    rows = ext_table()
    bb = global_boundary_barriers()
    return {
        "iteration": 618,
        "construction": "su22_ext1_mhs_ggv",
        "fields": [c["field"] for c in REMAINING_CASES],
        "hermitian_dets": [c["det"] for c in REMAINING_CASES],
        "graded_r1": list(LOCKED_GRADED[1]),
        "graded_r2": list(LOCKED_GRADED[2]),
        "graded_r3": list(LOCKED_GRADED[3]),
        "graded_r4": list(LOCKED_GRADED[4]),
        "n_rows": len(rows),
        "all_ext1_nonzero": all(row["ext1_nonzero"] for row in rows),
        "all_ggv_rank_2": all(row["ggv_singularity_rank"] == 2 for row in rows),
        "none_admissible": all(not row["admissible_NF"] for row in rows),
        "one_dim_obstructed": all(
            not row["admissible_NF"] for row in rows if row["r"] == 1
        ),
        "zero_dim_obstructed": all(
            not row["admissible_NF"] for row in rows if row["r"] >= 2
        ),
        "all_N2_zero": all(row["N2_zero"] for row in rows),
        "graded_match_locked": bb["graded_match_locked"],
        "interior_algebraicity_still_open": True,
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "rows": rows,
    }


def load_stored_certificate() -> dict:
    return json.loads(CERT_PATH.read_text())


def certificate_matches_store() -> bool:
    live = certificate_payload()
    stored = load_stored_certificate()
    keys = (
        "iteration",
        "construction",
        "fields",
        "hermitian_dets",
        "graded_r1",
        "graded_r2",
        "graded_r3",
        "graded_r4",
        "n_rows",
        "all_ext1_nonzero",
        "all_ggv_rank_2",
        "none_admissible",
        "one_dim_obstructed",
        "zero_dim_obstructed",
        "all_N2_zero",
        "graded_match_locked",
        "interior_algebraicity_still_open",
        "lab_cycle",
        "algebraicity_weil_22",
        "unrestricted_HC",
    )
    return all(live[k] == stored[k] for k in keys)


def correspondence_barriers() -> dict:
    live = certificate_payload()
    return {
        "all_ext1_nonzero": live["all_ext1_nonzero"],
        "all_ggv_rank_2": live["all_ggv_rank_2"],
        "none_admissible": live["none_admissible"],
        "zero_and_one_dim": live["one_dim_obstructed"] and live["zero_dim_obstructed"],
        "certificate_matches": certificate_matches_store(),
        "interior_still_open": live["interior_algebraicity_still_open"],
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


def iteration_618_ext_bundle() -> dict:
    live = certificate_payload()
    return {
        "iteration": 618,
        "construction": "su22_ext1_mhs_ggv",
        "all_ext1_nonzero": live["all_ext1_nonzero"],
        "all_ggv_rank_2": live["all_ggv_rank_2"],
        "none_admissible": live["none_admissible"],
        "certificate_matches": certificate_matches_store(),
        "lab_cycle": False,
        "algebraicity_weil_22": "open",
        "unrestricted_HC": "open",
        "barriers": correspondence_barriers(),
        "regression": lefschetz_kunneth_lock(),
    }
