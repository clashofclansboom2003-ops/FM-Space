# Verification

Open the relevant local image references from [`images/`](images/) before comparing. Match an effect example at the effect level; match an approved UI comp at the component or screen level.

## Compare the correct thing

- **Effect reference:** compare only the relevant effect qualities: layer separation, edge response, shadow direction/softness, reflection shape, material transparency, and highlight placement. The source may show a different product or component.
- **Approved UI comp:** compare the whole requested component or screen at the same viewport and state. Preserve its other approved details.
- **Before/after:** use the same route, state, crop, and viewport so the change is visible. Include iPad portrait and landscape, plus desktop and phone.

If the exact source image is unavailable or cannot be captured at a comparable angle/state, say so and describe what you could compare. Never mark a visual match complete based only on CSS inspection.

## Visual checklist

- Are the layers and their front-to-back order obvious?
- Does each shadow support contact, recess, or elevation? Is its direction consistent with the scene?
- Do highlights sit on plausible edges and follow the surface shape?
- Do reflections match the material and environment rather than appearing as detached decoration?
- Is blur used only where there is a visible backdrop to blur?
- Does the component remain visually part of the existing page? Are there any accidental halos, stray colors, or unexplained bright shapes?
- Are labels and important edges still legible at the tested sizes?

## Functional and accessibility checks

Check the affected component's real interaction, focus order, visible keyboard focus, readable contrast, and responsive fit. If motion was added or changed, check reduced-motion behavior. If transparency or blur was added, check the fallback surface and contrast over varied backdrops. Run only the relevant project checks; follow the repository's instruction not to add or run tests unless asked.

## Report

Show the before/after visuals and state which viewports and checks were actually inspected. Record failures and unverified cases plainly. Don't turn a subjective visual judgment into a claimed automated pass, and don't claim pixel-perfect matching when the source is only an effect reference.
