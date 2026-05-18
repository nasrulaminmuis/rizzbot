/**
 * String manipulation helpers
 */

const removeSpace = (str) => str ? str.replace(/\s+/g, ' ').trim() : '';

const isUrlInText = (str) => /https?:\/\/\S+/i.test(str);

const toText = (obj) => typeof obj === 'object' ? JSON.stringify(obj) : String(obj);

const readMore = () => String.fromCharCode(8206).repeat(4001);

const style = (text) => text;

const cleanText = (text) => {
  if (typeof text !== 'string') return text;
  return text.trim();
};

const extractNumber = (text) => {
  if (typeof text !== 'string') return '';
  return text.replace(/[^0-9]/g, '');
};

function extractNumbers(text) {
  const numbers = text.match(/\d+/g);
  return numbers ? numbers.join('') : '';
}

export {
  removeSpace,
  isUrlInText,
  toText,
  readMore,
  style,
  cleanText,
  extractNumber,
  extractNumbers
};
