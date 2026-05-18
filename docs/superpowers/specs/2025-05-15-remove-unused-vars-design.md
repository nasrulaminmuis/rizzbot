# Design Spec - Remove Unused Variables in Plugins

## Goal
Remove 75+ unused variable warnings identified by ESLint in the following directories:
- `plugins/OWNER`
- `plugins/TOOLS`
- `plugins/PUSHKONTAK`
- `plugins/STORE`

## Approach
1.  **Imports**: Remove unused named imports. if an entire import becomes unused, remove the line.
2.  **Variables**: Remove unused `const`/`let` declarations. If the assignment has side effects (e.g., `const data = await sideEffect()`), keep the side effect but remove the variable binding (e.g., `await sideEffect()`).
3.  **Function Parameters**: If a function parameter is unused and it's not a required part of a fixed signature (like a plugin handler), remove it. If it's part of a fixed signature, prefix it with `_` to satisfy ESLint.
4.  **Destructuring**: If a variable is unused in a destructuring pattern, remove it from the pattern.

## Implementation Plan
1.  Process files sequentially.
2.  Verify each change with `npx eslint@8.57.0 <file>`.
3.  Ensure no regressions in functionality.

## Risk Assessment
- **Side Effects**: Removing a variable assignment that calls a function with side effects could break the bot. I will ensure side effects are preserved.
- **Fixed Signatures**: Removing parameters from plugin handlers might break the caller if it expects a certain number of arguments (though JS usually doesn't care about extra arguments, the handler might be called with specific objects).

## Success Criteria
- ESLint report for these folders shows 0 `no-unused-vars` warnings.
- The bot still functions as expected.
