import { findUser, updateUser } from '../../lib/users.js';

async function handle(sock, m, messenger) {
  const { content, prefix, command } = m;

  // --- Validasi input ---
  if (!content?.trim()) {
    const tex =
      `◦ Format: *${prefix + command} tag 50*_\n\n` +
      `_💬 Contoh: *${prefix + command} @tag 50*_`;
    return messenger.reply(tex, true);
  }

  // Pisahkan target & jumlah money
  const [rawNumber, rawMoney] = content.split(' ').map((s) => s.trim());

  if (!rawNumber || !rawMoney) {
    return messenger.reply(
      `_Masukkan format yang benar_\n\n_Contoh: *${prefix + command} @tag 50*_`,
      true
    );
  }

  // Validasi jumlah money
  const moneyToAdd = parseInt(rawMoney, 10);
  if (isNaN(moneyToAdd) || moneyToAdd <= 0) {
    return messenger.reply(
      `◦ Jumlah money harus berupa angka positif_\n\n_Contoh: *${
        prefix + command
      } @tag 50*_`,
      true
    );
  }

  // --- Ambil data user ---
  const dataUsers = await findUser(rawNumber);

  const [, userData] = dataUsers;

  // --- Update data user ---
  await updateUser(rawNumber, {
    money: (userData.money || 0) + moneyToAdd,
  });

  // --- Kirim pesan konfirmasi ---
  await messenger.reply(`◈ Money berhasil ditambahkan ${moneyToAdd}._`, true);
}

export default {
  Description: "Menambahkan uang virtual ke pengguna.",
  handle,
  Commands: ["tambah uang", "addmoney"],
  isOwner: true,
};
