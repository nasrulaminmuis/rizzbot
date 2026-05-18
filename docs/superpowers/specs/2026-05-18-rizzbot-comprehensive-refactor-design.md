# Rizzbot Comprehensive Refactor & Review Design

## 1. Overview
The goal of this project is to perform a comprehensive code review and refactoring of the entire Rizzbot WhatsApp bot codebase (~14,000 LOC). The focus is on improving Maintainability, Security, and UI/UX (Bot Responses), without executing the project directly. We will update `package.json` if new dependencies are necessary. 

## 2. Scope & Execution Phases
Because the project is vast, the execution will be divided into four distinct phases.

### Phase 1: Core Architecture & Maintainability
**Objective:** Stabilize the foundation of the bot.
- **Connection & Initialization:** Refactor `lib/connection.js` and `main.js` to handle WhatsApp connection state predictably. Ensure `baileys` connection logic uses modern async/await patterns and proper reconnection strategies.
- **Message Handler:** Streamline `lib/handler.js`. Ensure command routing and middleware logic is cleanly separated, reducing cognitive load and file size.
- **Utility Functions:** Review `lib/utils.js` and `lib/exif.js`. Standardize exports (ESM) and eliminate duplicate logic.

### Phase 2: Security & Database Integrity
**Objective:** Protect system state and user data.
- **Database Layer (`lib/database.js`):** Review all `better-sqlite3` operations to ensure strict use of prepared statements and parameterized queries, eliminating any risk of SQL injection.
- **Input Validation:** Ensure user inputs from WhatsApp messages are strictly validated before being processed or inserted into the database.
- **Credential Protection:** Verify that session files (`/tmp`, `/session`) and `.env` variables are never exposed in bot error messages or logs. 

### Phase 3: UI/UX & Response Standardization
**Objective:** Provide a polished, consistent user experience.
- **Standardized Messaging:** Create centralized response builders for common messages (Success, Error, Warning, Info).
- **Menu Re-design (`plugins/menu.js`):** Refactor the main menu to be visually clean (using Unicode block characters, consistent spacing, and clear categorization).
- **Error Handling UI:** Catch unhandled exceptions gracefully and return user-friendly error messages (e.g., "Terjadi kesalahan internal. Tim developer telah diberitahu.") rather than dumping stack traces to the chat.

### Phase 4: Plugins Cleanup
**Objective:** Propagate the architectural standards to all features.
- Apply the centralized messaging standard to commands in `plugins/ADMIN/`, `plugins/GROUP/`, `plugins/OWNER/`, etc.
- Remove redundant boilerplate code from individual plugin files.
- Ensure all plugins export a standardized interface `(async function handler(message, context))` or similar.

## 3. Constraints
- **No execution:** The bot will not be run locally. All logic must be validated via static analysis and expert review.
- **Dependency strategy:** No installation. Will only update `package.json` for essential security or utility updates (e.g., updating a critically outdated dependency).

## 4. Risks & Mitigations
- **Risk:** Breaking changes in core affecting plugins.
  - *Mitigation:* We define the core API in Phase 1 and strictly adhere to it when updating plugins in Phase 4.
- **Risk:** Loss of specific feature logic during cleanup.
  - *Mitigation:* Targeted refactoring using AST-like parsing logic or careful search/replace to preserve business logic while updating syntax.
