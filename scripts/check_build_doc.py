#!/usr/bin/env python3
"""Assert docs/BUILD_VERIFICATION.md documents every npm script in package.json.

Exits 0 when the documentation mentions every script name defined in the
'scripts' object of package.json; exits non-zero with a message otherwise.
"""
import json
import os
import sys

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PACKAGE_JSON = os.path.join(REPO_ROOT, "package.json")
DOC = os.path.join(REPO_ROOT, "docs", "BUILD_VERIFICATION.md")


def main():
    with open(PACKAGE_JSON, encoding="utf-8") as f:
        package = json.load(f)

    scripts = package.get("scripts", {})
    if not scripts:
        print("ERROR: no 'scripts' found in package.json", file=sys.stderr)
        return 1

    with open(DOC, encoding="utf-8") as f:
        doc_text = f.read()

    missing = [name for name in scripts if name not in doc_text]
    if missing:
        print(
            "ERROR: docs/BUILD_VERIFICATION.md is missing script(s): "
            + ", ".join(sorted(missing)),
            file=sys.stderr,
        )
        return 1

    print(
        "OK: docs/BUILD_VERIFICATION.md documents all "
        f"{len(scripts)} npm script(s): {', '.join(sorted(scripts))}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
