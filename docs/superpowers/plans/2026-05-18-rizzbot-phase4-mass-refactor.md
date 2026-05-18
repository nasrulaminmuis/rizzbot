# Rizzbot Phase 4: Mass Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Systematically resolve 269 pre-existing linting issues across the Rizzbot codebase to improve stability, readability, and performance.

**Architecture:** We will use a combination of automated lint fixing and manual surgical edits. We will prioritize structural issues (empty blocks, unreachable code) before moving to cosmetic and noise reduction (unused variables). Validation is done via ESLint after every task.

**Tech Stack:** Node.js (ESM), ESLint.

---

### Task 1: Automated Formatting & Whitespace Cleanup
Resolve irregular whitespaces and minor formatting issues using ESLint's auto-fix capability.

**Files:**
- Modify: Multiple files across the project.

- [ ] **Step 1: Run ESLint auto-fix**
Run: `npx eslint@8 . --fix || true`
Expected: Automated resolution of whitespace and some simple escape character issues.

- [ ] **Step 2: Verify remaining errors**
Run: `npx eslint@8 .`
Expected: A reduced count of errors (focusing now on structural issues that --fix cannot handle).

### Task 2: Resolve Structural Issues (Empty Blocks & Unreachable Code)
Manually address empty blocks and unreachable code which can hide bugs or indicate dead logic.

**Files:**
- Modify: `handle/GAMES/*.js`, `handle/MODE ON/handler.js`, `lib/connection.js`, `lib/scheduled.js`, `lib/badword.js`, etc.

- [ ] **Step 1: Fix Empty Blocks**
Identify empty `catch` or `if` blocks. Add a comment `// No-op` or a log message if the empty block is intentional. If it's a useless `try-catch` wrapper, remove the wrapper.
Example for `lib/badword.js`:
```javascript
// Change:
try { return await next() } catch (e) { throw e }
// To:
return await next()
```

- [ ] **Step 2: Remove Unreachable Code**
Remove code that follows a `return` or `throw` statement.
Example for `handle/GAMES/tebak angka.js:102`:
```javascript
// Remove logic after return
```

- [ ] **Step 3: Fix Inner Declarations**
Move function declarations inside blocks to the top-level scope or convert them to function expressions assigned to variables.

- [ ] **Step 4: Verify**
Run: `npx eslint@8 handle/ lib/`
Expected: No "empty block", "unreachable code", or "inner declarations" errors in these directories.

### Task 3: Cleanup Unused Variables in Handlers & Lib
Reduce noise and memory overhead by removing unused imports and variables in core directories.

**Files:**
- Modify: `handle/*.js`, `lib/*.js`

- [ ] **Step 1: Manual cleanup of unused variables**
Review ESLint output for `handle/` and `lib/` and remove identified unused variables and imports.
Example for `handle/afk.js`:
```javascript
// Remove unused logTracking, convertToJid, remoteJid, message
```

- [ ] **Step 2: Verify**
Run: `npx eslint@8 handle/ lib/`
Expected: No "no-unused-vars" or "no-undef" errors in these directories.

### Task 4: Bulk Cleanup of Plugins
Mass cleanup of unused variables and imports in the `plugins/` directory.

**Files:**
- Modify: `plugins/**/*.js`

- [ ] **Step 1: Cleanup Unused Variables in Plugins**
Iterate through `plugins/ADMIN/`, `plugins/GROUP/`, `plugins/OWNER/`, etc., and remove unused variables identified by ESLint.

- [ ] **Step 2: Final Validation**
Run: `npx eslint@8 .`
Expected: 0 errors and 0 warnings (or minimal intentional warnings).
