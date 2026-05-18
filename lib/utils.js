import fs from 'fs';
import fsp from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import chalk from 'chalk';
import archiver from 'archiver';
import ffmpeg from 'fluent-ffmpeg';
import moment from 'moment-timezone';
import levenshtein from 'fast-levenshtein';
import { downloadContentFromMessage } from 'baileys';

import { logger } from './logger.js';
import config from '../config.js';

// --- RE-EXPORTS ---

export {
  formatDuration,
  getCurrentDate,
  getCurrentTime,
  getGreeting,
  getHari,
  convertTime,
  getTimeRemaining,
  formatRemainingTime,
  selisihHari,
  hariini
} from './utils/time.js';

export {
  removeSpace,
  isUrlInText,
  toText,
  readMore,
  style,
  cleanText,
  extractNumber,
  extractNumbers
} from './utils/string.js';

// --- IMPORTS FOR INTERNAL USE ---

import { extractNumber, extractNumbers, removeSpace, isUrlInText, toText, readMore, style, cleanText } from './utils/string.js';
import {
  formatDuration,
  getCurrentDate,
  getCurrentTime,
  getGreeting,
  getHari,
  convertTime,
  getTimeRemaining,
  formatRemainingTime,
  selisihHari,
  hariini
} from './utils/time.js';

// --- UTILITY FUNCTIONS ---

/**
 * Log message with colored timestamp and name
 * @param {string} pushName - Name to display
 * @param {string} content - Message content
 * @param {string} color - Color name (hijau, merah, biru, kuning, ungu, cyan)
 */
export function logWithTime(pushName, content, color = 'hijau') {
  if (!content || typeof content !== 'string') return;
  const trimmedContent = content.trim();
  if (!trimmedContent) return;

  const now = moment().tz('Asia/Jakarta');
  const time = chalk.blue(`[${now.format('HH:mm')}]`);
  const name = chalk.yellow(pushName);

  const colors = {
    hijau: chalk.greenBright,
    merah: chalk.redBright,
    biru: chalk.blueBright,
    kuning: chalk.yellowBright,
    ungu: chalk.magentaBright,
    cyan: chalk.cyanBright,
  };

  const messageColor = colors[color.toLowerCase()] || colors.hijau;

  if (config.mode === 'development') {
    console.log(`${time} ${name} : ${messageColor(trimmedContent)}`);
    logger.info(`${pushName} : ${trimmedContent}`);
  }
}

/**
 * Log warning message
 * @param {string} pushName
 * @param {string} content
 */
export const warning = (pushName, content) => logWithTime(pushName, content, 'kuning');

/**
 * Log danger/error message
 * @param {string} pushName
 * @param {string} content
 */
export const danger = (pushName, content) => logWithTime(pushName, content, 'merah');

/**
 * Log success message
 * @param {string} pushName
 * @param {string} content
 */
export const success = (pushName, content) => logWithTime(pushName, content, 'hijau');

/**
 * Find closest command using Levenshtein distance
 * @param {string} command - The input command
 * @param {Array} plugins - List of plugins
 * @returns {string|null} - The closest command or null
 */
export function findClosestCommand(command, plugins) {
  let closestCommand = null;
  let minDistance = Infinity;

  for (const plugin of plugins) {
    if (!plugin.Commands) continue;
    for (const pluginCommand of plugin.Commands) {
      const distance = levenshtein.get(command, pluginCommand);
      if (distance < minDistance) {
        minDistance = distance;
        closestCommand = pluginCommand;
      }
    }
  }

  return closestCommand && minDistance <= 3 ? closestCommand : null;
}

/**
 * Handle media downloads from WhatsApp messages
 * @param {Object} message - Baileys message object
 * @param {boolean} [isQuoted=false] - Whether it's a quoted message
 * @param {string} [folderPath=null] - Target folder path (defaults to ./tmp)
 * @returns {Promise<string|null>} - Filename or null if failed
 */
export async function downloadMedia(message, isQuoted = false, folderPath = null) {
  const targetFolder = folderPath ? path.resolve(folderPath) : path.resolve('./tmp');
  if (!fs.existsSync(targetFolder)) fs.mkdirSync(targetFolder, { recursive: true });

  const msg = isQuoted ? message.message?.extendedTextMessage?.contextInfo?.quotedMessage : message.message;
  if (!msg) return null;

  const type = Object.keys(msg)[0].replace('Message', '');
  const mediaMsg = msg[Object.keys(msg)[0]];

  try {
    const stream = await downloadContentFromMessage(mediaMsg, type === 'viewOnceV2' ? 'image' : type);
    const fileName = `${type}_${Date.now()}${type === 'sticker' ? '.webp' : type === 'audio' ? '.mp3' : type === 'video' ? '.mp4' : '.jpg'}`;
    const filePath = path.join(targetFolder, fileName);

    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    await fsp.writeFile(filePath, Buffer.concat(chunks));
    return fileName;
  } catch (error) {
    console.error('Download media error:', error);
    return null;
  }
}

/**
 * Send message with mention to a JID
 * @param {Object} sock - Baileys socket
 * @param {string} remoteJid - Destination JID
 * @param {string} text - Message text
 * @param {Object} [quoted=null] - Quoted message object
 * @param {string} [senderType='user'] - Sender type ('user' or 'lid')
 */
export async function sendMessageWithMention(sock, remoteJid, text, quoted = null, senderType = 'user') {
  const suffix = senderType === 'lid' ? '@lid' : '@s.whatsapp.net';
  const mentionedJid = [...text.matchAll(/@(\d+)/g)].map(m => `${m[1]}${suffix}`);

  return await sock.sendMessage(remoteJid, {
    text,
    contextInfo: { mentionedJid }
  }, { quoted });
}

/**
 * Get sender type from JID string
 * @param {string} jid
 * @returns {string} 'lid' or 'user'
 */
export const getSenderType = (jid) => (jid && jid.endsWith('@lid')) ? 'lid' : 'user';

/**
 * Map Baileys message type to simple category
 * @param {string} type - Original Baileys message type
 * @returns {string} 'text', 'image', 'video', 'sticker', 'audio', or 'unknown'
 */
export const getMessageType = (type) => {
  const map = {
    conversation: 'text',
    extendedTextMessage: 'text',
    imageMessage: 'image',
    videoMessage: 'video',
    stickerMessage: 'sticker',
    audioMessage: 'audio'
  };
  return map[type] || 'unknown';
};

/**
 * Check if a message has a quoted message context
 * @param {Object} m - Message object
 * @returns {boolean}
 */
export const isQuotedMessage = (m) => !!m.message?.extendedTextMessage?.contextInfo?.quotedMessage;

/**
 * Convert raw number or JID string to standard WhatsApp JID
 * @param {Object} sock
 * @param {string} input
 * @returns {Promise<string|null>}
 */
export const convertToJid = async (sock, input) => {
  if (!input) return null;
  const num = input.replace(/\D/g, '');
  return input.includes('@') ? input : `${num}@s.whatsapp.net`;
};

/**
 * Log tracking info if in development mode
 * @param {any} data
 */
export const logTracking = (data) => config.mode === 'development' && console.log(`[TRACK] ${data}`);

/**
 * Async delay
 * @param {number} ms - Milliseconds to sleep
 * @returns {Promise<void>}
 */
export const sleep = (ms) => new Promise(r => setTimeout(r, ms));

/**
 * Generate random hex string
 * @param {number} len - Byte length
 * @returns {string}
 */
export const random = (len) => crypto.randomBytes(len).toString('hex');

/**
 * Select a random item from an array
 * @param {Array} list
 * @returns {any}
 */
export const pickRandom = (list) => {
  if (!Array.isArray(list) || list.length === 0) return null;
  return list[Math.floor(list.length * Math.random())];
};

/**
 * Determine the target user JID from mentions, quoted message, or text content
 * @param {Array} mentionedJid
 * @param {Object} isQuoted
 * @param {string} content
 * @returns {string|null}
 */
export const determineUser = (mentionedJid, isQuoted, content) => {
  if (isQuoted && isQuoted.sender) return isQuoted.sender;
  if (mentionedJid && mentionedJid.length > 0) return mentionedJid[0];
  if (content) {
    const num = extractNumber(content);
    if (num && num.length >= 7) return `${num}@s.whatsapp.net`;
  }
  return null;
};

/**
 * Download media from the quoted message if it exists
 * @param {Object} message
 * @param {string} [folderPath=null]
 * @returns {Promise<string|null>}
 */
export async function downloadQuotedMedia(message, folderPath = null) {
  const quoted = message.message?.extendedTextMessage?.contextInfo?.quotedMessage;
  if (!quoted) return null;

  const dummyMessage = { message: quoted };
  return await downloadMedia(dummyMessage, false, folderPath);
}

/**
 * Create a ZIP backup of essential project directories and files
 * @returns {Promise<string>} - The filename of the created backup
 */
export async function createBackup() {
  const backupName = `backup_${moment().format('YYYYMMDD_HHmmss')}.zip`;
  const outputPath = path.join(process.cwd(), 'tmp', backupName);
  const output = fs.createWriteStream(outputPath);
  const archive = archiver('zip', { zlib: { level: 9 } });

  return new Promise((resolve, reject) => {
    output.on('close', () => resolve(backupName));
    archive.on('error', err => reject(err));
    archive.pipe(output);

    archive.file('config.js', { name: 'config.js' });
    archive.file('package.json', { name: 'package.json' });
    archive.directory('database/', 'database');
    archive.directory('plugins/', 'plugins');
    archive.directory('lib/', 'lib');
    archive.directory('handle/', 'handle');

    archive.finalize();
  });
}

/**
 * Placeholder for system reset logic
 * @returns {boolean}
 */
export const reset = () => true;

/**
 * Placeholder for resetting group-specific database entries
 */
export const resetGroupData = async () => true;

/**
 * Convert audio file to Opus format using ffmpeg
 * @param {string} inputPath
 * @returns {Promise<string>} - Path to the converted file
 */
export async function convertAudioToOpus(inputPath) {
  const outputPath = inputPath.replace(/\.[^.]+$/, '.opus');
  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .toFormat('opus')
      .on('error', err => reject(err))
      .on('end', () => resolve(outputPath))
      .save(outputPath);
  });
}

/**
 * Generate a unique filename with a timestamp and random bytes
 * @param {string} [ext='tmp'] - File extension
 * @returns {string}
 */
export const generateUniqueFilename = (ext = 'tmp') => {
  return `${Date.now()}_${crypto.randomBytes(4).toString('hex')}.${ext}`;
};

/**
 * Convert audio to a compatible MP3 format
 * @param {string} inputPath
 * @returns {Promise<string>} - Path to the converted MP3 file
 */
export const convertAudioToCompatibleFormat = async (inputPath) => {
  const outputPath = path.join(process.cwd(), 'tmp', generateUniqueFilename('mp3'));
  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .toFormat('mp3')
      .on('error', (err) => reject(err))
      .on('end', () => resolve(outputPath))
      .save(outputPath);
  });
};

/**
 * Delete all files and subdirectories in a given directory
 * @param {string} dir - Directory path
 */
export const clearDirectory = async (dir) => {
  if (!fs.existsSync(dir)) return;
  const files = await fsp.readdir(dir);
  for (const f of files) {
    const filePath = path.join(dir, f);
    try {
      await fsp.rm(filePath, { recursive: true, force: true });
    } catch (err) {
      console.error(`Gagal menghapus ${filePath}:`, err);
    }
  }
};

/**
 * Send message with mentions but without a quoted message context
 * @param {Object} sock
 * @param {string} remoteJid
 * @param {string} text
 * @param {string} [senderType='user']
 */
export const sendMessageWithMentionNotQuoted = async (sock, remoteJid, text, senderType = 'user') => {
  return sendMessageWithMention(sock, remoteJid, text, null, senderType);
};

/**
 * Send an image with mentions and optional caption/quoted message
 * @param {Object} sock
 * @param {string} remoteJid
 * @param {Buffer} buffer
 * @param {string} caption
 * @param {Object} [quoted=null]
 * @param {string} [senderType='user']
 */
export const sendImagesWithMention = async (sock, remoteJid, buffer, caption, quoted = null, senderType = 'user') => {
  const suffix = senderType === 'lid' ? '@lid' : '@s.whatsapp.net';
  const mentionedJid = [...caption.matchAll(/@(\d+)/g)].map(m => `${m[1]}${suffix}`);

  return await sock.sendMessage(remoteJid, {
    image: buffer,
    caption,
    contextInfo: { mentionedJid }
  }, { quoted });
};

/**
 * Simple reply helper for message info objects
 * @param {Object} m - Message info object (must contain sock and key)
 * @param {string} text - Message text to reply with
 */
export const reply = async (m, text) => {
  if (m && m.sock && m.key) {
    return await m.sock.sendMessage(m.key.remoteJid, { text }, { quoted: m });
  } else {
    console.log(`[REPLY-LOG] ${text}`);
  }
};

/**
 * Configuration validation rules
 */
export const validations = [
  {
    key: 'type_connection',
    validValues: ['pairing', 'qr'],
    errorMessage: 'Type connection hanya pairing atau qr',
  },
  {
    key: 'phone_number_bot',
    validate: (value) => value && value.length >= 7,
    errorMessage: 'Pastikan NOMOR_BOT valid',
  },
  {
    key: 'bot_destination',
    validValues: ['group', 'private', 'both'],
    errorMessage: 'Destination hanya group, private atau both',
  },
  {
    key: 'mode',
    validValues: ['production', 'development'],
    errorMessage: 'Mode hanya production dan development',
  },
];

/**
 * Extract the numeric part of a JID
 * @param {string} jid
 * @returns {string}
 */
export function getnumberbot(jid) {
  if (!jid) return '';
  return jid.split(':')[0].split('@')[0];
}

/**
 * Create session directory if it doesn't exist
 * @param {string} sessionDir
 */
export function setupSessionDirectory(sessionDir) {
  try {
    if (!fs.existsSync(sessionDir)) {
      fs.mkdirSync(sessionDir, { recursive: true });
    }
  } catch (err) {
    console.error('Gagal menyiapkan direktori sesi:', err);
  }
}

/**
 * Check if the bot is currently in a restarting state
 * @returns {Promise<string|null>} - Content of restaring.txt if it exists
 */
export async function restaring() {
  const restartingFilePath = path.join(process.cwd(), 'restaring.txt');
  if (fs.existsSync(restartingFilePath)) {
    return fs.readFileSync(restartingFilePath, 'utf8');
  }
  return null;
}

// Default export for backward compatibility and convenience
export default {
  logWithTime,
  warning,
  danger,
  success,
  findClosestCommand,
  downloadMedia,
  downloadQuotedMedia,
  determineUser,
  convertTime,
  getTimeRemaining,
  formatRemainingTime,
  createBackup,
  reset,
  resetGroupData,
  convertAudioToOpus,
  generateUniqueFilename,
  convertAudioToCompatibleFormat,
  sendMessageWithMention,
  sendMessageWithMentionNotQuoted,
  sendImagesWithMention,
  formatDuration,
  getSenderType,
  removeSpace,
  getMessageType,
  isQuotedMessage,
  convertToJid,
  logTracking,
  getCurrentDate,
  getCurrentTime,
  getGreeting,
  getHari,
  sleep,
  isUrlInText,
  toText,
  readMore,
  style,
  random,
  pickRandom,
  cleanText,
  selisihHari,
  hariini,
  clearDirectory,
  reply,
  extractNumbers,
  extractNumber,
  getnumberbot,
  setupSessionDirectory,
  restaring,
  validations
};
