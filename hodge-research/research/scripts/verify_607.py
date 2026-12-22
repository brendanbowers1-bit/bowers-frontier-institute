#!/usr/bin/env python3
"""Iteration 607: SU(2,2) / Mumford–Tate decomposition of Weil fourfolds."""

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
    run("verify_607_stdlib.py", "ALL_607_STDLIB_CHECKS_PASSED")
    run("verify_607_sympy.py", "ALL_607_SYMPY_CHECKS_PASSED")
    print("ALL_607_CHECKS_PASSED")


if __name__ == "__main__":
    main()
