#!/usr/bin/env python3
"""Iteration 605: discriminant-1 Weil 2-plane as an exact identity.

Two methods:
  A. Hodge eigenform expansion of det H_σ on A = E^4, K = Q(i).
  B. Closed cup-product of Hom-divisors (graphs of id and of i).

The two Q-planes coincide. W_K is not in the span of polarization products
alone. Together with h^2 it is 3-dimensional. Algebraicity here is for this
split model, not for a general abelian fourfold of Weil type.

Does not claim the unrestricted rational Hodge conjecture.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import check_regression  # noqa: E402
from hodge_lab.weil_type import (  # noqa: E402
    DISC1_IM_CUPS,
    DISC1_RE_CUPS,
    dim_from_k_linear_algebra,
    disc1_identity,
)


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def identity() -> dict:
    data = disc1_identity()
    if data["rank"] != 2:
        fail(f"rank {data['rank']}")
    if data["k_algebra_dim"] != 2:
        fail("K-linear dimension")
    if data["k_algebra_dim"] != data["rank"]:
        fail("method A rank != method B K-dimension")
    if data["hodge_type"] != (2, 2):
        fail(f"Hodge type {data['hodge_type']}")
    if not data["is_weil"]:
        fail("not Weil type")
    if not data["spans_equal"]:
        fail("Hodge expansion and NS cups span different planes")
    if not data["vectors_equal"]:
        fail("spanning vectors are not identical after content clearing")
    if data["in_polarization_products"]:
        fail("W_K must not lie in the span of ω_j ∧ ω_k")
    if data["dim_W_plus_h2"] != 3:
        fail(f"dim <W_K, h^2> = {data['dim_W_plus_h2']}")
    print("disc=1 identity: Hodge expansion = Hom-divisor cups, rank 2, type (2,2)")
    print("W_K not in polarization products; dim(W_K + Q h^2)=3")
    return data


def certificate(data: dict) -> None:
    path = ROOT / "research" / "certificates" / "iteration_605" / "weil_disc1.json"
    stored = json.loads(path.read_text())
    if stored["rank"] != 2 or stored["hodge_type"] != [2, 2]:
        fail("certificate Hodge numbers")
    if stored["methods"] != ["hodge_eigenwedge", "hom_divisor_cups"]:
        fail("certificate methods")
    def as_cups(entries):
        return tuple((name, coeff) for name, coeff in entries)

    if as_cups(stored["re_cups"]) != DISC1_RE_CUPS:
        fail("re cups")
    if as_cups(stored["im_cups"]) != DISC1_IM_CUPS:
        fail("im cups")
    if stored["vectors_equal"] is not True:
        fail("certificate must record an exact vector identity")
    if stored["algebraic_on"] != "split E^4, K=Q(i), Hermitian disc 1":
        fail("scope")
    if stored["general_weil_fourfold"] != "open":
        fail("general member must stay open")
    if stored["unrestricted_HC"] != "open":
        fail("unrestricted HC")
    from hodge_lab.weil_type import INDEX

    def from_support(entries):
        vec = [0] * 70
        for idxs, coeff in entries:
            vec[INDEX[tuple(idxs)]] = coeff
        return vec

    if from_support(stored["re_support"]) != data["re"]:
        fail("certificate re_support")
    if from_support(stored["im_support"]) != data["im"]:
        fail("certificate im_support")
    print("disc=1 certificate locked; general Weil fourfold remains open")


def regression_still_green() -> None:
    table = check_regression()
    if table["S3xS3"] != 103 or table["S3xS3xP1"] != 123 or table["FxF"] != 404:
        fail("product-formula regression")
    print("product formula still 103 / 123 / 404")


def main() -> None:
    data = identity()
    certificate(data)
    regression_still_green()
    print("ALL_605_WEIL_CHECKS_PASSED")


if __name__ == "__main__":
    main()
