import { reply } from '../../lib/utils.js';
import { findUser, updateUser } from '../../lib/users.js';

async function handle(sock, messageInfo) {
  const { m, prefix, command, content, mentionedJid } = messageInfo;

  try {
    // Validasi input kosong
    if (!content || !content.trim()) {
      return await reply(
        m,
        `◦ Masukkan format yang valid_\n\n_Contoh: *${prefix + command} 628xxx*_`,
      );
    }

    // Tentukan nomor target
    let targetNumber = (mentionedJid?.[0] || content).replace(/\D/g, '');
    const originalNumber = targetNumber;

    // Ambil data user dari database
    const dataUsers = await findUser(originalNumber);

    if (!dataUsers) {
      return await reply(
        m,
        `◦ Nomor ${originalNumber} tidak ditemukan di database._\n\n` +
          `_Pastikan nomor yang dimasukkan benar dan terdaftar dalam database._`,
      );
    }

    // Perbarui status pengguna menjadi "block"
    await updateUser(originalNumber, { status: 'active' });
    return await reply(m, `◈ Nomor ${originalNumber} berhasil dibuka dari pemblokiran!_`);
  } catch (error) {
    console.error('Error handling command:', error);
    return await reply(
      m,
      `_Terjadi kesalahan saat memproses permintaan. Silakan coba lagi nanti._`,
    );
  }
}

export default {
  Description: "Membuka blokir nomor pengguna.",
  handle,
  Commands: ["buka blokir", "unblock"],
  OnlyPremium: false,
  OnlyOwner: true,
};
