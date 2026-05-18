import { findUser, updateUser } from '../../lib/users.js';
import { convertToJid } from '../../lib/utils.js';

async function handle(sock, m, messenger) {
  // Validasi input kosong
  if (!m.content || m.content.trim() === '') {
    return await messenger.reply(`◦ Masukkan format yang valid_\n\n_Contoh: *${m.prefix + m.command} @tag 50*_`, true, 'INFO');
  }

  try {
    // Pisahkan konten
    const args = m.content.trim().split(/\s+/);
    if (args.length < 2) {
      return await messenger.reply(`◦ Format tidak valid. Contoh:_ *${m.prefix + m.command} @tag 50*`, true, 'INFO');
    }

    const target = args[0]; // Nomor penerima atau tag

    const r = await convertToJid(sock, target);
    if (!r) {
      return await messenger.reply(`◦ User tidak ditemukan, pastikan target sudah chat di grub ini_`, true, 'INFO');
    }
    const limitToSend = parseInt(args[1], 10);

    // Validasi jumlah limit
    if (isNaN(limitToSend) || limitToSend <= 0) {
      return await messenger.reply(`◦ Jumlah limit harus berupa angka positif_\n\n_Contoh: *${
        m.prefix + m.command
      } @tag 50*_`);
    }

    // Ambil nomor murni target & sender
    const targetJid = r;
    const senderJid = m.sender;

    // Validasi: Tidak bisa kirim ke diri sendiri
    if (targetJid === senderJid) {
      return await messenger.reply(`◦ Anda tidak bisa mengirim limit ke nomor Anda sendiri._`, true, 'INFO');
    }

    // Ambil data pengguna pengirim
    const senderData = await findUser(m.senderLid);

    if (!senderData) {
      return await messenger.reply(`◦ Anda Belum terdaftar_`, true, 'INFO');
    }

    const [, userData1] = senderData;

    // Validasi apakah pengirim memiliki cukup limit
    if (userData1.limit < limitToSend) {
      return await messenger.reply(`◦ Limit Anda tidak cukup untuk mengirim ${limitToSend} limit._`, true, 'INFO');
    }

    // Ambil data penerima
    const receiverData = await findUser(targetJid);

    if (!receiverData) {
      return await messenger.reply(`◦ Pengguna dengan nomor/tag tersebut tidak ditemukan._`, true, 'INFO');
    }

    const [, userData2] = receiverData;

    // Update limit pengguna pengirim dan penerima
    await updateUser(m.senderLid, { limit: userData1.limit - limitToSend });
    await updateUser(targetJid, { limit: userData2.limit + limitToSend });

    // Kirim pesan berhasil
    return await messenger.reply(`◈ Berhasil mengirim ${limitToSend} limit ke @${targetJid.split('@')[0]}._\n\nKetik *.me* untuk melihat detail akun Anda.`, true);
  } catch (error) {
    console.error('Terjadi kesalahan di send limit:', error);
    // Kirim pesan error
    return await messenger.reply(`◦ Terjadi kesalahan saat memproses permintaan Anda. Silakan coba lagi nanti.`, true, 'INFO');
  }
}

export default {
  name: "Send Limit",
  Description: "Mengirim limit kepada pengguna lain.",
  Commands: ["kirim limit", "sendlimit"],
  handle,
};
