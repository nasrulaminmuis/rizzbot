async function handle(sock, m, messenger) {
  try {
    // Validasi input
    if (!m.content.trim()) {
      return await messenger.reply(
        `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${m.prefix + m.command} deskripsi baru*_`
      );
    }

    // Perbarui deskripsi grup
    await sock.groupUpdateDescription(m.remoteJid, m.content);

    // Kirim pesan keberhasilan
    await messenger.reply(`◈ Deskripsi Grup Berhasil diganti_ \n\n${m.content}`, true);
  } catch (error) {
    console.error("Error in edit deskripsi command:", error);
    await messenger.reply(
      "◦ Terjadi kesalahan saat mencoba mengganti deskripsi grup. Pastikan format benar dan bot memiliki izin._"
    );
  }
}

export default {
  name: "Edit Group Description",
  Description: "Mengubah deskripsi grup.",
  Commands: ["ubahdesk", "ubahdeskripsi", "editdesk", "editdeskripsi"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
  handle,
};
