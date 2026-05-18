import { getGroupMetadata } from "../../lib/cache.js";
import { getDb, safeJsonParse } from "../../lib/database.js";

function getGroupSchedule(remoteJid) {
  try {
    const db = getDb();
    const row = db.prepare('SELECT * FROM participants WHERE id = ?').get(remoteJid);
    if (!row) return { openTime: "-", closeTime: "-" };

    const data = safeJsonParse(row.data, {});
    return {
      openTime: data.openTime ?? "-",
      closeTime: data.closeTime ?? "-",
    };
  } catch {
    return { openTime: "-", closeTime: "-" };
  }
}

async function handle(sock, m, messenger) {
  try {
    // Mendapatkan metadata grup
    const groupMetadata = await getGroupMetadata(sock, m.remoteJid);
    const { openTime, closeTime } = getGroupSchedule(m.remoteJid);

    let response = await sock.groupInviteCode(m.remoteJid);
    let text = `┏━『 *${groupMetadata.subject}* 』━◧
┣
┣» Anggota : ${groupMetadata.size}
┣» ID  : ${groupMetadata.id}
┣» Link : https://chat.whatsapp.com/${response}
┣
┣ *SCHEDULED*
┣» Open Grub  : ${openTime}
┣» Close Grub  : ${closeTime}
┗━━━━━━━━━━━━━◧
`;

    // Kirim pesan keberhasilan
    await messenger.reply(text);
  } catch (error) {
    console.error("Error in info grub:", error);
    // Kirim pesan kesalahan
    await messenger.reply("◦ Terjadi kesalahan saat Mendapatkan Info Grub. Pastikan format benar dan Bot memiliki izin.");
  }
}

export default {
  name: "Group Info",
  Description: "Menampilkan informasi tentang grup.",
  Commands: ["info grup", "infogc", "infogrub", "infogroub", "infogrup", "infogroup"],
  isGroup: true,
  handle,
};
