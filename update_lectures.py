#!/usr/bin/env python3
"""Regenerate lectures.json with module titles from TUM's public API."""

import json
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import quote
from urllib.request import urlopen


MODULE_API = "https://api.srv.nat.tum.de/api/mhb/module/"
EXAMINERS = {
    "IN2227": "Prof. Dr. Helmut Seidl, Dr. Michael Petter, Sarah Tilscher",
    "CIT3230000": "Prof. Dr. Helmut Seidl, Dr. Michael Petter, Sarah Tilscher",
    "IN2040": "Prof. Dr. Helmut Seidl, Yanbin Chen, Anastasiia Izycheva",
    "IN2053": "Prof. Dr. Helmut Seidl, Yanbin Chen",
    "IN0003": "Prof. Dr. Helmut Seidl, Julian Erhard, Michael Schwarz",
}


def main():
    lectures = {}
    for code, examiner in EXAMINERS.items():
        try:
            with urlopen(MODULE_API + quote(code, safe=""), timeout=20) as response:
                module = json.load(response)
            if not isinstance(module, dict) or module.get("module_code") != code:
                raise ValueError("unexpected module in API response")
            title = module.get("module_title_en") or module.get("module_title")
            if not isinstance(title, str) or not title.strip():
                raise ValueError("API response has no module title")
        except (OSError, ValueError) as error:
            raise SystemExit(f"Could not fetch {code}: {error}") from None
        lectures[code] = {"title": title.strip(), "examiner": examiner}

    output = Path(__file__).resolve().with_name("lectures.json")
    with TemporaryDirectory(dir=output.parent) as directory:
        generated = Path(directory) / output.name
        generated.write_text(json.dumps(lectures, indent=4, ensure_ascii=False) + "\n", encoding="utf-8")
        generated.replace(output)


if __name__ == "__main__":
    main()
