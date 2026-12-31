---
name: visual-depth-materials
description: "Improve and verify depth and material effects in an existing web UI. Use automatically during visual UI work when layering, elevation, lighting, shadows, glass, reflection or refraction would clarify hierarchy or make a material believable. Not for logic-only, copy-only or data-only work."
---

# Visual Depth and Materials

## One job

Improve only the visual depth and material effects in an existing UI, then verify the rendered result. This skill can be used as part of a larger approved design workflow; it does not take over general product design, branding, copy or behavior.

## Read the local reference library

Start with [`references/README.md`](references/README.md). Read the relevant guides and open the locally stored reference images they name. These images come from actual online design tools, component demos, and real-world photo sources. Do not substitute generated diagrams for the reference material. The files are in FM-Space so Codex can inspect them from the Cloud workspace while Lewis uses Codex on iPad.

Before adding or recommending an image, open the actual image file and confirm that it visibly shows the effect described. A filename, page title, alt text, or social-card label is not proof; exclude title cards and images that do not show the effect. When reviewing candidate references with Lewis, display the image in the conversation so he can see what is being considered. Store accepted image files in this repo and record their exact source, creator or project, and source revision when available.

## Workflow

1. **Set the baseline.** Read FM-Space's `AGENTS.md` and the current development handoff. Inspect the requested UI, the relevant source code, and any image or approved comp. Keep iPad portrait and landscape primary, then check desktop and phone.
2. **Reverse-engineer the visual.** Work backwards from the source of truth. Map the visible surface order, what overlaps what, the material, likely light direction, edge highlights, reflections, transparency, and shadow types. Separate what the image directly shows from what you infer. Do not claim to know the source implementation from pixels alone.
3. **Choose the smallest useful treatment.** Use the reference library to choose cues that support the requested result. Effects should have a visible cause: a light direction, a surface edge, contact between surfaces, a material, or a hierarchy purpose. Do not add a glow, color streak, bevel, or reflection just to decorate an element.
4. **Respect the approval boundary.** Follow the existing FM-Space design workflow for broad UI work. If the design is already approved, make the scoped effect change in its implementation step. For a standalone effect change, show a short proposal with the relevant references and wait for approval before editing. A clearly scoped direct bug fix may be fixed directly. Keep any broader visual changes inside the affected component and its immediate surrounding surface; propose and get approval for page-wide or brand-level changes.
5. **Implement in the current stack.** Preserve existing behavior and use the project's current CSS and components. Do not add a dependency for a visual effect. Keep changes local to the effect and its required surrounding surface. Follow `AGENTS.md` for responsive and accessibility requirements.
6. **Capture and verify.** Make before-and-after screenshots at the same viewport and state. Compare an effect reference at the effect level; compare a full approved UI comp at the component or screen level. Check iPad portrait and landscape, desktop, and phone. Confirm that layers read separately, the light direction is coherent, shadows communicate contact or height, reflections fit the material and surface, and the result has no unexplained halos or stray accents. Check the affected behavior, keyboard focus, contrast and reduced-motion behavior when relevant. Report unavailable checks as unverified. Do not claim pixel-perfect matching when the reference is only an effect example.
7. **Show the result.** Show before-and-after visuals, explain the choices in plain English, and report only checks actually performed.

## Freedom level

Use judgment to adapt an effect to the component and the available reference. The permission is narrow: an effect may require a nearby surface, edge or local color adjustment, but unrelated text, layout and components stay out of scope. Ask before extending the work to a whole page or brand.

## Improve the skill from feedback

When Lewis says he likes a reusable visual choice or corrects a mistake, automatically add the durable rule to this skill or the relevant reference guide. In particular, keep the library comprehensive, use real online source images, save the image files in FM-Space, and visually inspect every file before keeping it. Keep one-off decisions in the current task. Tell him what lasting rule changed. If it is unclear whether feedback is reusable, ask before writing it as a general rule.

## Walk it down once

When evaluating this skill during setup, use the same representative task and the same visual and functional rubric at available model or effort settings. If those settings are exposed, find the lowest-cost/lower-effort setting that still passes. Do this once for setup, not on every UI task. Never change Lewis's selected model during normal use and do not claim a comparison if settings were unavailable.
