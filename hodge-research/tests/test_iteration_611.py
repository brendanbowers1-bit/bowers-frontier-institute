#!/usr/bin/env python3
"""Fail if the iteration-611 verifiers fail."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    script = ROOT / "research" / "scripts" / "verify_611.py"
    completed = subprocess.run(
        [sys.executable, str(script)],
        cwd=ROOT,
        check=False,
        capture_output=True,
        text=True,
    )
    sys.stdout.write(completed.stdout)
    if completed.returncode != 0 or "ALL_611_CHECKS_PASSED" not in completed.stdout:
        sys.stderr.write(completed.stderr)
        raise SystemExit("verify_611.py failed")


if __name__ == "__main__":
    main()
