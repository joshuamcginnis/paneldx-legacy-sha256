# paneldx

**Run the panel before you ship.**

paneldx is a versioned clinical eval pack + thin harness: synthetic PHI-free patient cases,
clinician-style rubrics, and named failure taxonomies — plugged into the eval runner and
observability stack you already run, with a per-slice pass/fail gate on every PR.

Status: early development (M0 scaffold). See `packs/clinical-notes` for the first panel.

## Layout

- `packages/core` — pack schema (zod → JSON Schema), validation
- `packages/cli` — `paneldx` CLI (`validate`, `run`, `generate`, `cases`)
- `packs/` — versioned eval packs (content; semvered independently)
- `examples/demo-sut` — reference system-under-test for local + mutation testing
- `apps/` — dashboard (later milestone)

## Dev

Requires Node 24+ (dev; native TS execution) and pnpm 12.

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm test
```
