# Build Verification

This document describes the npm scripts defined in `package.json`. It is kept
in sync with the runtime configuration by `scripts/check_build_doc.py`, which
asserts that every script name in `package.json` is mentioned here.

## npm scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `next dev` | Start the Next.js development server with hot reloading. |
| `build` | `next build` | Produce an optimized production build of the app. |
| `start` | `next start` | Serve the production build created by `build`. |
| `lint` | `eslint .` | Run ESLint across the repository to catch style and correctness issues. |
| `typecheck` | `tsc --noEmit` | Type-check the codebase with the TypeScript compiler without emitting output. |
