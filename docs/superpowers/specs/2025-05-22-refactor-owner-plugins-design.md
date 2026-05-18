# Refactor OWNER Plugins to Rizzbot Architecture

**Date:** 2025-05-22
**Status:** Approved (Direct Instruction)

## 1. Purpose
Refactor the first 20 plugins in `plugins/OWNER/` to align with the new Rizzbot architecture for better consistency, reduced boilerplate, and improved maintainability.

## 2. Constraints & Requirements
- **Function Signature:** `handle(sock, m, messenger)`
- **Metadata:** Use `isOwner: true` for owner-only plugins.
- **Messaging:** Use `messenger.reply(text, true)` for success responses.
- **No Boilerplate:** Remove internal `isOwner` checks as the dispatcher handles them.
- **Scope:** First 20 files in `plugins/OWNER/` alphabetically.

## 3. Architecture
- **Dispatcher:** `handle/plugins.js` will continue to handle permissions based on metadata.
- **Plugins:** Individual files will focus solely on command logic.
- **Messenger:** `lib/messenger.js` provides the `reply` method.

## 4. Implementation Steps
1. Identify the first 20 files in `plugins/OWNER/`.
2. For each file:
    - Update `handle` signature.
    - Extract message data from `m`.
    - Update success responses to use `messenger.reply(text, true)`.
    - Update metadata to include `isOwner: true`.
    - Remove redundant checks.
3. Verify structural integrity of refactored files.

## 5. File List (First 20)
1. `add global badword.js`
2. `add level.js`
3. `add limit.js`
4. `add money.js`
5. `add owner.js`
6. `add plugin.js`
7. `add premium.js`
8. `add respon.js`
9. `addpremgrub.js`
10. `backup.js`
11. `blacklist.js`
12. `block.js`
13. `buat story.js`
14. `cleandb.js`
15. `clear sesi.js`
16. `clearchat.js`
17. `create grub.js`
18. `del global badword.js`
19. `del owner.js`
20. `del plugin.js`
