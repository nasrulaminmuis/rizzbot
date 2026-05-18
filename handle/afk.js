import { findUser, updateUser } from '../lib/users.js';
import { formatDuration } from '../lib/utils.js';
import { logCustom } from '../lib/logger.js';
import Messenger from '../lib/messenger.js';
import mess from '../strings.js';

async function process(sock, messageInfo) {
  const { senderLid, pushName, mentionedJid, isGroup } = messageInfo;

  const messenger = new Messenger(sock, messageInfo);

  try {
    // Check mentioned users for AFK status
    if (isGroup && mentionedJid?.length > 0) {
      for (const jid of mentionedJid) {
        const user = findUser(jid);
        if (user && user[1]?.status === 'afk' && user[1].afk) {
          const durasi = formatDuration(user[1].afk.lastChat || 0);
          const alasan = user[1].afk.alasan ? `\n\n📌 ${user[1].afk.alasan}` : '\n\n📌 Tanpa Alasan';
          const text = mess.handler.afk.replace('@sender', `@${jid.split('@')[0]}`).replace('@durasi', durasi).replace('@alasan', alasan);

          await messenger.sendText(text);
          break;
        }
      }
    }

    // Check sender status (returning from AFK)
    const sender = findUser(senderLid);
    if (sender && sender[1]?.status === 'afk') {
      const durasi = formatDuration(sender[1].afk.lastChat || 0);
      const text = mess.handler.afk_message.replace('@sender', pushName).replace('@durasi', durasi).replace('@alasan', sender[1].afk.alasan ? `\n\n📌 ${sender[1].afk.alasan}` : '');

      await messenger.reply(text);
      await updateUser(senderLid, { status: 'aktif', afk: null });
      return false;
    }
  } catch (error) {
    logCustom('error', error, 'ERROR-AFK.txt');
  }
  return true;
}

export default { name: 'AFK', priority: 3, process };
