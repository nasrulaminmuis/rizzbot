import { determineUser } from "../../lib/utils.js";

async function handle(sock, m, messenger) {
  try {
    const userToDemote = determineUser(m.mentionedJid, m.isQuoted, m.content);
    if (!userToDemote) {
      return await messenger.reply(
        `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${m.prefix + m.command} @NAME*_`
      );
    }

    // Proses demote
    await sock.groupParticipantsUpdate(m.remoteJid, [userToDemote], "demote");

    // Kirim pesan sukses
    await messenger.reply(
      `◈ Berhasil menurunkan @${userToDemote.split("@")[0]} dari admin._`,
      true
    );
  } catch (error) {
    console.error("Error in demote command:", error);
    await messenger.reply("◦ Terjadi kesalahan saat mencoba menurunkan admin._");
  }
}

export default {
  name: "Demote Participant",
  Description: "Menurunkan jabatan admin menjadi anggota biasa.",
  Commands: ["turunkan", "demote"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
  handle,
};
