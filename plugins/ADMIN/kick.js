import config from "../../config.js";
import { determineUser } from "../../lib/utils.js";

async function handle(sock, m, messenger) {
  try {
    // Menentukan pengguna
    const userToAction = determineUser(m.mentionedJid, m.isQuoted, m.content);
    if (!userToAction) {
      return await messenger.reply(
        `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${m.prefix + m.command} @NAME*_`
      );
    }

    const targetNumber = userToAction.split("@")[0];

    if (targetNumber === config.phone_number_bot) {
      return await messenger.reply(`◦ Tidak dapat kick nomor sendiri_`, true, 'INFO');
    }

    // Mengeluarkan pengguna dari grup
    await sock.groupParticipantsUpdate(m.remoteJid, [userToAction], "remove");
    await messenger.reply("◈ Berhasil mengeluarkan anggota dari grup._", true);
  } catch (error) {
    console.error("Error handling kick:", error);
    await messenger.reply(
      "◦ Terjadi kesalahan saat mencoba mengeluarkan pengguna. Pastikan bot memiliki izin."
    );
  }
}

export default {
  name: "Kick Participant",
  Description: "Mengeluarkan anggota dari grup secara paksa.",
  Commands: ["tendang", "kick"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
  handle,
};
