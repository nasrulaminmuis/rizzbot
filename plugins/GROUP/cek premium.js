import { findUser } from '../../lib/users.js';

async function handle(sock, m, messenger) {
  try {
    // Ambil data pengguna
    const dataUsers = await findUser(m.senderLid, 'cek premium plugins');

    // Jika pengguna tidak ditemukan
    if (!dataUsers) {
      return;
    }

    const [, userData] = dataUsers;

    // Tentukan status premium dengan kalimat yang lebih baik
    let premiumStatus;
    if (userData.premium) {
      const premiumEndDate = new Date(userData.premium);
      const now = new Date();

      if (premiumEndDate > now) {
        premiumStatus = `📋 _Masa Premium kamu hingga:_ ${premiumEndDate.toLocaleString()}`;
      } else {
        premiumStatus = '📋 _Masa Premium kamu sudah berakhir_';
      }
    } else {
      premiumStatus = '📋 _Saat ini kamu tidak memiliki masa premium_';
    }

    const responseText = `_Halo_ @${m.sender.split('@')[0]} \n\n${premiumStatus}`;

    await messenger.sendText(responseText);
  } catch (error) {
    console.error('Error handling user data:', error);
    // Kirim pesan kesalahan ke pengguna
    await messenger.reply('Terjadi kesalahan saat memproses data. Silakan coba lagi nanti.');
  }
}

export default {
  name: "Check User Premium",
  Description: "Mengecek status premium pengguna.",
  Commands: ["cek premium", "cekprem", "cekpremium"],
  handle,
};
