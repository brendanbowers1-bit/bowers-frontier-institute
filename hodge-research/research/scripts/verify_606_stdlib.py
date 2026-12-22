#!/usr/bin/env python3
"""Iteration 606 stdlib: non-split Weil discriminants and negative controls.

Three non-split polarized Weil types, fields Q(√(-2)), Q(√(-3)), Q(√(-5)),
plus the next Q(i)-discriminant after 1. Dimension and Hodge type of W_K
are checked by two methods. The harness rejects wrong signatures.

Does not claim algebraicity of W_K off the split disc=1 model, and does
not claim the unrestricted rational Hodge conjecture.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import check_regression  # noqa: E402
from hodge_lab.weil_type import (  # noqa: E402
    BAD_SIGNATURES,
    NONSPLIT_CASES,
    QI_NEXT_DISC,
    WEIL_SIGNS,
    dim_from_k_linear_algebra,
    disc1_identity,
    hodge_type,
    hermite_disc_class,
    in_q_span,
    is_q_norm,
    is_weil_signature,
    polarization_products,
    reject_non_weil,
    residue_obstruction,
    weil_plane,
)


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def disc1_still_identity() -> None:
    data = disc1_identity()
    if not data["vectors_equal"] or data["rank"] != 2:
        fail("disc=1 identity regressed")
    print("disc=1 identity still exact")


def check_case(case: dict, *, split_expected: bool) -> dict:
    d = case["d"]
    plane = weil_plane(d, WEIL_SIGNS)
    # Method A: eigenwedge rank and bidegree from the expansion.
    if plane["rank"] != 2:
        fail(f"{case['field']} rank {plane['rank']}")
    if plane["hodge_type"] != (2, 2):
        fail(f"{case['field']} type {plane['hodge_type']}")
    if not plane["is_weil"]:
        fail(f"{case['field']} not flagged Weil")
    # Method B: K-linear algebra and sign count.
    if dim_from_k_linear_algebra() != 2:
        fail("K-dimension")
    if hodge_type(WEIL_SIGNS) != (2, 2) or not is_weil_signature(WEIL_SIGNS):
        fail("sign count")
    if plane["rank"] != dim_from_k_linear_algebra():
        fail("method A/B dimension mismatch")
    pol = polarization_products()
    if in_q_span(plane["re"], pol) or in_q_span(plane["im"], pol):
        fail(f"{case['field']} W_K fell into polarization products")
    herm = hermite_disc_class(case["hermitian"], d)
    if herm["det"] != case["det"]:
        fail(f"{case['field']} det")
    if herm["split"] is not split_expected:
        fail(f"{case['field']} split flag {herm['split']}")
    # Two methods that det is (not) a norm.
    search = is_q_norm(abs(case["det"]), d)
    obst = residue_obstruction(case["det"], d)
    if search != split_expected:
        fail(f"{case['field']} search norm {search}")
    has_obst = obst["prime"] is not None
    if has_obst == split_expected:
        fail(f"{case['field']} residue obstruction {obst}")
    if search and has_obst:
        fail("a norm cannot have a residue obstruction")
    if (not search) and (not has_obst):
        fail("non-norm with no residue obstruction")
    return {
        "field": case["field"],
        "d": d,
        "rank": plane["rank"],
        "hodge_type": list(plane["hodge_type"]),
        "split": split_expected,
        "det": case["det"],
        "obstruction": obst,
    }


def nonsplit_and_next() -> list[dict]:
    rows = []
    for case in NONSPLIT_CASES:
        row = check_case(case, split_expected=False)
        rows.append(row)
        print(
            f"{case['field']} disc {case['det']}: rank 2, type (2,2), "
            f"not a norm, obstruction p={row['obstruction']['prime']}"
        )
    if len(NONSPLIT_CASES) < 3:
        fail("need at least 3 non-split cases")
    next_row = check_case(QI_NEXT_DISC, split_expected=False)
    rows.append(next_row)
    print(
        "Q(i) disc 3: same W_K numbers, E^4 method breaks "
        f"(3 not a norm, p={next_row['obstruction']['prime']})"
    )
    return rows


def negative_controls() -> None:
    expected_types = {
        (1, 1, 1, 1): (4, 0),
        (1, 1, 1, -1): (3, 1),
        (1, -1, -1, -1): (1, 3),
        (-1, -1, -1, -1): (0, 4),
    }
    count = 0
    for d in (1, 2, 3, 5):
        for signs in BAD_SIGNATURES:
            report = reject_non_weil(d, signs)
            if not report["rejected"]:
                fail(f"failed to reject {d} {signs}")
            if report["is_weil"]:
                fail("wrong-signature flagged as Weil")
            if report["rank"] != 2:
                fail("wrong-signature plane lost rank")
            if report["hodge_type"] != expected_types[signs]:
                fail(f"type {report['hodge_type']} for {signs}")
            if report["hodge_type"] == (2, 2):
                fail("bad signature reported as (2,2)")
            count += 1
    if count != 16:
        fail(f"expected 16 negative controls, got {count}")
    # Split disc=1 must still be accepted.
    good = reject_non_weil(1, WEIL_SIGNS)
    if good["rejected"] or not good["is_weil"]:
        fail("false negative on disc=1 Weil signature")
    print("negative controls: 16 wrong signatures rejected; disc=1 still accepted")


def certificate(rows: list[dict]) -> None:
    path = ROOT / "research" / "certificates" / "iteration_606" / "nonsplit.json"
    stored = json.loads(path.read_text())
    if stored["nonsplit_count"] != 3:
        fail("certificate count")
    fields = [row["field"] for row in rows[:3]]
    if fields != ["Q(sqrt(-2))", "Q(sqrt(-3))", "Q(sqrt(-5))"]:
        fail(f"fields {fields}")
    for row, rec in zip(rows, stored["cases"]):
        if rec["rank"] != 2 or rec["hodge_type"] != [2, 2]:
            fail("certificate Hodge")
        if rec["split"] is not False:
            fail("certificate split")
        if rec["det"] != row["det"]:
            fail("certificate det")
    if stored["qi_next_disc"]["det"] != 3:
        fail("Q(i) next disc")
    if stored["algebraicity_nonsplit"] != "open":
        fail("must not claim nonsplit algebraicity")
    if stored["unrestricted_HC"] != "open":
        fail("unrestricted HC")
    preg = json.loads(
        (ROOT / "research" / "registries" / "preregistration_606.json").read_text()
    )
    if preg["status"] != "open" or preg["counterexample_to_HC"] is not False:
        fail("preregistration")
    print("nonsplit certificate: 3 fields, Q(i) disc 3, algebraicity open")


def negative_registry() -> None:
    path = ROOT / "research" / "registries" / "negative_controls.json"
    data = json.loads(path.read_text())
    if data["rejected_signatures"] != 16:
        fail("registry count")
    if data["false_negative_on_disc1"] is not False:
        fail("registry false negative")
    if "can_say_no" not in data["purpose"]:
        fail("registry purpose")
    print("negative-control registry: harness can say no")


def regression() -> None:
    table = check_regression()
    if table["S3xS3"] != 103 or table["S3xS3xP1"] != 123 or table["FxF"] != 404:
        fail("product-formula regression")
    print("product formula still 103 / 123 / 404")


def main() -> None:
    disc1_still_identity()
    rows = nonsplit_and_next()
    negative_controls()
    certificate(rows)
    negative_registry()
    regression()
    print("ALL_606_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
