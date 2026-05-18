import config from "../../config.js";
import { extractNumber } from "../../lib/utils.js";
import { findUser, updateUser, isOwner } from "../../lib/users.js";

async function handle(sock, m, messenger) {
  const { prefix, command, content, mentionedJid } = m;

  try {
    // Validasi input kosong
    if (!content || !content.trim()) {
      return await messenger.reply(
        `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${prefix + command} 628xxx*_
                
_Fitur *blacklist* akan membuat user akan di kick di semua grub (wajib .on detectblacklist2)_`,
        true
      );
    }

    // Tentukan nomor target
    let targetNumber = (mentionedJid?.[0] || content).replace(/\D/g, "");
    let originalNumber = targetNumber;

    // Validasi format nomor (10-15 digit)
    if (!/^\d{10,15}$/.test(targetNumber)) {
      return await messenger.reply(
        `_Nomor tidak valid. Pastikan formatnya benar_\n\n_Contoh: *${
          prefix + command
        } 628xxx*_`,
        true
      );
    }

    targetNumber = extractNumber(targetNumber);
    const botNumber = extractNumber(config.phone_number_bot);

    if (botNumber == targetNumber) {
      return await messenger.reply(`◦ Tidak dapat blacklist nomor bot_`, true);
    }

    if (isOwner(targetNumber)) {
      return await messenger.reply(`◦ Tidak dapat blacklist nomor owner_`, true);
    }

    // Ambil data user dari database
    const dataUsers = await findUser(targetNumber);

    if (!dataUsers) {
      return await messenger.reply(`◦ Pengguna dengan nomor/tag tersebut tidak ditemukan._`, true);
    }

    // Perbarui status pengguna menjadi "blacklist"
    await updateUser(targetNumber, { status: "blacklist" });
    return await messenger.reply(
      `◈ Nomor ${originalNumber} berhasil di blacklist!_\n\n` +
        `◦ Info: Nomor yang telah di blacklist akan terdeteksi apabila ada di sebuah grub dan fitur sudah aktif_ \n
_(.on detectblacklist)_ hanya peringatan
_(.on detectblacklist2)_ kick member`,
      true
    );
  } catch (error) {
    console.error("Error handling command:", error);
    return await messenger.reply(
      `_Terjadi kesalahan saat memproses permintaan. Silakan coba lagi nanti._`,
      true
    );
  }
}

export default {
  Description: "Memasukkan pengguna ke daftar hitam (blacklist).",
  handle,
  Commands: ["daftar hitam", "blacklist"],
  isOwner: true,
};
