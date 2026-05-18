import { getGroupMetadata } from "../../lib/cache.js";

async function handle(sock, m, messenger) {
  try {
    const groupMetadata = await getGroupMetadata(sock, m.remoteJid);
    const participants = groupMetadata.participants;

    const memberList = participants
      .map((member) => `◧ @${member.id.split("@")[0]}`)
      .join("\n");

    if (!memberList) {
      return await messenger.reply("◦ Tidak ada anggota dalam grup ini._");
    }

    const textNotif = `📋 *Daftar Semua Anggota Grup: ${participants.length}*\n\n${memberList}`;
    await messenger.sendText(textNotif);
  } catch (error) {
    console.error("Error handling listalluser:", error);
    await messenger.reply("◦ Terjadi kesalahan saat menampilkan semua anggota grup.");
  }
}

export default {
  Description: "Melihat daftar semua pengguna.",
  handle,
  Commands: ["daftar semua pengguna", "listalluser"],
  isAdmin: true,
  isGroup: true,
};
