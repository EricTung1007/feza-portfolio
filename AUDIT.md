# Design audit — Living Product Archive

## Intention
Recruiters should see the designer's real responsibilities and documented outcomes immediately; design leads can explore the interaction principles and evidence without losing context. The central exhibit is one illustrative venue guide, with one DOM node, one selected destination and three form factors. The archive is a new concept, not Feza's existing portfolio.

## Design decisions
- Editorial paper/ink palette and section numbering: derived from the provided résumé's visual identity; real product claims remain separate from examples.
- Persistent guide: drawn from the documented exhibit/map linkage and kiosk-to-mobile hand-off. Switching formats changes geometry, not the selected route.
- Reading depths: overview, experience and behind the design, with explicit missing source evidence; no fictional research or measured results.
- Native disclosure for outcomes: the reported numbers remain directly visible and their provenance is available on demand.
- Personal product demonstrations: DocDuck illustrates result states without real medical data; I Quit! illustrates stamp interactions with bounded, reversible state.
- No tracking; no fabricated progress, live AI, actual doctor data, confidential screens, phone number or raw résumé publication. Contact email and original portfolio link are from the supplied résumé.

## Feedback and state audit
| Interaction | Feedback / invariant |
| --- | --- |
| Section navigation / return | Native anchor scrolling and focus indication |
| Device switch | Pressed state and geometry transition; one persistent node, same selection/route |
| Destination | Selected button and marker, route and live text update together |
| Inspect toggle | Expanded state, visible annotation, no reset |
| Case open / close / back | Case heading focus, expanded state, hash, return to originating link |
| Reading depth | Pressed state, changed content, per-case depth retained |
| Language | Document language and text update, current device, selection, inspect, case depth, stamps and filter retained |
| Outcome disclosure | Native expanded state and source context |
| DocDuck | Selected state and explanatory live status |
| Stamp / undo / clear / invalid action | Ink mark or removal; count and specific status for empty/full conditions |
| Contact links / print | Native browser behavior; copy reports success or explicit fallback |
| Reduced motion | Disable transitions and animation; final state and textual feedback remain |

No additional ornamental feedback is applied to native link, select or disclosure actions because their direct navigation, selection or expansion is already perceptible. The SVGs are explanatory illustrations, not interactive controls.

## Verification
- Source-level audit: JavaScript syntax compilation, static ID uniqueness, direct DOM ID reference coverage and translation-key coverage passed before and after revision.
- Corrected during review: per-case reading depth memory, translated section labels, mobile anchor offset, repeated case diagrams with isolated SVG marker IDs, and a no-JavaScript route to the original portfolio.
- Browser regression suite in tests/browser_audit.py covers viewport widths 320, 390, 844 and 1440; six directed device transitions, retained DOM identity and destination, bilingual state continuity, five case paths, hash return, stamp boundaries, result states and reduced motion. It also exercises an interrupted transition with resizing.
- Browser execution results must be read from Actions. The authoring connector has no rendering/browser-control capability; visual intermediate-frame quality, real iOS Safari, assistive technology and full WCAG conformance are not verified.
- Source materials are the two résumé PDFs supplied in conversation. Production assets, research records, detailed original case studies and measurement denominators are not available here. The resulting archive is a working first edition, not a fully substantiated replacement of the existing portfolio.
