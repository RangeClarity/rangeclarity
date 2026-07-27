# Prompt for Claude Code

Read `01_MASTER_REVIEW_PROMPT.md` in full and inspect every file under `mockups/` in numerical order. If a RangeClarity repository is available in the surrounding workspace, inspect it before reaching conclusions.

Execute the master review independently. Do not read a Codex review or any prior arbitration output.

Adopt an especially adversarial bias toward:

- whether the UI promises data or causal knowledge the system cannot honestly produce;
- point-in-time data, licensing, estimates, transcripts, analyst research and source-display rights;
- the difference between a deterministic workflow and unnecessary multi-agent complexity;
- state, event time, corrections, versioning, evidence lineage and abstention;
- the smallest credible production architecture and end-to-end vertical slice;
- what in the existing repository is real, mocked, hard-coded, reusable or misleading;
- operational cost, latency, evals, observability and failure recovery.

Do not reward architectural sophistication by itself. Prefer the simplest architecture that can prove or disprove the product thesis. Do not modify source code or begin implementation. Return the complete response in Hebrew using the exact output structure required by the master prompt.
