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


## Second audit — 2026-12-08

Observed defects: the 320px and 390px landscape study stacked the map above the controls, clipping the destinations inside a nested scroll region; portrait and mobile studies also had avoidable internal overflow. The route label implied actual geolocation even though the map is illustrative. Navigation had no current-section feedback and the first implementation of that feedback did not highlight Contact at the bottom of a tall viewport.

Corrections: landscape always uses adjacent map and destination panels, with bounded narrow-screen proportions; taller compact-device stage exposes all controls; the route label explicitly identifies the demo starting point; navigation reports the active section including the footer. No additional animations were necessary for these actions.

Verification evidence:
- Previous Actions runs 48010596192 and 48011416401: browser tests passed; Pages provisioning failed.
- Inspected actual screenshots downloaded from Actions and rendered the exact deployment HTML in local Chromium. Reproduced internal clipping at 320/390px.
- Revised local file git blob SHA 862a407fd52a846a0b68ff309196a4f520458c44 matches the final website commit's blob. 28 targeted assertions passed: 24 combinations of four viewports, two languages and three device forms, and four bottom-of-page navigation checks. Both horizontal and vertical internal overflow were checked. Revised 390px landscape screenshot visually inspected; all destinations and map visible together.
- CI now asserts internal device overflow, landscape orientation and footer navigation feedback, and records screenshots from the top of the page and the landscape exhibit. Normal-motion intermediate-frame quality and real Safari/assistive-technology coverage remain unverified.
- The public repository API returned has_pages=false. The default Actions token cannot create a Pages site; repository Pages settings must be enabled by an authorized admin. Workflow now provides an explicit provisioning error and, following deployment, checks the actual public page body. A passing browser audit is not a successful deployment.


## Third design pass: FIELDWORK
The previous work passed functional tests but failed the substitution test: it was a generic portfolio with an isolated device widget and repetitive schematic cards. The new direction is a field notebook for design in real public contexts. A traveller is a persistent entity, a route ticket records actual format hand-offs, field files open where their index entry lives, and an opened-file index reports actual exploration. Real field images and DocDuck character art come only from assets referenced by the original portfolio's public-facing case markup. Original case links give access to evidence without reproducing gated or confidential content. No claims about hiring outcomes or user reactions.
- Route selection re-plans from the traveller's current position; device switch, language, pause and inspect preserve location and route. Reduced-motion activation moves directly to the destination with a text outcome. Explicit restart is the only automatic return to the starting point.
- The file panel opens adjacent to its source file; repeated selection toggles it, case-specific reading depth and opened-file marks survive navigation and language switches.
- DocDuck offers a synthetic alternative district without silently altering the original query; no clinical information is presented.
- Visual hierarchy is a field-photo contact sheet, schematic workbench, ticket, and numbered file index. Decorative graphics do not block content or masquerade as controls.
- Source checks: inline JS syntax, unique static IDs, referenced IDs and translation keys passed. Browser and deployment results are recorded in Actions; do not treat this note as runtime verification.


## Fourth design pass — FIELDWORK as navigation, not a widget
The third pass still resembled a familiar split hero and generic list. This is a structural change: a full-width cartographic exhibition is the entry, with six actual destinations, a live route and a preview that leads to the corresponding field file. The visitor can bypass the map. The L'AiR hand-off study is in its own field study rather than competing with the work index. The visual language uses a paper cover, dark ink map, high-contrast station signals, real public case photographs and original interface iteration film.
- Persistent map marker follows the connected route, re-planning from its live location when interrupted. Selection updates content immediately, so animation never gates reading. Reduced motion jumps to the same destination. Completed station position, route, visited status, and selected destination are distinct signals.
- Opening a file from the map returns to the map on close with focus and selected station retained; opening from the index returns to its source row. The original case remains linked.
- Three authentic kiosk layout frames (ver1 2025-07-15 and ver4 alternatives 2025-07-31) are taken from the publicly referenced original case. The film track is a persistent strip with bounded previous/next controls, direct frame selection, and captions in both languages. It makes the actual design changes visible rather than inventing them.
- Inspected actual CI desktop and mobile screenshots of the initial map version (run 48017859645). Found desktop preview below fold and a static "you are here" hub that contradicted marker state. Reduced map height, refined type spacing, changed hub to ENTRY, and added an actual-position marker on the destination. Captured clean first-visit screenshots in the suite rather than only end-of-test screenshots.
- Previous map build passed browser checks (run 48017859645); the updated version adds film navigation, map-origin focus restoration, source image loading, and language-state regressions. Current run result and actual deployment are tracked by Actions. Full visual intermediate-frame, Safari device, and user validation remain unverified.
