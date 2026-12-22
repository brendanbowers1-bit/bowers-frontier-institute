#!/usr/bin/env python3
"""Iteration 605: K3 product formula library and regression table."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def run(script: str, token: str) -> None:
    completed = subprocess.run(
        [sys.executable, str(ROOT / "research" / "scripts" / script)],
        cwd=ROOT,
        check=False,
        capture_output=True,
        text=True,
    )
    sys.stdout.write(completed.stdout)
    if completed.returncode != 0 or token not in completed.stdout:
        sys.stderr.write(completed.stderr)
        raise SystemExit(f"{script} failed")


def main() -> None:
    run("verify_605_stdlib.py", "ALL_605_STDLIB_CHECKS_PASSED")
    run("verify_605_sympy.py", "ALL_605_SYMPY_CHECKS_PASSED")
    run("verify_605_weil.py", "ALL_605_WEIL_CHECKS_PASSED")
    print("ALL_605_CHECKS_PASSED")


if __name__ == "__main__":
    main()
