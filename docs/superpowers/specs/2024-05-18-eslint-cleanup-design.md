# Design Doc: 100% ESLint Warning Cleanup

## Goal
Reach a state where `npx eslint@8 .` returns zero errors and zero warnings.

## Scope
All files in the project, with priority on `handle/` and `plugins/`.

## Architecture
- **Source of Truth:** `eslint_report.json` generated at the start.
- **Cleanup Strategy:** 
  - Remove unused imports.
  - Remove unused variables (local, parameters, destructured).
  - Fix other minor warnings (ueless escapes, empty blocks).
- **Verification:** 
  - Per-file check after modification.
  - Final full-project check.

## Approaches
1. **Manual Surgical Cleanup:** Iterative processing by the main agent.
2. **Subagent Batch Cleanup:** Delegation of high-density directories to subagents.

## Recommendation
Use **Subagent Batch Cleanup** for the major directories (`handle/`, `plugins/`) to maximize efficiency, followed by a final manual pass for any remaining warnings.

## Implementation Plan
1. Generate a master list of files with warnings.
2. Dispatch subagents for each major directory.
3. Verify each subagent's work.
4. Manually fix any leftover warnings in `lib/` or root files.
5. Final verification with `npx eslint@8 .`.
