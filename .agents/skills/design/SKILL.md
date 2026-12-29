---
name: design
description: Turn the user's brief and the repository's frontend-design guidance into the strongest possible Google Stitch prompt, then generate the design through Stitch MCP. Use when the user asks for a design, UI concept, or Stitch screen.
argument-hint: "design, UI, UX, interface, layout, wireframe, mockup, prototype, screen, component, design system, design tokens, typography, color palette, spacing, grid, hierarchy, navigation, responsive, accessibility, interaction, animation, dashboard, landing page, Stitch"
---

# Design skill

Combine three things: the user's brief (what to make), the frontend-design skill (how to design it well), and Google Stitch (what generates it).

## Workflow

1. **Get the brief.** Use the user's request and any constraints from the conversation. If there is no brief, or a missing detail would substantially change the design, ask before continuing.

2. **Read `.agents/skills/frontend-design/SKILL.md` in full.** If it is missing or unreadable, stop and report it.

3. **Gather context.** Inspect only what the brief needs, such as existing UI, screenshots, design tokens, fonts, components, and docs.

4. **Write the Stitch prompt.** Apply the frontend-design guidance to the user's brief. If they conflict, the brief wins. Include whatever is relevant:
   - product, audience, and user goal
   - target screen and device size
   - required content and data
   - visual identity, named palette, and typography
   - layout, hierarchy, and spacing
   - interaction, responsive, and accessibility needs
   - things to avoid

   Write out concrete decisions. Stitch cannot read the repository or local skills, so never refer it to them. Do not invent features or add generic filler.

5. **Check the prompt.** Confirm that every user requirement is in it, the design choices are specific to this product, and nothing contradicts the brief.

6. **Connect to Stitch.** Use the configured Stitch MCP server if one is available. Otherwise, use the endpoint in `AGENTS.md` (`https://stitch.googleapis.com/mcp`):
   - Read `STITCH_API_KEY` from the environment. Never print or expose it.
   - Send JSON-RPC by POST with `X-Goog-Api-Key`, `Content-Type: application/json`, and `Accept: application/json, text/event-stream`.
   - Call `initialize`, then send `notifications/initialized`, then call `tools/list`. If a session ID or protocol version is returned, send it on later requests.
   - Follow the tool schemas returned by `tools/list`.
   - If the sandbox blocks network access, request approval.

7. **Choose the project.** Use the project the user names. If they don't name one, create a new project. For changes to an existing screen, stay in that screen's project.

8. **Generate.** Call `list_screens` first to record existing screens. Then make one design with `generate_screen_from_text`, unless the user asks for more. For changes to an existing screen, use the matching edit or variant tool.

9. **Return the result.** Show the Stitch screenshot, screen title and ID, project location, the exact prompt sent, any assumptions, and the run report.

## Failures and skipped steps

- Never skip a step silently. Do not claim a step was done unless it was.
- If a call fails, do not invent a design or switch to another generator.
- If generation times out, do not retry it. Call `list_screens` about every 30 seconds, up to 10 times, and compare with the earlier list to find the new screen. Then retrieve it with `get_screen`. If it never appears, stop.

## Run report

End every run with this report, including runs that stop early:

- **Failed:** the step number, the action or tool attempted, the exact error (secrets redacted), and whether it was recovered.
- **Skipped or partly done:** the step number, what was not done, why, and how it may affect the design.
- **Skill issues:** any instruction that was unclear, wrong, or impossible to follow, with a suggested fix.

Write "None" under any heading with nothing to report.

## Scope

Produce designs only. Do not implement code or change the website until the user approves a design and asks for implementation.
