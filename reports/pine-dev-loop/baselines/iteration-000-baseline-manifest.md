# Baseline Snapshot Manifest — Iteration 000

Closes **PROC-001** (target Pine file was untracked; a baseline copy is required so STATE 7 static
validation can diff a future approved patch against a known-good base).

## Snapshot

| Field | Value |
|-------|-------|
| Source file | `pine/rangeclarity_beta_demo.pine` |
| Snapshot file | `reports/pine-dev-loop/baselines/iteration-000-rangeclarity_beta_demo.pine` |
| Timestamp (UTC) | `2026-07-01T14:35:28Z` |
| Repo | `C:\Users\USER\Claude\Projects\RangeClarity` |
| Branch | `landing-mobile-cta-polish` |
| Source tracked in git? | **Untracked** (`?? pine/rangeclarity_beta_demo.pine`) |
| Line count | `760` |
| Size (bytes) | `42817` |
| SHA-256 | `99b57f4f03410b73d979c5ad171729dca50b8796994b365313175ec5f7cf411b` |
| MD5 | `ce8ca57a7b20ef87cc52d993404fd300` |
| Snapshot integrity | SHA-256 of snapshot **matches** source — byte-identical copy verified ✔ |

## Notes

- **No Pine patch implemented.** This is a read-and-copy snapshot only; the source file was not edited.
- **Score logic untouched.** No change to `clearMin` / `watchMin` / `slopeMin` / `cap*` / `clearVeto` /
  `rcScore` / `rcState`.
- The snapshot is the diff base for the next approved implementation iteration. Recommended verification
  before any future patch:
  ```
  diff -u reports/pine-dev-loop/baselines/iteration-000-rangeclarity_beta_demo.pine pine/rangeclarity_beta_demo.pine
  # or:
  sha256sum -c <<< "99b57f4f03410b73d979c5ad171729dca50b8796994b365313175ec5f7cf411b  reports/pine-dev-loop/baselines/iteration-000-rangeclarity_beta_demo.pine"
  ```
- No commit, no push, no staging performed. Snapshot lives under `reports/pine-dev-loop/baselines/`
  (allowed output), untracked like the rest of the loop artifacts.

## Provenance
Created by the RC-1 Pine Development Loop (STATE 7 support). See
`docs/pine-dev-loop/rc1-pine-development-loop.md` and `reports/pine-dev-loop/iteration-000-baseline.md`.
