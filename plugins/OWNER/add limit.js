import { findUser, updateUser } from '../../lib/users.js';

async function handle(sock, m, messenger) {
  const { content, prefix, command } = m;

  // --- Validasi input ---
  if (!content?.trim()) {
    const tex =
      `◦ Format: *${prefix + command} tag 30*_\n\n` +
      `_💬 Contoh: *${prefix + command} @tag 50*_`;
    return messenger.reply(tex, true);
  }

  // Pisahkan target dan jumlah limit
  const [rawNumber, rawLimit] = content.split(' ').map((s) => s.trim());

  if (!rawNumber || !rawLimit) {
    return messenger.reply(
      `_Masukkan format yang benar_\n\n_Contoh: *${prefix + command} @tag 50*_`,
      true
    );
  }

  // Validasi jumlah limit
  const limitToAdd = parseInt(rawLimit, 10);
  if (isNaN(limitToAdd) || limitToAdd <= 0) {
    return messenger.reply(
      `◦ Jumlah limit harus berupa angka positif_\n\n_Contoh: *${
        prefix + command
      } username/id 5*_`,
      true
    );
  }

  // --- Cek user single function ---
  let dataUsers = await findUser(rawNumber);

  const [, userData] = dataUsers;

  // --- Update data user ---
  await updateUser(rawNumber, {
    limit: (userData.limit || 0) + limitToAdd,
  });

  // --- Kirim pesan konfirmasi ---
  await messenger.reply(`◈ Limit berhasil ditambahkan ${limitToAdd}_`, true);
}

export default {
  Description: "Menambahkan limit pemakaian ke pengguna.",
  handle,
  Commands: ["tambah limit", "addlimit"],
  isOwner: true,
};
