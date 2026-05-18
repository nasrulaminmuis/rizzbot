import { findAbsen, updateAbsen, createAbsen } from "../../lib/absen.js";

async function handle(sock, m, messenger) {
  try {
    const data = await findAbsen(m.remoteJid);
    let textNotif;

    if (data) {
      // Jika sudah ada absen
      // Cek apakah sender sudah absen
      if (data.member.includes(m.sender)) {
        textNotif = "◦ Absen aja terus_ _Anda sudah absen hari ini!_";
      } else {
        // Tambahkan sender ke daftar member yang absen
        const updateData = {
          member: [...data.member, m.sender],
        };
        await updateAbsen(m.remoteJid, updateData);
        textNotif = "◈ Absen berhasil!_";
      }
    } else {
      // Pertama kali absen
      const insertData = {
        member: [m.sender],
      };
      await createAbsen(m.remoteJid, insertData);
      textNotif = "◈ Absen berhasil!_";
    }

    // Kirim pesan ke pengguna
    return await messenger.reply(textNotif, true);
  } catch (error) {
    console.error("Error handling absen:", error);
    // Kirim pesan error ke pengguna jika ada kesalahan
    return await messenger.reply("Terjadi kesalahan saat memproses absen.");
  }
}

export default {
  name: "Absen",
  Description: "Melakukan absensi harian di grup.",
  Commands: ["absen hadir", "absen"],
  isGroup: true,
  handle,
};
