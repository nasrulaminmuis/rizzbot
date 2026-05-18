# Unused Variables Cleanup (Final Push) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reach 0 warnings by removing all `no-unused-vars` in `plugins/GROUP`, `plugins/KERANG AJAIB`, `plugins/OWNER`, and `plugins/TOOLS`.

**Architecture:** Systematic removal of unused variables identified by ESLint.

**Tech Stack:** Node.js, ESLint

---

### Task 1: Clean up `plugins/GROUP`

**Files:**
- `plugins/GROUP/buy limit.js`
- `plugins/GROUP/cek premium.js`
- `plugins/GROUP/claim.js`
- `plugins/GROUP/link grub.js`
- `plugins/GROUP/listultah.js`
- `plugins/GROUP/me2.js`
- `plugins/GROUP/send limit.js`
- `plugins/GROUP/send money.js`
- `plugins/GROUP/set akun.js`

- [ ] **Step 1: Remove unused variables in `plugins/GROUP/buy limit.js`** (docId)
- [ ] **Step 2: Remove unused variables in `plugins/GROUP/cek premium.js`** (docId)
- [ ] **Step 3: Remove unused variables in `plugins/GROUP/claim.js`** (docId)
- [ ] **Step 4: Remove unused variables in `plugins/GROUP/link grub.js`** (groupMetadata)
- [ ] **Step 5: Remove unused variables in `plugins/GROUP/listultah.js`** (id)
- [ ] **Step 6: Remove unused variables in `plugins/GROUP/me2.js`** (docId)
- [ ] **Step 7: Remove unused variables in `plugins/GROUP/send limit.js`** (docId1, docId2)
- [ ] **Step 8: Remove unused variables in `plugins/GROUP/send money.js`** (docId1, docId2)
- [ ] **Step 9: Remove unused variables in `plugins/GROUP/set akun.js`** (docId)
- [ ] **Step 10: Verify `plugins/GROUP` is clean**
Run: `npx eslint plugins/GROUP`

### Task 2: Clean up `plugins/KERANG AJAIB`

**Files:**
- `plugins/KERANG AJAIB/bisakah.js`
- `plugins/KERANG AJAIB/cek bucin.js`
- `plugins/KERANG AJAIB/cek cantik.js`
- `plugins/KERANG AJAIB/cek ganteng.js`
- `plugins/KERANG AJAIB/cek gila.js`
- `plugins/KERANG AJAIB/cek mati.js`
- `plugins/KERANG AJAIB/cek tolol.js`
- `plugins/KERANG AJAIB/jadian.js`
- `plugins/KERANG AJAIB/kapankah.js`

- [ ] **Step 1: Remove unused variables in `plugins/KERANG AJAIB/bisakah.js`** (mentionedJid)
- [ ] **Step 2: Remove unused variables in `plugins/KERANG AJAIB/cek bucin.js`** (config, fullText)
- [ ] **Step 3: Remove unused variables in `plugins/KERANG AJAIB/cek cantik.js`** (config, fullText, sender, content)
- [ ] **Step 4: Remove unused variables in `plugins/KERANG AJAIB/cek ganteng.js`** (config, fullText, sender, content)
- [ ] **Step 5: Remove unused variables in `plugins/KERANG AJAIB/cek gila.js`** (config, fullText, sender, content)
- [ ] **Step 6: Remove unused variables in `plugins/KERANG AJAIB/cek mati.js`** (fullText, sender, content)
- [ ] **Step 7: Remove unused variables in `plugins/KERANG AJAIB/cek tolol.js`** (config, fullText, sender, content)
- [ ] **Step 8: Remove unused variables in `plugins/KERANG AJAIB/jadian.js`** (groupName)
- [ ] **Step 9: Remove unused variables in `plugins/KERANG AJAIB/kapankah.js`** (sender, mentionedJid)
- [ ] **Step 10: Verify `plugins/KERANG AJAIB` is clean**
Run: `npx eslint "plugins/KERANG AJAIB"`

### Task 3: Clean up `plugins/OWNER` (Part 1)

**Files:**
- `plugins/OWNER/add level.js`
- `plugins/OWNER/add limit.js`
- `plugins/OWNER/add money.js`
- `plugins/OWNER/add owner.js`
- `plugins/OWNER/add plugin.js`
- `plugins/OWNER/add premium.js`
- `plugins/OWNER/add respon.js`
- `plugins/OWNER/addpremgrub.js`
- `plugins/OWNER/blacklist.js`
- `plugins/OWNER/block.js`
- `plugins/OWNER/buat story.js`
- `plugins/OWNER/cleandb.js`
- `plugins/OWNER/del global badword.js`
- `plugins/OWNER/del plugin.js`
- `plugins/OWNER/del premium.js`

- [ ] **Step 1: Remove unused variables in `plugins/OWNER/add level.js`**
- [ ] **Step 2: Remove unused variables in `plugins/OWNER/add limit.js`**
- [ ] **Step 3: Remove unused variables in `plugins/OWNER/add money.js`**
- [ ] **Step 4: Remove unused variables in `plugins/OWNER/add owner.js`**
- [ ] **Step 5: Remove unused variables in `plugins/OWNER/add plugin.js`**
- [ ] **Step 6: Remove unused variables in `plugins/OWNER/add premium.js`**
- [ ] **Step 7: Remove unused variables in `plugins/OWNER/add respon.js`**
- [ ] **Step 8: Remove unused variables in `plugins/OWNER/addpremgrub.js`**
- [ ] **Step 9: Remove unused variables in `plugins/OWNER/blacklist.js`**
- [ ] **Step 10: Remove unused variables in `plugins/OWNER/block.js`**
- [ ] **Step 11: Remove unused variables in `plugins/OWNER/buat story.js`**
- [ ] **Step 12: Remove unused variables in `plugins/OWNER/cleandb.js`**
- [ ] **Step 13: Remove unused variables in `plugins/OWNER/del global badword.js`**
- [ ] **Step 14: Remove unused variables in `plugins/OWNER/del plugin.js`**
- [ ] **Step 15: Remove unused variables in `plugins/OWNER/del premium.js`**

### Task 4: Clean up `plugins/OWNER` (Part 2)

**Files:**
- `plugins/OWNER/del response.js`
- `plugins/OWNER/delpremgrub.js`
- `plugins/OWNER/gc tag.js`
- `plugins/OWNER/join.js`
- `plugins/OWNER/list blacklist.js`
- `plugins/OWNER/list block.js`
- `plugins/OWNER/list prem gc.js`
- `plugins/OWNER/list prem.js`
- `plugins/OWNER/list sewa.js`
- `plugins/OWNER/out all grub.js`
- `plugins/OWNER/out grub.js`
- `plugins/OWNER/set name.js`
- `plugins/OWNER/sewabot.js`
- `plugins/OWNER/sewabotid.js`
- `plugins/OWNER/tambah sewa.js`
- `plugins/OWNER/toadmin.js`
- `plugins/OWNER/unblacklist.js`
- `plugins/OWNER/unblock.js`

- [ ] **Step 1: Remove unused variables in `plugins/OWNER/del response.js`**
- [ ] **Step 2: Remove unused variables in `plugins/OWNER/delpremgrub.js`**
- [ ] **Step 3: Remove unused variables in `plugins/OWNER/gc tag.js`**
- [ ] **Step 4: Remove unused variables in `plugins/OWNER/join.js`**
- [ ] **Step 5: Remove unused variables in `plugins/OWNER/list blacklist.js`**
- [ ] **Step 6: Remove unused variables in `plugins/OWNER/list block.js`**
- [ ] **Step 7: Remove unused variables in `plugins/OWNER/list prem gc.js`**
- [ ] **Step 8: Remove unused variables in `plugins/OWNER/list prem.js`**
- [ ] **Step 9: Remove unused variables in `plugins/OWNER/list sewa.js`**
- [ ] **Step 10: Remove unused variables in `plugins/OWNER/out all grub.js`**
- [ ] **Step 11: Remove unused variables in `plugins/OWNER/out grub.js`**
- [ ] **Step 12: Remove unused variables in `plugins/OWNER/set name.js`**
- [ ] **Step 13: Remove unused variables in `plugins/OWNER/sewabot.js`**
- [ ] **Step 14: Remove unused variables in `plugins/OWNER/sewabotid.js`**
- [ ] **Step 15: Remove unused variables in `plugins/OWNER/tambah sewa.js`**
- [ ] **Step 16: Remove unused variables in `plugins/OWNER/toadmin.js`**
- [ ] **Step 17: Remove unused variables in `plugins/OWNER/unblacklist.js`**
- [ ] **Step 18: Remove unused variables in `plugins/OWNER/unblock.js`**
- [ ] **Step 19: Verify `plugins/OWNER` is clean**
Run: `npx eslint plugins/OWNER`

### Task 5: Clean up `plugins/TOOLS`

**Files:**
- `plugins/TOOLS/lid.js`
- `plugins/TOOLS/numberbot.js`
- `plugins/TOOLS/rvo.js`
- `plugins/TOOLS/to mp3.js`
- `plugins/TOOLS/to vn.js`
- `plugins/TOOLS/voicechanger.js`

- [ ] **Step 1: Remove unused variables in `plugins/TOOLS/lid.js`**
- [ ] **Step 2: Remove unused variables in `plugins/TOOLS/numberbot.js`**
- [ ] **Step 3: Remove unused variables in `plugins/TOOLS/rvo.js`**
- [ ] **Step 4: Remove unused variables in `plugins/TOOLS/to mp3.js`**
- [ ] **Step 5: Remove unused variables in `plugins/TOOLS/to vn.js`**
- [ ] **Step 6: Remove unused variables in `plugins/TOOLS/voicechanger.js`**
- [ ] **Step 7: Verify `plugins/TOOLS` is clean**
Run: `npx eslint plugins/TOOLS`

### Task 6: Final Verification

- [ ] **Step 1: Run ESLint on all target directories**
Run: `npx eslint plugins/GROUP plugins/"KERANG AJAIB" plugins/OWNER plugins/TOOLS`
- [ ] **Step 2: Run full project linting (optional but recommended)**
Run: `npm run lint` (if available) or `npx eslint .`
