const style = {
  header: '─── ` 「 %title 」 ` ───\n\n',
  footer: '\n\n──────────────────',
  bullet: '◦ ',
  divider: '─'.repeat(25),
  line: '│ ',
  corner: '╰─ '
};

/**
 * Apply styling to a given text.
 * @param {string} text - The text to style.
 * @param {string} [type='default'] - The type of styling to apply.
 * @param {string} [title='INFO'] - Title for header style.
 * @returns {string} The styled text.
 */
function applyStyle(text, type = 'default', title = 'INFO') {
  switch (type) {
    case 'header':
      return `${style.header.replace('%title', title.toUpperCase())}${text}${style.footer}`;
    case 'bullet':
      return `${style.bullet}${text}`;
    case 'premium':
      return `┏━━━━━━━━━━━━━━━━┓\n┃ ${title.toUpperCase()}\n┗━━━━━━━━━━━━━━━━┛\n\n${text}`;
    default:
      return text;
  }
}

export {
  style,
  applyStyle
};
