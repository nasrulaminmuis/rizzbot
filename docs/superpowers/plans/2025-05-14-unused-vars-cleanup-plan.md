# Unused Variable Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove `no-unused-vars` warnings in 5 plugin folders.

**Architecture:** Surgical removal and prefixing of unused variables identified by ESLint.

**Tech Stack:** JavaScript (Node.js)

---

### Task 1: Cleanup `plugins/KERANG AJAIB`

**Files:**
- Modify: `plugins/KERANG AJAIB/bisakah.js`
- Modify: `plugins/KERANG AJAIB/cek bucin.js`
- Modify: `plugins/KERANG AJAIB/cek cantik.js`
- Modify: `plugins/KERANG AJAIB/cek ganteng.js`
- Modify: `plugins/KERANG AJAIB/cek gila.js`
- Modify: `plugins/KERANG AJAIB/cek mati.js`
- Modify: `plugins/KERANG AJAIB/cek tolol.js`
- Modify: `plugins/KERANG AJAIB/jadian.js`
- Modify: `plugins/KERANG AJAIB/kapankah.js`

- [ ] **Step 1: Cleanup `bisakah.js`**
- [ ] **Step 2: Cleanup `cek bucin.js`**
- [ ] **Step 3: Cleanup `cek cantik.js`**
- [ ] **Step 4: Cleanup `cek ganteng.js`**
- [ ] **Step 5: Cleanup `cek gila.js`**
- [ ] **Step 6: Cleanup `cek mati.js`**
- [ ] **Step 7: Cleanup `cek tolol.js`**
- [ ] **Step 8: Cleanup `jadian.js`**
- [ ] **Step 9: Cleanup `kapankah.js`**
- [ ] **Step 10: Verify folder**
Run: `npx eslint plugins/KERANG\ AJAIB`

### Task 2: Cleanup `plugins/OWNER`

**Files:**
- Modify: multiple files in `plugins/OWNER/`

- [ ] **Step 1: Cleanup `add level.js`, `add limit.js`, `add money.js`**
- [ ] **Step 2: Cleanup `add owner.js`, `add plugin.js`**
- [ ] **Step 3: Cleanup `add premium.js`, `add respon.js`, `addpremgrub.js`**
- [ ] **Step 4: Cleanup `blacklist.js`, `block.js`, `buat story.js`, `cleandb.js`**
- [ ] **Step 5: Cleanup `del global badword.js`, `del plugin.js`, `del premium.js`, `del response.js`, `delpremgrub.js`**
- [ ] **Step 6: Cleanup `gc tag.js`, `join.js`**
- [ ] **Step 7: Cleanup `list blacklist.js`, `list block.js`, `list prem gc.js`, `list prem.js`, `list sewa.js`**
- [ ] **Step 8: Cleanup `out all grub.js`, `out grub.js`, `set name.js`**
- [ ] **Step 9: Cleanup `sewabot.js`, `sewabotid.js`, `tambah sewa.js`**
- [ ] **Step 10: Cleanup `toadmin.js`, `unblacklist.js`, `unblock.js`**
- [ ] **Step 11: Verify folder**
Run: `npx eslint plugins/OWNER`

### Task 3: Cleanup `plugins/PUSHKONTAK`, `plugins/STORE`, and `plugins/TOOLS`

**Files:**
- Modify: `plugins/PUSHKONTAK/*.js`
- Modify: `plugins/STORE/*.js`
- Modify: `plugins/TOOLS/*.js`

- [ ] **Step 1: Cleanup `plugins/PUSHKONTAK/pushkontak.js`, `totalgc2.js`**
- [ ] **Step 2: Cleanup `plugins/STORE/proses.js`, `reset list.js`**
- [ ] **Step 3: Cleanup `plugins/TOOLS/lid.js`, `numberbot.js`, `rvo.js`**
- [ ] **Step 4: Cleanup `plugins/TOOLS/to mp3.js`, `to vn.js`, `voicechanger.js`**
- [ ] **Step 5: Verify folders**
Run: `npx eslint plugins/PUSHKONTAK plugins/STORE plugins/TOOLS`

### Task 4: Final Verification

- [ ] **Step 1: Run full ESLint report to check progress**
Run: `npx eslint . --format json -o eslint_report_new.json`
- [ ] **Step 2: Compare warning counts**
