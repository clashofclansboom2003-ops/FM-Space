# Visual Depth and Materials Reference Library

This is the project-local visual reference set for depth and material effects in 2D web UI. It is intentionally broader than any one task: Codex should read the entries that fit the component and ignore the rest.

The images in [`images/`](images/) are real files downloaded from online sources. They include actual UI demonstrations and real-world photographs, not diagrams made for this skill. Open them from the Cloud workspace; do not rely on an external image resolving during a future task. [`sources.md`](sources.md) records each image's source, creator or project, and license.

## Collection standard

Treat each specific visual technique or subtype as its own collection (for example, contact shadow, cast shadow, ambient occlusion, inset shadow, frosted glass, or water reflection). A broad guide is not a single collection. Each technique needs **at least 10 distinct, verified image files**: aim for five real-world examples and five real website/interface examples where both exist. For a technique that is inherently digital, collect 10 varied examples from actual interfaces and note why physical examples do not apply. Do not count one contact sheet as multiple images or pad the count with near-duplicates. Open every saved file and confirm the intended effect is plainly visible. Save each image locally and record its precise source and creator/project. A blocked or unhelpful search method means switch methods or sources and continue; it does not mean the collection is finished.

## Full source context

The complete bundled upstream repositories and the rules for resolving differences are documented in [`upstream/README.md`](upstream/README.md). They remain research material under this one skill, not additional skills to invoke.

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

## Current image collection

The current 14 files are a starting set only. They do **not** meet the new minimum for any technique collection. `sources.md` records their origin. Keep the library open until every technique has at least 10 distinct, visually verified image files under the collection standard above.
