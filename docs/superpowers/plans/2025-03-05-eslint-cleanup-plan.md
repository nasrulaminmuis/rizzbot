# ESLint Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove 81 unused variables across the project to reach 0 ESLint issues.

**Architecture:** Surgical manual removal of unused variables identified by ESLint.

**Tech Stack:** JavaScript (ES Modules), ESLint.

---

### Task 1: Fix Unused Vars in `handle/` directory

**Files:**
- Modify: `handle/MODE ON/handler.js`
- Modify: `handle/afk.js`
- Modify: `handle/autoblock_chatprivate.js`
- Modify: `handle/badword_pribadi.js`
- Modify: `handle/chat.js`
- Modify: `handle/sewa.js`

- [ ] **Step 1: Fix `handle/MODE ON/handler.js`**
  Remove `docId` at line 597.
- [ ] **Step 2: Fix `handle/afk.js`**
  Remove `logTracking`, `convertToJid` at line 2.
  Remove `remoteJid`, `message` from destructuring at line 8.
- [ ] **Step 3: Fix `handle/autoblock_chatprivate.js`**
  Remove `messenger` from parameters at line 8.
- [ ] **Step 4: Fix `handle/badword_pribadi.js`**
  Remove `message` from destructuring at line 11.
- [ ] **Step 5: Fix `handle/chat.js`**
  Remove `messenger` from parameters at line 10.
- [ ] **Step 6: Fix `handle/sewa.js`**
  Remove `messenger` from parameters at line 40.
- [ ] **Step 7: Run lint to verify**
  Run: `npx eslint handle/`

### Task 2: Fix Unused Vars in `lib/` directory (Part 1)

**Files:**
- Modify: `lib/autorusuh.js`
- Modify: `lib/cache.js`
- Modify: `lib/connection.js`
- Modify: `lib/features.js`
- Modify: `lib/games/math.js`

- [ ] **Step 1: Fix `lib/autorusuh.js`**
  Remove `id`, `isQuoted`, `content`, `message`, `sender`, `pushName` from destructuring starting at line 356.
- [ ] **Step 2: Fix `lib/cache.js`**
  Remove `groupTimeout` at line 6.
- [ ] **Step 3: Fix `lib/connection.js`**
  Remove `logWithTime` at line 16, `sleep` at line 23, `extractNumbers` at line 24.
- [ ] **Step 4: Fix `lib/features.js`**
  Remove `fs` import at line 1, `path` import at line 2.
- [ ] **Step 5: Fix `lib/games/math.js`**
  Remove `reject` from Promise at line 46.

### Task 3: Fix Unused Vars in `lib/` directory (Part 2)

**Files:**
- Modify: `lib/migrate.js`
- Modify: `lib/participant_update.js`
- Modify: `lib/plugins.js`
- Modify: `lib/scheduled.js`

- [ ] **Step 1: Fix `lib/migrate.js`**
  Remove `getDb` at line 12, `isMigrated` at line 304.
- [ ] **Step 2: Fix `lib/participant_update.js`**
  Remove `config` import at line 2, `sendImagesWithMentionNotQuoted` at line 7, `getProfilePictureUrl` at line 14, `updateUser` at line 16.
  Remove `docId` at line 31, `store` at line 56.
- [ ] **Step 3: Fix `lib/plugins.js`**
  Remove `__dirname` at line 6.
- [ ] **Step 4: Fix `lib/scheduled.js`**
  Remove `moment` at line 1, `path` at line 2, `fs` at line 4.
  Remove `readGroup` at line 8, `convertTime` and `logTracking` at line 9.
  Remove `waitForBaileysReady` at line 19, `getGroupMetadataSafe` at line 40, `sock` at line 92.

### Task 4: Fix Unused Vars in `plugins/` directory (Part 1 - OWNER)

**Files:**
- Modify: `plugins/OWNER/add level.js`
- Modify: `plugins/OWNER/del premium.js`
- Modify: `plugins/OWNER/list block.js`
- Modify: `plugins/OWNER/list prem gc.js`
- Modify: `plugins/OWNER/list prem.js`
- Modify: `plugins/OWNER/list sewa.js`
- Modify: `plugins/OWNER/out all grub.js`
- Modify: `plugins/OWNER/out grub.js`

- [ ] **Step 1: Fix `plugins/OWNER/add level.js`**
  Remove `sendMessageWithMention` import at line 2.
- [ ] **Step 2: Fix `plugins/OWNER/del premium.js`**
  Remove `sender` from destructuring at line 5.
- [ ] **Step 3: Fix `plugins/OWNER/list block.js`**
  Remove `index` from `forEach` at line 29.
- [ ] **Step 4: Fix `plugins/OWNER/list prem gc.js`**
  Remove `groupId` from `map` at line 37.
- [ ] **Step 5: Fix `plugins/OWNER/list prem.js`**
  Remove `docId` at line 13, `index` at line 37.
- [ ] **Step 6: Fix `plugins/OWNER/list sewa.js`**
  Remove `sender`, `message` from destructuring at line 6.
  Remove `index` at line 27.
- [ ] **Step 7: Fix `plugins/OWNER/out all grub.js`**
  Remove `sender` from destructuring at line 4.
- [ ] **Step 8: Fix `plugins/OWNER/out grub.js`**
  Remove `sender` from destructuring at line 2.

### Task 5: Fix Unused Vars in `plugins/` directory (Part 2 - OWNER & PUSHKONTAK)

**Files:**
- Modify: `plugins/OWNER/set name.js`
- Modify: `plugins/OWNER/sewabot.js`
- Modify: `plugins/OWNER/sewabotid.js`
- Modify: `plugins/OWNER/tambah sewa.js`
- Modify: `plugins/OWNER/toadmin.js`
- Modify: `plugins/OWNER/unblacklist.js`
- Modify: `plugins/OWNER/unblock.js`
- Modify: `plugins/PUSHKONTAK/pushkontak.js`
- Modify: `plugins/PUSHKONTAK/totalgc2.js`

- [ ] **Step 1: Fix `plugins/OWNER/set name.js`**
  Remove `remoteJid`, `message` from destructuring at line 2.
- [ ] **Step 2: Fix `plugins/OWNER/sewabot.js`**
  Remove `findSewa` import at line 1, `sender` at line 7, `res` and `err` from `try/catch` (if possible) or just acknowledge they are unused if they are part of a callback/promise. Line 91, 92 suggests they are in a function.
- [ ] **Step 3: Fix `plugins/OWNER/sewabotid.js`**
  Remove `findSewa` import at line 1, `sender` at line 7.
- [ ] **Step 4: Fix `plugins/OWNER/tambah sewa.js`**
  Remove `hariini` at line 3, `sender` at line 6.
  Remove `timestampExpiration` at line 72.
  Remove `res`, `err` at line 99, 100.
- [ ] **Step 5: Fix `plugins/OWNER/toadmin.js`**
  Remove `sender` at line 4.
- [ ] **Step 6: Fix `plugins/OWNER/unblacklist.js`**
  Remove `docId`, `userData` at line 43.
- [ ] **Step 7: Fix `plugins/OWNER/unblock.js`**
  Remove `extSender` at line 7.
- [ ] **Step 8: Fix `plugins/PUSHKONTAK/pushkontak.js`**
  Remove `sender` at line 15.
- [ ] **Step 9: Fix `plugins/PUSHKONTAK/totalgc2.js`**
  Remove `totalCommunities` at line 20.

### Task 6: Fix Unused Vars in `plugins/` directory (Part 3 - STORE, TOOLS & Final)

**Files:**
- Modify: `plugins/STORE/proses.js`
- Modify: `plugins/STORE/reset list.js`
- Modify: `plugins/TOOLS/lid.js`
- Modify: `plugins/TOOLS/numberbot.js`
- Modify: `plugins/TOOLS/rvo.js`
- Modify: `plugins/TOOLS/to mp3.js`
- Modify: `plugins/TOOLS/to vn.js`
- Modify: `plugins/TOOLS/voicechanger.js`

- [ ] **Step 1: Fix `plugins/STORE/proses.js`**
  Remove `senderType` at line 16.
- [ ] **Step 2: Fix `plugins/STORE/reset list.js`**
  Remove `clearCache` import at line 3.
- [ ] **Step 3: Fix `plugins/TOOLS/lid.js`**
  Remove `sender` at line 2.
- [ ] **Step 4: Fix `plugins/TOOLS/numberbot.js`**
  Remove `content` at line 4.
- [ ] **Step 5: Fix `plugins/TOOLS/rvo.js`**
  Remove `sender` at line 8.
- [ ] **Step 6: Fix `plugins/TOOLS/to mp3.js`**
  Remove `__dirname` at line 10, `content` at line 13.
- [ ] **Step 7: Fix `plugins/TOOLS/to vn.js`**
  Remove `content` at line 8.
- [ ] **Step 8: Fix `plugins/TOOLS/voicechanger.js`**
  Remove `generateUniqueFilename` import at line 3.
- [ ] **Step 9: Final lint check**
  Run: `npx eslint .`
  Expected: 0 errors, 0 warnings.
