# Touchline Index brand guidelines

**Version:** 1.0 · **Status:** Proposed brand sheet · **Audience:** Football Manager players comparing players and roles

This guide sets a fresh direction for Touchline Index: a precise, football-led scouting tool that makes player comparisons easier to read. The brand sheet is guidance for future work. It does not change the current website.

## Quick reference

| Element | Direction |
| --- | --- |
| Brand idea | A clear scouting desk for comparing players and roles |
| Voice | Clear, factual, concise |
| Primary type | Barlow Condensed for headings; Barlow for interface text |
| Data type | JetBrains Mono for aligned values and technical identifiers |
| Main accent | Pitch Lime `#C7F36A` |
| Main background | Night Ink `#0B1512` |
| Logo concept | Touchline corner plus three index marks |
| Layout priority | iPad portrait and landscape first; then desktop and phone |

## Brand principles

### Read the player, then the numbers

Give names, roles, and conclusions a clear hierarchy. Keep supporting statistics easy to compare without making the screen feel like a spreadsheet dump.

### Football is the subject

Use pitch geometry, role language, and selective football photography to make the category unmistakable. Avoid club crests, league marks, or imagery that implies an official partnership.

### Be exact and calm

State what a value means, where it came from, and whether it is illustrative. Use emphasis for useful distinctions, not decoration.

## Logo and mark

The proposed mark joins two ideas: a **touchline corner** frames the field, and **three short index ticks** suggest comparison and scanning. Pair it with the Touchline Index wordmark for the primary lockup.

- Use the horizontal mark and wordmark in headers and document covers.
- Use the mark alone only when the full name is nearby or the space is too small for a readable wordmark.
- Use lime on Night Ink or Forest Surface. Use Night Ink on Lime. Use a single color for monochrome contexts.
- Leave clear space at least equal to the mark’s line thickness around the full lockup.
- Keep the full wordmark at least 150 CSS px wide. Keep the mark at least 24 CSS px tall.
- Do not stretch, rotate, outline, add a glow, put it over a busy photograph, or redraw it as a football crest.

## Color system

Use the dark field palette as the default visual world. Lime identifies the primary action and selected state. Amber calls out a meaningful scouting distinction. Mint and coral communicate positive and negative data only when the label or sign also makes the meaning clear.

| Token | Hex | Use |
| --- | --- | --- |
| Night Ink | `#0B1512` | Main page background; deepest text on lime |
| Forest Surface | `#12231C` | Primary panels, table areas, navigation |
| Raised Forest | `#1A3025` | Selected rows, raised panels, subtle control fills |
| Touchline | `#2D4437` | Dividers and quiet outlines |
| Chalk | `#F5F7EE` | Main text on dark surfaces |
| Soft Chalk | `#B5C2B7` | Secondary text, metadata, table headings |
| Pitch Lime | `#C7F36A` | Primary action, selected state, key focus indicator |
| Scout Amber | `#F5B65B` | Potential, caution, or a deliberate highlight |
| Progress Mint | `#77D9B6` | Positive change or favorable comparison |
| Alert Coral | `#FF8177` | Negative change or error state |

### Color use and contrast

- Use Lime for one clear primary action at a time. Do not fill every card or chart with the accent.
- Use Amber for one secondary emphasis. Do not use it as a general warning unless the text explains the warning.
- Keep body text Chalk or Soft Chalk. Contrast is at least 4.5:1 for normal text and 3:1 for large text and essential UI boundaries.
- Reference pairs in this palette: Chalk on Night Ink **17.18:1**; Soft Chalk on Forest Surface **8.86:1**; Night Ink on Pitch Lime **14.56:1**; Scout Amber on Night Ink **10.37:1**; Progress Mint on Forest Surface **9.65:1**; Alert Coral on Night Ink **7.66:1**.
- Pair positive and negative colors with a sign, icon, word, or position. Never rely on color alone.
- Keep charts to a small number of series. Label the series directly and preserve the same color meaning across views.

## Typography

| Role | Typeface | Weight | Guidance |
| --- | --- | --- | --- |
| Display and section headings | Barlow Condensed | 600–700 | Athletic, compact, sentence case; avoid extended all-caps copy |
| Interface and paragraphs | Barlow | 400–600 | Plain, highly readable text for controls, labels, and explanations |
| Scores and aligned values | JetBrains Mono | 400–600 | Use tabular figures for ratings, ages, dates, and comparison columns |

```css
:root {
  --font-display: "Barlow Condensed", "Rajdhani", sans-serif;
  --font-body: "Barlow", "Jakarta", sans-serif;
  --font-data: "JetBrains Mono", "JetBrains", monospace;
}
```

| Text role | iPad and desktop | Phone | Line height |
| --- | ---: | ---: | ---: |
| Main title | 48–64 px | 38–46 px | 0.98–1.08 |
| Section title | 26–34 px | 24–28 px | 1.1 |
| Body | 16–18 px | 16 px | 1.45–1.6 |
| Data and control label | 14–16 px | 14–16 px | 1.35–1.5 |
| Metadata | 12–14 px | 12–14 px | 1.4 |

Use sentence case for headings and control labels. Use tabular numerals in comparisons. Keep long explanation text to a comfortable reading measure and avoid condensed fonts for body copy.

## Buttons and controls

Use straightforward controls with centered labels. The button’s visual hierarchy should come from fill, border, and label—not glass blur or a decorative halo.

| Variant | Appearance | Use |
| --- | --- | --- |
| Primary | Pitch Lime fill, Night Ink label, 10 px radius | The main action in a region |
| Secondary | Forest Surface fill, Touchline border, Chalk label | Supporting actions |
| Quiet | Transparent fill, clear hover and focus treatment | Low-priority actions and navigation |
| Filter | Compact pill; selected state uses Raised Forest and Lime text or marker | Preset filters and multi-select choices |

- Keep the label centered horizontally and vertically. Do not let a wrapper or icon shift it off center.
- Give every touch control at least a 44 × 44 CSS px hit area, including compact visual filters.
- Use a visible 3 px Lime focus ring with 3 px offset. Keep it distinct from hover and selected states.
- Make disabled controls visibly unavailable while retaining readable contrast and their label.
- Respect reduced-motion preferences; state changes should not depend on animation.

## Data displays

- Align numeric columns by decimal point or right edge; use tabular numerals.
- Keep player identity and role easy to scan before secondary metrics.
- Show units, scale, and direction for every score. Explain unfamiliar abbreviations near first use.
- Use Lime for selection and the primary comparison anchor, Mint for favorable movement, Amber for potential or caution, and Coral for unfavorable movement or errors.
- Add text, symbols, or explicit plus/minus values to color-coded comparisons.
- Distinguish missing data from zero. Do not invent values to fill an empty field.
- Mark mock, fictional, or illustrative values as such. Display data source and snapshot date when factual data is used.
- Keep charts legible at iPad portrait width. If a chart needs too much space, show its key values as an accessible list or table too.

## Layout, shape, and spacing

- Design first for iPad portrait and landscape. Keep the primary task and current comparison visible without requiring a hover interaction.
- Use a 4 px spacing base: **4, 8, 12, 16, 24, 32, 48, 64 px**. Group related controls closely and give sections more separation.
- Use a content width around 1,200 px on wide screens. On iPad, use the available width with 20–28 px outer padding and flexible columns.
- Let dense tables scroll within their own region when required; do not make the whole page overflow horizontally.
- Use 8–12 px radii for controls and panels. Reserve full pills for compact filter chips.
- Separate surfaces with a clear fill or a full border. Avoid stacking a faint border beneath a broad shadow.
- Keep pitch markings crisp and low-contrast. Use them as a framing detail, not a repeated grid behind reading content.

## Photography and graphic language

- Choose real football moments with clear subject, honest lighting, and useful crop space. Favor training, touchline, scouting, and match context over generic stadium spectacle.
- Use a dark, restrained grade so text and player data remain readable. Keep important subjects away from the text’s contrast area.
- Use tactical pitch diagrams as simple, labeled vector drawings with consistent line weight.
- Avoid club-specific colors or crests unless the context is explicitly about a named club and the asset is approved.
- Do not use football emoji, clip art, fake badges, or decorative charts as substitutes for real information.

## Voice and writing

Write clearly, factually, and concisely. Name what a measure shows and avoid claims the data cannot support.

| Context | Voice |
| --- | --- |
| Labels | Short nouns or direct action verbs |
| Insights | State the observation, then the evidence |
| Empty states | Say what is missing and how to continue |
| Errors | Say what failed and the next useful action |
| Data caveats | Be explicit about source, date, and limits |

Prefer “Compare players by role” to vague promotional language. Avoid “best,” “guaranteed,” and “future star” unless the data and context define those claims.

## Accessibility and responsive checks

- Check text, controls, focus rings, selected states, and chart labels against WCAG AA contrast.
- Keep all actions available by keyboard, with a visible focus indicator and logical focus order.
- Use semantic headings, labels, table headers, and accessible names for icon-only controls.
- Meet a 44 × 44 CSS px minimum touch target. Do not make hover the only way to reveal useful content.
- Test iPad portrait and landscape first, then desktop and a narrow phone layout. Confirm no clipped labels, hidden actions, or page-level horizontal scrolling.
- Honor reduced motion and allow text zoom without loss of content or function.

## Do and don’t

**Do** make the player and role the first read, keep comparisons aligned, use football-specific imagery with restraint, and label data clearly.

**Don’t** overdecorate dashboards, use color as the only explanation, compress body copy, invent stats, or make the brand look like an official club or league identity.
