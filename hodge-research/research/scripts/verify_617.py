#!/usr/bin/env python3
"""Iteration 617: disc-64 MW traces, disc-2500 r=1, KS pathway, SU(2,2) BB."""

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
    run("verify_617_stdlib.py", "ALL_617_STDLIB_CHECKS_PASSED")
    run("verify_617_stdlib_independent.py", "ALL_617_STDLIB_INDEPENDENT_CHECKS_PASSED")
    run("verify_617_sympy.py", "ALL_617_SYMPY_CHECKS_PASSED")
    print("ALL_617_CHECKS_PASSED")


if __name__ == "__main__":
    main()
