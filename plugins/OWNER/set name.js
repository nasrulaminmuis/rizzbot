async function handle(sock, m, messenger) {
  const { content, prefix, command } = m;

  try {
    // Validasi input nama
    if (!content || !content.trim()) {
      return await messenger.reply(
        `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${
          prefix + command
        } resbot 4.0*_`,
        true
      );
    }

    // Perbarui nama profil bot
    await sock.updateProfileName(content);

    // Kirim pesan sukses
    return await messenger.reply(`_Sukses mengganti nama bot ke *${content}*_`, true);
  } catch (error) {
    console.error("Error processing message:", error);

    // Kirim pesan error
    return await messenger.reply("Terjadi kesalahan saat memproses pesan.", true);
  }
}

export default {
  Description: "Mengubah nama akun WhatsApp bot.",
  handle,
  Commands: ["atur nama", "setname"],
  isOwner: true,
};
