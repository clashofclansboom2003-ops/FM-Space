# Visual Depth and Materials Reference Library

This is the project-local visual reference set for depth and material effects in 2D web UI. It is intentionally broader than any one task: Codex should read the entries that fit the component and ignore the rest.

The diagrams in `assets/` were drawn for this library. They are original SVG files, stored in the repository so Codex can inspect them from the Cloud workspace while Lewis uses an iPad. Third-party screenshots and code are linked as study references rather than copied into FM-Space.

## Choose a guide

| If the question is… | Read |
| --- | --- |
| How do I make cards and controls feel like separate stacked surfaces? | [Layering and elevation](layering-and-elevation.md) |
| What kind of shadow shows contact, height, softness or inset depth? | [Shadows](shadows.md) |
| How should highlights, gradients and shading follow a believable light source? | [Lighting and material cues](lighting-and-materials.md) |
| How do transparency, glass, reflections and refraction differ? | [Glass and reflections](glass-reflections.md) |
| How do I judge a finished implementation against the reference? | [Verification](verification.md) |
| Which public projects and specifications informed this guide? | [Sources and licenses](sources.md) |

## Use the guides

1. Identify the material and the depth problem in the actual UI.
2. Open the relevant local diagram and guide.
3. Use the real-world explanation to pick cues that make sense together.
4. Adapt the CSS example to current project tokens and components; the examples are teaching patterns, not ready-made design decisions.
5. Compare the rendered result with the correct source of truth and the verification guide.

## Scope

The library covers layer order and overlap, elevation, contact/cast/ambient/inset shadows, light direction, diffuse and specular cues, matte/glossy/metallic/translucent materials, glass-like UI, blur and reflection/refraction approximations. It does not try to teach full 3D rendering or WebGL unless a specific FM-Space task needs those topics.
