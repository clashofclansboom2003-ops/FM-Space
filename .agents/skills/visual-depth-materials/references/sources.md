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
| `water-reflection-kinkaku-ji.jpg` | Basile Morin, [Kinkaku-ji reflection](https://commons.wikimedia.org/wiki/File:Water_reflection_of_Kinkaku-ji_Temple_a_sunny_day,_Kyoto,_Japan.jpg) | CC BY-SA 4.0 |
| `water-reflection-namdae-stream.jpg` | Basile Morin, [Namdae Stream reflection](https://commons.wikimedia.org/wiki/File:Namdae_stream_water_reflection_of_colorful_clouds_from_Wolhwagyo_bridge_in_Gangneung_South_Korea.jpg) | CC BY-SA 4.0 |
| `water-reflection-pakse-sunset.jpg` | Basile Morin, [Pakse sunset reflection](https://commons.wikimedia.org/wiki/File:Water_reflection_of_sunset_with_gray_and_orange_clouds_and_boats_moored_to_the_bank_in_Pakse_Laos.jpg) | CC BY-SA 4.0 |
| `water-reflection-don-khon-clouds.jpg` | Basile Morin, [Don Khon cloud reflection](https://commons.wikimedia.org/wiki/File:Water_reflection_of_stringy_gray_and_white_clouds_in_a_pond_on_a_sand_beach_of_Don_Khon_at_sunrise_in_Laos.jpg) | CC BY-SA 4.0 |

## Bundled effect-skill sources

These complete source bundles are preserved under [`upstream/`](upstream/README.md) so Codex can inspect the original context, examples, and assets locally. They are not counted as verified technique images unless a specific image is opened, confirmed relevant, and catalogued above.

- [bilioveloso/design-effects-skill](https://github.com/bilioveloso/design-effects-skill/tree/e7cef0a11492da319e89d5d45dd30085ae545900), revision `e7cef0a11492da319e89d5d45dd30085ae545900`: complete repository snapshot, including its skill, README, examples, plugin metadata, and assets. No repository `LICENSE` file was present in the inspected revision; source provenance is retained in the bundle.
- [arla6ka/design.how](https://github.com/arla6ka/design.how/tree/1ce5304466db2ba47a7a7524603e86df77c702bd), revision `1ce5304466db2ba47a7a7524603e86df77c702bd`: complete effect modules `ai-lights`, `blur-glow`, `color-depth`, `emboss`, `glass-type`, `holo`, `liquid-metal`, `liquid-ui`, and `slide-stack`, including their accompanying files. Its MIT license is preserved with the bundle.

The bundle README records scope, conflicts, limitations, and adaptation rules. If upstream recommendations conflict, use the precedence there: Lewis's current request and approved design first; FM-Space instructions and this adapted skill next; the relevant local effect guide and verified images next; upstream defaults last. Do not merge conflicting visual recipes into a hybrid without a matching reference.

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
