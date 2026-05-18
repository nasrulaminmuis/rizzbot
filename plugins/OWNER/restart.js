import fs from 'fs';
import { exec } from 'child_process';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const RESTARTING_FILE = 'restaring.txt';

function saveRestartGroupId(groupId) {
  try {
    const previousIds = fs.existsSync(RESTARTING_FILE)
      ? fs
          .readFileSync(RESTARTING_FILE, 'utf-8')
          .split(/\r?\n/)
          .map((id) => id.trim())
          .filter(Boolean)
      : [];

    if (!previousIds.includes(groupId)) {
      previousIds.push(groupId);
    }

    fs.writeFileSync(RESTARTING_FILE, previousIds.join('\n'));
  } catch (error) {
    console.error('Gagal menyimpan ID grup restart:', error);
  }
}

async function handle(sock, m, messenger) {
  const { remoteJid, message } = m;

  try {
    // Kirim pesan reaksi sebagai tanda proses dimulai
    await sock.sendMessage(remoteJid, {
      react: { text: '⏰', key: message.key },
    });

    if (remoteJid.endsWith('@g.us')) {
      saveRestartGroupId(remoteJid);
    }

    await messenger.reply('♻️ _Bot sedang restart... notifikasi akan dikirim setelah bot online kembali._', true);

    await sleep(2000);

    exec(`node index`);
  } catch (error) {
    console.error('Terjadi kesalahan:', error);
  }
}

export default {
  Description: "Memulai ulang (restart) sistem bot.",
  handle,
  Commands: ["mulai ulang", "restart"],
  isOwner: true,
};
