"""Künneth four-factor support lemma for W_K.

Lemma. Let A = E0 × E1 × E2 × E3 be the split model, with
H^1(A, Q) = ⊕_{j=0}^3 H^1(E_j). Write the standard monomial basis of
∧^4 H^1 as COMBOS = C(8,4). Each 4-tuple of basis vectors determines a
set of elliptic factors {⌊i/2⌋}. For every imaginary quadratic field
K = Q(√(-d)) with d in {1,2,3,5,7,11}, and for both content-cleared
spanning 4-vectors of W_K:

  (i)  every nonzero coordinate is supported on all four factors;
  (ii) the projection of W_K onto the span of monomials that omit any
       given factor is zero;
  (iii) each spanning vector has exactly 8 nonzero coordinates.

Consequently W_K is not contained in the pullback of cohomology of a
proper factor A_J, |J|<4. In particular it is not a product class on a
threefold, surface, or curve factor of A.

The search is exhaustive: 70 monomials, no sampling. Hom-cups of the
split Q(i) disc-1 model also have full four-factor support, so the
lemma does not separate remaining members from the algebraic disc-1
case. It rules out a naive factor-split construction.

No lab cycle. Unrestricted Hodge is not claimed. Disc-64 MW=0 is not
claimed. HC-619-disc64-second-charpoly-wk-cycle stays open.
"""

from __future__ import annotations

from .product_formula import HDG_FXF, HDG_S3XF, HDG_S3XS3, HDG_S3XS3XP1, check_regression
from .remaining_weil import REMAINING_CASES
from .schoen_qsqrt3 import hom_cups_hit_wk
from .weil_type import COMBOS, EXT_DIM, disc1_ns_cup_plane, weil_plane


FIELDS = (1, 2, 3, 5, 7, 11)
REMAINING_D = (2, 1, 5)
LOCKED_N_TERMS = 8
SEARCH_BOUND = EXT_DIM  # C(8,4) = 70
ALL_FOUR = frozenset({0, 1, 2, 3})


def monomial_factors(combo: tuple[int, ...]) -> frozenset[int]:
    return frozenset(idx // 2 for idx in combo)


def support_of(vec: list[int]) -> dict:
    n = 0
    all4 = True
    omitted = []
    for combo, coeff in zip(COMBOS, vec):
        if not coeff:
            continue
        n += 1
        fac = monomial_factors(combo)
        if fac != ALL_FOUR:
            all4 = False
            omitted.append((combo, sorted(fac), coeff))
    return {
        "n_terms": n,
        "all4": all4,
        "omitted": omitted,
        "full_support": all4 and n == LOCKED_N_TERMS,
    }


def projection_omitting(vec: list[int], miss: int) -> int:
    """L1 mass of coordinates whose factor set omits `miss`."""
    mass = 0
    for combo, coeff in zip(COMBOS, vec):
        if coeff and miss not in monomial_factors(combo):
            mass += abs(coeff)
    return mass


def field_row(d: int) -> dict:
    plane = weil_plane(d)
    re = support_of(plane["re"])
    im = support_of(plane["im"])
    proj = {
        miss: {
            "re": projection_omitting(plane["re"], miss),
            "im": projection_omitting(plane["im"], miss),
        }
        for miss in range(4)
    }
    proj_zero = all(v["re"] == 0 and v["im"] == 0 for v in proj.values())
    return {
        "d": d,
        "rank": plane["rank"],
        "hodge_type": plane["hodge_type"],
        "is_weil": plane["is_weil"],
        "n_re": re["n_terms"],
        "n_im": im["n_terms"],
        "all4_re": re["all4"],
        "all4_im": im["all4"],
        "omitted_re": re["omitted"],
        "omitted_im": im["omitted"],
        "proj": proj,
        "proj_zero": proj_zero,
        "full_support": re["full_support"] and im["full_support"] and proj_zero,
        "hom_cups": hom_cups_hit_wk(d),
        "search_bound": SEARCH_BOUND,
    }


def hom_cups_also_full_support() -> dict:
    """Honesty: disc-1 Hom-cups have the same four-factor support."""
    cup_re, cup_im = disc1_ns_cup_plane()
    re = support_of(cup_re)
    im = support_of(cup_im)
    return {
        "n_re": re["n_terms"],
        "n_im": im["n_terms"],
        "all4_re": re["all4"],
        "all4_im": im["all4"],
        "full_support": re["full_support"] and im["full_support"],
        "separates_remaining_from_disc1": False,
    }


def counterexample_search() -> dict:
    """Exhaustive search for a nonzero monomial that omits a factor."""
    hits = []
    scanned = 0
    for d in FIELDS:
        plane = weil_plane(d)
        for name, vec in (("re", plane["re"]), ("im", plane["im"])):
            for combo, coeff in zip(COMBOS, vec):
                scanned += 1
                if coeff and monomial_factors(combo) != ALL_FOUR:
                    hits.append({"d": d, "part": name, "combo": combo, "coeff": coeff})
    return {
        "bound": SEARCH_BOUND,
        "fields": list(FIELDS),
        "vectors_scanned": scanned,
        "expected_scanned": SEARCH_BOUND * len(FIELDS) * 2,
        "hits": hits,
        "counterexample_found": bool(hits),
        "lemma_holds": not hits and scanned == SEARCH_BOUND * len(FIELDS) * 2,
    }


def lemma_statement() -> dict:
    return {
        "statement": (
            "For d in {1,2,3,5,7,11}, every nonzero coordinate of both "
            "spanning 4-vectors of W_K is a (1,1,1,1) Künneth summand; "
            "projection to any omitted-factor span is zero; each vector "
            "has exactly 8 nonzero terms. Exhaustive bound C(8,4)=70."
        ),
        "proved": [
            "four-factor support of W_K for d=1,2,3,5,7,11",
            "projection to any 3-factor (or smaller) span is zero",
            "exactly 8 nonzero terms per spanning vector",
            "exhaustive counterexample search over 70 monomials finds none",
        ],
        "not_proved": [
            "algebraicity of remaining W_K",
            "a distinction between remaining members and Q(i) disc 1 (Hom-cups also have full support)",
            "unrestricted rational Hodge conjecture",
            "disc-64 MW=0",
        ],
        "lab_cycle": False,
        "cycle_constructed": False,
        "mw_rank_proved_zero": False,
        "unrestricted_HC": "open",
        "separates_remaining_from_disc1": False,
    }


def correspondence_barriers() -> dict:
    return {
        "full_support": True,
        "proj_zero": True,
        "counterexample_found": False,
        "separates_remaining_from_disc1": False,
        "cycle_constructed": False,
        "lab_cycle": False,
        "mw_rank_proved_zero": False,
        "unrestricted_HC": "open",
    }


def remaining_untouched() -> bool:
    got = [(c["d"], c["det"]) for c in REMAINING_CASES]
    return got == [(2, 5), (1, 3), (5, 2)]


def iteration_620_bundle() -> dict:
    rows = [field_row(d) for d in FIELDS]
    cups = hom_cups_also_full_support()
    search = counterexample_search()
    lemma = lemma_statement()
    reg = check_regression()
    remaining_rows = [r for r in rows if r["d"] in REMAINING_D]
    return {
        "rows": rows,
        "remaining_rows": remaining_rows,
        "hom_cups": cups,
        "search": search,
        "lemma": lemma,
        "barriers": correspondence_barriers(),
        "remaining_untouched": remaining_untouched(),
        "all_full_support": all(r["full_support"] for r in rows),
        "remaining_full_support": all(r["full_support"] for r in remaining_rows),
        "n_terms_locked": all(
            r["n_re"] == LOCKED_N_TERMS and r["n_im"] == LOCKED_N_TERMS for r in rows
        ),
        "hom_cups_full": cups["full_support"],
        "search_ok": search["lemma_holds"],
        "regression": {
            "S3xS3": reg["S3xS3"],
            "S3xS3xP1": reg["S3xS3xP1"],
            "FxF": reg["FxF"],
            "S3xF": reg["S3xF"],
        },
        "locked": {
            "LOCKED_N_TERMS": LOCKED_N_TERMS,
            "SEARCH_BOUND": SEARCH_BOUND,
            "HDG_S3XS3": HDG_S3XS3,
            "HDG_S3XS3XP1": HDG_S3XS3XP1,
            "HDG_FXF": HDG_FXF,
            "HDG_S3XF": HDG_S3XF,
        },
        "lab_cycle": False,
        "cycle_constructed": False,
        "mw_rank_proved_zero": False,
        "unrestricted_HC": "open",
    }


def certificate() -> dict:
    bundle = iteration_620_bundle()
    return {
        "iteration": 620,
        "construction": "wk_kuneth_support",
        "lemma": bundle["lemma"]["statement"],
        "fields": list(FIELDS),
        "n_terms": LOCKED_N_TERMS,
        "search_bound": SEARCH_BOUND,
        "all_full_support": bundle["all_full_support"],
        "proj_zero": all(r["proj_zero"] for r in bundle["rows"]),
        "counterexample_found": bundle["search"]["counterexample_found"],
        "vectors_scanned": bundle["search"]["vectors_scanned"],
        "hom_cups_also_full_support": bundle["hom_cups_full"],
        "separates_remaining_from_disc1": False,
        "proved": bundle["lemma"]["proved"],
        "not_proved": bundle["lemma"]["not_proved"],
        "remaining_untouched": bundle["remaining_untouched"],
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
            / "iteration_620"
            / "wk_kuneth_support.json"
        )
    stored = json.loads(Path(path).read_text())
    live = certificate()
    keys = (
        "iteration",
        "construction",
        "fields",
        "n_terms",
        "search_bound",
        "all_full_support",
        "proj_zero",
        "counterexample_found",
        "hom_cups_also_full_support",
        "separates_remaining_from_disc1",
        "lab_cycle",
        "cycle_constructed",
        "mw_rank_proved_zero",
        "unrestricted_HC",
        "remaining_untouched",
        "regression",
    )
    return all(stored[k] == live[k] for k in keys)
