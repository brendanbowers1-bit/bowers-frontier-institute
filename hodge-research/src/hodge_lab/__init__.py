"""Exact checks for the Hodge research lab.

The unrestricted rational Hodge conjecture is open. Import
`product_formula` for the K3 × K3 Hodge-class count, and `weil_type`
for the discriminant-1 Weil plane on the split E^4 model.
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
