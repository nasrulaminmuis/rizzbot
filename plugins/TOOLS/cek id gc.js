async function handle(sock, messageInfo, messenger) {
  const { content, command } = messageInfo;

  try {
    if (!content) {
      return await messenger.reply(
        `✧ *FORMAT SALAH* ✧\n\n◦ Gunakan: *.${command} <link-grup>*\n◦ Contoh: *.${command} https://chat.whatsapp.com/xxx*`,
        true,
        'PERINGATAN'
      );
    }

    const regex = /https:\/\/chat\.whatsapp\.com\/([\w\d]+)/;
    const match = content.match(regex);
    if (!match || !match[1]) {
      return await messenger.reply(
        '◦ Link grup tidak valid. Pastikan formatnya benar.',
        true,
        'GAGAL'
      );
    }

    const inviteCode = match[1];
    const groupInfo = await sock.groupGetInviteInfo(inviteCode);

    const text = `◈ *INFORMASI GRUP*\n\n◦ ID: ${groupInfo.id}\n◦ Nama: ${groupInfo.subject}\n◦ Member: ${groupInfo.size}\n◦ Deskripsi: ${groupInfo.desc || '-'}`;

    return await messenger.reply(text, true, 'CEK ID');
  } catch (error) {
    const errorMessage = error.message === 'forbidden' ? 'Bot tidak memiliki akses ke informasi grup ini.' : 'Grup tidak ditemukan atau link sudah kadaluarsa.';
    return await messenger.reply(`◦ Error: ${errorMessage}`, true, 'ERROR');
  }
}

export default {
  Description: "Mengecek ID internal dari sebuah grup WhatsApp.",
  handle,
  Commands: ["cek id grup", "cekidgc"],
  OnlyPremium: false,
  OnlyOwner: false,
};
