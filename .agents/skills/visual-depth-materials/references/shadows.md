# Shadows

![Actual Layered Shade editor with a live shadow preview, light direction, offset, blur, spread, opacity, and inset controls](images/layered-shade-editor.png)

![Photograph of a real cast shadow projected across a textured stone wall](images/cast-shadow-sculpture.jpg)

## Real-world behavior

A shadow is the area where an object blocks some light from reaching a surface. A nearby contact shadow is tight and dark where two surfaces meet. A cast shadow extends away from the light. Its edge gets softer as the light source appears larger or the blocker is farther from the receiving surface. Ambient occlusion is a broad, weak darkening where light has fewer paths to reach a nook or contact area.

CSS shadows are a 2D drawing instruction, not a physical light simulation. `box-shadow` provides offsets, blur, spread, color, and an inset option. The author chooses values that suggest the intended geometry. A zero-offset blurred shadow is a halo; it can suggest glow, but does not explain that a surface is lifted.

## Choose the shadow by the job

| Cue | What it says | Visual shape |
| --- | --- | --- |
| Contact | Surfaces touch here | Tight, short, usually darker close to the edge |
| Cast | This object blocks a directional light | Offset away from the light; softness depends on the apparent light/source separation |
| Ambient | The object is separated from its surroundings | Wider, softer, lower contrast |
| Inset | The surface is recessed or pressed | Shading appears inside the boundary |

Do not treat these as mandatory four layers. A flat card may need only an edge. A floating overlay may need a clear cast shadow and a softer ambient contribution. If the task is a glossy material, highlights are a separate cue; do not make a shadow do every job.

## CSS construction example

The first listed shadow is painted above later shadows. This teaching example separates a crisp contact cue from a wider cast/ambient cue; adapt colors to the current theme.

```css
.raised-surface {
  box-shadow:
    0 1px 2px rgb(20 32 48 / 16%),
    0 8px 20px -12px rgb(20 32 48 / 34%);
}

.recessed-surface {
  box-shadow:
    inset 0 1px 3px rgb(20 32 48 / 20%),
    inset 0 0 0 1px rgb(20 32 48 / 10%);
}
```

If the shape has transparent pixels, `filter: drop-shadow(...)` can follow the alpha silhouette, while `box-shadow` follows the box. Neither automatically understands the true 3D geometry. For focus, use a visible focus indicator that remains distinct from elevation shadows.

## Checks and pitfalls

- Follow one light direction across related surfaces. If the light is upper-left, the cast shadow should fall generally down/right.
- Use the smallest offset and blur that communicates the intended level. Larger blur is not the same as more elevation.
- In dark themes, a black shadow may disappear. Use surface tone, a restrained edge, or a light-aware shadow token rather than piling on more black.
- Avoid using the same dramatic shadow on every element; elevation should show hierarchy.
- Avoid a broad shadow plus a faint border when both create the same perimeter unless the reference shows both as separate material cues.
- Check the result over the actual page background. A shadow that looks clean on white may become a muddy ring on a darker surface.

## Sources behind the guidance

- [CSS Backgrounds and Borders: box shadows](https://drafts.csswg.org/css-backgrounds-3/#box-shadow) is the normative description of CSS shadow shape, blur, spread, inset, and painting.
- [MDN: `box-shadow`](https://developer.mozilla.org/en-US/docs/Web/CSS/box-shadow) is a practical reference for the CSS syntax used here.
- [Material Design 3: Elevation](https://m3.material.io/styles/elevation/overview) describes elevation as a hierarchy cue, including shadow and surface color.
