# ESLint Cleanup Design - 2025-03-05

## Goal
Fix all 83 ESLint issues (2 errors, 81 warnings) in the `rizzbot` project.

## Scope
- **Parsing Errors (2):**
    - `plugins/OWNER/add limit.js`
    - `plugins/OWNER/add money.js`
- **Unused Variables (81):**
    - Spread across multiple files in `handle/`, `lib/`, and `plugins/`.

## Proposed Approaches

### 1. Fixing Parsing Errors
Remove the duplicate code appended at the end of `add limit.js` and `add money.js`. This code is redundant and incorrectly formatted, causing the "Unexpected token :" error.

### 2. Fixing Unused Variables (`no-unused-vars`)
Following the user's preference to "Remove Entirely":

- **Unused Imports:** Remove the entire import line if all imported members are unused, or remove specific members from named imports.
- **Unused Destructuring:** Remove the unused variable names from the destructuring objects or arrays.
- **Unused Function Parameters:** Remove unused parameters from function signatures, especially in `handle(sock, m, messenger)` where `messenger` or `sock` might be unused.
- **Unused Variables/Constants:** Delete the variable declaration if it's not being used.

## Validation Strategy
- Run `npm run lint` (or the equivalent ESLint command) after every few files to ensure the issue count is decreasing.
- Ensure no new errors are introduced.
- Verify that the bot still starts and basic commands work (if possible).

## Detailed Plan (High Level)
1. Fix parsing errors in `add limit.js` and `add money.js` (Done in research phase, but will include in plan for completeness).
2. Process files in `handle/` directory.
3. Process files in `lib/` directory.
4. Process files in `plugins/` directory.
5. Final lint check.
