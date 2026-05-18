import { findUser, updateUser } from '../../lib/users.js';

async function handle(sock, m, messenger) {
  try {
    // Ambil data user dari database
    const dataUsers = await findUser(m.senderLid, 'afk plugins');

    if (dataUsers) {
      const alasan = m.content
        ? `Alasan : ${m.content.length > 100 ? m.content.slice(0, 100) + '...' : m.content}`
        : 'Tanpa Alasan';

      const waktuSekarang = new Date();

      // Perbarui status pengguna menjadi AFK
      await updateUser(m.senderLid, {
        status: 'afk',
        afk: {
          lastChat: waktuSekarang.toISOString(),
          alasan,
        },
      });

      // Kirim pesan ke grup atau chat pribadi
      return await messenger.reply(`😓 Yahh, Kak ${m.pushName} Telah AFK.\n\n📌 ${alasan}`, true);
    }
  } catch (error) {
    console.error('Error in AFK command:', error);
    // Kirim pesan error jika terjadi masalah
    return await messenger.reply('◦ Terjadi kesalahan saat memproses perintah. Silakan coba lagi nanti.');
  }
}

export default {
  name: "AFK",
  Description: "Mengatur status AFK agar orang lain tahu Anda sedang tidak aktif.",
  Commands: ["afk tidur", "afk"],
  isGroup: true,
  handle,
};
