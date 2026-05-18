import { addOwner } from '../../lib/users.js';

async function handle(sock, m, messenger) {
  const { prefix, command, content } = m;

  // Validasi input kosong
  if (!content || !content.trim()) {
    return await messenger.reply(`_Masukkan format yang valid_\n\n_Contoh: *${prefix + command} 628xxx*_`, true);
  }

  // Membersihkan input menjadi hanya angka
  const ownerNumber = content.replace(/\D/g, ''); // Menghapus karakter non-angka

  // Validasi format nomor (10-15 digit)
  if (!/^\d{10,15}$/.test(ownerNumber)) {
    return await messenger.reply(
      `_Nomor tidak valid. Pastikan formatnya benar_\n\n_Contoh: *${prefix + command} tag*_`,
      true
    );
  }

  // Menambahkan nomor ke daftar owner
  try {
    const result = addOwner(ownerNumber);
    if (result) {
      return await messenger.reply(`_Nomor ${ownerNumber} berhasil ditambahkan sebagai owner._`, true);
    } else {
      return await messenger.reply(`_Nomor ${ownerNumber} sudah ada dalam daftar owner._`, true);
    }
  } catch (error) {
    console.error('Error saat menambahkan owner:', error);
    return await messenger.reply(`_Terjadi kesalahan saat memproses permintaan._`, true);
  }
}

export default {
  Description: "Menambahkan pengguna sebagai owner bot.",
  handle,
  Commands: ["tambah owner", "addowner"],
  isOwner: true,
};
