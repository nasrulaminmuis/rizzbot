import { findSewa } from "../../lib/sewa.js";
import { selisihHari } from "../../lib/utils.js";
import { getGroupMetadata } from "../../lib/cache.js";

async function handle(sock, m, messenger) {
  try {
    // Mendapatkan metadata grup
    const { subject } = await getGroupMetadata(sock, m.remoteJid);

    // Memeriksa data sewa
    const dataSewa = await findSewa(m.remoteJid);

    if (!dataSewa) {
      // Jika grup tidak termasuk sewa bot
      return await messenger.reply("_Grup Tidak Termasuk Sewa Bot_");
    }

    // Mengecek masa sewa
    const selisihHariSewa = selisihHari(dataSewa.expired);

    // Mengirimkan informasi masa sewa
    await messenger.reply(`_*Name Group:*_ ${subject}\n\n_*Masa Sewabot:*_ _*${selisihHariSewa}*_`);
  } catch (error) {
    console.error("Error in ceksewa:", error);
    await messenger.reply("Terjadi kesalahan saat mengecek data sewa.");
  }
}

export default {
  name: "Check Rent Status",
  Description: "Mengecek sisa waktu sewa bot di grup.",
  Commands: ["cek sewa", "ceksewa"],
  isGroup: true,
  handle,
};
