# Between Worlds — design intention and verification

## Intention
A visitor meets a large, manipulable spatial installation before reading case studies. The two faces of the hinge show actual interface and deployment images from the same L'AiR project: design passes from a screen into a public space. This is a proposed creative interpretation of Feza's documented physical and digital product practice, not a quotation from Feza.

- First impression: oversized name, deep indigo negative space, signal-yellow hinge and real images. The initial composition is complete without an entrance animation or interaction.
- The hinge is a single shared fold state. Both faces attach at their common inner edge, rotate with opposite signs from the same angle, and retain angle during language and viewport changes. The range is an accessible alternative to horizontal dragging. No decorative controller overrides direct input.
- Case chapters have individual compositions: field evidence, commerce metrics, system schematic, physical exhibition evidence and research steps. A common typographic and signal language links them, but no identical card template is imposed.
- Research and system buttons expose documented workflow elements; their order remains schematic, not a production claim. No synthetic metrics, research findings or reconstructed production screenshots.
- The old draft comparator remains a directly accessible decision lab. Original documents are separate artifacts, so source replacement and comparison geometry changes remain intentional hard cuts. Marks are aligned to the actual contained image rectangle, not letterboxing.
- Existing work details now also display the previously omitted evidence-context paragraphs.
- Navigation is direct and available immediately. All original cases, bilingual copy, links, the search and stamp experiments, and contact remain.

## Feedback / continuity
| Input | Response / invariant |
| --- | --- |
| Fold range, arrows, Home/End | Both faces and numerical angle update in the same frame; range stays focused. |
| Horizontal stage drag, reversal, release | Continuous angle from the live starting pose; release/cancel retains current angle; no decorative movement. Vertical gesture remains a scroll. |
| Resize / language | Same fold angle; geometry reflows; selected flow nodes and case states persist. |
| Compare note / source / overlay / reset | Existing selected states, measured annotations, output, and interruptible split reset retained. |
| Workflow node | Selected node and documented context change together; no fabricated activity. |
| Case disclosure | Immediate expansion and aria-expanded; cumulative explored count; deliberate hard cut to keep reading direct. |
| Links / contact / experiments | Native navigation and explicit state or result, including failure and empty actions. |
| Reduced motion | Direct fold still responds to user input; optional transitions removed. |

## Verification
Existing Chromium tests expanded for hero, keyboard boundaries, drag reversal, release, resizing and language continuity, and schematic node selection. PR workflow runs browser audits without deploying. Screenshots are captured for the six existing viewports. Local visual/browser verification is unavailable in the connector-only implementation environment; do not claim results before CI completes. Actual Safari, mobile touch hardware, and subjective visual impact remain unverified. No new asset license, external font or runtime dependency introduced.