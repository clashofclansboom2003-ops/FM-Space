# FM-Space Visual Depth and Materials Skill: Brainstorm / Discovery Notes
Date: 2026-12-31 · Goal: Define a project-local skill for visual depth and material effects in FM-Space.
Status: shared understanding confirmed; local skill and reference library drafted
Context sources: FM-Space `AGENTS.md`; `docs/development-notes/latest.md`; user's six-principle video transcript; My-brain `.agents/skills/grill-me/SKILL.md` (read-only).

## Summary / key decisions
- User wants a skill for effects such as reflections, realistic lighting, shadows, and layered surfaces.
- Main job: improve only depth/material effects in an existing UI and verify the result.
- Trigger automatically on visual UI changes when those effects would clarify hierarchy or make a requested material believable; skip logic-, copy-, and data-only work.
- Follow FM-Space’s existing approval flow for broad UI changes; for standalone effect proposals, show references and ask before editing; fix clearly scoped direct bugs without another approval gate.
- After a change, show before/after visuals, explain choices in plain English, compare the finished image against its source of truth (effect-only for effect references; full component/screen for approved UI comps), and report only checks that were actually run.
- Evaluate the skill once during setup across available lower-cost/lower-effort settings using the same rubric when that is exposed; never change Lewis’s model during normal use.
- Automatically learn from Lewis’s likes and corrections: promote reusable preferences into the skill/reference guide, keep one-off directions local to the task, and report what durable rule changed.
- Broader visual changes are allowed only inside the affected component and its immediate surrounding surface when they support the effect; page-wide or brand-level changes require a proposal and approval.
- Build a comprehensive project-local 2D web UI reference library with visual examples for each effect and especially layered surfaces; the skill should point Codex to the relevant entries. Before editing, inspect the source image and current UI/code; identify visible construction and separate observation from inference. Full 3D references are only needed for a specific task. Project-local images are accessible to Codex in the cloud while Lewis uses the iPad (verified by opening an existing repo screenshot).
- Brand sheet work is on hold.
- The skill should be created in FM-Space only; My-brain is read-only for this task.
- Interview is following My-brain's `$grill-me`: ask one question at a time and checkpoint each answer before the next.
- Shared understanding was confirmed by Lewis before implementation continued.

## Q&A log

### Q1 - One main job
- Asked: What should this skill's one main job be?
- Captured: “Improve only the depth/material effects in an existing UI and verify the result.”
- Tentative / suggested: The skill should not take over broader design work.
- Flags: None.

### Q2 - Invocation trigger
- Asked: When should Codex invoke the skill?
- Captured: “Use it automatically for any UI task where effects might help.”
- Tentative / suggested: Keep the skill's job narrow: inspect and improve depth/material effects only, without taking over the rest of a UI task.
- Flags: Resolved in Q3.

### Q3 - Trigger threshold
- Asked: What should “effects might help” mean?
- Captured: Use the skill for visual UI changes when depth/material effects would clarify hierarchy or make a requested material feel believable; skip logic-only, copy-only, and data-only tasks.
- Tentative / suggested: None; this confirms the trigger boundary.
- Flags: None.

### Q4 - Visual sources of truth
- Asked: What should the skill treat as its visual source of truth?
- Captured: “Research images of all of the visual depth and effect images that show you exactly how it should look depending on the situation.”
- Tentative / suggested: Research should be matched to the specific effect and context being worked on; external examples should guide the effect, not replace the user's product direction.
- Flags: Resolved in Q5 and Q6.

### Q5 - Research package
- Asked: How should it handle the visual research?
- Captured: “The skill wouldn’t do the research; you would do the research and spend as much time as you need to get all the visual references for each different effect and how to add depth and [lighting] or whatever else it would be. It should be comprehensive and filled with all the references in a folder in the repo that the skill tells Codex to look at to get the correct effects, lighting or whatever else.”
- Tentative / suggested: The research and references should be stored in FM-Space and remain available to the skill as project-local material.
- Flags: Effect coverage resolved in Q6; reference format resolved in Q7.

### Q6 - Reference scope
- Asked: How broad should the visual reference folder be?
- Captured: Cover 2D web UI, and explicitly include comprehensive references for layering elements so they read as distinct stacked layers. The library can include effects that a particular UI task may not use; Codex should consult the relevant references. Include full 3D only if a specific FM-Space task needs it.
- Tentative / suggested: Keep coverage comprehensive within 2D UI while avoiding an unnecessary full 3D/WebGL library.
- Flags: Resolved in Q7.

### Q7 - Reference file format
- Asked: What should each reference include?
- Captured: Accepted the recommended format—visuals Codex can open locally, a short explanation of when the effect works and how layers/light are arranged, and a small CSS example—with the condition that the images remain accessible to Codex in the cloud workspace while Lewis uses the iPad.
- Tentative / suggested: Use licensed local images or original diagrams, with source links and license notes where applicable.
- Flags: None; cloud image access verified by opening `docs/screenshots/ipad-portrait-search.png` from the workspace.

### Q8 - Approval before edits
- Asked: When can the skill change code?
- Captured: Use the existing approval rule: follow FM-Space's approval workflow for broad UI work; when the design is already approved, implement effects in the implementation step; for standalone effect changes, show a short proposal with references and wait; fix clearly scoped direct bugs directly.
- Tentative / suggested: None; this confirms the proposed rule.
- Flags: None.

### Q9 - Visual change boundaries
- Asked: What should the skill preserve by default?
- Captured: “Allow broader visual changes when the effect looks better.”
- Tentative / suggested: Resolved by Q10; broader changes stay local to the affected component and immediate surface.
- Flags: Resolved in Q10.

### Q10 - Boundary for broader changes
- Asked: How far may those broader changes go?
- Captured: Use the recommended boundary: allow changes inside the affected component and its immediate surrounding surface when needed for believable lighting or layering; leave unrelated text, layout, and components alone; show and ask before any page-wide or brand-level change.
- Tentative / suggested: None; this confirms the proposed boundary.
- Flags: None.

### Q11 - Result presentation
- Asked: What should the skill show you after a change?
- Captured: “Show before/after visuals, explain choices, and report checks.”
- Tentative / suggested: Present visuals at iPad-first sizes and include functional, responsive, and accessibility checks where relevant.
- Flags: Resolved in Q12.

### Q12 - Verification criteria
- Asked: What checks should count as part of verification?
- Captured: Use the recommended visual and functional checks across iPad portrait and landscape, phone, and desktop; check coherent light, distinct layers, shadows that explain contact/height, and material-appropriate reflections; test relevant behavior, keyboard access, contrast, and reduced motion; report anything that could not be checked. Also capture the finished image and compare it with the source of truth to make sure it looks the same.
- Tentative / suggested: Resolved by Q13: effect references are compared at the effect level; approved UI comps are compared at the full component/screen level.
- Flags: Resolved in Q13.

### Q13 - Comparison target
- Asked: What exactly should the final image match?
- Captured: Use the effect-versus-approved-comp rule: compare an effect reference at the effect level while adapting it to the UI; compare the whole requested component or screen when the source is an approved UI comp.
- Tentative / suggested: None; this confirms the proposed rule.
- Flags: None.

### Q14 - Walk it down
- Asked: How should the skill use “walk it down”?
- Captured: “Evaluate it once during skill setup; don’t change my model during normal use.”
- Tentative / suggested: When comparing settings is available, test the same representative task at lower-cost/lower-effort levels and keep the lowest that passes the same visual and functional rubric. Do not claim a comparison if model/effort choices are not exposed.
- Flags: None.

### Q15 - Bike method feedback loop
- Asked: How should the skill learn from your feedback?
- Captured: “Option 1 but it needs to be automatic so whenever I mention something I like it saves it and updates the skill using option 1s logic.” Reusable likes or corrections should automatically update the skill or reference guide; one-off requests remain task-specific; tell Lewis what durable rule changed; ask only when it is unclear whether a preference is reusable.
- Tentative / suggested: None; this confirms the proposed rule and makes it automatic.
- Flags: None.

### Q16 - Reverse-engineering method
- Asked: What should “reverse engineer” mean in this skill?
- Captured: “Use that inspect-and-infer process before changing code.” Inspect source image and current UI/code; identify layer order, material, light direction, shadows, highlights, transparency, and each cue's purpose; separate visible evidence from inference; implement only useful parts in the existing UI.
- Tentative / suggested: None; this confirms the proposed process.
- Flags: None.

### Q17 - Real-world explanations
- Asked: Should the reference guides explain the real-world behavior behind each effect?
- Captured: “Yes, explain the real-world behavior and the UI/CSS version.”
- Tentative / suggested: Keep explanations practical and in plain English, focused on behavior that helps make the interface effect believable.
- Flags: None.

## Final checkpoint
- Lewis confirmed the brief with “Yes.” The project-local skill and its reference library were then drafted in FM-Space.
- Status: complete for this setup step. No application code was changed, and nothing was committed or pushed.
