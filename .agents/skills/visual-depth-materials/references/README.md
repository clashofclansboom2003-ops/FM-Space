# Visual Depth and Materials Reference Library

This is the project-local visual reference set for depth and material effects in 2D web UI. It is intentionally broader than any one task: Codex should read the entries that fit the component and ignore the rest.

The images in [`images/`](images/) are real files downloaded from online sources. They include actual UI demonstrations and real-world photographs, not diagrams made for this skill. Open them from the Cloud workspace; do not rely on an external image resolving during a future task. [`sources.md`](sources.md) records each image's source, creator or project, and license.

## Choose a guide

| If the question is… | Read |
| --- | --- |
| How do I make cards and controls feel like separate stacked surfaces? | [Layering and elevation](layering-and-elevation.md) — actual interface captures |
| What kind of shadow shows contact, height, softness or inset depth? | [Shadows](shadows.md) — a real shadow editor and physical cast shadow |
| How should highlights, gradients and shading follow a believable light source? | [Lighting and material cues](lighting-and-materials.md) — one UI under three light directions |
| How do transparency, glass, reflections and refraction differ? | [Glass and reflections](glass-reflections.md) — real UI material studies and architecture photography |
| How do I judge a finished implementation against the reference? | [Verification](verification.md) |
| Which public projects and specifications informed this guide? | [Sources and licenses](sources.md) |

## Use the guides

1. Identify the material and the depth problem in the actual UI.
2. Open the relevant local source images and guide.
3. Use the real-world explanation to pick cues that make sense together.
4. Adapt the CSS example to current project tokens and components; the examples are teaching patterns, not ready-made design decisions.
5. Compare the rendered result with the correct source of truth and the verification guide.

## Scope

The library covers layer order and overlap, elevation, contact/cast/ambient/inset shadows, light direction, diffuse and specular cues, matte/glossy/metallic/translucent materials, glass-like UI, blur and reflection/refraction approximations. It does not try to teach full 3D rendering or WebGL unless a specific FM-Space task needs those topics.

## Image collection

- `layered-shade-editor.png` — real shadow editor with layered controls, live surface preview, light direction, and CSS output.
- `open-glass-liquid-light.png` and `open-glass-components-1.png` — actual interface and component catalog examples.
- `open-glass-components-2.png` — actual card, stats, alert, and banner examples.
- `open-glass-light-direction.png` — the same rendered card with three different light directions.
- `open-glass-looks.png` — five distinct glass treatments shown side by side.
- `open-glass-materials.png` — frost, thickness, and spectral edge studies.
- `glass-facade-reflection.jpg` and `water-reflection-hotel.jpg` — reflections from real glass and water; `cast-shadow-sculpture.jpg` shows a real physical cast shadow.
