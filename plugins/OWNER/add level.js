import { findUser, updateUser } from '../../lib/users.js';

async function handle(sock, m, messenger) {
  const { content, prefix, command } = m;

  // --- Validasi input ---
  if (!content?.trim()) {
    const tex =
      `◦ Format: *${prefix + command} tag 30*_\n\n` +
      `_💬 Contoh: *${prefix + command} @tag 30*_`;
    return messenger.reply(tex, true);
  }

  const [rawNumber, rawLevel] = content.split(' ').map((s) => s.trim());

  if (!rawNumber || !rawLevel) {
    return messenger.reply(
      `_Masukkan format yang benar_\n\n_Contoh: *${prefix + command} @tag 50*_`,
      true
    );
  }

  const levelToAdd = parseInt(rawLevel, 10);
  if (isNaN(levelToAdd) || levelToAdd <= 0) {
    return messenger.reply(
      `◦ Jumlah level harus berupa angka positif_\n\n_Contoh: *${
        prefix + command
      } username/id 5*_`,
      true
    );
  }

  // --- Ambil data user ---
  const dataUsers = await findUser(rawNumber);
  if (!dataUsers) {
    return messenger.reply(
      `◦ Pengguna dengan id ${rawNumber} tidak ditemukan._`,
      true
    );
  }

  const [, userData] = dataUsers;

  // --- Update data user ---
  await updateUser(rawNumber, {
    level: (userData.level || 0) + levelToAdd,
  });

  // --- Kirim pesan konfirmasi ---
  await messenger.reply(`◈ Level berhasil ditambahkan ${levelToAdd}._`, true);
}

export default {
  Description: "Menambahkan level (XP) ke pengguna.",
  handle,
  Commands: ["tambah level", "addlevel"],
  isOwner: true,
};
