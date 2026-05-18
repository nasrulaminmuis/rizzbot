# Refactor Handle Files Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor `handle/first chat.js`, `handle/list.js`, `handle/respon.js`, `handle/sewa.js`, and `handle/usersHandle.js` to use the `Messenger` class for standardized messaging and cleaner code.

**Architecture:**
- Update `lib/messenger.js` with additional methods: `sendVideo`, `sendAudio`, `sendSticker`, and `sendDocument`.
- In each handler file:
    - Import `Messenger`.
    - Instantiate `Messenger` at the beginning of the `process` function.
    - Replace `sock.sendMessage`, `sendMessageWithMention`, and other manual message sending logic with `Messenger` methods.
    - Standardize logic and error handling.

**Tech Stack:** JavaScript (Node.js), Baileys WA library.

---

### Task 0: Enhance `lib/messenger.js`

**Files:**
- Modify: `lib/messenger.js`

- [ ] **Step 1: Update `lib/messenger.js` with new media methods**

```javascript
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
   * Send a reply message.
   * @param {string} text - The text to send.
   * @param {boolean} [styled=false] - Whether to apply the header/footer style.
   */
  async reply(text, styled = false) {
    const content = styled ? applyStyle(text, 'header') : text;
    return await this.sock.sendMessage(this.from, { text: content }, { quoted: this.m.message });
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
```

---

### Task 1: Refactor `handle/first chat.js`

**Files:**
- Modify: `handle/first chat.js`

- [ ] **Step 1: Replace manual `sock.sendMessage` with `Messenger`**

```javascript
const respondedSenders = new Set();
import { getGreeting } from '../lib/utils.js';
import Messenger from '../lib/messenger.js';

async function process(sock, messageInfo) {
  const { sender, remoteJid, isGroup, message, pushName, fullText } = messageInfo;
  const messenger = new Messenger(sock, messageInfo);

  // KOMENTARI INI UNTUK MENGHIDUPKAN
  return true;

  const salam = getGreeting();
  if (isGroup) return true; // Abaikan jika pesan berasal dari grup
  if (pushName == 'Unknown') return true;
  if (!fullText) return true;
  if (['batu', 'kertas', 'gunting'].includes(fullText.toLowerCase())) return;

  if (remoteJid == 'status@broadcast') return true; // abaikan story

  // Cek apakah sender sudah pernah diberi respons
  if (respondedSenders.has(sender)) return true;

  const response = `🌟 _*Pesan Otomatis*_ 🌟 

👋 _${salam}_ _Kak_ *${pushName}*, _Nomor ini adalah nomor bot yang tersedia untuk di sewa pada sebuah grub._

⚠️ _Kami sangat melarang jika bot kami digunakan untuk tindak penipuan atau kegiatan ilegal lainnya._`;

  try {
    // Kirim pesan balasan ke pengirim
    await messenger.reply(response);

    // Tandai pengirim sebagai sudah diberi respons
    respondedSenders.add(sender);
  } catch (error) {
    console.error('Error in first chat process:', error);
  }

  return true;
}

export default {
  name: 'First Chat',
  priority: 10,
  process,
};
```

---

### Task 2: Refactor `handle/list.js`

**Files:**
- Modify: `handle/list.js`

- [ ] **Step 1: Update imports and use `Messenger`**

```javascript
import { getDataByGroupId } from '../lib/list.js';
import fs from 'fs/promises';
import {
  getCurrentDate,
  getCurrentTime,
  getGreeting,
  getHari,
  logTracking,
} from '../lib/utils.js';
import { getGroupMetadata } from '../lib/cache.js';
import config from '../config.js';
import Messenger from '../lib/messenger.js';
import chalk from 'chalk';

const lastMessageTime = {};

async function process(sock, messageInfo) {
  const { remoteJid, sender, isGroup, fullText } = messageInfo;

  if (!isGroup || !fullText) return true;

  const messenger = new Messenger(sock, messageInfo);

  try {
    const keyword = fullText.trim();
    if (!keyword) return;

    const currentList = await getDataByGroupId(remoteJid);
    if (!currentList) return;

    const searchResult = Object.keys(currentList.list).filter(
      (item) => item.toLowerCase().trim() === keyword.toLowerCase().trim(),
    );

    if (searchResult.length === 0) return;

    // RATE LIMIT
    const now = Date.now();
    if (lastMessageTime[remoteJid]) {
      if (now - lastMessageTime[remoteJid] < config.rate_limit) {
        console.log(chalk.redBright(`Rate limit list : ${keyword}`));
        return false;
      }
    }
    lastMessageTime[remoteJid] = now;

    const { text, media } = currentList.list[searchResult[0]].content;

    const groupMetadata = await getGroupMetadata(sock, remoteJid);
    if (!groupMetadata) {
      console.error('Failed to fetch group metadata');
      return;
    }

    const { subject, desc, size } = groupMetadata;
    const date = getCurrentDate();
    const time = getCurrentTime();
    const greeting = getGreeting();
    const day = getHari();
    const targetMention = `@${sender.split('@')[0]}`;

    const replacements = {
      '@name': targetMention,
      '@date': date,
      '@day': day,
      '@desc': desc,
      '@group': subject,
      '@greeting': greeting,
      '@size': size,
      '@time': time,
      '@sender': targetMention,
    };

    let customizedMessage = text || '';
    for (const [key, value] of Object.entries(replacements)) {
      const regex = new RegExp(key, 'gi');
      customizedMessage = customizedMessage.replace(regex, value);
    }

    if (media) {
      const buffer = await getMediaBuffer(media);
      if (buffer) {
        if (media.includes('webp')) {
          await messenger.sendSticker(buffer);
        } else if (media.includes('mp4')) {
          await messenger.sendVideo(buffer, customizedMessage);
        } else if (media.includes('audio')) {
          await messenger.sendAudio(buffer);
        } else if (media.includes('jpg') || media.includes('jpeg') || media.includes('png')) {
          await messenger.sendImage(buffer, customizedMessage);
        } else {
          await messenger.sendDocument(buffer, media);
        }
        logTracking(`List Handler - ${sender}`);
      } else {
        console.error(`Media not found or failed to read: ${media}`);
      }
      return false;
    } else {
      await messenger.sendText(customizedMessage);
      return false;
    }
  } catch (error) {
    console.error('Error processing message:', error);
  }
}

async function getMediaBuffer(mediaFileName) {
  const filePath = `./database/media/${mediaFileName}`;
  try {
    return await fs.readFile(filePath);
  } catch (error) {
    console.error(`Failed to read media file: ${filePath}`, error);
    return null;
  }
}

export default {
  name: 'List Handle',
  priority: 1,
  process,
};
```

---

### Task 3: Refactor `handle/respon.js`

**Files:**
- Modify: `handle/respon.js`

- [ ] **Step 1: Update imports and use `Messenger`**

```javascript
import { getDataByGroupId } from "../lib/list.js";
import fs from "fs/promises";
import config from "../config.js";
import chalk from "chalk";
import { logTracking } from "../lib/utils.js";
import path from "path";
import { fileURLToPath } from "url";
import Messenger from "../lib/messenger.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const lastMessageTime = {};

async function process(sock, messageInfo) {
  const { remoteJid, fullText } = messageInfo;
  const messenger = new Messenger(sock, messageInfo);

  try {
    const keyword = fullText?.trim();
    if (!keyword) return;
    let currentList = await getDataByGroupId("owner");
    if (!currentList) return;

    const searchResult = Object.keys(currentList.list).filter(
      (item) => item.toLowerCase().trim() === keyword.toLowerCase().trim()
    );

    if (searchResult.length === 0) return;
    const { text, media } = currentList.list[searchResult[0]].content;

    // RATE LIMIT
    const now = Date.now();
    if (lastMessageTime[remoteJid]) {
      if (now - lastMessageTime[remoteJid] < config.rate_limit) {
        console.log(chalk.redBright(`Rate limit respon : ${keyword}`));
        return false;
      }
    }
    lastMessageTime[remoteJid] = now;

    if (media) {
      const buffer = await getMediaBuffer(media);
      if (buffer) {
        const ext = media.split(".").pop().toLowerCase();
        if (ext === "webp") {
          await messenger.sendSticker(buffer);
        } else if (ext === "mp3" || ext === "opus") {
          await messenger.sendAudio(buffer);
        } else if (["jpg", "jpeg", "png"].includes(ext)) {
          await messenger.sendImage(buffer, text);
        } else if (["mp4", "mkv", "mov"].includes(ext)) {
          await messenger.sendVideo(buffer, text);
        } else {
          await messenger.sendDocument(buffer, media);
        }
      } else {
        console.error(`Media not found or failed to read: ${media}`);
      }
    } else {
      await messenger.sendText(text);
    }

    logTracking(`Respon Handler - ${remoteJid}`);
    return false;
  } catch (error) {
    console.error("Error processing message:", error);
  }
}

async function getMediaBuffer(mediaFileName) {
  const filePath = path.join(__dirname, "../database/media", mediaFileName);
  try {
    return await fs.readFile(filePath);
  } catch (error) {
    console.error(`Failed to read media file: ${filePath}`, error);
    return null;
  }
}

export default {
  name: "List Response",
  priority: 9,
  process,
};
```

---

### Task 4: Refactor `handle/sewa.js`

**Files:**
- Modify: `handle/sewa.js`

- [ ] **Step 1: Update imports and use `Messenger`**

```javascript
const ONLY_GC_SEWA = false;

import { findSewa, deleteSewa } from "../lib/sewa.js";
import config from "../config.js";
import { selisihHari, danger, logTracking } from "../lib/utils.js";
import { logCustom } from "../lib/logger.js";
import { getGroupMetadata } from "../lib/cache.js";
import mess from "../strings.js";
import Messenger from "../lib/messenger.js";

const notificationDays = 3;
const notifiedGroups = new Set();
const nonSewaGroups = new Set();

async function leaveGroupWithRetry(sock, remoteJid, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      logTracking(`Sewa Handler - keluar dari grub ${remoteJid}`);
      await sock.groupLeave(remoteJid);
      console.log(`Berhasil keluar dari grup pada percobaan ke-${attempt}`);
      break;
    } catch (err) {
      console.error(`Gagal keluar dari grup (percobaan ke-${attempt}):`, err);
      if (attempt === maxRetries) {
        console.error(`Gagal setelah ${maxRetries} kali mencoba.`);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }
  }
}

async function process(sock, messageInfo) {
  const { remoteJid, isGroup } = messageInfo;

  if (!isGroup) return true;

  const messenger = new Messenger(sock, messageInfo);
  const dataSewa = await findSewa(remoteJid);

  if (dataSewa) {
    const now = Date.now();
    const notificationMs = notificationDays * 24 * 60 * 60 * 1000;
    const timeRemaining = dataSewa.expired - now;

    const selisihHariSewa = selisihHari(dataSewa.expired);

    if (timeRemaining <= notificationMs && timeRemaining > 0) {
      if (!notifiedGroups.has(remoteJid)) {
        if (mess.handler.sewa_notif) {
          let warningMessage = mess.handler.sewa_notif.replace("@date", selisihHariSewa);
          logTracking(`Sewa Handler - Send notif sewa ke ${remoteJid}`);
          
          const groupMetadata = await getGroupMetadata(sock, remoteJid);
          const mentions = groupMetadata.participants.map(p => p.id);
          
          await sock.sendMessage(remoteJid, { text: warningMessage, mentions }, { quoted: messageInfo.message });
        }

        notifiedGroups.add(remoteJid);
        return false;
      }
    } else if (timeRemaining <= 0) {
      if (mess.handler.sewa_out) {
        let warningMessage = mess.handler.sewa_out.replace("@ownernumber", config.owner_number[0]);
        logTracking(`Sewa Handler - Send notif out sewa ke ${remoteJid}`);
        
        const groupMetadata = await getGroupMetadata(sock, remoteJid);
        const mentions = groupMetadata.participants.map(p => p.id);

        await sock.sendMessage(remoteJid, { text: warningMessage, mentions }, { quoted: messageInfo.message });
      }

      await deleteSewa(remoteJid);

      try {
        await leaveGroupWithRetry(sock, remoteJid);
        danger("Sewa Habis", `Berhasil keluar Grub :  ${remoteJid}`);
      } catch (error) {
        console.error(`Gagal keluar dari grup ${remoteJid}:`, error);
        danger("Sewa Habis", `Gagal keluar grup : ${remoteJid}:`);
        logCustom("info", "Gagal keluar grup", `gagal-keluar-grub-sewa-${remoteJid}.txt`);
      }
      return false;
    }
  } else {
    if (!nonSewaGroups.has(remoteJid)) {
      logCustom("info", "GRUB INI BUKAN TERMASUK SEWABOT", `bukan-sewa-${remoteJid}.txt`);
      nonSewaGroups.add(remoteJid);
    }
    if (ONLY_GC_SEWA) return false;
  }
}

export default {
  name: "Sewa Handle",
  priority: 10,
  process,
};
```

*Note: In `sewa.js`, it's better to keep `sock.sendMessage` for mass mentions if `Messenger` doesn't handle them efficiently, but `Messenger.sendText` could be updated if needed. Actually, `Messenger.sendText` already handles `@123` mentions.*

---

### Task 5: Refactor `handle/usersHandle.js`

**Files:**
- Modify: `handle/usersHandle.js`

- [ ] **Step 1: Update imports and use `Messenger`**

```javascript
import { registerUser, findUser, updateUser, isOwner } from '../lib/users.js';
import { SLRcheckMessage } from '../lib/slr.js';
import { findGroup, addGroup, isUserBlocked, isFiturBlocked, DEFAULT_FITUR } from '../lib/group.js';
import { logWithTime, warning, logTracking } from '../lib/utils.js';
import mess from '../strings.js';
import { getGroupMetadata } from '../lib/cache.js';
import Messenger from '../lib/messenger.js';

const notifiedUsers = new Set();

async function process(sock, messageInfo) {
  const { remoteJid, senderLid, isGroup, pushName, command, mentionedJid } = messageInfo;

  if (!senderLid) return true;

  const messenger = new Messenger(sock, messageInfo);

  try {
    const selfChecker = await findGroup('owner');
    if (selfChecker && command != 'public') {
      console.log('BOT SEDANG SELF, Ketik .public untuk mengaktifkan bot kembali');
      logWithTime('System', `BOT SEDANG DI SELF`);
      if (isOwner(senderLid)) {
        return true;
      }
      return false;
    }

    const user = await findUser(senderLid, 'Debug 5');

    if (isGroup) {
      const dataGrub = await findGroup(remoteJid);
      if (!dataGrub) {
        await addGroup(remoteJid, {
          fitur: { ...DEFAULT_FITUR },
          userBlock: [],
        });
      }

      const isBaned = await isUserBlocked(remoteJid, senderLid);
      if (isBaned) {
        const notifKey = `ban-${remoteJid}-${senderLid}`;
        if (!notifiedUsers.has(notifKey)) {
          notifiedUsers.add(notifKey);
          logTracking(`User Handler - ban-${remoteJid}-${senderLid}`);
          await messenger.reply(mess.general.isBaned);
        }
        warning(pushName, `User sedang di ban di grub ini`);
        return false;
      }

      const isBlockFitur = await isFiturBlocked(remoteJid, command);
      if (isBlockFitur) {
        const notifKey = `fiturblocked-${remoteJid}-${command}`;
        if (!notifiedUsers.has(notifKey)) {
          notifiedUsers.add(notifKey);
          logTracking(`User Handler - fiturblocked-${remoteJid}-${command}`);
          await messenger.reply(mess.general.fiturBlocked);
        }
        warning(pushName, `Fitur sedang di ban di grub ini`);
        return false;
      }

      if (mentionedJid?.length > 0) {
        const isSlr = await SLRcheckMessage(remoteJid);
        if (isSlr) {
          const groupMetadata = await getGroupMetadata(sock, remoteJid);
          const participants = groupMetadata.participants;
          const isAdmin = participants.some(
            (participant) => participant.id === mentionedJid[0] && participant.admin,
          );
          if (isAdmin) {
            logTracking(`User Handler - SLR Fitur on`);
            await messenger.reply(isSlr);
            return;
          }
        }
      }
    }

    if (user) {
      const [, userData] = user;
      const status = userData.status;
      if (status === 'block') {
        const notifKey = `block-${senderLid}`;
        if (!notifiedUsers.has(notifKey)) {
          notifiedUsers.add(notifKey);
          logTracking(`User Handler - block-${senderLid}`);
          await messenger.reply(mess.general.isBlocked);
        }
        warning(pushName, `User sedang di block`);
        return false;
      }

      let { level, level_cache } = userData;
      level_cache += 1;
      if (level_cache > 100) {
        level += 1;
        level_cache = 0;
      }
      await updateUser(senderLid, { level, level_cache });
    } else {
      try {
        const username = `user_${senderLid.toLowerCase()}`;
        registerUser(senderLid, username);
      } catch (error) {
        console.log('GAGAL REGISTER OTOMATIS :', error);
      }
    }

    return true;
  } catch (error) {
    logWithTime('System', `Error dalam proses register`);
    return false;
  }
}

export default {
  name: 'Users & Grub Handle',
  priority: 3,
  process,
};
```
