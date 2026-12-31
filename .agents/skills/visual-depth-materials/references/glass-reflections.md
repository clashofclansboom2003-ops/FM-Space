# Glass, reflection, and refraction

![Original diagram separating reflection, transmission, blur, and refraction cues on a glass-like UI surface](assets/glass-reflection.svg)

## What happens in real life

Light can reflect from a glass surface and pass through it. As it enters and leaves a material, its direction changes: that is refraction. Real glass reflections vary with the angle, the surrounding scene, surface curvature, and coatings. A clean flat pane is not simply a white translucent rectangle; its visible edges and reflected environment help identify it as glass.

In web UI, the common CSS pieces are approximations:

- `background-color` with alpha represents partial transmission/tint.
- `backdrop-filter: blur(...)` blurs the already-rendered content behind a surface. It does **not** by itself simulate refraction or a correct glass reflection.
- A restrained edge highlight or gradient suggests a reflected light source.
- SVG filters or masks can approximate distortion or edge behavior, but they still need to be tested in the target browsers.

## Use glass only when the scene supports it

1. Give the panel a meaningful backdrop to transmit or blur. Over a flat background, a blur does nothing.
2. Make the surface tint and opacity fit its surroundings. Stronger opacity can protect text but weakens the glass cue.
3. Place highlights on edges that plausibly face the light. Keep the center quieter unless the reference shows a reflected object there.
4. Add a local shadow only when the pane is physically or visually lifted from its background.
5. Test text, icons, focus rings, and selected states over varied backdrop colors.

## CSS approximation

```css
.glass-panel {
  color: var(--glass-content);
  background: var(--glass-tint);
  border: 1px solid var(--glass-edge);
  box-shadow:
    inset 0 1px 0 var(--glass-edge-highlight),
    0 8px 24px var(--glass-cast-shadow);
  -webkit-backdrop-filter: blur(12px) saturate(115%);
  backdrop-filter: blur(12px) saturate(115%);
}

@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .glass-panel {
    background: var(--glass-opaque-fallback);
  }
}
```

Use the project's tokens for these custom properties. The opaque fallback must keep content readable. Do not add a fallback that silently changes the brand palette.

## Limits and safety

- A blur is not refraction. Do not label a CSS blur as physically accurate glass.
- Do not use light-colored text over a variable backdrop without checking contrast at the worst backdrop.
- Avoid multiple bright rims, white streaks, and colored glows unless the source image gives them a coherent cause.
- Keep glass layers behind content and controls; don't let masks or pseudo-elements block touch or keyboard interaction.
- If a browser cannot reproduce the cue, prefer a clear stable surface over a broken simulation.

## Reference note

The external Liquid Glass project in [Sources and licenses](sources.md) demonstrates edge refraction and reflected/transmitted content. Its repository is AGPL-3.0; use it for visual study only. No code or screenshots from it are copied into this library.
