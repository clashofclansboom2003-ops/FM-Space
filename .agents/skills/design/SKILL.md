---
name: design
description: Create design alternatives by combining the repository's frontend-design guidance with Google Stitch. Use when the user asks for design ideas, visual alternatives, UI exploration, or Stitch designs.
argument-hint: "[brief]"
---

# Design skill

Use this skill when the user wants design exploration before implementation.

## Required workflow

1. Read `.agents/skills/frontend-design/SKILL.md` in full before planning or prompting. Treat it as design guidance for this task, not as a file Stitch can access.
2. Inspect the relevant local product context: screenshots, existing UI, design tokens, fonts, component structure, and nearby documentation. Use only the references needed for the brief.
3. Turn the frontend-design guidance into the prompt itself. Include the concrete choices Stitch needs: subject matter, audience, visual identity, palette, typography, layout, hierarchy, spacing, structural devices, accessibility, responsive behavior, content, and explicit exclusions. Never tell Stitch to read the repository, a local skill, or files it cannot access.
4. Keep the brief focused. Name the target surface, preserve the user's hard constraints, and make the design specific to the product instead of falling back to generic SaaS cards, gradients, shadows, or filler UI.
5. Use Google Stitch through the MCP endpoint documented in `AGENTS.md`:
   - Read `STITCH_API_KEY` from the environment; never print or expose it.
   - POST JSON-RPC to `https://stitch.googleapis.com/mcp`.
   - Send `X-Goog-Api-Key: $STITCH_API_KEY`, `Content-Type: application/json`, and `Accept: application/json, text/event-stream`.
   - Call `tools/list` before the first `tools/call` in a task.
   - Use the Touchline Index project (`11324617814023282258`) unless the user names another Stitch project or asks for a new one.
6. For three alternatives, make three independent Stitch generations. Use `generate_screen_from_text` for independent approaches, or `generate_variants` only when the user specifically wants variations of one existing screen. Do not use image generation as a substitute for Stitch.
7. Make each alternative meaningfully different in layout, hierarchy, interaction model, or visual framing while preserving the product's identity and required content. Do not implement code or modify the website until the user selects a direction.
8. Return the actual Stitch screenshots, screen titles/IDs, and the Stitch project location. Briefly describe the difference between the directions and ask the user to choose one.

## Stitch failure handling

If a Stitch call fails, stop and report the exact error with secrets redacted. Do not invent a design or silently fall back to another generator. If generation times out, follow Stitch's documented recovery: use `get_screen` periodically for the generated screen, up to ten checks at roughly thirty-second intervals, and do not retry the generation call.

## Quality check before sending a prompt

Confirm that the prompt:

- contains the frontend-design decisions directly;
- identifies the real product subject and user goal;
- preserves the requested content and data;
- uses intentional typography and a small named palette;
- establishes hierarchy and layout before decoration;
- avoids generic card grids and invented features unless requested;
- includes desktop/mobile dimensions appropriate to the request;
- states accessibility and responsive expectations where relevant; and
- clearly says whether Stitch should create one screen or an independent alternative.

## Scope boundary

This skill produces design alternatives only. Wait for the user's selection before using an image-to-code or implementation workflow.
