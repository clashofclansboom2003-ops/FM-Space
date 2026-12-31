# Lighting and material cues

![Original diagram showing one light source, a highlight, shaded face, and cast shadow](assets/light-direction.svg)

## Real-world behavior

For a simple visual model, separate four ideas:

- **Direct light** comes from a direction and creates a brighter facing side and a cast shadow behind the blocker.
- **Diffuse light** spreads broadly across a rough surface. Its shading changes smoothly with surface direction.
- **Specular reflection** is the shiny highlight of the light/environment reflected by a smoother surface. It changes with both the light and the viewer angle.
- **Ambient light** is broad fill from the environment, keeping shadowed surfaces from becoming uniformly black.

A UI illustration does not simulate full optics. CSS gradients and pseudo-elements can suggest these cues. They should still agree on one plausible light direction and on the surface's material.

## Material differences

![Original diagram comparing matte, satin, glossy, and metallic UI surface cues](assets/material-cues.svg)

- **Matte:** broad, quiet shading; weak and soft highlights.
- **Satin:** a restrained highlight with a soft transition; neither mirror-sharp nor chalky.
- **Glossy:** a brighter, narrower highlight and clearer reflected shapes.
- **Metal-like:** reflected surroundings are strongly colored by the material. CSS can suggest this with a controlled band of color, but a gradient alone is not a physically correct metal model.
- **Translucent:** some background color/shape remains visible through the surface. If text sits on it, preserve enough contrast independently of the background.

Treat these as visual shorthand, not claims that a CSS material is physically accurate. Choose the simplest cue that communicates the requested surface.

## Translate light into CSS

```css
.lit-surface {
  background:
    linear-gradient(145deg,
      var(--surface-highlight) 0%,
      var(--surface-base) 38%,
      var(--surface-shade) 100%);
  border: 1px solid var(--surface-edge);
}

.lit-surface::before {
  content: "";
  position: absolute;
  inset: 0 0 auto;
  height: 1px;
  background: var(--surface-highlight);
  pointer-events: none;
}
```

This example implies light arriving near the top/left. If the intended light is elsewhere, change the gradient and edge cue together. Use tokens rather than introducing a new accent color for a highlight. Keep text above decorative layers and ensure pseudo-elements cannot intercept input.

## Avoid accidental effects

- A bright strip should sit on a plausible lit edge and follow the component's shape.
- A gradient should describe a surface or light falloff; it should not form a detached color shape that looks like an unrelated object.
- Reuse the scene's existing accent and surface colors. Do not invent a blue glow, cyan streak, or rim without a visible source and approval.
- Decorative gradients and reflections must not reduce label, control, or focus contrast.
- If a highlight needs to animate, respect reduced motion and verify that the static state still communicates the material.
