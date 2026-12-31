# FM-Space repo map

A quick guide to the project, followed by the complete tracked-file inventory.
Use the guide to choose an area; search the inventory by filename or folder for exact paths.

## Quick guide

- **Website pages, layout and styling:** `src/app/`
- **Reusable UI components:** `src/components/ui/`
- **Player search, scoring, forms and motion:** `src/features/players/`
- **Server data and demo fixtures:** `src/server/`
- **Database schema and import tooling:** `database/` and `scripts/`
- **Design skills and visual references:** `.agents/skills/`; depth/material guides and downloaded source images are under `.agents/skills/visual-depth-materials/references/`; Stitch skills are under `.agents/skills/stitch-*`; UI UX Pro Max companion packs are under `.agents/skills/ui-ux-pro-max/companions/`
- **Codex specialist agents:** `.codex/agents/`
- **Project notes, audits and launch guidance:** `docs/`; design discovery notes are in `brainstorms/`
- **Football imagery, animation and fonts:** `public/football/` and `public/fonts/`
- **Automated checks:** `tests/` and `.github/workflows/`

## Complete tracked-file inventory

Every item below is an exact path from the repository root. Sections are collapsed for easier browsing.

<details>
<summary>Agent skills and their resources (502 files)</summary>

- `.agents/skills/caveman/SKILL.md`
- `.agents/skills/design-effects-skill/README.md`
- `.agents/skills/design-effects-skill/SKILL.md`
- `.agents/skills/design-effects-skill/assets/banner.png`
- `.agents/skills/design-effects-skill/assets/banner.svg`
- `.agents/skills/design-effects-skill/examples/banner.html`
- `.agents/skills/design-effects-skill/examples/glass-card.html`
- `.agents/skills/design-effects-skill/plugin.json`
- `.agents/skills/impeccable/SKILL.md`
- `.agents/skills/impeccable/agents/impeccable_asset_producer.toml`
- `.agents/skills/impeccable/agents/impeccable_documenter.toml`
- `.agents/skills/impeccable/agents/impeccable_finish_reviewer.toml`
- `.agents/skills/impeccable/agents/impeccable_manual_edit_applier.toml`
- `.agents/skills/impeccable/agents/impeccable_motion_reviewer.toml`
- `.agents/skills/impeccable/agents/openai.yaml`
- `.agents/skills/impeccable/reference/adapt.md`
- `.agents/skills/impeccable/reference/adapt.native.md`
- `.agents/skills/impeccable/reference/android.md`
- `.agents/skills/impeccable/reference/animate.md`
- `.agents/skills/impeccable/reference/audit.md`
- `.agents/skills/impeccable/reference/audit.native.md`
- `.agents/skills/impeccable/reference/bolder.md`
- `.agents/skills/impeccable/reference/clarify.md`
- `.agents/skills/impeccable/reference/colorize.md`
- `.agents/skills/impeccable/reference/component-review.md`
- `.agents/skills/impeccable/reference/craft-floor.md`
- `.agents/skills/impeccable/reference/craft.md`
- `.agents/skills/impeccable/reference/critique-rubric.md`
- `.agents/skills/impeccable/reference/critique.md`
- `.agents/skills/impeccable/reference/degraded/asset-producer.md`
- `.agents/skills/impeccable/reference/degraded/documenter.md`
- `.agents/skills/impeccable/reference/degraded/finish-reviewer.md`
- `.agents/skills/impeccable/reference/degraded/manual-edit-applier.md`
- `.agents/skills/impeccable/reference/degraded/motion-reviewer.md`
- `.agents/skills/impeccable/reference/delight.md`
- `.agents/skills/impeccable/reference/distill.md`
- `.agents/skills/impeccable/reference/doctor.md`
- `.agents/skills/impeccable/reference/document.md`
- `.agents/skills/impeccable/reference/extract.md`
- `.agents/skills/impeccable/reference/generate.md`
- `.agents/skills/impeccable/reference/harden.md`
- `.agents/skills/impeccable/reference/hooks.md`
- `.agents/skills/impeccable/reference/init.md`
- `.agents/skills/impeccable/reference/ios.md`
- `.agents/skills/impeccable/reference/layout.md`
- `.agents/skills/impeccable/reference/live-setup.md`
- `.agents/skills/impeccable/reference/live.md`
- `.agents/skills/impeccable/reference/mode-operate.md`
- `.agents/skills/impeccable/reference/mode-persuade.md`
- `.agents/skills/impeccable/reference/mode-read.md`
- `.agents/skills/impeccable/reference/new-work-comp.md`
- `.agents/skills/impeccable/reference/new-work-world.md`
- `.agents/skills/impeccable/reference/new-work.md`
- `.agents/skills/impeccable/reference/onboard.md`
- `.agents/skills/impeccable/reference/operate.md`
- `.agents/skills/impeccable/reference/optimize.md`
- `.agents/skills/impeccable/reference/overdrive.md`
- `.agents/skills/impeccable/reference/polish.md`
- `.agents/skills/impeccable/reference/quieter.md`
- `.agents/skills/impeccable/reference/region-map.md`
- `.agents/skills/impeccable/reference/routing.md`
- `.agents/skills/impeccable/reference/shape.md`
- `.agents/skills/impeccable/reference/typeset.md`
- `.agents/skills/impeccable/reference/visualize.md`
- `.agents/skills/impeccable/scripts/VERSION`
- `.agents/skills/impeccable/scripts/command-metadata.json`
- `.agents/skills/impeccable/scripts/data/font-index-failures.json`
- `.agents/skills/impeccable/scripts/data/font-index.json`
- `.agents/skills/impeccable/scripts/engine-checksums.txt`
- `.agents/skills/impeccable/scripts/impeccable`
- `.agents/skills/impeccable/scripts/impeccable.cmd`
- `.agents/skills/impeccable/scripts/live-browser-dom.js`
- `.agents/skills/impeccable/scripts/live-browser-ignores.js`
- `.agents/skills/impeccable/scripts/live-browser-session.js`
- `.agents/skills/impeccable/scripts/live-browser.js`
- `.agents/skills/impeccable/scripts/modern-screenshot.umd.js`
- `.agents/skills/ponytail/LICENSE`
- `.agents/skills/ponytail/SKILL.md`
- `.agents/skills/react-best-practices/README.md`
- `.agents/skills/react-best-practices/REFERENCE.md`
- `.agents/skills/react-best-practices/SKILL.md`
- `.agents/skills/react-best-practices/TEST.md`
- `.agents/skills/react-best-practices/metadata.json`
- `.agents/skills/react-best-practices/rules/_sections.md`
- `.agents/skills/react-best-practices/rules/_template.md`
- `.agents/skills/react-best-practices/rules/advanced-effect-event-deps.md`
- `.agents/skills/react-best-practices/rules/advanced-event-handler-refs.md`
- `.agents/skills/react-best-practices/rules/advanced-init-once.md`
- `.agents/skills/react-best-practices/rules/advanced-use-latest.md`
- `.agents/skills/react-best-practices/rules/async-api-routes.md`
- `.agents/skills/react-best-practices/rules/async-cheap-condition-before-await.md`
- `.agents/skills/react-best-practices/rules/async-defer-await.md`
- `.agents/skills/react-best-practices/rules/async-dependencies.md`
- `.agents/skills/react-best-practices/rules/async-parallel.md`
- `.agents/skills/react-best-practices/rules/async-suspense-boundaries.md`
- `.agents/skills/react-best-practices/rules/bundle-analyzable-paths.md`
- `.agents/skills/react-best-practices/rules/bundle-barrel-imports.md`
- `.agents/skills/react-best-practices/rules/bundle-conditional.md`
- `.agents/skills/react-best-practices/rules/bundle-defer-third-party.md`
- `.agents/skills/react-best-practices/rules/bundle-dynamic-imports.md`
- `.agents/skills/react-best-practices/rules/bundle-preload.md`
- `.agents/skills/react-best-practices/rules/client-event-listeners.md`
- `.agents/skills/react-best-practices/rules/client-localstorage-schema.md`
- `.agents/skills/react-best-practices/rules/client-passive-event-listeners.md`
- `.agents/skills/react-best-practices/rules/client-swr-dedup.md`
- `.agents/skills/react-best-practices/rules/js-batch-dom-css.md`
- `.agents/skills/react-best-practices/rules/js-cache-function-results.md`
- `.agents/skills/react-best-practices/rules/js-cache-property-access.md`
- `.agents/skills/react-best-practices/rules/js-cache-storage.md`
- `.agents/skills/react-best-practices/rules/js-combine-iterations.md`
- `.agents/skills/react-best-practices/rules/js-early-exit.md`
- `.agents/skills/react-best-practices/rules/js-flatmap-filter.md`
- `.agents/skills/react-best-practices/rules/js-hoist-regexp.md`
- `.agents/skills/react-best-practices/rules/js-index-maps.md`
- `.agents/skills/react-best-practices/rules/js-length-check-first.md`
- `.agents/skills/react-best-practices/rules/js-min-max-loop.md`
- `.agents/skills/react-best-practices/rules/js-request-idle-callback.md`
- `.agents/skills/react-best-practices/rules/js-set-map-lookups.md`
- `.agents/skills/react-best-practices/rules/js-tosorted-immutable.md`
- `.agents/skills/react-best-practices/rules/rendering-activity.md`
- `.agents/skills/react-best-practices/rules/rendering-animate-svg-wrapper.md`
- `.agents/skills/react-best-practices/rules/rendering-conditional-render.md`
- `.agents/skills/react-best-practices/rules/rendering-content-visibility.md`
- `.agents/skills/react-best-practices/rules/rendering-hoist-jsx.md`
- `.agents/skills/react-best-practices/rules/rendering-hydration-no-flicker.md`
- `.agents/skills/react-best-practices/rules/rendering-hydration-suppress-warning.md`
- `.agents/skills/react-best-practices/rules/rendering-resource-hints.md`
- `.agents/skills/react-best-practices/rules/rendering-script-defer-async.md`
- `.agents/skills/react-best-practices/rules/rendering-svg-precision.md`
- `.agents/skills/react-best-practices/rules/rendering-usetransition-loading.md`
- `.agents/skills/react-best-practices/rules/rerender-defer-reads.md`
- `.agents/skills/react-best-practices/rules/rerender-dependencies.md`
- `.agents/skills/react-best-practices/rules/rerender-derived-state-no-effect.md`
- `.agents/skills/react-best-practices/rules/rerender-derived-state.md`
- `.agents/skills/react-best-practices/rules/rerender-functional-setstate.md`
- `.agents/skills/react-best-practices/rules/rerender-lazy-state-init.md`
- `.agents/skills/react-best-practices/rules/rerender-memo-with-default-value.md`
- `.agents/skills/react-best-practices/rules/rerender-memo.md`
- `.agents/skills/react-best-practices/rules/rerender-move-effect-to-event.md`
- `.agents/skills/react-best-practices/rules/rerender-no-inline-components.md`
- `.agents/skills/react-best-practices/rules/rerender-simple-expression-in-memo.md`
- `.agents/skills/react-best-practices/rules/rerender-split-combined-hooks.md`
- `.agents/skills/react-best-practices/rules/rerender-transitions.md`
- `.agents/skills/react-best-practices/rules/rerender-use-deferred-value.md`
- `.agents/skills/react-best-practices/rules/rerender-use-ref-transient-values.md`
- `.agents/skills/react-best-practices/rules/server-after-nonblocking.md`
- `.agents/skills/react-best-practices/rules/server-auth-actions.md`
- `.agents/skills/react-best-practices/rules/server-cache-lru.md`
- `.agents/skills/react-best-practices/rules/server-cache-react.md`
- `.agents/skills/react-best-practices/rules/server-dedup-props.md`
- `.agents/skills/react-best-practices/rules/server-hoist-static-io.md`
- `.agents/skills/react-best-practices/rules/server-no-shared-module-state.md`
- `.agents/skills/react-best-practices/rules/server-parallel-fetching.md`
- `.agents/skills/react-best-practices/rules/server-parallel-nested-fetching.md`
- `.agents/skills/react-best-practices/rules/server-serialization.md`
- `.agents/skills/reanimate/LICENSE`
- `.agents/skills/reanimate/SKILL.md`
- `.agents/skills/reanimate/references/analysis.md`
- `.agents/skills/reanimate/references/capture.md`
- `.agents/skills/reanimate/references/implementation.md`
- `.agents/skills/reanimate/references/verify.md`
- `.agents/skills/reanimate/references/webgl.md`
- `.agents/skills/reanimate/scripts/bun.lock`
- `.agents/skills/reanimate/scripts/capture.ts`
- `.agents/skills/reanimate/scripts/compare.ts`
- `.agents/skills/reanimate/scripts/easing.ts`
- `.agents/skills/reanimate/scripts/frames.ts`
- `.agents/skills/reanimate/scripts/gl.ts`
- `.agents/skills/reanimate/scripts/inpage/clock.js`
- `.agents/skills/reanimate/scripts/inpage/gl-hooks.js`
- `.agents/skills/reanimate/scripts/lib.ts`
- `.agents/skills/reanimate/scripts/package.json`
- `.agents/skills/reanimate/scripts/setup.sh`
- `.agents/skills/reanimate/scripts/sheet.ts`
- `.agents/skills/stitch-generate-design/SKILL.md`
- `.agents/skills/stitch-generate-design/examples/enhanced-prompt.md`
- `.agents/skills/stitch-generate-design/references/design-mappings.md`
- `.agents/skills/stitch-generate-design/references/prompt-keywords.md`
- `.agents/skills/stitch-manage-design-system/SKILL.md`
- `.agents/skills/stitch-manage-design-system/reference/tool-schema.md`
- `.agents/skills/supabase-postgres-best-practices/CHANGELOG.md`
- `.agents/skills/supabase-postgres-best-practices/SKILL.md`
- `.agents/skills/supabase-postgres-best-practices/references/_contributing.md`
- `.agents/skills/supabase-postgres-best-practices/references/_sections.md`
- `.agents/skills/supabase-postgres-best-practices/references/_template.md`
- `.agents/skills/supabase-postgres-best-practices/references/advanced-full-text-search.md`
- `.agents/skills/supabase-postgres-best-practices/references/advanced-jsonb-indexing.md`
- `.agents/skills/supabase-postgres-best-practices/references/conn-idle-timeout.md`
- `.agents/skills/supabase-postgres-best-practices/references/conn-limits.md`
- `.agents/skills/supabase-postgres-best-practices/references/conn-pooling.md`
- `.agents/skills/supabase-postgres-best-practices/references/conn-prepared-statements.md`
- `.agents/skills/supabase-postgres-best-practices/references/data-batch-inserts.md`
- `.agents/skills/supabase-postgres-best-practices/references/data-n-plus-one.md`
- `.agents/skills/supabase-postgres-best-practices/references/data-pagination.md`
- `.agents/skills/supabase-postgres-best-practices/references/data-upsert.md`
- `.agents/skills/supabase-postgres-best-practices/references/lock-advisory.md`
- `.agents/skills/supabase-postgres-best-practices/references/lock-deadlock-prevention.md`
- `.agents/skills/supabase-postgres-best-practices/references/lock-short-transactions.md`
- `.agents/skills/supabase-postgres-best-practices/references/lock-skip-locked.md`
- `.agents/skills/supabase-postgres-best-practices/references/monitor-explain-analyze.md`
- `.agents/skills/supabase-postgres-best-practices/references/monitor-pg-stat-statements.md`
- `.agents/skills/supabase-postgres-best-practices/references/monitor-vacuum-analyze.md`
- `.agents/skills/supabase-postgres-best-practices/references/query-composite-indexes.md`
- `.agents/skills/supabase-postgres-best-practices/references/query-covering-indexes.md`
- `.agents/skills/supabase-postgres-best-practices/references/query-index-types.md`
- `.agents/skills/supabase-postgres-best-practices/references/query-missing-indexes.md`
- `.agents/skills/supabase-postgres-best-practices/references/query-partial-indexes.md`
- `.agents/skills/supabase-postgres-best-practices/references/schema-constraints.md`
- `.agents/skills/supabase-postgres-best-practices/references/schema-data-types.md`
- `.agents/skills/supabase-postgres-best-practices/references/schema-foreign-key-indexes.md`
- `.agents/skills/supabase-postgres-best-practices/references/schema-lowercase-identifiers.md`
- `.agents/skills/supabase-postgres-best-practices/references/schema-partitioning.md`
- `.agents/skills/supabase-postgres-best-practices/references/schema-primary-keys.md`
- `.agents/skills/supabase-postgres-best-practices/references/security-privileges.md`
- `.agents/skills/supabase-postgres-best-practices/references/security-rls-basics.md`
- `.agents/skills/supabase-postgres-best-practices/references/security-rls-performance.md`
- `.agents/skills/token-efficiency/CORE.md`
- `.agents/skills/token-efficiency/SKILL.md`
- `.agents/skills/ui-ux-pro-max/SKILL.md`
- `.agents/skills/ui-ux-pro-max/companions/banner-design/SKILL.md`
- `.agents/skills/ui-ux-pro-max/companions/banner-design/references/banner-sizes-and-styles.md`
- `.agents/skills/ui-ux-pro-max/companions/brand/SKILL.md`
- `.agents/skills/ui-ux-pro-max/companions/brand/references/approval-checklist.md`
- `.agents/skills/ui-ux-pro-max/companions/brand/references/asset-organization.md`
- `.agents/skills/ui-ux-pro-max/companions/brand/references/brand-guideline-template.md`
- `.agents/skills/ui-ux-pro-max/companions/brand/references/color-palette-management.md`
- `.agents/skills/ui-ux-pro-max/companions/brand/references/consistency-checklist.md`
- `.agents/skills/ui-ux-pro-max/companions/brand/references/logo-usage-rules.md`
- `.agents/skills/ui-ux-pro-max/companions/brand/references/messaging-framework.md`
- `.agents/skills/ui-ux-pro-max/companions/brand/references/typography-specifications.md`
- `.agents/skills/ui-ux-pro-max/companions/brand/references/update.md`
- `.agents/skills/ui-ux-pro-max/companions/brand/references/visual-identity.md`
- `.agents/skills/ui-ux-pro-max/companions/brand/references/voice-framework.md`
- `.agents/skills/ui-ux-pro-max/companions/brand/scripts/extract-colors.cjs`
- `.agents/skills/ui-ux-pro-max/companions/brand/scripts/inject-brand-context.cjs`
- `.agents/skills/ui-ux-pro-max/companions/brand/scripts/sync-brand-to-tokens.cjs`
- `.agents/skills/ui-ux-pro-max/companions/brand/scripts/tests/test_sync_brand_to_tokens.py`
- `.agents/skills/ui-ux-pro-max/companions/brand/scripts/validate-asset.cjs`
- `.agents/skills/ui-ux-pro-max/companions/brand/templates/brand-guidelines-starter.md`
- `.agents/skills/ui-ux-pro-max/companions/design-system/SKILL.md`
- `.agents/skills/ui-ux-pro-max/companions/design-system/data/slide-backgrounds.csv`
- `.agents/skills/ui-ux-pro-max/companions/design-system/data/slide-charts.csv`
- `.agents/skills/ui-ux-pro-max/companions/design-system/data/slide-color-logic.csv`
- `.agents/skills/ui-ux-pro-max/companions/design-system/data/slide-copy.csv`
- `.agents/skills/ui-ux-pro-max/companions/design-system/data/slide-layout-logic.csv`
- `.agents/skills/ui-ux-pro-max/companions/design-system/data/slide-layouts.csv`
- `.agents/skills/ui-ux-pro-max/companions/design-system/data/slide-strategies.csv`
- `.agents/skills/ui-ux-pro-max/companions/design-system/data/slide-typography.csv`
- `.agents/skills/ui-ux-pro-max/companions/design-system/references/component-specs.md`
- `.agents/skills/ui-ux-pro-max/companions/design-system/references/component-tokens.md`
- `.agents/skills/ui-ux-pro-max/companions/design-system/references/primitive-tokens.md`
- `.agents/skills/ui-ux-pro-max/companions/design-system/references/semantic-tokens.md`
- `.agents/skills/ui-ux-pro-max/companions/design-system/references/states-and-variants.md`
- `.agents/skills/ui-ux-pro-max/companions/design-system/references/tailwind-integration.md`
- `.agents/skills/ui-ux-pro-max/companions/design-system/references/token-architecture.md`
- `.agents/skills/ui-ux-pro-max/companions/design-system/scripts/embed-tokens.cjs`
- `.agents/skills/ui-ux-pro-max/companions/design-system/scripts/fetch-background.py`
- `.agents/skills/ui-ux-pro-max/companions/design-system/scripts/generate-slide.py`
- `.agents/skills/ui-ux-pro-max/companions/design-system/scripts/generate-tokens.cjs`
- `.agents/skills/ui-ux-pro-max/companions/design-system/scripts/html-token-validator.py`
- `.agents/skills/ui-ux-pro-max/companions/design-system/scripts/search-slides.py`
- `.agents/skills/ui-ux-pro-max/companions/design-system/scripts/slide-token-validator.py`
- `.agents/skills/ui-ux-pro-max/companions/design-system/scripts/slide_search_core.py`
- `.agents/skills/ui-ux-pro-max/companions/design-system/scripts/tests/test_validate_tokens.py`
- `.agents/skills/ui-ux-pro-max/companions/design-system/scripts/validate-tokens.cjs`
- `.agents/skills/ui-ux-pro-max/companions/design-system/templates/design-tokens-starter.json`
- `.agents/skills/ui-ux-pro-max/companions/slides/SKILL.md`
- `.agents/skills/ui-ux-pro-max/companions/slides/references/copywriting-formulas.md`
- `.agents/skills/ui-ux-pro-max/companions/slides/references/create.md`
- `.agents/skills/ui-ux-pro-max/companions/slides/references/html-template.md`
- `.agents/skills/ui-ux-pro-max/companions/slides/references/layout-patterns.md`
- `.agents/skills/ui-ux-pro-max/companions/slides/references/slide-strategies.md`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/LICENSE.txt`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/SKILL.md`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/references/canvas-design-system.md`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/references/shadcn-accessibility.md`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/references/shadcn-components.md`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/references/shadcn-theming.md`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/references/tailwind-customization.md`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/references/tailwind-responsive.md`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/references/tailwind-utilities.md`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/scripts/requirements.txt`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/scripts/shadcn_add.py`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/scripts/tailwind_config_gen.py`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/scripts/tests/coverage-ui.json`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/scripts/tests/requirements.txt`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/scripts/tests/test_shadcn_add.py`
- `.agents/skills/ui-ux-pro-max/companions/ui-styling/scripts/tests/test_tailwind_config_gen.py`
- `.agents/skills/ui-ux-pro-max/data/app-interface.csv`
- `.agents/skills/ui-ux-pro-max/data/catalog-summary.json`
- `.agents/skills/ui-ux-pro-max/data/charts.csv`
- `.agents/skills/ui-ux-pro-max/data/colors.csv`
- `.agents/skills/ui-ux-pro-max/data/data-provenance.json`
- `.agents/skills/ui-ux-pro-max/data/google-font-licenses.json`
- `.agents/skills/ui-ux-pro-max/data/google-fonts.csv`
- `.agents/skills/ui-ux-pro-max/data/icons.csv`
- `.agents/skills/ui-ux-pro-max/data/landing.csv`
- `.agents/skills/ui-ux-pro-max/data/motion.csv`
- `.agents/skills/ui-ux-pro-max/data/phosphor-icons-upstream.json`
- `.agents/skills/ui-ux-pro-max/data/products.csv`
- `.agents/skills/ui-ux-pro-max/data/react-performance.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/angular.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/astro.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/avalonia.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/flutter.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/html-tailwind.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/javafx.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/jetpack-compose.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/laravel.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/nextjs.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/nuxt-ui.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/nuxtjs.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/react-native.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/react.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/shadcn.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/svelte.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/swiftui.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/threejs.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/uno.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/uwp.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/vue.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/winui.csv`
- `.agents/skills/ui-ux-pro-max/data/stacks/wpf.csv`
- `.agents/skills/ui-ux-pro-max/data/styles.csv`
- `.agents/skills/ui-ux-pro-max/data/typography.csv`
- `.agents/skills/ui-ux-pro-max/data/ui-reasoning.csv`
- `.agents/skills/ui-ux-pro-max/data/ux-guidelines.csv`
- `.agents/skills/ui-ux-pro-max/scripts/core.py`
- `.agents/skills/ui-ux-pro-max/scripts/design_system.py`
- `.agents/skills/ui-ux-pro-max/scripts/reasoning_contract.py`
- `.agents/skills/ui-ux-pro-max/scripts/search.py`
- `.agents/skills/ui-ux-pro-max/scripts/tests/fixtures/catalogs/google-api.json`
- `.agents/skills/ui-ux-pro-max/scripts/tests/fixtures/catalogs/google-catalog.json`
- `.agents/skills/ui-ux-pro-max/scripts/tests/fixtures/catalogs/google-existing.csv`
- `.agents/skills/ui-ux-pro-max/scripts/tests/fixtures/catalogs/google-metadata.json`
- `.agents/skills/ui-ux-pro-max/scripts/tests/fixtures/catalogs/google-overrides.json`
- `.agents/skills/ui-ux-pro-max/scripts/tests/fixtures/catalogs/icons-curated.csv`
- `.agents/skills/ui-ux-pro-max/scripts/tests/fixtures/catalogs/phosphor-core.json`
- `.agents/skills/ui-ux-pro-max/scripts/tests/fixtures/catalogs/phosphor-package.json`
- `.agents/skills/ui-ux-pro-max/scripts/tests/fixtures/catalogs/phosphor-react-exports.json`
- `.agents/skills/ui-ux-pro-max/scripts/tests/fixtures/catalogs/phosphor-react-package.json`
- `.agents/skills/ui-ux-pro-max/scripts/tests/fixtures/relevance-baseline.json`
- `.agents/skills/ui-ux-pro-max/scripts/tests/fixtures/relevance-cases.json`
- `.agents/skills/ui-ux-pro-max/scripts/tests/fixtures/relevance-thresholds.json`
- `.agents/skills/ui-ux-pro-max/scripts/tests/test_catalog_refresh.py`
- `.agents/skills/ui-ux-pro-max/scripts/tests/test_core.py`
- `.agents/skills/ui-ux-pro-max/scripts/tests/test_core_data_quality.py`
- `.agents/skills/ui-ux-pro-max/scripts/tests/test_data_contracts.py`
- `.agents/skills/ui-ux-pro-max/scripts/tests/test_design_system_mode.py`
- `.agents/skills/ui-ux-pro-max/scripts/tests/test_native_desktop_stack_freshness.py`
- `.agents/skills/ui-ux-pro-max/scripts/tests/test_relevance_evaluator.py`
- `.agents/skills/ui-ux-pro-max/scripts/tests/test_style_taxonomy.py`
- `.agents/skills/ui-ux-pro-max/scripts/tests/test_text_layout_resilience.py`
- `.agents/skills/ui-ux-pro-max/scripts/tests/test_web_stack_freshness.py`
- `.agents/skills/ui-ux-pro-max/scripts/validate_data.py`
- `.agents/skills/visual-depth-materials/SKILL.md`
- `.agents/skills/visual-depth-materials/references/README.md`
- `.agents/skills/visual-depth-materials/references/glass-reflections.md`
- `.agents/skills/visual-depth-materials/references/images/cast-shadow-sculpture.jpg`
- `.agents/skills/visual-depth-materials/references/images/glass-facade-reflection.jpg`
- `.agents/skills/visual-depth-materials/references/images/layered-shade-editor.png`
- `.agents/skills/visual-depth-materials/references/images/open-glass-components-1.png`
- `.agents/skills/visual-depth-materials/references/images/open-glass-components-2.png`
- `.agents/skills/visual-depth-materials/references/images/open-glass-light-direction.png`
- `.agents/skills/visual-depth-materials/references/images/open-glass-liquid-light.png`
- `.agents/skills/visual-depth-materials/references/images/open-glass-looks.png`
- `.agents/skills/visual-depth-materials/references/images/open-glass-materials.png`
- `.agents/skills/visual-depth-materials/references/images/water-reflection-don-khon-clouds.jpg`
- `.agents/skills/visual-depth-materials/references/images/water-reflection-hotel.jpg`
- `.agents/skills/visual-depth-materials/references/images/water-reflection-kinkaku-ji.jpg`
- `.agents/skills/visual-depth-materials/references/images/water-reflection-namdae-stream.jpg`
- `.agents/skills/visual-depth-materials/references/images/water-reflection-pakse-sunset.jpg`
- `.agents/skills/visual-depth-materials/references/layering-and-elevation.md`
- `.agents/skills/visual-depth-materials/references/lighting-and-materials.md`
- `.agents/skills/visual-depth-materials/references/shadows.md`
- `.agents/skills/visual-depth-materials/references/sources.md`
- `.agents/skills/visual-depth-materials/references/upstream/README.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-effects-skill/README.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-effects-skill/SKILL.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-effects-skill/assets/banner.png`
- `.agents/skills/visual-depth-materials/references/upstream/design-effects-skill/assets/banner.svg`
- `.agents/skills/visual-depth-materials/references/upstream/design-effects-skill/examples/banner.html`
- `.agents/skills/visual-depth-materials/references/upstream/design-effects-skill/examples/glass-card.html`
- `.agents/skills/visual-depth-materials/references/upstream/design-effects-skill/plugin.json`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/LICENSE`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/ai-lights/README.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/ai-lights/skill/SKILL.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/ai-lights/skill/assets/template/card.tsx`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/ai-lights/skill/assets/template/engine.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/ai-lights/skill/assets/template/fonts.css`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/ai-lights/skill/assets/template/mask.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/ai-lights/skill/assets/template/params.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/ai-lights/skill/assets/template/runtime/dispose.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/ai-lights/skill/assets/template/runtime/use-pause.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/ai-lights/skill/assets/template/styles.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/ai-lights/skill/assets/template/variants.tsx`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/ai-lights/skill/references/perf.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/ai-lights/skill/scripts/check.mjs`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/blur-glow/README.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/blur-glow/skill/SKILL.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/blur-glow/skill/assets/template/card.tsx`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/blur-glow/skill/assets/template/engine.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/blur-glow/skill/assets/template/fonts.css`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/blur-glow/skill/assets/template/params.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/blur-glow/skill/assets/template/runtime/dispose.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/blur-glow/skill/assets/template/runtime/use-pause.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/blur-glow/skill/assets/template/shaders.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/blur-glow/skill/assets/template/text-mask.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/blur-glow/skill/references/perf.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/blur-glow/skill/scripts/check.mjs`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/color-depth/README.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/color-depth/skill/SKILL.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/color-depth/skill/assets/template/card.tsx`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/color-depth/skill/assets/template/depth-button.tsx`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/color-depth/skill/assets/template/glass-filter.tsx`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/color-depth/skill/assets/template/params.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/color-depth/skill/assets/template/recipes.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/color-depth/skill/assets/template/runtime/use-pause.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/color-depth/skill/assets/template/styles.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/color-depth/skill/references/perf.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/color-depth/skill/scripts/check.mjs`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/README.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/SKILL.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/assets/media/README.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/assets/media/vault/emboss-grunge.webp`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/assets/media/vault/emboss-plaster.webp`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/assets/template/card.tsx`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/assets/template/content-mask.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/assets/template/engine.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/assets/template/fonts.css`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/assets/template/runtime/dispose.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/assets/template/runtime/media.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/assets/template/runtime/use-pause.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/assets/template/shaders.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/assets/template/text-mask.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/references/perf.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/emboss/skill/scripts/check.mjs`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/glass-type/README.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/glass-type/skill/SKILL.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/glass-type/skill/assets/template/card.tsx`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/glass-type/skill/assets/template/engine.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/glass-type/skill/assets/template/fonts.css`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/glass-type/skill/assets/template/params.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/glass-type/skill/assets/template/runtime/dispose.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/glass-type/skill/assets/template/runtime/use-pause.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/glass-type/skill/references/perf.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/glass-type/skill/scripts/check.mjs`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/holo/README.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/holo/skill/SKILL.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/holo/skill/assets/template/card.tsx`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/holo/skill/assets/template/engine.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/holo/skill/assets/template/fonts.css`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/holo/skill/assets/template/params.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/holo/skill/assets/template/runtime/use-pause.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/holo/skill/assets/template/styles.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/holo/skill/assets/template/tile-image.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/holo/skill/assets/template/tilt.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/holo/skill/references/perf.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/holo/skill/scripts/check.mjs`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-metal/README.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-metal/skill/SKILL.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-metal/skill/assets/template/card.tsx`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-metal/skill/assets/template/engine.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-metal/skill/assets/template/fonts.css`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-metal/skill/assets/template/params.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-metal/skill/assets/template/runtime/dispose.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-metal/skill/assets/template/runtime/use-pause.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-metal/skill/assets/template/shaders.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-metal/skill/assets/template/text-mask.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-metal/skill/references/perf.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-metal/skill/scripts/check.mjs`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-ui/README.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-ui/skill/SKILL.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-ui/skill/assets/template/card.tsx`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-ui/skill/assets/template/engine.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-ui/skill/assets/template/fonts.css`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-ui/skill/assets/template/group.tsx`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-ui/skill/assets/template/marching-squares.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-ui/skill/assets/template/params.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-ui/skill/assets/template/runtime/use-pause.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-ui/skill/assets/template/scenes.tsx`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-ui/skill/assets/template/sdf.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-ui/skill/references/perf.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/liquid-ui/skill/scripts/check.mjs`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/slide-stack/README.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/slide-stack/skill/SKILL.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/slide-stack/skill/assets/template/card.tsx`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/slide-stack/skill/assets/template/engine.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/slide-stack/skill/assets/template/fonts.css`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/slide-stack/skill/assets/template/params.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/slide-stack/skill/assets/template/runtime/use-pause.ts`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/slide-stack/skill/references/perf.md`
- `.agents/skills/visual-depth-materials/references/upstream/design-how/vault/slide-stack/skill/scripts/check.mjs`
- `.agents/skills/visual-depth-materials/references/upstream/merged-principles.md`
- `.agents/skills/visual-depth-materials/references/upstream/previews/design-effects-skill/banner-demo.png`
- `.agents/skills/visual-depth-materials/references/upstream/previews/design-effects-skill/glass-card-demo.png`
- `.agents/skills/visual-depth-materials/references/upstream/previews/design-how/color-depth.png`
- `.agents/skills/visual-depth-materials/references/upstream/previews/design-how/emboss.png`
- `.agents/skills/visual-depth-materials/references/upstream/previews/design-how/glass-type.png`
- `.agents/skills/visual-depth-materials/references/verification.md`
- `.agents/skills/web-design-guidelines/SKILL.md`
- `.agents/skills/web-design-guidelines/references/command.md`

</details>

<details>
<summary>Codex project agents (5 files)</summary>

- `.codex/agents/impeccable_asset_producer.toml`
- `.codex/agents/impeccable_documenter.toml`
- `.codex/agents/impeccable_finish_reviewer.toml`
- `.codex/agents/impeccable_manual_edit_applier.toml`
- `.codex/agents/impeccable_motion_reviewer.toml`

</details>

<details>
<summary>GitHub configuration (2 files)</summary>

- `.github/dependabot.yml`
- `.github/workflows/ci.yml`

</details>

<details>
<summary>Database (1 files)</summary>

- `database/001_player_snapshots.sql`

</details>

<details>
<summary>Brainstorm notes (1 file)</summary>

- `brainstorms/2026-12-31-fm-space-visual-depth-materials-skill.md`

</details>

<details>
<summary>Documentation (11 files)</summary>

- `docs/audits/audit.md`
- `docs/brand-guidelines.md`
- `docs/brand-sheet.html`
- `docs/blackpool-side-business-summary.pdf`
- `docs/data-and-launch.md`
- `docs/development-notes/latest.md`
- `docs/repo-map.md`
- `docs/screenshots/ipad-portrait-profile.png`
- `docs/screenshots/ipad-portrait-search.png`
- `docs/screenshots/phone-profile.png`
- `docs/screenshots/phone-search.png`

</details>

<details>
<summary>Public media and fonts (19 files)</summary>

- `public/fonts/jakarta-bold.ttf`
- `public/fonts/jakarta.ttf`
- `public/fonts/jetbrainsmono-license.txt`
- `public/fonts/mono.ttf`
- `public/fonts/plusjakartasans-license.txt`
- `public/fonts/rajdhani-license.txt`
- `public/fonts/rajdhani.ttf`
- `public/football/ball-mobile.jpg`
- `public/football/ball.jpg`
- `public/football/honey-desktop.svg`
- `public/football/honey-mobile.svg`
- `public/football/kickoff-mobile.mp4`
- `public/football/kickoff.jpg`
- `public/football/kickoff.mp4`
- `public/football/squad.webp`
- `public/football/stadium-mobile.webp`
- `public/football/stadium.webp`
- `public/football/touchline-mobile.webp`
- `public/football/touchline.webp`

</details>

<details>
<summary>Project scripts (1 files)</summary>

- `scripts/import.mjs`

</details>

<details>
<summary>Application source (23 files)</summary>

- `src/app/[info]/page.tsx`
- `src/app/error.tsx`
- `src/app/layout.tsx`
- `src/app/not-found.tsx`
- `src/app/page.tsx`
- `src/app/player-sitemaps/[page]/route.ts`
- `src/app/players/[edition]/[update]/[id]/page.tsx`
- `src/app/robots.ts`
- `src/app/sitemap.xml/route.ts`
- `src/app/style.css`
- `src/components/ui/glass-button.css`
- `src/components/ui/glass-button.tsx`
- `src/features/players/catalog.ts`
- `src/features/players/charts.tsx`
- `src/features/players/demo-scouting.ts`
- `src/features/players/import-schema.ts`
- `src/features/players/motion.tsx`
- `src/features/players/scoring.ts`
- `src/features/players/search-form.tsx`
- `src/features/players/search.ts`
- `src/server/fixtures.ts`
- `src/server/players.ts`
- `src/server/sitemap.ts`

</details>

<details>
<summary>Tests (4 files)</summary>

- `tests/browser.mjs`
- `tests/filters.test.mjs`
- `tests/import.test.mjs`
- `tests/scoring.test.mjs`

</details>

<details>
<summary>Root configuration and entry files (12 files)</summary>

- `.gitignore`
- `AGENTS.md`
- `README.md`
- `cloud-refresh-test.txt`
- `eslint.config.mjs`
- `example.txt`
- `next.config.ts`
- `package-lock.json`
- `package.json`
- `postcss.config.mjs`
- `skills-lock.json`
- `tsconfig.json`

</details>
