# Design Specification: Rizzbot Comprehensive Refactor (2026-05-18)

## 1. Objective
Transform 'rizzbot' into a professional, secure, and highly maintainable WhatsApp bot framework while improving user experience through consistent visual responses.

## 2. Architecture Changes

### A. Security Hardening
- **Environment Variables:** Transition secrets from `config.js` to a `.env` file (e.g., `NOMOR_BOT`, `DATA_OWNER`, `PANEL_KEY`).
- **Config Refactor:** Update `config.js` to use `dotenv` and provide safe defaults.
- **Input Sanitization:** Add a sanitization layer in `serializeMessage.js` to strip dangerous characters or excessive whitespace before commands reach plugins.

### B. Maintainability & Code Quality
- **Utility Modularization:** Split the bloated `lib/utils.js` into:
  - `lib/utils/media.js`: Media handling and processing.
  - `lib/utils/time.js`: Time and duration formatting.
  - `lib/utils/string.js`: String manipulation and formatting.
  - `lib/utils/system.js`: System-level tools (cleanup, backup, restart).
- **Plugin Schema Standardization:** Enhance the plugin interface to support metadata:
  ```javascript
  export default {
    name: 'Example',
    commands: ['test'],
    isAdmin: true,
    isGroup: true,
    desc: 'Description here',
    async handle(sock, m) { ... }
  }
  ```
- **Middleware Integration:** Update `handle/plugins.js` to automatically handle `isAdmin`, `isGroup`, and `limit` checks based on plugin metadata.

### C. UI/UX Improvements
- **Unified Message Service (`lib/messenger.js`):** A wrapper around `sock.sendMessage` that:
  - Automatically adds consistent footers/headers.
  - Supports "styled" responses (fancy fonts, boxes).
  - Handles "reply" logic implicitly.
- **Global Stylization:** Create `lib/style.js` to manage themed Unicode characters and layout templates.

### D. Performance Optimization
- **Database Statement Caching:** Update `lib/database.js` and entity files (`users.js`, `group.js`) to prepare all SQL statements once during initialization rather than per-query.
- **Improved Plugin Loading:** Refactor `lib/plugins.js` to avoid redundant file reads and improve hot-reload efficiency.

## 3. Data Flow
1. `connection.js` receives raw message.
2. `serializeMessage.js` cleans and formats the message object.
3. `handler.js` runs pre-process handlers (AFK, Anti-link, etc.).
4. `handle/plugins.js` matches the command and checks metadata requirements (permissions, limits).
5. Plugin logic executes and uses `lib/messenger.js` to send standardized responses.

## 4. Verification Plan
- **Unit Tests:** Create a test suite for `lib/utils` and `lib/messenger`.
- **Manual Verification:** 
  - Verify `.env` loading.
  - Verify permission checks (non-admin attempting admin commands).
  - Verify database integrity after prepared statement refactor.
