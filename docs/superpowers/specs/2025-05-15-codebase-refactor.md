# Rizzbot Codebase Refactor Design

**Goal:** Modernize the Rizzbot codebase to use ESM consistently, improve security with SQL placeholders, and enhance developer experience with a robust `Messenger` utility.

## Architecture Improvements

### 1. Unified Messaging Service (`lib/messenger.js`)
- **ESM Conversion:** All utility files will use `export` instead of `module.exports`.
- **Messenger Class:** A robust class that wraps `sock.sendMessage`.
  - `constructor(sock, m)`: `m` is the `messageInfo` object from `serializeMessage`.
  - `reply(text, styled)`: Uses `style.js` for headers/footers.
  - `sendText(text, mentions)`: Automatic @mention support.
  - `sendImage(url/buffer, caption, mentions)`: Unified image sending.
  - `isAdmin()`: Check if sender is group admin.
  - `isBotAdmin()`: Check if bot is group admin.
  - `isOwner()`: Check if sender is bot owner.
  - `isPremium()`: Check if sender is premium.

### 2. Enhanced Plugin Dispatcher (`handle/plugins.js`)
- **Metadata-Driven Logic:** The dispatcher will automatically handle permissions based on plugin metadata:
  - `isOwner`: Only bot owners.
  - `isAdmin`: Only group admins.
  - `isGroup`: Only in groups.
  - `isPrivate`: Only in private chats.
  - `isPremium`: Only premium users.
  - `isBotAdmin`: Requires bot to be admin.
- **Error Handling:** Centralized error logging for plugin execution.

### 3. Plugin Standardization
- All plugins will follow a consistent structure:
  ```javascript
  async function handle(sock, m, messenger) {
    // Implementation using messenger
  }

  export default {
    name: 'Command Name',
    Commands: ['cmd'],
    isAdmin: true, // Group Admin
    isOwner: false, // Bot Owner
    isGroup: true,
    handle
  };
  ```

### 4. Database Security
- Ensure all queries in `lib/users.js`, `lib/group.js`, and `lib/sewa.js` use prepared statements with `?` placeholders.

## Proposed Changes

### lib/messenger.js
- Convert to ESM.
- Add methods: `sendTextWithMentions`, `isAdmin`, `isBotAdmin`, `isOwner`, `isPremium`.

### handle/plugins.js
- Update `process` function to check all new metadata fields.
- Ensure `messenger` is passed as the third argument to `handle`.

### plugins/ADMIN/*.js
- Remove manual admin/group checks.
- Replace `sock.sendMessage` with `messenger.reply` or `messenger.sendText`.

## Verification Plan
- Since I cannot run the code, I will perform static analysis:
  - Verify all imports/exports match.
  - Verify variable names are consistent across files.
  - Verify SQL queries for placeholder usage.
