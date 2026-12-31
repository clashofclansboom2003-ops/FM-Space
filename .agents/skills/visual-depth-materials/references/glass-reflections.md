# Glass, reflection, and refraction

![Five actual web glass treatments shown side by side: liquid, frosted, clear, smoked, and lensed](images/open-glass-looks.png)

![An actual layered glass UI over a photographic wallpaper](images/open-glass-liquid-light.png)

![Real reflection on a glass building facade](images/glass-facade-reflection.jpg)

![Real reflection of a hotel in water](images/water-reflection-hotel.jpg)

## What happens in real life

Light can reflect from a glass surface and pass through it. As it enters and leaves a material, its direction changes: that is refraction. Real glass reflections vary with the angle, the surrounding scene, surface curvature, and coatings. A clean flat pane is not simply a white translucent rectangle; its visible edges and reflected environment help identify it as glass.

In web UI, the common CSS pieces are approximations:

- `background-color` with alpha represents partial transmission/tint.
- `backdrop-filter: blur(...)` filters the already-rendered content behind a surface. It does **not** by itself simulate refraction or a correct glass reflection.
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

The local UI captures show actual rendered treatments. The architecture photograph shows a physical reflection; use it to reason about how a reflected scene relates to the surface. These are comparison references, not a requirement to copy the source interface into FM-Space.

## Sources behind the guidance

- [MDN: `backdrop-filter`](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter) describes filtering the pixels behind a translucent element.
- [W3C Filter Effects: Filter Functions](https://drafts.fxtf.org/filter-effects/#FilterFunctions) defines CSS filters and their effect on rendered content.
- [W3C Compositing and Blending](https://www.w3.org/TR/compositing-1/) describes how translucent layers combine with the scene below them.
