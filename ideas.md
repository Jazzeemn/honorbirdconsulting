# Design Brainstorm: Trust Consulting Website

## Brief
A consulting website for organizations experiencing trust erosion, disengagement, and system failure.
Tone: sharp, grounded, human. Minimalist black and white. One clear invitation to schedule a first conversation.

---

<response>
<text>

## Idea 1 — Swiss Editorial Brutalism

**Design Movement:** Swiss International Typographic Style meets editorial brutalism

**Core Principles:**
1. Typography as architecture — the grid is built from type, not boxes
2. Radical honesty in layout — no decoration that doesn't carry meaning
3. Tension through contrast — heavy headlines against sparse white fields
4. Structural asymmetry — content anchored left, negative space used as punctuation

**Color Philosophy:**
Pure black (#0a0a0a) on white (#fafafa). A single rule: no grays except for body text at 60% black. The absence of color IS the statement — this organization doesn't dress things up.

**Layout Paradigm:**
Left-anchored editorial columns. A persistent left rail with a thin vertical rule. Headlines break the column grid intentionally. Content flows like a newspaper broadsheet — dense, purposeful, scannable.

**Signature Elements:**
- Oversized section numbers (01, 02, 03) in hairline weight
- Thin horizontal rules that bleed to the edge of the viewport
- A single bold diagonal line or slash mark as a recurring motif

**Interaction Philosophy:**
Interactions are deliberate and slow. No hover sparkle. Links underline on hover with a 2px rule. Scroll-triggered reveals that feel like turning a page, not an animation show.

**Animation:**
Fade-in on scroll (opacity 0→1, translateY 16px→0, 400ms ease-out). No bounce, no spring. The CTA button has a fill animation on hover — black floods in from left.

**Typography System:**
- Display: DM Serif Display (italic for contrast moments)
- Body: DM Sans (regular 400, no bold in body)
- Hierarchy: 72px / 48px / 24px / 16px / 13px
- Letter spacing: tight on display (-0.02em), normal on body

</text>
<probability>0.08</probability>
</response>

---

<response>
<text>

## Idea 2 — Sparse Modernist Manifesto

**Design Movement:** Late-modernist manifesto design — think Massimo Vignelli meets a printed pamphlet

**Core Principles:**
1. Every word earns its place — ruthless editing visible in the layout itself
2. Silence as signal — vast empty space communicates confidence
3. The page as argument — sections build a logical case, not a sales pitch
4. No metaphors in design — what you see is what it is

**Color Philosophy:**
Off-white (#f5f4f0) background with near-black (#111111) text. The warmth in the off-white prevents clinical coldness while maintaining severity. No accent colors — not even a red or a gray.

**Layout Paradigm:**
Single-column, center-weighted but not centered. Wide margins (30% on desktop). Content feels like a printed document. Sections separated by generous vertical space, not dividers.

**Signature Elements:**
- Quotation-style pull quotes in large italic serif, indented and set apart
- Section headers in all-caps small text, widely letter-spaced
- A single horizontal rule, 1px, used sparingly (2–3 times max)

**Interaction Philosophy:**
The page does not perform. The CTA is the only interactive element that draws attention. Everything else is reading. Scroll is the primary interaction.

**Animation:**
Minimal. Text fades in at 600ms as sections enter viewport. The CTA has a subtle border-draw animation. Nothing else moves.

**Typography System:**
- Display: Playfair Display (weight 700, used only for H1 and pull quotes)
- Body: Source Serif 4 (regular, 18px, generous line-height 1.8)
- Labels: Space Mono (uppercase, 11px, 0.15em letter-spacing)
- No sans-serif in the body — the entire reading experience is serif

</text>
<probability>0.07</probability>
</response>

---

<response>
<text>

## Idea 3 — Diagnostic Report Aesthetic

**Design Movement:** Functional document design — clinical audit report meets editorial long-form

**Core Principles:**
1. The site IS the diagnosis — structure mirrors the consulting methodology
2. Precision over persuasion — language and layout both refuse to oversell
3. Contrast as hierarchy — weight and scale do all the work, no color needed
4. The reader is intelligent — no hand-holding, no icons, no bullet-point summaries

**Color Philosophy:**
Pure white (#ffffff) with black (#0d0d0d). A single mid-tone: #888888 used only for secondary labels and footnotes. The palette says: we deal in facts.

**Layout Paradigm:**
Two-zone layout: a narrow left column (20%) for labels/anchors, a wide right column (80%) for content. Like a legal document or a medical report. On mobile, collapses to single column. The asymmetry creates authority.

**Signature Elements:**
- Left-column diagnostic labels in monospace, uppercase ("PROBLEM", "CAUSE", "APPROACH")
- Thin vertical separator line between the two columns
- The CTA section inverts: black background, white text — the only inversion on the page

**Interaction Philosophy:**
Sticky left-column navigation on desktop that tracks scroll position. Clicking a label scrolls to that section. The CTA is the only button on the page — it cannot be missed.

**Animation:**
Left-column labels slide in from left (translateX -20px → 0, 500ms). Right-column content fades up. The inverted CTA section has a slow fade-in when it enters viewport. Hover on CTA: white text on black inverts to black text on white.

**Typography System:**
- Display: Bebas Neue (uppercase only, for section numbers and hero)
- Body: IBM Plex Serif (regular, 17px, line-height 1.75)
- Labels: IBM Plex Mono (uppercase, 11px, 0.12em tracking)
- The mono/serif pairing creates the document-meets-editorial tension

</text>
<probability>0.09</probability>
</response>

---

## Selected Approach

**Idea 3 — Diagnostic Report Aesthetic** is the chosen direction.

This approach most directly embodies the consulting philosophy: the site itself performs a diagnosis. The two-column document layout creates authority without arrogance. The single inverted CTA section is unmissable without being loud. The mono/serif typography pairing signals precision and humanity simultaneously.
