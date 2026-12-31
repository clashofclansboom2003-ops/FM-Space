# Image sources and research

Every image in `images/` is a real file downloaded from an online source. The set deliberately mixes standalone physical effects with actual web UI examples. Open the local files; the source records below identify where each one came from.

## Saved web UI references

The OpenGlass UI captures show a real project demonstration, not illustrations created for this skill. They are pinned to source commit `c5e04fcdd9f3964696ba2ab09f41f10224929006` in [moekoelueker/open-glass-ui](https://github.com/moekoelueker/open-glass-ui/tree/c5e04fcdd9f3964696ba2ab09f41f10224929006). The repository identifies its license as MIT.

| Local image | What the original image shows | Exact source file |
| --- | --- | --- |
| `open-glass-liquid-light.png` | A full music-library interface with layered translucent panels over a photographic wallpaper | [`docs/media/liquid-light.png`](https://github.com/moekoelueker/open-glass-ui/blob/c5e04fcdd9f3964696ba2ab09f41f10224929006/docs/media/liquid-light.png) |
| `open-glass-light-direction.png` | The same card under left, upper-left, and upper-right light | [`docs/media/light-direction.png`](https://github.com/moekoelueker/open-glass-ui/blob/c5e04fcdd9f3964696ba2ab09f41f10224929006/docs/media/light-direction.png) |
| `open-glass-looks.png` | Liquid, frosted, clear, smoked, and lensed looks side by side | [`docs/media/looks.png`](https://github.com/moekoelueker/open-glass-ui/blob/c5e04fcdd9f3964696ba2ab09f41f10224929006/docs/media/looks.png) |
| `open-glass-materials.png` | A material study of frost, simulated thickness, and spectral edge | [`docs/media/materials.png`](https://github.com/moekoelueker/open-glass-ui/blob/c5e04fcdd9f3964696ba2ab09f41f10224929006/docs/media/materials.png) |
| `open-glass-components-1.png` | Actual rendered component specimens, including controls and a glass card | [`docs/media/components-1.png`](https://github.com/moekoelueker/open-glass-ui/blob/c5e04fcdd9f3964696ba2ab09f41f10224929006/docs/media/components-1.png) |
| `open-glass-components-2.png` | Actual rendered cards, stats, progress, alerts, and banners | [`docs/media/components-2.png`](https://github.com/moekoelueker/open-glass-ui/blob/c5e04fcdd9f3964696ba2ab09f41f10224929006/docs/media/components-2.png) |

`layered-shade-editor.png` is an actual screenshot of the Layered Shade editor, saved from `public/github/tela.png` at source commit `6f03ad11f56ec60eda2b9f848c73a7f0e2667d7d` in [Franklyn-R-Silva/Layered-Shade](https://github.com/Franklyn-R-Silva/Layered-Shade/tree/6f03ad11f56ec60eda2b9f848c73a7f0e2667d7d). The repository identifies its license as MIT. It shows a live example, directional light annotation, shadow controls, and generated CSS.

## Saved real-world photographs

These are physical references for how reflection and cast shadow behave. They are useful for understanding the effect itself; they are not UI design comps.

| Local image | Photographer and source | License shown by source |
| --- | --- | --- |
| `cast-shadow-sculpture.jpg` | Jebulon, [Shadow David Michelangelo](https://commons.wikimedia.org/wiki/File:Shadow_David_Michelangelo.jpg) | CC0 |
| `glass-facade-reflection.jpg` | Wilfredo Rodríguez, [Reflection of Parque Cultural Paulista building](https://commons.wikimedia.org/wiki/File:Reflection_of_Parque_Cultural_Paulista_building_in_Avenida_Paulista,_Brazil.jpg) | CC BY-SA 4.0 |
| `water-reflection-hotel.jpg` | Julian Lupyan, [Reflection of the Flamingo Hotel in front of the Bellagio](https://commons.wikimedia.org/wiki/File:Reflection_of_the_Flamingo_Hotel_in_front_of_the_Bellagio.jpg) | CC0 |

## Reading and technical sources

- [CSS Backgrounds and Borders: box shadows](https://drafts.csswg.org/css-backgrounds-3/#box-shadow) — shadow painting, offsets, blur, spread, and inset behavior.
- [MDN: `box-shadow`](https://developer.mozilla.org/en-US/docs/Web/CSS/box-shadow) — practical CSS shadow syntax.
- [Material Design 3: Elevation](https://m3.material.io/styles/elevation/overview) — surface hierarchy and elevation cues.
- [MDN: `backdrop-filter`](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter) — filtering pixels behind an element.
- [W3C Filter Effects: Filter Functions](https://drafts.fxtf.org/filter-effects/#FilterFunctions) — the behavior of CSS filter functions.
- [W3C Compositing and Blending](https://www.w3.org/TR/compositing-1/) — combining translucent layers with the scene below.
- [MDN: CSS gradients](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient) — gradient types used to approximate light transitions.
- [MDN: `mix-blend-mode`](https://developer.mozilla.org/en-US/docs/Web/CSS/mix-blend-mode) — blending highlight layers with their backdrop.

Use the images to study a specific visual cue. Adapt that cue to the approved FM-Space design, rather than copying the reference product's whole appearance.
