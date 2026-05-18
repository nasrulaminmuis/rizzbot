# Refactor Handlers to use Messenger Service Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor all handler files in the `handle/` directory to use the `Messenger` class for sending messages, ensuring consistency and cleaner code.

**Architecture:** Each handler will import the `Messenger` class from `lib/messenger.js`, instantiate it within the `process` function using `sock` and `messageInfo`, and use its methods (`reply`, `sendText`, etc.) instead of direct `sock.sendMessage` calls.

**Tech Stack:** Node.js, ESM, Baileys (implied by `sock` usage).

---

### Task 1: Refactor handle/afk.js

**Files:**
- Modify: `handle/afk.js`

- [ ] **Step 1: Update imports and instantiate Messenger**
- [ ] **Step 2: Replace direct sock.sendMessage and sendMessageWithMention calls with messenger methods**

### Task 2: Refactor handle/autoblock_chatprivate.js

**Files:**
- Modify: `handle/autoblock_chatprivate.js`

- [ ] **Step 1: Update imports and instantiate Messenger**
- [ ] **Step 2: Replace direct sock.sendMessage calls with messenger methods (even if commented out)**

### Task 3: Refactor handle/badword_pribadi.js

**Files:**
- Modify: `handle/badword_pribadi.js`

- [ ] **Step 1: Update imports and instantiate Messenger**
- [ ] **Step 2: Replace direct sock.sendMessage calls with messenger methods**

### Task 4: Refactor handle/chat.js

**Files:**
- Modify: `handle/chat.js`

- [ ] **Step 1: Update imports and instantiate Messenger (for consistency, even if not currently used)**

### Task 5: Refactor handle/first chat.js

**Files:**
- Modify: `handle/first chat.js`

- [ ] **Step 1: Update imports and instantiate Messenger**
- [ ] **Step 2: Replace direct sock.sendMessage calls with messenger methods**

### Task 6: Refactor handle/list.js

**Files:**
- Modify: `handle/list.js`

- [ ] **Step 1: Update imports and instantiate Messenger**
- [ ] **Step 2: Replace direct sock.sendMessage and sendMessageWithMention calls with messenger methods**
- [ ] **Step 3: Remove unused imports (like sendMessageWithMention if no longer used)**

### Task 7: Refactor handle/respon.js

**Files:**
- Modify: `handle/respon.js`

- [ ] **Step 1: Update imports and instantiate Messenger**
- [ ] **Step 2: Replace direct sock.sendMessage calls in sendMediaMessage and sendTextMessage with messenger methods**

### Task 8: Refactor handle/sewa.js

**Files:**
- Modify: `handle/sewa.js`

- [ ] **Step 1: Update imports and instantiate Messenger**
- [ ] **Step 2: Replace direct sock.sendMessage calls with messenger methods**

### Task 9: Refactor handle/usersHandle.js

**Files:**
- Modify: `handle/usersHandle.js`

- [ ] **Step 1: Update imports and instantiate Messenger**
- [ ] **Step 2: Replace direct sock.sendMessage calls with messenger methods**
