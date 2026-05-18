import { getGroupMetadata } from "../../lib/cache.js";

async function handle(sock, m, messenger) {
  try {
    // Mendapatkan metadata grup
    const groupMetadata = await getGroupMetadata(sock, m.remoteJid);
    const participants = groupMetadata.participants;

    // Filter hanya member yang merupakan admin
    const admins = participants
      .filter((participant) => participant.admin)
      .map((participant) => participant.id);

    if (admins.length === 0) {
      return await messenger.reply("◦ Tidak ada admin yang bisa diturunkan._");
    }

    // Turunkan semua admin menjadi user biasa
    await sock.groupParticipantsUpdate(m.remoteJid, admins, "demote");

    // Kirim pesan keberhasilan dengan jumlah admin yang diturunkan
    await messenger.reply(
      `◈ *${admins.length}* admin telah diturunkan menjadi user biasa._`,
      true
    );
  } catch (error) {
    console.error("Error in demoteall command:", error);
    await messenger.reply("◦ Terjadi kesalahan saat mencoba menurunkan admin menjadi user biasa._");
  }
}

export default {
  name: "Demote All",
  Description: "Menurunkan jabatan semua admin grup menjadi member biasa.",
  Commands: ["turunkan semua", "demoteall"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
  handle,
};
