import { findUser, updateUser } from '../../lib/users.js';

async function handle(sock, m, messenger) {
  // Validasi input kosong
  if (!m.content || m.content.trim() === '') {
    return await messenger.reply(`✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${
      m.prefix + m.command
    } 50*_\n\n_Ket : *1* limit = *20* money_`);
  }

  // Pastikan `content` hanya angka
  const limitToBuy = parseInt(m.content.trim(), 10);
  if (isNaN(limitToBuy) || limitToBuy <= 0) {
    return await messenger.reply(`◦ Jumlah limit harus berupa angka positif_\n\n_Contoh: *buylimit 50*_`, true, 'INFO');
  }

  // Harga per limit
  const pricePerLimit = 20;
  const totalCost = limitToBuy * pricePerLimit;

  // Ambil data user
  const dataUsers = await findUser(m.senderLid, 'buy limit plugins');

  if (!dataUsers) return;

  const [, userData] = dataUsers;

  // Validasi apakah user memiliki cukup saldo
  if (userData.money < totalCost) {
    return await messenger.reply(`◦ Saldo Anda tidak cukup untuk membeli *${limitToBuy}* limit._\n\n_Harga total:_ ${totalCost} money\n_Saldo Anda:_ ${userData.money} money`, true, 'INFO');
  }

  // Update data pengguna
  await updateUser(m.senderLid, {
    limit: userData.limit + limitToBuy, // Tambah limit
    money: userData.money - totalCost, // Kurangi saldo
  });

  // Kirim pesan berhasil
  return await messenger.reply(`◈ Pembelian limit berhasil! 🎉_\n\n_Limit Anda bertambah: *${limitToBuy}*_\n_Saldo Anda:_ ${
    userData.money - totalCost
  } money`, true);
}

export default {
  name: "Buy Limit",
  Description: "Membeli limit pemakaian fitur.",
  Commands: ["beli limit", "buylimit"],
  handle,
};
