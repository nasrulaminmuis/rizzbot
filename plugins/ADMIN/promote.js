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

    // Proses promote
    await sock.groupParticipantsUpdate(m.remoteJid, [userToAction], "promote");

    // Kirim pesan sukses
    await messenger.reply(
      `◈ Berhasil menaikkan @${userToAction.split("@")[0]} menjadi admin grup._`,
      true
    );
  } catch (error) {
    console.error("Error in promote command:", error);
    await messenger.reply("◦ Terjadi kesalahan saat mencoba menaikkan menjadi admin._");
  }
}

export default {
  name: "Promote Participant",
  Description: "Menaikkan jabatan anggota menjadi admin grup.",
  Commands: ["naikkan", "promote"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
  handle,
};
