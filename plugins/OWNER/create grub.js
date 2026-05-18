async function handle(sock, m, messenger) {
  const { content, prefix, command } = m;

  try {
    // Validasi input
    if (!content || content.trim() === "") {
      const tex = `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${
        prefix + command
      } nama grub*_`;
      return await messenger.reply(tex, true);
    }

    // Membuat grup
    const creategc = await sock.groupCreate(content, [
      "6285246154386@s.whatsapp.net",
    ]);

    // // Mengunci pengaturan grup untuk admin saja
    await sock
      .groupSettingUpdate(creategc.id, "locked")
      .then(() =>
        console.log(
          "Sekarang *Hanya Admin Yang Dapat Mengedit Pengaturan Grup*"
        )
      )
      .catch((err) => console.error("Error mengatur grup:", err));

    // Mendapatkan tautan undangan grup
    const response_creategc = await sock.groupInviteCode(creategc.id);

    // Mengirimkan balasan
    const replyText = `「 *Create Group* 」\n\n_▸ Link : https://chat.whatsapp.com/${response_creategc}_`;
    return await messenger.reply(replyText, true);
  } catch (error) {
    console.error("Error membuat grup:", error);
    return await messenger.reply("◦ Terjadi kesalahan saat membuat grup._", true);
  }
}

export default {
  Description: "Membuat grup WhatsApp baru melalui bot.",
  handle,
  Commands: [
    "buat grup",
    "creategrup",
    "creategroup",
    "creategc",
    "creategrub",
    "creategroub",
  ],
  OnlyPremium: false,
  isOwner: true,
};
