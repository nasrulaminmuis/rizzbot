import { findUser, updateUser } from '../../lib/users.js';
import { convertToJid } from '../../lib/utils.js';

async function handle(sock, m, messenger) {
  // Validasi input kosong
  if (!m.content || m.content.trim() === '') {
    return await messenger.reply(
      `◦ Masukkan format yang valid_\n\n_Contoh: *${m.prefix + m.command} @tag 50*_`
    );
  }

  try {
    // Pisahkan konten
    const args = m.content.trim().split(/\s+/);
    if (args.length < 2) {
      return await messenger.reply(
        `◦ Format tidak valid. Contoh:_ *${m.prefix + m.command} @tag 50*`
      );
    }

    const target = args[0]; // Nomor penerima atau tag
    const r = await convertToJid(sock, target);
    if (!r) {
      return await messenger.reply(
        `◦ User tidak ditemukan, pastikan target sudah chat di grub ini_`
      );
    }
    const moneyToSend = parseInt(args[1], 10);

    // Validasi jumlah money
    if (isNaN(moneyToSend) || moneyToSend <= 0) {
      return await messenger.reply(
        `◦ Jumlah money harus berupa angka positif_\n\n_Contoh: *${
          m.prefix + m.command
        } @tag 50*_`
      );
    }

    // Fungsi helper: ekstrak hanya nomor
    const extractNumber = (input) => {
      input = input
        .trim()
        .replace(/^@/, '') // hapus awalan @
        .replace(/@s\.whatsapp\.net$/, ''); // hapus akhiran @s.whatsapp.net

      // Ambil hanya angka
      const number = input.replace(/[^0-9]/g, '');

      // Kalau hasilnya tidak ada angka sama sekali, kembalikan null atau ""
      return number.length > 0 ? number : null;
    };

    // Ambil nomor murni target & sender
    const targetNumber = extractNumber(r);
    const senderNumber = extractNumber(m.senderLid);

    // Validasi: Tidak bisa mengirim ke diri sendiri
    if (targetNumber === senderNumber) {
      return await messenger.reply(`◦ Anda tidak bisa mengirim money ke nomor Anda sendiri._`, true, 'INFO');
    }

    // Ambil data pengguna pengirim
    const senderData = await findUser(m.senderLid);
    if (!senderData) {
      return await messenger.reply(`◦ Pengguna dengan nomor/tag tersebut tidak ditemukan._`, true, 'INFO');
    }

    const [, userData1] = senderData;

    // Validasi apakah pengirim memiliki cukup money
    if (userData1.money < moneyToSend) {
      return await messenger.reply(
        `◦ Money Anda tidak cukup untuk mengirim ${moneyToSend} money._`
      );
    }

    // Ambil data penerima
    const receiverData = await findUser(targetNumber);

    if (!receiverData) {
      return await messenger.reply(`◦ Pengguna dengan nomor/tag tersebut tidak ditemukan._`, true, 'INFO');
    }

    const [, userData2] = receiverData;

    // Update money pengguna pengirim dan penerima
    await updateUser(m.senderLid, { money: userData1.money - moneyToSend });
    await updateUser(targetNumber, { money: userData2.money + moneyToSend });

    // Kirim pesan berhasil
    return await messenger.reply(
      `◈ Berhasil mengirim ${moneyToSend} money ke ${targetNumber}._\n\nKetik *.me* untuk melihat detail akun Anda.`
    );
  } catch (error) {
    console.error('Terjadi kesalahan:', error);

    // Kirim pesan error
    return await messenger.reply(
      `◦ Terjadi kesalahan saat memproses permintaan Anda. Silakan coba lagi nanti.`
    );
  }
}

export default {
  name: "Send Money",
  Description: "Mengirim uang virtual kepada pengguna lain.",
  Commands: ["kirim uang", "sendmoney"],
  isGroup: true,
  handle,
};
