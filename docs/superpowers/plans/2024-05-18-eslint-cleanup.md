# ESLint 100% Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reach a state where `npx eslint@8 .` returns absolutely NO errors and NO warnings.

**Architecture:** Systematic file-by-file cleanup of all reported ESLint warnings, primarily `no-unused-vars`.

**Tech Stack:** ESLint v8, Node.js.

---

### Task 1: Cleanup `handle/GAMES/`

**Files:**
- `handle/GAMES/blackjack.js`
- `handle/GAMES/cak lontong.js`
- `handle/GAMES/family100.js`
- `handle/GAMES/math.js`
- `handle/GAMES/suit.js`
- `handle/GAMES/tebak angka.js`
- `handle/GAMES/tebak bendera.js`
- `handle/GAMES/tebak bom.js`
- `handle/GAMES/tebak gambar.js`
- `handle/GAMES/tebak hewan.js`
- `handle/GAMES/tebak kalimat.js`
- `handle/GAMES/tebak kata.js`
- `handle/GAMES/tebak lagu.js`
- `handle/GAMES/tebak lirik.js`
- `handle/GAMES/tesbutawarna.js`
- `handle/GAMES/tictactoe.js`

- [ ] **Step 1: Cleanup unused variables in all listed files**
- [ ] **Step 2: Verify each file with ESLint**
- [ ] **Step 3: Commit**

### Task 2: Cleanup `handle/` Root and `handle/MODE ON/`

**Files:**
- `handle/afk.js`
- `handle/autoblock_chatprivate.js`
- `handle/badword_pribadi.js`
- `handle/chat.js`
- `handle/first chat.js`
- `handle/list.js`
- `handle/plugins.js`
- `handle/respon.js`
- `handle/sewa.js`
- `handle/usersHandle.js`
- `handle/MODE ON/handler.js`
- `handle/MODE ON/mute.js`

- [ ] **Step 1: Cleanup unused variables and other warnings**
- [ ] **Step 2: Verify each file with ESLint**
- [ ] **Step 3: Commit**

### Task 3: Cleanup `plugins/ADMIN/`

- [ ] **Step 1: Identify all files in `plugins/ADMIN/` with warnings from `eslint_report.json`**
- [ ] **Step 2: Remove unused variables and imports**
- [ ] **Step 3: Verify and commit**

### Task 4: Cleanup `plugins/GROUP/` and `plugins/KERANG AJAIB/`

- [ ] **Step 1: Identify files with warnings**
- [ ] **Step 2: Remove unused variables**
- [ ] **Step 3: Verify and commit**

### Task 5: Cleanup `plugins/MORE/` and `plugins/OWNER/`

- [ ] **Step 1: Identify files with warnings**
- [ ] **Step 2: Remove unused variables**
- [ ] **Step 3: Verify and commit**

### Task 6: Cleanup `plugins/PUSHKONTAK/`, `plugins/STORE/`, and `plugins/TOOLS/`

- [ ] **Step 1: Identify files with warnings**
- [ ] **Step 2: Remove unused variables**
- [ ] **Step 3: Verify and commit**

### Task 7: Cleanup `lib/` and root files

- [ ] **Step 1: Identify remaining files with warnings in `lib/` and the project root**
- [ ] **Step 2: Fix all remaining warnings**
- [ ] **Step 3: Verify and commit**

### Task 8: Final Verification

- [ ] **Step 1: Run full ESLint check**
Run: `npx eslint@8 .`
Expected: 0 errors, 0 warnings.
- [ ] **Step 2: Final commit and cleanup of temporary files**
Remove `eslint_report.json` and `warning_summary.txt`.
