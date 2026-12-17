# BASMA public frontend reference

Read-only reconstruction of [basmaorg.org](https://basmaorg.org) public pages for analysis. This repository contains 29 Arabic and 29 English primary HTML captures, 14 full detail captures, and 12 reference renderings from preserved `main` content, plus styles and read-only helpers. It is **not** the organization's original frontend source, backend, database, or production site.

## Run

Install Python 3, then run `python server.py` (`start-windows.bat` on Windows) and open `http://localhost:8000/`.

This GitHub source edition loads public images, attachments, and fonts from the original site when online. The full offline preservation ZIP is a separate deliverable. Production forms and uploads are disabled. Uncaptured pages show their original URLs rather than invented content. See `README_FIRST.md` and `BASMA_MIRROR_VISUAL_AND_INTERACTION_QA_REPORT.md` for provenance, coverage, and limitations.

## Scope of validation

The packaged offline mirror passed static and HTTP checks for 84 HTML routes. This source edition has different asset references and is checked separately; browser visual parity and click behavior have not been verified. Public material remains attributed to BASMA. No license for third-party content is asserted.
