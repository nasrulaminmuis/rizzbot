const FITUR_ENABLED = false; // Status fitur

async function handle(sock, m, messenger) {
  if (!FITUR_ENABLED) {
    return await messenger.reply(`◦ Saat ini fitur sedang dimatikan karena resiko banned._`, true, 'INFO');
  }

  const nomor = m.content.replace(/[^0-9]/g, "");
  if (!/^\d{10,15}$/.test(nomor)) {
    return await messenger.reply(`✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${m.prefix + m.command} 628xxxx*_`, true, 'INFO');
  }

  const whatsappJid = `${nomor}@s.whatsapp.net`;

  try {
    const response = await sock.groupParticipantsUpdate(m.remoteJid, [whatsappJid], "add");
    const status = response[0]?.status;

    if (status == 409) {
      await messenger.reply(`◦ Nomor *${nomor}* sudah berada di grup._`, true, 'INFO');
    } else if (status == 403) {
      await messenger.reply(`◦ Tidak dapat menambahkan nomor *${nomor}* karena pengaturan privasi pengguna._`, true, 'INFO');
    } else {
      await messenger.reply(`◈ Berhasil menambahkan anggota *${nomor}* ke grup._`, true, 'BERHASIL');
    }
  } catch (error) {
    await messenger.reply(`◦ Gagal menambahkan nomor *${nomor}* ke grup._`, true, 'INFO');
  }
}

export default {
  name: "Add Participant",
  Description: "Menambahkan anggota ke dalam grup.",
  Commands: ["tambah", "add"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
  handle,
};
