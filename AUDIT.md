# Feza portfolio: design intention and animation craft audit

Reviewed the published Fieldwork build (GitHub Actions run 48018577360), the supplied portfolio-animation-craft/SKILL.md, and the current EricTung-s-Design-Skills repository (design-intention and attention-to-detail). The new working copy is a separate concept preview, not a claim that Feza has adopted the art direction.

## Original design: failed creative acceptance
- Substitution: the six-node map could represent virtually any portfolio. The route reflected the site's navigation rather than actual product-design evidence.
- Hierarchy: the artificial map occupied the cover, while real work and iteration material were secondary. The map did not make Feza's design judgment legible.
- Material: the grid, surface texture and labels were mostly visual motifs rather than a working document. Extra widgets had separate interaction grammars.
- Continuity: marker motion was internally consistent but the visitor was not actually performing a task related to the design work. Correct implementation did not establish an appropriate experiential intention.
- Verdict: functional audit passed, design-intention audit failed. This is an evaluation by the assistant, not measured recruitment or audience feedback.

## Revised intention: The Working Copy
Let the visitor inspect a designer's actual decisions by handling dated drafts, comparing changes, tracing a particular changed element, and following the work into its real environment. The main object is a pair of original design proofs, with a red editorial annotation layer. The composition and language derive from Feza's literature/visual-design background and the original documented kiosk iterations; this is a proposed interpretation, not a personal philosophy attributed to Feza.

### Decisions and feedback
| Choice | Reason / function / feedback |
| --- | --- |
| Oversized working-copy masthead with red insertion | Establish the editorial revision theme; this is a static expressive mark, not a fake control. |
| Two complete actual screenshots by default | Visitors see the guide in both positions. A first prototype that only showed a clipped wipe hid both guides, so it failed this intent. |
| Red ink rectangles and connector | Derived from the image bounds and approximate documented regions, adapting to viewport and stacked mobile geometry. Selecting a note selects the correct two drafts, changes labels, and draws the connector. |
| Optional overlay | Inspect one draft against the other using the same two source image nodes. Native range supports pointer, Home, End and arrow keys. Progress text follows actual visible split. |
| Reset rule | One RAF clock drives the split, clipped images and status. Pointerdown, keydown, mode, note or version changes interrupt it. Reduced motion uses immediate state. |
| Real field photo | Grounds the draft in an observed deployment; clicking it opens the related field case. |
| Five work records | Direct reading bypasses the experiment. Expanded state and actual opened count are preserved during language switches. |
| DocDuck example | Original brand asset, explicit synthetic result states, reversible alternative district; no medical availability claims. |
| Stamp card | Small interpretation of I Quit! with real count, undo, clear and capacity feedback. |
| Language, contact, navigation | Language retains selected drafts, split, disclosures and experiments. Copy reports success or failure. Browser anchors and native links give direct feedback; no redundant motion. |

### Transition contract and justified hard cuts
- Different source drafts are separate artifacts, not one picture that should morph into another. Replacing the selected source is a deliberate immediate content change with actual label and selection updates. No invented pixel morph is used.
- Pair ↔ overlay changes reading geometry immediately while preserving source selection and split. This avoids stretching source screenshots or animating a false physical paper transformation. The optional overlay itself is continuously manipulable.
- A change in viewport redraws the annotation from measured image geometry; no invented motion is added to device rotation. Red ink can draw on a new annotation selection; reduced motion eliminates this animation.
- Source image selection and outline coordinates are approximate annotations derived from the documented layouts, not original annotation marks made by Feza and not a pixel-level difference calculation.
- The unrelated navigational map, fictive route ticket, and separate mock kiosk journey are deliberately removed from this alternative concept. Core portfolio reading, source links, bilingual content, measured outcomes and two personal-project demonstrations remain available.

## Verification and remaining limitations
- Chromium, 1440×900, 390×844, 320×700, 844×390, 1920×1080 and 768×1024: 81 grouped checks passed, comprising 13 per viewport and 3 normal-motion interruption tests. Covered horizontal reflow, actual source image loading, selected note/source pair and trace, keyboard boundaries, Chinese/English state, five case disclosures, alternative results, eight-stamp bounds and reversal, page errors, normal-motion drag, reset interruption, and rapid note change with resize.
- Visually inspected desktop, mobile and overlay screenshots. Reproduced and fixed narrow-layout overflow, hidden-guide default composition, overlay collapsing under flex layout, and opaque overlay background. Actual source images remain visible in the final overlay.
- The page was rendered from the self-contained HTML with Playwright set_content because the local browser blocked file:// and loopback navigation. Tests exercise the DOM and assets of that exact embedded file; deployment and browser URL navigation were not tested for this concept.
- No real iPhone/Safari, assistive technology or full WCAG conformance audit; not every possible overlapping event or intermediate animation frame was examined. The visual identity and hiring effectiveness have not been validated by Feza or recruiters. Resume-extracted images are lower resolution. This audit describes the original local preview. The subsequent publication was explicitly requested; the exact verified HTML and eight source images are committed, with an updated CI smoke test.
