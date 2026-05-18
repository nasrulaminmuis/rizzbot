# Rizzbot Comprehensive Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Perform a comprehensive code review and refactoring of the Rizzbot codebase focusing on Core Architecture, Security, and UI/UX standardization, validated purely via static analysis.

**Architecture:** We will systematically refactor the core modules (`connection`, `handler`, `database`, `utils`) to use modern ESM syntax, strict error handling, and parameterized database queries. We will introduce a centralized response builder to standardize UI/UX messages across all plugins. Validation is done via ESLint (static analysis) since runtime testing of the WhatsApp connection is prohibited.

**Tech Stack:** Node.js (ESM), better-sqlite3, baileys, ESLint.

---

### Task 1: Setup Static Analysis (ESLint)
Since we cannot execute the bot, we will rely on static analysis to catch errors during the refactor.

**Files:**
- Create: `eslint.config.js` (or `.eslintrc.json` depending on ESLint version)
- Modify: `package.json`

- [ ] **Step 1: Update package.json to include ESLint**
Modify `package.json` to add `eslint` as a devDependency and a `lint` script.
```json
  "scripts": {
    "start": "node index.js",
    "lint": "eslint ."
  },
  "devDependencies": {
    "eslint": "^8.57.0"
  }
```

- [ ] **Step 2: Create ESLint Configuration**
Create `.eslintrc.json` in the root directory.
```json
{
  "env": {
    "node": true,
    "es2021": true
  },
  "extends": "eslint:recommended",
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module"
  },
  "rules": {
    "no-unused-vars": "warn",
    "no-undef": "error"
  }
}
```

- [ ] **Step 3: Verify Linting Setup**
Run: `npm run lint || true`
Expected: Output showing current linting errors in the project, confirming ESLint is working.

- [ ] **Step 4: Commit**
```bash
git add package.json .eslintrc.json
git commit -m "chore: setup eslint for static analysis"
```

### Task 2: Refactor `lib/utils.js` (Maintainability)
Review and clean up utility functions. Ensure proper ESM exports and remove duplicates.

**Files:**
- Modify: `lib/utils.js`

- [ ] **Step 1: Inspect `lib/utils.js`**
Run: `cat lib/utils.js` (or use read_file) to understand current exports and identify bloated or duplicate functions.

- [ ] **Step 2: Apply Refactoring**
Update `lib/utils.js` to ensure all functions use `export const ...` or are cleanly grouped. Add JSDoc comments to major functions for better intellisense.
```javascript
/**
 * Logs a message with a timestamp.
 * @param {string} context - The context or module name.
 * @param {string} message - The message to log.
 */
export function logWithTime(context, message) {
    // Keep existing implementation, just ensure clean syntax
}
```

- [ ] **Step 3: Run Static Analysis**
Run: `npm run lint lib/utils.js`
Expected: PASS (No fatal syntax errors).

- [ ] **Step 4: Commit**
```bash
git add lib/utils.js
git commit -m "refactor(core): modularize and document utils.js"
```

### Task 3: Refactor Database Layer (Security)
Ensure all queries in `lib/database.js` use parameterized inputs to prevent SQL injection.

**Files:**
- Modify: `lib/database.js`

- [ ] **Step 1: Inspect Database Queries**
Review `lib/database.js` looking for string interpolation (`${...}`) inside `.prepare()` statements.

- [ ] **Step 2: Implement Parameterized Queries**
Rewrite any vulnerable queries. For example, change:
```javascript
// BAD
db.prepare(`SELECT * FROM users WHERE id = '${id}'`).get();
```
to:
```javascript
// GOOD
db.prepare(`SELECT * FROM users WHERE id = ?`).get(id);
```

- [ ] **Step 3: Run Static Analysis**
Run: `npm run lint lib/database.js`
Expected: PASS

- [ ] **Step 4: Commit**
```bash
git add lib/database.js
git commit -m "refactor(db): enforce parameterized queries for security"
```

### Task 4: Standardize Bot Responses (UI/UX)
Create a centralized response builder to ensure consistent messaging across all plugins.

**Files:**
- Create: `lib/responses.js`

- [ ] **Step 1: Create Response Builder**
Create `lib/responses.js` with the following content:
```javascript
export const Responses = {
    success: (msg) => `✅ *Sukses*\n\n${msg}`,
    error: (msg) => `❌ *Kesalahan*\n\n${msg}`,
    warning: (msg) => `⚠️ *Peringatan*\n\n${msg}`,
    info: (msg) => `ℹ️ *Informasi*\n\n${msg}`
};
```

- [ ] **Step 2: Verify Syntax**
Run: `npm run lint lib/responses.js`
Expected: PASS

- [ ] **Step 3: Commit**
```bash
git add lib/responses.js
git commit -m "feat(ui): add centralized response builder"
```

### Task 5: Refactor `lib/handler.js`
Streamline command execution and integrate the new Response builder for unhandled errors.

**Files:**
- Modify: `lib/handler.js`

- [ ] **Step 1: Inspect `lib/handler.js`**
Review the file for error handling blocks (try/catch).

- [ ] **Step 2: Implement Global Error Handling**
Update the main execution block in `lib/handler.js` to catch errors and use the new response builder.
```javascript
import { Responses } from './responses.js';

// ... inside the main try/catch block
} catch (error) {
    console.error('Handler Error:', error);
    // Replace raw error dumping with standard response
    await sock.sendMessage(remoteJid, { text: Responses.error('Terjadi kesalahan internal saat memproses perintah.') });
}
```

- [ ] **Step 3: Run Static Analysis**
Run: `npm run lint lib/handler.js`
Expected: PASS

- [ ] **Step 4: Commit**
```bash
git add lib/handler.js
git commit -m "refactor(core): implement centralized error handling in handler"
```

### Task 6: UI/UX Menu Redesign (`plugins/menu.js`)
Apply the new standard and clean layout to the main menu.

**Files:**
- Modify: `plugins/menu.js`

- [ ] **Step 1: Inspect Menu Output**
Review how the menu string is currently built.

- [ ] **Step 2: Redesign Menu Layout**
Refactor the string construction to use cleaner block elements and spacing. Example structural change:
```javascript
import { Responses } from '../../lib/responses.js'; // Adjust path as needed

// ...
const menuText = `
╔═════════════════════════════════╗
║ 🤖 *Rizzbot Main Menu*
╠═════════════════════════════════╣
║ 👤 User: ${userName}
║ 📊 Status: ${status}
╚═════════════════════════════════╝

*Available Commands:*
...
`;
```

- [ ] **Step 3: Run Static Analysis**
Run: `npm run lint plugins/menu.js`
Expected: PASS

- [ ] **Step 4: Commit**
```bash
git add plugins/menu.js
git commit -m "refactor(ui): redesign main menu layout"
```