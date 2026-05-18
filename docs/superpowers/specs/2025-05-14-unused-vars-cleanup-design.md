# Unused Variable Cleanup Design - Plugins

**Date:** 2025-05-14
**Topic:** Cleanup of `no-unused-vars` warnings in specific plugin directories.

## Goal
Reduce the total warning count by 142 (specifically targeting 5 folders) to improve codebase health and maintainability.

## Target Directories
- `plugins/KERANG AJAIB`
- `plugins/OWNER`
- `plugins/TOOLS`
- `plugins/PUSHKONTAK`
- `plugins/STORE`

## Approach
1. **Surgical Deletion:** Remove variable declarations that are entirely unused.
2. **Parameter Cleanup:** Remove unused function parameters if they are at the end of the argument list.
3. **Prefixing:** Prefix required but unused parameters/variables with `_` (e.g., `_sender`) if they must remain for signature consistency or destructuring.
4. **Import Cleanup:** Remove unused required modules.

## Success Criteria
- Zero `no-unused-vars` warnings in the target directories.
- All plugins still function as expected (verified via syntax check/linting).

## Proposed Implementation Plan
The implementation will be broken down by folder to keep changes manageable and verifiable.
