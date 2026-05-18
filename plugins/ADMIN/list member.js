import { getGroupMetadata } from "../../lib/cache.js";

async function handle(sock, m, messenger) {
  try {
    const groupMetadata = await getGroupMetadata(sock, m.remoteJid);
    const participants = groupMetadata.participants;

    const memberList = participants
      .filter((participant) => participant.admin === null)
      .map((member) => `◧ @${member.id.split("@")[0]}`)
      .join("\n");

    if (!memberList) {
      return await messenger.reply("◦ Tidak ada member non-admin dalam grup ini.");
    }

    const textNotif = `📋 *Daftar Member Non-Admin:*\n\n${memberList}`;
    await messenger.sendText(textNotif);
  } catch (error) {
    console.error("Error handling listmember:", error);
    await messenger.reply("◦ Terjadi kesalahan saat menampilkan daftar member non-admin.");
  }
}

export default {
  Description: "Melihat daftar semua anggota grup.",
  handle,
  Commands: ["daftar anggota", "listmember"],
  isAdmin: true,
  isGroup: true,
};
