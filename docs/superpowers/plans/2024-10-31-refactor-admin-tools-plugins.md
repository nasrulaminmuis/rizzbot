# Refactor Admin and Tools Plugins Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor 33 plugin files in `plugins/ADMIN/` and `plugins/TOOLS/` to use the new `handle(sock, m, messenger)` signature and move boilerplate checks to metadata.

**Architecture:** Update the `handle` function signature, remove manual permission/group checks, and use `messenger.reply(text, true)` for responses. Leverage the `handle/plugins.js` metadata-based permission system.

**Tech Stack:** Node.js (ESM)

---

### Task 1: Refactor ADMIN Plugins (Batch 1)

**Files:**
- Modify: `plugins/ADMIN/delete.js`
- Modify: `plugins/ADMIN/fixchat.js`
- Modify: `plugins/ADMIN/gcsider.js`
- Modify: `plugins/ADMIN/giveaway.js`
- Modify: `plugins/ADMIN/kicksider.js`
- Modify: `plugins/ADMIN/list noabsen.js`

- [ ] **Step 1: Refactor `plugins/ADMIN/delete.js`**
  - Change signature to `handle(sock, m, messenger)`
  - Set metadata: `isGroup: true`, `isAdmin: true` (or `isBotAdmin` if needed)
  - Remove manual `isGroup` and `isAdmin` checks.
  - Use `messenger.reply()` for messages.

- [ ] **Step 2: Refactor `plugins/ADMIN/fixchat.js`**
  - Same pattern as Step 1.

- [ ] **Step 3: Refactor `plugins/ADMIN/gcsider.js`**
  - Same pattern as Step 1.

- [ ] **Step 4: Refactor `plugins/ADMIN/giveaway.js`**
  - Same pattern as Step 1.

- [ ] **Step 5: Refactor `plugins/ADMIN/kicksider.js`**
  - Same pattern as Step 1.

- [ ] **Step 6: Refactor `plugins/ADMIN/list noabsen.js`**
  - Same pattern as Step 1.

---

### Task 2: Refactor ADMIN Plugins (Batch 2)

**Files:**
- Modify: `plugins/ADMIN/listban.js`
- Modify: `plugins/ADMIN/resetgc.js`
- Modify: `plugins/ADMIN/set templatelist.js`
- Modify: `plugins/ADMIN/set templatewelcome.js`
- Modify: `plugins/ADMIN/setclosegc.js`
- Modify: `plugins/ADMIN/setopengc.js`

- [ ] **Step 1: Refactor `plugins/ADMIN/listban.js`**
- [ ] **Step 2: Refactor `plugins/ADMIN/resetgc.js`**
- [ ] **Step 3: Refactor `plugins/ADMIN/set templatelist.js`**
- [ ] **Step 4: Refactor `plugins/ADMIN/set templatewelcome.js`**
- [ ] **Step 5: Refactor `plugins/ADMIN/setclosegc.js`**
- [ ] **Step 6: Refactor `plugins/ADMIN/setopengc.js`**

---

### Task 3: Refactor ADMIN Plugins (Batch 3)

**Files:**
- Modify: `plugins/ADMIN/slr.js`
- Modify: `plugins/ADMIN/tag all.js`
- Modify: `plugins/ADMIN/top.js`
- Modify: `plugins/ADMIN/total chat - reset.js`
- Modify: `plugins/ADMIN/total chat.js`
- Modify: `plugins/ADMIN/warning.js`

- [ ] **Step 1: Refactor `plugins/ADMIN/slr.js`**
- [ ] **Step 2: Refactor `plugins/ADMIN/tag all.js`**
- [ ] **Step 3: Refactor `plugins/ADMIN/top.js`**
- [ ] **Step 4: Refactor `plugins/ADMIN/total chat - reset.js`**
- [ ] **Step 5: Refactor `plugins/ADMIN/total chat.js`**
- [ ] **Step 6: Refactor `plugins/ADMIN/warning.js`**

---

### Task 4: Refactor TOOLS Plugins (Batch 1)

**Files:**
- Modify: `plugins/TOOLS/cek id gc.js`
- Modify: `plugins/TOOLS/cek user.js`
- Modify: `plugins/TOOLS/lid.js`
- Modify: `plugins/TOOLS/lorem.js`
- Modify: `plugins/TOOLS/now.js`
- Modify: `plugins/TOOLS/numberbot.js`
- Modify: `plugins/TOOLS/ping2.js`
- Modify: `plugins/TOOLS/qr create.js`

- [ ] **Step 1: Refactor `plugins/TOOLS/cek id gc.js`**
- [ ] **Step 2: Refactor `plugins/TOOLS/cek user.js`**
- [ ] **Step 3: Refactor `plugins/TOOLS/lid.js`**
- [ ] **Step 4: Refactor `plugins/TOOLS/lorem.js`**
- [ ] **Step 5: Refactor `plugins/TOOLS/now.js`**
- [ ] **Step 6: Refactor `plugins/TOOLS/numberbot.js`**
- [ ] **Step 7: Refactor `plugins/TOOLS/ping2.js`**
- [ ] **Step 8: Refactor `plugins/TOOLS/qr create.js`**

---

### Task 5: Refactor TOOLS Plugins (Batch 2)

**Files:**
- Modify: `plugins/TOOLS/qr detect.js`
- Modify: `plugins/TOOLS/rvo.js`
- Modify: `plugins/TOOLS/to mp3.js`
- Modify: `plugins/TOOLS/to vn.js`
- Modify: `plugins/TOOLS/tom4a.js`
- Modify: `plugins/TOOLS/tutorial.js`
- Modify: `plugins/TOOLS/voicechanger.js`

- [ ] **Step 1: Refactor `plugins/TOOLS/qr detect.js`**
- [ ] **Step 2: Refactor `plugins/TOOLS/rvo.js`**
- [ ] **Step 3: Refactor `plugins/TOOLS/to mp3.js`**
- [ ] **Step 4: Refactor `plugins/TOOLS/to vn.js`**
- [ ] **Step 5: Refactor `plugins/TOOLS/tom4a.js`**
- [ ] **Step 6: Refactor `plugins/TOOLS/tutorial.js`**
- [ ] **Step 7: Refactor `plugins/TOOLS/voicechanger.js`**

---
