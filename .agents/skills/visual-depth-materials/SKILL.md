---
name: visual-depth-materials
description: "Improve and verify depth and material effects in an existing web UI. Use automatically during visual UI work when layering, elevation, lighting, shadows, glass, reflection or refraction would clarify hierarchy or make a material believable. Not for logic-only, copy-only or data-only work."
---

# Visual Depth and Materials

## One job

Improve only the visual depth and material effects in an existing UI, then verify the rendered result. This skill can be used as part of a larger approved design workflow; it does not take over general product design, branding, copy or behavior.

## Read the local reference library

Start with [`references/README.md`](references/README.md). Read the relevant guides and open the locally stored reference images they name. These images come from actual online design tools, component demos, and real-world photo sources. Do not substitute generated diagrams for the reference material. The files are in FM-Space so Codex can inspect them from the Cloud workspace while Lewis uses Codex on iPad.

For the combined effect principles distilled from the sources, read [`references/upstream/merged-principles.md`](references/upstream/merged-principles.md). For complete source examples and conflict rules, read [`references/upstream/README.md`](references/upstream/README.md). The bundled repos stay available for full context, but their page recipes and unrelated UI guidance do not expand this skill's job.

Before adding or recommending an image, open the actual image file and confirm that it visibly shows the effect described. A filename, page title, alt text, or social-card label is not proof; exclude title cards and images that do not show the effect. When reviewing candidate references with Lewis, display the image in the conversation so he can see what is being considered. Store accepted image files in this repo and record their exact source, creator or project, and source revision when available.

The reference library is a comprehensive visual toolkit, not a small sample gallery. Build a distinct inventory of techniques and subtypes; a broad guide such as “shadows” is not one technique. Collect at least 10 genuinely different, visually verified images for every named technique. Aim for at least five real-world examples and five examples used in a real website or interface when both kinds exist. For techniques that only make sense in digital interfaces, use 10 varied, real interface examples and explain why a physical comparison does not apply. Do not count a contact sheet as several images, or count near-duplicates as different examples. Keep researching across sources and search methods when one fails; a failed endpoint or a small first batch is not a reason to stop. Record progress and unresolved gaps explicitly.

## Workflow

1. **Set the baseline.** Read FM-Space's `AGENTS.md` and the current development handoff. Inspect the requested UI, relevant source code, and any approved image or comp. Keep iPad portrait and landscape primary, then check desktop and phone.
2. **Name one effect and its done state.** Keep the task to one specific effect or closely related subtype. State what must be visible when it works and which part of the UI it affects. Do not let this skill expand into a general redesign.
3. **Research and reverse-engineer.** Inspect the current UI and approved source of truth. Look for focused open-source skills and real demonstrations of the same effect, then open relevant local images and guides. Map surface order, overlap, material, light direction, edge cues, reflections, transparency, and shadow types. Separate what is visible from what is inferred; pixels do not prove the source implementation.
4. **Choose freedom deliberately.** Change only the effect and nearby surfaces needed to make it believable. For a broader brief already approved, stay inside its approved scope. For a standalone visual change, show a short proposal with references and wait for approval. Fix a clearly scoped bug directly. Ask before page-wide or brand-level changes.
5. **Write the effect recipe.** Each technique guide states the visible target, real-world behavior, fixed cues that make the effect read correctly, values that may be tuned, when it helps, when to avoid it, and a small CSS or UI example. Fixed rules preserve the effect's identity; tunable values adapt it to the existing UI. Cite relevant local examples and exact online sources.
6. **Implement in the current stack.** Preserve behavior and use the project's CSS and components. Do not add a dependency for a visual effect. Keep changes local to the effect and its required surrounding surface. Follow `AGENTS.md` for responsive and accessibility requirements.
7. **Verify the result.** Make before-and-after screenshots at the same viewport and state. Compare an effect reference at the effect level; compare a full approved UI comp at the component or screen level. Check iPad portrait and landscape, desktop, and phone. Confirm layer separation, coherent light, contact or height cues, material-appropriate reflections, and no unexplained halos or accents. Check behavior, keyboard focus, contrast and reduced motion when relevant. Report unavailable checks as unverified. Separate objective checks (paths, image counts, source records, checks actually run) from visual judgment. Do not claim pixel-perfect matching when the reference is only an effect example.
8. **Show the result.** Show before-and-after visuals, explain the choices in plain English, and report only checks actually performed.

## Freedom level

Use judgment to adapt an effect to the component and the available reference. The permission is narrow: an effect may require a nearby surface, edge or local color adjustment, but unrelated text, layout and components stay out of scope. Ask before extending the work to a whole page or brand.

## Improve the skill from feedback

Use the bike method: start with a narrow, closely guided effect change and the approved references; become more independent only as Lewis confirms what works. Keep the task boundary unchanged while gaining that trust.

When Lewis says he likes a reusable visual choice or corrects a mistake, automatically add the durable rule to this skill or the relevant reference guide. In particular, keep the library comprehensive, use real online source images, save the image files in FM-Space, and visually inspect every file before keeping it. Keep one-off decisions in the current task. Tell him what lasting rule changed. If it is unclear whether feedback is reusable, ask before writing it as a general rule.

Start cautiously: follow the approved brief and show the references and proposed effect before a standalone change. As Lewis confirms what works, apply those confirmed preferences more independently within the agreed scope. Keep one-off decisions in the current task. Tell him what lasting rule changed. If it is unclear whether feedback is reusable, ask before making it a general rule.

## Walk it down once

When evaluating this skill during setup, use the same representative task and the same visual and functional rubric at available model or effort settings. If those settings are exposed, find the lowest-cost/lower-effort setting that still passes. Do this once for setup, not on every UI task. Never change Lewis's selected model during normal use and do not claim a comparison if settings were unavailable.
