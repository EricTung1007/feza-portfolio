# Feza Cheng / The Space Between (間)

A bilingual portfolio of documented design decisions. The opening spread places two distinct, labeled source contexts on either side of a movable seam. Open the seam by clicking, dragging or keyboard activation to reveal Feza's documented decision. On mobile the seam opens vertically. Case headers share each decision's open state; evidence links select the corresponding real case context or original-draft annotation. The work directory offers immediate direct case access, and named preview buttons do not navigate.

Original work records, images, comparison, metrics with limitations, workflows, research, DocDuck and I Quit! are retained. Relationship schematics are illustrative, not reconstructed production behavior. This is a proposed editorial identity, not a statement attributed to Feza.

Run `python3 -m http.server 8000` and open the local site. No external runtime dependencies or analytics.

## Verification

Install Playwright, then run `python -m playwright install chromium` and `python tests/browser_audit.py`. Pull requests run the browser audit; main publishes after the custom audit. Optional `FEZA_OFFLINE=1` tests an in-memory copy using installed system Chromium (not HTTP or deployment verification). AUDIT.md preserves the design history and verification limits.
