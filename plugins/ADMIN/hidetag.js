import { downloadQuotedMedia, downloadMedia } from '../../lib/utils.js';
import fs from 'fs/promises';
import { getGroupMetadata } from '../../lib/cache.js';
import config from '../../config.js';
import { sendImageAsSticker } from '../../lib/exif.js';

async function handle(sock, m, messenger) {
  try {
    const groupMetadata = await getGroupMetadata(sock, m.remoteJid);
    const participants = groupMetadata.participants.map(p => p.id);

    const media = m.isQuoted ? await downloadQuotedMedia(m.message) : await downloadMedia(m.message);
    const text = m.content || (m.isQuoted ? (m.isQuoted.text || m.isQuoted.content?.caption) : '');

    if (media) {
      const mediaPath = `tmp/${media}`;
      const buffer = await fs.readFile(mediaPath);
      const type = m.isQuoted ? m.isQuoted.type : m.type;

      if (type === 'sticker') {
        await sendImageAsSticker(sock, m.remoteJid, buffer, {
          packname: config.sticker_packname,
          author: config.sticker_author,
          mentions: participants
        }, m.message);
      } else {
        const options = {
          [type]: buffer,
          caption: text,
          mentions: participants
        };
        await sock.sendMessage(m.remoteJid, options, { quoted: m.message });
      }
      // Cleanup
      await fs.unlink(mediaPath).catch(() => {});
    } else {
      await messenger.sendText(text || 'Hidetag!', participants);
    }
  } catch (error) {
    console.error('Hidetag Error:', error);
    await messenger.reply('◦ Terjadi kesalahan: ' + error.message);
  }
}

export default {
  name: "Hidetag",
  Commands: ["tag sembunyi", "hidetag", "h", "hidetak"],
  Description: "Mengirim pesan dengan tag tersembunyi ke semua anggota.",
  isAdmin: true,
  isGroup: true,
  handle,
};
