#!/usr/bin/env python3
"""Iteration 622 sympy: locked product-formula integers still hold.

Does not claim the Hodge conjecture or disc-64 MW=0.
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.product_formula import (  # noqa: E402
    HDG_FXF,
    HDG_S3XF,
    HDG_S3XS3,
    HDG_S3XS3XP1,
    check_regression,
)


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def main() -> None:
    table = check_regression()
    if table["S3xS3"] != HDG_S3XS3 or HDG_S3XS3 != 103:
        fail("103")
    if table["S3xS3xP1"] != HDG_S3XS3XP1 or HDG_S3XS3XP1 != 123:
        fail("123")
    if table["FxF"] != HDG_FXF or HDG_FXF != 404:
        fail("404")
    if table["S3xF"] != HDG_S3XF or HDG_S3XF != 202:
        fail("202")
    print("sympy: product formula still 103/123/404/202")
    print("ALL_622_SYMPY_CHECKS_PASSED")


if __name__ == "__main__":
    main()
