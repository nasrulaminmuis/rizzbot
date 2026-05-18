# Plugin Refactoring Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor all plugin files to follow the new Premium UI/UX standard and Indonesian translation.

**Architecture:** Folder-by-folder refactoring using subagents to ensure consistency and prevent context overflow. Each file will be updated for command syntax, UI elements (emojis, headers), and language.

**Tech Stack:** JavaScript (ESM), WhatsApp Bot Framework.

---

### Task 1: Refactor plugins/ADMIN

**Files:**
- Modify: All files in `plugins/ADMIN/` (except `add badword.js` and `menu.js`)

- [ ] **Step 1: Refactor ADMIN plugins**
  Refactor each file to:
  1. Replace hyphens with spaces in `Commands`.
  2. Use `messenger.reply(text, true, 'TITLE')`.
  3. Translate UI to Indonesian.
  4. Use premium emojis (`✧`, `◈`, `◦`, etc.).
  5. Remove ASCII boxes.

### Task 2: Refactor plugins/GROUP

**Files:**
- Modify: All files in `plugins/GROUP/`

- [ ] **Step 1: Refactor GROUP plugins**
  (Same refactoring rules as Task 1)

### Task 3: Refactor plugins/KERANG AJAIB

**Files:**
- Modify: All files in `plugins/KERANG AJAIB/`

- [ ] **Step 1: Refactor KERANG AJAIB plugins**
  (Same refactoring rules as Task 1)

### Task 4: Refactor plugins/MORE

**Files:**
- Modify: All files in `plugins/MORE/`

- [ ] **Step 1: Refactor MORE plugins**
  (Same refactoring rules as Task 1)

### Task 5: Refactor plugins/OWNER

**Files:**
- Modify: All files in `plugins/OWNER/`

- [ ] **Step 1: Refactor OWNER plugins**
  (Same refactoring rules as Task 1)

### Task 6: Refactor plugins/PUSHKONTAK

**Files:**
- Modify: All files in `plugins/PUSHKONTAK/`

- [ ] **Step 1: Refactor PUSHKONTAK plugins**
  (Same refactoring rules as Task 1)

### Task 7: Refactor plugins/STORE

**Files:**
- Modify: All files in `plugins/STORE/`

- [ ] **Step 1: Refactor STORE plugins**
  (Same refactoring rules as Task 1)

### Task 8: Refactor plugins/TOOLS

**Files:**
- Modify: All files in `plugins/TOOLS/`

- [ ] **Step 1: Refactor TOOLS plugins**
  (Same refactoring rules as Task 1)
