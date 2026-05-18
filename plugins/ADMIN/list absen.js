import { findAbsen } from "../../lib/absen.js";
import { getGroupMetadata } from "../../lib/cache.js";

async function handle(sock, m, messenger) {
  try {
    const groupMetadata = await getGroupMetadata(sock, m.remoteJid);
    const participants = groupMetadata.participants;
    const totalMembers = participants.length;

    const data = await findAbsen(m.remoteJid);
    let textNotif;

    if (data && data.member.length > 0) {
      const absenteesCount = data.member.length;
      const remainingCount = totalMembers - absenteesCount;

      const memberList = data.member
        .map((member, index) => `${index + 1}. @${member.split("@")[0]}`)
        .join("\n");
      textNotif =
        `📋 *Daftar Absen Hari Ini:*\n\n${memberList}\n\n` +
        `✔️ *${absenteesCount} orang telah absen.*\n` +
        `⏳ *Tersisa ${remainingCount} orang yang belum absen.*`;
    } else {
      textNotif =
        "◦ Belum ada yang absen hari ini.\n" +
        `⏳ *Tersisa ${totalMembers} orang yang belum absen.*`;
    }

    await messenger.sendText(textNotif);
  } catch (error) {
    console.error("Error handling listabsen:", error);
    await messenger.reply("◦ Terjadi kesalahan saat menampilkan daftar absen.");
  }
}

export default {
  Description: "Melihat daftar absen yang sedang berjalan.",
  handle,
  Commands: ["daftar absen", "listabsen"],
  isAdmin: true,
  isGroup: true,
};
