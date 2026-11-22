# Graph Report - vyomnix-cms-frontend  (2026-11-21)

## Corpus Check
- 64 files · ~99,010 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 19 file(s) not represented in the graph (top: (none) 15, .css 3, .ico 1)

## Summary
- 428 nodes · 748 edges · 25 communities (20 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d7403be6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- content/api.ts
- site.tsx
- package.json
- LoginForm.tsx
- What You Must Do When Invoked
- notices/page.tsx
- admins/page.tsx
- react
- components.json
- compilerOptions
- demo-school/page.tsx
- dependencies
- generate-brand-assets.mjs
- postcss.config.mjs
- devDependencies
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

## God Nodes (most connected - your core abstractions)
1. `TypePage()` - 23 edges
2. `react` - 21 edges
3. `next` - 20 edges
4. `useAuthStore` - 18 edges
5. `NoticesPage()` - 16 edges
6. `compilerOptions` - 16 edges
7. `Button()` - 14 edges
8. `What You Must Do When Invoked` - 12 edges
9. `/graphify` - 10 edges
10. `LoginForm()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `Step 2 - Detect files` --references--> `image()`  [INFERRED]
  .codex/skills/graphify/SKILL.md → src/app/demo-sites/site.tsx
- `upload()` --calls--> `uploadAsset()`  [EXTRACTED]
  src/app/(app)/notices/page.tsx → src/features/content/api.ts
- `AdminsPage()` --calls--> `useAuthStore`  [EXTRACTED]
  src/app/(app)/admins/page.tsx → src/features/auth/store.ts
- `addImage()` --calls--> `uploadAsset()`  [EXTRACTED]
  src/app/(app)/content/[typeId]/page.tsx → src/features/content/api.ts
- `handleLogout()` --calls--> `logout()`  [EXTRACTED]
  src/app/(app)/dashboard/page.tsx → src/features/auth/services.ts

## Import Cycles
- None detected.

## Communities (25 total, 5 thin omitted)

### Community 0 - "content/api.ts"
Cohesion: 0.10
Nodes (36): TypePage(), addImage(), choose(), publish(), save(), setValue(), validateForm(), Asset (+28 more)

### Community 1 - "site.tsx"
Cohesion: 0.11
Nodes (17): Step 2 - Detect files, dynamic, metadata, dynamic, metadata, src_app_demo_sites_demo_sites_module, config, ContactForm() (+9 more)

### Community 2 - "package.json"
Cohesion: 0.06
Nodes (34): eslintConfig, allowScripts, sharp@0.34.5, unrs-resolver@1.11.1, name, private, scripts, brand:assets (+26 more)

### Community 3 - "LoginForm.tsx"
Cohesion: 0.06
Nodes (40): axios, zod, SignupPage(), submit(), src_app_globals, metadata, apiClient, errorCodeFromStatus() (+32 more)

### Community 4 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (23): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+15 more)

### Community 5 - "notices/page.tsx"
Cohesion: 0.14
Nodes (26): InboxPage(), remove(), save(), empty, NoticesPage(), choose(), publish(), save() (+18 more)

### Community 6 - "admins/page.tsx"
Cohesion: 0.18
Nodes (22): AdminsPage(), submit(), emptyPage, slugFromText(), AdminPasswordReset(), submit(), OwnPasswordChange(), submit() (+14 more)

### Community 7 - "react"
Cohesion: 0.09
Nodes (30): nextConfig, lucide-react, next, react, NewContentModelPage(), submit(), ContentPage(), rotateKey() (+22 more)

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

### Community 14 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, babel-plugin-react-compiler, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, tw-animate-css, @types/node (+3 more)

### Community 15 - "graphify reference: extra exports and benchmark"
Cohesion: 0.22
Nodes (8): graphify reference: extra exports and benchmark, Step 6b - Wiki (only if --wiki flag), Step 7 - Neo4j export (only if --neo4j or --neo4j-push flag), Step 7a - FalkorDB export (only if --falkordb or --falkordb-push flag), Step 7b - SVG export (only if --svg flag), Step 7c - GraphML export (only if --graphml flag), Step 7d - MCP server (only if --mcp flag), Step 8 - Token reduction benchmark (only if total_words > 5000)

### Community 16 - "graphify reference: query, path, explain"
Cohesion: 0.33
Nodes (5): For /graphify explain, For /graphify path, graphify reference: query, path, explain, Step 0 — Constrained query expansion (REQUIRED before traversal), Step 1 — Traversal

### Community 17 - "CREDITS.md"
Cohesion: 0.40
Nodes (3): Demo photo credits, Public demo website, Vinyas web admin

### Community 18 - "graphify reference: add a URL and watch a folder"
Cohesion: 0.50
Nodes (3): For /graphify add, For --watch, graphify reference: add a URL and watch a folder

### Community 19 - "graphify reference: commit hook and native CLAUDE.md integration"
Cohesion: 0.50
Nodes (3): For git commit hook, For native CLAUDE.md integration, graphify reference: commit hook and native CLAUDE.md integration

### Community 20 - "graphify reference: incremental update and cluster-only"
Cohesion: 0.50
Nodes (3): For --cluster-only, For --update (incremental re-extraction), graphify reference: incremental update and cluster-only

## Knowledge Gaps
- **171 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+166 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 210 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `react` to `content/api.ts`, `site.tsx`, `package.json`, `LoginForm.tsx`, `admins/page.tsx`, `demo-school/page.tsx`?**
  _High betweenness centrality (0.240) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `content/api.ts`, `site.tsx`, `package.json`, `LoginForm.tsx`, `notices/page.tsx`, `admins/page.tsx`, `demo-school/page.tsx`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `TypePage()` (e.g. with `publish()` and `save()`) actually correct?**
  _`TypePage()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `NoticesPage()` (e.g. with `publish()` and `save()`) actually correct?**
  _`NoticesPage()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _171 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `content/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10359408033826638 - nodes in this community are weakly interconnected._
- **Should `site.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10666666666666667 - nodes in this community are weakly interconnected._