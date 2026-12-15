# Air Robotics Website

Main website and unified documentation hub for **Air Robotics** ([air-robotics.ai](https://air-robotics.ai)), built with Astro + Starlight.

## Workspace Layout

- `site/` — Main Astro + Starlight website (`@air-robotics/site`)
- `packages/theme/` — Shared Air Robotics theme package (`@air-robotics/docs-theme`)
- `infra/` — AWS Terraform infrastructure ([infra/README.md](infra/README.md))
- `.github/` — GitHub Actions CI/CD workflows ([.github/README.md](.github/README.md))
- `scripts/` — Build-time multi-repo docs aggregation scripts (Phase 5)
- `specs/` — Project constitution (`mission.md`, `tech-stack.md`, `roadmap.md`) and dated feature specs

## Prerequisites

- Node.js 22 LTS (see `.nvmrc`)
- `pnpm` 10+

## Commands

Run from the repository root:

```bash
# Install workspace dependencies
pnpm install

# Sync robot docs from Git repositories (robots.yaml) and start the local dev server
pnpm install && pnpm sync:docs && pnpm dev

# Or sync from local repository paths (localPath in robots.yaml) and start dev
pnpm install && pnpm sync:docs:local && pnpm dev

# Run Biome lint & format check
pnpm lint

# Auto-format with Biome
pnpm format

# Run Astro & TypeScript strict checks
pnpm check

# Build static production output to site/dist/
pnpm build

# Run automated multi-repo docs aggregation test
pnpm test:aggregation
```

> **Note:**
> - `pnpm sync:docs` clones from the Git repositories defined in `robots.yaml` (used by all CI/CD builds; set `ROBOTS_READ_TOKEN` or `GITHUB_TOKEN` for private repositories).
> - `pnpm sync:docs:local` is for local development only and copies from each robot's `localPath` instead of cloning.
>
> Both populate `site/src/content/docs/docs/`, `site/public/robots/`, and `site/src/generated/`. Run one of them before `pnpm dev` or `pnpm build` when testing aggregated robot documentation locally.
