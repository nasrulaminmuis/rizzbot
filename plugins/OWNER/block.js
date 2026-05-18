import { findUser, updateUser } from '../../lib/users.js';

async function handle(sock, m, messenger) {
  const { prefix, command, content, mentionedJid } = m;

  try {
    // Validasi input kosong
    if (!content || !content.trim()) {
      return await messenger.reply(
        `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${prefix + command} 628xxx*_
                
_Fitur *block* akan membuat user tidak dapat menggunakan bot di semua grub dan chat pribadi_

_gunakan fitur *ban* untuk memblokir user di grub ini saja_`,
        true
      );
    }

    // Tentukan nomor target
    let targetNumber = (mentionedJid?.[0] || content).replace(/\D/g, '');
    const originalNumber = targetNumber;

    // Ambil data user dari database
    const dataUsers = await findUser(originalNumber);

    if (!dataUsers) {
      return await messenger.reply(
        `◦ Nomor ${originalNumber} tidak ditemukan di database._\n\n` +
          `_Pastikan nomor yang dimasukkan benar dan terdaftar dalam database._`,
        true
      );
    }
    // Perbarui status pengguna menjadi "block"
    await updateUser(originalNumber, { status: 'block' });

    return await messenger.reply(
      `◈ Nomor ${originalNumber} berhasil diblokir!_\n\n` +
        `◦ Info: Nomor yang telah diblokir tidak dapat menggunakan semua fitur bot hingga proses pembukaan blokir dilakukan melalui perintah *${prefix}unblock*._`,
      true
    );
  } catch (error) {
    console.error('Error handling command:', error);
    return await messenger.reply(
      `_Terjadi kesalahan saat memproses permintaan. Silakan coba lagi nanti._`,
      true
    );
  }
}

export default {
  Description: "Memblokir nomor pengguna dari bot.",
  handle,
  Commands: ["blokir user", "block"],
  isOwner: true,
};
