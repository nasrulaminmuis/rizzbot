# Refactor Admin Plugins Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor all 49 files in `plugins/ADMIN/` to the new Rizzbot architecture, removing boilerplate permission checks and utilizing the `Messenger` class for replies.

**Architecture:** 
- Convert common JS style to `export default` with metadata objects.
- Signature change: `handle(sock, m, messenger)`.
- Metadata flags: `isAdmin: true`, `isGroup: true`, `isBotAdmin: true` where applicable.
- Replace `sock.sendMessage` with `messenger.reply(text, styled)` or `messenger.sendText(text)`.
- `styled: true` should be used for successful actions or informational replies.

**Tech Stack:** Node.js, Baileys (WA Socket), Custom Messenger Class.

---

### Task 1: Research and Batch Identification

**Files:**
- Modify: All 49 files in `plugins/ADMIN/`

- [ ] **Step 1: Identify "Old Style" vs "New Style" files**
Run a grep to see which files still use `messageInfo` instead of `messenger` or still have manual `isAdmin` checks.

```bash
grep -l "isAdmin" plugins/ADMIN/*.js | xargs grep -l "if (!isAdmin)"
```

- [ ] **Step 2: Commit initial findings to memory**

### Task 2: Refactor Management Plugins (Add, Kick, Promote, Demote)

**Files:**
- `plugins/ADMIN/kick.js`
- `plugins/ADMIN/promote.js`
- `plugins/ADMIN/demote.js`
- `plugins/ADMIN/promote all.js`
- `plugins/ADMIN/demote all.js`
- `plugins/ADMIN/add.js`
- `plugins/ADMIN/approve.js`

- [ ] **Step 1: Refactor `kick.js`**
  - Change signature to `async function handle(sock, m, messenger)`.
  - Remove manual `isGroup`, `isAdmin` checks.
  - Remove manual `getGroupMetadata` calls if they were only for admin checks.
  - Use `messenger.reply(text, true)` for success messages.
  - Use `messenger.reply(text)` for error/warning messages.
- [ ] **Step 2: Refactor `promote.js`**
  - Apply similar changes as `kick.js`.
- [ ] **Step 3: Refactor `demote.js`**
  - Apply similar changes as `kick.js`.
- [ ] **Step 4: Refactor `promote all.js`**
  - Apply similar changes as `kick.js`.
- [ ] **Step 5: Refactor `demote all.js`**
  - Apply similar changes as `kick.js`.
- [ ] **Step 6: Refactor `approve.js`**
  - Apply similar changes as `kick.js`.

### Task 3: Refactor Group Configuration Plugins

**Files:**
- `plugins/ADMIN/edit subject.js`
- `plugins/ADMIN/edit deskripsi.js`
- `plugins/ADMIN/grub open close.js`
- `plugins/ADMIN/set welcome.js`
- `plugins/ADMIN/set left.js`
- `plugins/ADMIN/set promote.js`
- `plugins/ADMIN/set demote.js`
- `plugins/ADMIN/setpp grub.js`
- `plugins/ADMIN/reset link grub.js`

- [ ] **Step 1: Refactor each file**
  - Apply architecture changes.
  - Remove boilerplate.
  - Update `messenger.reply` calls.

### Task 4: Refactor Moderation and Logging Plugins

**Files:**
- `plugins/ADMIN/add badword.js`
- `plugins/ADMIN/del badword.js`
- `plugins/ADMIN/ban.js`
- `plugins/ADMIN/unban.js`
- `plugins/ADMIN/banfitur.js`
- `plugins/ADMIN/unbanfitur.js`
- `plugins/ADMIN/mute.js`
- `plugins/ADMIN/on.js`
- `plugins/ADMIN/off.js`

- [ ] **Step 1: Refactor each file**
  - Apply architecture changes.
  - **Special attention:** Ensure SQL queries in `add badword.js` and `del badword.js` use placeholders.

### Task 5: Refactor Listing and Statistics Plugins

**Files:**
- `plugins/ADMIN/list admin.js`
- `plugins/ADMIN/list member.js`
- `plugins/ADMIN/list alluser.js`
- `plugins/ADMIN/list absen.js`
- `plugins/ADMIN/list noabsen.js`
- `plugins/ADMIN/listban.js`
- `plugins/ADMIN/total chat.js`
- `plugins/ADMIN/total chat - reset.js`
- `plugins/ADMIN/top.js`

- [ ] **Step 1: Refactor each file**
  - Apply architecture changes.
  - Use `messenger.reply(text, true)` for lists.

### Task 6: Refactor Remaining Admin Plugins

**Files:**
- `plugins/ADMIN/hidetag.js`
- `plugins/ADMIN/tag all.js`
- `plugins/ADMIN/giveaway.js`
- `plugins/ADMIN/resetgc.js`
- `plugins/ADMIN/slr.js`
- `plugins/ADMIN/fixchat.js`
- `plugins/ADMIN/gcsider.js`
- `plugins/ADMIN/kicksider.js`
- `plugins/ADMIN/warning.js`
- `plugins/ADMIN/set templatelist.js`
- `plugins/ADMIN/set templatewelcome.js`
- `plugins/ADMIN/set welcome.js`
- `plugins/ADMIN/setopengc.js`
- `plugins/ADMIN/setclosegc.js`

- [ ] **Step 1: Refactor each file**
  - Apply architecture changes.

### Task 7: Final Verification

- [ ] **Step 1: Verify all files in `plugins/ADMIN/` follow the pattern**
  - No `if (!isAdmin)` checks.
  - Export default object with `isAdmin: true`.
  - Use `messenger.reply`.

- [ ] **Step 2: Dry run check**
  - Ensure all files are valid JavaScript and have no syntax errors.

---
