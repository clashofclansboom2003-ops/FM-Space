# Layering and elevation

![Actual glass UI over a photo background, with a floating toolbar, inspector, and lower player surface](images/open-glass-liquid-light.png)

![Actual component catalog showing rendered interface controls](images/open-glass-components-1.png)

## What creates the sense of a layer

In real space, one surface is visibly in front of another because it occludes part of it. A small edge or gap shows thickness, and contact changes the nearby light. A cast shadow can show that the upper surface is lifted from the one below it. In a flat UI, use the cues together only when they agree; `z-index` changes paint order but does not, by itself, make a surface look raised.

Useful depth cues, from strongest to most decorative:

1. **Overlap and occlusion:** the front surface covers the rear one at a clear boundary.
2. **Contact and edge:** an edge, divider, or tight contact shadow shows where surfaces meet.
3. **Cast and ambient shadow:** an offset plus a softer spread suggests separation from the receiving surface.
4. **Tone and material:** a small surface-tone or highlight change helps distinguish layers.
5. **Scale, blur, and perspective:** use sparingly in interface controls; these can hurt clarity or imply motion/disabled state.

## Build a coherent UI stack

Think in named levels such as canvas → section → card → control → popover. Choose which element is above which before changing CSS. Use semantic DOM order and the existing component structure. Keep `z-index` values local to a small, intentional scale; inspect existing stacking contexts created by `transform`, `opacity`, filters, and positioned elements before adding a new one.

```css
/* Teaching example: adapt values to the existing design tokens. */
.ui-canvas { position: relative; }
.ui-card {
  position: relative;
  z-index: 1;
  border: 1px solid var(--surface-edge);
  background: var(--surface-card);
}
.ui-popover {
  position: absolute;
  z-index: 2;
  background: var(--surface-overlay);
  box-shadow: var(--elevation-overlay);
}
```

Do not add `z-index` without a visual need. A positioned element may need a higher `z-index` to appear above another element, but the code value alone has no physical meaning. Avoid using `filter`, `transform`, or `opacity` casually on ancestors because they can create stacking contexts and change how descendants overlap.

## When it helps

- Use a clear overlap plus an edge or restrained shadow for a popover, card, menu, or selected surface that must read above the page.
- Use a border or tonal distinction when a component should remain flush with its parent.
- Use inset shading only when an element should read as recessed, pressed, or cut into its surface.
- Use one clear depth treatment per component. A border, broad shadow, bright outline, and glow all at once usually make the same boundary noisy.

## Avoid

- Parallel floating panels that do not visibly overlap, touch, or share a light direction.
- A shadow that points in a different direction from nearby shadows.
- A bright colored rim or glow with no related light or material in the scene.
- Using blur as a shortcut for depth when the content needs to stay readable.
- Changing the whole page to support a local component. Follow the skill's approval boundary.

## Sources behind the guidance

- [Material Design 3: Elevation](https://m3.material.io/styles/elevation/overview) explains how surface levels communicate hierarchy and how shadows and tonal changes work together.
- [CSS Backgrounds and Borders: box shadows](https://drafts.csswg.org/css-backgrounds-3/#box-shadow) defines how shadows are painted and how inset shadows differ.
