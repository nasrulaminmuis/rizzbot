# Unused Variable Cleanup in Plugins Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove all unused variables and imports in `plugins/OWNER`, `plugins/TOOLS`, `plugins/PUSHKONTAK`, and `plugins/STORE`.

**Architecture:** Systematic manual removal of unused code identified by ESLint reports, followed by verification using the same reports (or a fresh run if possible).

**Tech Stack:** JavaScript (Node.js), ESLint.

---

### Task 1: Cleanup plugins/OWNER (Part 1)

**Files:**
- Modify: `plugins/OWNER/add level.js`
- Modify: `plugins/OWNER/add limit.js`
- Modify: `plugins/OWNER/add money.js`
- Modify: `plugins/OWNER/add owner.js`
- Modify: `plugins/OWNER/add plugin.js`
- Modify: `plugins/OWNER/add premium.js`
- Modify: `plugins/OWNER/add respon.js`
- Modify: `plugins/OWNER/addpremgrub.js`
- Modify: `plugins/OWNER/blacklist.js`
- Modify: `plugins/OWNER/block.js`

- [ ] **Step 1: Clean up unused vars in plugins/OWNER/add level.js**
  Remove `sendMessageWithMention` (line 2) and `docId` (line 43).
- [ ] **Step 2: Clean up unused vars in plugins/OWNER/add limit.js**
  Remove `sendMessageWithMention` (line 2) and `docId` (line 39).
- [ ] **Step 3: Clean up unused vars in plugins/OWNER/add money.js**
  Remove `sendMessageWithMention`, `convertToJid` (line 2) and `docId` (line 39).
- [ ] **Step 4: Clean up unused vars in plugins/OWNER/add owner.js**
  Remove `reply` (line 1).
- [ ] **Step 5: Clean up unused vars in plugins/OWNER/add plugin.js**
  Remove `reply` (line 1).
- [ ] **Step 6: Clean up unused vars in plugins/OWNER/add premium.js**
  Remove `sendMessageWithMention` (line 2), `remoteJid` (line 6), `message` (line 7), `sender` (line 8), `mentionedJid` (line 9), `isQuoted` (line 10), and `docId` (line 38).
- [ ] **Step 7: Clean up unused vars in plugins/OWNER/add respon.js**
  Remove `message` and `sender` from line 6.
- [ ] **Step 8: Clean up unused vars in plugins/OWNER/addpremgrub.js**
  Remove `sendMessageWithMention` (line 2) and `sender` (line 5).
- [ ] **Step 9: Clean up unused vars in plugins/OWNER/blacklist.js**
  Remove `reply` (line 2), `remoteJid`, `message` (line 6), `docId`, and `userData` (line 51).
- [ ] **Step 10: Clean up unused vars in plugins/OWNER/block.js**
  Remove `reply` (line 1).
- [ ] **Step 11: Commit changes for Task 1**
  ```bash
  git add plugins/OWNER/add\ level.js plugins/OWNER/add\ limit.js plugins/OWNER/add\ money.js plugins/OWNER/add\ owner.js plugins/OWNER/add\ plugin.js plugins/OWNER/add\ premium.js plugins/OWNER/add\ respon.js plugins/OWNER/addpremgrub.js plugins/OWNER/blacklist.js plugins/OWNER/block.js
  git commit -m "refactor: remove unused variables in plugins/OWNER (Part 1)"
  ```

### Task 2: Cleanup plugins/OWNER (Part 2)

**Files:**
- Modify: `plugins/OWNER/buat story.js`
- Modify: `plugins/OWNER/cleandb.js`
- Modify: `plugins/OWNER/del global badword.js`
- Modify: `plugins/OWNER/del plugin.js`
- Modify: `plugins/OWNER/del premium.js`
- Modify: `plugins/OWNER/del response.js`
- Modify: `plugins/OWNER/delpremgrub.js`
- Modify: `plugins/OWNER/gc tag.js`
- Modify: `plugins/OWNER/join.js`
- Modify: `plugins/OWNER/list blacklist.js`

- [ ] **Step 1: Clean up plugins/OWNER/buat story.js**
  Remove `remoteJid` (line 6).
- [ ] **Step 2: Clean up plugins/OWNER/cleandb.js**
  Remove `reply` (line 1).
- [ ] **Step 3: Clean up plugins/OWNER/del global badword.js**
  Remove `sender` and `command` (line 4).
- [ ] **Step 4: Clean up plugins/OWNER/del plugin.js**
  Remove `m` (line 6).
- [ ] **Step 5: Clean up plugins/OWNER/del premium.js**
  Remove `sender` (line 5) and `docId` (line 36).
- [ ] **Step 6: Clean up plugins/OWNER/del response.js**
  Remove `sender` (line 5).
- [ ] **Step 7: Clean up plugins/OWNER/delpremgrub.js**
  Remove `sender` (line 5).
- [ ] **Step 8: Clean up plugins/OWNER/gc tag.js**
  Remove `sender` (line 11).
- [ ] **Step 9: Clean up plugins/OWNER/join.js**
  Remove `sender` (line 2).
- [ ] **Step 10: Clean up plugins/OWNER/list blacklist.js**
  Remove `index` (line 28).
- [ ] **Step 11: Commit changes for Task 2**

### Task 3: Cleanup plugins/OWNER (Part 3)

**Files:**
- Modify: `plugins/OWNER/list block.js`
- Modify: `plugins/OWNER/list prem gc.js`
- Modify: `plugins/OWNER/list prem.js`
- Modify: `plugins/OWNER/list sewa.js`
- Modify: `plugins/OWNER/out all grub.js`
- Modify: `plugins/OWNER/out grub.js`
- Modify: `plugins/OWNER/set name.js`
- Modify: `plugins/OWNER/sewabot.js`
- Modify: `plugins/OWNER/sewabotid.js`
- Modify: `plugins/OWNER/tambah sewa.js`
- Modify: `plugins/OWNER/toadmin.js`
- Modify: `plugins/OWNER/unblacklist.js`
- Modify: `plugins/OWNER/unblock.js`

- [ ] **Step 1: Clean up plugins/OWNER/list block.js**
  Remove `index` (line 29).
- [ ] **Step 2: Clean up plugins/OWNER/list prem gc.js**
  Remove `groupId` (line 37).
- [ ] **Step 3: Clean up plugins/OWNER/list prem.js**
  Remove `docId` (line 13) and `index` (line 37).
- [ ] **Step 4: Clean up plugins/OWNER/list sewa.js**
  Remove `sender`, `message` (line 6), and `index` (line 27).
- [ ] **Step 5: Clean up plugins/OWNER/out all grub.js**
  Remove `sender` (line 4).
- [ ] **Step 6: Clean up plugins/OWNER/out grub.js**
  Remove `sender` (line 2).
- [ ] **Step 7: Clean up plugins/OWNER/set name.js**
  Remove `remoteJid` and `message` (line 2).
- [ ] **Step 8: Clean up plugins/OWNER/sewabot.js**
  Remove `findSewa` (line 1), `sender` (line 7), `res` (line 91), and `err` (line 92).
- [ ] **Step 9: Clean up plugins/OWNER/sewabotid.js**
  Remove `findSewa` (line 1) and `sender` (line 7).
- [ ] **Step 10: Clean up plugins/OWNER/tambah sewa.js**
  Remove `hariini` (line 3), `sender` (line 6), `timestampExpiration` (line 72), `res` (line 99), and `err` (line 100).
- [ ] **Step 11: Clean up plugins/OWNER/toadmin.js**
  Remove `sender` (line 4).
- [ ] **Step 12: Clean up plugins/OWNER/unblacklist.js**
  Remove `docId` and `userData` (line 43).
- [ ] **Step 13: Clean up plugins/OWNER/unblock.js**
  Remove `extSender` (line 7).
- [ ] **Step 14: Commit changes for Task 3**

### Task 4: Cleanup plugins/TOOLS, plugins/PUSHKONTAK, plugins/STORE

**Files:**
- Modify: `plugins/TOOLS/lid.js`
- Modify: `plugins/TOOLS/numberbot.js`
- Modify: `plugins/TOOLS/rvo.js`
- Modify: `plugins/TOOLS/to mp3.js`
- Modify: `plugins/TOOLS/to vn.js`
- Modify: `plugins/TOOLS/voicechanger.js`
- Modify: `plugins/PUSHKONTAK/pushkontak.js`
- Modify: `plugins/PUSHKONTAK/totalgc2.js`
- Modify: `plugins/STORE/proses.js`
- Modify: `plugins/STORE/reset list.js`

- [ ] **Step 1: Clean up plugins/TOOLS/lid.js**
  Remove `sender` (line 2).
- [ ] **Step 2: Clean up plugins/TOOLS/numberbot.js**
  Remove `content` (line 4).
- [ ] **Step 3: Clean up plugins/TOOLS/rvo.js**
  Remove `sender` (line 8).
- [ ] **Step 4: Clean up plugins/TOOLS/to mp3.js**
  Remove `__dirname` (line 10) and `content` (line 13).
- [ ] **Step 5: Clean up plugins/TOOLS/to vn.js**
  Remove `content` (line 8).
- [ ] **Step 6: Clean up plugins/TOOLS/voicechanger.js**
  Remove `generateUniqueFilename` (line 3).
- [ ] **Step 7: Clean up plugins/PUSHKONTAK/pushkontak.js**
  Remove `sender` (line 15).
- [ ] **Step 8: Clean up plugins/PUSHKONTAK/totalgc2.js**
  Remove `totalCommunities` (line 20).
- [ ] **Step 9: Clean up plugins/STORE/proses.js**
  Remove `senderType` (line 16).
- [ ] **Step 10: Clean up plugins/STORE/reset list.js**
  Remove `clearCache` (line 3).
- [ ] **Step 11: Commit changes for Task 4**

### Task 5: Final Verification

- [ ] **Step 1: Run fresh lint check on the affected directories**
- [ ] **Step 2: Verify that no unused variable warnings remain for these directories**
