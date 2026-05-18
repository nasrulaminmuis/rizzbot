import { reply } from "../../lib/utils.js";
import { findUser, updateUser } from "../../lib/users.js";

async function handle(sock, messageInfo) {
  const { m, prefix, command, content, mentionedJid } = messageInfo;

  try {
    // Validasi input kosong
    if (!content || !content.trim()) {
      return await reply(
        m,
        `◦ Masukkan format yang valid_\n\n_Contoh: *${
          prefix + command
        } 628xxx*_`
      );
    }

    // Tentukan nomor target
    let targetNumber = (mentionedJid?.[0] || content).replace(/\D/g, "");
    const originalNumber = targetNumber;

    // Validasi format nomor (10-15 digit)
    if (!/^\d{10,15}$/.test(targetNumber)) {
      return await reply(
        m,
        `◦ Nomor tidak valid. Pastikan formatnya benar_\n\n_Contoh: *${
          prefix + command
        } 628xxx*_`
      );
    }

    // Ambil data user dari database
    const dataUsers = await findUser(targetNumber);

    if (!dataUsers) {
      return await reply(
        m,
        `◦ Nomor ${originalNumber} tidak ditemukan di database._\n\n` +
          `_Pastikan nomor yang dimasukkan benar dan terdaftar dalam database._`
      );
    }

    // Perbarui status pengguna menjadi "active"
    await updateUser(targetNumber, { status: "active" });
    return await reply(
      m,
      `◈ Nomor ${originalNumber} berhasil dibuka dari blacklist!_`
    );
  } catch (error) {
    console.error("Error handling command:", error);
    return await reply(
      m,
      `_Terjadi kesalahan saat memproses permintaan. Silakan coba lagi nanti._`
    );
  }
}

export default {
  Description: "Membuka status blacklist pengguna.",
  handle,
  Commands: ["buka daftar hitam", "unblacklist"],
  OnlyPremium: false,
  OnlyOwner: true,
};
