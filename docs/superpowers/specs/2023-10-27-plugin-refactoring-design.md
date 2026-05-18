# Spec: Plugin Refactoring for Premium UI/UX

## Context
The project is transitioning to a "Premium UI/UX" standard. This involves updating all plugin files to use a new command syntax (spaces instead of hyphens) and a consistent, elegant Indonesian-language interface.

## Goals
1.  Refactor all `.js` files in the `plugins/` directory (excluding those already updated).
2.  Update command syntax in `Commands: [...]` from hyphenated to space-separated.
3.  Update the `handle` function to use the new `messenger.reply(text, true, 'TITLE')` standard.
4.  Ensure all UI text is in clear, formal Indonesian.
5.  Incorporate specific premium emojis: `✧`, `◈`, `◦`, `✦`, `🛡️`, `🛠️`, `⭐`, `💰`, `ℹ️`, `👥`.
6.  Remove ASCII boxes and ensure clean layout for WhatsApp.

## Architecture & Logic Changes

### Command Syntax
- `Commands: ["add-owner"]` -> `Commands: ["add owner"]`
- `m.command` now captures the full string (e.g., "add owner").
- `m.content` captures everything after the command.

### UI Standard
- **Headers**: `✧ *TITLE* ✧`
- **Sections**: `◈ *SECTION TITLE*`
- **List Items**: `◦ Item text`
- **Success/Error States**: Use formal Indonesian (e.g., "BERHASIL", "PERINGATAN", "GAGAL").

### Code Structure
- Wrap `handle` logic in `try-catch` blocks where appropriate.
- Ensure all English messages (error codes, usage instructions) are translated.

## Verification Plan
1.  Manual check of refactored files for syntax errors.
2.  Verify that `Commands` array uses spaces.
3.  Ensure `messenger.reply` calls follow the new signature.
4.  Validate that all text is in Indonesian.
