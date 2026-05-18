async function handle(sock, m, messenger) {
  try {
    // Validasi input
    if (!m.content.trim()) {
      return await messenger.reply(
        `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${m.prefix + m.command} judul baru*_`
      );
    }

    // Perbarui judul grup
    await sock.groupUpdateSubject(m.remoteJid, m.content);

    // Kirim pesan keberhasilan
    await messenger.reply(`◈ Nama grup berhasil diganti!_`, true);
  } catch (error) {
    console.error("Error in edit subject command:", error);
    await messenger.reply(
      "◦ Terjadi kesalahan saat mencoba mengganti nama grup. Pastikan format benar dan bot memiliki izin._"
    );
  }
}

export default {
  name: "Edit Group Subject",
  Description: "Mengubah nama/subjek grup.",
  Commands: ["ubahjudul", "editsubjek", "editsubject", "editsubjeck", "editjudul"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
  handle,
};
