#!/usr/bin/env python3
"""Iteration 602: Galois-module bound on the Picard number of S_3."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]


def main() -> None:
    script = ROOT / "research" / "scripts" / "verify_602_galois.py"
    completed = subprocess.run(
        [sys.executable, str(script)],
        cwd=ROOT,
        check=False,
        capture_output=True,
        text=True,
    )
    sys.stdout.write(completed.stdout)
    if completed.returncode != 0 or "ALL_602_CHECKS_PASSED" not in completed.stdout:
        sys.stderr.write(completed.stderr)
        raise SystemExit("verify_602_galois.py failed")
    print("ALL_602_CHECKS_PASSED")


if __name__ == "__main__":
    main()
