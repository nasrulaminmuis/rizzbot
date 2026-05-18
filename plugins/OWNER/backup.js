import { createBackup } from '../../lib/utils.js';
import config from '../../config.js';
import { listOwner } from '../../lib/users.js';

async function handle(sock, m, messenger) {
  const { remoteJid, message } = m;

  try {
    await sock.sendMessage(remoteJid, {
      react: { text: '⏰', key: message.key },
    });

    const owners = listOwner();

    const backupFilePath = await createBackup();

    await messenger.reply(`◈ Berhasil, data backup telah disimpan dan terkirim ke nomor bot & owner_

Size : ${backupFilePath.size}
Time : ${backupFilePath.time}
`, true);

    const documentPath = backupFilePath.path;

    // kirim ke nomor bot
    await sock.sendMessage(`${config.phone_number_bot}@s.whatsapp.net`, {
      document: { url: documentPath },
      fileName: 'File Backup',
      mimetype: 'application/zip',
    });

    // kirim ke semua owner
    if (owners && owners.length > 0) {
      for (const owner of owners) {
        await sock.sendMessage(owner, {
          document: { url: documentPath },
          fileName: 'File Backup',
          mimetype: 'application/zip',
        });
      }
    }
  } catch (err) {
    console.error('Backup failed:', err);

    await messenger.reply(`◦ Gagal melakukan backup:_ ${err.message}`, true);
  }
}

export default {
  Description: "Mencadangkan (backup) database dan file bot.",
  handle,
  Commands: ["cadangkan", "backup"],
  isOwner: true,
};
