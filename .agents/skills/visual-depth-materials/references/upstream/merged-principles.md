# Combined effect guidance for FM-Space

This is the working synthesis of the two bundled sources. It keeps the useful effect guidance in one place while the full source context, demos, and files remain in the neighboring source folders. Read this guide for decisions; open an upstream bundle when its full example or implementation detail is relevant.

## Effect selection

Start with the material and the visible problem, then choose only cues that explain the result:

- **Separate stacked surfaces:** use overlap, a clear edge, and a contact shadow. A cast shadow can show that a surface is raised. Use ambient softness only when it helps separate the surface from its surroundings.
- **Soft or blurred light:** use glow only when a real or designed light source explains it. Keep the brightest area close to the source and let it fall off; do not add an unexplained halo around a component.
- **Glass:** show what is behind the glass, soften or distort that background in a way that fits the material, and add restrained edge or specular cues. Blur by itself does not make a believable glass surface. Keep the text and controls readable over the backdrop.
- **Emboss or inset relief:** light and shadow must agree about whether the surface rises or sinks. Use paired highlights and shadows with one consistent light direction. The effect needs enough contrast to read, but must not make text or control boundaries hard to see.
- **Metal or iridescence:** use directional highlights and environment color to signal a reflective surface. Keep color shifts tied to the surface angle or light. Avoid treating a multicolor gradient as proof of metal.
- **Water or liquid:** reflections and refractions should follow the depicted surface and scene. Ripples can distort an existing reflection; they do not replace one. Use a simpler static treatment when the interface does not need real-time 3D.
- **Color depth:** related light/dark value changes can suggest a turned or raised surface. Keep the palette anchored to approved project tokens; upstream sample colors are not project choices.
- **Motion:** use movement only when it clarifies a state change, material response, or spatial relationship. A hover demo is not proof of a usable touch interaction.

One strong effect can lead a page, but that is a restraint guideline, not a ban on the several physical cues needed to create one material. Do not stack unrelated effects because they appear together in an upstream demo.

## Reverse-engineering checklist

For a source image or live demo, record these observations before implementation:

1. What is in front, behind, touching, or overlapping?
2. Which surface or material is being represented?
3. Where is the apparent light source, and which edges receive light or fall into shadow?
4. Which cues show contact, height, curvature, translucency, gloss, or reflection?
5. Is anything moving, and does the motion demonstrate a material or state?
6. Which parts are plainly visible, and which are an inference about implementation?
7. Which visible cues must remain for the reference to read the same, and which values can adapt to FM-Space?

Do not claim the reference's exact internal technique from its pixels alone. Match its visible effect logic, not guessed implementation details.

## Fixed cues and adjustable values

Every effect proposal should split its decisions into two lists:

- **Fixed cues:** the minimum relationships that make the effect read correctly, such as light direction, shadow placement relative to the raised edge, the presence of a visible backdrop through glass, or reflection distortion that follows ripples.
- **Adjustable values:** project color tokens, opacity, blur radius, shadow spread, scale, timing, or curvature, tuned to the approved interface and device.

Never preserve a number from an upstream demo merely because it is written in its code. Keep the relationship; tune the number.

## Interaction and device rules

- Design the primary result for touch and iPad portrait/landscape. Do not make a visual explanation depend on hover, a cursor, or a fine drag gesture.
- Give buttons and controls visible default, pressed, focused, disabled, and selected states where those states apply. Keep text centered and readable through each state.
- Respect `prefers-reduced-motion`. For nonessential motion, provide a still state; for essential state communication, keep the change short and understandable without animation.
- Make the effect survive narrow layouts and low-power rendering. Reduce blur, particle count, animation frequency, or resolution before compromising content or control legibility.
- Prefer CSS and existing DOM structure. A Canvas, shader, or 3D library is justified only when the requested visible effect cannot be achieved well in the existing stack. Do not add dependencies just to reproduce an upstream demo.

## Runtime and performance rules

Use these only when the effect actually animates or renders through Canvas/WebGL:

- Cap render resolution or device-pixel ratio; do not assume every iPad GPU can sustain desktop settings.
- Stop or pause work when it is offscreen, hidden, or no longer needed.
- Dispose of listeners, animation frames, textures, and rendering contexts when the component unmounts.
- Detect unavailable graphics features and retain a useful static fallback.
- Compare the implementation on the target device class and in reduced-motion mode. A source project's performance check does not prove FM-Space performance.

For static CSS effects, keep the cascade local and avoid additional runtime machinery.

## Verification rubric

At the same viewport and state, compare the result with the chosen source at the right scale:

- **Effect reference:** compare light, surface order, contact, edge, distortion, and material cues. Adapt layout and colors to the approved FM-Space UI.
- **Approved component or screen comp:** compare the whole requested component or screen at matching dimensions.

Check iPad portrait and landscape first, then phone and desktop. Look for a clear layer order, one coherent light direction, shadows that explain contact or height, reflections that belong to the material, and no detached glow or color streak. Test the control itself, keyboard focus, contrast, touch behavior, and reduced motion when relevant. Report actual checks and unverified items separately.

## Source map

- The full [design-effects-skill snapshot](design-effects-skill/) holds broad examples for glass/neumorphism/clay materials, button state motion, performance tiers, accessible animation, dark-mode adaptations, and a large effect decision guide. Its page recipes, typography, cursor, layout, and general branding content are outside this FM-Space skill's job.
- The complete selected [design.how modules](design-how/vault/) add effect-specific implementations for lighting, blur/glow, color depth, emboss, glass type, holographic surfaces, liquid metal, liquid UI, and layered slide stacks. Each module separates its visible target, fixed relationships, tunable values, implementation files, and performance notes.
- Source defaults are examples, not approved FM-Space design choices. The source bundle precedence and conflict decisions are in [`README.md`](README.md).
