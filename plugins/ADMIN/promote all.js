import { getGroupMetadata } from "../../lib/cache.js";

async function handle(sock, m, messenger) {
  try {
    // Mendapatkan metadata grup
    const groupMetadata = await getGroupMetadata(sock, m.remoteJid);
    const members = groupMetadata.participants;

    // Filter hanya member yang belum menjadi admin
    const nonAdmins = members
      .filter((participant) => !participant.admin)
      .map((participant) => participant.id);

    if (nonAdmins.length === 0) {
      return await messenger.reply("_Semua anggota sudah menjadi admin._");
    }

    // Promosikan semua non-admin menjadi admin
    await sock.groupParticipantsUpdate(m.remoteJid, nonAdmins, "promote");

    // Kirim pesan keberhasilan dengan jumlah anggota yang dipromosikan
    await messenger.reply(
      `◈ *${nonAdmins.length}* anggota telah dipromosikan menjadi admin._`,
      true
    );
  } catch (error) {
    console.error("Error in promoteall command:", error);
    await messenger.reply("◦ Terjadi kesalahan saat mencoba menaikkan anggota menjadi admin._");
  }
}

export default {
  name: "Promote All",
  Description: "Menaikkan jabatan semua anggota grup menjadi admin.",
  Commands: ["naikkan semua", "promoteall"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
  handle,
};
