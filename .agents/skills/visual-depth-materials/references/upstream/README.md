# Full upstream source bundles

These complete source snapshots are bundled so the working skill has the original context, demos, and support files available locally. They are research references under one FM-Space skill, not extra project-local skills to invoke. Open only the parts relevant to the current effect; do not load every template at once.

## Precedence when guidance differs

Use this order:

1. Lewis's current request, saved preferences, and the approved FM-Space design.
2. FM-Space `AGENTS.md` and the adapted `visual-depth-materials/SKILL.md`.
3. The relevant local effect guide and visually verified reference images.
4. These upstream bundles, only where their guidance fits the requested effect and current web stack.

| Topic | Upstream material | FM-Space resolution |
| --- | --- | --- |
| Scope and trigger | `design-effects-skill` covers motion, typography, branding, page recipes, and many effects. | The FM-Space skill stays limited to depth/material effects in an existing UI. Ignore broad page, branding, typography, and unrelated motion recipes. |
| Effect-level scope | `design.how` modules each build one focused visual. | Work on one requested effect per task and state its visible done condition. |
| Palette and layout | Upstream demos use their own colors, fonts, and page compositions. | Keep the current approved FM-Space palette, Glass Button treatment, layout, copy, and behavior unless Lewis approves a broader change. Upstream defaults are examples, not FM-Space tokens. |
| Number of effects | `design-effects-skill` advises one hero effect per page. | Treat that as restraint for prominent effects. It does not prohibit the layers needed to create one requested material or effect. |
| Rendering method | Sources include CSS, Canvas, WebGL, shaders, and React Three Fiber. | Prefer the current CSS/DOM approach. Use heavier rendering only when the requested effect needs it and the target devices can support it; do not install source dependencies without approval. |
| Device and input | Some examples rely on a pointer, hover, GPU, or desktop rendering. | FM-Space is iPad-first. Verify touch and responsive behavior; provide reduced-motion and non-hover behavior where relevant. |
| Tunable values | Effect modules include example colors, timings, and parameters. | Preserve the mechanism that makes the effect read correctly, then tune values to the approved UI and source reference. Do not import example colors or defaults blindly. |
| Performance and accessibility | Sources include reduced-motion, GPU, and runtime checks. | Apply relevant checks to the implementation. Keep FM-Space accessibility requirements, and report checks actually run. A source script does not replace visual verification. |
| Images and demos | Bundled examples and assets show particular effects; some source assets are placeholders. | They are context, not automatically part of the ten-image technique collections. Count an image only after opening it, confirming the target effect, and recording its source. Do not count placeholders, title cards, or one contact sheet as multiple images. |

## Included sources

- `design-effects-skill/` is a complete snapshot of [bilioveloso/design-effects-skill](https://github.com/bilioveloso/design-effects-skill/tree/e7cef0a11492da319e89d5d45dd30085ae545900), revision `e7cef0a11492da319e89d5d45dd30085ae545900`. Its repo has no `LICENSE` file. The copied source is kept intact with its README, skill, examples, plugin metadata, and assets. `assets/banner.png` is a 100-byte base64 text file that decodes to an incomplete PNG; it is preserved as found and is not a usable visual reference.
- `design-how/vault/` contains the complete relevant effect modules from [arla6ka/design.how](https://github.com/arla6ka/design.how/tree/1ce5304466db2ba47a7a7524603e86df77c702bd), revision `1ce5304466db2ba47a7a7524603e86df77c702bd`: `ai-lights`, `blur-glow`, `color-depth`, `emboss`, `glass-type`, `holo`, `liquid-metal`, `liquid-ui`, and `slide-stack`. Each included module keeps its README, full skill instructions, templates, reference, scripts, and assets. The upstream MIT `LICENSE` is preserved. `emboss`'s bundled media are explicitly placeholders; its live example uses separate real images.
- `previews/` contains locally saved screenshots of the two design-effects-skill demos and three design.how live examples. These screenshots were opened and visually checked. They preserve the rendered context for iPad/cloud use and are not counted toward the ten-image collections until individually catalogued for an exact technique.

## How to adapt

Use upstream instructions as complete evidence, not a command to copy an entire page or package into FM-Space. First identify the useful visual mechanism and its fixed versus adjustable parts, then compare it with the local source-of-truth image and current component. If two upstream examples disagree, do not combine them by default: choose the one that matches the requested material and visible reference, record why, and keep the alternative available for future tasks.
