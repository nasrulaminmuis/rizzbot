import { proto, generateWAMessageFromContent } from 'baileys';
import { applyStyle } from './style.js';
import { getGroupMetadata } from './cache.js';
import { isOwner as checkIsOwner, isPremiumUser } from './users.js';
import { sendImageAsSticker } from './exif.js';
import config from '../config.js';

class Messenger {
  /**
   * @param {import('@whiskeysockets/baileys').WASocket} sock
   * @param {any} m - The messageInfo object from serializeMessage
   */
  constructor(sock, m) {
    this.sock = sock;
    this.m = m;
    this.from = m.remoteJid;
    this.sender = m.sender;
    this.isGroup = m.isGroup;
  }

  /**
   * Send a reply message with premium styling.
   * @param {string} text - The text to send.
   * @param {boolean|string} [styleType=false] - Whether to apply style, or the style name.
   * @param {string} [title='INFO'] - Title for the style.
   */
  async reply(text, styleType = false, title = 'INFO') {
    let content = text;
    if (styleType === true) {
      content = applyStyle(text, 'header', title);
    } else if (typeof styleType === 'string') {
      content = applyStyle(text, styleType, title);
    }
    return await this.sock.sendMessage(this.from, { text: content }, { quoted: this.m.message });
  }

  /**
   * Send an interactive message (Fallback: Now sends as plain text).
   * @param {Object} options - Options containing body, title, buttons, sections, etc.
   */
  async sendInteractiveMessage(options) {
    const { body, footer, title, buttons, sections, buttonText } = options;

    let text = "";
    if (title) text += `✧ *${title}* ✧\n\n`;
    text += body || "";
    
    if (sections && sections.length > 0) {
      text += `\n\n`;
      for (const section of sections) {
        if (section.title) text += `*${section.title.toUpperCase()}*\n`;
        for (const row of section.rows) {
          text += `◦ ${row.id} : ${row.title}${row.description ? ` (${row.description})` : ""}\n`;
        }
        text += `\n`;
      }
    }

    if (buttons && buttons.length > 0) {
      text += `\n\n`;
      for (const btn of buttons) {
        text += `*${btn.id}* - ${btn.text}\n`;
      }
    }

    if (footer || config.bot_name) {
      text += `\n_ ${footer || config.bot_name || "Rizzbot"} _`;
    }

    return await this.reply(text.trim());
  }

  /**
   * Send a text message with automatic mentions.
   * @param {string} text - The text to send.
   */
  async sendText(text) {
    const mentionedJid = [...text.matchAll(/@(\d+)/g)].map(m => `${m[1]}@s.whatsapp.net`);
    return await this.sock.sendMessage(this.from, { text, mentions: mentionedJid }, { quoted: this.m.message });
  }

  /**
   * Send an image message.
   * @param {string|Buffer} url - The image URL or Buffer.
   * @param {string} [caption] - Optional caption for the image.
   */
  async sendImage(url, caption = '') {
    const mentionedJid = [...caption.matchAll(/@(\d+)/g)].map(m => `${m[1]}@s.whatsapp.net`);
    return await this.sock.sendMessage(this.from, {
      image: typeof url === 'string' ? { url } : url,
      caption,
      mentions: mentionedJid
    }, { quoted: this.m.message });
  }

  /**
   * Send a video message.
   * @param {string|Buffer} url - The video URL or Buffer.
   * @param {string} [caption] - Optional caption for the video.
   */
  async sendVideo(url, caption = '') {
    const mentionedJid = [...caption.matchAll(/@(\d+)/g)].map(m => `${m[1]}@s.whatsapp.net`);
    return await this.sock.sendMessage(this.from, {
      video: typeof url === 'string' ? { url } : url,
      caption,
      mimetype: 'video/mp4',
      mentions: mentionedJid
    }, { quoted: this.m.message });
  }

  /**
   * Send an audio message.
   * @param {string|Buffer} url - The audio URL or Buffer.
   * @param {boolean} [ptt=false] - Whether to send as a voice note (PTT).
   */
  async sendAudio(url, ptt = false) {
    return await this.sock.sendMessage(this.from, {
      audio: typeof url === 'string' ? { url } : url,
      mimetype: 'audio/mp4',
      ptt
    }, { quoted: this.m.message });
  }

  /**
   * Send a sticker message.
   * @param {Buffer} buffer - The image/video buffer.
   * @param {Object} [options] - Optional sticker options (packname, author).
   */
  async sendSticker(buffer, options = {}) {
    return await sendImageAsSticker(this.sock, this.from, buffer, {
      packname: options.packname || config.sticker_packname,
      author: options.author || config.sticker_author,
      ...options
    }, this.m.message);
  }

  /**
   * Send a document message.
   * @param {string|Buffer} url - The document URL or Buffer.
   * @param {string} fileName - The name of the file.
   * @param {string} [mimetype='application/octet-stream'] - The MIME type.
   */
  async sendDocument(url, fileName, mimetype = 'application/octet-stream') {
    return await this.sock.sendMessage(this.from, {
      document: typeof url === 'string' ? { url } : url,
      fileName,
      mimetype
    }, { quoted: this.m.message });
  }

  /**
   * Check if the sender is a group admin.
   */
  async isAdmin() {
    if (!this.isGroup) return false;
    const metadata = await getGroupMetadata(this.sock, this.from);
    if (!metadata) return false;
    return metadata.participants.some(p => (p.id === this.sender) && p.admin);
  }

  /**
   * Check if the bot is a group admin.
   */
  async isBotAdmin() {
    if (!this.isGroup) return false;
    const metadata = await getGroupMetadata(this.sock, this.from);
    if (!metadata) return false;
    const botId = this.sock.user.id.split(':')[0] + '@s.whatsapp.net';
    return metadata.participants.some(p => (p.id === botId) && p.admin);
  }

  /**
   * Check if the sender is the bot owner.
   */
  async isOwner() {
    return await checkIsOwner(this.sender);
  }

  /**
   * Check if the sender is a premium user.
   */
  async isPremium() {
    return await isPremiumUser(this.sender);
  }
}

export default Messenger;
