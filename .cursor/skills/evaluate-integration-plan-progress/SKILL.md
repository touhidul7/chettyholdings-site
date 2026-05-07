---
title: evaluate-integration-plan-progress
artifact_type: skill
status: active
priority: medium
last_reviewed: 2026-05-01
applies_to:
  - cursor-agents
  - pada-guidance
tags:
  - skills
  - integration
  - planning
classification: internal
version: 1.0.0
name: evaluate-integration-plan-progress
description: Evaluates implementation progress against an integration plan by reviewing the plan and relevant repository files, then reporting completion percentage, evidence, and next steps. Use when the user asks to assess plan execution, audit integration status, or identify remaining implementation work.
---
# Evaluate Integration Plan Progress

## Process

1. **Confirm the integration plan source**
   - If the user did not provide a plan file path or filename, ask for it first.
   - If the user says they do not have a plan file, stop and state that no evaluation can be run without a plan document.
   - If a path is provided but the file does not exist, report that it was not found and stop.

2. **Read and normalize plan tasks**
   - Read the plan file and extract concrete tasks/checkpoints.
   - Convert vague items into observable checks (files, symbols, tests, commands, behavior) before evaluating.
   - If the plan has no actionable checkpoints, return that the plan is not evaluable and stop.

3. **Map plan tasks to repository evidence**
   - Identify relevant files and code paths for each checkpoint.
   - Gather direct evidence from code, tests, configs, docs, and commit history only when needed.
   - Do not assume completion from intent; require observable evidence.

4. **Score completion**
   - Mark each checkpoint as:
     - `completed` (clear evidence found),
     - `partial` (some evidence, but incomplete or unverified),
     - `not_started` (no supporting evidence),
     - `blocked` (cannot evaluate due to missing dependencies/context).
   - Provide an overall completion estimate:
     - By default: completed checkpoints / total checkpoints (percentage).
     - Note when weighting is approximate (for uneven task sizes).

5. **Return a structured assessment**
   - Include:
     - Plan file evaluated.
     - Overall completion percentage.
     - Per-checkpoint status with brief evidence.
     - Gaps/risks discovered during review.
     - Clear next steps, ordered by priority.
   - If all checkpoints are completed, explicitly state that no further implementation steps are required.

## Output Template

Use this format for responses:

- **Plan**: `<path/to/plan-file>`
- **Overall completion**: `<N>%` (`<completed>/<total>` checkpoints)
- **Checkpoint review**:
  - `<checkpoint>` — `<completed|partial|not_started|blocked>` — `<evidence summary>`
- **Gaps / risks**:
  - `<risk or unknown>`
- **Next steps**:
  - `<highest-priority remaining action>`

## Guardrails

- Never fabricate progress; cite only observed evidence.
- If the plan file is missing or unavailable, do not continue with repository analysis.
- Prefer concise, verifiable claims over broad narrative summaries.
