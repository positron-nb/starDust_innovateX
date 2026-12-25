# Design reference audit and internal judge review

## 1. Reference audit (what we looked at, what we took)

| Source | Effective because | Adapted for StarDust |
|---|---|---|
| SIH idea-submission template structure (public Google Slides "htmlpresent" decks, 2025/2026) and `github.com/varuntejreddy03/sih2025` (a PPT generator; no licence checked, **no code reused**) | Fixed order: problem → approach → feasibility → impact; one theme per slide | Kept a strict one-message-per-slide order mapped to the InnovateX required content |
| AMETEK differential-screen application note | Explains a system with one simple up/down diagram and one rule (difference → alarm) | Slide 4 side-view plus a block diagram; equations shown once, large |
| Aquasition trash-screen monitoring page | Compares three monitoring options plainly | Slide 3 comparison matrix with honest "already used?" column |
| The team's earlier SIH-style decks (from the project brief) | Light canvas, navy headings, teal/orange accents, editable diagrams | Retained palette; removed coloured title bands and dense text; moved detail to notes |
| General evidence-led science slide practice (assertion-evidence: sentence headline + visual evidence) | Judge gets the point from the headline in ~5 s | Every title is a full claim ("Every sensor we use already exists. What is untested is the decision") |

Limitation: we did not find a free, verified copy of a past winning SIH or InnovateX deck; paid "winner vaults" were not used. No slide, text or figure was copied from any source.

Design decisions: 13.33 × 7.5 in canvas; Calibri + Cambria (equations), both safe on any PowerPoint; teal = water and measurement, orange = load, risk and decision, purple = validity, green = human action, used consistently across slides 1, 4, 5 and 6; no animations; all diagrams are native, editable shapes; the concept illustration is labelled.

## 2. Internal review rubric (our own; InnovateX publishes no weights)

Each criterion from brief pp.7-8 scored 1-5 on the first render, then after fixes.

| Criterion | v1 | Final | Main reason |
|---|---|---|---|
| Creativity and novelty | 3 | 3.5 | Honest contribution framing beats over-claiming, but novelty is inherently modest |
| Functionality and usability | 2.5 | 3 | No prototype yet (expected in Round 1); clear human workflow |
| Cost and market value | 3 | 3.5 | Arithmetic is transparent; field cost and buyer still unverified |
| Technical feasibility | 3.5 | 4 | Datum maths, level shifting, validity and fault logic, gates |
| Regional scalability | 3 | 3 | Staged and per-site; no multi-city evidence |
| Environmental and socioeconomic impact | 2.5 | 3 | Correctly prospective; lacks quantified benefit (by design) |
| Design and ergonomics | 3 | 4 | Custom diagrams, consistent colour code, readable sizes |
| Problem-centric bonus | 3 | 4 | Real BMC boom history and 2026 O&M contract give local grounding |

## 3. Issues found and fixed during visual QA
- Text set on shapes did not render (flowchart nodes, tags, step circles, workflow boxes) → rebuilt as text-on-shape.
- Mooring line in v1 ran downstream from the boom (it would go slack under flow) → redrawn to an upstream anchor.
- Labels overlapped posts and lines on the slide 1 and 4 illustrations → repositioned.
- Slide 2 title wrapped into the stat cards → shortened; all titles 28 pt.
- Slide 3 table rows overflowed into the legend and contribution box → column widths rebalanced, cell text shortened.
- Roadmap chevron labels clipped → re-centred.
- Wording: "condition between visits is not recorded" (unverified) → "we found no public record of..."; "applies to any boom in any city" → "fits existing booms ... with per-site calibration".

## 4. Remaining weaknesses (not fixable by editing slides)
1. No measured evidence that Δh across a floating boom is resolvable (Gate A).
2. No buyer or operator validation; the value case is a hypothesis.
3. The 8-site list and ₹45.2 cr figure come from secondary summaries; open the primary HT/Citizen Matters articles before quoting them aloud.
