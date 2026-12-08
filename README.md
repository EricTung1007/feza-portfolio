# Feza Cheng / The Space Between (間)

A bilingual portfolio of documented design decisions. One evidence gate moves between the index and case pages. Distinct, labeled source contexts surround the designer's decision. Close or pull the red seam, select original-draft hotspots, or inspect contextual nodes and reported metrics. The first case opens immediately; other cases retain their own selected state. On phones both evidence panes remain beside one another while the decision opens below. The work directory separates preview and direct navigation.

Original work records, images, comparison, metrics with limitations, workflows, research, DocDuck and I Quit! are retained. Relationship schematics are illustrative, not reconstructed production behavior. This is a proposed editorial identity, not a statement attributed to Feza.

Run `python3 -m http.server 8000` and open the local site. No external runtime dependencies or analytics.

## Verification

Install Playwright, then run `python -m playwright install chromium` and `python tests/browser_audit.py`. Pull requests run the browser audit; main publishes after the custom audit. Optional `FEZA_OFFLINE=1` tests an in-memory copy using installed system Chromium (not HTTP or deployment verification). AUDIT.md preserves design history and verification limits.
