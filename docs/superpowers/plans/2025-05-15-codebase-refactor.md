# Codebase Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Perform a full project refactor to improve modularity, security, and maintainability.

**Architecture:** ESM-based modular architecture with a unified `Messenger` service and metadata-driven plugin dispatching.

**Tech Stack:** Node.js (ESM), Baileys, Better-SQLite3.

---

### Task 1: Foundation - Library Refactor

**Files:**
- Modify: `lib/style.js`
- Modify: `lib/messenger.js`

- [ ] **Step 1: Convert `lib/style.js` to ESM**
- [ ] **Step 2: Refactor `lib/messenger.js`**
    - Convert to ESM.
    - Fix constructor to use `messageInfo`.
    - Add `isAdmin`, `isBotAdmin`, `isOwner`, `isPremium` methods.
    - Add `sendTextWithMentions` and `sendImage` methods.

### Task 2: Dispatcher - Logic Enhancement

**Files:**
- Modify: `handle/plugins.js`

- [ ] **Step 1: Update `handle/plugins.js` dispatcher**
    - Add checks for `isOwner`, `isAdmin` (group), `isGroup`, `isPrivate`, `isPremium`, `isBotAdmin`.
    - Use `messenger` methods for error messages.
    - Ensure `messenger` is passed correctly to `plugin.handle`.

### Task 3: Plugins Refactor - ADMIN Category

**Files:**
- Modify: `plugins/ADMIN/add.js`
- Modify: `plugins/ADMIN/hidetag.js`
- Modify: `plugins/ADMIN/kick.js`
- (And others in `plugins/ADMIN/`)

- [ ] **Step 1: Refactor `plugins/ADMIN/add.js`**
- [ ] **Step 2: Refactor `plugins/ADMIN/hidetag.js`**
- [ ] **Step 3: Refactor `plugins/ADMIN/kick.js`**

### Task 4: Plugins Refactor - OWNER Category

**Files:**
- Modify: `plugins/OWNER/add owner.js`
- Modify: `plugins/OWNER/eval.js`
- (And others in `plugins/OWNER/`)

- [ ] **Step 1: Refactor `plugins/OWNER/` category**

### Task 5: Handlers Refactor

**Files:**
- Modify: `handle/afk.js`
- Modify: `handle/sewa.js`

- [ ] **Step 1: Refactor `handle/afk.js` to use `Messenger`**
- [ ] **Step 2: Refactor `handle/sewa.js` to use `Messenger`**

### Task 6: Cleanup & Database Hardening

**Files:**
- Modify: `lib/utils.js`
- Audit: `lib/database.js`

- [ ] **Step 1: Remove redundant "send" functions from `lib/utils.js`**
- [ ] **Step 2: Final audit of SQL queries**
