import { findUser, updateUser } from '../../lib/users.js';

async function handle(sock, m, messenger) {
  // Daftar role yang valid
  const roleArr = [
    'gamers',
    'coding',
    'conqueror',
    '100',
    'content creator',
    'fotografer',
    'music',
    'ilmuwan',
    'petualang',
    'hacker',
    'snake',
    'bull',
    'bear',
    'tiger',
    'cobra',
    'wolf',
    'imortal',
  ];

  // Validasi input kosong
  if (!m.content || !m.content.trim()) {
    const roleERR = `_Pilih Role Di Bawah:_\n\n${roleArr
      .map((role) => `◧ ${role}`)
      .join('\n')}\n\n_Contoh_: _*${m.prefix + m.command} music*_`;
    return await messenger.reply(roleERR);
  }

  const selectedRole = m.content.toLowerCase().trim();

  // Validasi role tidak ditemukan
  if (!roleArr.includes(selectedRole)) {
    return await messenger.reply(
      `◦ Role "${selectedRole}" tidak valid. Silakan pilih salah satu role di bawah:\n\n${roleArr
        .map((role) => `◧ ${role}`)
        .join('\n')}`
    );
  }

  // Ambil data pengguna
  try {
    const dataUsers = await findUser(m.senderLid);

    if (!dataUsers) {
      return await messenger.reply('◦ Data pengguna tidak ditemukan.');
    }

    const [, userData] = dataUsers;

    // Validasi level pengguna
    if (userData.level < 10) {
      return await messenger.reply(
        `◦ Untuk mengganti role akun, level minimal adalah 10._\n\n_Level kamu saat ini: ${userData.level}_`
      );
    }

    // Update role pengguna
    await updateUser(m.senderLid, { achievement: selectedRole });

    // Kirim pesan berhasil
    return await messenger.reply(
      `◈ Berhasil mengganti role akun ke_ "${selectedRole}".\n\n_Ketik *.me* untuk melihat detail akun._`
    );
  } catch (error) {
    console.error('Error saat memproses pengguna:', error);

    // Kirim pesan kesalahan
    return await messenger.reply(
      '◦ Terjadi kesalahan saat memproses permintaan Anda. Silakan coba lagi nanti.'
    );
  }
}

export default {
  name: "Set Account",
  Description: "Mengatur profil akun (nama, bio, dll).",
  handle,
  Commands: ["atur akun", "setakun"],
  isGroup: true,
};
