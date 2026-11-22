# Graph Report - vyomnix-cms-frontend  (2026-11-22)

## Corpus Check
- 70 files · ~102,542 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 19 file(s) not represented in the graph (top: (none) 15, .css 3, .ico 1)

## Summary
- 468 nodes · 843 edges · 26 communities (21 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7ba03593`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- services.ts
- next
- content/api.ts
- package.json
- workflow/api.ts
- site.tsx
- admins/page.tsx
- What You Must Do When Invoked
- components.json
- compilerOptions
- demo-school/page.tsx
- dependencies
- generate-brand-assets.mjs
- LoginForm.tsx
- graphify reference: extra exports and benchmark
- graphify reference: query, path, explain
- CREDITS.md
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- AGENTS.md
- extraction-spec.md
- postcss.config.mjs
- api-keys/page.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 25 edges
2. `TypePage()` - 23 edges
3. `next` - 21 edges
4. `Button()` - 18 edges
5. `useAuthStore` - 18 edges
6. `NoticesPage()` - 16 edges
7. `compilerOptions` - 16 edges
8. `graph()` - 13 edges
9. `listTypes()` - 12 edges
10. `What You Must Do When Invoked` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Step 2 - Detect files` --references--> `image()`  [INFERRED]
  .codex/skills/graphify/SKILL.md → src/app/demo-sites/site.tsx
- `upload()` --calls--> `uploadAsset()`  [EXTRACTED]
  src/app/(app)/notices/page.tsx → src/features/content/api.ts
- `AdminsPage()` --calls--> `useAuthStore`  [EXTRACTED]
  src/app/(app)/admins/page.tsx → src/features/auth/store.ts
- `addImage()` --calls--> `uploadAsset()`  [EXTRACTED]
  src/app/(app)/content/[typeId]/page.tsx → src/features/content/api.ts
- `NewContentModelPage()` --calls--> `listTypes()`  [EXTRACTED]
  src/app/(app)/content/new/page.tsx → src/features/content/api.ts

## Import Cycles
- None detected.

## Communities (26 total, 5 thin omitted)

### Community 0 - "services.ts"
Cohesion: 0.09
Nodes (31): axios, zustand, AuthLayout(), SignupPage(), submit(), src_app_globals, metadata, apiClient (+23 more)

### Community 1 - "next"
Cohesion: 0.09
Nodes (24): nextConfig, lucide-react, next, ContentPage(), Template, TemplateGalleryPage(), install(), DashboardPage() (+16 more)

### Community 2 - "content/api.ts"
Cohesion: 0.08
Nodes (47): react, NewContentModelPage(), submit(), TypePage(), addImage(), choose(), publish(), save() (+39 more)

### Community 3 - "package.json"
Cohesion: 0.05
Nodes (38): eslintConfig, allowScripts, sharp@0.34.5, unrs-resolver@1.11.1, devDependencies, babel-plugin-react-compiler, eslint, eslint-config-next (+30 more)

### Community 4 - "workflow/api.ts"
Cohesion: 0.13
Nodes (25): InboxPage(), remove(), save(), NoticesPage(), choose(), publish(), save(), update() (+17 more)

### Community 5 - "site.tsx"
Cohesion: 0.11
Nodes (17): Step 2 - Detect files, dynamic, metadata, dynamic, metadata, src_app_demo_sites_demo_sites_module, config, ContactForm() (+9 more)

### Community 6 - "admins/page.tsx"
Cohesion: 0.09
Nodes (36): AdminsPage(), submit(), emptyPage, slugFromText(), availableFeatures, dateAfter(), emptyPlan, featureLabels (+28 more)

### Community 7 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (23): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+15 more)

### Community 8 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 9 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 10 - "demo-school/page.tsx"
Cohesion: 0.16
Nodes (14): ContactForm(), empty, FormValues, src_app_demo_school_demo_school_module, DemoSchoolPage(), dynamic, loadPublished(), metadata (+6 more)

### Community 11 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, axios, class-variance-authority, clsx, framer-motion, lucide-react, next, @radix-ui/react-slot (+5 more)

### Community 12 - "generate-brand-assets.mjs"
Cohesion: 0.17
Nodes (10): ref_node_fs, ref_node_path, ref_node_url, ref_sharp, brand, header, iconData, icoSizes (+2 more)

### Community 13 - "LoginForm.tsx"
Cohesion: 0.12
Nodes (18): clsx, tailwind-merge, zod, isApiError(), getErrorMessage(), src_common_utils_index_cn, src_common_utils_index_geterrormessage, cn() (+10 more)

### Community 14 - "graphify reference: extra exports and benchmark"
Cohesion: 0.22
Nodes (8): graphify reference: extra exports and benchmark, Step 6b - Wiki (only if --wiki flag), Step 7 - Neo4j export (only if --neo4j or --neo4j-push flag), Step 7a - FalkorDB export (only if --falkordb or --falkordb-push flag), Step 7b - SVG export (only if --svg flag), Step 7c - GraphML export (only if --graphml flag), Step 7d - MCP server (only if --mcp flag), Step 8 - Token reduction benchmark (only if total_words > 5000)

### Community 15 - "graphify reference: query, path, explain"
Cohesion: 0.33
Nodes (5): For /graphify explain, For /graphify path, graphify reference: query, path, explain, Step 0 — Constrained query expansion (REQUIRED before traversal), Step 1 — Traversal

### Community 16 - "CREDITS.md"
Cohesion: 0.40
Nodes (3): Demo photo credits, Public demo website, Vinyas web admin

### Community 17 - "graphify reference: add a URL and watch a folder"
Cohesion: 0.50
Nodes (3): For /graphify add, For --watch, graphify reference: add a URL and watch a folder

### Community 18 - "graphify reference: commit hook and native CLAUDE.md integration"
Cohesion: 0.50
Nodes (3): For git commit hook, For native CLAUDE.md integration, graphify reference: commit hook and native CLAUDE.md integration

### Community 19 - "graphify reference: incremental update and cluster-only"
Cohesion: 0.50
Nodes (3): For --cluster-only, For --update (incremental re-extraction), graphify reference: incremental update and cluster-only

### Community 25 - "api-keys/page.tsx"
Cohesion: 0.42
Nodes (9): ApiKeysPage(), act(), create(), date(), ApiKeyRecord, createApiKey(), deleteApiKey(), listApiKeys() (+1 more)

## Knowledge Gaps
- **179 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+174 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 223 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `services.ts`, `content/api.ts`, `package.json`, `site.tsx`, `admins/page.tsx`, `demo-school/page.tsx`, `LoginForm.tsx`?**
  _High betweenness centrality (0.215) - this node is a cross-community bridge._
- **Why does `react` connect `content/api.ts` to `services.ts`, `next`, `package.json`, `workflow/api.ts`, `site.tsx`, `admins/page.tsx`, `demo-school/page.tsx`, `LoginForm.tsx`, `api-keys/page.tsx`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `TypePage()` (e.g. with `publish()` and `save()`) actually correct?**
  _`TypePage()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _179 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `services.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08585858585858586 - nodes in this community are weakly interconnected._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.0873015873015873 - nodes in this community are weakly interconnected._
- **Should `content/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08302485457429931 - nodes in this community are weakly interconnected._