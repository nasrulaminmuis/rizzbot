# Remove Unused Variables Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Clean up the codebase by removing unused variables identified by ESLint to improve maintainability and reduce noise.

**Architecture:** Surgical removal of identified unused variables based on existing ESLint reports (`unused_vars.json` and `grouped_unused_vars.json`).

**Tech Stack:** Node.js (JavaScript).

---

## Task 1: Clean up lib/ and handle/ directories

**Files:**
- `handle/MODE ON/handler.js`
- `handle/sewa.js`
- `lib/autorusuh.js`
- `lib/cache.js`
- `lib/connection.js`
- `lib/features.js`
- `lib/games/math.js`
- `lib/migrate.js`
- `lib/participant_update.js`
- `lib/plugins.js`
- `lib/scheduled.js`

- [ ] **Step 1: Remove unused variables in handle/ and lib/**
  - Remove `docId` in `handle/MODE ON/handler.js` (line 597)
  - Remove `messenger` in `handle/sewa.js` (line 40)
  - Remove `id`, `isQuoted`, `content`, `message`, `sender`, `pushName` in `lib/autorusuh.js` (lines 356-362)
  - Remove `groupTimeout` in `lib/cache.js` (line 6)
  - Remove `logWithTime`, `sleep`, `extractNumbers` in `lib/connection.js` (lines 16, 23, 24)
  - Remove `fs`, `path` in `lib/features.js` (lines 1, 2)
  - Remove `reject` in `lib/games/math.js` (line 46)
  - Remove `getDb` in `lib/migrate.js` (line 12) and `isMigrated` (line 304)
  - Remove `config`, `sendImagesWithMentionNotQuoted`, `getProfilePictureUrl`, `updateUser`, `docId`, `store` in `lib/participant_update.js`
  - Remove `__dirname` in `lib/plugins.js` (line 6)
  - Remove `moment`, `path`, `fs`, `readGroup`, `convertTime`, `logTracking`, `waitForBaileysReady`, `getGroupMetadataSafe`, `sock` in `lib/scheduled.js`

- [ ] **Step 2: Commit changes for lib/ and handle/**
  - `git add lib/ handle/`
  - `git commit -m "refactor: remove unused variables in lib and handle"`

## Task 2: Clean up plugins/ directory (OWNER)

**Files:** Many files in `plugins/OWNER/`

- [ ] **Step 1: Remove unused variables in plugins/OWNER/**
  - `add level.js`: `sendMessageWithMention`, `docId`
  - `add limit.js`: `sendMessageWithMention`, `docId`
  - `add money.js`: `sendMessageWithMention`, `convertToJid`, `docId`
  - `add owner.js`: `reply`
  - `add plugin.js`: `reply`
  - `add premium.js`: `sendMessageWithMention`, `remoteJid`, `message`, `sender`, `mentionedJid`, `isQuoted`, `docId`
  - ... (and others listed in `grouped_unused_vars.json`)

- [ ] **Step 2: Commit changes for plugins/OWNER/**
  - `git add plugins/OWNER/`
  - `git commit -m "refactor: remove unused variables in plugins/OWNER"`

## Task 3: Clean up remaining plugins/ directories

**Files:** `plugins/PUSHKONTAK/`, `plugins/STORE/`, `plugins/TOOLS/`

- [ ] **Step 1: Remove unused variables in other plugins/**
  - `plugins/PUSHKONTAK/pushkontak.js`: `sender`
  - `plugins/PUSHKONTAK/totalgc2.js`: `totalCommunities`
  - `plugins/STORE/proses.js`: `senderType`
  - `plugins/STORE/reset list.js`: `clearCache`
  - `plugins/TOOLS/lid.js`: `sender`
  - `plugins/TOOLS/numberbot.js`: `content`
  - `plugins/TOOLS/rvo.js`: `sender`
  - `plugins/TOOLS/to mp3.js`: `__dirname`, `content`
  - `plugins/TOOLS/to vn.js`: `content`
  - `plugins/TOOLS/voicechanger.js`: `generateUniqueFilename`

- [ ] **Step 2: Commit changes for other plugins**
  - `git add plugins/`
  - `git commit -m "refactor: remove unused variables in remaining plugins"`

## Task 4: Final Verification

- [ ] **Step 1: Check for any syntax errors**
  - Run `node -c` on modified files if possible.
- [ ] **Step 2: Run ESLint (if possible) to verify reduction**
