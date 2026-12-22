"""Exact checks for the Hodge research lab.

The unrestricted rational Hodge conjecture is open. Import
`product_formula` for the K3 × K3 Hodge-class count, `weil_type`
for Weil planes and discriminants, and `mt_weil` for the SU(2,2)
decomposition of H^4 on those fourfolds.
"""

from .product_formula import (
    ERROR_3,
    FERMAT,
    HDG_FALSE_RM_FIVEFOLD,
    HDG_FXF,
    HDG_S3XS3,
    HDG_S3XS3XP1,
    S3,
    check_regression,
    hdg_k3_product,
    hdg_k3_square,
    hdg_k3_square_times_p1,
    hom_hdg_rank,
)

__all__ = [
    "ERROR_3",
    "FERMAT",
    "HDG_FALSE_RM_FIVEFOLD",
    "HDG_FXF",
    "HDG_S3XS3",
    "HDG_S3XS3XP1",
    "S3",
    "check_regression",
    "hdg_k3_product",
    "hdg_k3_square",
    "hdg_k3_square_times_p1",
    "hom_hdg_rank",
]
