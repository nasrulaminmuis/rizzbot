import { findUser, updateUser } from '../../lib/users.js';
import { convertToJid } from '../../lib/utils.js';

async function handle(sock, m, messenger) {
  const {
    content,
    prefix,
    command,
  } = m;

  try {
    // Validasi input
    if (!content?.trim()) {
      const tex =
        `◦ Format: *${prefix + command} id 30*_\n\n` +
        `_💬 Contoh: *${prefix + command} @tag 30*_`;

      return messenger.reply(tex, true);
    }

    let [nomorHp, jumlahHariPremium] = content.split(' ');

    // Validasi input lebih lanjut
    if (!nomorHp || !jumlahHariPremium || isNaN(jumlahHariPremium)) {
      const tex = '◦ Pastikan format yang benar : .addprem username/id 30_';
      return messenger.reply(tex, true);
    }

    // --- Cek user single function ---
    let dataUsers = await findUser(nomorHp);
    let userJid = nomorHp;

    const [, userData] = dataUsers;

    // Hitung waktu premium baru dari hari ini
    const currentDate = new Date();
    const addedPremiumTime = currentDate.setDate(
      currentDate.getDate() + parseInt(jumlahHariPremium),
    ); // Menambahkan hari

    // Update data premium pengguna
    userData.premium = new Date(addedPremiumTime).toISOString(); // Simpan dalam format ISO 8601

    // Update data pengguna di database
    await updateUser(userJid, userData);

    const r = await convertToJid(sock, userJid);

    // Tampilkan pesan bahwa premium sudah ditambahkan
    const premiumEndDate = new Date(addedPremiumTime);
    const responseText = `_Masa Premium pengguna_ @${r.split('@')[0]} _telah diperpanjang hingga:_ ${premiumEndDate.toLocaleString()}`;

    // Kirim pesan dengan mention
    await messenger.reply(responseText, true);
  } catch (error) {
    console.error('Error processing premium addition:', error);

    // Kirim pesan kesalahan ke pengguna
    await messenger.reply('Terjadi kesalahan saat memproses data. Silakan coba lagi nanti.', true);
  }
}

export default {
  Description: "Menambahkan status premium ke pengguna.",
  handle,
  Commands: ["tambah premium", "addprem", "addpremium"],
  isOwner: true,
};
