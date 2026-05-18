# Refactor OWNER Plugins Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor the first 20 OWNER plugins to use the new `handle(sock, m, messenger)` signature and `isOwner: true` metadata.

**Architecture:** 
- Function signature: `handle(sock, m, messenger)`
- Metadata: `isOwner: true`
- Messaging: `messenger.reply(text, true)` for success.
- Removal of internal `isOwner` checks.

**Tech Stack:** Node.js (ESM), Baileys.

---

### Task 1: Refactor Files 1-5

**Files:**
- Modify: `plugins/OWNER/add global badword.js`
- Modify: `plugins/OWNER/add level.js`
- Modify: `plugins/OWNER/add limit.js`
- Modify: `plugins/OWNER/add money.js`
- Modify: `plugins/OWNER/add owner.js`

- [ ] **Step 1: Refactor `add global badword.js`**
Update signature, use `messenger.reply`, and update metadata. Remove `sock.sendMessage`.

- [ ] **Step 2: Refactor `add level.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `sock.sendMessage` and `sendMessageWithMention`.

- [ ] **Step 3: Refactor `add limit.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `sock.sendMessage` and `sendMessageWithMention`.

- [ ] **Step 4: Refactor `add money.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `sock.sendMessage` and `sendMessageWithMention`.

- [ ] **Step 5: Refactor `add owner.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `reply`.

---

### Task 2: Refactor Files 6-10

**Files:**
- Modify: `plugins/OWNER/add plugin.js`
- Modify: `plugins/OWNER/add premium.js`
- Modify: `plugins/OWNER/add respon.js`
- Modify: `plugins/OWNER/addpremgrub.js`
- Modify: `plugins/OWNER/backup.js`

- [ ] **Step 1: Refactor `add plugin.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `reply`.

- [ ] **Step 2: Refactor `add premium.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `sock.sendMessage` and `sendMessageWithMention`.

- [ ] **Step 3: Refactor `add respon.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `sendMessageWithTemplate`.

- [ ] **Step 4: Refactor `addpremgrub.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `sock.sendMessage` and `sendMessageWithMention`.

- [ ] **Step 5: Refactor `backup.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `sock.sendMessage`. Keep direct `sock.sendMessage` for sending files to owner/bot.

---

### Task 3: Refactor Files 11-15

**Files:**
- Modify: `plugins/OWNER/blacklist.js`
- Modify: `plugins/OWNER/block.js`
- Modify: `plugins/OWNER/buat story.js`
- Modify: `plugins/OWNER/cleandb.js`
- Modify: `plugins/OWNER/clear sesi.js`

- [ ] **Step 1: Refactor `blacklist.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `reply` and `sock.sendMessage`.

- [ ] **Step 2: Refactor `block.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `reply`.

- [ ] **Step 3: Refactor `buat story.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `sock.sendMessage`.

- [ ] **Step 4: Refactor `cleandb.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `reply`.

- [ ] **Step 5: Refactor `clear sesi.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `sock.sendMessage`.

---

### Task 4: Refactor Files 16-20

**Files:**
- Modify: `plugins/OWNER/clearchat.js`
- Modify: `plugins/OWNER/create grub.js`
- Modify: `plugins/OWNER/del global badword.js`
- Modify: `plugins/OWNER/del owner.js`
- Modify: `plugins/OWNER/del plugin.js`

- [ ] **Step 1: Refactor `clearchat.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `sock.sendMessage`.

- [ ] **Step 2: Refactor `create grub.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `sock.sendMessage`.

- [ ] **Step 3: Refactor `del global badword.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `sendResponse`.

- [ ] **Step 4: Refactor `del owner.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `reply`.

- [ ] **Step 5: Refactor `del plugin.js`**
Update signature, use `messenger.reply`, and update metadata. Replace `sock.sendMessage`.
